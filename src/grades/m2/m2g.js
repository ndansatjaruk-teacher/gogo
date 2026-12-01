/* =========================================================
   ม.2 บทที่ 8 ความเท่ากันทุกประการ — ด่าน 8801–8816 + บอส 8819 (v338 · ผู้ใช้ขอ) · prefix cg · เมือง 108
   ผู้ใช้ส่งแค่ชื่อบทกับเอกสารอ้างอิง (ไม่มีแผน) — วางด่านเองตามแนวบทที่ 4: เห็นภาพ (ทับกันสนิท) → ความสมนัย → เงื่อนไขทีละแบบ → พิสูจน์ → นำไปใช้
   ① รู้จัก ② เส้น มุม วงกลม ③ ความสมนัย ④ รูปหลายเหลี่ยม ⑤ สมบัติ ⑥ ต้องรู้อะไรบ้าง (ม.ม.ม. ด.ด.ม. ไม่พอ)
   ⑦ ด.ม.ด. ⑧ ม.ด.ม. ⑨ ด.ด.ด. ⑩ ม.ม.ด. ⑪ ฉ.ด.ด. ⑫ เลือกเงื่อนไข ⑬ หาค่าที่ไม่ทราบ ⑭ การพิสูจน์ ⑮ การนำไปใช้ ⑯ พิชิต
   ไฟล์นี้: รูปสามเหลี่ยมมีขีดบอกด้านเท่า/ส่วนโค้งบอกมุมเท่า (cgDraw cgPair และรูปแบบด้านร่วม มุมตรงข้าม หน้าจั่ว) ชนิดข้อ เกม บอส · หน้าสอนอยู่ใน m2gd.js
   ========================================================= */
const cgR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const cgPk = a => a[Math.floor(Math.random() * a.length)];
const CGC = { a: '#2F7BC0', af: '#DCEBFA', b: '#E5487A', bf: '#FBDDE8', ink: '#2B2550', mk: '#C2185B', ang: '#1B8862', fade: '#B7AED3' };
const CG_CRIT = ['ด.ม.ด.', 'ม.ด.ม.', 'ด.ด.ด.', 'ม.ม.ด.', 'ฉ.ด.ด.'];
const cgT = (x, y, t, col = CGC.ink, cls = 'cg-lb', anc = 'middle') => `<text x="${a4n(x)}" y="${a4n(y)}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
const cgU = (p, q) => { const d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d) || 1; return [d[0] / l, d[1] / l]; };
const cgMean = P => P.reduce((s, p) => [s[0] + p[0] / P.length, s[1] + p[1] / P.length], [0, 0]);
/* tick marks (equal sides) at the middle of p–q */
const cgTicks = (p, q, n, col = CGC.mk) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = cgU(p, q), v = [-u[1], u[0]]; let s = '';
  for (let k = 0; k < n; k++) { const o = (k - (n - 1) / 2) * 6, c = [m[0] + u[0] * o, m[1] + u[1] * o]; s += `<path d="M${a4n(c[0] - v[0] * 7)} ${a4n(c[1] - v[1] * 7)} L${a4n(c[0] + v[0] * 7)} ${a4n(c[1] + v[1] * 7)}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`; } return s; };
/* angle mark at v between rays v→a and v→b: n arcs, or 'r' (right angle) */
const cgArc = (a, v, b, n, col = CGC.ang) => { const ua = cgU(v, a), ub = cgU(v, b);
  if (n === 'r') { const r = 16; return `<path d="M${a4n(v[0] + ua[0] * r)} ${a4n(v[1] + ua[1] * r)} L${a4n(v[0] + (ua[0] + ub[0]) * r)} ${a4n(v[1] + (ua[1] + ub[1]) * r)} L${a4n(v[0] + ub[0] * r)} ${a4n(v[1] + ub[1] * r)}" fill="none" stroke="${col}" stroke-width="2.2"/>`; }
  const sw = ua[0] * ub[1] - ua[1] * ub[0] > 0 ? 1 : 0; let s = ''; for (let k = 0; k < n; k++) { const r = 24 + k * 6; s += `<path d="M${a4n(v[0] + ua[0] * r)} ${a4n(v[1] + ua[1] * r)} A${r} ${r} 0 0 ${sw} ${a4n(v[0] + ub[0] * r)} ${a4n(v[1] + ub[1] * r)}" fill="none" stroke="${col}" stroke-width="2.8"/>`; } return s; };
/* draw polygons: each { P: [[x,y]..] (svg coords), N: names, col, fill, ticks: {i: n} (side i = P[i]–P[i+1]), arcs: {i: n|'r'}, sl: {i: text}, al: {i: text}, nl: {i: [dx, dy]} } */
function cgDraw(polys, o = {}) { const W = o.W || 420, H = o.H || 240; let s = '', lab = '';
  polys.forEach(g => { const n = g.P.length, c = g.c || cgMean(g.P), col = g.col || CGC.a;
    s += `<path d="M${g.P.map(p => `${a4n(p[0])} ${a4n(p[1])}`).join(' L')}${g.open ? '' : ' Z'}" fill="${g.fill ?? CGC.af}" fill-opacity="${g.op ?? .7}" stroke="${col}" stroke-width="2.8" stroke-linejoin="round"/>`;
    Object.entries(g.ticks || {}).forEach(([i, k]) => { s += cgTicks(g.P[+i], g.P[(+i + 1) % n], k); });
    Object.entries(g.arcs || {}).forEach(([i, k]) => { s += cgArc(g.P[(+i + n - 1) % n], g.P[+i], g.P[(+i + 1) % n], k); });
    Object.entries(g.sl || {}).forEach(([i, t]) => { const p = g.P[+i], q = g.P[(+i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = cgU(p, q); let v = [-u[1], u[0]]; if ((m[0] - c[0]) * v[0] + (m[1] - c[1]) * v[1] < 0) v = [-v[0], -v[1]];
      lab += cgT(m[0] + v[0] * (14 + Math.abs(v[0]) * String(t).length * 4.5), m[1] + v[1] * 16 + 6, t, CGC.ink, 'cg-sv'); });
    Object.entries(g.al || {}).forEach(([i, t]) => { const v = g.P[+i], ua = cgU(v, g.P[(+i + n - 1) % n]), ub = cgU(v, g.P[(+i + 1) % n]), b = cgU([0, 0], [ua[0] + ub[0], ua[1] + ub[1]]); lab += cgT(v[0] + b[0] * 40, v[1] + b[1] * 40 + 6, t, CGC.ang, 'cg-sm'); });
    (g.N || []).forEach((t, i) => { if (!t) return; const p = g.P[i], d = (g.nl && g.nl[i]) || cgU(c, p); lab += cgT(p[0] + d[0] * 17, p[1] + d[1] * 17 + 7, t, col === CGC.a || col === CGC.b ? col : CGC.ink); }); });
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg cg-fig" aria-hidden="true">${s}${o.extra || ''}${lab}</svg>`; }
/* a triangle shape (math units, y up) placed with rotation (deg) / flip, fitted in a box centred at (cx, cy) */
const CG_SH = [[[0, 0], [6, 0], [1.6, 3.6]], [[0, 0], [5.4, 0], [3.9, 3.2]], [[0, 0], [5.6, 0], [0.9, 4.1]], [[0, 0], [6, 0], [4.6, 2.6]]];
const cgPlace = (sh, rot, flip, cx, cy, size = 140, hmax = 190) => { const c = cgMean(sh), t = rot * Math.PI / 180, Q = sh.map(p => { let x = p[0] - c[0], y = p[1] - c[1]; if (flip) x = -x; return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]; });
  const xs = Q.map(p => p[0]), ys = Q.map(p => p[1]), k = Math.min(size / (Math.max(...xs) - Math.min(...xs)), hmax / (Math.max(...ys) - Math.min(...ys))), mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2;
  return Q.map(p => [cx + (p[0] - mx) * k, cy - (p[1] - my) * k]); };
/* two triangles: o = { sh, r1, r2, f2, L1, L2 (names of 2nd in corresponding order), ticks: {i: n}, arcs: {i: n}, sl1, sl2, al1, al2, k2 (scale of 2nd) } */
const cgPair = (o = {}) => { const sh = CG_SH[o.sh ?? 0], P1 = cgPlace(sh, o.r1 ?? 0, false, 112, 124, 160, 166), P2 = cgPlace(sh, o.r2 ?? 180, !!o.f2, 328, 124, 160 * (o.k2 || 1), 166 * (o.k2 || 1));
  return cgDraw([{ P: P1, N: o.L1 || ['A', 'B', 'C'], ticks: o.ticks, arcs: o.arcs, sl: o.sl1, al: o.al1 }, { P: P2, N: o.L2 || ['D', 'E', 'F'], col: CGC.b, fill: CGC.bf, ticks: o.ticks, arcs: o.arcs, sl: o.sl2, al: o.al2 }], { W: 440, H: 244 }); };
/* shared-part figures (fixed layouts): kite (shared side), bow-tie (vertical angles at O), isosceles with AD to the base */
const cgKite = (o = {}) => { const A = [200, 34], B = [80, 130], C = [200, 226], D = [320, 130];
  return cgDraw([{ P: [A, B, C], N: ['A', 'B', 'C'], ticks: o.t1, arcs: o.a1, sl: o.s1, al: o.al1, c: [150, 130] }, { P: [A, D, C], N: ['', 'D', ''], col: CGC.b, fill: CGC.bf, ticks: o.t2, arcs: o.a2, sl: o.s2, al: o.al2, c: [250, 130] }], { W: 400, H: 262, extra: o.extra }); };
const cgBow = (o = {}) => { const A = [70, 44], C = [70, 214], O = [200, 129], B = [330, 214], D = [330, 44];
  return cgDraw([{ P: [O, A, C], N: ['O', 'A', 'C'], ticks: o.t1, arcs: o.a1, sl: o.s1, al: o.al1, nl: { 0: [0, -1.1] } }, { P: [O, B, D], N: ['', 'B', 'D'], col: CGC.b, fill: CGC.bf, ticks: o.t2, arcs: o.a2, sl: o.s2, al: o.al2 }], { W: 400, H: 258 }); };
const cgIso = (o = {}) => { const A = [200, 30], B = [70, 220], D = [200, 220], C = [330, 220];
  return cgDraw([{ P: [A, B, D], N: ['A', 'B', 'D'], ticks: o.t1, arcs: o.a1, sl: o.s1, al: o.al1, nl: { 2: [0, 1] } }, { P: [A, C, D], N: ['', 'C', ''], col: CGC.b, fill: CGC.bf, ticks: o.t2, arcs: o.a2, sl: o.s2, al: o.al2 }], { W: 400, H: 256 }); };

/* ---------- question types ---------- */
const cgSay = t => miSay(String(t).replace(/<[^>]+>/g, ' ').replace(/△/g, ' สามเหลี่ยม ').replace(/∠/g, ' มุม ').replace(/≅/g, ' เท่ากันทุกประการกับ ').replace(/°/g, ' องศา ').replace(/ด\.ม\.ด\./g, 'ด้าน มุม ด้าน').replace(/ม\.ด\.ม\./g, 'มุม ด้าน มุม').replace(/ด\.ด\.ด\./g, 'ด้าน ด้าน ด้าน').replace(/ม\.ม\.ด\./g, 'มุม มุม ด้าน').replace(/ฉ\.ด\.ด\./g, 'ฉาก ด้าน ด้าน').replace(/ม\.ม\.ม\./g, 'มุม มุม มุม').replace(/ด\.ด\.ม\./g, 'ด้าน ด้าน มุม'));
const cgK = (q, kind, sig, diff, say, keep) => { const m0 = q.mount; return Object.assign(q, { __sig: `cg${kind} ${sig}`, __kind: 'cg' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'cgq'); const r = m0.call(this, bd, ctx);
  if (keep) bd.querySelectorAll('.opts').forEach(w => [...w.children].sort((a, b) => keep.indexOf(a.textContent.trim()) - keep.indexOf(b.textContent.trim())).forEach(b => w.append(b))); return r; } }); };
