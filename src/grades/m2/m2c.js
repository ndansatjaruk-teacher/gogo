/* =========================================================
   ม.2 บทที่ 3 ปริซึมและทรงกระบอก — ด่าน 8301–8316 + บอส 8319 (v335 · ผู้ใช้ขอ) · prefix cy · เมือง 105 (โลกเมืองนักสืบ ม.2)
   ตามแผน 16 ด่านของผู้ใช้: รูปทรงสามมิติ (1–3) · พื้นที่ผิวปริซึม (4–8) · ปริมาตรปริซึม (9–11) · ทรงกระบอก (12–15) · พิชิต (16)
   ผู้ใช้ขอ: แยกพื้นที่ผิวกับปริมาตรก่อน แล้วค่อยผสมในด่านสุดท้าย · ให้เห็นที่มาของสูตรจากรูปคลี่ ลูกบาศก์หน่วย และการคลี่ทรงกระบอก
   ไฟล์นี้: รูปปริซึมมีป้าย (cyPrism) ทรงกระบอก (cyCyl) รูปคลี่ (cyNet) ลูกบาศก์หน่วย (cyCubes) ชนิดข้อ เกม และบอส · หน้าสอนอยู่ใน m2cd.js
   π ใช้ 22/7 (รัศมีเป็นพหุคูณของ 7) · โจทย์แต่งใหม่ทั้งหมด
   ========================================================= */
const cyR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const cyP = a => a[Math.floor(Math.random() * a.length)];
const cyN = x => (Math.round(x * 1000) / 1000).toLocaleString('en-US', { maximumFractionDigits: 3 });
const cyT = (x, y, t, col = '#2B2550', cls = 'cy-lb', anc = 'middle') => `<text x="${s9r1(x)}" y="${s9r1(y)}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
const CYC = { front: '#FFD6A5', side: '#F6C27F', top: '#FBE3BF', base: '#E5487A', lat: '#1B8862', cyl: '#9FD0F0', ink: '#2B2550' };

/* ---------- a prism lying on a side face: base polygon (front face, [x, y] counter-clockwise) pushed back by L (oblique view, depth goes up-right)
   o = { W H pad ang kd · lab [{ e: [i, j], t } front edge · { r: i, t } depth edge at vertex i · { b: [i, j], t } back edge] · hl: 'base' | 'side' · hidden (dashed hidden edges) · col } ---------- */
function cyPrism(base, L, o = {}) {
  const W = o.W || 400, H = o.H || 270, th = (o.ang ?? 30) * Math.PI / 180, kd = o.kd ?? .8, pad = o.pad ?? 56, n = base.length, dir = [Math.cos(th), Math.sin(th)];
  const P3 = (p, z) => [p[0] + z * kd * dir[0], p[1] + z * kd * dir[1]], F = base.map(p => P3(p, 0)), B = base.map(p => P3(p, L));
  const all = [...F, ...B], xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), y1 = Math.max(...ys), w = Math.max(...xs) - x0 || 1, hh = y1 - Math.min(...ys) || 1;
  const k = Math.min((W - 2 * pad) / w, (H - 2 * pad) / hh), ox = (W - w * k) / 2, oy = (H - hh * k) / 2, X = p => [ox + (p[0] - x0) * k, oy + (y1 - p[1]) * k], f = p => `${s9r1(X(p)[0])} ${s9r1(X(p)[1])}`;
  const area = base.reduce((s, p, i) => { const q = base[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0), sg = area > 0 ? 1 : -1;
  const vis = base.map((p, i) => { const q = base[(i + 1) % n], e = [q[0] - p[0], q[1] - p[1]], nrm = [e[1] * sg, -e[0] * sg]; return nrm[0] * dir[0] + nrm[1] * dir[1] > 1e-9; });
  const side = o.col || CYC.side, fr = o.col ? s9shade(o.col, 1.08) : CYC.front;
  let s = '';
  base.forEach((p, i) => { if (!vis[i]) return; const j = (i + 1) % n, c = o.hl === 'side' ? '#BDEBD2' : side; s += `<path d="M${f(F[i])} L${f(F[j])} L${f(B[j])} L${f(B[i])} Z" fill="${c}" stroke="${CYC.ink}" stroke-width="2.4" stroke-linejoin="round"/>`; });
  s += `<path d="M${F.map(f).join(' L')} Z" fill="${o.hl === 'base' ? '#FBC7D8' : fr}" stroke="${CYC.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
  if (o.hidden !== false) { base.forEach((p, i) => { const j = (i + 1) % n; if (!vis[i]) s += `<path d="M${f(B[i])} L${f(B[j])}" stroke="#7E78A0" stroke-width="1.6" stroke-dasharray="6 5"/>`; if (!vis[i] && !vis[(i - 1 + n) % n]) s += `<path d="M${f(F[i])} L${f(B[i])}" stroke="#7E78A0" stroke-width="1.6" stroke-dasharray="6 5"/>`; }); }
  const C = all.map(X).reduce((a, p) => [a[0] + p[0] / all.length, a[1] + p[1] / all.length], [0, 0]);
  const lab = (A, Bp, t, col = CYC.ink, side2) => { const a = X(A), b = X(Bp), M = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ex = b[0] - a[0], ey = b[1] - a[1], el = Math.hypot(ex, ey) || 1; let nx = -ey / el, ny = ex / el;
    if ((M[0] - C[0]) * nx + (M[1] - C[1]) * ny < 0) { nx = -nx; ny = -ny; } const SD = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[side2]; if (SD) { nx = SD[0]; ny = SD[1]; }
    const tw = String(t).length * 12, off = 10 + Math.abs(nx) * tw / 2 + Math.abs(ny) * 12, lx = Math.max(tw / 2 + 6, Math.min(W - tw / 2 - 6, M[0] + nx * off)) /* v465: ป้ายไม่ล้นขอบรูป */; return cyT(lx, M[1] + ny * off + 8, t, col); };
  (o.lab || []).forEach(L2 => { if (L2.e) s += lab(F[L2.e[0]], F[L2.e[1]], L2.t, L2.col, L2.side); else if (L2.r != null) s += lab(F[L2.r], B[L2.r], L2.t, L2.col, L2.side); else if (L2.b) s += lab(B[L2.b[0]], B[L2.b[1]], L2.t, L2.col, L2.side);
    else if (L2.in) { const c = F.map(X).reduce((a, p) => [a[0] + p[0] / n, a[1] + p[1] / n], [0, 0]); s += cyT(c[0], c[1] + 7, L2.t, L2.col || CYC.ink); } });
  if (o.ra != null) { const i = o.ra, p = F[i], a = F[(i + 1) % n], b = F[(i - 1 + n) % n], u = q => { const d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d); return [d[0] / l, d[1] / l]; }, ua = u(a), ub = u(b), q = 14 / k;
    s += `<path d="M${f([p[0] + ua[0] * q, p[1] + ua[1] * q])} L${f([p[0] + (ua[0] + ub[0]) * q, p[1] + (ua[1] + ub[1]) * q])} L${f([p[0] + ub[0] * q, p[1] + ub[1] * q])}" fill="none" stroke="${CYC.ink}" stroke-width="2"/>`; }
  if (o.extra) s += o.extra({ X, F, B, k });
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg s9-svg cy-fig" aria-hidden="true">${s}</svg>`;
}
/* base shapes (counter-clockwise, y up) */
const cyRT = (a, b) => [[0, 0], [a, 0], [0, b]];
const cyTri = (b, hh, apex = .5) => [[0, 0], [b, 0], [b * apex, hh]];
const cyRect = (w, hh) => [[0, 0], [w, 0], [w, hh], [0, hh]];
const cyTrap = (a, b, hh) => [[0, 0], [a, 0], [(a + b) / 2, hh], [(a - b) / 2, hh]];
const cyRTrap = (a, b, hh) => [[0, 0], [a, 0], [b, hh], [0, hh]];
const cyHex = s => Array.from({ length: 6 }, (_, i) => [s * Math.cos(i * Math.PI / 3), s * Math.sin(i * Math.PI / 3)]);
const cyPent = s => { const r = s / (2 * Math.sin(Math.PI / 5)); return Array.from({ length: 5 }, (_, i) => [r * Math.cos(-Math.PI / 2 + Math.PI / 5 + i * 2 * Math.PI / 5), r * Math.sin(-Math.PI / 2 + Math.PI / 5 + i * 2 * Math.PI / 5)]); };

/* ---------- an upright cylinder: o = { r: label, d: label (diameter across the top), h: label, W, H, col, hl: 'base' | 'side' } ---------- */
function cyCyl(r, hgt, o = {}) {
  const W = o.W || 360, H = o.H || 260, pad = o.pad ?? 40, e = .3, k = Math.min((W - 2 * pad - 96) / (2 * r), (H - 2 * pad) / (hgt + 2 * r * e)), R = r * k, ry = R * e, Hh = hgt * k, cx = W / 2 - 34, yT = (H - Hh) / 2, yB = yT + Hh;
  const col = o.col || CYC.cyl, sideC = o.hl === 'side' ? '#BDEBD2' : col, topC = o.hl === 'base' ? '#FBC7D8' : s9shade(col, 1.12);
  let s = `<path d="M${s9r1(cx - R)} ${s9r1(yT)} V${s9r1(yB)} A${s9r1(R)} ${s9r1(ry)} 0 0 0 ${s9r1(cx + R)} ${s9r1(yB)} V${s9r1(yT)} Z" fill="${sideC}" stroke="${CYC.ink}" stroke-width="2.4"/>`;
  s += `<path d="M${s9r1(cx - R)} ${s9r1(yB)} A${s9r1(R)} ${s9r1(ry)} 0 0 1 ${s9r1(cx + R)} ${s9r1(yB)}" fill="none" stroke="#7E78A0" stroke-width="1.6" stroke-dasharray="6 5"/>`;
  s += `<ellipse cx="${s9r1(cx)}" cy="${s9r1(yT)}" rx="${s9r1(R)}" ry="${s9r1(ry)}" fill="${topC}" stroke="${CYC.ink}" stroke-width="2.4"/>`;
  if (o.r) s += `<path d="M${s9r1(cx)} ${s9r1(yT)} H${s9r1(cx + R)}" stroke="${CYC.base}" stroke-width="2.6"/><circle cx="${s9r1(cx)}" cy="${s9r1(yT)}" r="3.5" fill="${CYC.ink}"/>` + cyT(cx + R / 2, yT - 8, o.r, CYC.base);
  if (o.d) s += `<path d="M${s9r1(cx - R)} ${s9r1(yT)} H${s9r1(cx + R)}" stroke="${CYC.base}" stroke-width="2.6"/>` + cyT(cx, yT - ry - 10, o.d, CYC.base);
  if (o.h) s += `<path d="M${s9r1(cx + R + 16)} ${s9r1(yT)} V${s9r1(yB)} M${s9r1(cx + R + 10)} ${s9r1(yT)} h12 M${s9r1(cx + R + 10)} ${s9r1(yB)} h12" stroke="${CYC.lat}" stroke-width="2"/>` + cyT(cx + R + 24, (yT + yB) / 2 + 6, o.h, CYC.lat, 'cy-lb', 'start');
  if (o.extra) s += o.extra({ cx, yT, yB, R, ry });
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg s9-svg cy-fig" aria-hidden="true">${s}</svg>`;
}
/* a box built from unit cubes l × w × h (thin lines between the cubes) */
const cyCubes = (l, w, hh, o = {}) => { const B = []; for (let i = 0; i < l; i++) for (let j = 0; j < hh; j++) for (let k = 0; k < w; k++) B.push([i, j, k, 1, 1, 1]); return s9solid(B, { split: 'grid', col: o.col || '#9FD0F0', labels: o.labels, W: o.W || 400, H: o.H || 260, pad: o.pad ?? 50 }); };
/* flat net of a prism with a polygon base given by its side lengths; strip of side rectangles (height hh) + the two bases on the first rectangle.
   base = polygon points (for the two bases) · o.lab: { h, sides: [labels] } */
