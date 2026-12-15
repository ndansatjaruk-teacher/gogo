/* =========================================================
   v492 ข้อเสนอ (ผู้ใช้ขอ: ม.2 เมืองนักสืบรูปทรง ให้มีกิจกรรมแบบ ป.6 ภูเขาสามมิติ — ระบายสี ชี้ฐาน คลี่ ประกอบ หมุนรูป)
   prefix c3d · ใช้เครื่องยนต์ 3 มิติของ ป.6 (s9render / S9_SOL / simNetOne / simNetRound / simCubeNet / simSolidOne)
   ① c3dPaint  แตะระบาย หน้า → สัน → จุดยอด ของปริซึม (หมุนรูปหาส่วนที่ซ่อนอยู่) ทำทีละขั้น
   ② c3dBase   ปริซึมวางนอน/ตั้ง — แตะหน้าที่เป็น “ฐาน” (หน้าตัดที่เท่ากันและขนานกัน ไม่จำเป็นต้องอยู่ข้างล่าง)
   ③ c3dGrow   เปลี่ยนรูปฐาน 3–9 เหลี่ยม ดูจำนวนหน้า สัน จุดยอด เติมตาราง แล้วเห็นแบบรูป n + 2 · 3n · 2n
   ========================================================= */
const C3D_PAL = ['#8EC5FA', '#FFB38A', '#7EDDB8', '#C4B5FD', '#FFD27A', '#F9A8D4', '#9BE3E0', '#FCA5A5', '#A5B4FC', '#BEF264', '#FDBA74', '#93C5FD'];
function c3dView(mesh, o = {}) { /* ตัวหมุนรูปที่แตะส่วนต่าง ๆ ได้: o.layer() → 'f' | 'e' | 'v' | 'none' · o.onTap({f|e|v}) · o.paintE Set · o.paintV Set */
  let yaw = o.yaw ?? .62, pitch = o.pitch ?? .42, drag = null, moved = 0; const box = h('div', { class: 't6-board ia drag s9-view c3d-view' }), W = o.W || 500, H = o.H || 360, cen = s9mean(mesh.V), K = Math.min(W, H) / 2.05 / Math.max(...mesh.V.map(p => Math.hypot(...s9sub(p, cen))));
  const draw = () => { let s = s9render([mesh], { W, H, yaw, pitch, hidden: true, fit: false, k: o.k || K, center: cen });
    const P = mesh._P, E = mesh._E || {}, L = o.layer ? o.layer() : 'none'; let ov = '';
    const hard = Object.entries(E).filter(([, fs]) => fs.some(i => mesh.F[i].hard)), vs = new Set();
    hard.forEach(([key, fs]) => { const [a, b] = key.split('-').map(Number); vs.add(a); vs.add(b); const front = fs.some(i => mesh.F[i]._front), on = o.paintE && o.paintE.has(key);
      if (on) ov += `<path d="M${P[a][0]} ${P[a][1]} L${P[b][0]} ${P[b][1]}" stroke="#E5487A" stroke-width="${front ? 6 : 4}" stroke-linecap="round" ${front ? '' : 'stroke-dasharray="8 6"'}/>`;
      if (L === 'e') ov += `<path data-e="${key}" d="M${P[a][0]} ${P[a][1]} L${P[b][0]} ${P[b][1]}" stroke="#000" stroke-opacity=".001" stroke-width="24" stroke-linecap="round"/>`; });
    vs.forEach(i => { const on = o.paintV && o.paintV.has(i), front = mesh.F.some(f => f._front && f.v.includes(i));
      if (on || L === 'v') ov += `<circle cx="${P[i][0]}" cy="${P[i][1]}" r="${on ? 9 : 6}" fill="${on ? '#7C3AED' : '#fff'}" stroke="${on ? '#fff' : '#7C3AED'}" stroke-width="${on ? 3 : 2.4}" ${front || on ? '' : 'stroke-dasharray="3 3"'}/>`;
      if (L === 'v') ov += `<circle data-v="${i}" cx="${P[i][0]}" cy="${P[i][1]}" r="20" fill="#000" fill-opacity=".001"/>`; });
    box.innerHTML = s.replace(/<\/svg>$/, ov + '</svg>'); };
  box.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); drag = [e.clientX, e.clientY, yaw, pitch]; moved = 0; try { box.setPointerCapture(e.pointerId); } catch (_) { } });
  box.addEventListener('pointermove', e => { if (!drag) return; moved = Math.max(moved, Math.hypot(e.clientX - drag[0], e.clientY - drag[1])); if (moved < 8) return; yaw = drag[2] + (e.clientX - drag[0]) * .012; pitch = Math.max(-.6, Math.min(1.45, drag[3] + (e.clientY - drag[1]) * .01)); draw(); });
  box.addEventListener('pointerup', e => { if (!drag) return; const tap = moved < 8; drag = null; if (!tap) { sfx.tap(); box.classList.add('spun'); return; } try { box.releasePointerCapture(e.pointerId); } catch (_) { }
    const el = document.elementFromPoint(e.clientX, e.clientY), d = el && el.closest ? el.closest('[data-e],[data-v],[data-f]') : null; if (!d || !box.contains(d) || !o.onTap) return;
    if (d.dataset.e) o.onTap({ e: d.dataset.e }); else if (d.dataset.v) o.onTap({ v: +d.dataset.v }); else if (d.dataset.f) o.onTap({ f: +d.dataset.f.split(':')[1] }); });
  box.addEventListener('click', e => e.stopPropagation());
  box.redraw = draw; draw(); return box; }
