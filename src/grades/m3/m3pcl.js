/* =========================================================
   ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม — ห้องทดลอง 3 มิติ (v368 · ผู้ใช้ขอ: หน้าลงมือเองให้เห็นภาพจริง เข้าใจจริง
   เช่น เทน้ำจากพีระมิดลงปริซึมที่ฐานเท่ากันและสูงเท่ากัน) · prefix pyl · ใช้ใน m3pcd.js
   ทุกห้องทดลอง: ภาพ 3 มิติ ลากหมุนได้ · ปุ่มปรับขนาด · การ์ดตัวเลข/สูตรที่เปลี่ยนตามจริง · ภารกิจ (ทำครบจึงไปต่อ)
   pylDraw  เครื่องวาดรูปทรงหลายชิ้น (หน้าทึบ / แก้วใส / น้ำ) เรียงหน้าไกล → ใกล้ · สันที่ถูกบังเป็นเส้นประ
   pylLab   โครงหน้า: คำสั่ง · ภารกิจ · [ภาพ 3 มิติ | ปุ่ม + การ์ดตัวเลข] · ข้อความสรุป
   window.__PYL_FAST = 1 → แอนิเมชันเร็ว (ใช้ในการทดสอบ)
   ========================================================= */
const PYL = { ink: '#2B2550', glass: '#D6EBFB', gline: '#4C7FB8', water: '#4FA9E8', wtop: '#A6DAFA', wline: '#2F7DBA', pyr: '#FFD6A5', base: '#F7A1BE', cone: '#9FD0F0', sph: '#FFB38A', h: '#7C5CE0', l: '#EC7F1E', r: '#E5487A', g: '#137049', fade: '#8E86B0' };
const pylN = x => pycN(Math.round(x * 100) / 100);
const pylPI = 22 / 7;
const pylV = (o = {}) => ({ W: 600, H: 360, yaw: .55, pitch: .38, k: 14, cen: [0, 5, 0], dy: 0, ...o });
const pylPr = V => p => { const q = s9rot(s9sub(p, V.cen), V.yaw, V.pitch); return [V.W / 2 + q[0] * V.k, V.H / 2 + V.dy - q[1] * V.k, q[2]]; };
const pylLt = (() => { const L = [-.35, .75, .55], n = Math.hypot(...L); return L.map(v => v / n); })();
const pylF = p => `${Math.round(p[0] * 10) / 10} ${Math.round(p[1] * 10) / 10}`;
const pylT = (p, t, col = PYL.ink, anc = 'middle', cls = 'r4d-sm', dx = 0, dy = 0) => `<text x="${Math.round((p[0] + dx) * 10) / 10}" y="${Math.round((p[1] + dy) * 10) / 10}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
const pylLn = (a, b, col, w = 2.4, dash = '') => `<path d="M${pylF(a)} L${pylF(b)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''} fill="none"/>`;

/* ---------- วาดรูปทรงหลายชิ้น: mesh = { V, F: [{ v, col, hard }], C, op, two (แก้ว: วาดทั้งสองด้าน), line, lw, dash (สันที่ถูกบังเป็นเส้นประ) } ---------- */
function pylDraw(meshes, V) {
  const pr = pylPr(V); let gback = '', dash = ''; const polys = [];
  meshes.forEach(m => {
    if (!m || !m.V.length) return;
    const P = m.V.map(pr), Q = m.V.map(p => s9rot(s9sub(p, V.cen), V.yaw, V.pitch)), Cr = s9rot(s9sub(m.C, V.cen), V.yaw, V.pitch), E = {}, line = m.line || PYL.ink, lw = m.lw || 2, op = m.op ?? 1;
    m.F.forEach((f, fi) => { const q = f.v.map(i => Q[i]); let n = s9newell(q); const fc = s9mean(q); if (s9dot(n, s9sub(fc, Cr)) < 0) n = n.map(x => -x); const nl = Math.hypot(...n) || 1;
      f._front = m.both || n[2] / nl > 1e-6; const d = s9dot(n.map(x => x / nl), pylLt); f._lum = .74 + .32 * (m.two ? Math.abs(d) : Math.max(0, d)); f._z = fc[2];
      f.v.forEach((a, i) => { const b = f.v[(i + 1) % f.v.length], key = a < b ? a + '-' + b : b + '-' + a; (E[key] = E[key] || []).push(fi); }); });
    const drawE = (a, b) => { const key = a < b ? a + '-' + b : b + '-' + a, fs = E[key].map(i => m.F[i]); return fs.some(g => g.hard) || fs.length < 2 || fs.some(g => g._front) && fs.some(g => !g._front); };
    m.F.forEach(f => { if (!f._front && !m.two) return; let ed = '';
      f.v.forEach((a, i) => { const b = f.v[(i + 1) % f.v.length]; if (drawE(a, b)) ed += `<path d="M${pylF(P[a])} L${pylF(P[b])}" stroke="${line}" stroke-width="${f._front ? lw : lw * .7}"${f._front ? '' : ' stroke-opacity=".45"'} stroke-linecap="round"/>`; });
      const col = s9shade(f.col, f._lum), fop = f.op ?? op;
      polys.push({ z: f._z + (m.zb || 0), s: `<path d="M${f.v.map(i => pylF(P[i])).join(' L')} Z" fill="${col}" fill-opacity="${fop}" stroke="${fop < 1 ? 'none' : col}" stroke-width=".7" stroke-linejoin="round"/>${ed}` }); });
    if (m.dash) Object.entries(E).forEach(([key, fs]) => { if (fs.every(i => !m.F[i]._front) && fs.some(i => m.F[i].hard)) { const [a, b] = key.split('-').map(Number); dash += pylLn(P[a], P[b], '#7E78A0', 1.5, '5 4'); } });
  });
  polys.sort((a, b) => a.z - b.z);
  return gback + polys.map(p => p.s).join('') + dash;
}

/* ---------- รูปทรง (แกน y ชี้ขึ้น · หน่วยเดียวกับตัวเลขในโจทย์) ---------- */
const pylMesh = (V, F, C, o = {}) => ({ V, F, C, ...o });
const pylRing = (n, r, y, cx = 0, cz = 0, rot = 0) => Array.from({ length: n }, (_, i) => { const a = rot + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)]; });
/* ปริซึมฐานสี่เหลี่ยมจัตุรัส (หรือกล่อง w × d) · o.open ไม่มีฝาบน · o.col o.top */
function pylBox(cx, y0, cz, w, hh, d = w, o = {}) {
  const x0 = cx - w / 2, z0 = cz - d / 2, V = [[x0, y0, z0], [x0 + w, y0, z0], [x0 + w, y0, z0 + d], [x0, y0, z0 + d], [x0, y0 + hh, z0], [x0 + w, y0 + hh, z0], [x0 + w, y0 + hh, z0 + d], [x0, y0 + hh, z0 + d]];
  const col = o.col || PYL.pyr, F = [[0, 1, 2, 3], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [3, 0, 4, 7]].map((v, i) => ({ v, col: i ? col : (o.base || col), hard: o.hard ?? true }));
  if (!o.open) F.push({ v: [4, 5, 6, 7], col: o.top || col, hard: o.hard ?? true });
  return pylMesh(V, F, [cx, y0 + hh / 2, cz], o);
}
/* พีระมิดฐาน n เหลี่ยม (ด้านฐาน a) · o.inv กลับหัว (ยอดอยู่ล่าง ปากอยู่บน) · o.open ไม่มีหน้าฐาน/ปาก · o.top สีหน้าปาก (ผิวน้ำ) */
function pylPyr(cx, y0, cz, a, hh, o = {}) {
  const n = o.n || 4, R = a / (2 * Math.sin(Math.PI / n)), yb = o.inv ? y0 + hh : y0, ya = o.inv ? y0 : y0 + hh, B = pylRing(n, R, yb, cx, cz, o.rot ?? (Math.PI / n + Math.PI / 2 * (n === 4 ? 0 : 1))), V = [...B, [cx, ya, cz]];
  const col = o.col || PYL.pyr, F = []; for (let i = 0; i < n; i++) F.push({ v: [i, (i + 1) % n, n], col, hard: o.hard ?? true });
  if (!o.open) F.push({ v: B.map((_, i) => i), col: o.top || o.base || col, hard: o.hard ?? true });
  return pylMesh(V, F, [cx, (yb * 3 + ya) / 4, cz], o);
}
/* กรวย / ทรงกระบอก (n ด้านโค้ง) · o.inv o.open */
function pylCone(cx, y0, cz, r, hh, o = {}) {
  const n = o.n || 40, yb = o.inv ? y0 + hh : y0, ya = o.inv ? y0 : y0 + hh, B = pylRing(n, r, yb, cx, cz), V = [...B, [cx, ya, cz]], col = o.col || PYL.cone, F = [];
  for (let i = 0; i < n; i++) F.push({ v: [i, (i + 1) % n, n], col, hard: false });
  if (!o.open) F.push({ v: B.map((_, i) => i), col: o.top || o.base || col, hard: true });
  return pylMesh(V, F, [cx, (yb * 3 + ya) / 4, cz], o);
}
function pylCyl(cx, y0, cz, r, hh, o = {}) {
  const n = o.n || 40, B = pylRing(n, r, y0, cx, cz), T = pylRing(n, r, y0 + hh, cx, cz), V = [...B, ...T], col = o.col || PYL.cone, F = [{ v: B.map((_, i) => i), col: o.base || col, hard: true }];
  for (let i = 0; i < n; i++) F.push({ v: [i, (i + 1) % n, n + (i + 1) % n, n + i], col, hard: false });
  if (!o.open) F.push({ v: T.map((_, i) => n + i), col: o.top || col, hard: true });
  return pylMesh(V, F, [cx, y0 + hh / 2, cz], o);
}
/* ส่วนของทรงกลม ระหว่างมุมละติจูด p0 … p1 (−π/2 ล่างสุด … π/2 บนสุด) · o.capTop ปิดหน้าบน (ผิวน้ำ) */
function pylSphPart(cx, cy, cz, r, p0, p1, o = {}) {
  const n = o.n || 32, J = o.J || Math.max(2, Math.round((p1 - p0) / (Math.PI / 14))), V = [], F = [], col = o.col || PYL.sph;
  for (let j = 0; j <= J; j++) { const p = p0 + (p1 - p0) * j / J; pylRing(n, r * Math.cos(p), cy + r * Math.sin(p), cx, cz).forEach(q => V.push(q)); }
  for (let j = 0; j < J; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; F.push({ v: [a, b, b + n, a + n], col, hard: false }); }
  if (o.capTop && Math.cos(p1) > 1e-3) F.push({ v: Array.from({ length: n }, (_, i) => J * n + i), col: o.top || col, hard: !!o.hardTop });
  if (o.capBot && Math.cos(p0) > 1e-3) F.push({ v: Array.from({ length: n }, (_, i) => i), col: o.bot || col, hard: true });
  return pylMesh(V, F, [cx, cy + r * Math.sin((p0 + p1) / 2) * .5, cz], o);
}
/* แปลงทุกจุดของรูป (ย้าย / หมุน) */
const pylXf = (m, f) => m && ({ ...m, V: m.V.map(f), C: f(m.C), F: m.F.map(g => ({ ...g })) });
const pylRotZ = (piv, th) => p => { const x = p[0] - piv[0], y = p[1] - piv[1], c = Math.cos(th), s = Math.sin(th); return [piv[0] + x * c - y * s, piv[1] + x * s + y * c, p[2]]; };
const pylMove = d => p => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
const pylGlass = (o = {}) => ({ col: PYL.glass, op: .3, two: true, line: PYL.gline, lw: 1.9, open: true, ...o });
const pylWater = (o = {}) => ({ col: '#62B4EC', op: 1, line: PYL.wline, lw: 1.2, hard: false, top: PYL.wtop, ...o });
const pylFloor = (V, x0, x1, z0, z1) => { const pr = pylPr(V), P = [[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]].map(pr); return `<path d="M${P.map(pylF).join(' L')} Z" fill="#EEF3FB" stroke="#DCE4F2" stroke-width="1.5"/>`; };
const pylShadow = (V, c, rx, rz) => { const pr = pylPr(V), P = Array.from({ length: 24 }, (_, i) => pr([c[0] + rx * Math.cos(i * Math.PI / 12), 0, c[2] + rz * Math.sin(i * Math.PI / 12)])); return `<path d="M${P.map(pylF).join(' L')} Z" fill="#2B2550" fill-opacity=".08"/>`; };
/* ป้ายบอกความยาวแนวตั้ง (มีขีดปลาย) */
const pylDimV = (pr, x, z, y0, y1, t, col, side = -1) => { const a = pr([x, y0, z]), b = pr([x, y1, z]), q = 7; return pylLn(a, b, col, 2.2) + pylLn([a[0] - q, a[1]], [a[0] + q, a[1]], col, 2.2) + pylLn([b[0] - q, b[1]], [b[0] + q, b[1]], col, 2.2) + pylT([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], t, col, side < 0 ? 'end' : 'start', 'r4d-sm', side * 10, 5); };