const cgNum = (kind, o) => cgK(Q.tgNum({ q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: 'cg' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, cgSay(o.q));
const cgNw = t => `<span class="cg-nw">${t}</span>`;
const cgOpt = (kind, o) => { const raw = [...new Set(o.opts.map(String))], r = String(o.right), op0 = (raw.includes(r) ? raw : [r, ...raw]).slice(0, o.max || 3), op = op0.includes(r) ? op0 : [r, ...op0.slice(0, -1)], wr = o.nw ? cgNw : (x => x);
  return cgK(Q.tgOpt({ q: o.q, fig: o.fig, opts: op.map(wr), right: wr(r), hint: o.hint, sig: 'cg' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, cgSay(o.q), o.keep ? op : null); };
const cgTF = (text, ok, why, diff = 3) => cgK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, cgSay(text + ' ถูกต้องหรือไม่'));
const cgCrit = (kind, o) => cgOpt(kind, { ...o, opts: [o.right, ...shuffle(CG_CRIT.filter(c => c !== o.right)).slice(0, 2)], nw: 1 });
/* a random relabelling: names of △ABC's partner listed in corresponding order, and the same triangle written with shuffled vertex order */
const CG_NM = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['X', 'Y', 'Z']];
const cgSide = (N, i) => N[i] + N[(i + 1) % 3], cgAng = (N, i) => '∠' + N[i];
const cgStat = (N1, N2, perm = [0, 1, 2]) => `△${perm.map(i => N1[i]).join('')} ≅ △${perm.map(i => N2[i]).join('')}`;

/* =========================================================
   games ① … ⑯
   ========================================================= */
/* ① รู้จักความเท่ากันทุกประการ */
const CG_W1 = ['เท่ากันทุกประการ', 'ไม่เท่ากันทุกประการ เพราะขนาดต่างกัน', 'ไม่เท่ากันทุกประการ เพราะหันคนละทาง'];
const cgG1 = () => { const s = cgR(0, 3), big = cgR(0, 1), ar = cgPk([18, 24, 30, 36, 40]), pe = cgR(14, 40);
  return [
    cgOpt('pair', { q: 'สามเหลี่ยมสองรูปนี้เป็นอย่างไร', fig: cgPair({ sh: s, r2: cgPk([90, 150, 200, 270]), f2: cgR(0, 1), L1: [], L2: [], k2: big ? 1 : .7 }), opts: CG_W1, right: big ? CG_W1[0] : CG_W1[1], keep: 1, hint: 'หันไปทางไหนก็ได้ ถ้าเลื่อน หมุน หรือพลิกแล้วทับกันสนิท ก็เท่ากันทุกประการ', sig: s + '' + big, diff: 1 }),
    cgOpt('def', { q: 'รูปเรขาคณิตสองรูปเท่ากันทุกประการ หมายถึงข้อใด', opts: ['เลื่อน สะท้อน หรือหมุนรูปหนึ่งแล้วทับอีกรูปได้สนิท', 'มีพื้นที่เท่ากัน', 'หันไปทางเดียวกัน'], right: 'เลื่อน สะท้อน หรือหมุนรูปหนึ่งแล้วทับอีกรูปได้สนิท', hint: 'ต้องทับกันได้สนิททุกส่วน', sig: 'd', diff: 1 }),
    cgTF('วงกลมสองวงที่รัศมียาวเท่ากัน เท่ากันทุกประการ', true, 'ซ้อนจุดศูนย์กลางให้ตรงกัน วงกลมจะทับกันสนิท', 2),
    cgTF('รูปสี่เหลี่ยมสองรูปที่มีพื้นที่เท่ากัน เท่ากันทุกประการเสมอ', false, 'เช่น 2 × 8 กับ 4 × 4 พื้นที่ 16 เท่ากัน แต่ทับกันไม่สนิท', 3),
    cgNum('area', { q: `รูป A เท่ากันทุกประการกับรูป B ถ้ารูป A มีพื้นที่ ${ar} ตร.ซม. รูป B มีพื้นที่กี่ตารางเซนติเมตร`, a: ar, unit: 'ตร.ซม.', hint: 'ทับกันสนิท จึงมีพื้นที่เท่ากัน', sig: ar, diff: 2 }),
    cgNum('per', { q: `△ABC ≅ △DEF และ △ABC ยาวรอบรูป ${pe} ซม. △DEF ยาวรอบรูปกี่เซนติเมตร`, a: pe, unit: 'ซม.', hint: 'ด้านที่สมนัยกันยาวเท่ากันทุกคู่', sig: pe, diff: 3 }),
    cgTF('สามเหลี่ยมด้านเท่าสองรูปที่มีด้านยาวเท่ากัน เท่ากันทุกประการ', true, 'ด้านเท่ากันทั้งสามคู่ และมุม 60° ทุกมุม', 3),
    cgTF('สามเหลี่ยมสองรูปที่มีมุมเท่ากันทุกคู่ เท่ากันทุกประการเสมอ', false, 'อาจมีขนาดต่างกัน (รูปหนึ่งใหญ่ อีกรูปเล็ก)', 4),
    cgOpt('notnec', { q: 'คู่ใด<b>ไม่จำเป็น</b>ต้องเท่ากันทุกประการ', opts: ['สี่เหลี่ยมผืนผ้าสองรูปที่ยาวรอบรูปเท่ากัน', 'ส่วนของเส้นตรงสองเส้นที่ยาวเท่ากัน', 'มุมสองมุมที่มีขนาดเท่ากัน'], right: 'สี่เหลี่ยมผืนผ้าสองรูปที่ยาวรอบรูปเท่ากัน', hint: 'เช่น 1 × 5 กับ 2 × 4 ยาวรอบรูป 12 เท่ากัน', sig: 'nn', diff: 4 }),
    cgOpt('tr', { q: 'สามเหลี่ยม B ได้จากการหมุนสามเหลี่ยม A แล้วเลื่อนไป รูปทั้งสองเป็นอย่างไร', opts: CG_W1, right: CG_W1[0], keep: 1, hint: 'การเลื่อน สะท้อน หมุน ไม่เปลี่ยนขนาดและรูปร่าง', sig: 'tr', diff: 3 })
  ]; };

/* ② ส่วนของเส้นตรง มุม และวงกลมที่เท่ากันทุกประการ */
const cgG2 = () => { const L = cgR(3, 15), A = cgR(25, 150), r = cgR(3, 12), m = 2 * cgR(4, 15), b = 2 * cgR(20, 70), c = cgPk([22, 44, 66, 88]);
  return [
    cgNum('seg', { q: `AB ≅ CD และ AB ยาว ${L} ซม. CD ยาวกี่เซนติเมตร`, a: L, unit: 'ซม.', hint: 'ส่วนของเส้นตรงที่เท่ากันทุกประการยาวเท่ากัน', sig: L, diff: 1 }),
    cgNum('ang', { q: `∠ABC ≅ ∠PQR และ ∠ABC มีขนาด ${A}° ∠PQR มีขนาดกี่องศา`, a: A, unit: 'องศา', hint: 'มุมที่เท่ากันทุกประการมีขนาดเท่ากัน', sig: A, diff: 1 }),
    cgNum('circ', { q: `วงกลม O ≅ วงกลม P ถ้าวงกลม O มีรัศมี ${r} ซม. วงกลม P มีเส้นผ่านศูนย์กลางยาวกี่เซนติเมตร`, a: 2 * r, unit: 'ซม.', hint: 'รัศมีเท่ากัน แล้วเส้นผ่านศูนย์กลาง = 2 × รัศมี', sig: r, diff: 2 }),
    cgOpt('sign', { q: 'สัญลักษณ์ ≅ อ่านว่าอย่างไร', opts: ['เท่ากันทุกประการกับ', 'เท่ากับ', 'ขนานกับ'], right: 'เท่ากันทุกประการกับ', hint: '△ABC ≅ △DEF อ่านว่า สามเหลี่ยม ABC เท่ากันทุกประการกับสามเหลี่ยม DEF', sig: 's', diff: 1 }),
    cgTF('มุมสองมุมที่มีขนาดเท่ากัน เท่ากันทุกประการ แม้จะวาดแขนของมุมยาวไม่เท่ากัน', true, 'แขนของมุมเป็นรังสี ยาวไม่สิ้นสุด ดูแค่ขนาดของมุม', 3),
    cgOpt('mid', { q: 'M เป็นจุดกึ่งกลางของ AB ข้อใดถูกต้อง', opts: ['AM ≅ MB', 'AM ≅ AB', 'MB ≅ AB'], right: 'AM ≅ MB', nw: 1, hint: 'จุดกึ่งกลางแบ่งส่วนของเส้นตรงเป็นสองส่วนยาวเท่ากัน', sig: 'm', diff: 2 }),
    cgNum('mlen', { q: `M เป็นจุดกึ่งกลางของ AB ซึ่งยาว ${m} ซม. AM ยาวกี่เซนติเมตร`, a: m / 2, unit: 'ซม.', hint: 'AM ≅ MB และ AM + MB = AB', sig: 'ml' + m, diff: 2 }),
    cgNum('bis', { q: `OC แบ่งครึ่ง ∠AOB ซึ่งมีขนาด ${b}° ∠AOC มีขนาดกี่องศา`, a: b / 2, unit: 'องศา', hint: 'เส้นแบ่งครึ่งมุมทำให้ ∠AOC ≅ ∠COB', sig: 'b' + b, diff: 3 }),
    cgNum('cir2', { q: `วงกลมสองวงเท่ากันทุกประการ วงหนึ่งยาวรอบวง ${c} ซม. อีกวงยาวรอบวงกี่เซนติเมตร`, a: c, unit: 'ซม.', hint: 'รัศมีเท่ากัน ความยาวรอบวงจึงเท่ากัน', sig: 'c2' + c, diff: 3 }),
    cgTF('เส้นตรงสองเส้นใด ๆ เท่ากันทุกประการ', true, 'เส้นตรงยาวไม่สิ้นสุดทั้งสองข้าง เลื่อนให้ทับกันได้เสมอ', 5)
  ]; };

/* ③ ความสมนัย */
const CG_PERM = [[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const cgG3 = () => { const N2 = cgPk(CG_NM.slice(1)), p = shuffle([0, 1, 2]), M = p.map(i => N2[i]) /* △ABC ≅ △M0M1M2 */, i = cgR(0, 2), j = cgR(0, 2), k = cgR(0, 2), a = cgR(4, 9), b = cgR(5, 11), c = cgR(6, 13), A = cgR(40, 70), B = cgR(40, 70), perm = cgPk(CG_PERM), qp = cgPk(CG_PERM.filter(x => x.join() !== perm.join()));
  const N1 = ['A', 'B', 'C'], S = `△ABC ≅ △${M.join('')}`, others = n => shuffle(N2.filter(x => x !== n)).slice(0, 2), sideOf = (N, q) => N[q] + N[(q + 1) % 3];
  const fig = cgPair({ sh: cgR(0, 3), r2: cgPk([150, 200, 240]), f2: cgR(0, 1), L2: M, ticks: { 0: 1, 1: 2, 2: 3 }, arcs: {} });
  return [
    cgOpt('v', { q: `${S} จุด ${N1[i]} สมนัยกับจุดใด`, opts: [M[i], ...others(M[i])], right: M[i], hint: 'จับคู่ตามลำดับตัวอักษร: ตัวแรกคู่ตัวแรก ตัวที่สองคู่ตัวที่สอง', sig: S + i, diff: 1 }),
    cgOpt('s', { q: `${S} ด้าน ${sideOf(N1, j)} สมนัยกับด้านใด`, opts: [sideOf(M, j), sideOf(M, (j + 1) % 3), sideOf(M, (j + 2) % 3)], right: sideOf(M, j), nw: 1, hint: 'ดูตำแหน่งของตัวอักษรทั้งสองตัวในชื่อสามเหลี่ยม', sig: 's' + S + j, diff: 2 }),
    cgOpt('a', { q: `${S} ∠${N1[k]} สมนัยกับมุมใด`, opts: [`∠${M[k]}`, ...others(M[k]).map(x => '∠' + x)], right: `∠${M[k]}`, nw: 1, hint: 'มุมที่จุดยอดสมนัยกัน', sig: 'a' + S + k, diff: 2 }),
    cgOpt('write', { q: 'จากขีดบอกด้านที่ยาวเท่ากัน เขียนความเท่ากันทุกประการได้ถูกต้องข้อใด', fig, opts: [`△ABC ≅ △${M.join('')}`, `△ABC ≅ △${[M[1], M[0], M[2]].join('')}`, `△ABC ≅ △${[M[0], M[2], M[1]].join('')}`], right: `△ABC ≅ △${M.join('')}`, nw: 1, hint: 'ด้านที่มีขีดเท่ากันสมนัยกัน: หาว่า A ไปคู่กับจุดใดก่อน', sig: 'w' + M.join(''), diff: 4 }),
    cgNum('len', { q: `△ABC ≅ △${M.join('')} โดย AB = ${a}, BC = ${b}, CA = ${c} หน่วย ด้าน ${sideOf(M, 1)} ยาวกี่หน่วย`, a: b, unit: 'หน่วย', hint: `${sideOf(M, 1)} สมนัยกับ BC`, sig: 'l' + M.join('') + a + b + c, diff: 3 }),
    cgNum('ang', { q: `△ABC ≅ △${M.join('')} และ ∠B = ${A}° ∠${M[1]} มีขนาดกี่องศา`, a: A, unit: 'องศา', hint: `∠${M[1]} สมนัยกับ ∠B`, sig: 'an' + M.join('') + A, diff: 3 }),
    cgTF(`△ABC ≅ △DEF เขียนได้อีกแบบเป็น △BAC ≅ △EDF`, true, 'สลับลำดับได้ ถ้าคู่ที่สมนัยกันยังอยู่ตำแหน่งเดียวกัน', 4),
    cgTF(`△ABC ≅ △DEF เขียนได้อีกแบบเป็น △ABC ≅ △EFD`, false, 'แบบนี้ A จะคู่กับ E ซึ่งผิดจากเดิม (A คู่กับ D)', 4),
    cgOpt('re', { q: `${S} เขียนได้อีกแบบเป็นข้อใด`, opts: [cgStat(N1, M, perm), `△${perm.map(q => N1[q]).join('')} ≅ △${M.join('')}`, `△${perm.map(q => N1[q]).join('')} ≅ △${qp.map(q => M[q]).join('')}`], right: cgStat(N1, M, perm), nw: 1, hint: 'สลับตัวอักษรฝั่งหนึ่งอย่างไร อีกฝั่งต้องสลับเหมือนกัน', sig: 'r' + M.join('') + perm.join(''), diff: 6 }),
    cgNum('third', { q: `△ABC ≅ △${M.join('')} ถ้า ∠A = ${A}° และ ∠${M[1]} = ${B}° แล้ว ∠${M[2]} มีขนาดกี่องศา`, a: 180 - A - B, unit: 'องศา', hint: `∠${M[0]} = ∠A = ${A}° แล้วมุมภายในรวมกัน 180°`, sig: 't' + M.join('') + A + B, diff: 6 })
  ]; };

/* ④ รูปหลายเหลี่ยมที่เท่ากันทุกประการ */
const cgQuadFig = (o) => { const Q1 = [[40, 196], [176, 196], [160, 92], [70, 52]], c = cgMean(Q1);
  const R = Q1.map(p => [230 + (c[0] - p[0]) + 150 - 30, 244 - p[1]]); /* หมุน 180° แล้วเลื่อนไปทางขวา */
  return cgDraw([{ P: Q1, N: ['A', 'B', 'C', 'D'], sl: o.s1, al: o.a1 }, { P: R, N: o.N2 || ['P', 'Q', 'R', 'S'], col: CGC.b, fill: CGC.bf, sl: o.s2, al: o.a2 }], { W: 440, H: 244 }); };
const cgG4 = () => { const a = cgR(4, 9), b = cgR(5, 12), c = cgR(3, 8), d = cgR(4, 10), C = cgR(95, 125), A1 = cgR(70, 90), B1 = cgR(80, 100), D1 = cgR(60, 85), x = cgR(4, 12), p5 = [cgR(3, 6), cgR(3, 6), cgR(3, 6), cgR(3, 6), cgR(3, 6)];
  return [
    cgNum('side', { q: `ABCD ≅ PQRS และ CD ยาว ${c} ซม. RS ยาวกี่เซนติเมตร`, a: c, unit: 'ซม.', hint: 'CD สมนัยกับ RS', sig: 's' + c, diff: 1 }),
    cgNum('ang', { q: `ABCD ≅ PQRS และ ∠C = ${C}° ∠R มีขนาดกี่องศา`, a: C, unit: 'องศา', hint: '∠C สมนัยกับ ∠R', sig: 'a' + C, diff: 1 }),
    cgNum('fig', { q: 'ABCD ≅ PQRS ด้าน RS ยาวกี่หน่วย', fig: cgQuadFig({ s1: { 0: a, 1: b, 2: c, 3: d }, s2: { 2: '?' } }), a: c, unit: 'หน่วย', hint: 'RS สมนัยกับ CD (R คู่ C และ S คู่ D)', sig: 'f' + a + b + c + d, diff: 4 }),
    cgNum('per', { q: `รูปห้าเหลี่ยม ABCDE ≅ รูปห้าเหลี่ยม FGHIJ ด้านของ ABCDE ยาว ${p5.join(', ')} ซม. รูป FGHIJ ยาวรอบรูปกี่เซนติเมตร`, a: p5.reduce((s, v) => s + v, 0), unit: 'ซม.', hint: 'ยาวรอบรูปเท่ากัน', sig: 'p' + p5.join(), diff: 3 }),
    cgOpt('corr', { q: 'ABCD ≅ WXYZ ด้าน DA สมนัยกับด้านใด', opts: ['ZW', 'WX', 'YZ'], right: 'ZW', nw: 1, hint: 'D คู่กับ Z และ A คู่กับ W', sig: 'c', diff: 2 }),
    cgTF('สี่เหลี่ยมสองรูปที่มีด้านยาวเท่ากันทุกคู่ เท่ากันทุกประการเสมอ', false, 'เช่น สี่เหลี่ยมจัตุรัสกับสี่เหลี่ยมขนมเปียกปูนที่ด้านยาวเท่ากัน มุมไม่เท่ากัน', 4),
    cgNum('sum', { q: `ABCD ≅ PQRS ถ้า ∠A = ${A1}°, ∠B = ${B1}° และ ∠S = ${D1}° แล้ว ∠R มีขนาดกี่องศา`, a: 360 - A1 - B1 - D1, unit: 'องศา', hint: `∠D = ∠S = ${D1}° และมุมภายในของรูปสี่เหลี่ยมรวมกัน 360°`, sig: 'u' + A1 + B1 + D1, diff: 6 }),
    cgNum('angfig', { q: 'ABCD ≅ PQRS ∠Q มีขนาดกี่องศา', fig: cgQuadFig({ a1: { 1: `${B1}°`, 2: `${C}°` }, a2: { 1: '?' } }), a: B1, unit: 'องศา', hint: '∠Q สมนัยกับ ∠B', sig: 'af' + B1 + C, diff: 4 }),
    cgOpt('need', { q: 'การบอกว่ารูปหลายเหลี่ยมสองรูปเท่ากันทุกประการ ต้องรู้ข้อใด', opts: ['ด้านและมุมที่สมนัยกันเท่ากันทุกคู่', 'ด้านเท่ากันทุกคู่เท่านั้น', 'มุมเท่ากันทุกคู่เท่านั้น'], right: 'ด้านและมุมที่สมนัยกันเท่ากันทุกคู่', hint: 'สี่เหลี่ยมต้องดูทั้งด้านและมุม', sig: 'n', diff: 5 }),
    cgNum('x', { q: `ABCD ≅ PQRS ถ้า AB = 2x − 3 และ PQ = ${2 * x - 3} หน่วย ค่า x เท่ากับเท่าใด`, a: x, hint: `2x − 3 = ${2 * x - 3}`, sig: 'x' + x, diff: 6 })
  ]; };

/* ⑤ สมบัติของความเท่ากันทุกประการ */
const CG_PROP = ['สมบัติสะท้อน', 'สมบัติสมมาตร', 'สมบัติถ่ายทอด'];
const cgG5 = () => { const b = 2 * cgR(3, 9), hh = cgR(3, 10), p = cgR(12, 40);
  return [
    cgOpt('p1', { q: 'รูป A ≅ รูป A เป็นสมบัติใด', opts: CG_PROP, right: CG_PROP[0], keep: 1, hint: 'รูปใด ๆ เท่ากันทุกประการกับตัวเอง', sig: 'p1', diff: 1 }),
    cgOpt('p2', { q: 'ถ้ารูป A ≅ รูป B แล้ว รูป B ≅ รูป A เป็นสมบัติใด', opts: CG_PROP, right: CG_PROP[1], keep: 1, hint: 'สลับข้างได้', sig: 'p2', diff: 2 }),
    cgOpt('p3', { q: 'ถ้ารูป A ≅ รูป B และ รูป B ≅ รูป C แล้ว รูป A ≅ รูป C เป็นสมบัติใด', opts: CG_PROP, right: CG_PROP[2], keep: 1, hint: 'ส่งต่อผ่านรูป B', sig: 'p3', diff: 2 }),
    cgOpt('use', { q: '△ABC ≅ △DEF และ △DEF ≅ △PQR สรุปได้ว่าอย่างไร', opts: ['△ABC ≅ △PQR', '△ABC ≅ △RQP', 'สรุปไม่ได้'], right: '△ABC ≅ △PQR', nw: 1, hint: 'สมบัติถ่ายทอด และ A คู่ D คู่ P', sig: 'u', diff: 3 }),
    cgTF('ถ้ารูปสองรูปเท่ากันทุกประการ แล้วรูปทั้งสองมีพื้นที่เท่ากัน', true, 'ทับกันสนิท พื้นที่จึงเท่ากัน', 2),
    cgTF('ถ้ารูปสองรูปมีพื้นที่เท่ากัน แล้วรูปทั้งสองเท่ากันทุกประการ', false, 'กลับข้อความแล้วไม่จริงเสมอ เช่น 2 × 8 กับ 4 × 4', 4),
    cgNum('area', { q: `△ABC ≅ △DEF ถ้า △ABC มีฐานยาว ${b} ซม. สูง ${hh} ซม. △DEF มีพื้นที่กี่ตารางเซนติเมตร`, a: b * hh / 2, unit: 'ตร.ซม.', hint: 'หาพื้นที่ △ABC: ½ × ฐาน × สูง', sig: 'a' + b + hh, diff: 3 }),
    cgOpt('ce', { q: 'ข้อใดแสดงว่า "ยาวรอบรูปเท่ากันแล้วเท่ากันทุกประการ" ไม่จริงเสมอไป', opts: ['สี่เหลี่ยมผืนผ้า 1 × 5 กับ 2 × 4', 'สี่เหลี่ยมจัตุรัส 3 × 3 กับ 3 × 3', 'วงกลมรัศมี 2 สองวง'], right: 'สี่เหลี่ยมผืนผ้า 1 × 5 กับ 2 × 4', hint: 'ยาวรอบรูป 12 เท่ากัน แต่รูปร่างต่างกัน', sig: 'ce', diff: 5 }),
    cgNum('chain', { q: `รูป A ≅ รูป B และรูป B ≅ รูป C ถ้ารูป C ยาวรอบรูป ${p} ซม. รูป A ยาวรอบรูปกี่เซนติเมตร`, a: p, unit: 'ซม.', hint: 'สมบัติถ่ายทอด: รูป A ≅ รูป C', sig: 'c' + p, diff: 4 }),
    cgTF('สี่เหลี่ยมจัตุรัสสองรูปที่มีพื้นที่เท่ากัน เท่ากันทุกประการ', true, 'พื้นที่เท่ากัน ด้านจึงยาวเท่ากัน และมุมฉากทุกมุม', 6)
  ]; };

/* ⑥ สามเหลี่ยม: ต้องรู้อะไรบ้าง */
const cgG6 = () => { const s = cgR(0, 3);
  return [
    cgNum('six', { q: 'รูปสามเหลี่ยมหนึ่งรูปมีด้านและมุมรวมกันกี่ส่วน', a: 6, unit: 'ส่วน', hint: 'ด้าน 3 + มุม 3', sig: '6', diff: 1 }),
    cgNum('three', { q: 'การบอกว่าสามเหลี่ยมสองรูปเท่ากันทุกประการ ใช้ส่วนที่สมนัยกันเท่ากันอย่างน้อยกี่คู่ (เลือกให้ถูกแบบ)', a: 3, unit: 'คู่', hint: 'เช่น ด.ม.ด. ใช้ 3 คู่', sig: '3', diff: 2 }),
    cgOpt('abbr', { q: 'ด.ม.ด. ย่อมาจากข้อใด', opts: ['ด้าน–มุม–ด้าน', 'ด้าน–มุม–ดีกรี', 'ด้านเท่า–มุมเท่า–ด้านเท่า ไม่เรียงลำดับ'], right: 'ด้าน–มุม–ด้าน', hint: 'มุมต้องอยู่ระหว่างด้านทั้งสอง', sig: 'ab', diff: 1 }),
    cgOpt('incA', { q: 'ใน △ABC มุมที่อยู่ระหว่างด้าน AB กับด้าน BC คือมุมใด', opts: ['∠B', '∠A', '∠C'], right: '∠B', keep: 1, nw: 1, hint: 'ด้านทั้งสองมาพบกันที่จุด B', sig: 'ia', diff: 2 }),
    cgOpt('incS', { q: 'ใน △PQR ด้านที่อยู่ระหว่าง ∠P กับ ∠R คือด้านใด', opts: ['PR', 'PQ', 'QR'], right: 'PR', nw: 1, hint: 'ด้านที่เชื่อมจุดยอด P กับ R', sig: 'is', diff: 2 }),
    cgOpt('aaa', { q: 'สามเหลี่ยมสองรูปนี้มีมุมเท่ากันทุกคู่ เท่ากันทุกประการหรือไม่', fig: cgPair({ sh: s, r2: 180, k2: .65, arcs: { 0: 1, 1: 2, 2: 3 } }), opts: ['ไม่เท่ากันทุกประการ ขนาดต่างกัน', 'เท่ากันทุกประการ แบบ ม.ม.ม.', 'เท่ากันทุกประการ แบบ ม.ด.ม.'], right: 'ไม่เท่ากันทุกประการ ขนาดต่างกัน', hint: 'มุมเท่ากันอย่างเดียว รูปอาจใหญ่หรือเล็กได้', sig: 'aaa' + s, diff: 3 }),
    cgTF('มุมเท่ากันสามคู่ (ม.ม.ม.) ไม่พอที่จะบอกว่าสามเหลี่ยมเท่ากันทุกประการ', true, 'ขยายหรือย่อรูปแล้วมุมยังเท่าเดิม', 3),
    cgTF('ด้านเท่ากันสองคู่และมุมที่ไม่อยู่ระหว่างด้านนั้นเท่ากัน (ด.ด.ม.) ใช้ยืนยันว่าเท่ากันทุกประการได้เสมอ', false, 'อาจสร้างสามเหลี่ยมได้สองแบบที่ต่างกัน', 5),
    cgOpt('ok', { q: 'ข้อใดใช้ยืนยันว่าสามเหลี่ยมสองรูปเท่ากันทุกประการได้', opts: ['ด.ม.ด.', 'ม.ม.ม.', 'ด.ด.ม.'], right: 'ด.ม.ด.', nw: 1, keep: 1, hint: 'ม.ม.ม. และ ด.ด.ม. ไม่พอ', sig: 'ok', diff: 4 }),
    cgOpt('notok', { q: 'ข้อใด<b>ใช้ยืนยันไม่ได้</b>ว่าสามเหลี่ยมสองรูปเท่ากันทุกประการ', opts: ['ม.ม.ม.', 'ด.ด.ด.', 'ม.ด.ม.'], right: 'ม.ม.ม.', nw: 1, keep: 1, hint: 'มุมเท่ากันอย่างเดียวไม่บอกขนาด', sig: 'no', diff: 4 })
  ]; };

/* ⑦ ด.ม.ด. */
const cgG7 = () => { const s = cgR(0, 3), r2 = cgPk([150, 200, 240, 120]), f2 = cgR(0, 1), a = cgR(4, 9), b = cgR(5, 12), A = cgR(35, 80), B = cgR(40, 75), z = cgR(5, 11);
  return [
    cgCrit('crit', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบใด', fig: cgPair({ sh: s, r2, f2, ticks: { 0: 1, 2: 2 }, arcs: { 0: 1 } }), right: 'ด.ม.ด.', hint: 'ด้านสองคู่ (ขีด) และมุมที่อยู่ระหว่างด้านทั้งสอง (ส่วนโค้ง)', sig: 'c' + s + r2, diff: 1 }),
    cgOpt('miss', { q: 'รู้ว่า AB = DE และ AC = DF ต้องรู้มุมคู่ใดเพิ่ม จึงสรุปได้ว่า △ABC ≅ △DEF แบบ ด.ม.ด.', opts: ['∠A = ∠D', '∠B = ∠E', '∠C = ∠F'], right: '∠A = ∠D', nw: 1, hint: 'มุมที่อยู่ระหว่าง AB กับ AC คือ ∠A', sig: 'm', diff: 2 }),
    cgCrit('bow', { q: 'กำหนด AO = BO และ CO = DO สามเหลี่ยม AOC กับ BOD เท่ากันทุกประการแบบใด', fig: cgBow({ t1: { 0: 1, 2: 2 }, t2: { 0: 1, 2: 2 } }), right: 'ด.ม.ด.', hint: '∠AOC = ∠BOD เพราะเป็นมุมตรงข้ามที่เกิดจากเส้นตรงสองเส้นตัดกัน', sig: 'bw', diff: 3 }),
    cgOpt('vert', { q: 'จากรูป มุมคู่ใดเท่ากันเพราะเป็นมุมตรงข้าม', fig: cgBow({}), opts: ['∠AOC กับ ∠BOD', '∠OAC กับ ∠OBD', '∠OCA กับ ∠ODB'], right: '∠AOC กับ ∠BOD', nw: 1, hint: 'มุมตรงข้ามเกิดที่จุดตัด O', sig: 'vt', diff: 3 }),
    cgNum('side', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบ ด.ม.ด. ด้าน EF ยาวกี่หน่วย', fig: cgPair({ sh: s, r2, f2, ticks: { 0: 1, 2: 2 }, arcs: { 0: 1 }, sl1: { 1: z }, sl2: { 1: '?' } }), a: z, unit: 'หน่วย', hint: 'EF สมนัยกับ BC', sig: 'sd' + s + z, diff: 3 }),
    cgOpt('iso', { q: 'AB = AC และ AD แบ่งครึ่ง ∠BAC ใช้เงื่อนไขใดบอกว่า △ABD ≅ △ACD', fig: cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 0: 1 }, a2: { 0: 1 } }), opts: ['ด.ม.ด. (AB = AC, ∠BAD = ∠CAD, AD ร่วม)', 'ด.ด.ด. (AB = AC, BD = CD, AD ร่วม)', 'ม.ม.ม.'], right: 'ด.ม.ด. (AB = AC, ∠BAD = ∠CAD, AD ร่วม)', hint: 'AD เป็นด้านร่วม ยาวเท่ากับตัวเอง', sig: 'is', diff: 4 }),
    cgNum('ang', { q: `△ABC ≅ △DEF แบบ ด.ม.ด. ถ้า ∠B = ${B}° ∠E มีขนาดกี่องศา`, a: B, unit: 'องศา', hint: 'เมื่อเท่ากันทุกประการแล้ว มุมที่สมนัยกันเท่ากันทุกคู่', sig: 'ag' + B, diff: 3 }),
    cgTF('ด.ม.ด. ใช้ได้เมื่อมุมที่เท่ากันอยู่ระหว่างด้านสองด้านที่เท่ากัน', true, 'ถ้ามุมไม่อยู่ระหว่างด้าน กลายเป็น ด.ด.ม. ซึ่งใช้ไม่ได้', 2),
    cgOpt('notinc', { q: 'สามเหลี่ยมสองรูปนี้ใช้ ด.ม.ด. ได้หรือไม่', fig: cgPair({ sh: s, r2, f2, ticks: { 0: 1, 2: 2 }, arcs: { 1: 1 } }), opts: ['ไม่ได้ มุมที่เท่ากันไม่อยู่ระหว่างด้านที่เท่ากัน', 'ได้ เพราะมีด้านสองคู่และมุมหนึ่งคู่', 'ได้ เพราะเป็น ม.ด.ม.'], right: 'ไม่ได้ มุมที่เท่ากันไม่อยู่ระหว่างด้านที่เท่ากัน', hint: 'ด้านที่มีขีดมาพบกันที่จุดใด แล้วส่วนโค้งอยู่ที่จุดนั้นไหม', sig: 'ni' + s, diff: 6 }),
    cgNum('per', { q: `△ABC ≅ △DEF แบบ ด.ม.ด. โดย AB = ${a}, AC = ${b} และ EF = ${z} หน่วย △ABC ยาวรอบรูปกี่หน่วย`, a: a + b + z, unit: 'หน่วย', hint: 'BC = EF', sig: 'pr' + a + b + z, diff: 5 })
  ]; };

/* ⑧ ม.ด.ม. */
const cgG8 = () => { const s = cgR(0, 3), r2 = cgPk([150, 200, 240, 120]), f2 = cgR(0, 1), A = cgR(35, 70), B = cgR(35, 70), z = cgR(4, 12);
  return [
    cgCrit('crit', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบใด', fig: cgPair({ sh: s, r2, f2, ticks: { 0: 1 }, arcs: { 0: 1, 1: 2 } }), right: 'ม.ด.ม.', hint: 'มุมสองคู่ (ส่วนโค้ง) และด้านที่อยู่ระหว่างมุมทั้งสอง (ขีด)', sig: 'c' + s + r2, diff: 1 }),
    cgOpt('miss', { q: 'รู้ว่า ∠A = ∠D และ ∠B = ∠E ต้องรู้ด้านคู่ใดเพิ่ม จึงสรุปได้ว่า △ABC ≅ △DEF แบบ ม.ด.ม.', opts: ['AB = DE', 'BC = EF', 'AC = DF'], right: 'AB = DE', nw: 1, hint: 'ด้านที่อยู่ระหว่าง ∠A กับ ∠B คือ AB', sig: 'm', diff: 2 }),
    cgNum('side', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบ ม.ด.ม. ด้าน DF ยาวกี่หน่วย', fig: cgPair({ sh: s, r2, f2, ticks: { 0: 1 }, arcs: { 0: 1, 1: 2 }, sl1: { 2: z }, sl2: { 2: '?' } }), a: z, unit: 'หน่วย', hint: 'DF สมนัยกับ AC', sig: 'sd' + s + z, diff: 3 }),
    cgOpt('kite', { q: '∠BAC = ∠DAC และ ∠BCA = ∠DCA สามเหลี่ยม ABC กับ ADC เท่ากันทุกประการแบบใด', fig: cgKite({ a1: { 0: 1, 2: 2 }, a2: { 0: 1, 2: 2 } }), opts: ['ม.ด.ม. (AC เป็นด้านร่วม)', 'ด.ม.ด.', 'ม.ม.ม.'], right: 'ม.ด.ม. (AC เป็นด้านร่วม)', hint: 'AC อยู่ระหว่างมุมที่ A และมุมที่ C ของทั้งสองรูป', sig: 'k', diff: 4 }),
    cgTF('ม.ด.ม. ต้องเป็นด้านที่อยู่ระหว่างมุมสองมุมที่เท่ากัน', true, 'ด้านต้องเชื่อมจุดยอดของมุมทั้งสอง', 2),
    cgNum('ang', { q: `△ABC ≅ △DEF แบบ ม.ด.ม. ถ้า ∠A = ${A}° และ ∠B = ${B}° แล้ว ∠F มีขนาดกี่องศา`, a: 180 - A - B, unit: 'องศา', hint: '∠F = ∠C = 180° − ∠A − ∠B', sig: 'ag' + A + B, diff: 4 }),
    cgOpt('bow', { q: 'O เป็นจุดกึ่งกลางของ AB และ ∠OAC = ∠OBD ใช้เงื่อนไขใดบอกว่า △AOC ≅ △BOD', fig: cgBow({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 1: 1 }, a2: { 1: 1 } }), opts: ['ม.ด.ม. (∠A = ∠B, AO = BO, ∠AOC = ∠BOD)', 'ด.ม.ด.', 'ด.ด.ด.'], right: 'ม.ด.ม. (∠A = ∠B, AO = BO, ∠AOC = ∠BOD)', hint: 'มุมตรงข้ามที่ O เท่ากัน และ AO อยู่ระหว่างมุมที่ A กับมุมที่ O', sig: 'bw', diff: 6 }),
    cgOpt('incS', { q: 'ใน △XYZ ด้านที่อยู่ระหว่าง ∠X กับ ∠Y คือด้านใด', opts: ['XY', 'YZ', 'XZ'], right: 'XY', nw: 1, hint: 'ด้านที่เชื่อม X กับ Y', sig: 'iz', diff: 1 }),
    cgOpt('notinc', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการหรือไม่', fig: cgPair({ sh: s, r2, f2, ticks: { 1: 1 }, arcs: { 0: 1, 1: 2 } }), opts: ['เท่ากัน แบบ ม.ม.ด. (หามุมที่สามได้ จึงเป็น ม.ด.ม.)', 'ไม่เท่ากัน เพราะด้านไม่อยู่ระหว่างมุม', 'บอกไม่ได้เลย'], right: 'เท่ากัน แบบ ม.ม.ด. (หามุมที่สามได้ จึงเป็น ม.ด.ม.)', hint: 'มุมสองคู่เท่ากัน มุมที่สามก็เท่ากันด้วย', sig: 'ni' + s, diff: 7 }),
    cgNum('per', { q: `△ABC ≅ △DEF แบบ ม.ด.ม. โดย DE = ${z}, EF = ${z + 2} และ DF = ${z + 3} หน่วย ด้าน AB ยาวกี่หน่วย`, a: z, unit: 'หน่วย', hint: 'AB สมนัยกับ DE', sig: 'pe' + z, diff: 3 })
  ]; };

/* ⑨ ด.ด.ด. */
const cgG9 = () => { const s = cgR(0, 3), r2 = cgPk([150, 200, 240, 120]), f2 = cgR(0, 1), a = cgR(4, 6), b = a + cgR(1, 2), c = b + cgR(1, 3), A = cgR(40, 65);
  return [
    cgCrit('crit', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบใด', fig: cgPair({ sh: s, r2, f2, ticks: { 0: 1, 1: 2, 2: 3 } }), right: 'ด.ด.ด.', hint: 'ด้านเท่ากันครบสามคู่', sig: 'c' + s + r2, diff: 1 }),
    cgOpt('kite', { q: 'AB = AD และ CB = CD สามเหลี่ยม ABC กับ ADC เท่ากันทุกประการแบบใด', fig: cgKite({ t1: { 0: 1, 1: 2 }, t2: { 0: 1, 1: 2 } }), opts: ['ด.ด.ด. (AC เป็นด้านร่วม)', 'ด.ม.ด.', 'ม.ม.ม.'], right: 'ด.ด.ด. (AC เป็นด้านร่วม)', hint: 'ด้านร่วม AC ยาวเท่ากับตัวเอง จึงครบสามคู่', sig: 'k', diff: 3 }),
    cgNum('ang', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบ ด.ด.ด. ∠E มีขนาดกี่องศา', fig: cgPair({ sh: s, r2, f2, ticks: { 0: 1, 1: 2, 2: 3 }, al1: { 1: `${A}°` }, al2: { 1: '?' } }), a: A, unit: 'องศา', hint: '∠E สมนัยกับ ∠B', sig: 'ag' + s + A, diff: 3 }),
    cgTF('สามเหลี่ยมสองรูปที่ด้านยาวเท่ากันทุกคู่ เท่ากันทุกประการ', true, 'เงื่อนไข ด.ด.ด.', 1),
    cgOpt('miss', { q: 'รู้ว่า AB = PQ และ BC = QR ต้องรู้ข้อใดเพิ่ม จึงสรุปได้ว่า △ABC ≅ △PQR แบบ ด.ด.ด.', opts: ['AC = PR', '∠B = ∠Q', '∠A = ∠P'], right: 'AC = PR', nw: 1, hint: 'ด.ด.ด. ต้องรู้ด้านครบสามคู่', sig: 'm', diff: 2 }),
    cgOpt('check', { q: `△ABC มีด้านยาว ${a}, ${b}, ${c} ซม. △PQR มีด้านยาว ${c}, ${a}, ${b} ซม. รูปทั้งสองเท่ากันทุกประการหรือไม่`, opts: ['เท่ากันทุกประการ แบบ ด.ด.ด.', 'ไม่เท่ากัน เพราะเรียงลำดับต่างกัน', 'บอกไม่ได้ เพราะไม่รู้มุม'], right: 'เท่ากันทุกประการ แบบ ด.ด.ด.', hint: 'ด้านชุดเดียวกัน แค่เรียงลำดับต่างกัน', sig: 'ck' + a + b + c, diff: 3 }),
    cgOpt('match', { q: `△ABC มี AB = ${a}, BC = ${b}, CA = ${c} และ △XYZ มี XY = ${b}, YZ = ${c}, ZX = ${a} เขียนความเท่ากันทุกประการได้อย่างไร`, opts: ['△ABC ≅ △ZXY', '△ABC ≅ △XYZ', '△ABC ≅ △YZX'], right: '△ABC ≅ △ZXY', nw: 1, hint: `AB = ${a} คู่กับ ZX, BC = ${b} คู่กับ XY จุด B จึงคู่กับ X`, sig: 'mt' + a + b + c, diff: 6 }),
    cgOpt('rigid', { q: 'ทำไมโครงหลังคาและสะพานจึงชอบใช้โครงรูปสามเหลี่ยม', opts: ['รู้ความยาวสามด้านแล้ว รูปสามเหลี่ยมเปลี่ยนรูปร่างไม่ได้ (ด.ด.ด.)', 'รูปสามเหลี่ยมใช้ไม้น้อยที่สุด', 'รูปสามเหลี่ยมมีมุมฉาก'], right: 'รู้ความยาวสามด้านแล้ว รูปสามเหลี่ยมเปลี่ยนรูปร่างไม่ได้ (ด.ด.ด.)', hint: 'สี่เหลี่ยมโยกบิดได้ แต่สามเหลี่ยมโยกไม่ได้', sig: 'rg', diff: 4 }),
    cgTF('สี่เหลี่ยมสองรูปที่ด้านยาวเท่ากันทุกคู่ เท่ากันทุกประการ เหมือนสามเหลี่ยม', false, 'สี่เหลี่ยมบิดมุมได้ ต้องรู้มุมด้วย', 5),
    cgNum('third', { q: `△ABC ≅ △DEF แบบ ด.ด.ด. ถ้า ∠D = ${A}° และ ∠B = ${A + 20}° แล้ว ∠C มีขนาดกี่องศา`, a: 180 - A - (A + 20), unit: 'องศา', hint: `∠A = ∠D = ${A}° แล้วใช้ผลรวมมุมภายใน 180°`, sig: 'th' + A, diff: 6 })
  ]; };

/* ⑩ ม.ม.ด. */
const cgG10 = () => { const s = cgR(0, 3), r2 = cgPk([150, 200, 240, 120]), f2 = cgR(0, 1), A = cgR(35, 70), B = cgR(35, 70), z = cgR(4, 12);
  return [
    cgCrit('crit', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบใด', fig: cgPair({ sh: s, r2, f2, ticks: { 1: 1 }, arcs: { 0: 1, 1: 2 } }), right: 'ม.ม.ด.', hint: 'มุมสองคู่ และด้านที่ไม่อยู่ระหว่างมุมทั้งสอง', sig: 'c' + s + r2, diff: 1 }),
    cgNum('third', { q: `△ABC กับ △DEF มี ∠A = ∠D = ${A}° และ ∠B = ∠E = ${B}° ∠C และ ∠F มีขนาดกี่องศา`, a: 180 - A - B, unit: 'องศา', hint: 'มุมภายในรวม 180° มุมที่สามจึงเท่ากันด้วย', sig: 't' + A + B, diff: 2 }),
    cgOpt('why', { q: 'ทำไม ม.ม.ด. จึงใช้ได้', opts: ['มุมสองคู่เท่ากัน มุมที่สามจึงเท่ากันด้วย แล้วกลายเป็น ม.ด.ม.', 'เพราะเหมือน ม.ม.ม.', 'เพราะด้านใดก็ได้'], right: 'มุมสองคู่เท่ากัน มุมที่สามจึงเท่ากันด้วย แล้วกลายเป็น ม.ด.ม.', hint: 'ผลรวมมุมภายในของสามเหลี่ยมเท่ากับ 180°', sig: 'w', diff: 3 }),
    cgOpt('pair', { q: '∠A = ∠D และ ∠B = ∠E ด้านคู่ใดเท่ากัน จึงใช้ ม.ม.ด. บอกว่า △ABC ≅ △DEF ได้ถูกต้อง', opts: ['BC = EF', 'BC = DF', 'AC = EF'], right: 'BC = EF', nw: 1, hint: 'ด้านต้องเป็นคู่ที่สมนัยกัน (B คู่ E, C คู่ F)', sig: 'p', diff: 4 }),
    cgNum('side', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบ ม.ม.ด. ด้าน EF ยาวกี่หน่วย', fig: cgPair({ sh: s, r2, f2, ticks: { 1: 1 }, arcs: { 0: 1, 1: 2 }, sl1: { 1: z }, sl2: { 1: '?' } }), a: z, unit: 'หน่วย', hint: 'EF สมนัยกับ BC', sig: 'sd' + s + z, diff: 3 }),
    cgTF('มุมสองคู่และด้านคู่ใดก็ได้ที่ยาวเท่ากัน ทำให้สามเหลี่ยมเท่ากันทุกประการเสมอ', false, 'ด้านต้องเป็นด้านที่<b>สมนัย</b>กัน ถ้าจับผิดคู่ อาจไม่เท่ากัน', 6),
    cgOpt('iso', { q: '∠ABD = ∠ACD และ AD ตั้งฉากกับ BC ใช้เงื่อนไขใดบอกว่า △ABD ≅ △ACD', fig: cgIso({ a1: { 1: 1, 2: 'r' }, a2: { 1: 1, 2: 'r' } }), opts: ['ม.ม.ด. (∠B = ∠C, ∠ADB = ∠ADC, AD ร่วม)', 'ด.ด.ด.', 'ม.ม.ม.'], right: 'ม.ม.ด. (∠B = ∠C, ∠ADB = ∠ADC, AD ร่วม)', hint: 'AD ร่วมกัน และไม่อยู่ระหว่าง ∠B กับ ∠ADB', sig: 'is', diff: 5 }),
    cgNum('per', { q: `△ABC ≅ △DEF แบบ ม.ม.ด. ถ้า DE = ${z}, EF = ${z + 1}, DF = ${z + 4} หน่วย △ABC ยาวรอบรูปกี่หน่วย`, a: 3 * z + 5, unit: 'หน่วย', hint: 'ยาวรอบรูปเท่ากัน', sig: 'pr' + z, diff: 3 }),
    cgCrit('crit2', { q: 'กำหนด ∠P = ∠X, ∠Q = ∠Y และ QR = YZ สามเหลี่ยม PQR กับ XYZ เท่ากันทุกประการแบบใด', right: 'ม.ม.ด.', hint: 'QR ไม่อยู่ระหว่าง ∠P กับ ∠Q', sig: 'c2', diff: 4 }),
    cgTF('ม.ม.ด. กับ ม.ด.ม. ต่างกันที่ตำแหน่งของด้านที่เท่ากัน', true, 'ม.ด.ม. ด้านอยู่ระหว่างมุม ส่วน ม.ม.ด. ด้านอยู่ตรงข้ามมุมหนึ่ง', 3)
  ]; };

/* ⑪ ฉ.ด.ด. */
const CG_PT = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [9, 12, 15], [12, 16, 20]];
const cgRt = (o = {}) => { const P1 = [[40, 210], [40, 60], [170, 210]], P2 = [[380, 210], [380, 60], [250, 210]];
  return cgDraw([{ P: P1, N: ['A', 'B', 'C'], arcs: { 0: 'r' }, ticks: o.t, sl: o.s1 }, { P: P2, N: ['D', 'E', 'F'], col: CGC.b, fill: CGC.bf, arcs: { 0: 'r' }, ticks: o.t, sl: o.s2 }], { W: 420, H: 240 }); };
const cgG11 = () => { const t = cgPk(CG_PT), A = cgR(25, 65);
  return [
    cgCrit('crit', { q: 'สามเหลี่ยมมุมฉากสองรูปนี้เท่ากันทุกประการแบบใด', fig: cgRt({ t: { 1: 1, 2: 2 } }), right: 'ฉ.ด.ด.', hint: 'มุมฉาก ด้านตรงข้ามมุมฉาก และด้านประกอบมุมฉากอีกหนึ่งคู่', sig: 'c', diff: 1 }),
    cgOpt('hyp', { q: 'ใน △ABC ที่มี ∠A เป็นมุมฉาก ด้านตรงข้ามมุมฉากคือด้านใด', opts: ['BC', 'AB', 'AC'], right: 'BC', nw: 1, keep: 1, hint: 'ด้านที่อยู่ตรงข้ามจุด A', sig: 'h', diff: 1 }),
    cgOpt('abbr', { q: 'ฉ.ด.ด. ย่อมาจากข้อใด', opts: ['มุมฉาก–ด้านตรงข้ามมุมฉาก–ด้านอีกด้าน', 'ฉาก–ด้าน–ดีกรี', 'มุมฉากสองมุม'], right: 'มุมฉาก–ด้านตรงข้ามมุมฉาก–ด้านอีกด้าน', hint: 'ใช้กับสามเหลี่ยมมุมฉากเท่านั้น', sig: 'ab', diff: 2 }),
    cgNum('leg', { q: `△ABC กับ △DEF เป็นสามเหลี่ยมมุมฉากที่ A และ D มี BC = EF = ${t[2]} และ AB = DE = ${t[1]} หน่วย ด้าน DF ยาวกี่หน่วย`, fig: cgRt({ t: { 1: 1, 0: 2 }, s1: { 0: t[1], 1: t[2] }, s2: { 2: '?' } }), a: t[0], unit: 'หน่วย', hint: `เท่ากันทุกประการแบบ ฉ.ด.ด. ใช้ทฤษฎีบทพีทาโกรัส: √(${t[2]}² − ${t[1]}²)`, sig: 'l' + t.join(), diff: 5 }),
    cgTF('ฉ.ด.ด. ใช้ได้กับสามเหลี่ยมทุกชนิด', false, 'ใช้กับสามเหลี่ยมมุมฉากเท่านั้น', 2),
    cgOpt('why', { q: 'ฉ.ด.ด. ใช้ได้เพราะเหตุใด', opts: ['รู้ด้านสองด้านของสามเหลี่ยมมุมฉาก หาด้านที่สามได้ด้วยทฤษฎีบทพีทาโกรัส จึงเป็น ด.ด.ด.', 'เพราะมุมฉากเท่ากันทุกรูป', 'เพราะเป็น ม.ม.ม.'], right: 'รู้ด้านสองด้านของสามเหลี่ยมมุมฉาก หาด้านที่สามได้ด้วยทฤษฎีบทพีทาโกรัส จึงเป็น ด.ด.ด.', hint: 'เชื่อมกับบทที่ 1', sig: 'w', diff: 5 }),
    cgOpt('iso', { q: 'AB = AC และ AD ตั้งฉากกับ BC ที่ D ใช้เงื่อนไขใดบอกว่า △ABD ≅ △ACD', fig: cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 2: 'r' }, a2: { 2: 'r' } }), opts: ['ฉ.ด.ด. (มุมฉากที่ D, AB = AC, AD ร่วม)', 'ด.ม.ด.', 'ม.ม.ม.'], right: 'ฉ.ด.ด. (มุมฉากที่ D, AB = AC, AD ร่วม)', hint: 'AB และ AC เป็นด้านตรงข้ามมุมฉาก', sig: 'is', diff: 4 }),
    cgNum('bd', { q: `AB = AC = ${t[2]} และ AD ตั้งฉากกับ BC ที่ D โดย AD = ${t[1]} หน่วย BC ยาวกี่หน่วย`, fig: cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 2: 'r' }, a2: { 2: 'r' } }), a: 2 * t[0], unit: 'หน่วย', hint: `△ABD ≅ △ACD จึงได้ BD = CD = √(${t[2]}² − ${t[1]}²)`, sig: 'bd' + t.join(), diff: 7 }),
    cgNum('ang', { q: `△ABC ≅ △DEF แบบ ฉ.ด.ด. (มุมฉากที่ A และ D) ถ้า ∠B = ${A}° ∠F มีขนาดกี่องศา`, a: 90 - A, unit: 'องศา', hint: '∠F = ∠C = 90° − ∠B', sig: 'ag' + A, diff: 5 }),
    cgOpt('need', { q: 'สามเหลี่ยมมุมฉากสองรูปมีด้านตรงข้ามมุมฉากยาวเท่ากัน ต้องรู้อะไรเพิ่มอีก จึงใช้ ฉ.ด.ด. ได้', opts: ['ด้านประกอบมุมฉากยาวเท่ากันหนึ่งคู่', 'มุมแหลมเท่ากันหนึ่งคู่เท่านั้น', 'ไม่ต้องรู้เพิ่ม'], right: 'ด้านประกอบมุมฉากยาวเท่ากันหนึ่งคู่', hint: 'ฉ. แล้ว ด. (ด้านตรงข้ามมุมฉาก) แล้ว ด. อีกหนึ่ง', sig: 'nd', diff: 3 })
  ]; };

/* ⑫ เลือกเงื่อนไขให้ถูก (ผสม + ยืนยันไม่ได้) */
const CG_CASES = [[{ 0: 1, 2: 2 }, { 0: 1 }, 'ด.ม.ด.'], [{ 0: 1 }, { 0: 1, 1: 2 }, 'ม.ด.ม.'], [{ 0: 1, 1: 2, 2: 3 }, {}, 'ด.ด.ด.'], [{ 1: 1 }, { 0: 1, 1: 2 }, 'ม.ม.ด.'], [{ 0: 1, 1: 2 }, { 0: 1 }, 'ยืนยันไม่ได้ (ด.ด.ม.)'], [{}, { 0: 1, 1: 2, 2: 3 }, 'ยืนยันไม่ได้ (ม.ม.ม.)']];
const cgG12 = () => { const pick = shuffle(CG_CASES.map((c, i) => i)).slice(0, 6);
  const its = pick.map((ci, n) => { const [tk, ar, right] = CG_CASES[ci], s = cgR(0, 3), r2 = cgPk([150, 200, 240, 120]), f2 = cgR(0, 1), wrong = shuffle(CG_CASES.map(c => c[2]).filter(t => t !== right)).slice(0, 2);
    return cgOpt('pick', { q: 'จากเครื่องหมายบนรูป สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบใด', fig: cgPair({ sh: s, r2, f2, ticks: tk, arcs: ar }), opts: [right, ...wrong], right, nw: 1, hint: 'ดูว่ามุม (ส่วนโค้ง) อยู่ระหว่างด้าน (ขีด) หรือด้านอยู่ระหว่างมุม', sig: right + s + r2, diff: 2 + n }); });
  return [...its,
    cgOpt('txt1', { q: 'AB = DE, ∠B = ∠E, BC = EF สรุปได้ว่าอย่างไร', opts: ['△ABC ≅ △DEF แบบ ด.ม.ด.', '△ABC ≅ △DEF แบบ ด.ด.ด.', 'สรุปไม่ได้'], right: '△ABC ≅ △DEF แบบ ด.ม.ด.', hint: '∠B อยู่ระหว่าง AB กับ BC', sig: 't1', diff: 3 }),
    cgOpt('txt2', { q: '∠A = ∠P, ∠B = ∠Q, ∠C = ∠R สรุปได้ว่าอย่างไร', opts: ['สรุปไม่ได้ว่าเท่ากันทุกประการ', '△ABC ≅ △PQR แบบ ม.ม.ม.', '△ABC ≅ △PQR แบบ ม.ด.ม.'], right: 'สรุปไม่ได้ว่าเท่ากันทุกประการ', hint: 'ไม่รู้ความยาวด้านเลย', sig: 't2', diff: 4 }),
    cgOpt('txt3', { q: 'AB = XY, BC = YZ, ∠A = ∠X สรุปได้ว่าอย่างไร', opts: ['สรุปไม่ได้ (เป็น ด.ด.ม.)', '△ABC ≅ △XYZ แบบ ด.ม.ด.', '△ABC ≅ △XYZ แบบ ม.ด.ม.'], right: 'สรุปไม่ได้ (เป็น ด.ด.ม.)', hint: '∠A ไม่อยู่ระหว่าง AB กับ BC', sig: 't3', diff: 6 }),
    cgOpt('txt4', { q: '∠A = ∠D, AB = DE, ∠B = ∠E สรุปได้ว่าอย่างไร', opts: ['△ABC ≅ △DEF แบบ ม.ด.ม.', '△ABC ≅ △DEF แบบ ม.ม.ด.', 'สรุปไม่ได้'], right: '△ABC ≅ △DEF แบบ ม.ด.ม.', hint: 'AB อยู่ระหว่าง ∠A กับ ∠B', sig: 't4', diff: 3 })]; };

/* ⑬ หาค่าที่ไม่ทราบ */
const cgG13 = () => { const x = cgR(2, 9), y = cgR(2, 8), A = cgR(30, 70), z = cgR(3, 9), w = cgR(5, 15), k = cgR(2, 5);
  return [
    cgNum('x1', { q: `△ABC ≅ △DEF ถ้า AB = x + ${w} และ DE = ${x + w} หน่วย ค่า x เท่ากับเท่าใด`, a: x, hint: `x + ${w} = ${x + w}`, sig: 'x1' + x + w, diff: 1 }),
    cgNum('x2', { q: `△ABC ≅ △PQR ถ้า BC = ${k}x − 1 และ QR = ${k * x - 1} หน่วย ค่า x เท่ากับเท่าใด`, a: x, hint: `${k}x − 1 = ${k * x - 1}`, sig: 'x2' + k + x, diff: 2 }),
    cgNum('ang', { q: `△ABC ≅ △DEF ถ้า ∠B = (2y + ${A - 2 * y})° และ ∠E = ${A}° ค่า y เท่ากับเท่าใด`, a: y, hint: `2y + ${A - 2 * y} = ${A}`, sig: 'an' + y + A, diff: 3 }),
    cgNum('fig', { q: 'สามเหลี่ยมสองรูปนี้เท่ากันทุกประการแบบ ด.ด.ด. ค่า x เท่ากับเท่าใด', fig: cgPair({ sh: cgR(0, 3), r2: 200, ticks: { 0: 1, 1: 2, 2: 3 }, sl1: { 1: `${z + y}` }, sl2: { 1: `x + ${z}` } }), a: y, hint: `x + ${z} = ${z + y}`, sig: 'f' + z + y, diff: 4 }),
    cgNum('two', { q: `△ABC ≅ △DEF ถ้า AB = 3x, DE = x + ${2 * z} หน่วย AB ยาวกี่หน่วย`, a: 3 * z, unit: 'หน่วย', hint: `3x = x + ${2 * z} ได้ x = ${z} แล้วแทนค่า`, sig: 'tw' + z, diff: 5 }),
    cgNum('sumang', { q: `△ABC ≅ △DEF ถ้า ∠A = ${A}°, ∠E = (x + ${y})° และ ∠C = ${180 - A - (x + y)}° ค่า x เท่ากับเท่าใด`, a: x, hint: `∠B = ∠E และ ∠A + ∠B + ∠C = 180°`, sig: 'sa' + A + x + y, diff: 6 }),
    cgNum('per', { q: `△ABC ≅ △DEF ด้าน △ABC ยาว x, x + 2, x + 4 ซม. และ △DEF ยาวรอบรูป ${3 * x + 6} ซม. ค่า x เท่ากับเท่าใด`, a: x, hint: `x + (x + 2) + (x + 4) = ${3 * x + 6}`, sig: 'pe' + x, diff: 5 }),
    cgNum('mid', { q: `AD แบ่งครึ่งฐาน BC ของสามเหลี่ยมหน้าจั่ว ABC (AB = AC) ทำให้ △ABD ≅ △ACD ถ้า BD = 2x + 1 และ DC = ${2 * x + 1} หน่วย BC ยาวกี่หน่วย`, fig: cgIso({ t1: { 0: 1, 1: 2 }, t2: { 0: 1, 1: 2 } }), a: 2 * (2 * x + 1), unit: 'หน่วย', hint: 'BC = BD + DC', sig: 'md' + x, diff: 4 }),
    cgNum('both', { q: `△PQR ≅ △XYZ ถ้า PQ = 2a + 3, XY = ${2 * x + 3}, QR = b − 1 และ YZ = ${y + 5} หน่วย ค่า a + b เท่ากับเท่าใด`, a: x + y + 6, hint: `2a + 3 = ${2 * x + 3} และ b − 1 = ${y + 5}`, sig: 'bt' + x + y, diff: 7 }),
    ((t) => cgTF(`ถ้า △ABC ≅ △DEF และ AB = 2x, DE = ${2 * x} แล้ว x = ${t ? x : 2 * x}`, t, `AB = DE จึงได้ 2x = ${2 * x} แล้ว x = ${x}`, 2))(cgR(0, 1) === 1)
  ]; };

/* ⑭ การพิสูจน์ */
const CG_RS = { given: 'กำหนดให้', common: 'เป็นด้านร่วม', vert: 'เป็นมุมตรงข้าม', sas: 'ด.ม.ด.', asa: 'ม.ด.ม.', sss: 'ด.ด.ด.', cpct: 'ด้าน/มุมคู่ที่สมนัยกันของรูปสามเหลี่ยมที่เท่ากันทุกประการ' };
const cgProofQ = (kind, o) => cgOpt(kind, { q: o.q, fig: o.fig, opts: [o.right, ...o.wrong], right: o.right, hint: o.hint, sig: o.sig, diff: o.diff });
const cgG14 = () => [
  cgProofQ('r1', { q: 'พิสูจน์ △AOC ≅ △BOD (AO = BO, CO = DO) บรรทัด "∠AOC = ∠BOD" ใช้เหตุผลใด', fig: cgBow({ t1: { 0: 1, 2: 2 }, t2: { 0: 1, 2: 2 } }), right: CG_RS.vert, wrong: [CG_RS.given, CG_RS.common], hint: 'มุมที่เกิดจากเส้นตรงสองเส้นตัดกันและอยู่ตรงข้ามกัน', sig: 'r1', diff: 1 }),
  cgProofQ('r2', { q: 'พิสูจน์ △ABC ≅ △ADC (AB = AD, CB = CD) บรรทัด "AC = AC" ใช้เหตุผลใด', fig: cgKite({ t1: { 0: 1, 1: 2 }, t2: { 0: 1, 1: 2 } }), right: CG_RS.common, wrong: [CG_RS.given, CG_RS.vert], hint: 'AC เป็นด้านของทั้งสองรูป', sig: 'r2', diff: 1 }),
  cgProofQ('r3', { q: 'พิสูจน์ △AOC ≅ △BOD ได้ AO = BO, ∠AOC = ∠BOD, CO = DO แล้ว บรรทัดสรุป "△AOC ≅ △BOD" ใช้เหตุผลใด', right: CG_RS.sas, wrong: [CG_RS.asa, CG_RS.sss], hint: 'ด้าน มุมที่อยู่ระหว่าง ด้าน', sig: 'r3', diff: 2 }),
  cgProofQ('r4', { q: 'พิสูจน์ได้ △ABD ≅ △ACD แล้ว บรรทัด "BD = CD" ใช้เหตุผลใด', right: CG_RS.cpct, wrong: [CG_RS.given, CG_RS.common], hint: 'เมื่อเท่ากันทุกประการแล้ว ส่วนที่สมนัยกันเท่ากัน', sig: 'r4', diff: 3 }),
  cgProofQ('first', { q: 'การพิสูจน์ว่าสามเหลี่ยมสองรูปเท่ากันทุกประการ ควรเริ่มอย่างไร', right: 'เขียนสิ่งที่กำหนดให้ และสิ่งที่ต้องพิสูจน์', wrong: ['เขียนคำตอบสุดท้ายก่อน', 'วัดด้วยไม้บรรทัด'], hint: 'รู้อะไร และต้องการอะไร', sig: 'f', diff: 2 }),
  cgProofQ('order', { q: 'ลำดับการพิสูจน์ข้อใดถูกต้อง', right: 'หาส่วนที่เท่ากัน 3 คู่ → บอกเงื่อนไข → สรุปส่วนที่สมนัยกัน', wrong: ['สรุปส่วนที่สมนัยกัน → หาส่วนที่เท่ากัน → บอกเงื่อนไข', 'บอกเงื่อนไข → สรุปส่วนที่สมนัยกัน → หาส่วนที่เท่ากัน'], hint: 'ต้องรู้ว่าเท่ากันทุกประการก่อน จึงสรุปส่วนอื่นได้', sig: 'o', diff: 4 }),
  cgProofQ('r5', { q: 'พิสูจน์ △ABC ≅ △ADC (∠BAC = ∠DAC, ∠BCA = ∠DCA) บรรทัดสรุปใช้เหตุผลใด', fig: cgKite({ a1: { 0: 1, 2: 2 }, a2: { 0: 1, 2: 2 } }), right: CG_RS.asa, wrong: [CG_RS.sas, CG_RS.sss], hint: 'มุม ด้านร่วม มุม', sig: 'r5', diff: 4 }),
  cgProofQ('miss', { q: 'พิสูจน์ △ABC ≅ △DEF แบบ ด.ม.ด. เขียนได้ AB = DE (กำหนดให้) และ ∠B = ∠E (กำหนดให้) บรรทัดถัดไปต้องเป็นข้อใด', right: 'BC = EF', wrong: ['AC = DF', '∠C = ∠F'], hint: 'ด้านที่สองต้องติดกับ ∠B', sig: 'ms', diff: 5 }),
  cgProofQ('after', { q: 'พิสูจน์ได้ △ABC ≅ △ADC (ด.ด.ด.) จากรูปว่าว แล้วสรุปได้ข้อใดต่อ', fig: cgKite({ t1: { 0: 1, 1: 2 }, t2: { 0: 1, 1: 2 } }), right: '∠BAC = ∠DAC (AC แบ่งครึ่ง ∠BAD)', wrong: ['AB = BC', '∠ABC = ∠BAC'], hint: 'มุมที่สมนัยกันเท่ากัน: ∠BAC คู่กับ ∠DAC', sig: 'af', diff: 6 }),
  cgProofQ('given', { q: 'ในการพิสูจน์ ข้อมูลที่โจทย์บอกมาแล้วใช้เหตุผลว่าอย่างไร', right: CG_RS.given, wrong: [CG_RS.common, CG_RS.cpct], hint: 'ไม่ต้องพิสูจน์ซ้ำ ใช้ได้เลย', sig: 'gv', diff: 1 }),
  cgProofQ('r6', { q: 'พิสูจน์ △AOC ≅ △BOD ได้ ∠OAC = ∠OBD, AO = BO, ∠AOC = ∠BOD แล้ว บรรทัดสรุปใช้เหตุผลใด', fig: cgBow({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 1: 1 }, a2: { 1: 1 } }), right: CG_RS.asa, wrong: [CG_RS.sas, CG_RS.sss], hint: 'มุม ด้านที่อยู่ระหว่าง มุม', sig: 'r6', diff: 5 }),
  cgTF('ในการพิสูจน์ ทุกบรรทัดต้องมีเหตุผลกำกับ', true, 'เหตุผลอาจเป็น กำหนดให้ ด้านร่วม มุมตรงข้าม หรือเงื่อนไขที่พิสูจน์แล้ว', 2)
];

/* ⑮ การนำไปใช้ */
const cgG15 = () => { const B = cgR(40, 75), d = cgR(15, 60), t = cgPk(CG_PT), a = cgR(30, 70), w = cgR(40, 120);
  return [
    cgNum('base', { q: `สามเหลี่ยมหน้าจั่ว ABC มี AB = AC ถ้า ∠B = ${B}° ∠C มีขนาดกี่องศา`, fig: cgIso({ t1: { 0: 1 }, t2: { 0: 1 } }), a: B, unit: 'องศา', hint: 'แบ่งด้วย AD แล้ว △ABD ≅ △ACD จึงได้ ∠B = ∠C', sig: 'b' + B, diff: 1 }),
    cgNum('apex', { q: `สามเหลี่ยมหน้าจั่ว ABC มี AB = AC และ ∠B = ${B}° ∠A มีขนาดกี่องศา`, a: 180 - 2 * B, unit: 'องศา', hint: '∠C = ∠B แล้วใช้ผลรวม 180°', sig: 'a' + B, diff: 3 }),
    cgNum('perp', { q: 'สามเหลี่ยมหน้าจั่ว AB = AC และ AD แบ่งครึ่ง ∠BAC พบ BC ที่ D ∠ADB มีขนาดกี่องศา', fig: cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 0: 1 }, a2: { 0: 1 } }), a: 90, unit: 'องศา', hint: '△ABD ≅ △ACD (ด.ม.ด.) จึง ∠ADB = ∠ADC และรวมกันเป็น 180°', sig: 'p', diff: 4 }),
    cgNum('river', { q: `วัดความกว้างแม่น้ำ: ปักหลักให้ △ABC ≅ △EDC (มุมตรงข้ามที่ C, BC = DC, ∠B = ∠D = 90°) แล้ววัด DE บนฝั่งได้ ${w} เมตร แม่น้ำกว้าง AB กี่เมตร`, a: w, unit: 'เมตร', hint: 'AB สมนัยกับ ED', sig: 'rv' + w, diff: 4 }),
    cgOpt('river2', { q: 'การวัดความกว้างแม่น้ำด้วยวิธีนี้ อาศัยความเท่ากันทุกประการแบบใด', opts: ['ม.ด.ม.', 'ด.ด.ด.', 'ม.ม.ม.'], right: 'ม.ด.ม.', nw: 1, hint: 'มุมฉาก ด้าน BC = DC มุมตรงข้ามที่ C', sig: 'rv2', diff: 5 }),
    cgNum('pgram', { q: `สี่เหลี่ยมด้านขนาน ABCD มีเส้นทแยงมุม AC แบ่งเป็น △ABC ≅ △CDA ถ้า AB = ${d} ซม. CD ยาวกี่เซนติเมตร`, a: d, unit: 'ซม.', hint: 'AB สมนัยกับ CD', sig: 'pg' + d, diff: 3 }),
    cgNum('ladder', { q: `บันไดสองอันยาวเท่ากัน ${t[2]} เมตร พิงผนังตั้งฉากกับพื้น ปลายบนสูงจากพื้นเท่ากัน ${t[1]} เมตร โคนบันไดอันหนึ่งห่างผนัง ${t[0]} เมตร อีกอันห่างผนังกี่เมตร`, a: t[0], unit: 'เมตร', hint: 'สามเหลี่ยมมุมฉากเท่ากันทุกประการแบบ ฉ.ด.ด.', sig: 'ld' + t.join(), diff: 5 }),
    cgOpt('kite', { q: 'ว่าวมี AB = AD และ CB = CD เส้นทแยงมุม AC ทำอะไรกับ ∠BAD', fig: cgKite({ t1: { 0: 1, 1: 2 }, t2: { 0: 1, 1: 2 } }), opts: ['แบ่งครึ่ง ∠BAD', 'ตั้งฉากกับ AB', 'ไม่เกี่ยวกับ ∠BAD'], right: 'แบ่งครึ่ง ∠BAD', hint: '△ABC ≅ △ADC (ด.ด.ด.) จึง ∠BAC = ∠DAC', sig: 'kt', diff: 5 }),
    cgNum('isoP', { q: `สามเหลี่ยมหน้าจั่ว ABC มี AB = AC = ${t[2]} และ AD ตั้งฉากกับ BC ที่ D ถ้า BC = ${2 * t[0]} หน่วย AD ยาวกี่หน่วย`, fig: cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 2: 'r' }, a2: { 2: 'r' } }), a: t[1], unit: 'หน่วย', hint: `△ABD ≅ △ACD (ฉ.ด.ด.) BD = ${t[0]} แล้วใช้พีทาโกรัส`, sig: 'ip' + t.join(), diff: 7 }),
    cgNum('eq', { q: 'สามเหลี่ยมด้านเท่ามีมุมภายในแต่ละมุมกี่องศา', a: 60, unit: 'องศา', hint: 'ด้านเท่ากันทุกด้าน จึงมุมเท่ากันทุกมุม: 180 ÷ 3', sig: 'eq', diff: 2 })
  ]; };

