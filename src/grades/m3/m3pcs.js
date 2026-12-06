/* =========================================================
   ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม — ด่าน 3901–3920 + บอส 3921 (v367 · ผู้ใช้ขอ · ทำใหม่ทั้งบท) · prefix pcs · เมือง 121
   ตามแผน 20 ด่านของผู้ใช้ — แต่ละด่านมีเฉพาะเนื้อหาตามจุดประสงค์ของด่านนั้น ไม่ดึงเรื่องของด่านถัดไปมาก่อน
     พีระมิด 1–6 (ส่วนประกอบ → ความสูง 2 แบบ → พื้นที่ฐาน/หน้าข้าง → พื้นที่ผิว (รูปคลี่) → ปริมาตร → ประยุกต์)
     กรวย 7–12 (ส่วนประกอบ → l² = r² + h² → ผิวข้าง (คลี่เป็นภาค) → ผิวทั้งหมด → ปริมาตร → ประยุกต์)
     ทรงกลม 13–17 (ส่วนประกอบ → สำรวจผิว → หาผิว → เข้าใจปริมาตร → หาปริมาตร) · ประยุกต์ 18–20 (เปรียบเทียบ → ย้อนกลับ → นักออกแบบ)
   เอกสารประกอบการสอนที่ผู้ใช้ส่งมาใช้เป็นรายการหัวข้อเท่านั้น — โจทย์ ตัวเลข และสถานการณ์แต่งใหม่ทั้งหมด (ข้อมูลสมมติ)
   π ≈ 22/7 (รัศมีเป็นพหุคูณของ 3.5 หรือ 7) · ความยาวจากทฤษฎีบทพีทาโกรัสใช้ชุดจำนวนเต็ม
   ไฟล์นี้: รูป (pcsPyr pcsCone pcsCyl pcsSph pcsNet pcsSector) ชนิดข้อ เกม 20 ด่าน และบอส · หน้าสอนอยู่ใน m3pcsd.js
   ========================================================= */