/* ---------- แอนิเมชัน ---------- */
function pylAnim(ms, step, done) { const T = window.__PYL_FAST ? 40 : ms, t0 = performance.now();
  const go = now => { const t = Math.min(1, (now - t0) / T); step(t); if (t < 1) requestAnimationFrame(go); else if (done) done(); }; requestAnimationFrame(go); }
const pylEase = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);

/* ---------- ปุ่ม ---------- */
function pylStep(label, vals, key, api, fmt = v => pylN(v), onSet) {
  const v = h('b', { class: 'num pyl-sv' }), go = d => e => { e.stopPropagation(); if (api.st.busy) return; const i = vals.indexOf(api.st[key]) + d; if (i < 0 || i >= vals.length) { sfx.no(); return; } sfx.pop(i + 2); api.set({ [key]: vals[i], ...(onSet ? onSet(vals[i]) : {}) }); };
  const el = h('div', { class: 'pyl-st' }, h('span', { class: 'pyl-sl', html: label }), h('button', { class: 'btn icon sm ia danger pyl-m' }, PM('-')), v, h('button', { class: 'btn icon sm ia primary pyl-p' }, PM('+')));
  el.children[1].onclick = go(-1); el.children[3].onclick = go(1); el.sync = st => { v.textContent = fmt(st[key]); }; return el; }
function pylBtn(text, fn, cls = '') { const b = h('button', { class: 'btn sm ia pyl-b ' + cls, html: text }); b.onclick = e => { e.stopPropagation(); fn(); }; return b; }

/* ---------- โครงหน้าห้องทดลอง ----------
   o = { cap, st, view(st) → { k, cen, W, H, dy }, meshes(st), under(st, V), over(st, V, pr), card(st), info(st), ctl(api) → [el], missions, yaw, pitch } */
function pylLab(o) {
  const wrap = pgdWrap(), box = h('div', { class: 'tg-board ia pyl-view' }), card = h('div', { class: 'pyl-card' }), out = fNote2(), mis = tgMission(o.missions, wrap);
  let st = { yaw: o.yaw ?? .55, pitch: o.pitch ?? .36, turn: 0, busy: 0, ...o.st }, ctl = [];
  function draw() { const V = pylV({ ...o.view(st), yaw: st.yaw, pitch: st.pitch }), pr = pylPr(V);
    box.innerHTML = `<svg viewBox="0 0 ${V.W} ${V.H}" class="tg-scene pyl-svg" aria-hidden="true">${o.under ? o.under(st, V, pr) : ''}${pylDraw(o.meshes(st, V), V)}${o.over ? o.over(st, V, pr) : ''}</svg>`;
    card.innerHTML = o.card(st); out.innerHTML = o.info(st); ctl.forEach(c => c.sync && c.sync(st)); }
  const api = { get st() { return st; }, set(n, quiet) { st = { ...st, ...n }; draw(); if (!quiet) mis.check(st); }, draw, el: wrap };
  let drag = null;
  box.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button !== 0) return; e.preventDefault(); drag = [e.clientX, e.clientY, st.yaw, st.pitch, e.pointerId]; try { box.setPointerCapture(e.pointerId); } catch (_) { } });
  box.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag[4]) return; const yaw = drag[2] + (e.clientX - drag[0]) * .011, pitch = Math.max(-.05, Math.min(1.25, drag[3] + (e.clientY - drag[1]) * .008));
    st = { ...st, turn: st.turn + Math.abs(yaw - st.yaw), yaw, pitch }; draw(); mis.check(st); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => box.addEventListener(t, e => { if (drag && e.pointerId === drag[4]) { if (t === 'pointerup') sfx.tap(); drag = null; } }));
  ctl = o.ctl(api);
  const side = h('div', { class: 'pyl-side' }, ...ctl, card);
  wrap.append(h('div', { class: 'cap', html: o.cap }), mis.el, h('div', { class: 'pyl-row' }, h('div', { class: 'pyl-vw' }, box, h('div', { class: 'pyl-hint' }, '↻ ลากบนภาพเพื่อหมุนดู')), side), out);
  draw(); wrap.__pyl = api; return wrap;
}

/* =========================================================
   ① เทน้ำ: พีระมิด → ปริซึม · กรวย → ทรงกระบอก (ฐานเท่ากัน สูงเท่ากัน)
   ภาชนะกลับหัววางบนขาตั้ง ปากอยู่สูงเท่าปากปริซึม — เห็นชัดว่าปากกว้างเท่ากันและสูงเท่ากัน
   กด “เทน้ำ” → ยกไปเทลงปริซึม น้ำในภาชนะลดลง (ระดับน้ำในรูปกลับหัวลดแบบรากที่สาม) น้ำในปริซึมสูงขึ้นทีละ ⅓
   ลองให้สูงแค่ครึ่งเดียว → ต้องเท 6 ครั้ง (⅓ ใช้ได้เมื่อฐานและความสูงเท่ากันเท่านั้น)
   ========================================================= */
function pylPour(mode = 'pyr') {
  const cone = mode === 'cone', G = cone ? 4 : 3.4;
  const AV = cone ? [3.5, 7] : [3, 6, 9], HV = [3, 6, 9], nm = cone ? ['กรวย', 'ทรงกระบอก'] : ['พีระมิด', 'ปริซึม'];
  const area = st => cone ? pylPI * st.a * st.a : st.a * st.a, wid = st => cone ? 2 * st.a : st.a;
  const hc = st => st.half ? st.h / 2 : st.h, Vbig = st => area(st) * st.h, Vsmall = st => area(st) * hc(st) / 3;
  const pos = st => { const w = wid(st); return [-(w / 2 + G / 2), w / 2 + G / 2]; };
  const key = st => `${st.a},${st.h},${st.half ? 1 : 0}`;
  /* รูปภาชนะ (กลับหัว ยอดอยู่ล่างที่พื้น) และน้ำข้างใน: ระดับน้ำ lv (0…1 ของความสูงภาชนะ) */
  const cup = (st, x, lv, glassOnly) => { const H0 = hc(st), out = [];
    out.push(cone ? pylCone(x, 0, 0, st.a, H0, pylGlass({ inv: true })) : pylPyr(x, 0, 0, st.a, H0, pylGlass({ inv: true })));
    if (!glassOnly && lv > .004) { const y = H0 * lv; out.unshift(cone ? pylCone(x, 0, 0, st.a * lv, y, pylWater({ inv: true, n: 40 })) : pylPyr(x, 0, 0, st.a * lv, y, pylWater({ inv: true }))); }
    return out; };
  const lab = pylLab({
    cap: `กด <b>เทน้ำ</b> เทน้ำจาก${nm[0]}ลง${nm[1]} — ทั้งสองมี<b>ฐานเท่ากัน</b>และ<b>สูงเท่ากัน</b> · ปรับขนาดได้ · ลากภาพเพื่อหมุนดู`,
    st: { a: cone ? 3.5 : 6, h: 6, half: false, lv: 0, n: 0, fills: [], cupLv: 1, pose: null },
    view: st => { const m = Math.max(wid(st) * 1.15, st.h, 5); return { k: Math.min(26, (cone ? 150 : 132) / m), cen: [0, st.h * .62, 0], W: 600, H: 360, dy: 16 }; },
    meshes: st => { const [px, qx] = pos(st), out = [], vb = Vbig(st), w = wid(st);
      const lvl = st.h * Math.min(1, st.lv / vb);
      out.push(cone ? pylCyl(qx, 0, 0, st.a, st.h, pylGlass()) : pylBox(qx, 0, 0, st.a, st.h, st.a, pylGlass()));
      if (lvl > .01) out.push(cone ? pylCyl(qx, 0, 0, st.a * .985, lvl, pylWater({ n: 40 })) : pylBox(qx, 0, 0, st.a * .985, lvl, st.a * .985, pylWater()));
      const P = st.pose, lvC = Math.cbrt(Math.max(0, st.cupLv));
      if (!P) cup(st, px, lvC).forEach(m => out.push(m));
      else { const f = p => pylRotZ(P.piv, P.th)(pylMove([P.dx, P.dy, 0])(p)); cup(st, px, lvC).forEach(m => out.push(pylXf(m, f))); }
      return out; },
    under: (st, V, pr) => { const [px, qx] = pos(st), w = wid(st); let s = pylFloor(V, px - w / 2 - 3.5, qx + w / 2 + 3.5, -w / 2 - 2.5, w / 2 + 2.5) + pylShadow(V, [qx, 0, 0], w * .62, w * .62);
      if (!st.pose) { const H0 = hc(st), y = H0 * .5, ww = (cone ? st.a : st.a / 2) * .5; s += pylShadow(V, [px, 0, 0], w * .45, w * .45);
        const ring = cone ? pylRing(24, ww * 1.02, y, px, 0) : [[px - ww, y, -ww], [px + ww, y, -ww], [px + ww, y, ww], [px - ww, y, ww]];
        s += `<path d="M${ring.map(p => pylF(pr(p))).join(' L')} Z" fill="none" stroke="#6E6890" stroke-width="2.4"/>`;
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v]) => { const top = [px + u * ww, y, v * ww], bot = [px + u * ww * 2.1, 0, v * ww * 2.1]; s += pylLn(pr(top), pr(bot), '#6E6890', 2.4); }); }
      return s; },
    over: (st, V, pr) => { const [px, qx] = pos(st), w = wid(st), H0 = hc(st); let s = '';
      [1, 2].forEach(j => { const y = st.h * j / 3, a = pr([qx + w / 2, y, w / 2]), b = pr([qx + w / 2 + .9, y, w / 2]); s += pylLn(a, b, '#9C97B6', 2) + pylT(b, `${j}/3`, PYL.fade, 'start', 'r4d-sm', 4, 5); });
      s += pylDimV(pr, qx + w / 2 + 2.6, w / 2, 0, st.h, `h = ${st.h}`, PYL.h, 1);
      const bl = pr([qx, 0, w / 2]); s += pylT(bl, cone ? `r = ${pylN(st.a)}` : `a = ${st.a}`, PYL.r, 'middle', 'r4d-sm', 0, 26);
      if (st.pose) { if (st.pose.pour) { const lip = pr(st.pose.lip), lvl = st.h * Math.min(1, st.lv / Vbig(st)), sur = pr([qx - w * .12, lvl, 0]); s += `<path d="M${pylF(lip)} Q${pylF([lip[0] + 6, (lip[1] + sur[1]) / 2])} ${pylF(sur)}" stroke="${PYL.water}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>`; } return s; }
      s += pylDimV(pr, px - w / 2 - 2.6, w / 2, 0, H0, `h = ${pylN(H0)}`, st.half ? PYL.r : PYL.h, -1);
      const rimR = pr([px + w / 2, H0, w / 2]), rimL = pr([qx - w / 2, st.h, w / 2]), eq = !st.half;
      s += pylLn(rimR, rimL, eq ? PYL.g : PYL.r, 2.6, '7 6') + pylT([(rimR[0] + rimL[0]) / 2, Math.min(rimR[1], rimL[1])], eq ? 'สูงเท่ากัน' : 'สูงไม่เท่ากัน', eq ? PYL.g : PYL.r, 'middle', 'r4d-sm', 0, -12);
      const tl = pr([px, H0, w / 2]); s += pylT(tl, cone ? `r = ${pylN(st.a)}` : `a = ${st.a}`, PYL.r, 'middle', 'r4d-sm', 0, -12);
      return s; },
    card: st => { const vb = Vbig(st), vs = Vsmall(st), lvl = st.h * Math.min(1, st.lv / vb), A = cone ? `22/7 × ${pylN(st.a)}²` : `${st.a} × ${st.a}`, frac = Math.round(st.lv / vs);
      const seg = Math.round(vb / vs), bars = Array.from({ length: seg }, (_, i) => `<i class="${i < frac ? 'on' : ''}"></i>`).join('');
      return `<div class="pyl-eq"><b style="color:#1F5F94">${nm[1]}</b> V = ${cone ? 'πr²h' : 'a × a × h'} = ${A} × ${st.h} = <b>${pylN(vb)}</b></div>`
        + `<div class="pyl-eq"><b style="color:#9A5B0B">${nm[0]}</b> V = ⅓ × ${A} × ${pylN(hc(st))} = <b>${pylN(vs)}</b></div>`
        + `<div class="pyl-bars" style="--n:${seg}">${bars}</div>`
        + `<div class="pyl-eq sm">เทแล้ว <b>${st.n}</b> ครั้ง · น้ำ ${pylN(st.lv)} ลบ.ซม. สูง ${pylN(lvl)} ซม.</div>`; },
    info: st => { const full = st.lv >= Vbig(st) - 1e-6;
      if (full && st.half) return `สูงแค่ครึ่งเดียว ต้องเท <b>${st.n} ครั้ง</b> — ⅓ ใช้ได้เมื่อ<b>ฐานเท่ากันและสูงเท่ากัน</b>เท่านั้น`;
      if (full) return `เท <b>${st.n} ครั้ง</b>เต็มพอดี → V ${nm[0]} = ⅓ × V ${nm[1]} = <b>⅓ × พื้นที่ฐาน × ความสูง</b>`;
      return st.n ? `เทแล้ว ${st.n} ครั้ง น้ำสูง ${st.n}/${Math.round(Vbig(st) / Vsmall(st))} ของ${nm[1]} — เทต่อจนเต็ม` : `ทาย: ต้องเทกี่ครั้ง${nm[1]}จึงเต็ม?`; },
    missions: [[`เทจน${nm[1]}เต็ม — นับว่ากี่ครั้ง`, st => st.fills.some(k => k.endsWith(',0'))], [`เปลี่ยนขนาด (${cone ? 'r' : 'a'} หรือ h) แล้วเทจนเต็มอีกครั้ง`, st => new Set(st.fills.filter(k => k.endsWith(',0'))).size >= 2], [`ลอง${nm[0]}ที่สูงแค่ครึ่งเดียว เทจนเต็ม`, st => st.fills.some(k => k.endsWith(',1'))]],
    ctl: api => { const reset = () => ({ lv: 0, n: 0, cupLv: 1, pose: null });
      const pour = () => { const st = api.st; if (st.busy) return; const vb = Vbig(st), vs = Vsmall(st);
        if (st.lv + vs > vb + 1e-6) { sfx.no(); return; }
        const [px, qx] = pos(st), w = wid(st), H0 = hc(st), lip0 = [px + w / 2, H0, 0], lipT = [qx - w * .32, st.h + .7, 0], d = s9sub(lipT, lip0), th = -1.15;
        api.set({ busy: 1 }, true);
        pylAnim(650, t => { const e = pylEase(t); api.set({ pose: { dx: d[0] * e, dy: d[1] * e, piv: lipT, th: 0, lip: lipT } }, true); }, () =>
          pylAnim(1100, t => { const e = pylEase(Math.min(1, t * 1.6)), th1 = th * e, pourT = Math.max(0, (t - .25) / .75); api.set({ pose: { dx: d[0], dy: d[1], piv: lipT, th: th1, lip: lipT, pour: pourT > 0 && pourT < 1 }, cupLv: 1 - pourT, lv: Math.min(vb, st.lv + vs * pourT) }, true); }, () =>
            pylAnim(600, t => { const e = pylEase(t); api.set({ pose: { dx: d[0] * (1 - e), dy: d[1] * (1 - e), piv: lipT, th: th * (1 - e), lip: lipT }, cupLv: 0 }, true); }, () => {
              const n = st.n + 1, lv = st.lv + vs, full = lv >= vb - 1e-6; sfx.pop(n + 2);
              api.set({ busy: 0, pose: null, n, lv, cupLv: full ? 1 : 0, fills: full ? [...st.fills, key(st)] : st.fills });
              if (!full) { api.set({ busy: 1 }, true); pylAnim(450, t => api.set({ cupLv: t }, true), () => api.set({ busy: 0 }, true)); } })));
      };
      const half = pylBtn(`${nm[0]}สูงครึ่งเดียว`, () => { if (api.st.busy) return; sfx.pop(4); api.set({ half: !api.st.half, ...reset() }); }, 'pyl-tg');
      const c = [pylStep(cone ? 'รัศมีฐาน r' : 'ด้านฐาน a', AV, 'a', api, v => pylN(v), reset), pylStep('ความสูง h', HV, 'h', api, v => v, reset),
        h('div', { class: 'pyl-bts' }, pylBtn('เทน้ำ', pour, 'primary pyl-go'), pylBtn('เทออก', () => { if (api.st.busy) return; sfx.tap(); api.set(reset()); }, 'pyl-rs'), half)];
      half.sync = st => half.classList.toggle('on', st.half); return c; } });
  return lab;
}