function cyNet(base, hh, o = {}) {
  const n = base.length, sides = base.map((p, i) => Math.hypot(base[(i + 1) % n][0] - p[0], base[(i + 1) % n][1] - p[1])), tot = sides.reduce((a, b) => a + b, 0);
  const bxs = base.map(p => p[0]), bys = base.map(p => p[1]), bh = Math.max(...bys) - Math.min(...bys), W = o.W || 440, H = o.H || 280, pad = 30, k = Math.min((W - 2 * pad) / tot, (H - 2 * pad) / (hh + 2 * bh)), x0 = (W - tot * k) / 2, yS = (H - hh * k) / 2;
  let s = '', x = x0;
  sides.forEach((L, i) => { s += `<rect x="${s9r1(x)}" y="${s9r1(yS)}" width="${s9r1(L * k)}" height="${s9r1(hh * k)}" fill="${o.mono ? '#FFF3C4' : '#BDEBD2'}" stroke="${CYC.ink}" stroke-width="2" data-f="s${i}"/>`; if (o.lab && o.lab.sides && o.lab.sides[i]) s += cyT(x + L * k / 2, yS + hh * k - 12, o.lab.sides[i]); /* ใต้แถบมีฐานอยู่ ป้ายจึงอยู่ในแถบ */ x += L * k; });
  /* the bases sit on the first side (edge base[0] → base[1]) above and (mirrored) below */
  const a = base[0], b = base[1], ux = [(b[0] - a[0]) / sides[0], (b[1] - a[1]) / sides[0]], vx = [-ux[1], ux[0]], loc = p => [(p[0] - a[0]) * ux[0] + (p[1] - a[1]) * ux[1], (p[0] - a[0]) * vx[0] + (p[1] - a[1]) * vx[1]];
  const top = base.map(p => { const q = loc(p); return [x0 + q[0] * k, yS - q[1] * k]; }), bot = base.map(p => { const q = loc(p); return [x0 + q[0] * k, yS + hh * k + q[1] * k]; });
  s += `<path d="M${top.map(p => `${s9r1(p[0])} ${s9r1(p[1])}`).join(' L')} Z" fill="${o.mono ? '#FFF3C4' : '#FBC7D8'}" stroke="${CYC.ink}" stroke-width="2" data-f="b0"/><path d="M${bot.map(p => `${s9r1(p[0])} ${s9r1(p[1])}`).join(' L')} Z" fill="${o.mono ? '#FFF3C4' : '#FBC7D8'}" stroke="${CYC.ink}" stroke-width="2" data-f="b1"/>`;
  if (o.lab && o.lab.h) s += cyT(x + 12, yS + hh * k / 2 + 6, o.lab.h, CYC.lat, 'cy-lb', 'start');
  return { s, W, H, svg: `<svg viewBox="0 0 ${W} ${H}" class="t6-svg s9-svg cy-fig" aria-hidden="true">${s}</svg>` }; }
/* a flat cylinder net: rectangle 2πr × h with two circles */
const cyCylNet = (r, hh, o = {}) => { const W = o.W || 440, H = o.H || 280, C = 2 * Math.PI * r, k = Math.min((W - 60) / C, (H - 40) / (hh + 4 * r)), x0 = (W - C * k) / 2, y0 = (H - hh * k) / 2, R = r * k;
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg s9-svg cy-fig" aria-hidden="true"><rect x="${s9r1(x0)}" y="${s9r1(y0)}" width="${s9r1(C * k)}" height="${s9r1(hh * k)}" fill="#BDEBD2" stroke="${CYC.ink}" stroke-width="2"/><circle cx="${s9r1(x0 + C * k / 2)}" cy="${s9r1(y0 - R)}" r="${s9r1(R)}" fill="#FBC7D8" stroke="${CYC.ink}" stroke-width="2"/><circle cx="${s9r1(x0 + C * k / 2)}" cy="${s9r1(y0 + hh * k + R)}" r="${s9r1(R)}" fill="#FBC7D8" stroke="${CYC.ink}" stroke-width="2"/>`
  + (o.w ? cyT(x0 + C * k / 2, y0 + hh * k / 2 + 6, o.w, CYC.ink) : '') + (o.h ? cyT(x0 + C * k + 10, y0 + hh * k / 2 + 6, o.h, CYC.lat, 'cy-lb', 'start') : '') + (o.r ? `<path d="M${s9r1(x0 + C * k / 2)} ${s9r1(y0 - R)} h${s9r1(R)}" stroke="${CYC.base}" stroke-width="2.4"/>` + cyT(x0 + C * k / 2 + R + 10, y0 - R + 6, o.r, CYC.base, 'cy-lb', 'start') : '') + '</svg>'; };

