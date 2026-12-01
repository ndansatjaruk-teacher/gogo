/* =========================================================
   ม.2 บทที่ 9 เส้นขนาน — ด่าน 8901–8916 + บอส 8919 (v339 · ผู้ใช้ขอ ตามแผน 16 ด่าน) · prefix ln · เมือง 109
   หมวด 1 พื้นฐาน ① ทบทวนเส้นตรงและมุม ② ความหมายของเส้นขนาน ③ ระยะห่าง ④ เส้นตัดกับมุม 8 มุม
   หมวด 2 ความสัมพันธ์ของมุม ⑤ ภายใน/ภายนอก ⑥ สมนัย ⑦ แย้งภายใน ⑧ แย้งภายนอก ⑨ ภายในข้างเดียวกัน ⑩ ภายนอกข้างเดียวกัน
   หมวด 3 คำนวณ ⑪ หามุม ⑫ หาค่าตัวแปร ⑬ โจทย์ผสม (เส้นช่วย)   หมวด 4 พิสูจน์ ⑭ บทกลับ ⑮ หลายขั้นตอน   หมวด 5 ⑯ เส้นขนานกับสามเหลี่ยม
   ผู้ใช้เน้น: แยกสมบัติไปข้างหน้า (ขนาน → มุม) กับบทกลับ (มุม → ขนาน) · ฝึกเส้นช่วย · จำแนกตำแหน่งมุมให้แม่นก่อนคำนวณ
   เกมทุกด่านเรียง รู้จัก → เข้าใจ → คำนวณ → ประยุกต์ · หน้าสอนอยู่ใน m2kd.js
   หมายเลขมุม (ทุกรูปในบทนี้): เส้นบน ℓ: 1 บนซ้าย 2 บนขวา 3 ล่างซ้าย 4 ล่างขวา · เส้นล่าง m: 5 6 7 8 ตำแหน่งเดียวกัน (ซ้าย/ขวา = ฝั่งของเส้นตัด t)
   ========================================================= */
const lnR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const lnPk = a => a[Math.floor(Math.random() * a.length)];
const LNC = { ln: '#2F7BC0', t: '#E5487A', ink: '#2B2550', hi: '#F08A24', hf: '#FFE3B8', ang: '#1B8862', fade: '#B7AED3', g: '#1B8862' };
const LN_RAD = Math.PI / 180;
const LN_T = { co: 'มุมสมนัย', ai: 'มุมแย้งภายใน', ae: 'มุมแย้งภายนอก', ci: 'มุมภายในข้างเดียวกัน', ce: 'มุมภายนอกข้างเดียวกัน', vt: 'มุมตรงข้าม', lp: 'มุมที่รวมกันเป็นมุมตรง' };
const LN_P = { co: [[1, 5], [2, 6], [3, 7], [4, 8]], ai: [[3, 6], [4, 5]], ae: [[1, 8], [2, 7]], ci: [[3, 5], [4, 6]], ce: [[1, 7], [2, 8]], vt: [[1, 4], [2, 3], [5, 8], [6, 7]], lp: [[1, 2], [1, 3], [2, 4], [3, 4], [5, 6], [5, 7], [6, 8], [7, 8]] };
const LN_EQ = { co: 1, ai: 1, ae: 1, ci: 0, ce: 0, vt: 1, lp: 0 }; /* เท่ากัน (1) หรือรวมกัน 180° (0) เมื่อเส้นขนาน */
const lnKind = (a, b) => Object.keys(LN_P).find(k => LN_P[k].some(([p, q]) => (p === a && q === b) || (p === b && q === a)));
const lnPartner = (kind, p) => { const pr = LN_P[kind].find(x => x.includes(p)); return pr ? (pr[0] === p ? pr[1] : pr[0]) : null; };
/* ขนาดของมุมตำแหน่ง p เมื่อ ℓ // m และมุม 2 (บนขวา) = th */
const lnVal = (p, th) => [2, 3, 6, 7].includes(p) ? th : 180 - th;
const lnIn = p => [3, 4, 5, 6].includes(p);
const LN_POS = { 1: 'เหนือ ℓ ซ้ายของ t', 2: 'เหนือ ℓ ขวาของ t', 3: 'ใต้ ℓ ซ้ายของ t', 4: 'ใต้ ℓ ขวาของ t', 5: 'เหนือ m ซ้ายของ t', 6: 'เหนือ m ขวาของ t', 7: 'ใต้ m ซ้ายของ t', 8: 'ใต้ m ขวาของ t' };
const lnT = (x, y, t, col = LNC.ink, cls = 'ln-lb', anc = 'middle') => `<text x="${a4n(x)}" y="${a4n(y)}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
const lnD = deg => [Math.cos(deg * LN_RAD), -Math.sin(deg * LN_RAD)];
const lnArcP = (I, a0, a1, r, col, fill) => { const p = a => [I[0] + r * Math.cos(a * LN_RAD), I[1] - r * Math.sin(a * LN_RAD)], s = p(a0), e = p(a1), lg = a1 - a0 > 180 ? 1 : 0;
  return fill ? `<path d="M${a4n(I[0])} ${a4n(I[1])} L${a4n(s[0])} ${a4n(s[1])} A${r} ${r} 0 ${lg} 0 ${a4n(e[0])} ${a4n(e[1])} Z" fill="${fill}" fill-opacity=".55" stroke="${col}" stroke-width="2.2"/>` : `<path d="M${a4n(s[0])} ${a4n(s[1])} A${r} ${r} 0 ${lg} 0 ${a4n(e[0])} ${a4n(e[1])}" fill="none" stroke="${col}" stroke-width="2.2"/>`; };
const lnChev = (x, y, dir, n = 1, col = LNC.ln) => { let s = ''; for (let k = 0; k < n; k++) { const c = [x + dir[0] * k * 8, y + dir[1] * k * 8], v = [-dir[1], dir[0]]; s += `<path d="M${a4n(c[0] - dir[0] * 6 + v[0] * 6)} ${a4n(c[1] - dir[1] * 6 + v[1] * 6)} L${a4n(c[0] + dir[0] * 2)} ${a4n(c[1] + dir[1] * 2)} L${a4n(c[0] - dir[0] * 6 - v[0] * 6)} ${a4n(c[1] - dir[1] * 6 - v[1] * 6)}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`; } return s; };
/* the transversal picture: o = { th (มุมของ t กับแนวนอน), tilt (เส้น m เอียง → ไม่ขนาน), par (ลูกศรบอกขนาน), lab: {pos: text}, hi: [pos], nums (ใส่เลข 1–8 ทุกมุม), names: {l, m, t}, W, H } */
function lnGeo(o = {}) { const W = o.W || 420, H = o.H || 270, y1 = o.y1 || 76, y2 = o.y2 || 198, th = o.th || 62, tilt = o.tilt || 0, cy = (y1 + y2) / 2, cx = W / 2 + (o.dx || 0), u = lnD(th);
  const P = [cx + u[0] * (y1 - cy) / u[1], y1], Q = [cx + u[0] * (y2 - cy) / u[1], y2];
  const reg = (I, al, be, p) => ({ 1: [be, al + 180], 2: [al, be], 3: [al + 180, be + 180], 4: [be + 180, al + 360] })[((p - 1) % 4) + 1];
  const at = p => p <= 4 ? { I: P, al: 0 } : { I: Q, al: tilt };
  const val = p => { const a = at(p), r = reg(a.I, a.al, th, p); return r[1] - r[0]; };
  return { W, H, P, Q, th, tilt, u, y1, y2, reg, at, val }; }