/* =========================================================
   ② ทรงกลม : กรวย : ทรงกระบอก = 2 : 1 : 3 — ครึ่งทรงกลม (ชาม) 2 ชาม + กรวย 1 ใบ เทลงทรงกระบอกที่ครอบทรงกลมพอดี (สูง 2r)
   ภาพใช้ขนาดเดียวกันทุกรัศมี (รูปคล้ายกัน) ตัวเลขเปลี่ยนตาม r
   ========================================================= */
function pylPourSph() {
  const R = 3, G = 2.6;
  const xs = [-(2 * R + G), 0, 2 * R + G], RV = [10.5, 21];
  const capV = d => Math.PI * d * d * (3 * R - d) / 3, capD = v => { let lo = 0, hi = R; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (capV(m) < v) lo = m; else hi = m; } return (lo + hi) / 2; };
  const bowl = (x, lv, wOnly) => { const out = [pylSphPart(x, R, 0, R, -Math.PI / 2, 0, pylGlass({ J: 8, n: 32 }))];
    if (lv > .004) { const d = capD(lv * capV(R)), p1 = Math.asin((d - R) / R); out.unshift(pylSphPart(x, R, 0, R * .985, -Math.PI / 2, p1, pylWater({ J: 10, n: 32, capTop: true }))); } return out; };
  const coneC = (x, lv) => { const out = [pylCone(x, 0, 0, R, 2 * R, pylGlass({ inv: true }))]; if (lv > .004) { const f = Math.cbrt(lv); out.unshift(pylCone(x, 0, 0, R * f, 2 * R * f, pylWater({ inv: true }))); } return out; };
  const lab = pylLab({
    cap: 'ชาม<b>ครึ่งทรงกลม</b> และ<b>กรวย</b> มีรัศมี r เท่ากับ<b>ทรงกระบอก</b> · กรวยและทรงกระบอกสูง 2r (ทรงกลมใส่ในทรงกระบอกได้พอดี) — กดปุ่มเพื่อเทน้ำ',
    st: { r: 21, u: 0, bowls: 0, cones: 0, cupA: 1, cupB: 1, pose: null },
    view: () => ({ k: 17, cen: [0, 3.2, 0], W: 600, H: 340, dy: 10 }),
    meshes: st => { const out = [], lvl = 2 * R * st.u / 3;
      out.push(pylCyl(xs[2], 0, 0, R, 2 * R, pylGlass()));
      if (lvl > .01) out.push(pylCyl(xs[2], 0, 0, R * .985, lvl, pylWater()));
      const P = st.pose, f = P ? p => pylRotZ(P.piv, P.th)(pylMove([P.dx, P.dy, 0])(p)) : null;
      const A = bowl(xs[0], st.cupA), B = coneC(xs[1], st.cupB);
      (P && P.who === 'a' ? A.map(m => pylXf(m, f)) : A).forEach(m => out.push(m)); (P && P.who === 'b' ? B.map(m => pylXf(m, f)) : B).forEach(m => out.push(m));
      return out; },
    under: (st, V, pr) => { let s = pylFloor(V, xs[0] - R - 2.5, xs[2] + R + 2.5, -R - 2, R + 2) + pylShadow(V, [xs[2], 0, 0], R * 1.2, R * 1.2) + pylShadow(V, [xs[0], 0, 0], R * .8, R * .8);
      if (!(st.pose && st.pose.who === 'b')) { const y = R, ww = R * .5, ring = pylRing(24, ww, y, xs[1], 0); s += `<path d="M${ring.map(p => pylF(pr(p))).join(' L')} Z" fill="none" stroke="#6E6890" stroke-width="2.4"/>`;
        [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + .6, top = [xs[1] + ww * Math.cos(a), y, ww * Math.sin(a)], bot = [xs[1] + ww * 2 * Math.cos(a), 0, ww * 2 * Math.sin(a)]; s += pylLn(pr(top), pr(bot), '#6E6890', 2.4); }); }
      return s; },
    over: (st, V, pr) => { let s = ''; [1, 2].forEach(j => { const y = 2 * R * j / 3, a = pr([xs[2] + R, y, 0]), b = pr([xs[2] + R + .8, y, 0]); s += pylLn(a, b, '#9C97B6', 2) + pylT(b, `${j}/3`, PYL.fade, 'start', 'r4d-sm', 4, 5); });
      s += pylDimV(pr, xs[2] + R + 2.4, 0, 0, 2 * R, '2r', PYL.h, 1);
      if (st.pose && st.pose.pour) { const lip = pr(st.pose.lip), sur = pr([xs[2] - R * .2, 2 * R * st.u / 3, 0]); s += `<path d="M${pylF(lip)} Q${pylF([lip[0] + 6, (lip[1] + sur[1]) / 2])} ${pylF(sur)}" stroke="${PYL.water}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>`; }
      if (!st.pose) { s += pylT(pr([xs[0], 0, R]), 'ครึ่งทรงกลม', '#C2185B', 'middle', 'r4d-sm', 0, 26) + pylT(pr([xs[1], 0, R]), 'กรวย', '#2F7DBA', 'middle', 'r4d-sm', 0, 26) + pylT(pr([xs[2], 0, R]), 'ทรงกระบอก', PYL.ink, 'middle', 'r4d-sm', 0, 26);
        const c = pr([xs[0], R, 0]), e = pr([xs[0] + R, R, 0]); s += pylLn(c, e, PYL.r, 2.6) + pylT([(c[0] + e[0]) / 2, c[1]], 'r', PYL.r, 'middle', 'r4d-sm', 0, -8); }
      return s; },
    card: st => { const r = st.r, cyl = pylPI * r * r * 2 * r, sph = 4 / 3 * pylPI * r ** 3, cn = cyl / 3, bars = [0, 1, 2].map(i => `<i class="${i < st.u ? 'on' : ''}"></i>`).join('');
      return `<div class="pyl-eq"><b>ทรงกระบอก</b> πr² × 2r = 22/7 × ${pylN(r)}² × ${pylN(2 * r)} = <b>${pylN(cyl)}</b></div>`
        + `<div class="pyl-eq"><b style="color:#A8104A">ทรงกลม</b> ⁴⁄₃πr³ = <b>${pylN(sph)}</b> <span class="pyl-dim">(ครึ่งละ ${pylN(sph / 2)})</span></div>`
        + `<div class="pyl-eq"><b style="color:#1F5F94">กรวย</b> ⅓πr² × 2r = <b>${pylN(cn)}</b></div>`
        + `<div class="pyl-bars" style="--n:3">${bars}</div><div class="pyl-eq sm">ชาม ${st.bowls} ครั้ง · กรวย ${st.cones} ครั้ง</div>`; },
    info: st => st.u >= 3 ? 'ทรงกลม (2 ชาม = ⅔) + กรวย (⅓) = ทรงกระบอกพอดี → <b>กรวย : ทรงกลม : ทรงกระบอก = 1 : 2 : 3</b> ดังนั้น ทรงกลม = ⅔ × πr² × 2r = <b>⁴⁄₃πr³</b>'
      : st.bowls >= 2 ? 'ทรงกลม 1 ลูก (ครึ่งทรงกลม 2 ชาม) ได้ <b>⅔</b> ของทรงกระบอก — ยังขาด ⅓' : st.u ? `น้ำสูง ${st.u}/3 ของทรงกระบอก` : 'ทาย: ทรงกลม 1 ลูก เทได้กี่ส่วนของทรงกระบอก?',
    missions: [['เทครึ่งทรงกลม 2 ชาม (= ทรงกลม 1 ลูก)', st => st.bowls >= 2], ['เทกรวยเติมจนเต็มพอดี', st => st.u >= 3 && st.cones >= 1]],
    ctl: api => { const pour = who => () => { const st = api.st; if (st.busy || st.u >= 3) { sfx.no(); return; }
        const x0 = who === 'a' ? xs[0] : xs[1], top = who === 'a' ? R : 2 * R, lip0 = [x0 + R, top, 0], lipT = [xs[2] - R * .3, 2 * R + .9, 0], d = s9sub(lipT, lip0), th = who === 'a' ? -1.35 : -1.2, ck = who === 'a' ? 'cupA' : 'cupB';
        api.set({ busy: 1 }, true);
        pylAnim(600, t => { const e = pylEase(t); api.set({ pose: { who, dx: d[0] * e, dy: d[1] * e, piv: lipT, th: 0, lip: lipT } }, true); }, () =>
          pylAnim(1000, t => { const e = pylEase(Math.min(1, t * 1.6)), pt = Math.max(0, (t - .25) / .75); api.set({ pose: { who, dx: d[0], dy: d[1], piv: lipT, th: th * e, lip: lipT, pour: pt > 0 && pt < 1 }, [ck]: 1 - pt, u: st.u + pt }, true); }, () =>
            pylAnim(550, t => { const e = pylEase(t); api.set({ pose: { who, dx: d[0] * (1 - e), dy: d[1] * (1 - e), piv: lipT, th: th * (1 - e), lip: lipT }, [ck]: 0 }, true); }, () => {
              const u = st.u + 1; sfx.pop(u + 2); api.set({ busy: 0, pose: null, u, bowls: st.bowls + (who === 'a'), cones: st.cones + (who === 'b') });
              api.set({ busy: 1 }, true); pylAnim(400, t => api.set({ [ck]: t }, true), () => api.set({ busy: 0 }, true)); })));
      };
      return [pylStep('รัศมี r', RV, 'r', api, v => pylN(v)), h('div', { class: 'pyl-bts' }, pylBtn('เทครึ่งทรงกลม', pour('a'), 'primary pyl-go pyl-ga'), pylBtn('เทกรวย', pour('b'), 'primary pyl-go pyl-gb'), pylBtn('เทออก', () => { if (api.st.busy) return; sfx.tap(); api.set({ u: 0, bowls: 0, cones: 0 }); }, 'pyl-rs'))]; } });
  return lab;
}