const c3dHardE = m => { const E = {}; m.F.forEach((f, fi) => f.v.forEach((a, i) => { const b = f.v[(i + 1) % f.v.length], k = a < b ? a + '-' + b : b + '-' + a; (E[k] = E[k] || []).push(fi); })); return Object.keys(E).filter(k => E[k].some(i => m.F[i].hard)); };
/* ① ระบายหน้า สัน จุดยอด */
function c3dPaint(n = 5) { const S = S9_SOL.prism(n), m = S.m[0], wait = h6wait(), out = h('div', { class: 'c3d-out' }), pE = new Set(), pV = new Set(), pF = new Set();
  m.F.forEach(f => { f.hl = null; }); const NE = c3dHardE(m).length, NV = m.V.length, NF = m.F.length;
  const steps = [['f', 'หน้า', NF], ['e', 'สัน', NE], ['v', 'จุดยอด', NV]]; let cur = 0;
  const chips = h('div', { class: 'tg-mis seq c3d-mis' }, ...steps.map(([, w, t], i) => h('span', { class: 'tg-mi', html: `<i class="tg-mn">${i + 1}</i>แตะระบาย<b>${w}</b>ให้ครบ <span class="c3d-c">0/${t}</span>` })));
  const mark = () => [...chips.children].forEach((c, i) => { c.classList.toggle('cur', i === cur); c.classList.toggle('lock', i > cur); c.querySelector('.c3d-c').textContent = `${[pF, pE, pV][i].size}/${steps[i][2]}`; });
  const tip = () => { const back = cur === 0 && m.F.every((f, i) => pF.has(i) || !f._front); out.innerHTML = back ? 'หน้าที่เหลือซ่อนอยู่<b>ด้านหลัง</b>หรือ<b>ด้านล่าง</b> — ลากหมุนรูป (ลากขึ้น-ลงเพื่อพลิกดูด้านล่าง)' : cur >= 3 ? `<div class="c3d-sum"><b>ปริซึม${S9_TH[n]}</b> (ฐานมี ${n} ด้าน)<span>หน้า <i>${NF}</i> = ${n} + 2</span><span>สัน <i>${NE}</i> = 3 × ${n}</span><span>จุดยอด <i>${NV}</i> = 2 × ${n}</span></div>` : ['แตะหน้าทีละหน้า — ลากหมุนรูปเพื่อหาหน้าที่ซ่อนอยู่ด้านหลัง', 'แตะเส้นสันทีละเส้น — สันที่อยู่ด้านหลังเป็นเส้นประ แตะได้เหมือนกัน', 'แตะจุดยอดทีละจุด — จุดยอดด้านหลังเป็นวงประ'][cur]; };
  const v = c3dView(m, { pitch: .36, layer: () => cur >= 3 ? 'none' : steps[cur][0], paintE: pE, paintV: pV, onTap: t => {
    if (cur === 0 && t.f != null) { if (pF.has(t.f)) return; pF.add(t.f); m.F[t.f].hl = C3D_PAL[pF.size % C3D_PAL.length]; sfx.pop(Math.min(pF.size, 8)); }
    else if (cur === 1 && t.e) { if (pE.has(t.e)) return; pE.add(t.e); sfx.pop(Math.min(pE.size % 8 + 1, 8)); }
    else if (cur === 2 && t.v != null) { if (pV.has(t.v)) return; pV.add(t.v); sfx.pop(Math.min(pV.size % 8 + 1, 8)); } else return;
    if ([pF, pE, pV][cur].size === steps[cur][2]) { chips.children[cur].classList.add('ok'); cur++; if (cur >= 3) { sfx.ok(); teachDone(wait); } else sfx.pop(5); }
    v.redraw(); mark(); tip(); } });
  mark(); tip(); return h('div', { class: 'colstack c3d-wrap' }, wait, h('div', { class: 'c3d-row' }, h('div', { class: 'colstack' }, v, h('div', { class: 'cap c3d-hint' }, 'แตะ = ระบาย · ลาก = หมุนรูป')), h('div', { class: 'c3d-col' }, chips, out))); }