function lnFig(o = {}) { const G = lnGeo(o), { W, H, P, Q, th, tilt, u } = G, nm = o.names || { l: 'ℓ', m: 'm', t: 't' }; let s = '', lab = '';
  s += `<path d="M14 ${G.y1} H${W - 14}" stroke="${LNC.ln}" stroke-width="3"/>`;
  const ly = x => Q[1] - Math.tan(tilt * LN_RAD) * (x - Q[0]); s += `<path d="M14 ${a4n(ly(14))} L${W - 14} ${a4n(ly(W - 14))}" stroke="${LNC.ln}" stroke-width="3"/>`;
  const tA = [P[0] - u[0] * (P[1] - 30) / u[1], 30], tb = [Q[0] - u[0] * (Q[1] - (H - 12)) / u[1], H - 12];
  s += `<path d="M${a4n(tA[0])} ${a4n(tA[1])} L${a4n(tb[0])} ${a4n(tb[1])}" stroke="${LNC.t}" stroke-width="3"/>`;
  if (o.par) s += lnChev(W - 70, G.y1, [1, 0], o.par === 2 ? 2 : 1) + lnChev(W - 70, ly(W - 70), [Math.cos(tilt * LN_RAD), -Math.sin(tilt * LN_RAD)], o.par === 2 ? 2 : 1);
  (o.hi || []).forEach((p, i) => { const a = G.at(p), r = G.reg(a.I, a.al, th, p); s += lnArcP(a.I, r[0], r[1], 24, i ? LNC.ang : LNC.hi, i ? '#CDEEDD' : LNC.hf); });
  (o.arcs || Object.keys(o.lab || {}).map(Number).filter(p => !(o.hi || []).includes(p))).forEach(p => { const a = G.at(p), r = G.reg(a.I, a.al, th, p); s += lnArcP(a.I, r[0], r[1], 20, LNC.ang); });
  const put = (p, t, col, cls) => { const a = G.at(p), r = G.reg(a.I, a.al, th, p), m = (r[0] + r[1]) / 2, sz = r[1] - r[0], rr = (sz < 70 ? 50 : 38) + (String(t).length > 3 ? 8 + String(t).length * 1.6 : 0), d = lnD(m); lab += lnT(a.I[0] + d[0] * rr, a.I[1] + d[1] * rr + 6, t, col, cls); };
  if (o.nums) for (let p = 1; p <= 8; p++) if (!(o.lab && o.lab[p] != null)) put(p, p, '#6B6390', 'ln-num');
  Object.entries(o.lab || {}).forEach(([p, t]) => put(+p, t, (o.hi || []).includes(+p) ? '#B4560B' : LNC.ink, 'ln-lb'));
  lab += lnT(W - 18, G.y1 - 10, nm.l, LNC.ln, 'ln-nm', 'end') + lnT(W - 18, ly(W - 18) - 10, nm.m, LNC.ln, 'ln-nm', 'end') + lnT(tA[0], 22, nm.t, LNC.t, 'ln-nm');
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg ln-fig" aria-hidden="true">${s}${lab}</svg>`; }
/* ซิกแซก: ℓ // m, จุด E อยู่ระหว่างเส้น · มุมที่ A (ระหว่าง AB กับ AE) และที่ C (ระหว่าง CD กับ CE) · x = มุม AEC */
function lnZig(o = {}) { const W = 420, H = 250, y1 = 50, y2 = 206, A = [90, y1], C = [90, y2], ra = (o.aa || 35) * LN_RAD, rc = (o.cc || 35) * LN_RAD, tt = (y2 - y1) / (Math.sin(ra) + Math.cos(ra) * Math.tan(rc)), E = [A[0] + tt * Math.cos(ra), y1 + tt * Math.sin(ra)]; let s = '', lab = '';
  s += `<path d="M14 ${y1} H${W - 14} M14 ${y2} H${W - 14}" stroke="${LNC.ln}" stroke-width="3"/>` + lnChev(W - 60, y1, [1, 0]) + lnChev(W - 60, y2, [1, 0]);
  s += `<path d="M${A} L${E} L${C}" fill="none" stroke="${LNC.t}" stroke-width="3" stroke-linejoin="round"/>`;
  const aA = -Math.atan2(E[1] - A[1], E[0] - A[0]) / LN_RAD, aC = -Math.atan2(E[1] - C[1], E[0] - C[0]) / LN_RAD; /* aA < 0 (ลง), aC > 0 (ขึ้น) */
  s += lnArcP(A, aA, 0, 28, LNC.ang) + lnArcP(C, 0, aC, 28, LNC.ang);
  const eA = Math.atan2(-(A[1] - E[1]), A[0] - E[0]) / LN_RAD, eC = Math.atan2(-(C[1] - E[1]), C[0] - E[0]) / LN_RAD; s += lnArcP(E, eA, eC + 360 > eA + 360 ? eC : eC + 360, 24, LNC.hi, LNC.hf);
  if (o.aux) { s += `<path d="M30 ${E[1]} H${W - 30}" stroke="${LNC.fade}" stroke-width="2.4" stroke-dasharray="7 5"/>` + lnChev(W - 60, E[1], [1, 0], 1, LNC.fade); }
  lab += lnT(A[0] - 12, A[1] - 12, 'A', LNC.ink, 'ln-nm', 'end') + lnT(W - 18, y1 - 10, 'B', LNC.ink, 'ln-nm', 'end') + lnT(C[0] - 12, C[1] + 26, 'C', LNC.ink, 'ln-nm', 'end') + lnT(W - 18, y2 - 10, 'D', LNC.ink, 'ln-nm', 'end') + lnT(E[0] + 16, E[1] + 6, 'E', LNC.ink, 'ln-nm', 'start');
  const da = lnD(-(o.aa || 35) / 2), dc = lnD((o.cc || 35) / 2); if (o.a != null) lab += lnT(A[0] + da[0] * 70, A[1] + da[1] * 70 + 6, o.a, LNC.ink, 'ln-lb'); if (o.c != null) lab += lnT(C[0] + dc[0] * 70, C[1] + dc[1] * 70 + 6, o.c, LNC.ink, 'ln-lb');
  if (o.aux && o.pa != null) { const u1 = lnD(180 - (o.aa || 35) / 2), u2 = lnD(180 + (o.cc || 35) / 2); lab += lnT(E[0] + u1[0] * 50, E[1] + u1[1] * 50 + 6, o.pa, LNC.g, 'ln-lb') + lnT(E[0] + u2[0] * 50, E[1] + u2[1] * 50 + 6, o.pc, LNC.g, 'ln-lb'); } else if (o.x != null) lab += lnT(E[0] - 52, E[1] + 7, o.x, '#B4560B', 'ln-lb', 'middle');
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg ln-fig" aria-hidden="true">${s}${lab}</svg>`; }
/* สามเหลี่ยม ABC กับเส้น DE ผ่าน C ขนานกับ AB (o.par) · ป้ายมุม o.A o.B o.C o.d (∠DCA) o.e (∠ECB) o.ext (มุมภายนอกที่ B) */
function lnTri(o = {}) { const W = 420, H = 250, A = [60, 210], B = [o.bx || 330, 210], C = [o.cx || 200, o.cy || 64]; let s = '', lab = '';
  s += `<path d="M${A} L${B} L${C} Z" fill="#DCEBFA" fill-opacity=".6" stroke="${LNC.ln}" stroke-width="3" stroke-linejoin="round"/>`;
  if (o.par) s += `<path d="M20 ${C[1]} H${W - 20}" stroke="${LNC.t}" stroke-width="3"/>` + lnChev(W - 64, C[1], [1, 0], 1, LNC.t) + lnChev(130, A[1], [1, 0]);
  if (o.ext) s += `<path d="M${B} H${W - 12}" stroke="${LNC.ln}" stroke-width="3"/>`;
  const ang = (V, p) => -Math.atan2(p[1] - V[1], p[0] - V[0]) / LN_RAD, arc = (V, p, q, col, f) => { let a = ang(V, p), b = ang(V, q); if (b < a) b += 360; if (b - a > 180) { const t = a; a = b; b = t + 360; } return lnArcP(V, a, b, 26, col, f); };
  const ml = (V, p, q, t, col, r = 46) => { let a = ang(V, p), b = ang(V, q); if (b < a) b += 360; if (b - a > 180) { const t2 = a; a = b; b = t2 + 360; } const d = lnD((a + b) / 2); return lnT(V[0] + d[0] * r, V[1] + d[1] * r + 6, t, col, 'ln-lb'); };
  if (o.A != null) { s += arc(A, B, C, LNC.ang); lab += ml(A, B, C, o.A, LNC.ink); } if (o.B != null) { s += arc(B, C, A, LNC.ang); lab += ml(B, C, A, o.B, LNC.ink); } if (o.C != null) { s += arc(C, A, B, LNC.hi, LNC.hf); lab += ml(C, A, B, o.C, '#B4560B', 50); }
  const D = [20, C[1]], E = [W - 20, C[1]], X = [W - 12, B[1]];
  if (o.d != null) { s += arc(C, D, A, LNC.t); lab += ml(C, D, A, o.d, LNC.t, 52); } if (o.e != null) { s += arc(C, B, E, LNC.t); lab += ml(C, B, E, o.e, LNC.t, 52); }
  if (o.ext != null && o.ext !== true) { s += arc(B, X, C, LNC.hi, LNC.hf); lab += ml(B, X, C, o.ext, '#B4560B', 46); }
  lab += lnT(A[0] - 12, A[1] + 22, 'A', LNC.ink, 'ln-nm') + lnT(B[0] + 4, B[1] + 26, 'B', LNC.ink, 'ln-nm') + lnT(C[0], C[1] - 14, 'C', LNC.ink, 'ln-nm'); if (o.par) lab += lnT(28, C[1] - 10, 'D', LNC.t, 'ln-nm') + lnT(W - 28, C[1] - 10, 'E', LNC.t, 'ln-nm');
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg ln-fig" aria-hidden="true">${s}${lab}</svg>`; }
/* ระยะห่าง: เส้นคู่ (ขนาน/ไม่ขนาน) กับส่วนของเส้นตั้งฉาก (EF ตั้งฉาก, EG เฉียง) */
function lnDist(o = {}) { const W = 420, H = 210, y1 = 50, y2 = 166, tl = o.tilt || 0, ly = x => y2 - Math.tan(tl * LN_RAD) * (x - 210); let s = '', lab = '';
  s += `<path d="M14 ${y1} H${W - 14}" stroke="${LNC.ln}" stroke-width="3"/><path d="M14 ${a4n(ly(14))} L${W - 14} ${a4n(ly(W - 14))}" stroke="${LNC.ln}" stroke-width="3"/>`;
  if (!tl) s += lnChev(W - 60, y1, [1, 0]) + lnChev(W - 60, y2, [1, 0]);
  (o.segs || [[110, 0, 'h1'], [300, 0, 'h2']]).forEach(([x, dx, t], i) => { const yb = ly(x + dx); s += `<path d="M${x} ${y1} L${x + dx} ${a4n(yb)}" stroke="${dx ? LNC.fade : LNC.t}" stroke-width="2.6"${dx ? ' stroke-dasharray="6 4"' : ''}/>`; if (!dx) s += `<path d="M${x} ${a4n(yb - 12)} h12 v12" fill="none" stroke="${LNC.ink}" stroke-width="1.8"/>`; lab += lnT(x + dx / 2 + (dx ? 16 : -10), (y1 + yb) / 2 + 6, t, dx ? '#6B6390' : LNC.t, 'ln-lb', dx ? 'start' : 'end'); });
  lab += lnT(W - 18, y1 - 10, o.l || 'AB', LNC.ln, 'ln-nm', 'end') + lnT(W - 18, ly(W - 18) - 10, o.m || 'CD', LNC.ln, 'ln-nm', 'end');
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg ln-fig" aria-hidden="true">${s}${lab}</svg>`; }
/* เส้นตรงกับรังสี (มุมตรง/มุมตรงข้าม) */
function lnStraight(a, la, lb) { const W = 380, H = 170, O = [190, 132], d = lnD(a), R = [O[0] + d[0] * 150, O[1] + d[1] * 150]; let s = `<path d="M20 ${O[1]} H${W - 20}" stroke="${LNC.ln}" stroke-width="3"/><path d="M${O} L${a4n(R[0])} ${a4n(R[1])}" stroke="${LNC.t}" stroke-width="3"/>`;
  s += lnArcP(O, 0, a, 34, LNC.ang) + lnArcP(O, a, 180, 40, LNC.hi, LNC.hf); const m1 = lnD(a / 2), m2 = lnD((a + 180) / 2);
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg ln-fig" aria-hidden="true">${s}${lnT(O[0] + m1[0] * 72, O[1] + m1[1] * 72 + 6, la)}${lnT(O[0] + m2[0] * 74, O[1] + m2[1] * 74 + 6, lb, '#B4560B')}</svg>`; }
function lnCross(a, la, lb) { const W = 380, H = 200, O = [190, 100], d = lnD(a); let s = `<path d="M20 ${O[1]} H${W - 20}" stroke="${LNC.ln}" stroke-width="3"/><path d="M${a4n(O[0] - d[0] * 120)} ${a4n(O[1] - d[1] * 120)} L${a4n(O[0] + d[0] * 120)} ${a4n(O[1] + d[1] * 120)}" stroke="${LNC.t}" stroke-width="3"/>`;
  s += lnArcP(O, 0, a, 32, LNC.ang) + lnArcP(O, 180, 180 + a, 32, LNC.hi, LNC.hf); const m1 = lnD(a / 2), m2 = lnD(180 + a / 2);
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg ln-fig" aria-hidden="true">${s}${lnT(O[0] + m1[0] * 66, O[1] + m1[1] * 66 + 6, la)}${lnT(O[0] + m2[0] * 66, O[1] + m2[1] * 66 + 6, lb, '#B4560B')}</svg>`; }

/* ---------- question types ---------- */
const lnSay = t => miSay(String(t).replace(/<[^>]+>/g, ' ').replace(/∠/g, ' มุม ').replace(/°/g, ' องศา ').replace(/\/\//g, ' ขนานกับ ').replace(/ℓ/g, ' แอล ').replace(/≅/g, ' เท่ากันทุกประการกับ '));
const lnK = (q, kind, sig, diff, say, keep) => { const m0 = q.mount; return Object.assign(q, { __sig: `ln${kind} ${sig}`, __kind: 'ln' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'lnq'); const r = m0.call(this, bd, ctx);
  if (keep) bd.querySelectorAll('.opts').forEach(w => [...w.children].sort((a, b) => keep.indexOf(a.textContent.trim()) - keep.indexOf(b.textContent.trim())).forEach(b => w.append(b))); return r; } }); };
const lnNum = (kind, o) => lnK(Q.tgNum({ q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: 'ln' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, lnSay(o.q));
const lnNw = t => `<span class="ln-nw">${t}</span>`;
const lnOpt = (kind, o) => { const raw = [...new Set(o.opts.map(String))], r = String(o.right), op0 = (raw.includes(r) ? raw : [r, ...raw]).slice(0, o.max || 3), op = op0.includes(r) ? op0 : [r, ...op0.slice(0, -1)], wr = o.nw ? lnNw : (x => x);
  return lnK(Q.tgOpt({ q: o.q, fig: o.fig, opts: op.map(wr), right: wr(r), hint: o.hint, sig: 'ln' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, lnSay(o.q), o.keep ? op : null); };
const lnTF = (text, ok, why, diff = 3) => lnK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, lnSay(text + ' ถูกต้องหรือไม่'));
const lnTypeOpts = (right, n = 3) => [right, ...shuffle(['co', 'ai', 'ae', 'ci', 'ce'].map(k => LN_T[k]).filter(t => t !== right)).slice(0, n - 1)];
/* other angle numbers as wrong choices: the usual mix-ups first (same line, vertical, other relationship) */
const lnNumOpts = (right, p, kind) => { const W = [lnPartner('vt', right), lnPartner('vt', p), ...Object.keys(LN_P).filter(k => k !== kind && k !== 'lp').map(k => lnPartner(k, p))].filter(x => x && x !== right && x !== p);
  return [right, ...[...new Set(W)].slice(0, 2)].map(x => 'มุม ' + x); };

/* =========================================================
   games ① … ⑯
   ========================================================= */
/* ① ทบทวนเส้นตรงและมุม */
const LN_KIND = v => v < 90 ? 'มุมแหลม' : v === 90 ? 'มุมฉาก' : v < 180 ? 'มุมป้าน' : v === 180 ? 'มุมตรง' : 'มุมกลับ';
const lnG1 = () => { const v = lnPk([lnR(20, 80), 90, lnR(100, 170), 180, lnR(190, 340)]), a = lnR(35, 145), b = lnR(30, 75), c = lnR(80, 150), x = lnPk([30, 36, 45, 60]);
  return [
    lnOpt('ray', { q: 'ข้อใดมีจุดปลายเพียงจุดเดียว และยาวไม่สิ้นสุดไปทางเดียว', opts: ['รังสี', 'ส่วนของเส้นตรง', 'เส้นตรง'], right: 'รังสี', keep: 1, hint: 'ส่วนของเส้นตรงมีจุดปลายสองจุด เส้นตรงไม่มีจุดปลาย', sig: 'r', diff: 1 }),
    lnOpt('seg', { q: 'ข้อใดมีจุดปลายสองจุด วัดความยาวได้', opts: ['ส่วนของเส้นตรง', 'รังสี', 'เส้นตรง'], right: 'ส่วนของเส้นตรง', keep: 1, hint: 'วัดความยาวได้เพราะมีจุดเริ่มและจุดจบ', sig: 's', diff: 1 }),
    lnOpt('vx', { q: '∠PQR มีจุดยอดอยู่ที่จุดใด', opts: ['Q', 'P', 'R'], right: 'Q', keep: 1, hint: 'จุดยอดคือตัวอักษรตรงกลาง', sig: 'v', diff: 1 }),
    lnOpt('kind', { q: `มุมขนาด ${v}° เป็นมุมชนิดใด`, opts: [LN_KIND(v), ...shuffle(['มุมแหลม', 'มุมฉาก', 'มุมป้าน', 'มุมตรง', 'มุมกลับ'].filter(t => t !== LN_KIND(v))).slice(0, 2)], right: LN_KIND(v), hint: 'แหลม < 90° = ฉาก < ป้าน < 180° = ตรง < กลับ < 360°', sig: v, diff: 2 }),
    lnNum('st', { q: 'จากรูป มุมสีส้มมีขนาดกี่องศา', fig: lnStraight(a, `${a}°`, '?'), a: 180 - a, unit: 'องศา', hint: `มุมบนเส้นตรงรวมกันได้ 180°: 180 − ${a}`, sig: 'st' + a, diff: 2 }),
    lnNum('vt', { q: 'เส้นตรงสองเส้นตัดกัน มุมสีส้มมีขนาดกี่องศา', fig: lnCross(b, `${b}°`, '?'), a: b, unit: 'องศา', hint: 'มุมตรงข้ามมีขนาดเท่ากัน', sig: 'vt' + b, diff: 3 }),
    lnTF('มุมตรงข้ามที่เกิดจากเส้นตรงสองเส้นตัดกัน มีขนาดเท่ากันเสมอ', true, 'แต่ละมุมรวมกับมุมข้าง ๆ ได้ 180° เท่ากัน จึงเท่ากัน', 2),
    lnNum('rnd', { q: `มุมรอบจุดจุดหนึ่งแบ่งเป็น 3 มุม สองมุมมีขนาด ${c}° และ ${c + 40}° มุมที่สามมีขนาดกี่องศา`, a: 360 - c - (c + 40), unit: 'องศา', hint: 'มุมรอบจุดรวมกันได้ 360°', sig: 'rd' + c, diff: 4 }),
    lnNum('x2', { q: `บนเส้นตรงมีมุมสองมุมประกอบกัน ขนาด x° และ ${180 / x - 1}x° ค่า x เท่ากับเท่าใด`, a: x, hint: `x + ${180 / x - 1}x = ${180 / x}x = 180`, sig: 'x' + x, diff: 6 }),
    lnOpt('ang', { q: 'ข้อใดเป็นมุมที่รวมกับมุม 70° แล้วได้มุมตรง', opts: ['110°', '20°', '290°'], right: '110°', nw: 1, hint: '180 − 70 (ระวังสับสนกับ 90 − 70)', sig: 'sp', diff: 3 })
  ]; };

/* ② ความหมายของเส้นขนาน */
const LN_SHP = [['สี่เหลี่ยมผืนผ้า', 2], ['สี่เหลี่ยมจัตุรัส', 2], ['สี่เหลี่ยมด้านขนาน', 2], ['สี่เหลี่ยมคางหมู', 1], ['สี่เหลี่ยมขนมเปียกปูน', 2]];
const lnG2 = () => { const sh = lnPk(LN_SHP), L4 = shuffle(['P', 'Q', 'R', 'S', 'X', 'Y', 'K', 'M']).slice(0, 4), s1 = L4[0] + L4[1], s2 = L4[2] + L4[3]; return [
  lnNum('shape', { q: `รูป${sh[0]}มีด้านที่ขนานกันกี่คู่`, a: sh[1], unit: 'คู่', hint: sh[1] === 1 ? 'คางหมูมีด้านคู่ขนานคู่เดียว' : 'ด้านตรงข้ามขนานกันทั้งสองคู่', sig: sh[0], diff: 2 }),
  lnOpt('write', { q: `ข้อใดเขียนแทน "${s1} ขนานกับ ${s2}" ได้ถูกต้อง`, opts: [`${s1} // ${s2}`, `${s1} ⊥ ${s2}`, `${s1} = ${s2}`], right: `${s1} // ${s2}`, nw: 1, hint: '// แทนขนาน ⊥ แทนตั้งฉาก', sig: 'w' + s1 + s2, diff: 2 }),
  lnNum('cube', { q: 'ลูกบาศก์มีขอบ 12 เส้น ขอบที่ขนานกับขอบเส้นหนึ่ง (ไม่นับตัวเอง) มีกี่เส้น', a: 3, unit: 'เส้น', hint: 'ขอบในทิศเดียวกันมี 4 เส้น', sig: 'cb', diff: 5 }),
  lnOpt('perp', { q: `${s1} ⊥ t และ ${s2} ⊥ t บนระนาบเดียวกัน ${s1} กับ ${s2} เป็นอย่างไร`, opts: [`${s1} // ${s2}`, `${s1} ⊥ ${s2}`, 'บอกไม่ได้'], right: `${s1} // ${s2}`, nw: 1, hint: 'ตั้งฉากกับเส้นเดียวกัน ไม่มีทางตัดกัน', sig: 'pp' + s1, diff: 4 }),
  lnOpt('def', { q: 'เส้นตรงสองเส้นขนานกัน หมายถึงข้อใด', opts: ['อยู่บนระนาบเดียวกันและไม่ตัดกัน', 'ไม่ตัดกันเท่านั้น', 'ยาวเท่ากันและไม่ตัดกัน'], right: 'อยู่บนระนาบเดียวกันและไม่ตัดกัน', keep: 1, hint: 'ต้องครบสองเงื่อนไข', sig: 'd', diff: 1 }),
  lnOpt('sym', { q: 'AB // CD อ่านว่าอย่างไร', opts: ['AB ขนานกับ CD', 'AB ตั้งฉากกับ CD', 'AB ยาวเท่ากับ CD'], right: 'AB ขนานกับ CD', hint: 'สัญลักษณ์ // แทนคำว่าขนาน', sig: 'sy', diff: 1 }),
  lnOpt('arrow', { q: 'ลูกศรเล็ก ๆ บนเส้น ℓ และ m ในรูปบอกอะไร', fig: lnFig({ par: 1, th: 64 }), opts: ['ℓ // m', 'ℓ ยาวเท่ากับ m', 'ℓ ตั้งฉากกับ t'], right: 'ℓ // m', nw: 1, hint: 'ลูกศรแบบเดียวกันบอกว่าเส้นขนานกัน', sig: 'ar', diff: 2 }),
  lnOpt('life', { q: 'สิ่งใดเป็นตัวอย่างของเส้นขนาน', opts: ['รางรถไฟสองข้าง', 'ใบกรรไกรที่กางออก', 'เข็มนาฬิกาตอน 3 นาฬิกา'], right: 'รางรถไฟสองข้าง', hint: 'ห่างกันเท่าเดิมตลอด ไม่มาบรรจบกัน', sig: 'lf', diff: 1 }),
  lnTF('ถ้า AB // CD แล้ว CD // AB', true, 'สลับข้างได้', 2),
  lnTF('เส้นตรงสองเส้นที่ไม่ตัดกัน ขนานกันเสมอ แม้ไม่อยู่บนระนาบเดียวกัน', false, 'เส้นตรงที่อยู่คนละระนาบ (เช่น ขอบโต๊ะกับขอบเพดานที่ไขว้กัน) ไม่ตัดกันแต่ไม่ขนาน', 4),
  lnTF('ถ้า AB // CD และ P, Q อยู่บน AB แล้ว PQ // CD', true, 'ส่วนของเส้นตรงที่เป็นส่วนหนึ่งของเส้นขนานก็ขนานด้วย', 3),
  lnTF('บนระนาบเดียวกัน เส้นตรงสองเส้นที่ตั้งฉากกับเส้นตรงเส้นเดียวกัน ขนานกัน', true, 'มุมสมนัยเป็นมุมฉากเท่ากัน จึงขนาน', 5),
  lnOpt('same', { q: 'ถ้า ℓ // m และ m // n (อยู่บนระนาบเดียวกัน) แล้ว ℓ กับ n เป็นอย่างไร', opts: ['ℓ // n', 'ℓ ตัดกับ n', 'บอกไม่ได้'], right: 'ℓ // n', nw: 1, hint: 'ขนานกับเส้นเดียวกัน จึงขนานกันเอง', sig: 'tr', diff: 5 }),
  lnOpt('notpar', { q: 'จากรูป ℓ กับ m ขนานกันหรือไม่', fig: lnFig({ th: 66, tilt: 9 }), opts: ['ไม่ขนาน เพราะถ้าลากต่อออกไปจะตัดกัน', 'ขนาน เพราะในรูปยังไม่ตัดกัน', 'ขนาน เพราะมีเส้น t ตัดผ่าน'], right: 'ไม่ขนาน เพราะถ้าลากต่อออกไปจะตัดกัน', hint: 'เส้นตรงยาวไม่สิ้นสุด ดูว่าเส้นค่อย ๆ เข้าหากันไหม', sig: 'np', diff: 4 })]; };

/* ③ ระยะห่างระหว่างเส้นขนาน */
const lnG3 = () => { const h = lnR(3, 9), b = lnR(5, 12), h2 = lnR(3, 8), d1 = lnR(3, 6);
  return [
    lnOpt('def', { q: 'ระยะห่างระหว่างเส้นขนานวัดอย่างไร', opts: ['วัดตามแนวที่ตั้งฉากกับเส้นทั้งสอง', 'วัดตามแนวเฉียงใดก็ได้', 'วัดความยาวของเส้นขนาน'], right: 'วัดตามแนวที่ตั้งฉากกับเส้นทั้งสอง', keep: 1, hint: 'ระยะที่สั้นที่สุดคือแนวตั้งฉาก', sig: 'd', diff: 1 }),
    lnOpt('which', { q: 'ส่วนของเส้นตรงใดแสดงระยะห่างระหว่าง AB กับ CD', fig: lnDist({ segs: [[120, 0, 'EF'], [260, 70, 'EG']] }), opts: ['EF', 'EG', 'ทั้ง EF และ EG'], right: 'EF', nw: 1, keep: 1, hint: 'ต้องตั้งฉาก (มีเครื่องหมายมุมฉาก)', sig: 'w', diff: 2 }),
    lnNum('same', { q: `AB // CD ระยะห่างที่วัดจากจุด E บน AB ยาว ${h} ซม. ระยะห่างที่วัดจากจุด X บน AB ยาวกี่เซนติเมตร`, fig: lnDist({ segs: [[110, 0, `${h} ซม.`], [300, 0, '?']] }), a: h, unit: 'ซม.', hint: 'เส้นขนานห่างกันเท่ากันตลอด', sig: 's' + h, diff: 2 }),
    lnTF('ถ้าเส้นตรงสองเส้นขนานกัน ระยะห่างที่วัดจากจุดต่าง ๆ จะเท่ากันเสมอ', true, 'เป็นสมบัติของเส้นขนาน', 2),
    lnOpt('conv', { q: `วัดระยะห่างระหว่าง AB กับ CD จากสองจุดบน AB ได้ ${d1} ซม. และ ${d1 + 2} ซม. สรุปได้ว่าอย่างไร`, opts: ['AB ไม่ขนานกับ CD', 'AB // CD', 'บอกไม่ได้เลย'], right: 'AB ไม่ขนานกับ CD', hint: 'ถ้าขนาน ระยะห่างต้องเท่ากันทุกจุด', sig: 'c' + d1, diff: 3 }),
    lnTF('ถ้าระยะห่างระหว่างเส้นตรงสองเส้น (บนระนาบเดียวกัน) ที่วัดจากจุดต่าง ๆ เท่ากันเสมอ แล้วเส้นทั้งสองขนานกัน', true, 'เป็นบทกลับของสมบัติข้างบน', 4),
    lnNum('para', { q: `รูปสี่เหลี่ยมด้านขนานมีฐานยาว ${b} ซม. และด้านคู่ขนานห่างกัน ${h2} ซม. มีพื้นที่กี่ตารางเซนติเมตร`, a: b * h2, unit: 'ตร.ซม.', hint: 'พื้นที่ = ฐาน × ระยะห่างระหว่างด้านคู่ขนาน (ความสูง)', sig: 'p' + b + h2, diff: 4 }),
    lnOpt('tri', { q: 'สามเหลี่ยม ABP กับ ABQ มีฐาน AB ร่วมกัน โดย P และ Q อยู่บนเส้นที่ขนานกับ AB พื้นที่ของสองรูปเป็นอย่างไร', opts: ['เท่ากัน เพราะความสูงเท่ากัน', 'ไม่เท่ากัน เพราะรูปร่างต่างกัน', 'บอกไม่ได้'], right: 'เท่ากัน เพราะความสูงเท่ากัน', hint: 'ความสูงคือระยะห่างระหว่างเส้นขนาน ซึ่งเท่ากันทุกจุด', sig: 'tr', diff: 6 }),
    lnNum('two', { q: `ℓ // m // n โดย ℓ ห่างจาก m ${h} ซม. และ m ห่างจาก n ${h2} ซม. (m อยู่ตรงกลาง) ℓ ห่างจาก n กี่เซนติเมตร`, a: h + h2, unit: 'ซม.', hint: 'วัดตามแนวตั้งฉากเส้นเดียวกัน แล้วบวกกัน', sig: 'tw' + h + h2, diff: 5 }),
    lnTF('ระยะห่างตามแนวเฉียงระหว่างเส้นขนาน ยาวกว่าระยะห่างตามแนวตั้งฉาก', true, 'แนวตั้งฉากสั้นที่สุด', 3)
  ]; };

/* ④ เส้นตัดและการเกิดมุม */
const lnG4 = () => { const th = lnR(50, 75), p = lnR(1, 8), q = lnPk([1, 2, 5, 6]), r = lnR(1, 8), a = lnR(48, 78);
  return [
    lnNum('cnt', { q: 'เส้นตัด t ตัดเส้นตรง ℓ และ m เกิดมุมทั้งหมดกี่มุม', fig: lnFig({ th, tilt: 0, nums: 1 }), a: 8, unit: 'มุม', hint: 'จุดตัดละ 4 มุม มี 2 จุดตัด', sig: 'c', diff: 1 }),
    lnOpt('def', { q: 'เส้นตัด (transversal) คืออะไร', opts: ['เส้นตรงที่ตัดเส้นตรงสองเส้นที่จุดสองจุด', 'เส้นตรงที่ขนานกับเส้นตรงสองเส้น', 'เส้นตรงที่ตั้งฉากกับเส้นอื่นเสมอ'], right: 'เส้นตรงที่ตัดเส้นตรงสองเส้นที่จุดสองจุด', hint: 'ไม่จำเป็นต้องตั้งฉาก', sig: 'd', diff: 1 }),
    lnOpt('pos', { q: `มุมใดอยู่${LN_POS[r]}`, fig: lnFig({ th, nums: 1 }), opts: ['มุม ' + r, 'มุม ' + lnPartner('vt', r), 'มุม ' + lnPartner('co', r)], right: 'มุม ' + r, hint: 'ดูว่าอยู่เหนือหรือใต้เส้น แล้วอยู่ซ้ายหรือขวาของ t', sig: 'p' + r, diff: 2 }),
    lnOpt('vt', { q: `มุม ${p} กับมุมใดเป็นมุมตรงข้าม`, fig: lnFig({ th, nums: 1 }), opts: lnNumOpts(lnPartner('vt', p), p, 'vt'), right: 'มุม ' + lnPartner('vt', p), hint: 'มุมตรงข้ามอยู่ที่จุดตัดเดียวกัน หันหน้าเข้าหากัน', sig: 'v' + p, diff: 3 }),
    lnNum('lp', { q: `มุม ${q} มีขนาด ${q === 2 || q === 6 ? th : 180 - th}° มุม ${q + 0 === 1 || q === 5 ? q + 1 : q - 1} มีขนาดกี่องศา (ℓ กับ m ไม่จำเป็นต้องขนาน)`, fig: lnFig({ th, tilt: 7, lab: { [q]: `${q === 2 || q === 6 ? th : 180 - th}°`, [q === 1 || q === 5 ? q + 1 : q - 1]: '?' }, hi: [q === 1 || q === 5 ? q + 1 : q - 1] }), a: q === 2 || q === 6 ? 180 - th : th, unit: 'องศา', hint: 'สองมุมนี้อยู่บนเส้นตรงเดียวกัน รวมกัน 180°', sig: 'lp' + q + th, diff: 3 }),
    lnTF('เส้นตัดอาจตัดเส้นตรงสองเส้นที่ไม่ขนานกันก็ได้', true, 'เส้นตัดคือเส้นที่ตัดเส้นตรงสองเส้น ไม่จำเป็นต้องขนาน', 2),
    lnNum('sum4', { q: 'มุมทั้ง 4 มุมที่จุดตัดหนึ่งจุด รวมกันได้กี่องศา', a: 360, unit: 'องศา', hint: 'มุมรอบจุด', sig: 's4', diff: 2 }),
    lnNum('vt2', { q: `มุม 5 มีขนาด ${a}° มุม 8 มีขนาดกี่องศา`, fig: lnFig({ th: a, tilt: -6, lab: { 5: `${a}°`, 8: '?' }, hi: [8] }), a: a, unit: 'องศา', hint: 'มุม 5 กับมุม 8 เป็นมุมตรงข้าม', sig: 'v2' + a, diff: 4 }),
    lnOpt('where', { q: 'มุม 6 อยู่ที่ตำแหน่งใด', fig: lnFig({ th, nums: 1 }), opts: [LN_POS[6], LN_POS[4], LN_POS[7]], right: LN_POS[6], hint: 'มุม 5–8 อยู่ที่จุดตัดบนเส้น m', sig: 'wh', diff: 3 }),
    lnNum('three', { q: `จากรูป ถ้ามุม 1 = ${180 - a}° มุม 1 + มุม 2 + มุม 3 รวมกันกี่องศา`, fig: lnFig({ th: a, tilt: 5, nums: 1 }), a: (180 - a) + a + a, unit: 'องศา', hint: `มุม 2 = มุม 3 = 180 − ${180 - a} (มุมตรงข้ามกัน)`, sig: 'th' + a, diff: 6 })
  ]; };

/* ⑤ มุมภายในและมุมภายนอก */
const lnG5 = () => { const th = lnR(52, 72), ps = shuffle([1, 2, 3, 4, 5, 6, 7, 8]);
  const io = p => lnOpt('io', { q: `มุม ${p} เป็นมุมภายในหรือมุมภายนอก`, fig: lnFig({ th, nums: 1, hi: [p] }), opts: ['มุมภายใน', 'มุมภายนอก', 'ไม่เป็นทั้งสองอย่าง'], right: lnIn(p) ? 'มุมภายใน' : 'มุมภายนอก', keep: 1, hint: 'มุมภายในอยู่ระหว่างเส้น ℓ กับ m', sig: 'io' + p, diff: 2 });
  return [
    lnOpt('def', { q: 'มุมภายในคือมุมที่อยู่ที่ใด', opts: ['ระหว่างเส้น ℓ กับเส้น m', 'นอกเส้น ℓ และ m', 'ทางซ้ายของเส้นตัด'], right: 'ระหว่างเส้น ℓ กับเส้น m', keep: 1, hint: 'ภายใน = อยู่ในช่องระหว่างเส้นทั้งสอง', sig: 'd', diff: 1 }),
    io(ps[0]), io(ps[1]), io(ps[2]),
    lnOpt('set', { q: 'มุมภายในมีมุมใดบ้าง', fig: lnFig({ th, nums: 1 }), opts: ['มุม 3, 4, 5, 6', 'มุม 1, 2, 7, 8', 'มุม 1, 3, 5, 7'], right: 'มุม 3, 4, 5, 6', keep: 1, hint: 'อยู่ระหว่างเส้น ℓ กับ m', sig: 's', diff: 3 }),
    lnOpt('setx', { q: 'มุมภายนอกมีมุมใดบ้าง', fig: lnFig({ th, nums: 1 }), opts: ['มุม 1, 2, 7, 8', 'มุม 3, 4, 5, 6', 'มุม 2, 4, 6, 8'], right: 'มุม 1, 2, 7, 8', keep: 1, hint: 'อยู่นอกช่องระหว่างเส้น', sig: 'sx', diff: 3 }),
    lnNum('cnt', { q: 'เมื่อเส้นตัดตัดเส้นตรงสองเส้น เกิดมุมภายในกี่มุม', a: 4, unit: 'มุม', hint: 'ที่จุดตัดละ 2 มุม', sig: 'c', diff: 2 }),
    lnTF('มุมภายในอยู่ระหว่างเส้นตรงสองเส้นที่ถูกตัด ไม่ว่าเส้นทั้งสองจะขนานกันหรือไม่', true, 'การเรียกชื่อมุมขึ้นกับตำแหน่ง ไม่ขึ้นกับการขนาน', 4),
    lnOpt('side', { q: 'มุมภายในที่อยู่ทางขวาของเส้นตัด t มีมุมใดบ้าง', fig: lnFig({ th, nums: 1 }), opts: ['มุม 4 กับมุม 6', 'มุม 3 กับมุม 5', 'มุม 2 กับมุม 8'], right: 'มุม 4 กับมุม 6', hint: 'ภายใน (3, 4, 5, 6) และอยู่ฝั่งขวาของ t', sig: 'sd', diff: 4 }),
    lnOpt('ext2', { q: 'มุมภายนอกที่อยู่ทางซ้ายของเส้นตัด t มีมุมใดบ้าง', fig: lnFig({ th, nums: 1 }), opts: ['มุม 1 กับมุม 7', 'มุม 3 กับมุม 5', 'มุม 2 กับมุม 8'], right: 'มุม 1 กับมุม 7', hint: 'ภายนอก (1, 2, 7, 8) และอยู่ฝั่งซ้ายของ t', sig: 'e2', diff: 5 })
  ]; };

/* ⑥–⑩ ความสัมพันธ์แต่ละแบบ: ชุดข้อแบบเดียวกัน (รู้จัก → เข้าใจ → คำนวณ → ประยุกต์) */
const lnRel = kind => { const th = lnR(48, 76), pr = lnPk(LN_P[kind]), [p, q] = lnR(0, 1) ? pr : [pr[1], pr[0]], eq = LN_EQ[kind], vp = lnVal(p, th), vq = lnVal(q, th), x = lnR(14, 34), name = LN_T[kind];
  const pr2 = lnPk(LN_P[kind].filter(z => z !== pr)) || pr, other = lnPk(['co', 'ai', 'ae', 'ci', 'ce'].filter(k => k !== kind)), op = lnPk(LN_P[other]);
  const k1 = lnR(2, 4), c1 = lnR(5, 30); /* สมการ: (k1·x + c1)° กับอีกมุม */
  const rhs = eq ? (k1 * x + c1) : 180 - (k1 * x + c1), tilt = lnPk([-8, 8]);
  return [
    lnOpt('name', { q: `มุม ${p} กับมุม ${q} เป็นมุมคู่ใด`, fig: lnFig({ th, nums: 1, hi: [p, q] }), opts: lnTypeOpts(name), right: name, hint: { co: 'อยู่ตำแหน่งเดียวกันของแต่ละจุดตัด', ai: 'อยู่ระหว่างเส้นทั้งสอง คนละข้างของเส้นตัด', ae: 'อยู่นอกเส้นทั้งสอง คนละข้างของเส้นตัด', ci: 'อยู่ระหว่างเส้นทั้งสอง ข้างเดียวกันของเส้นตัด', ce: 'อยู่นอกเส้นทั้งสอง ข้างเดียวกันของเส้นตัด' }[kind], sig: 'n' + p + q, diff: 1 }),
    lnOpt('mate', { q: `มุมใดเป็น${name}กับมุม ${pr2[0]}`, fig: lnFig({ th, nums: 1, hi: [pr2[0]] }), opts: lnNumOpts(pr2[1], pr2[0], kind), right: 'มุม ' + pr2[1], hint: `ดูตำแหน่งของ${name}`, sig: 'm' + pr2[0], diff: 2 }),
    lnOpt('notk', { q: `มุม ${op[0]} กับมุม ${op[1]} เป็น${name}หรือไม่`, fig: lnFig({ th, nums: 1, hi: op }), opts: [`ไม่เป็น (เป็น${LN_T[other]})`, `เป็น${name}`, 'บอกไม่ได้'], right: `ไม่เป็น (เป็น${LN_T[other]})`, hint: 'ดูว่าอยู่ภายใน/ภายนอก และข้างเดียวกัน/คนละข้างของเส้นตัด', sig: 'k' + op.join(), diff: 3 }),
    lnOpt('rule', { q: `ถ้า ℓ // m แล้ว${name}มีความสัมพันธ์กันอย่างไร`, opts: eq ? ['มีขนาดเท่ากัน', 'รวมกันได้ 180°', 'รวมกันได้ 90°'] : ['รวมกันได้ 180°', 'มีขนาดเท่ากัน', 'รวมกันได้ 90°'], right: eq ? 'มีขนาดเท่ากัน' : 'รวมกันได้ 180°', keep: 1, hint: eq ? 'สองมุมหันไปทางเดียวกันกับเส้น' : 'มุมหนึ่งแหลม อีกมุมป้าน', sig: 'r', diff: 2 }),
    lnNum('val', { q: `ℓ // m และมุม ${p} = ${vp}° มุม ${q} มีขนาดกี่องศา`, fig: lnFig({ th, par: 1, lab: { [p]: `${vp}°`, [q]: '?' }, hi: [q] }), a: vq, unit: 'องศา', hint: eq ? `${name}เท่ากัน` : `${name}รวมกันได้ 180°: 180 − ${vp}`, sig: 'v' + p + th, diff: 3 }),
    lnTF(`${name}${eq ? 'มีขนาดเท่ากัน' : 'รวมกันได้ 180°'}เสมอ แม้ ℓ กับ m ไม่ขนานกัน`, false, 'สมบัตินี้ใช้ได้เมื่อ ℓ // m เท่านั้น', 4),
    lnOpt('np', { q: `ถ้า ℓ กับ m ไม่ขนานกัน และมุม ${p} = ${vp}° มุม ${q} มีขนาดเท่าใด`, fig: lnFig({ th, tilt, lab: { [p]: `${vp}°`, [q]: '?' }, hi: [q] }), opts: ['บอกไม่ได้จากข้อมูลนี้', `${vq}°`, `${eq ? 180 - vp : vp}°`], right: 'บอกไม่ได้จากข้อมูลนี้', hint: 'ไม่ขนาน ใช้สมบัติของเส้นขนานไม่ได้', sig: 'np' + p + th, diff: 5 }),
    lnNum('val2', { q: `ℓ // m และมุม ${pr2[1]} = ${lnVal(pr2[1], th)}° มุม ${pr2[0]} มีขนาดกี่องศา`, fig: lnFig({ th, par: 1, nums: 1, lab: { [pr2[1]]: `${lnVal(pr2[1], th)}°`, [pr2[0]]: '?' } }), a: lnVal(pr2[0], th), unit: 'องศา', hint: `มุม ${pr2[0]} กับมุม ${pr2[1]} เป็น${name}`, sig: 'v2' + pr2.join() + th, diff: 4 }),
    lnNum('x', { q: `ℓ // m มุม ${p} = (${k1}x + ${c1})° และมุม ${q} = ${rhs}° ค่า x เท่ากับเท่าใด`, fig: lnFig({ th, par: 1, lab: { [p]: `${k1}x + ${c1}`, [q]: `${rhs}°` }, hi: [p] }), a: x, hint: eq ? `${name}เท่ากัน: ${k1}x + ${c1} = ${rhs}` : `${name}รวมกัน 180°: ${k1}x + ${c1} + ${rhs} = 180`, sig: 'x' + k1 + c1 + x, diff: 6 }),
    lnNum('far', { q: `ℓ // m และมุม ${p} = ${vp}° มุม ${lnPartner('vt', q)} มีขนาดกี่องศา`, fig: lnFig({ th, par: 1, nums: 1, lab: { [p]: `${vp}°`, [lnPartner('vt', q)]: '?' } }), a: vq, unit: 'องศา', hint: `หามุม ${q} ก่อน (${name}) แล้วใช้มุมตรงข้าม`, sig: 'f' + p + th, diff: 7 })
  ]; };
const lnG6 = () => lnRel('co'), lnG7 = () => lnRel('ai'), lnG8 = () => lnRel('ae'), lnG9 = () => lnRel('ci'), lnG10 = () => lnRel('ce');

/* ⑪ หามุมที่ไม่ทราบค่า */
const lnG11 = () => { const th = lnR(42, 78), its = [];
  const mk = (p, q, d) => lnNum('find', { q: `ℓ // m และมุม ${p} = ${lnVal(p, th)}° มุม ${q} มีขนาดกี่องศา`, fig: lnFig({ th, par: 1, nums: 1, lab: { [p]: `${lnVal(p, th)}°`, [q]: '?' } }), a: lnVal(q, th), unit: 'องศา', hint: `มุม ${p} กับมุม ${q}: ${LN_T[lnKind(p, q)] || 'ใช้มุมอื่นช่วยเป็นทอด ๆ'}`, sig: `${p}-${q}-${th}`, diff: d });
  const pairs = shuffle([[2, 6], [3, 6], [4, 6], [1, 8], [2, 7], [1, 7], [3, 5], [4, 8], [2, 3], [5, 8]]).slice(0, 5); pairs.forEach(([p, q], i) => its.push(mk(p, q, 2 + i)));
  const t2 = lnR(40, 80);
  its.push(lnNum('sum', { q: `ℓ // m และมุม 3 = ${t2}° มุม 5 + มุม 6 รวมกันกี่องศา`, fig: lnFig({ th: t2, par: 1, nums: 1, lab: { 3: `${t2}°` } }), a: 180, unit: 'องศา', hint: 'มุม 5 กับมุม 6 อยู่บนเส้นตรง m', sig: 'sm' + t2, diff: 3 }));
  its.push(lnNum('two', { q: `ℓ // m และมุม 1 = ${180 - th}° มุม 6 + มุม 7 มีขนาดรวมกี่องศา`, fig: lnFig({ th, par: 1, nums: 1, lab: { 1: `${180 - th}°` } }), a: 2 * th, unit: 'องศา', hint: `มุม 6 = มุม 7 = ${th}°`, sig: 'tw' + th, diff: 6 }));
  its.push(lnOpt('wrong', { q: `ℓ // m และมุม 2 = ${th}° นักเรียนคนหนึ่งตอบว่ามุม 5 = ${th}° เพราะ "เป็นมุมแย้ง" ข้อใดถูก`, fig: lnFig({ th, par: 1, nums: 1, lab: { 2: `${th}°` } }), opts: [`ผิด มุม 5 = ${180 - th}° (สมนัยกับมุม 1)`, 'ถูกแล้ว', `ผิด มุม 5 = ${90 - th > 0 ? 90 - th : th / 2}°`], right: `ผิด มุม 5 = ${180 - th}° (สมนัยกับมุม 1)`, hint: 'มุม 2 กับมุม 5 ไม่ได้เป็นคู่มุมแย้ง', sig: 'w' + th, diff: 6 }));
  its.push(lnNum('allx', { q: `ℓ // m และมุม 8 = ${180 - th}° มีมุมกี่มุม (จาก 8 มุม) ที่มีขนาด ${180 - th}°`, fig: lnFig({ th, par: 1, nums: 1, lab: { 8: `${180 - th}°` } }), a: 4, unit: 'มุม', hint: 'ถ้าขนาน มุมทั้ง 8 มีแค่สองขนาด', sig: 'al' + th, diff: 7 }));
  its.push(lnTF('ถ้า ℓ // m และรู้ขนาดของมุมหนึ่งมุม จะหาขนาดของมุมที่เหลือได้ครบทั้ง 8 มุม', true, 'ทุกมุมเท่ากับมุมนั้น หรือรวมกับมุมนั้นได้ 180°', 4));
  return its; };

/* ⑫ หาค่าตัวแปร */
const lnG12 = () => { const out = [];
  const eqQ = (kind, d) => { const pr = lnPk(LN_P[kind]), [p, q] = lnR(0, 1) ? pr : [pr[1], pr[0]], x = lnR(12, 30), a = lnR(2, 4), b = lnR(3, 25), c = lnR(1, a - 1 || 1), eq = LN_EQ[kind];
    if (eq) { const d2 = (a - c) * x + b; /* a·x + b = c·x + d2 */ return lnNum('eq', { q: `ℓ // m มุม ${p} = (${a}x + ${b})° และมุม ${q} = (${c > 1 ? c : ''}x + ${d2})° ค่า x เท่ากับเท่าใด`, fig: lnFig({ th: 60, par: 1, lab: { [p]: `${a}x + ${b}`, [q]: `${c > 1 ? c : ''}x + ${d2}` }, hi: [p, q] }), a: x, hint: `${LN_T[kind]}เท่ากัน: ${a}x + ${b} = ${c > 1 ? c : ''}x + ${d2}`, sig: kind + a + b + c + x, diff: d }); }
    const s = 180 - (a * x + b); return lnNum('sum', { q: `ℓ // m มุม ${p} = (${a}x + ${b})° และมุม ${q} = (x + ${s - x})° ค่า x เท่ากับเท่าใด`, fig: lnFig({ th: 60, par: 1, lab: { [p]: `${a}x + ${b}`, [q]: `x + ${s - x}` }, hi: [p, q] }), a: x, hint: `${LN_T[kind]}รวมกัน 180°: (${a}x + ${b}) + (x + ${s - x}) = 180`, sig: kind + a + b + x, diff: d }); };
  const x0 = lnR(20, 40);
  out.push(lnNum('easy', { q: `ℓ // m มุม 2 = x° และมุม 6 = ${2 * x0 + 10}° ค่า x เท่ากับเท่าใด`, fig: lnFig({ th: 2 * x0 + 10 > 90 ? 70 : 2 * x0 + 10, par: 1, lab: { 2: 'x', 6: `${2 * x0 + 10}°` }, hi: [2, 6] }), a: 2 * x0 + 10, hint: 'มุมสมนัยเท่ากัน', sig: 'e' + x0, diff: 1 }));
  out.push(eqQ('co', 2), eqQ('ai', 3), eqQ('ae', 4), eqQ('ci', 4), eqQ('ce', 5));
  const y = lnR(10, 25), x = lnR(15, 30), th = 2 * x + 10 < 90 ? 2 * x + 10 : 70;
  out.push(lnNum('then', { q: `ℓ // m มุม 3 = (2x + 10)° และมุม 6 = ${2 * x + 10}° แล้วมุม 5 มีขนาดกี่องศา`, a: 180 - (2 * x + 10), unit: 'องศา', hint: 'หา x ก็ได้ แต่ไม่จำเป็น: มุม 5 กับมุม 3 เป็นมุมภายในข้างเดียวกัน', sig: 'th' + x, diff: 5 }));
  out.push(lnNum('xy', { q: `ℓ // m มุม 2 = (3x)° มุม 6 = (x + ${2 * y})° ค่า x เท่ากับเท่าใด`, a: y, hint: `มุมสมนัยเท่ากัน: 3x = x + ${2 * y}`, sig: 'xy' + y, diff: 5 }));
  out.push(lnNum('both', { q: 'ℓ // m มุม 3 = (2x)° มุม 6 = (x + y)° และมุม 5 = (3y)° ค่า x เท่ากับเท่าใด', fig: lnFig({ th: 72, par: 1, lab: { 3: '2x', 6: 'x + y', 5: '3y' }, hi: [3] }), a: 36, hint: 'มุม 3 = มุม 6 (แย้งภายใน) ได้ x = y แล้วมุม 3 + มุม 5 = 180° (ภายในข้างเดียวกัน): 2x + 3x = 180', sig: 'b', diff: 7 }));
  out.push(lnTF('ถ้า ℓ // m และมุมภายในข้างเดียวกันคู่หนึ่งเป็น (2x)° กับ (x)° แล้ว x = 60', true, '2x + x = 180 ได้ x = 60', 4));
  return out; };

/* ⑬ โจทย์ผสม (หลายขั้น + เส้นช่วย) */
const lnG13 = () => { const a = lnR(25, 55), c = lnR(25, 55), th = lnR(50, 70), b = lnR(30, 60), t2 = lnR(100, 130);
  return [
    lnNum('zig', { q: 'AB // CD จากรูป ∠AEC มีขนาดกี่องศา', fig: lnZig({ aa: a, cc: c, a: `${a}°`, c: `${c}°`, x: '?' }), a: a + c, unit: 'องศา', hint: 'ลากเส้นช่วยผ่าน E ขนานกับ AB แล้วใช้มุมแย้งสองครั้ง', sig: 'z' + a + c, diff: 3 }),
    lnOpt('aux', { q: 'AB // CD ถ้าต้องการหา ∠AEC ควรลากเส้นช่วยแบบใด', fig: lnZig({ aa: a, cc: c, a: `${a}°`, c: `${c}°`, x: '?' }), opts: ['ลากผ่าน E ขนานกับ AB', 'ลากจาก A ตั้งฉากกับ CD', 'ต่อ AE ออกไปเท่าไรก็ได้'], right: 'ลากผ่าน E ขนานกับ AB', hint: 'เส้นช่วยแบ่ง ∠AEC เป็นสองมุมแย้ง', sig: 'ax', diff: 2 }),
    lnNum('zigx', { q: `AB // CD ∠AEC = ${a + c}° และมุมที่ A = ${a}° มุมที่ C มีขนาดกี่องศา`, fig: lnZig({ aa: a, cc: c, a: `${a}°`, c: '?', x: `${a + c}°` }), a: c, unit: 'องศา', hint: '∠AEC = มุมที่ A + มุมที่ C', sig: 'zx' + a + c, diff: 4 }),
    lnNum('zigv', { q: `AB // CD มุมที่ A = (x + ${a - 10})° มุมที่ C = ${c}° และ ∠AEC = ${a + c}° ค่า x เท่ากับเท่าใด`, fig: lnZig({ aa: a, cc: c, a: `x + ${a - 10}`, c: `${c}°`, x: `${a + c}°` }), a: 10, hint: `(x + ${a - 10}) + ${c} = ${a + c}`, sig: 'zv' + a + c, diff: 6 }),
    lnNum('two', { q: `ℓ // m มุม 1 = ${180 - th}° หามุม 6`, fig: lnFig({ th, par: 1, nums: 1, lab: { 1: `${180 - th}°`, 6: '?' } }), a: th, unit: 'องศา', hint: 'มุม 1 → มุม 5 (สมนัย) → มุม 6 (รวมกันเป็นมุมตรง)', sig: 'tw' + th, diff: 3 }),
    lnNum('tri', { q: `เส้นตรง ℓ // m ถูกตัดด้วยเส้นตัดสองเส้นที่พบกันบน ℓ เกิดสามเหลี่ยม มุมที่ฐานบน m เป็น ${b}° และ ${b + 20}° มุมยอดบน ℓ มีขนาดกี่องศา`, a: 180 - b - (b + 20), unit: 'องศา', hint: 'มุมภายในของสามเหลี่ยมรวมกันได้ 180°', sig: 'tr' + b, diff: 4 }),
    lnNum('alt2', { q: `AB // CD และ AD เป็นเส้นตัด ∠BAD = ${b}° ∠ADC มีขนาดกี่องศา`, a: b, unit: 'องศา', hint: '∠BAD กับ ∠ADC เป็นมุมแย้ง (A, D อยู่คนละเส้น)', sig: 'a2' + b, diff: 3 }),
    lnNum('trap', { q: `รูปสี่เหลี่ยมคางหมู ABCD มี AB // DC ถ้า ∠A = ${t2}° ∠D มีขนาดกี่องศา`, a: 180 - t2, unit: 'องศา', hint: '∠A กับ ∠D เป็นมุมภายในข้างเดียวกัน (AD เป็นเส้นตัด)', sig: 'tp' + t2, diff: 5 }),
    lnNum('pgram', { q: `รูปสี่เหลี่ยมด้านขนาน ABCD มี ∠A = ${t2}° ∠C มีขนาดกี่องศา`, a: t2, unit: 'องศา', hint: `∠B = 180 − ${t2} (ภายในข้างเดียวกัน) แล้ว ∠C = 180 − ∠B`, sig: 'pg' + t2, diff: 6 }),
    lnNum('zig3', { q: `AB // CD จุด E อยู่ทางขวาของ A และ C โดย ∠AEC = 90° ถ้ามุมที่ A เท่ากับ 2 เท่าของมุมที่ C มุมที่ A มีขนาดกี่องศา`, fig: lnZig({ aa: 60, cc: 30, a: '2y', c: 'y', x: '90°' }), a: 60, unit: 'องศา', hint: '2y + y = 90 ได้ y = 30', sig: 'z3', diff: 7 })
  ]; };

/* ⑭ บทกลับ: ใช้มุมพิสูจน์ว่าเส้นขนาน */
const lnG14 = () => { const th = lnR(52, 76), d = lnR(2, 6);
  const isPar = (p, q, vp, vq) => { const k = lnKind(p, q); return LN_EQ[k] ? vp === vq : vp + vq === 180; };
  const judge = (kind, par, dd) => { const pr = lnPk(LN_P[kind]), [p, q] = pr, vp = lnVal(p, th), vq = par ? lnVal(q, th) : lnVal(q, th) + (LN_EQ[kind] ? d : d);
    return lnOpt('judge', { q: `มุม ${p} = ${vp}° และมุม ${q} = ${vq}° เส้น ℓ กับ m ขนานกันหรือไม่`, fig: lnFig({ th, tilt: par ? 0 : -2.5, lab: { [p]: `${vp}°`, [q]: `${vq}°` }, hi: [p, q] }), opts: par ? [`ขนาน เพราะ${LN_T[kind]}${LN_EQ[kind] ? 'เท่ากัน' : 'รวมกันได้ 180°'}`, 'ไม่ขนาน', 'บอกไม่ได้'] : [`ไม่ขนาน เพราะ${LN_T[kind]}${LN_EQ[kind] ? 'ไม่เท่ากัน' : 'รวมกันไม่ได้ 180°'}`, `ขนาน เพราะ${LN_T[kind]}${LN_EQ[kind] ? 'เท่ากัน' : 'รวมกันได้ 180°'}`, 'บอกไม่ได้'], right: par ? `ขนาน เพราะ${LN_T[kind]}${LN_EQ[kind] ? 'เท่ากัน' : 'รวมกันได้ 180°'}` : `ไม่ขนาน เพราะ${LN_T[kind]}${LN_EQ[kind] ? 'ไม่เท่ากัน' : 'รวมกันไม่ได้ 180°'}`, hint: 'ภาพที่ดูขนานไม่ใช่หลักฐาน ให้ดูขนาดของมุม', sig: kind + par + th + p, diff: dd }); };
  return [
    lnOpt('fwd', { q: 'ข้อใดเป็น<b>บทกลับ</b>ของ "ถ้า ℓ // m แล้วมุมแย้งภายในเท่ากัน"', opts: ['ถ้ามุมแย้งภายในเท่ากัน แล้ว ℓ // m', 'ถ้า ℓ // m แล้วมุมสมนัยเท่ากัน', 'ถ้ามุมแย้งภายในไม่เท่ากัน แล้ว ℓ // m'], right: 'ถ้ามุมแย้งภายในเท่ากัน แล้ว ℓ // m', hint: 'บทกลับ: สลับส่วน "ถ้า" กับส่วน "แล้ว"', sig: 'f', diff: 1 }),
    lnOpt('use', { q: 'ต้องการ<b>พิสูจน์</b>ว่า ℓ // m ใช้ข้อใดได้', opts: ['แสดงว่ามุมสมนัยคู่หนึ่งเท่ากัน', 'แสดงว่ามุมตรงข้ามเท่ากัน', 'วัดดูว่าในรูปไม่ตัดกัน'], right: 'แสดงว่ามุมสมนัยคู่หนึ่งเท่ากัน', hint: 'มุมตรงข้ามเท่ากันเสมอ ไม่ช่วยบอกว่าขนาน', sig: 'u', diff: 2 }),
    judge('co', true, 2), judge('ai', false, 3), judge('ci', true, 4), judge('ae', false, 5), judge('ce', true, 5),
    lnTF('ถ้ามุมภายในข้างเดียวกันคู่หนึ่งมีขนาดเท่ากัน แล้ว ℓ // m เสมอ', false, 'ต้อง<b>รวมกันได้ 180°</b> (เท่ากันได้เฉพาะตอนเป็นมุมฉากทั้งคู่)', 4),
    lnOpt('vt', { q: `มุม 1 = ${180 - th}° และมุม 4 = ${180 - th}° สรุปได้ว่า ℓ // m หรือไม่`, fig: lnFig({ th, tilt: 4, lab: { 1: `${180 - th}°`, 4: `${180 - th}°` }, hi: [1, 4] }), opts: ['สรุปไม่ได้ เพราะเป็นมุมตรงข้ามที่จุดตัดเดียวกัน', 'ขนาน เพราะมุมเท่ากัน', 'ไม่ขนาน'], right: 'สรุปไม่ได้ เพราะเป็นมุมตรงข้ามที่จุดตัดเดียวกัน', hint: 'สองมุมต้องอยู่คนละจุดตัด', sig: 'vt' + th, diff: 6 }),
    lnNum('make', { q: `มุม 3 = ${th}° มุม 6 ต้องมีขนาดกี่องศา จึงทำให้ ℓ // m`, fig: lnFig({ th, lab: { 3: `${th}°`, 6: '?' }, hi: [6] }), a: th, unit: 'องศา', hint: 'มุม 3 กับมุม 6 เป็นมุมแย้งภายใน ต้องเท่ากัน', sig: 'mk' + th, diff: 4 }),
    lnNum('makex', { q: `มุม 4 = (3x + 10)° และมุม 6 = (2x + 20)° ค่า x ต้องเป็นเท่าใด จึงทำให้ ℓ // m`, fig: lnFig({ th: 66, lab: { 4: '3x + 10', 6: '2x + 20' }, hi: [4, 6] }), a: 30, hint: 'มุมภายในข้างเดียวกันต้องรวมกันได้ 180°: 5x + 30 = 180', sig: 'mx', diff: 7 })
  ]; };

/* ⑮ พิสูจน์หลายขั้นตอน */
const LN_RS = { given: 'กำหนดให้', co: 'มุมสมนัยเท่ากัน (เส้นขนาน)', ai: 'มุมแย้งภายในเท่ากัน (เส้นขนาน)', vt: 'มุมตรงข้ามเท่ากัน', lp: 'มุมบนเส้นตรงรวมกัน 180°', cv: 'มุมแย้งภายในเท่ากัน จึงขนาน (บทกลับ)', cc: 'มุมสมนัยเท่ากัน จึงขนาน (บทกลับ)' };
const lnG15 = () => { const th = lnR(55, 75), a = lnR(50, 70);
  return [
    lnOpt('r1', { q: 'ในการพิสูจน์ บรรทัด "มุม 1 = มุม 4" มีเหตุผลว่าอะไร', fig: lnFig({ th, nums: 1, hi: [1, 4] }), opts: [LN_RS.vt, LN_RS.co, LN_RS.given], right: LN_RS.vt, hint: 'อยู่ที่จุดตัดเดียวกัน หันหน้าเข้าหากัน', sig: 'r1', diff: 1 }),
    lnOpt('r2', { q: 'รู้ว่า ℓ // m บรรทัด "มุม 2 = มุม 6" มีเหตุผลว่าอะไร', fig: lnFig({ th, par: 1, nums: 1, hi: [2, 6] }), opts: [LN_RS.co, LN_RS.ai, LN_RS.cc], right: LN_RS.co, hint: 'ใช้สมบัติไปข้างหน้า (รู้ว่าขนาน → มุม)', sig: 'r2', diff: 2 }),
    lnOpt('r3', { q: 'ได้ว่า "มุม 3 = มุม 6" แล้ว บรรทัดสรุป "ℓ // m" มีเหตุผลว่าอะไร', fig: lnFig({ th, nums: 1, hi: [3, 6] }), opts: [LN_RS.cv, LN_RS.ai, LN_RS.vt], right: LN_RS.cv, hint: 'ใช้บทกลับ (มุม → ขนาน)', sig: 'r3', diff: 3 }),
    lnOpt('chain', { q: 'กำหนดมุม 1 = มุม 8 (มุมแย้งภายนอก) ต้องการพิสูจน์ ℓ // m ขั้นตอนใดถูกต้อง', opts: ['มุม 1 = มุม 4 และมุม 8 = มุม 5 (มุมตรงข้าม) จึงได้มุม 4 = มุม 5 (แย้งภายใน) ดังนั้น ℓ // m', 'มุม 1 = มุม 8 จึงได้ ℓ // m เพราะเป็นมุมตรงข้าม', 'วัดรูปแล้วเส้นไม่ตัดกัน จึงขนาน'], right: 'มุม 1 = มุม 4 และมุม 8 = มุม 5 (มุมตรงข้าม) จึงได้มุม 4 = มุม 5 (แย้งภายใน) ดังนั้น ℓ // m', hint: 'เปลี่ยนมุมแย้งภายนอกเป็นมุมแย้งภายในด้วยมุมตรงข้าม', sig: 'ch', diff: 5 }),
    lnOpt('which', { q: `เส้นตัด t ตัด ℓ, m และ n ถ้ามุมสมนัยระหว่าง ℓ กับ m เท่ากัน (${a}° และ ${a}°) แต่ระหว่าง m กับ n เป็น ${a}° และ ${a + 4}° ข้อใดถูก`, opts: ['ℓ // m แต่ m ไม่ขนานกับ n', 'ℓ // m // n', 'ไม่มีคู่ใดขนานกัน'], right: 'ℓ // m แต่ m ไม่ขนานกับ n', hint: 'ตรวจทีละคู่', sig: 'wh' + a, diff: 4 }),
    lnOpt('order', { q: 'ลำดับการพิสูจน์ว่าเส้นสองเส้นขนานกันข้อใดถูกต้อง', opts: ['กำหนดให้ → หามุมคู่ที่เท่ากันพร้อมเหตุผล → สรุปว่าขนาน (บทกลับ)', 'สรุปว่าขนานก่อน → แล้วหามุมที่เท่ากัน', 'ใช้สมบัติของเส้นขนานตั้งแต่บรรทัดแรก'], right: 'กำหนดให้ → หามุมคู่ที่เท่ากันพร้อมเหตุผล → สรุปว่าขนาน (บทกลับ)', hint: 'ยังไม่รู้ว่าขนาน จึงใช้สมบัติเส้นขนานไม่ได้', sig: 'or', diff: 4 }),
    lnTF('เมื่อต้องพิสูจน์ว่า ℓ // m ห้ามเขียนเหตุผลว่า "มุมสมนัยเท่ากันเพราะเส้นขนาน" ก่อนพิสูจน์ได้ว่าขนาน', true, 'ใช้สิ่งที่ยังพิสูจน์ไม่ได้มาเป็นเหตุผลไม่ได้', 5),
    lnNum('step', { q: `มุม 2 = ${th}° และมุม 8 = ${180 - th}° ถ้าต้องการแสดงว่า ℓ // m จะใช้มุม 6 ซึ่งมีขนาดกี่องศา`, fig: lnFig({ th, nums: 1, lab: { 2: `${th}°`, 8: `${180 - th}°`, 6: '?' } }), a: th, unit: 'องศา', hint: 'มุม 6 กับมุม 8 รวมกันเป็นมุมตรง แล้วเทียบกับมุม 2 (สมนัย)', sig: 'st' + th, diff: 5 }),
    lnOpt('both', { q: 'รูปสี่เหลี่ยม ABCD มี ∠A + ∠B = 180° และ ∠B + ∠C = 180° สรุปได้ว่าอย่างไร', opts: ['AD // BC และ AB // DC', 'AB // DC เท่านั้น', 'AD // BC เท่านั้น'], right: 'AD // BC และ AB // DC', hint: '∠A กับ ∠B เป็นมุมภายในข้างเดียวกันของเส้นตัด AB → AD // BC; ∠B กับ ∠C → AB // DC', sig: 'bt', diff: 7 }),
    lnOpt('perp', { q: 'ℓ ⊥ t และ m ⊥ t (อยู่บนระนาบเดียวกัน) เหตุผลที่สรุปว่า ℓ // m คือข้อใด', opts: [LN_RS.cc + ' (90° = 90°)', LN_RS.vt, LN_RS.given], right: LN_RS.cc + ' (90° = 90°)', hint: 'มุมฉากทั้งคู่และอยู่ตำแหน่งเดียวกัน', sig: 'pp', diff: 6 })
  ]; };

/* ⑯ เส้นขนานกับรูปสามเหลี่ยม */
const lnG16 = () => { const A = lnR(40, 70), B = lnR(40, 70), C = 180 - A - B, e = lnR(100, 140), a2 = lnR(30, 60);
  return [
    lnNum('sum', { q: `∠A = ${A}° และ ∠B = ${B}° ∠C มีขนาดกี่องศา`, fig: lnTri({ A: `${A}°`, B: `${B}°`, C: '?' }), a: C, unit: 'องศา', hint: 'มุมภายในของสามเหลี่ยมรวมกันได้ 180°', sig: 's' + A + B, diff: 1 }),
    lnOpt('why', { q: 'ลาก DE ผ่าน C ขนานกับ AB ทำไม ∠DCA จึงเท่ากับ ∠A', fig: lnTri({ par: 1, A: `${A}°`, d: `${A}°` }), opts: ['เป็นมุมแย้งภายใน (DE // AB)', 'เป็นมุมสมนัย', 'เป็นมุมตรงข้าม'], right: 'เป็นมุมแย้งภายใน (DE // AB)', hint: 'AC เป็นเส้นตัด ∠DCA กับ ∠CAB อยู่คนละข้าง ภายในเส้นคู่ขนาน', sig: 'w' + A, diff: 2 }),
    lnOpt('proof', { q: 'ลาก DE ผ่านจุด C ของ △ABC ให้ขนานกับ AB ทำไม ∠A + ∠B + ∠ACB = 180°', opts: ['∠DCA + ∠ACB + ∠BCE เป็นมุมตรงบน DE และ ∠DCA = ∠A, ∠BCE = ∠B', 'วัดด้วยไม้โปรแทรกเตอร์แล้วได้ 180°', 'เพราะสามเหลี่ยมมี 3 มุม'], right: '∠DCA + ∠ACB + ∠BCE เป็นมุมตรงบน DE และ ∠DCA = ∠A, ∠BCE = ∠B', hint: 'มุมบนเส้นตรง DE รวมกัน 180°', sig: 'p', diff: 3 }),
    lnNum('ext', { q: `∠A = ${A}° และ ∠ACB = ${C}° มุมภายนอกที่ B มีขนาดกี่องศา`, fig: lnTri({ A: `${A}°`, C: `${C}°`, ext: '?' }), a: A + C, unit: 'องศา', hint: 'มุมภายนอก = ผลบวกของมุมภายในที่ไม่ใช่มุมประชิด', sig: 'e' + A + C, diff: 3 }),
    lnNum('extx', { q: `มุมภายนอกที่ B = ${e}° และ ∠A = ${a2}° ∠ACB มีขนาดกี่องศา`, fig: lnTri({ A: `${a2}°`, C: '?', ext: `${e}°` }), a: e - a2, unit: 'องศา', hint: `${e} = ${a2} + ∠ACB`, sig: 'ex' + e + a2, diff: 4 }),
    lnNum('iso', { q: `สามเหลี่ยมหน้าจั่วมีมุมยอด ${2 * a2}° มุมที่ฐานแต่ละมุมมีขนาดกี่องศา`, a: (180 - 2 * a2) / 2, unit: 'องศา', hint: 'มุมที่ฐานเท่ากัน: (180 − มุมยอด) ÷ 2', sig: 'is' + a2, diff: 4 }),
    lnNum('ratio', { q: 'มุมของสามเหลี่ยมอัตราส่วน 1 : 2 : 3 มุมที่ใหญ่ที่สุดมีขนาดกี่องศา', a: 90, unit: 'องศา', hint: '1 + 2 + 3 = 6 ส่วน = 180° ส่วนละ 30°', sig: 'r', diff: 5 }),
    lnTF('สามเหลี่ยมหนึ่งรูปมีมุมป้านได้มากที่สุดหนึ่งมุม', true, 'สองมุมป้านรวมกันเกิน 180° แล้ว', 3),
    lnNum('par', { q: `ใน △ABC ลาก DE // BC โดย D อยู่บน AB, E อยู่บน AC ถ้า ∠ABC = ${B}° ∠ADE มีขนาดกี่องศา`, a: B, unit: 'องศา', hint: '∠ADE กับ ∠ABC เป็นมุมสมนัย (AB เป็นเส้นตัด)', sig: 'pd' + B, diff: 5 }),
    lnNum('x', { q: `มุมของสามเหลี่ยมมีขนาด x°, (x + ${a2 - 20})° และ ${A + 20}° ค่า x เท่ากับเท่าใด`, a: (180 - (a2 - 20) - (A + 20)) / 2, hint: `2x + ${a2 - 20} + ${A + 20} = 180`, sig: 'x' + a2 + A, diff: 6 }),
    lnNum('quad', { q: 'มุมภายในของรูปสี่เหลี่ยมรวมกันกี่องศา (ลากเส้นทแยงมุมแบ่งเป็นสามเหลี่ยม)', a: 360, unit: 'องศา', hint: 'สามเหลี่ยม 2 รูป', sig: 'q', diff: 5 })
  ].filter(q => q.__kind !== 'lnx' || Number.isInteger(q.a)); };

/* =========================================================
   lessons (teach pages come from m2kd.js)
   ========================================================= */
const LK9 = (no, place, title, short, goal, game) => ({ id: 8900 + no, no, place, title, short, tone: TONES5[(no + 1) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M2C9 = [
  LK9(1, 'ห้องไม้บรรทัด', 'ทบทวนเส้นตรงและมุม', 'เส้นตรงและมุม', 'แยกเส้นตรง ส่วนของเส้นตรง รังสี จำแนกชนิดของมุม และใช้มุมบนเส้นตรง (180°) กับมุมตรงข้าม', lnG1),
  LK9(2, 'สถานีรางคู่', 'ความหมายของเส้นขนาน', 'เส้นขนาน', 'เส้นตรงสองเส้นที่อยู่บนระนาบเดียวกันและไม่ตัดกัน เขียน ℓ // m และอ่านลูกศรบอกเส้นขนาน', lnG2),
  LK9(3, 'สะพานไม้วัด', 'ระยะห่างระหว่างเส้นขนาน', 'ระยะห่าง', 'วัดระยะห่างตามแนวตั้งฉาก เส้นขนานห่างกันเท่ากันตลอด และถ้าห่างเท่ากันตลอดก็ขนานกัน', lnG3),
  LK9(4, 'ทางแยกแปดมุม', 'เส้นตัดและการเกิดมุม', 'เส้นตัด 8 มุม', 'เส้นตัดตัดเส้นตรงสองเส้นเกิด 8 มุม บอกตำแหน่งของแต่ละมุม มุมตรงข้าม และมุมบนเส้นตรง', lnG4),
  LK9(5, 'ห้องในห้องนอก', 'มุมภายในและมุมภายนอก', 'ภายใน/ภายนอก', 'แยกมุมภายใน (ระหว่างเส้นทั้งสอง) กับมุมภายนอก และบอกว่าอยู่ข้างใดของเส้นตัด', lnG5),
  LK9(6, 'ห้องตำแหน่งเดียวกัน', 'มุมสมนัย', 'มุมสมนัย', 'หาคู่มุมสมนัย และเมื่อ ℓ // m มุมสมนัยเท่ากัน (ใช้ได้เฉพาะเส้นขนาน)', lnG6),
  LK9(7, 'ห้องตัว Z', 'มุมแย้งภายใน', 'แย้งภายใน', 'หาคู่มุมแย้งภายใน และเมื่อ ℓ // m มุมแย้งภายในเท่ากัน', lnG7),
  LK9(8, 'ห้อง Z นอก', 'มุมแย้งภายนอก', 'แย้งภายนอก', 'หาคู่มุมแย้งภายนอก และเมื่อ ℓ // m มุมแย้งภายนอกเท่ากัน', lnG8),
  LK9(9, 'ห้องตัว C', 'มุมภายในที่อยู่บนข้างเดียวกันของเส้นตัด', 'ภายในข้างเดียวกัน', 'หาคู่มุมภายในข้างเดียวกัน และเมื่อ ℓ // m รวมกันได้ 180°', lnG9),
  LK9(10, 'ห้อง C นอก', 'มุมภายนอกที่อยู่บนข้างเดียวกันของเส้นตัด', 'ภายนอกข้างเดียวกัน', 'หาคู่มุมภายนอกข้างเดียวกัน และเมื่อ ℓ // m รวมกันได้ 180°', lnG10),
  LK9(11, 'ห้องไขมุม', 'การหามุมที่ไม่ทราบค่าจากเส้นขนาน', 'หามุม', 'ใช้มุมสมนัย มุมแย้ง มุมภายในข้างเดียวกัน และมุมตรงข้ามหามุมที่ไม่ทราบค่า', lnG11),
  LK9(12, 'ห้องตัวแปร', 'การหาค่าตัวแปรจากเส้นขนาน', 'หาค่าตัวแปร', 'ตั้งสมการจากความสัมพันธ์ของมุม (เท่ากัน หรือรวมกัน 180°) แล้วหาค่า x', lnG12),
  LK9(13, 'ห้องเส้นช่วย', 'โจทย์เส้นขนานแบบผสม', 'โจทย์ผสม', 'ใช้ความสัมพันธ์ของมุมหลายคู่ต่อกัน และลากเส้นช่วยขนานเพื่อเชื่อมมุม', lnG13),
  LK9(14, 'ห้องบทกลับ', 'การใช้ความสัมพันธ์ของมุมพิสูจน์เส้นขนาน', 'บทกลับ', 'แยกสมบัติไปข้างหน้า (ขนาน → มุม) กับบทกลับ (มุม → ขนาน) และใช้มุมตัดสินว่าเส้นขนานหรือไม่', lnG14),
  LK9(15, 'ห้องพิสูจน์', 'การพิสูจน์เส้นขนานจากโจทย์หลายขั้นตอน', 'พิสูจน์หลายขั้น', 'เรียงเหตุผลจากสิ่งที่กำหนดให้ไปสู่ข้อสรุปว่าเส้นตรงคู่ใดขนานกัน', lnG15),
  LK9(16, 'สถานีสามเหลี่ยม', 'เส้นขนานกับสมบัติของรูปสามเหลี่ยม', 'เส้นขนานกับสามเหลี่ยม', 'ใช้เส้นขนานพิสูจน์ว่ามุมภายในสามเหลี่ยมรวม 180° มุมภายนอก และโจทย์ประยุกต์', lnG16)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const EXAM_M2C9 = xrot([
  { q: 'ข้อใดเป็นนิยามของเส้นขนาน', opts: ['เส้นตรงสองเส้นบนระนาบเดียวกันที่ไม่ตัดกัน', 'เส้นตรงสองเส้นที่ยาวเท่ากัน', 'เส้นตรงสองเส้นที่ตั้งฉากกัน', 'เส้นตรงสองเส้นที่ไม่ตัดกัน แม้อยู่คนละระนาบ'], a: 0 },
  { q: 'ทางรถไฟสองรางวัดระยะห่างได้ 1.4 เมตรที่จุดหนึ่ง ถ้ารางขนานกัน อีกจุดหนึ่งห่างกันเท่าใด', opts: ['1.4 เมตร', '2.8 เมตร', '0.7 เมตร', 'บอกไม่ได้'], a: 0 },
  { q: 'เส้นตัดหนึ่งเส้นตัดเส้นตรงสองเส้น เกิดมุมภายในกี่มุม', opts: ['4', '8', '2', '6'], a: 0 },
  { q: 'มุมคู่ใดอยู่ระหว่างเส้นสองเส้น และอยู่คนละข้างของเส้นตัด', opts: ['มุมแย้งภายใน', 'มุมสมนัย', 'มุมภายในข้างเดียวกัน', 'มุมแย้งภายนอก'], a: 0 },
  { q: 'มุมคู่ใดอยู่นอกเส้นสองเส้น และอยู่ข้างเดียวกันของเส้นตัด', opts: ['มุมภายนอกข้างเดียวกัน', 'มุมแย้งภายนอก', 'มุมสมนัย', 'มุมแย้งภายใน'], a: 0 },
  { q: 'ถนนสองสายที่ขนานกันถูกถนนอีกสายตัดผ่าน มุมสมนัยมุมหนึ่ง 118° อีกมุมหนึ่งเท่าใด', opts: ['118°', '62°', '28°', '242°'], a: 0 },
  { q: 'ℓ // m มุมแย้งภายในคู่หนึ่งเป็น (4x − 12)° และ 72° ค่า x เท่าใด', opts: ['21', '15', '30', '42'], a: 0 },
  { q: 'ℓ // m มุมภายในข้างเดียวกันคู่หนึ่ง มุมหนึ่ง 47° อีกมุมหนึ่งเท่าใด', opts: ['133°', '47°', '43°', '313°'], a: 0 },
  { q: 'ℓ // m มุมภายนอกข้างเดียวกันเป็น (2y + 30)° และ (y + 15)° ค่า y เท่าใด', opts: ['45', '15', '35', '60'], a: 0 },
  { q: 'ℓ // m มุมแย้งภายนอกมุมหนึ่ง 139° อีกมุมหนึ่งเท่าใด', opts: ['139°', '41°', '51°', '221°'], a: 0 },
  { q: 'ถ้า ℓ กับ m ไม่ขนานกัน ข้อใดถูก', opts: ['มุมสมนัยไม่จำเป็นต้องเท่ากัน', 'มุมสมนัยเท่ากันเสมอ', 'มุมแย้งภายในเท่ากันเสมอ', 'มุมภายในข้างเดียวกันรวมกัน 180° เสมอ'], a: 0 },
  { q: 'บทกลับของ "ถ้าเส้นขนาน แล้วมุมสมนัยเท่ากัน" คือข้อใด', opts: ['ถ้ามุมสมนัยเท่ากัน แล้วเส้นขนาน', 'ถ้าเส้นไม่ขนาน แล้วมุมสมนัยไม่เท่ากัน', 'ถ้าเส้นขนาน แล้วมุมแย้งเท่ากัน', 'ถ้ามุมสมนัยไม่เท่ากัน แล้วเส้นขนาน'], a: 0 },
  { q: 'เส้นตัดทำมุมภายในข้างเดียวกันกับ ℓ และ m เป็น 96° และ 86° ข้อใดถูก', opts: ['ℓ ไม่ขนานกับ m', 'ℓ // m', 'ℓ ตั้งฉากกับ m', 'บอกไม่ได้'], a: 0 },
  { q: 'มุมแย้งภายในคู่หนึ่งเป็น 63° และ 63° สรุปได้ว่าอย่างไร', opts: ['เส้นทั้งสองขนานกัน', 'เส้นทั้งสองตั้งฉากกัน', 'บอกไม่ได้', 'เส้นทั้งสองตัดกัน'], a: 0 },
  { q: 'AB // CD จุด E อยู่ระหว่างเส้น มุมที่ A ระหว่าง AB กับ AE เป็น 34° มุมที่ C ระหว่าง CD กับ CE เป็น 41° มุม AEC เท่าใด', opts: ['75°', '105°', '7°', '146°'], a: 0 },
  { q: 'รูปสี่เหลี่ยมคางหมูมี AB // DC และ ∠D = 64° ∠A เท่าใด', opts: ['116°', '64°', '26°', '296°'], a: 0 },
  { q: 'สามเหลี่ยมมีมุม 38° และ 77° มุมที่เหลือเท่าใด', opts: ['65°', '115°', '75°', '245°'], a: 0 },
  { q: 'มุมภายนอกของสามเหลี่ยมที่จุดหนึ่งเป็น 128° มุมภายในที่ไม่ประชิดมุมหนึ่ง 51° อีกมุมเท่าใด', opts: ['77°', '52°', '129°', '1°'], a: 0 },
  { q: 'การพิสูจน์ว่ามุมภายในสามเหลี่ยมรวมกัน 180° นิยมลากเส้นช่วยแบบใด', opts: ['ลากผ่านจุดยอดขนานกับด้านตรงข้าม', 'ลากเส้นมัธยฐาน', 'ลากเส้นรอบวง', 'ต่อด้านทั้งสามออกไป'], a: 0 },
  { q: 'ℓ ⊥ t และ m ⊥ t บนระนาบเดียวกัน ข้อใดถูก', opts: ['ℓ // m', 'ℓ ⊥ m', 'ℓ กับ m ตัดกันที่ t', 'บอกไม่ได้'], a: 0 }
].map(x => ({ ...x })), 1);
LESSONS_M2C9.push({ id: 8919, boss: true, place: 'รังจอมโจรรางคู่', title: 'ด่านบอส: ม.2 บทที่ 9 เส้นขนาน', short: 'ด่านบอส · ข้อสอบ', tone: 'sky',
  goal: 'ตอบคำถามเรื่องเส้นขนาน มุมที่เกิดจากเส้นตัด บทกลับ และสามเหลี่ยม 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อจับจอมโจรรางคู่',
  exam: EXAM_M2C9, pass: 16, bossName: 'จอมโจรรางคู่', bossPal: 'sky', emblem: '//', bossKind: 'owlthief',
  winLine: 'จับจอมโจรรางคู่ได้แล้ว! ดูมุมแล้วรู้เลยว่าเส้นไหนขนาน', loseLine: 'จอมโจรรางคู่ยังหนีไปตามราง ลองทวนมุมสมนัย มุมแย้ง และมุมภายในข้างเดียวกันอีกนิดแล้วมาไล่จับใหม่นะ!' });