/* ⑯ พิชิตความเท่ากันทุกประการ */
const cgG16 = () => { const mix = [cgG3, cgG7, cgG8, cgG9, cgG10, cgG11, cgG12, cgG13, cgG14, cgG15].flatMap(g => shuffle(g().filter(q => (q.__diff || 0) >= 4 && q.__kind !== 'cgtf')).slice(0, 1));
  return mix.map(q => Object.assign(q, { __diff: Math.max(4, q.__diff) })); };

/* =========================================================
   lessons (teach pages come from m2gd.js)
   ========================================================= */
const LG8 = (no, place, title, short, goal, game) => ({ id: 8800 + no, no, place, title, short, tone: TONES5[(no + 3) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M2C8 = [
  LG8(1, 'ห้องฝาแฝด', 'รู้จักความเท่ากันทุกประการ', 'ทับกันสนิท', 'รูปสองรูปเท่ากันทุกประการเมื่อเลื่อน สะท้อน หรือหมุนแล้วทับกันได้สนิท และแยกได้ว่าพื้นที่หรือยาวรอบรูปเท่ากันยังไม่พอ', cgG1),
  LG8(2, 'ห้องไม้บรรทัด', 'ส่วนของเส้นตรง มุม และวงกลมที่เท่ากันทุกประการ', 'เส้น มุม วงกลม', 'ส่วนของเส้นตรงยาวเท่ากัน มุมมีขนาดเท่ากัน และวงกลมรัศมีเท่ากัน คือเท่ากันทุกประการ', cgG2),
  LG8(3, 'ห้องจับคู่', 'ความสมนัย', 'ความสมนัย', 'อ่าน △ABC ≅ △DEF แล้วบอกจุดยอด ด้าน และมุมที่สมนัยกัน และเขียนความเท่ากันทุกประการให้ถูกลำดับ', cgG3),
  LG8(4, 'ห้องรูปหลายเหลี่ยม', 'รูปหลายเหลี่ยมที่เท่ากันทุกประการ', 'รูปหลายเหลี่ยม', 'ใช้ด้านและมุมที่สมนัยกันของรูปหลายเหลี่ยมที่เท่ากันทุกประการหาความยาวและขนาดของมุม', cgG4),
  LG8(5, 'ห้องกฎลับ', 'สมบัติของความเท่ากันทุกประการ', 'สมบัติ', 'รู้จักสมบัติสะท้อน สมมาตร ถ่ายทอด และเห็นว่าเท่ากันทุกประการแล้วพื้นที่เท่ากัน แต่กลับข้อความไม่ได้', cgG5),
  LG8(6, 'ห้องทดลองสามเหลี่ยม', 'สามเหลี่ยมที่เท่ากันทุกประการต้องรู้อะไรบ้าง', 'ต้องรู้อะไร', 'เห็นว่าสามเหลี่ยมใช้ส่วนที่เท่ากัน 3 คู่ในแบบที่ถูกต้อง และ ม.ม.ม. กับ ด.ด.ม. ใช้ยืนยันไม่ได้', cgG6),
  LG8(7, 'ห้อง ด.ม.ด.', 'เงื่อนไข ด้าน–มุม–ด้าน', 'ด.ม.ด.', 'ใช้ด้านสองคู่และมุมที่อยู่ระหว่างด้านทั้งสองยืนยันความเท่ากันทุกประการ', cgG7),
  LG8(8, 'ห้อง ม.ด.ม.', 'เงื่อนไข มุม–ด้าน–มุม', 'ม.ด.ม.', 'ใช้มุมสองคู่และด้านที่อยู่ระหว่างมุมทั้งสองยืนยันความเท่ากันทุกประการ', cgG8),
  LG8(9, 'ห้อง ด.ด.ด.', 'เงื่อนไข ด้าน–ด้าน–ด้าน', 'ด.ด.ด.', 'ใช้ด้านสามคู่ยืนยันความเท่ากันทุกประการ และเห็นว่าโครงสามเหลี่ยมแข็งแรงเพราะเปลี่ยนรูปไม่ได้', cgG9),
  LG8(10, 'ห้อง ม.ม.ด.', 'เงื่อนไข มุม–มุม–ด้าน', 'ม.ม.ด.', 'ใช้มุมสองคู่และด้านที่สมนัยกันซึ่งไม่อยู่ระหว่างมุม โดยหามุมที่สามแล้วกลายเป็น ม.ด.ม.', cgG10),
  LG8(11, 'ห้องมุมฉาก', 'เงื่อนไข ฉาก–ด้าน–ด้าน', 'ฉ.ด.ด.', 'ใช้กับสามเหลี่ยมมุมฉาก: ด้านตรงข้ามมุมฉากและด้านอีกด้านเท่ากัน เชื่อมกับทฤษฎีบทพีทาโกรัส', cgG11),
  LG8(12, 'ห้องเลือกกุญแจ', 'เลือกเงื่อนไขให้ถูกต้อง', 'เลือกเงื่อนไข', 'ดูเครื่องหมายบนรูปหรือข้อความ แล้วบอกว่าเท่ากันทุกประการแบบใด หรือยืนยันไม่ได้', cgG12),
  LG8(13, 'ห้องตัวแปร', 'หาค่าที่ไม่ทราบจากความเท่ากันทุกประการ', 'หาค่าตัวแปร', 'ตั้งสมการจากด้านหรือมุมที่สมนัยกันของรูปที่เท่ากันทุกประการ แล้วหาค่าตัวแปร', cgG13),
  LG8(14, 'ห้องพิสูจน์', 'การให้เหตุผลและการพิสูจน์', 'การพิสูจน์', 'เรียงขั้นการพิสูจน์ ใช้เหตุผล กำหนดให้ ด้านร่วม มุมตรงข้าม เงื่อนไขความเท่ากันทุกประการ และส่วนที่สมนัยกัน', cgG14),
  LG8(15, 'สนามนักสืบ', 'การนำความเท่ากันทุกประการไปใช้', 'นำไปใช้', 'ใช้ความเท่ากันทุกประการกับสามเหลี่ยมหน้าจั่ว ว่าว สี่เหลี่ยมด้านขนาน และวัดระยะที่วัดตรง ๆ ไม่ได้', cgG15),
  LG8(16, 'สำนักงานนักสืบฝาแฝด', 'พิชิตความเท่ากันทุกประการ', 'พิชิต', 'ผสมทุกเรื่อง: ความสมนัย เลือกเงื่อนไข หาค่าที่ไม่ทราบ พิสูจน์ และนำไปใช้', cgG16)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const EXAM_M2C8 = xrot([
  { q: 'ข้อใดเท่ากันทุกประการเสมอ', opts: ['วงกลมสองวงที่รัศมีเท่ากัน', 'สี่เหลี่ยมสองรูปที่พื้นที่เท่ากัน', 'สามเหลี่ยมสองรูปที่มุมเท่ากันทุกคู่', 'สี่เหลี่ยมสองรูปที่ยาวรอบรูปเท่ากัน'], a: 0 },
  { q: '△ABC ≅ △PQR ด้าน BC สมนัยกับด้านใด', opts: ['QR', 'PQ', 'PR', 'RP'], a: 0 },
  { q: '△ABC ≅ △RPQ มุม B สมนัยกับมุมใด', opts: ['∠P', '∠Q', '∠R', '∠B'], a: 0 },
  { q: '△ABC ≅ △DEF ข้อใดเขียนแทนได้', opts: ['△CAB ≅ △FDE', '△CAB ≅ △DEF', '△ABC ≅ △FED', '△BAC ≅ △DEF'], a: 0 },
  { q: '△ABC ≅ △DEF ถ้า ∠A = 50° และ ∠E = 70° แล้ว ∠F มีขนาดเท่าใด', opts: ['60°', '70°', '50°', '120°'], a: 0 },
  { q: 'รู้ว่า △KLM ≅ △RST และ △RST ≅ △UVW จึงสรุปว่า △KLM ≅ △UVW การสรุปนี้อาศัยสมบัติใด', opts: ['สมบัติถ่ายทอด', 'สมบัติสะท้อน', 'สมบัติสมมาตร', 'สมบัติการแจกแจง'], a: 0 },
  { q: 'นักเรียนวัดได้ว่า ∠K = ∠U, ∠L = ∠V และ ∠M = ∠W เพียงเท่านี้ เขาสรุปเรื่อง △KLM กับ △UVW ได้อย่างไร', opts: ['สรุปไม่ได้ เพราะ ม.ม.ม. ไม่พอ', 'เท่ากันทุกประการ แบบ ม.ม.ม.', 'เท่ากันทุกประการ แบบ ม.ด.ม.', 'เท่ากันทุกประการ แบบ ม.ม.ด.'], a: 0 },
  { q: 'AB = DE, ∠B = ∠E, BC = EF ข้อใดถูกต้อง', opts: ['△ABC ≅ △DEF แบบ ด.ม.ด.', '△ABC ≅ △DEF แบบ ด.ด.ด.', '△ABC ≅ △EDF แบบ ด.ม.ด.', 'สรุปไม่ได้'], a: 0 },
  { q: '∠A = ∠X, AB = XY, ∠B = ∠Y ข้อใดถูกต้อง', opts: ['△ABC ≅ △XYZ แบบ ม.ด.ม.', '△ABC ≅ △XYZ แบบ ม.ม.ด.', '△ABC ≅ △YXZ แบบ ม.ด.ม.', 'สรุปไม่ได้'], a: 0 },
  { q: 'AB = XY, BC = YZ, ∠A = ∠X สรุปได้อย่างไร', opts: ['สรุปไม่ได้ว่าเท่ากันทุกประการ', '△ABC ≅ △XYZ แบบ ด.ม.ด.', '△ABC ≅ △XYZ แบบ ด.ด.ด.', '△ABC ≅ △XYZ แบบ ม.ด.ม.'], a: 0 },
  { q: 'ว่าว ABCD มี AB = AD และ CB = CD ข้อใดถูกต้อง', opts: ['△ABC ≅ △ADC แบบ ด.ด.ด.', '△ABC ≅ △ADC แบบ ม.ม.ม.', '△ABC ≅ △CDA แบบ ด.ด.ด.', 'สรุปไม่ได้'], a: 0 },
  { q: 'AB กับ CD ตัดกันที่ O โดย AO = BO และ CO = DO มุม AOC เท่ากับมุม BOD เพราะเหตุใด', opts: ['เป็นมุมตรงข้าม', 'กำหนดให้', 'เป็นด้านร่วม', 'เป็นมุมฉาก'], a: 0 },
  { q: 'สามเหลี่ยมมุมฉากสองรูปมีด้านตรงข้ามมุมฉากยาว 17 และด้านประกอบมุมฉากยาว 8 เท่ากัน ด้านที่เหลือยาวเท่าใด', opts: ['15', '9', '25', '17'], a: 0 },
  { q: 'สามเหลี่ยมหน้าจั่ว ABC มี AB = AC และ ∠B = 65° ∠A มีขนาดเท่าใด', opts: ['50°', '65°', '115°', '25°'], a: 0 },
  { q: 'สามเหลี่ยมหน้าจั่ว AB = AC และ AD แบ่งครึ่ง ∠A พบ BC ที่ D มุม ADB มีขนาดเท่าใด', opts: ['90°', '45°', '60°', '180°'], a: 0 },
  { q: 'ป้ายสามเหลี่ยมสองป้ายเท่ากันทุกประการ ด้านหนึ่งของป้ายแรกยาว (3x − 2) ซม. ด้านที่สมนัยกันของป้ายที่สองยาว 13 ซม. x มีค่าเท่าใด', opts: ['5', '11/3', '15', '13'], a: 0 },
  { q: '△PQR ≅ △XYZ ถ้า ∠Q = (2y + 10)° และ ∠Y = 70° ค่า y เท่ากับเท่าใด', opts: ['30', '40', '35', '60'], a: 0 },
  { q: 'พิสูจน์ได้ △ABD ≅ △ACD แล้ว สรุป BD = CD ด้วยเหตุผลใด', opts: ['ด้านคู่ที่สมนัยกันของรูปสามเหลี่ยมที่เท่ากันทุกประการ', 'กำหนดให้', 'เป็นด้านร่วม', 'เป็นมุมตรงข้าม'], a: 0 },
  { q: 'วัดความกว้างแม่น้ำโดยสร้าง △ABC ≅ △EDC แบบ ม.ด.ม. แล้ววัด DE ได้ 64 เมตร แม่น้ำกว้าง AB เท่าใด', opts: ['64 เมตร', '128 เมตร', '32 เมตร', 'บอกไม่ได้'], a: 0 },
  { q: 'โครงหลังคานิยมใช้รูปสามเหลี่ยมเพราะเหตุใด', opts: ['ด้านยาวคงที่แล้วรูปเปลี่ยนไม่ได้ (ด.ด.ด.)', 'มุมทุกมุมเท่ากัน', 'ใช้ไม้มากที่สุด', 'มีมุมฉากเสมอ'], a: 0 }
].map(x => ({ ...x })), 3);
LESSONS_M2C8.push({ id: 8819, boss: true, place: 'รังจอมโจรฝาแฝด', title: 'ด่านบอส: ม.2 บทที่ 8 ความเท่ากันทุกประการ', short: 'ด่านบอส · ข้อสอบ', tone: 'mint',
  goal: 'ตอบคำถามเรื่องความเท่ากันทุกประการ ความสมนัย เงื่อนไขของสามเหลี่ยม และการนำไปใช้ 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อจับจอมโจรฝาแฝด',
  exam: EXAM_M2C8, pass: 16, bossName: 'จอมโจรฝาแฝด', bossPal: 'mint', emblem: '≅', bossKind: 'owlthief',
  winLine: 'จับจอมโจรฝาแฝดได้แล้ว! แยกตัวจริงกับตัวปลอมได้แม่นทุกมุมทุกด้าน', loseLine: 'จอมโจรฝาแฝดยังหนีไปได้ ลองทวนเงื่อนไข ด.ม.ด. ม.ด.ม. ด.ด.ด. อีกนิดแล้วมาไล่จับใหม่นะ!' });