/* ② ชี้ฐาน — ฐานคือหน้าตัดคู่ที่เท่ากันและขนานกัน วางนอนก็ยังเป็นฐาน */
const c3dLay = (m, axis) => { if (axis === 'z') m.V = m.V.map(([x, y, z]) => [y, -x, z]); else if (axis === 'x') m.V = m.V.map(([x, y, z]) => [x, z, -y]); return m; };
function c3dBase() { const R = [[3, 'z', 'ปริซึมสามเหลี่ยม (วางนอน)'], [6, 'z', 'ปริซึมหกเหลี่ยม (วางนอน)'], [5, '', 'ปริซึมห้าเหลี่ยม (ตั้ง)'], [4, 'x', 'ปริซึมสี่เหลี่ยม (วางนอน)']]; let r = 0, got = new Set(), m; const wait = h6wait(), out = h('div', { class: 'c3d-out' }), host = h('div', { class: 'c3d-host' }), name = h('div', { class: 'c3d-name' }), dots = h('div', { class: 'kda-dots' });
  const play = () => { const [n, ax, nm] = R[r]; m = c3dLay(S9_SOL.prism(n).m[0], ax); m.F.forEach(f => { f.hl = null; }); got = new Set(); name.innerHTML = nm; dots.innerHTML = R.map((_, j) => `<i class="${j < r ? 'd' : j === r ? 'on' : ''}"></i>`).join('');
    out.innerHTML = 'แตะหน้าที่เป็น <b>ฐาน</b> ให้ครบ 2 หน้า (ลากหมุนดูได้)';
    host.replaceChildren(c3dView(m, { yaw: ax ? .95 : .62, pitch: .45, layer: () => 'f', onTap: t => { if (t.f == null) return; const f = m.F[t.f];
      if (f.kind !== 'base') { sfx.no(); f.hl = '#E7E0D1'; host.firstChild.redraw(); setTimeout(() => { if (f.hl === '#E7E0D1') { f.hl = null; host.firstChild && host.firstChild.redraw(); } }, 700); out.innerHTML = 'หน้านี้เป็น<b>หน้าข้าง</b> (สี่เหลี่ยมมุมฉาก) — ฐานคือหน้าตัดที่เป็นรูปเดียวกันอยู่สองข้าง ขนานกัน'; return; }
      if (got.has(t.f)) return; got.add(t.f); f.hl = '#E5487A'; sfx.pop(got.size + 2); host.firstChild.redraw();
      if (got.size === 2) { out.innerHTML = `ถูกต้อง! ฐานเป็นรูป<b>${S9_TH[n]}</b> 2 หน้า เท่ากันและขนานกัน${ax ? ' — แม้วางนอน ก็ยังเป็นฐาน' : ''}`; sfx.ok(); setTimeout(() => { if (++r < R.length) play(); else { dots.innerHTML = R.map(() => '<i class="d"></i>').join(''); out.innerHTML = 'ฐานของปริซึม = หน้าตัดคู่ที่เท่ากันและขนานกัน ไม่จำเป็นต้องอยู่ข้างล่าง ✓'; teachDone(wait); } }, 1500); }
      else out.innerHTML = 'อีก 1 หน้า — หมุนรูปหาฐานอีกด้าน'; } })); };
  play(); return h('div', { class: 'colstack c3d-wrap' }, wait, h('div', { class: 'c3d-row' }, h('div', { class: 'colstack' }, host, h('div', { class: 'cap c3d-hint' }, 'แตะ = เลือกหน้า · ลาก = หมุนรูป')), h('div', { class: 'c3d-col' }, name, dots, out))); }