const pcsR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pcsP = a => a[Math.floor(Math.random() * a.length)];
const pcsN = x => (Math.round(x * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
const PCS_PI = '(ใช้ π ≈ 22/7)', PI7 = 22 / 7;
const PCS_TH = { 3: 'สามเหลี่ยม', 4: 'สี่เหลี่ยม', 5: 'ห้าเหลี่ยม', 6: 'หกเหลี่ยม', 8: 'แปดเหลี่ยม' };
const PCS = { ink: '#2B2550', base: '#F7A1BE', baseL: '#FBE3D2', side: '#FFD27A', hlF: '#9EE6C3', cone: '#9FD0F0', sph: '#FFB38A', h: '#7C5CE0', l: '#EC7F1E', r: '#E5487A', e: '#1B8862', fade: '#8E86B0' };
const pcsT = (x, y, t, col = PCS.ink, anc = 'middle', cls = 'cy-lb') => `<text x="${s9r1(x)}" y="${s9r1(y)}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
const pcsL = (a, b, col, w = 3, dash = '') => `<path d="M${s9r1(a[0])} ${s9r1(a[1])} L${s9r1(b[0])} ${s9r1(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const pcsDot = (p, col = PCS.r, r = 6) => `<circle cx="${s9r1(p[0])}" cy="${s9r1(p[1])}" r="${r}" fill="${col}" stroke="#fff" stroke-width="2.5"/>`;
/* the same fit as s9render (no o.k) so overlay lines land on the solid */
function pcsFit(meshes, o) {
  const W = o.W, H = o.H, yaw = o.yaw, pitch = o.pitch, AV = meshes.flatMap(m => m.V), cen = [0, 1, 2].map(i => (Math.min(...AV.map(v => v[i])) + Math.max(...AV.map(v => v[i]))) / 2);
  const Q = AV.map(p => s9rot(s9sub(p, cen), yaw, pitch)), xs = Q.map(q => q[0]), ys = Q.map(q => q[1]), pad = o.pad ?? 40, bw = Math.max(...xs) - Math.min(...xs) || 1, bh = Math.max(...ys) - Math.min(...ys) || 1;
  const k = Math.min((W - 2 * pad) / bw, (H - 2 * pad) / bh), cx = W / 2 - (Math.max(...xs) + Math.min(...xs)) / 2 * k, cy = H / 2 + (Math.max(...ys) + Math.min(...ys)) / 2 * k;
  return { pr: p => { const q = s9rot(s9sub(p, cen), yaw, pitch); return [cx + q[0] * k, cy - q[1] * k, q[2]]; }, k, cen };
}
const pcsRA = (pr, O, u, v, s) => { const a = pr([O[0] + u[0] * s, O[1] + u[1] * s, O[2] + u[2] * s]), b = pr([O[0] + (u[0] + v[0]) * s, O[1] + (u[1] + v[1]) * s, O[2] + (u[2] + v[2]) * s]), c = pr([O[0] + v[0] * s, O[1] + v[1] * s, O[2] + v[2] * s]);
  return `<path d="M${s9r1(a[0])} ${s9r1(a[1])} L${s9r1(b[0])} ${s9r1(b[1])} L${s9r1(c[0])} ${s9r1(c[1])}" fill="none" stroke="${PCS.ink}" stroke-width="1.8"/>`; };

/* ---------- พีระมิดตรง (ฐาน n เหลี่ยมด้านเท่า หรือ o.rect [กว้าง, ลึก]) ----------
   o = { a, h (ขนาดในรูป) · show: ['h','l','e','hl'] · lab: { h, l, e, a, d } · hl: 'base' | 'face' | 'bedge' | 'ledge' · apex · W H yaw pitch } */
function pcsPyrMesh(n, o = {}) {
  const a = o.a ?? 2.4, hh = o.h ?? 2.6; let B;
  if (o.rect) { const [w, d] = o.rect; B = [[-w / 2, 0, d / 2], [w / 2, 0, d / 2], [w / 2, 0, -d / 2], [-w / 2, 0, -d / 2]]; }
  else { const R = a / (2 * Math.sin(Math.PI / n)); B = s9ngon(n, R, 0, s9rotN(n)); }
  const m = B.length, V = [...B, [0, hh, 0]], F = [{ v: B.map((_, i) => i), col: o.hl === 'base' ? PCS.base : PCS.baseL, hard: true, kind: 'base' }];
  for (let i = 0; i < m; i++) F.push({ v: [i, (i + 1) % m, m], col: PCS.side, hard: true, kind: 'side' });
  return { V, F, C: [0, hh / 4, 0] };
}
function pcsPyr(n, o = {}) {
  const W = o.W || 300, H = o.H || 230, yaw = o.yaw ?? .55, pitch = o.pitch ?? .32, M = pcsPyrMesh(n, o), m = M.V.length - 1, show = o.show || [], lab = o.lab || {};
  const { pr } = pcsFit([M], { W, H, yaw, pitch, pad: o.pad ?? 34 });
  const mid = (i) => s9mean([M.V[i], M.V[(i + 1) % m]]), fe = [...Array(m).keys()].sort((i, j) => pr(mid(j))[2] - pr(mid(i))[2] || pr(mid(j))[1] - pr(mid(i))[1])[0];
  if (o.hl === 'face') M.F[fe + 1].col = PCS.hlF;
  if (o.hl === 'faces') M.F.slice(1).forEach(f => f.col = PCS.hlF);
  const A = M.V[m], O = [0, 0, 0], Mf = mid(fe), E = M.V[(fe + 1) % m], P = q => pr(q);
  let x = '';
  /* หน้าหันเข้าหาผู้ดูหรือไม่ — เส้นสันที่อยู่ด้านหลังทั้งสองหน้า วาดเป็นเส้นประ */
  const C3 = s9mean(M.V), front = f => { const v = f.v.map(i => M.V[i]); let n = s9cross(s9sub(v[1], v[0]), s9sub(v[2], v[0])); if (s9dot(n, s9sub(s9mean(v), C3)) < 0) n = n.map(t => -t); return s9rot(n, yaw, pitch)[2] > 0; };
  const fr = M.F.map(front), eSeg = (a, b, f1, f2, col) => pcsL(P(a), P(b), col, fr[f1] || fr[f2] ? 6 : 3.2, fr[f1] || fr[f2] ? '' : '7 6');
  if (o.hl === 'ledges') for (let i = 0; i < m; i++) x += eSeg(M.V[i], A, i ? i : m, i + 1, PCS.e);
  if (o.hl === 'bedges' || o.hl === 'base') for (let i = 0; i < m; i++) x += eSeg(M.V[i], M.V[(i + 1) % m], 0, i + 1, o.hl === 'base' ? '#C2185B' : PCS.r);
  if (o.hl === 'bedge') x += pcsL(P(M.V[fe]), P(E), PCS.r, 6);
  if (o.hl === 'ledge') x += pcsL(P(A), P(E), PCS.e, 6);
  if (show.includes('hl')) x += pcsL(P(O), P(Mf), PCS.r, 2.8, '6 4') + (lab.hl ? pcsT(P(s9mean([O, Mf]))[0], P(s9mean([O, Mf]))[1] + 20, lab.hl, PCS.r) : '');
  if (show.includes('h')) { x += pcsL(P(A), P(O), PCS.h, 3, '7 5') + pcsRA(pr, O, [0, 1, 0], Mf.map(v => v / (Math.hypot(...Mf) || 1)), .22) + `<circle cx="${s9r1(P(O)[0])}" cy="${s9r1(P(O)[1])}" r="3.5" fill="${PCS.h}"/>`;
    if (lab.h) x += pcsT(P(s9mean([A, O]))[0] - 10, P(s9mean([A, O]))[1] + 6, lab.h, PCS.h, 'end'); }
  if (show.includes('l')) { x += pcsL(P(A), P(Mf), PCS.l, 3.6); if (lab.l) { const q = P([A[0] * .6 + Mf[0] * .4, A[1] * .6 + Mf[1] * .4, A[2] * .6 + Mf[2] * .4]); x += pcsT(q[0] + 12, q[1] + 4, lab.l, PCS.l, 'start'); } }
  if (show.includes('e')) { x += pcsL(P(A), P(E), PCS.e, 3.6); if (lab.e) { const q = P([A[0] * .3 + E[0] * .7, A[1] * .3 + E[1] * .7, A[2] * .3 + E[2] * .7]); x += pcsT(q[0] + 12, q[1] + 8, lab.e, PCS.e, 'start'); } }
  if (o.apex) x += pcsDot(P(A), PCS.r, 8);
  /* o.bare: คืนเฉพาะสิ่งที่วาดทับ (ไม่มีตัวพีระมิด) — ให้กระดานใช้รูปเดิม แล้วเติมทีละอย่างลงบนรูปนั้น */
  const poly = (vs, col, op = .5) => `<path d="M${vs.map(q => `${s9r1(P(q)[0])} ${s9r1(P(q)[1])}`).join(' L')} Z" fill="${col}" fill-opacity="${op}" stroke="none"/>`;
  if (o.bare && o.hl === 'faces') x = M.F.slice(1).map((f, i) => fr[i + 1] ? poly([M.V[i], M.V[(i + 1) % m], A], PCS.hlF, .75) : '').join('') + x;
  if (o.bare && o.hl === 'face') x = poly([M.V[fe], E, A], PCS.hlF, .8) + x;
  if (o.bare && o.hl === 'base') x = poly(M.V.slice(0, m), PCS.base, fr[0] ? .7 : .45) + x;
  /* o.num: ติดเลขนับบนรูป — 'faces' หน้า · 'edges' สัน · 'verts' จุดยอด (ที่อยู่ด้านหลังเป็นสีจาง) */
  if (o.num) { const c2 = P(C3), out = (p, d) => { const v = [p[0] - c2[0], p[1] - c2[1]], L = Math.hypot(...v) || 1; return [p[0] + v[0] / L * d, p[1] + v[1] / L * d]; }, tag = (p, t, col, faint) => pcsT(p[0], p[1] + 7, t, faint ? PCS.fade : col, 'middle', 'cy-lb pcs-num');
    if (o.num === 'faces') { for (let i = 0; i < m; i++) { const q = P(s9mean([M.V[i], M.V[(i + 1) % m], A])); x += tag([q[0], q[1] + 8], i + 1, '#1B6B4A', !fr[i + 1]); } const qb = P(s9mean(M.V.slice(0, m))); x += tag([qb[0], qb[1] + 4], o.numBase ?? 'ฐาน', '#C2185B', !fr[0]); }
    if (o.num === 'edges') { let k = 0; for (let i = 0; i < m; i++) { const q = out(P(s9mean([M.V[i], M.V[(i + 1) % m]])), 16); x += tag(q, ++k, '#C2185B', !(fr[0] || fr[i + 1])); }
      for (let i = 0; i < m; i++) { const q = P([A[0] * .45 + M.V[i][0] * .55, A[1] * .45 + M.V[i][1] * .55, A[2] * .45 + M.V[i][2] * .55]), o2 = out(q, 14); x += tag(o2, ++k, '#1B6B4A', !(fr[i ? i : m] || fr[i + 1])); } }
    if (o.num === 'verts') { M.V.forEach((v, i) => { const q = P(v), vis = i === m || fr[i ? i : m] || fr[i + 1] || fr[0]; x += `<circle cx="${s9r1(q[0])}" cy="${s9r1(q[1])}" r="6.5" fill="${vis ? PCS.r : PCS.fade}" stroke="#fff" stroke-width="2"/>` + tag(i === m ? [q[0], q[1] - 24] : out(q, 20), i + 1, PCS.r, !vis); }); } }
  if (lab.a) { const q = P(Mf); x += pcsT(q[0], q[1] + 24, lab.a, PCS.ink); }
  if (lab.d && o.rect) { const q = P(s9mean([E, M.V[(fe + 2) % m]])); x += pcsT(q[0] + 14, q[1] + 14, lab.d, PCS.ink, 'start'); }
  if (o.bare) return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg">${x}</svg>`;
  return s9render([M], { W, H, yaw, pitch, pad: o.pad ?? 34, hidden: true, extra: x }).replace('class="t6-svg s9-svg"', 'class="t6-svg s9-svg cy-fig pcs-fig"');
}
/* ---------- กรวยตรง: o = { r, h (ขนาดในรูป) · show ['h','l','r','d'] · lab · apex · hl: 'base' } ---------- */
function pcsCone(o = {}) {
  const W = o.W || 300, H = o.H || 230, yaw = o.yaw ?? .55, pitch = o.pitch ?? .3, r = o.r ?? 1.5, hh = o.h ?? 2.8, M = s9pyr(48, r, hh, { side: o.col || PCS.cone, base: o.hl === 'base' ? PCS.base : '#CFE5F7' }), show = o.show || [], lab = o.lab || {};
  const { pr } = pcsFit([M], { W, H, yaw, pitch, pad: o.pad ?? 34 }), A = [0, hh / 2, 0], O = [0, -hh / 2, 0], E = [r * Math.cos(-yaw), -hh / 2, r * Math.sin(-yaw)], E2 = [-E[0], E[1], -E[2]];
  const P = q => pr(q); let x = '';
  if (show.includes('tri')) x += `<path d="M${[A, O, E].map(q => `${s9r1(P(q)[0])} ${s9r1(P(q)[1])}`).join(' L')} Z" fill="${PCS.h}" fill-opacity=".16" stroke="none"/>`;
  if (show.includes('d')) x += pcsL(P(E2), P(E), PCS.l, 3.4) + (lab.d ? pcsT(P(s9mean([O, E2]))[0], P(s9mean([O, E2]))[1] + 26, lab.d, PCS.l) : '');
  if (show.includes('r')) x += pcsL(P(O), P(E), PCS.r, 3.4) + `<circle cx="${s9r1(P(O)[0])}" cy="${s9r1(P(O)[1])}" r="3.5" fill="${PCS.ink}"/>` + (lab.r ? pcsT(P(s9mean([O, E]))[0], P(s9mean([O, E]))[1] + 22, lab.r, PCS.r) : '');
  if (show.includes('h')) x += pcsL(P(A), P(O), PCS.h, 3, '7 5') + pcsRA(pr, O, [0, 1, 0], [Math.cos(-yaw), 0, Math.sin(-yaw)], r * .16) + (lab.h ? pcsT(P(s9mean([A, O]))[0] - 10, P(s9mean([A, O]))[1] + 6, lab.h, PCS.h, 'end') : '');
  if (show.includes('l')) x += pcsL(P(A), P(E), PCS.e, 3.6) + (lab.l ? pcsT(P(s9mean([A, E]))[0] + 12, P(s9mean([A, E]))[1] + 4, lab.l, PCS.e, 'start') : '');
  if (o.apex) x += pcsDot(P(A), PCS.r, 8);
  if (o.bare && o.hl === 'base') x = `<path d="M${Array.from({ length: 48 }, (_, i) => { const t = i / 48 * 2 * Math.PI, q = P([r * Math.cos(t), -hh / 2, r * Math.sin(t)]); return `${s9r1(q[0])} ${s9r1(q[1])}`; }).join(' L')} Z" fill="${PCS.base}" fill-opacity=".6" stroke="#C2185B" stroke-width="3.5"/>` + x;
  if (o.bare) return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg">${x}</svg>`;
  return s9render([M], { W, H, yaw, pitch, pad: o.pad ?? 34, hidden: true, extra: x }).replace('class="t6-svg s9-svg"', 'class="t6-svg s9-svg cy-fig pcs-fig"');
}
/* ---------- ทรงกระบอก (ใช้เทียบ) ---------- */
function pcsCyl(o = {}) {
  const W = o.W || 300, H = o.H || 230, yaw = o.yaw ?? .55, pitch = o.pitch ?? .3, r = o.r ?? 1.5, hh = o.h ?? 2.6, M = s9prism(48, r, hh, { side: o.col || '#BFE3C9', base: '#E2F2E7' }), lab = o.lab || {};
  const { pr } = pcsFit([M], { W, H, yaw, pitch, pad: o.pad ?? 34 }), T = [0, hh / 2, 0], E = [r * Math.cos(-yaw), hh / 2, r * Math.sin(-yaw)];
  let x = ''; if (lab.r) x += pcsL(pr(T), pr(E), PCS.r, 3) + pcsT(pr(s9mean([T, E]))[0], pr(s9mean([T, E]))[1] - 8, lab.r, PCS.r);
  if (lab.h) { const a = pr([E[0], -hh / 2, E[2]]), b = pr(E); x += pcsT((a[0] + b[0]) / 2 + 14, (a[1] + b[1]) / 2, lab.h, PCS.h, 'start'); }
  return s9render([M], { W, H, yaw, pitch, pad: o.pad ?? 34, hidden: true, extra: x }).replace('class="t6-svg s9-svg"', 'class="t6-svg s9-svg cy-fig pcs-fig"');
}
/* ---------- ทรงกลม (2 มิติแรเงา): o = { show ['c','r','d','gc'] · lab · half (ครึ่งทรงกลม คว่ำ) } ---------- */
let pcsSphN = 0;
function pcsSph(o = {}) {
  const W = o.W || 280, H = o.H || 230, cx = W / 2, R = Math.min(W, H) / 2 - 30, cy = o.half ? H / 2 + R * .35 : H / 2, ry = R * .28, id = 'pcsg' + (++pcsSphN), show = o.show || [], lab = o.lab || {}, col = o.col || PCS.sph;
  let s = `<defs><radialGradient id="${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${s9shade(col, .72)}"/></radialGradient></defs>`;
  s += `<ellipse cx="${cx + 6}" cy="${(o.half ? cy : cy + R) + 6}" rx="${R * .9}" ry="${R * .16}" fill="#2B2550" fill-opacity=".08"/>`;
  if (o.half) s += `<path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} A${R} ${ry} 0 0 1 ${cx - R} ${cy} Z" fill="url(#${id})" stroke="${PCS.ink}" stroke-width="2.4"/><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${ry}" fill="${s9shade(col, 1.05)}" fill-opacity=".55" stroke="${PCS.ink}" stroke-width="2"/>`;
  else s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${id})" stroke="${PCS.ink}" stroke-width="2.4"/><path d="M${cx - R} ${cy} A${R} ${ry} 0 0 0 ${cx + R} ${cy}" fill="none" stroke="${PCS.ink}" stroke-width="1.5"/><path d="M${cx - R} ${cy} A${R} ${ry} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="${PCS.fade}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  if (o.bare) s = '';
  if (show.includes('gc')) s += `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${ry}" fill="${PCS.r}" fill-opacity=".22" stroke="${PCS.r}" stroke-width="3"/>`;
  if (show.includes('d')) s += pcsL([cx - R, cy], [cx + R, cy], PCS.l, 3.4) + (lab.d ? pcsT(cx, cy - 12, lab.d, PCS.l) : '');
  if (show.includes('r')) s += pcsL([cx, cy], [cx + R, cy], PCS.r, 3.4) + (lab.r ? pcsT(cx + R / 2, cy - 10, lab.r, PCS.r) : '');
  if (show.includes('c') || show.includes('r') || show.includes('d')) s += `<circle cx="${cx}" cy="${cy}" r="${show.includes('c') ? 6 : 4}" fill="${PCS.ink}"/>` + (show.includes('c') && lab.c ? pcsT(cx - 12, cy + 20, lab.c, PCS.ink, 'end') : '');
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg s9-svg cy-fig pcs-fig" aria-hidden="true">${s}</svg>`;
}
/* ---------- รูปคลี่พีระมิดฐาน n เหลี่ยมด้านเท่า (ด่าน 4) ---------- */
function pcsNet(n, o = {}) {
  const W = o.W || 320, H = o.H || 240, s = 1, L = o.l ?? 1.4, R = s / (2 * Math.sin(Math.PI / n)), r0 = -Math.PI / 2 - Math.PI / n;
  const B = Array.from({ length: n }, (_, i) => [R * Math.cos(r0 + i * 2 * Math.PI / n), R * Math.sin(r0 + i * 2 * Math.PI / n)]);
  const T = B.map((p, i) => { const q = B[(i + 1) % n], mm = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = Math.hypot(...mm); return [p, q, [mm[0] + mm[0] / d * L, mm[1] + mm[1] / d * L], mm]; });
  const all = [...B, ...T.map(t => t[2])], xs = all.map(p => p[0]), ys = all.map(p => p[1]), k = Math.min((W - 30) / (Math.max(...xs) - Math.min(...xs)), (H - 30) / (Math.max(...ys) - Math.min(...ys)));
  const cx = W / 2 - (Math.max(...xs) + Math.min(...xs)) / 2 * k, cy = H / 2 - (Math.max(...ys) + Math.min(...ys)) / 2 * k, X = p => [cx + p[0] * k, cy + p[1] * k], f = p => `${s9r1(X(p)[0])} ${s9r1(X(p)[1])}`;
  /* o.part: 'base' | 'tris' คืนเฉพาะส่วนนั้นเป็นสี (ใช้ระบายทับรูปคลี่สีเดียว o.mono บนกระดาน) */
  let g = o.part === 'tris' ? '' : `<path d="M${B.map(f).join(' L')} Z" fill="${o.mono ? '#FFF3C4' : PCS.base}" stroke="${PCS.ink}" stroke-width="2.2"/>`;
  if (o.part !== 'base') T.forEach(t => { g += `<path d="M${t.slice(0, 3).map(f).join(' L')} Z" fill="${o.mono ? '#FFF3C4' : PCS.side}" stroke="${PCS.ink}" stroke-width="2.2"/>`; });
  if (o.part) return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg">${g}</svg>`;
  if (o.la) { const t = T[0], c = X(t[3]); g += pcsT(c[0], c[1] - 8, o.la); }
  if (o.ll) { const t = T[Math.floor(n / 2)], a = X(t[3]), b = X(t[2]); g += pcsL(a, b, PCS.l, 3, '6 4') + pcsT((a[0] + b[0]) / 2 + 10, (a[1] + b[1]) / 2 + 4, o.ll, PCS.l, 'start'); }
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg s9-svg cy-fig pcs-fig" aria-hidden="true">${g}</svg>`;
}
/* ---------- ผิวข้างกรวยคลี่ออก: รูปเสี้ยววงกลม (ภาค) รัศมี l + ฐานวงกลม (ด่าน 9–10) ---------- */
function pcsSector(r, l, o = {}) {
  const W = o.W || 340, H = o.H || 240, th = 2 * Math.PI * r / l, big = th > Math.PI, k = Math.min((H - 50) / (big ? 2 * l : l * 1.05), (W - 60) / (2 * l + (o.base ? 2.6 * r : 0))), L = l * k, Rb = r * k, cx = o.base ? 26 + L : W / 2, cy = big ? 24 + L : 26;
  const a0 = Math.PI / 2 - th / 2, a1 = Math.PI / 2 + th / 2, p = a => [cx + L * Math.cos(a), cy + L * Math.sin(a)], P0 = p(a0), P1 = p(a1);
  const bx = cx + L + Rb + 20, by = cy + L * .5, wrap = g => `<svg viewBox="0 0 ${W} ${H}" class="t6-svg">${g}</svg>`, mid = p(Math.PI / 2), cen = [cx + (mid[0] - cx) * .6, cy + (mid[1] - cy) * .6];
  /* o.only: วาดเฉพาะชิ้นที่ต้องการทับรูปเดิม — 'circle' วงกลมรัศมี l ทั้งวง · 'arc' ส่วนโค้ง · 'labs' ป้ายพื้นที่ในภาคและในฐาน */
  if (o.only === 'circle') return wrap(`<circle cx="${s9r1(cx)}" cy="${s9r1(cy)}" r="${s9r1(L)}" fill="none" stroke="${PCS.fade}" stroke-width="2.2" stroke-dasharray="7 6"/>` + (o.cl ? pcsT(cx - L * .72, cy - L * .72 + (big ? 0 : L), o.cl, PCS.fade, 'middle') : ''));
  if (o.only === 'arc') return wrap(`<path d="M${s9r1(P0[0])} ${s9r1(P0[1])} A${s9r1(L)} ${s9r1(L)} 0 ${big ? 1 : 0} 1 ${s9r1(P1[0])} ${s9r1(P1[1])}" fill="none" stroke="${PCS.r}" stroke-width="5"/>` + (o.arc ? (() => { const t = a0 + th * .18, q = [cx + (L + 30) * Math.cos(t), cy + (L + 30) * Math.sin(t)]; return pcsT(q[0], q[1] + 7, o.arc, PCS.r, 'start'); })() : ''));
  if (o.only === 'labs') return wrap((o.ls ? pcsT(cen[0], cen[1] + 7, o.ls, PCS.b || '#1F5F94') : '') + (o.rl ? pcsT(bx, by + 7, o.rl, '#A8104A') : ''));
  let s = `<path d="M${s9r1(cx)} ${s9r1(cy)} L${s9r1(P0[0])} ${s9r1(P0[1])} A${s9r1(L)} ${s9r1(L)} 0 ${big ? 1 : 0} 1 ${s9r1(P1[0])} ${s9r1(P1[1])} Z" fill="${PCS.cone}" stroke="${PCS.ink}" stroke-width="2.2"/>`;
  if (o.base) s += `<circle cx="${s9r1(cx + L + Rb + 20)}" cy="${s9r1(cy + L * .5)}" r="${s9r1(Rb)}" fill="${PCS.base}" stroke="${PCS.ink}" stroke-width="2.2"/>` + (o.rl ? pcsT(cx + L + Rb + 20, cy + L * .5 + 6, o.rl) : '');
  if (o.l) s += pcsL([cx, cy], P0, PCS.e, 3.2) + pcsT((cx + P0[0]) / 2 + 12, (cy + P0[1]) / 2, o.l, PCS.e, 'start');
  if (o.arc) { const q = p(Math.PI / 2); s += `<path d="M${s9r1(P0[0])} ${s9r1(P0[1])} A${s9r1(L)} ${s9r1(L)} 0 ${big ? 1 : 0} 1 ${s9r1(P1[0])} ${s9r1(P1[1])}" fill="none" stroke="${PCS.r}" stroke-width="4.5"/>` + (() => { const t = a0 + th * .18, q2 = [cx + (L + 30) * Math.cos(t), cy + (L + 30) * Math.sin(t)]; return pcsT(q2[0], q2[1] + 7, o.arc, PCS.r, 'start'); })(); }
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg s9-svg cy-fig pcs-fig" aria-hidden="true">${s}</svg>`;
}

/* ---------- ชนิดข้อ (เหมือนบท ม.2 ปริซึม: รูปซ้าย คำตอบขวา) ---------- */
const pcsSay = t => cySay(String(t).replace(/√/g, ' รากที่สองของ '));
const pcsK = (q, kind, sig, diff, say) => { const m0 = q.mount; return Object.assign(q, { __sig: `pcs${kind} ${sig}`, __kind: 'pcs' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'cyq', 'pcsq'); return m0.call(this, bd, ctx); } }); };
const pcsQ = o => o.story ? Object.assign({}, o, { q: o.story + ' ' + o.q, story: undefined, sig: o.sig ?? o.q }) : o;
const pcsNum = (kind, o) => (o = pcsQ(o), pcsK(Q.tgNum({ q: o.q, fig: o.fig, a: Math.round(o.a * 100) / 100, unit: o.unit, hint: o.hint, sig: 'pcs' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, pcsSay(o.q)));
const pcsOpt = (kind, o) => { o = pcsQ(o); const opts = [...new Set(o.opts.map(String))].slice(0, o.max || 3), r = String(o.right), op = opts.includes(r) ? opts : [r, ...opts.slice(0, -1)];
  return pcsK(Q.tgOpt({ q: o.q, fig: o.fig, opts: op, right: r, hint: o.hint, sig: 'pcs' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, pcsSay(o.q)); };
const pcsTF = (text, ok, why, diff = 3) => pcsK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, pcsSay(text + ' ถูกต้องหรือไม่'));
const pcsU = () => pcsP(['ซม.', 'ม.']), pcsU2 = u => u === 'ม.' ? 'ตร.ม.' : 'ตร.ซม.', pcsU3 = u => u === 'ม.' ? 'ลบ.ม.' : 'ลบ.ซม.';
const pcsW = u => u === 'ม.' ? 'เมตร' : 'เซนติเมตร', pcsW2 = u => u === 'ม.' ? 'ตารางเมตร' : 'ตารางเซนติเมตร', pcsW3 = u => u === 'ม.' ? 'ลูกบาศก์เมตร' : 'ลูกบาศก์เซนติเมตร';

/* ชุดตัวเลข — พีระมิดฐานจัตุรัส [ด้านฐาน a, สูง h, สูงเอียง l] · กรวย [r, h, l] (r หาร 7 ลงตัว) · สามเหลี่ยมมุมฉากทั่วไป */
const PCS_SQ = [[6, 4, 5], [8, 3, 5], [12, 8, 10], [10, 12, 13], [16, 6, 10], [16, 15, 17], [24, 5, 13], [18, 12, 15], [14, 24, 25], [30, 8, 17]];
const PCS_CN = [[7, 24, 25], [14, 48, 50], [21, 20, 29], [21, 28, 35], [28, 21, 35], [35, 12, 37]];
/* ฐานสี่เหลี่ยมผืนผ้า [ยาว L, กว้าง W, สูงเอียงของหน้าบนด้านยาว, สูงเอียงของหน้าบนด้านกว้าง] — สอดคล้องกันจริง (สูง 8, 24, 16) */
const PCS_RC = [[30, 12, 10, 17], [20, 14, 25, 26], [60, 24, 20, 34]];
const PCS_TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29]];
const pcsF = (n, o) => pcsPyr(n, { W: 300, H: 230, ...o });
const pcsCF = o => pcsCone({ W: 300, H: 230, ...o });

/* =========================================================
   หมวด 1 พีระมิด
   ========================================================= */
/* ① รู้จักพีระมิดและส่วนประกอบ — ฐาน จุดยอด หน้าข้าง สันข้าง/สันฐาน จำแนกตามฐาน (ยังไม่มีความสูง พื้นที่ หรือรูปคลี่) */
const pcsG1 = () => { const n = pcsP([3, 4, 5, 6]), m = pcsP([3, 4, 5, 6, 8]), w = pcsP(['faces', 'edges', 'verts']), cnt = { faces: m + 1, edges: 2 * m, verts: m + 1 }[w], wt = { faces: 'หน้า', edges: 'สัน', verts: 'จุดยอด' }[w], k = pcsP([3, 5, 6, 8]), j = pcsP([4, 5, 6]);
  return [
    pcsOpt('name', { q: 'จากรูป รูปเรขาคณิตสามมิตินี้ชื่ออะไร', fig: pcsF(n), opts: [`พีระมิดฐาน${PCS_TH[n]}`, `ปริซึม${PCS_TH[n]}`, `พีระมิดฐาน${PCS_TH[n === 6 ? 5 : n + 1]}`], right: `พีระมิดฐาน${PCS_TH[n]}`, hint: 'พีระมิดเรียกชื่อตามรูปหลายเหลี่ยมที่เป็นฐาน', sig: n, diff: 1 }),
    pcsOpt('apex', { q: 'จากรูป จุดสีแดงเรียกว่าอะไร', fig: pcsF(4, { apex: 1 }), opts: ['จุดยอดของพีระมิด', 'จุดศูนย์กลางของฐาน', 'มุมของฐาน'], right: 'จุดยอดของพีระมิด', hint: 'จุดที่ไม่อยู่บนระนาบเดียวกับฐาน หน้าข้างทุกหน้ามาพบกันที่นี่', sig: 'ap', diff: 1 }),
    pcsOpt('base', { q: 'จากรูป ส่วนที่ระบายสีชมพูเรียกว่าอะไร', fig: pcsF(pcsP([4, 5]), { hl: 'base', pitch: .62 }), opts: ['ฐาน', 'หน้าข้าง', 'จุดยอด'], right: 'ฐาน', hint: 'พีระมิดมีฐานเพียง 1 ฐาน เป็นรูปหลายเหลี่ยม', sig: 'bs', diff: 1 }),
    pcsOpt('face', { q: 'จากรูป ส่วนที่ระบายสีเขียวเรียกว่าอะไร', fig: pcsF(4, { hl: 'face' }), opts: ['หน้าข้าง', 'ฐาน', 'สันข้าง'], right: 'หน้าข้าง', hint: 'หน้าข้างเป็นรูปสามเหลี่ยมที่มียอดร่วมกันที่จุดยอด', sig: 'fc', diff: 2 }),
    pcsOpt('ledge', { q: 'จากรูป เส้นสีเขียวเรียกว่าอะไร', fig: pcsF(4, { hl: 'ledge' }), opts: ['สันข้าง', 'สันฐาน', 'ด้านของฐาน'], right: 'สันข้าง', hint: 'สันที่ลากจากมุมของฐานขึ้นไปที่จุดยอด', sig: 'le', diff: 2 }),
    pcsOpt('bedge', { q: 'จากรูป เส้นสีชมพูเรียกว่าอะไร', fig: pcsF(4, { hl: 'bedge' }), opts: ['สันฐาน', 'สันข้าง', 'จุดยอด'], right: 'สันฐาน', hint: 'สันที่อยู่รอบฐาน', sig: 'be', diff: 2 }),
    pcsOpt('shape', { q: 'หน้าข้างของพีระมิดทุกชนิดเป็นรูปอะไร', opts: ['รูปสามเหลี่ยม', 'รูปสี่เหลี่ยมมุมฉาก', 'รูปเดียวกับฐาน'], right: 'รูปสามเหลี่ยม', hint: 'หน้าข้างทุกหน้ามีจุดยอดร่วมกัน', sig: 'sh', diff: 1 }),
    pcsTF('พีระมิดมีฐาน 2 ฐานที่เท่ากันทุกประการ', false, 'พีระมิดมีฐานเดียว ส่วนปริซึมมีฐาน 2 ฐาน', 2),
    pcsNum('cntF', { q: 'จากรูป พีระมิดนี้มีหน้าทั้งหมดกี่หน้า (นับฐานด้วย)', fig: pcsF(m), a: m + 1, unit: 'หน้า', hint: `ฐาน 1 หน้า + หน้าข้าง ${m} หน้า`, sig: 'f' + m, diff: 3 }),
    pcsNum('cntE', { q: 'จากรูป พีระมิดนี้มีสันทั้งหมดกี่สัน', fig: pcsF(k), a: 2 * k, unit: 'สัน', hint: `สันฐาน ${k} สัน + สันข้าง ${k} สัน`, sig: 'e' + k, diff: 4 }),
    pcsNum('cntV', { q: 'จากรูป พีระมิดนี้มีจุดยอดทั้งหมดกี่จุด', fig: pcsF(j), a: j + 1, unit: 'จุด', hint: `มุมของฐาน ${j} จุด + ยอดด้านบน 1 จุด`, sig: 'v' + j, diff: 3 }),
    pcsNum('ledN', { q: `พีระมิดฐาน${PCS_TH[m]}มีสันข้างกี่สัน`, a: m, unit: 'สัน', hint: 'สันข้าง 1 สันต่อมุมของฐาน 1 มุม', sig: 'le' + m, diff: 2 }),
    pcsNum('bedN', { q: `พีระมิดฐาน${PCS_TH[k]}มีสันฐานกี่สัน`, a: k, unit: 'สัน', hint: 'สันฐานคือด้านของรูปฐาน', sig: 'bn' + k, diff: 2 }),
    pcsOpt('byAll', { q: `พีระมิดรูปหนึ่งมีสันทั้งหมด ${2 * j} สัน ฐานเป็นรูปอะไร`, opts: [j, ...[3, 4, 5, 6, 8].filter(x => x !== j && x !== 2 * j)].slice(0, 3).map(x => `รูป${PCS_TH[x]}`), right: `รูป${PCS_TH[j]}`, hint: 'สันทั้งหมด = 2 × จำนวนด้านของฐาน', sig: 'ba' + j, diff: 5 }),
    pcsNum('lat', { q: `พีระมิดฐาน${PCS_TH[j]}มีหน้าข้างกี่หน้า`, a: j, unit: 'หน้า', hint: 'ฐานมีกี่ด้าน ก็มีหน้าข้างเท่านั้น', sig: 'lt' + j, diff: 2 }),
    pcsOpt('byE', { q: `พีระมิดรูปหนึ่งมีสันข้าง ${k} สัน ฐานเป็นรูปอะไร`, opts: [k, ...[3, 4, 5, 6, 8].filter(x => x !== k).slice(0, 2)].map(x => `รูป${PCS_TH[x]}`), right: `รูป${PCS_TH[k]}`, hint: 'สันข้าง 1 เส้นต่อมุมของฐาน 1 มุม', sig: 'be' + k, diff: 4 }),
    pcsOpt('cmp', { q: 'ข้อใดเป็นข้อแตกต่างระหว่างปริซึมกับพีระมิด', opts: ['ปริซึมมีฐาน 2 ฐาน พีระมิดมีฐานเดียวและมีจุดยอด', 'ปริซึมมีหน้าข้างเป็นรูปสามเหลี่ยม', 'พีระมิดไม่มีสัน'], right: 'ปริซึมมีฐาน 2 ฐาน พีระมิดมีฐานเดียวและมีจุดยอด', hint: 'นึกถึงกล่องกับหลังคาแหลม', sig: 'c', diff: 3 }),
    pcsOpt('obj', { q: 'สิ่งของใดมีลักษณะใกล้เคียงกับพีระมิด', opts: ['ขนมเทียน', 'กระป๋องนม', 'ลูกปิงปอง'], right: 'ขนมเทียน', hint: 'มีฐานเป็นรูปเหลี่ยมและยอดแหลม', sig: 'ob', diff: 1 })
  ]; };

/* ② สำรวจความสูงของพีระมิด — ความสูงตั้งฉาก กับ ความสูงเอียง ต่างกันอย่างไร และใช้ในขั้นตอนใด (ยังไม่คำนวณ) */
const pcsG2 = () => { const [a, h, l] = pcsP(PCS_SQ), u = pcsU();
  const fig = pcsF(4, { show: ['h', 'l'], lab: { h: `${h}`, l: `${l}`, a: `${a}` } });
  return [
    pcsOpt('idH', { q: 'จากรูป เส้นประสีม่วงคืออะไร', fig: pcsF(4, { show: ['h'] }), opts: ['ความสูงของพีระมิด (ตั้งฉากกับฐาน)', 'ความสูงเอียง', 'สันข้าง'], right: 'ความสูงของพีระมิด (ตั้งฉากกับฐาน)', hint: 'ลากจากจุดยอดลงมาตั้งฉากกับฐาน อยู่ภายในพีระมิด', sig: 'h', diff: 1 }),
    pcsOpt('idL', { q: 'จากรูป เส้นสีส้มบนหน้าข้างคืออะไร', fig: pcsF(4, { show: ['l'] }), opts: ['ความสูงเอียง', 'ความสูงของพีระมิด', 'สันข้าง'], right: 'ความสูงเอียง', hint: 'ความสูงของหน้าข้างรูปสามเหลี่ยม ลากจากจุดยอดตั้งฉากกับสันฐาน', sig: 'l', diff: 1 }),
    pcsOpt('idE', { q: 'จากรูป เส้นสีเขียวคือสันข้าง ส่วนเส้นสีส้มคืออะไร', fig: pcsF(4, { show: ['l', 'e'] }), opts: ['ความสูงเอียง', 'สันข้างอีกเส้น', 'ความสูงของพีระมิด'], right: 'ความสูงเอียง', hint: 'สันข้างไปที่มุมของฐาน ความสูงเอียงไปที่จุดกึ่งกลางของสันฐาน', sig: 'e', diff: 3 }),
    pcsOpt('perpH', { q: 'ความสูงของพีระมิด (h) ตั้งฉากกับอะไร', opts: ['ฐานของพีระมิด', 'สันฐาน', 'หน้าข้าง'], right: 'ฐานของพีระมิด', hint: 'h ลากจากจุดยอดลงมาตั้งฉากกับฐาน', sig: 'ph', diff: 2 }),
    pcsOpt('perpL', { q: 'ความสูงเอียง (l) ตั้งฉากกับอะไร', opts: ['สันฐาน ที่จุดกึ่งกลาง', 'ฐานของพีระมิด', 'สันข้าง'], right: 'สันฐาน ที่จุดกึ่งกลาง', hint: 'l อยู่บนหน้าข้าง เป็นความสูงของสามเหลี่ยมหน้าข้าง', sig: 'pl', diff: 3 }),
    pcsOpt('useV', { q: 'การหา “ปริมาตร” ของพีระมิด ต้องใช้ความสูงแบบใด', opts: ['ความสูงตั้งฉาก (h)', 'ความสูงเอียง (l)', 'ความยาวสันข้าง'], right: 'ความสูงตั้งฉาก (h)', hint: 'ปริมาตรวัดความสูงตรงจากฐานขึ้นไปถึงจุดยอด', sig: 'uv', diff: 2 }),
    pcsOpt('useA', { q: 'การหา “พื้นที่หน้าข้าง” ของพีระมิด ต้องใช้ความสูงแบบใด', opts: ['ความสูงเอียง (l)', 'ความสูงตั้งฉาก (h)', 'ความยาวสันข้าง'], right: 'ความสูงเอียง (l)', hint: 'หน้าข้างเป็นสามเหลี่ยม ความสูงของสามเหลี่ยมนั้นคือความสูงเอียง', sig: 'ua', diff: 2 }),
    pcsTF('ความสูงเอียงของพีระมิดยาวกว่าความสูงตั้งฉากเสมอ', true, 'ความสูงเอียงเอียงลงไปถึงขอบฐาน ส่วนความสูงตั้งฉากลงตรง ๆ ที่กลางฐาน จึงสั้นกว่า', 3),
    pcsTF('ความสูงตั้งฉากอยู่ภายในพีระมิด ส่วนความสูงเอียงอยู่บนหน้าข้าง', true, 'h มองไม่เห็นจากด้านนอก (เส้นประ) ส่วน l วาดบนหน้าข้างได้', 3),
    pcsNum('readL', { q: `จากรูป ความสูงเอียงของพีระมิดยาวกี่${pcsW(u)}`, fig, a: l, unit: u, hint: 'ความสูงเอียงคือเส้นสีส้มบนหน้าข้าง', sig: 'rl' + a, diff: 3 }),
    pcsNum('readH', { q: `จากรูป ความสูงของพีระมิด (ตั้งฉากกับฐาน) ยาวกี่${pcsW(u)}`, fig, a: h, unit: u, hint: 'ความสูงคือเส้นประสีม่วงภายในพีระมิด', sig: 'rh' + a, diff: 3 }),
    pcsOpt('long', { q: 'ในพีระมิดฐานจัตุรัสรูปเดียวกัน ความยาวใดยาวที่สุด', fig: pcsF(4, { show: ['h', 'l', 'e'] }), opts: ['สันข้าง', 'ความสูงเอียง', 'ความสูงตั้งฉาก'], right: 'สันข้าง', hint: 'สันข้างไปไกลถึงมุมของฐาน ยาวกว่าความสูงเอียง และความสูงเอียงยาวกว่าความสูงตั้งฉาก', sig: 'lg', diff: 4 })
  ]; };

/* ③ หาพื้นที่ฐานและพื้นที่หน้าข้าง — ทบทวนสามเหลี่ยม · ฐานหลายเหลี่ยม · หน้าข้างแต่ละหน้า · รวมหน้าข้าง (ความสูงเอียงกำหนดให้) */
const pcsG3 = () => { const [a, , l] = pcsP(PCS_SQ), b = pcsR(4, 12), hb = pcsR(2, 9) * 2, w = pcsR(4, 10), d = pcsR(w + 1, 14), u = pcsU(), tb = pcsP([[6, 4], [10, 6], [8, 5], [12, 7]]), k6 = pcsP([12, 15, 18, 20]), s3 = pcsP([6, 8, 10]), l3 = pcsP([9, 12, 15]), P = pcsP([24, 32, 40, 48]);
  const [L, Wd, lL, lW] = pcsP(PCS_RC);
  return [
    pcsNum('tri', { q: `รูปสามเหลี่ยมฐาน ${b} ${u} สูง ${hb} ${u} มีพื้นที่กี่${pcsW2(u)}`, a: b * hb / 2, unit: pcsU2(u), hint: 'พื้นที่สามเหลี่ยม = ½ × ฐาน × สูง', sig: b + ',' + hb, diff: 1 }),
    pcsNum('sq', { q: `ฐานของพีระมิดเป็นรูปสี่เหลี่ยมจัตุรัสยาวด้านละ ${a} ${u} พื้นที่ฐานเท่ากับกี่${pcsW2(u)}`, fig: pcsF(4, { hl: 'base', pitch: .6, lab: { a: `${a} ${u}` } }), a: a * a, unit: pcsU2(u), hint: 'ด้าน × ด้าน', sig: 'sq' + a, diff: 1 }),
    pcsNum('rect', { q: `ฐานพีระมิดเป็นรูปสี่เหลี่ยมผืนผ้ากว้าง ${w} ${u} ยาว ${d} ${u} พื้นที่ฐานเท่ากับกี่${pcsW2(u)}`, fig: pcsF(4, { rect: [3, 1.8], hl: 'base', pitch: .6, lab: { a: `${d}`, d: `${w}` } }), a: w * d, unit: pcsU2(u), hint: 'กว้าง × ยาว', sig: 'r' + w + d, diff: 2 }),
    pcsNum('triB', { q: `ฐานพีระมิดเป็นรูปสามเหลี่ยม ฐานของสามเหลี่ยมยาว ${tb[0]} ${u} สูง ${tb[1]} ${u} พื้นที่ฐานเท่ากับกี่${pcsW2(u)}`, fig: pcsF(3, { hl: 'base', pitch: .6 }), a: tb[0] * tb[1] / 2, unit: pcsU2(u), hint: '½ × ฐาน × สูง ของรูปสามเหลี่ยมที่เป็นฐาน', sig: 'tb' + tb, diff: 3 }),
    pcsNum('hexB', { q: `ฐานพีระมิดเป็นรูปหกเหลี่ยมด้านเท่า แบ่งเป็นสามเหลี่ยมด้านเท่าได้ 6 รูป รูปละ ${k6} ${pcsU2(u)} พื้นที่ฐานเท่ากับกี่${pcsW2(u)}`, fig: pcsF(6, { hl: 'base', pitch: .6 }), a: 6 * k6, unit: pcsU2(u), hint: '6 × พื้นที่สามเหลี่ยม 1 รูป', sig: 'hx' + k6, diff: 4 }),
    pcsNum('per', { q: `ฐานพีระมิดเป็นรูปสี่เหลี่ยมจัตุรัสมีความยาวรอบฐาน ${P} ${u} พื้นที่ฐานเท่ากับกี่${pcsW2(u)}`, a: (P / 4) ** 2, unit: pcsU2(u), hint: `ด้านฐาน = ${P} ÷ 4 = ${P / 4}`, sig: 'pe' + P, diff: 4 }),
    pcsNum('face', { q: `พีระมิดฐานจัตุรัสยาวด้านละ ${a} ${u} ความสูงเอียง ${l} ${u} หน้าข้าง 1 หน้ามีพื้นที่กี่${pcsW2(u)}`, fig: pcsF(4, { show: ['l'], hl: 'face', lab: { a: `${a}`, l: `${l}` } }), a: a * l / 2, unit: pcsU2(u), hint: 'หน้าข้างเป็นสามเหลี่ยม: ฐาน = ด้านฐาน สูง = ความสูงเอียง', sig: 'f' + a, diff: 3 }),
    pcsNum('all4', { q: `พีระมิดฐานจัตุรัสยาวด้านละ ${a} ${u} ความสูงเอียง ${l} ${u} หน้าข้างทั้ง 4 หน้ารวมกันมีพื้นที่กี่${pcsW2(u)}`, fig: pcsF(4, { show: ['l'], lab: { a: `${a}`, l: `${l}` } }), a: 2 * a * l, unit: pcsU2(u), hint: `หน้าข้าง 4 หน้าเท่ากัน: 4 × (½ × ${a} × ${l})`, sig: 'a4' + a, diff: 4 }),
    pcsNum('lat3', { q: `พีระมิดฐานสามเหลี่ยมด้านเท่ายาวด้านละ ${s3} ${u} ความสูงเอียง ${l3} ${u} หน้าข้างทั้งหมดรวมกันมีพื้นที่กี่${pcsW2(u)}`, fig: pcsF(3, { show: ['l'] }), a: 3 * s3 * l3 / 2, unit: pcsU2(u), hint: '3 หน้า × (½ × ด้านฐาน × ความสูงเอียง)', sig: 'l3' + s3 + l3, diff: 5 }),
    pcsNum('rect4', { q: `พีระมิดฐานสี่เหลี่ยมผืนผ้ายาว ${L} ซม. กว้าง ${Wd} ซม. หน้าข้างที่อยู่บนด้านยาวสูงเอียง ${lL} ซม. หน้าข้างที่อยู่บนด้านกว้างสูงเอียง ${lW} ซม. หน้าข้างทั้ง 4 หน้ารวมกันมีพื้นที่กี่ตารางเซนติเมตร`, fig: pcsF(4, { rect: [3, 1.8] }), a: L * lL + Wd * lW, unit: 'ตร.ซม.', hint: `หน้าข้างมี 2 แบบ แบบละ 2 หน้า: 2(½ × ${L} × ${lL}) + 2(½ × ${Wd} × ${lW})`, sig: 'r4' + L, diff: 6 }),
    pcsOpt('mist', { q: `หาพื้นที่หน้าข้าง 1 หน้าของพีระมิดฐานจัตุรัส โดยใช้ ½ × ด้านฐาน × ความสูงของพีระมิด ผิดตรงไหน`, opts: ['ต้องใช้ความสูงเอียง ไม่ใช่ความสูงของพีระมิด', 'ไม่ต้องคูณ ½', 'ต้องใช้ด้านฐาน 2 เท่า'], right: 'ต้องใช้ความสูงเอียง ไม่ใช่ความสูงของพีระมิด', hint: 'ความสูงของหน้าข้างรูปสามเหลี่ยม = ความสูงเอียง', sig: 'm', diff: 5 })
  ]; };

/* ④ หาพื้นที่ผิวของพีระมิด — ผิวข้าง ผิวทั้งหมด (รูปคลี่) ฐานหลายแบบ และวัสดุ */
const pcsG4 = () => { const [a, , l] = pcsP(PCS_SQ), [a2, , l2] = pcsP(PCS_SQ), n = pcsP([3, 4, 5, 6]), u = pcsU(), s3 = pcsP([6, 8, 10]), L3 = pcsP([9, 12, 15]), s6 = pcsP([4, 6, 8]), L6 = pcsP([10, 12]), s5 = pcsP([6, 8]), L5 = pcsP([9, 10, 12]), [ta, , tl] = pcsP(PCS_SQ.slice(0, 5));
  const [L, Wd, lL, lW] = pcsP(PCS_RC);
  return [
    pcsOpt('lat', { q: '“พื้นที่ผิวข้าง” ของพีระมิด หมายถึงข้อใด', opts: ['พื้นที่หน้าข้างทุกหน้ารวมกัน ไม่รวมฐาน', 'พื้นที่ทุกหน้ารวมฐาน', 'พื้นที่ฐานอย่างเดียว'], right: 'พื้นที่หน้าข้างทุกหน้ารวมกัน ไม่รวมฐาน', hint: 'ผิวข้าง = รอบข้าง', sig: 'lat', diff: 1 }),
    pcsOpt('tot', { q: 'พื้นที่ผิวทั้งหมดของพีระมิดเท่ากับข้อใด', opts: ['พื้นที่ฐาน + พื้นที่ผิวข้าง', 'พื้นที่ผิวข้าง × 2', 'พื้นที่ฐาน × ความสูง'], right: 'พื้นที่ฐาน + พื้นที่ผิวข้าง', hint: 'นับทุกหน้าของรูปคลี่: ฐาน 1 หน้า + หน้าข้างทั้งหมด', sig: 'tot', diff: 1 }),
    pcsOpt('net', { q: 'รูปคลี่นี้พับแล้วได้รูปเรขาคณิตสามมิติใด', fig: pcsNet(n), opts: [`พีระมิดฐาน${PCS_TH[n]}`, `ปริซึม${PCS_TH[n]}`, `พีระมิดฐาน${PCS_TH[n === 6 ? 5 : n + 1]}`], right: `พีระมิดฐาน${PCS_TH[n]}`, hint: 'รูปตรงกลางคือฐาน สามเหลี่ยมรอบฐานพับขึ้นไปพบกันที่จุดยอด', sig: 'nt' + n, diff: 2 }),
    pcsTF('พื้นที่ผิวข้างของพีระมิดที่ฐานเป็นรูปหลายเหลี่ยมด้านเท่า = ½ × ความยาวรอบฐาน × ความสูงเอียง', true, 'หน้าข้าง n หน้าเท่ากัน: n × ½ × ด้าน × l = ½ × (n × ด้าน) × l', 3),
    pcsNum('L', { q: `พีระมิดฐานจัตุรัสยาวด้านละ ${a} ${u} ความสูงเอียง ${l} ${u} มีพื้นที่ผิวข้างกี่${pcsW2(u)}`, fig: pcsNet(4, { la: `${a}`, ll: `${l}`, l: l / a }), a: 2 * a * l, unit: pcsU2(u), hint: `½ × (4 × ${a}) × ${l}`, sig: 'L' + a, diff: 3 }),
    pcsNum('T', { q: `พีระมิดฐานจัตุรัสยาวด้านละ ${a2} ${u} ความสูงเอียง ${l2} ${u} มีพื้นที่ผิวทั้งหมดกี่${pcsW2(u)}`, fig: pcsNet(4, { la: `${a2}`, ll: `${l2}`, l: l2 / a2 }), a: a2 * a2 + 2 * a2 * l2, unit: pcsU2(u), hint: `ฐาน ${a2} × ${a2} + ผิวข้าง ½ × ${4 * a2} × ${l2}`, sig: 'T' + a2, diff: 4 }),
    pcsNum('L3', { q: `พีระมิดฐานสามเหลี่ยมด้านเท่ายาวด้านละ ${s3} ${u} ความสูงเอียง ${L3} ${u} มีพื้นที่ผิวข้างกี่${pcsW2(u)}`, fig: pcsF(3, { show: ['l'] }), a: 3 * s3 * L3 / 2, unit: pcsU2(u), hint: `½ × (3 × ${s3}) × ${L3}`, sig: 'L3' + s3 + L3, diff: 4 }),
    pcsNum('L5', { q: `พีระมิดฐานห้าเหลี่ยมด้านเท่ามุมเท่ายาวด้านละ ${s5} ${u} ความสูงเอียง ${L5} ${u} มีพื้นที่ผิวข้างกี่${pcsW2(u)}`, fig: pcsF(5, { show: ['l'] }), a: 5 * s5 * L5 / 2, unit: pcsU2(u), hint: `½ × (5 × ${s5}) × ${L5}`, sig: 'L5' + s5 + L5, diff: 5 }),
    pcsNum('L6', { q: `พีระมิดฐานหกเหลี่ยมด้านเท่ายาวด้านละ ${s6} ${u} ความสูงเอียง ${L6} ${u} มีพื้นที่ผิวข้างกี่${pcsW2(u)}`, fig: pcsF(6, { show: ['l'] }), a: 3 * s6 * L6, unit: pcsU2(u), hint: `½ × (6 × ${s6}) × ${L6}`, sig: 'L6' + s6 + L6, diff: 5 }),
    pcsNum('tent', { story: `เต็นท์ทรงพีระมิดฐานจัตุรัสยาวด้านละ ${ta} ม. ความสูงเอียง ${tl} ม. ไม่มีผ้าปูพื้น`, q: 'ต้องใช้ผ้าทำเต็นท์กี่ตารางเมตร', a: 2 * ta * tl, unit: 'ตร.ม.', hint: 'ไม่มีพื้น = ใช้เฉพาะพื้นที่ผิวข้าง', sig: 'tn' + ta, diff: 4 }),
    pcsNum('box', { story: `กล่องของขวัญทรงพีระมิดฐานจัตุรัสยาวด้านละ ${a} ซม. ความสูงเอียง ${l} ซม. ปิดทุกด้าน`, q: 'ต้องใช้กระดาษอย่างน้อยกี่ตารางเซนติเมตร', a: a * a + 2 * a * l, unit: 'ตร.ซม.', hint: 'ปิดทุกด้าน = พื้นที่ผิวทั้งหมด (รวมฐาน)', sig: 'bx' + a, diff: 5 }),
    pcsOpt('mist', { q: `หาพื้นที่ผิวทั้งหมดของพีระมิดฐานจัตุรัสยาวด้านละ ${a} ความสูงเอียง ${l} ได้ ${2 * a * l} ผิดตรงไหน`, opts: ['ลืมบวกพื้นที่ฐาน', 'ต้องหารด้วย 3', 'ต้องใช้ความสูงตั้งฉาก'], right: 'ลืมบวกพื้นที่ฐาน', hint: `${2 * a * l} เป็นพื้นที่ผิวข้างอย่างเดียว`, sig: 'm' + a, diff: 5 }),
    pcsNum('rectT', { q: `พีระมิดฐานสี่เหลี่ยมผืนผ้ายาว ${L} ซม. กว้าง ${Wd} ซม. หน้าข้างบนด้านยาวสูงเอียง ${lL} ซม. หน้าข้างบนด้านกว้างสูงเอียง ${lW} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร`, fig: pcsF(4, { rect: [3, 1.8] }), a: L * Wd + L * lL + Wd * lW, unit: 'ตร.ซม.', hint: `ฐาน ${L} × ${Wd} + หน้าข้าง 2(½ × ${L} × ${lL}) + 2(½ × ${Wd} × ${lW}) — ฐานไม่ใช่ด้านเท่า ใช้ ½ × รอบฐาน × l ค่าเดียวไม่ได้`, sig: 'rt' + L, diff: 7 })
  ]; };

/* ⑤ หาปริมาตรของพีระมิด — ⅓ ของปริซึมที่ฐานและสูงเท่ากัน · V = ⅓Bh */
const pcsG5 = () => { const u = pcsU(), Vp = 3 * pcsR(10, 90), B = pcsP([24, 36, 45, 60, 72]), Hb = pcsP([5, 7, 8, 10, 11]), sq = pcsP([[6, 4], [9, 10], [12, 8], [10, 12], [15, 4]]), w = pcsR(3, 8), d = pcsR(4, 9), hr = 3 * pcsR(2, 5), tb = pcsP([[10, 6, 9], [8, 6, 5], [12, 5, 6]]), c = pcsP([6, 9, 12]);
  return [
    pcsOpt('rel', { q: 'พีระมิดกับปริซึมที่มีพื้นที่ฐานเท่ากันและสูงเท่ากัน ปริมาตรสัมพันธ์กันอย่างไร', fig: pcsF(4), opts: ['พีระมิด = ⅓ ของปริซึม', 'พีระมิด = ½ ของปริซึม', 'เท่ากัน'], right: 'พีระมิด = ⅓ ของปริซึม', hint: 'ตักทรายเต็มพีระมิด 3 ครั้ง เทลงปริซึมได้เต็มพอดี', sig: 'rel', diff: 1 }),
    pcsOpt('pour', { q: 'ตักน้ำเต็มภาชนะทรงพีระมิด เทลงภาชนะทรงปริซึมที่ฐานเท่ากันและสูงเท่ากัน ต้องเทกี่ครั้งจึงเต็ม', opts: ['3 ครั้ง', '2 ครั้ง', '4 ครั้ง'], right: '3 ครั้ง', hint: 'พีระมิดจุได้ ⅓ ของปริซึม', sig: 'po', diff: 1 }),
    pcsOpt('f', { q: 'สูตรปริมาตรของพีระมิดคือข้อใด (B = พื้นที่ฐาน, h = ความสูง)', opts: ['V = ⅓Bh', 'V = Bh', 'V = ½Bh'], right: 'V = ⅓Bh', hint: '⅓ ของปริซึมที่ฐานและสูงเท่ากัน', sig: 'f', diff: 2 }),
    pcsTF('ถ้าพีระมิดกับปริซึมมีฐานเท่ากันแต่สูงไม่เท่ากัน ปริมาตรพีระมิดก็ยังเป็น ⅓ ของปริซึม', false, 'ความสัมพันธ์ ⅓ ใช้ได้เมื่อพื้นที่ฐานเท่ากันและสูงเท่ากันเท่านั้น', 3),
    pcsOpt('unit', { q: 'ปริมาตรของพีระมิดที่วัดความยาวเป็นเซนติเมตร มีหน่วยเป็นข้อใด', opts: ['ลูกบาศก์เซนติเมตร', 'ตารางเซนติเมตร', 'เซนติเมตร'], right: 'ลูกบาศก์เซนติเมตร', hint: 'ปริมาตรเป็นหน่วยลูกบาศก์', sig: 'un', diff: 2 }),
    pcsNum('fromP', { q: `ปริซึมมีปริมาตร ${pcsN(Vp)} ${pcsU3(u)} พีระมิดที่มีพื้นที่ฐานเท่ากันและสูงเท่ากันมีปริมาตรกี่${pcsW3(u)}`, a: Vp / 3, unit: pcsU3(u), hint: `${Vp} ÷ 3`, sig: 'fp' + Vp, diff: 2 }),
    pcsNum('Bh', { q: `พีระมิดมีพื้นที่ฐาน ${B} ${pcsU2(u)} สูง ${Hb * 3} ${u} มีปริมาตรกี่${pcsW3(u)}`, a: B * Hb, unit: pcsU3(u), hint: `⅓ × ${B} × ${Hb * 3}`, sig: 'bh' + B + Hb, diff: 3 }),
    pcsNum('sq', { q: `พีระมิดฐานจัตุรัสยาวด้านละ ${sq[0]} ${u} สูง ${sq[1]} ${u} มีปริมาตรกี่${pcsW3(u)}`, fig: pcsF(4, { show: ['h'], lab: { a: `${sq[0]}`, h: `${sq[1]}` } }), a: sq[0] * sq[0] * sq[1] / 3, unit: pcsU3(u), hint: `⅓ × (${sq[0]} × ${sq[0]}) × ${sq[1]}`, sig: 'sq' + sq, diff: 3 }),
    pcsNum('rect', { q: `พีระมิดฐานสี่เหลี่ยมผืนผ้ากว้าง ${w} ${u} ยาว ${d} ${u} สูง ${hr} ${u} มีปริมาตรกี่${pcsW3(u)}`, fig: pcsF(4, { rect: [3, 1.8], show: ['h'] }), a: w * d * hr / 3, unit: pcsU3(u), hint: `⅓ × (${w} × ${d}) × ${hr}`, sig: 'rc' + w + d + hr, diff: 4 }),
    pcsNum('tri', { q: `พีระมิดฐานสามเหลี่ยม ฐานของสามเหลี่ยมยาว ${tb[0]} ${u} สูง ${tb[1]} ${u} พีระมิดสูง ${tb[2]} ${u} มีปริมาตรกี่${pcsW3(u)}`, fig: pcsF(3, { show: ['h'] }), a: tb[0] * tb[1] / 2 * tb[2] / 3, unit: pcsU3(u), hint: 'หาพื้นที่ฐาน (½ × ฐาน × สูง) ก่อน แล้ว ⅓ × พื้นที่ฐาน × ความสูงพีระมิด', sig: 'tr' + tb, diff: 5 }),
    pcsNum('cube3', { q: `ลูกบาศก์ยาวด้านละ ${c} ${u} ตัดเป็นพีระมิดที่เท่ากันทุกประการ 3 ชิ้น ชิ้นหนึ่งมีปริมาตรกี่${pcsW3(u)}`, a: c ** 3 / 3, unit: pcsU3(u), hint: `${c}³ ÷ 3 = ⅓ × (${c} × ${c}) × ${c}`, sig: 'c3' + c, diff: 4 }),
    pcsOpt('mist', { q: 'นักเรียนหาปริมาตรพีระมิดโดยใช้ ⅓ × พื้นที่ฐาน × ความสูงเอียง ผิดตรงไหน', opts: ['ต้องใช้ความสูงตั้งฉาก ไม่ใช่ความสูงเอียง', 'ต้องคูณ 3 แทน', 'ไม่ผิด'], right: 'ต้องใช้ความสูงตั้งฉาก ไม่ใช่ความสูงเอียง', hint: 'ปริมาตรใช้ h, ความสูงเอียงใช้หาพื้นที่หน้าข้าง', sig: 'ms', diff: 5 })
  ]; };

/* ⑥ โจทย์ประยุกต์พีระมิด — ปริมาตรจากสถานการณ์ · หา h · หาพื้นที่ฐาน · ผสมพื้นที่ผิวกับปริมาตร */
const pcsG6 = () => { const u = pcsU(), B = pcsP([36, 48, 60, 72, 90]), hh = pcsP([5, 6, 8, 10]), V = B * hh / 3, [a, h, l] = pcsP(PCS_SQ.filter(t => (t[0] * t[0] * t[1]) % 3 === 0)), cs = pcsP([12, 18, 24]), ah = pcsP([[6, 5], [8, 6], [9, 4]]), pv = pcsP([[6, 8], [9, 12], [12, 5]]), n = pcsP([50, 100, 200]);
  return [
    pcsOpt('re', { q: 'จาก V = ⅓Bh ถ้าต้องการหาความสูง h เขียนได้อย่างไร', opts: ['h = 3V ÷ B', 'h = V ÷ 3B', 'h = 3B ÷ V'], right: 'h = 3V ÷ B', hint: 'คูณ 3 ทั้งสองข้าง ได้ 3V = Bh แล้วหารด้วย B', sig: 're', diff: 3 }),
    pcsNum('h', { q: `พีระมิดมีปริมาตร ${V} ${pcsU3(u)} พื้นที่ฐาน ${B} ${pcsU2(u)} สูงกี่${pcsW(u)}`, a: hh, unit: u, hint: `h = 3 × ${V} ÷ ${B}`, sig: 'h' + V + B, diff: 4 }),
    pcsNum('B', { q: `พีระมิดมีปริมาตร ${V} ${pcsU3(u)} สูง ${hh} ${u} พื้นที่ฐานเท่ากับกี่${pcsW2(u)}`, a: B, unit: pcsU2(u), hint: `B = 3 × ${V} ÷ ${hh}`, sig: 'B' + V + hh, diff: 4 }),
    pcsNum('a', { q: `พีระมิดฐานจัตุรัสมีปริมาตร ${pv[0] * pv[0] * pv[1] / 3} ${pcsU3(u)} สูง ${pv[1]} ${u} ฐานยาวด้านละกี่${pcsW(u)}`, a: pv[0], unit: u, hint: `พื้นที่ฐาน = 3V ÷ h = ${pv[0] * pv[0]} แล้วด้าน = √${pv[0] * pv[0]}`, sig: 'a' + pv, diff: 6 }),
    pcsNum('per', { q: `พีระมิดฐานจัตุรัสมีปริมาตร ${pv[0] * pv[0] * pv[1] / 3} ${pcsU3(u)} สูง ${pv[1]} ${u} ความยาวรอบฐานเท่ากับกี่${pcsW(u)}`, a: 4 * pv[0], unit: u, hint: `ด้านฐาน = √(3V ÷ h) = ${pv[0]} แล้วคูณ 4`, sig: 'pr' + pv, diff: 7 }),
    pcsNum('paper', { story: `ที่ทับกระดาษแก้วทรงพีระมิดฐานจัตุรัสยาวด้านละ ${ah[0]} ซม. สูง ${ah[1]} ซม.`, q: 'ใช้แก้วกี่ลูกบาศก์เซนติเมตร', a: ah[0] * ah[0] * ah[1] / 3, unit: 'ลบ.ซม.', hint: 'เนื้อแก้ว = ปริมาตร', sig: 'pp' + ah, diff: 3 }),
    pcsNum('dess', { story: `ขนมทรงพีระมิดฐานจัตุรัสยาวด้านละ 4 ซม. สูง 3 ซม. ทำ ${n} ชิ้น`, q: 'ต้องใช้แป้งรวมกี่ลูกบาศก์เซนติเมตร', a: 16 * n, unit: 'ลบ.ซม.', hint: `1 ชิ้น = ⅓ × 16 × 3 = 16 แล้วคูณ ${n}`, sig: 'ds' + n, diff: 4 }),
    pcsNum('cut', { story: `ก้อนไม้ทรงลูกบาศก์ยาวด้านละ ${cs} ซม. แกะเป็นพีระมิดที่มีฐานเป็นหน้าหนึ่งของลูกบาศก์และสูงเท่าลูกบาศก์`, q: 'เศษไม้ที่ตัดทิ้งมีปริมาตรกี่ลูกบาศก์เซนติเมตร', a: cs ** 3 * 2 / 3, unit: 'ลบ.ซม.', hint: 'เศษ = ลูกบาศก์ − พีระมิด = ⅔ ของลูกบาศก์', sig: 'ct' + cs, diff: 6 }),
    pcsNum('two', { story: `นำพีระมิดฐานจัตุรัสยาวด้านละ ${ah[0]} ม. สูง ${ah[1]} ม. สองอันมาประกบฐานกัน`, q: 'รูปที่ได้มีปริมาตรกี่ลูกบาศก์เมตร', a: 2 * ah[0] * ah[0] * ah[1] / 3, unit: 'ลบ.ม.', hint: 'ปริมาตรรวม = 2 เท่าของพีระมิด 1 อัน', sig: 'tw' + ah, diff: 5 }),
    pcsNum('mixA', { q: `พีระมิดฐานจัตุรัสยาวด้านละ ${a} ซม. สูง ${h} ซม. ความสูงเอียง ${l} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร`, fig: pcsF(4, { show: ['h', 'l'], lab: { a: `${a}`, h: `${h}`, l: `${l}` } }), a: a * a + 2 * a * l, unit: 'ตร.ซม.', hint: 'พื้นที่ผิวใช้ความสูงเอียง l (ไม่ใช้ h)', sig: 'ma' + a, diff: 5 }),
    pcsNum('mixV', { q: `พีระมิดฐานจัตุรัสยาวด้านละ ${a} ซม. สูง ${h} ซม. ความสูงเอียง ${l} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร`, fig: pcsF(4, { show: ['h', 'l'], lab: { a: `${a}`, h: `${h}`, l: `${l}` } }), a: a * a * h / 3, unit: 'ลบ.ซม.', hint: 'ปริมาตรใช้ความสูงตั้งฉาก h (ไม่ใช้ l)', sig: 'mv' + a, diff: 5 }),
    pcsOpt('which', { q: 'ต้องการรู้ว่าต้องใช้กระดาษห่อกล่องทรงพีระมิดเท่าใด ต้องหาอะไร', opts: ['พื้นที่ผิวทั้งหมด', 'ปริมาตร', 'ความสูงตั้งฉาก'], right: 'พื้นที่ผิวทั้งหมด', hint: 'กระดาษห่อด้านนอก = พื้นที่ผิว', sig: 'wh', diff: 3 })
  ]; };

/* =========================================================
   หมวด 2 กรวย
   ========================================================= */
/* ⑦ รู้จักกรวยและส่วนประกอบ — ฐานวงกลม จุดยอด รัศมี/เส้นผ่านศูนย์กลาง ความสูง ความสูงเอียง (ยังไม่คำนวณด้วยพีทาโกรัส) */
const pcsG7 = () => { const r = pcsR(3, 15), d = 2 * pcsR(4, 12), [rr, hh, ll] = pcsP(PCS_TR), u = pcsU();
  return [
    pcsOpt('name', { q: 'จากรูป รูปเรขาคณิตสามมิตินี้ชื่ออะไร', fig: pcsCF({}), opts: ['กรวย', 'พีระมิด', 'ทรงกระบอก'], right: 'กรวย', hint: 'ฐานเป็นวงกลม มียอดแหลม', sig: 'nm', diff: 1 }),
    pcsOpt('base', { q: 'ฐานของกรวยเป็นรูปอะไร', fig: pcsCF({ hl: 'base', pitch: .55 }), opts: ['วงกลม', 'สามเหลี่ยม', 'สี่เหลี่ยมจัตุรัส'], right: 'วงกลม', hint: 'มองจากด้านล่างจะเห็นเป็นวงกลม', sig: 'bs', diff: 1 }),
    pcsOpt('apex', { q: 'จากรูป จุดสีแดงเรียกว่าอะไร', fig: pcsCF({ apex: 1 }), opts: ['จุดยอดของกรวย', 'จุดศูนย์กลางของฐาน', 'ขอบของฐาน'], right: 'จุดยอดของกรวย', hint: 'ยอดแหลมที่ไม่อยู่บนระนาบของฐาน', sig: 'ap', diff: 1 }),
    pcsOpt('idR', { q: 'จากรูป เส้นสีชมพูที่ฐานคืออะไร', fig: pcsCF({ show: ['r'] }), opts: ['รัศมีของฐาน', 'เส้นผ่านศูนย์กลาง', 'ความสูงเอียง'], right: 'รัศมีของฐาน', hint: 'จากจุดศูนย์กลางไปถึงขอบวงกลม', sig: 'r', diff: 2 }),
    pcsOpt('idD', { q: 'จากรูป เส้นสีส้มที่ผ่านจุดศูนย์กลางของฐานคืออะไร', fig: pcsCF({ show: ['d'] }), opts: ['เส้นผ่านศูนย์กลาง', 'รัศมี', 'ความสูง'], right: 'เส้นผ่านศูนย์กลาง', hint: 'ลากผ่านจุดศูนย์กลางจากขอบถึงขอบ', sig: 'd', diff: 2 }),
    pcsOpt('idH', { q: 'จากรูป เส้นประสีม่วงคืออะไร', fig: pcsCF({ show: ['h'] }), opts: ['ความสูงของกรวย', 'ความสูงเอียง', 'รัศมี'], right: 'ความสูงของกรวย', hint: 'จากจุดยอดตั้งฉากลงที่จุดศูนย์กลางของฐาน', sig: 'h', diff: 2 }),
    pcsOpt('idL', { q: 'จากรูป เส้นสีเขียวบนผิวข้างคืออะไร', fig: pcsCF({ show: ['l'] }), opts: ['ความสูงเอียง', 'ความสูงของกรวย', 'เส้นผ่านศูนย์กลาง'], right: 'ความสูงเอียง', hint: 'จากจุดยอดไปถึงขอบฐาน ตามผิวข้าง', sig: 'l', diff: 2 }),
    pcsNum('d', { q: `กรวยมีรัศมีของฐาน ${r} ${u} เส้นผ่านศูนย์กลางของฐานยาวกี่${pcsW(u)}`, a: 2 * r, unit: u, hint: 'เส้นผ่านศูนย์กลาง = 2 × รัศมี', sig: 'd' + r, diff: 2 }),
    pcsNum('r', { q: `กรวยมีเส้นผ่านศูนย์กลางของฐาน ${d} ${u} รัศมียาวกี่${pcsW(u)}`, a: d / 2, unit: u, hint: 'รัศมี = เส้นผ่านศูนย์กลาง ÷ 2', sig: 'r' + d, diff: 2 }),
    pcsNum('read', { q: `จากรูป ความสูงเอียงของกรวยยาวกี่${pcsW(u)}`, fig: pcsCF({ show: ['r', 'h', 'l'], lab: { r: `${rr}`, h: `${hh}`, l: `${ll}` } }), a: ll, unit: u, hint: 'ความสูงเอียงคือเส้นสีเขียวบนผิวข้าง', sig: 'rd' + rr, diff: 3 }),
    pcsTF('ระยะจากจุดยอดของกรวยไปยังจุดใดก็ได้บนขอบฐาน ยาวเท่ากันเสมอ', true, 'ทุกเส้นนี้คือความสูงเอียง ยาวเท่ากันหมด', 3),
    pcsTF('กรวยมีสันและมีจุดยอด 2 จุด', false, 'กรวยมีจุดยอด 1 จุด และไม่มีสัน (ผิวข้างเป็นผิวโค้ง)', 3),
    pcsOpt('obj', { q: 'สิ่งของใดมีลักษณะเป็นกรวย', opts: ['กรวยจราจร', 'ลูกบอล', 'กล่องนม'], right: 'กรวยจราจร', hint: 'ฐานกลม ยอดแหลม', sig: 'ob', diff: 1 })
  ]; };

/* ⑧ ความสัมพันธ์ในกรวย — l² = r² + h² และโจทย์ย้อนกลับ */
const pcsG8 = () => { const [r, h, l] = pcsP(PCS_TR), [r2, h2, l2] = pcsP(PCS_TR), [r3, h3, l3] = pcsP(PCS_TR), [r4, h4, l4] = pcsP(PCS_TR), u = pcsU();
  return [
    pcsOpt('eq', { q: 'ความสัมพันธ์ระหว่างรัศมี r ความสูง h และความสูงเอียง l ของกรวยคือข้อใด', fig: pcsCF({ show: ['r', 'h', 'l'], lab: { r: 'r', h: 'h', l: 'l' } }), opts: ['l² = r² + h²', 'l = r + h', 'h² = r² + l²'], right: 'l² = r² + h²', hint: 'r, h, l เป็นด้านของสามเหลี่ยมมุมฉาก มี l เป็นด้านตรงข้ามมุมฉาก', sig: 'eq', diff: 1 }),
    pcsOpt('ra', { q: 'สามเหลี่ยมมุมฉากที่มีด้าน r, h, l มีมุมฉากอยู่ที่ใด', opts: ['จุดศูนย์กลางของฐาน', 'จุดยอดของกรวย', 'ขอบของฐาน'], right: 'จุดศูนย์กลางของฐาน', hint: 'ความสูงตั้งฉากกับรัศมีที่จุดศูนย์กลางของฐาน', sig: 'ra', diff: 2 }),
    pcsNum('l', { q: `กรวยมีรัศมี ${r} ${u} สูง ${h} ${u} ความสูงเอียงยาวกี่${pcsW(u)}`, fig: pcsCF({ show: ['r', 'h', 'l'], lab: { r: `${r}`, h: `${h}`, l: 'l = ?' } }), a: l, unit: u, hint: `l = √(${r}² + ${h}²)`, sig: 'l' + r + h, diff: 3 }),
    pcsNum('h', { q: `กรวยมีรัศมี ${r2} ${u} ความสูงเอียง ${l2} ${u} กรวยสูงกี่${pcsW(u)}`, fig: pcsCF({ show: ['r', 'h', 'l'], lab: { r: `${r2}`, h: 'h = ?', l: `${l2}` } }), a: h2, unit: u, hint: `h = √(${l2}² − ${r2}²)`, sig: 'h' + r2 + l2, diff: 4 }),
    pcsNum('r', { q: `กรวยสูง ${h3} ${u} ความสูงเอียง ${l3} ${u} รัศมีของฐานยาวกี่${pcsW(u)}`, fig: pcsCF({ show: ['r', 'h', 'l'], lab: { r: 'r = ?', h: `${h3}`, l: `${l3}` } }), a: r3, unit: u, hint: `r = √(${l3}² − ${h3}²)`, sig: 'r' + h3 + l3, diff: 4 }),
    pcsNum('dl', { q: `กรวยมีเส้นผ่านศูนย์กลางของฐาน ${2 * r4} ${u} สูง ${h4} ${u} ความสูงเอียงยาวกี่${pcsW(u)}`, a: l4, unit: u, hint: `รัศมี = ${r4} แล้ว l = √(${r4}² + ${h4}²)`, sig: 'dl' + r4, diff: 5 }),
    pcsNum('dh', { q: `กรวยมีเส้นผ่านศูนย์กลางของฐาน ${2 * r2} ${u} ความสูงเอียง ${l2} ${u} กรวยสูงกี่${pcsW(u)}`, a: h2, unit: u, hint: `ใช้รัศมี ${r2} (ไม่ใช่ ${2 * r2}) แล้ว h = √(${l2}² − ${r2}²)`, sig: 'dh' + r2, diff: 6 }),
    pcsOpt('mist', { q: `นักเรียนหาความสูงเอียงของกรวยรัศมี ${r} สูง ${h} ได้ ${r + h} ผิดตรงไหน`, opts: ['ต้องใช้ √(r² + h²) ไม่ใช่ r + h', 'ต้องใช้ r − h', 'ถูกต้องแล้ว'], right: 'ต้องใช้ √(r² + h²) ไม่ใช่ r + h', hint: 'ใช้ทฤษฎีบทพีทาโกรัส', sig: 'm', diff: 4 }),
    pcsOpt('mist2', { q: `นักเรียนหาความสูงของกรวยรัศมี ${r2} ความสูงเอียง ${l2} โดยคิด √(${l2}² + ${r2}²) ผิดตรงไหน`, opts: ['ต้องลบ: h = √(l² − r²)', 'ต้องหารด้วย 2', 'ถูกต้องแล้ว'], right: 'ต้องลบ: h = √(l² − r²)', hint: 'l เป็นด้านตรงข้ามมุมฉาก ยาวที่สุด', sig: 'm2', diff: 5 }),
    pcsNum('hat', { story: `หมวกวันเกิดทรงกรวยมีรัศมีของฐาน ${r} ซม. สูง ${h} ซม.`, q: 'ความยาวจากปลายหมวกถึงขอบหมวกกี่เซนติเมตร', a: l, unit: 'ซม.', hint: 'ปลายถึงขอบตามผิวข้าง = ความสูงเอียง', sig: 'ht' + r, diff: 5 }),
    pcsTF('ความสูงเอียงของกรวยยาวกว่ารัศมีของฐานเสมอ', true, 'l เป็นด้านตรงข้ามมุมฉาก จึงยาวกว่าทั้ง r และ h', 3)
  ]; };

/* ⑨ เข้าใจพื้นที่ผิวข้างของกรวย — คลี่เป็นภาคของวงกลม (รัศมี l ส่วนโค้ง 2πr) · πrl */
const pcsG9 = () => { const [r, h, l] = pcsP(PCS_CN), [r2, , l2] = pcsP(PCS_CN), rr = pcsP([7, 14, 21, 3.5]), [ra, la] = pcsP([[7, 14], [3.5, 14], [5, 12], [4, 12], [6, 9]]);
  return [
    pcsOpt('shape', { q: 'ตัดผิวข้างของกรวยตามแนวความสูงเอียงแล้วคลี่ออก จะได้รูปใด', fig: pcsSector(3, 5, { W: 300, H: 230 }), opts: ['รูปเสี้ยววงกลม (ภาคของวงกลม)', 'รูปสามเหลี่ยม', 'รูปสี่เหลี่ยมผืนผ้า'], right: 'รูปเสี้ยววงกลม (ภาคของวงกลม)', hint: 'ขอบล่างโค้งตามขอบฐานกรวย', sig: 'sh', diff: 1 }),
    pcsOpt('rad', { q: 'รัศมีของรูปเสี้ยววงกลมที่ได้จากการคลี่ผิวข้างของกรวย เท่ากับข้อใด', opts: ['ความสูงเอียงของกรวย', 'รัศมีของฐานกรวย', 'ความสูงของกรวย'], right: 'ความสูงเอียงของกรวย', hint: 'จากจุดยอดถึงขอบฐาน', sig: 'rd', diff: 2 }),
    pcsOpt('arc', { q: 'ความยาวส่วนโค้งของรูปเสี้ยววงกลมนั้น เท่ากับข้อใด', opts: ['เส้นรอบวงของฐาน 2πr', 'ความสูงเอียง', 'พื้นที่ฐาน πr²'], right: 'เส้นรอบวงของฐาน 2πr', hint: 'ส่วนโค้งพันรอบฐานพอดี 1 รอบ', sig: 'ar', diff: 2 }),
    pcsOpt('f', { q: 'สูตรพื้นที่ผิวข้างของกรวยคือข้อใด', opts: ['πrl', 'πr²', '2πrh'], right: 'πrl', hint: 'ใช้รัศมีและความสูงเอียง', sig: 'f', diff: 2 }),
    pcsNum('circ', { q: `ฐานของกรวยมีรัศมี ${rr} ซม. ส่วนโค้งของผิวข้างที่คลี่ออกยาวกี่เซนติเมตร ${PCS_PI}`, a: 2 * PI7 * rr, unit: 'ซม.', hint: `ส่วนโค้ง = 2πr = 2 × 22/7 × ${rr}`, sig: 'c' + rr, diff: 3 }),
    pcsNum('L', { q: `กรวยมีรัศมี ${r} ซม. ความสูงเอียง ${l} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร ${PCS_PI}`, fig: pcsCF({ show: ['r', 'l'], lab: { r: `${r}`, l: `${l}` } }), a: PI7 * r * l, unit: 'ตร.ซม.', hint: `πrl = 22/7 × ${r} × ${l}`, sig: 'L' + r, diff: 3 }),
    pcsNum('dL', { q: `กรวยมีเส้นผ่านศูนย์กลางของฐาน ${2 * r2} ซม. ความสูงเอียง ${l2} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร ${PCS_PI}`, a: PI7 * r2 * l2, unit: 'ตร.ซม.', hint: `ใช้รัศมี ${r2}: 22/7 × ${r2} × ${l2}`, sig: 'dL' + r2, diff: 4 }),
    pcsNum('Lh', { q: `กรวยมีรัศมี ${r} ซม. สูง ${h} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร ${PCS_PI}`, fig: pcsCF({ show: ['r', 'h'], lab: { r: `${r}`, h: `${h}` } }), a: PI7 * r * l, unit: 'ตร.ซม.', hint: `หาความสูงเอียงก่อน: l = √(${r}² + ${h}²) = ${l}`, sig: 'Lh' + r, diff: 6 }),
    pcsNum('hat', { story: `หมวกทรงกรวยรัศมีของฐาน ${r2} ซม. ความสูงเอียง ${l2} ซม. (ไม่มีฐาน)`, q: `ใช้กระดาษกี่ตารางเซนติเมตร ${PCS_PI}`, a: PI7 * r2 * l2, unit: 'ตร.ซม.', hint: 'หมวกไม่มีฐาน = พื้นที่ผิวข้างอย่างเดียว', sig: 'ht' + r2, diff: 4 }),
    pcsNum('ang', { q: `คลี่ผิวข้างของกรวยรัศมี ${ra} ซม. ความสูงเอียง ${la} ซม. ได้รูปเสี้ยววงกลมที่มีมุมที่จุดศูนย์กลางกี่องศา`, fig: pcsSector(ra, la, { W: 300, H: 230, l: `${la}` }), a: 360 * ra / la, unit: 'องศา', hint: `ส่วนโค้ง 2πr เป็น ${ra}/${la} ของวงกลมรัศมี l → มุม = 360° × ${ra}/${la}`, sig: 'an' + ra + la, diff: 6 }),
    pcsTF('ถ้ารัศมีเท่าเดิม แต่ความสูงเอียงเพิ่มเป็น 2 เท่า พื้นที่ผิวข้างจะเพิ่มเป็น 2 เท่า', true, 'πrl: l คูณ 2 ผลลัพธ์ก็คูณ 2', 4),
    pcsOpt('mist', { q: `หาพื้นที่ผิวข้างของกรวยรัศมี ${r} สูง ${h} ความสูงเอียง ${l} ได้ π × ${r} × ${h} ผิดตรงไหน`, opts: ['ต้องใช้ความสูงเอียง l ไม่ใช่ความสูง h', 'ต้องใช้ r²', 'ต้องหาร 3'], right: 'ต้องใช้ความสูงเอียง l ไม่ใช่ความสูง h', hint: 'รัศมีของภาคที่คลี่ออก = l', sig: 'ms', diff: 5 })
  ]; };

/* ⑩ หาพื้นที่ผิวทั้งหมดของกรวย — ฐานวงกลม + ผิวข้าง: πr² + πrl */
const pcsG10 = () => { const [r, h, l] = pcsP(PCS_CN), [r2, , l2] = pcsP(PCS_CN), rr = pcsP([7, 14, 21]), [r3, , l3] = pcsP(PCS_CN);
  return [
    pcsOpt('f', { q: 'พื้นที่ผิวทั้งหมดของกรวยเท่ากับข้อใด', opts: ['πr² + πrl', 'πrl', '2πr² + πrl'], right: 'πr² + πrl', hint: 'ฐานวงกลม 1 วง + ผิวข้าง', sig: 'f', diff: 1 }),
    pcsNum('base', { q: `ฐานของกรวยมีรัศมี ${rr} ซม. พื้นที่ฐานเท่ากับกี่ตารางเซนติเมตร ${PCS_PI}`, fig: pcsCF({ hl: 'base', pitch: .55, show: ['r'], lab: { r: `${rr}` } }), a: PI7 * rr * rr, unit: 'ตร.ซม.', hint: 'πr²', sig: 'b' + rr, diff: 2 }),
    pcsOpt('ice', { q: 'โคนไอศกรีม (กรวยที่ไม่มีฐาน) ใช้แป้งเท่ากับพื้นที่ใด', opts: ['พื้นที่ผิวข้าง πrl', 'พื้นที่ผิวทั้งหมด πr² + πrl', 'พื้นที่ฐาน πr²'], right: 'พื้นที่ผิวข้าง πrl', hint: 'ไม่มีฐาน จึงไม่ต้องบวก πr²', sig: 'ic', diff: 2 }),
    pcsOpt('closed', { q: 'ที่ทับกระดาษทรงกรวยตัน ทาสีทุกด้าน ต้องหาพื้นที่ใด', opts: ['พื้นที่ผิวทั้งหมด', 'พื้นที่ผิวข้าง', 'พื้นที่ฐาน'], right: 'พื้นที่ผิวทั้งหมด', hint: 'ทุกด้านรวมฐานด้วย', sig: 'cl', diff: 2 }),
    pcsNum('T', { q: `กรวยมีรัศมี ${r} ซม. ความสูงเอียง ${l} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${PCS_PI}`, fig: pcsCF({ show: ['r', 'l'], lab: { r: `${r}`, l: `${l}` } }), a: PI7 * r * r + PI7 * r * l, unit: 'ตร.ซม.', hint: `πr² + πrl = 22/7 × ${r} × ${r} + 22/7 × ${r} × ${l}`, sig: 'T' + r, diff: 3 }),
    pcsNum('T2', { q: `กรวยมีรัศมี ${r2} ม. ความสูงเอียง ${l2} ม. มีพื้นที่ผิวทั้งหมดกี่ตารางเมตร ${PCS_PI}`, a: PI7 * r2 * (r2 + l2), unit: 'ตร.ม.', hint: `πr(r + l) = 22/7 × ${r2} × (${r2} + ${l2})`, sig: 'T2' + r2, diff: 4 }),
    pcsNum('fromL', { q: `กรวยมีพื้นที่ผิวข้าง ${pcsN(PI7 * r3 * l3)} ตร.ซม. รัศมีของฐาน ${r3} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${PCS_PI}`, a: PI7 * r3 * l3 + PI7 * r3 * r3, unit: 'ตร.ซม.', hint: `บวกพื้นที่ฐาน πr² = ${pcsN(PI7 * r3 * r3)}`, sig: 'fl' + r3, diff: 4 }),
    pcsNum('Th', { q: `กรวยตันมีรัศมี ${r} ซม. สูง ${h} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${PCS_PI}`, fig: pcsCF({ show: ['r', 'h'], lab: { r: `${r}`, h: `${h}` } }), a: PI7 * r * (r + l), unit: 'ตร.ซม.', hint: `หา l = √(${r}² + ${h}²) = ${l} ก่อน`, sig: 'Th' + r, diff: 6 }),
    pcsTF('พื้นที่ผิวทั้งหมดของกรวย = πr(r + l)', true, 'แยกตัวร่วม πr ออกจาก πr² + πrl', 4),
    pcsOpt('mist', { q: `หาพื้นที่ผิวทั้งหมดของกรวยรัศมี ${r} ความสูงเอียง ${l} ได้ ${pcsN(PI7 * r * l)} ผิดตรงไหน`, opts: ['ลืมบวกพื้นที่ฐาน πr²', 'ต้องคูณ 2', 'ต้องใช้ความสูงแทน'], right: 'ลืมบวกพื้นที่ฐาน πr²', hint: 'ผิวทั้งหมด = ฐาน + ผิวข้าง', sig: 'ms', diff: 5 }),
    pcsOpt('ratio', { q: 'พื้นที่ฐานของกรวยต่อพื้นที่ผิวข้าง (πr² : πrl) เท่ากับข้อใด', opts: ['r : l', 'r : h', 'l : r'], right: 'r : l', hint: 'ตัด π และ r ที่ซ้ำกันออก', sig: 'rt', diff: 6 })
  ]; };

/* ⑪ หาปริมาตรของกรวย — ⅓ ของทรงกระบอกที่ฐานและสูงเท่ากัน · ⅓πr²h */
const pcsG11 = () => { const [r, h] = pcsP([[7, 6], [7, 9], [14, 3], [14, 6], [21, 4], [21, 10], [3.5, 12]]), Vc = 3 * pcsR(40, 300), [rd, hd] = pcsP([[7, 12], [14, 6], [21, 10]]), [rc, hc, lc] = pcsP(PCS_CN), [pr, ph] = pcsP([[6, 8], [3, 4], [9, 12], [12, 9]]);
  return [
    pcsOpt('rel', { q: 'กรวยกับทรงกระบอกที่มีฐานเท่ากันและสูงเท่ากัน ปริมาตรสัมพันธ์กันอย่างไร', fig: pcsCF({}), opts: ['กรวย = ⅓ ของทรงกระบอก', 'กรวย = ½ ของทรงกระบอก', 'เท่ากัน'], right: 'กรวย = ⅓ ของทรงกระบอก', hint: 'ตักน้ำเต็มกรวย 3 ครั้ง เทลงทรงกระบอกได้เต็มพอดี', sig: 'rel', diff: 1 }),
    pcsOpt('pour', { q: 'ตักน้ำเต็มกรวย เทลงทรงกระบอกที่มีรัศมีและสูงเท่ากัน ต้องเทกี่ครั้งจึงเต็ม', opts: ['3 ครั้ง', '2 ครั้ง', '4 ครั้ง'], right: '3 ครั้ง', hint: 'กรวยจุได้ ⅓ ของทรงกระบอก', sig: 'po', diff: 1 }),
    pcsOpt('f', { q: 'สูตรปริมาตรของกรวยคือข้อใด', opts: ['⅓πr²h', 'πr²h', '⅓πrl'], right: '⅓πr²h', hint: '⅓ × พื้นที่ฐาน × ความสูง', sig: 'f', diff: 2 }),
    pcsNum('fromC', { q: `ทรงกระบอกมีปริมาตร ${pcsN(Vc)} ลบ.ซม. กรวยที่มีรัศมีและสูงเท่ากันมีปริมาตรกี่ลูกบาศก์เซนติเมตร`, a: Vc / 3, unit: 'ลบ.ซม.', hint: `${Vc} ÷ 3`, sig: 'fc' + Vc, diff: 2 }),
    pcsNum('V', { q: `กรวยมีรัศมี ${r} ซม. สูง ${h} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PCS_PI}`, fig: pcsCF({ show: ['r', 'h'], lab: { r: `${r}`, h: `${h}` } }), a: PI7 * r * r * h / 3, unit: 'ลบ.ซม.', hint: `⅓ × 22/7 × ${r} × ${r} × ${h}`, sig: 'V' + r + h, diff: 3 }),
    pcsNum('Vd', { q: `กรวยมีเส้นผ่านศูนย์กลางของฐาน ${2 * rd} ซม. สูง ${hd} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PCS_PI}`, a: PI7 * rd * rd * hd / 3, unit: 'ลบ.ซม.', hint: `ใช้รัศมี ${rd}: ⅓ × 22/7 × ${rd}² × ${hd}`, sig: 'Vd' + rd, diff: 4 }),
    pcsNum('Vl', { q: `กรวยมีรัศมี ${rc} ซม. ความสูงเอียง ${lc} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PCS_PI}`, fig: pcsCF({ show: ['r', 'l'], lab: { r: `${rc}`, l: `${lc}` } }), a: PI7 * rc * rc * hc / 3, unit: 'ลบ.ซม.', hint: `หาความสูงก่อน: h = √(${lc}² − ${rc}²) = ${hc}`, sig: 'Vl' + rc, diff: 6 }),
    pcsOpt('pi', { q: `กรวยรัศมี ${pr} ซม. สูง ${ph} ซม. มีปริมาตรเท่าใด (ตอบในรูป π)`, opts: [`${pr * pr * ph / 3}π ลบ.ซม.`, `${pr * pr * ph}π ลบ.ซม.`, `${pr * ph / 3}π ลบ.ซม.`], right: `${pr * pr * ph / 3}π ลบ.ซม.`, hint: `⅓ × π × ${pr}² × ${ph} — คง π ไว้ ไม่ต้องแทนค่า`, sig: 'pi' + pr, diff: 4 }),
    pcsOpt('unit', { q: 'ปริมาตรของกรวยที่วัดความยาวเป็นเมตรมีหน่วยใด', opts: ['ลูกบาศก์เมตร', 'ตารางเมตร', 'เมตร'], right: 'ลูกบาศก์เมตร', hint: 'ปริมาตรเป็นหน่วยลูกบาศก์', sig: 'un', diff: 2 }),
    pcsTF('ถ้ารัศมีของกรวยเพิ่มเป็น 2 เท่า ความสูงเท่าเดิม ปริมาตรจะเพิ่มเป็น 4 เท่า', true, 'r² : 2 × 2 = 4', 5),
    pcsOpt('mist', { q: `หาปริมาตรกรวยรัศมี ${rc} สูง ${hc} ความสูงเอียง ${lc} ได้ ⅓ × π × ${rc}² × ${lc} ผิดตรงไหน`, opts: ['ต้องใช้ความสูง h ไม่ใช่ความสูงเอียง l', 'ไม่ต้องคูณ ⅓', 'ต้องใช้ 2πr'], right: 'ต้องใช้ความสูง h ไม่ใช่ความสูงเอียง l', hint: 'ปริมาตรใช้ความสูงตั้งฉาก', sig: 'ms', diff: 5 })
  ]; };

/* ⑫ โจทย์ประยุกต์กรวย — ปริมาตรจาก r, h · ความสูงเอียงจากข้อมูล · วัสดุ · หาค่าที่ไม่ทราบจากสูตร */
const pcsG12 = () => { const [r, h] = pcsP([[7, 9], [14, 6], [21, 10], [7, 12]]), V = PI7 * r * r * h / 3, [rv, hv] = pcsP([[14, 48], [7, 24], [21, 20]]), V2 = PI7 * rv * rv * hv / 3, [rc, hc, lc] = pcsP(PCS_CN), [rs, hs] = pcsP([[7, 3], [14, 6], [21, 4]]), price = pcsP([2, 5, 10]);
  return [
    pcsOpt('first', { q: 'รู้ปริมาตรและรัศมีของกรวย ต้องการหาความสูง ใช้ข้อใด', opts: ['h = 3V ÷ πr²', 'h = V ÷ πr²', 'h = 3V × πr²'], right: 'h = 3V ÷ πr²', hint: 'จาก V = ⅓πr²h คูณ 3 แล้วหารด้วย πr²', sig: 'fs', diff: 3 }),
    pcsNum('h', { q: `กรวยมีปริมาตร ${pcsN(V)} ลบ.ซม. รัศมี ${r} ซม. สูงกี่เซนติเมตร ${PCS_PI}`, a: h, unit: 'ซม.', hint: `h = 3 × ${pcsN(V)} ÷ (22/7 × ${r}²)`, sig: 'h' + r + h, diff: 5 }),
    pcsNum('r', { q: `กรวยมีปริมาตร ${pcsN(V2)} ลบ.ซม. สูง ${hv} ซม. รัศมีของฐานยาวกี่เซนติเมตร ${PCS_PI}`, a: rv, unit: 'ซม.', hint: `r² = 3V ÷ (π × ${hv}) = ${rv * rv}`, sig: 'r' + rv, diff: 6 }),
    pcsNum('sand', { story: `กองทรายทรงกรวยมีรัศมีของฐาน ${rs} ม. สูง ${hs} ม.`, q: `กองทรายมีปริมาตรกี่ลูกบาศก์เมตร ${PCS_PI}`, a: PI7 * rs * rs * hs / 3, unit: 'ลบ.ม.', hint: '⅓πr²h', sig: 'sd' + rs, diff: 3 }),
    pcsNum('slant', { story: `ฝาชีทรงกรวยมีรัศมี ${rc} ซม. สูง ${hc} ซม.`, q: 'ความยาวจากยอดฝาชีถึงขอบฝาชีกี่เซนติเมตร', a: lc, unit: 'ซม.', hint: `ความสูงเอียง l = √(${rc}² + ${hc}²)`, sig: 'sl' + rc, diff: 4 }),
    pcsNum('mat', { story: `โคมไฟทรงกรวย (ไม่มีฐาน) รัศมี ${rc} ซม. สูง ${hc} ซม.`, q: `ต้องใช้ผ้ากี่ตารางเซนติเมตร ${PCS_PI}`, a: PI7 * rc * lc, unit: 'ตร.ซม.', hint: `หา l = ${lc} ก่อน แล้ว πrl`, sig: 'mt' + rc, diff: 6 }),
    pcsNum('cyl', { story: `เทน้ำเต็มกรวยรัศมี ${r} ซม. สูง ${h} ซม. ลงทรงกระบอกรัศมี ${r} ซม.`, q: 'น้ำในทรงกระบอกสูงกี่เซนติเมตร', a: h / 3, unit: 'ซม.', hint: 'ฐานเท่ากัน ปริมาตรเท่ากัน → น้ำสูง ⅓ ของกรวย', sig: 'cy' + r + h, diff: 5 }),
    pcsNum('cups', { story: 'มีน้ำเต็มทรงกระบอก ใช้กรวยที่รัศมีและความสูงเท่ากับทรงกระบอกตักน้ำออก', q: 'ตักกี่ครั้งน้ำจึงหมดพอดี', a: 3, unit: 'ครั้ง', hint: 'กรวย = ⅓ ของทรงกระบอก', sig: 'cp', diff: 3 }),
    pcsNum('cost', { story: `ทาสีผิวข้างของกรวยจราจรรัศมี ${rc} ซม. ความสูงเอียง ${lc} ซม. ค่าสีตารางเซนติเมตรละ ${price} สตางค์`, q: `ค่าสีกี่สตางค์ ${PCS_PI}`, a: PI7 * rc * lc * price, unit: 'สตางค์', hint: 'πrl × ราคาต่อตารางเซนติเมตร', sig: 'co' + rc + price, diff: 6 }),
    pcsNum('lFromL', { q: `กรวยมีพื้นที่ผิวข้าง ${pcsN(PI7 * rc * lc)} ตร.ซม. รัศมี ${rc} ซม. ความสูงเอียงยาวกี่เซนติเมตร ${PCS_PI}`, a: lc, unit: 'ซม.', hint: `l = พื้นที่ผิวข้าง ÷ πr`, sig: 'lf' + rc, diff: 6 }),
    pcsOpt('which', { q: 'ทำกรวยกระดาษใส่ขนม ต้องการรู้ว่าใส่ขนมได้เท่าใด ต้องหาอะไร', opts: ['ปริมาตร', 'พื้นที่ผิวข้าง', 'ความสูงเอียง'], right: 'ปริมาตร', hint: 'ใส่ได้เท่าใด = ความจุ = ปริมาตร', sig: 'wh', diff: 2 })
  ]; };

/* =========================================================
   หมวด 3 ทรงกลม
   ========================================================= */
/* ⑬ รู้จักทรงกลม — จุดศูนย์กลาง รัศมี เส้นผ่านศูนย์กลาง d = 2r ไม่มีฐานและจุดยอด */
const pcsG13 = () => { const r = pcsR(3, 15), d = 2 * pcsR(4, 15), u = pcsU(), bx = pcsP([12, 16, 20, 24, 30]);
  return [
    pcsOpt('name', { q: 'จากรูป รูปเรขาคณิตสามมิตินี้ชื่ออะไร', fig: pcsSph({}), opts: ['ทรงกลม', 'วงกลม', 'กรวย'], right: 'ทรงกลม', hint: 'วงกลมเป็นรูปสองมิติ ส่วนลูกบอลเป็นสามมิติ', sig: 'nm', diff: 1 }),
    pcsOpt('idC', { q: 'จุดที่อยู่ห่างจากทุกจุดบนผิวทรงกลมเท่ากัน เรียกว่าอะไร', fig: pcsSph({ show: ['c'] }), opts: ['จุดศูนย์กลางของทรงกลม', 'จุดยอด', 'ฐาน'], right: 'จุดศูนย์กลางของทรงกลม', hint: 'อยู่ตรงกลางพอดี', sig: 'c', diff: 1 }),
    pcsOpt('idR', { q: 'จากรูป เส้นสีชมพูคืออะไร', fig: pcsSph({ show: ['r'] }), opts: ['รัศมี', 'เส้นผ่านศูนย์กลาง', 'เส้นรอบวง'], right: 'รัศมี', hint: 'จากจุดศูนย์กลางถึงผิว', sig: 'r', diff: 1 }),
    pcsOpt('idD', { q: 'จากรูป เส้นสีส้มที่ผ่านจุดศูนย์กลางคืออะไร', fig: pcsSph({ show: ['d'] }), opts: ['เส้นผ่านศูนย์กลาง', 'รัศมี', 'ความสูง'], right: 'เส้นผ่านศูนย์กลาง', hint: 'จากผิวด้านหนึ่ง ผ่านจุดศูนย์กลาง ไปถึงผิวอีกด้าน', sig: 'd', diff: 2 }),
    pcsNum('d', { q: `ทรงกลมมีรัศมี ${r} ${u} เส้นผ่านศูนย์กลางยาวกี่${pcsW(u)}`, a: 2 * r, unit: u, hint: 'd = 2r', sig: 'd' + r, diff: 2 }),
    pcsNum('r', { q: `ลูกบอลมีเส้นผ่านศูนย์กลาง ${d} ${u} รัศมียาวกี่${pcsW(u)}`, a: d / 2, unit: u, hint: 'r = d ÷ 2', sig: 'r' + d, diff: 2 }),
    pcsTF('ทรงกลมไม่มีฐาน ไม่มีสัน และไม่มีจุดยอด', true, 'ทรงกลมมีแต่ผิวโค้งเรียบ', 2),
    pcsTF('รัศมีทุกเส้นของทรงกลมเดียวกันยาวเท่ากัน', true, 'ทุกจุดบนผิวห่างจากจุดศูนย์กลางเท่ากัน', 2),
    pcsOpt('half', { q: 'ตัดทรงกลมผ่านจุดศูนย์กลางออกเป็นสองส่วนเท่ากัน แต่ละส่วนเรียกว่าอะไร', fig: pcsSph({ half: 1 }), opts: ['ครึ่งทรงกลม', 'กรวย', 'ทรงกระบอก'], right: 'ครึ่งทรงกลม', hint: 'เหมือนชามหรือโดม', sig: 'hf', diff: 2 }),
    pcsOpt('gc', { q: 'รอยตัดของทรงกลมที่ผ่านจุดศูนย์กลาง เป็นวงกลมที่เรียกว่าอะไร', fig: pcsSph({ show: ['gc'] }), opts: ['วงกลมใหญ่', 'วงกลมเล็ก', 'ฐานของทรงกลม'], right: 'วงกลมใหญ่', hint: 'รัศมีของรอยตัดเท่ากับรัศมีของทรงกลม ใหญ่ที่สุดที่ตัดได้', sig: 'gc', diff: 3 }),
    pcsOpt('obj', { q: 'สิ่งของใดมีลักษณะใกล้เคียงกับทรงกลม', opts: ['ลูกปิงปอง', 'กรวยจราจร', 'กล่องนม'], right: 'ลูกปิงปอง', hint: 'กลมทุกด้าน กลิ้งได้ทุกทิศ', sig: 'ob', diff: 1 }),
    pcsNum('box', { q: `ลูกบอลใส่ในกล่องลูกบาศก์ยาวด้านละ ${bx} ซม. ได้พอดี ลูกบอลมีรัศมีกี่เซนติเมตร`, a: bx / 2, unit: 'ซม.', hint: 'เส้นผ่านศูนย์กลาง = ความยาวด้านกล่อง', sig: 'bx' + bx, diff: 4 })
  ]; };

/* ⑭ สำรวจพื้นที่ผิวทรงกลม — ความหมาย · เปรียบเทียบรัศมีต่างกัน · ความสัมพันธ์ r กับพื้นที่ผิว · 4πr² */
const pcsG14 = () => { const k = pcsP([2, 3]), rr = pcsP([7, 14]), r = pcsP([3, 5, 6, 7]);
  return [
    pcsOpt('mean', { q: 'พื้นที่ผิวของทรงกลม หมายถึงข้อใด', fig: pcsSph({}), opts: ['พื้นที่ของผิวโค้งที่หุ้มทรงกลมไว้ทั้งหมด', 'พื้นที่ของวงกลมใหญ่ 1 วง', 'ปริมาณที่ทรงกลมจุได้'], right: 'พื้นที่ของผิวโค้งที่หุ้มทรงกลมไว้ทั้งหมด', hint: 'เหมือนเปลือกส้มหรือหนังหุ้มลูกบอล', sig: 'mn', diff: 1 }),
    pcsOpt('f', { q: 'สูตรพื้นที่ผิวของทรงกลมรัศมี r คือข้อใด', opts: ['4πr²', 'πr²', '⁴⁄₃πr³'], right: '4πr²', hint: 'เท่ากับวงกลมรัศมี r จำนวน 4 วง', sig: 'f', diff: 1 }),
    pcsOpt('four', { q: 'พื้นที่ผิวของทรงกลม เท่ากับพื้นที่วงกลมที่มีรัศมีเท่ากันกี่วง', opts: ['4 วง', '2 วง', '3 วง'], right: '4 วง', hint: 'ปอกเปลือกส้มแล้ววางเต็มวงกลมรัศมีเท่าส้มได้ 4 วง', sig: 'fr', diff: 1 }),
    pcsNum('circ', { q: `วงกลมรัศมี ${rr} ซม. มีพื้นที่ ${pcsN(PI7 * rr * rr)} ตร.ซม. ทรงกลมรัศมีเท่ากันมีพื้นที่ผิวกี่ตารางเซนติเมตร`, a: 4 * PI7 * rr * rr, unit: 'ตร.ซม.', hint: 'คูณ 4', sig: 'ci' + rr, diff: 2 }),
    pcsOpt('x', { q: `ถ้ารัศมีของทรงกลมเพิ่มเป็น ${k} เท่า พื้นที่ผิวจะเพิ่มเป็นกี่เท่า`, opts: [`${k * k} เท่า`, `${k} เท่า`, `${k ** 3} เท่า`], right: `${k * k} เท่า`, hint: `พื้นที่ผิวขึ้นกับ r² : ${k} × ${k}`, sig: 'x' + k, diff: 4 }),
    pcsTF('ถ้ารัศมีเพิ่มเป็น 2 เท่า พื้นที่ผิวของทรงกลมก็เพิ่มเป็น 2 เท่า', false, 'พื้นที่ผิวขึ้นกับ r² จึงเพิ่มเป็น 2 × 2 = 4 เท่า', 4),
    pcsOpt('cmp', { q: 'ทรงกลมรัศมี 3 ซม. กับทรงกลมรัศมี 6 ซม. พื้นที่ผิวของลูกใหญ่เป็นกี่เท่าของลูกเล็ก', opts: ['4 เท่า', '2 เท่า', '8 เท่า'], right: '4 เท่า', hint: 'รัศมี 2 เท่า → พื้นที่ผิว 2² เท่า', sig: 'cm', diff: 5 }),
    pcsOpt('piR', { q: `ทรงกลมรัศมี ${r} หน่วย มีพื้นที่ผิวเท่าใด (ตอบในรูป π)`, opts: [`${4 * r * r}π`, `${r * r}π`, `${4 * r}π`], right: `${4 * r * r}π`, hint: `4 × π × ${r}²`, sig: 'pr' + r, diff: 3 }),
    pcsOpt('unit', { q: 'พื้นที่ผิวของลูกบอลที่วัดรัศมีเป็นเซนติเมตร มีหน่วยเป็นข้อใด', opts: ['ตารางเซนติเมตร', 'ลูกบาศก์เซนติเมตร', 'เซนติเมตร'], right: 'ตารางเซนติเมตร', hint: 'พื้นที่เป็นหน่วยตาราง', sig: 'un', diff: 2 }),
    pcsOpt('mist', { q: 'หาพื้นที่ผิวทรงกลมรัศมี 7 โดยคิด 4 × π × 7 ผิดตรงไหน', opts: ['ต้องยกกำลังสองรัศมี: 4π × 7²', 'ต้องคูณ 2 แทน 4', 'ไม่ผิด'], right: 'ต้องยกกำลังสองรัศมี: 4π × 7²', hint: 'สูตรคือ 4πr²', sig: 'ms', diff: 4 })
  ]; };

/* ⑮ หาพื้นที่ผิวทรงกลม — จากรัศมี · จากเส้นผ่านศูนย์กลาง · หารัศมีจากพื้นที่ผิว · วัสดุหุ้ม */
const pcsG15 = () => { const r = pcsP([7, 14, 3.5, 21, 10.5]), d = pcsP([7, 14, 28, 42, 21]), rA = pcsP([7, 14, 21, 3.5]), rh = pcsP([7, 14]), dome = pcsP([7, 14, 3.5]), price = pcsP([5, 10, 20]);
  return [
    pcsNum('r', { q: `ทรงกลมรัศมี ${r} ซม. มีพื้นที่ผิวกี่ตารางเซนติเมตร ${PCS_PI}`, fig: pcsSph({ show: ['r'], lab: { r: `${r}` } }), a: 4 * PI7 * r * r, unit: 'ตร.ซม.', hint: `4 × 22/7 × ${r} × ${r}`, sig: 'r' + r, diff: 2 }),
    pcsNum('d', { q: `ลูกบอลเส้นผ่านศูนย์กลาง ${d} ซม. มีพื้นที่ผิวกี่ตารางเซนติเมตร ${PCS_PI}`, fig: pcsSph({ show: ['d'], lab: { d: `${d}` } }), a: 4 * PI7 * (d / 2) ** 2, unit: 'ตร.ซม.', hint: `รัศมี = ${d / 2} แล้ว 4πr²`, sig: 'd' + d, diff: 3 }),
    pcsNum('inv', { q: `ทรงกลมมีพื้นที่ผิว ${pcsN(4 * PI7 * rA * rA)} ตร.ซม. รัศมียาวกี่เซนติเมตร ${PCS_PI}`, a: rA, unit: 'ซม.', hint: `r² = พื้นที่ผิว ÷ (4 × 22/7) = ${rA * rA}`, sig: 'iv' + rA, diff: 5 }),
    pcsNum('invD', { q: `ลูกบอลมีพื้นที่ผิว ${pcsN(4 * PI7 * rA * rA)} ตร.ซม. เส้นผ่านศูนย์กลางยาวกี่เซนติเมตร ${PCS_PI}`, a: 2 * rA, unit: 'ซม.', hint: `หารัศมีก่อน (r = ${rA}) แล้วคูณ 2`, sig: 'id' + rA, diff: 6 }),
    pcsNum('ball', { story: `ลูกบอลหนังรัศมี ${r} ซม.`, q: `ต้องใช้หนังหุ้มลูกบอลกี่ตารางเซนติเมตร ${PCS_PI}`, a: 4 * PI7 * r * r, unit: 'ตร.ซม.', hint: 'หนังหุ้มทั้งลูก = พื้นที่ผิวทรงกลม', sig: 'bl' + r, diff: 3 }),
    pcsNum('dome', { story: `หลังคาโดมทรงครึ่งทรงกลมรัศมี ${dome} ม. ทาสีเฉพาะผิวโค้งด้านนอก`, q: `ต้องทาสีกี่ตารางเมตร ${PCS_PI}`, fig: pcsSph({ half: 1 }), a: 2 * PI7 * dome * dome, unit: 'ตร.ม.', hint: 'ผิวโค้งครึ่งทรงกลม = ½ × 4πr² = 2πr²', sig: 'dm' + dome, diff: 5 }),
    pcsNum('hemT', { q: `ครึ่งทรงกลมตันรัศมี ${rh} ซม. (มีหน้าตัดวงกลมด้วย) มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${PCS_PI}`, fig: pcsSph({ half: 1 }), a: 3 * PI7 * rh * rh, unit: 'ตร.ซม.', hint: 'ผิวโค้ง 2πr² + หน้าตัด πr² = 3πr²', sig: 'ht' + rh, diff: 6 }),
    pcsNum('cost', { story: `ทาสีลูกบอลยักษ์รัศมี ${rh} ม. ค่าสีตารางเมตรละ ${price} บาท`, q: `ค่าสีทั้งหมดกี่บาท ${PCS_PI}`, a: 4 * PI7 * rh * rh * price, unit: 'บาท', hint: 'พื้นที่ผิว × ราคาต่อตารางเมตร', sig: 'co' + rh + price, diff: 5 }),
    pcsNum('two', { q: `ลูกบอล 2 ลูกรัศมี ${rh} ซม. เท่ากัน รวมพื้นที่ผิวกี่ตารางเซนติเมตร ${PCS_PI}`, a: 8 * PI7 * rh * rh, unit: 'ตร.ซม.', hint: '2 × 4πr²', sig: 'tw' + rh, diff: 4 }),
    pcsOpt('mist', { q: `หาพื้นที่ผิวลูกบอลเส้นผ่านศูนย์กลาง ${d} ซม. โดยแทน r = ${d} ผิดตรงไหน`, opts: ['ต้องใช้รัศมี = เส้นผ่านศูนย์กลาง ÷ 2', 'ต้องใช้ 2πr', 'ไม่ผิด'], right: 'ต้องใช้รัศมี = เส้นผ่านศูนย์กลาง ÷ 2', hint: 'สูตรใช้รัศมี', sig: 'ms' + d, diff: 4 }),
    pcsTF('ทรงกลมรัศมี 7 ซม. มีพื้นที่ผิว 616 ตร.ซม. (ใช้ π ≈ 22/7)', true, '4 × 22/7 × 49 = 616', 4)
  ]; };

/* ⑯ เข้าใจปริมาตรทรงกลม — เทียบกับทรงกระบอกที่ครอบพอดี (⅔) · ⁴⁄₃πr³ */
const pcsG16 = () => { const r = pcsP([6, 9, 12]), Vc = 3 * pcsR(100, 900), k = pcsP([2, 3]), rr = pcsP([3, 6]);
  return [
    pcsOpt('f', { q: 'สูตรปริมาตรของทรงกลมรัศมี r คือข้อใด', opts: ['⁴⁄₃πr³', '4πr²', '⅓πr²h'], right: '⁴⁄₃πr³', hint: 'ปริมาตรใช้ r³', sig: 'f', diff: 1 }),
    pcsOpt('cyl', { q: 'ทรงกลมใส่ในทรงกระบอกได้พอดี (รัศมีเท่ากัน สูง 2r) ปริมาตรทรงกลมเป็นเท่าใดของทรงกระบอก', fig: pcsCyl({ r: 1.4, h: 2.8 }), opts: ['⅔', '½', '⅓'], right: '⅔', hint: 'ทรงกระบอก πr² × 2r = 2πr³, ทรงกลม ⁴⁄₃πr³ = ⅔ ของ 2πr³', sig: 'cy', diff: 2 }),
    pcsOpt('ratio', { q: 'กรวย ทรงกลม ทรงกระบอก ที่มีรัศมี r และสูง 2r เท่ากัน ปริมาตรเป็นอัตราส่วนเท่าใด', opts: ['1 : 2 : 3', '1 : 1 : 1', '1 : 3 : 2'], right: '1 : 2 : 3', hint: 'กรวย ⅓ ทรงกลม ⅔ ของทรงกระบอก', sig: 'rt', diff: 3 }),
    pcsNum('fromC', { q: `ทรงกระบอกที่ครอบทรงกลมได้พอดีมีปริมาตร ${pcsN(Vc)} ลบ.ซม. ทรงกลมมีปริมาตรกี่ลูกบาศก์เซนติเมตร`, a: Vc * 2 / 3, unit: 'ลบ.ซม.', hint: '⅔ ของทรงกระบอก', sig: 'fc' + Vc, diff: 3 }),
    pcsOpt('scoop', { q: 'ตักน้ำด้วยชามครึ่งทรงกลมรัศมี r เทลงทรงกระบอกรัศมี r สูง 2r ต้องเทกี่ชามจึงเต็ม', opts: ['3 ชาม', '2 ชาม', '4 ชาม'], right: '3 ชาม', hint: 'ครึ่งทรงกลม ⅔πr³ = ⅓ ของทรงกระบอก 2πr³', sig: 'sc', diff: 3 }),
    pcsOpt('x', { q: `ถ้ารัศมีของทรงกลมเพิ่มเป็น ${k} เท่า ปริมาตรจะเพิ่มเป็นกี่เท่า`, opts: [`${k ** 3} เท่า`, `${k * k} เท่า`, `${k} เท่า`], right: `${k ** 3} เท่า`, hint: `ปริมาตรขึ้นกับ r³ : ${k} × ${k} × ${k}`, sig: 'x' + k, diff: 4 }),
    pcsTF('ปริมาตรทรงกลมเท่ากับครึ่งหนึ่งของทรงกระบอกที่ครอบพอดี', false, 'เท่ากับ ⅔ ไม่ใช่ ½', 3),
    pcsOpt('piV', { q: `ทรงกลมรัศมี ${rr} หน่วย มีปริมาตรเท่าใด (ตอบในรูป π)`, opts: [`${4 * rr ** 3 / 3}π`, `${4 * rr * rr}π`, `${rr ** 3}π`], right: `${4 * rr ** 3 / 3}π`, hint: `⁴⁄₃ × π × ${rr}³`, sig: 'pv' + rr, diff: 4 }),
    pcsOpt('unit', { q: 'ปริมาตรของลูกบอลมีหน่วยเป็นข้อใด (วัดเป็นเซนติเมตร)', opts: ['ลูกบาศก์เซนติเมตร', 'ตารางเซนติเมตร', 'เซนติเมตร'], right: 'ลูกบาศก์เซนติเมตร', hint: 'ปริมาตรเป็นหน่วยลูกบาศก์', sig: 'un', diff: 2 }),
    pcsOpt('hem', { q: 'ปริมาตรของครึ่งทรงกลมรัศมี r เท่ากับข้อใด', opts: ['⅔πr³', '⁴⁄₃πr³', '2πr²'], right: '⅔πr³', hint: 'ครึ่งหนึ่งของ ⁴⁄₃πr³', sig: 'hm', diff: 3 })
  ]; };

/* ⑰ หาปริมาตรทรงกลม — จากรัศมี · จากเส้นผ่านศูนย์กลาง · หารัศมีจากปริมาตร · ลูกบอลและวัตถุทรงกลม */
const pcsG17 = () => { const r = pcsP([21, 10.5]), d = pcsP([42, 21]), [R, s] = pcsP([[6, 2], [8, 2], [9, 3], [10, 5]]);
  return [
    pcsNum('r', { q: `ทรงกลมรัศมี ${r} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PCS_PI}`, fig: pcsSph({ show: ['r'], lab: { r: `${r}` } }), a: 4 / 3 * PI7 * r ** 3, unit: 'ลบ.ซม.', hint: `⁴⁄₃ × 22/7 × ${r}³`, sig: 'r' + r, diff: 3 }),
    pcsNum('d', { q: `ลูกบอลเส้นผ่านศูนย์กลาง ${d} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PCS_PI}`, fig: pcsSph({ show: ['d'], lab: { d: `${d}` } }), a: 4 / 3 * PI7 * (d / 2) ** 3, unit: 'ลบ.ซม.', hint: `รัศมี = ${d / 2}`, sig: 'd' + d, diff: 4 }),
    pcsNum('hem', { story: `ชามครึ่งทรงกลมรัศมีภายใน ${r} ซม.`, q: `ชามจุน้ำได้กี่ลูกบาศก์เซนติเมตร ${PCS_PI}`, fig: pcsSph({ half: 1 }), a: 2 / 3 * PI7 * r ** 3, unit: 'ลบ.ซม.', hint: 'ครึ่งทรงกลม = ⅔πr³', sig: 'hm' + r, diff: 4 }),
    pcsNum('inv', { q: `ทรงกลมมีปริมาตร ${pcsN(4 / 3 * PI7 * r ** 3)} ลบ.ซม. รัศมียาวกี่เซนติเมตร ${PCS_PI}`, a: r, unit: 'ซม.', hint: `r³ = 3V ÷ (4 × 22/7) = ${pcsN(r ** 3)}`, sig: 'iv' + r, diff: 6 }),
    pcsNum('two', { story: `ลูกเหล็ก 2 ลูก รัศมี ${r} ซม. เท่ากัน`, q: `รวมปริมาตรกี่ลูกบาศก์เซนติเมตร ${PCS_PI}`, a: 8 / 3 * PI7 * r ** 3, unit: 'ลบ.ซม.', hint: '2 × ⁴⁄₃πr³', sig: 'tw' + r, diff: 4 }),
    pcsNum('melt', { story: `หลอมลูกเหล็กทรงกลมตันรัศมี ${R} ซม. เป็นลูกปืนทรงกลมรัศมี ${s} ซม.`, q: 'ได้ลูกปืนกี่ลูก', a: (R / s) ** 3, unit: 'ลูก', hint: `ปริมาตรลูกใหญ่ ÷ ลูกเล็ก = (${R} ÷ ${s})³`, sig: 'ml' + R + s, diff: 6 }),
    pcsNum('pour', { story: `เทน้ำเต็มทรงกลมรัศมี 21 ซม. ลงทรงกระบอกรัศมี 21 ซม.`, q: 'น้ำในทรงกระบอกสูงกี่เซนติเมตร', a: 28, unit: 'ซม.', hint: '⁴⁄₃πr³ = πr² × h → h = ⁴⁄₃ × 21', sig: 'po', diff: 7 }),
    pcsOpt('mist', { q: 'หาปริมาตรทรงกลมเส้นผ่านศูนย์กลาง 42 ซม. โดยแทน r = 42 ผิดตรงไหน', opts: ['ต้องใช้รัศมี 21 ซม.', 'ต้องใช้ 4πr²', 'ไม่ผิด'], right: 'ต้องใช้รัศมี 21 ซม.', hint: 'ถ้าแทนเส้นผ่านศูนย์กลาง ปริมาตรจะมากเกินไป 8 เท่า', sig: 'ms', diff: 4 }),
    pcsTF('ทรงกลมรัศมี 21 ซม. มีปริมาตร 38,808 ลบ.ซม. (ใช้ π ≈ 22/7)', true, '⁴⁄₃ × 22/7 × 9,261 = 38,808', 4),
    pcsNum('cone', { story: 'หลอมลูกเทียนทรงกลมรัศมี 21 ซม. เทลงแม่พิมพ์กรวยรัศมี 21 ซม. สูง 21 ซม.', q: 'ได้เทียนทรงกรวยกี่แท่ง', a: 4, unit: 'แท่ง', hint: 'กรวย ⅓πr²h = ⅓πr³, ทรงกลม ⁴⁄₃πr³ = 4 เท่า', sig: 'cn', diff: 7 })
  ]; };

/* =========================================================
   หมวด 4 ประยุกต์
   ========================================================= */
/* ⑱ เปรียบเทียบรูปทรงทั้งสาม — แยกข้อมูล h / r / l · เลือกสูตร · เทียบพื้นที่ผิวกับปริมาตร (หน่วย) */
const pcsG18 = () => { const k = pcsP([2, 3]);
  return [
    pcsOpt('cV', { q: 'ต้องการหาปริมาตรของกรวย ใช้สูตรใด', opts: ['⅓πr²h', 'πrl', '⁴⁄₃πr³'], right: '⅓πr²h', hint: 'ปริมาตรกรวย = ⅓ × พื้นที่ฐาน × สูง', sig: 'cv', diff: 2 }),
    pcsOpt('sA', { q: 'ต้องการหาพื้นที่ผิวของทรงกลม ใช้สูตรใด', opts: ['4πr²', '⁴⁄₃πr³', 'πr² + πrl'], right: '4πr²', hint: 'พื้นที่ใช้ r²', sig: 'sa', diff: 2 }),
    pcsOpt('pV', { q: 'ต้องการหาปริมาตรของพีระมิด ใช้สูตรใด', opts: ['⅓ × พื้นที่ฐาน × ความสูง', '½ × ความยาวรอบฐาน × ความสูงเอียง', 'พื้นที่ฐาน × ความสูง'], right: '⅓ × พื้นที่ฐาน × ความสูง', hint: '⅓ ของปริซึม', sig: 'pv', diff: 2 }),
    pcsOpt('cls1', { q: '“ระยะจากจุดยอดถึงขอบฐานตามผิวข้าง” ของกรวยคือข้อมูลชนิดใด', opts: ['ความสูงเอียง (l)', 'ความสูง (h)', 'รัศมี (r)'], right: 'ความสูงเอียง (l)', hint: 'ตามผิวข้าง = เอียง', sig: 'c1', diff: 2 }),
    pcsOpt('cls2', { q: '“ระยะจากจุดยอดตั้งฉากลงมาที่ฐาน” คือข้อมูลชนิดใด', opts: ['ความสูง (h)', 'ความสูงเอียง (l)', 'รัศมี (r)'], right: 'ความสูง (h)', hint: 'ตั้งฉากกับฐาน = ความสูง', sig: 'c2', diff: 2 }),
    pcsOpt('cls3', { q: '“ระยะจากจุดศูนย์กลางถึงขอบฐาน” ของกรวยคือข้อมูลชนิดใด', opts: ['รัศมี (r)', 'ความสูงเอียง (l)', 'ความสูง (h)'], right: 'รัศมี (r)', hint: 'จากจุดศูนย์กลางถึงขอบวงกลม', sig: 'c3', diff: 2 }),
    pcsOpt('unitA', { q: 'ข้อใดเป็นหน่วยของพื้นที่ผิว', opts: ['ตารางเซนติเมตร', 'ลูกบาศก์เซนติเมตร', 'ลิตร'], right: 'ตารางเซนติเมตร', hint: 'พื้นที่ = ตาราง', sig: 'ua', diff: 1 }),
    pcsOpt('needL', { q: 'ข้อใดต้องใช้ “ความสูงเอียง”', opts: ['พื้นที่ผิวข้างของกรวย', 'ปริมาตรของกรวย', 'ปริมาตรของพีระมิด'], right: 'พื้นที่ผิวข้างของกรวย', hint: 'ความสูงเอียงใช้หาพื้นที่ผิวข้าง', sig: 'nl', diff: 3 }),
    pcsOpt('noH', { q: 'รูปใดไม่มีทั้งความสูงเอียงและจุดยอด', opts: ['ทรงกลม', 'กรวย', 'พีระมิด'], right: 'ทรงกลม', hint: 'ทรงกลมมีแต่รัศมี', sig: 'nh', diff: 2 }),
    pcsOpt('order', { q: 'กรวย ทรงกลม ทรงกระบอก ที่มีรัศมี r และสูง 2r เท่ากัน รูปใดมีปริมาตรมากที่สุด', opts: ['ทรงกระบอก', 'ทรงกลม', 'กรวย'], right: 'ทรงกระบอก', hint: 'กรวย : ทรงกลม : ทรงกระบอก = 1 : 2 : 3', sig: 'or', diff: 4 }),
    pcsNum('diff', { q: 'ทรงกลมรัศมี 21 ซม. กับกรวยรัศมี 21 ซม. สูง 42 ซม. ปริมาตรต่างกันกี่ลูกบาศก์เซนติเมตร (ใช้ π ≈ 22/7)', a: 4 / 3 * PI7 * 9261 - PI7 * 441 * 42 / 3, unit: 'ลบ.ซม.', hint: 'ทรงกลม 38,808 − กรวย 19,404', sig: 'df', diff: 6 }),
    pcsTF('พื้นที่ผิวมีหน่วยเป็นตาราง ส่วนปริมาตรมีหน่วยเป็นลูกบาศก์', true, 'พื้นที่ = ยาว × ยาว, ปริมาตร = ยาว × ยาว × ยาว', 2),
    pcsOpt('kk', { q: `ขยายทรงกลมให้รัศมีเป็น ${k} เท่า ข้อใดถูกต้อง`, opts: [`พื้นที่ผิว ${k * k} เท่า ปริมาตร ${k ** 3} เท่า`, `พื้นที่ผิว ${k} เท่า ปริมาตร ${k} เท่า`, `พื้นที่ผิว ${k ** 3} เท่า ปริมาตร ${k * k} เท่า`], right: `พื้นที่ผิว ${k * k} เท่า ปริมาตร ${k ** 3} เท่า`, hint: 'พื้นที่ใช้ r², ปริมาตรใช้ r³', sig: 'kk' + k, diff: 5 })
  ]; };

/* ⑲ โจทย์ย้อนกลับและหาตัวแปร — พื้นที่ผิว → รัศมี · ปริมาตร → ความสูง · พีทาโกรัส · จัดรูปสมการก่อนแทนค่า */
const pcsG19 = () => { const rA = pcsP([7, 14, 21]), [r, h] = pcsP([[7, 12], [14, 6], [21, 10]]), [rc, hc, lc] = pcsP(PCS_CN), [a, ha, la] = pcsP(PCS_SQ), rv = pcsP([21, 10.5]), [e, ae, le] = pcsP([[13, 10, 12], [5, 6, 4], [17, 16, 15], [10, 12, 8]]);
  return [
    pcsOpt('reH', { q: 'จัดรูป V = ⅓Bh เพื่อหา h ได้ข้อใด', opts: ['h = 3V ÷ B', 'h = V ÷ 3B', 'h = B ÷ 3V'], right: 'h = 3V ÷ B', hint: 'คูณ 3 แล้วหารด้วย B', sig: 'rh', diff: 2 }),
    pcsOpt('reR', { q: 'จัดรูป A = 4πr² เพื่อหา r ได้ข้อใด', opts: ['r = √(A ÷ 4π)', 'r = A ÷ 4π', 'r = √(4πA)'], right: 'r = √(A ÷ 4π)', hint: 'หาร 4π แล้วถอดรากที่สอง', sig: 'rr', diff: 3 }),
    pcsNum('sA', { q: `ทรงกลมมีพื้นที่ผิว ${pcsN(4 * PI7 * rA * rA)} ตร.ซม. รัศมีกี่เซนติเมตร ${PCS_PI}`, a: rA, unit: 'ซม.', hint: `r² = ${pcsN(4 * PI7 * rA * rA)} ÷ (4 × 22/7) = ${rA * rA}`, sig: 'sa' + rA, diff: 5 }),
    pcsNum('cH', { q: `กรวยมีปริมาตร ${pcsN(PI7 * r * r * h / 3)} ลบ.ซม. รัศมี ${r} ซม. สูงกี่เซนติเมตร ${PCS_PI}`, a: h, unit: 'ซม.', hint: 'h = 3V ÷ πr²', sig: 'ch' + r, diff: 5 }),
    pcsNum('pH', { q: `พีระมิดฐานจัตุรัสด้าน ${a} ซม. มีปริมาตร ${pcsN(a * a * ha / 3)} ลบ.ซม. สูงกี่เซนติเมตร`, a: ha, unit: 'ซม.', hint: `h = 3V ÷ ${a * a}`, sig: 'ph' + a, diff: 5 }),
    pcsNum('sV', { q: `ทรงกลมมีปริมาตร ${pcsN(4 / 3 * PI7 * rv ** 3)} ลบ.ซม. รัศมีกี่เซนติเมตร ${PCS_PI}`, a: rv, unit: 'ซม.', hint: `r³ = 3V ÷ (4 × 22/7) = ${pcsN(rv ** 3)}`, sig: 'sv' + rv, diff: 7 }),
    pcsNum('cL', { q: `กรวยมีรัศมี ${rc} ซม. สูง ${hc} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร ${PCS_PI}`, a: PI7 * rc * lc, unit: 'ตร.ซม.', hint: `หาความยาวที่หายไปก่อน: l = √(${rc}² + ${hc}²) = ${lc}`, sig: 'cl' + rc, diff: 6 }),
    pcsNum('pL', { q: `พีระมิดฐานจัตุรัสด้าน ${a} ซม. สูง ${ha} ซม. มีพื้นที่ผิวข้างกี่ตารางเซนติเมตร`, a: 2 * a * la, unit: 'ตร.ซม.', hint: `l = √(${ha}² + ${a / 2}²) = ${la} แล้ว ½ × ${4 * a} × ${la}`, sig: 'pl' + a, diff: 6 }),
    pcsNum('pHl', { q: `พีระมิดฐานจัตุรัสด้าน ${a} ซม. ความสูงเอียง ${la} ซม. สูงกี่เซนติเมตร`, a: ha, unit: 'ซม.', hint: `h = √(${la}² − ${a / 2}²)`, sig: 'phl' + a, diff: 6 }),
    pcsNum('edge', { q: `พีระมิดฐานจัตุรัสด้าน ${ae} ซม. สันข้างยาว ${e} ซม. ความสูงเอียงยาวกี่เซนติเมตร`, fig: pcsF(4, { show: ['e', 'l'], lab: { e: `${e}`, l: 'l = ?', a: `${ae}` } }), a: le, unit: 'ซม.', hint: `บนหน้าข้าง: สันข้าง² = l² + (ครึ่งด้านฐาน)² → l = √(${e}² − ${ae / 2}²)`, sig: 'eg' + e, diff: 7 }),
    pcsNum('lT', { q: `กรวยมีพื้นที่ผิวทั้งหมด ${pcsN(PI7 * rc * (rc + lc))} ตร.ซม. รัศมี ${rc} ซม. ความสูงเอียงกี่เซนติเมตร ${PCS_PI}`, a: lc, unit: 'ซม.', hint: 'ลบพื้นที่ฐาน πr² ออกก่อน แล้วหารด้วย πr', sig: 'lt' + rc, diff: 7 })
  ]; };

/* ⑳ ภารกิจนักออกแบบสามมิติ — วัสดุ · ความจุ · ต้นทุน · หลายขั้นตอนหลายสูตร */
const pcsG20 = () => { const [ta, , tl] = pcsP(PCS_SQ.slice(0, 6)), price = pcsP([20, 50, 100]);
  return [
    pcsOpt('kind', { q: 'สร้างถังเก็บน้ำ ต้องการรู้ว่า “จุน้ำได้เท่าใด” ต้องคำนวณอะไร', opts: ['ปริมาตร', 'พื้นที่ผิว', 'ความสูงเอียง'], right: 'ปริมาตร', hint: 'จุได้ = ความจุ = ปริมาตร', sig: 'kd', diff: 2 }),
    pcsNum('tent', { story: 'กระโจมผ้า ผนังเป็นทรงกระบอกรัศมี 3.5 ม. สูง 2 ม. หลังคาเป็นกรวยความสูงเอียง 5 ม. ไม่มีผ้าปูพื้น', q: `ใช้ผ้าทั้งหมดกี่ตารางเมตร ${PCS_PI}`, a: 2 * PI7 * 3.5 * 2 + PI7 * 3.5 * 5, unit: 'ตร.ม.', hint: 'ผิวข้างทรงกระบอก 2πrh + ผิวข้างกรวย πrl', sig: 'tn', diff: 7 }),
    pcsNum('silo', { story: 'ไซโลเก็บข้าวเป็นทรงกระบอกรัศมี 7 ม. สูง 10 ม. มีหลังคาทรงกรวยรัศมี 7 ม. สูง 3 ม.', q: `ไซโลจุข้าวได้ทั้งหมดกี่ลูกบาศก์เมตร ${PCS_PI}`, a: PI7 * 49 * 10 + PI7 * 49 * 3 / 3, unit: 'ลบ.ม.', hint: 'πr²h + ⅓πr²h', sig: 'sl', diff: 7 }),
    pcsNum('roof', { story: `หลังคาทรงพีระมิดฐานจัตุรัสยาวด้านละ ${ta} ม. ความสูงเอียง ${tl} ม. ค่ากระเบื้องตารางเมตรละ ${price} บาท`, q: 'ค่ากระเบื้องกี่บาท', a: 2 * ta * tl * price, unit: 'บาท', hint: 'ผิวข้าง (ไม่รวมฐาน) × ราคา', sig: 'rf' + ta + price, diff: 6 }),
    pcsNum('cap', { story: 'แคปซูลประกอบด้วยทรงกระบอกรัศมี 7 ซม. ยาว 10 ซม. ปิดหัวท้ายด้วยครึ่งทรงกลมรัศมี 7 ซม.', q: `แคปซูลมีพื้นที่ผิวกี่ตารางเซนติเมตร ${PCS_PI}`, a: 2 * PI7 * 7 * 10 + 4 * PI7 * 49, unit: 'ตร.ซม.', hint: 'ผิวข้างทรงกระบอก + ครึ่งทรงกลม 2 ข้าง (= ทรงกลม 1 ลูก)', sig: 'cp', diff: 8 }),
    pcsNum('ice', { story: 'ถ้วยไอศกรีมจำลองเป็นกรวยรัศมี 21 ซม. สูง 20 ซม. มีครึ่งทรงกลมรัศมี 21 ซม. วางบนปากกรวย', q: `ทั้งหมดมีปริมาตรกี่ลูกบาศก์เซนติเมตร ${PCS_PI}`, a: PI7 * 441 * 20 / 3 + 2 / 3 * PI7 * 9261, unit: 'ลบ.ซม.', hint: '⅓πr²h + ⅔πr³', sig: 'ic', diff: 8 }),
    pcsNum('melt', { story: 'หลอมเทียนทรงกลมรัศมี 21 ซม. เทลงแม่พิมพ์กรวยรัศมี 7 ซม. สูง 12 ซม.', q: 'ได้เทียนทรงกรวยกี่แท่ง', a: 4 / 3 * 9261 / (49 * 12 / 3), unit: 'แท่ง', hint: 'ปริมาตรทรงกลม ÷ ปริมาตรกรวย 1 แท่ง', sig: 'mt', diff: 8 }),
    pcsNum('dome', { story: `โดมครึ่งทรงกลมรัศมี 14 ม. ทาสีผิวโค้งด้านนอก ค่าสีตารางเมตรละ ${price} บาท`, q: `ค่าสีกี่บาท ${PCS_PI}`, a: 2 * PI7 * 196 * price, unit: 'บาท', hint: '2πr² × ราคา', sig: 'dm' + price, diff: 6 }),
    pcsNum('fill', { story: 'เทน้ำจากกรวยรัศมี 7 ซม. สูง 24 ซม. ที่เต็ม 3 ใบ ลงทรงกระบอกรัศมี 7 ซม.', q: 'น้ำในทรงกระบอกสูงกี่เซนติเมตร', a: 24, unit: 'ซม.', hint: 'กรวย 3 ใบ = ทรงกระบอกฐานเท่ากัน สูงเท่ากัน', sig: 'fl', diff: 6 }),
    pcsNum('tentA', { story: `เต็นท์ทรงพีระมิดฐานจัตุรัสด้านละ ${ta} ม. ความสูงเอียง ${tl} ม. มีผ้าปูพื้นด้วย`, q: 'ใช้ผ้าทั้งหมดกี่ตารางเมตร', a: ta * ta + 2 * ta * tl, unit: 'ตร.ม.', hint: 'มีพื้น = พื้นที่ผิวทั้งหมด', sig: 'ta' + ta, diff: 5 })
  ]; };

/* =========================================================
   lessons (หน้าสอนมาจาก m3pcsd.js)
   ========================================================= */
const LPC = (no, place, title, short, goal, game) => ({ id: 3900 + no, no, place, title, short, tone: TONES5[(no + 1) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M3C9 = [
  LPC(1, 'ลานพีระมิดน้ำแข็ง', 'รู้จักพีระมิดและส่วนประกอบ', 'รู้จักพีระมิด', 'บอกฐาน จุดยอด หน้าข้าง สันข้างและสันฐาน และเรียกชื่อพีระมิดตามรูปหลายเหลี่ยมที่เป็นฐาน', pcsG1),
  LPC(2, 'หอวัดความสูง', 'สำรวจความสูงของพีระมิด', 'ความสูง 2 แบบ', 'แยกความสูงตั้งฉากกับความสูงเอียง และรู้ว่าแต่ละแบบใช้ในขั้นตอนใด', pcsG2),
  LPC(3, 'โต๊ะวัดหน้า', 'หาพื้นที่ฐานและพื้นที่หน้าข้าง', 'พื้นที่ฐาน/หน้าข้าง', 'ทบทวนพื้นที่สามเหลี่ยม หาพื้นที่ฐาน หาพื้นที่หน้าข้างแต่ละหน้า และรวมพื้นที่หน้าข้าง', pcsG3),
  LPC(4, 'โรงคลี่พีระมิด', 'หาพื้นที่ผิวของพีระมิด', 'พื้นที่ผิวพีระมิด', 'ใช้รูปคลี่หาพื้นที่ผิวข้างและพื้นที่ผิวทั้งหมดของพีระมิดฐานหลายแบบ และโจทย์วัสดุ', pcsG4),
  LPC(5, 'ห้องเททราย', 'หาปริมาตรของพีระมิด', 'ปริมาตรพีระมิด', 'ปริมาตรพีระมิด = ⅓ ของปริซึมที่ฐานและสูงเท่ากัน: V = ⅓Bh', pcsG5),
  LPC(6, 'ภารกิจพีระมิด', 'โจทย์ประยุกต์พีระมิด', 'ประยุกต์พีระมิด', 'หาปริมาตรจากสถานการณ์ หาความสูงหรือพื้นที่ฐานเมื่อรู้ปริมาตร และโจทย์ผสมพื้นที่ผิวกับปริมาตร', pcsG6),
  LPC(7, 'ลานกรวยหิมะ', 'รู้จักกรวยและส่วนประกอบ', 'รู้จักกรวย', 'บอกฐานวงกลม จุดยอด รัศมี เส้นผ่านศูนย์กลาง ความสูง และความสูงเอียงของกรวย', pcsG7),
  LPC(8, 'สะพานพีทาโกรัส', 'สำรวจความสัมพันธ์ในกรวย', 'l² = r² + h²', 'ใช้ทฤษฎีบทพีทาโกรัส l² = r² + h² หาความยาวที่หายไป และโจทย์ย้อนกลับ', pcsG8),
  LPC(9, 'โรงคลี่กรวย', 'เข้าใจพื้นที่ผิวข้างของกรวย', 'ผิวข้างกรวย', 'คลี่ผิวข้างเป็นรูปเสี้ยววงกลม รัศมี l ส่วนโค้ง 2πr แล้วได้พื้นที่ผิวข้าง = πrl', pcsG9),
  LPC(10, 'ห้องทาสีกรวย', 'หาพื้นที่ผิวทั้งหมดของกรวย', 'ผิวทั้งหมดกรวย', 'พื้นที่ฐานวงกลม + พื้นที่ผิวข้าง: πr² + πrl', pcsG10),
  LPC(11, 'ห้องเทน้ำกรวย', 'หาปริมาตรของกรวย', 'ปริมาตรกรวย', 'ปริมาตรกรวย = ⅓ ของทรงกระบอกที่ฐานและสูงเท่ากัน: V = ⅓πr²h', pcsG11),
  LPC(12, 'ภารกิจกรวย', 'โจทย์ประยุกต์กรวย', 'ประยุกต์กรวย', 'หาปริมาตร ความสูงเอียง และวัสดุจากสถานการณ์ และหาค่าที่ไม่ทราบจากสูตร', pcsG12),
  LPC(13, 'ลานลูกบอลหิมะ', 'รู้จักทรงกลม', 'รู้จักทรงกลม', 'บอกจุดศูนย์กลาง รัศมี เส้นผ่านศูนย์กลาง (d = 2r) และรู้ว่าทรงกลมไม่มีฐานและจุดยอด', pcsG13),
  LPC(14, 'ห้องปอกเปลือกส้ม', 'สำรวจพื้นที่ผิวทรงกลม', 'สำรวจผิวทรงกลม', 'ความหมายของพื้นที่ผิวทรงกลม เปรียบเทียบรัศมีต่างกัน และสูตร 4πr²', pcsG14),
  LPC(15, 'โรงหุ้มลูกบอล', 'หาพื้นที่ผิวทรงกลม', 'หาผิวทรงกลม', 'คำนวณพื้นที่ผิวจากรัศมีหรือเส้นผ่านศูนย์กลาง หารัศมีจากพื้นที่ผิว และโจทย์วัสดุหุ้ม', pcsG15),
  LPC(16, 'ห้องทดลองความจุ', 'เข้าใจปริมาตรทรงกลม', 'สำรวจปริมาตรทรงกลม', 'เทียบทรงกลมกับทรงกระบอกที่ครอบพอดี (⅔) แล้วได้ V = ⁴⁄₃πr³', pcsG16),
  LPC(17, 'โรงหล่อลูกเหล็ก', 'หาปริมาตรทรงกลม', 'หาปริมาตรทรงกลม', 'คำนวณปริมาตรจากรัศมีหรือเส้นผ่านศูนย์กลาง หารัศมีจากปริมาตร และโจทย์ลูกบอลและวัตถุทรงกลม', pcsG17),
  LPC(18, 'สถานีเลือกสูตร', 'เปรียบเทียบรูปทรงทั้งสาม', 'เปรียบเทียบรูปทรง', 'แยกข้อมูลเป็นความสูง รัศมี หรือความสูงเอียง เลือกสูตรให้ถูก และเทียบพื้นที่ผิวกับปริมาตร', pcsG18),
  LPC(19, 'ถ้ำย้อนรอยสูตร', 'โจทย์ย้อนกลับและหาตัวแปร', 'โจทย์ย้อนกลับ', 'จัดรูปสูตรก่อนแทนค่า หารัศมีจากพื้นที่ผิว หาความสูงจากปริมาตร และหาความยาวที่หายไปด้วยพีทาโกรัส', pcsG19),
  LPC(20, 'สตูดิโอนักออกแบบ', 'ภารกิจนักออกแบบสามมิติ', 'นักออกแบบสามมิติ', 'คำนวณวัสดุ ความจุ และต้นทุน ในโจทย์หลายขั้นตอนที่ใช้มากกว่าหนึ่งสูตร', pcsG20)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด ข้อมูลสมมติ) ---------- */
const pcsBX = html => `<div class="xfig">${html}</div>`;
const EXAM_M3C9 = xrot([
  { q: 'พีระมิดฐานหกเหลี่ยมมีสันทั้งหมดกี่สัน', opts: ['12', '18', '7', '6'], a: 0 },
  { q: 'จากรูป ส่วนที่ระบายสีเขียวคือข้อใด' + pcsBX(pcsPyr(4, { W: 300, H: 220, hl: 'face' })), opts: ['หน้าข้าง', 'ฐาน', 'สันข้าง', 'จุดยอด'], a: 0 },
  { q: 'จากรูป เส้นสีส้มคือข้อใด' + pcsBX(pcsPyr(4, { W: 300, H: 220, show: ['l'] })), opts: ['ความสูงเอียง', 'ความสูงของพีระมิด', 'สันข้าง', 'ด้านฐาน'], a: 0 },
  { q: 'การหาปริมาตรของพีระมิดต้องใช้ความยาวใด', opts: ['ความสูงตั้งฉาก', 'ความสูงเอียง', 'สันข้าง', 'ความยาวรอบฐาน'], a: 0 },
  { q: 'พีระมิดฐานจัตุรัสยาวด้านละ 10 ซม. ความสูงเอียง 13 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด', opts: ['360 ตร.ซม.', '260 ตร.ซม.', '230 ตร.ซม.', '400 ตร.ซม.'], a: 0 },
  { q: 'พีระมิดฐานจัตุรัสยาวด้านละ 9 ซม. สูง 10 ซม. มีปริมาตรเท่าใด', opts: ['270 ลบ.ซม.', '810 ลบ.ซม.', '90 ลบ.ซม.', '405 ลบ.ซม.'], a: 0 },
  { q: 'พีระมิดมีปริมาตร 120 ลบ.ม. พื้นที่ฐาน 40 ตร.ม. พีระมิดสูงกี่เมตร', opts: ['9', '3', '1', '12'], a: 0 },
  { q: 'กรวยมีรัศมี 6 ซม. สูง 8 ซม. ความสูงเอียงยาวเท่าใด', opts: ['10 ซม.', '14 ซม.', '2 ซม.', '√28 ซม.'], a: 0 },
  { q: 'คลี่ผิวข้างของกรวยออก ได้รูปใด', opts: ['รูปเสี้ยววงกลม', 'รูปสามเหลี่ยม', 'รูปสี่เหลี่ยมผืนผ้า', 'วงกลม'], a: 0 },
  { q: 'กรวยรัศมี 7 ซม. ความสูงเอียง 25 ซม. มีพื้นที่ผิวข้างเท่าใด (π ≈ 22/7)', opts: ['550 ตร.ซม.', '704 ตร.ซม.', '154 ตร.ซม.', '528 ตร.ซม.'], a: 0 },
  { q: 'กรวยรัศมี 7 ซม. ความสูงเอียง 25 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด (π ≈ 22/7)', opts: ['704 ตร.ซม.', '550 ตร.ซม.', '858 ตร.ซม.', '1,232 ตร.ซม.'], a: 0 },
  { q: 'กรวยรัศมี 7 ซม. สูง 24 ซม. มีปริมาตรเท่าใด (π ≈ 22/7)', opts: ['1,232 ลบ.ซม.', '3,696 ลบ.ซม.', '1,283.33 ลบ.ซม.', '616 ลบ.ซม.'], a: 0 },
  { q: 'กรวยมีปริมาตร 616 ลบ.ซม. รัศมี 7 ซม. สูงเท่าใด (π ≈ 22/7)', opts: ['12 ซม.', '4 ซม.', '36 ซม.', '8 ซม.'], a: 0 },
  { q: 'ทรงกลมมีเส้นผ่านศูนย์กลาง 28 ซม. รัศมียาวเท่าใด', opts: ['14 ซม.', '56 ซม.', '7 ซม.', '28 ซม.'], a: 0 },
  { q: 'ทรงกลมรัศมี 7 ซม. มีพื้นที่ผิวเท่าใด (π ≈ 22/7)', opts: ['616 ตร.ซม.', '154 ตร.ซม.', '1,437.33 ตร.ซม.', '88 ตร.ซม.'], a: 0 },
  { q: 'ถ้ารัศมีของทรงกลมเพิ่มเป็น 2 เท่า พื้นที่ผิวจะเป็นกี่เท่า', opts: ['4 เท่า', '2 เท่า', '8 เท่า', '6 เท่า'], a: 0 },
  { q: 'ทรงกลมรัศมี 21 ซม. มีปริมาตรเท่าใด (π ≈ 22/7)', opts: ['38,808 ลบ.ซม.', '5,544 ลบ.ซม.', '9,702 ลบ.ซม.', '29,106 ลบ.ซม.'], a: 0 },
  { q: 'ทรงกลมใส่ในทรงกระบอกได้พอดี ปริมาตรทรงกลมเป็นเท่าใดของทรงกระบอก', opts: ['⅔', '½', '⅓', '¾'], a: 0 },
  { q: 'ข้อใดเป็นหน่วยของปริมาตร', opts: ['ลูกบาศก์เซนติเมตร', 'ตารางเซนติเมตร', 'เซนติเมตร', 'องศา'], a: 0 },
  { q: 'ทรงกลมมีพื้นที่ผิว 2,464 ตร.ซม. รัศมียาวเท่าใด (π ≈ 22/7)', opts: ['14 ซม.', '7 ซม.', '28 ซม.', '196 ซม.'], a: 0 }
].map(x => ({ ...x })), 5);
LESSONS_M3C9.push({ id: 3921, boss: true, place: 'ปราสาทน้ำแข็งสามมิติ', title: 'ด่านบอส: ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม', short: 'ด่านบอส · ข้อสอบ', tone: 'sky',
  goal: 'ตอบคำถามเรื่องพีระมิด กรวย และทรงกลม 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อชนะยักษ์น้ำแข็ง',
  exam: EXAM_M3C9, pass: 16, bossName: 'ยักษ์น้ำแข็ง', bossPal: 'sky', emblem: '▲', bossKind: 'yeti',
  winLine: 'ชนะยักษ์น้ำแข็งแล้ว! แยกความสูงกับความสูงเอียงได้ และเลือกสูตรพื้นที่ผิวกับปริมาตรได้ถูกต้อง', loseLine: 'ยักษ์น้ำแข็งยังยืนอยู่ — ทบทวนว่าโจทย์ให้ความสูงหรือความสูงเอียง แล้วลองใหม่' });