/* =========================================================
   ③ ทำไมต้อง ⅓ — ลูกบาศก์ 1 ลูก แบ่งเป็นพีระมิดที่เท่ากันทุกประการ 3 ชิ้น (ยอดร่วมกันที่มุมเดียว)
   แต่ละชิ้น: ฐาน a × a (หน้าหนึ่งของลูกบาศก์) สูง a → V = a³ ÷ 3 = ⅓ × a² × a
   ========================================================= */
function pylCube3() {
  const COL = ['#F7A1BE', '#FFD27A', '#7EDDB8'], NM = ['ชมพู', 'เหลือง', 'เขียว'], U = [[0, 0, 1], [1, 0, 0], [1, 0, 0]], TH = [-Math.PI / 2, 0, Math.PI / 2];
  const raw = (s, i) => [...[[[s, 0, 0], [s, s, 0], [s, s, s], [s, 0, s]], [[0, 0, 0], [s, 0, 0], [s, 0, s], [0, 0, s]], [[0, 0, s], [s, 0, s], [s, s, s], [0, s, s]]][i], [0, s, 0]];
  const ang = (V, bc) => Math.atan2(V[4][2] - bc[2], V[4][0] - bc[0]);
  /* ท่าสุดท้าย: หมุนให้ฐานอยู่ล่าง หันยอดไปทางเดียวกับชิ้นที่ 2 แล้ววางเรียงกัน */
  const fin = s => [0, 1, 2].map(i => { const c0 = [s / 2, s / 2, s / 2]; let V = raw(s, i).map(p => s9rodr(p, c0, U[i], TH[i])); const bc = s9mean(V.slice(0, 4)), want = ang(raw(s, 1), s9mean(raw(s, 1).slice(0, 4))), phi = ang(V, bc) - want;
    V = V.map(p => s9rodr(p, bc, [0, 1, 0], phi)); const b2 = s9mean(V.slice(0, 4)), X = (i - 1) * 1.45 * s; return { phi, D: [X - b2[0] + s / 2, -Math.min(...V.map(p => p[1])), -b2[2] + s / 2] }; });
  const piece = (s, i, t, sel, F) => { const c0 = [s / 2, s / 2, s / 2]; let V = raw(s, i).map(p => s9rodr(p, c0, U[i], TH[i] * t)); const bc = s9mean(V.slice(0, 4));
    V = V.map(p => s9rodr(p, bc, [0, 1, 0], F[i].phi * t)).map(p => [p[0] - s / 2 + F[i].D[0] * t, p[1] + F[i].D[1] * t + Math.sin(Math.PI * t) * s * .45, p[2] - s / 2 + F[i].D[2] * t]);
    const col = sel == null || sel === i ? COL[i] : '#E9E6F2', Fc = [{ v: [0, 1, 2, 3], col, hard: true }, ...[0, 1, 2, 3].map(j => ({ v: [j, (j + 1) % 4, 4], col, hard: true }))];
    return pylMesh(V, Fc, s9mean(V), { dash: t > .99 }); };
  return pylLab({
    cap: 'ลูกบาศก์ 1 ลูก ตัดเป็น<b>พีระมิด 3 ชิ้น</b> ที่มียอดร่วมกันที่มุมบน — กด <b>แยกชิ้น</b> ให้แต่ละชิ้นวางตั้งบนฐาน แล้วแตะดูทีละชิ้น',
    yaw: .42, pitch: .36, st: { a: 6, t: 0, sel: null, seen: [], apart: 0, back: 0 },
    view: st => ({ k: (300 / (1.8 * st.a)) * (1 - st.t) + (300 / (3.3 * st.a)) * st.t, cen: [0, st.a * .5, 0], W: 600, H: 340, dy: 4 }),
    meshes: st => { const F = fin(st.a); return [0, 1, 2].map(i => piece(st.a, i, st.t, st.sel, F)); },
    under: (st, V, pr) => st.t > .99 ? pylFloor(V, -2.3 * st.a, 2.3 * st.a, -1.1 * st.a, 1.1 * st.a) : '',
    over: (st, V, pr) => { if (st.t < .99) return ''; const s = st.a, F = fin(s); let o = '';
      [0, 1, 2].forEach(i => { const m = piece(s, i, 1, null, F), A = m.V[4], foot = [A[0], 0, A[2]], base = m.V.slice(0, 4).map(pr), on = st.sel === i;
        if (on) o += `<path d="M${base.map(pylF).join(' L')} Z" fill="none" stroke="${PYL.r}" stroke-width="3.4"/>` + pylLn(pr(A), pr(foot), PYL.h, 4, '8 6') + pylT(pr([A[0], s / 2, A[2]]), `สูง ${s}`, PYL.h, 'end', 'r4d-sm', -10, 4) + pylT(pr(s9mean(m.V.slice(0, 4))), `${s} × ${s}`, '#B0174A', 'middle', 'r4d-sm', 0, 26);
        o += pylT(pr([s9mean(m.V.slice(0, 4))[0], 0, s * .9]), `ชิ้นที่ ${i + 1}`, PYL.ink, 'middle', 'r4d-sm', 0, 26); });
      return o; },
    card: st => { const a = st.a, v = a ** 3; return `<div class="pyl-eq"><b>ลูกบาศก์</b> V = a³ = ${a} × ${a} × ${a} = <b>${v}</b></div><div class="pyl-eq">พีระมิด 3 ชิ้น <b>เท่ากันทุกประการ</b></div>`
      + `<div class="pyl-eq"><b style="color:#9A5B0B">1 ชิ้น</b> = ${v} ÷ 3 = <b>${v / 3}</b></div><div class="pyl-eq">= ⅓ × (${a} × ${a}) × ${a} = <b>⅓ × พื้นที่ฐาน × สูง</b></div>`; },
    info: st => st.t < .99 ? (st.apart ? 'ประกอบกลับเป็นลูกบาศก์พอดี ไม่มีช่องว่าง ไม่ซ้อนกัน' : 'ทาย: พีระมิดแต่ละชิ้นมีปริมาตรเท่าใดของลูกบาศก์?')
      : st.sel == null ? 'วางเรียงกันแล้ว ทั้ง 3 ชิ้นหน้าตาเหมือนกัน — แตะปุ่มชิ้นที่ 1, 2, 3 ดูฐานและความสูง' : `ชิ้นสี${NM[st.sel]}: ฐาน ${st.a} × ${st.a} (หน้าหนึ่งของลูกบาศก์) สูง ${st.a} เท่ากับด้านของลูกบาศก์`,
    missions: [['แยกชิ้นออก', st => st.apart], ['แตะดูครบทั้ง 3 ชิ้น', st => st.seen.length >= 3], ['ประกอบกลับเป็นลูกบาศก์', st => st.back]],
    ctl: api => { const go = to => () => { const st = api.st; if (st.busy || st.t === to) return; sfx.pop(to ? 5 : 3); api.set({ busy: 1, sel: null }, true);
        pylAnim(1500, t => api.set({ t: to ? pylEase(t) : 1 - pylEase(t) }, true), () => api.set({ busy: 0, t: to, apart: api.st.apart || to === 1, back: api.st.back || (api.st.apart && to === 0) })); };
      const pick = i => pylBtn(`ชิ้นที่ ${i + 1}`, () => { const st = api.st; if (st.busy) return; if (st.t < .99) { sfx.no(); return; } sfx.pop(i + 3); api.set({ sel: i, seen: st.seen.includes(i) ? st.seen : [...st.seen, i] }); }, 'pyl-pc');
      const P = [0, 1, 2].map(pick); P.forEach((b, i) => { b.style.borderColor = COL[i]; b.sync = st => b.classList.toggle('on', st.sel === i); });
      return [pylStep('ด้านลูกบาศก์ a', [3, 6, 9], 'a', api, v => v, () => ({ t: 0, sel: null })), h('div', { class: 'pyl-bts' }, pylBtn('แยกชิ้น', go(1), 'primary pyl-go'), pylBtn('ประกอบกลับ', go(0), 'pyl-rs')), h('div', { class: 'pyl-bts' }, ...P)]; } });
}

/* =========================================================
   ④ ความสูงเอียง: สามเหลี่ยมมุมฉากที่ซ่อนอยู่ในพีระมิด/กรวย (h, ครึ่งด้านฐาน/รัศมี, l) — ปรับค่าแล้วดู l เปลี่ยน
   ========================================================= */
