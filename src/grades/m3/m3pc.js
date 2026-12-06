/* =========================================================
   ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม — ด่าน 3901–3920 + บอส 3921 (v367 · ผู้ใช้ขอ ตามแผน 20 ด่าน) · prefix pyc · เมือง 121 (ขั้วโลก ม.3)
   หมวด 1 พีระมิด ① ส่วนประกอบ ② ความสูงตั้งฉากกับความสูงเอียง ③ พื้นที่ฐานและหน้าข้าง ④ พื้นที่ผิว ⑤ ปริมาตร ⑥ ประยุกต์
   หมวด 2 กรวย ⑦ ส่วนประกอบ ⑧ l² = r² + h² ⑨ ผิวข้าง πrl (คลี่เป็นรูปเสี้ยววงกลม) ⑩ ผิวทั้งหมด ⑪ ปริมาตร ⅓πr²h ⑫ ประยุกต์
   หมวด 3 ทรงกลม ⑬ ส่วนประกอบ ⑭ สำรวจผิว (เท่ากับวงกลม 4 วง · รัศมี 2 เท่า ผิว 4 เท่า) ⑮ หาพื้นที่ผิว ⑯ สำรวจปริมาตร (⅔ ของทรงกระบอก) ⑰ หาปริมาตร
   หมวด 4 ⑱ เปรียบเทียบ เลือกสูตร หน่วย ⑲ โจทย์ย้อนกลับ ⑳ ภารกิจนักออกแบบ (หลายสูตร)
   ผู้ใช้เน้น: ความสูงตั้งฉาก/ความสูงเอียง · ผิวข้าง/ผิวทั้งหมด · ปริมาตร (ลบ.) กับพื้นที่ผิว (ตร.) · โจทย์ย้อนกลับ
   π ≈ 22/7 (รัศมีเป็นพหุคูณของ 3.5 หรือ 7) · สามเหลี่ยมมุมฉากใช้ชุดตัวเลขพีทาโกรัส · โจทย์แต่งใหม่ทั้งหมด (ข้อมูลสมมติ) · หน้าสอนอยู่ใน m3pcd.js
   ========================================================= */
