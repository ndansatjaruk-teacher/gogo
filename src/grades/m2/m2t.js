/* =========================================================
   ม.2 บทที่ 4 การแปลงทางเรขาคณิต — ด่าน 8401–8415 + บอส 8419 (v336 · ผู้ใช้ขอ) · prefix tx · เมือง 106
   ตามแผน 15 ด่านของผู้ใช้: พื้นฐาน (1–2) · เลื่อนขนาน (3–5) · สะท้อน (6–8) · หมุน (9–12) · เปรียบเทียบ/หลายขั้น/พิชิต (13–15)
   ผู้ใช้ขอ: เห็นภาพก่อนสูตร — ด่าน “เข้าใจหลักการ” ใช้รูปบนตาราง (ไม่มีแกน) ด่าน “บนระนาบพิกัด” จึงใช้พิกัด
   ใช้ระนาบพิกัดของ ม.1 บทที่ 8 (k1Plane k1Plot) · ไฟล์นี้: รูปบนตาราง รูปบนระนาบ ชนิดข้อ เกม บอส · หน้าสอนอยู่ใน m2td.js
   ========================================================= */
const txR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const txP = a => a[Math.floor(Math.random() * a.length)];
const txNz = (a, b) => { let v = 0; while (!v) v = txR(a, b); return v; };
const TXC = { a: '#2F7BC0', af: '#CFE3F7', b: '#E5487A', bf: '#FBD3E0', c: '#1B8862', cf: '#CDEEDD', ink: '#2B2550', line: '#7C5CE0', fade: '#B7AED3' };
const txN = n => k1N(n), txPt = (x, y) => k1P(x, y), txPq = p => k1P(p[0], p[1]);
/* the transformations (x, y) → (x′, y′) */
const TX = {
  tr: (a, b) => p => [p[0] + a, p[1] + b],
  rx: () => p => [p[0], -p[1]], ry: () => p => [-p[0], p[1]], rd: () => p => [p[1], p[0]], rn: () => p => [-p[1], -p[0]],
  vx: k => p => [2 * k - p[0], p[1]] /* สะท้อนข้ามเส้น x = k */, hy: k => p => [p[0], 2 * k - p[1]] /* ข้ามเส้น y = k */,
  ccw: (c = [0, 0]) => p => [c[0] - (p[1] - c[1]), c[1] + (p[0] - c[0])], cw: (c = [0, 0]) => p => [c[0] + (p[1] - c[1]), c[1] - (p[0] - c[0])], h: (c = [0, 0]) => p => [2 * c[0] - p[0], 2 * c[1] - p[1]]
};
const txLab = (t, k = 1) => t + '′'.repeat(k);

/* ---------- a plane with shapes: o = { r (half range), W, H } ---------- */
const txPl = (o = {}) => { const r = o.r || 6; return k1Plane({ W: o.W || 380, H: o.H || 380, xr: o.xr || [-r, r], yr: o.yr || [-r, r] }); };
const txT = (x, y, t, col = TXC.ink, cls = 'tx-lb', anc = 'middle') => `<text x="${a4n(x)}" y="${a4n(y)}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
/* a closed polygon on the plane with vertex labels pushed away from its centre */
function txPoly(P, pts, col = TXC.a, fill = TXC.af, labs, o = {}) {
  const c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]), X = p => P.X(p[0]), Y = p => P.Y(p[1]);
  let s = `<path d="M${pts.map(p => `${a4n(X(p))} ${a4n(Y(p))}`).join(' L')}${pts.length > 2 ? ' Z' : ''}" fill="${pts.length > 2 ? fill : 'none'}" fill-opacity="${o.op ?? .55}" stroke="${col}" stroke-width="2.8" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="7 5"' : ''}/>`;
  pts.forEach((p, i) => { s += `<circle cx="${a4n(X(p))}" cy="${a4n(Y(p))}" r="4.2" fill="${col}"/>`; if (labs && labs[i]) { let dx = X(p) - P.X(c[0]), dy = Y(p) - P.Y(c[1]); const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const q = txOffAx(P, X(p) + dx * 16, Y(p) + dy * 16); s += txT(q[0], q[1] + 6, labs[i], col); } });
  return s; }
/* a label centre too close to an axis (where the axis numbers sit) is pushed off it */
const txOffAx = (P, x, y) => { const ax = P.X(0), ay = P.Y(0); if (y > ay - 15 && y < ay + 26) y = y < ay + 5 ? ay - 15 : ay + 32; /* ตัวเลขแกน X อยู่ใต้แกน */ if (x > ax - 30 && x < ax + 14) x = x < ax - 8 ? ax - 34 : ax + 16; /* ตัวเลขแกน Y อยู่ซ้ายแกน */ return [x, y]; };
const txDot = (P, p, col = TXC.a, lab = '', dir) => { const d = dir || [p[0] >= 0 ? 1 : -1, p[1] >= 0 ? -1 : 1], q = lab ? txOffAx(P, P.X(p[0]) + d[0] * 14, P.Y(p[1]) + d[1] * (d[0] ? 14 : 22)) : [0, 0]; return `<circle cx="${a4n(P.X(p[0]))}" cy="${a4n(P.Y(p[1]))}" r="6" fill="${col}" stroke="#fff" stroke-width="2"/>` + (lab ? txT(q[0], q[1] + 6, lab, col, 'tx-lb', d[0] > 0 ? 'start' : d[0] < 0 ? 'end' : 'middle') : ''); };
/* a line drawn across the plane: kind 'x' (x = k), 'y' (y = k), 'd' (y = x), 'n' (y = −x) */
const txLine = (P, kind, k = 0, lab) => { const [a, b] = P.xr, [c, d] = P.yr, seg = { x: [[k, c], [k, d]], y: [[a, k], [b, k]], d: [[Math.max(a, c), Math.max(a, c)], [Math.min(b, d), Math.min(b, d)]], n: [[Math.max(a, -d), -Math.max(a, -d)], [Math.min(b, -c), -Math.min(b, -c)]] }[kind];
  const s = `<path d="M${a4n(P.X(seg[0][0]))} ${a4n(P.Y(seg[0][1]))} L${a4n(P.X(seg[1][0]))} ${a4n(P.Y(seg[1][1]))}" stroke="${TXC.line}" stroke-width="3" stroke-dasharray="9 6" stroke-linecap="round"/>`;
  return s + (lab ? txT(P.X(seg[1][0]) + (kind === 'x' ? 8 : kind === 'y' ? -4 : 6), P.Y(seg[1][1]) + (kind === 'y' ? -8 : 16), lab, TXC.line, 'tx-lb', kind === 'y' ? 'end' : 'start') : ''); };
const txArrow = (P, p, q, col = TXC.c) => { const x1 = P.X(p[0]), y1 = P.Y(p[1]), x2 = P.X(q[0]), y2 = P.Y(q[1]), a = Math.atan2(y2 - y1, x2 - x1);
  return `<path d="M${a4n(x1)} ${a4n(y1)} L${a4n(x2 - 9 * Math.cos(a))} ${a4n(y2 - 9 * Math.sin(a))}" stroke="${col}" stroke-width="3" stroke-linecap="round"/><path d="M${a4n(x2)} ${a4n(y2)} l${a4n(-14 * Math.cos(a - .4))} ${a4n(-14 * Math.sin(a - .4))} l${a4n(14 * Math.cos(a - .4) - 14 * Math.cos(a + .4))} ${a4n(14 * Math.sin(a - .4) - 14 * Math.sin(a + .4))} Z" fill="${col}"/>`; };
const txSvg = (P, inner) => k1Svg(P, inner, 'k1fig tx-fig');

/* ---------- pictures on a plain grid (no axes) — for “เข้าใจหลักการ” levels ---------- */
const TX_F = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [1, 2], [1, 3], [3, 3], [3, 4], [0, 4]]; /* รูปธงตัว F — เห็นทิศทางชัด */
const TX_FLAG = [[0, 0], [1, 0], [1, 2], [3, 3], [1, 4], [0, 4]]; /* ธงสามเหลี่ยม */
function txGrid(cols, rows, o = {}) { const U = o.U || 28, pad = o.pad ?? 16, W = cols * U + 2 * pad, H = rows * U + 2 * pad, X = x => pad + x * U, Y = y => H - pad - y * U;
  let s = `<rect x="${pad}" y="${pad}" width="${cols * U}" height="${rows * U}" fill="#fff" stroke="#D9D2EE"/>`;
  for (let i = 1; i < cols; i++) s += `<path d="M${X(i)} ${pad} V${H - pad}" stroke="#E8E3F5"/>`; for (let j = 1; j < rows; j++) s += `<path d="M${pad} ${Y(j)} H${W - pad}" stroke="#E8E3F5"/>`;
  return { s, X, Y, U, W, H, xr: [0, cols], yr: [0, rows] }; }
const txShape = (G, pts, col = TXC.a, fill = TXC.af, lab, o = {}) => { const c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
  return `<path d="M${pts.map(p => `${a4n(G.X(p[0]))} ${a4n(G.Y(p[1]))}`).join(' L')} Z" fill="${fill}" fill-opacity="${o.op ?? .75}" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="7 5"' : ''}/>` + (lab ? txT(G.X(c[0]) + (o.lx || 0), G.Y(c[1]) + 7 + (o.ly || 0), lab, col, 'tx-big') : ''); };
const txGSvg = (G, inner) => `<svg viewBox="0 0 ${G.W} ${G.H}" class="t6-svg tx-fig tx-grid" aria-hidden="true">${G.s}${inner}</svg>`;
const txMove = (pts, f) => pts.map(f);
/* original F at (ox, oy) and its image by kind on a 15 × 9 grid */
function txPair(kind, o = {}) { const G = txGrid(o.cols || 15, o.rows || 9), sh = o.shape || TX_F, rot = kind === 'rot', A = sh.map(p => [p[0] + (o.ox ?? (rot ? 1 : 2)), p[1] + (o.oy ?? (rot ? 1 : 2))]); let B, extra = ''; /* หมุน: F อยู่ที่ (1, 1) จุดหมุน (6, 5) ทวน · (6, 4) ตาม — ภาพอยู่ในตารางพอดี */
  if (kind === 'tr') B = A.map(TX.tr(o.dx ?? 8, o.dy ?? 1));
  if (kind === 'ref') { const m = o.m ?? 7; B = A.map(TX.vx(m)); if (o.line) extra = `<path d="M${G.X(m)} ${G.Y(0)} V${G.Y(G.yr[1])}" stroke="${TXC.line}" stroke-width="3" stroke-dasharray="9 6"/>`; }
  if (kind === 'refh') { const m = o.m ?? 4.5; B = A.map(TX.hy(m)); }
  if (kind === 'rot') { const c = o.c || (o.cw ? [6, 4] : [6, 5]); B = A.map(o.cw ? TX.cw(c) : TX.ccw(c)); if (o.dot !== false) extra = `<circle cx="${G.X(c[0])}" cy="${G.Y(c[1])}" r="6" fill="${TXC.ink}"/>`; }
  if (kind === 'h') { const c = o.c || [7, 4.5]; B = A.map(TX.h(c)); }
  return { G, A, B, svg: txGSvg(G, txShape(G, A, TXC.a, TXC.af, o.la ?? 'ต้นแบบ', { ly: -2 * G.U - 4 }) + txShape(G, B, TXC.b, TXC.bf, o.lb ?? '') + extra + (o.more || '')) }; }

/* ---------- question types (picture left, answer right) ---------- */
const txSay = t => miSay(String(t).replace(/<[^>]+>/g, ' ').replace(/′′/g, ' ไพรม์ไพรม์ ').replace(/′/g, ' ไพรม์ ').replace(/°/g, ' องศา ').replace(/y = x/g, 'วาย เท่ากับ เอ็กซ์').replace(/y = −x/g, 'วาย เท่ากับ ลบเอ็กซ์'));
const txK = (q, kind, sig, diff, say, keep) => { const m0 = q.mount; return Object.assign(q, { __sig: `tx${kind} ${sig}`, __kind: 'tx' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'txq'); const r = m0.call(this, bd, ctx);
  if (keep) bd.querySelectorAll('.opts').forEach(w => [...w.children].sort((a, b) => keep.indexOf(a.textContent.trim()) - keep.indexOf(b.textContent.trim())).forEach(b => w.append(b))); /* keep: ตัวเลือกเรียงตามลำดับเดิม (ก ข ค · จตุภาค 1–4) */ return r; } }); };
