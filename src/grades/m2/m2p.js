/* =========================================================
   ม.2 บทที่ 1 ทฤษฎีบทพีทาโกรัส — ด่าน 8101–8112 + บอส 8119 (v332 · ผู้ใช้ขอ) · prefix pg · เมือง 103 (โลกเมืองนักสืบ ม.2)
   ตามแผน 12 ด่านของผู้ใช้ (เรียงตามทักษะ ไม่ตามคลิป): ① รู้จักสามเหลี่ยมมุมฉาก ② พื้นที่สี่เหลี่ยมจัตุรัสบนด้าน ③ ทฤษฎีบท a² + b² = c²
   ④ หาด้านตรงข้ามมุมฉาก ⑤ หาด้านประกอบมุมฉาก ⑥ มีตัวแปร x ⑦ บทกลับ + มุมแหลม/ฉาก/ป้าน ⑧ ชุดจำนวนพีทาโกรัส
   ⑨ รูปเรขาคณิต ⑩ ระยะทาง ⑪ หลายขั้นตอน ⑫ พิชิตโจทย์ (รวม แยกว่าใช้ทฤษฎีบทหรือบทกลับ)
   ไฟล์นี้: รูปสามเหลี่ยม (pgTri) รูปสถานการณ์ (pgScn) ชนิดข้อ (Q.pgTap pgNum pgOpt pgTF) เกมทุกด่าน และบอส
   หน้าสอนอยู่ใน m2pd.js (วางท้าย order.txt) · โจทย์แต่งใหม่ทั้งหมด ชื่อคนเป็นชื่อไทย ข้อมูลเป็นข้อมูลสมมติ
   ========================================================= */
const PGC = { ink: '#2B2550', c: '#E5487A', a: '#2F7BC0', b: '#1B8862', o: '#EC7F1E', v: '#7C5CE0', fade: '#B7AED3', fill: '#EEF5FC', sa: '#D6EAFA', sb: '#D5F1E3', sc: '#FCDDE7', bad: '#D9534F' };
const pgR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pgPick = a => a[Math.floor(Math.random() * a.length)];
const pgN = x => (Math.round(x * 1000) / 1000).toLocaleString('en-US', { maximumFractionDigits: 3 });
const pgUniq = a => [...new Set(a.map(String))];
/* √n when n is not a square of a number with at most 2 decimals, else the root itself (plain text) */
const pgRootV = n => { const r = Math.round(Math.sqrt(n) * 100) / 100; return Math.abs(r * r - n) < 1e-9 ? r : null; };
const pgRt = n => { const r = pgRootV(n); return r != null ? pgN(r) : '√' + pgN(n); };
const pgTx = (x, y, t, col = PGC.ink, cls = 'tg-sv', anc = 'middle') => `<text x="${a4n(x)}" y="${a4n(y)}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
/* Pythagorean triples (legs a < b, hypotenuse c) */
const PG_T = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [12, 35, 37], [9, 40, 41]];
const PG_NM = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['X', 'Y', 'Z'], ['R', 'S', 'T']];
/* names for the vertices A B C (C = the right angle) */
const pgNames = () => shuffle(pgPick(PG_NM));
const pgSN = (nm, k) => ({ a: [nm[1], nm[2]], b: [nm[2], nm[0]], c: [nm[0], nm[1]] })[k].sort().join('');
const PG_ORI = [{ rot: 0 }, { rot: 0, flip: 1 }, { rot: 90 }, { rot: 180 }, { rot: 270 }, { rot: 28 }, { rot: -24, flip: 1 }, { rot: 152 }, { rot: 205, flip: 1 }];
const pgOri = () => ({ ...pgPick(PG_ORI) });
const PG_U = ['ซม.', 'ม.', 'หน่วย', 'นิ้ว'];

/* ---------- a triangle: right angle at C, leg a = BC, leg b = CA, hypotenuse c = AB ----------
   o = { a, b (shape) · pts {A,B,C} (any triangle) · rot · flip · W H pad · sq: true | ['a','c'] squares on the sides · grid (unit lines in the squares)
         sqLab {a,b,c} text inside the squares · lab {a,b,c} side lengths · names [A,B,C] · hl [keys] coloured sides · col (colour every side by role)
         bad (key drawn red) · tap (hit areas .pg-hit) · right (false = no mark) · org [x,y] + scale (fixed placement for the drag pages) · extra(T) }
   returns { svg, inner, S (screen points), G, mid(k, off), side(k, col, w), lab(k, t, col, off, cls), sq(k, fill, stroke), sqC(k), name(V, t, col), ra(col) } */
const PG_END = { a: ['B', 'C'], b: ['C', 'A'], c: ['A', 'B'] };
const PG_OPP = { a: 'A', b: 'B', c: 'C' };
function pgTri(o = {}) {
  let W = o.W || 360, H = o.H || 240; const pad = o.pad ?? 40, rot = (o.rot || 0) * Math.PI / 180, fl = o.flip ? -1 : 1;
  const raw = o.pts || { C: [0, 0], B: [o.a || 4, 0], A: [0, o.b || 3] }, P = {};
  ['A', 'B', 'C'].forEach(k => { const x = raw[k][0] * fl, y = raw[k][1]; P[k] = [x * Math.cos(rot) - y * Math.sin(rot), x * Math.sin(rot) + y * Math.cos(rot)]; });
  const sqOut = (Q, k) => { const [p, q] = PG_END[k], d = [Q[q][0] - Q[p][0], Q[q][1] - Q[p][1]], n = [-d[1], d[0]], t = Q[PG_OPP[k]], s = (t[0] - Q[p][0]) * n[0] + (t[1] - Q[p][1]) * n[1] > 0 ? -1 : 1;
    return [Q[p], Q[q], [Q[q][0] + s * n[0], Q[q][1] + s * n[1]], [Q[p][0] + s * n[0], Q[p][1] + s * n[1]]]; };
  const keys = o.sq ? (o.sq === true ? ['a', 'b', 'c'] : o.sq) : [];
  const all = [...Object.values(P), ...keys.flatMap(k => sqOut(P, k))], xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), y1 = Math.max(...ys), w = Math.max(...xs) - x0 || 1, hh = y1 - Math.min(...ys) || 1;
  /* o.auto = the picture's box follows the turned shape (game figures fill their space whatever the turn) */
  if (o.auto) { const k = (o.auto === true ? 300 : o.auto) / Math.max(w, hh); W = Math.max(w * k + 2 * pad, 170); H = Math.max(hh * k + 2 * pad, 150); }
  const sc = o.scale || Math.min((W - 2 * pad) / w, (H - 2 * pad) / hh), ox = (W - w * sc) / 2, oy = (H - hh * sc) / 2;
  const X = o.org ? p => [o.org[0] + p[0] * sc, o.org[1] - p[1] * sc] : p => [ox + (p[0] - x0) * sc, oy + (y1 - p[1]) * sc];
  const S = { A: X(P.A), B: X(P.B), C: X(P.C) }, G = [(S.A[0] + S.B[0] + S.C[0]) / 3, (S.A[1] + S.B[1] + S.C[1]) / 3], SQ = {}; keys.forEach(k => { SQ[k] = sqOut(S, k); });
  const len = k => { const [p, q] = PG_END[k]; return Math.hypot(S[q][0] - S[p][0], S[q][1] - S[p][1]); };
  const mid = (k, off = 22) => { const [p, q] = PG_END[k], M = [(S[p][0] + S[q][0]) / 2, (S[p][1] + S[q][1]) / 2], d = [S[q][0] - S[p][0], S[q][1] - S[p][1]], L = Math.hypot(...d) || 1; let n = [-d[1] / L, d[0] / L];
    if ((G[0] - M[0]) * n[0] + (G[1] - M[1]) * n[1] > 0) n = [-n[0], -n[1]]; return [M[0] + n[0] * off, M[1] + n[1] * off]; };
  const role = k => o.roles ? o.roles[k] : k;
  const side = (k, col = PGC[role(k)] || PGC.c, sw = 7) => { const [p, q] = PG_END[k]; return `<path d="M${a4n(S[p][0])} ${a4n(S[p][1])} L${a4n(S[q][0])} ${a4n(S[q][1])}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" opacity=".9"/>`; };
  const lab = (k, t, col = PGC.ink, off, cls = 'tg-sv') => { const inside = keys.includes(k), m = mid(k, off != null ? off : inside ? -24 : 22); return pgTx(m[0], m[1] + 8, t, col, t === '?' ? cls + ' pg-unk' : cls); }; /* '?' fades away when a worked example writes the answer there (step.off) */
  const sqP = (k, fill, stroke) => { const Q = SQ[k] || sqOut(S, k); return `<path d="M${Q.map(p => `${a4n(p[0])} ${a4n(p[1])}`).join(' L')} Z" fill="${fill || PGC['s' + role(k)]}" stroke="${stroke || PGC[role(k)]}" stroke-width="2.4" stroke-linejoin="round"/>`; };
  const sqC = k => { const Q = SQ[k] || sqOut(S, k); return [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2]; };
  const grid = (k, n) => { const Q = SQ[k]; let s = ''; for (let i = 1; i < n; i++) { const f = i / n, A1 = [Q[0][0] + (Q[1][0] - Q[0][0]) * f, Q[0][1] + (Q[1][1] - Q[0][1]) * f], B1 = [Q[3][0] + (Q[2][0] - Q[3][0]) * f, Q[3][1] + (Q[2][1] - Q[3][1]) * f], A2 = [Q[0][0] + (Q[3][0] - Q[0][0]) * f, Q[0][1] + (Q[3][1] - Q[0][1]) * f], B2 = [Q[1][0] + (Q[2][0] - Q[1][0]) * f, Q[1][1] + (Q[2][1] - Q[1][1]) * f];
    s += `<path d="M${a4n(A1[0])} ${a4n(A1[1])} L${a4n(B1[0])} ${a4n(B1[1])} M${a4n(A2[0])} ${a4n(A2[1])} L${a4n(B2[0])} ${a4n(B2[1])}" stroke="${PGC[role(k)]}" stroke-width=".9" opacity=".55"/>`; } return s; };
  const name = (V, t, col = '#3A2F6B') => { const d = [S[V][0] - G[0], S[V][1] - G[1]], L = Math.hypot(...d) || 1; return pgTx(S[V][0] + d[0] / L * 22, S[V][1] + d[1] / L * 22 + 7, t, col, 'pg-nm'); };
  const ra = (col = PGC.ink, q = 15) => { const u = (p, r) => { const d = [S[r][0] - S[p][0], S[r][1] - S[p][1]], L = Math.hypot(...d) || 1; return [d[0] / L, d[1] / L]; }, a = u('C', 'A'), b = u('C', 'B');
    return `<path d="M${a4n(S.C[0] + a[0] * q)} ${a4n(S.C[1] + a[1] * q)} l${a4n(b[0] * q)} ${a4n(b[1] * q)} l${a4n(-a[0] * q)} ${a4n(-a[1] * q)}" fill="none" stroke="${col}" stroke-width="2.2"/>`; };
  const hl = new Set(o.hl || []);
  let s = '';
  keys.forEach(k => { s += sqP(k); if (o.grid) { const n = Math.round(len(k) / sc); if (Math.abs(len(k) / sc - n) < 1e-6) s += grid(k, n); } if (o.sqLab && o.sqLab[k] != null) { const c = sqC(k); s += pgTx(c[0], c[1] + 8, o.sqLab[k], PGC.ink, o.sqLab[k] === '?' ? 'pg-ar pg-unk' : 'pg-ar'); } });
  s += `<path d="M${a4n(S.A[0])} ${a4n(S.A[1])} L${a4n(S.B[0])} ${a4n(S.B[1])} L${a4n(S.C[0])} ${a4n(S.C[1])} Z" fill="${o.fill || PGC.fill}" stroke="none"/>`;
  ['a', 'b', 'c'].forEach(k => { const [p, q] = PG_END[k], on = hl.has(k), c = k === o.bad ? PGC.bad : on || o.col ? PGC[role(k)] : PGC.ink; s += `<path d="M${a4n(S[p][0])} ${a4n(S[p][1])} L${a4n(S[q][0])} ${a4n(S[q][1])}" stroke="${c}" stroke-width="${on || k === o.bad ? 7 : o.col ? 4.5 : 3.2}" stroke-linecap="round" fill="none"/>`; });
  if (o.right !== false) s += ra();
  if (o.lab) ['a', 'b', 'c'].forEach(k => { if (o.lab[k] != null && o.lab[k] !== '') s += lab(k, o.lab[k], o.labCol ? PGC[role(k)] : PGC.ink); });
  if (o.names) ['A', 'B', 'C'].forEach((V, i) => { if (o.names[i]) s += name(V, o.names[i]); });
  if (o.tap) ['a', 'b', 'c'].forEach(k => { const [p, q] = PG_END[k]; s += `<path class="pg-hit" data-k="${k}" d="M${a4n(S[p][0])} ${a4n(S[p][1])} L${a4n(S[q][0])} ${a4n(S[q][1])}" stroke="transparent" stroke-width="34" stroke-linecap="round" fill="none"/>`; });
  const T = { S, G, W, H, sc, mid, side, lab, sq: sqP, sqC, name, ra, len };
  if (o.extra) s += o.extra(T);
  return { ...T, inner: s, svg: `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri" aria-hidden="true">${s}</svg>` };
}
/* any triangle from its side lengths a = BC, b = CA, c = AB (C at the origin, B on the x-axis) */
const pgPts3 = (a, b, c) => { const cs = (a * a + b * b - c * c) / (2 * a * b), sn = Math.sqrt(Math.max(0, 1 - cs * cs)); return { C: [0, 0], B: [a, 0], A: [b * cs, b * sn] }; };
const pgTri3 = (a, b, c, o = {}) => pgTri({ pts: pgPts3(a, b, c), right: Math.abs(a * a + b * b - c * c) < 1e-9, ...o });
/* the usual game figure: legs a (BC) and b (CA) drawn to scale, labels lab = {a, b, c}, random turn unless o says */
const pgFig = (a, b, lab, o = {}) => pgTri({ a, b, lab, auto: true, pad: 38, ...pgOri(), ...o }).svg;