const pycR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pycP = a => a[Math.floor(Math.random() * a.length)];
const pycN = x => cyN(x);
const PYC = { ink: '#2B2550', base: '#F7A1BE', side: '#FFD6A5', side2: '#F6C27F', h: '#7C5CE0', l: '#EC7F1E', r: '#E5487A', cone: '#9FD0F0', sph: '#FFB38A', hid: '#7E78A0' };
const PYC_TH = { 3: 'สามเหลี่ยม', 4: 'สี่เหลี่ยม', 5: 'ห้าเหลี่ยม', 6: 'หกเหลี่ยม', 8: 'แปดเหลี่ยม' };
const PYC_PI = '(ใช้ π ≈ 22/7)';
const pycPI = 22 / 7;
const pycT = (x, y, t, col = PYC.ink, anc = 'middle', cls = 'cy-lb') => `<text x="${s9r1(x)}" y="${s9r1(y)}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
const pycSvg = (W, H, s, id) => `<svg viewBox="0 0 ${W} ${H}" class="t6-svg s9-svg cy-fig pyc-fig${id ? ' pyc-rot' : ''}"${id ? ` data-pf="${id}"` : ''} aria-hidden="true">${s}</svg>`;
/* v368 (ผู้ใช้ขอ: รูป 3 มิติให้ดูเป็นของจริง หมุนได้) รูปในโจทย์ลากหมุนได้: ลากซ้ายขวา = หมุนรอบแกนตั้ง · ลากขึ้นลง = มองสูงต่ำ
   รูปจำค่าที่ใช้วาดไว้ใน PYC_FIG (เก็บล่าสุด 300 รูป) · o.still = รูปนิ่ง (ใช้ตอนวาดซ้ำระหว่างลาก) */
const PYC_FIG = new Map(); let pycFigN = 0;
const PYC_LT = (() => { const L = [-.55, .7, .55], n = Math.hypot(...L); return L.map(v => v / n); })();
const pycReg = (fn, o) => { if (o.still) return null; const id = 'pf' + (++pycFigN); PYC_FIG.set(id, { fn, o }); if (PYC_FIG.size > 300) PYC_FIG.delete(PYC_FIG.keys().next().value); return id; };
const pycShadow = (x, y, rx) => `<ellipse cx="${s9r1(x)}" cy="${s9r1(y)}" rx="${s9r1(rx)}" ry="${s9r1(rx * .2)}" fill="#2B2550" fill-opacity=".09"/>`;
(() => { let d = null;
  document.addEventListener('pointerdown', e => { const sv = e.target && e.target.closest ? e.target.closest('svg.pyc-rot') : null; if (!sv) return; const F = PYC_FIG.get(sv.dataset.pf); if (!F) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return; e.preventDefault(); d = { sv, F, x: e.clientX, y: e.clientY, yaw: F.o.yaw || 0, tilt: F.o.tilt ?? .3, id: e.pointerId, o: F.o }; try { sv.setPointerCapture(e.pointerId); } catch (_) { } });
  document.addEventListener('pointermove', e => { if (!d || e.pointerId !== d.id) return; e.preventDefault();
    d.o = { ...d.F.o, yaw: d.yaw + (e.clientX - d.x) * .012, tilt: Math.max(.12, Math.min(.6, d.tilt + (e.clientY - d.y) * .003)), still: 1 };
    d.sv.innerHTML = d.F.fn(d.o).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''); });
  const end = e => { if (!d || e.pointerId !== d.id) return; d.F.o = { ...d.o, still: 0 }; d = null; };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end); })();
/* ชุดตัวเลขพีทาโกรัส: พีระมิดฐานสี่เหลี่ยมจัตุรัส [ด้านฐาน a, สูง h, สูงเอียง l] (a/2, h, l) · กรวย [r, h, l] */
const PYC_SQ = [[6, 4, 5], [12, 8, 10], [10, 12, 13], [16, 15, 17], [18, 12, 15], [24, 5, 13], [8, 3, 5], [16, 6, 10], [24, 16, 20]];
const PYC_CN = [[7, 24, 25], [14, 48, 50], [21, 20, 29], [21, 28, 35], [28, 21, 35]];
const PYC_TR = [[5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 5, 13], [3, 4, 5], [12, 16, 20], [20, 21, 29]];

/* ---------- พีระมิดฐานรูป n เหลี่ยมด้านเท่า (ภาพแบบเอียง ความลึกไปทางขวาบน) ----------
   o = { W H n base: 'rect' [w, d] · lab: { a, h, l, e } · show: ['h','l','e'] · hl: 'base'|'side'|'face' · col } */
function pycPyr(o = {}) {
  const W = o.W || 360, H = o.H || 260, n = o.n || 4, Hh = o.hgt ?? 1.5, pad = o.pad ?? 30;
  let B; if (o.rect) { const [w, d] = o.rect; B = [[-w / 2, 0, -d / 2], [w / 2, 0, -d / 2], [w / 2, 0, d / 2], [-w / 2, 0, d / 2]]; }
  else { const s = n > 4 ? 1.7 : 2.6, R = s / (2 * Math.sin(Math.PI / n)), r0 = -Math.PI / 2 - Math.PI / n; B = Array.from({ length: n }, (_, i) => { const a = r0 + i * 2 * Math.PI / n; return [R * Math.cos(a), 0, R * Math.sin(a)]; }); }
  const yw = o.yaw || 0, tl = o.tilt ?? .3; if (yw) B = B.map(p => [p[0] * Math.cos(yw) - p[2] * Math.sin(yw), p[1], p[0] * Math.sin(yw) + p[2] * Math.cos(yw)]);
  const off = o.off || [0, 0], A = [off[0], Hh * 1.6, off[1]], O = [A[0], 0, A[2]], Pj = p => [p[0] + .42 * p[2], -(p[1] + tl * p[2])], V = [...B, A];
  const all = V.map(Pj), xs = all.map(p => p[0]), ys = all.map(p => p[1]), k = Math.min((W - 2 * pad) / (Math.max(...xs) - Math.min(...xs)), (H - 2 * pad) / (Math.max(...ys) - Math.min(...ys))), ox = W / 2 - (Math.max(...xs) + Math.min(...xs)) / 2 * k, oy = H / 2 - (Math.max(...ys) + Math.min(...ys)) / 2 * k + (o.dy || 0);
  const X = p => { const q = Pj(p); return [ox + q[0] * k, oy + q[1] * k]; }, f = p => `${s9r1(X(p)[0])} ${s9r1(X(p)[1])}`, d = [-.42, -tl, 1];
  const cen = [off[0] / 4, Hh * .4, off[1] / 4], faces = [{ v: B.map((_, i) => i), base: 1 }, ...B.map((_, i) => ({ v: [i, (i + 1) % B.length, B.length] }))];
  faces.forEach(F => { const P = F.v.map(i => V[i]), u = s9sub(P[1], P[0]), w2 = s9sub(P[2], P[0]); let nn = s9cross(u, w2); const c = s9mean(P); if (s9dot(nn, s9sub(c, cen)) < 0) nn = nn.map(x => -x); F.vis = s9dot(nn, d) < -1e-9; F.c = c; F.lum = .93 + .2 * Math.max(0, s9dot(nn, PYC_LT) / (Math.hypot(...nn) || 1)); });
  const bx = B.map(p => X(p)[0]); let s = pycShadow(X([0, 0, 0])[0] + 8, Math.max(...B.map(p => X(p)[1])) + 4, (Math.max(...bx) - Math.min(...bx)) / 2 + 12);
  faces.filter(F => F.vis).forEach(F => { const fill = F.base ? (o.hl === 'base' ? '#FBC7D8' : PYC.base) : (o.hl === 'side' || (o.hl === 'face' && F === faces.filter(G => G.vis && !G.base).sort((p, q) => q.c[2] - p.c[2])[0] === F) ? '#BDEBD2' : PYC.side);
    s += `<path d="M${F.v.map(i => f(V[i])).join(' L')} Z" fill="${s9shade(o.col && !F.base ? o.col : fill, F.lum)}" stroke="${PYC.ink}" stroke-width="2.4" stroke-linejoin="round"/>`; });
  const edges = new Map(); faces.forEach(F => F.v.forEach((a, i) => { const b = F.v[(i + 1) % F.v.length], key = Math.min(a, b) + '-' + Math.max(a, b); const e = edges.get(key) || []; e.push(F); edges.set(key, e); }));
  edges.forEach((fs, key) => { if (fs.some(F => F.vis)) return; const [a, b] = key.split('-').map(Number); s += `<path d="M${f(V[a])} L${f(V[b])}" stroke="${PYC.hid}" stroke-width="1.6" stroke-dasharray="6 5"/>`; });
  /* หน้าหน้าสุดที่มองเห็น สำหรับความสูงเอียง */
  const fr = faces.filter(F => F.vis && !F.base).sort((p, q) => (q.c[0] - .6 * q.c[2]) - (p.c[0] - .6 * p.c[2]))[0], /* หน้าขวาหน้า: เส้นความสูงเอียงไม่ทับเส้นความสูง */ M = fr ? s9mean([V[fr.v[0]], V[fr.v[1]]]) : B[0];
  const show = o.show || [], lab = o.lab || {};
  if (show.includes('h')) { s += `<path d="M${f(A)} L${f(O)}" stroke="${PYC.h}" stroke-width="3" stroke-dasharray="7 5"/><circle cx="${s9r1(X(O)[0])}" cy="${s9r1(X(O)[1])}" r="3.5" fill="${PYC.h}"/>`;
    const q = .22, u1 = s9sub(M, O), ul = Math.hypot(...u1), e1 = u1.map(v => v / ul * q), P1 = [O[0] + e1[0], O[1] + e1[1], O[2] + e1[2]], P2 = [P1[0], P1[1] + q, P1[2]], P3 = [O[0], O[1] + q, O[2]]; s += `<path d="M${f(P1)} L${f(P2)} L${f(P3)}" fill="none" stroke="${PYC.h}" stroke-width="1.8"/>`;
    if (lab.h) s += pycT(X(s9mean([A, O]))[0] - 10, X(s9mean([A, O]))[1] + 6, lab.h, PYC.h, 'end'); }
  if (show.includes('l')) { s += `<path d="M${f(A)} L${f(M)}" stroke="${PYC.l}" stroke-width="3.4"/>`; const q = .2, u1 = s9sub(V[fr.v[1]], M), ul = Math.hypot(...u1), e1 = u1.map(v => v / ul * q), u2 = s9sub(A, M), l2 = Math.hypot(...u2), e2 = u2.map(v => v / l2 * q);
    s += `<path d="M${f([M[0] + e1[0], M[1] + e1[1], M[2] + e1[2]])} L${f([M[0] + e1[0] + e2[0], M[1] + e1[1] + e2[1], M[2] + e1[2] + e2[2]])} L${f([M[0] + e2[0], M[1] + e2[1], M[2] + e2[2]])}" fill="none" stroke="${PYC.l}" stroke-width="1.8"/>`;
    if (lab.l) s += pycT(X(s9mean([A, M]))[0] + 12, X(s9mean([A, M]))[1] + 4, lab.l, PYC.l, 'start'); }
  if (show.includes('e')) { const b0 = V[fr.v[1]]; s += `<path d="M${f(A)} L${f(b0)}" stroke="${PYC.r}" stroke-width="3.4"/>`; if (lab.e) s += pycT(X(s9mean([A, b0]))[0] + 12, X(s9mean([A, b0]))[1], lab.e, PYC.r, 'start'); }
  if (show.includes('hl')) s += `<path d="M${f(O)} L${f(M)}" stroke="${PYC.r}" stroke-width="2.6" stroke-dasharray="5 4"/>` + (lab.hl ? pycT(X(s9mean([O, M]))[0], X(s9mean([O, M]))[1] + 20, lab.hl, PYC.r) : '');
  if (lab.a && fr) { const a = X(V[fr.v[0]]), b = X(V[fr.v[1]]); s += pycT((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 24, lab.a, PYC.ink); }
  if (lab.d && o.rect) { const a = X(B[1]), b = X(B[2]); s += pycT((a[0] + b[0]) / 2 + 22, (a[1] + b[1]) / 2 + 6, lab.d, PYC.ink, 'start'); }
  if (o.apex) s += `<circle cx="${s9r1(X(A)[0])}" cy="${s9r1(X(A)[1])}" r="6" fill="${PYC.r}" stroke="#fff" stroke-width="2"/>` + pycT(X(A)[0], X(A)[1] - 12, 'จุดยอด', PYC.r);
  return pycSvg(W, H, s, pycReg(pycPyr, o));
}
/* ---------- กรวยตั้ง: o = { r h l d: ป้าย · show: ['r','h','l','d'] · col } ---------- */
function pycCone(rr = 3, hh = 4, o = {}) {
  const W = o.W || 340, H = o.H || 260, pad = o.pad ?? 36, e = o.tilt ?? .3, yw = o.yaw || 0, k = Math.min((W - 2 * pad - 90) / (2 * rr), (H - 2 * pad) / (hh + rr * e)), R = rr * k, ry = R * e, Hp = hh * k, cx = W / 2 - 30, yB = H / 2 + Hp / 2, yA = yB - Hp, col = o.col || PYC.cone;
  const t = Math.min(.95, ry / Math.max(1, Hp)), tx = R * Math.sqrt(1 - t * t), ty = ry * t; /* จุดสัมผัสของเส้นขอบ (โดยประมาณ) */
  const gid = 'pycc' + (++pycFigN), E = [cx + R * Math.cos(yw), yB + ry * Math.sin(yw)], back = Math.sin(yw) < -.05;
  let s = pycShadow(cx + 8, yB + ry * .6, R + 14) + `<defs><linearGradient id="${gid}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${s9shade(col, 1.12)}"/><stop offset=".42" stop-color="${col}"/><stop offset="1" stop-color="${s9shade(col, .76)}"/></linearGradient></defs>`;
  s += `<path d="M${s9r1(cx)} ${s9r1(yA)} L${s9r1(cx - tx)} ${s9r1(yB - ty)} A${s9r1(R)} ${s9r1(ry)} 0 1 0 ${s9r1(cx + tx)} ${s9r1(yB - ty)} Z" fill="url(#${gid})" stroke="${PYC.ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
  s += `<path d="M${s9r1(cx - R)} ${s9r1(yB)} A${s9r1(R)} ${s9r1(ry)} 0 0 1 ${s9r1(cx + R)} ${s9r1(yB)}" fill="none" stroke="${PYC.hid}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
  const show = o.show || [];
  if (show.includes('h')) s += `<path d="M${s9r1(cx)} ${s9r1(yA)} V${s9r1(yB)}" stroke="${PYC.h}" stroke-width="3" stroke-dasharray="7 5"/><path d="M${s9r1(cx + 11)} ${s9r1(yB)} V${s9r1(yB - 11)} H${s9r1(cx)}" fill="none" stroke="${PYC.h}" stroke-width="1.8"/>` + (o.h ? pycT(cx - 10, (yA + yB) / 2 + 6, o.h, PYC.h, 'end') : '');
  if (show.includes('r')) s += `<path d="M${s9r1(cx)} ${s9r1(yB)} L${s9r1(E[0])} ${s9r1(E[1])}" stroke="${PYC.r}" stroke-width="3"${back ? ' stroke-dasharray="6 4"' : ''}/><circle cx="${s9r1(cx)}" cy="${s9r1(yB)}" r="3.5" fill="${PYC.ink}"/>` + (o.r ? pycT(cx + R / 2, yB + ry + 24, o.r, PYC.r) : '');
  if (show.includes('d')) s += `<path d="M${s9r1(cx - R)} ${s9r1(yB)} H${s9r1(cx + R)}" stroke="${PYC.r}" stroke-width="3"/>` + (o.d ? pycT(cx, yB + ry + 24, o.d, PYC.r) : '');
  if (show.includes('l')) s += `<path d="M${s9r1(cx)} ${s9r1(yA)} L${s9r1(E[0])} ${s9r1(E[1])}" stroke="${PYC.l}" stroke-width="3.6"${back ? ' stroke-dasharray="7 5"' : ''}/>` + (o.l ? pycT((cx + E[0]) / 2 + 14, (yA + yB) / 2 - 2, o.l, PYC.l, 'start') : '');
  if (o.apex) s += `<circle cx="${s9r1(cx)}" cy="${s9r1(yA)}" r="6" fill="${PYC.r}" stroke="#fff" stroke-width="2"/>` + pycT(cx, yA - 12, 'จุดยอด', PYC.r);
  if (o.cut) s += `<path d="M${s9r1(cx - R)} ${s9r1(yB)} A${s9r1(R)} ${s9r1(ry)} 0 0 0 ${s9r1(cx + R)} ${s9r1(yB)}" fill="none" stroke="${PYC.r}" stroke-width="3"/>`;
  return pycSvg(W, H, s, pycReg(o2 => pycCone(rr, hh, o2), o));
}
/* ---------- ทรงกลม: o = { r d: ป้าย · show ['r','d','c'] · half (ครึ่งทรงกลม) } ---------- */
function pycSph(o = {}) {
  const W = o.W || 300, H = o.H || 250, cx = W / 2 - (o.r || o.d ? 20 : 0), cy = H / 2 + (o.half ? 40 : 0), R = Math.min(W, H) / 2 - 34, ry = R * (o.tilt ?? .28), col = o.col || PYC.sph, yw = o.yaw || 0, E = [cx + R * Math.cos(yw), cy + ry * Math.sin(yw)];
  const id = 'pycg' + Math.random().toString(36).slice(2, 7);
  let s = (o.half ? '' : pycShadow(cx + 6, cy + R + 6, R * .9)) + `<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="${col}"/><stop offset="1" stop-color="${s9shade(col, .75)}"/></radialGradient></defs>`;
  s += o.half ? `<path d="M${s9r1(cx - R)} ${s9r1(cy)} A${s9r1(R)} ${s9r1(R)} 0 0 1 ${s9r1(cx + R)} ${s9r1(cy)} A${s9r1(R)} ${s9r1(ry)} 0 0 1 ${s9r1(cx - R)} ${s9r1(cy)} Z" fill="url(#${id})" stroke="${PYC.ink}" stroke-width="2.4"/><ellipse cx="${s9r1(cx)}" cy="${s9r1(cy)}" rx="${s9r1(R)}" ry="${s9r1(ry)}" fill="${s9shade(col, 1.1)}" stroke="${PYC.ink}" stroke-width="2.2"/>`
    : `<circle cx="${s9r1(cx)}" cy="${s9r1(cy)}" r="${s9r1(R)}" fill="url(#${id})" stroke="${PYC.ink}" stroke-width="2.4"/><path d="M${s9r1(cx - R)} ${s9r1(cy)} A${s9r1(R)} ${s9r1(ry)} 0 0 0 ${s9r1(cx + R)} ${s9r1(cy)}" fill="none" stroke="${PYC.ink}" stroke-width="1.6"/><path d="M${s9r1(cx - R)} ${s9r1(cy)} A${s9r1(R)} ${s9r1(ry)} 0 0 1 ${s9r1(cx + R)} ${s9r1(cy)}" fill="none" stroke="${PYC.hid}" stroke-width="1.4" stroke-dasharray="6 5"/>`;
  const show = o.show || (o.r ? ['r', 'c'] : o.d ? ['d', 'c'] : ['c']);
  if (show.includes('c')) s += `<circle cx="${s9r1(cx)}" cy="${s9r1(cy)}" r="4" fill="${PYC.ink}"/>` + (o.cl ? pycT(cx - 8, cy - 10, o.cl, PYC.ink, 'end') : '');
  if (show.includes('r')) s += `<path d="M${s9r1(cx)} ${s9r1(cy)} L${s9r1(E[0])} ${s9r1(E[1])}" stroke="${PYC.r}" stroke-width="3.2"/>` + (o.r ? pycT((cx + E[0]) / 2, (cy + E[1]) / 2 - 10, o.r, PYC.r) : '');
  if (show.includes('d')) s += `<path d="M${s9r1(cx - R)} ${s9r1(cy)} H${s9r1(cx + R)}" stroke="${PYC.l}" stroke-width="3.2"/>` + (o.d ? pycT(cx, cy - 10, o.d, PYC.l) : '');
  return pycSvg(W, H, s, pycReg(pycSph, o));
}
/* ---------- รูปคลี่พีระมิดฐานสี่เหลี่ยมจัตุรัส: ฐาน a + หน้าข้างสามเหลี่ยมสูงเอียง l ---------- */
function pycNetSq(a, l, o = {}) {
  const W = o.W || 360, H = o.H || 260, k = Math.min((W - 40) / (a + 2 * l), (H - 30) / (a + 2 * l)), A = a * k, L = l * k, cx = W / 2, cy = H / 2, x0 = cx - A / 2, y0 = cy - A / 2;
  let s = `<rect x="${s9r1(x0)}" y="${s9r1(y0)}" width="${s9r1(A)}" height="${s9r1(A)}" fill="${o.mono ? '#FFF3C4' : '#FBC7D8'}" stroke="${PYC.ink}" stroke-width="2.2"/>`;
  [[[x0, y0], [x0 + A, y0], [cx, y0 - L]], [[x0 + A, y0], [x0 + A, y0 + A], [x0 + A + L, cy]], [[x0 + A, y0 + A], [x0, y0 + A], [cx, y0 + A + L]], [[x0, y0 + A], [x0, y0], [x0 - L, cy]]].forEach(T3 => { s += `<path d="M${T3.map(p => `${s9r1(p[0])} ${s9r1(p[1])}`).join(' L')} Z" fill="${o.mono ? '#FFF3C4' : '#BDEBD2'}" stroke="${PYC.ink}" stroke-width="2.2"/>`; });
  if (o.a) s += pycT(cx, y0 + A / 2 + 7, o.a, PYC.ink);
  if (o.l) s += `<path d="M${s9r1(cx)} ${s9r1(y0)} V${s9r1(y0 - L)}" stroke="${PYC.l}" stroke-width="2.6" stroke-dasharray="6 4"/>` + pycT(cx + 8, y0 - L / 2 + 6, o.l, PYC.l, 'start');
  return pycSvg(W, H, s);
}
/* ---------- รูปคลี่กรวย: รูปเสี้ยววงกลม (รัศมี l มุม 360r/l) + ฐานวงกลม ---------- */
function pycSector(r, l, o = {}) {
  const W = o.W || 380, H = o.H || 260, th = 2 * Math.PI * r / l, k = Math.min((H - 40) / (l * (th > Math.PI ? 2 : 1.2) + 2 * r), (W - 40) / (2 * l + 2 * r)) * (o.z || 1), L = l * k, R = r * k, cx = W / 2 - R - 6, cy = 24 + (th > Math.PI ? L : L * .1);
  const a0 = Math.PI / 2 - th / 2, a1 = Math.PI / 2 + th / 2, p = a => [cx + L * Math.cos(a), cy + L * Math.sin(a)], P0 = p(a0), P1 = p(a1);
  let s = `<path d="M${s9r1(cx)} ${s9r1(cy)} L${s9r1(P0[0])} ${s9r1(P0[1])} A${s9r1(L)} ${s9r1(L)} 0 ${th > Math.PI ? 1 : 0} 1 ${s9r1(P1[0])} ${s9r1(P1[1])} Z" fill="${PYC.cone}" stroke="${PYC.ink}" stroke-width="2.2"/>`;
  s += `<circle cx="${s9r1(cx + Math.max(L, R) + R + 18)}" cy="${s9r1(cy + L * .55)}" r="${s9r1(R)}" fill="#FBC7D8" stroke="${PYC.ink}" stroke-width="2.2"/>`;
  if (o.l) s += `<path d="M${s9r1(cx)} ${s9r1(cy)} L${s9r1(P0[0])} ${s9r1(P0[1])}" stroke="${PYC.l}" stroke-width="3"/>` + pycT((cx + P0[0]) / 2 + 12, (cy + P0[1]) / 2, o.l, PYC.l, 'start');
  if (o.arc) s += pycT(cx, cy + L + 26, o.arc, PYC.r);
  if (o.r) s += pycT(cx + Math.max(L, R) + R + 18, cy + L * .55 + 6, o.r, PYC.ink);
  return pycSvg(W, H, s);
}

/* ---------- question types (เหมือนบท ม.2 ปริซึม: รูปซ้าย คำตอบขวา) ---------- */
const pycSay = t => cySay(String(t).replace(/√/g, ' รากที่สองของ '));
const pycK = (q, kind, sig, diff, say) => { const m0 = q.mount; return Object.assign(q, { __sig: `pyc${kind} ${sig}`, __kind: 'pyc' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'cyq', 'pycq'); return m0.call(this, bd, ctx); } }); };
const pycNum = (kind, o) => (o = cyQ(o), pycK(Q.tgNum({ q: o.q, fig: o.fig, a: typeof o.a === 'number' ? Math.round(o.a * 1000) / 1000 : o.a, unit: o.unit, hint: o.hint, sig: 'pyc' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, pycSay(o.q)));
const pycOpt = (kind, o) => { o = cyQ(o); const opts = [...new Set(o.opts.map(String))].slice(0, o.max || 3), r = String(o.right), op = opts.includes(r) ? opts : [r, ...opts.slice(0, -1)];
  return pycK(Q.tgOpt({ q: o.q, fig: o.fig, opts: op, right: r, hint: o.hint, sig: 'pyc' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, pycSay(o.q)); };
const pycTF = (text, ok, why, diff = 3) => pycK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, pycSay(text + ' ถูกต้องหรือไม่'));
const pycU = () => pycP(['ซม.', 'ม.']), pycU2 = u => u === 'ม.' ? 'ตร.ม.' : 'ตร.ซม.', pycU3 = u => u === 'ม.' ? 'ลบ.ม.' : 'ลบ.ซม.';
const pycF = (n, kind) => pycPyr({ n, W: 300, H: 230, ...kind });

/* =========================================================
   games ① … ⑳ (แต่ละด่านมีข้อ ≥ 10 ข้อ เกมสุ่ม 10 ข้อ เรียงง่าย → ยากตาม __diff)
   ========================================================= */
const pycUW = u => u === 'ม.' ? 'เมตร' : 'เซนติเมตร', pycUW2 = u => u === 'ม.' ? 'ตารางเมตร' : 'ตารางเซนติเมตร', pycUW3 = u => u === 'ม.' ? 'ลูกบาศก์เมตร' : 'ลูกบาศก์เซนติเมตร';
const PYC_K = [3, 4, 5, 6, 8];
/* ① รู้จักพีระมิด */
const pycG1 = () => { const n = pycP([3, 4, 5, 6]), m = pycP(PYC_K), w = pycP(['faces', 'edges', 'verts']), cnt = { faces: m + 1, edges: 2 * m, verts: m + 1 }[w], wt = { faces: 'หน้า', edges: 'สัน', verts: 'จุดยอด' }[w];
  const k = pycP(PYC_K), kd = PYC_K.filter(x => x !== k).sort((p, q) => Math.abs(p - k) - Math.abs(q - k)).slice(0, 2), m2 = pycP(PYC_K);
  return [
    pycOpt('name', { q: 'จากรูป รูปเรขาคณิตสามมิตินี้ชื่ออะไร', fig: pycF(n), opts: [`พีระมิดฐาน${PYC_TH[n]}`, `ปริซึม${PYC_TH[n]}`, `พีระมิดฐาน${PYC_TH[n === 6 ? 5 : n + 1]}`], right: `พีระมิดฐาน${PYC_TH[n]}`, hint: 'พีระมิดเรียกชื่อตามรูปฐาน', sig: n, diff: 1 }),
    pycOpt('apex', { q: 'จากรูป จุดสีแดงเรียกว่าอะไร', fig: pycF(4, { apex: 1 }), opts: ['จุดยอดของพีระมิด', 'จุดศูนย์กลางของฐาน', 'สันข้าง'], right: 'จุดยอดของพีระมิด', hint: 'จุดที่สันข้างทุกเส้นมาพบกัน', sig: 'ap', diff: 1 }),
    pycOpt('side', { q: 'หน้าข้างของพีระมิดทุกชนิดเป็นรูปอะไร', opts: ['รูปสามเหลี่ยม', 'รูปสี่เหลี่ยมมุมฉาก', 'รูปเดียวกับฐาน'], right: 'รูปสามเหลี่ยม', hint: 'หน้าข้างทุกหน้ามาพบกันที่จุดยอด', sig: 's', diff: 1 }),
    pycTF('พีระมิดมีฐาน 2 ฐานที่เท่ากันทุกประการ', false, 'พีระมิดมีฐานเดียว ส่วนปริซึมมีฐาน 2 ฐาน', 1),
    pycTF('สันข้างทุกเส้นของพีระมิดมาพบกันที่จุดยอด', true, 'จุดยอดอยู่นอกระนาบของฐาน สันข้างทุกเส้นพบกันที่จุดนี้', 2),
    pycOpt('edge', { q: 'สันของพีระมิดแบ่งได้เป็นกี่แบบ', opts: ['สันฐานและสันข้าง', 'สันบนและสันล่าง', 'มีแบบเดียว'], right: 'สันฐานและสันข้าง', hint: 'สันรอบฐาน กับสันที่ต่อจากมุมของฐานไปจุดยอด', sig: 'e', diff: 2 }),
    pycNum('cnt', { q: `พีระมิดฐาน${PYC_TH[m]}มี${wt}กี่${w === 'verts' ? 'จุด' : wt}`, fig: pycF(m), a: cnt, unit: w === 'verts' ? 'จุด' : wt, hint: 'ฐาน n เหลี่ยม: หน้า n + 1 · สัน 2n · จุดยอด n + 1', sig: m + w, diff: 3 }),
    pycOpt('cmp', { q: 'ข้อใดเป็นข้อแตกต่างระหว่างปริซึมกับพีระมิด', opts: ['ปริซึมมีฐาน 2 ฐาน พีระมิดมีฐานเดียวและมีจุดยอด', 'ปริซึมมีหน้าข้างเป็นรูปสามเหลี่ยม', 'พีระมิดไม่มีสัน'], right: 'ปริซึมมีฐาน 2 ฐาน พีระมิดมีฐานเดียวและมีจุดยอด', hint: 'นึกถึงกล่องกับหลังคาแหลม', sig: 'c', diff: 3 }),
    pycOpt('base', { q: `พีระมิดรูปหนึ่งมี ${2 * k} สัน ฐานเป็นรูปอะไร`, opts: [k, ...kd].map(x => `รูป${PYC_TH[x]}`), right: `รูป${PYC_TH[k]}`, hint: 'ฐาน n เหลี่ยมมี 2n สัน', sig: 'b' + k, diff: 4 }),
    pycTF('พีระมิดฐานสามเหลี่ยมมีหน้าทั้งหมด 4 หน้า สัน 6 สัน และจุดยอด 4 จุด', true, 'ฐาน n = 3: หน้า 4 · สัน 6 · จุดยอด 4', 4),
    pycNum('rev', { q: `พีระมิดรูปหนึ่งมีหน้าทั้งหมด ${m2 + 1} หน้า พีระมิดรูปนี้มีสันกี่สัน`, a: 2 * m2, unit: 'สัน', hint: `หน้า = n + 1 จึงได้ n = ${m2} แล้วสัน = 2n`, sig: 'rv' + m2, diff: 5 })
  ]; };

/* ② ความสูงตั้งฉากกับความสูงเอียง */
const pycG2 = () => { const [a, h, l] = pycP(PYC_SQ), [a2, h2, l2] = pycP(PYC_SQ), [a3, h3, l3] = pycP(PYC_SQ), u = pycU();
  return [
    pycOpt('idH', { q: 'จากรูป เส้นประสีม่วงคือความยาวใดของพีระมิด', fig: pycF(4, { show: ['h'] }), opts: ['ความสูงของพีระมิด (ตั้งฉากกับฐาน)', 'ความสูงเอียง', 'สันข้าง'], right: 'ความสูงของพีระมิด (ตั้งฉากกับฐาน)', hint: 'ลากจากจุดยอดตั้งฉากลงมาที่ฐาน', sig: 'h', diff: 1 }),
    pycOpt('idL', { q: 'จากรูป เส้นสีส้มบนหน้าข้างคือความยาวใด', fig: pycF(4, { show: ['l'] }), opts: ['ความสูงเอียง', 'ความสูงของพีระมิด', 'สันข้าง'], right: 'ความสูงเอียง', hint: 'ความสูงของหน้าข้างรูปสามเหลี่ยม ลากจากจุดยอดตั้งฉากกับสันฐาน', sig: 'l', diff: 1 }),
    pycOpt('idE', { q: 'จากรูป เส้นสีชมพูคือความยาวใด', fig: pycF(4, { show: ['e'] }), opts: ['สันข้าง', 'ความสูงเอียง', 'ความสูงของพีระมิด'], right: 'สันข้าง', hint: 'เส้นจากจุดยอดไปถึงมุมของฐาน', sig: 'e', diff: 2 }),
    pycOpt('useV', { q: 'การหา “ปริมาตร” ของพีระมิด ต้องใช้ความสูงแบบใด', opts: ['ความสูงตั้งฉาก (h)', 'ความสูงเอียง (l)', 'ความยาวสันข้าง'], right: 'ความสูงตั้งฉาก (h)', hint: 'ปริมาตร = ⅓ × พื้นที่ฐาน × ความสูงตั้งฉาก', sig: 'uv', diff: 2 }),
    pycOpt('useA', { q: 'การหา “พื้นที่หน้าข้าง” ของพีระมิด ต้องใช้ความสูงแบบใด', opts: ['ความสูงเอียง (l)', 'ความสูงตั้งฉาก (h)', 'ความกว้างของฐาน'], right: 'ความสูงเอียง (l)', hint: 'หน้าข้างเป็นสามเหลี่ยม ความสูงของสามเหลี่ยมคือความสูงเอียง', sig: 'ua', diff: 2 }),
    pycTF('ความสูงเอียงของพีระมิดยาวกว่าความสูงตั้งฉากเสมอ', true, 'ความสูงเอียงเป็นด้านตรงข้ามมุมฉากของสามเหลี่ยมมุมฉากที่มี h และครึ่งด้านฐานเป็นด้านประกอบมุมฉาก', 3),
    pycOpt('tri', { q: 'ความสูงตั้งฉาก h ความสูงเอียง l และครึ่งหนึ่งของด้านฐาน (ฐานจัตุรัส) เป็นด้านของรูปใด', opts: ['สามเหลี่ยมมุมฉาก ที่มี l เป็นด้านตรงข้ามมุมฉาก', 'สามเหลี่ยมด้านเท่า', 'สามเหลี่ยมมุมฉาก ที่มี h เป็นด้านตรงข้ามมุมฉาก'], right: 'สามเหลี่ยมมุมฉาก ที่มี l เป็นด้านตรงข้ามมุมฉาก', hint: 'h ตั้งฉากกับฐาน', sig: 't', diff: 3 }),
    pycNum('l', { q: `พีระมิดฐานสี่เหลี่ยมจัตุรัสยาวด้านละ ${a} ${u} สูง ${h} ${u} ความสูงเอียงยาวกี่${pycUW(u)}`, fig: pycF(4, { show: ['h', 'l', 'hl'], lab: { h: `${h}`, l: 'l = ?', hl: `${a / 2}` } }), a: l, unit: u, hint: `l² = h² + (a/2)² = ${h}² + ${a / 2}²`, sig: a + 'l', diff: 4 }),
    pycNum('h', { q: `พีระมิดฐานสี่เหลี่ยมจัตุรัสยาวด้านละ ${a2} ${u} ความสูงเอียง ${l2} ${u} พีระมิดสูงกี่${pycUW(u)}`, fig: pycF(4, { show: ['h', 'l', 'hl'], lab: { h: 'h = ?', l: `${l2}`, hl: `${a2 / 2}` } }), a: h2, unit: u, hint: `h² = l² − (a/2)² = ${l2}² − ${a2 / 2}²`, sig: a2 + 'h', diff: 5 }),
    pycNum('a', { q: `พีระมิดฐานสี่เหลี่ยมจัตุรัสสูง ${h3} ${u} ความสูงเอียง ${l3} ${u} ฐานยาวด้านละกี่${pycUW(u)}`, a: a3, unit: u, hint: `ครึ่งด้านฐาน = √(${l3}² − ${h3}²) = ${a3 / 2} แล้วคูณ 2`, sig: a3 + 'a', diff: 6 }),
    pycOpt('mist', { q: `นักเรียนหาความสูงเอียงของพีระมิดฐานจัตุรัสด้านละ ${a} ${u} สูง ${h} ${u} โดยคิด √(${h}² + ${a}²) ผิดตรงไหน`, opts: ['ต้องใช้ครึ่งหนึ่งของด้านฐาน ไม่ใช่ด้านฐานทั้งด้าน', 'ต้องลบ ไม่ใช่บวก', 'ถูกต้องแล้ว'], right: 'ต้องใช้ครึ่งหนึ่งของด้านฐาน ไม่ใช่ด้านฐานทั้งด้าน', hint: 'ความสูงเอียงลงมาที่จุดกึ่งกลางของสันฐาน', sig: 'm', diff: 6 })
  ]; };

/* ③ พื้นที่ฐานและพื้นที่หน้าข้าง */
const pycG3 = () => { const [a, , l] = pycP(PYC_SQ), b = pycR(4, 12), hb = pycR(2, 9) * 2, w = pycR(4, 10), d = pycR(w + 1, 14), u = pycU(), tb = pycP([[6, 4], [10, 6], [8, 5], [12, 7]]), k6 = pycP([12, 15, 18, 20]), s3 = pycP([6, 8, 10]), l3 = pycP([9, 12, 15]), M = PYC_SQ[1];
  return [
    pycNum('tri', { q: `รูปสามเหลี่ยมฐาน ${b} ${u} สูง ${hb} ${u} มีพื้นที่กี่${pycUW2(u)}`, a: b * hb / 2, unit: pycU2(u), hint: 'พื้นที่สามเหลี่ยม = ½ × ฐาน × สูง', sig: b + ',' + hb, diff: 1 }),
    pycNum('sq', { q: `ฐานของพีระมิดเป็นรูปสี่เหลี่ยมจัตุรัสยาวด้านละ ${a} ${u} พื้นที่ฐานเท่ากับกี่${pycUW2(u)}`, fig: pycF(4, { hl: 'base', lab: { a: `${a} ${u}` } }), a: a * a, unit: pycU2(u), hint: 'พื้นที่จัตุรัส = ด้าน × ด้าน', sig: 'sq' + a, diff: 1 }),
    pycNum('rect', { q: `ฐานพีระมิดเป็นรูปสี่เหลี่ยมผืนผ้ากว้าง ${w} ${u} ยาว ${d} ${u} พื้นที่ฐานเท่ากับกี่${pycUW2(u)}`, fig: pycPyr({ rect: [2.4, 1.6], W: 300, H: 230, hl: 'base', lab: { a: `${d}`, d: `${w}` } }), a: w * d, unit: pycU2(u), hint: 'กว้าง × ยาว', sig: 'r' + w + d, diff: 2 }),
    pycNum('face', { q: `พีระมิดฐานจัตุรัสด้านละ ${a} ${u} ความสูงเอียง ${l} ${u} หน้าข้าง 1 หน้ามีพื้นที่กี่${pycUW2(u)}`, fig: pycF(4, { show: ['l'], hl: 'face', lab: { a: `${a}`, l: `${l}` } }), a: a * l / 2, unit: pycU2(u), hint: 'หน้าข้างเป็นสามเหลี่ยม ฐาน = ด้านฐาน สูง = ความสูงเอียง', sig: 'f' + a, diff: 3 }),
    pycNum('triB', { q: `ฐานพีระมิดเป็นรูปสามเหลี่ยมฐาน ${tb[0]} ${u} สูง ${tb[1]} ${u} พื้นที่ฐานเท่ากับกี่${pycUW2(u)}`, fig: pycF(3, { hl: 'base' }), a: tb[0] * tb[1] / 2, unit: pycU2(u), hint: '½ × ฐาน × สูง ของรูปสามเหลี่ยมที่เป็นฐาน', sig: 'tb' + tb, diff: 3 }),
    pycNum('all4', { q: `พีระมิดฐานจัตุรัสด้านละ ${a} ${u} ความสูงเอียง ${l} ${u} หน้าข้างทั้ง 4 หน้ารวมกันมีพื้นที่กี่${pycUW2(u)}`, fig: pycNetSq(a, l, { a: `${a}`, l: `${l}`, W: 300, H: 230 }), a: 2 * a * l, unit: pycU2(u), hint: `4 × (½ × ${a} × ${l})`, sig: 'a4' + a, diff: 4 }),
    pycOpt('which', { q: 'พื้นที่หน้าข้างทั้ง 4 หน้าของพีระมิดฐานจัตุรัสด้าน a ความสูงเอียง l หาได้จากข้อใด', opts: ['4 × ½ × a × l = 2al', 'a × l', '4 × a × l'], right: '4 × ½ × a × l = 2al', hint: 'หน้าข้างเป็นสามเหลี่ยม 4 หน้าเท่ากัน', sig: 'w', diff: 4 }),
    pycNum('hexB', { q: `ฐานพีระมิดเป็นรูปหกเหลี่ยมด้านเท่า แบ่งเป็นสามเหลี่ยมด้านเท่าได้ 6 รูป รูปละ ${k6} ${pycU2(u)} พื้นที่ฐานเท่ากับกี่${pycUW2(u)}`, fig: pycF(6, { hl: 'base' }), a: 6 * k6, unit: pycU2(u), hint: '6 × พื้นที่สามเหลี่ยม 1 รูป', sig: 'hx' + k6, diff: 4 }),
    pycOpt('mistH', { q: `หาพื้นที่หน้าข้าง 1 หน้าของพีระมิดฐานจัตุรัสด้าน ${M[0]} ซม. สูง ${M[1]} ซม. ความสูงเอียง ${M[2]} ซม. ได้ ½ × ${M[0]} × ${M[1]} ผิดตรงไหน`, opts: ['ต้องใช้ความสูงเอียง ไม่ใช่ความสูงของพีระมิด', 'ไม่ต้องคูณ ½', 'ต้องใช้ด้านฐาน 2 เท่า'], right: 'ต้องใช้ความสูงเอียง ไม่ใช่ความสูงของพีระมิด', hint: 'ความสูงของหน้าสามเหลี่ยม = ความสูงเอียง', sig: 'mh', diff: 5 }),
    pycNum('lat3', { q: `พีระมิดฐานสามเหลี่ยมด้านเท่ายาวด้านละ ${s3} ${u} ความสูงเอียง ${l3} ${u} หน้าข้างทั้งหมดรวมกันมีพื้นที่กี่${pycUW2(u)}`, fig: pycF(3, { show: ['l'] }), a: 3 * s3 * l3 / 2, unit: pycU2(u), hint: '3 × (½ × ด้านฐาน × ความสูงเอียง)', sig: 'l3' + s3 + l3, diff: 5 })
  ]; };

/* ④ พื้นที่ผิวของพีระมิด */
const pycG4 = () => { const [a, h, l] = pycP(PYC_SQ), [a2, , l2] = pycP(PYC_SQ), [a3, h3, l3] = pycP(PYC_SQ), u = pycU(), s3 = pycP([6, 8, 10]), L3 = pycP([9, 12, 15]), s6 = pycP([4, 6, 8]), L6 = pycP([10, 12]), [ta, , tl] = pycP(PYC_SQ.slice(0, 5));
  return [
    pycOpt('lat', { q: '“พื้นที่ผิวข้าง” ของพีระมิด หมายถึงข้อใด', opts: ['พื้นที่หน้าข้างทุกหน้ารวมกัน ไม่รวมฐาน', 'พื้นที่ทุกหน้ารวมฐาน', 'พื้นที่ฐานอย่างเดียว'], right: 'พื้นที่หน้าข้างทุกหน้ารวมกัน ไม่รวมฐาน', hint: 'ผิวข้าง = รอบข้าง', sig: 'lat', diff: 1 }),
    pycOpt('tot', { q: 'พื้นที่ผิวทั้งหมดของพีระมิดเท่ากับข้อใด', opts: ['พื้นที่ฐาน + พื้นที่ผิวข้าง', 'พื้นที่ผิวข้าง × 2', '⅓ × พื้นที่ฐาน × สูง'], right: 'พื้นที่ฐาน + พื้นที่ผิวข้าง', hint: 'ทุกหน้า: ฐาน 1 หน้า + หน้าข้างทั้งหมด', sig: 'tot', diff: 1 }),
    pycTF('พื้นที่ผิวข้างของพีระมิดฐานรูปหลายเหลี่ยมด้านเท่า = ½ × ความยาวรอบฐาน × ความสูงเอียง', true, 'หน้าข้าง n หน้า: n × ½ × ด้าน × l = ½ × (n × ด้าน) × l', 3),
    pycNum('L', { q: `พีระมิดฐานจัตุรัสด้านละ ${a} ${u} ความสูงเอียง ${l} ${u} มีพื้นที่ผิวข้างกี่${pycUW2(u)}`, fig: pycF(4, { show: ['l'], lab: { a: `${a}`, l: `${l}` } }), a: 2 * a * l, unit: pycU2(u), hint: `½ × (4 × ${a}) × ${l}`, sig: 'L' + a, diff: 3 }),
    pycNum('T', { q: `พีระมิดฐานจัตุรัสด้านละ ${a2} ${u} ความสูงเอียง ${l2} ${u} มีพื้นที่ผิวทั้งหมดกี่${pycUW2(u)}`, fig: pycNetSq(a2, l2, { a: `${a2}`, l: `${l2}`, W: 300, H: 230 }), a: a2 * a2 + 2 * a2 * l2, unit: pycU2(u), hint: `ฐาน ${a2}² + ผิวข้าง 2 × ${a2} × ${l2}`, sig: 'T' + a2, diff: 4 }),
    pycNum('L3', { q: `พีระมิดฐานสามเหลี่ยมด้านเท่ายาวด้านละ ${s3} ${u} ความสูงเอียง ${L3} ${u} มีพื้นที่ผิวข้างกี่${pycUW2(u)}`, fig: pycF(3, { show: ['l'] }), a: 3 * s3 * L3 / 2, unit: pycU2(u), hint: `½ × (3 × ${s3}) × ${L3}`, sig: 'L3' + s3 + L3, diff: 4 }),
    pycNum('L6', { q: `พีระมิดฐานหกเหลี่ยมด้านเท่ายาวด้านละ ${s6} ${u} ความสูงเอียง ${L6} ${u} มีพื้นที่ผิวข้างกี่${pycUW2(u)}`, fig: pycF(6, { show: ['l'] }), a: 3 * s6 * L6, unit: pycU2(u), hint: `½ × (6 × ${s6}) × ${L6}`, sig: 'L6' + s6 + L6, diff: 5 }),
    pycNum('tent', { story: `เต็นท์ทรงพีระมิดฐานจัตุรัสยาวด้านละ ${ta} ม. ความสูงเอียง ${tl} ม. ไม่มีผ้าปูพื้น`, q: 'ต้องใช้ผ้าทำเต็นท์กี่ตารางเมตร', a: 2 * ta * tl, unit: 'ตร.ม.', hint: 'ไม่มีพื้น = ใช้เฉพาะผิวข้าง', sig: 'tn' + ta, diff: 4 }),
    pycNum('Th', { q: `พีระมิดฐานจัตุรัสด้านละ ${a3} ${u} สูง ${h3} ${u} มีพื้นที่ผิวทั้งหมดกี่${pycUW2(u)}`, fig: pycF(4, { show: ['h'], lab: { a: `${a3}`, h: `${h3}` } }), a: a3 * a3 + 2 * a3 * l3, unit: pycU2(u), hint: `หาความสูงเอียงก่อน: l = √(${h3}² + ${a3 / 2}²) = ${l3}`, sig: 'Th' + a3, diff: 6 }),
    pycOpt('mist', { q: `หาพื้นที่ผิวทั้งหมดของพีระมิดฐานจัตุรัสด้าน ${a} ความสูงเอียง ${l} ได้ ${2 * a * l} ผิดตรงไหน`, opts: ['ลืมบวกพื้นที่ฐาน', 'ต้องหารด้วย 3', 'ต้องใช้ความสูงตั้งฉาก'], right: 'ลืมบวกพื้นที่ฐาน', hint: `${2 * a * l} คือผิวข้างอย่างเดียว`, sig: 'm' + a, diff: 5 }),
    pycNum('gift', { story: `กล่องของขวัญทรงพีระมิดฐานจัตุรัสด้านละ ${a} ซม. ความสูงเอียง ${l} ซม. ปิดทุกด้าน`, q: 'ต้องใช้กระดาษอย่างน้อยกี่ตารางเซนติเมตร', a: a * a + 2 * a * l, unit: 'ตร.ซม.', hint: 'ปิดทุกด้าน = พื้นที่ผิวทั้งหมด', sig: 'g' + a, diff: 5 })
  ]; };

/* ⑤ ปริมาตรของพีระมิด */
const pycG5 = () => { const [a, h, l] = pycP(PYC_SQ), u = pycU(), Vp = 3 * pycR(10, 90), B = pycP([24, 36, 45, 60, 72]), Hb = pycP([5, 7, 8, 10, 11]), w = pycR(3, 8), d = pycR(4, 9), hr = 3 * pycR(2, 5), tb = pycP([[6, 4, 9], [8, 6, 10], [10, 6, 12], [12, 5, 9]]), sq = pycP([[6, 4], [9, 10], [5, 6], [12, 8], [10, 12], [6, 7]]);
  return [
    pycOpt('rel', { q: 'ปริมาตรของพีระมิดสัมพันธ์กับปริซึมที่มีฐานเท่ากันและสูงเท่ากันอย่างไร', opts: ['พีระมิดเป็น ⅓ ของปริซึม', 'พีระมิดเป็น ½ ของปริซึม', 'เท่ากัน'], right: 'พีระมิดเป็น ⅓ ของปริซึม', hint: 'เทน้ำจากพีระมิด 3 ครั้งเต็มปริซึม', sig: 'rel', diff: 1 }),
    pycOpt('pour', { q: 'ตักน้ำด้วยภาชนะทรงพีระมิด เทลงภาชนะทรงปริซึมที่ฐานเท่ากันและสูงเท่ากัน ต้องเทกี่ครั้งจึงเต็ม', opts: ['3 ครั้ง', '2 ครั้ง', '4 ครั้ง'], right: '3 ครั้ง', hint: 'ปริมาตรพีระมิด = ⅓ ของปริซึม', sig: 'pour', diff: 2 }),
    pycTF('ปริมาตรพีระมิด = ⅓ × พื้นที่ฐาน × ความสูงตั้งฉาก', true, 'V = ⅓Bh', 2),
    pycOpt('unit', { q: 'ปริมาตรของพีระมิดที่วัดความยาวเป็นเซนติเมตร มีหน่วยเป็นข้อใด', opts: ['ลูกบาศก์เซนติเมตร', 'ตารางเซนติเมตร', 'เซนติเมตร'], right: 'ลูกบาศก์เซนติเมตร', hint: 'ปริมาตรคูณความยาว 3 ครั้ง', sig: 'u', diff: 2 }),
    pycNum('fromP', { q: `ปริซึมมีปริมาตร ${pycN(Vp)} ${pycU3(u)} พีระมิดที่มีฐานและความสูงเท่ากับปริซึมนี้มีปริมาตรกี่${pycUW3(u)}`, a: Vp / 3, unit: pycU3(u), hint: '⅓ ของปริซึม', sig: 'fp' + Vp, diff: 2 }),
    pycNum('Bh', { q: `พีระมิดมีพื้นที่ฐาน ${B} ${pycU2(u)} สูง ${Hb} ${u} มีปริมาตรกี่${pycUW3(u)}`, a: Math.round(B * Hb / 3 * 100) / 100, unit: pycU3(u), hint: `⅓ × ${B} × ${Hb}`, sig: 'bh' + B + Hb, diff: 3 }),
    pycNum('sq', { q: `พีระมิดฐานจัตุรัสด้านละ ${sq[0]} ${u} สูง ${sq[1]} ${u} มีปริมาตรกี่${pycUW3(u)}`, fig: pycF(4, { show: ['h'], lab: { a: `${sq[0]}`, h: `${sq[1]}` } }), a: sq[0] * sq[0] * sq[1] / 3, unit: pycU3(u), hint: `⅓ × ${sq[0]}² × ${sq[1]}`, sig: 'sq' + sq, diff: 4 }),
    pycNum('rect', { q: `พีระมิดฐานสี่เหลี่ยมผืนผ้ากว้าง ${w} ${u} ยาว ${d} ${u} สูง ${hr} ${u} มีปริมาตรกี่${pycUW3(u)}`, fig: pycPyr({ rect: [2.4, 1.6], W: 300, H: 230, show: ['h'], lab: { a: `${d}`, d: `${w}`, h: `${hr}` } }), a: w * d * hr / 3, unit: pycU3(u), hint: `⅓ × (${w} × ${d}) × ${hr}`, sig: 'r' + w + d + hr, diff: 4 }),
    pycNum('tri', { q: `พีระมิดฐานสามเหลี่ยม ฐานของสามเหลี่ยมยาว ${tb[0]} ${u} สูง ${tb[1]} ${u} พีระมิดสูง ${tb[2]} ${u} มีปริมาตรกี่${pycUW3(u)}`, fig: pycF(3, { show: ['h'] }), a: tb[0] * tb[1] / 2 * tb[2] / 3, unit: pycU3(u), hint: `พื้นที่ฐาน ½ × ${tb[0]} × ${tb[1]} แล้ว ⅓ × พื้นที่ฐาน × ${tb[2]}`, sig: 't' + tb, diff: 5 }),
    pycOpt('mist', { q: `หาปริมาตรพีระมิดฐานจัตุรัสด้าน ${a} สูง ${h} ความสูงเอียง ${l} ได้ ⅓ × ${a}² × ${l} ผิดตรงไหน`, opts: ['ต้องใช้ความสูงตั้งฉาก ไม่ใช่ความสูงเอียง', 'ไม่ต้องคูณ ⅓', 'ต้องใช้ด้านฐานครึ่งเดียว'], right: 'ต้องใช้ความสูงตั้งฉาก ไม่ใช่ความสูงเอียง', hint: 'ปริมาตรใช้ h', sig: 'm' + a, diff: 5 }),
    pycNum('fromL', { q: `พีระมิดฐานจัตุรัสด้านละ ${a} ${u} ความสูงเอียง ${l} ${u} มีปริมาตรกี่${pycUW3(u)}`, fig: pycF(4, { show: ['l'], lab: { a: `${a}`, l: `${l}` } }), a: a * a * h / 3, unit: pycU3(u), hint: `หาความสูงก่อน: h = √(${l}² − ${a / 2}²) = ${h}`, sig: 'fl' + a, diff: 6 })
  ]; };

/* ⑥ โจทย์ประยุกต์พีระมิด */
const pycG6 = () => { const [a, h, l] = pycP(PYC_SQ), u = pycU(), B = pycP([36, 48, 60, 72, 90]), hh = pycP([5, 6, 8, 10]), V = B * hh / 3, sq = pycP([[6, 4], [9, 10], [12, 8], [10, 12], [6, 7]]), Vq = sq[0] * sq[0] * sq[1] / 3, [ta, th, tl] = pycP(PYC_SQ.slice(0, 6)), pa = pycP([4, 6, 8]), ph = pycP([3, 6, 9]);
  return [
    pycOpt('need', { q: 'รู้ด้านฐานและความสูงเอียงของพีระมิดฐานจัตุรัส ต้องการหาปริมาตร ต้องทำอะไรก่อน', opts: ['หาความสูงตั้งฉากด้วยทฤษฎีบทพีทาโกรัส', 'คูณด้านฐานกับความสูงเอียงได้เลย', 'หาพื้นที่ผิวก่อน'], right: 'หาความสูงตั้งฉากด้วยทฤษฎีบทพีทาโกรัส', hint: 'ปริมาตรใช้ความสูงตั้งฉาก', sig: 'nd', diff: 3 }),
    pycOpt('re', { q: 'จาก V = ⅓Bh ถ้าต้องการหาความสูง h เขียนได้อย่างไร', opts: ['h = 3V ÷ B', 'h = V ÷ 3B', 'h = 3B ÷ V'], right: 'h = 3V ÷ B', hint: 'คูณ 3 ทั้งสองข้าง แล้วหารด้วย B', sig: 're', diff: 3 }),
    pycNum('h', { q: `พีระมิดมีปริมาตร ${V} ${pycU3(u)} พื้นที่ฐาน ${B} ${pycU2(u)} สูงกี่${pycUW(u)}`, a: hh, unit: u, hint: `h = 3 × ${V} ÷ ${B}`, sig: 'h' + V + B, diff: 4 }),
    pycNum('B', { q: `พีระมิดมีปริมาตร ${V} ${pycU3(u)} สูง ${hh} ${u} พื้นที่ฐานเท่ากับกี่${pycUW2(u)}`, a: B, unit: pycU2(u), hint: `B = 3 × ${V} ÷ ${hh}`, sig: 'B' + V + hh, diff: 4 }),
    pycNum('a', { q: `พีระมิดฐานจัตุรัสมีปริมาตร ${pycN(Vq)} ${pycU3(u)} สูง ${sq[1]} ${u} ฐานยาวด้านละกี่${pycUW(u)}`, a: sq[0], unit: u, hint: `a² = 3 × ${pycN(Vq)} ÷ ${sq[1]} = ${sq[0] * sq[0]}`, sig: 'a' + sq, diff: 6 }),
    pycNum('glass', { story: `ที่ทับกระดาษแก้วทรงพีระมิดฐานจัตุรัสด้านละ ${pa} ซม. สูง ${ph} ซม.`, q: 'ใช้แก้วกี่ลูกบาศก์เซนติเมตร', a: pa * pa * ph / 3, unit: 'ลบ.ซม.', hint: '⅓ × ด้านฐาน² × สูง', sig: 'gl' + pa + ph, diff: 3 }),
    pycNum('roof', { story: `หลังคาทรงพีระมิดฐานจัตุรัสด้านละ ${ta} ม. ความสูงเอียง ${tl} ม. ปูกระเบื้องเฉพาะด้านข้าง`, q: 'ต้องปูกระเบื้องกี่ตารางเมตร', a: 2 * ta * tl, unit: 'ตร.ม.', hint: 'หลังคา = ผิวข้าง', sig: 'rf' + ta, diff: 4 }),
    pycNum('Lh', { q: `พีระมิดฐานจัตุรัสด้านละ ${a} ${u} สูง ${h} ${u} มีพื้นที่ผิวข้างกี่${pycUW2(u)}`, a: 2 * a * l, unit: pycU2(u), hint: `หา l = √(${h}² + ${a / 2}²) = ${l} ก่อน แล้ว 2 × ${a} × ${l}`, sig: 'Lh' + a, diff: 6 }),
    pycNum('two', { story: `นำพีระมิดฐานจัตุรัสด้านละ ${sq[0]} ${u} สูง ${sq[1]} ${u} สองอันมาประกบฐานกัน`, q: `รูปที่ได้มีปริมาตรกี่${pycUW3(u)}`, a: 2 * Vq, unit: pycU3(u), hint: '2 × ปริมาตรพีระมิด 1 อัน', sig: 'tw' + sq, diff: 5 }),
    pycNum('cut', { story: `กล่องทรงลูกบาศก์ยาวด้านละ ${pa * 3} ${u} คว้านเนื้อในเป็นพีระมิดที่มีฐานเป็นหน้าล่างของกล่อง และจุดยอดอยู่กลางหน้าบน`, q: `เนื้อที่เหลือมีปริมาตรกี่${pycUW3(u)}`, a: (pa * 3) ** 3 * 2 / 3, unit: pycU3(u), hint: 'เหลือ = ปริมาตรกล่อง − ⅓ ของกล่อง = ⅔ ของกล่อง', sig: 'ct' + pa, diff: 6 }),
    pycNum('cost', { story: `กระดาษสีแผ่นละ 1 ตร.ซม. ราคา 0.5 บาท ห่อพีระมิดฐานจัตุรัสด้าน ${ta} ซม. ความสูงเอียง ${tl} ซม. ทุกด้าน`, q: 'ต้องจ่ายเงินกี่บาท', a: (ta * ta + 2 * ta * tl) / 2, unit: 'บาท', hint: 'พื้นที่ผิวทั้งหมด × 0.5', sig: 'cs' + ta, diff: 6 })
  ]; };

/* ⑦ รู้จักกรวย */
const pycCF = (o = {}) => pycCone(3, 4, { W: 300, H: 230, ...o });
const pycG7 = () => { const r = pycR(3, 15), d = 2 * pycR(4, 12), u = pycU();
  return [
    pycOpt('idR', { q: 'จากรูป เส้นสีชมพูที่ฐานคืออะไร', fig: pycCF({ show: ['r'] }), opts: ['รัศมีของฐาน', 'เส้นผ่านศูนย์กลาง', 'ความสูงเอียง'], right: 'รัศมีของฐาน', hint: 'จากจุดศูนย์กลางถึงขอบวงกลม', sig: 'r', diff: 1 }),
    pycOpt('idH', { q: 'จากรูป เส้นประสีม่วงคืออะไร', fig: pycCF({ show: ['h'] }), opts: ['ความสูงของกรวย', 'ความสูงเอียง', 'รัศมี'], right: 'ความสูงของกรวย', hint: 'จากจุดยอดตั้งฉากลงมาที่จุดศูนย์กลางของฐาน', sig: 'h', diff: 1 }),
    pycOpt('idL', { q: 'จากรูป เส้นสีส้มบนผิวข้างคืออะไร', fig: pycCF({ show: ['l'] }), opts: ['ความสูงเอียง', 'ความสูงของกรวย', 'เส้นผ่านศูนย์กลาง'], right: 'ความสูงเอียง', hint: 'จากจุดยอดไปยังขอบฐานตามผิวข้าง', sig: 'l', diff: 1 }),
    pycTF('กรวยมีฐานเป็นวงกลม 1 ฐาน และมีจุดยอด 1 จุด', true, 'กรวยคล้ายพีระมิดที่ฐานเป็นวงกลม', 1),
    pycNum('d', { q: `กรวยมีรัศมีของฐาน ${r} ${u} เส้นผ่านศูนย์กลางยาวกี่${pycUW(u)}`, a: 2 * r, unit: u, hint: 'd = 2r', sig: 'd' + r, diff: 1 }),
    pycNum('r', { q: `กรวยมีเส้นผ่านศูนย์กลางของฐาน ${d} ${u} รัศมียาวกี่${pycUW(u)}`, fig: pycCF({ show: ['d'], d: `${d} ${u}` }), a: d / 2, unit: u, hint: 'r = d ÷ 2', sig: 'r' + d, diff: 1 }),
    pycOpt('like', { q: 'กรวยกับพีระมิดเหมือนกันในข้อใด', opts: ['มีฐานเดียวและมีจุดยอด', 'มีฐานเป็นวงกลม', 'มีหน้าข้างเป็นรูปสามเหลี่ยม'], right: 'มีฐานเดียวและมีจุดยอด', hint: 'ต่างกันที่รูปฐาน', sig: 'lk', diff: 2 }),
    pycOpt('obj', { q: 'สิ่งของใดมีลักษณะเป็นกรวย', opts: ['กรวยจราจร', 'ลูกฟุตบอล', 'กระป๋องน้ำอัดลม'], right: 'กรวยจราจร', hint: 'ฐานวงกลมและปลายแหลม', sig: 'ob', diff: 1 }),
    pycOpt('longer', { q: 'ในกรวยรูปเดียวกัน ความสูงกับความสูงเอียง อันใดยาวกว่า', opts: ['ความสูงเอียง', 'ความสูง', 'ยาวเท่ากัน'], right: 'ความสูงเอียง', hint: 'ความสูงเอียงเป็นด้านตรงข้ามมุมฉาก', sig: 'lg', diff: 3 }),
    pycTF('ส่วนของเส้นตรงจากจุดยอดของกรวยไปยังจุดใดก็ได้บนขอบฐาน ยาวเท่ากันทุกเส้น', true, 'ในกรวยตรง เส้นเหล่านี้คือความสูงเอียง ยาวเท่ากันทุกเส้น', 3),
    pycOpt('apex', { q: 'จากรูป จุดสีแดงเรียกว่าอะไร', fig: pycCF({ apex: 1 }), opts: ['จุดยอด', 'จุดศูนย์กลางของฐาน', 'รัศมี'], right: 'จุดยอด', hint: 'จุดปลายแหลม', sig: 'ap', diff: 1 })
  ]; };

/* ⑧ l² = r² + h² */
const pycG8 = () => { const [r, h, l] = pycP(PYC_TR), [r2, h2, l2] = pycP(PYC_TR), [r3, h3, l3] = pycP(PYC_TR), [r4, h4, l4] = pycP(PYC_TR), [r5, h5, l5] = pycP(PYC_TR), u = pycU();
  return [
    pycOpt('eq', { q: 'ความสัมพันธ์ระหว่างรัศมี r ความสูง h และความสูงเอียง l ของกรวยเป็นอย่างไร', opts: ['l² = r² + h²', 'h² = r² + l²', 'l = r + h'], right: 'l² = r² + h²', hint: 'l เป็นด้านตรงข้ามมุมฉาก', sig: 'eq', diff: 2 }),
    pycOpt('ra', { q: 'มุมฉากของสามเหลี่ยมมุมฉากที่มีด้าน r, h, l อยู่ที่ใด', opts: ['ที่จุดศูนย์กลางของฐาน', 'ที่จุดยอด', 'ที่ขอบฐาน'], right: 'ที่จุดศูนย์กลางของฐาน', hint: 'ความสูงตั้งฉากกับรัศมีที่จุดศูนย์กลาง', sig: 'ra', diff: 2 }),
    pycTF('ความสูงเอียงของกรวยยาวกว่ารัศมีเสมอ', true, 'l เป็นด้านตรงข้ามมุมฉาก ยาวที่สุด', 2),
    pycNum('l', { q: `กรวยมีรัศมี ${r} ${u} สูง ${h} ${u} ความสูงเอียงยาวกี่${pycUW(u)}`, fig: pycCF({ show: ['r', 'h', 'l'], r: `${r}`, h: `${h}`, l: '?' }), a: l, unit: u, hint: `l = √(${r}² + ${h}²)`, sig: 'l' + r + h, diff: 3 }),
    pycNum('h', { q: `กรวยมีรัศมี ${r2} ${u} ความสูงเอียง ${l2} ${u} กรวยสูงกี่${pycUW(u)}`, fig: pycCF({ show: ['r', 'h', 'l'], r: `${r2}`, h: '?', l: `${l2}` }), a: h2, unit: u, hint: `h = √(${l2}² − ${r2}²)`, sig: 'h' + r2 + l2, diff: 4 }),
    pycNum('r', { q: `กรวยสูง ${h3} ${u} ความสูงเอียง ${l3} ${u} รัศมีของฐานยาวกี่${pycUW(u)}`, fig: pycCF({ show: ['r', 'h', 'l'], r: '?', h: `${h3}`, l: `${l3}` }), a: r3, unit: u, hint: `r = √(${l3}² − ${h3}²)`, sig: 'r' + h3 + l3, diff: 4 }),
    pycNum('hat', { story: `หมวกวันเกิดทรงกรวยมีรัศมีของฐาน ${r4} ซม. สูง ${h4} ซม.`, q: 'ความยาวจากปลายหมวกถึงขอบหมวก (ความสูงเอียง) กี่เซนติเมตร', a: l4, unit: 'ซม.', hint: 'l² = r² + h²', sig: 'ht' + r4, diff: 4 }),
    pycNum('dl', { q: `กรวยมีเส้นผ่านศูนย์กลาง ${2 * r5} ${u} ความสูงเอียง ${l5} ${u} กรวยสูงกี่${pycUW(u)}`, a: h5, unit: u, hint: `ใช้รัศมี ${r5} ก่อน: h = √(${l5}² − ${r5}²)`, sig: 'dl' + r5, diff: 6 }),
    pycNum('dh', { q: `กรวยมีเส้นผ่านศูนย์กลาง ${2 * r} ${u} สูง ${h} ${u} ความสูงเอียงยาวกี่${pycUW(u)}`, a: l, unit: u, hint: `ใช้รัศมี ${r} ไม่ใช่ ${2 * r}`, sig: 'dh' + r, diff: 5 }),
    pycOpt('mist', { q: `นักเรียนหาความสูงเอียงของกรวยรัศมี ${r} สูง ${h} ได้ ${r + h} ผิดตรงไหน`, opts: ['ต้องใช้ l = √(r² + h²) ไม่ใช่บวกกันตรง ๆ', 'ต้องลบกัน', 'ถูกต้องแล้ว'], right: 'ต้องใช้ l = √(r² + h²) ไม่ใช่บวกกันตรง ๆ', hint: 'ใช้ทฤษฎีบทพีทาโกรัส', sig: 'm' + r, diff: 5 }),
    pycOpt('mist2', { q: `นักเรียนหาความสูงของกรวยรัศมี ${r2} ความสูงเอียง ${l2} โดยคิด √(${l2}² + ${r2}²) ผิดตรงไหน`, opts: ['ต้องลบ: h = √(l² − r²)', 'ต้องหาร 2', 'ถูกต้องแล้ว'], right: 'ต้องลบ: h = √(l² − r²)', hint: 'หาด้านประกอบมุมฉาก ใช้การลบ', sig: 'm2' + r2, diff: 6 })
  ]; };

/* ⑨ พื้นที่ผิวข้างของกรวย πrl */
const pycG9 = () => { const [r, h, l] = pycP(PYC_CN), [r2, , l2] = pycP(PYC_CN), [r3, h3, l3] = pycP(PYC_CN), rr = pycP([7, 14, 21, 3.5]);
  return [
    pycOpt('shape', { q: 'ตัดผิวข้างของกรวยแล้วคลี่ออก จะได้รูปใด', fig: pycSector(3, 5, { W: 300, H: 230 }), opts: ['รูปเสี้ยววงกลม (คล้ายพัด)', 'รูปสี่เหลี่ยมผืนผ้า', 'รูปสามเหลี่ยม'], right: 'รูปเสี้ยววงกลม (คล้ายพัด)', hint: 'ผิวข้างโค้งรอบจุดยอด', sig: 'sh', diff: 1 }),
    pycOpt('rad', { q: 'รัศมีของรูปเสี้ยววงกลมที่ได้จากการคลี่ผิวข้างของกรวยเท่ากับข้อใด', opts: ['ความสูงเอียง l', 'ความสูง h', 'รัศมีของฐาน r'], right: 'ความสูงเอียง l', hint: 'จากจุดยอดไปถึงขอบ', sig: 'rd', diff: 2 }),
    pycOpt('arc', { q: 'ความยาวส่วนโค้งของรูปเสี้ยววงกลมนั้นเท่ากับข้อใด', opts: ['เส้นรอบวงของฐาน 2πr', 'รัศมีของฐาน', 'ความสูงเอียง'], right: 'เส้นรอบวงของฐาน 2πr', hint: 'ส่วนโค้งพันรอบฐานพอดี', sig: 'ac', diff: 2 }),
    pycNum('circ', { q: `ฐานของกรวยมีรัศมี ${rr} ซม. ส่วนโค้งของผิวข้างที่คลี่ออกยาวกี่เซนติเมตร ${PYC_PI}`, a: 2 * pycPI * rr, unit: 'ซม.', hint: 'ยาวเท่าเส้นรอบวงฐาน 2πr', sig: 'c' + rr, diff: 2 }),
    pycNum('L', { q: `กรวยมีรัศมี ${r} ซม. ความสูงเอียง ${l} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร ${PYC_PI}`, fig: pycCF({ show: ['r', 'l'], r: `${r}`, l: `${l}` }), a: pycPI * r * l, unit: 'ตร.ซม.', hint: 'πrl', sig: 'L' + r + l, diff: 3 }),
    pycNum('L2', { q: `กรวยมีรัศมี ${r2} ม. ความสูงเอียง ${l2} ม. มีพื้นที่ผิวข้างกี่ตารางเมตร ${PYC_PI}`, a: pycPI * r2 * l2, unit: 'ตร.ม.', hint: 'πrl', sig: 'L2' + r2 + l2, diff: 3 }),
    pycNum('dL', { q: `กรวยมีเส้นผ่านศูนย์กลาง ${2 * r} ซม. ความสูงเอียง ${l} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร ${PYC_PI}`, a: pycPI * r * l, unit: 'ตร.ซม.', hint: `ใช้รัศมี ${r}`, sig: 'dL' + r, diff: 4 }),
    pycNum('hat', { story: `หมวกทรงกรวยรัศมีของฐาน ${r3} ซม. ความสูงเอียง ${l3} ซม. (ไม่มีฐาน)`, q: `ใช้กระดาษทำหมวกกี่ตารางเซนติเมตร ${PYC_PI}`, a: pycPI * r3 * l3, unit: 'ตร.ซม.', hint: 'หมวกไม่มีฐาน = ผิวข้าง πrl', sig: 'ht' + r3, diff: 4 }),
    pycTF('ถ้ารัศมีเท่าเดิม แต่ความสูงเอียงเพิ่มเป็น 2 เท่า พื้นที่ผิวข้างของกรวยจะเพิ่มเป็น 2 เท่า', true, 'πrl เพิ่มตาม l', 4),
    pycNum('Lh', { q: `กรวยมีรัศมี ${r} ซม. สูง ${h} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร ${PYC_PI}`, fig: pycCF({ show: ['r', 'h'], r: `${r}`, h: `${h}` }), a: pycPI * r * l, unit: 'ตร.ซม.', hint: `หา l = √(${r}² + ${h}²) = ${l} ก่อน`, sig: 'Lh' + r, diff: 6 }),
    pycOpt('mist', { q: `หาพื้นที่ผิวข้างของกรวยรัศมี ${r} สูง ${h} ความสูงเอียง ${l} ได้ π × ${r} × ${h} ผิดตรงไหน`, opts: ['ต้องใช้ความสูงเอียง ไม่ใช่ความสูง', 'ต้องใช้ r²', 'ต้องคูณ ⅓'], right: 'ต้องใช้ความสูงเอียง ไม่ใช่ความสูง', hint: 'ผิวข้าง = πrl', sig: 'm' + r, diff: 5 })
  ]; };

/* ⑩ พื้นที่ผิวทั้งหมดของกรวย */
const pycG10 = () => { const [r, h, l] = pycP(PYC_CN), [r2, , l2] = pycP(PYC_CN), [r3, , l3] = pycP(PYC_CN), rr = pycP([7, 14, 21]);
  return [
    pycOpt('f', { q: 'พื้นที่ผิวทั้งหมดของกรวยเท่ากับข้อใด', opts: ['πr² + πrl', 'πrl', '⅓πr²h'], right: 'πr² + πrl', hint: 'ฐานวงกลม + ผิวข้าง', sig: 'f', diff: 1 }),
    pycNum('base', { q: `ฐานของกรวยมีรัศมี ${rr} ซม. พื้นที่ฐานเท่ากับกี่ตารางเซนติเมตร ${PYC_PI}`, a: pycPI * rr * rr, unit: 'ตร.ซม.', hint: 'πr²', sig: 'b' + rr, diff: 2 }),
    pycOpt('ice', { q: 'โคนไอศกรีม (กรวยที่ไม่มีฐาน) ใช้แป้งเท่ากับพื้นที่ใด', opts: ['พื้นที่ผิวข้างเท่านั้น', 'พื้นที่ผิวทั้งหมด', 'ปริมาตร'], right: 'พื้นที่ผิวข้างเท่านั้น', hint: 'ไม่มีฐาน', sig: 'ic', diff: 2 }),
    pycOpt('closed', { q: 'ที่ทับกระดาษทรงกรวยตันทาสีทุกด้าน ต้องหาพื้นที่ใด', opts: ['พื้นที่ผิวทั้งหมด', 'พื้นที่ผิวข้างเท่านั้น', 'พื้นที่ฐานเท่านั้น'], right: 'พื้นที่ผิวทั้งหมด', hint: 'ทาทุกด้าน รวมฐาน', sig: 'cl', diff: 2 }),
    pycNum('T', { q: `กรวยมีรัศมี ${r} ซม. ความสูงเอียง ${l} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${PYC_PI}`, fig: pycCF({ show: ['r', 'l'], r: `${r}`, l: `${l}` }), a: pycPI * r * (r + l), unit: 'ตร.ซม.', hint: `π × ${r}² + π × ${r} × ${l}`, sig: 'T' + r + l, diff: 4 }),
    pycNum('T2', { q: `กรวยมีรัศมี ${r2} ม. ความสูงเอียง ${l2} ม. มีพื้นที่ผิวทั้งหมดกี่ตารางเมตร ${PYC_PI}`, a: pycPI * r2 * (r2 + l2), unit: 'ตร.ม.', hint: 'πr(r + l)', sig: 'T2' + r2, diff: 4 }),
    pycNum('fromL', { q: `กรวยมีพื้นที่ผิวข้าง ${pycN(pycPI * r3 * l3)} ตร.ซม. รัศมีของฐาน ${r3} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${PYC_PI}`, a: pycPI * r3 * (r3 + l3), unit: 'ตร.ซม.', hint: `ผิวข้าง + π × ${r3}²`, sig: 'fl' + r3, diff: 4 }),
    pycTF('พื้นที่ผิวทั้งหมดของกรวย = πr(r + l)', true, 'แยกตัวประกอบ πr² + πrl', 3),
    pycOpt('mist', { q: `หาพื้นที่ผิวทั้งหมดของกรวยรัศมี ${r} ความสูงเอียง ${l} ได้ ${pycN(pycPI * r * l)} ผิดตรงไหน`, opts: ['ลืมบวกพื้นที่ฐาน πr²', 'ต้องคูณ ⅓', 'ต้องใช้ความสูงแทน'], right: 'ลืมบวกพื้นที่ฐาน πr²', hint: `${pycN(pycPI * r * l)} คือผิวข้างอย่างเดียว`, sig: 'm' + r, diff: 5 }),
    pycNum('Th', { q: `กรวยตันมีรัศมี ${r} ซม. สูง ${h} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${PYC_PI}`, a: pycPI * r * (r + l), unit: 'ตร.ซม.', hint: `หา l = ${l} ก่อน แล้ว πr(r + l)`, sig: 'Th' + r, diff: 6 })
  ]; };

/* ⑪ ปริมาตรของกรวย */
const PYC_CV = [[7, 24], [14, 48], [21, 20], [21, 28], [28, 21], [7, 12], [7, 9], [14, 6], [3.5, 12], [14, 15]];
const pycG11 = () => { const [r, h] = pycP(PYC_CV), [r2, h2] = pycP(PYC_CV), [rc, hc, lc] = pycP(PYC_CN), Vc = 3 * pycR(40, 300);
  return [
    pycOpt('rel', { q: 'ปริมาตรของกรวยสัมพันธ์กับทรงกระบอกที่มีรัศมีและความสูงเท่ากันอย่างไร', opts: ['กรวยเป็น ⅓ ของทรงกระบอก', 'กรวยเป็น ½ ของทรงกระบอก', 'กรวยเป็น ⅔ ของทรงกระบอก'], right: 'กรวยเป็น ⅓ ของทรงกระบอก', hint: 'เทน้ำจากกรวย 3 ครั้งเต็มทรงกระบอก', sig: 'rel', diff: 1 }),
    pycOpt('pour', { q: 'ใช้กรวยตักน้ำเทลงทรงกระบอกที่มีรัศมีและความสูงเท่ากัน ต้องเทกี่ครั้งจึงเต็ม', opts: ['3 ครั้ง', '2 ครั้ง', '4 ครั้ง'], right: '3 ครั้ง', hint: 'V กรวย = ⅓ V ทรงกระบอก', sig: 'p', diff: 1 }),
    pycOpt('f', { q: 'สูตรปริมาตรของกรวยคือข้อใด', opts: ['⅓πr²h', 'πr²h', 'πrl'], right: '⅓πr²h', hint: '⅓ ของทรงกระบอก', sig: 'f', diff: 1 }),
    pycNum('fromC', { q: `ทรงกระบอกมีปริมาตร ${pycN(Vc)} ลบ.ซม. กรวยที่มีรัศมีและความสูงเท่ากันมีปริมาตรกี่ลูกบาศก์เซนติเมตร`, a: Vc / 3, unit: 'ลบ.ซม.', hint: '⅓ ของทรงกระบอก', sig: 'fc' + Vc, diff: 2 }),
    pycNum('V', { q: `กรวยมีรัศมี ${r} ซม. สูง ${h} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PYC_PI}`, fig: pycCF({ show: ['r', 'h'], r: `${r}`, h: `${h}` }), a: pycPI * r * r * h / 3, unit: 'ลบ.ซม.', hint: `⅓ × 22/7 × ${r}² × ${h}`, sig: 'V' + r + h, diff: 3 }),
    pycNum('Vd', { q: `กรวยมีเส้นผ่านศูนย์กลาง ${2 * r2} ซม. สูง ${h2} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PYC_PI}`, a: pycPI * r2 * r2 * h2 / 3, unit: 'ลบ.ซม.', hint: `ใช้รัศมี ${r2}`, sig: 'Vd' + r2 + h2, diff: 4 }),
    pycTF('ถ้ารัศมีของกรวยเพิ่มเป็น 2 เท่า (ความสูงเท่าเดิม) ปริมาตรจะเพิ่มเป็น 4 เท่า', true, 'r² เพิ่มเป็น 2² = 4 เท่า', 4),
    pycOpt('unit', { q: 'ปริมาตรของกรวยที่วัดเป็นเมตรมีหน่วยใด', opts: ['ลูกบาศก์เมตร', 'ตารางเมตร', 'เมตร'], right: 'ลูกบาศก์เมตร', hint: 'ปริมาตร = ลูกบาศก์', sig: 'u', diff: 2 }),
    pycOpt('mist', { q: `หาปริมาตรกรวยรัศมี ${rc} สูง ${hc} ความสูงเอียง ${lc} ได้ ⅓ × π × ${rc}² × ${lc} ผิดตรงไหน`, opts: ['ต้องใช้ความสูง ไม่ใช่ความสูงเอียง', 'ต้องใช้ r ไม่ใช่ r²', 'ไม่ต้องคูณ ⅓'], right: 'ต้องใช้ความสูง ไม่ใช่ความสูงเอียง', hint: 'ปริมาตรใช้ h', sig: 'm' + rc, diff: 5 }),
    pycNum('Vl', { q: `กรวยมีรัศมี ${rc} ซม. ความสูงเอียง ${lc} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PYC_PI}`, fig: pycCF({ show: ['r', 'l'], r: `${rc}`, l: `${lc}` }), a: pycPI * rc * rc * hc / 3, unit: 'ลบ.ซม.', hint: `หา h = √(${lc}² − ${rc}²) = ${hc} ก่อน`, sig: 'Vl' + rc, diff: 6 })
  ]; };

/* ⑫ โจทย์ประยุกต์กรวย */
const pycG12 = () => { const [r, h] = pycP(PYC_CV.filter(t => t[1] % 3 === 0)), V = pycPI * r * r * h / 3, [rc, hc, lc] = pycP(PYC_CN), [r3, h3] = pycP([[7, 24], [14, 48], [21, 20], [14, 6], [7, 9]]), V3 = pycPI * r3 * r3 * h3 / 3, sand = pycP([[7, 3], [14, 3], [21, 4], [7, 6]]);
  return [
    pycOpt('first', { q: 'รู้ปริมาตรและรัศมีของกรวย ต้องการหาความสูง ใช้ข้อใด', opts: ['h = 3V ÷ (πr²)', 'h = V ÷ (πr²)', 'h = 3V × πr²'], right: 'h = 3V ÷ (πr²)', hint: 'จัดรูป V = ⅓πr²h', sig: 'fs', diff: 3 }),
    pycTF('กรวย 3 อันที่มีรัศมีและความสูงเท่ากับทรงกระบอก เทน้ำรวมกันได้เต็มทรงกระบอกพอดี', true, 'กรวย 1 อัน = ⅓ ของทรงกระบอก', 2),
    pycNum('h', { q: `กรวยมีปริมาตร ${pycN(V)} ลบ.ซม. รัศมี ${r} ซม. สูงกี่เซนติเมตร ${PYC_PI}`, a: h, unit: 'ซม.', hint: `h = 3 × ${pycN(V)} ÷ (22/7 × ${r}²)`, sig: 'h' + r + h, diff: 5 }),
    pycNum('r', { q: `กรวยมีปริมาตร ${pycN(V3)} ลบ.ซม. สูง ${h3} ซม. รัศมีของฐานยาวกี่เซนติเมตร ${PYC_PI}`, a: r3, unit: 'ซม.', hint: `r² = 3V ÷ (πh) = ${r3 * r3}`, sig: 'r' + r3 + h3, diff: 6 }),
    pycNum('mat', { story: `ทำฝาครอบโคมไฟทรงกรวย (ไม่มีฐาน) รัศมี ${rc} ซม. สูง ${hc} ซม.`, q: `ต้องใช้วัสดุกี่ตารางเซนติเมตร ${PYC_PI}`, a: pycPI * rc * lc, unit: 'ตร.ซม.', hint: `หา l = ${lc} ก่อน แล้ว πrl`, sig: 'mt' + rc, diff: 6 }),
    pycNum('sand', { story: `กองทรายทรงกรวยมีรัศมีของฐาน ${sand[0]} ม. สูง ${sand[1]} ม.`, q: `กองทรายมีปริมาตรกี่ลูกบาศก์เมตร ${PYC_PI}`, a: pycPI * sand[0] * sand[0] * sand[1] / 3, unit: 'ลบ.ม.', hint: '⅓πr²h', sig: 'sd' + sand, diff: 4 }),
    pycNum('cyl', { story: `เทน้ำเต็มกรวยรัศมี ${r} ซม. สูง ${h} ซม. ลงทรงกระบอกรัศมี ${r} ซม.`, q: 'น้ำในทรงกระบอกสูงกี่เซนติเมตร', a: h / 3, unit: 'ซม.', hint: 'ฐานเท่ากัน ปริมาตรกรวย = ⅓ ทรงกระบอกสูงเท่ากัน → น้ำสูง ⅓ ของ h', sig: 'cy' + r + h, diff: 5 }),
    pycOpt('cups', { q: 'มีน้ำเต็มทรงกระบอก ใช้กรวยที่รัศมีและความสูงเท่ากับทรงกระบอกตักออก ต้องตักกี่ครั้งน้ำจึงหมด', opts: ['3 ครั้ง', '2 ครั้ง', '6 ครั้ง'], right: '3 ครั้ง', hint: 'กรวย = ⅓ ทรงกระบอก', sig: 'cp', diff: 2 }),
    pycNum('cost', { story: `ทาสีผิวข้างของกรวยจราจรรัศมี ${rc} ซม. ความสูงเอียง ${lc} ซม. ค่าสี 1 บาทต่อ 11 ตร.ซม.`, q: `ค่าสีกี่บาท ${PYC_PI}`, a: pycPI * rc * lc / 11, unit: 'บาท', hint: 'ผิวข้าง πrl แล้วหารด้วย 11', sig: 'cs' + rc, diff: 6 }),
    pycOpt('which', { q: 'ทำกรวยกระดาษใส่ขนม ต้องการรู้ว่าใส่ขนมได้มากเท่าใด ต้องหาข้อใด', opts: ['ปริมาตร', 'พื้นที่ผิวข้าง', 'พื้นที่ผิวทั้งหมด'], right: 'ปริมาตร', hint: 'ใส่ได้มากเท่าใด = ความจุ', sig: 'wh', diff: 2 })
  ]; };

/* ⑬ รู้จักทรงกลม */
const pycSF = (o = {}) => pycSph({ W: 280, H: 230, ...o });
const pycG13 = () => { const r = pycR(3, 15), d = 2 * pycR(4, 15), u = pycU(), bx = pycP([12, 16, 20, 24, 30]);
  return [
    pycOpt('idR', { q: 'จากรูป เส้นสีชมพูคืออะไร', fig: pycSF({ show: ['r', 'c'] }), opts: ['รัศมีของทรงกลม', 'เส้นผ่านศูนย์กลาง', 'เส้นรอบวง'], right: 'รัศมีของทรงกลม', hint: 'จากจุดศูนย์กลางถึงผิว', sig: 'r', diff: 1 }),
    pycOpt('idD', { q: 'จากรูป เส้นสีส้มที่ผ่านจุดศูนย์กลางคืออะไร', fig: pycSF({ show: ['d', 'c'] }), opts: ['เส้นผ่านศูนย์กลาง', 'รัศมี', 'ความสูงเอียง'], right: 'เส้นผ่านศูนย์กลาง', hint: 'ผ่านจุดศูนย์กลาง ยาวจากผิวด้านหนึ่งถึงอีกด้าน', sig: 'd', diff: 1 }),
    pycOpt('idC', { q: 'จุดที่อยู่ห่างจากทุกจุดบนผิวทรงกลมเท่ากัน เรียกว่าอะไร', opts: ['จุดศูนย์กลาง', 'จุดยอด', 'ฐาน'], right: 'จุดศูนย์กลาง', hint: 'อยู่ตรงกลางทรงกลมพอดี', sig: 'c', diff: 1 }),
    pycNum('d', { q: `ทรงกลมมีรัศมี ${r} ${u} เส้นผ่านศูนย์กลางยาวกี่${pycUW(u)}`, a: 2 * r, unit: u, hint: 'd = 2r', sig: 'd' + r, diff: 1 }),
    pycNum('r', { q: `ลูกบอลมีเส้นผ่านศูนย์กลาง ${d} ${u} รัศมียาวกี่${pycUW(u)}`, fig: pycSF({ show: ['d', 'c'], d: `${d}` }), a: d / 2, unit: u, hint: 'r = d ÷ 2', sig: 'r' + d, diff: 1 }),
    pycTF('ทรงกลมไม่มีฐาน ไม่มีสัน และไม่มีจุดยอด', true, 'ทรงกลมมีแต่ผิวโค้งทั้งหมด', 1),
    pycTF('ทุกจุดบนผิวทรงกลมอยู่ห่างจากจุดศูนย์กลางเท่ากัน', true, 'ระยะนั้นคือรัศมี', 2),
    pycOpt('half', { q: 'ตัดทรงกลมผ่านจุดศูนย์กลางออกเป็นสองส่วนเท่ากัน แต่ละส่วนเรียกว่าอะไร', fig: pycSF({ half: 1 }), opts: ['ครึ่งทรงกลม', 'กรวย', 'ทรงกระบอก'], right: 'ครึ่งทรงกลม', hint: 'ครึ่งหนึ่งของทรงกลม', sig: 'hf', diff: 2 }),
    pycOpt('cut', { q: 'รอยตัดของทรงกลมที่ผ่านจุดศูนย์กลางเป็นรูปใด', opts: ['วงกลมที่มีรัศมีเท่ากับรัศมีของทรงกลม', 'วงรี', 'วงกลมที่เล็กกว่าทุกรอยตัดอื่น'], right: 'วงกลมที่มีรัศมีเท่ากับรัศมีของทรงกลม', hint: 'เป็นวงกลมที่ใหญ่ที่สุด', sig: 'ct', diff: 3 }),
    pycOpt('obj', { q: 'สิ่งของใดมีลักษณะเป็นทรงกลม', opts: ['ลูกปิงปอง', 'ไข่ไก่', 'ไอศกรีมโคน'], right: 'ลูกปิงปอง', hint: 'กลมเท่ากันทุกทิศทาง', sig: 'ob', diff: 1 }),
    pycNum('box', { story: `ลูกบอลใส่ในกล่องลูกบาศก์ยาวด้านละ ${bx} ซม. ได้พอดี (ผิวลูกบอลแตะทุกหน้า)`, q: 'ลูกบอลมีรัศมีกี่เซนติเมตร', a: bx / 2, unit: 'ซม.', hint: 'เส้นผ่านศูนย์กลาง = ด้านของกล่อง', sig: 'bx' + bx, diff: 3 })
  ]; };

/* ⑭ สำรวจพื้นที่ผิวทรงกลม */
const pycG14 = () => { const k = pycP([2, 3]), r = pycP([3, 5, 6, 7]), rr = pycP([7, 14]);
  return [
    pycOpt('f', { q: 'สูตรพื้นที่ผิวของทรงกลมรัศมี r คือข้อใด', opts: ['4πr²', 'πr²', '⁴⁄₃πr³'], right: '4πr²', hint: 'เท่ากับวงกลม 4 วง', sig: 'f', diff: 1 }),
    pycOpt('four', { q: 'พื้นที่ผิวของทรงกลม เท่ากับพื้นที่วงกลม (รัศมีเท่ากัน) กี่วง', opts: ['4 วง', '2 วง', '3 วง'], right: '4 วง', hint: 'ปอกเปลือกส้มแล้วเรียงลงวงกลมได้ 4 วงพอดี', sig: 'fo', diff: 2 }),
    pycOpt('piR', { q: `ทรงกลมรัศมี ${r} หน่วย มีพื้นที่ผิวเท่าใด (ตอบในรูป π)`, opts: [`${4 * r * r}π`, `${r * r}π`, `${2 * r * r}π`], right: `${4 * r * r}π`, hint: `4 × π × ${r}²`, sig: 'p' + r, diff: 3 }),
    pycNum('circ', { q: `วงกลมรัศมี ${rr} ซม. มีพื้นที่ ${pycN(pycPI * rr * rr)} ตร.ซม. ทรงกลมรัศมี ${rr} ซม. มีพื้นที่ผิวกี่ตารางเซนติเมตร`, a: 4 * pycPI * rr * rr, unit: 'ตร.ซม.', hint: '4 เท่าของวงกลม', sig: 'ci' + rr, diff: 3 }),
    pycNum('x', { q: `ถ้ารัศมีของทรงกลมเพิ่มเป็น ${k} เท่า พื้นที่ผิวจะเพิ่มเป็นกี่เท่า`, a: k * k, unit: 'เท่า', hint: `4π(${k}r)² = ${k * k} × 4πr²`, sig: 'x' + k, diff: 4 }),
    pycTF('ถ้ารัศมีเพิ่มเป็น 2 เท่า พื้นที่ผิวของทรงกลมเพิ่มเป็น 2 เท่า', false, 'พื้นที่ผิวขึ้นกับ r² จึงเพิ่มเป็น 4 เท่า', 4),
    pycOpt('cmp', { q: 'ทรงกลมรัศมี 3 กับทรงกลมรัศมี 6 พื้นที่ผิวต่างกันอย่างไร', opts: ['รัศมี 6 มีผิวเป็น 4 เท่า', 'รัศมี 6 มีผิวเป็น 2 เท่า', 'เท่ากัน'], right: 'รัศมี 6 มีผิวเป็น 4 เท่า', hint: '36π กับ 144π', sig: 'cm', diff: 4 }),
    pycNum('hem', { q: `ครึ่งทรงกลมรัศมี ${rr} ซม. มีพื้นที่ผิวโค้ง (ไม่รวมหน้าตัด) กี่ตารางเซนติเมตร ${PYC_PI}`, fig: pycSF({ half: 1 }), a: 2 * pycPI * rr * rr, unit: 'ตร.ซม.', hint: 'ครึ่งหนึ่งของ 4πr² = 2πr²', sig: 'hm' + rr, diff: 5 }),
    pycOpt('unit', { q: 'พื้นที่ผิวของลูกบอลที่วัดรัศมีเป็นเซนติเมตร มีหน่วยใด', opts: ['ตารางเซนติเมตร', 'ลูกบาศก์เซนติเมตร', 'เซนติเมตร'], right: 'ตารางเซนติเมตร', hint: 'พื้นที่ = ตาราง', sig: 'u', diff: 2 }),
    pycOpt('mist', { q: `หาพื้นที่ผิวทรงกลมรัศมี ${r} ได้ ${r * r}π ผิดตรงไหน`, opts: ['ลืมคูณ 4', 'ต้องใช้ r³', 'ถูกต้องแล้ว'], right: 'ลืมคูณ 4', hint: '4πr²', sig: 'm' + r, diff: 5 })
  ]; };

/* ⑮ หาพื้นที่ผิวทรงกลม */
const pycG15 = () => { const r = pycP([7, 14, 3.5, 21, 10.5]), d = pycP([7, 14, 28, 42, 21]), rA = pycP([7, 14, 21, 3.5]), rh = pycP([7, 14]), dome = pycP([7, 14]);
  return [
    pycNum('r', { q: `ทรงกลมรัศมี ${r} ซม. มีพื้นที่ผิวกี่ตารางเซนติเมตร ${PYC_PI}`, fig: pycSF({ r: `${r} ซม.` }), a: 4 * pycPI * r * r, unit: 'ตร.ซม.', hint: `4 × 22/7 × ${r}²`, sig: 'r' + r, diff: 2 }),
    pycNum('d', { q: `ลูกบอลเส้นผ่านศูนย์กลาง ${d} ซม. มีพื้นที่ผิวกี่ตารางเซนติเมตร ${PYC_PI}`, fig: pycSF({ show: ['d', 'c'], d: `${d} ซม.` }), a: pycPI * d * d, unit: 'ตร.ซม.', hint: `r = ${d / 2} แล้ว 4πr² (หรือ πd²)`, sig: 'd' + d, diff: 4 }),
    pycNum('inv', { q: `ทรงกลมมีพื้นที่ผิว ${pycN(4 * pycPI * rA * rA)} ตร.ซม. รัศมียาวกี่เซนติเมตร ${PYC_PI}`, a: rA, unit: 'ซม.', hint: `r² = พื้นที่ ÷ (4 × 22/7) = ${rA * rA}`, sig: 'iv' + rA, diff: 6 }),
    pycNum('ball', { story: 'ลูกบอลหนังรัศมี 10.5 ซม.', q: `ต้องใช้หนังหุ้มลูกบอลกี่ตารางเซนติเมตร ${PYC_PI}`, a: 4 * pycPI * 10.5 * 10.5, unit: 'ตร.ซม.', hint: '4πr²', sig: 'bl', diff: 4 }),
    pycNum('hemT', { q: `ครึ่งทรงกลมตันรัศมี ${rh} ซม. มีพื้นที่ผิวทั้งหมด (ผิวโค้ง + หน้าตัดวงกลม) กี่ตารางเซนติเมตร ${PYC_PI}`, fig: pycSF({ half: 1, r: `${rh}` }), a: 3 * pycPI * rh * rh, unit: 'ตร.ซม.', hint: '2πr² + πr² = 3πr²', sig: 'hT' + rh, diff: 6 }),
    pycOpt('mist', { q: `หาพื้นที่ผิวลูกบอลเส้นผ่านศูนย์กลาง 14 ซม. ได้ 4 × 22/7 × 14² = 2,464 ตร.ซม. ผิดตรงไหน`, opts: ['ต้องใช้รัศมี 7 ไม่ใช่ 14', 'ลืมคูณ 4', 'ต้องยกกำลังสาม'], right: 'ต้องใช้รัศมี 7 ไม่ใช่ 14', hint: 'r = d ÷ 2', sig: 'm', diff: 5 }),
    pycNum('dome', { story: `โดมครึ่งทรงกลมรัศมี ${dome} ม. ทาสีด้านนอก ค่าสีตารางเมตรละ 10 บาท`, q: `ค่าสีทั้งหมดกี่บาท ${PYC_PI}`, a: 2 * pycPI * dome * dome * 10, unit: 'บาท', hint: 'ผิวโค้งครึ่งทรงกลม 2πr² × 10', sig: 'dm' + dome, diff: 6 }),
    pycTF(`ทรงกลมรัศมี 7 ซม. มีพื้นที่ผิว 616 ตร.ซม. ${PYC_PI}`, true, '4 × 22/7 × 49 = 616', 3),
    pycNum('two', { q: `ลูกบอล 2 ลูกรัศมี ${rh} ซม. เท่ากัน รวมพื้นที่ผิวกี่ตารางเซนติเมตร ${PYC_PI}`, a: 8 * pycPI * rh * rh, unit: 'ตร.ซม.', hint: '2 × 4πr²', sig: 'tw' + rh, diff: 3 }),
    pycNum('r14', { q: `ทรงกลมรัศมี ${rA} ม. มีพื้นที่ผิวกี่ตารางเมตร ${PYC_PI}`, a: 4 * pycPI * rA * rA, unit: 'ตร.ม.', hint: '4πr²', sig: 'm' + rA, diff: 3 })
  ]; };

/* ⑯ สำรวจปริมาตรทรงกลม */
const pycG16 = () => { const r = pycP([6, 9, 12]), Vc = 3 * pycR(100, 900), k = pycP([2, 3]);
  return [
    pycOpt('f', { q: 'สูตรปริมาตรของทรงกลมรัศมี r คือข้อใด', opts: ['⁴⁄₃πr³', '4πr²', '⅓πr²h'], right: '⁴⁄₃πr³', hint: 'r ยกกำลังสาม (ลูกบาศก์)', sig: 'f', diff: 1 }),
    pycOpt('cyl', { q: 'ทรงกลมใส่ในทรงกระบอกได้พอดี (รัศมีเท่ากัน สูง 2r) ปริมาตรทรงกลมเป็นกี่ส่วนของทรงกระบอก', opts: ['⅔', '½', '⅓'], right: '⅔', hint: 'πr² × 2r = 2πr³ และ ⁴⁄₃πr³ = ⅔ × 2πr³', sig: 'cy', diff: 2 }),
    pycOpt('ratio', { q: 'กรวย ทรงกลม ทรงกระบอก ที่มีรัศมี r เท่ากัน และกรวยกับทรงกระบอกสูง 2r ปริมาตรเป็นอัตราส่วนเท่าใด', opts: ['1 : 2 : 3', '1 : 1 : 1', '1 : 3 : 4'], right: '1 : 2 : 3', hint: '⅔πr³ : ⁴⁄₃πr³ : 2πr³', sig: 'rt', diff: 4 }),
    pycNum('fromC', { q: `ทรงกระบอกที่ครอบทรงกลมได้พอดีมีปริมาตร ${pycN(Vc)} ลบ.ซม. ทรงกลมมีปริมาตรกี่ลูกบาศก์เซนติเมตร`, a: Vc * 2 / 3, unit: 'ลบ.ซม.', hint: '⅔ ของทรงกระบอก', sig: 'fc' + Vc, diff: 3 }),
    pycNum('x', { q: `ถ้ารัศมีของทรงกลมเพิ่มเป็น ${k} เท่า ปริมาตรจะเพิ่มเป็นกี่เท่า`, a: k ** 3, unit: 'เท่า', hint: `(${k}r)³ = ${k ** 3}r³`, sig: 'x' + k, diff: 4 }),
    pycTF('ทรงกลมรัศมี r มีปริมาตรเท่ากับกรวย 2 อันที่มีรัศมี r และสูง 2r', true, 'กรวย 1 อัน = ⅓πr²(2r) = ⅔πr³ สองอัน = ⁴⁄₃πr³', 5),
    pycOpt('piV', { q: `ทรงกลมรัศมี ${r} หน่วย มีปริมาตรเท่าใด (ตอบในรูป π)`, opts: [`${4 * r ** 3 / 3}π`, `${4 * r * r}π`, `${r ** 3}π`], right: `${4 * r ** 3 / 3}π`, hint: `⁴⁄₃ × π × ${r}³`, sig: 'p' + r, diff: 4 }),
    pycOpt('unit', { q: 'ปริมาตรของลูกบอลมีหน่วยเป็นข้อใด เมื่อรัศมีเป็นเซนติเมตร', opts: ['ลูกบาศก์เซนติเมตร', 'ตารางเซนติเมตร', 'เซนติเมตร'], right: 'ลูกบาศก์เซนติเมตร', hint: 'r³', sig: 'u', diff: 2 }),
    pycTF('ปริมาตรทรงกลมเท่ากับครึ่งหนึ่งของทรงกระบอกที่ครอบได้พอดี', false, 'ทรงกลม = ⅔ ของทรงกระบอก', 3),
    pycOpt('hem', { q: 'ปริมาตรของครึ่งทรงกลมรัศมี r เท่ากับข้อใด', opts: ['⅔πr³', '⁴⁄₃πr³', '2πr²'], right: '⅔πr³', hint: 'ครึ่งหนึ่งของ ⁴⁄₃πr³', sig: 'hm', diff: 4 })
  ]; };

/* ⑰ หาปริมาตรทรงกลม */
const pycG17 = () => { const r = pycP([21, 10.5]), d = pycP([42, 21]), rr = pycP([6, 9]);
  return [
    pycOpt('pi', { q: `ทรงกลมรัศมี ${rr} ซม. มีปริมาตรเท่าใด (ตอบในรูป π)`, opts: [`${4 * rr ** 3 / 3}π ลบ.ซม.`, `${4 * rr * rr}π ลบ.ซม.`, `${rr ** 3}π ลบ.ซม.`], right: `${4 * rr ** 3 / 3}π ลบ.ซม.`, hint: `⁴⁄₃ × ${rr}³ × π`, sig: 'pi' + rr, diff: 2 }),
    pycNum('r', { q: `ทรงกลมรัศมี ${r} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PYC_PI}`, fig: pycSF({ r: `${r} ซม.` }), a: 4 / 3 * pycPI * r ** 3, unit: 'ลบ.ซม.', hint: `⁴⁄₃ × 22/7 × ${r}³`, sig: 'r' + r, diff: 3 }),
    pycNum('d', { q: `ลูกบอลเส้นผ่านศูนย์กลาง ${d} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PYC_PI}`, fig: pycSF({ show: ['d', 'c'], d: `${d} ซม.` }), a: 4 / 3 * pycPI * (d / 2) ** 3, unit: 'ลบ.ซม.', hint: `ใช้รัศมี ${d / 2}`, sig: 'd' + d, diff: 4 }),
    pycNum('hem', { q: `ชามครึ่งทรงกลมรัศมี 21 ซม. จุน้ำได้กี่ลูกบาศก์เซนติเมตร ${PYC_PI}`, fig: pycSF({ half: 1, r: '21' }), a: 2 / 3 * pycPI * 21 ** 3, unit: 'ลบ.ซม.', hint: '⅔πr³', sig: 'hm', diff: 5 }),
    pycNum('inv', { q: `ทรงกลมมีปริมาตร ${pycN(4 / 3 * pycPI * r ** 3)} ลบ.ซม. รัศมียาวกี่เซนติเมตร ${PYC_PI}`, a: r, unit: 'ซม.', hint: `r³ = 3V ÷ (4π) = ${pycN(r ** 3)}`, sig: 'iv' + r, diff: 6 }),
    pycNum('pour', { story: 'เทน้ำเต็มทรงกลมรัศมี 21 ซม. ลงทรงกระบอกรัศมี 21 ซม.', q: 'น้ำในทรงกระบอกสูงกี่เซนติเมตร', a: 28, unit: 'ซม.', hint: 'πr²h = ⁴⁄₃πr³ → h = ⁴⁄₃r', sig: 'po', diff: 6 }),
    pycOpt('mist', { q: 'หาปริมาตรทรงกลมรัศมี 21 ซม. ได้ 4 × 22/7 × 21² = 5,544 ผิดตรงไหน', opts: ['ใช้สูตรพื้นที่ผิว ต้องใช้ ⁴⁄₃πr³', 'ลืมหาร 2', 'ถูกต้องแล้ว'], right: 'ใช้สูตรพื้นที่ผิว ต้องใช้ ⁴⁄₃πr³', hint: 'ปริมาตรใช้ r³', sig: 'm', diff: 5 }),
    pycTF(`ทรงกลมรัศมี 21 ซม. มีปริมาตร 38,808 ลบ.ซม. ${PYC_PI}`, true, '⁴⁄₃ × 22/7 × 9,261 = 38,808', 4),
    pycNum('melt', { story: 'หลอมโลหะทรงกลมรัศมี 21 ซม. เทเป็นกรวยรัศมี 21 ซม. สูง 28 ซม.', q: 'ได้กรวยกี่อัน', a: 3, unit: 'อัน', hint: `ทรงกลม 38,808 ÷ กรวย 12,936`, sig: 'ml', diff: 6 }),
    pycNum('two', { q: 'ลูกเหล็ก 2 ลูกรัศมี 10.5 ซม. รวมปริมาตรกี่ลูกบาศก์เซนติเมตร (ใช้ π ≈ 22/7)', a: 2 * 4 / 3 * pycPI * 10.5 ** 3, unit: 'ลบ.ซม.', hint: '2 × ⁴⁄₃πr³', sig: 'tw', diff: 4 })
  ]; };

/* ⑱ เปรียบเทียบรูปทรงทั้งสาม */
const pycG18 = () => [
  pycOpt('cV', { q: 'ต้องการหาปริมาตรของกรวย ใช้สูตรใด', opts: ['⅓πr²h', 'πrl', '⁴⁄₃πr³'], right: '⅓πr²h', hint: '⅓ ของทรงกระบอก', sig: 'cV', diff: 2 }),
  pycOpt('sA', { q: 'ต้องการหาพื้นที่ผิวของทรงกลม ใช้สูตรใด', opts: ['4πr²', '⁴⁄₃πr³', 'πr² + πrl'], right: '4πr²', hint: 'วงกลม 4 วง', sig: 'sA', diff: 2 }),
  pycOpt('pV', { q: 'ต้องการหาปริมาตรของพีระมิด ใช้สูตรใด', opts: ['⅓ × พื้นที่ฐาน × ความสูง', '½ × ความยาวรอบฐาน × ความสูงเอียง', 'พื้นที่ฐาน × ความสูง'], right: '⅓ × พื้นที่ฐาน × ความสูง', hint: '⅓ ของปริซึม', sig: 'pV', diff: 2 }),
  pycOpt('slant', { q: '“ระยะจากจุดยอดถึงขอบฐานตามผิวข้างของกรวย” คือข้อใด', opts: ['ความสูงเอียง', 'ความสูง', 'รัศมี'], right: 'ความสูงเอียง', hint: 'วัดตามผิวข้าง เอียง', sig: 'sl', diff: 2 }),
  pycOpt('unitA', { q: 'ข้อใดเป็นหน่วยของพื้นที่ผิว', opts: ['ตารางเซนติเมตร', 'ลูกบาศก์เซนติเมตร', 'เซนติเมตร'], right: 'ตารางเซนติเมตร', hint: 'พื้นที่ = ตาราง', sig: 'uA', diff: 1 }),
  pycTF('ปริมาตรมีหน่วยเป็นตาราง และพื้นที่ผิวมีหน่วยเป็นลูกบาศก์', false, 'สลับกัน: ปริมาตร = ลูกบาศก์ พื้นที่ผิว = ตาราง', 1),
  pycOpt('needL', { q: 'ข้อใดต้องใช้ “ความสูงเอียง”', opts: ['พื้นที่ผิวข้างของกรวย', 'ปริมาตรของกรวย', 'ปริมาตรของพีระมิด'], right: 'พื้นที่ผิวข้างของกรวย', hint: 'ผิวข้าง = πrl', sig: 'nl', diff: 3 }),
  pycOpt('order', { q: 'กรวย ทรงกลม ทรงกระบอก ที่มีรัศมี r เท่ากัน และกรวยกับทรงกระบอกสูง 2r รูปใดมีปริมาตรมากที่สุด', opts: ['ทรงกระบอก', 'ทรงกลม', 'กรวย'], right: 'ทรงกระบอก', hint: 'อัตราส่วน 1 : 2 : 3', sig: 'or', diff: 4 }),
  pycNum('half', { q: 'กรวยรัศมี 21 ซม. สูง 42 ซม. กับทรงกลมรัศมี 21 ซม. ปริมาตรของกรวยเป็นกี่เท่าของทรงกลม (ตอบเป็นทศนิยม)', a: .5, unit: 'เท่า', hint: 'กรวยสูง 2r = ⅔πr³ ทรงกลม = ⁴⁄₃πr³', sig: 'hf', diff: 5 }),
  pycNum('diff', { q: `ทรงกลมรัศมี 21 ซม. กับกรวยรัศมี 21 ซม. สูง 20 ซม. ปริมาตรต่างกันกี่ลูกบาศก์เซนติเมตร ${PYC_PI}`, a: 38808 - 9240, unit: 'ลบ.ซม.', hint: '38,808 − 9,240', sig: 'df', diff: 6 }),
  pycOpt('pp', { q: 'พีระมิดกับปริซึมที่มีฐานเท่ากันและสูงเท่ากัน ปริมาตรต่างกันอย่างไร', opts: ['พีระมิดเป็น ⅓ ของปริซึม', 'เท่ากัน', 'พีระมิดเป็น ⅔ ของปริซึม'], right: 'พีระมิดเป็น ⅓ ของปริซึม', hint: 'เหมือนกรวยกับทรงกระบอก', sig: 'pp', diff: 3 })
];

/* ⑲ โจทย์ย้อนกลับ */
const pycG19 = () => { const rA = pycP([7, 14, 3.5, 10.5]), [r, h] = pycP(PYC_CV), [rc, hc, lc] = pycP(PYC_CN), sq = pycP([[6, 4], [9, 10], [12, 8], [10, 12]]), [a, , l] = pycP(PYC_SQ), rv = pycP([21, 10.5]);
  return [
    pycOpt('reH', { q: 'จัดรูป V = ⅓Bh เพื่อหา h ได้ข้อใด', opts: ['h = 3V ÷ B', 'h = V ÷ 3B', 'h = 3B ÷ V'], right: 'h = 3V ÷ B', hint: 'คูณ 3 แล้วหารด้วย B', sig: 'rh', diff: 3 }),
    pycOpt('reR', { q: 'จัดรูป A = 4πr² เพื่อหา r ได้ข้อใด', opts: ['r = √(A ÷ 4π)', 'r = A ÷ 4π', 'r = √(4πA)'], right: 'r = √(A ÷ 4π)', hint: 'หาร 4π แล้วถอดรากที่สอง', sig: 'rr', diff: 4 }),
    pycNum('sA', { q: `ทรงกลมมีพื้นที่ผิว ${pycN(4 * pycPI * rA * rA)} ตร.ซม. รัศมีกี่เซนติเมตร ${PYC_PI}`, a: rA, unit: 'ซม.', hint: `r² = ${pycN(4 * pycPI * rA * rA)} ÷ 88/7`, sig: 'sA' + rA, diff: 5 }),
    pycNum('cH', { q: `กรวยมีปริมาตร ${pycN(pycPI * r * r * h / 3)} ลบ.ซม. รัศมี ${r} ซม. สูงกี่เซนติเมตร ${PYC_PI}`, a: h, unit: 'ซม.', hint: 'h = 3V ÷ (πr²)', sig: 'cH' + r + h, diff: 5 }),
    pycNum('pA', { q: `พีระมิดฐานจัตุรัสมีปริมาตร ${sq[0] * sq[0] * sq[1] / 3} ลบ.ซม. สูง ${sq[1]} ซม. ฐานยาวด้านละกี่เซนติเมตร`, a: sq[0], unit: 'ซม.', hint: 'a² = 3V ÷ h', sig: 'pA' + sq, diff: 6 }),
    pycNum('cL', { q: `กรวยมีรัศมี ${rc} ซม. สูง ${hc} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร ${PYC_PI}`, a: pycPI * rc * lc, unit: 'ตร.ซม.', hint: `l = √(${rc}² + ${hc}²) = ${lc}`, sig: 'cL' + rc, diff: 6 }),
    pycNum('sV', { q: `ทรงกลมมีปริมาตร ${pycN(4 / 3 * pycPI * rv ** 3)} ลบ.ซม. รัศมีกี่เซนติเมตร ${PYC_PI}`, a: rv, unit: 'ซม.', hint: 'r³ = 3V ÷ 4π', sig: 'sV' + rv, diff: 6 }),
    pycNum('lFromA', { q: `กรวยมีพื้นที่ผิวข้าง ${pycN(pycPI * rc * lc)} ตร.ซม. รัศมี ${rc} ซม. ความสูงเอียงกี่เซนติเมตร ${PYC_PI}`, a: lc, unit: 'ซม.', hint: 'l = ผิวข้าง ÷ (πr)', sig: 'lA' + rc, diff: 5 }),
    pycNum('lFromT', { q: `กรวยมีพื้นที่ผิวทั้งหมด ${pycN(pycPI * rc * (rc + lc))} ตร.ซม. รัศมี ${rc} ซม. ความสูงเอียงกี่เซนติเมตร ${PYC_PI}`, a: lc, unit: 'ซม.', hint: 'πr(r + l) = พื้นที่ → r + l = พื้นที่ ÷ πr', sig: 'lT' + rc, diff: 6 }),
    pycNum('pl', { q: `พีระมิดฐานจัตุรัสด้าน ${a} ซม. มีพื้นที่ผิวข้าง ${2 * a * l} ตร.ซม. ความสูงเอียงกี่เซนติเมตร`, a: l, unit: 'ซม.', hint: `2al = ${2 * a * l} → l = ${2 * a * l} ÷ ${2 * a}`, sig: 'pl' + a, diff: 5 })
  ]; };

/* ⑳ ภารกิจนักออกแบบสามมิติ */
const pycG20 = () => { const [ta, , tl] = pycP(PYC_SQ.slice(0, 6)), price = pycP([20, 50, 100]);
  return [
    pycOpt('kind', { q: 'สร้างถังเก็บน้ำ ต้องการรู้ว่า “จุน้ำได้เท่าใด” ต้องหาข้อใด', opts: ['ปริมาตร', 'พื้นที่ผิว', 'ความสูงเอียง'], right: 'ปริมาตร', hint: 'ความจุ = ปริมาตร', sig: 'kd', diff: 2 }),
    pycOpt('tent', { q: 'เต็นท์ทรงพีระมิดที่มีผ้าปูพื้นด้วย ต้องใช้ผ้าเท่ากับข้อใด', opts: ['พื้นที่ผิวทั้งหมด', 'พื้นที่ผิวข้าง', 'ปริมาตร'], right: 'พื้นที่ผิวทั้งหมด', hint: 'มีพื้น = รวมฐาน', sig: 'tn', diff: 3 }),
    pycNum('silo', { story: 'ไซโลเก็บข้าวเป็นทรงกระบอกรัศมี 7 ม. สูง 10 ม. มีหลังคาทรงกรวยรัศมี 7 ม. สูง 24 ม. อยู่ด้านบน', q: `ไซโลจุข้าวได้ทั้งหมดกี่ลูกบาศก์เมตร ${PYC_PI}`, a: 1540 + 1232, unit: 'ลบ.ม.', hint: 'ทรงกระบอก πr²h = 1,540 + กรวย ⅓πr²h = 1,232', sig: 'sl', diff: 6 }),
    pycNum('roof', { story: `หลังคาทรงพีระมิดฐานจัตุรัสด้านละ ${ta} ม. ความสูงเอียง ${tl} ม. มุงกระเบื้องตารางเมตรละ ${price} บาท`, q: 'ค่ากระเบื้องกี่บาท', a: 2 * ta * tl * price, unit: 'บาท', hint: 'ผิวข้าง 2al × ราคา', sig: 'rf' + ta + price, diff: 5 }),
    pycNum('cap', { story: 'แคปซูลประกอบด้วยทรงกระบอกรัศมี 7 ซม. ยาว 20 ซม. ปิดหัวท้ายด้วยครึ่งทรงกลมรัศมี 7 ซม.', q: `แคปซูลมีพื้นที่ผิวกี่ตารางเซนติเมตร ${PYC_PI}`, a: 880 + 616, unit: 'ตร.ซม.', hint: 'ผิวข้างทรงกระบอก 2πrh = 880 + ครึ่งทรงกลมสองข้าง = ทรงกลม 1 ลูก 616', sig: 'cp', diff: 6 }),
    pycNum('ice', { story: 'ภาชนะเป็นกรวยรัศมี 21 ซม. สูง 20 ซม. มีครึ่งทรงกลมรัศมี 21 ซม. ปิดด้านบน', q: `ภาชนะจุได้กี่ลูกบาศก์เซนติเมตร ${PYC_PI}`, a: 9240 + 19404, unit: 'ลบ.ซม.', hint: 'กรวย 9,240 + ครึ่งทรงกลม 19,404', sig: 'ic', diff: 6 }),
    pycNum('melt', { story: 'หลอมเทียนทรงกลมรัศมี 21 ซม. เทลงแม่พิมพ์กรวยรัศมี 21 ซม. สูง 28 ซม.', q: 'ได้เทียนทรงกรวยกี่แท่ง', a: 3, unit: 'แท่ง', hint: '38,808 ÷ 12,936', sig: 'ml', diff: 5 }),
    pycNum('dome', { story: 'โดมครึ่งทรงกลมรัศมี 14 ม. ทาสีด้านนอก ตารางเมตรละ 20 บาท', q: `ค่าสีกี่บาท ${PYC_PI}`, a: 2 * pycPI * 196 * 20, unit: 'บาท', hint: '2πr² × 20', sig: 'dm', diff: 6 }),
    pycNum('fill', { story: 'เทน้ำจากกรวยรัศมี 7 ซม. สูง 24 ซม. ลงทรงกระบอกรัศมี 7 ซม.', q: 'น้ำในทรงกระบอกสูงกี่เซนติเมตร', a: 8, unit: 'ซม.', hint: 'ฐานเท่ากัน น้ำสูง ⅓ ของ 24', sig: 'fl', diff: 5 }),
    pycNum('tentA', { story: `เต็นท์ทรงพีระมิดฐานจัตุรัสด้านละ ${ta} ม. ความสูงเอียง ${tl} ม. มีผ้าปูพื้น`, q: 'ใช้ผ้าทั้งหมดกี่ตารางเมตร', a: ta * ta + 2 * ta * tl, unit: 'ตร.ม.', hint: 'พื้น + ผิวข้าง', sig: 'ta' + ta, diff: 4 })
  ]; };

/* =========================================================
   บทเรียน ม.3 บทที่ 9
   ========================================================= */
const LP9 = (no, place, title, short, goal, game) => ({ id: 3900 + no, no, place, title, short, tone: TONES5[(no + 1) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M3C9 = [
  LP9(1, 'ลานพีระมิดน้ำแข็ง', 'รู้จักพีระมิดและส่วนประกอบ', 'รู้จักพีระมิด', 'บอกฐาน จุดยอด หน้าข้าง สันฐาน สันข้าง และเรียกชื่อพีระมิดตามรูปฐาน', pycG1),
  LP9(2, 'หอวัดความสูง', 'ความสูงตั้งฉากกับความสูงเอียงของพีระมิด', 'สูงตั้งฉาก/สูงเอียง', 'แยกความสูงตั้งฉาก (ใช้หาปริมาตร) กับความสูงเอียง (ใช้หาพื้นที่หน้าข้าง) และหาด้วยทฤษฎีบทพีทาโกรัส', pycG2),
  LP9(3, 'โต๊ะวัดพื้นที่หน้า', 'พื้นที่ฐานและพื้นที่หน้าข้างของพีระมิด', 'พื้นที่ฐาน/หน้าข้าง', 'หาพื้นที่ฐานรูปหลายเหลี่ยม และพื้นที่หน้าข้างรูปสามเหลี่ยมแต่ละหน้า', pycG3),
  LP9(4, 'โรงห่อพีระมิด', 'พื้นที่ผิวของพีระมิด', 'พื้นที่ผิวพีระมิด', 'พื้นที่ผิวข้าง = ½ × ความยาวรอบฐาน × ความสูงเอียง · พื้นที่ผิวทั้งหมด = พื้นที่ฐาน + พื้นที่ผิวข้าง', pycG4),
  LP9(5, 'ห้องเทน้ำพีระมิด', 'ปริมาตรของพีระมิด', 'ปริมาตรพีระมิด', 'ปริมาตรพีระมิด = ⅓ × พื้นที่ฐาน × ความสูงตั้งฉาก (⅓ ของปริซึมที่ฐานและสูงเท่ากัน)', pycG5),
  LP9(6, 'ภารกิจพีระมิด', 'โจทย์ประยุกต์พีระมิด', 'ประยุกต์พีระมิด', 'หาความสูงหรือพื้นที่ฐานจากปริมาตร และโจทย์ผสมพื้นที่ผิวกับปริมาตร', pycG6),
  LP9(7, 'ลานกรวยหิมะ', 'รู้จักกรวยและส่วนประกอบ', 'รู้จักกรวย', 'ฐานวงกลม จุดยอด รัศมี เส้นผ่านศูนย์กลาง ความสูง และความสูงเอียง', pycG7),
  LP9(8, 'สะพานพีทาโกรัส', 'ความสัมพันธ์ระหว่างรัศมี ความสูง และความสูงเอียงของกรวย', 'l² = r² + h²', 'ใช้ทฤษฎีบทพีทาโกรัส l² = r² + h² หาความยาวที่หายไป', pycG8),
  LP9(9, 'โรงคลี่กรวย', 'พื้นที่ผิวข้างของกรวย', 'ผิวข้างกรวย', 'คลี่ผิวข้างเป็นรูปเสี้ยววงกลม รัศมี l ส่วนโค้ง 2πr · พื้นที่ผิวข้าง = πrl', pycG9),
  LP9(10, 'ห้องทาสีกรวย', 'พื้นที่ผิวทั้งหมดของกรวย', 'ผิวทั้งหมดกรวย', 'พื้นที่ผิวทั้งหมด = πr² + πrl และเลือกว่าต้องรวมฐานหรือไม่', pycG10),
  LP9(11, 'ห้องเทน้ำกรวย', 'ปริมาตรของกรวย', 'ปริมาตรกรวย', 'ปริมาตรกรวย = ⅓πr²h (⅓ ของทรงกระบอกที่รัศมีและสูงเท่ากัน)', pycG11),
  LP9(12, 'ภารกิจกรวย', 'โจทย์ประยุกต์กรวย', 'ประยุกต์กรวย', 'หาค่าที่ไม่ทราบจากสูตร วัสดุ และความจุของภาชนะทรงกรวย', pycG12),
  LP9(13, 'ลานลูกบอลหิมะ', 'รู้จักทรงกลม', 'รู้จักทรงกลม', 'จุดศูนย์กลาง รัศมี เส้นผ่านศูนย์กลาง ทรงกลมไม่มีฐาน ไม่มีจุดยอด', pycG13),
  LP9(14, 'ห้องปอกเปลือกส้ม', 'สำรวจพื้นที่ผิวทรงกลม', 'สำรวจผิวทรงกลม', 'พื้นที่ผิวทรงกลมเท่ากับวงกลม 4 วง: 4πr² · รัศมี 2 เท่า ผิว 4 เท่า', pycG14),
  LP9(15, 'โรงหุ้มลูกบอล', 'การหาพื้นที่ผิวทรงกลม', 'หาผิวทรงกลม', 'คำนวณพื้นที่ผิวจากรัศมีหรือเส้นผ่านศูนย์กลาง และหารัศมีจากพื้นที่ผิว', pycG15),
  LP9(16, 'ห้องทดลองความจุ', 'สำรวจปริมาตรทรงกลม', 'สำรวจปริมาตรทรงกลม', 'ทรงกลม = ⅔ ของทรงกระบอกที่ครอบพอดี: ⁴⁄₃πr³ · กรวย : ทรงกลม : ทรงกระบอก = 1 : 2 : 3', pycG16),
  LP9(17, 'โรงหล่อลูกเหล็ก', 'การหาปริมาตรทรงกลม', 'หาปริมาตรทรงกลม', 'คำนวณปริมาตรจากรัศมีหรือเส้นผ่านศูนย์กลาง ครึ่งทรงกลม และหารัศมีจากปริมาตร', pycG17),
  LP9(18, 'สถานีเลือกสูตร', 'เปรียบเทียบพีระมิด กรวย และทรงกลม', 'เปรียบเทียบรูปทรง', 'แยกข้อมูลเป็นความสูง รัศมี หรือความสูงเอียง เลือกสูตรและหน่วยให้ถูก', pycG18),
  LP9(19, 'ถ้ำย้อนรอยสูตร', 'โจทย์ย้อนกลับและการหาตัวแปร', 'โจทย์ย้อนกลับ', 'จัดรูปสูตรก่อนแทนค่า หาความสูง รัศมี ความสูงเอียง จากพื้นที่ผิวหรือปริมาตร', pycG19),
  LP9(20, 'สตูดิโอนักออกแบบสามมิติ', 'ภารกิจนักออกแบบสามมิติ', 'นักออกแบบสามมิติ', 'โจทย์หลายขั้นตอน คำนวณวัสดุ ความจุ และต้นทุน โดยใช้มากกว่าหนึ่งสูตร', pycG20)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด ข้อมูลสมมติ) ---------- */
const pycBX = html => `<div class="xfig">${html}</div>`;
const EXAM_M3C9 = xrot([
  { q: 'พีระมิดฐานหกเหลี่ยมมีสันทั้งหมดกี่สัน', opts: ['12', '18', '7', '6'], a: 0 },
  { q: 'ข้อใดถูกต้องเกี่ยวกับพีระมิด', opts: ['มีฐานเดียว หน้าข้างเป็นรูปสามเหลี่ยมที่พบกันที่จุดยอด', 'มีฐาน 2 ฐานที่ขนานกัน', 'หน้าข้างเป็นรูปสี่เหลี่ยมมุมฉาก', 'ไม่มีจุดยอด'], a: 0 },
  { q: 'จากรูป เส้นสีส้มคือข้อใด' + pycBX(pycPyr({ n: 4, W: 300, H: 220, show: ['l'] })), opts: ['ความสูงเอียง', 'ความสูงของพีระมิด', 'สันข้าง', 'ด้านฐาน'], a: 0 },
  { q: 'พีระมิดฐานจัตุรัสยาวด้านละ 12 ซม. สูง 8 ซม. มีความสูงเอียงกี่เซนติเมตร', opts: ['10', '14.4', '4', '20'], a: 0 },
  { q: 'พีระมิดฐานจัตุรัสยาวด้านละ 10 ซม. ความสูงเอียง 13 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด', opts: ['360 ตร.ซม.', '260 ตร.ซม.', '230 ตร.ซม.', '400 ตร.ซม.'], a: 0 },
  { q: 'พีระมิดฐานจัตุรัสยาวด้านละ 9 ซม. สูง 10 ซม. มีปริมาตรเท่าใด', opts: ['270 ลบ.ซม.', '810 ลบ.ซม.', '90 ลบ.ซม.', '405 ลบ.ซม.'], a: 0 },
  { q: 'พีระมิดมีปริมาตร 120 ลบ.ม. พื้นที่ฐาน 40 ตร.ม. พีระมิดสูงกี่เมตร', opts: ['9', '3', '1', '12'], a: 0 },
  { q: 'กรวยมีรัศมี 6 ซม. สูง 8 ซม. ความสูงเอียงยาวเท่าใด', opts: ['10 ซม.', '14 ซม.', '2 ซม.', '√28 ซม.'], a: 0 },
  { q: 'คลี่ผิวข้างของกรวยออก จะได้รูปใด', opts: ['รูปเสี้ยววงกลมที่มีรัศมีเท่ากับความสูงเอียง', 'รูปสี่เหลี่ยมผืนผ้า', 'รูปวงกลมรัศมีเท่ากับฐาน', 'รูปสามเหลี่ยม'], a: 0 },
  { q: 'กรวยรัศมี 7 ซม. ความสูงเอียง 25 ซม. มีพื้นที่ผิวข้างเท่าใด (ใช้ π ≈ 22/7)', opts: ['550 ตร.ซม.', '704 ตร.ซม.', '1,100 ตร.ซม.', '1,232 ตร.ซม.'], a: 0 },
  { q: 'กรวยรัศมี 7 ซม. ความสูงเอียง 25 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด (ใช้ π ≈ 22/7)', opts: ['704 ตร.ซม.', '550 ตร.ซม.', '154 ตร.ซม.', '1,232 ตร.ซม.'], a: 0 },
  { q: 'กรวยรัศมี 7 ซม. สูง 24 ซม. มีปริมาตรเท่าใด (ใช้ π ≈ 22/7)', opts: ['1,232 ลบ.ซม.', '3,696 ลบ.ซม.', '1,283⅓ ลบ.ซม.', '616 ลบ.ซม.'], a: 0 },
  { q: 'ใช้กรวยตักน้ำเทลงทรงกระบอกที่มีรัศมีและความสูงเท่ากัน ต้องเทกี่ครั้งจึงเต็ม', opts: ['3 ครั้ง', '2 ครั้ง', '4 ครั้ง', '6 ครั้ง'], a: 0 },
  { q: 'ทรงกลมรัศมี 7 ซม. มีพื้นที่ผิวเท่าใด (ใช้ π ≈ 22/7)', opts: ['616 ตร.ซม.', '154 ตร.ซม.', '1,437⅓ ตร.ซม.', '2,464 ตร.ซม.'], a: 0 },
  { q: 'ถ้ารัศมีของทรงกลมเพิ่มเป็น 2 เท่า พื้นที่ผิวจะเพิ่มเป็นกี่เท่า', opts: ['4 เท่า', '2 เท่า', '8 เท่า', '6 เท่า'], a: 0 },
  { q: 'ลูกบอลเส้นผ่านศูนย์กลาง 42 ซม. มีปริมาตรเท่าใด (ใช้ π ≈ 22/7)', opts: ['38,808 ลบ.ซม.', '310,464 ลบ.ซม.', '5,544 ลบ.ซม.', '19,404 ลบ.ซม.'], a: 0 },
  { q: 'ทรงกลมที่ใส่ในทรงกระบอกได้พอดี มีปริมาตรเป็นเท่าใดของทรงกระบอก', opts: ['⅔', '½', '⅓', '¾'], a: 0 },
  { q: 'ข้อใดเป็นหน่วยของปริมาตร', opts: ['ลูกบาศก์เมตร', 'ตารางเมตร', 'เมตร', 'ตารางเซนติเมตร'], a: 0 },
  { q: 'ทรงกลมมีพื้นที่ผิว 2,464 ตร.ซม. มีรัศมีเท่าใด (ใช้ π ≈ 22/7)', opts: ['14 ซม.', '7 ซม.', '28 ซม.', '49 ซม.'], a: 0 },
  { q: 'ไซโลทรงกระบอกรัศมี 7 ม. สูง 10 ม. มีหลังคากรวยรัศมี 7 ม. สูง 24 ม. จุได้ทั้งหมดเท่าใด (ใช้ π ≈ 22/7)', opts: ['2,772 ลบ.ม.', '1,540 ลบ.ม.', '5,236 ลบ.ม.', '2,156 ลบ.ม.'], a: 0 }
].map(x => ({ ...x })), 5);
LESSONS_M3C9.push({ id: 3921, boss: true, place: 'ปราสาทพีระมิดน้ำแข็ง', title: 'ด่านบอส: ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม', short: 'ด่านบอส · ข้อสอบ', tone: 'sky',
  goal: 'ตอบคำถามเรื่องพีระมิด กรวย และทรงกลม 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อชนะเยติรูปทรง',
  exam: EXAM_M3C9, pass: 16, bossName: 'เยติรูปทรง', bossPal: 'sky', emblem: '△', bossKind: 'yeti',
  winLine: 'ชนะเยติรูปทรงแล้ว! แยกความสูงกับความสูงเอียงได้ และเลือกสูตรพื้นที่ผิวกับปริมาตรได้ถูกต้อง', loseLine: 'เยติรูปทรงยังเฝ้าปราสาทอยู่ ลองทวนสูตรพื้นที่ผิวกับปริมาตรอีกนิดแล้วกลับมาใหม่นะ!' });