/* ---------- question types (same look as บทที่ 1–2: picture left, answer right) ---------- */
const cySay = t => miSay(String(t).replace(/<[^>]+>/g, ' ').replace(/π/g, ' พาย ').replace(/²/g, ' กำลังสอง ').replace(/³/g, ' กำลังสาม ').replace(/(\d)\s*\/\s*(\d)/g, '$1 ส่วน $2'));
const cyK = (q, kind, sig, diff, say) => { const m0 = q.mount; return Object.assign(q, { __sig: `cy${kind} ${sig}`, __kind: 'cy' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'cyq'); return m0.call(this, bd, ctx); } }); };
const cyQ = o => o.story ? Object.assign({}, o, { q: o.story + ' ' + o.q, story: undefined, sig: o.sig ?? o.q }) : o; /* โจทย์เรื่องรวมเป็นบรรทัดเดียว ตัวใหญ่ */
const cyNum = (kind, o) => (o = cyQ(o), cyK(Q.tgNum({ story: o.story, q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: 'cy' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, cySay(o.q)));
const cyOpt = (kind, o) => { o = cyQ(o); const opts = [...new Set(o.opts.map(String))].slice(0, o.max || 3), r = String(o.right), op = opts.includes(r) ? opts : [r, ...opts.slice(0, -1)];
  return cyK(Q.tgOpt({ story: o.story, q: o.q, fig: o.fig, opts: op, right: r, hint: o.hint, sig: 'cy' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, cySay((o.story ? o.story + ' ' : '') + o.q)); };
const cyTF = (text, ok, why, diff = 3) => cyK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, cySay(text + ' ถูกต้องหรือไม่'));
const CY_PI = '(ใช้ π ≈ 22/7)';
const cyU = () => cyP(['ซม.', 'ม.']), cyU2 = u => u === 'ม.' ? 'ตร.ม.' : 'ตร.ซม.', cyU3 = u => u === 'ม.' ? 'ลบ.ม.' : 'ลบ.ซม.';

/* =========================================================
   games ① … ⑯
   ========================================================= */
const CY_TH = { 3: 'สามเหลี่ยม', 4: 'สี่เหลี่ยม', 5: 'ห้าเหลี่ยม', 6: 'หกเหลี่ยม', 7: 'เจ็ดเหลี่ยม', 8: 'แปดเหลี่ยม' };
/* ① รู้จักรูปทรงสามมิติ */
const cyG1 = () => { const n = cyP([3, 5, 6]), m = cyP([3, 4, 5, 6, 8]), w = cyP(['faces', 'edges', 'verts']), cnt = { faces: m + 2, edges: 3 * m, verts: 2 * m }[w], wt = { faces: 'หน้า', edges: 'สัน', verts: 'จุดยอด' }[w];
  const names = [['prism', n, `ปริซึม${CY_TH[n]}`], ['pyr', n, `พีระมิดฐาน${CY_TH[n]}`], ['cyl', 0, 'ทรงกระบอก'], ['cone', 0, 'กรวย']], pk = cyP(names), others = shuffle(names.filter(x => x !== pk)).slice(0, 2).map(x => x[2]);
  return [
    cyOpt('2d3d', { q: 'ข้อใดเป็นรูปเรขาคณิตสามมิติ', opts: ['กล่องนม', 'รูปสี่เหลี่ยมผืนผ้า', 'วงกลม'], right: 'กล่องนม', hint: 'รูปสามมิติมีความยาว ความกว้าง และความสูง', sig: '23', diff: 1 }),
    cyOpt('name', { q: 'รูปเรขาคณิตสามมิตินี้ชื่ออะไร', fig: s9solFig(pk[0], pk[1], { yaw: .5 }), opts: [pk[2], ...others], right: pk[2], hint: 'ดูจำนวนฐาน และดูว่ามียอดแหลมหรือไม่', sig: pk[2], diff: 2 }),
    cyNum('count', { q: `ปริซึม${CY_TH[m]}มี${wt}ทั้งหมดกี่${wt === 'จุดยอด' ? 'จุด' : wt}`, fig: s9solFig('prism', m, { hidden: true, yaw: .5 }), a: cnt, hint: `ปริซึมฐาน n เหลี่ยม: ${m + 2} หน้า ${3 * m} สัน ${2 * m} จุดยอด (n = ${m})`, sig: m + w, diff: 4 }),
    cyOpt('cut', { q: 'ตัดทรงกระบอกด้วยระนาบที่ขนานกับฐาน ได้หน้าตัดเป็นรูปใด', opts: ['วงกลม', 'สี่เหลี่ยมผืนผ้า', 'สามเหลี่ยม'], right: 'วงกลม', hint: 'หน้าตัดที่ขนานกับฐานมีรูปร่างเหมือนฐาน', sig: 'c', diff: 3 }),
    cyOpt('cutP', { q: `ตัดปริซึม${CY_TH[n]}ด้วยระนาบที่ขนานกับฐาน ได้หน้าตัดเป็นรูปใด`, opts: [`รูป${CY_TH[n]}`, 'สี่เหลี่ยมผืนผ้า', 'วงกลม'], right: `รูป${CY_TH[n]}`, hint: 'หน้าตัดขนานกับฐานเท่ากับฐานทุกประการ', sig: 'p' + n, diff: 4 }),
    cyOpt('base', { q: 'รูปเรขาคณิตสามมิติใดมีฐาน 2 ฐานที่เท่ากันทุกประการและขนานกัน', opts: ['ปริซึม', 'พีระมิด', 'กรวย'], right: 'ปริซึม', hint: 'พีระมิดและกรวยมีฐานเดียว', sig: 'b', diff: 3 }),
    cyTF('ทรงกลมมีหน้า สัน และจุดยอด', false, 'ทรงกลมมีแต่ผิวโค้ง ไม่มีสันและจุดยอด', 3),
    cyTF('ลูกบาศก์เป็นปริซึมชนิดหนึ่ง', true, 'ลูกบาศก์มีฐาน 2 ฐานเป็นสี่เหลี่ยมจัตุรัสที่เท่ากันและขนานกัน', 5),
    cyNum('edges', { q: 'ปริซึมรูปหนึ่งมี 18 สัน ฐานเป็นรูปกี่เหลี่ยม', a: 6, hint: 'ปริซึมฐาน n เหลี่ยมมี 3n สัน', sig: '18', diff: 6 }),
    cyOpt('fe', { q: 'ข้อใดมีจำนวนหน้ามากที่สุด', opts: ['ปริซึมหกเหลี่ยม', 'พีระมิดฐานห้าเหลี่ยม', 'ลูกบาศก์'], right: 'ปริซึมหกเหลี่ยม', hint: 'ปริซึมหกเหลี่ยม 8 หน้า · พีระมิดฐานห้าเหลี่ยม 6 หน้า · ลูกบาศก์ 6 หน้า', sig: 'fe', diff: 6 })
  ]; };

/* ② รู้จักปริซึม */
const cyG2 = () => { const n = cyP([3, 4, 5, 6, 8]), m = cyP([5, 6, 8]);
  return [
    cyOpt('nm', { q: 'ปริซึมนี้ชื่ออะไร', fig: s9solFig('prism', n, { yaw: .5 }), opts: [`ปริซึม${CY_TH[n]}`, `ปริซึม${CY_TH[n === 8 ? 6 : n + 1]}`, `พีระมิดฐาน${CY_TH[n]}`], right: `ปริซึม${CY_TH[n]}`, hint: 'เรียกชื่อปริซึมตามรูปฐาน', sig: n, diff: 1 }),
    cyNum('side', { q: `ปริซึม${CY_TH[m]}มีหน้าข้างกี่หน้า`, a: m, hint: 'ฐานมีกี่ด้าน ก็มีหน้าข้างเท่านั้น', sig: m, diff: 2 }),
    cyOpt('sh', { q: 'หน้าข้างของปริซึมตรงเป็นรูปใด', opts: ['รูปสี่เหลี่ยมมุมฉาก', 'รูปสามเหลี่ยม', 'รูปวงกลม'], right: 'รูปสี่เหลี่ยมมุมฉาก', hint: 'หน้าข้างของปริซึมตรงตั้งฉากกับฐาน', sig: 's', diff: 2 }),
    cyOpt('h', { q: 'ความสูงของปริซึมคืออะไร', opts: ['ระยะห่างระหว่างฐานทั้งสอง', 'ความยาวด้านของฐาน', 'ความยาวเส้นทแยงมุมของหน้าข้าง'], right: 'ระยะห่างระหว่างฐานทั้งสอง', hint: 'วัดตั้งฉากระหว่างฐานทั้งสอง', sig: 'h', diff: 3 }),
    cyOpt('base', { q: 'จากรูป หน้าที่ระบายสีเรียกว่าอะไร', fig: cyPrism(cyRT(4, 3), 6, { hl: 'base', ra: 0 }), opts: ['ฐาน (หน้าตัด)', 'หน้าข้าง', 'ความสูง'], right: 'ฐาน (หน้าตัด)', hint: 'ปริซึมมีฐาน 2 หน้าที่เท่ากันและขนานกัน', sig: 'b', diff: 3 }),
    cyOpt('not', { q: 'ข้อใดไม่ใช่ปริซึม', opts: ['พีระมิดฐานสี่เหลี่ยม', 'ลูกบาศก์', 'ปริซึมสามเหลี่ยม'], right: 'พีระมิดฐานสี่เหลี่ยม', hint: 'ปริซึมต้องมีฐาน 2 ฐาน', sig: 'n', diff: 3 }),
    cyTF('ปริซึมเอียงมีหน้าข้างเป็นรูปสี่เหลี่ยมด้านขนานที่ไม่ใช่มุมฉาก', true, 'ปริซึมเอียงหน้าข้างไม่ตั้งฉากกับฐาน', 6),
    cyTF('ฐานทั้งสองของปริซึมอาจมีขนาดไม่เท่ากัน', false, 'ฐานทั้งสองเท่ากันทุกประการ', 4),
    cyNum('vt', { q: `ปริซึม${CY_TH[m]}มีจุดยอดกี่จุด`, a: 2 * m, hint: 'ฐานละ n จุด 2 ฐาน', sig: 'v' + m, diff: 4 }),
    cyOpt('face', { q: 'ปริซึมที่มีทั้งหมด 7 หน้า เป็นปริซึมอะไร', opts: ['ปริซึมห้าเหลี่ยม', 'ปริซึมเจ็ดเหลี่ยม', 'ปริซึมหกเหลี่ยม'], right: 'ปริซึมห้าเหลี่ยม', hint: 'จำนวนหน้า = หน้าข้าง n + ฐาน 2', sig: '7', diff: 6 })
  ]; };

/* ③ รู้จักทรงกระบอก */
const cyG3 = () => { const r = cyR(3, 15), d = 2 * cyR(4, 12);
  return [
    cyNum('d', { q: `ทรงกระบอกมีรัศมีของฐาน ${r} เซนติเมตร เส้นผ่านศูนย์กลางของฐานยาวกี่เซนติเมตร`, a: 2 * r, unit: 'ซม.', hint: 'เส้นผ่านศูนย์กลาง = 2 × รัศมี', sig: r, diff: 1 }),
    cyNum('r', { q: `ทรงกระบอกมีเส้นผ่านศูนย์กลางของฐาน ${d} เซนติเมตร รัศมียาวกี่เซนติเมตร`, a: d / 2, unit: 'ซม.', hint: 'รัศมี = ครึ่งหนึ่งของเส้นผ่านศูนย์กลาง', sig: d, diff: 2 }),
    cyOpt('base', { q: 'ฐานของทรงกระบอกเป็นรูปใด และมีกี่ฐาน', opts: ['วงกลม 2 ฐาน', 'วงกลม 1 ฐาน', 'สี่เหลี่ยม 2 ฐาน'], right: 'วงกลม 2 ฐาน', hint: 'ทรงกระบอกมีฐานบนและฐานล่าง', sig: 'b', diff: 1 }),
    cyOpt('lat', { q: 'ถ้าคลี่ผิวข้างของทรงกระบอกตรงออก จะได้รูปใด', opts: ['รูปสี่เหลี่ยมผืนผ้า', 'รูปวงกลม', 'รูปสามเหลี่ยม'], right: 'รูปสี่เหลี่ยมผืนผ้า', hint: 'ลองนึกถึงฉลากรอบกระป๋อง', sig: 'l', diff: 3 }),
    cyOpt('fig', { q: 'จากรูป ส่วนที่ระบายสีคืออะไร', fig: cyCyl(3, 5, { hl: 'side' }), opts: ['ผิวข้าง', 'ฐาน', 'รัศมี'], right: 'ผิวข้าง', hint: 'ผิวโค้งที่ล้อมรอบ', sig: 'f', diff: 2 }),
    cyOpt('diff', { q: 'ข้อใดเป็นความแตกต่างระหว่างปริซึมกับทรงกระบอก', opts: ['ฐานปริซึมเป็นรูปหลายเหลี่ยม ฐานทรงกระบอกเป็นวงกลม', 'ปริซึมมีฐานเดียว', 'ทรงกระบอกไม่มีความสูง'], right: 'ฐานปริซึมเป็นรูปหลายเหลี่ยม ฐานทรงกระบอกเป็นวงกลม', hint: 'ทั้งสองมีฐาน 2 ฐานที่ขนานกัน', sig: 'df', diff: 4 }),
    cyTF('ทรงกระบอกมีสันเป็นเส้นตรง', false, 'ทรงกระบอกมีขอบโค้ง (วงกลม) ไม่มีสันที่เป็นเส้นตรง', 4),
    cyTF('ความสูงของทรงกระบอกคือระยะห่างระหว่างฐานทั้งสอง', true, 'วัดตั้งฉากกับฐาน', 3),
    cyOpt('hfig', { q: 'จากรูป ความสูงของทรงกระบอกคือข้อใด', fig: cyCyl(4, 9, { r: '4 ซม.', h: '9 ซม.' }), opts: ['9 ซม.', '4 ซม.', '8 ซม.'], right: '9 ซม.', hint: 'ความสูงวัดจากฐานล่างถึงฐานบน', sig: 'hf', diff: 2 }),
    cyNum('dfig', { q: 'จากรูป เส้นผ่านศูนย์กลางของฐานยาวกี่เซนติเมตร', fig: cyCyl(r, Math.max(6, r * 1.4), { r: `${r} ซม.`, h: `${Math.round(r * 1.4)} ซม.` }), a: 2 * r, unit: 'ซม.', hint: 'เส้นผ่านศูนย์กลาง = 2 × รัศมี', sig: 'df' + r, diff: 3 })
  ]; };

/* ④ ทบทวนพื้นที่รูปสองมิติ */
const cyG4 = () => { const a = cyR(4, 12), b = cyR(3, 9), t = cyP([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), tr = cyP([[10, 6, 4], [12, 8, 5], [14, 6, 6], [9, 5, 4]]), sq = cyR(5, 13), hx = cyP([[6, 5], [8, 4], [10, 3]]);
  return [
    cyNum('rect', { q: `รูปสี่เหลี่ยมผืนผ้ากว้าง ${b} ซม. ยาว ${a} ซม. มีพื้นที่กี่ตารางเซนติเมตร`, a: a * b, unit: 'ตร.ซม.', hint: 'กว้าง × ยาว', sig: a + 'x' + b, diff: 1 }),
    cyNum('sq', { q: `รูปสี่เหลี่ยมจัตุรัสยาวด้านละ ${sq} ซม. มีพื้นที่กี่ตารางเซนติเมตร`, a: sq * sq, unit: 'ตร.ซม.', hint: 'ด้าน × ด้าน', sig: sq, diff: 1 }),
    cyNum('tri', { q: `รูปสามเหลี่ยมมีฐาน ${2 * a} ซม. สูง ${b} ซม. มีพื้นที่กี่ตารางเซนติเมตร`, a: a * b, unit: 'ตร.ซม.', hint: '½ × ฐาน × สูง', sig: 't' + a + b, diff: 2 }),
    cyNum('rt', { q: 'จากรูป ฐานของปริซึม (รูปสามเหลี่ยมมุมฉาก) มีพื้นที่กี่ตารางเซนติเมตร', fig: cyPrism(cyRT(t[1], t[0]), 7, { lab: [{ e: [0, 1], t: `${t[1]} ซม.` }, { e: [2, 0], t: `${t[0]} ซม.` }, { e: [1, 2], t: `${t[2]} ซม.` }], hl: 'base', ra: 0 }), a: t[0] * t[1] / 2, unit: 'ตร.ซม.', hint: 'สามเหลี่ยมมุมฉาก: ½ × ด้านประกอบมุมฉากสองด้าน', sig: t.join(), diff: 4 }),
    cyNum('trap', { q: `รูปสี่เหลี่ยมคางหมูมีด้านคู่ขนานยาว ${tr[0]} และ ${tr[1]} ซม. สูง ${tr[2]} ซม. มีพื้นที่กี่ตารางเซนติเมตร`, a: (tr[0] + tr[1]) * tr[2] / 2, unit: 'ตร.ซม.', hint: '½ × ผลบวกด้านคู่ขนาน × สูง', sig: tr.join(), diff: 4 }),
    cyNum('per', { q: 'จากรูป ฐานของปริซึมยาวรอบรูปกี่เซนติเมตร', fig: cyPrism(cyRT(t[1], t[0]), 7, { lab: [{ e: [0, 1], t: `${t[1]} ซม.` }, { e: [2, 0], t: `${t[0]} ซม.` }, { e: [1, 2], t: `${t[2]} ซม.` }], hl: 'base', ra: 0 }), a: t[0] + t[1] + t[2], unit: 'ซม.', hint: 'รวมความยาวทุกด้านของฐาน', sig: 'p' + t.join(), diff: 3 }),
    cyNum('hex', { q: `รูปหกเหลี่ยมด้านเท่ายาวด้านละ ${hx[0]} ซม. ยาวรอบรูปกี่เซนติเมตร`, a: 6 * hx[0], unit: 'ซม.', hint: '6 ด้านยาวเท่ากัน', sig: 'h' + hx[0], diff: 2 }),
    cyNum('rtP', { q: `ฐานเป็นรูปสามเหลี่ยมมุมฉากมีด้านประกอบมุมฉาก ${t[0]} และ ${t[1]} ซม. ฐานยาวรอบรูปกี่เซนติเมตร`, a: t[0] + t[1] + t[2], unit: 'ซม.', hint: 'หาด้านตรงข้ามมุมฉากด้วยทฤษฎีบทพีทาโกรัสก่อน', sig: 'q' + t.join(), diff: 7 }),
    cyOpt('which', { q: 'ข้อใดเป็นสูตรพื้นที่รูปสามเหลี่ยม', opts: ['½ × ฐาน × สูง', 'ฐาน × สูง', '2 × (ฐาน + สูง)'], right: '½ × ฐาน × สูง', hint: 'สามเหลี่ยมเป็นครึ่งหนึ่งของสี่เหลี่ยมด้านขนาน', sig: 'w', diff: 2 })
  ]; };

/* ⑤ รูปคลี่ */
const cyG5 = () => { const n = cyP([3, 4, 5, 6]), n2 = cyP([3, 4, 5].filter(x => x !== n));
  const ok = s9netSVG(s9netPrism(n), { W: 400, H: 280 }), pyr = s9netSVG(s9netPyr(n), { W: 400, H: 280 });
  return [
    cyOpt('which', { q: `รูปคลี่นี้พับแล้วได้รูปเรขาคณิตสามมิติใด`, fig: ok, opts: [`ปริซึม${CY_TH[n]}`, `พีระมิดฐาน${CY_TH[n]}`, `ปริซึม${CY_TH[n === 6 ? 5 : n + 1]}`], right: `ปริซึม${CY_TH[n]}`, hint: 'นับรูปที่เป็นฐาน (2 รูป) และหน้าข้าง', sig: n, diff: 2 }),
    cyOpt('pyr', { q: 'รูปคลี่นี้พับแล้วได้รูปเรขาคณิตสามมิติใด', fig: pyr, opts: [`พีระมิดฐาน${CY_TH[n]}`, `ปริซึม${CY_TH[n]}`, 'ทรงกระบอก'], right: `พีระมิดฐาน${CY_TH[n]}`, hint: 'หน้าข้างเป็นรูปสามเหลี่ยม ฐานมีรูปเดียว', sig: 'p' + n, diff: 3 }),
    cyNum('cnt', { q: 'รูปคลี่ของปริซึมนี้มีรูปสี่เหลี่ยม (หน้าข้าง) กี่รูป', fig: s9netSVG(s9netPrism(n2), { W: 400, H: 280 }), a: n2, hint: 'หน้าข้างเท่ากับจำนวนด้านของฐาน', sig: 'c' + n2, diff: 2 }),
    cyOpt('cyl', { q: 'รูปคลี่นี้พับแล้วได้รูปใด', fig: S9_CYLNET, opts: ['ทรงกระบอก', 'กรวย', 'ปริซึมสี่เหลี่ยม'], right: 'ทรงกระบอก', hint: 'วงกลม 2 วงกับสี่เหลี่ยมผืนผ้า', sig: 'cy', diff: 2 }),
    cyOpt('tri', { q: 'จากรูปคลี่ หน้าสีชมพูคือส่วนใดของปริซึม', fig: cyNet(cyRT(4, 3), 6).svg, opts: ['ฐาน', 'หน้าข้าง', 'สัน'], right: 'ฐาน', hint: 'ฐานมี 2 รูปเท่ากันทุกประการ', sig: 't', diff: 3 }),
    cyNum('faces', { q: `รูปคลี่ของปริซึม${CY_TH[n]}มีรูปทั้งหมดกี่รูป`, a: n + 2, hint: 'หน้าข้าง + ฐาน 2 รูป', sig: 'f' + n, diff: 3 }),
    cyTF('รูปคลี่ของปริซึมสามเหลี่ยมมีรูปสามเหลี่ยม 2 รูป และรูปสี่เหลี่ยม 3 รูป', true, 'ฐาน 2 + หน้าข้าง 3', 3),
    cyTF('รูปคลี่ของลูกบาศก์มีรูปสี่เหลี่ยมจัตุรัส 4 รูป', false, 'ลูกบาศก์มี 6 หน้า', 2),
    cyOpt('len', { q: 'จากรูปคลี่ ความยาวรวมของแถบหน้าข้าง (สีเขียว) เท่ากับอะไรของฐาน', fig: cyNet(cyRect(4, 2), 5, { lab: { sides: ['4', '2', '4', '2'], h: '5' } }).svg, opts: ['ความยาวรอบรูปของฐาน', 'พื้นที่ฐาน', 'ความสูงของปริซึม'], right: 'ความยาวรอบรูปของฐาน', hint: '4 + 2 + 4 + 2 = ความยาวรอบฐาน', sig: 'l', diff: 5 })
  ]; };

/* ⑥ พื้นที่ผิวด้านข้าง */
const cyG6 = () => { const u = cyU(), t = cyP([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), h = cyR(5, 12), w = cyR(3, 8), l = cyR(w + 1, 12), hh = cyR(4, 10), s6 = cyP([2, 3, 4, 5]), h6 = cyP([10, 12, 15, 20]), sq = cyR(3, 9), hs = cyR(5, 12);
  return [
    cyNum('rect', { q: `ปริซึมสี่เหลี่ยมมุมฉาก ฐานกว้าง ${w} ยาว ${l} ${u} สูง ${hh} ${u} มีพื้นที่ผิวด้านข้างเท่าใด`, fig: cyPrism(cyRect(l, hh), w, { lab: [{ e: [0, 1], t: `${l}` }, { e: [1, 2], t: `${hh}`, side: 'right' }, { r: 2, t: `${w}` }], kd: .75 }), a: 2 * (w + l) * hh, unit: cyU2(u), hint: 'ความยาวรอบฐาน × ความสูง', sig: [w, l, hh].join(), diff: 3 }),
    cyNum('tri', { q: `ปริซึมสามเหลี่ยม ฐานมีด้านยาว ${t.join(', ')} ซม. ปริซึมยาว ${h} ซม. มีพื้นที่ผิวด้านข้างกี่ตารางเซนติเมตร`, fig: cyPrism(cyRT(t[1], t[0]), h, { lab: [{ e: [0, 1], t: `${t[1]}` }, { e: [2, 0], t: `${t[0]}` }, { e: [1, 2], t: `${t[2]}` }, { r: 1, t: `${h}` }], ra: 0 }), a: (t[0] + t[1] + t[2]) * h, unit: 'ตร.ซม.', hint: `(${t.join(' + ')}) × ${h}`, sig: t.join() + h, diff: 4 }),
    cyNum('hex', { story: `เสาตันฐานเป็นรูปหกเหลี่ยมด้านเท่า ยาวด้านละ ${s6} เมตร เสาสูง ${h6} เมตร`, q: 'ทาสีรอบเสา (ไม่ทาฐาน) ต้องทาพื้นที่กี่ตารางเมตร', a: 6 * s6 * h6, unit: 'ตร.ม.', hint: 'รอบฐาน = 6 × ด้าน แล้วคูณความสูง', sig: s6 + ',' + h6, diff: 5 }),
    cyNum('cube', { q: `ลูกบาศก์ยาวด้านละ ${sq} ซม. มีพื้นที่ผิวด้านข้าง (4 หน้า) กี่ตารางเซนติเมตร`, a: 4 * sq * sq, unit: 'ตร.ซม.', hint: '4 หน้า หน้าละ ด้าน × ด้าน', sig: sq, diff: 3 }),
    cyNum('net', { q: 'จากรูปคลี่ หน้าข้าง (สีเขียว) มีพื้นที่รวมกี่ตารางเซนติเมตร', fig: cyNet(cyRect(5, 3), hs, { lab: { sides: ['5', '3', '5', '3'], h: `${hs}` } }).svg, a: 16 * hs, unit: 'ตร.ซม.', hint: `(5 + 3 + 5 + 3) × ${hs}`, sig: 'n' + hs, diff: 4 }),
    cyOpt('f', { q: 'พื้นที่ผิวด้านข้างของปริซึมหาได้จากข้อใด', opts: ['ความยาวรอบฐาน × ความสูง', 'พื้นที่ฐาน × ความสูง', '2 × พื้นที่ฐาน'], right: 'ความยาวรอบฐาน × ความสูง', hint: 'คลี่หน้าข้างได้สี่เหลี่ยมผืนผ้ายาวเท่ารอบฐาน', sig: 'f', diff: 2 }),
    cyTF('พื้นที่ผิวด้านข้างของปริซึมรวมพื้นที่ฐานทั้งสองด้วย', false, 'พื้นที่ผิวด้านข้างนับเฉพาะหน้าข้าง', 3),
    cyNum('tent', { story: 'เต็นท์รูปปริซึมสามเหลี่ยม ด้านทั้งสองของหลังคายาวด้านละ 2.5 เมตร เต็นท์ยาว 4 เมตร', q: 'ผ้าใบหลังคา (2 ด้านเอียง) ใช้กี่ตารางเมตร', a: 20, unit: 'ตร.ม.', hint: '2 × (2.5 × 4)', sig: 'tent', diff: 6 }),
    cyNum('pent', { q: `ปริซึมห้าเหลี่ยมด้านเท่า ยาวด้านละ ${s6 + 1} ซม. สูง ${h} ซม. มีพื้นที่ผิวด้านข้างกี่ตารางเซนติเมตร`, fig: cyPrism(cyPent(s6 + 1), h, { lab: [{ e: [0, 1], t: `${s6 + 1}` }, { r: 1, t: `${h}` }], kd: .85 }), a: 5 * (s6 + 1) * h, unit: 'ตร.ซม.', hint: 'รอบฐาน = 5 × ด้าน', sig: 'p' + s6 + h, diff: 5 })
  ]; };

/* ⑦ พื้นที่ผิวทั้งหมดของปริซึม */
const cyG7 = () => { const u = cyU(), sq = cyR(3, 9), w = cyR(2, 6), l = cyR(w + 1, 10), hh = cyR(3, 8), t = cyP([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), h = cyR(5, 12), tr = cyP([[8, 4, 3, 5], [10, 4, 4, 5], [12, 6, 4, 5]]) /* bottom, top, h, slant (isosceles) */, L = cyR(6, 12);
  return [
    cyNum('cube', { q: `ลูกบาศก์ยาวด้านละ ${sq} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร`, fig: cyCubes(1, 1, 1, { labels: [[[0, 0, 1], [1, 0, 1], `${sq} ซม.`, 'down']] }), a: 6 * sq * sq, unit: 'ตร.ซม.', hint: '6 หน้า หน้าละ ด้าน × ด้าน', sig: sq, diff: 2 }),
    cyNum('box', { q: `กล่องกว้าง ${w} ยาว ${l} สูง ${hh} ${u} มีพื้นที่ผิวทั้งหมดเท่าใด`, fig: cyPrism(cyRect(l, hh), w, { lab: [{ e: [0, 1], t: `${l}` }, { e: [1, 2], t: `${hh}`, side: 'right' }, { r: 2, t: `${w}` }], kd: .75 }), a: 2 * (w * l + w * hh + l * hh), unit: cyU2(u), hint: 'ฐาน 2 หน้า + หน้าข้าง (รอบฐาน × สูง)', sig: [w, l, hh].join(), diff: 4 }),
    cyNum('tri', { q: 'จากรูป ปริซึมสามเหลี่ยมมีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร', fig: cyPrism(cyRT(t[1], t[0]), h, { lab: [{ e: [0, 1], t: `${t[1]}` }, { e: [2, 0], t: `${t[0]}` }, { e: [1, 2], t: `${t[2]}` }, { r: 1, t: `${h}` }], ra: 0 }), a: t[0] * t[1] + (t[0] + t[1] + t[2]) * h, unit: 'ตร.ซม.', hint: `ฐาน 2 รูป = 2 × ½ × ${t[0]} × ${t[1]} · หน้าข้าง = (${t.join(' + ')}) × ${h}`, sig: t.join() + h, diff: 5 }),
    cyNum('net', { q: 'จากรูปคลี่ ปริซึมนี้มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร', fig: cyNet(cyRect(4, 3), 6, { lab: { sides: ['4', '3', '4', '3'], h: '6' } }).svg, a: 2 * 12 + 14 * 6, unit: 'ตร.ซม.', hint: 'ฐาน 2 รูป (4 × 3) + หน้าข้าง (4 + 3 + 4 + 3) × 6', sig: 'n', diff: 5 }),
    cyNum('trap', { q: `ปริซึมฐานรูปสี่เหลี่ยมคางหมูหน้าจั่ว ด้านคู่ขนาน ${tr[0]} และ ${tr[1]} ซม. สูง ${tr[2]} ซม. ด้านเอียงยาว ${tr[3]} ซม. ปริซึมยาว ${L} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร`, fig: cyPrism(cyTrap(tr[0], tr[1], tr[2]), L, { lab: [{ e: [0, 1], t: `${tr[0]}` }, { e: [2, 3], t: `${tr[1]}` }, { e: [1, 2], t: `${tr[3]}` }, { r: 1, t: `${L}` }] }), a: (tr[0] + tr[1]) * tr[2] + (tr[0] + tr[1] + 2 * tr[3]) * L, unit: 'ตร.ซม.', hint: 'ฐาน 2 รูป + รอบฐาน × ความยาว', sig: tr.join() + L, diff: 7 }),
    cyOpt('f', { q: 'พื้นที่ผิวทั้งหมดของปริซึมเท่ากับข้อใด', opts: ['2 × พื้นที่ฐาน + พื้นที่ผิวด้านข้าง', 'พื้นที่ฐาน × ความสูง', 'พื้นที่ฐาน + พื้นที่ผิวด้านข้าง'], right: '2 × พื้นที่ฐาน + พื้นที่ผิวด้านข้าง', hint: 'ปริซึมมีฐาน 2 ฐาน', sig: 'f', diff: 2 }),
    cyOpt('mist', { q: `นักเรียนคนหนึ่งหาพื้นที่ผิวทั้งหมดของกล่องกว้าง ${w} ยาว ${l} สูง ${hh} ซม. ได้ ${w * l + (w + l) * 2 * hh} ตร.ซม. ผิดเพราะอะไร`, opts: ['นับฐานเพียง 1 ฐาน', 'ลืมนับหน้าข้าง', 'ใช้สูตรปริมาตร'], right: 'นับฐานเพียง 1 ฐาน', hint: 'กล่องปิดมีฐานบนและฐานล่าง', sig: 'm' + w + l + hh, diff: 6 }),
    cyTF(`กล่องลูกบาศก์ยาวด้านละ ${sq} ซม. มีพื้นที่ผิวทั้งหมด ${sq ** 3} ตร.ซม.`, false, `${sq ** 3} คือปริมาตร พื้นที่ผิว = 6 × ${sq}²`, 4)
  ]; };

/* ⑧ หาค่าที่ไม่ทราบจากพื้นที่ผิว */
const cyG8 = () => { const s = cyR(2, 9), w = cyR(2, 6), l = cyR(w + 1, 10), hh = cyR(3, 9), t = cyP([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), h = cyR(4, 12), x = cyR(2, 6), pr = cyR(4, 9), ph = cyR(3, 10);
  return [
    cyNum('cube', { q: `ลูกบาศก์มีพื้นที่ผิวทั้งหมด ${6 * s * s} ตารางนิ้ว ยาวด้านละกี่นิ้ว`, a: s, unit: 'นิ้ว', hint: 'พื้นที่ 1 หน้า = พื้นที่ผิว ÷ 6 แล้วถอดรากที่สอง', sig: s, diff: 3 }),
    cyNum('lsaH', { q: `ปริซึมสี่เหลี่ยมมุมฉาก ฐานกว้าง ${w} ยาว ${l} ซม. มีพื้นที่ผิวด้านข้าง ${2 * (w + l) * hh} ตร.ซม. สูงกี่เซนติเมตร`, a: hh, unit: 'ซม.', hint: 'ความสูง = พื้นที่ผิวด้านข้าง ÷ ความยาวรอบฐาน', sig: [w, l, hh].join(), diff: 4 }),
    cyNum('tsaH', { q: `กล่องฐานกว้าง ${w} ยาว ${l} ซม. มีพื้นที่ผิวทั้งหมด ${2 * (w * l + w * hh + l * hh)} ตร.ซม. กล่องสูงกี่เซนติเมตร`, a: hh, unit: 'ซม.', hint: `ลบพื้นที่ฐาน 2 × ${w * l} ออกก่อน แล้วหารด้วยรอบฐาน ${2 * (w + l)}`, sig: 't' + [w, l, hh].join(), diff: 6 }),
    cyNum('triH', { q: `ปริซึมสามเหลี่ยม ฐานมีด้าน ${t.join(', ')} ซม. มีพื้นที่ผิวด้านข้าง ${(t[0] + t[1] + t[2]) * h} ตร.ซม. ปริซึมยาวกี่เซนติเมตร`, a: h, unit: 'ซม.', hint: 'หารด้วยความยาวรอบฐาน', sig: t.join() + h, diff: 5 }),
    cyNum('x', { q: `ลูกบาศก์ยาวด้านละ x ซม. มีพื้นที่ผิวทั้งหมด ${6 * x * x} ตร.ซม. หาค่า x`, a: x, unit: 'ซม.', hint: '6x² = พื้นที่ผิว', sig: 'x' + x, diff: 5 }),
    cyNum('paper', { story: `ห่อกล่องของขวัญกว้าง ${w} ยาว ${l} สูง ${hh} ซม. ด้วยกระดาษพอดีทุกหน้า`, q: 'ต้องใช้กระดาษอย่างน้อยกี่ตารางเซนติเมตร', a: 2 * (w * l + w * hh + l * hh), unit: 'ตร.ซม.', hint: 'คือพื้นที่ผิวทั้งหมดของกล่อง', sig: 'p' + [w, l, hh].join(), diff: 4 }),
    cyNum('paint', { story: `ทาสีผนังด้านนอกรอบห้องเก็บของทรงสี่เหลี่ยมมุมฉาก กว้าง ${pr} ม. ยาว ${pr + 2} ม. สูง ${ph} ม. (ไม่ทาหลังคาและพื้น) ทาสี 1 ลิตรได้ 10 ตร.ม.`, q: 'ต้องใช้สีกี่ลิตร', a: (2 * (2 * pr + 2) * ph) / 10, unit: 'ลิตร', hint: 'พื้นที่ผิวด้านข้าง ÷ 10', sig: pr + ',' + ph, diff: 7 }),
    cyOpt('back', { q: 'รู้พื้นที่ผิวด้านข้างและความยาวรอบฐาน จะหาความสูงอย่างไร', opts: ['พื้นที่ผิวด้านข้าง ÷ ความยาวรอบฐาน', 'พื้นที่ผิวด้านข้าง × ความยาวรอบฐาน', 'พื้นที่ผิวด้านข้าง − ความยาวรอบฐาน'], right: 'พื้นที่ผิวด้านข้าง ÷ ความยาวรอบฐาน', hint: 'ย้อนกลับจาก รอบฐาน × สูง', sig: 'b', diff: 3 })
  ]; };

/* ⑨ ความหมายของปริมาตร */
const cyG9 = () => { const l = cyR(2, 5), w = cyR(2, 3), hh = cyR(1, 3), l2 = cyR(2, 4), w2 = cyR(2, 3), h2 = cyR(2, 4);
  return [
    cyNum('count', { q: 'กล่องนี้ประกอบด้วยลูกบาศก์ 1 ลูกบาศก์หน่วยกี่ลูก', fig: cyCubes(l, w, hh), a: l * w * hh, hint: 'ชั้นละ ยาว × กว้าง แล้วคูณจำนวนชั้น', sig: [l, w, hh].join(), diff: 2 }),
    cyNum('layer', { q: `กล่องวางลูกบาศก์ได้ชั้นละ ${l2 * w2} ลูก ซ้อนได้ ${h2} ชั้น บรรจุได้ทั้งหมดกี่ลูก`, a: l2 * w2 * h2, hint: 'ชั้นละ × จำนวนชั้น', sig: 'l' + [l2, w2, h2].join(), diff: 2 }),
    cyOpt('meaning', { q: 'ปริมาตรของรูปเรขาคณิตสามมิติหมายถึงอะไร', opts: ['ขนาดของที่ว่างภายในรูป', 'พื้นที่ผิวด้านนอกของรูป', 'ความยาวรอบฐาน'], right: 'ขนาดของที่ว่างภายในรูป', hint: 'ปริมาตรบอกว่าบรรจุได้มากเท่าใด', sig: 'm', diff: 1 }),
    cyOpt('unit', { q: 'ปริมาตรใช้หน่วยใด', opts: ['ลูกบาศก์เซนติเมตร', 'ตารางเซนติเมตร', 'เซนติเมตร'], right: 'ลูกบาศก์เซนติเมตร', hint: 'ปริมาตรนับเป็นจำนวนลูกบาศก์หน่วย', sig: 'u', diff: 1 }),
    cyOpt('sa', { q: 'สถานการณ์ใดต้องหาปริมาตร', opts: ['เติมน้ำให้เต็มถัง', 'ทาสีรอบถัง', 'ติดฉลากรอบกระป๋อง'], right: 'เติมน้ำให้เต็มถัง', hint: 'ปริมาตร = สิ่งที่อยู่ข้างใน · พื้นที่ผิว = ด้านนอก', sig: 'sa', diff: 2 }),
    cyOpt('sa2', { q: 'สถานการณ์ใดต้องหาพื้นที่ผิว', opts: ['ห่อกล่องด้วยกระดาษ', 'เทข้าวสารใส่กล่องให้เต็ม', 'เทคอนกรีตลงแบบหล่อ'], right: 'ห่อกล่องด้วยกระดาษ', hint: 'กระดาษห่ออยู่ด้านนอก', sig: 'sa2', diff: 3 }),
    cyNum('baseH', { q: `กล่องนี้มีพื้นที่ฐาน ${l * w} ตารางหน่วย สูง ${hh + 1} หน่วย มีปริมาตรกี่ลูกบาศก์หน่วย`, fig: cyCubes(l, w, hh + 1), a: l * w * (hh + 1), hint: 'ปริมาตร = พื้นที่ฐาน × ความสูง', sig: 'b' + [l, w, hh].join(), diff: 3 }),
    cyTF('ถ้าความสูงของกล่องเพิ่มเป็น 2 เท่า (ฐานเท่าเดิม) ปริมาตรเพิ่มเป็น 2 เท่า', true, 'ปริมาตร = พื้นที่ฐาน × ความสูง', 5),
    cyTF('กล่องสองใบที่มีปริมาตรเท่ากัน ต้องมีพื้นที่ผิวเท่ากันเสมอ', false, 'เช่น 1×1×8 กับ 2×2×2 ปริมาตร 8 เท่ากัน แต่พื้นที่ผิว 34 กับ 24', 7)
  ]; };

/* ⑩ ปริมาตรของปริซึม */
const cyG10 = () => { const u = cyU(), w = cyR(2, 8), l = cyR(3, 12), hh = cyR(2, 9), t = cyP([[3, 4], [6, 8], [5, 12], [4, 6], [6, 10]]), h = cyR(5, 15), tr = cyP([[8, 4, 3], [10, 6, 4], [12, 8, 5], [9, 5, 4]]), L = cyR(5, 12), ba = cyP([24, 30, 36, 42, 50]), bh = cyR(4, 12), lt = cyP([[10, 10, 10], [20, 10, 5], [25, 8, 5], [40, 25, 10]]);
  return [
    cyNum('box', { q: `ทรงสี่เหลี่ยมมุมฉากกว้าง ${w} ยาว ${l} สูง ${hh} ${u} มีปริมาตรเท่าใด`, fig: cyPrism(cyRect(l, hh), w, { lab: [{ e: [0, 1], t: `${l}` }, { e: [1, 2], t: `${hh}`, side: 'right' }, { r: 2, t: `${w}` }], kd: .75 }), a: w * l * hh, unit: cyU3(u), hint: 'กว้าง × ยาว × สูง', sig: [w, l, hh].join(), diff: 1 }),
    cyNum('tri', { q: 'จากรูป ปริซึมสามเหลี่ยมมีปริมาตรกี่ลูกบาศก์เซนติเมตร', fig: cyPrism(cyRT(t[1], t[0]), h, { lab: [{ e: [0, 1], t: `${t[1]}` }, { e: [2, 0], t: `${t[0]}` }, { r: 1, t: `${h}` }], ra: 0 }), a: t[0] * t[1] / 2 * h, unit: 'ลบ.ซม.', hint: 'พื้นที่ฐาน (½ × ฐาน × สูงของสามเหลี่ยม) × ความยาวปริซึม', sig: t.join() + h, diff: 3 }),
    cyNum('base', { q: `ปริซึมมีพื้นที่ฐาน ${ba} ตร.ซม. สูง ${bh} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร`, a: ba * bh, unit: 'ลบ.ซม.', hint: 'พื้นที่ฐาน × ความสูง', sig: ba + ',' + bh, diff: 2 }),
    cyNum('trap', { q: 'จากรูป ปริซึมฐานสี่เหลี่ยมคางหมูมีปริมาตรกี่ลูกบาศก์เซนติเมตร', fig: cyPrism(cyRTrap(tr[0], tr[1], tr[2]), L, { lab: [{ e: [0, 1], t: `${tr[0]}` }, { e: [2, 3], t: `${tr[1]}` }, { e: [3, 0], t: `${tr[2]}` }, { r: 1, t: `${L}` }], ra: 0 }), a: (tr[0] + tr[1]) * tr[2] / 2 * L, unit: 'ลบ.ซม.', hint: 'พื้นที่คางหมู = ½ × (ผลบวกด้านคู่ขนาน) × สูง', sig: tr.join() + L, diff: 5 }),
    cyNum('liter', { q: `ตู้ปลากว้าง ${lt[1]} ซม. ยาว ${lt[0]} ซม. สูง ${lt[2]} ซม. จุน้ำได้กี่ลิตร (1 ลิตร = 1,000 ลบ.ซม.)`, a: lt[0] * lt[1] * lt[2] / 1000, unit: 'ลิตร', hint: 'หาปริมาตรเป็น ลบ.ซม. แล้วหารด้วย 1,000', sig: lt.join(), diff: 6 }),
    cyOpt('f', { q: 'ปริมาตรของปริซึมใด ๆ หาได้จากข้อใด', opts: ['พื้นที่ฐาน × ความสูง', 'ความยาวรอบฐาน × ความสูง', '½ × พื้นที่ฐาน × ความสูง'], right: 'พื้นที่ฐาน × ความสูง', hint: 'เติมลูกบาศก์ทีละชั้น ชั้นละเท่าพื้นที่ฐาน', sig: 'f', diff: 2 }),
    cyOpt('mist', { q: `หาปริมาตรปริซึมสามเหลี่ยมมุมฉาก ฐานมีด้านประกอบมุมฉาก ${t[0]} และ ${t[1]} ซม. ยาว ${h} ซม. ได้ ${t[0] * t[1] * h} ลบ.ซม. ผิดเพราะอะไร`, opts: ['ลืมคูณ ½ ตอนหาพื้นที่ฐาน', 'ใช้ความยาวรอบฐาน', 'ลืมคูณความยาว'], right: 'ลืมคูณ ½ ตอนหาพื้นที่ฐาน', hint: 'ฐานเป็นสามเหลี่ยม', sig: 'm' + t.join() + h, diff: 6 }),
    cyNum('hex', { story: 'แท่งดินสอเป็นปริซึมหกเหลี่ยม พื้นที่หน้าตัดประมาณ 0.5 ตร.ซม. ยาว 18 ซม.', q: 'แท่งดินสอมีปริมาตรประมาณกี่ลูกบาศก์เซนติเมตร', a: 9, unit: 'ลบ.ซม.', hint: 'พื้นที่หน้าตัด × ความยาว', sig: 'hx', diff: 4 })
  ]; };

/* ⑪ หาค่าที่ไม่ทราบจากปริมาตร */
const cyG11 = () => { const w = cyR(2, 8), l = cyR(3, 12), hh = cyR(2, 9), t = cyP([[3, 4], [6, 8], [4, 6], [6, 10]]), h = cyR(5, 15), s = cyR(2, 9), a = cyR(2, 6), b = cyR(3, 8), x = cyR(2, 7), ba = cyP([12, 15, 20, 24, 30]);
  return [
    cyNum('h', { q: `กล่องฐานกว้าง ${w} ยาว ${l} ซม. มีปริมาตร ${w * l * hh} ลบ.ซม. สูงกี่เซนติเมตร`, a: hh, unit: 'ซม.', hint: 'ความสูง = ปริมาตร ÷ พื้นที่ฐาน', sig: [w, l, hh].join(), diff: 2 }),
    cyNum('ba', { q: `ปริซึมสูง ${h} ซม. มีปริมาตร ${ba * h} ลบ.ซม. พื้นที่ฐานกี่ตารางเซนติเมตร`, a: ba, unit: 'ตร.ซม.', hint: 'พื้นที่ฐาน = ปริมาตร ÷ ความสูง', sig: ba + ',' + h, diff: 3 }),
    cyNum('cube', { q: `ลูกบาศก์มีปริมาตร ${s ** 3} ลบ.ซม. ยาวด้านละกี่เซนติเมตร`, a: s, unit: 'ซม.', hint: 'ด้าน = ∛ปริมาตร', sig: s, diff: 3 }),
    cyNum('triL', { q: `ปริซึมสามเหลี่ยมมุมฉาก ฐานมีด้านประกอบมุมฉาก ${t[0]} และ ${t[1]} ซม. มีปริมาตร ${t[0] * t[1] / 2 * h} ลบ.ซม. ปริซึมยาวกี่เซนติเมตร`, a: h, unit: 'ซม.', hint: `พื้นที่ฐาน = ½ × ${t[0]} × ${t[1]} แล้วนำไปหาร`, sig: t.join() + h, diff: 5 }),
    cyNum('side', { q: `กล่องสูง ${a} ซม. กว้าง ${b} ซม. มีปริมาตร ${a * b * x} ลบ.ซม. ยาวกี่เซนติเมตร`, a: x, unit: 'ซม.', hint: 'ยาว = ปริมาตร ÷ (กว้าง × สูง)', sig: [a, b, x].join(), diff: 4 }),
    cyNum('x', { q: `ปริซึมฐานสี่เหลี่ยมจัตุรัสยาวด้านละ x ซม. สูง ${h} ซม. มีปริมาตร ${x * x * h} ลบ.ซม. หาค่า x`, a: x, unit: 'ซม.', hint: `x² × ${h} = ปริมาตร`, sig: 'x' + x + h, diff: 6 }),
    cyNum('box1L', { story: 'กล่องน้ำผลไม้ทรงสี่เหลี่ยมมุมฉากจุ 1 ลิตร (1,000 ลบ.ซม.) ฐานยาว 10 ซม. กว้าง 6.25 ซม.', q: 'กล่องสูงกี่เซนติเมตร', a: 16, unit: 'ซม.', hint: '1,000 ÷ (10 × 6.25)', sig: 'jb', diff: 7 }),
    cyNum('water', { story: `ตู้ปลาฐานกว้าง 30 ซม. ยาว 50 ซม. ใส่ก้อนหินลงไป น้ำสูงขึ้น ${x} ซม.`, q: 'ก้อนหินมีปริมาตรกี่ลูกบาศก์เซนติเมตร', a: 1500 * x, unit: 'ลบ.ซม.', hint: 'ปริมาตรหิน = ปริมาตรน้ำที่สูงขึ้น = ฐาน × ระดับที่เพิ่ม', sig: 'w' + x, diff: 7 })
  ]; };

/* ⑫ พื้นที่ผิวด้านข้างของทรงกระบอก */
const CY_R = [7, 14, 21, 3.5, 10.5];
const cyG12 = () => { const r = cyP([7, 14, 21]), h = cyR(4, 15), r2 = cyP(CY_R.filter(x => x !== r)), h2 = cyR(5, 20), d = cyP([14, 28, 42]), lab = cyP([[7, 10], [14, 12], [3.5, 8]]);
  return [
    cyNum('circ', { q: `วงกลมรัศมี ${r} ซม. มีเส้นรอบวงยาวกี่เซนติเมตร ${CY_PI}`, a: 2 * 22 / 7 * r, unit: 'ซม.', hint: 'เส้นรอบวง = 2πr', sig: r, diff: 1 }),
    cyNum('circD', { q: `วงกลมเส้นผ่านศูนย์กลาง ${d} ซม. มีเส้นรอบวงยาวกี่เซนติเมตร ${CY_PI}`, a: 22 / 7 * d, unit: 'ซม.', hint: 'เส้นรอบวง = πd', sig: 'd' + d, diff: 2 }),
    cyOpt('rect', { q: 'คลี่ผิวข้างของทรงกระบอกออกเป็นรูปสี่เหลี่ยมผืนผ้า ด้านยาวของรูปสี่เหลี่ยมเท่ากับข้อใด', opts: ['เส้นรอบวงของฐาน', 'รัศมีของฐาน', 'ความสูง'], right: 'เส้นรอบวงของฐาน', hint: 'ผิวข้างพันรอบฐานพอดี 1 รอบ', sig: 'r', diff: 2 }),
    cyNum('lsa', { q: `จากรูป ทรงกระบอกมีพื้นที่ผิวด้านข้างกี่ตารางเซนติเมตร ${CY_PI}`, fig: cyCyl(r, h * 1, { r: `${r} ซม.`, h: `${h} ซม.` }), a: 2 * 22 / 7 * r * h, unit: 'ตร.ซม.', hint: 'พื้นที่ผิวด้านข้าง = 2πrh', sig: r + ',' + h, diff: 3 }),
    cyNum('lsaD', { q: `ทรงกระบอกมีเส้นผ่านศูนย์กลาง ${2 * r2} ซม. สูง ${h2} ซม. มีพื้นที่ผิวด้านข้างกี่ตารางเซนติเมตร ${CY_PI}`, a: Math.round(22 / 7 * 2 * r2 * h2 * 100) / 100, unit: 'ตร.ซม.', hint: 'ใช้รัศมี = ครึ่งหนึ่งของเส้นผ่านศูนย์กลาง', sig: 'd' + r2 + h2, diff: 5 }),
    cyNum('label', { story: `กระป๋องทรงกระบอกรัศมี ${lab[0]} ซม. สูง ${lab[1]} ซม. ติดฉลากรอบกระป๋องพอดี`, q: `ฉลากมีพื้นที่กี่ตารางเซนติเมตร ${CY_PI}`, a: Math.round(2 * 22 / 7 * lab[0] * lab[1] * 100) / 100, unit: 'ตร.ซม.', hint: 'ฉลาก = ผิวข้าง = 2πrh', sig: 'l' + lab.join(), diff: 4 }),
    cyNum('netW', { q: `จากรูปคลี่ของผิวข้าง ความยาวของรูปสี่เหลี่ยมผืนผ้าเท่ากับกี่เซนติเมตร ${CY_PI}`, fig: cyCylNet(r, h, { r: `${r} ซม.`, h: `${h} ซม.`, w: '?' }), a: 2 * 22 / 7 * r, unit: 'ซม.', hint: 'เท่ากับเส้นรอบวงของฐาน', sig: 'n' + r + h, diff: 4 }),
    cyTF('ถ้ารัศมีเท่าเดิม ความสูงเพิ่มเป็น 2 เท่า พื้นที่ผิวด้านข้างเพิ่มเป็น 2 เท่า', true, '2πrh เพิ่มตาม h', 5),
    cyOpt('mist', { q: `หาพื้นที่ผิวด้านข้างของทรงกระบอกรัศมี 7 ซม. สูง 10 ซม. ได้ 1,540 ตร.ซม. ผิดเพราะอะไร`, opts: ['ใช้ πr²h ซึ่งเป็นสูตรปริมาตร', 'ลืมคูณ 2', 'ใช้เส้นผ่านศูนย์กลางแทนรัศมี'], right: 'ใช้ πr²h ซึ่งเป็นสูตรปริมาตร', hint: '22/7 × 7 × 7 × 10 = 1,540', sig: 'm', diff: 6 })
  ]; };

/* ⑬ พื้นที่ผิวทั้งหมดของทรงกระบอก */
const cyG13 = () => { const r = cyP([7, 14]), h = cyR(5, 20), r2 = cyP([7, 14, 21]), h2 = cyR(10, 30), r3 = cyP([3.5, 7]), h3 = cyR(4, 12);
  const tsa = (r0, h0) => 2 * 22 / 7 * r0 * r0 + 2 * 22 / 7 * r0 * h0;
  return [
    cyNum('base', { q: `ฐานวงกลมรัศมี ${r} ซม. มีพื้นที่กี่ตารางเซนติเมตร ${CY_PI}`, a: 22 / 7 * r * r, unit: 'ตร.ซม.', hint: 'พื้นที่วงกลม = πr²', sig: r, diff: 1 }),
    cyNum('tsa', { q: `จากรูป ทรงกระบอกมีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${CY_PI}`, fig: cyCyl(r, h, { r: `${r} ซม.`, h: `${h} ซม.` }), a: tsa(r, h), unit: 'ตร.ซม.', hint: 'ฐาน 2 วง (2πr²) + ผิวข้าง (2πrh)', sig: r + ',' + h, diff: 4 }),
    cyNum('tsaD', { q: `ทรงกระบอกเส้นผ่านศูนย์กลาง ${2 * r2} ซม. สูง ${h2} ซม. มีพื้นที่ผิวทั้งหมดกี่ตารางเซนติเมตร ${CY_PI}`, fig: cyCyl(r2, h2, { d: `${2 * r2} ซม.`, h: `${h2} ซม.` }), a: tsa(r2, h2), unit: 'ตร.ซม.', hint: 'ใช้รัศมี = ครึ่งหนึ่งของเส้นผ่านศูนย์กลาง', sig: 'd' + r2 + h2, diff: 5 }),
    cyNum('open', { story: `ถังน้ำทรงกระบอกไม่มีฝา รัศมี ${r3} ม. สูง ${h3} ม.`, q: `ทาสีด้านนอกทั้งผิวข้างและก้นถัง ต้องทาพื้นที่กี่ตารางเมตร ${CY_PI}`, a: Math.round((22 / 7 * r3 * r3 + 2 * 22 / 7 * r3 * h3) * 100) / 100, unit: 'ตร.ม.', hint: 'ไม่มีฝา: ฐาน 1 วง + ผิวข้าง', sig: 'o' + r3 + h3, diff: 6 }),
    cyOpt('f', { q: 'พื้นที่ผิวทั้งหมดของทรงกระบอกคือข้อใด', opts: ['2πr² + 2πrh', 'πr²h', 'πr² + πrh'], right: '2πr² + 2πrh', hint: 'ฐาน 2 วง + ผิวข้าง', sig: 'f', diff: 2 }),
    cyOpt('dr', { q: `ทรงกระบอกเส้นผ่านศูนย์กลาง ${2 * r} ซม. ในสูตร 2πr² + 2πrh ต้องใช้ r เท่าใด`, opts: [`${r}`, `${2 * r}`, `${r / 2}`], right: `${r}`, hint: 'r คือรัศมี', sig: 'r' + r, diff: 3 }),
    cyTF('ทรงกระบอกที่มีฝาและก้น มีพื้นที่ผิวทั้งหมด = ผิวข้าง + ฐาน 1 วง', false, 'มีฝาและก้น ต้องนับฐาน 2 วง', 4),
    cyNum('pipe', { story: 'ท่อทรงกระบอกเปิดหัวท้าย รัศมี 7 ซม. ยาว 50 ซม.', q: `ทาสีด้านนอกของท่อ ต้องทาพื้นที่กี่ตารางเซนติเมตร ${CY_PI}`, a: 2 * 22 / 7 * 7 * 50, unit: 'ตร.ซม.', hint: 'ท่อเปิดหัวท้าย มีแต่ผิวข้าง', sig: 'pp', diff: 6 })
  ]; };

/* ⑭ ปริมาตรทรงกระบอก */
const cyG14 = () => { const r = cyP([7, 14]), h = cyR(3, 12), B = cyP([154, 616, 38.5]), h2 = cyR(5, 20), d = cyP([14, 28]), h3 = cyR(10, 30), cn = cyP([[7, 10], [3.5, 12], [7, 20]]);
  const V = (r0, h0) => Math.round(22 / 7 * r0 * r0 * h0 * 100) / 100;
  return [
    cyNum('v', { q: `จากรูป ทรงกระบอกมีปริมาตรกี่ลูกบาศก์เซนติเมตร ${CY_PI}`, fig: cyCyl(r, h, { r: `${r} ซม.`, h: `${h} ซม.` }), a: V(r, h), unit: 'ลบ.ซม.', hint: 'ปริมาตร = พื้นที่ฐาน × สูง = πr²h', sig: r + ',' + h, diff: 2 }),
    cyNum('base', { q: `ทรงกระบอกมีพื้นที่ฐาน ${B} ตร.ซม. สูง ${h2} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร`, a: Math.round(B * h2 * 100) / 100, unit: 'ลบ.ซม.', hint: 'พื้นที่ฐาน × ความสูง', sig: 'b' + B + h2, diff: 1 }),
    cyNum('vd', { q: `ทรงกระบอกเส้นผ่านศูนย์กลาง ${d} ซม. สูง ${h3} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${CY_PI}`, fig: cyCyl(d / 2, h3, { d: `${d} ซม.`, h: `${h3} ซม.` }), a: V(d / 2, h3), unit: 'ลบ.ซม.', hint: 'รัศมี = ครึ่งหนึ่งของเส้นผ่านศูนย์กลาง', sig: 'd' + d + h3, diff: 4 }),
    cyNum('can', { story: `กระป๋องน้ำผลไม้ทรงกระบอก รัศมีภายใน ${cn[0]} ซม. สูง ${cn[1]} ซม.`, q: `จุน้ำผลไม้ได้กี่ลูกบาศก์เซนติเมตร ${CY_PI}`, a: V(cn[0], cn[1]), unit: 'ลบ.ซม.', hint: 'πr²h', sig: 'c' + cn.join(), diff: 3 }),
    cyNum('liter', { story: `ถังน้ำทรงกระบอก รัศมีภายใน 70 ซม. สูง 100 ซม.`, q: `จุน้ำได้กี่ลิตร ${CY_PI} (1 ลิตร = 1,000 ลบ.ซม.)`, a: 1540, unit: 'ลิตร', hint: '22/7 × 70 × 70 × 100 แล้วหาร 1,000', sig: 'lt', diff: 6 }),
    cyOpt('f', { q: 'ปริมาตรของทรงกระบอกหาได้จากข้อใด', opts: ['πr²h', '2πrh', '2πr² + 2πrh'], right: 'πr²h', hint: 'พื้นที่ฐาน (πr²) × ความสูง', sig: 'f', diff: 2 }),
    cyOpt('double', { q: 'ถ้ารัศมีเพิ่มเป็น 2 เท่า (ความสูงเท่าเดิม) ปริมาตรเพิ่มเป็นกี่เท่า', opts: ['4 เท่า', '2 เท่า', '8 เท่า'], right: '4 เท่า', hint: 'r ยกกำลังสอง: 2² = 4', sig: 'd2', diff: 6 }),
    cyNum('tube', { story: 'ท่อกลวงยาว 20 ซม. รัศมีภายนอก 14 ซม. รัศมีภายใน 7 ซม.', q: `เนื้อท่อมีปริมาตรกี่ลูกบาศก์เซนติเมตร ${CY_PI}`, a: V(14, 20) - V(7, 20), unit: 'ลบ.ซม.', hint: 'ปริมาตรทรงกระบอกนอก − ทรงกระบอกใน', sig: 'tb', diff: 7 })
  ]; };

/* ⑮ ทรงกระบอก หาค่าที่ไม่ทราบ */
const cyG15 = () => { const r = cyP([7, 14]), h = cyR(3, 15), r2 = cyP([7, 14, 21]), h2 = cyP([2, 4, 5, 10]), r3 = cyP([7, 14]), h3 = cyR(5, 12);
  const V = (r0, h0) => 22 / 7 * r0 * r0 * h0;
  return [
    cyNum('h', { q: `ทรงกระบอกรัศมี ${r} ซม. มีปริมาตร ${V(r, h).toLocaleString('en-US')} ลบ.ซม. สูงกี่เซนติเมตร ${CY_PI}`, a: h, unit: 'ซม.', hint: 'ความสูง = ปริมาตร ÷ พื้นที่ฐาน (πr²)', sig: r + ',' + h, diff: 3 }),
    cyNum('r', { q: `ทรงกระบอกสูง ${h2} ซม. มีปริมาตร ${V(r2, h2).toLocaleString('en-US')} ลบ.ซม. รัศมีของฐานยาวกี่เซนติเมตร ${CY_PI}`, a: r2, unit: 'ซม.', hint: 'r² = ปริมาตร ÷ (π × h) แล้วถอดรากที่สอง', sig: 'r' + r2 + h2, diff: 6 }),
    cyNum('lsaH', { q: `ทรงกระบอกรัศมี ${r3} ซม. มีพื้นที่ผิวด้านข้าง ${(2 * 22 / 7 * r3 * h3).toLocaleString('en-US')} ตร.ซม. สูงกี่เซนติเมตร ${CY_PI}`, a: h3, unit: 'ซม.', hint: 'h = พื้นที่ผิวด้านข้าง ÷ 2πr', sig: 'l' + r3 + h3, diff: 5 }),
    cyNum('baseR', { q: `ฐานของทรงกระบอกมีพื้นที่ ${(22 / 7 * r2 * r2).toLocaleString('en-US')} ตร.ซม. รัศมียาวกี่เซนติเมตร ${CY_PI}`, a: r2, unit: 'ซม.', hint: 'r² = พื้นที่ ÷ π', sig: 'b' + r2, diff: 4 }),
    cyNum('circR', { q: `ฐานของทรงกระบอกมีเส้นรอบวง ${2 * 22 / 7 * r3} ซม. สูง ${h3} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร ${CY_PI}`, a: V(r3, h3), unit: 'ลบ.ซม.', hint: 'หารัศมีจากเส้นรอบวงก่อน (2πr)', sig: 'c' + r3 + h3, diff: 7 }),
    cyNum('fill', { story: `เทน้ำจากกล่องทรงสี่เหลี่ยมมุมฉากที่มีน้ำ ${V(7, h3).toLocaleString('en-US')} ลบ.ซม. ลงในแก้วทรงกระบอกรัศมี 7 ซม.`, q: `น้ำในแก้วสูงกี่เซนติเมตร ${CY_PI}`, a: h3, unit: 'ซม.', hint: 'ความสูง = ปริมาตร ÷ πr²', sig: 'f' + h3, diff: 6 }),
    cyNum('x', { q: `ทรงกระบอกรัศมี 7 ซม. สูง x ซม. มีพื้นที่ผิวทั้งหมด ${(2 * 22 / 7 * 49 + 2 * 22 / 7 * 7 * h).toLocaleString('en-US')} ตร.ซม. หาค่า x ${CY_PI}`, a: h, unit: 'ซม.', hint: 'ลบพื้นที่ฐาน 2 วง (308) ออกก่อน แล้วหารด้วย 2πr (44)', sig: 'x' + h, diff: 8 }),
    cyOpt('back', { q: 'รู้ปริมาตรและรัศมีของทรงกระบอก จะหาความสูงอย่างไร', opts: ['ปริมาตร ÷ πr²', 'ปริมาตร ÷ 2πr', 'ปริมาตร × πr²'], right: 'ปริมาตร ÷ πr²', hint: 'ย้อนกลับจาก πr² × h', sig: 'bk', diff: 2 })
  ]; };

/* ⑯ พิชิตปริซึมและทรงกระบอก */
const CY_TOOL = ['หาพื้นที่ผิว', 'หาปริมาตร'];
const cyG16 = () => { const sc = [['ทาสีรอบถังน้ำทรงกระบอก', 0], ['เติมน้ำให้เต็มถัง', 1], ['ห่อกล่องของขวัญ', 0], ['เทปูนลงแบบหล่อเสา', 1], ['ติดฉลากรอบกระป๋อง', 0], ['บรรจุทรายลงกล่อง', 1]], pick2 = shuffle(sc).slice(0, 3);
  const tool = pick2.map(([t, k], i) => cyOpt('tool', { q: `สถานการณ์ "${t}" ต้องหาอะไร`, opts: [...CY_TOOL, 'หาความยาวรอบรูป'], right: CY_TOOL[k], hint: 'ด้านนอก = พื้นที่ผิว · ข้างใน = ปริมาตร', sig: t, diff: 2 }));
  const mix = [cyG6, cyG7, cyG8, cyG10, cyG11, cyG12, cyG13, cyG14, cyG15].flatMap(g => shuffle(g().filter(q => (q.__diff || 0) >= 3)).slice(0, 1));
  return [...tool, ...mix.map(q => Object.assign(q, { __diff: Math.max(3, q.__diff) })), cyOpt('cmp2', { story: 'กล่อง A กว้าง 2 ยาว 3 สูง 4 ซม. · กล่อง B กว้าง 2 ยาว 2 สูง 6 ซม.', q: 'ข้อใดถูกต้อง', opts: ['ปริมาตรเท่ากัน แต่พื้นที่ผิวไม่เท่ากัน', 'ปริมาตรและพื้นที่ผิวเท่ากัน', 'ปริมาตรไม่เท่ากัน'], right: 'ปริมาตรเท่ากัน แต่พื้นที่ผิวไม่เท่ากัน', hint: 'ปริมาตร A = B = 24 · พื้นที่ผิว A = 52 · B = 56', sig: 'cmp2', diff: 7 })]; };

/* =========================================================
   lessons (teach pages come from m2cd.js)
   ========================================================= */
const LC2 = (no, place, title, short, goal, game) => ({ id: 8300 + no, no, place, title, short, tone: TONES5[(no + 1) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M2C3 = [
  LC2(1, 'โกดังรูปทรง', 'รู้จักรูปเรขาคณิตสามมิติ', 'รูปทรงสามมิติ', 'แยกรูปสองมิติกับสามมิติ บอกชื่อรูปทรง หน้าตัด จำนวนหน้า สัน จุดยอด และจำแนกจากหน้าและฐาน', cyG1),
  LC2(2, 'ห้องปริซึม', 'ทำความรู้จักปริซึม', 'ปริซึม', 'บอกลักษณะของปริซึม ฐาน หน้าข้าง ความสูง ปริซึมตรงกับปริซึมเอียง และเรียกชื่อปริซึมตามรูปฐาน', cyG2),
  LC2(3, 'ห้องกระบอก', 'ทำความรู้จักทรงกระบอก', 'ทรงกระบอก', 'บอกลักษณะของทรงกระบอก ฐานวงกลม รัศมี เส้นผ่านศูนย์กลาง ความสูง ผิวข้าง และความต่างจากปริซึม', cyG3),
  LC2(4, 'โต๊ะวัดพื้นที่', 'ทบทวนพื้นที่รูปสองมิติ', 'พื้นที่ 2 มิติ', 'หาพื้นที่และความยาวรอบรูปของสามเหลี่ยม สี่เหลี่ยม และรูปหลายเหลี่ยมที่ใช้เป็นฐานของปริซึม', cyG4),
  LC2(5, 'ห้องคลี่กล่อง', 'รูปคลี่ของปริซึม', 'รูปคลี่', 'เชื่อมรูปทรงสามมิติกับรูปคลี่ บอกว่าหน้าใดเป็นฐาน หน้าใดเป็นหน้าข้าง และเห็นว่าแถบหน้าข้างยาวเท่ารอบฐาน', cyG5),
  LC2(6, 'ห้องทาสีรอบด้าน', 'พื้นที่ผิวด้านข้างของปริซึม', 'ผิวด้านข้าง', 'หาพื้นที่ผิวด้านข้างของปริซึม = ความยาวรอบฐาน × ความสูง จากรูปและรูปคลี่', cyG6),
  LC2(7, 'ห้องห่อของขวัญ', 'พื้นที่ผิวทั้งหมดของปริซึม', 'ผิวทั้งหมด', 'หาพื้นที่ผิวทั้งหมดของปริซึม = 2 × พื้นที่ฐาน + พื้นที่ผิวด้านข้าง ของปริซึมหลายแบบ', cyG7),
  LC2(8, 'ห้องย้อนรอยผิว', 'โจทย์พื้นที่ผิวปริซึมแบบหาค่าที่ไม่ทราบ', 'ย้อนหาจากผิว', 'กำหนดพื้นที่ผิวแล้วย้อนหาความสูง ความยาวด้าน หรือค่าตัวแปร และแก้โจทย์วัสดุหุ้ม ทาสี', cyG8),
  LC2(9, 'ห้องลูกบาศก์หน่วย', 'ความหมายของปริมาตร', 'ปริมาตรคืออะไร', 'เข้าใจปริมาตรเป็นจำนวนลูกบาศก์หน่วยที่บรรจุได้ = พื้นที่ฐาน × ความสูง และแยกพื้นที่ผิวกับปริมาตร', cyG9),
  LC2(10, 'ห้องเติมเต็ม', 'ปริมาตรของปริซึม', 'ปริมาตรปริซึม', 'หาปริมาตรของปริซึม = พื้นที่ฐาน × ความสูง ทั้งฐานสามเหลี่ยม สี่เหลี่ยม คางหมู และเปลี่ยนหน่วยเป็นลิตร', cyG10),
  LC2(11, 'ห้องย้อนรอยปริมาตร', 'โจทย์ปริมาตรปริซึมแบบหาค่าที่ไม่ทราบ', 'ย้อนหาจากปริมาตร', 'กำหนดปริมาตรแล้วย้อนหาความสูง พื้นที่ฐาน หรือความยาวด้าน รวมโจทย์ระดับน้ำ', cyG11),
  LC2(12, 'โรงงานฉลาก', 'พื้นที่ผิวด้านข้างของทรงกระบอก', 'ผิวข้างทรงกระบอก', 'คลี่ผิวข้างของทรงกระบอกเป็นสี่เหลี่ยมผืนผ้ายาวเท่าเส้นรอบวง กว้างเท่าความสูง และหา 2πrh', cyG12),
  LC2(13, 'ห้องทาสีถัง', 'พื้นที่ผิวทั้งหมดของทรงกระบอก', 'ผิวทั้งหมดทรงกระบอก', 'หาพื้นที่ผิวทั้งหมดของทรงกระบอก = 2πr² + 2πrh เลือกใช้รัศมีหรือเส้นผ่านศูนย์กลางให้ถูก', cyG13),
  LC2(14, 'ห้องเติมน้ำ', 'ปริมาตรของทรงกระบอก', 'ปริมาตรทรงกระบอก', 'หาปริมาตรของทรงกระบอก = πr²h และเปลี่ยนหน่วยเป็นลิตร', cyG14),
  LC2(15, 'ห้องย้อนรอยกระบอก', 'โจทย์ทรงกระบอกแบบหาค่าที่ไม่ทราบ', 'ย้อนหาทรงกระบอก', 'กำหนดปริมาตรหรือพื้นที่ผิวแล้วย้อนหารัศมี ความสูง และแก้โจทย์หลายขั้นตอน', cyG15),
  LC2(16, 'สำนักงานนักสืบรูปทรง', 'พิชิตปริซึมและทรงกระบอก', 'พิชิตรูปทรง', 'แยกว่าโจทย์ต้องการพื้นที่ผิวหรือปริมาตร เลือกสูตรให้ถูก และแก้โจทย์บรรจุภัณฑ์ ทาสี ความจุ', cyG16)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const cyBX = html => `<div class="xfig">${html}</div>`;
const EXAM_M2C3 = xrot([
  { q: 'ปริซึมหกเหลี่ยมมีสันทั้งหมดกี่สัน', opts: ['18', '12', '8', '24'], a: 0 },
  { q: 'ข้อใดเป็นลักษณะของปริซึม', opts: ['มีฐาน 2 ฐานเท่ากันทุกประการและขนานกัน', 'มีฐานเดียวและยอดแหลม', 'มีผิวโค้งทั้งหมด', 'ฐานเป็นวงกลม'], a: 0 },
  { q: 'ทรงกระบอกมีเส้นผ่านศูนย์กลาง 28 ซม. รัศมียาวเท่าใด', opts: ['14 ซม.', '56 ซม.', '7 ซม.', '28 ซม.'], a: 0 },
  { q: 'รูปคลี่นี้พับแล้วได้รูปใด' + cyBX(s9netSVG(s9netPrism(5), { W: 360, H: 240 })), opts: ['ปริซึมห้าเหลี่ยม', 'พีระมิดฐานห้าเหลี่ยม', 'ปริซึมหกเหลี่ยม', 'ทรงกระบอก'], a: 0 },
  { q: 'กล่องกว้าง 4 ซม. ยาว 6 ซม. สูง 5 ซม. มีพื้นที่ผิวด้านข้างเท่าใด', opts: ['100 ตร.ซม.', '120 ตร.ซม.', '148 ตร.ซม.', '24 ตร.ซม.'], a: 0 },
  { q: 'กล่องกว้าง 4 ซม. ยาว 6 ซม. สูง 5 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด', opts: ['148 ตร.ซม.', '124 ตร.ซม.', '120 ตร.ซม.', '100 ตร.ซม.'], a: 0 },
  { q: 'จากรูป ปริซึมสามเหลี่ยมมีพื้นที่ผิวทั้งหมดเท่าใด' + cyBX(cyPrism(cyRT(8, 6), 10, { lab: [{ e: [0, 1], t: '8' }, { e: [2, 0], t: '6' }, { e: [1, 2], t: '10' }, { r: 1, t: '10' }], ra: 0, W: 360, H: 220 })), opts: ['288 ตร.ซม.', '240 ตร.ซม.', '264 ตร.ซม.', '480 ตร.ซม.'], a: 0 },
  { q: 'ลูกบาศก์มีพื้นที่ผิวทั้งหมด 150 ตร.ซม. ยาวด้านละเท่าใด', opts: ['5 ซม.', '25 ซม.', '6 ซม.', '12.5 ซม.'], a: 0 },
  { q: 'กล่องบรรจุลูกบาศก์ 1 ลบ.ซม. ได้ชั้นละ 12 ลูก จำนวน 5 ชั้น กล่องมีปริมาตรเท่าใด', opts: ['60 ลบ.ซม.', '17 ลบ.ซม.', '120 ลบ.ซม.', '60 ตร.ซม.'], a: 0 },
  { q: 'จากรูป ปริซึมสามเหลี่ยมมีปริมาตรเท่าใด' + cyBX(cyPrism(cyRT(8, 6), 10, { lab: [{ e: [0, 1], t: '8' }, { e: [2, 0], t: '6' }, { r: 1, t: '10' }], ra: 0, W: 360, H: 220 })), opts: ['240 ลบ.ซม.', '480 ลบ.ซม.', '288 ลบ.ซม.', '120 ลบ.ซม.'], a: 0 },
  { q: 'ตู้ปลากว้าง 25 ซม. ยาว 40 ซม. สูง 30 ซม. จุน้ำได้กี่ลิตร', opts: ['30 ลิตร', '300 ลิตร', '3 ลิตร', '30,000 ลิตร'], a: 0 },
  { q: 'กล่องปริมาตร 360 ลบ.ซม. ฐานกว้าง 6 ซม. ยาว 10 ซม. กล่องสูงเท่าใด', opts: ['6 ซม.', '36 ซม.', '60 ซม.', '3.6 ซม.'], a: 0 },
  { q: 'คลี่ผิวข้างของทรงกระบอกรัศมี 7 ซม. ได้รูปสี่เหลี่ยมผืนผ้ายาวเท่าใด (π ≈ 22/7)', opts: ['44 ซม.', '22 ซม.', '154 ซม.', '14 ซม.'], a: 0 },
  { q: 'ทรงกระบอกรัศมี 7 ซม. สูง 10 ซม. มีพื้นที่ผิวด้านข้างเท่าใด (π ≈ 22/7)', opts: ['440 ตร.ซม.', '1,540 ตร.ซม.', '748 ตร.ซม.', '220 ตร.ซม.'], a: 0 },
  { q: 'ทรงกระบอกรัศมี 7 ซม. สูง 10 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด (π ≈ 22/7)', opts: ['748 ตร.ซม.', '440 ตร.ซม.', '594 ตร.ซม.', '1,540 ตร.ซม.'], a: 0 },
  { q: 'ทรงกระบอกรัศมี 7 ซม. สูง 10 ซม. มีปริมาตรเท่าใด (π ≈ 22/7)', opts: ['1,540 ลบ.ซม.', '440 ลบ.ซม.', '748 ลบ.ซม.', '3,080 ลบ.ซม.'], a: 0 },
  { q: 'ถังน้ำทรงกระบอกรัศมีภายใน 70 ซม. สูง 50 ซม. จุน้ำได้กี่ลิตร (π ≈ 22/7)', opts: ['770 ลิตร', '7,700 ลิตร', '77 ลิตร', '770,000 ลิตร'], a: 0 },
  { q: 'ทรงกระบอกรัศมี 14 ซม. มีปริมาตร 6,160 ลบ.ซม. สูงเท่าใด (π ≈ 22/7)', opts: ['10 ซม.', '20 ซม.', '5 ซม.', '70 ซม.'], a: 0 },
  { q: 'ถ้ารัศมีของทรงกระบอกเพิ่มเป็น 3 เท่า ความสูงเท่าเดิม ปริมาตรเพิ่มเป็นกี่เท่า', opts: ['9 เท่า', '3 เท่า', '6 เท่า', '27 เท่า'], a: 0 },
  { q: 'สถานการณ์ใดต้องหาพื้นที่ผิว', opts: ['ทาสีถังน้ำทั้งใบ', 'เติมน้ำให้เต็มถัง', 'เทปูนลงแบบหล่อ', 'บรรจุทรายลงกล่อง'], a: 0 }
].map(x => ({ ...x })), 3);
LESSONS_M2C3.push({ id: 8319, boss: true, place: 'รังจอมโจรรูปทรง', title: 'ด่านบอส: ม.2 บทที่ 3 ปริซึมและทรงกระบอก', short: 'ด่านบอส · ข้อสอบ', tone: 'yellow',
  goal: 'ตอบคำถามเรื่องปริซึมและทรงกระบอก พื้นที่ผิวและปริมาตร 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อจับจอมโจรรูปทรง',
  exam: EXAM_M2C3, pass: 16, bossName: 'จอมโจรรูปทรง', bossPal: 'yellow', emblem: 'V', bossKind: 'owlthief',
  winLine: 'จับจอมโจรรูปทรงได้แล้ว! แยกพื้นที่ผิวกับปริมาตรได้แม่นเหมือนนักสืบตัวจริง', loseLine: 'จอมโจรรูปทรงยังหนีไปได้ ลองทวนพื้นที่ผิวกับปริมาตรอีกนิดแล้วมาไล่จับใหม่นะ!' });