function pylSlant(mode = 'pyr') {
  const cone = mode === 'cone', nb = cone ? 'r' : 'a/2', SV = [1, 2, 3, 4, 5, 6, 7, 8], HV = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const tri = st => { const s = st.s, hh = st.v, l = Math.hypot(s, hh), W = 220, H = 166, k = Math.min(140 / Math.max(s, 1), 118 / Math.max(hh, 1), 26), ox = 50, oy = 135, A = [ox, oy - hh * k], M = [ox + s * k, oy];
    return `<svg viewBox="0 0 ${W} ${H}" class="pyl-tri" aria-hidden="true"><path d="M${ox} ${oy} L${pylF(A)} L${pylF(M)} Z" fill="#EFE9FF" stroke="${PYL.ink}" stroke-width="1.5"/>${pylLn([ox, oy], A, PYL.h, 3.4, '6 4')}${pylLn([ox, oy], M, PYL.r, 3.4)}${pylLn(A, M, PYL.l, 4)}<path d="M${ox + 10} ${oy} V${oy - 10} H${ox}" fill="none" stroke="${PYL.ink}" stroke-width="1.6"/>`
      + pylT([ox - 6, (oy + A[1]) / 2 + 5], `h = ${hh}`, PYL.h, 'end') + pylT([(ox + M[0]) / 2, oy + 4], `${nb} = ${s}`, PYL.r, 'middle', 'r4d-sm', 0, 12) + pylT([(A[0] + M[0]) / 2, (A[1] + M[1]) / 2], `l ${Number.isInteger(l) ? '=' : '≈'} ${pylN(l)}`, PYL.l, 'start', 'r4d-sm', 8, -4) + '</svg>'; };
  return pylLab({
    cap: `ใน${cone ? 'กรวย' : 'พีระมิด'}มี<b>สามเหลี่ยมมุมฉาก</b>ซ่อนอยู่ (สีม่วงอ่อน) — ปรับ <b>${nb}</b> และ <b>h</b> แล้วดูความสูงเอียง <b>l</b> · ลากภาพเพื่อหมุนดู`,
    yaw: .35, pitch: .3, st: { s: 3, v: 4, seen: [] },
    view: st => ({ k: Math.min(42, 265 / Math.max(st.s * 2.2, st.v * 1.25, 4)), cen: [0, st.v * .5, 0], W: 600, H: 350, dy: 8 }),
    meshes: st => [cone ? pylCone(0, 0, 0, st.s, st.v, { col: PYL.cone, op: .42, two: true, line: '#4C7FB8', lw: 1.8 }) : pylPyr(0, 0, 0, 2 * st.s, st.v, { col: PYL.pyr, op: .42, two: true, line: '#B07A2A', lw: 1.8 })],
    over: (st, V, pr) => { const O = [0, 0, 0], A = [0, st.v, 0], M = [st.s, 0, 0], P = [O, A, M].map(pr), q = .16 * Math.max(st.s, st.v) / 3;
      return `<path d="M${P.map(pylF).join(' L')} Z" fill="${PYL.h}" fill-opacity=".16"/>` + pylLn(P[0], P[1], PYL.h, 3.4, '7 5') + pylLn(P[0], P[2], PYL.r, 3.4) + pylLn(P[1], P[2], PYL.l, 4.2)
        + `<path d="M${pylF(pr([q, 0, 0]))} L${pylF(pr([q, q, 0]))} L${pylF(pr([0, q, 0]))}" fill="none" stroke="${PYL.ink}" stroke-width="1.8"/>`
        + pylT(pr([0, st.v / 2, 0]), 'h', PYL.h, 'end', 'r4d-tx', -8, 5) + pylT(pr([st.s / 2, 0, 0]), nb, PYL.r, 'middle', 'r4d-tx', 0, 22) + pylT(pr([st.s / 2, st.v / 2, 0]), 'l', PYL.l, 'start', 'r4d-tx', 10, 0)
        + `<circle cx="${P[1][0]}" cy="${P[1][1]}" r="5" fill="${PYL.r}"/><circle cx="${P[0][0]}" cy="${P[0][1]}" r="4" fill="${PYL.ink}"/>`; },
    card: st => { const s = st.s, v = st.v, L2 = s * s + v * v, l = Math.sqrt(L2); return `<div class="pyl-tw">${tri(st)}</div><div class="pyl-eq">l² = h² + ${nb === 'r' ? 'r²' : '(a/2)²'} = ${v * v} + ${s * s} = <b>${L2}</b></div>`
      + `<div class="pyl-eq">l = √${L2} ${Number.isInteger(l) ? `= <b style="color:${PYL.g}">${l} ✓</b>` : `≈ <b>${pylN(l)}</b>`}</div>`; },
    info: st => { const l = Math.hypot(st.s, st.v); return `${cone ? 'r' : 'ครึ่งด้านฐาน'} = ${st.s}, h = ${st.v}, l ${Number.isInteger(l) ? '=' : '≈'} ${pylN(l)} — <b>l ยาวกว่า h เสมอ</b> (l เป็นด้านตรงข้ามมุมฉาก)`; },
    missions: [['ทำให้ l = 5 พอดี', st => Math.hypot(st.s, st.v) === 5], [cone ? 'ทำกรวยที่ r = 6, h = 8 ดูค่า l' : 'ทำ a/2 = 6, h = 8 ดูค่า l', st => st.s === 6 && st.v === 8], ['หาชุดที่ l เป็นจำนวนเต็มอีกชุด (ไม่ใช่ 2 ชุดแรก)', st => st.seen.some(k => !['3,4', '4,3', '6,8'].includes(k))]],
    ctl: api => { const mark = () => { const st = api.st, l = Math.hypot(st.s, st.v), k = st.s + ',' + st.v; return Number.isInteger(l) && !st.seen.includes(k) ? { seen: [...st.seen, k] } : {}; };
      const S = pylStep(cone ? 'รัศมี r' : 'ครึ่งด้านฐาน a/2', SV, 's', api, v => v), Hh = pylStep('ความสูง h', HV, 'v', api, v => v);
      const wrap = (el, key) => { [el.children[1], el.children[3]].forEach((b, j) => { const f = b.onclick; b.onclick = e => { f(e); api.set(mark()); }; }); return el; };
      return [wrap(S), wrap(Hh)]; } });
}

/* =========================================================
   ⑤ คลี่พีระมิดฐานจัตุรัสเป็นรูปคลี่ 3 มิติ — หน้าข้างพับลงรอบสันฐาน · ความสูงของสามเหลี่ยมในรูปคลี่ = l
   ========================================================= */
function pylFold() {
  const TR = [[6, 4, 5], [10, 12, 13], [16, 15, 17]], COLS = ['#FFD6A5', '#F6C27F', '#FFD6A5', '#F6C27F'];
  return pylLab({
    cap: 'กด <b>คลี่ออก</b> ให้หน้าข้างพับลงจนแบน — ความสูงของสามเหลี่ยมในรูปคลี่คือ<b>ความสูงเอียง l</b> ไม่ใช่ h · ลากภาพเพื่อหมุนดู',
    yaw: .5, pitch: .62, st: { i: 1, t: 0, flats: [], back: 0 },
    view: st => { const [a, , l] = TR[st.i]; return { k: 420 / (a + 2 * l), cen: [0, (1 - st.t) * TR[st.i][1] * .35, 0], W: 600, H: 350, dy: 10 }; },
    meshes: st => { const [a, hh] = TR[st.i], net = s9netPyr(4, a, hh), F = s9fold(net, st.t);
      return F.map((f, j) => pylMesh(f.P, [{ v: f.P.map((_, i) => i), col: j ? COLS[(j - 1) % 4] : PYL.base, hard: true }], s9mean(f.P), { two: true, both: true, zb: j ? 0 : -.01 })); },
    over: (st, V, pr) => { const [a, hh, l] = TR[st.i]; let s = '';
      if (st.t > .98) { const net = s9netPyr(4, a, hh), F = s9fold(net, 1), f = F[1], m = s9mean([f.P[0], f.P[1]]), tip = f.P[2];
        s += pylLn(pr(m), pr(tip), PYL.l, 4) + pylT(pr(s9mean([m, tip])), `l = ${l}`, PYL.l, 'start', 'r4d-sm', 10, 4) + pylT(pr([0, 0, 0]), `${a} × ${a}`, '#B0174A', 'middle', 'r4d-sm', 0, 5);
        F.slice(2).forEach(g => { s += pylT(pr(s9mean(g.P)), `½×${a}×${l}`, '#8A5A12', 'middle', 'r4d-sm', 0, 5); }); }
      else if (st.t < .02) { s += pylLn(pr([0, 0, 0]), pr([0, hh, 0]), PYL.h, 3, '7 5') + pylT(pr([0, hh / 2, 0]), `h = ${hh}`, PYL.h, 'end', 'r4d-sm', -8, 4); }
      return s; },
    card: st => { const [a, hh, l] = TR[st.i], f1 = a * l / 2; return `<div class="pyl-eq"><b style="color:#A8104A">ฐาน</b> ${a} × ${a} = <b>${a * a}</b></div><div class="pyl-eq"><b style="color:#9A5B0B">หน้าข้าง 1 หน้า</b> ½ × ${a} × ${l} = <b>${f1}</b></div>`
      + `<div class="pyl-eq">ผิวข้าง 4 หน้า = <b>${4 * f1}</b></div><div class="pyl-eq">ผิวทั้งหมด = ${a * a} + ${4 * f1} = <b>${a * a + 4 * f1}</b> ตร.หน่วย</div><div class="pyl-eq sm">h = ${hh} ใช้หาปริมาตร ไม่ใช้หาพื้นที่หน้าข้าง</div>`; },
    info: st => st.t > .98 ? 'รูปคลี่ = ฐาน 1 รูป + สามเหลี่ยม 4 รูปที่เท่ากัน → <b>ผิวทั้งหมด = a² + 4 × ½al</b>' : st.t < .02 ? 'หน้าข้างทั้ง 4 หน้าพับขึ้นไปพบกันที่จุดยอด' : 'กำลังพับ…',
    missions: [['คลี่ออกจนแบน', st => st.flats.length >= 1], ['เปลี่ยนขนาดแล้วคลี่อีกครั้ง', st => new Set(st.flats).size >= 2], ['พับกลับเป็นพีระมิด', st => st.back]],
    ctl: api => { const go = to => () => { const st = api.st; if (st.busy || st.t === to) return; sfx.pop(to ? 5 : 3); api.set({ busy: 1 }, true);
        pylAnim(1200, t => api.set({ t: to ? pylEase(t) : 1 - pylEase(t) }, true), () => { const s2 = api.st; api.set({ busy: 0, t: to, flats: to ? [...s2.flats, s2.i] : s2.flats, back: s2.back || (to === 0 && s2.flats.length > 0) }); }); };
      return [pylStep('ขนาด (a, l)', [0, 1, 2], 'i', api, i => `${TR[i][0]}, ${TR[i][2]}`, () => ({ t: 0 })), h('div', { class: 'pyl-bts' }, pylBtn('คลี่ออก', go(1), 'primary pyl-go'), pylBtn('พับกลับ', go(0), 'pyl-rs'))]; } });
}

/* =========================================================
   ⑥ คลี่ผิวข้างกรวย (3 มิติ) → รูปเสี้ยววงกลม รัศมี l ส่วนโค้ง 2πr · พื้นที่ = (r/l) × πl² = πrl
   ========================================================= */