const txNum = (kind, o) => txK(Q.tgNum({ q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: 'tx' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, txSay(o.q));
const txOpt = (kind, o) => { const opts = [...new Set(o.opts.map(String))].slice(0, o.max || 3), r = String(o.right), op = opts.includes(r) ? opts : [r, ...opts.slice(0, -1)];
  return txK(Q.tgOpt({ q: o.q, fig: o.fig, opts: op, right: r, hint: o.hint, sig: 'tx' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, txSay(o.q), o.keep ? op.map(x => String(x).replace(/<[^>]+>/g, '').trim()) : null); };
/* coordinate choices: the right point + common mistakes (unique, never the right one twice) */
const txNw = t => `<span class="tx-nw">${t}</span>`; /* พิกัดไม่แยกบรรทัด */
const txPOpt = (kind, o) => { const r = txPq(o.right), R = o.right, w = [...new Set(o.wrong.map(txPq).filter(t => t !== r))];
  [[R[0], -R[1]], [-R[0], R[1]], [R[1], R[0]], [R[0] + 1, R[1]], [R[0], R[1] - 1]].map(txPq).forEach(t => { if (w.length < 2 && t !== r && !w.includes(t)) w.push(t); }); /* ตัวลวงสำรอง: ผิดเครื่องหมาย สลับพิกัด */
  return txOpt(kind, { ...o, right: txNw(r), opts: [r, ...w].slice(0, 3).map(txNw) }); };
const txTF = (text, ok, why, diff = 3) => txK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, txSay(text + ' ถูกต้องหรือไม่'));
/* tap the point(s) on the plane (from ม.1 บทที่ 8) */
const txPlot = (kind, o) => { const P = o.P || txPl({ r: o.r || 6 }), q0 = k1Plot(o.q, P, o.want, 'tx' + kind + o.sig, o.diff, o.hint, { inner: o.inner(P) });
  const m0 = q0.mount; return Object.assign(q0, { __sig: `tx${kind} ${o.sig}`, __kind: 'tx' + kind, __diff: o.diff, __tier: 0, say: txSay(o.q), mount(bd, ctx) { bd.classList.add('txq', 'txplot'); return m0.call(this, bd, ctx); } }); };
const txRandPt = (r = 5) => [txNz(-r, r), txNz(-r, r)];
/* a random triangle with whole-number vertices inside ±r, not too thin */
const txTri = (r = 4, ok = () => true) => { for (let t = 0; t < 200; t++) { const T = [txRandPt(r), txRandPt(r), txRandPt(r)], ar = Math.abs((T[1][0] - T[0][0]) * (T[2][1] - T[0][1]) - (T[2][0] - T[0][0]) * (T[1][1] - T[0][1]));
  if (ar >= 6 && ok(T) && new Set(T.map(p => p.join())).size === 3) return T; } return [[1, 1], [4, 1], [2, 4]]; };
const txIn = (pts, r = 6) => pts.every(p => Math.abs(p[0]) <= r && Math.abs(p[1]) <= r);
const TX_KIND = ['การเลื่อนขนาน', 'การสะท้อน', 'การหมุน'];

/* =========================================================
   games ① … ⑮
   ========================================================= */
/* ① รู้จักการแปลงทางเรขาคณิต */
const txKindPic = k => k === 0 ? txPair('tr', { dx: txR(6, 8), dy: txR(-1, 1), la: '', lb: '' }) : k === 1 ? txPair('ref', { m: 6.5, la: '', lb: '' }) : txPair('rot', { dot: false, la: '', lb: '' });
/* v487 (ผู้ใช้ขอ: ข้อที่พูดถึง "รูปนี้" ต้องมีรูปให้ดู) — สามเหลี่ยม ABC กับภาพ A′B′C′ บนตาราง: หมุน 180° (บอกความยาว AB) · สะท้อน (บอกมุม B) */
function txTriFig(kind, v) { const G = txGrid(13, 6, { U: 34 }), A = [1, 1], B = [5, 1], C = kind === 'rot' ? [2, 4] : [B[0] + 3 * Math.cos(Math.PI - v * Math.PI / 180), B[1] + 3 * Math.sin(Math.PI - v * Math.PI / 180)], T = [A, B, C];
  const f = kind === 'rot' ? TX.h([6.5, 3]) : TX.vx(6.5), I = T.map(f), L = ['A', 'B', 'C'], cen = P => [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  const labs = (P, col, pr) => { const c = cen(P); return P.map((p, i) => { const dx = p[0] - c[0], dy = p[1] - c[1], d = Math.hypot(dx, dy) || 1; return txT(G.X(p[0]) + dx / d * 16, G.Y(p[1]) - dy / d * 16 + 6, L[i] + pr, col, 'tx-lb'); }).join(''); };
  const mid = (P, i, j, t, col) => { const m = [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2], c = cen(P), s = m[1] < c[1] ? 22 : -10; return txT(G.X(m[0]), G.Y(m[1]) + s, t, col, 'tx-lb'); };
  const arc = (P, col, t) => { const b = P[1], u = [P[0][0] - b[0], P[0][1] - b[1]], w = [P[2][0] - b[0], P[2][1] - b[1]], nu = Math.hypot(...u), nw = Math.hypot(...w), r = .75, p1 = [b[0] + u[0] / nu * r, b[1] + u[1] / nu * r], p2 = [b[0] + w[0] / nw * r, b[1] + w[1] / nw * r], cr = u[0] * w[1] - u[1] * w[0];
    const bis = [u[0] / nu + w[0] / nw, u[1] / nu + w[1] / nw], nb = Math.hypot(...bis) || 1; return `<path d="M${a4n(G.X(p1[0]))} ${a4n(G.Y(p1[1]))} A${a4n(r * G.U)} ${a4n(r * G.U)} 0 0 ${cr > 0 ? 0 : 1} ${a4n(G.X(p2[0]))} ${a4n(G.Y(p2[1]))}" fill="none" stroke="${col}" stroke-width="2.2"/>` + txT(G.X(b[0] + bis[0] / nb * 1.45), G.Y(b[1] + bis[1] / nb * 1.45) + 6, t, col, 'tx-lb'); };
  const more = kind === 'rot' ? mid(T, 0, 1, `${v} ซม.`, TXC.a) + mid(I, 0, 1, '?', TXC.b) : arc(T, TXC.a, `${v}°`) + arc(I, TXC.b, '?') + `<path d="M${G.X(6.5)} ${G.Y(0)} V${G.Y(6)}" stroke="${TXC.line}" stroke-width="3" stroke-dasharray="9 6"/>`;
  return txGSvg(G, txShape(G, T, TXC.a, TXC.af) + txShape(G, I, TXC.b, TXC.bf) + labs(T, TXC.a, '') + labs(I, TXC.b, '′') + more); }
const txG1 = () => { const k = txR(0, 2), k2 = (k + txR(1, 2)) % 3, len = txR(3, 9), ang = txP([35, 40, 55, 70, 110]);
  const real = txP([['การเคลื่อนที่ของเข็มนาฬิกา', 2], ['เงาของต้นไม้ในน้ำนิ่ง', 1], ['ลิฟต์ที่เลื่อนขึ้นตรง ๆ', 0], ['บานประตูที่เปิดออก', 2], ['ภาพในกระจกเงา', 1], ['ลิ้นชักที่ดึงออกมา', 0]]);
  const T = [[2, 1], [5, 1], [3, 4]], P = txPl({ r: 6, W: 360, H: 360 });
  return [
    txOpt('kind', { q: 'รูปสีชมพูได้จากการแปลงรูปสีฟ้าแบบใด', fig: txKindPic(k).svg, opts: TX_KIND, right: TX_KIND[k], hint: 'เลื่อนขนาน: ทิศเดิม · สะท้อน: กลับด้าน · หมุน: หันไปคนละทิศ', sig: 'k' + k, diff: 1, keep: 1 }),
    txOpt('kind2', { q: 'รูปสีชมพูได้จากการแปลงรูปสีฟ้าแบบใด', fig: txKindPic(k2).svg, opts: TX_KIND, right: TX_KIND[k2], hint: 'ดูว่ารูปหันไปทางเดิม กลับด้าน หรือหมุนไป', sig: 'k2' + k2, diff: 2 }),
    txOpt('real', { q: `"${real[0]}" เป็นการแปลงแบบใด`, opts: TX_KIND, right: TX_KIND[real[1]], hint: 'เลื่อนตรงไปทางเดียว = เลื่อนขนาน · กลับด้านเหมือนกระจก = สะท้อน · วนรอบจุด = หมุน', sig: real[0], diff: 2 }),
    txTF('ภาพที่ได้จากการเลื่อนขนาน การสะท้อน และการหมุน มีขนาดและรูปร่างเท่ากับรูปต้นแบบ', true, 'ทั้งสามแบบเปลี่ยนแค่ตำแหน่งหรือทิศทาง รูปต้นแบบกับภาพจึงเท่ากันทุกประการ', 2),
    txNum('len', { q: `หมุนรูปสีฟ้า 180° ได้รูปสีชมพู ด้าน A′B′ ยาวกี่เซนติเมตร`, fig: txTriFig('rot', len), a: len, unit: 'ซม.', hint: 'การหมุนไม่เปลี่ยนความยาวด้าน', sig: len, diff: 3 }),
    txNum('ang', { q: `สะท้อนรูปสีฟ้าข้ามเส้นประ ได้รูปสีชมพู มุม B′ กางกี่องศา`, fig: txTriFig('ref', ang), a: ang, unit: 'องศา', hint: 'การสะท้อนไม่เปลี่ยนขนาดของมุม', sig: ang, diff: 3 }),
    txOpt('corr', { q: 'สามเหลี่ยม A′B′C′ เป็นภาพของสามเหลี่ยม ABC ด้านใดสมนัยกับด้าน BC', fig: txSvg(P, txPoly(P, T, TXC.a, TXC.af, ['A', 'B', 'C']) + txPoly(P, T.map(TX.ry()), TXC.b, TXC.bf, ['A′', 'B′', 'C′'])), opts: ['B′C′', 'A′B′', 'A′C′'], right: 'B′C′', hint: 'จุด B สมนัยกับ B′ และจุด C สมนัยกับ C′', sig: 'c', diff: 3 }),
    txOpt('flip', { q: 'การแปลงใดทำให้รูป "กลับด้าน" เหมือนมองในกระจกเงา', opts: TX_KIND, right: 'การสะท้อน', hint: 'นึกถึงมือขวาในกระจกที่กลายเป็นมือซ้าย', sig: 'f', diff: 3 }),
    txTF('การหมุนทำให้รูปกลับด้านซ้ายเป็นขวา', false, 'การหมุนแค่หันรูปไปคนละทิศ ไม่กลับด้าน (การสะท้อนจึงกลับด้าน)', 4),
    txOpt('size', { q: 'ข้อใดไม่ใช่การแปลงที่เรียนในบทนี้ เพราะทำให้ขนาดของรูปเปลี่ยน', opts: ['การขยายรูปให้ใหญ่ขึ้น', 'การเลื่อนขนาน', 'การหมุน'], right: 'การขยายรูปให้ใหญ่ขึ้น', hint: 'เลื่อนขนาน สะท้อน หมุน ไม่เปลี่ยนขนาด', sig: 's', diff: 4 }),
    txTF('จุดแต่ละจุดบนรูปต้นแบบ มีจุดที่สมนัยกันบนภาพเพียงจุดเดียว', true, 'การแปลงจับคู่จุดต่อจุด', 5)
  ]; };

/* ② ทบทวนระนาบพิกัดฉาก */
const txG2 = () => { const A = txRandPt(5), Bq = [txNz(-5, -1), txNz(1, 5)], q = txR(0, 3), sg = [[1, 1], [-1, 1], [-1, -1], [1, -1]][q], Qp = [sg[0] * txR(1, 5), sg[1] * txR(1, 5)], T = txTri(4), y0 = txNz(-4, 4), xa = txR(-5, -1), xb = txR(1, 5), x0 = txNz(-4, 4), ya = txR(-5, -1), yb = txR(1, 5), Pl = txRandPt(5), R0 = [txR(-4, -1), txR(-4, -1)], rw = txR(3, 6), rh = txR(2, 4), P = txPl();
  return [
    txPOpt('read', { q: 'จุด A มีพิกัดเท่าใด', fig: txSvg(P, txDot(P, A, TXC.b, 'A')), right: A, wrong: [[A[1], A[0]], [-A[0], A[1]], [A[0], -A[1]]], hint: 'อ่านค่า x (ซ้าย–ขวา) ก่อน แล้วจึงค่า y (ขึ้น–ลง)', sig: A.join(), diff: 1 }),
    txOpt('quad', { q: `จุด ${txPq(Qp)} อยู่ในจตุภาคใด`, opts: K1_Q, right: K1_Q[q], max: 4, keep: 1, hint: 'จตุภาคที่ 1 (+, +) แล้วนับทวนเข็มนาฬิกา', sig: Qp.join(), diff: 2 }),
    txPlot('plot', { q: `แตะวางจุด ${txPq(Pl)} บนระนาบ`, want: Pl, inner: () => '', hint: 'เดินตามแกน X ไป x หน่วย แล้วขึ้นหรือลง y หน่วย', sig: Pl.join(), diff: 2 }),
    txNum('axis', { q: 'จุดทุกจุดบนแกน Y มีพิกัด x เท่ากับเท่าใด', a: 0, hint: 'แกน Y อยู่ตรง x = 0', sig: 'ax', diff: 2 }),
    txPOpt('vert', { q: 'จุดยอด B ของสามเหลี่ยมมีพิกัดเท่าใด', fig: txSvg(P, txPoly(P, T, TXC.a, TXC.af, ['A', 'B', 'C'])), right: T[1], wrong: [[T[1][1], T[1][0]], [-T[1][0], T[1][1]], [T[1][0], -T[1][1]]], hint: 'อ่านค่า x ก่อน แล้วจึงค่า y', sig: T.join(), diff: 3 }),
    txNum('dh', { q: `จุด ${txPt(xa, y0)} กับจุด ${txPt(xb, y0)} อยู่ห่างกันกี่หน่วย`, a: xb - xa, unit: 'หน่วย', hint: 'อยู่ในแนวนอนเดียวกัน: นับจาก x หนึ่งไปอีก x หนึ่ง (ข้าม 0 ด้วย)', sig: [xa, xb, y0].join(), diff: 3 }),
    txNum('dv', { q: `จุด ${txPt(x0, ya)} กับจุด ${txPt(x0, yb)} อยู่ห่างกันกี่หน่วย`, a: yb - ya, unit: 'หน่วย', hint: 'อยู่ในแนวตั้งเดียวกัน: ผลต่างของค่า y', sig: [x0, ya, yb].join(), diff: 4 }),
    txOpt('sign', { q: 'จุดในจตุภาคที่ 3 มีพิกัดเป็นแบบใด', opts: ['(ลบ, ลบ)', '(ลบ, บวก)', '(บวก, ลบ)'], right: '(ลบ, ลบ)', hint: 'จตุภาคที่ 3 อยู่ซ้ายล่าง', sig: 'q3', diff: 3 }),
    txPlot('tri', { q: `แตะวางจุดยอดทั้งสามของสามเหลี่ยม A${txPq(T[0])} B${txPq(T[1])} C${txPq(T[2])}`, want: T, inner: () => '', hint: 'วางทีละจุด อ่าน x ก่อนแล้วจึง y', sig: 't' + T.join(), diff: 5 }),
    txPOpt('rect', { q: `สี่เหลี่ยมผืนผ้า ABCD มี A${txPq(R0)} B${txPt(R0[0] + rw, R0[1])} C${txPt(R0[0] + rw, R0[1] + rh)} จุด D มีพิกัดเท่าใด`, right: [R0[0], R0[1] + rh], wrong: [[R0[0] + rh, R0[1]], [R0[1] + rh, R0[0]], [R0[0], R0[1] + rw]], hint: 'D อยู่ตรงขึ้นไปจาก A และอยู่ระดับเดียวกับ C', sig: [R0, rw, rh].join(), diff: 6 })
  ]; };

/* ③ เข้าใจหลักการเลื่อนขนาน (บนตาราง ไม่มีแกน) */
const TX_DIR = (dx, dy) => [dx ? `${dx > 0 ? 'ขวา' : 'ซ้าย'} ${Math.abs(dx)}` : '', dy ? `${dy > 0 ? 'ขึ้น' : 'ลง'} ${Math.abs(dy)}` : ''].filter(Boolean).join(' ') + ' หน่วย';
const txG3 = () => { const dx = txR(5, 8), dy = txNz(-2, 2), d2 = txR(2, 6), d3 = txR(2, 6), a = txR(3, 6), b = txR(2, 5);
  const p = txPair('tr', { dx, dy, la: '', lb: '' });
  const G = txGrid(19, 7), F0 = TX_F.map(q => [q[0] + 1, q[1] + 2]), base = [TX_F, TX_F.map(q => [3 - q[0], q[1]]), TX_F.map(q => [3 - q[0], 4 - q[1]])], ord = shuffle([0, 1, 2]), names = ['ก', 'ข', 'ค'];
  const C3 = txGSvg(G, txShape(G, F0, TXC.a, TXC.af, 'ต้นแบบ', { ly: 70 }) + ord.map((k, i) => txShape(G, base[k].map(q => [q[0] + 6 + 4.5 * i, q[1] + 2]), TXC.b, TXC.bf, names[i], { ly: 70 })).join(''));
  return [
    txOpt('desc', { q: 'รูปสีชมพูได้จากการเลื่อนรูปสีฟ้าอย่างไร', fig: p.svg, opts: [TX_DIR(dx, dy), TX_DIR(dx, -dy), TX_DIR(dx + 1, dy)], right: TX_DIR(dx, dy), hint: 'เลือกมุมเดียวกันของสองรูป แล้วนับช่องแนวนอนกับแนวตั้ง', sig: dx + ',' + dy, diff: 2 }),
    txTF('การเลื่อนขนานทำให้รูปหันไปทางอื่น', false, 'เลื่อนขนาน: ทุกจุดเลื่อนไปทางเดียวกัน ระยะเท่ากัน รูปจึงหันทางเดิม', 1),
    txOpt('which', { q: 'รูปใดได้จากการเลื่อนขนานรูปต้นแบบ', fig: C3, opts: names, right: names[ord.indexOf(0)], keep: 1, hint: 'ภาพจากการเลื่อนขนานหันไปทางเดียวกับรูปต้นแบบทุกส่วน', sig: ord.join(), diff: 2 }),
    txNum('same', { q: `เลื่อนขนานรูปสามเหลี่ยม ABC ไป จุด A เลื่อนไป ${a} หน่วย จุด C เลื่อนไปกี่หน่วย`, a, unit: 'หน่วย', hint: 'ทุกจุดเลื่อนไประยะเท่ากัน', sig: a, diff: 3 }),
    txTF('ส่วนของเส้นตรงที่เชื่อมจุดที่สมนัยกันทุกคู่ ขนานกันและยาวเท่ากัน', true, 'AA′ BB′ CC′ ขนานกัน และยาวเท่ากับระยะที่เลื่อน', 3),
    txNum('add', { q: `เลื่อนรูปไปทางขวา ${d2} หน่วย แล้วเลื่อนไปทางขวาอีก ${d3} หน่วย รวมแล้วเลื่อนไปทางขวากี่หน่วย`, a: d2 + d3, unit: 'หน่วย', hint: 'เลื่อนทางเดียวกัน นำระยะมาบวกกัน', sig: d2 + ',' + d3, diff: 3 }),
    txOpt('net', { q: `เลื่อนรูปไปทางขวา ${a} หน่วย แล้วเลื่อนไปทางซ้าย ${a + b} หน่วย ได้ผลเหมือนเลื่อนครั้งเดียวอย่างไร`, opts: [`ซ้าย ${b} หน่วย`, `ขวา ${b} หน่วย`, `ซ้าย ${2 * a + b} หน่วย`], right: `ซ้าย ${b} หน่วย`, hint: 'ขวาเป็นบวก ซ้ายเป็นลบ แล้วรวมกัน', sig: a + ',' + b, diff: 5 }),
    txArrowQ(),
    txNum('hz', { q: `เลื่อนรูปไปทางซ้าย ${a} หน่วย และขึ้น ${b} หน่วย จุดยอดแต่ละจุดเลื่อนไปในแนวตั้งกี่หน่วย`, a: b, unit: 'หน่วย', hint: 'แนวตั้ง = ขึ้นหรือลง', sig: 'v' + a + b, diff: 2 }),
    txOpt('keep', { q: 'ข้อใดเป็นสมบัติของการเลื่อนขนาน', opts: ['รูปต้นแบบกับภาพเท่ากันทุกประการ และหันทางเดียวกัน', 'ภาพมีขนาดใหญ่ขึ้น', 'ภาพกลับด้านซ้ายเป็นขวา'], right: 'รูปต้นแบบกับภาพเท่ากันทุกประการ และหันทางเดียวกัน', hint: 'เลื่อนขนานไม่เปลี่ยนขนาด และไม่หมุนรูป', sig: 'k', diff: 4 })
  ]; };
/* the arrow item builds its own picture so the options match the drawn vector */
const txArrowQ = () => { const G2 = txGrid(10, 7), u = [txNz(-5, 5), txNz(-3, 3)], s0 = [u[0] > 0 ? 2 : 8, 3.5 - u[1] / 2];
  const fig = txGSvg(G2, `<path d="M${G2.X(s0[0])} ${G2.Y(s0[1])} L${G2.X(s0[0] + u[0])} ${G2.Y(s0[1] + u[1])}" stroke="${TXC.c}" stroke-width="4" stroke-linecap="round"/>` + `<circle cx="${G2.X(s0[0])}" cy="${G2.Y(s0[1])}" r="5" fill="${TXC.c}"/>` + (() => { const x2 = G2.X(s0[0] + u[0]), y2 = G2.Y(s0[1] + u[1]), a = Math.atan2(y2 - G2.Y(s0[1]), x2 - G2.X(s0[0])); return `<path d="M${a4n(x2 + 6 * Math.cos(a))} ${a4n(y2 + 6 * Math.sin(a))} l${a4n(-18 * Math.cos(a - .45))} ${a4n(-18 * Math.sin(a - .45))} l${a4n(18 * Math.cos(a - .45) - 18 * Math.cos(a + .45))} ${a4n(18 * Math.sin(a - .45) - 18 * Math.sin(a + .45))} Z" fill="${TXC.c}"/>`; })());
  return txOpt('arrow', { q: 'ลูกศรสีเขียวบอกการเลื่อนขนานอย่างไร', fig, opts: [TX_DIR(u[0], u[1]), TX_DIR(-u[0], u[1]), TX_DIR(u[0], -u[1])], right: TX_DIR(u[0], u[1]), hint: 'นับช่องจากโคนลูกศรไปปลายลูกศร: แนวนอนก่อน แล้วแนวตั้ง', sig: u.join(), diff: 4 }); };

/* ④ การเลื่อนขนานบนระนาบพิกัด */
const txG4 = () => { const A = txRandPt(4), a = txNz(-4, 4), b = txNz(-4, 4), A2 = txRandPt(4), h = txR(1, 4), v = txR(1, 4);
  let T, u; do { T = txTri(3); u = [txNz(-3, 3), txNz(-3, 3)]; } while (!txIn(T.map(TX.tr(...u)), 6));
  let T2, u2; do { T2 = txTri(3); u2 = [txNz(-3, 3), txNz(-3, 3)]; } while (!txIn(T2.map(TX.tr(...u2)), 6));
  let Pp, pv; do { Pp = txRandPt(4); pv = [txNz(-4, 4), txNz(-4, 4)]; } while (!txIn([TX.tr(...pv)(Pp)], 6));
  const P = txPl();
  return [
    txPOpt('right', { q: `เลื่อนจุด A${txPq(A)} ไปทางขวา ${h} หน่วย ได้จุด A′ พิกัดเท่าใด`, right: [A[0] + h, A[1]], wrong: [[A[0], A[1] + h], [A[0] - h, A[1]], [A[0] + h, A[1] + h]], hint: 'ไปทางขวา: บวกค่า x · ค่า y เท่าเดิม', sig: A.join() + 'r' + h, diff: 1 }),
    txPOpt('down', { q: `เลื่อนจุด B${txPq(A2)} ลงข้างล่าง ${v} หน่วย ได้จุด B′ พิกัดเท่าใด`, right: [A2[0], A2[1] - v], wrong: [[A2[0] - v, A2[1]], [A2[0], A2[1] + v], [A2[0] - v, A2[1] - v]], hint: 'ลง: ลบค่า y · ค่า x เท่าเดิม', sig: A2.join() + 'd' + v, diff: 2 }),
    txTF(`เลื่อนจุดด้วยเวกเตอร์ (${txN(a)}, ${txN(b)}) คือเลื่อนไป${TX_DIR(a, b)}`, true, 'ตัวหน้าบอกซ้าย–ขวา (บวก = ขวา) ตัวหลังบอกขึ้น–ลง (บวก = ขึ้น)', 2),
    txPlot('pt', { q: `เลื่อนจุด P${txPq(Pp)} ด้วย (${txN(pv[0])}, ${txN(pv[1])}) แตะวางจุด P′`, want: TX.tr(...pv)(Pp), inner: Pl => txDot(Pl, Pp, TXC.a, 'P'), hint: 'จาก P เดินซ้าย–ขวาตามตัวหน้า แล้วขึ้น–ลงตามตัวหลัง', sig: Pp.join() + pv.join(), diff: 3 }),
    txPOpt('rule', { q: `เลื่อนจุด (${txN(A[0])}, ${txN(A[1])}) ด้วย (${txN(a)}, ${txN(b)}) ได้จุดใด`, right: [A[0] + a, A[1] + b], wrong: [[A[0] - a, A[1] - b], [A[0] + b, A[1] + a], [A[0] + a, A[1] - b]], hint: '(x, y) → (x + a, y + b)', sig: 'u' + A.join() + a + b, diff: 3 }),
    txNum('x', { q: `เลื่อนจุด C${txPq(A2)} ด้วย (${txN(a)}, ${txN(b)}) ได้ C′ พิกัด x ของ C′ เท่ากับเท่าใด`, a: A2[0] + a, hint: 'x′ = x + a', sig: 'x' + A2.join() + a, diff: 4 }),
    txPOpt('tri', { q: `เลื่อนสามเหลี่ยม ABC ด้วย (${txN(u[0])}, ${txN(u[1])}) จุด B′ มีพิกัดเท่าใด`, fig: txSvg(P, txPoly(P, T, TXC.a, TXC.af, ['A', 'B', 'C'])), right: TX.tr(...u)(T[1]), wrong: [TX.tr(-u[0], -u[1])(T[1]), TX.tr(u[1], u[0])(T[1]), TX.tr(u[0], -u[1])(T[1])], hint: 'อ่านพิกัดของ B ก่อน แล้วบวกเวกเตอร์', sig: T.join() + u.join(), diff: 4 }),
    txOpt('words', { q: `การเลื่อนขนานด้วย (${txN(a)}, ${txN(b)}) หมายถึงข้อใด`, opts: [TX_DIR(a, b), TX_DIR(b, a), TX_DIR(-a, -b), TX_DIR(a, -b)], right: TX_DIR(a, b), hint: 'ตัวหน้า = แนวนอน (แกน X) ตัวหลัง = แนวตั้ง (แกน Y)', sig: 'w' + a + b, diff: 3 }),
    txNum('y', { q: `เลื่อนจุด D${txPq(A)} ด้วย (${txN(b)}, ${txN(a)}) พิกัด y ของ D′ เท่ากับเท่าใด`, a: A[1] + a, hint: 'y′ = y + ตัวหลังของเวกเตอร์', sig: 'y' + A.join() + a + b, diff: 5 }),
    txPlot('tri3', { q: `เลื่อนสามเหลี่ยม ABC ด้วย (${txN(u2[0])}, ${txN(u2[1])}) แตะวางจุด A′ B′ C′`, want: T2.map(TX.tr(...u2)), inner: Pl => txPoly(Pl, T2, TXC.a, TXC.af, ['A', 'B', 'C']), hint: 'เลื่อนทีละจุด ทุกจุดใช้เวกเตอร์เดียวกัน', sig: 'T' + T2.join() + u2.join(), diff: 7 })
  ]; };

/* ⑤ การเลื่อนขนานแบบหาค่าที่ไม่ทราบ */
const txG5 = () => { const A = txRandPt(4), u = [txNz(-4, 4), txNz(-4, 4)], A1 = TX.tr(...u)(A), B = txRandPt(4), w = [txNz(-4, 4), txNz(-4, 4)], B1 = TX.tr(...w)(B), k = txNz(-5, 5), m = txR(2, 5), v1 = [txNz(-4, 4), txNz(-4, 4)], v2 = [txNz(-4, 4), txNz(-4, 4)], v3 = [txNz(-3, 3), txNz(-3, 3)], C = txRandPt(3), x = txR(-4, 6);
  return [
    txPOpt('vec', { q: `จุด A${txPq(A)} เลื่อนขนานไปที่ A′${txPq(A1)} เลื่อนด้วยเวกเตอร์ใด`, right: u, wrong: [[-u[0], -u[1]], [u[1], u[0]], [u[0], -u[1]]], hint: 'เวกเตอร์ = (x′ − x, y′ − y)', sig: A.join() + u.join(), diff: 2 }),
    txPOpt('orig', { q: `A′${txPq(B1)} ได้จากการเลื่อนจุด A ด้วย (${txN(w[0])}, ${txN(w[1])}) จุด A มีพิกัดเท่าใด`, right: B, wrong: [TX.tr(...w)(B1), [B1[0] - w[0], B1[1] + w[1]], [B1[0] + w[0], B1[1] - w[1]]], hint: 'ย้อนกลับ: ลบเวกเตอร์ออก', sig: 'o' + B.join() + w.join(), diff: 3 }),
    txNum('k', { q: `เลื่อนจุด (2, k) ด้วย (3, ${txN(-m)}) ได้จุด (5, ${txN(k - m)}) ค่า k เท่ากับเท่าใด`, a: k, hint: `k − ${m} = ${txN(k - m)}`, sig: k + ',' + m, diff: 4 }),
    txNum('x', { q: `เลื่อนจุด (x, 3) ด้วย (${txN(-m)}, 1) ได้จุด (${txN(x - m)}, 4) ค่า x เท่ากับเท่าใด`, a: x, hint: `x − ${m} = ${txN(x - m)}`, sig: 'x' + x + m, diff: 4 }),
    txPOpt('chain', { q: `เลื่อนด้วย (${txN(v1[0])}, ${txN(v1[1])}) แล้วเลื่อนต่อด้วย (${txN(v2[0])}, ${txN(v2[1])}) ได้ผลเหมือนเลื่อนครั้งเดียวด้วยเวกเตอร์ใด`, right: [v1[0] + v2[0], v1[1] + v2[1]], wrong: [[v1[0] - v2[0], v1[1] - v2[1]], [v1[0] + v2[1], v1[1] + v2[0]], [v1[0] * v2[0], v1[1] * v2[1]]], hint: 'บวกตัวหน้ากับตัวหน้า ตัวหลังกับตัวหลัง', sig: v1.join() + v2.join(), diff: 5 }),
    txPOpt('other', { q: `เลื่อนขนานรูปหนึ่ง จุด A${txPq(A)} ไปที่ A′${txPq(A1)} แล้วจุด B${txPq(C)} ไปที่ใด`, right: TX.tr(...u)(C), wrong: [TX.tr(-u[0], -u[1])(C), A1, TX.tr(u[1], u[0])(C)], hint: 'หาเวกเตอร์จาก A ไป A′ ก่อน แล้วใช้กับ B', sig: 'b' + A.join() + u.join() + C.join(), diff: 6 }),
    txTF(`เลื่อนจุด A ด้วย (${txN(u[0])}, ${txN(u[1])}) ได้ A′ แล้วเลื่อน A′ ด้วย (${txN(-u[0])}, ${txN(-u[1])}) จะได้จุด A คืนมา`, true, 'เวกเตอร์ตรงข้ามกันหักล้างกัน', 4),
    txNum('m', { q: `เลื่อนจุด (2m, 5) ด้วย (3, −1) ได้จุด (${2 * m + 3}, 4) ค่า m เท่ากับเท่าใด`, a: m, hint: `2m + 3 = ${2 * m + 3}`, sig: 'm' + m, diff: 7 }),
    txPOpt('chain3', { q: `เลื่อนจุด ${txPq(C)} ด้วย (${txN(v1[0])}, ${txN(v1[1])}) แล้ว (${txN(v2[0])}, ${txN(v2[1])}) แล้ว (${txN(v3[0])}, ${txN(v3[1])}) ได้จุดใด`, right: [C[0] + v1[0] + v2[0] + v3[0], C[1] + v1[1] + v2[1] + v3[1]], wrong: [[C[0] + v1[0] + v2[0], C[1] + v1[1] + v2[1]], [C[0] + v1[0] - v2[0] + v3[0], C[1] + v1[1] - v2[1] + v3[1]], [C[1] + v1[0] + v2[0] + v3[0], C[0] + v1[1] + v2[1] + v3[1]]], hint: 'รวมเวกเตอร์ทั้งสามก่อน แล้วบวกกับจุด', sig: 'c3' + C.join() + v1.join() + v2.join() + v3.join(), diff: 7 }),
    txNum('dist', { q: `จุด ${txPq(A)} เลื่อนไปที่ ${txPt(A[0] + u[0], A[1])} เลื่อนไปกี่หน่วย`, a: Math.abs(u[0]), unit: 'หน่วย', hint: 'ค่า y เท่าเดิม ดูผลต่างของค่า x', sig: 'd' + A.join() + u[0], diff: 3 })
  ]; };

/* ⑥ เข้าใจหลักการสะท้อน (บนตาราง) */
const txG6 = () => { const d = txR(2, 5), m = txP([6, 6.5, 7]), L = [m - 1.5, m, m + 1.5], ord = shuffle([0, 1, 2]), names = ['ก', 'ข', 'ค'], Gq = txPair('ref', { m, ox: 1, la: '', lb: '' });
  const linesSvg = Gq.svg.replace('</svg>', ord.map((k, i) => `<path d="M${Gq.G.X(L[k])} ${Gq.G.Y(0)} V${Gq.G.Y(9)}" stroke="${[TXC.line, TXC.c, TXC.ink][i]}" stroke-width="2.6" stroke-dasharray="8 6"/>` + txT(Gq.G.X(L[k]), Gq.G.Y(9) + 22, names[i], [TXC.line, TXC.c, TXC.ink][i], 'tx-lb')).join('') + '</svg>');
  const P = txPl({ r: 6, W: 360, H: 360 }), k = txNz(-3, 3), A = [k + txNz(-3, 3), txNz(-5, 5)];
  const Ad = txRandPt(4).map(v => v), Ad2 = Ad[0] === Ad[1] ? [Ad[0], -Ad[1] || 2] : Ad;
  return [
    txTF('การสะท้อนทำให้รูปกลับด้าน เหมือนมองในกระจกเงา', true, 'ภาพจากการสะท้อนกลับด้านซ้าย–ขวา (หรือบน–ล่าง)', 1),
    txNum('dist', { q: `จุด A อยู่ห่างจากเส้นสะท้อน ${d} หน่วย จุด A′ อยู่ห่างจากเส้นสะท้อนกี่หน่วย`, a: d, unit: 'หน่วย', hint: 'จุดต้นแบบกับภาพอยู่ห่างจากเส้นสะท้อนเท่ากัน', sig: d, diff: 2 }),
    txNum('aa', { q: `จุด A อยู่ห่างจากเส้นสะท้อน ${d} หน่วย ส่วนของเส้นตรง AA′ ยาวกี่หน่วย`, a: 2 * d, unit: 'หน่วย', hint: 'AA′ = ระยะของ A + ระยะของ A′', sig: 'a' + d, diff: 3 }),
    txNum('perp', { q: 'ส่วนของเส้นตรง AA′ ตัดกับเส้นสะท้อนเป็นมุมกี่องศา', a: 90, unit: 'องศา', hint: 'เส้นสะท้อนแบ่งครึ่งและตั้งฉากกับ AA′', sig: 'p', diff: 3 }),
    txOpt('line', { q: 'เส้นใดเป็นเส้นสะท้อนของรูปสีฟ้ากับรูปสีชมพู', fig: linesSvg, opts: names, right: names[ord.indexOf(1)], keep: 1, hint: 'เส้นสะท้อนอยู่กึ่งกลางระหว่างจุดที่สมนัยกัน', sig: m + ord.join(), diff: 3 }),
    txTF('จุดที่อยู่บนเส้นสะท้อน มีภาพเป็นจุดเดิม', true, 'ระยะจากเส้นสะท้อนเป็น 0 จึงอยู่ที่เดิม', 4),
    txPlot('v', { q: `สะท้อนจุด A ข้ามเส้นสีม่วง (เส้นตั้ง x = ${txN(k)}) แตะวางจุด A′`, P, want: TX.vx(k)(A), inner: Pl => txLine(Pl, 'x', k) + txDot(Pl, A, TXC.a, 'A'), hint: 'นับช่องจาก A ไปถึงเส้น แล้วนับต่อไปอีกฝั่งเท่ากัน', sig: k + A.join(), diff: 4 }),
    txOpt('letter', { q: 'ตัวอักษรใดเมื่อสะท้อนข้ามเส้นแนวตั้งที่ผ่านกลางตัวอักษร แล้วได้รูปเดิม', opts: ['A', 'F', 'R'], right: 'A', keep: 1, hint: 'ตัวอักษรนั้นต้องซ้าย–ขวาเหมือนกัน', sig: 'l', diff: 3 }),
    txPlot('d', { q: 'สะท้อนจุด A ข้ามเส้นทแยงสีม่วง (y = x) แตะวางจุด A′', P, want: TX.rd()(Ad2), inner: Pl => txLine(Pl, 'd', 0) + txDot(Pl, Ad2, TXC.a, 'A'), hint: 'AA′ ต้องตั้งฉากกับเส้นทแยง และ A กับ A′ ห่างจากเส้นเท่ากัน', sig: 'd' + Ad2.join(), diff: 6 }),
    txOpt('horiz', { q: 'รูปสีชมพูได้จากการสะท้อนรูปสีฟ้าข้ามเส้นแนวใด', fig: txPair('refh', { m: 4.5, oy: 0, cols: 9, rows: 9, ox: 3, la: '', lb: '' }).svg, opts: ['เส้นแนวนอน', 'เส้นแนวตั้ง', 'เส้นทแยง'], right: 'เส้นแนวนอน', hint: 'รูปกลับหัว บน–ล่าง', sig: 'h', diff: 4 })
  ]; };

/* ⑦ การสะท้อนบนระนาบพิกัด */
const TX_RL = { x: ['แกน X', TX.rx], y: ['แกน Y', TX.ry], d: ['เส้นตรง y = x', TX.rd], n: ['เส้นตรง y = −x', TX.rn] };
const txRefOpt = (kind, k, A, nm, diff) => { const f = TX_RL[k][1](), oth = Object.keys(TX_RL).filter(j => j !== k).map(j => TX_RL[j][1]()(A));
  return txPOpt(kind, { q: `สะท้อนจุด ${nm}${txPq(A)} ข้าม${TX_RL[k][0]} ได้จุด ${nm}′ พิกัดเท่าใด`, right: f(A), wrong: [...oth, [-A[0], -A[1]]], hint: { x: 'ข้ามแกน X: x เท่าเดิม y เปลี่ยนเครื่องหมาย', y: 'ข้ามแกน Y: y เท่าเดิม x เปลี่ยนเครื่องหมาย', d: 'ข้าม y = x: สลับ x กับ y', n: 'ข้าม y = −x: สลับที่ แล้วเปลี่ยนเครื่องหมายทั้งคู่' }[k], sig: k + A.join(), diff }); };
const txG7 = () => { const pts = () => { let A; do A = txRandPt(5); while (Math.abs(A[0]) === Math.abs(A[1])); return A; }, T = txTri(4), T2 = txTri(4), P = txPl();
  return [
    txRefOpt('rx', 'x', pts(), 'A', 1), txRefOpt('ry', 'y', pts(), 'B', 2),
    txPlot('py', { q: 'สะท้อนจุด A ข้ามแกน Y แตะวางจุด A′', want: TX.ry()(T[0]), inner: Pl => txDot(Pl, T[0], TXC.a, 'A'), hint: 'A กับ A′ ห่างจากแกน Y เท่ากัน อยู่คนละฝั่ง', sig: 'py' + T[0].join(), diff: 2 }),
    txTF('สะท้อนจุดข้ามแกน X แล้ว พิกัด x ไม่เปลี่ยน', true, '(x, y) → (x, −y)', 2),
    txRefOpt('rd', 'd', pts(), 'C', 4), txRefOpt('rn', 'n', pts(), 'D', 6),
    txPOpt('tri', { q: 'สะท้อนสามเหลี่ยม ABC ข้ามแกน X จุด C′ มีพิกัดเท่าใด', fig: txSvg(P, txPoly(P, T, TXC.a, TXC.af, ['A', 'B', 'C'])), right: TX.rx()(T[2]), wrong: [TX.ry()(T[2]), [-T[2][0], -T[2][1]], TX.rd()(T[2])], hint: 'อ่านพิกัดของ C ก่อน แล้วเปลี่ยนเครื่องหมายของ y', sig: 't' + T.join(), diff: 3 }),
    txNum('yv', { q: `สะท้อนจุด ${txPq(T2[0])} ข้ามแกน X พิกัด y ของภาพเท่ากับเท่าใด`, a: -T2[0][1], hint: 'y เปลี่ยนเครื่องหมาย', sig: 'y' + T2[0].join(), diff: 3 }),
    txPlot('ptri', { q: 'สะท้อนสามเหลี่ยม ABC ข้ามแกน Y แตะวางจุด A′ B′ C′', want: T2.map(TX.ry()), inner: Pl => txPoly(Pl, T2, TXC.a, TXC.af, ['A', 'B', 'C']), hint: 'สะท้อนทีละจุด: x เปลี่ยนเครื่องหมาย y เท่าเดิม', sig: 'pt' + T2.join(), diff: 6 }),
    txOpt('rule', { q: 'สะท้อนจุด (x, y) ข้ามเส้นตรง y = x ได้จุดใด', opts: ['(y, x)', '(−x, y)', '(−y, −x)'], right: '(y, x)', hint: 'ลองกับจุด (1, 3) ดูบนกราฟ', sig: 'r', diff: 4 })
  ]; };

/* ⑧ การสะท้อนแบบหาค่าที่ไม่ทราบ */
const txG8 = () => { const y0 = txNz(-4, 4), x1 = txR(-5, 0), x2 = x1 + 2 * txR(1, 4), xm = (x1 + x2) / 2, x0 = txNz(-4, 4), y1 = txR(-5, 0), y2 = y1 + 2 * txR(1, 4), ym = (y1 + y2) / 2, A = txRandPt(4), k = txNz(-3, 3), m = txNz(-5, 5), Bd = (() => { let q; do q = [txNz(-4, 4), txNz(-4, 4)]; while (Math.abs(q[0]) === Math.abs(q[1])); return q; })(), l1 = txR(-2, 1), l2 = l1 + txR(1, 3);
  return [
    txOpt('vline', { q: `จุด ${txPt(x1, y0)} สะท้อนได้ ${txPt(x2, y0)} เส้นสะท้อนคือเส้นใด`, opts: [`x = ${txN(xm)}`, `y = ${txN(xm)}`, `x = ${txN(x1 + x2)}`, `x = ${txN(x2 - x1)}`], right: `x = ${txN(xm)}`, hint: 'เส้นสะท้อนผ่านจุดกึ่งกลาง: x = (x₁ + x₂) ÷ 2', sig: [x1, x2, y0].join(), diff: 3 }),
    txOpt('hline', { q: `จุด ${txPt(x0, y1)} สะท้อนได้ ${txPt(x0, y2)} เส้นสะท้อนคือเส้นใด`, opts: [`y = ${txN(ym)}`, `x = ${txN(ym)}`, `y = ${txN(y2 - y1)}`, `y = ${txN(y1 + y2)}`], right: `y = ${txN(ym)}`, hint: 'x เท่าเดิม แสดงว่าเส้นสะท้อนเป็นแนวนอน ผ่านกึ่งกลางของค่า y', sig: [x0, y1, y2].join(), diff: 3 }),
    txPOpt('orig', { q: `สะท้อนจุด A ข้ามแกน Y ได้ A′${txPq(A)} จุด A มีพิกัดเท่าใด`, right: TX.ry()(A), wrong: [A, TX.rx()(A), [-A[0], -A[1]]], hint: 'สะท้อนย้อนกลับข้ามแกน Y อีกครั้ง', sig: 'o' + A.join(), diff: 2 }),
    txNum('m', { q: `สะท้อนจุด (3, m) ข้ามแกน X ได้จุด (3, ${txN(-m)}) ค่า m เท่ากับเท่าใด`, a: m, hint: 'ข้ามแกน X: y เปลี่ยนเครื่องหมาย', sig: 'm' + m, diff: 3 }),
    txPOpt('xk', { q: `สะท้อนจุด ${txPq(A)} ข้ามเส้นตรง x = ${txN(k)} ได้จุดใด`, right: TX.vx(k)(A), wrong: [TX.ry()(A), [A[0] + 2 * k, A[1]], [A[0], 2 * k - A[1]]], hint: 'นับระยะจาก x ของจุดถึงเส้น x = k แล้วข้ามไปอีกเท่ากัน', sig: 'xk' + A.join() + k, diff: 5 }),
    txPOpt('yk', { q: `สะท้อนจุด ${txPq(Bd)} ข้ามเส้นตรง y = ${txN(k)} ได้จุดใด`, right: TX.hy(k)(Bd), wrong: [TX.rx()(Bd), [Bd[0], Bd[1] + 2 * k], [2 * k - Bd[0], Bd[1]]], hint: 'x เท่าเดิม · y′ = 2k − y', sig: 'yk' + Bd.join() + k, diff: 6 }),
    txOpt('diag', { q: `จุด ${txPq(Bd)} สะท้อนได้จุด ${txPt(Bd[1], Bd[0])} เส้นสะท้อนคือเส้นใด`, opts: ['y = x', 'y = −x', 'แกน Y'], right: 'y = x', hint: 'พิกัดสลับที่กัน', sig: 'dg' + Bd.join(), diff: 4 }),
    txPOpt('two', { q: `สะท้อนจุด ${txPq(A)} ข้ามแกน X แล้วสะท้อนภาพที่ได้ข้ามแกน Y ได้จุดใด`, right: [-A[0], -A[1]], wrong: [TX.rx()(A), TX.ry()(A), [A[1], A[0]]], hint: 'ทำทีละขั้น: (x, y) → (x, −y) → (−x, −y)', sig: 'tw' + A.join(), diff: 5 }),
    txNum('par', { q: `สะท้อนจุด (0, 2) ข้ามเส้นตรง x = ${l1} แล้วสะท้อนภาพข้ามเส้นตรง x = ${l2} พิกัด x ของภาพสุดท้ายเท่ากับเท่าใด`, a: 2 * l2 - (2 * l1 - 0), hint: `ครั้งแรกได้ x = ${2 * l1} แล้วสะท้อนข้าม x = ${l2} อีกครั้ง`, sig: 'pr' + l1 + l2, diff: 8 }),
    txTF('สะท้อนข้ามเส้นสะท้อนเดิมสองครั้ง จะได้จุดเดิมกลับมา', true, 'ครั้งที่สองพากลับไปที่เดิม', 4)
  ]; };

/* ⑨ เข้าใจหลักการหมุน (บนตาราง) */
const txG9 = () => { const r = txR(3, 8), cw = txR(0, 1), ang = txP([30, 45, 60, 120]);
  const pic = txPair('rot', { cw: !!cw, la: '', lb: '' }), ord = shuffle([0, 1, 2]), names = ['ก', 'ข', 'ค'], C = [[6, 5], [3.5, 7], [9, 6]];
  const cs = txPair('rot', { c: C[0], dot: false, la: '', lb: '' }), cfig = cs.svg.replace('</svg>', ord.map((k, i) => `<circle cx="${cs.G.X(C[k][0])}" cy="${cs.G.Y(C[k][1])}" r="7" fill="${[TXC.ink, TXC.c, TXC.line][i]}"/>` + txT(cs.G.X(C[k][0]) + 14, cs.G.Y(C[k][1]) - 8, names[i], [TXC.ink, TXC.c, TXC.line][i], 'tx-lb', 'start')).join('') + '</svg>');
  return [
    txNum('clock', { q: 'เข็มนาฬิกาหมุนจากเลข 12 ไปเลข 3 ตามเข็มนาฬิกา หมุนไปกี่องศา', a: 90, unit: 'องศา', hint: 'หนึ่งรอบ 360° แบ่งเป็น 4 ส่วน', sig: 'c', diff: 1 }),
    txNum('dist', { q: `จุด A อยู่ห่างจากจุดหมุน O ${r} หน่วย หมุนแล้วได้ A′ จุด A′ อยู่ห่างจาก O กี่หน่วย`, a: r, unit: 'หน่วย', hint: 'OA = OA′ เสมอ (จุดเคลื่อนไปบนวงกลม)', sig: r, diff: 2 }),
    txOpt('dir', { q: 'รูปสีชมพูได้จากการหมุนรูปสีฟ้ารอบจุดสีดำอย่างไร', fig: pic.svg, opts: ['90° ตามเข็มนาฬิกา', '90° ทวนเข็มนาฬิกา', '180°'], right: cw ? '90° ตามเข็มนาฬิกา' : '90° ทวนเข็มนาฬิกา', keep: 1, hint: 'ดูเสาของตัว F ว่าหันไปทางไหนหลังหมุน', sig: 'd' + cw, diff: 3 }),
    txTF('หมุน 90° ตามเข็มนาฬิกา ได้ภาพเดียวกับหมุน 270° ทวนเข็มนาฬิกา', true, '90 + 270 = 360 (ครบหนึ่งรอบ)', 4),
    txNum('conv', { q: 'หมุน 90° ทวนเข็มนาฬิกา ได้ภาพเดียวกับหมุนตามเข็มนาฬิกากี่องศา', a: 270, unit: 'องศา', hint: '360 − 90', sig: 'cv', diff: 4 }),
    txOpt('centre', { q: 'จุดใดเป็นจุดศูนย์กลางของการหมุนรูปสีฟ้าไปเป็นรูปสีชมพู', fig: cfig, opts: names, right: names[ord.indexOf(0)], keep: 1, hint: 'จุดหมุนอยู่ห่างจากจุดที่สมนัยกันแต่ละคู่เท่ากัน', sig: 'ct' + ord.join(), diff: 5 }),
    txTF('จุดศูนย์กลางของการหมุนเปลี่ยนตำแหน่งหลังการหมุน', false, 'จุดหมุนอยู่กับที่ ทุกจุดอื่นหมุนรอบมัน', 3),
    txNum('min', { q: 'เข็มยาว (เข็มนาที) เดิน 20 นาที หมุนไปกี่องศา', a: 120, unit: 'องศา', hint: '60 นาที = 360° จึง 1 นาที = 6°', sig: 'm', diff: 5 }),
    txNum('ang', { q: `หมุนรูปรอบจุด O ทวนเข็มนาฬิกา ${ang}° มุม AOA′ มีขนาดกี่องศา`, a: ang, unit: 'องศา', hint: 'มุมระหว่าง OA กับ OA′ = มุมที่ใช้หมุน', sig: 'a' + ang, diff: 3 }),
    txOpt('half', { q: 'รูปสีชมพูได้จากการหมุนรูปสีฟ้าอย่างไร', fig: txPair('h', { c: [7, 4.5], la: '', lb: '' }).svg, opts: ['180°', '90° ตามเข็มนาฬิกา', 'สะท้อน'], right: '180°', keep: 1, hint: 'หมุนครึ่งรอบ รูปกลับหัวทั้งซ้าย–ขวาและบน–ล่าง', sig: 'h', diff: 6 })
  ]; };

/* ⑩ การหมุนรอบจุดกำเนิด */
const TX_RO = { ccw: ['90° ทวนเข็มนาฬิกา', TX.ccw], cw: ['90° ตามเข็มนาฬิกา', TX.cw], h: ['180°', TX.h] };
const txRotOpt = (kind, k, A, nm, diff, word) => txPOpt(kind, { q: `หมุนจุด ${nm}${txPq(A)} รอบจุดกำเนิด ${word || TX_RO[k][0]} ได้จุด ${nm}′ พิกัดเท่าใด`, right: TX_RO[k][1]()(A), wrong: [...Object.keys(TX_RO).filter(j => j !== k).map(j => TX_RO[j][1]()(A)), [A[1], A[0]], [-A[0], A[1]]],
  hint: { ccw: '90° ทวนเข็ม: (x, y) → (−y, x)', cw: '90° ตามเข็ม: (x, y) → (y, −x)', h: '180°: (x, y) → (−x, −y)' }[k], sig: k + A.join() + (word || ''), diff });
const txG10 = () => { const pt = () => { let A; do A = txRandPt(5); while (Math.abs(A[0]) === Math.abs(A[1])); return A; }, T = txTri(4), T2 = txTri(4), A = pt(), P = txPl();
  return [
    txRotOpt('h', 'h', pt(), 'A', 1),
    txPlot('ph', { q: 'หมุนจุด A รอบจุดกำเนิด 180° แตะวางจุด A′', want: TX.h()(A), inner: Pl => txDot(Pl, A, TXC.a, 'A') + txDot(Pl, [0, 0], TXC.ink), hint: 'A′ อยู่ตรงข้ามกับ A ผ่านจุดกำเนิด ระยะเท่ากัน', sig: 'ph' + A.join(), diff: 2 }),
    txRotOpt('ccw', 'ccw', pt(), 'B', 3), txRotOpt('cw', 'cw', pt(), 'C', 3),
    txOpt('rule', { q: 'หมุนจุด (x, y) รอบจุดกำเนิด 90° ทวนเข็มนาฬิกา ได้จุดใด', opts: ['(−y, x)', '(y, −x)', '(−x, −y)'], right: '(−y, x)', hint: 'ลองกับจุด (3, 0): หมุนทวนเข็ม 90° ไปอยู่ที่ (0, 3)', sig: 'r', diff: 3 }),
    txRotOpt('t270', 'cw', pt(), 'D', 5, '270° ทวนเข็มนาฬิกา'),
    txNum('x', { q: `หมุนจุด ${txPq(T[0])} รอบจุดกำเนิด 90° ตามเข็มนาฬิกา พิกัด x ของภาพเท่ากับเท่าใด`, a: TX.cw()(T[0])[0], hint: '(x, y) → (y, −x)', sig: 'x' + T[0].join(), diff: 4 }),
    txPOpt('tri', { q: 'หมุนสามเหลี่ยม ABC รอบจุดกำเนิด 90° ทวนเข็มนาฬิกา จุด B′ มีพิกัดเท่าใด', fig: txSvg(P, txPoly(P, T, TXC.a, TXC.af, ['A', 'B', 'C'])), right: TX.ccw()(T[1]), wrong: [TX.cw()(T[1]), TX.h()(T[1]), [T[1][1], T[1][0]]], hint: 'อ่านพิกัด B แล้วใช้ (x, y) → (−y, x)', sig: 't' + T.join(), diff: 5 }),
    txPlot('ptri', { q: 'หมุนสามเหลี่ยม ABC รอบจุดกำเนิด 180° แตะวางจุด A′ B′ C′', want: T2.map(TX.h()), inner: Pl => txPoly(Pl, T2, TXC.a, TXC.af, ['A', 'B', 'C']), hint: 'ทุกจุดเปลี่ยนเครื่องหมายทั้ง x และ y', sig: 'pt' + T2.join(), diff: 7 }),
    txTF('หมุนจุด (x, y) รอบจุดกำเนิด 180° ตามเข็มนาฬิกา หรือทวนเข็มนาฬิกา ได้จุดเดียวกัน', true, 'ครึ่งรอบไปทางไหนก็ถึงที่เดียวกัน: (−x, −y)', 4)
  ]; };

/* ⑪ การหมุนรอบจุดอื่น */
const txG11 = () => { let C, A, A2, T, cc; do { C = [txNz(-2, 2), txNz(-2, 2)]; A = [C[0] + txNz(-3, 3), C[1] + txNz(-3, 3)]; } while (!txIn([A, TX.ccw(C)(A), TX.cw(C)(A), TX.h(C)(A)], 6));
  do { cc = [txNz(-2, 2), txNz(-2, 2)]; A2 = [cc[0] + txNz(-3, 3), cc[1] + txNz(-3, 3)]; } while (!txIn([A2, TX.ccw(cc)(A2), TX.h(cc)(A2), TX.cw(cc)(A2)], 6) || Math.abs(A2[0] - cc[0]) === Math.abs(A2[1] - cc[1]));
  do { T = txTri(2).map(p => [p[0] + C[0], p[1] + C[1]]); } while (!txIn([...T, ...T.map(TX.h(C))], 6));
  return [
    txPlot('ph', { q: `หมุนจุด A รอบจุด O${txPq(C)} 180° แตะวางจุด A′`, want: TX.h(C)(A), inner: Pl => txDot(Pl, C, TXC.ink, 'O') + txDot(Pl, A, TXC.a, 'A'), hint: 'จาก A ไป O เท่าไร ก็เดินจาก O ต่อไปทางเดิมเท่านั้น', sig: 'ph' + C.join() + A.join(), diff: 2 }),
    txPOpt('h', { q: `หมุนจุด ${txPq(A2)} รอบจุด ${txPq(cc)} 180° ได้จุดใด`, right: TX.h(cc)(A2), wrong: [TX.h()(A2), [A2[0] + 2 * cc[0], A2[1] + 2 * cc[1]], TX.ccw(cc)(A2)], hint: 'จุดหมุนเป็นจุดกึ่งกลางของ A กับ A′: A′ = (2a − x, 2b − y)', sig: 'h' + A2.join() + cc.join(), diff: 4 }),
    txPlot('pccw', { q: `หมุนจุด A รอบจุด O${txPq(C)} 90° ทวนเข็มนาฬิกา แตะวางจุด A′`, want: TX.ccw(C)(A), inner: Pl => txDot(Pl, C, TXC.ink, 'O') + txDot(Pl, A, TXC.a, 'A'), hint: 'ดูว่าจาก O ไป A ไปขวา/ซ้าย ขึ้น/ลง เท่าไร แล้วหมุนการเดินนั้นไป 90°', sig: 'pc' + C.join() + A.join(), diff: 5 }),
    txPOpt('ccw', { q: `หมุนจุด ${txPq(A2)} รอบจุด ${txPq(cc)} 90° ทวนเข็มนาฬิกา ได้จุดใด`, right: TX.ccw(cc)(A2), wrong: [TX.ccw()(A2), TX.cw(cc)(A2), TX.h(cc)(A2)], hint: 'เทียบกับจุดหมุนก่อน (x − a, y − b) แล้วหมุน แล้วบวก (a, b) กลับ', sig: 'cc' + A2.join() + cc.join(), diff: 6 }),
    txOpt('step', { q: 'การหมุนจุดรอบจุดที่ไม่ใช่จุดกำเนิด ขั้นแรกควรทำอะไร', opts: ['ดูว่าจุดอยู่ห่างจากจุดหมุนไปทางไหน เท่าไร', 'สลับพิกัด x กับ y ทันที', 'เปลี่ยนเครื่องหมายทุกพิกัด'], right: 'ดูว่าจุดอยู่ห่างจากจุดหมุนไปทางไหน เท่าไร', hint: 'คิดเหมือนจุดหมุนเป็นจุดกำเนิดชั่วคราว', sig: 's', diff: 3 }),
    txNum('y', { q: `หมุนจุด ${txPq(A2)} รอบจุด ${txPq(cc)} 90° ทวนเข็มนาฬิกา พิกัด y ของภาพเท่ากับเท่าใด`, a: TX.ccw(cc)(A2)[1], hint: 'เทียบกับจุดหมุน: (dx, dy) หมุนทวนเข็มเป็น (−dy, dx) แล้วบวกจุดหมุนกลับ', sig: 'y' + A2.join() + cc.join(), diff: 7 }),
    txPOpt('cw', { q: `หมุนจุด ${txPq(A2)} รอบจุด ${txPq(cc)} 90° ตามเข็มนาฬิกา ได้จุดใด`, right: TX.cw(cc)(A2), wrong: [TX.cw()(A2), TX.ccw(cc)(A2), TX.h(cc)(A2)], hint: 'เทียบกับจุดหมุน แล้วใช้ (x, y) → (y, −x)', sig: 'cw' + A2.join() + cc.join(), diff: 6 }),
    txPlot('ptri', { q: `หมุนสามเหลี่ยม ABC รอบจุด O${txPq(C)} 180° แตะวางจุด A′ B′ C′`, want: T.map(TX.h(C)), inner: Pl => txPoly(Pl, T, TXC.a, TXC.af, ['A', 'B', 'C']) + txDot(Pl, C, TXC.ink, 'O'), hint: 'แต่ละจุดผ่าน O ไปอีกฝั่ง ระยะเท่าเดิม', sig: 'pt' + T.join() + C.join(), diff: 8 }),
    (() => { const n = txR(2, 5), d = txP([['ขวา', 'ขึ้น', 'ลง'], ['ซ้าย', 'ลง', 'ขึ้น'], ['ขึ้น', 'ซ้าย', 'ขวา'], ['ลง', 'ขวา', 'ซ้าย']]); return txOpt('walk', { q: `จากจุดหมุน O เดินไปทาง${d[0]} ${n} หน่วยถึงจุด A ถ้าหมุน A รอบ O 90° ทวนเข็มนาฬิกา จาก O ต้องเดินไปทางใดจึงถึง A′`, opts: [`${d[1]} ${n} หน่วย`, `${d[2]} ${n} หน่วย`, `${d[0]} ${n} หน่วย`], right: `${d[1]} ${n} หน่วย`, hint: 'หมุนทิศการเดินไป 90° ทวนเข็มนาฬิกา: ขวา → ขึ้น → ซ้าย → ลง', sig: d[0] + n, diff: 3 }); })(),
    txTF('หมุนรอบจุดที่ไม่ใช่จุดกำเนิด ใช้สูตร (−y, x) กับพิกัดเดิมได้ทันที', false, 'สูตรนั้นใช้เมื่อหมุนรอบจุดกำเนิดเท่านั้น', 4)
  ]; };

/* ⑫ การหมุนแบบหาค่าที่ไม่ทราบ */
const txG12 = () => { const pt = () => { let A; do A = txRandPt(5); while (Math.abs(A[0]) === Math.abs(A[1])); return A; }, A = pt(), B = pt(), D = pt(), a = txNz(-5, 5), M = [txNz(-3, 3), txNz(-3, 3)], d = [txNz(-2, 2), txNz(-2, 2)], k = txR(1, 3), big = txP([[270, 150], [300, 120], [200, 250], [240, 200]]);
  const kind = txP(['ccw', 'cw', 'h']), K2 = { ccw: '90° ทวนเข็มนาฬิกา', cw: '90° ตามเข็มนาฬิกา', h: '180°' };
  return [
    txOpt('ang', { q: `หมุนจุด ${txPq(B)} รอบจุดกำเนิด ได้จุด ${txPq(TX_RO[kind][1]()(B))} หมุนอย่างไร`, opts: Object.values(K2), right: K2[kind], keep: 1, hint: '90° ทวน: (−y, x) · 90° ตาม: (y, −x) · 180°: (−x, −y)', sig: kind + B.join(), diff: 3 }),
    txPOpt('orig', { q: `หมุนจุด A รอบจุดกำเนิด 90° ทวนเข็มนาฬิกา ได้ A′${txPq(A)} จุด A มีพิกัดเท่าใด`, right: TX.cw()(A), wrong: [TX.ccw()(A), TX.h()(A), [A[1], A[0]]], hint: 'ย้อนกลับ = หมุน 90° ตามเข็มนาฬิกา', sig: 'o' + A.join(), diff: 4 }),
    txNum('a', { q: `หมุนจุด (${txN(a)}, 4) รอบจุดกำเนิด 180° ได้จุด (p, −4) ค่า p เท่ากับเท่าใด`, a: -a, hint: '180°: x เปลี่ยนเครื่องหมาย', sig: 'a' + a, diff: 3 }),
    txPOpt('ctr', { q: `หมุนจุด ${txPt(M[0] - d[0], M[1] - d[1])} 180° ได้จุด ${txPt(M[0] + d[0], M[1] + d[1])} จุดหมุนอยู่ที่ใด`, right: M, wrong: [[0, 0], [2 * d[0], 2 * d[1]], [M[0] + d[0], M[1] - d[1]]], hint: 'หมุน 180° จุดหมุนคือจุดกึ่งกลางของจุดทั้งสอง', sig: 'c' + M.join() + d.join(), diff: 5 }),
    txOpt('rep', { q: 'หมุนรูป 90° ทวนเข็มนาฬิกา 3 ครั้ง ได้ผลเหมือนหมุนครั้งเดียวอย่างไร', opts: ['90° ตามเข็มนาฬิกา', '270° ตามเข็มนาฬิกา', '180°'], right: '90° ตามเข็มนาฬิกา', hint: '3 × 90° = 270° ทวน = 90° ตาม', sig: 'r', diff: 5 }),
    txNum('sum', { q: `หมุนรูปรอบจุดเดิม ทวนเข็มนาฬิกา ${big[0]}° แล้วหมุนทวนเข็มนาฬิกาต่ออีก ${big[1]}° ได้ผลเหมือนหมุนทวนเข็มนาฬิกากี่องศา (น้อยกว่า 360°)`, a: big[0] + big[1] - 360, unit: 'องศา', hint: `รวมกันได้ ${big[0] + big[1]}° แล้วลบหนึ่งรอบ 360°`, sig: big.join(), diff: 6 }),
    txPOpt('two', { q: `หมุนจุด ${txPq(D)} รอบจุดกำเนิด 90° ทวนเข็มนาฬิกา แล้วหมุนต่อ 180° ได้จุดใด`, right: TX.cw()(D), wrong: [TX.ccw()(D), TX.h()(D), D], hint: 'รวมเป็น 270° ทวนเข็ม = 90° ตามเข็ม', sig: 't' + D.join(), diff: 6 }),
    txNum('k', { q: `หมุนรูป 90° ตามเข็มนาฬิกาซ้ำกันกี่ครั้งน้อยที่สุด จึงกลับมาที่เดิม`, a: 4, unit: 'ครั้ง', hint: '360 ÷ 90', sig: 'k', diff: 3 }),
    txTF(`หมุนจุด ${txPq(A)} รอบจุดกำเนิด 180° แล้วได้ภาพเดียวกับการสะท้อนข้ามแกน X แล้วข้ามแกน Y`, true, 'ทั้งสองแบบได้ (−x, −y)', 6),
    txPOpt('back', { q: `หมุนจุด P รอบจุดกำเนิด 90° ตามเข็มนาฬิกา ได้ P′${txPq(B)} จุด P มีพิกัดเท่าใด`, right: TX.ccw()(B), wrong: [TX.cw()(B), TX.h()(B), [-B[0], B[1]]], hint: 'ย้อนกลับ = หมุน 90° ทวนเข็มนาฬิกา', sig: 'b' + B.join(), diff: 7 })
  ]; };

/* ⑬ เปรียบเทียบการแปลงทั้งสามแบบ */
const txG13 = () => { const a = txNz(-4, 4), b = txNz(-4, 4), T = txTri(4, T => T.every(p => p[0] >= 1 && p[1] >= 1)), P = txPl(), k = txR(0, 2), f = [TX.tr(-6, txNz(-2, 2)), TX.ry(), TX.h()][k], T2 = T.map(f); /* รูปต้นแบบอยู่จตุภาคที่ 1 ภาพจึงไม่ทับกัน */
  return [
    txOpt('rule1', { q: `การแปลง (x, y) → (x ${a > 0 ? '+' : '−'} ${Math.abs(a)}, y ${b > 0 ? '+' : '−'} ${Math.abs(b)}) คือการแปลงแบบใด`, opts: TX_KIND, right: 'การเลื่อนขนาน', keep: 1, hint: 'บวกค่าคงที่เข้าไปทุกจุด = เลื่อนไปเท่ากันทุกจุด', sig: 'r1', diff: 2 }),
    txOpt('rule2', { q: 'การแปลง (x, y) → (−x, y) คือการแปลงแบบใด', opts: ['การสะท้อนข้ามแกน Y', 'การสะท้อนข้ามแกน X', 'การหมุน 180°'], right: 'การสะท้อนข้ามแกน Y', hint: 'y เท่าเดิม x กลับเครื่องหมาย', sig: 'r2', diff: 3 }),
    txOpt('rule3', { q: 'การแปลง (x, y) → (−y, x) คือการแปลงแบบใด', opts: ['หมุน 90° ทวนเข็มนาฬิการอบจุดกำเนิด', 'สะท้อนข้ามเส้นตรง y = x', 'หมุน 90° ตามเข็มนาฬิการอบจุดกำเนิด'], right: 'หมุน 90° ทวนเข็มนาฬิการอบจุดกำเนิด', hint: 'ลองกับ (1, 0) → (0, 1)', sig: 'r3', diff: 4 }),
    txOpt('pic', { q: 'สามเหลี่ยมสีชมพูได้จากการแปลงสามเหลี่ยมสีฟ้าแบบใด', fig: txSvg(P, txPoly(P, T, TXC.a, TXC.af, ['A', 'B', 'C']) + txPoly(P, T2, TXC.b, TXC.bf, ['A′', 'B′', 'C′'])), opts: ['การเลื่อนขนาน', 'การสะท้อนข้ามแกน Y', 'การหมุน 180° รอบจุดกำเนิด'], right: ['การเลื่อนขนาน', 'การสะท้อนข้ามแกน Y', 'การหมุน 180° รอบจุดกำเนิด'][k], keep: 1, hint: 'เทียบพิกัดของ A กับ A′', sig: k + T.join(), diff: 4 }),
    txOpt('flip', { q: 'การแปลงใดที่ภาพ "กลับด้าน" จากรูปต้นแบบ', opts: TX_KIND, right: 'การสะท้อน', keep: 1, hint: 'อ่านชื่อจุด A B C ตามเข็มนาฬิกา ในภาพจะกลายเป็นทวนเข็ม', sig: 'f', diff: 3 }),
    txOpt('fix', { q: 'การแปลงใดที่มีจุดหนึ่งอยู่กับที่เสมอ (จุดเดียว)', opts: TX_KIND, right: 'การหมุน', keep: 1, hint: 'จุดศูนย์กลางของการหมุนไม่เคลื่อนที่', sig: 'x', diff: 4 }),
    txTF('การเลื่อนขนาน การสะท้อน และการหมุน ไม่เปลี่ยนความยาวด้านและขนาดของมุม', true, 'ทั้งสามแบบได้ภาพที่เท่ากันทุกประการกับรูปต้นแบบ', 2),
    txOpt('same', { q: 'การสะท้อนข้ามแกน X แล้วข้ามแกน Y ได้ผลเหมือนการแปลงใด', opts: ['การหมุน 180° รอบจุดกำเนิด', 'การเลื่อนขนาน', 'การสะท้อนข้ามเส้นตรง y = x'], right: 'การหมุน 180° รอบจุดกำเนิด', hint: '(x, y) → (x, −y) → (−x, −y)', sig: 's', diff: 6 }),
    txOpt('par', { q: 'การสะท้อนข้ามเส้นตรงสองเส้นที่ขนานกัน ได้ผลเหมือนการแปลงใด', opts: ['การเลื่อนขนาน', 'การหมุน 90°', 'การสะท้อนครั้งเดียว'], right: 'การเลื่อนขนาน', hint: 'สะท้อนสองครั้ง รูปกลับด้านสองครั้งจึงหันทางเดิม', sig: 'p', diff: 7 }),
    txOpt('rule4', { q: 'การแปลง (x, y) → (y, x) คือการแปลงแบบใด', opts: ['สะท้อนข้ามเส้นตรง y = x', 'หมุน 90° ทวนเข็มนาฬิกา', 'สะท้อนข้ามเส้นตรง y = −x'], right: 'สะท้อนข้ามเส้นตรง y = x', hint: 'สลับพิกัดเฉย ๆ = สะท้อนข้าม y = x', sig: 'r4', diff: 5 })
  ]; };

/* ⑭ การแปลงหลายขั้นตอน */
const txG14 = () => { const pt = () => txRandPt(4), A = pt(), B = pt(), C = pt(), D = pt(), E = pt(), u = [txNz(-3, 3), txNz(-3, 3)], v = [txNz(-3, 3), txNz(-3, 3)];
  return [
    txPOpt('ts', { q: `เลื่อนจุด ${txPq(A)} ด้วย (${txN(u[0])}, ${txN(u[1])}) แล้วสะท้อนภาพข้ามแกน X ได้จุดใด`, right: TX.rx()(TX.tr(...u)(A)), wrong: [TX.tr(...u)(TX.rx()(A)), TX.tr(...u)(A), TX.ry()(TX.tr(...u)(A))], hint: 'ทำตามลำดับ: เลื่อนก่อน แล้วจึงสะท้อน', sig: 'ts' + A.join() + u.join(), diff: 3 }),
    txPOpt('tr', { q: `เลื่อนจุด ${txPq(B)} ด้วย (${txN(u[0])}, ${txN(u[1])}) แล้วหมุนภาพรอบจุดกำเนิด 180° ได้จุดใด`, right: TX.h()(TX.tr(...u)(B)), wrong: [TX.tr(...u)(TX.h()(B)), TX.h()(B), TX.tr(-u[0], -u[1])(B)], hint: 'เลื่อนก่อน แล้วเปลี่ยนเครื่องหมายทั้งคู่', sig: 'tr' + B.join() + u.join(), diff: 4 }),
    txPOpt('sr', { q: `สะท้อนจุด ${txPq(C)} ข้ามแกน Y แล้วหมุนภาพรอบจุดกำเนิด 90° ทวนเข็มนาฬิกา ได้จุดใด`, right: TX.ccw()(TX.ry()(C)), wrong: [TX.ry()(TX.ccw()(C)), TX.ccw()(C), TX.cw()(TX.ry()(C))], hint: 'ครั้งแรก (−x, y) แล้วใช้ (x, y) → (−y, x) กับจุดใหม่', sig: 'sr' + C.join(), diff: 5 }),
    txOpt('order', { q: 'เลื่อนแล้วสะท้อน กับ สะท้อนแล้วเลื่อน ได้ผลเหมือนกันเสมอหรือไม่', opts: ['ไม่เสมอไป ลำดับมีผล', 'เหมือนกันเสมอ', 'ไม่มีทางเหมือนกัน'], right: 'ไม่เสมอไป ลำดับมีผล', hint: 'ลองเลื่อนขึ้น 2 แล้วสะท้อนข้ามแกน X เทียบกับทำกลับกัน', sig: 'o', diff: 4 }),
    txPOpt('three', { q: `เลื่อนจุด ${txPq(D)} ด้วย (${txN(u[0])}, ${txN(u[1])}) สะท้อนข้ามแกน Y แล้วเลื่อนด้วย (${txN(v[0])}, ${txN(v[1])}) ได้จุดใด`, right: TX.tr(...v)(TX.ry()(TX.tr(...u)(D))), wrong: [TX.ry()(TX.tr(u[0] + v[0], u[1] + v[1])(D)), TX.tr(...v)(TX.tr(...u)(TX.ry()(D))), TX.tr(...v)(TX.rx()(TX.tr(...u)(D)))], hint: 'ทำทีละขั้นตามลำดับ จดผลแต่ละขั้น', sig: '3' + D.join() + u.join() + v.join(), diff: 7 }),
    txPOpt('back', { q: `เลื่อนจุด P ด้วย (${txN(u[0])}, ${txN(u[1])}) แล้วสะท้อนข้ามแกน X ได้ ${txPq(E)} จุด P มีพิกัดเท่าใด`, right: TX.tr(-u[0], -u[1])(TX.rx()(E)), wrong: [TX.rx()(TX.tr(-u[0], -u[1])(E)), TX.tr(...u)(TX.rx()(E)), TX.tr(-u[0], -u[1])(E)], hint: 'ย้อนกลับจากขั้นสุดท้าย: สะท้อนกลับก่อน แล้วเลื่อนกลับ', sig: 'bk' + E.join() + u.join(), diff: 8 }),
    txNum('x', { q: `สะท้อนจุด ${txPq(A)} ข้ามแกน X แล้วเลื่อนด้วย (${txN(u[0])}, ${txN(u[1])}) พิกัด y ของภาพสุดท้ายเท่ากับเท่าใด`, a: -A[1] + u[1], hint: `−(${txN(A[1])}) + (${txN(u[1])})`, sig: 'y' + A.join() + u.join(), diff: 5 }),
    txPOpt('rr', { q: `หมุนจุด ${txPq(B)} รอบจุดกำเนิด 90° ตามเข็มนาฬิกา แล้วสะท้อนข้ามแกน Y ได้จุดใด`, right: TX.ry()(TX.cw()(B)), wrong: [TX.cw()(TX.ry()(B)), TX.cw()(B), TX.rx()(TX.cw()(B))], hint: '(x, y) → (y, −x) แล้ว x เปลี่ยนเครื่องหมาย', sig: 'rr' + B.join(), diff: 6 }),
    txPOpt('rs', { q: `สะท้อนจุด ${txPq(D)} ข้ามเส้นตรง y = x แล้วเลื่อนด้วย (${txN(v[0])}, ${txN(v[1])}) ได้จุดใด`, right: TX.tr(...v)(TX.rd()(D)), wrong: [TX.rd()(TX.tr(...v)(D)), TX.tr(...v)(D), TX.tr(...v)(TX.rn()(D))], hint: 'สลับ x กับ y ก่อน แล้วจึงบวกเวกเตอร์', sig: 'rs' + D.join() + v.join(), diff: 5 }),
    txTF('ไม่ว่าแปลงกี่ขั้น ด้วยการเลื่อนขนาน การสะท้อน และการหมุน ภาพสุดท้ายยังเท่ากันทุกประการกับรูปต้นแบบ', true, 'แต่ละขั้นรักษาความยาวและมุมไว้', 3)
  ]; };

/* ⑮ พิชิตการแปลงทางเรขาคณิต */
const TX_SYM = [['สี่เหลี่ยมจัตุรัส', 4], ['สี่เหลี่ยมผืนผ้า', 2], ['สามเหลี่ยมด้านเท่า', 3], ['หกเหลี่ยมด้านเท่า', 6], ['สามเหลี่ยมหน้าจั่ว', 1], ['วงกลม (นับไม่ได้ ตอบ 0)', 0]];
const txG15 = () => { const sy = txP(TX_SYM.slice(0, 5)), mix = [txG4, txG5, txG7, txG8, txG10, txG11, txG12, txG14].flatMap(g => shuffle(g().filter(q => (q.__diff || 0) >= 4 && q.__kind !== 'txtf')).slice(0, 1));
  return [
    txNum('sym', { q: `${sy[0]}มีแกนสมมาตร (เส้นที่สะท้อนแล้วได้รูปเดิม) กี่แกน`, a: sy[1], unit: 'แกน', hint: 'ลองพับรูปให้สองข้างทับกันพอดี', sig: sy[0], diff: 3 }),
    txOpt('pat', { q: 'ลวดลายกังหันที่มีใบพัดเหมือนกัน 4 ใบ รอบจุดกลาง เกิดจากการแปลงใด', opts: ['การหมุนครั้งละ 90°', 'การเลื่อนขนาน', 'การสะท้อนครั้งเดียว'], right: 'การหมุนครั้งละ 90°', hint: '4 ใบ รอบหนึ่ง 360°', sig: 'p', diff: 3 }),
    txOpt('tile', { q: 'ลายกระเบื้องที่รูปเดิมเรียงซ้ำเป็นแถว หันทางเดียวกันหมด เกิดจากการแปลงใด', opts: ['การเลื่อนขนาน', 'การหมุน', 'การสะท้อน'], right: 'การเลื่อนขนาน', keep: 1, hint: 'หันทางเดียวกัน ระยะห่างเท่ากัน', sig: 't', diff: 3 }),
    ...mix.map(q => Object.assign(q, { __diff: Math.max(4, q.__diff) }))]; };

/* =========================================================
   lessons (teach pages come from m2td.js)
   ========================================================= */
const LT4 = (no, place, title, short, goal, game) => ({ id: 8400 + no, no, place, title, short, tone: TONES5[(no + 2) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M2C4 = [
  LT4(1, 'ห้องกระจกปริศนา', 'รู้จักการแปลงทางเรขาคณิต', 'การแปลงคืออะไร', 'รู้จักรูปต้นแบบกับภาพ จุดที่สมนัยกัน การเลื่อน สะท้อน หมุน และสิ่งที่คงเดิมหลังการแปลง เช่น ความยาวด้านและขนาดมุม', txG1),
  LT4(2, 'แผนที่พิกัด', 'ทบทวนระนาบพิกัดฉาก', 'ระนาบพิกัด', 'อ่านและวางจุดบนระนาบพิกัด แกน X แกน Y จตุภาคทั้งสี่ และหาพิกัดของจุดยอดของรูป', txG2),
  LT4(3, 'ทางเลื่อนลับ', 'เข้าใจหลักการเลื่อนขนาน', 'หลักการเลื่อน', 'เห็นว่าการเลื่อนขนานพาทุกจุดไปทางเดียวกัน ระยะเท่ากัน รูปไม่เปลี่ยนขนาดและไม่หันไปทางอื่น', txG3),
  LT4(4, 'ห้องเลื่อนพิกัด', 'การเลื่อนขนานบนระนาบพิกัด', 'เลื่อนบนพิกัด', 'เลื่อนจุดและรูปบนระนาบพิกัด (x, y) → (x + a, y + b) ตามแนวแกน X แกน Y และแนวทแยง', txG4),
  LT4(5, 'ห้องย้อนรอยเลื่อน', 'การเลื่อนขนานแบบหาค่าที่ไม่ทราบ', 'ย้อนหาการเลื่อน', 'หาเวกเตอร์ของการเลื่อน หาจุดต้นแบบจากภาพ หาค่าตัวแปร และรวมการเลื่อนหลายครั้ง', txG5),
  LT4(6, 'ห้องกระจกเงา', 'เข้าใจหลักการสะท้อน', 'หลักการสะท้อน', 'เห็นว่าการสะท้อนทำให้รูปกลับด้าน จุดต้นแบบกับภาพห่างจากเส้นสะท้อนเท่ากัน และ AA′ ตั้งฉากกับเส้นสะท้อน', txG6),
  LT4(7, 'สระสะท้อนพิกัด', 'การสะท้อนบนระนาบพิกัด', 'สะท้อนบนพิกัด', 'สะท้อนจุดและรูปข้ามแกน X แกน Y เส้นตรง y = x และ y = −x แล้วหาพิกัดของภาพ', txG7),
  LT4(8, 'ห้องย้อนรอยเงา', 'การสะท้อนแบบหาค่าที่ไม่ทราบ', 'ย้อนหาการสะท้อน', 'หาเส้นสะท้อนจากจุดคู่ หาจุดต้นแบบ หาค่าตัวแปร สะท้อนข้ามเส้น x = k, y = k และสะท้อนหลายครั้ง', txG8),
  LT4(9, 'หอนาฬิกา', 'เข้าใจหลักการหมุน', 'หลักการหมุน', 'รู้จักจุดศูนย์กลาง ทิศตามและทวนเข็มนาฬิกา ขนาดมุม 90° 180° 270° และระยะจากจุดหมุนที่คงเดิม', txG9),
  LT4(10, 'วงล้อจุดกำเนิด', 'การหมุนรอบจุดกำเนิด', 'หมุนรอบ (0, 0)', 'หมุนจุดและรูปรอบจุดกำเนิด 90° ทั้งสองทิศ 180° และ 270° แล้วหาพิกัดของภาพ', txG10),
  LT4(11, 'วงล้อเคลื่อนที่', 'การหมุนรอบจุดอื่นที่ไม่ใช่จุดกำเนิด', 'หมุนรอบจุดอื่น', 'หมุนจุดและรูปรอบจุดที่กำหนด โดยดูตำแหน่งเทียบกับจุดหมุนก่อน', txG11),
  LT4(12, 'ห้องย้อนรอยหมุน', 'การหมุนแบบหาค่าที่ไม่ทราบ', 'ย้อนหาการหมุน', 'หามุมและทิศของการหมุน หาจุดหมุน หาจุดต้นแบบ และรวมการหมุนหลายครั้ง', txG12),
  LT4(13, 'ห้องแยกร่าง', 'เปรียบเทียบการแปลงทั้งสามแบบ', 'แยกการแปลง', 'แยกว่าภาพได้จากการเลื่อน สะท้อน หรือหมุน จากรูปและจากกฎของพิกัด', txG13),
  LT4(14, 'ทางลับหลายชั้น', 'การแปลงทางเรขาคณิตหลายขั้นตอน', 'แปลงหลายขั้น', 'แปลงต่อเนื่อง 2–3 ขั้นตามลำดับ หาพิกัดของภาพสุดท้าย และย้อนกลับไปหารูปต้นแบบ', txG14),
  LT4(15, 'สำนักงานนักสืบเงา', 'พิชิตการแปลงทางเรขาคณิต', 'พิชิตการแปลง', 'วิเคราะห์การแปลงจากภาพ หาพิกัด หาค่าที่ไม่ทราบ แก้โจทย์หลายขั้นตอน และลวดลายกับสมมาตร', txG15)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const txBP = (...pts) => pts.map(p => txPq(p));
const EXAM_M2C4 = xrot([
  { q: 'ข้อใดเป็นการเลื่อนขนาน', opts: ['ลิ้นชักที่ถูกดึงออกมาตรง ๆ', 'เข็มนาฬิกาที่เดิน', 'เงาในกระจก', 'ใบพัดลมที่หมุน'], a: 0 },
  { q: 'หลังการสะท้อน สิ่งใดเปลี่ยนไป', opts: ['ด้านซ้าย–ขวาของรูปกลับกัน', 'ความยาวของด้าน', 'ขนาดของมุม', 'พื้นที่ของรูป'], a: 0 },
  { q: 'จุด (−3, 5) อยู่ในจตุภาคใด', opts: ['จตุภาคที่ 2', 'จตุภาคที่ 1', 'จตุภาคที่ 3', 'จตุภาคที่ 4'], a: 0 },
  { q: 'เลื่อนจุด (2, −1) ด้วย (−5, 3) ได้จุดใด', opts: txBP([-3, 2], [7, -4], [-3, -4], [1, -6]), a: 0 },
  { q: 'จุด A(4, 1) เลื่อนไปที่ A′(1, 3) เลื่อนด้วยเวกเตอร์ใด', opts: txBP([-3, 2], [3, -2], [5, 4], [2, -3]), a: 0 },
  { q: 'เลื่อนด้วย (3, −2) แล้วเลื่อนด้วย (−1, 5) เท่ากับเลื่อนครั้งเดียวด้วยเวกเตอร์ใด', opts: txBP([2, 3], [4, -7], [2, -7], [-3, 10]), a: 0 },
  { q: 'จุด A อยู่ห่างจากเส้นสะท้อน 4 หน่วย ส่วนของเส้นตรง AA′ ยาวเท่าใด', opts: ['8 หน่วย', '4 หน่วย', '2 หน่วย', '16 หน่วย'], a: 0 },
  { q: 'สะท้อนจุด (5, −2) ข้ามแกน X ได้จุดใด', opts: txBP([5, 2], [-5, -2], [-5, 2], [-2, 5]), a: 0 },
  { q: 'สะท้อนจุด (−4, 3) ข้ามแกน Y ได้จุดใด', opts: txBP([4, 3], [-4, -3], [4, -3], [3, -4]), a: 0 },
  { q: 'สะท้อนจุด (2, −6) ข้ามเส้นตรง y = x ได้จุดใด', opts: txBP([-6, 2], [6, -2], [-2, 6], [2, 6]), a: 0 },
  { q: 'จุด (−1, 3) สะท้อนได้จุด (7, 3) เส้นสะท้อนคือเส้นใด', opts: ['x = 3', 'y = 3', 'x = 4', 'x = 6'], a: 0 },
  { q: 'สะท้อนจุด (1, 4) ข้ามเส้นตรง x = 3 ได้จุดใด', opts: txBP([5, 4], [-1, 4], [1, 2], [7, 4]), a: 0 },
  { q: 'เข็มนาทีเดิน 45 นาที หมุนไปกี่องศา', opts: ['270°', '45°', '90°', '180°'], a: 0 },
  { q: 'หมุนจุด (3, −5) รอบจุดกำเนิด 180° ได้จุดใด', opts: txBP([-3, 5], [5, 3], [-3, -5], [-5, -3]), a: 0 },
  { q: 'หมุนจุด (4, 1) รอบจุดกำเนิด 90° ทวนเข็มนาฬิกา ได้จุดใด', opts: txBP([-1, 4], [1, -4], [-4, -1], [1, 4]), a: 0 },
  { q: 'หมุนจุด (−2, 5) รอบจุดกำเนิด 90° ตามเข็มนาฬิกา ได้จุดใด', opts: txBP([5, 2], [-5, -2], [2, -5], [5, -2]), a: 0 },
  { q: 'หมุนจุด (5, 3) รอบจุด (2, 1) 180° ได้จุดใด', opts: txBP([-1, -1], [-5, -3], [9, 5], [-3, -2]), a: 0 },
  { q: 'การแปลง (x, y) → (−y, x) คือการแปลงใด', opts: ['หมุน 90° ทวนเข็มนาฬิการอบจุดกำเนิด', 'หมุน 90° ตามเข็มนาฬิการอบจุดกำเนิด', 'สะท้อนข้ามเส้นตรง y = x', 'สะท้อนข้ามแกน Y'], a: 0 },
  { q: 'เลื่อนจุด (1, 2) ด้วย (2, −3) แล้วสะท้อนภาพข้ามแกน Y ได้จุดใด', opts: txBP([-3, -1], [3, -1], [1, -1], [-3, 1]), a: 0 },
  { q: 'สะท้อนข้ามแกน X แล้วข้ามแกน Y ได้ผลเหมือนการแปลงใด', opts: ['หมุน 180° รอบจุดกำเนิด', 'เลื่อนขนาน', 'สะท้อนข้ามเส้นตรง y = x', 'หมุน 90° ตามเข็มนาฬิกา'], a: 0 }
].map(x => ({ ...x })), 3);
LESSONS_M2C4.push({ id: 8419, boss: true, place: 'รังจอมโจรเงากระจก', title: 'ด่านบอส: ม.2 บทที่ 4 การแปลงทางเรขาคณิต', short: 'ด่านบอส · ข้อสอบ', tone: 'violet',
  goal: 'ตอบคำถามเรื่องการเลื่อนขนาน การสะท้อน และการหมุน 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อจับจอมโจรเงากระจก',
  exam: EXAM_M2C4, pass: 16, bossName: 'จอมโจรเงากระจก', bossPal: 'violet', emblem: '↻', bossKind: 'owlthief',
  winLine: 'จับจอมโจรเงากระจกได้แล้ว! เลื่อน สะท้อน หมุน เราตามรอยได้ทุกทาง', loseLine: 'จอมโจรเงากระจกยังหนีไปได้ ลองทวนการเลื่อน สะท้อน หมุนอีกนิดแล้วมาไล่จับใหม่นะ!' });