/* ---------- story pictures (440 × 282) — sizes drawn to scale, labels are text ('?' = what is asked) ---------- */
const PG_SW = 440, PG_SH = 270;
const pgRA = (x, y, dx, dy, q = 14) => `<path d="M${x + dx * q} ${y} V${y + dy * q} H${x}" fill="none" stroke="${PGC.ink}" stroke-width="2"/>`;
const pgLb = (x, y, t, col = PGC.ink, anc = 'middle') => t == null || t === '' ? '' : pgTx(x, y, t, col, 'tg-lb pg-lb', anc);
const pgKid = (x, y, col = '#F08A24', s = 1) => `<g transform="translate(${a4n(x)} ${a4n(y)}) scale(${s})"><circle cx="0" cy="-34" r="8" fill="#F6C9A0" stroke="#7A4E2D" stroke-width="1.6"/><path d="M-9 -26 Q0 -30 9 -26 L7 -8 H-7 Z" fill="${col}"/><path d="M-5 -8 L-6 0 M5 -8 L6 0" stroke="#3B3355" stroke-width="3" stroke-linecap="round"/></g>`;
function pgScn(kind, o = {}) {
  const G = 232, ground = `<path d="M10 ${G} H430" stroke="#B9A98A" stroke-width="4" stroke-linecap="round"/><path d="M10 ${G + 2} H430 V${G + 30} H10 Z" fill="#EFE6D3"/>`;
  const fit = (w, h, maxW, maxH) => Math.min(maxW / w, maxH / h);
  let s = '';
  if (kind === 'ladder' || kind === 'pole' || kind === 'ramp' || kind === 'kite' || kind === 'slide') {
    const d = o.dv || 3, hv = o.hv || 4, k = fit(d, hv, kind === 'kite' ? 300 : 250, 190), F = [kind === 'pole' || kind === 'kite' ? 110 + (kind === 'kite' ? 0 : 0) : 330, G];
    if (kind === 'ladder') { const A = [F[0] - d * k, G], T = [F[0], G - hv * k]; s += ground + `<rect x="${F[0]}" y="${a4n(Math.min(T[1] - 16, 30))}" width="40" height="${a4n(G - Math.min(T[1] - 16, 30))}" fill="#E7DDF6" stroke="#B7AED3" stroke-width="2"/>`;
      for (let y = G - 18; y > Math.min(T[1] - 16, 30) + 6; y -= 18) s += `<path d="M${F[0]} ${y} H${F[0] + 40}" stroke="#CFC4E6" stroke-width="1.4"/>`;
      const L = Math.hypot(T[0] - A[0], T[1] - A[1]), u = [(T[0] - A[0]) / L, (T[1] - A[1]) / L], n = [-u[1] * 7, u[0] * 7];
      s += `<path d="M${a4n(A[0] + n[0])} ${a4n(A[1] + n[1])} L${a4n(T[0] + n[0])} ${a4n(T[1] + n[1])} M${a4n(A[0] - n[0])} ${a4n(A[1] - n[1])} L${a4n(T[0] - n[0])} ${a4n(T[1] - n[1])}" stroke="#B5462F" stroke-width="4.5" stroke-linecap="round"/>`;
      for (let f = .12; f < .95; f += .13) s += `<path d="M${a4n(A[0] + u[0] * L * f + n[0])} ${a4n(A[1] + u[1] * L * f + n[1])} L${a4n(A[0] + u[0] * L * f - n[0])} ${a4n(A[1] + u[1] * L * f - n[1])}" stroke="#B5462F" stroke-width="3"/>`;
      s += pgRA(F[0], G, -1, -1) + `<path d="M${F[0] - 6} ${G} V${a4n(T[1])}" stroke="${PGC.a}" stroke-width="2" stroke-dasharray="6 5"/>` + pgLb((A[0] + T[0]) / 2 - 16, (A[1] + T[1]) / 2 - 6, o.L, '#B5462F', 'end') + pgLb(F[0] + 50, (G + T[1]) / 2 + 6, o.h, PGC.a, 'start') + pgLb((A[0] + F[0]) / 2, G + 24, o.d); }
    else if (kind === 'pole') { const T = [F[0], G - hv * k], B = [F[0] + d * k, G]; s += ground + `<path d="M${F[0]} ${G} V${a4n(T[1] - 8)}" stroke="#7A6E96" stroke-width="7" stroke-linecap="round"/><path d="M${F[0] + 3} ${a4n(T[1] - 6)} h38 l-8 12 l8 12 h-38 z" fill="#E5487A"/>`;
      s += `<path d="M${a4n(T[0])} ${a4n(T[1])} L${a4n(B[0])} ${a4n(B[1])}" stroke="#B5462F" stroke-width="2.6"/><path d="M${a4n(B[0] - 5)} ${G + 2} l5 -10 l5 10 z" fill="#7A4E2D"/>` + pgRA(F[0], G, 1, -1) + pgLb(F[0] - 14, (G + T[1]) / 2 + 6, o.h, PGC.a, 'end') + pgLb((T[0] + B[0]) / 2 + 14, (T[1] + B[1]) / 2 - 6, o.L, '#B5462F', 'start') + pgLb((F[0] + B[0]) / 2, G + 24, o.d); }
    else if (kind === 'ramp' || kind === 'slide') { const A = [F[0] - d * k, G], T = [F[0], G - hv * k]; s += ground + `<path d="M${a4n(A[0])} ${G} L${a4n(T[0])} ${a4n(T[1])} L${F[0]} ${G} Z" fill="${kind === 'slide' ? '#FFE7A8' : '#E3ECF7'}" stroke="${kind === 'slide' ? '#E0A030' : '#8EA6C8'}" stroke-width="2.6" stroke-linejoin="round"/>`;
      if (kind === 'slide') s += `<path d="M${F[0]} ${a4n(T[1])} h24 V${G}" fill="none" stroke="#7A6E96" stroke-width="4"/>`;
      s += pgRA(F[0], G, -1, -1) + pgLb((A[0] + T[0]) / 2 - 14, (A[1] + T[1]) / 2 - 8, o.L, '#B5462F', 'end') + pgLb(F[0] + (kind === 'slide' ? 34 : 12), (G + T[1]) / 2 + 6, o.h, PGC.a, 'start') + pgLb((A[0] + F[0]) / 2, G + 24, o.d); }
    else { const K = [F[0] + d * k, G - 30 - hv * k * .86], P = [F[0], G - 30]; s += ground + pgKid(F[0] - 14, G, '#2F7BC0', 1.1) + `<path d="M${P[0]} ${P[1]} L${a4n(K[0])} ${a4n(K[1])}" stroke="#7A6E96" stroke-width="2"/>`;
      s += `<g transform="translate(${a4n(K[0])} ${a4n(K[1])})"><path d="M0 -22 L16 0 L0 22 L-16 0 Z" fill="#E5487A" stroke="#B5466A" stroke-width="2"/><path d="M0 22 q8 10 -2 18 q-8 8 2 16" stroke="#B5466A" fill="none" stroke-width="1.8"/></g>`;
      s += `<path d="M${P[0]} ${P[1]} H${a4n(K[0])} V${a4n(K[1])}" fill="none" stroke="${PGC.a}" stroke-width="2" stroke-dasharray="6 5"/>` + pgRA(K[0], P[1], -1, -1) + pgLb((P[0] + K[0]) / 2 - 10, (P[1] + K[1]) / 2 - 10, o.L, '#7A6E96', 'end') + pgLb(K[0] + 22, (P[1] + K[1]) / 2 + 6, o.h, PGC.a, 'start') + pgLb((P[0] + K[0]) / 2, P[1] + 24, o.d); }
  } else if (kind === 'boats') { /* both boats leave the port: one north, one east → the right angle is at the port */
    const d = o.dv || 3, hv = o.hv || 4, k = fit(d, hv, 300, 180), A = [80, 236], E = [80 + d * k, 236], N = [80, 236 - hv * k];
    const boat = ([x, y], c) => `<g transform="translate(${a4n(x)} ${a4n(y)})"><path d="M-18 -4 h36 l-6 10 h-24 z" fill="${c}" stroke="#6E4A2A" stroke-width="1.6"/><path d="M0 -4 V-24 l11 10 h-11" fill="#fff" stroke="#9CCBEA" stroke-width="1.4"/></g>`;
    s += `<rect x="20" y="20" width="400" height="244" rx="14" fill="#DDF1FB"/><path d="M${A[0]} ${A[1]} H${a4n(E[0])} M${A[0]} ${A[1]} V${a4n(N[1])}" stroke="${PGC.o}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 8"/>`;
    s += `<path d="M${a4n(N[0])} ${a4n(N[1])} L${a4n(E[0])} ${a4n(E[1])}" stroke="${PGC.c}" stroke-width="3" stroke-dasharray="8 6"/>` + pgRA(A[0], A[1], 1, -1) + `<rect x="${A[0] - 30}" y="${A[1] + 2}" width="60" height="12" rx="3" fill="#B98C5A"/>` + boat(N, '#E0A35C') + boat(E, '#7FB3E0');
    s += pgLb(A[0], A[1] + 32, 'ท่าเรือ', PGC.v) + `<g transform="translate(392 52)"><path d="M0 -20 V20 M-6 -12 L0 -20 L6 -12" stroke="${PGC.ink}" stroke-width="2.4" fill="none"/><text x="0" y="-26" text-anchor="middle" class="pg-lb tg-lb">N</text></g>`;
    s += pgLb((A[0] + E[0]) / 2, A[1] + 32, o.d, PGC.o) + pgLb(A[0] - 12, (A[1] + N[1]) / 2 + 6, o.h, PGC.o, 'end') + pgLb((N[0] + E[0]) / 2 + 14, (N[1] + E[1]) / 2 - 10, o.L, PGC.c, 'start');
  } else if (kind === 'walk') {
    const d = o.dv || 3, hv = o.hv || 4, k = fit(d, hv, 300, 186), A = [70, 236], B = [70 + d * k, 236], T = [70 + d * k, 236 - hv * k];
    s += `<rect x="20" y="20" width="400" height="244" rx="14" fill="#F2F7EC"/>`;
    { for (let x = 40; x < 420; x += 30) s += `<path d="M${x} 24 V260" stroke="#DCE7CF" stroke-width="1"/>`; for (let y = 34; y < 262; y += 30) s += `<path d="M24 ${y} H416" stroke="#DCE7CF" stroke-width="1"/>`; }
    s += `<path d="M${A[0]} ${A[1]} H${a4n(B[0])}" stroke="${PGC.o}" stroke-width="4" stroke-linecap="round"/><path d="M${a4n(B[0])} ${A[1]} V${a4n(T[1])}" stroke="${PGC.o}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M${A[0]} ${A[1]} L${a4n(T[0])} ${a4n(T[1])}" stroke="${PGC.c}" stroke-width="3" stroke-dasharray="8 6"/>` + pgRA(B[0], A[1], -1, -1);
    s += `<circle cx="${A[0]}" cy="${A[1]}" r="8" fill="${PGC.v}"/>` + pgLb(A[0], A[1] + 24, o.from || 'จุดเริ่ม', PGC.v) + `<circle cx="${a4n(T[0])}" cy="${a4n(T[1])}" r="8" fill="${PGC.c}"/>` + pgLb(T[0], T[1] - 14, o.to ?? 'ปลายทาง', PGC.c);
    s += `<g transform="translate(392 52)"><path d="M0 -20 V20 M-6 -12 L0 -20 L6 -12" stroke="${PGC.ink}" stroke-width="2.4" fill="none"/><text x="0" y="-26" text-anchor="middle" class="pg-lb tg-lb">N</text></g>`;
    s += pgLb((A[0] + B[0]) / 2, A[1] - 10, o.d, PGC.o) + pgLb(B[0] + 12, (A[1] + T[1]) / 2 + 6, o.h, PGC.o, 'start') + pgLb((A[0] + T[0]) / 2 - 14, (A[1] + T[1]) / 2 - 8, o.L, PGC.c, 'end');
  } else if (kind === 'field' || kind === 'tv' || kind === 'rect') {
    const d = o.dv || 4, hv = o.hv || 3, k = fit(d, hv, kind === 'tv' ? 300 : 320, kind === 'tv' ? 170 : 180), w = d * k, hh = hv * k, x = (PG_SW - w) / 2, y = kind === 'tv' ? 30 : 40;
    if (kind === 'tv') s += `<rect x="${a4n(x - 12)}" y="${y - 12}" width="${a4n(w + 24)}" height="${a4n(hh + 24)}" rx="12" fill="#3B3355"/><rect x="${a4n(x)}" y="${y}" width="${a4n(w)}" height="${a4n(hh)}" fill="#BFE3F7"/><path d="M${PG_SW / 2 - 30} ${a4n(y + hh + 12)} l-14 26 h88 l-14 -26 z" fill="#7A6E96"/>`;
    else s += `<rect x="${a4n(x)}" y="${y}" width="${a4n(w)}" height="${a4n(hh)}" rx="${kind === 'field' ? 6 : 2}" fill="${kind === 'field' ? '#CDEBB4' : '#EEF5FC'}" stroke="${kind === 'field' ? '#7DB35A' : PGC.ink}" stroke-width="3"/>`;
    if (kind === 'field') s += `<path d="M${a4n(x)} ${a4n(y + hh)} H${a4n(x + w)} V${y}" fill="none" stroke="${PGC.o}" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>`;
    s += `<path d="M${a4n(x)} ${a4n(y + hh)} L${a4n(x + w)} ${y}" stroke="${PGC.c}" stroke-width="3.4" ${kind === 'field' ? 'stroke-dasharray="9 6"' : ''}/>` + pgRA(x + w, y + hh, -1, -1);
    s += pgLb(x + w / 2, y + hh + (kind === 'tv' ? 58 : 28), o.d) + pgLb(x + w + (kind === 'tv' ? 22 : 12), y + hh / 2 + 6, o.h, PGC.ink, 'start') + pgLb(x + w / 2 - 10, y + hh / 2 - 8, o.L, PGC.c, 'end');
    if (kind === 'field') s += pgKid(x - 4, y + hh + 2, '#E5487A', .9);
  } else if (kind === 'tree') { /* rope tied a little below the top: o.top = tree height label, o.up = the piece above the knot */
    const d = o.dv || 3, hv = o.hv || 4, up = o.upv || 1, k = fit(d, hv + up, 250, 196), F = [120, G], N = [F[0], G - hv * k], T = [F[0], G - (hv + up) * k], B = [F[0] + d * k, G];
    s += ground + `<path d="M${F[0]} ${G} V${a4n(T[1] + 6)}" stroke="#8B5A2B" stroke-width="12" stroke-linecap="round"/><ellipse cx="${F[0]}" cy="${a4n(T[1] + 4)}" rx="34" ry="22" fill="#9FD47A" stroke="#5FA336" stroke-width="2"/>`;
    s += `<path d="M${F[0]} ${a4n(N[1])} L${a4n(B[0])} ${G}" stroke="#B5462F" stroke-width="2.6"/><circle cx="${F[0]}" cy="${a4n(N[1])}" r="5" fill="#B5462F"/><path d="M${a4n(B[0] - 5)} ${G + 2} l5 -10 l5 10 z" fill="#7A4E2D"/>` + pgRA(F[0], G, 1, -1);
    s += pgLb(F[0] - 44, (N[1] + T[1]) / 2 + 6, o.up, PGC.v, 'end') + `<path d="M${F[0] - 26} ${a4n(N[1])} h-10 M${F[0] - 26} ${a4n(T[1])} h-10" stroke="${PGC.v}" stroke-width="2"/>` + pgLb(F[0] - 22, (G + N[1]) / 2 + 6, o.h, PGC.a, 'end') + pgLb((N[0] + B[0]) / 2 + 14, (N[1] + G) / 2 - 8, o.L, '#B5462F', 'start') + pgLb((F[0] + B[0]) / 2, G + 24, o.d);
  } else if (kind === 'box') { /* a box: l × w × h, floor diagonal and space diagonal */
    const l = o.lv || 4, w = o.wv || 3, hv = o.hv || 2, k = fit(l + w * .55, hv + w * .45, 280, 190), x0 = 90, y0 = 236, dx = w * k * .55, dy = w * k * .45, L = l * k, Hh = hv * k;
    const P = (a, b, c) => [x0 + a * L + b * dx, y0 - b * dy - c * Hh], f = p => `${a4n(p[0])} ${a4n(p[1])}`;
    s += `<path d="M${f(P(0, 0, 0))} L${f(P(1, 0, 0))} L${f(P(1, 1, 0))} L${f(P(1, 1, 1))} L${f(P(0, 1, 1))} L${f(P(0, 0, 1))} Z" fill="#F3EEFB" stroke="${PGC.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
    s += `<path d="M${f(P(0, 0, 1))} L${f(P(1, 0, 1))} L${f(P(1, 1, 1))} M${f(P(1, 0, 1))} L${f(P(1, 0, 0))}" fill="none" stroke="${PGC.ink}" stroke-width="2.6"/>`;
    s += `<path d="M${f(P(0, 0, 0))} L${f(P(0, 1, 0))} L${f(P(1, 1, 0))} M${f(P(0, 1, 0))} L${f(P(0, 1, 1))}" fill="none" stroke="${PGC.ink}" stroke-width="1.8" stroke-dasharray="6 5"/>`;
    if (o.floor) s += `<path d="M${f(P(0, 0, 0))} L${f(P(1, 1, 0))}" stroke="${PGC.a}" stroke-width="3" stroke-dasharray="7 5"/>`;
    s += `<path d="M${f(P(0, 0, 0))} L${f(P(1, 1, 1))}" stroke="${PGC.c}" stroke-width="3.4"/>`;
    s += pgLb((P(0, 0, 0)[0] + P(1, 0, 0)[0]) / 2, y0 + 24, o.l) + pgLb(P(1, .5, 0)[0] + 14, P(1, .5, 0)[1] + 12, o.w, PGC.ink, 'start') + pgLb(P(1, 1, .5)[0] + 12, P(1, 1, .5)[1] + 6, o.h, PGC.ink, 'start') + pgLb(P(.5, .5, .5)[0] - 12, P(.5, .5, .5)[1] - 4, o.L, PGC.c, 'end');
  }
  return `<svg class="tg-scn pg-scn" viewBox="0 0 ${PG_SW} ${PG_SH + 12}" aria-hidden="true">${s}</svg>`;
}
/* two right triangles sharing the altitude AD (D on BC): o = { bd, dc, ad (shape), lab {AB, AC, AD, BD, DC, BC} } */
function pgShare(o) { const W = 400, H = 250, k = Math.min(320 / (o.bd + o.dc), 170 / o.ad), x0 = (W - (o.bd + o.dc) * k) / 2, y = 210, B = [x0, y], D = [x0 + o.bd * k, y], C = [x0 + (o.bd + o.dc) * k, y], A = [D[0], y - o.ad * k], L = o.lab || {};
  const f = p => `${a4n(p[0])} ${a4n(p[1])}`;
  let s = `<path d="M${f(A)} L${f(B)} L${f(C)} Z" fill="${PGC.fill}" stroke="${PGC.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M${f(A)} L${f(D)}" stroke="${PGC.v}" stroke-width="2.6" stroke-dasharray="7 5"/>` + `<path d="M${a4n(D[0] + 13)} ${y} V${y - 13} H${a4n(D[0])}" fill="none" stroke="${PGC.ink}" stroke-width="2"/>`;
  s += pgTx(A[0], A[1] - 12, 'A', '#3A2F6B', 'pg-nm') + pgTx(B[0] - 16, y + 8, 'B', '#3A2F6B', 'pg-nm') + pgTx(C[0] + 16, y + 8, 'C', '#3A2F6B', 'pg-nm') + pgTx(D[0], y + 28, 'D', '#3A2F6B', 'pg-nm');
  if (L.AB) s += pgTx((A[0] + B[0]) / 2 - 16, (A[1] + B[1]) / 2, L.AB, PGC.ink, 'tg-sv', 'end'); if (L.AC) s += pgTx((A[0] + C[0]) / 2 + 16, (A[1] + C[1]) / 2, L.AC, PGC.ink, 'tg-sv', 'start'); if (L.AD) s += pgTx(D[0] + 10, (A[1] + y) / 2 + 20, L.AD, PGC.v, 'tg-sv', 'start');
  if (L.BD) s += pgTx((B[0] + D[0]) / 2, y + 30, L.BD); if (L.DC) s += pgTx((D[0] + C[0]) / 2, y + 30, L.DC); if (L.BC) s += pgTx((B[0] + C[0]) / 2, y + 30, L.BC, PGC.c);
  return { s, A, B, C, D, W, H, svg: `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri" aria-hidden="true">${s}</svg>` }; }
/* quadrilateral ABCD made of two right triangles: angle B (A-B-C) and angle ACD are right */
function pgQuad(ab, bc, cd, lab = {}) { const W = 400, H = 260, ac = Math.hypot(ab, bc), u = [-bc / ac, ab / ac] /* unit along C → A */, n = [u[1], -u[0]];
  const P = { B: [0, 0], C: [bc, 0], A: [0, ab] }; P.D = [P.C[0] + n[0] * cd * (n[0] > 0 ? 1 : -1), P.C[1] + n[1] * cd * (n[0] > 0 ? 1 : -1)];
  const xs = Object.values(P).map(p => p[0]), ys = Object.values(P).map(p => p[1]), k = Math.min((W - 90) / (Math.max(...xs) - Math.min(...xs)), (H - 70) / (Math.max(...ys) - Math.min(...ys))), X = p => [W / 2 + (p[0] - (Math.max(...xs) + Math.min(...xs)) / 2) * k, H / 2 - (p[1] - (Math.max(...ys) + Math.min(...ys)) / 2) * k];
  const S = Object.fromEntries(Object.entries(P).map(([q, p]) => [q, X(p)])), f = p => `${a4n(p[0])} ${a4n(p[1])}`, G = [(S.A[0] + S.B[0] + S.C[0] + S.D[0]) / 4, (S.A[1] + S.B[1] + S.C[1] + S.D[1]) / 4];
  const mk = (V, p, q, z = 13) => { const a = [(S[p][0] - S[V][0]), (S[p][1] - S[V][1])], b = [(S[q][0] - S[V][0]), (S[q][1] - S[V][1])], la = Math.hypot(...a), lb = Math.hypot(...b); return `<path d="M${a4n(S[V][0] + a[0] / la * z)} ${a4n(S[V][1] + a[1] / la * z)} l${a4n(b[0] / lb * z)} ${a4n(b[1] / lb * z)} l${a4n(-a[0] / la * z)} ${a4n(-a[1] / la * z)}" fill="none" stroke="${PGC.ink}" stroke-width="2"/>`; };
  const lb = (p, q, t, col = PGC.ink) => { if (!t) return ''; const M = [(S[p][0] + S[q][0]) / 2, (S[p][1] + S[q][1]) / 2], d = [M[0] - G[0], M[1] - G[1]], L = Math.hypot(...d) || 1, off = p + q === 'AC' ? -18 : 24; return pgTx(M[0] + d[0] / L * off, M[1] + d[1] / L * off + 8, t, col); };
  let s = `<path d="M${f(S.A)} L${f(S.B)} L${f(S.C)} L${f(S.D)} Z" fill="${PGC.fill}" stroke="${PGC.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M${f(S.A)} L${f(S.C)}" stroke="${PGC.v}" stroke-width="2.6" stroke-dasharray="7 5"/>` + mk('B', 'A', 'C') + mk('C', 'A', 'D');
  ['A', 'B', 'C', 'D'].forEach(V => { const d = [S[V][0] - G[0], S[V][1] - G[1]], L = Math.hypot(...d) || 1; s += pgTx(S[V][0] + d[0] / L * 20, S[V][1] + d[1] / L * 20 + 7, V, '#3A2F6B', 'pg-nm'); });
  s += lb('A', 'B', lab.AB) + lb('B', 'C', lab.BC) + lb('C', 'D', lab.CD) + lb('A', 'D', lab.AD, PGC.c) + lb('A', 'C', lab.AC, PGC.v);
  return { s, S, W, H, svg: `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri" aria-hidden="true">${s}</svg>` }; }

/* ---------- question types ---------- */
/* every pg question body gets .pgq (bigger figures · picture left, choices in a column on the right) */
const pgK = (q, kind, sig, diff) => { const m0 = q.mount; return Object.assign(q, { __sig: `pg${kind} ${sig}`, __kind: 'pg' + kind, __diff: diff, __tier: 0, mount(bd, ctx) { bd.classList.add('pgq'); return m0.call(this, bd, ctx); } }); };
const pgNum = (kind, o) => pgK(Q.tgNum({ story: o.story, q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: kind + (o.sig || o.q + (o.story || '')) }), kind, o.sig || o.q + (o.story || ''), o.diff ?? 5);
const pgOpt = (kind, o) => { const opts = pgUniq(o.opts).slice(0, o.max || 3); return pgK(Q.tgOpt({ story: o.story, q: o.q, fig: o.fig, opts: opts.includes(String(o.right)) ? opts : [String(o.right), ...opts.slice(0, -1)], right: String(o.right), hint: o.hint, sig: kind + (o.sig || o.q + (o.story || '')) }), kind, o.sig || o.q + (o.story || ''), o.diff ?? 5); };
const pgTF = (text, ok, why, diff = 3) => pgK(Q.hTF({ text, ok, why }), 'tf', text, diff);
/* tap a side of the triangle: ask 'c' (hypotenuse) · 'leg' (either leg) · 'a' / 'b' */
Q.pgTap = ({ q, tri, ask, hint, sig, diff }) => pgK({ prompt: q, say: tgSay(q),
  mount(bd, ctx) { const fig = h('div', { class: 'm3-figbox tg-fig ia rvl pg-tap' }), ok = k => ask === 'leg' ? k !== 'c' : k === ask;
    const draw = (hl, bad) => { fig.innerHTML = pgTri({ ...tri, tap: true, hl: hl ? (ask === 'leg' && hl === 'both' ? ['a', 'b'] : [hl]) : [], bad, col: false }).svg;
      fig.querySelectorAll('.pg-hit').forEach(p => p.onclick = e => { e.stopPropagation(); if (fig.classList.contains('done')) return; const k = p.dataset.k, y = ok(k); if (y) { fig.classList.add('done'); draw(k); } else draw(null, k); ctx.check(y, hint); }); };
    fig.reveal = () => { fig.classList.add('done'); draw(ask === 'leg' ? 'both' : ask); }; fig.ansText = ask === 'c' ? 'ด้านตรงข้ามมุมฉาก' : 'ด้านประกอบมุมฉาก'; draw(); bd.append(h('div', { class: 'colstack' }, fig)); } }, 'tap', sig, diff);
const pgTap = (ask, diff, o = {}) => { const t = pgPick(PG_T.slice(0, 7)), nm = pgNames(), ori = o.ori || pgOri(), a = o.swap ? t[1] : t[0], b = o.swap ? t[0] : t[1];
  return Q.pgTap({ q: ask === 'c' ? 'แตะด้านตรงข้ามมุมฉาก' : 'แตะด้านประกอบมุมฉาก 1 ด้าน', tri: { a, b, names: nm, ...ori, auto: 300, pad: 46 }, ask,
    hint: ask === 'c' ? 'หามุมฉาก (มีเครื่องหมาย ∟) ก่อน ด้านตรงข้ามมุมฉากอยู่คนละฝั่งกับมุมนั้น' : 'ด้านประกอบมุมฉากคือด้านที่ชนกันเป็นมุมฉาก', sig: ask + nm.join('') + JSON.stringify(ori), diff }); };

/* ---------- distractors for a length found with Pythagoras ---------- */
const pgHypOpts = (a, b) => { const c2 = a * a + b * b; return [pgRt(c2), pgN(a + b), pgN(c2), pgRt(Math.abs(b * b - a * a))]; };
const pgLegOpts = (c, a) => { const b2 = c * c - a * a; return [pgRt(b2), pgRt(c * c + a * a), pgN(c - a), pgN(b2)]; };
const pgUnit = () => pgPick(['ซม.', 'ม.', 'หน่วย']);
const pgUL = u => ({ 'ซม.': 'เซนติเมตร', 'ม.': 'เมตร', 'หน่วย': 'หน่วย', 'นิ้ว': 'นิ้ว', 'กม.': 'กิโลเมตร', 'ฟุต': 'ฟุต' })[u] || u;

/* =========================================================
   games — ① … ⑫ (each call gives new numbers; the order is easy → hard by __diff)
   ========================================================= */
/* ① รู้จักสามเหลี่ยมมุมฉาก */
const pgG1 = () => { const nm = pgNames(), [P, Q2, R] = nm, t = pgPick(PG_T.slice(0, 6)), k = pgPick([1, 2]), A1 = pgR(25, 65), nm2 = pgNames(), nm3 = pgNames(), A2 = pgR(20, 70), m = pgPick([2, 4, 5]);
  const ang3 = [[90, A1, 90 - A1], [80, 50, 50], [100, 40, 40], [70, 60, 50], [95, 45, 40]], angOpts = [ang3[0], ...shuffle(ang3.slice(1)).slice(0, 2)].map(x => `${x[0]}°, ${x[1]}°, ${x[2]}°`);
  return [
    pgTap('c', 1, { ori: pgPick([{ rot: 0 }, { rot: 0, flip: 1 }]) }), pgTap('c', 2, { ori: pgPick([{ rot: 90 }, { rot: 180 }, { rot: 270, flip: 1 }]) }), pgTap('c', 4, { ori: pgPick([{ rot: 28 }, { rot: 152 }, { rot: -24, flip: 1 }]) }),
    pgTap('leg', 2), pgTap('leg', 3, { swap: true }),
    pgOpt('nm', { q: `สามเหลี่ยม ${P}${Q2}${R} มีมุม ${Q2} เป็นมุมฉาก ด้านตรงข้ามมุมฉากคือด้านใด`, opts: [[P, R].sort().join(''), [P, Q2].sort().join(''), [Q2, R].sort().join('')], right: [P, R].sort().join(''), hint: `ด้านตรงข้ามมุมฉากไม่มีจุด ${Q2} อยู่ในชื่อ`, sig: P + Q2 + R, diff: 3 }),
    pgOpt('nm2', { q: 'จากรูป ด้านประกอบมุมฉากคือด้านคู่ใด', fig: pgFig(t[0], t[1], null, { names: nm2, rot: pgPick([28, 152, 205]) }), opts: [`${pgSN(nm2, 'a')} และ ${pgSN(nm2, 'b')}`, `${pgSN(nm2, 'c')} และ ${pgSN(nm2, 'a')}`, `${pgSN(nm2, 'c')} และ ${pgSN(nm2, 'b')}`], right: `${pgSN(nm2, 'a')} และ ${pgSN(nm2, 'b')}`, hint: 'ด้านประกอบมุมฉากทั้งสองด้านมีจุดยอดของมุมฉากอยู่ด้วย', sig: nm2.join(''), diff: 4 }),
    pgOpt('long', { q: `สามเหลี่ยมมุมฉากรูปหนึ่งมีด้านยาว ${shuffle(t.map(x => x * k)).join(', ')} เซนติเมตร ด้านตรงข้ามมุมฉากยาวเท่าใด`, opts: [...t].reverse().map(x => `${x * k} ซม.`), right: `${t[2] * k} ซม.`, hint: 'ด้านตรงข้ามมุมฉากเป็นด้านที่ยาวที่สุด', sig: t.join() + k, diff: 3 }),
    pgOpt('isRt', { q: 'สามเหลี่ยมที่มีขนาดของมุมทั้งสามต่อไปนี้ รูปใดเป็นสามเหลี่ยมมุมฉาก', opts: angOpts, right: angOpts[0], hint: 'สามเหลี่ยมมุมฉากต้องมีมุมหนึ่งเท่ากับ 90°', sig: angOpts.join(), diff: 3 }),
    pgNum('ang', { q: `สามเหลี่ยมมุมฉากมีมุมแหลมมุมหนึ่งขนาด ${A2}° มุมแหลมอีกมุมมีขนาดกี่องศา`, a: 90 - A2, unit: 'องศา', hint: 'มุมทั้งสามรวมกันได้ 180° และมุมฉากใช้ไปแล้ว 90°', sig: A2, diff: 5 }),
    pgTF('ด้านตรงข้ามมุมฉากเป็นด้านที่ยาวที่สุดของสามเหลี่ยมมุมฉาก', true, 'ด้านตรงข้ามมุมฉากอยู่ตรงข้ามมุมที่ใหญ่ที่สุด (90°)', 2),
    pgTF('สามเหลี่ยมรูปหนึ่งมีมุมฉากได้ 2 มุม', false, '90° + 90° = 180° แล้ว ไม่เหลือมุมสำหรับมุมที่สาม', 5),
    pgOpt('nm3', { q: `สามเหลี่ยม ${nm3[0]}${nm3[1]}${nm3[2]} มีมุม ${nm3[0]} เป็นมุมฉาก ด้าน ${[nm3[1], nm3[2]].sort().join('')} เรียกว่าอะไร`, opts: ['ด้านตรงข้ามมุมฉาก', 'ด้านประกอบมุมฉาก', 'ส่วนสูง'], right: 'ด้านตรงข้ามมุมฉาก', hint: `ด้าน ${[nm3[1], nm3[2]].sort().join('')} ไม่มีจุด ${nm3[0]} อยู่ในชื่อ`, sig: nm3.join(''), diff: 5 }),
    pgNum('ang2', { q: `สามเหลี่ยม ABC มีมุม B เป็นมุมฉาก และมุม A มีขนาดเป็น ${m} เท่าของมุม C มุม C มีขนาดกี่องศา`, a: 90 / (m + 1), unit: 'องศา', hint: `มุม A + มุม C = 90° และมุม A = ${m} × มุม C`, sig: m, diff: 8 })
  ]; };

/* ② พื้นที่สี่เหลี่ยมจัตุรัสบนด้าน */
const pgSqFig = (t, sqLab, o = {}) => pgTri({ a: t[1], b: t[0], sq: o.sq || true, sqLab, auto: 330, pad: 34, rot: o.rot || 0, flip: o.flip, grid: o.grid, lab: o.lab }).svg;
const pgG2 = () => { const s1 = pgR(6, 13), s2 = pgPick([64, 81, 121, 144, 169]), t = pgPick(PG_T.slice(0, 6)), t2 = pgPick(PG_T.slice(2, 9)), t3 = pgPick(PG_T.slice(0, 5)), t4 = pgPick(PG_T.slice(1, 7)), dd = pgPick([1.5, 2.5, 1.2, 0.8]);
  const S = [t3[0] ** 2, t3[1] ** 2, t3[2] ** 2], bads = [[S[0], S[1], S[2] - 5], [S[0], S[1], S[0] + S[1] + S[0]], [S[0], S[2], S[1] + S[2]]], sets = [S, ...bads.slice(0, 2)].map(x => x.join(', '));
  return [
    pgNum('sqA', { q: `รูปสี่เหลี่ยมจัตุรัสยาวด้านละ ${s1} เซนติเมตร มีพื้นที่กี่ตารางเซนติเมตร`, a: s1 * s1, unit: 'ตร.ซม.', hint: 'พื้นที่สี่เหลี่ยมจัตุรัส = ด้าน × ด้าน', sig: s1, diff: 1 }),
    pgNum('sqS', { q: `รูปสี่เหลี่ยมจัตุรัสมีพื้นที่ ${s2} ตารางเซนติเมตร ยาวด้านละกี่เซนติเมตร`, a: Math.sqrt(s2), unit: 'ซม.', hint: 'หาจำนวนที่คูณตัวเองแล้วได้พื้นที่นั้น', sig: s2, diff: 2 }),
    pgNum('sqD', { q: `รูปสี่เหลี่ยมจัตุรัสยาวด้านละ ${dd} เมตร มีพื้นที่กี่ตารางเมตร`, a: Math.round(dd * dd * 100) / 100, unit: 'ตร.ม.', hint: `${dd} × ${dd}`, sig: dd, diff: 3 }),
    pgNum('sqC', { q: 'จากรูป สี่เหลี่ยมจัตุรัสบนด้านตรงข้ามมุมฉากมีพื้นที่กี่ตารางหน่วย', fig: pgSqFig(t, { a: t[1] ** 2, b: t[0] ** 2, c: '?' }), a: t[2] ** 2, unit: 'ตร.หน่วย', hint: 'พื้นที่บนด้านตรงข้ามมุมฉาก = ผลบวกพื้นที่บนด้านประกอบมุมฉาก', sig: t.join(), diff: 3 }),
    pgNum('sqL', { q: 'จากรูป สี่เหลี่ยมจัตุรัสที่ยังไม่รู้มีพื้นที่กี่ตารางหน่วย', fig: pgSqFig(t2, { a: '?', b: t2[0] ** 2, c: t2[2] ** 2 }, { rot: pgPick([0, 180]), flip: pgPick([0, 1]) }), a: t2[1] ** 2, unit: 'ตร.หน่วย', hint: 'รูปใหญ่สุด − รูปที่รู้', sig: t2.join(), diff: 5 }),
    pgOpt('sqSet', { q: 'พื้นที่ของสี่เหลี่ยมจัตุรัสบนด้านทั้งสามชุดใด เป็นของสามเหลี่ยมมุมฉาก', opts: sets, right: sets[0], hint: 'สองรูปเล็กรวมกันต้องเท่ากับรูปใหญ่พอดี', sig: sets.join('|'), diff: 4 }),
    pgNum('sqSide', { q: `สี่เหลี่ยมจัตุรัสบนด้านประกอบมุมฉากทั้งสองมีพื้นที่ ${t4[0] ** 2} และ ${t4[1] ** 2} ตารางเซนติเมตร ด้านตรงข้ามมุมฉากยาวกี่เซนติเมตร`, a: t4[2], unit: 'ซม.', hint: 'รวมพื้นที่ก่อน แล้วหาความยาวด้านของสี่เหลี่ยมจัตุรัสนั้น', sig: t4.join(), diff: 6 }),
    pgTF('สี่เหลี่ยมจัตุรัสบนด้านตรงข้ามมุมฉากมีพื้นที่มากที่สุด', true, 'ด้านตรงข้ามมุมฉากยาวที่สุด สี่เหลี่ยมบนด้านนี้จึงใหญ่ที่สุด', 2),
    pgTF(`สี่เหลี่ยมจัตุรัสยาวด้านละ ${s1} ซม. มีพื้นที่ ${s1 * 2} ตร.ซม.`, false, `พื้นที่ = ${s1} × ${s1} ไม่ใช่ ${s1} × 2`, 3),
    pgNum('sqLen', { q: 'จากรูป สี่เหลี่ยมจัตุรัสบนด้านที่ยังไม่รู้มีพื้นที่กี่ตารางหน่วย', fig: pgSqFig(t4, { c: t4[2] ** 2, b: '?' }, { lab: { a: String(t4[1]) }, sq: ['b', 'c'] }), a: t4[0] ** 2, unit: 'ตร.หน่วย', hint: `ด้านยาว ${t4[1]} มีสี่เหลี่ยมพื้นที่ ${t4[1]} × ${t4[1]}`, sig: 'len' + t4.join(), diff: 7 }),
    pgNum('sqPer', { q: `สี่เหลี่ยมจัตุรัสบนด้านประกอบมุมฉากมีพื้นที่ ${t2[0] ** 2} และ ${t2[1] ** 2} ตารางเซนติเมตร สี่เหลี่ยมจัตุรัสบนด้านตรงข้ามมุมฉากยาวรอบรูปกี่เซนติเมตร`, a: t2[2] * 4, unit: 'ซม.', hint: 'หาพื้นที่ → ความยาวด้าน → ยาวรอบรูป = 4 × ด้าน', sig: 'per' + t2.join(), diff: 8 })
  ]; };

/* ③ ทฤษฎีบทพีทาโกรัส */
const pgRelOpts = (nm, form = 0) => { const c = pgSN(nm, 'c'), a = pgSN(nm, 'a'), b = pgSN(nm, 'b'), s = x => x + '²';
  return form ? [`${s(a)} = ${s(c)} − ${s(b)}`, `${s(a)} = ${s(b)} − ${s(c)}`, `${s(a)} = ${s(c)} + ${s(b)}`] : [`${s(c)} = ${s(a)} + ${s(b)}`, `${s(a)} = ${s(c)} + ${s(b)}`, `${s(b)} = ${s(a)} + ${s(c)}`]; };
const pgG3 = () => { const nm = pgNames(), nm2 = pgNames(), t = pgPick(PG_T.slice(0, 7)), t2 = pgPick(PG_T.slice(2, 10)), n = pgR(4, 9), lt = shuffle(['x', 'y', 'z']), ori = pgOri(), t3 = pgPick(PG_T.slice(0, 5));
  const rel = pgRelOpts(nm), rel2 = pgRelOpts(nm2, 1), L3 = [`${lt[2]}² = ${lt[0]}² + ${lt[1]}²`, `${lt[0]}² = ${lt[1]}² + ${lt[2]}²`, `${lt[1]}² = ${lt[0]}² + ${lt[2]}²`];
  return [
    pgOpt('pow', { q: `${n}² หมายถึงข้อใด`, opts: [`${n} × ${n} = ${n * n}`, `${n} × 2 = ${n * 2}`, `${n} + ${n} = ${n * 2}`], right: `${n} × ${n} = ${n * n}`, hint: 'ยกกำลังสอง = คูณตัวเอง 2 ตัว', sig: n, diff: 1 }),
    pgOpt('rel', { q: 'จากรูป ข้อใดถูกต้อง', fig: pgFig(t[0], t[1], null, { names: nm, ...ori }), opts: rel, right: rel[0], hint: 'หาด้านตรงข้ามมุมฉากก่อน ด้านนั้นอยู่ข้างเดียวของ = ', sig: nm.join('') + JSON.stringify(ori), diff: 2 }),
    pgOpt('relL', { q: 'จากรูป ข้อใดถูกต้อง', fig: pgFig(t3[0], t3[1], { a: lt[0], b: lt[1], c: lt[2] }, pgOri()), opts: L3, right: L3[0], hint: `${lt[2]} อยู่ตรงข้ามมุมฉาก`, sig: lt.join(''), diff: 3 }),
    pgOpt('relSub', { q: 'จากรูป ข้อใดถูกต้อง', fig: pgFig(t[1], t[0], null, { names: nm2, ...pgOri() }), opts: rel2, right: rel2[0], hint: 'ย้ายข้าง: ด้านประกอบมุมฉาก² = ด้านตรงข้ามมุมฉาก² − อีกด้าน²', sig: nm2.join(''), diff: 5 }),
    pgNum('c2', { q: `สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว ${t2[0]} และ ${t2[1]} หน่วย ถ้าด้านตรงข้ามมุมฉากยาว c หน่วย แล้ว c² เท่ากับเท่าใด`, a: t2[2] ** 2, hint: `c² = ${t2[0]}² + ${t2[1]}²`, sig: t2.join(), diff: 4 }),
    pgOpt('chk', { q: `สามเหลี่ยมมุมฉากมีด้านยาว ${t[0]}, ${t[1]} และ ${t[2]} หน่วย ข้อใดแสดงทฤษฎีบทพีทาโกรัสได้ถูกต้อง`, opts: [`${t[0]}² + ${t[1]}² = ${t[2]}²`, `${t[0]} + ${t[1]} = ${t[2]}`, `${t[2]}² + ${t[0]}² = ${t[1]}²`], right: `${t[0]}² + ${t[1]}² = ${t[2]}²`, hint: 'ด้านที่ยาวที่สุดยกกำลังสองอยู่ข้างเดียว', sig: 'chk' + t.join(), diff: 3 }),
    pgTF('ทฤษฎีบทพีทาโกรัสใช้ได้กับรูปสามเหลี่ยมทุกรูป', false, 'ใช้ได้กับรูปสามเหลี่ยมมุมฉากเท่านั้น', 3),
    pgTF(`(${t[0]} + ${t[1]})² = ${t[0]}² + ${t[1]}²`, false, `(${t[0]} + ${t[1]})² = ${(t[0] + t[1]) ** 2} แต่ ${t[0]}² + ${t[1]}² = ${t[2] ** 2}`, 6),
    pgOpt('why', { q: 'ข้อใดอธิบายได้ว่าทำไมด้านตรงข้ามมุมฉากจึงยาวที่สุด', opts: ['c² = a² + b² จึงมากกว่าทั้ง a² และ b²', 'เพราะวาดไว้ด้านล่างของรูปเสมอ', 'เพราะเป็นด้านที่ตั้งตรง'], right: 'c² = a² + b² จึงมากกว่าทั้ง a² และ b²', hint: 'ดูจากสูตร: c² ได้จากการรวมสองอย่างที่เป็นบวก', sig: 'why', diff: 4 }),
    pgNum('c2d', { q: 'สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว 0.6 และ 0.8 เมตร ถ้าด้านตรงข้ามมุมฉากยาว c เมตร แล้ว c² เท่ากับเท่าใด', a: 1, hint: '0.6² = 0.36 และ 0.8² = 0.64', sig: 'd', diff: 6 }),
    pgOpt('relT', { q: `สามเหลี่ยม ${nm[0]}${nm[1]}${nm[2]} มีมุม ${nm[1]} เป็นมุมฉาก ข้อใดถูกต้อง`, opts: (() => { const A = [nm[0], nm[1]].sort().join(''), B = [nm[1], nm[2]].sort().join(''), C = [nm[0], nm[2]].sort().join(''); return [`${C}² = ${A}² + ${B}²`, `${A}² = ${B}² + ${C}²`, `${B}² = ${A}² + ${C}²`]; })(), right: (() => { const A = [nm[0], nm[1]].sort().join(''), B = [nm[1], nm[2]].sort().join(''), C = [nm[0], nm[2]].sort().join(''); return `${C}² = ${A}² + ${B}²`; })(), hint: `ด้านตรงข้ามมุมฉากคือด้านที่ไม่มี ${nm[1]}`, sig: 'T' + nm.join(''), diff: 6 })
  ]; };

/* ④ หาความยาวด้านตรงข้ามมุมฉาก */
const PG_RT2 = [[1, 2], [2, 3], [4, 5], [3, 5], [2, 4], [5, 6], [1, 3], [3, 7]];
const pgG4 = () => { const T = PG_T, u = pgUnit(), p = pgPick, d1 = p([[0.3, 0.4, 0.5], [0.6, 0.8, 1], [0.9, 1.2, 1.5], [1.2, 1.6, 2], [1.5, 2, 2.5]]), r = p(PG_RT2), r2 = p(PG_RT2.filter(x => x !== r)), lo = Math.floor(Math.sqrt(r2[0] ** 2 + r2[1] ** 2)), t9 = p(T.slice(5, 12)), mt = p([[6, 8], [5, 12], [9, 12]]);
  const hyp = (t, diff, o = {}) => pgNum('hyp', { q: 'จากรูป ด้านที่ยังไม่รู้ยาวเท่าใด', fig: pgFig(t[0], t[1], { a: String(t[0]), b: String(t[1]), c: '?' }), a: t[2], unit: o.u || u, hint: `c² = ${t[0]}² + ${t[1]}² แล้วหาจำนวนที่ยกกำลังสองได้ผลรวมนั้น`, sig: t.join(), diff });
  const ro = pgHypOpts(r[0], r[1]);
  return [
    hyp(T[0], 1), hyp(p(T.slice(1, 3)), 2), hyp(p(T.slice(3, 5)), 3), hyp(p(T.slice(5, 8)), 4),
    pgNum('hypT', { q: `สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว ${t9[0]} และ ${t9[1]} ${pgUL(u)} ด้านตรงข้ามมุมฉากยาวกี่${pgUL(u)}`, a: t9[2], unit: u, hint: `${t9[0]}² + ${t9[1]}² = ${t9[0] ** 2} + ${t9[1] ** 2}`, sig: t9.join(), diff: 5 }),
    pgNum('hypD', { q: 'จากรูป ด้านที่ยังไม่รู้ยาวกี่เมตร', fig: pgFig(d1[0], d1[1], { a: String(d1[0]), b: String(d1[1]), c: '?' }), a: d1[2], unit: 'ม.', hint: `${d1[0]}² = ${pgN(d1[0] ** 2)} และ ${d1[1]}² = ${pgN(d1[1] ** 2)}`, sig: d1.join(), diff: 6 }),
    pgOpt('hypR', { q: 'จากรูป x ยาวเท่าใด', fig: pgFig(r[0], r[1], { a: String(r[0]), b: String(r[1]), c: 'x' }), opts: ro, right: ro[0], hint: `x² = ${r[0] ** 2} + ${r[1] ** 2} ซึ่งไม่ใช่กำลังสองของจำนวนเต็ม จึงเขียนในรูปรากที่สอง`, sig: r.join(), diff: 6 }),
    pgOpt('btw', { q: `สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉาก ${r2[0]} และ ${r2[1]} หน่วย ด้านตรงข้ามมุมฉากยาวอยู่ระหว่างจำนวนเต็มคู่ใด`, opts: [`${lo} กับ ${lo + 1}`, `${lo - 1} กับ ${lo}`, `${lo + 1} กับ ${lo + 2}`], right: `${lo} กับ ${lo + 1}`, hint: `c² = ${r2[0] ** 2 + r2[1] ** 2} อยู่ระหว่าง ${lo}² กับ ${lo + 1}²`, sig: r2.join(), diff: 7 }),
    pgOpt('mist', { q: `ด้านประกอบมุมฉากยาว ${mt[0]} และ ${mt[1]} ซม. นักเรียนคนหนึ่งตอบว่าด้านตรงข้ามมุมฉากยาว ${mt[0] + mt[1]} ซม. ผิดเพราะอะไร`, opts: ['บวกความยาวโดยไม่ได้ยกกำลังสอง', 'ลืมหารากที่สอง', 'คูณความยาวสองด้าน'], right: 'บวกความยาวโดยไม่ได้ยกกำลังสอง', hint: 'ทฤษฎีบทพูดถึงกำลังสองของความยาว', sig: 'm1' + mt.join(), diff: 4 }),
    pgOpt('mist2', { q: `ด้านประกอบมุมฉากยาว ${mt[0]} และ ${mt[1]} ซม. นักเรียนคนหนึ่งตอบว่าด้านตรงข้ามมุมฉากยาว ${mt[0] ** 2 + mt[1] ** 2} ซม. ผิดเพราะอะไร`, opts: ['ได้ c² แล้วแต่ยังไม่ได้หา c', 'บวกความยาวโดยไม่ได้ยกกำลังสอง', 'ควรลบแทนการบวก'], right: 'ได้ c² แล้วแต่ยังไม่ได้หา c', hint: `${mt[0] ** 2 + mt[1] ** 2} คือค่าของ c²`, sig: 'm2' + mt.join(), diff: 5 })
  ]; };

/* ⑤ หาความยาวด้านประกอบมุมฉาก */
const PG_RL = [[3, 1], [4, 1], [4, 3], [6, 5], [5, 2], [7, 3], [4, 2], [6, 4]];
const pgG5 = () => { const T = PG_T, u = pgUnit(), p = pgPick, d1 = p([[0.7, 2.4, 2.5], [0.5, 1.2, 1.3], [0.3, 0.4, 0.5], [0.9, 1.2, 1.5]]), r = p(PG_RL), t9 = p(T.slice(5, 12)), t5 = p(T.slice(2, 8));
  const leg = (t, diff, sw) => pgNum('leg', { q: 'จากรูป ด้านที่ยังไม่รู้ยาวเท่าใด', fig: pgFig(sw ? t[1] : t[0], sw ? t[0] : t[1], sw ? { a: '?', b: String(t[0]), c: String(t[2]) } : { a: String(t[0]), b: '?', c: String(t[2]) }), a: t[1], unit: u, hint: `ด้านประกอบมุมฉาก² = ${t[2]}² − ${t[0]}²`, sig: t.join() + sw, diff });
  const ro = pgLegOpts(r[0], r[1]);
  return [
    leg(T[0], 1), leg(p(T.slice(1, 3)), 2, 1), leg(p(T.slice(3, 5)), 3), leg(p(T.slice(5, 9)), 4, 1),
    pgOpt('sense', { q: 'ด้านประกอบมุมฉากที่หาได้ ต้องยาวอย่างไรเมื่อเทียบกับด้านตรงข้ามมุมฉาก', opts: ['สั้นกว่า', 'ยาวกว่า', 'ยาวเท่ากัน'], right: 'สั้นกว่า', hint: 'ด้านตรงข้ามมุมฉากยาวที่สุดเสมอ', sig: 'sense', diff: 2 }),
    pgOpt('how', { q: `สามเหลี่ยมมุมฉากมีด้านตรงข้ามมุมฉาก c = ${t5[2]} และด้านประกอบมุมฉาก a = ${t5[0]} ข้อใดหาค่า b ได้ถูกต้อง`, opts: [`b² = ${t5[2]}² − ${t5[0]}²`, `b² = ${t5[2]}² + ${t5[0]}²`, `b² = ${t5[0]}² − ${t5[2]}²`], right: `b² = ${t5[2]}² − ${t5[0]}²`, hint: 'ย้าย a² ไปลบออกจาก c²', sig: t5.join(), diff: 3 }),
    pgNum('legT', { q: `สามเหลี่ยมมุมฉากมีด้านตรงข้ามมุมฉากยาว ${t9[2]} ${pgUL(u)} และด้านประกอบมุมฉากด้านหนึ่งยาว ${t9[0]} ${pgUL(u)} ด้านประกอบมุมฉากอีกด้านยาวกี่${pgUL(u)}`, a: t9[1], unit: u, hint: `${t9[2]}² − ${t9[0]}² = ${t9[2] ** 2} − ${t9[0] ** 2}`, sig: t9.join(), diff: 5 }),
    pgNum('legD', { q: 'จากรูป ด้านที่ยังไม่รู้ยาวกี่เมตร', fig: pgFig(d1[0], d1[1], { a: String(d1[0]), b: '?', c: String(d1[2]) }), a: d1[1], unit: 'ม.', hint: `${d1[2]}² − ${d1[0]}² = ${pgN(d1[2] ** 2)} − ${pgN(d1[0] ** 2)}`, sig: d1.join(), diff: 6 }),
    pgOpt('legR', { q: 'จากรูป x ยาวเท่าใด', fig: pgFig(r[1], Math.sqrt(r[0] ** 2 - r[1] ** 2), { a: String(r[1]), b: 'x', c: String(r[0]) }), opts: ro, right: ro[0], hint: `x² = ${r[0] ** 2} − ${r[1] ** 2}`, sig: r.join(), diff: 6 }),
    pgOpt('mist', { q: `ด้านตรงข้ามมุมฉากยาว ${t5[2]} และด้านประกอบมุมฉากยาว ${t5[0]} หน่วย นักเรียนคนหนึ่งตอบว่าอีกด้านยาว ${pgRt(t5[2] ** 2 + t5[0] ** 2)} หน่วย ผิดเพราะอะไร`, opts: ['ต้องลบกำลังสอง ไม่ใช่บวก', 'ลืมหารากที่สอง', 'ต้องลบความยาวตรง ๆ'], right: 'ต้องลบกำลังสอง ไม่ใช่บวก', hint: 'ด้านประกอบมุมฉากต้องสั้นกว่าด้านตรงข้ามมุมฉาก แต่คำตอบนี้ยาวกว่า', sig: 'm' + t5.join(), diff: 5 })
  ]; };

/* ⑥ โจทย์ที่มีตัวแปร */
const pgG6 = () => { const p = pgPick, t = p(PG_T.slice(0, 4)), t2 = p(PG_T.slice(2, 8)), k = pgR(3, 8), k2 = pgR(2, 3), e = pgR(3, 8), m = p([[1, 2, 'x', '2x'], [1, 3, 'x', '3x']]), xm = pgR(2, 5);
  const sub = p([[1, 5, 3, 4], [2, 10, 6, 8], [7, 13, 5, 12], [7, 17, 8, 15], [17, 25, 7, 24]]) /* legs x, x + d, hyp c: x */, ex = p([[2, 15, 17, 4], [2, 12, 20, 8], [3, 8, 10, 2], [2, 7, 25, 12]]) /* legs kx, b, hyp c → x */;
  const nb = [sub[2] - 1, sub[2] + 1, sub[2] + 2].filter(v => v > 0);
  return [
    pgOpt('xx', { q: '(3x)² เท่ากับข้อใด', opts: ['9x²', '3x²', '6x'], right: '9x²', hint: '(3x)² = 3x × 3x', sig: '3x', diff: 1 }),
    pgNum('x1', { q: 'จากรูป หาค่า x', fig: pgFig(t[0], t[1], { a: String(t[0]), b: String(t[1]), c: 'x' }), a: t[2], hint: `x² = ${t[0]}² + ${t[1]}²`, sig: t.join(), diff: 2 }),
    pgNum('x2', { q: 'จากรูป หาค่า x', fig: pgFig(t2[0], t2[1], { a: String(t2[0]), b: 'x', c: String(t2[2]) }), a: t2[1], hint: `x² = ${t2[2]}² − ${t2[0]}²`, sig: t2.join(), diff: 3 }),
    pgOpt('setup', { q: `จากรูป สมการใดใช้หาค่า x ได้ถูกต้อง`, fig: pgFig(3, 4, { a: '3x', b: '4x', c: String(5 * k) }), opts: [`(3x)² + (4x)² = ${5 * k}²`, `3x² + 4x² = ${5 * k}²`, `3x + 4x = ${5 * k}`], right: `(3x)² + (4x)² = ${5 * k}²`, hint: 'ยกกำลังสองทั้งด้าน 3x ไม่ใช่เฉพาะ x', sig: 's' + k, diff: 4 }),
    pgNum('kx', { q: 'จากรูป หาค่า x', fig: pgFig(3, 4, { a: '3x', b: '4x', c: String(5 * k) }), a: k, hint: `9x² + 16x² = 25x² = ${25 * k * k}`, sig: 'k' + k, diff: 5 }),
    pgNum('kx2', { q: 'จากรูป หาค่า x', fig: pgFig(5, 12, { a: '5x', b: '12x', c: String(13 * k2) }), a: k2, hint: `25x² + 144x² = 169x²`, sig: 'k2' + k2, diff: 6 }),
    pgNum('iso', { q: `สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว x เท่ากันทั้งสองด้าน และด้านตรงข้ามมุมฉากยาว √${2 * e * e} หน่วย หาค่า x`, fig: pgFig(1, 1, { a: 'x', b: 'x', c: `√${2 * e * e}` }), a: e, hint: `x² + x² = 2x² = ${2 * e * e}`, sig: 'e' + e, diff: 6 }),
    pgNum('x2x', { q: 'จากรูป หาค่า x', fig: pgFig(m[0], m[1], { a: m[2], b: m[3], c: `√${(1 + m[1] ** 2) * xm * xm}` }), a: xm, hint: `x² + ${m[3]}² = ${1 + m[1] ** 2}x²`, sig: m[3] + xm, diff: 7 }),
    pgNum('kxb', { q: 'จากรูป หาค่า x', fig: pgFig(ex[0] * ex[3], ex[1], { a: `${ex[0]}x`, b: String(ex[1]), c: String(ex[2]) }), a: ex[3], hint: `(${ex[0]}x)² = ${ex[2]}² − ${ex[1]}²`, sig: ex.join(), diff: 7 }),
    pgOpt('sub', { q: `สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว x และ x + ${sub[0]} หน่วย ด้านตรงข้ามมุมฉากยาว ${sub[1]} หน่วย ลองแทนค่า x มีค่าเท่าใด`, fig: pgFig(sub[2], sub[3], { a: 'x', b: `x + ${sub[0]}`, c: String(sub[1]) }), opts: [String(sub[2]), ...nb.map(String)], right: String(sub[2]), hint: `แทนค่า x แล้วดูว่า x² + (x + ${sub[0]})² = ${sub[1] ** 2} หรือไม่`, sig: sub.join(), diff: 8 })
  ]; };

/* ⑦ บทกลับ + ชนิดของสามเหลี่ยม */
const PG_AC = [[5, 6, 7], [6, 7, 9], [4, 5, 6], [7, 8, 10], [8, 9, 12], [5, 5, 7]] /* มุมแหลม */, PG_OB = [[4, 5, 8], [3, 5, 7], [5, 7, 10], [6, 8, 12], [2, 3, 4], [4, 6, 9]] /* มุมป้าน */;
const PG_CLS = ['สามเหลี่ยมมุมฉาก', 'สามเหลี่ยมมุมแหลม', 'สามเหลี่ยมมุมป้าน'];
const pgCls = s => { const [a, b, c] = [...s].sort((x, y) => x - y), L = Math.round(c * c * 100), R = Math.round((a * a + b * b) * 100); return L === R ? 0 : L < R ? 1 : 2; };
const pgG7 = () => { const p = pgPick, rt = p(PG_T.slice(0, 8)), ac = p(PG_AC), ob = p(PG_OB), dc = p([[0.9, 1.2, 1.5], [0.6, 0.8, 1], [1.5, 2, 2.5]]), t = p(PG_T.slice(0, 6)), t2 = p(PG_T.slice(2, 9)), nm = ['A', 'B', 'C'];
  const cls = (s, diff, fig) => { const sh = shuffle(s); return pgOpt('cls', { q: fig ? 'จากรูป เป็นสามเหลี่ยมชนิดใด' : `สามเหลี่ยมที่มีด้านยาว ${sh.join(', ')} หน่วย เป็นสามเหลี่ยมชนิดใด`, fig: fig ? pgTri3(s[0], s[1], s[2], { lab: { a: String(s[0]), b: String(s[1]), c: String(s[2]) }, rot: p([0, 180, 20]), W: 380, H: 240 }).svg : null, opts: PG_CLS, right: PG_CLS[pgCls(s)], hint: `เทียบ ${Math.max(...s)}² กับผลบวกกำลังสองของอีกสองด้าน`, sig: sh.join() + (fig ? 'f' : ''), diff }); };
  const near = [rt[0], rt[1], rt[2] + 1], near2 = [rt[0] + 1, rt[1], rt[2]], sets = [rt, near, near2].map(x => x.join(', '));
  const rtAt = (() => { const s = shuffle(t); return { s, q: `สามเหลี่ยม ABC มี BC = ${s[0]}, CA = ${s[1]} และ AB = ${s[2]} หน่วย มุมใดเป็นมุมฉาก`, right: `มุม ${nm[s.indexOf(t[2])]}` }; })();
  return [
    pgTF('ถ้าด้านที่ยาวที่สุดยกกำลังสอง เท่ากับผลบวกกำลังสองของอีกสองด้าน สามเหลี่ยมนั้นเป็นสามเหลี่ยมมุมฉาก', true, 'นี่คือบทกลับของทฤษฎีบทพีทาโกรัส', 2),
    pgOpt('first', { q: `จะตรวจว่าด้าน ${t2[2]}, ${t2[0]}, ${t2[1]} เป็นสามเหลี่ยมมุมฉากหรือไม่ ต้องเทียบข้อใด`, opts: [`${t2[0]}² + ${t2[1]}² กับ ${t2[2]}²`, `${t2[2]}² + ${t2[0]}² กับ ${t2[1]}²`, `${t2[2]}² + ${t2[1]}² กับ ${t2[0]}²`], right: `${t2[0]}² + ${t2[1]}² กับ ${t2[2]}²`, hint: 'ด้านที่ยาวที่สุดอยู่ข้างเดียว', sig: t2.join(), diff: 3 }),
    cls(rt, 3), cls(ac, 5), cls(ob, 5), cls(p([...PG_AC, ...PG_OB].filter(x => x !== ac && x !== ob)), 6, 1), cls(dc, 7),
    pgOpt('which', { q: 'ความยาวด้านชุดใดประกอบเป็นสามเหลี่ยมมุมฉาก', opts: sets, right: sets[0], hint: 'ด้านยาวที่สุดยกกำลังสอง ต้องเท่ากับผลบวกกำลังสองของอีกสองด้านพอดี', sig: sets.join('|'), diff: 4 }),
    pgOpt('rtAt', { q: rtAt.q, opts: ['มุม A', 'มุม B', 'มุม C'], right: rtAt.right, hint: 'มุมฉากอยู่ตรงข้ามด้านที่ยาวที่สุด', sig: rtAt.s.join(), diff: 7 }),
    pgOpt('kind', { q: 'ถ้า c เป็นด้านที่ยาวที่สุด และ c² > a² + b² มุมที่อยู่ตรงข้ามด้าน c เป็นมุมชนิดใด', opts: ['มุมป้าน', 'มุมแหลม', 'มุมฉาก'], right: 'มุมป้าน', hint: 'ด้าน c ยาวเกินกว่ากรณีมุมฉาก มุมจึงต้องกางออกมากกว่า 90°', sig: 'k', diff: 5 }),
    pgNum('make', { q: `สามเหลี่ยมมีด้านยาว ${t[0] * 3} และ ${t[1] * 3} หน่วย ด้านที่สามต้องยาวกี่หน่วย จึงเป็นสามเหลี่ยมมุมฉากที่มีด้านที่สามยาวที่สุด`, a: t[2] * 3, hint: 'ด้านที่สามคือด้านตรงข้ามมุมฉาก', sig: t.join(), diff: 6 })
  ]; };

/* ⑧ ชุดจำนวนพีทาโกรัส */
const PG_BASE = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
const pgG8 = () => { const p = pgPick, b = p(PG_BASE.slice(0, 3)), k = pgR(2, 5), b2 = p(PG_BASE), k2 = pgR(3, 9), b3 = p(PG_BASE.slice(0, 3)), k3 = pgR(4, 8), b4 = p(PG_BASE.slice(0, 2)), k4 = pgR(2, 6), b5 = p(PG_BASE.slice(1, 4));
  const non = [[2, 3, 4], [4, 6, 8], [5, 10, 15], [6, 7, 9], [10, 12, 14], [3, 5, 7]], sets = [b2, ...shuffle(non).slice(0, 2)].map(x => `(${x.join(', ')})`);
  return [
    pgOpt('isT', { q: 'ชุดใดเป็นชุดจำนวนพีทาโกรัส', opts: sets, right: sets[0], hint: 'ลองยกกำลังสองสองจำนวนแรกแล้วรวม เทียบกับจำนวนมากสุดยกกำลังสอง', sig: sets.join(), diff: 3 }),
    pgNum('fill', { q: `${b[0] * k}, ${b[1] * k}, □ เป็นชุดจำนวนพีทาโกรัส โดย □ เป็นจำนวนที่มากที่สุด □ คือจำนวนใด`, a: b[2] * k, hint: `(${b.join(', ')}) คูณด้วย ${k}`, sig: b.join() + k, diff: 3 }),
    pgNum('fillM', { q: `${b3[0] * k3}, □, ${b3[2] * k3} เป็นชุดจำนวนพีทาโกรัส □ คือจำนวนใด`, a: b3[1] * k3, hint: `ลองหารทุกจำนวนด้วย ${k3}`, sig: b3.join() + k3, diff: 5 }),
    pgNum('k', { q: `(${b4.join(', ')}) ต้องคูณด้วยจำนวนใด จึงได้ (${b4.map(x => x * k2).join(', ')})`, a: k2, hint: `${b4[0] * k2} ÷ ${b4[0]}`, sig: b4.join() + k2, diff: 2 }),
    pgNum('fast', { q: 'จากรูป ด้านที่ยังไม่รู้ยาวเท่าใด (ใช้ชุดจำนวนพีทาโกรัสช่วย)', fig: pgFig(b[0] * k4 * 2, b[1] * k4 * 2, { a: String(b[0] * k4 * 2), b: String(b[1] * k4 * 2), c: '?' }), a: b[2] * k4 * 2, unit: 'ซม.', hint: `${b[0] * k4 * 2} : ${b[1] * k4 * 2} เป็นแบบเดียวกับ ${b[0]} : ${b[1]}`, sig: 'f' + b.join() + k4, diff: 5 }),
    pgNum('fastL', { q: 'จากรูป ด้านที่ยังไม่รู้ยาวเท่าใด (ใช้ชุดจำนวนพีทาโกรัสช่วย)', fig: pgFig(b5[0] * 4, b5[1] * 4, { a: String(b5[0] * 4), b: '?', c: String(b5[2] * 4) }), a: b5[1] * 4, unit: 'ม.', hint: `หารด้วย 4 แล้วดูว่าเป็นชุดใด`, sig: 'L' + b5.join(), diff: 6 }),
    pgOpt('base', { q: `(${[3, 4, 5].map(x => x * 6).join(', ')}) ได้จากการคูณชุดจำนวนใดด้วย 6`, opts: ['(3, 4, 5)', '(5, 12, 13)', '(6, 8, 10)'], right: '(3, 4, 5)', hint: 'หารแต่ละจำนวนด้วย 6', sig: 'b6', diff: 3 }),
    pgTF(`ถ้า (${b2.join(', ')}) เป็นชุดจำนวนพีทาโกรัส แล้ว (${b2.map(x => x * 10).join(', ')}) ก็เป็นชุดจำนวนพีทาโกรัสด้วย`, true, 'คูณทุกจำนวนด้วยจำนวนเดียวกัน ความสัมพันธ์ยังเป็นจริง', 4),
    pgTF('(1.5, 2, 2.5) เป็นชุดจำนวนพีทาโกรัส', false, 'ชุดจำนวนพีทาโกรัสต้องเป็นจำนวนเต็มบวกทั้งสามจำนวน (แม้ 1.5² + 2² = 2.5²)', 7),
    pgNum('big', { q: `ด้านประกอบมุมฉากยาว ${b5[0] * 10} และ ${b5[1] * 10} เมตร ด้านตรงข้ามมุมฉากยาวกี่เมตร`, a: b5[2] * 10, unit: 'ม.', hint: `(${b5.join(', ')}) × 10`, sig: 'g' + b5.join(), diff: 6 })
  ]; };

/* ⑨ พีทาโกรัสกับรูปเรขาคณิต */
const pgRectFig = (w, l, lab) => pgScn('rect', { dv: l, hv: w, d: lab.d, h: lab.h, L: lab.L });
const pgIsoFig = (s, base, lab) => { const W = 380, H = 250, hh = Math.sqrt(s * s - (base / 2) ** 2), k = Math.min(300 / base, 180 / hh), x0 = (W - base * k) / 2, y = 214, A = [W / 2, y - hh * k], B = [x0, y], C = [x0 + base * k, y], f = q => `${a4n(q[0])} ${a4n(q[1])}`;
  let g = `<path d="M${f(A)} L${f(B)} L${f(C)} Z" fill="${PGC.fill}" stroke="${PGC.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M${f(A)} L${W / 2} ${y}" stroke="${PGC.v}" stroke-width="2.6" stroke-dasharray="7 5"/><path d="M${W / 2 + 12} ${y} V${y - 12} H${W / 2}" fill="none" stroke="${PGC.ink}" stroke-width="2"/>`;
  g += pgTx((A[0] + B[0]) / 2 - 16, (A[1] + B[1]) / 2, lab.s, PGC.ink, 'tg-sv', 'end') + pgTx((A[0] + C[0]) / 2 + 16, (A[1] + C[1]) / 2, lab.s2 != null ? lab.s2 : lab.s, PGC.ink, 'tg-sv', 'start') + pgTx(W / 2, y + 30, lab.base) + (lab.h ? pgTx(W / 2 + 10, (A[1] + y) / 2 + 22, lab.h, PGC.v, 'tg-sv', 'start') : '');
  return `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri" aria-hidden="true">${g}</svg>`; };
const pgRhFig = (d1, d2, lab) => { const W = 380, H = 250, k = Math.min(320 / d1, 226 / d2), cx = W / 2, cy = 125, P = [[cx - d1 * k / 2, cy], [cx, cy - d2 * k / 2], [cx + d1 * k / 2, cy], [cx, cy + d2 * k / 2]], f = q => `${a4n(q[0])} ${a4n(q[1])}`;
  return `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri" aria-hidden="true"><path d="M${P.map(f).join(' L')} Z" fill="${PGC.fill}" stroke="${PGC.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M${f(P[0])} L${f(P[2])} M${f(P[1])} L${f(P[3])}" stroke="${PGC.v}" stroke-width="2.4" stroke-dasharray="7 5"/><path d="M${cx + 11} ${cy} V${cy - 11} H${cx}" fill="none" stroke="${PGC.ink}" stroke-width="2"/>${pgTx(cx - d1 * k / 4, cy - 10, lab.d1, PGC.v)}${pgTx(cx + 10, cy + d2 * k / 4 + 8, lab.d2, PGC.v, 'tg-sv', 'start')}${pgTx((P[1][0] + P[2][0]) / 2 + 18, (P[1][1] + P[2][1]) / 2 - 4, lab.s, PGC.c, 'tg-sv', 'start')}</svg>`; };
const pgTrapFig = (top, bot, hh, lab) => { const W = 380, H = 250, k = Math.min(300 / bot, 170 / hh), x0 = (W - bot * k) / 2, y = 205, P = [[x0, y - hh * k], [x0 + top * k, y - hh * k], [x0 + bot * k, y], [x0, y]], f = q => `${a4n(q[0])} ${a4n(q[1])}`;
  return `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri" aria-hidden="true"><path d="M${P.map(f).join(' L')} Z" fill="${PGC.fill}" stroke="${PGC.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M${f(P[1])} L${a4n(P[1][0])} ${y}" stroke="${PGC.v}" stroke-width="2.4" stroke-dasharray="7 5"/><path d="M${x0 + 12} ${y} V${y - 12} H${x0}" fill="none" stroke="${PGC.ink}" stroke-width="2"/><path d="M${x0 + 12} ${a4n(P[0][1])} V${a4n(P[0][1] + 12)} H${x0}" fill="none" stroke="${PGC.ink}" stroke-width="2"/>${pgTx((P[0][0] + P[1][0]) / 2, P[0][1] - 12, lab.top)}${pgTx(W / 2, y + 30, lab.bot)}${pgTx(x0 - 12, (P[0][1] + y) / 2 + 8, lab.h, PGC.ink, 'tg-sv', 'end')}${pgTx((P[1][0] + P[2][0]) / 2 + 16, (P[1][1] + P[2][1]) / 2, lab.s, PGC.c, 'tg-sv', 'start')}</svg>`; };
const pgG9 = () => { const p = pgPick, r = p(PG_T.slice(0, 6)), r2 = p(PG_T.slice(2, 9)), s = pgR(2, 7), iso = p([[13, 10, 12], [10, 12, 8], [17, 16, 15], [25, 14, 24], [5, 6, 4], [15, 18, 12]]), iso2 = p([[13, 10, 12], [10, 12, 8], [17, 16, 15], [5, 8, 3]]);
  const rh = p([[12, 16, 10], [10, 24, 13], [18, 24, 15], [6, 8, 5], [16, 30, 17]]), tr = p([[6, 14, 6, 10], [5, 17, 5, 13], [4, 10, 8, 10], [3, 11, 15, 17]]) /* top, bottom, height, slant */, eq = p([2, 4, 6, 8]), pr = p(PG_T.slice(0, 5)), ra = p([[13, 5, 12], [10, 6, 8], [17, 8, 15], [25, 7, 24]]);
  const so = [`√${2 * s * s}`, String(2 * s), String(2 * s * s)], eqo = [`√${eq * eq - (eq / 2) ** 2}`, String(eq / 2), `√${eq * eq + (eq / 2) ** 2}`];
  return [
    pgNum('rectD', { q: 'จากรูป สี่เหลี่ยมผืนผ้ามีเส้นทแยงมุมยาวกี่เซนติเมตร', fig: pgRectFig(r[0], r[1], { d: `${r[1]} ซม.`, h: `${r[0]} ซม.`, L: '?' }), a: r[2], unit: 'ซม.', hint: 'เส้นทแยงมุมแบ่งสี่เหลี่ยมผืนผ้าเป็นสามเหลี่ยมมุมฉาก 2 รูป', sig: r.join(), diff: 2 }),
    pgNum('rectS', { q: 'จากรูป สี่เหลี่ยมผืนผ้ากว้างกี่เซนติเมตร', fig: pgRectFig(r2[0], r2[1], { d: `${r2[1]} ซม.`, h: '?', L: `${r2[2]} ซม.` }), a: r2[0], unit: 'ซม.', hint: `กว้าง² = ${r2[2]}² − ${r2[1]}²`, sig: r2.join(), diff: 4 }),
    pgOpt('sqD', { q: `สี่เหลี่ยมจัตุรัสยาวด้านละ ${s} เซนติเมตร มีเส้นทแยงมุมยาวเท่าใด`, fig: pgRectFig(s, s, { d: `${s} ซม.`, h: `${s} ซม.`, L: '?' }), opts: so.map(x => x + ' ซม.'), right: so[0] + ' ซม.', hint: `เส้นทแยงมุม² = ${s}² + ${s}²`, sig: 's' + s, diff: 5 }),
    pgNum('isoH', { q: 'จากรูป สามเหลี่ยมหน้าจั่วสูงกี่เซนติเมตร', fig: pgIsoFig(iso[0], iso[1], { s: String(iso[0]), base: String(iso[1]), h: '?' }), a: iso[2], unit: 'ซม.', hint: `ส่วนสูงแบ่งฐานครึ่งหนึ่ง: ${iso[1] / 2}`, sig: iso.join(), diff: 5 }),
    pgNum('isoA', { q: 'จากรูป สามเหลี่ยมหน้าจั่วมีพื้นที่กี่ตารางเซนติเมตร', fig: pgIsoFig(iso2[0], iso2[1], { s: String(iso2[0]), base: String(iso2[1]) }), a: iso2[1] * iso2[2] / 2, unit: 'ตร.ซม.', hint: 'หาส่วนสูงก่อน แล้วพื้นที่ = ½ × ฐาน × สูง', sig: 'A' + iso2.join(), diff: 7 }),
    pgNum('rhomb', { q: 'จากรูป สี่เหลี่ยมขนมเปียกปูนมีเส้นทแยงมุมยาว ' + rh[0] + ' และ ' + rh[1] + ' เซนติเมตร แต่ละด้านยาวกี่เซนติเมตร', fig: pgRhFig(rh[0], rh[1], { d1: String(rh[0] / 2), d2: String(rh[1] / 2), s: '?' }), a: rh[2], unit: 'ซม.', hint: 'เส้นทแยงมุมแบ่งครึ่งกันและตั้งฉากกัน', sig: rh.join(), diff: 6 }),
    pgNum('trap', { q: 'จากรูป สี่เหลี่ยมคางหมูสูงกี่เซนติเมตร', fig: pgTrapFig(tr[0], tr[1], tr[2], { top: String(tr[0]), bot: String(tr[1]), h: '?', s: String(tr[3]) }), a: tr[2], unit: 'ซม.', hint: `ลากส่วนสูง ได้สามเหลี่ยมมุมฉากที่มีฐาน ${tr[1]} − ${tr[0]} = ${tr[1] - tr[0]}`, sig: tr.join(), diff: 7 }),
    pgNum('per', { q: `สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว ${pr[0]} และ ${pr[1]} เซนติเมตร มีความยาวรอบรูปกี่เซนติเมตร`, a: pr[0] + pr[1] + pr[2], unit: 'ซม.', hint: 'หาด้านตรงข้ามมุมฉากก่อน แล้วรวมทั้งสามด้าน', sig: pr.join(), diff: 5 }),
    pgOpt('eqH', { q: `สามเหลี่ยมด้านเท่ายาวด้านละ ${eq} เซนติเมตร สูงเท่าใด`, fig: pgIsoFig(eq, eq, { s: String(eq), base: String(eq), h: '?' }), opts: eqo.map(x => x + ' ซม.'), right: eqo[0] + ' ซม.', hint: `ส่วนสูงแบ่งฐานเป็น ${eq / 2} กับ ${eq / 2} → สูง² = ${eq}² − ${eq / 2}²`, sig: 'e' + eq, diff: 7 }),
    pgNum('rectA', { q: `สี่เหลี่ยมผืนผ้ามีเส้นทแยงมุมยาว ${ra[0]} เซนติเมตร กว้าง ${ra[1]} เซนติเมตร มีพื้นที่กี่ตารางเซนติเมตร`, a: ra[1] * ra[2], unit: 'ตร.ซม.', hint: 'หาความยาวก่อน แล้วพื้นที่ = กว้าง × ยาว', sig: ra.join(), diff: 8 })
  ]; };

/* ⑩ ระยะทาง */
const PG_WHO = ['ต้นข้าว', 'ใบเตย', 'ภูผา', 'น้ำใส', 'กันต์', 'ปลายฟ้า', 'ธาม', 'แพรวา', 'ข้าวหอม', 'ชินวัตร'];
const pgG10 = () => { const p = pgPick, who = p(PG_WHO), w = p([[6, 8, 10], [9, 12, 15], [5, 12, 13], [15, 20, 25], [8, 15, 17]]), ld = p([[5, 3, 4], [10, 6, 8], [13, 5, 12], [2.5, 0.7, 2.4], [6.5, 2.5, 6], [25, 7, 24]]) /* ladder, foot, height */, ld2 = p([[5, 4, 3], [10, 8, 6], [17, 15, 8], [2.5, 2.4, 0.7]]);
  const po = p([[12, 5, 13], [8, 6, 10], [15, 8, 17], [24, 10, 26]]) /* height, stake, rope */, tv = p([[16, 12, 20], [24, 18, 30], [32, 24, 40], [40, 30, 50]]), kt = p([[50, 30, 40], [25, 15, 20], [100, 60, 80], [65, 25, 60]]) /* string, horizontal, height */, fd = p([[30, 40, 50], [24, 32, 40], [60, 80, 100], [9, 12, 15]]);
  const rp = p([[13, 5, 12], [10, 6, 8], [5, 3, 4], [2.6, 1, 2.4]]) /* ramp, height, horizontal */, bt = p([[9, 12, 15], [12, 16, 20], [5, 12, 13], [8, 15, 17]]), sd = p([[5, 4, 3], [2.5, 2, 1.5], [3.4, 3, 1.6], [6.5, 6, 2.5]]) /* slide, ground, height */;
  return [
    pgNum('walk', { story: `${who}เดินจากจุดเริ่มไปทางทิศตะวันออก ${w[0]} กิโลเมตร แล้วเลี้ยวไปทางทิศเหนืออีก ${w[1]} กิโลเมตร`, q: `${who}อยู่ห่างจากจุดเริ่มกี่กิโลเมตร (วัดเป็นเส้นตรง)`, fig: pgScn('walk', { dv: w[0], hv: w[1], d: `${w[0]} กม.`, h: `${w[1]} กม.`, L: '?' }), a: w[2], unit: 'กม.', hint: 'ทางตะวันออกกับทางเหนือตั้งฉากกัน ระยะเส้นตรงคือด้านตรงข้ามมุมฉาก', sig: w.join(), diff: 2 }),
    pgNum('ladH', { story: `บันไดยาว ${ld[0]} เมตร พาดกำแพง เชิงบันไดอยู่ห่างจากกำแพง ${ld[1]} เมตร`, q: 'ปลายบันไดอยู่สูงจากพื้นกี่เมตร', fig: pgScn('ladder', { dv: ld[1], hv: ld[2], L: `${ld[0]} ม.`, d: `${ld[1]} ม.`, h: '?' }), a: ld[2], unit: 'ม.', hint: `ความสูง² = ${ld[0]}² − ${ld[1]}²`, sig: ld.join(), diff: 3 }),
    pgNum('ladD', { story: `บันไดยาว ${ld2[0]} เมตร พาดกำแพง ปลายบันไดอยู่สูงจากพื้น ${ld2[1]} เมตร`, q: 'เชิงบันไดอยู่ห่างจากกำแพงกี่เมตร', fig: pgScn('ladder', { dv: ld2[2], hv: ld2[1], L: `${ld2[0]} ม.`, d: '?', h: `${ld2[1]} ม.` }), a: ld2[2], unit: 'ม.', hint: `ระยะห่าง² = ${ld2[0]}² − ${ld2[1]}²`, sig: ld2.join(), diff: 4 }),
    pgNum('pole', { story: `เสาธงสูง ${po[0]} เมตร ขึงลวดจากยอดเสาไปยึดกับหมุดบนพื้นที่ห่างจากโคนเสา ${po[1]} เมตร`, q: 'ลวดยาวกี่เมตร', fig: pgScn('pole', { dv: po[1], hv: po[0], h: `${po[0]} ม.`, d: `${po[1]} ม.`, L: '?' }), a: po[2], unit: 'ม.', hint: 'ลวดเป็นด้านตรงข้ามมุมฉาก', sig: po.join(), diff: 4 }),
    pgNum('tv', { story: `จอโทรทัศน์กว้าง ${tv[0]} นิ้ว สูง ${tv[1]} นิ้ว ขนาดจอวัดตามแนวเส้นทแยงมุม`, q: 'จอนี้มีขนาดกี่นิ้ว', fig: pgScn('tv', { dv: tv[0], hv: tv[1], d: `${tv[0]} นิ้ว`, h: `${tv[1]} นิ้ว`, L: '?' }), a: tv[2], unit: 'นิ้ว', hint: 'ขนาดจอ = เส้นทแยงมุมของรูปสี่เหลี่ยมผืนผ้า', sig: tv.join(), diff: 4 }),
    pgNum('kite', { story: `${who}ปล่อยว่าวด้วยเชือกยาว ${kt[0]} เมตร (ขึงตึง) ว่าวอยู่ห่างจากมือในแนวราบ ${kt[1]} เมตร`, q: 'ว่าวอยู่สูงกว่ามือของ' + who + 'กี่เมตร', fig: pgScn('kite', { dv: kt[1], hv: kt[2], L: `${kt[0]} ม.`, d: `${kt[1]} ม.`, h: '?' }), a: kt[2], unit: 'ม.', hint: `ความสูง² = ${kt[0]}² − ${kt[1]}²`, sig: kt.join(), diff: 5 }),
    pgNum('ramp', { story: `ทางลาดยาว ${rp[0]} เมตร พาดจากพื้นขึ้นไปสูง ${rp[1]} เมตร`, q: 'ทางลาดกินพื้นที่ตามแนวราบยาวกี่เมตร', fig: pgScn('ramp', { dv: rp[2], hv: rp[1], L: `${rp[0]} ม.`, h: `${rp[1]} ม.`, d: '?' }), a: rp[2], unit: 'ม.', hint: `แนวราบ² = ${rp[0]}² − ${rp[1]}²`, sig: rp.join(), diff: 5 }),
    pgNum('boats', { story: `เรือสองลำออกจากท่าพร้อมกัน ลำหนึ่งแล่นไปทางทิศเหนือ ${bt[0]} กิโลเมตร อีกลำแล่นไปทางทิศตะวันออก ${bt[1]} กิโลเมตร`, q: 'เรือสองลำอยู่ห่างกันกี่กิโลเมตร', fig: pgScn('boats', { dv: bt[1], hv: bt[0], d: `${bt[1]} กม.`, h: `${bt[0]} กม.`, L: '?' }), a: bt[2], unit: 'กม.', hint: 'ทิศเหนือกับทิศตะวันออกตั้งฉากกัน', sig: bt.join(), diff: 5 }),
    pgNum('slide', { story: `กระดานลื่นยาว ${sd[0]} เมตร ปลายล่างอยู่ห่างจากเสาบันได ${sd[1]} เมตร (วัดตามพื้น)`, q: 'ปลายบนของกระดานลื่นอยู่สูงจากพื้นกี่เมตร', fig: pgScn('slide', { dv: sd[1], hv: sd[2], L: `${sd[0]} ม.`, d: `${sd[1]} ม.`, h: '?' }), a: sd[2], unit: 'ม.', hint: `ความสูง² = ${sd[0]}² − ${sd[1]}²`, sig: sd.join(), diff: 3 }),
    pgNum('field', { story: `สนามรูปสี่เหลี่ยมผืนผ้ากว้าง ${fd[0]} เมตร ยาว ${fd[1]} เมตร ${who}เดินจากมุมหนึ่งไปมุมตรงข้าม`, q: 'ถ้าเดินตัดทแยงแทนการเดินตามขอบ 2 ด้าน จะเดินน้อยลงกี่เมตร', fig: pgScn('field', { dv: fd[1], hv: fd[0], d: `${fd[1]} ม.`, h: `${fd[0]} ม.`, L: '?' }), a: fd[0] + fd[1] - fd[2], unit: 'ม.', hint: `ตามขอบ ${fd[0]} + ${fd[1]} ส่วนทางทแยงหาด้วยทฤษฎีบทพีทาโกรัส`, sig: fd.join(), diff: 7 })
  ]; };

/* ⑪ โจทย์ประยุกต์หลายขั้นตอน */
const PG_SHARE = [[13, 12, 15, 5, 9], [10, 8, 17, 6, 15], [25, 24, 26, 7, 10], [20, 12, 13, 16, 5], [17, 15, 25, 8, 20]] /* AB, AD, AC, BD, DC */;
const PG_QUAD = [[3, 4, 12, 5, 13], [6, 8, 24, 10, 26], [9, 12, 8, 15, 17], [8, 6, 24, 10, 26], [5, 12, 84, 13, 85]] /* AB, BC, CD, AC, AD */;
const pgG11 = () => { const p = pgPick, sh = p(PG_SHARE), sh2 = p(PG_SHARE.filter(x => x !== sh)), qd = p(PG_QUAD.slice(0, 4)), qd2 = p(PG_QUAD.slice(0, 4).filter(x => x !== qd)), tr = p([[9, 12, 15, 3], [5, 12, 13, 2], [8, 15, 17, 4], [6, 8, 10, 1.5]]) /* stake, vertical, rope, top piece */;
  const bx = p([[3, 4, 12, 5, 13], [6, 8, 24, 10, 26], [2, 3, 6, null, 7], [4, 4, 7, null, 9], [1, 2, 2, null, 3]]) /* l, w, h, floor, space */, sl = p([[10, 6, 8, 2, 8, 2], [25, 7, 24, 4, 15, 8], [13, 5, 12, 7, 12, 7], [5, 3, 4, 1, 4, 1]]) /* L, foot, top, slide down, new foot, moved */;
  const pe = p([[28, 6, 8, 10], [34, 5, 12, 13], [46, 8, 15, 17], [14, 3, 4, 5]]) /* perimeter, width, length, diagonal */, ar = p([[17, 8, 15], [13, 5, 12], [25, 7, 24], [10, 6, 8]]), ip = p([[10, 12, 13], [16, 6, 10], [30, 8, 17], [14, 24, 25]]) /* base, height, side */;
  return [
    pgNum('share', { q: 'จากรูป BC ยาวกี่หน่วย', fig: pgShare({ bd: sh[3], dc: sh[4], ad: sh[1], lab: { AB: String(sh[0]), AD: String(sh[1]), AC: String(sh[2]), BC: '?' } }).svg, a: sh[3] + sh[4], hint: 'BC = BD + DC หา BD จากสามเหลี่ยม ABD และหา DC จากสามเหลี่ยม ADC', sig: sh.join(), diff: 5 }),
    pgNum('shareA', { q: 'จากรูป สามเหลี่ยม ABC มีพื้นที่กี่ตารางหน่วย', fig: pgShare({ bd: sh2[3], dc: sh2[4], ad: sh2[1], lab: { AB: String(sh2[0]), AD: String(sh2[1]), AC: String(sh2[2]) } }).svg, a: (sh2[3] + sh2[4]) * sh2[1] / 2, unit: 'ตร.หน่วย', hint: 'หา BD และ DC ก่อน แล้วพื้นที่ = ½ × BC × AD', sig: 'A' + sh2.join(), diff: 8 }),
    pgNum('quad', { q: 'จากรูป AD ยาวกี่หน่วย', fig: pgQuad(qd[0], qd[1], qd[2], { AB: String(qd[0]), BC: String(qd[1]), CD: String(qd[2]), AD: '?' }).svg, a: qd[4], hint: 'หา AC จากสามเหลี่ยม ABC ก่อน แล้วใช้ AC ในสามเหลี่ยม ACD', sig: qd.join(), diff: 6 }),
    pgNum('quadP', { q: 'จากรูป สี่เหลี่ยม ABCD ยาวรอบรูปกี่หน่วย', fig: pgQuad(qd2[0], qd2[1], qd2[2], { AB: String(qd2[0]), BC: String(qd2[1]), CD: String(qd2[2]), AD: '?' }).svg, a: qd2[0] + qd2[1] + qd2[2] + qd2[4], hint: 'หา AC ก่อน แล้วหา AD จากนั้นรวมทั้งสี่ด้าน', sig: 'P' + qd2.join(), diff: 8 }),
    pgNum('tree', { story: `ผูกเชือกที่ลำต้นจุดหนึ่งซึ่งต่ำกว่ายอดไม้ ${tr[3]} เมตร แล้วดึงเชือกยาว ${tr[2]} เมตรไปผูกหลักที่อยู่ห่างจากโคนต้น ${tr[0]} เมตร`, q: 'ต้นไม้สูงกี่เมตร', fig: pgScn('tree', { dv: tr[0], hv: tr[1], upv: tr[3], up: `${tr[3]} ม.`, L: `${tr[2]} ม.`, d: `${tr[0]} ม.`, h: '?' }), a: tr[1] + tr[3], unit: 'ม.', hint: 'หาความสูงถึงจุดที่ผูกก่อน แล้วบวกส่วนที่อยู่เหนือจุดผูก', sig: tr.join(), diff: 6 }),
    pgNum('perD', { q: `สี่เหลี่ยมผืนผ้ายาวรอบรูป ${pe[0]} เซนติเมตร กว้าง ${pe[1]} เซนติเมตร เส้นทแยงมุมยาวกี่เซนติเมตร`, a: pe[3], unit: 'ซม.', hint: `ความยาว = (${pe[0]} ÷ 2) − ${pe[1]}`, sig: pe.join(), diff: 6 }),
    pgNum('area', { q: `สามเหลี่ยมมุมฉากมีด้านตรงข้ามมุมฉากยาว ${ar[0]} เซนติเมตร ด้านประกอบมุมฉากด้านหนึ่งยาว ${ar[1]} เซนติเมตร มีพื้นที่กี่ตารางเซนติเมตร`, a: ar[1] * ar[2] / 2, unit: 'ตร.ซม.', hint: 'หาด้านประกอบมุมฉากอีกด้าน แล้วพื้นที่ = ½ × ฐาน × สูง', sig: ar.join(), diff: 6 }),
    pgNum('isoP', { q: `สามเหลี่ยมหน้าจั่วมีฐานยาว ${ip[0]} เซนติเมตร สูง ${ip[1]} เซนติเมตร มีความยาวรอบรูปกี่เซนติเมตร`, fig: pgIsoFig(ip[2], ip[0], { s: '?', s2: '', base: String(ip[0]), h: String(ip[1]) }), a: ip[0] + 2 * ip[2], unit: 'ซม.', hint: `ครึ่งฐาน ${ip[0] / 2} กับส่วนสูง ${ip[1]} ใช้หาด้านเอียง`, sig: ip.join(), diff: 7 }),
    pgNum('box', { story: `กล่องทรงสี่เหลี่ยมมุมฉากยาว ${bx[0]} กว้าง ${bx[1]} และสูง ${bx[2]} เซนติเมตร`, q: 'เส้นทแยงมุมของกล่อง (เส้นสีชมพู) ยาวกี่เซนติเมตร', fig: pgScn('box', { lv: bx[0], wv: bx[1], hv: bx[2], l: String(bx[0]), w: String(bx[1]), h: String(bx[2]), L: '?', floor: 1 }), a: bx[4], unit: 'ซม.', hint: `หาเส้นทแยงมุมของพื้นกล่องก่อน (ยกกำลังสองได้ ${bx[0] ** 2 + bx[1] ** 2}) แล้วใช้กับความสูง`, sig: bx.join(), diff: 8 }),
    pgNum('slide', { story: `บันไดยาว ${sl[0]} เมตร พาดกำแพง เชิงบันไดห่างกำแพง ${sl[1]} เมตร ต่อมาปลายบันไดลื่นลงมา ${sl[3]} เมตร`, q: 'เชิงบันไดเลื่อนออกจากตำแหน่งเดิมกี่เมตร', fig: pgScn('ladder', { dv: sl[1], hv: sl[2], L: `${sl[0]} ม.`, d: `${sl[1]} ม.`, h: '' }), a: sl[5], unit: 'ม.', hint: 'หาความสูงเดิม → ลบส่วนที่ลื่น → หาระยะเชิงบันไดใหม่ → ลบระยะเดิม', sig: sl.join(), diff: 9 })
  ]; };

/* ⑫ พิชิตโจทย์ (รวมทุกแบบ + เลือกว่าใช้ทฤษฎีบทหรือบทกลับ) */
const PG_TOOL = ['ใช้ทฤษฎีบทพีทาโกรัส', 'ใช้บทกลับของทฤษฎีบทพีทาโกรัส', 'ใช้ไม่ได้ทั้งสองแบบ'];
const pgG12 = () => { const p = pgPick, t = p(PG_T.slice(0, 8)), t2 = p(PG_T.slice(0, 8)), ac = p(PG_AC);
  const tool = [
    pgOpt('tool', { story: `สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว ${t[0]} และ ${t[1]} ซม. ต้องการหาด้านตรงข้ามมุมฉาก`, q: 'ควรใช้ความรู้ข้อใด', opts: PG_TOOL, right: PG_TOOL[0], hint: 'รู้ว่าเป็นมุมฉากแล้ว และต้องการหาความยาวด้าน', sig: 'a' + t.join(), diff: 2 }),
    pgOpt('tool', { story: `สามเหลี่ยมรูปหนึ่งมีด้านยาว ${shuffle(t2).join(', ')} ซม. ต้องการรู้ว่าเป็นสามเหลี่ยมมุมฉากหรือไม่`, q: 'ควรใช้ความรู้ข้อใด', opts: PG_TOOL, right: PG_TOOL[1], hint: 'รู้ครบสามด้าน ถามว่าเป็นมุมฉากไหม', sig: 'b' + t2.join(), diff: 3 }),
    pgOpt('tool', { story: `สามเหลี่ยมรูปหนึ่งมีด้านยาว ${ac[0]} และ ${ac[1]} ซม. ไม่รู้ขนาดของมุมใดเลย ต้องการหาด้านที่สาม`, q: 'ควรใช้ความรู้ข้อใด', opts: PG_TOOL, right: PG_TOOL[2], hint: 'ทฤษฎีบทพีทาโกรัสใช้ได้เมื่อรู้ว่ามีมุมฉาก', sig: 'c' + ac.join(), diff: 4 })];
  const mix = [pgG4, pgG5, pgG6, pgG7, pgG8, pgG9, pgG10, pgG11].flatMap(g => shuffle(g().filter(q => (q.__diff || 0) >= 3)).slice(0, 2));
  return [...tool, ...mix.map(q => Object.assign(q, { __diff: Math.max(3, q.__diff) }))]; };

/* =========================================================
   lessons (teach pages are filled in by m2pd.js)
   ========================================================= */
const LP2 = (no, place, title, short, goal, game) => ({ id: 8100 + no, no, place, title, short, tone: TONES5[(no + 2) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M2C1 = [
  LP2(1, 'ตรอกมุมฉาก', 'รู้จักสามเหลี่ยมมุมฉาก', 'สามเหลี่ยมมุมฉาก', 'บอกได้ว่าสามเหลี่ยมใดเป็นสามเหลี่ยมมุมฉาก ระบุด้านประกอบมุมฉากและด้านตรงข้ามมุมฉาก แม้รูปถูกหมุนหรือกลับด้าน', pgG1),
  LP2(2, 'ห้องเก็บหลักฐานสี่เหลี่ยม', 'พื้นที่รูปสี่เหลี่ยมจัตุรัสบนด้านทั้งสาม', 'พื้นที่บนด้าน', 'หาพื้นที่รูปสี่เหลี่ยมจัตุรัสบนด้านของสามเหลี่ยมมุมฉาก และเห็นว่าพื้นที่บนด้านตรงข้ามมุมฉากเท่ากับผลบวกพื้นที่บนด้านประกอบมุมฉาก', pgG2),
  LP2(3, 'สำนักงานสูตรลับ', 'ทฤษฎีบทพีทาโกรัส', 'a² + b² = c²', 'เขียนความสัมพันธ์ a² + b² = c² ของสามเหลี่ยมมุมฉากได้ถูกต้องเมื่อรูปหมุนหรือใช้ตัวอักษรต่างกัน และบอกได้ว่าทำไมด้านตรงข้ามมุมฉากยาวที่สุด', pgG3),
  LP2(4, 'ทางเดินด้านตรงข้าม', 'หาความยาวด้านตรงข้ามมุมฉาก', 'หาด้านตรงข้าม', 'หาความยาวด้านตรงข้ามมุมฉากเมื่อรู้ด้านประกอบมุมฉากทั้งสอง ทั้งคำตอบที่เป็นจำนวนเต็ม ทศนิยม และรากที่สอง', pgG4),
  LP2(5, 'ซอยด้านประกอบ', 'หาความยาวด้านประกอบมุมฉาก', 'หาด้านประกอบ', 'หาความยาวด้านประกอบมุมฉากเมื่อรู้ด้านตรงข้ามมุมฉากและอีกด้านหนึ่ง และตรวจว่าคำตอบสมเหตุสมผล', pgG5),
  LP2(6, 'ห้องถอดรหัส x', 'โจทย์พีทาโกรัสที่มีตัวแปร', 'มีตัวแปร x', 'ตั้งสมการจากทฤษฎีบทพีทาโกรัสเมื่อด้านเป็นตัวแปรหรือนิพจน์ เช่น 3x, x + 7 แล้วหาค่า x และตรวจคำตอบโดยการแทนค่า', pgG6),
  LP2(7, 'ศาลตรวจสามเหลี่ยม', 'บทกลับของทฤษฎีบทพีทาโกรัส', 'บทกลับ', 'ใช้บทกลับของทฤษฎีบทพีทาโกรัสตรวจว่าสามเหลี่ยมเป็นสามเหลี่ยมมุมฉากหรือไม่ และแยกสามเหลี่ยมมุมแหลม มุมฉาก มุมป้าน จากความยาวด้าน', pgG7),
  LP2(8, 'ตู้รหัสสามตัวเลข', 'ชุดจำนวนพีทาโกรัส', 'ชุดจำนวน', 'บอกและตรวจสอบชุดจำนวนพีทาโกรัส เช่น (3, 4, 5) (5, 12, 13) (8, 15, 17) และพหุคูณ แล้วใช้หาความยาวด้านได้เร็วขึ้น', pgG8),
  LP2(9, 'หอวัดเส้นทแยง', 'พีทาโกรัสกับรูปเรขาคณิต', 'รูปเรขาคณิต', 'หาเส้นทแยงมุมของรูปสี่เหลี่ยม ส่วนสูงของสามเหลี่ยมหน้าจั่ว และความยาวในรูปที่แบ่งเป็นสามเหลี่ยมมุมฉากได้', pgG9),
  LP2(10, 'ลานวัดระยะ', 'พีทาโกรัสกับโจทย์ระยะทาง', 'ระยะทาง', 'ใช้ทฤษฎีบทพีทาโกรัสหาระยะทางในสถานการณ์จริง เช่น เดินตามทิศ บันไดพาดกำแพง เสากับลวด ขนาดจอ ทางลัด', pgG10),
  LP2(11, 'ห้องคดีซ้อน', 'โจทย์ประยุกต์หลายขั้นตอน', 'หลายขั้นตอน', 'วางแผนแก้โจทย์ที่ต้องใช้ทฤษฎีบทพีทาโกรัสมากกว่าหนึ่งครั้ง หรือใช้ร่วมกับพื้นที่และความยาวรอบรูป', pgG11),
  LP2(12, 'สำนักงานนักสืบใหญ่', 'พิชิตโจทย์ทฤษฎีบทพีทาโกรัส', 'พิชิตโจทย์', 'แยกได้ว่าโจทย์ใดใช้ทฤษฎีบทหรือบทกลับ และแก้โจทย์ผสมทุกแบบของบทนี้', pgG12)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const pgBX = html => `<div class="xfig">${html}</div>`;
const EXAM_M2C1 = xrot([
  { q: 'จากรูป ด้านใดเป็นด้านตรงข้ามมุมฉาก' + pgBX(pgTri({ a: 4, b: 3, names: ['P', 'Q', 'R'], rot: 152, W: 300, H: 200 }).svg), opts: ['PQ', 'QR', 'PR'], a: 0 },
  { q: 'สามเหลี่ยมมุมฉากมีมุมแหลมมุมหนึ่ง 37° มุมแหลมอีกมุมมีขนาดเท่าใด', opts: ['53°', '63°', '143°', '37°'], a: 0 },
  { q: 'สี่เหลี่ยมจัตุรัสบนด้านประกอบมุมฉากมีพื้นที่ 49 และ 576 ตร.ซม. สี่เหลี่ยมจัตุรัสบนด้านตรงข้ามมุมฉากมีพื้นที่เท่าใด', opts: ['625 ตร.ซม.', '527 ตร.ซม.', '31 ตร.ซม.', '25 ตร.ซม.'], a: 0 },
  { q: 'สามเหลี่ยม XYZ มีมุม Z เป็นมุมฉาก ข้อใดถูกต้อง', opts: ['XY² = XZ² + YZ²', 'XZ² = XY² + YZ²', 'YZ² = XY² + XZ²', 'XY = XZ + YZ'], a: 0 },
  { q: 'จากรูป x ยาวเท่าใด' + pgBX(pgTri({ a: 15, b: 8, lab: { a: '15', b: '8', c: 'x' }, rot: 0, W: 300, H: 190 }).svg), opts: ['17', '23', '√161', '289'], a: 0 },
  { q: 'สามเหลี่ยมมุมฉากมีด้านตรงข้ามมุมฉากยาว 2.5 ม. ด้านประกอบมุมฉากด้านหนึ่งยาว 1.5 ม. อีกด้านยาวเท่าใด', opts: ['2 ม.', '1 ม.', '4 ม.', '√8.5 ม.'], a: 0 },
  { q: 'สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว 3 และ 5 ซม. ด้านตรงข้ามมุมฉากยาวเท่าใด', opts: ['√34 ซม.', '8 ซม.', '4 ซม.', '34 ซม.'], a: 0 },
  { q: 'จากรูป หาค่า x' + pgBX(pgTri({ a: 3, b: 4, lab: { a: '3x', b: '4x', c: '35' }, rot: 180, W: 300, H: 190 }).svg), opts: ['7', '5', '35', '√35'], a: 0 },
  { q: 'สามเหลี่ยมมุมฉากมีด้านประกอบมุมฉากยาว x และ x + 7 หน่วย ด้านตรงข้ามมุมฉากยาว 17 หน่วย x มีค่าเท่าใด', opts: ['8', '5', '10', '12'], a: 0 },
  { q: 'สามเหลี่ยมที่มีด้านยาว 7, 24 และ 25 หน่วย เป็นสามเหลี่ยมชนิดใด', opts: ['สามเหลี่ยมมุมฉาก', 'สามเหลี่ยมมุมแหลม', 'สามเหลี่ยมมุมป้าน'], a: 0 },
  { q: 'สามเหลี่ยมที่มีด้านยาว 5, 7 และ 10 หน่วย เป็นสามเหลี่ยมชนิดใด', opts: ['สามเหลี่ยมมุมป้าน', 'สามเหลี่ยมมุมแหลม', 'สามเหลี่ยมมุมฉาก'], a: 0 },
  { q: 'สามเหลี่ยม ABC มี AB = 20, BC = 21 และ CA = 29 หน่วย มุมใดเป็นมุมฉาก', opts: ['มุม B', 'มุม A', 'มุม C', 'ไม่มีมุมฉาก'], a: 0 },
  { q: 'ชุดใดเป็นชุดจำนวนพีทาโกรัส', opts: ['(12, 35, 37)', '(12, 35, 36)', '(6, 9, 12)', '(2, 4, 6)'], a: 0 },
  { q: '(16, □, 34) เป็นชุดจำนวนพีทาโกรัส □ คือจำนวนใด', opts: ['30', '18', '26', '50'], a: 0 },
  { q: 'สี่เหลี่ยมผืนผ้ากว้าง 9 ซม. ยาว 40 ซม. เส้นทแยงมุมยาวเท่าใด', opts: ['41 ซม.', '49 ซม.', '31 ซม.', '1,681 ซม.'], a: 0 },
  { q: 'สี่เหลี่ยมขนมเปียกปูนมีเส้นทแยงมุมยาว 10 และ 24 ซม. แต่ละด้านยาวเท่าใด', opts: ['13 ซม.', '26 ซม.', '17 ซม.', '7 ซม.'], a: 0 },
  { q: 'บันไดยาว 6.5 ม. พาดกำแพง เชิงบันไดห่างกำแพง 2.5 ม. ปลายบันไดสูงจากพื้นเท่าใด' + pgBX(pgScn('ladder', { dv: 2.5, hv: 6, L: '6.5 ม.', d: '2.5 ม.', h: '?' })), opts: ['6 ม.', '4 ม.', '9 ม.', '7 ม.'], a: 0 },
  { q: 'สนามรูปสี่เหลี่ยมผืนผ้ากว้าง 60 ม. ยาว 80 ม. เดินตัดทแยงจากมุมหนึ่งไปมุมตรงข้ามแทนการเดินตามขอบ 2 ด้าน จะเดินน้อยลงเท่าใด', opts: ['40 ม.', '100 ม.', '20 ม.', '140 ม.'], a: 0 },
  { q: 'จากรูป BC ยาวเท่าใด' + pgBX(pgShare({ bd: 5, dc: 16, ad: 12, lab: { AB: '13', AD: '12', AC: '20', BC: '?' } }).svg), opts: ['21', '33', '16', '11'], a: 0 },
  { q: 'กล่องยาว 6 ซม. กว้าง 8 ซม. สูง 24 ซม. เส้นทแยงมุมของกล่อง (จากมุมล่างไปมุมบนตรงข้าม) ยาวเท่าใด', opts: ['26 ซม.', '10 ซม.', '38 ซม.', '25 ซม.'], a: 0 }
].map(x => ({ ...x, opts: x.opts.map(tgPlain) })), 5);
LESSONS_M2C1.push({ id: 8119, boss: true, place: 'รังจอมโจรพีทาโกรัส', title: 'ด่านบอส: ม.2 บทที่ 1 ทฤษฎีบทพีทาโกรัส', short: 'ด่านบอส · ข้อสอบ', tone: 'coral',
  goal: 'ตอบคำถามเรื่องทฤษฎีบทพีทาโกรัสและบทกลับ 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อจับจอมโจรพีทาโกรัส',
  exam: EXAM_M2C1, pass: 16, bossName: 'จอมโจรพีทาโกรัส', bossPal: 'coral', emblem: 'c²', bossKind: 'owlthief',
  winLine: 'จับจอมโจรพีทาโกรัสได้แล้ว! วัดระยะด้วยสามเหลี่ยมมุมฉากได้แม่นเหมือนนักสืบตัวจริง', loseLine: 'จอมโจรพีทาโกรัสยังหนีไปได้ ลองทวนการหาด้านและบทกลับอีกนิดแล้วมาไล่จับใหม่นะ!' });