const PYL_FR = { 3.5: '¼', 7: '½', 10.5: '¾' };
function pylUnroll() {
  const L = 14, RV = [3.5, 7, 10.5], N = 36, J = 5;
  const surf = (r, t) => { const hh = Math.sqrt(L * L - r * r), A = [0, hh, 0], g = [0, -hh / L, r / L], e = [1, 0, 0], V = [], F = [];
    for (let i = 0; i <= N; i++) { const ps = -Math.PI + 2 * Math.PI * i / N, ph = ps * r / L;
      for (let j = 0; j <= J; j++) { const s = L * j / J, C = [A[0] + s / L * r * Math.sin(ps), A[1] - s / L * hh, A[2] + s / L * r * Math.cos(ps)], Fp = [A[0] + s * (Math.cos(ph) * g[0] + Math.sin(ph) * e[0]), A[1] + s * (Math.cos(ph) * g[1]), A[2] + s * (Math.cos(ph) * g[2])]; V.push(C.map((c, k) => c * (1 - t) + Fp[k] * t)); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < J; j++) { const a = i * (J + 1) + j; F.push({ v: [a, a + 1, a + J + 2, a + J + 1], col: PYL.cone, hard: false }); }
    return pylMesh(V, F, [0, hh / 3, -r * .3], { two: true, line: '#3F78B4', lw: 1.8 }); };
  return pylLab({
    cap: 'กด <b>คลี่ออก</b> ตัดผิวข้างของกรวยตามแนวด้านหลังแล้วแผ่ออก — ได้<b>รูปเสี้ยววงกลม</b> รัศมี = ความสูงเอียง l · ลากภาพเพื่อหมุนดู',
    yaw: .25, pitch: .32, st: { r: 7, t: 0, seen: [] },
    view: () => ({ k: 13.5, cen: [0, 6, 2], W: 600, H: 350, dy: 0 }),
    meshes: st => { const hh = Math.sqrt(L * L - st.r * st.r); return [pylCyl(0, -.05, 0, st.r, .05, { col: PYL.base, n: 40 }), surf(st.r, st.t)]; },
    over: (st, V, pr) => { if (st.t < .98) return ''; const hh = Math.sqrt(L * L - st.r * st.r), A = [0, hh, 0], g = [0, -hh / L, st.r / L], ph = Math.PI * st.r / L, end = [L * Math.sin(ph), hh + L * Math.cos(ph) * g[1], L * Math.cos(ph) * g[2]], mid = [0, hh + L * g[1], L * g[2]];
      return pylLn(pr(A), pr(end), PYL.l, 4) + pylT(pr(s9mean([A, end])), `l = ${L}`, PYL.l, 'start', 'r4d-sm', 10, 0) + pylT(pr(mid), `ส่วนโค้ง 2πr = ${pylN(2 * pylPI * st.r)}`, PYL.r, 'middle', 'r4d-sm', 0, 24); },
    card: st => { const r = st.r, arc = 2 * pylPI * r, big = 2 * pylPI * L, fr = r / L, circ = pylPI * L * L; return `<div class="pyl-eq">ส่วนโค้ง = เส้นรอบฐาน 2πr = <b>${pylN(arc)}</b></div><div class="pyl-eq">วงกลมรัศมี l ทั้งวง: รอบ ${pylN(big)} · พื้นที่ πl² = ${pylN(circ)}</div>`
      + `<div class="pyl-eq">ได้ ${pylN(arc)} ÷ ${pylN(big)} = <b>${PYL_FR[r]}</b> ของวงกลม</div><div class="pyl-eq">พื้นที่ = ${PYL_FR[r]} × ${pylN(circ)} = <b>${pylN(fr * circ)}</b></div><div class="pyl-eq">πrl = 22/7 × ${pylN(r)} × ${L} = <b style="color:${PYL.g}">${pylN(pylPI * r * L)}</b> ✓</div>`; },
    info: st => st.t > .98 ? 'รูปเสี้ยววงกลมนี้คือผิวข้างของกรวย → <b>พื้นที่ผิวข้าง = πrl</b>' : st.t < .02 ? 'ผิวข้างของกรวยคลี่ออกได้เป็นรูปอะไร?' : 'กำลังคลี่…',
    missions: [['คลี่ผิวข้างออกจนสุด', st => st.seen.length >= 1], ['เปลี่ยนรัศมีแล้วคลี่อีกครั้ง', st => st.seen.length >= 2]],
    ctl: api => { const go = to => () => { const st = api.st; if (st.busy || st.t === to) return; sfx.pop(to ? 5 : 3); api.set({ busy: 1 }, true);
        pylAnim(1300, t => api.set({ t: to ? pylEase(t) : 1 - pylEase(t) }, true), () => { const s2 = api.st; api.set({ busy: 0, t: to, seen: to && !s2.seen.includes(s2.r) ? [...s2.seen, s2.r] : s2.seen }); }); };
      return [pylStep('รัศมีฐาน r (l = 14)', RV, 'r', api, v => pylN(v), () => ({ t: 0 })), h('div', { class: 'pyl-bts' }, pylBtn('คลี่ออก', go(1), 'primary pyl-go'), pylBtn('ม้วนกลับ', go(0), 'pyl-rs'))]; } });
}

/* =========================================================
   ⑦ ส่วนประกอบ: หมุนดูแล้วแตะชื่อ → ส่วนนั้นเด่นขึ้น (พีระมิดเปลี่ยนรูปฐานได้ · กรวย · ทรงกลม)
   ========================================================= */
function pylParts(kind = 'pyr') {
  const sph = kind === 'sph', cone = kind === 'cone', HL = '#7EDDB8';
  const PARTS = sph ? [['จุดศูนย์กลาง', 'จุดตรงกลาง ห่างจากผิวทุกจุดเท่ากัน'], ['รัศมี', 'จากจุดศูนย์กลางถึงผิว ยาวเท่ากันทุกทิศ'], ['เส้นผ่านศูนย์กลาง', 'ผ่านจุดศูนย์กลาง ยาว 2 เท่าของรัศมี'], ['ผิวโค้ง', 'ไม่มีหน้าแบน ไม่มีสัน ไม่มีจุดยอด']]
    : cone ? [['ฐาน', 'วงกลม 1 ฐาน'], ['ผิวข้าง', 'ผิวโค้งจากขอบฐานไปจุดยอด'], ['จุดยอด', 'ปลายแหลมของกรวย'], ['ความสูง', 'h ตั้งฉากกับฐาน (เส้นประ)'], ['ความสูงเอียง', 'l จากจุดยอดถึงขอบฐาน']]
    : [['ฐาน', 'รูปหลายเหลี่ยม 1 หน้า'], ['หน้าข้าง', 'รูปสามเหลี่ยม พบกันที่จุดยอด'], ['สัน', 'เส้นที่หน้า 2 หน้ามาพบกัน'], ['จุดยอด', 'จุดที่สันมาพบกัน']];
  return pylLab({
    cap: sph ? 'ลากหมุนดูทรงกลม แล้วแตะชื่อส่วนประกอบให้ครบ' : cone ? 'ลากหมุนดูกรวย แล้วแตะชื่อส่วนประกอบให้ครบ' : 'ลากหมุนดูพีระมิด เปลี่ยนรูปฐาน แล้วแตะชื่อส่วนประกอบให้ครบ',
    yaw: .5, pitch: .4, st: { n: 4, sel: -1, seen: [], ns: [4] },
    view: () => ({ k: sph ? 34 : 30, cen: [0, sph ? 0 : 2.2, 0], W: 560, H: 330, dy: sph ? 0 : 6 }),
    meshes: st => { const p = PARTS[st.sel] ? PARTS[st.sel][0] : '';
      if (sph) return [pylSphPart(0, 0, 0, 4, -Math.PI / 2, Math.PI / 2, { col: p === 'ผิวโค้ง' ? HL : PYL.sph, op: p === 'ผิวโค้ง' ? 1 : .55, two: true, J: 14, n: 32, line: '#B0632F' })];
      if (cone) { const m = pylCone(0, 0, 0, 3, 4.5, { col: p === 'ผิวข้าง' ? HL : PYL.cone, base: p === 'ฐาน' ? '#F7A1BE' : '#CFE5F7', op: ['ความสูง', 'ความสูงเอียง'].includes(p) ? .45 : 1, two: ['ความสูง', 'ความสูงเอียง'].includes(p), dash: true }); return [m]; }
      const m = pylPyr(0, 0, 0, st.n > 4 ? 3 : 4.2, 4.6, { n: st.n, col: p === 'หน้าข้าง' ? HL : PYL.pyr, base: p === 'ฐาน' ? '#F7A1BE' : '#FBE3CB', dash: true }); return [m]; },
    over: (st, V, pr) => { const p = PARTS[st.sel] ? PARTS[st.sel][0] : ''; let s = '';
      if (sph) { const O = pr([0, 0, 0]), E = pr([4, 0, 0]), W2 = pr([-4, 0, 0]); if (p === 'จุดศูนย์กลาง' || p === 'รัศมี' || p === 'เส้นผ่านศูนย์กลาง') s += `<circle cx="${O[0]}" cy="${O[1]}" r="7" fill="${PYL.ink}" stroke="#fff" stroke-width="2"/>`;
        if (p === 'รัศมี') s += pylLn(O, E, PYL.r, 4.4) + pylT(s9mean([O, E]), 'r', PYL.r, 'middle', 'r4d-tx', 0, -10);
        if (p === 'เส้นผ่านศูนย์กลาง') s += pylLn(W2, E, PYL.l, 4.4) + pylT(O, 'd = 2r', PYL.l, 'middle', 'r4d-tx', 0, -12);
        if (p === 'จุดศูนย์กลาง') s += pylT(O, 'O', PYL.ink, 'middle', 'r4d-tx', 0, -14); return s; }
      if (cone) { const A = pr([0, 4.5, 0]), O = pr([0, 0, 0]), M = pr([3 * Math.sin(.6), 0, 3 * Math.cos(.6)]);
        if (p === 'จุดยอด') s += `<circle cx="${A[0]}" cy="${A[1]}" r="9" fill="${PYL.r}" stroke="#fff" stroke-width="3"/>`;
        if (p === 'ความสูง') s += pylLn(A, O, PYL.h, 4, '8 6') + pylT(s9mean([A, O]), 'h', PYL.h, 'end', 'r4d-tx', -10, 4);
        if (p === 'ความสูงเอียง') s += pylLn(A, M, PYL.l, 4.6) + pylT(s9mean([A, M]), 'l', PYL.l, 'start', 'r4d-tx', 12, 0);
        if (p === 'ฐาน') { const ring = pylRing(40, 3, 0).map(pr); s += `<path d="M${ring.map(pylF).join(' L')} Z" fill="none" stroke="${PYL.r}" stroke-width="4"/>`; } return s; }
      const m = pylPyr(0, 0, 0, st.n > 4 ? 3 : 4.2, 4.6, { n: st.n }), P = m.V.map(pr), n = st.n;
      if (p === 'สัน') { for (let i = 0; i < n; i++) { s += pylLn(P[i], P[(i + 1) % n], PYL.r, 4.6) + pylLn(P[i], P[n], PYL.r, 4.6); } }
      if (p === 'จุดยอด') P.forEach((q, i) => { s += `<circle cx="${q[0]}" cy="${q[1]}" r="${i === n ? 9 : 7}" fill="#7C3AED" stroke="#fff" stroke-width="2.5"/>`; });
      return s; },
    card: st => sph ? `<div class="pyl-eq">ทรงกลม: จุดศูนย์กลาง 1 จุด</div><div class="pyl-eq">รัศมี r ยาวเท่ากันทุกทิศ</div><div class="pyl-eq">d = 2r</div><div class="pyl-eq sm">ไม่มีฐาน ไม่มีสัน ไม่มีจุดยอด</div>`
      : cone ? `<div class="pyl-eq">ฐานวงกลม 1 ฐาน · จุดยอด 1 จุด</div><div class="pyl-eq">ผิวข้างเป็นผิวโค้ง</div><div class="pyl-eq">h ตั้งฉากกับฐาน · l อยู่บนผิวข้าง</div><div class="pyl-eq sm">l ยาวกว่า h เสมอ</div>`
      : `<div class="pyl-eq"><b>พีระมิดฐาน${PYC_TH[st.n]}</b></div><div class="pyl-eq">หน้า ${st.n} + 1 = <b>${st.n + 1}</b></div><div class="pyl-eq">สัน 2 × ${st.n} = <b>${2 * st.n}</b></div><div class="pyl-eq">จุดยอด ${st.n} + 1 = <b>${st.n + 1}</b></div>`,
    info: st => PARTS[st.sel] ? `<b>${PARTS[st.sel][0]}</b> — ${PARTS[st.sel][1]}` : 'แตะชื่อส่วนประกอบด้านขวา',
    missions: [['แตะดูส่วนประกอบให้ครบ', st => st.seen.length >= PARTS.length], sph || cone ? ['ลากหมุนดูรอบด้าน', st => st.turn > 1.2] : ['เปลี่ยนรูปฐานอีก 2 แบบ', st => st.ns.length >= 3]],
    ctl: api => { const B = PARTS.map(([t], i) => { const b = pylBtn(t, () => { const st = api.st; sfx.pop(i + 2); api.set({ sel: i, seen: st.seen.includes(i) ? st.seen : [...st.seen, i] }); }, 'pyl-pc pycd-chip'); b.sync = st => b.classList.toggle('on', st.seen.includes(i)); return b; });
      const c = [h('div', { class: 'pyl-bts' }, ...B)]; if (!sph && !cone) c.unshift(pylStep('รูปฐาน', [3, 4, 5, 6], 'n', api, n => PYC_TH[n], n => ({ ns: api.st.ns.includes(n) ? api.st.ns : [...api.st.ns, n] }))); return c; } });
}

/* =========================================================
   ⑧ ปอกเปลือกส้ม 3 มิติ: เปลือก 4 กลีบ วางลงวงกลมรัศมี r เท่าส้มได้ 4 วงพอดี → 4πr²
   ========================================================= */
function pylPeel() {
  const R = 2.6, CX = [[5.6, -2.9], [11.6, -2.9], [5.6, 3.1], [11.6, 3.1]];
  const lune = (k, R2) => { const n = 8, J = 12, V = [], F = [], a0 = k * Math.PI / 2;
    for (let j = 0; j <= J; j++) { const p = -Math.PI / 2 + Math.PI * j / J; for (let i = 0; i <= n; i++) { const a = a0 + Math.PI / 2 * i / n; V.push([R2 * Math.cos(p) * Math.cos(a), R + R2 * Math.sin(p), R2 * Math.cos(p) * Math.sin(a)]); } }
    for (let j = 0; j < J; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; F.push({ v: [a, a + 1, a + n + 2, a + n + 1], col: PYL.sph, hard: false }); }
    return pylMesh(V, F, [Math.cos(a0 + Math.PI / 4) * R * .2, R, Math.sin(a0 + Math.PI / 4) * R * .2], { line: '#B0632F', lw: 1.6 }); };
  return pylLab({
    cap: 'กด <b>ปอกเปลือก</b> ทีละกลีบ แล้ววางเปลือกลงในวงกลมที่มีรัศมี r เท่ากับส้ม — วางได้กี่วง? · ลากภาพเพื่อหมุนดู',
    yaw: .25, pitch: .62, st: { r: 7, f: 0, pend: 0 },
    view: () => ({ k: 27, cen: [5.6, 1.2, 0], W: 600, H: 340, dy: 4 }),
    meshes: st => { const out = [pylSphPart(0, R, 0, R * .96, -Math.PI / 2, Math.PI / 2, { col: '#FFF1DC', J: 12, n: 28, line: '#D9A066', lw: 1.4 })];
      for (let k = st.f; k < 4; k++) out.push(lune(k, R));
      CX.forEach(([x, z], i) => { out.push(pylCyl(x, 0, z, R, .12, { col: i < st.f ? PYL.sph : '#FFFFFF', top: i < st.f ? PYL.sph : '#FFFFFF', line: i < st.f ? '#B0632F' : '#9C97B6', lw: 1.6 })); });
      return out; },
    under: (st, V, pr) => pylFloor(V, -4, 15.5, -6.5, 6.5) + pylShadow(V, [0, 0, 0], R * .9, R * .9),
    over: (st, V, pr) => { let s = ''; CX.forEach(([x, z], i) => { if (i >= st.f) s += pylT(pr([x, .12, z]), 'πr²', PYL.fade, 'middle', 'r4d-sm', 0, 6); else { const O = pr([x, .12, z]), E = pr([x + R, .12, z]); s += pylLn(O, E, PYL.r, 2.4) + pylT(s9mean([O, E]), 'r', PYL.r, 'middle', 'r4d-sm', 0, -6); } });
      const O = pr([0, R, 0]), E = pr([R, R, 0]); if (st.f >= 2) s += pylLn(O, E, PYL.r, 2.6) + pylT(s9mean([O, E]), 'r', PYL.r, 'middle', 'r4d-sm', 0, -8); return s; },
    card: st => { const r = st.r, c = pylPI * r * r; return `<div class="pyl-eq">วงกลมรัศมี ${pylN(r)}: πr² = 22/7 × ${pylN(r)}² = <b>${pylN(c)}</b></div><div class="pyl-eq">วางเปลือกแล้ว <b>${st.f}</b> วง = ${pylN(c * st.f)}</div>`
      + `<div class="pyl-bars" style="--n:4">${[0, 1, 2, 3].map(i => `<i class="${i < st.f ? 'on' : ''}" style="${i < st.f ? 'background:#FFB38A;border-color:#B0632F' : ''}"></i>`).join('')}</div>`
      + (st.f >= 4 ? `<div class="pyl-eq">ผิวทรงกลม = 4πr² = 4 × ${pylN(c)} = <b style="color:${PYL.g}">${pylN(4 * c)}</b></div>` : ''); },
    info: st => st.f >= 4 ? 'เปลือกส้มวางลงวงกลมรัศมี r ได้ <b>4 วงพอดี</b> → พื้นที่ผิวทรงกลม = <b>4πr²</b>' : st.f ? `วางแล้ว ${st.f} วง — ปอกต่อ` : 'ทาย: เปลือกส้ม 1 ลูก วางลงวงกลมรัศมีเท่ากันได้กี่วง?',
    missions: [['วางเปลือกลงวงกลมวงแรก', st => st.f >= 1], ['ปอกจนเปลือกหมด', st => st.f >= 4]],
    ctl: api => [pylStep('รัศมีส้ม r', [3.5, 7, 10.5], 'r', api, v => pylN(v)), h('div', { class: 'pyl-bts' }, pylBtn('ปอกเปลือก', () => { const st = api.st; if (st.busy || st.f >= 4) { sfx.no(); return; } sfx.pop(st.f + 3); api.set({ f: st.f + 1 }); }, 'primary pyl-go'), pylBtn('ส้มลูกใหม่', () => { sfx.tap(); api.set({ f: 0 }); }, 'pyl-rs'))] });
}

/* =========================================================
   ⑨ หาขนาดจากปริมาตร (โจทย์ย้อนกลับ): ปรับขนาดให้ได้ปริมาตรตามเป้า 2 แบบ · ทรงกลม: r 2 เท่า → V 8 เท่า
   ========================================================= */
function pylTarget(kind = 'pyr') {
  const sph = kind === 'sph', cone = kind === 'cone';
  const C = sph ? { A: [3.5, 7, 10.5, 14, 21], H: [1], goal: 38808, a0: 7 } : cone ? { A: [3.5, 7, 10.5, 14], H: [1.5, 3, 6, 9, 12, 18, 24], goal: 308, a0: 3.5 } : { A: [2, 3, 4, 6, 8, 12], H: [2, 3, 4, 6, 8, 9, 12, 16, 18, 24], goal: 96, a0: 3 };
  const vol = st => sph ? 4 / 3 * pylPI * st.a ** 3 : cone ? pylPI * st.a * st.a * st.h / 3 : st.a * st.a * st.h / 3;
  return pylLab({
    cap: sph ? 'ปรับรัศมี r ดูปริมาตรทรงกลมเปลี่ยน — หาว่า r เท่าใดได้ปริมาตร 38,808 ลบ.ซม. และ r 2 เท่า ปริมาตรกี่เท่า' : `ปรับขนาด${cone ? 'กรวย' : 'พีระมิดฐานจัตุรัส'}ให้มี<b>ปริมาตร ${pycN(C.goal)} ลบ.ซม.</b> ให้ได้ 2 แบบ`,
    yaw: .5, pitch: .4, st: { a: C.a0, h: sph ? 1 : C.H[2], hits: [], rs: [C.a0] },
    view: st => { const m = sph ? 2.2 * st.a : Math.max((cone ? 2 : 1.2) * st.a, st.h); return { k: Math.min(40, 230 / m), cen: [0, sph ? st.a : st.h * .45, 0], W: 560, H: 330, dy: 8 }; },
    meshes: st => [sph ? pylSphPart(0, st.a, 0, st.a, -Math.PI / 2, Math.PI / 2, { col: PYL.sph, J: 14, n: 32, line: '#B0632F' }) : cone ? pylCone(0, 0, 0, st.a, st.h, { col: PYL.cone, base: '#F7A1BE', dash: true }) : pylPyr(0, 0, 0, st.a, st.h, { col: PYL.pyr, base: '#F7A1BE', dash: true })],
    under: (st, V, pr) => pylShadow(V, [0, 0, 0], (sph ? 1 : cone ? 1.05 : .75) * st.a, (sph ? 1 : cone ? 1.05 : .75) * st.a),
    over: (st, V, pr) => { if (sph) { const O = pr([0, st.a, 0]), E = pr([st.a, st.a, 0]); return pylLn(O, E, PYL.r, 3) + pylT(s9mean([O, E]), `r = ${pylN(st.a)}`, PYL.r, 'middle', 'r4d-sm', 0, -10); }
      const A = pr([0, st.h, 0]), O = pr([0, 0, 0]); return pylLn(A, O, PYL.h, 3, '7 5') + pylT(s9mean([A, O]), `h = ${pylN(st.h)}`, PYL.h, 'end', 'r4d-sm', -10, 4) + pylT(pr([0, 0, (cone ? 1 : .5) * st.a]), cone ? `r = ${pylN(st.a)}` : `a = ${st.a}`, PYL.r, 'middle', 'r4d-sm', 0, 24); },
    card: st => { const v = vol(st), ok = Math.abs(v - C.goal) < 1e-6; return (sph ? `<div class="pyl-eq">V = ⁴⁄₃ × 22/7 × ${pylN(st.a)}³</div>` : cone ? `<div class="pyl-eq">V = ⅓ × 22/7 × ${pylN(st.a)}² × ${pylN(st.h)}</div>` : `<div class="pyl-eq">V = ⅓ × ${st.a} × ${st.a} × ${st.h}</div>`)
      + `<div class="pyl-eq">= <b style="color:${ok ? PYL.g : PYL.ink}">${pylN(v)}</b> ลบ.ซม. ${ok ? '✓' : ''}</div><div class="pyl-eq sm">เป้าหมาย ${pycN(C.goal)} ลบ.ซม.</div>`
      + (sph ? `<div class="pyl-eq sm">${st.rs.length > 1 ? st.rs.slice(-2).map(r => `r ${pylN(r)} → ${pylN(4 / 3 * pylPI * r ** 3)}`).join('<br>') : ''}</div>` : `<div class="pyl-eq sm">พบแล้ว: ${st.hits.map(k => k.replace(',', ' / ')).join(' · ') || '—'}</div>`); },
    info: st => { if (sph) { const d = st.rs.length > 1 ? st.rs[st.rs.length - 1] / st.rs[st.rs.length - 2] : 0; return d === 2 ? 'รัศมี 2 เท่า ปริมาตร <b>2 × 2 × 2 = 8 เท่า</b> (เพราะ r³)' : d === .5 ? 'รัศมีครึ่งหนึ่ง ปริมาตรเหลือ <b>⅛</b>' : 'ลองเพิ่มรัศมีเป็น 2 เท่า (เช่น 7 → 14) ดูปริมาตร'; }
      return st.hits.length >= 2 ? `ฐานใหญ่ขึ้น ความสูงต้องลดลง จึงได้ปริมาตรเท่าเดิม → <b>h = 3V ÷ ${cone ? 'πr²' : 'พื้นที่ฐาน'}</b>` : st.hits.length ? 'ได้ 1 แบบแล้ว ลองหาอีกแบบ' : `ใช้ h = 3V ÷ ${cone ? 'πr²' : 'พื้นที่ฐาน'} ช่วยคิด`; },
    missions: sph ? [['หา r ที่ได้ V = 38,808', st => st.hits.length >= 1], ['เปลี่ยน r เป็น 2 เท่า ดูว่า V กี่เท่า', st => st.rs.some((r, i) => i && r === 2 * st.rs[i - 1])]] : [['ได้ปริมาตรตามเป้า 1 แบบ', st => st.hits.length >= 1], ['หาอีกแบบที่ต่างกัน', st => st.hits.length >= 2]],
    ctl: api => { const mark = () => { const st = api.st, v = vol(st), k = sph ? `${st.a}` : `${pylN(st.a)},${pylN(st.h)}`, ex = {}; if (Math.abs(v - C.goal) < 1e-6 && !st.hits.includes(k)) ex.hits = [...st.hits, k]; if (sph && st.rs[st.rs.length - 1] !== st.a) ex.rs = [...st.rs, st.a]; return ex; };
      const wrap = el => { [el.children[1], el.children[3]].forEach(b => { const f = b.onclick; b.onclick = e => { f(e); api.set(mark()); }; }); return el; };
      return sph ? [wrap(pylStep('รัศมี r', C.A, 'a', api, v => pylN(v)))] : [wrap(pylStep(cone ? 'รัศมีฐาน r' : 'ด้านฐาน a', C.A, 'a', api, v => pylN(v))), wrap(pylStep('ความสูง h', C.H, 'h', api, v => pylN(v)))]; } });
}

/* =========================================================
   ⑩ (v369 · จากเอกสารครูที่ผู้ใช้ส่งมา) ทำไมพื้นที่ผิวทรงกลม = 4πr² — แบ่งทรงกลมเป็นพีระมิดเล็ก ๆ ยอดอยู่ที่จุดศูนย์กลาง
   V ≈ Σ ⅓ × ฐาน × สูง ≈ ⅓ × r × A · ยิ่งแบ่งมาก ฐานยิ่งแบน สูง → r และผลรวมฐาน → 4πr² · เพราะ V = ⁴⁄₃πr³ จึงได้ A = 4πr²
   ========================================================= */
const PYL_SPL = [[2, 4], [4, 8], [8, 16]];
const pylSphBits = (J, M, R = 3) => { const P = (j, i) => { const p = -Math.PI / 2 + Math.PI * j / J, a = 2 * Math.PI * i / M; return [R * Math.cos(p) * Math.cos(a), R * Math.sin(p), R * Math.cos(p) * Math.sin(a)]; }, out = [];
  for (let j = 0; j < J; j++) for (let i = 0; i < M; i++) { const B = [P(j, i), P(j, i + 1), P(j + 1, i + 1), P(j + 1, i)], n = s9newell(B), nl = Math.hypot(...n) || 1, c = s9mean(B), h = Math.abs(s9dot(n, B[0])) / nl / R;
    out.push({ B, c, area: nl / 2 / (R * R), h, j, i }); } return out; };
function pylSphPyr() {
  const R = 3;
  return pylLab({
    cap: 'แบ่งทรงกลมเป็น<b>พีระมิดเล็ก ๆ</b> ที่มียอดอยู่ที่จุดศูนย์กลาง — กด <b>แยกชิ้น</b> แล้วลองแบ่งให้ละเอียดขึ้น ดูว่าความสูงและผลรวมของฐานเข้าใกล้อะไร',
    yaw: .5, pitch: .38, st: { n: 0, t: 0, ns: [0], apart: 0, back: 0 },
    view: st => ({ k: 300 / (2 * R * (1 + st.t * .5)) / .95, cen: [0, 0, 0], W: 560, H: 330, dy: 0 }),
    meshes: st => { const [J, M] = PYL_SPL[st.n], bits = pylSphBits(J, M, R);
      return bits.map(b => { const d = s9mean([b.c]).map(v => v / R * st.t * 1.4), V = [...b.B, [0, 0, 0]].map(p => [p[0] + d[0], p[1] + d[1], p[2] + d[2]]), hi = b.j === Math.floor(J / 2) && b.i === Math.floor(M * .1);
        return pylMesh(V, [{ v: [0, 1, 2, 3], col: hi ? '#F7A1BE' : PYL.sph, hard: true }, ...[0, 1, 2, 3].map(k => ({ v: [k, (k + 1) % 4, 4], col: '#FFE6CF', hard: true }))], s9mean(V), { line: '#B0632F', lw: 1.2 }); }); },
    over: (st, V, pr) => { if (st.t < .99) return ''; const [J, M] = PYL_SPL[st.n], b = pylSphBits(J, M, R).find(x => x.j === Math.floor(J / 2) && x.i === Math.floor(M * .1)), d = b.c.map(v => v / R * 1.4), O = pr(d), C = pr(b.c.map((v, k) => v * b.h + d[k]));
      return pylLn(O, C, PYL.h, 3.4, '7 5') + `<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="${PYL.ink}"/>` + pylT([(O[0] + C[0]) / 2, (O[1] + C[1]) / 2], `สูง ≈ ${pylN(b.h)}r`, PYL.h, 'start', 'r4d-sm', 10, 0); },
    card: st => { const [J, M] = PYL_SPL[st.n], bits = pylSphBits(J, M, R), A = bits.reduce((s, b) => s + b.area, 0), hm = Math.min(...bits.map(b => b.h));
      return `<div class="pyl-eq"><b>${J * M} ชิ้น</b> · พีระมิดแต่ละชิ้นสูง ≈ <b>${pylN(hm)}r</b> ถึง r</div><div class="pyl-eq">ฐานทุกชิ้นรวมกัน ≈ <b>${pylN(A)}r²</b> <span class="pyl-dim">(4π ≈ 12.57)</span></div>`
        + `<div class="pyl-eq">V ≈ ⅓ × r × (ฐานรวม) = ⅓ × r × A</div><div class="pyl-eq">⁴⁄₃πr³ = ⅓ × r × A → <b style="color:${PYL.g}">A = 4πr²</b></div>`; },
    info: st => st.t < .99 ? (st.back ? 'ประกอบกลับเป็นทรงกลมพอดี' : 'ทรงกลมประกอบจากพีระมิดเล็ก ๆ ที่ยอดอยู่ที่จุดศูนย์กลาง') : st.n < 2 ? 'ฐานยังโค้งไม่แนบผิว — ลองแบ่งให้ละเอียดขึ้น' : 'แบ่งละเอียดมาก ฐานเกือบแบน ความสูงเกือบเท่ากับ r → V = ⅓ × r × A',
    missions: [['แยกชิ้นออก', st => st.apart], ['แบ่งให้ละเอียดที่สุด (128 ชิ้น)', st => st.ns.includes(2)], ['ประกอบกลับ', st => st.back]],
    ctl: api => { const go = to => () => { const st = api.st; if (st.busy || st.t === to) return; sfx.pop(to ? 5 : 3); api.set({ busy: 1 }, true);
        pylAnim(1000, t => api.set({ t: to ? pylEase(t) : 1 - pylEase(t) }, true), () => api.set({ busy: 0, t: to, apart: api.st.apart || to === 1, back: api.st.back || (api.st.apart && to === 0) })); };
      return [pylStep('จำนวนชิ้น', [0, 1, 2], 'n', api, i => PYL_SPL[i][0] * PYL_SPL[i][1], i => ({ ns: api.st.ns.includes(i) ? api.st.ns : [...api.st.ns, i] })), h('div', { class: 'pyl-bts' }, pylBtn('แยกชิ้น', go(1), 'primary pyl-go'), pylBtn('ประกอบกลับ', go(0), 'pyl-rs'))]; } });
}

/* =========================================================
   ⑪ (v369) หลอมลูกใหญ่เป็นลูกเล็ก — รัศมี k เท่า → ปริมาตร k³ เท่า: ได้ลูกเล็ก k³ ลูก (และพื้นที่ผิวรวมเพิ่มเป็น k เท่า)
   ========================================================= */
function pylRecast() {
  const s = .9, ball = (c, r, col) => pylSphPart(c[0], c[1], c[2], r, -Math.PI / 2, Math.PI / 2, { col, J: 6, n: 12, line: '#8A5A2B', lw: 1.1 });
  return pylLab({
    cap: 'เลือกให้ลูกเหล็กใหญ่มีรัศมีเป็น <b>k เท่า</b> ของลูกเล็ก แล้วกด <b>หลอม</b> — ได้ลูกเล็กกี่ลูก?',
    yaw: .45, pitch: .32, st: { k: 2, t: 0, done: [] },
    view: st => ({ k: (st.t >= 1 ? 360 : 300) / (4.6 * st.k * s + 2), cen: [st.k * s * 1.1, st.k * s, 0], W: 560, H: 320, dy: 6 }),
    meshes: st => { const k = st.k, out = [], n = Math.round(k ** 3 * st.t);
      if (st.t < 1) out.push(ball([0, k * s, 0], k * s * Math.cbrt(Math.max(.02, 1 - st.t)), '#B8C2D6'));
      for (let q = 0; q < n; q++) { const x = q % k, z = Math.floor(q / k) % k, y = Math.floor(q / (k * k)); out.push(ball([k * s * 1.6 + s + 2 * s * x, s + 2 * s * y, -(k - 1) * s + 2 * s * z], s * .96, '#C9D2E3')); }
      return out; },
    under: (st, V, pr) => pylFloor(V, -st.k * s - 1, st.k * s * 1.6 + 2 * s * st.k + 1, -st.k * s - 1, st.k * s + 1),
    over: (st, V, pr) => st.t < .01 ? pylT(pr([0, 0, st.k * s]), `รัศมี ${st.k}r`, PYL.r, 'middle', 'r4d-sm', 0, 24) + pylT(pr([st.k * s * 1.6 + s, 0, st.k * s]), 'ลูกเล็กรัศมี r', PYL.fade, 'start', 'r4d-sm', 0, 24) : st.t >= 1 ? pylT(pr([st.k * s * 2.6 + s, 0, st.k * s]), `${st.k ** 3} ลูก`, PYL.g, 'middle', 'r4d-tx', 0, 30) : '',
    card: st => { const k = st.k; return `<div class="pyl-eq">V ลูกใหญ่ = ⁴⁄₃π(${k}r)³ = ${k ** 3} × ⁴⁄₃πr³</div><div class="pyl-eq">ได้ลูกเล็ก ${k} × ${k} × ${k} = <b>${k ** 3} ลูก</b></div>`
      + `<div class="pyl-eq sm">ผิวลูกใหญ่ 4π(${k}r)² = ${k * k} × 4πr² · ผิวลูกเล็กรวม ${k ** 3} × 4πr² → มากขึ้น <b>${k} เท่า</b></div>`; },
    info: st => st.t >= 1 ? `รัศมี ${st.k} เท่า ปริมาตร ${st.k}³ = <b>${st.k ** 3} เท่า</b> จึงหลอมได้ ${st.k ** 3} ลูก` : 'ทาย: รัศมี 2 เท่า หลอมได้ลูกเล็กกี่ลูก?',
    missions: [['หลอมลูกรัศมี 2r', st => st.done.includes(2)], ['หลอมลูกรัศมี 3r', st => st.done.includes(3)]],
    ctl: api => [pylStep('รัศมีลูกใหญ่ (k เท่า)', [2, 3, 4], 'k', api, v => `${v}r`, () => ({ t: 0 })), h('div', { class: 'pyl-bts' }, pylBtn('หลอม', () => { const st = api.st; if (st.busy || st.t >= 1) return; sfx.pop(5); api.set({ busy: 1 }, true);
      pylAnim(1600, t => api.set({ t }, true), () => api.set({ busy: 0, t: 1, done: api.st.done.includes(api.st.k) ? api.st.done : [...api.st.done, api.st.k] })); }, 'primary pyl-go'), pylBtn('เริ่มใหม่', () => { if (api.st.busy) return; sfx.tap(); api.set({ t: 0 }); }, 'pyl-rs'))] });
}