/* ③ เปลี่ยนรูปฐาน ดูแบบรูป */
function c3dGrow() { let n = 3; const seen = new Map(), wait = h6wait(), out = h('div', { class: 'c3d-out' }), host = h('div', { class: 'c3d-host' }), tb = h('table', { class: 'c3d-tb' }), lab = h('div', { class: 'c3d-n' });
  const mk = () => { const m = S9_SOL.prism(n).m[0]; m.F.forEach((f, i) => { f.hl = f.kind === 'base' ? '#FFB38A' : null; }); return m; };
  const row = (k, [F, E, V], hl) => `<tr class="${hl ? 'now' : ''}"><td>${S9_TH[k] || k + ' เหลี่ยม'}</td><td>${F}</td><td>${E}</td><td>${V}</td></tr>`;
  const draw = () => { const m = mk(); host.replaceChildren(c3dView(m, { layer: () => 'none' })); lab.innerHTML = `ฐานเป็นรูป <b>${S9_TH[n] || n + ' เหลี่ยม'}</b> (${n} ด้าน)`;
    seen.set(n, [n + 2, 3 * n, 2 * n]); const ks = [...seen.keys()].sort((a, b) => a - b);
    tb.innerHTML = `<tr><th>ปริซึม</th><th>หน้า</th><th>สัน</th><th>จุดยอด</th></tr>${ks.map(k => row(k, seen.get(k), k === n)).join('')}${seen.size >= 4 ? `<tr class="pat"><td>n เหลี่ยม</td><td>n + 2</td><td>3n</td><td>2n</td></tr>` : ''}`;
    if (seen.size >= 4) { out.innerHTML = 'เห็นแบบรูปแล้ว ✓ ฐานมี n ด้าน → หน้า <b>n + 2</b>, สัน <b>3n</b>, จุดยอด <b>2n</b>'; teachDone(wait); } else out.innerHTML = `ลองอีก ${4 - seen.size} แบบ แล้วดูว่าตัวเลขเพิ่มขึ้นอย่างไร`; };
  const b = (t, d) => h('button', { class: 'btn c3d-pm ia', onclick: e => { e.stopPropagation(); const nn = Math.max(3, Math.min(9, n + d)); if (nn === n) return; n = nn; sfx.pop(n - 2); draw(); } }, t);
  draw(); return h('div', { class: 'colstack c3d-wrap' }, wait, h('div', { class: 'c3d-row' }, h('div', { class: 'colstack' }, host, h('div', { class: 'rowstack c3d-ctl' }, b('− ด้าน', -1), lab, b('+ ด้าน', 1))), h('div', { class: 'c3d-col' }, tb, out))); }
/* แทรกหน้าใหม่ลงในบทเรียน ม.2 บทที่ 3 (id เดิม) — ข้อเสนอ ยังไม่ได้เปิดใช้จริงจนกว่า C3D_ON = true */
let C3D_ON = typeof window !== 'undefined' && !!window.__C3D;
const c3dPg = (title, say, f) => h6dHands({ __old: [T(title, say, f)] }, /[\s\S]/)[0];
function c3dInject() { if (!C3D_ON) return; const at = (id, after, pages) => { const L = LESSONS_M2C3.find(x => x.id === id); if (!L || !L.teach) return; let i = L.teach.findIndex(s => after.test(String(s.t || ''))); if (i < 0) i = 0; L.teach.splice(i + 1, 0, ...pages); };
  at(8301, /หน้า สัน จุดยอด/, [c3dPg('แตะระบาย หน้า สัน จุดยอด ของปริซึม', 'แตะระบายหน้า สัน และจุดยอดของปริซึมให้ครบ หมุนรูปหาส่วนที่ซ่อนอยู่', el => el.append(c3dPaint(5))), c3dPg('เปลี่ยนรูปฐาน ดูแบบรูป', 'กดเพิ่มหรือลดจำนวนด้านของฐาน แล้วดูจำนวนหน้า สัน จุดยอด', el => el.append(c3dGrow()))]);
  at(8302, /ส่วนประกอบของปริซึม/, [c3dPg('ชี้ฐานของปริซึม', 'แตะหน้าที่เป็นฐานของปริซึม ฐานไม่จำเป็นต้องอยู่ข้างล่าง', el => el.append(c3dBase()))]);
  at(8303, /ส่วนประกอบของทรงกระบอก/, [c3dPg('หมุนดูทรงกระบอก แล้วระบายฐานกับผิวโค้ง', 'หมุนดูทรงกระบอก แล้วกดระบายฐานและผิวโค้ง', el => el.append(h('div', { class: 'c3d-big' }, simSolidOne('cyl', 36))))]);
  at(8305, /ดูภาพ — รูปคลี่ของปริซึม/, [c3dPg('คลี่และพับปริซึมหกเหลี่ยม', 'กดคลี่ออกและพับกลับ ดูว่าหน้าแต่ละหน้าไปอยู่ตรงไหน', el => el.append(h('div', { class: 'c3d-big' }, simNetOne('prism', 6)))), c3dPg('ประกอบลูกบาศก์จากรูปคลี่', 'เลือกรูปคลี่แล้วกดพับ ดูว่าประกอบเป็นลูกบาศก์ได้หรือไม่', el => el.append(h('div', { class: 'c3d-big' }, simCubeNet())))]);
  at(8312, /คลี่ผิวข้างทรงกระบอก/, [c3dPg('คลี่และพับทรงกระบอก', 'กดคลี่ออก ผิวข้างกลายเป็นสี่เหลี่ยมมุมฉาก', el => el.append(h('div', { class: 'c3d-big' }, simNetRound('cyl'))))]); }
c3dInject();
