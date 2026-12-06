/* =========================================================
   ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม — หน้าสอน (v367 · ผู้ใช้ขอ · ทำใหม่ทั้งบท) · prefix pcsd · รูปและเกมอยู่ใน m3pcs.js
   แต่ละด่าน: ดูภาพ (กระดานครู) → ลงมือเอง (ซิม) → ทำให้ดู → ลองทำ · เนื้อหาของแต่ละหน้าอยู่ในจุดประสงค์ของด่านนั้นเท่านั้น
   ซิม: หมุนพีระมิด/กรวยแล้วแตะดูส่วนประกอบ (pcsdLab) · เปลี่ยนความสูงพีระมิด ดู h l สันข้าง · คลี่/พับพีระมิด 3 มิติ (pcsdFold)
        เททรายพีระมิด → ปริซึม, กรวย → ทรงกระบอก, ทรงกลม → ทรงกระบอก (pcsdPour) · เลือก r h ของกรวย ดู l · คลี่กรวยเป็นภาค 3 มิติ (pcsdUnroll)
        ลากจุดบนทรงกลม (pcsdSphere) · ปอกเปลือกส้มวางในวงกลม 4 วง (pcsdPeel)
   ใช้ h6dB q5dChip f6dEq pgdShow pgdTry pgdWrap pgdAt pgdHandle pgdGrab rjdPick tgMission tgDrag
   ========================================================= */
const pcsdIn = s => String(s).replace(/^<svg[^>]*>|<\/svg>$/g, '');
const pcsdAt = (x, y, svg, k = 1) => pgdAt(x, y, pcsdIn(svg), k);
const pcsdT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const pcsdCard = (x, y, w, hh, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14" fill="${fill}"/>`;
const pcsdN = x => (Math.round(x * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });

/* ---------- ซิมทั่วไป: รูป + แถวปุ่มเลือกค่า (+ ปุ่มทำ) + หมุนรูปได้ ---------- */
function pcsdLab(o) {
  const wrap = pgdWrap(), fig = h('div', { class: 'tg-board ia pcs-lab' + (o.rot ? ' pcs-rot' : '') }), out = fNote2(), mis = tgMission(o.missions, wrap), st = { ...o.st0, seen: {} }, v = { yaw: o.yaw ?? .55, pitch: o.pitch ?? .32, turn: 0 };
  const rows = (o.rows || []).map(r => { const row = h('div', { class: 'cy-tabs ia' }, ...(r.lab ? [h('span', { class: 'pcs-rl', html: r.lab })] : []));
    r.opts.forEach(([lab, val]) => { const b = h('button', { class: 'btn cy-tab', onclick: e => { e.stopPropagation(); st[r.key] = val; (st.seen[r.key] ||= new Set()).add(String(val)); if (r.on) Object.assign(st, r.on(st)); sfx.tap(); draw(); } }, lab); b.__k = r.key; b.__v = val; row.append(b); }); return row; });
  const acts = o.acts ? h('div', { class: 'cy-tabs ia pcs-acts' }, ...o.acts.map(([lab, f]) => h('button', { class: 'btn cy-tab pcs-act', onclick: e => { e.stopPropagation(); const r = f(st, redraw); if (r === false) sfx.no(); else sfx.pop(4); draw(); } }, lab))) : null;
  let raf = 0; const draw = () => { fig.innerHTML = o.svg(st, v); rows.forEach(row => [...row.querySelectorAll('button')].forEach(b => b.classList.toggle('on', String(st[b.__k]) === String(b.__v)))); out.innerHTML = o.info(st, v); mis.check({ ...st, turn: v.turn }); };
  const redraw = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
  if (o.rot) { let d = null;
    fig.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button !== 0) return; e.preventDefault(); d = [e.clientX, e.clientY, v.yaw, v.pitch, e.pointerId]; try { fig.setPointerCapture(e.pointerId); } catch (_) { } });
    fig.addEventListener('pointermove', e => { if (!d || e.pointerId !== d[4]) return; e.preventDefault(); const ny = d[2] + (e.clientX - d[0]) * .012, np = Math.max(o.pmin ?? -.9, Math.min(1.3, d[3] + (e.clientY - d[1]) * .01)); v.turn += Math.abs(ny - v.yaw) + Math.abs(np - v.pitch); v.yaw = ny; v.pitch = np; redraw(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => fig.addEventListener(t, e => { if (!d || e.pointerId !== d[4]) return; d = null; sfx.tap(); draw(); })); }
  if (o.drag) tgDrag(fig, p => { const n = o.drag(p, st); if (n) { Object.assign(st, n); redraw(); } });
  const side = h('div', { class: 'pcs-side' }, ...rows, ...(acts ? [acts] : []));
  wrap.append(h('div', { class: 'cap', html: o.cap }), mis.el, h('div', { class: 'tg-row pcs-row' }, fig, side), out); draw(); return wrap;
}
const pcsdSv = (W, H, s) => `<svg viewBox="0 0 ${W} ${H}" class="tg-scene pcs-sv" aria-hidden="true">${s}</svg>`;

/* ① หมุนพีระมิด เปลี่ยนฐาน แตะดูส่วนประกอบ */
const PCSD_PART = { base: ['ฐาน', 'รูปหลายเหลี่ยม 1 รูป อยู่ด้านล่าง (หมุนขึ้นจะเห็นใต้ฐาน)'], apex: ['จุดยอด', 'จุดที่หน้าข้างทุกหน้ามาพบกัน ไม่อยู่บนระนาบของฐาน'], faces: ['หน้าข้าง', 'รูปสามเหลี่ยมที่มีจุดยอดร่วมกัน'], ledges: ['สันข้าง', 'เส้นจากมุมของฐานไปที่จุดยอด'], bedges: ['สันฐาน', 'ด้านของรูปฐาน'] };
const pcsdPartsLab = () => pcsdLab({ rot: 1, cap: '<b>ลากบนรูป</b>เพื่อหมุนพีระมิด · แตะเลือกฐาน แล้วแตะชื่อส่วนประกอบเพื่อดูว่าอยู่ตรงไหน', st0: { n: 4, part: null, parts: [] },
  rows: [{ key: 'n', lab: 'ฐาน', opts: [3, 4, 5, 6].map(n => [`${PCS_TH[n]}`, n]) }, { key: 'part', lab: 'ดู', opts: Object.entries(PCSD_PART).map(([k, v]) => [v[0], k]), on: st => ({ parts: [...new Set([...st.parts, st.part])] }) }],
  svg: (st, v) => pcsdSv(440, 320, pcsdIn(pcsPyr(st.n, { W: 440, H: 320, yaw: v.yaw, pitch: v.pitch, hl: st.part === 'apex' ? null : st.part, apex: st.part === 'apex', pad: 40 }))),
  info: st => { const n = st.n, c = { base: 1, apex: 1, faces: n, ledges: n, bedges: n }; return `พีระมิดฐาน${PCS_TH[n]}: หน้า <b>${n + 1}</b> (ฐาน 1 + หน้าข้าง ${n}) สัน <b>${2 * n}</b> จุดยอด <b>${n + 1}</b>` + (st.part ? ` — <b>${PCSD_PART[st.part][0]}</b> มี ${c[st.part]} ${st.part === 'faces' ? 'หน้า' : st.part === 'base' ? 'ฐาน' : st.part === 'apex' ? 'จุด' : 'สัน'} — ${PCSD_PART[st.part][1]}` : ''); },
  missions: [['ลากหมุนพีระมิดดูรอบ ๆ', st => st.turn > 1.6], ['แตะดูส่วนประกอบให้ครบ 5 อย่าง', st => st.parts.length >= 5], ['ลองพีระมิดฐานอื่นอีก 2 แบบ', st => (st.seen.n?.size || 0) >= 2]] });

/* ② เปลี่ยนความสูงของพีระมิด (ฐานจัตุรัสด้าน 6) ดู h l และสันข้าง */
const pcsdHeightLab = () => pcsdLab({ rot: 1, pmin: -.1, cap: 'แตะเลือก<b>ความสูง h</b> ของพีระมิดฐานจัตุรัสยาวด้านละ 6 หน่วย ดูว่าความสูงเอียง l และสันข้างเปลี่ยนตามอย่างไร (ลากบนรูปเพื่อหมุน)', st0: { h: 6 },
  rows: [{ key: 'h', lab: 'h', opts: [2, 3, 4, 6, 8].map(x => [`${x}`, x]) }],
  svg: (st, v) => { const k = .4, l = Math.hypot(st.h, 3), e = Math.hypot(st.h, 3 * Math.SQRT2);
    const tri = (x0, y0, s) => { const B = [x0, y0], H2 = [x0, y0 - st.h * s], M = [x0 + 3 * s, y0]; return `<path d="M${H2[0]} ${H2[1]} L${B[0]} ${B[1]} L${M[0]} ${M[1]} Z" fill="${PCS.h}" fill-opacity=".1" stroke="none"/>` + pcsL(B, H2, PCS.h, 3, '7 5') + pcsL(B, M, PCS.ink, 2.6) + pcsL(H2, M, PCS.l, 3.6) + `<path d="M${x0} ${y0 - 12} h12 v12" fill="none" stroke="${PCS.ink}" stroke-width="1.8"/>`
      + pcsT(x0 - 8, y0 - st.h * s / 2 + 6, `h = ${st.h}`, PCS.h, 'end') + pcsT(x0 + 1.5 * s, y0 + 24, '3', PCS.ink) + pcsT(x0 + 1.5 * s + 12, y0 - st.h * s / 2 - 4, `l ≈ ${pcsN(l)}`, PCS.l, 'start'); };
    return pcsdSv(560, 330, pcsdIn(pcsPyr(4, { W: 330, H: 330, a: 6 * k, h: st.h * k, yaw: v.yaw, pitch: v.pitch, show: ['h', 'l', 'e'], pad: 44 })) + pcsdCard(340, 20, 214, 290, '#F7F4FF') + pcsT(447, 50, 'ภาพตัดตรงกลาง', PCS.fade, 'middle', 'cy-lb pcs-sm') + tri(372, 280, Math.min(26, 200 / st.h)) + pcsT(447, 78, `สันข้าง ≈ ${pcsN(e)}`, PCS.e, 'middle', 'cy-lb pcs-sm')); },
  info: st => { const l = Math.hypot(st.h, 3), e = Math.hypot(st.h, 3 * Math.SQRT2); return `h = <b>${st.h}</b>  l ≈ <b>${pcsN(l)}</b>  สันข้าง ≈ <b>${pcsN(e)}</b> — เรียงจากสั้นไปยาว: h &lt; l &lt; สันข้าง เสมอ ${st.h === 4 ? '(h = 4 ได้ l = 5 พอดี)' : ''}`; },
  missions: [['ลองความสูงให้ครบ 3 ค่า', st => (st.seen.h?.size || 0) >= 3], ['หาความสูงที่ทำให้ l ยาว 5 หน่วยพอดี', st => st.h === 4], ['หมุนดูว่า h อยู่ข้างใน l อยู่บนหน้าข้าง', st => st.turn > 1]] });

/* ④ คลี่/พับพีระมิด 3 มิติ (ลากซ้าย-ขวา) */
function pcsdFold() {
  const wrap = pgdWrap(), fig = h('div', { class: 'tg-board ia pcs-lab pcs-rot' }), out = fNote2(), tabs = h('div', { class: 'cy-tabs ia' }, h('span', { class: 'pcs-rl' }, 'ฐาน')), W = 470, H = 300;
  const mis = tgMission([['ลากคลี่พีระมิดออกจนแบน', s => s.flat], ['คลี่พีระมิดฐานอื่นอีกแบบ', s => s.flats >= 2], ['ลากกลับพับเป็นพีระมิด', s => s.back]], wrap);
  let n = 4, t = 0, net, kf = 1, flats = new Set(), wasFlat = false, back = false;
  const setN = m => { n = m; t = 0; wasFlat = false; net = s9netPyr(n, 1.3, 1.5); net.forEach((f, i) => { f.col = i ? PCS.side : PCS.base; }); const P = s9fold(net, 1).flatMap(f => f.P), c = s9mean(P); let R0 = .01; P.forEach(p => R0 = Math.max(R0, Math.hypot(...s9sub(p, c)))); kf = Math.min(W, H) / 2.05 / R0;
    tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.n === n)); draw(); };
  const draw = () => { const F = s9fold(net, t), e = t * t * (3 - 2 * t), pitch = .38 + 1.0 * e, yaw = .7 * (1 - e) + .1 * e, L = [-.3, .8, .5], c0 = s9mean(F.flatMap(f => f.P));
    const R = F.map(f => f.P.map(p => s9rot(s9sub(p, c0), yaw, pitch))), xy = R.flat(), x0 = Math.min(...xy.map(q => q[0])), x1 = Math.max(...xy.map(q => q[0])), y0 = Math.min(...xy.map(q => q[1])), y1 = Math.max(...xy.map(q => q[1]));
    const k = Math.min((W - 40) / (x1 - x0 || 1), (H - 50) / (y1 - y0 || 1), kf * 1.5), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const items = R.map((Q, i) => { const nn = s9newell(Q), nl = Math.hypot(...nn) || 1, lum = .86 + .16 * Math.abs(s9dot(nn, L) / nl / Math.hypot(...L)); return { i, z: s9mean(Q)[2], S: Q.map(q => [W / 2 + (q[0] - mx) * k, H / 2 - 10 - (q[1] - my) * k]), lum }; }).sort((a, b) => a.z - b.z);
    const flat = t >= .98; if (flat) { wasFlat = true; flats.add(n); } if (wasFlat && t <= .02) back = true;
    fig.innerHTML = pcsdSv(W, H, items.map(it => `<path d="M${it.S.map(p => `${s9r1(p[0])} ${s9r1(p[1])}`).join(' L')} Z" fill="${s9shade(F[it.i].col, it.lum)}" stroke="#2B2550" stroke-width="2" stroke-linejoin="round"/>`).join('')
      + `<path d="M40 ${H - 18} H${W - 40}" stroke="#E4DDF6" stroke-width="8" stroke-linecap="round"/>` + pgdHandle(40 + t * (W - 80), H - 18) + pcsT(W - 16, 26, t < .98 ? 'ลากไปทางขวา → คลี่' : '← ลากกลับ = พับ', PCS.fade, 'end', 'cy-lb pcs-sm'));
    out.innerHTML = !flat ? `พีระมิดฐาน${PCS_TH[n]} คลี่ออก ${Math.round(t * 100)}% — ลากต่อไปทางขวา` : `รูปคลี่: <b>ฐาน 1 รูป</b> (ชมพู) + <b>สามเหลี่ยม ${n} รูป</b> (เหลือง) — ผิวข้าง = ${n} × ½ × ด้านฐาน × l = ½ × รอบฐาน × l`;
    mis.check({ flat, flats: flats.size, back }); };
  [3, 4, 5, 6].forEach(m => tabs.append(h('button', { class: 'btn cy-tab', 'data-n': m, onclick: e => { e.stopPropagation(); sfx.tap(); setN(m); } }, PCS_TH[m])));
  tgDrag(fig, p => { const v = Math.max(0, Math.min(1, (p[0] - 40) / (W - 80))); t = v > .97 ? 1 : v < .03 ? 0 : v; draw(); });
  wrap.append(h('div', { class: 'cap', html: '<b>ลากจุดสีส้ม</b> (หรือลากบนรูป) ไปทางขวาเพื่อคลี่พีระมิดออก ลากกลับเพื่อพับ · แตะเลือกรูปของฐาน' }), mis.el, h('div', { class: 'tg-row pcs-row' }, fig, h('div', { class: 'pcs-side' }, tabs)), out); setN(4); return wrap;
}

/* ⑤ ⑪ ⑯ เทน้ำ/ทราย: ภาชนะต้นทางเทลงภาชนะปลายทาง (ภาพหน้าตรงแบบเฉียง) */
const PCSD_W = '#7EC8F2';
function pcsdPourSvg(o) { /* o = { box: 'prism' | 'cyl', src: 'pyr' | 'cone' | 'sph', lv, sf (น้ำในต้นทาง 0..1), hk (สัดส่วนความสูง), stream } */
  const W = 520, H = 300, gy = 262, bw = 150, bh = (o.box === 'cyl' && o.src === 'sph') ? 150 : 190 * (o.hk || 1), dx = 46, dy = 26, bx = 330, sx = 70, ry = 18; let s = o.bg === false ? '' : `<rect width="${W}" height="${H}" fill="#fff"/>`;
  const ell = (cx, cy, rx, r2, fill, op = 1, st = PCS.ink, dash = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${r2}" fill="${fill}" fill-opacity="${op}" stroke="${st}" stroke-width="2.2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  /* ต้นทาง */
  if (o.src === 'pyr') { const A = [sx + bw / 2 + dx / 2, gy - bh - dy / 2], B = [[sx, gy], [sx + bw, gy], [sx + bw + dx, gy - dy], [sx + dx, gy - dy]], f = p => `${s9r1(p[0])} ${s9r1(p[1])}`;
    s += `<path d="M${f(B[3])} L${f(A)} L${f(B[2])}" fill="none" stroke="${PCS.fade}" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M${f(B[0])} L${f(B[3])} L${f(B[2])}" fill="none" stroke="${PCS.fade}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    s += `<path d="M${f(B[0])} L${f(B[1])} L${f(A)} Z" fill="${o.sf ? '#F4C77A' : '#FFF6E3'}" stroke="${PCS.ink}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${f(B[1])} L${f(B[2])} L${f(A)} Z" fill="${o.sf ? '#E9B35E' : '#FCEFD6'}" stroke="${PCS.ink}" stroke-width="2.4" stroke-linejoin="round"/>`; }
  if (o.src === 'cone') { const cx = sx + bw / 2, R = bw / 2; s += `<path d="M${cx - R} ${gy} L${cx} ${gy - bh} L${cx + R} ${gy} A${R} ${ry} 0 0 1 ${cx - R} ${gy} Z" fill="${o.sf ? PCSD_W : '#EEF7FD'}" stroke="${PCS.ink}" stroke-width="2.4"/>` + `<path d="M${cx - R} ${gy} A${R} ${ry} 0 0 1 ${cx + R} ${gy}" fill="none" stroke="${PCS.fade}" stroke-width="1.6" stroke-dasharray="5 4"/>`; }
  if (o.src === 'sph') { const R = bw / 2, cx = sx + R, cy = gy - R; s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${o.sf ? PCSD_W : '#EEF7FD'}" stroke="${PCS.ink}" stroke-width="2.4"/><path d="M${cx - R} ${cy} A${R} ${R * .28} 0 0 0 ${cx + R} ${cy}" fill="none" stroke="${PCS.ink}" stroke-width="1.4"/>`; }
  /* ปลายทาง */
  const wl = Math.min(1, o.lv) * bh, wcol = o.src === 'pyr' ? '#F4C77A' : PCSD_W;
  if (o.box === 'prism') { const f = (x, y) => `${s9r1(x)} ${s9r1(y)}`;
    s += `<path d="M${f(bx, gy)} L${f(bx + dx, gy - dy)} L${f(bx + dx, gy - dy - bh)} M${f(bx + dx, gy - dy)} L${f(bx + bw + dx, gy - dy)}" fill="none" stroke="${PCS.fade}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    if (wl > .5) s += `<path d="M${f(bx, gy)} L${f(bx + bw, gy)} L${f(bx + bw + dx, gy - dy)} L${f(bx + bw + dx, gy - dy - wl)} L${f(bx + dx, gy - dy - wl)} L${f(bx, gy - wl)} Z" fill="${wcol}" fill-opacity=".85"/><path d="M${f(bx, gy - wl)} L${f(bx + bw, gy - wl)} L${f(bx + bw + dx, gy - dy - wl)} L${f(bx + dx, gy - dy - wl)} Z" fill="${s9shade(wcol, 1.08)}" stroke="${s9shade(wcol, .75)}" stroke-width="1.6"/>`;
    s += `<path d="M${f(bx, gy)} L${f(bx + bw, gy)} L${f(bx + bw, gy - bh)} L${f(bx, gy - bh)} Z M${f(bx + bw, gy)} L${f(bx + bw + dx, gy - dy)} L${f(bx + bw + dx, gy - dy - bh)} L${f(bx + bw, gy - bh)} M${f(bx, gy - bh)} L${f(bx + dx, gy - dy - bh)} L${f(bx + bw + dx, gy - dy - bh)}" fill="none" stroke="${PCS.ink}" stroke-width="2.4" stroke-linejoin="round"/>`; }
  if (o.box === 'cyl') { const cx = bx + bw / 2, R = bw / 2;
    s += `<path d="M${cx - R} ${gy} A${R} ${ry} 0 0 1 ${cx + R} ${gy}" fill="none" stroke="${PCS.fade}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    if (wl > .5) s += `<path d="M${cx - R} ${gy} A${R} ${ry} 0 0 0 ${cx + R} ${gy} V${gy - wl} A${R} ${ry} 0 0 1 ${cx - R} ${gy - wl} Z" fill="${wcol}" fill-opacity=".85"/>` + ell(cx, gy - wl, R, ry, s9shade(wcol, 1.08), 1, s9shade(wcol, .75));
    s += `<path d="M${cx - R} ${gy - bh} V${gy} A${R} ${ry} 0 0 0 ${cx + R} ${gy} V${gy - bh}" fill="none" stroke="${PCS.ink}" stroke-width="2.4"/>` + ell(cx, gy - bh, R, ry, 'none', 0);
    if (o.src === 'sph') s += `<circle cx="${cx}" cy="${gy - R}" r="${R}" fill="none" stroke="${PCS.r}" stroke-width="1.8" stroke-dasharray="6 5"/>`; }
  for (let i = 1; i < 3; i++) { const y = gy - bh * i / 3; s += `<path d="M${bx - 14} ${y} h10" stroke="${PCS.fade}" stroke-width="2"/>` + pcsT(bx - 18, y + 6, `${i}/3`, PCS.fade, 'end', 'cy-lb pcs-sm'); }
  if (o.stream) s += `<path d="M${sx + bw / 2 + 30} ${gy - bh - 30} C${(sx + bx) / 2 + 60} ${gy - bh - 90}, ${bx + bw / 2} ${gy - bh - 70}, ${bx + bw / 2 + 10} ${gy - bh + 10}" fill="none" stroke="${wcol}" stroke-width="9" stroke-linecap="round" opacity=".85"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="tg-scene pcs-sv" aria-hidden="true">${s}</svg>`;
}
function pcsdPour(o) { /* o = { box, srcs: [[ชื่อปุ่ม, src, frac]], hk: [[ป้าย, ค่า]], missions, cap, done(st) } */
  const lab = pcsdLab({ cap: o.cap, st0: { lv: 0, log: [], src: o.srcs[0][1], hk: o.hk ? o.hk[0][1] : 1, stream: 0, fulls: [], over: 0 },
    rows: o.hk ? [{ key: 'hk', lab: 'ความสูง', opts: o.hk, on: () => ({ lv: 0, log: [] }) }] : [],
    acts: [...o.srcs.map(([lb, src, fr]) => [lb, (st, redraw) => { if (st.lv + fr > 1 + 1e-6) { st.over = 1; return false; } st.src = src; st.over = 0; st.stream = 1; const from = st.lv, t0 = performance.now();
      const step = () => { const u = Math.min(1, (performance.now() - t0) / 700); st.lv = from + fr * u; if (u < 1) { redraw(); requestAnimationFrame(step); } else { st.stream = 0; st.lv = Math.round((from + fr) * 12) / 12; st.log = [...st.log, src]; if (st.lv >= 1 - 1e-6) st.fulls = [...st.fulls, `${st.hk}|${st.log.join(',')}`]; redraw(); } };
      requestAnimationFrame(step); }]), ['เทออกให้ว่าง', st => { st.lv = 0; st.log = []; st.over = 0; }]],
    svg: st => pcsdPourSvg({ bg: false, box: o.box, src: st.src, lv: st.lv, sf: !st.stream, hk: st.hk, stream: st.stream }), info: o.info, missions: o.missions });
  return lab;
}

/* ⑧ เลือกรัศมีและความสูงของกรวย ดูความสูงเอียง */
const pcsdConeTri = () => pcsdLab({ cap: 'แตะเลือก<b>รัศมี r</b> และ<b>ความสูง h</b> ของกรวย ดูสามเหลี่ยมมุมฉากข้างใน แล้วหาว่าคู่ใดให้ความสูงเอียง l เป็นจำนวนเต็ม', st0: { r: 6, h: 4 },
  rows: [{ key: 'r', lab: 'r', opts: [3, 5, 6, 8].map(x => [`${x}`, x]) }, { key: 'h', lab: 'h', opts: [4, 8, 12, 15].map(x => [`${x}`, x]) }],
  svg: st => { const l = Math.hypot(st.r, st.h), s = Math.min(190 / st.r, 220 / st.h), x0 = 320, y0 = 285, A = [x0, y0 - st.h * s], E = [x0 + st.r * s, y0];
    return pcsdSv(540, 320, pcsdIn(pcsCone({ W: 300, H: 320, r: st.r * .25, h: st.h * .25, show: ['tri', 'r', 'h', 'l'], lab: { r: 'r', h: 'h', l: 'l' }, pad: 40 }))
      + `<path d="M${A[0]} ${A[1]} L${x0} ${y0} L${E[0]} ${E[1]} Z" fill="${PCS.h}" fill-opacity=".14" stroke="none"/>` + pcsL([x0, y0], A, PCS.h, 3.4) + pcsL([x0, y0], E, PCS.r, 3.4) + pcsL(A, E, PCS.e, 3.8) + `<path d="M${x0} ${y0 - 14} h14 v14" fill="none" stroke="${PCS.ink}" stroke-width="2"/>`
      + pcsT(x0 - 10, y0 - st.h * s / 2 + 6, `${st.h}`, PCS.h, 'end') + pcsT(x0 + st.r * s / 2, y0 + 26, `${st.r}`, PCS.r) + pcsT((A[0] + E[0]) / 2 + 14, (A[1] + E[1]) / 2, Number.isInteger(l) ? `${l}` : `≈ ${pcsN(l)}`, PCS.e, 'start')); },
  info: st => { const q = st.r * st.r + st.h * st.h, l = Math.sqrt(q); return `l² = r² + h² = ${st.r}² + ${st.h}² = ${st.r * st.r} + ${st.h * st.h} = ${q} → l = √${q} ${Number.isInteger(l) ? '=' : '≈'} <b>${Number.isInteger(l) ? l : pcsN(l)}</b>${Number.isInteger(l) ? ' จำนวนเต็มพอดี' : ''}`; },
  missions: [['หาคู่ที่ได้ l = 5', st => st.r === 3 && st.h === 4], ['หาคู่ที่ได้ l = 13', st => st.r === 5 && st.h === 12], ['หาคู่ที่ได้ l = 17', st => st.r === 8 && st.h === 15]] });

/* ⑦ หมุนกรวย แตะดูส่วนประกอบ */
const PCSD_CP = { base: ['ฐาน', 'วงกลม 1 วง', { hl: 'base' }], apex: ['จุดยอด', 'ยอดแหลม 1 จุด', { apex: 1 }], r: ['รัศมี', 'จากจุดศูนย์กลางของฐานถึงขอบ', { show: ['r'] }], d: ['เส้นผ่านศูนย์กลาง', 'ผ่านจุดศูนย์กลาง ยาว 2 เท่าของรัศมี', { show: ['d'] }], h: ['ความสูง', 'จากจุดยอดตั้งฉากกับฐาน (อยู่ข้างใน)', { show: ['h'] }], l: ['ความสูงเอียง', 'จากจุดยอดถึงขอบฐานตามผิวข้าง', { show: ['l'] }] };
const pcsdConeParts = () => pcsdLab({ rot: 1, cap: '<b>ลากบนรูป</b>เพื่อหมุนกรวย แล้วแตะชื่อส่วนประกอบเพื่อดูว่าอยู่ตรงไหน', st0: { part: null, parts: [] },
  rows: [{ key: 'part', lab: 'ดู', opts: Object.entries(PCSD_CP).map(([k, v]) => [v[0], k]), on: st => ({ parts: [...new Set([...st.parts, st.part])] }) }],
  svg: (st, v) => pcsdSv(440, 320, pcsdIn(pcsCone({ W: 440, H: 320, yaw: v.yaw, pitch: v.pitch, pad: 40, ...(st.part ? PCSD_CP[st.part][2] : {}) }))),
  info: st => st.part ? `<b>${PCSD_CP[st.part][0]}</b> — ${PCSD_CP[st.part][1]}` : 'กรวยมีฐานเป็นวงกลม จุดยอด 1 จุด และผิวข้างเป็นผิวโค้ง (ไม่มีสัน)',
  missions: [['ลากหมุนกรวยดูรอบ ๆ', st => st.turn > 1.4], ['แตะดูส่วนประกอบ 3 อย่าง', st => st.parts.length >= 3], ['แตะดูให้ครบทั้ง 6 อย่าง', st => st.parts.length >= 6]] });

/* ⑨ คลี่ผิวข้างกรวยเป็นภาค (3 มิติ): ผิวข้างคงความสูงเอียง l ไว้ ม้วนรอบวงกลมรัศมี ρ ที่ค่อย ๆ ขยายจาก r ถึง l */
function pcsdUnrollSvg(r, l, u, W = 470, H = 300) {
  const rho = r + u * (l - r), hh = Math.sqrt(Math.max(0, l * l - rho * rho)), al = 2 * Math.PI * r / rho, N = 40, yaw = .2, pitch = .42 + .55 * u, L = [-.3, .8, .5];
  const A = [0, hh, 0], arc = Array.from({ length: N + 1 }, (_, j) => { const ph = Math.PI - al / 2 + al * j / N; return [rho * Math.sin(ph), 0, rho * Math.cos(ph)]; });
  const tri = arc.slice(0, -1).map((p, j) => [A, p, arc[j + 1]]), cen = [0, hh / 2 * (1 - u), 0], k = Math.min((W - 60) / (2 * l), (H - 70) / (l * 1.15)), cy0 = H / 2 + 6;
  const R = q => s9rot(s9sub(q, cen), yaw, pitch), S = q => { const z = R(q); return [W / 2 + z[0] * k, cy0 - z[1] * k]; };
  const items = tri.map(T => { const Q = T.map(R), n = s9newell(Q), nl = Math.hypot(...n) || 1, out = n[2] > 0; return { z: s9mean(Q)[2], d: T.map(S), lum: .82 + .2 * Math.abs(s9dot(n, L) / nl / Math.hypot(...L)), out }; }).sort((a, b) => a.z - b.z);
  let s = items.map(it => `<path d="M${it.d.map(p => `${s9r1(p[0])} ${s9r1(p[1])}`).join(' L')} Z" fill="${s9shade(it.out ? PCS.cone : '#E3F1FB', it.lum)}" stroke="${s9shade(it.out ? PCS.cone : '#E3F1FB', it.lum)}" stroke-width=".8"/>`).join('');
  const sa = arc.map(S), s0 = S(arc[0]), sA = S(A);
  s += `<path d="M${sa.map(p => `${s9r1(p[0])} ${s9r1(p[1])}`).join(' L')}" fill="none" stroke="${PCS.r}" stroke-width="4.5" stroke-linecap="round"/>` + pcsL(sA, s0, PCS.e, 3.6) + pcsL(sA, S(arc[N]), PCS.ink, 2);
  s += pcsT((sA[0] + s0[0]) / 2 - 12, (sA[1] + s0[1]) / 2, `l = ${l}`, PCS.e, 'end');
  if (u > .97) s += pcsT(24, 256, 'ส่วนโค้งสีแดง = 2πr', PCS.r, 'start');
  return s;
}
const pcsdUnroll = () => pcsdLab({ cap: '<b>ลากจุดสีส้ม</b> (หรือลากบนรูป) ไปทางขวาเพื่อคลี่ผิวข้างของกรวยออก · แตะเลือกขนาดกรวย', st0: { c: 0, u: 0, flats: [] },
  rows: [{ key: 'c', lab: 'กรวย', opts: [['r 3, l 5', 0], ['r 5, l 13', 1], ['r 4, l 5', 2]], on: () => ({ u: 0 }) }],
  drag: (p, st) => { const v = Math.max(0, Math.min(1, (p[0] - 40) / 390)), u = v > .97 ? 1 : v; return { u, flats: u === 1 && !st.flats.includes(st.c) ? [...st.flats, st.c] : st.flats }; },
  svg: st => { const [r, l] = [[3, 5], [5, 13], [4, 5]][st.c]; return pcsdSv(470, 300, pcsdUnrollSvg(r, l, st.u) + `<path d="M40 282 H430" stroke="#E4DDF6" stroke-width="8" stroke-linecap="round"/>` + pgdHandle(40 + st.u * 390, 282)); },
  info: st => { const [r, l] = [[3, 5], [5, 13], [4, 5]][st.c]; return st.u < 1 ? `กรวยรัศมี ${r} ความสูงเอียง ${l} — คลี่ออก ${Math.round(st.u * 100)}%` : `แบนแล้ว: รูปเสี้ยววงกลม <b>รัศมี = l = ${l}</b> ส่วนโค้ง = เส้นรอบฐาน 2π × ${r} — เป็น ${r}/${l} ของวงกลมรัศมี ${l} มุมที่จุดศูนย์กลาง = 360° × ${r}/${l} = <b>${pcsdN(360 * r / l)}°</b>`; },
  missions: [['คลี่ผิวข้างออกจนแบน', st => st.flats.length >= 1], ['คลี่กรวยอีกขนาดหนึ่ง', st => st.flats.length >= 2], ['คลี่ให้ครบทั้ง 3 ขนาด', st => st.flats.length >= 3]] });

/* ⑬ ลากจุดบนทรงกลม: รัศมียาวเท่ากันเสมอ · AB ผ่านจุดศูนย์กลาง = เส้นผ่านศูนย์กลาง */
function pcsdSphere() { const W = 470, H = 300, cx = 200, cy = 150, R = 120, P = a => [cx + R * Math.cos(a), cy - R * Math.sin(a)];
  return pcsdLab({ cap: '<b>ลากจุดสีส้ม A</b> และ<b>จุดสีฟ้า B</b> ไปบนขอบทรงกลม (รัศมี 7 ซม.) สังเกตความยาว OA และ AB', st0: { a: .6, b: 2.4, trav: 0, dias: [], h: null, t: 0 },
    drag: (p, st) => { const g = pgdGrab(st, p, { a: P(st.a), b: P(st.b) }), ang = Math.atan2(-(p[1] - cy), p[0] - cx), n = { ...g };
      if (g.h === 'a') { n.trav = st.trav + Math.abs(Math.atan2(Math.sin(ang - st.a), Math.cos(ang - st.a))); n.a = ang; } else n.b = ang;
      const A2 = n.a ?? st.a, B2 = n.b ?? st.b, dd = Math.abs(Math.atan2(Math.sin(A2 - B2), Math.cos(A2 - B2)));
      if (dd > Math.PI - .06) { if (g.h === 'a') n.a = B2 + Math.PI; else n.b = A2 + Math.PI; const key = Math.round(((A2 % Math.PI) + Math.PI) % Math.PI * 4); if (!st.dias.includes(key)) n.dias = [...st.dias, key]; } return n; },
    svg: st => { const A = P(st.a), B = P(st.b), dd = Math.abs(Math.atan2(Math.sin(st.a - st.b), Math.cos(st.a - st.b))), ab = 14 * Math.sin(dd / 2), dia = dd > Math.PI - .02;
      return pcsdSv(W, H, pcsdIn(pcsSph({ W: 400, H: 300 })) + pcsL([cx, cy], A, PCS.r, 3.6) + pcsL([cx, cy], B, PCS.b || '#2F7BC0', 2.6, dia ? '' : '6 5') + pcsL(A, B, PCS.l, dia ? 4.5 : 2.6, dia ? '' : '8 6')
        + `<circle cx="${cx}" cy="${cy}" r="6" fill="${PCS.ink}"/>` + pcsT(cx - 10, cy + 24, 'O', PCS.ink, 'end') + pgdHandle(A[0], A[1]) + pgdHandle(B[0], B[1], '#2F7BC0')
        + pcsdCard(352, 70, 110, 160, '#F7F4FF') + pcsT(407, 110, 'OA = 7', PCS.r) + pcsT(407, 160, `AB ≈ ${pcsN(ab)}`, PCS.l) + pcsT(407, 205, dia ? '= 2r' : '', PCS.l)); },
    info: st => { const dd = Math.abs(Math.atan2(Math.sin(st.a - st.b), Math.cos(st.a - st.b))); return dd > Math.PI - .02 ? `AB ผ่านจุดศูนย์กลาง O: <b>AB เป็นเส้นผ่านศูนย์กลาง</b> = 7 + 7 = 14 ซม. = 2r` : `ย้าย A ไปที่ใดก็ได้ OA = <b>7 ซม.</b> เท่าเดิม (รัศมี) — ลองลาก B ให้ AB ผ่านจุด O`; },
    missions: [['ลาก A ไปรอบ ๆ ให้ไกล', st => st.trav > 2.4], ['ทำ AB ให้ผ่านจุดศูนย์กลาง', st => st.dias.length >= 1], ['ทำเส้นผ่านศูนย์กลางในแนวอื่นอีกเส้น', st => st.dias.length >= 2]] }); }

/* ⑭ ปอกเปลือกส้มวางลงในวงกลมรัศมีเท่าส้ม */
function pcsdPeelSvg(k, R, lab = true) { /* k = ชิ้นที่วางแล้ว 0..16 */
  const W = 520, H = 290, cx0 = 92, cy0 = 150; let s = '';
  const left = 1 - k / 16; s = `<rect width="${W}" height="${H}" fill="#fff"/>` + (left > .01 ? `<g transform="translate(${cx0 - 92 * R} ${cy0 - 145 * R}) scale(${R})" opacity="${s9r1(.3 + .7 * left)}">${pcsdIn(pcsSph({ W: 184, H: 290, col: '#FFB347' }))}</g>` + (lab ? pcsT(cx0, 276, `เหลือเปลือก ${Math.round(left * 100)}%`, PCS.fade, 'middle', 'cy-lb pcs-sm') : '') : lab ? pcsT(cx0, cy0, 'ปอกหมดแล้ว', PCS.fade, 'middle', 'cy-lb pcs-sm') : '');
  const rr = 52 * R; [[250, 82], [390, 82], [250, 218], [390, 218]].forEach(([x, y], c) => { s += `<circle cx="${x}" cy="${y}" r="${rr}" fill="#FFF6E9" stroke="${PCS.ink}" stroke-width="2.2"/>`;
    for (let q = 0; q < 4; q++) { const i = c * 4 + q; if (i >= k) break; const a0 = q * Math.PI / 2 - Math.PI / 2, a1 = a0 + Math.PI / 2, p = a => [x + rr * Math.cos(a), y + rr * Math.sin(a)], P0 = p(a0), P1 = p(a1);
      s += `<path d="M${x} ${y} L${s9r1(P0[0])} ${s9r1(P0[1])} A${rr} ${rr} 0 0 1 ${s9r1(P1[0])} ${s9r1(P1[1])} Z" fill="#FFB347" stroke="#D9822B" stroke-width="1.4"/>`; }
    s += pcsT(x, y + 7, k >= c * 4 + 4 ? 'πr²' : '', PCS.ink); });
  return `<svg viewBox="0 0 ${W} ${H}" class="tg-scene pcs-sv" aria-hidden="true">${s}</svg>`;
}
const pcsdPeel = () => pcsdLab({ cap: 'แตะ<b>ปอกเปลือก</b>ทีละชิ้น วางลงในวงกลมที่มีรัศมีเท่ากับส้ม ดูว่าเปลือกทั้งลูกเต็มวงกลมกี่วง', st0: { k: 0, done: [], R: 1 },
  rows: [{ key: 'R', lab: 'ส้ม', opts: [['ลูกเล็ก', .75], ['ลูกใหญ่', 1]], on: () => ({ k: 0 }) }],
  acts: [['ปอกเปลือก 1 ชิ้น', st => { if (st.k >= 16) return false; st.k += 1; if (st.k === 16 && !st.done.includes(st.R)) st.done = [...st.done, st.R]; }], ['ปอก 4 ชิ้น', st => { if (st.k >= 16) return false; st.k = Math.min(16, st.k + 4); if (st.k === 16 && !st.done.includes(st.R)) st.done = [...st.done, st.R]; }], ['เริ่มใหม่', st => { st.k = 0; }]],
  svg: st => pcsdPeelSvg(st.k, st.R),
  info: st => st.k < 16 ? `วางเปลือกแล้ว ${st.k} ชิ้น เต็ม ${Math.floor(st.k / 4)} วง` : `เปลือกทั้งลูกเต็มวงกลมรัศมีเท่าส้มพอดี <b>4 วง</b> → พื้นที่ผิวทรงกลม = 4 × πr² = <b>4πr²</b>`,
  missions: [['วางเปลือกให้เต็มวงกลมวงแรก', st => st.k >= 4], ['ปอกจนหมดลูก', st => st.done.length >= 1], ['ลองส้มอีกขนาด ก็ได้ 4 วงเหมือนกัน', st => st.done.length >= 2]] });

/* รูปประกอบหลายชิ้น (ด่าน 20): ทรงกระบอก + กรวย ฯลฯ ซ้อนในแนวตั้ง */
const pcsdShift = (m, d) => ({ ...m, V: m.V.map(v => [v[0], v[1] + d, v[2]]), C: m.C ? [m.C[0], m.C[1] + d, m.C[2]] : m.C });
const pcsdStack = (parts, o = {}) => { let y = 0; const M = parts.map(([kind, r, hh, col]) => { const m = kind === 'cyl' ? s9prism(48, r, hh, { side: col || '#BFE3C9', base: '#E2F2E7' }) : s9pyr(48, r, hh, { side: col || PCS.cone, base: '#CFE5F7' }); const s = pcsdShift(m, y + hh / 2); y += hh; return s; });
  return s9render(M, { W: o.W || 220, H: o.H || 220, yaw: .55, pitch: .28, pad: o.pad ?? 24, hidden: false }); };

/* =========================================================
   หน้าสอนของแต่ละด่าน
   ========================================================= */
const pcsdPy = (n, x, y, o = {}) => pcsdAt(x, y, pcsPyr(n, { W: 220, H: 200, pad: 30, ...o }));
const pcsdCo = (x, y, o = {}) => pcsdAt(x, y, pcsCone({ W: 220, H: 200, pad: 30, ...o }));
const pcsdSp = (x, y, o = {}) => pcsdAt(x, y, pcsSph({ W: 220, H: 200, ...o }));
const pcsdTri2 = (x, y, b, hh, k, lb) => `<path d="M${x} ${y} L${x + b * k} ${y} L${x + b * k * .4} ${y - hh * k} Z" fill="${PCS.side}" stroke="${PCS.ink}" stroke-width="2.4" stroke-linejoin="round"/>` + pcsL([x + b * k * .4, y - hh * k], [x + b * k * .4, y], PCS.l, 3, '6 4') + `<path d="M${x + b * k * .4} ${y - 12} h12 v12" fill="none" stroke="${PCS.ink}" stroke-width="1.6"/>` + pcsT(x + b * k / 2, y + 24, lb[0]) + pcsT(x + b * k * .4 + 10, y - hh * k / 2, lb[1], PCS.l, 'start');
const PCSD_TEACH = {
  3901: L => [
    h6dB('พีระมิดคืออะไร', [[pcsdPy(4, 0, 10), 'พีระมิดมี<b>ฐาน</b> 1 ฐาน เป็นรูปหลายเหลี่ยม และมี<b>จุดยอด</b> 1 จุดที่ไม่อยู่บนระนาบเดียวกับฐาน'],
      [pcsdPy(4, 220, 10, { hl: 'faces' }), 'ลากเส้นจากทุกมุมของฐานไปที่จุดยอด ได้<b>หน้าข้าง</b>เป็นรูปสามเหลี่ยม'],
      [pcsdT(220, 238, 'ชื่อ = พีระมิดฐาน + ชื่อรูปของฐาน', H6C.p), 'เรียกชื่อพีระมิดตามรูปของฐาน เช่น พีระมิดฐานสี่เหลี่ยม พีระมิดฐานห้าเหลี่ยม']], 'ฐาน 1 ฐาน จุดยอด 1 จุด หน้าข้างเป็นรูปสามเหลี่ยม', { W: 440, H: 250 }),
    h6dB('หน้า สัน จุดยอด', [[pcsdPy(5, 0, 0, { hl: 'bedges' }) + pcsdT(110, 205, 'สันฐาน', PCS.r), '<b>สันฐาน</b> คือด้านของรูปฐาน'], [pcsdPy(5, 220, 0, { hl: 'ledges' }) + pcsdT(330, 205, 'สันข้าง', PCS.e), '<b>สันข้าง</b> ลากจากมุมของฐานไปที่จุดยอด'],
      [pcsdT(220, 245, 'ฐาน n เหลี่ยม: หน้า n + 1   สัน 2n   จุดยอด n + 1', H6C.p), 'ฐานห้าเหลี่ยม: หน้า 6 สัน 10 จุดยอด 6']], 'นับส่วนประกอบได้จากจำนวนด้านของฐาน', { W: 440, H: 260 }),
    h6dOld('หมุนพีระมิดแล้วแตะดูส่วนประกอบ', el => el.append(pcsdPartsLab())),
    pgdShow('นับส่วนประกอบของพีระมิดฐานหกเหลี่ยม', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsPyr(6, { W: 300, H: 230 })), q: 'พีระมิดฐานหกเหลี่ยมมีหน้า สัน และจุดยอดอย่างละเท่าใด',
      steps: [{ w: 'หน้า = ฐาน 1 + หน้าข้าง 6 = 7 หน้า', n: '' }, { w: 'สัน = สันฐาน 6 + สันข้าง 6 = 12 สัน', n: '' }, { w: 'จุดยอด = มุมของฐาน 6 + ยอด 1 = 7 จุด', n: '', ans: 1 }], fin: 'นับแยกส่วนฐานกับส่วนที่ไปที่จุดยอด', say: 'เจ็ดหน้า สิบสองสัน เจ็ดจุดยอด' }),
    pgdTry(L, 'รู้จักพีระมิด', 4)],

  3902: L => [
    h6dB('ความสูง 2 แบบของพีระมิด', [[pcsdPy(4, 0, 0, { show: ['h'], lab: { h: 'h' } }), '<b>ความสูง (h)</b> ลากจากจุดยอด<b>ตั้งฉากกับฐาน</b> อยู่ข้างในพีระมิด'],
      [pcsdPy(4, 220, 0, { show: ['l'], lab: { l: 'l' } }), '<b>ความสูงเอียง (l)</b> อยู่บนหน้าข้าง ลากจากจุดยอดตั้งฉากกับสันฐานที่จุดกึ่งกลาง'],
      [pcsdT(110, 232, 'ใช้หาปริมาตร', PCS.h) + pcsdT(330, 232, 'ใช้หาพื้นที่หน้าข้าง', PCS.l), 'ต้องดูให้ดีว่าโจทย์ให้ความสูงแบบใด']], 'h ตั้งฉากกับฐาน l อยู่บนหน้าข้าง', { W: 440, H: 250 }),
    h6dB('สามเส้นที่ออกจากจุดยอด', [[pcsdAt(0, 0, pcsPyr(4, { W: 240, H: 230, show: ['h', 'l', 'e'], lab: { h: 'h', l: 'l', e: 'สันข้าง' } })), 'จากจุดยอดมีเส้นสำคัญ 3 เส้น: ความสูง ความสูงเอียง สันข้าง'],
      [pcsdT(340, 70, 'h ลงตรงกลางฐาน', PCS.h, 'r4d-sm') + pcsdT(340, 115, 'l ไปกึ่งกลางสันฐาน', PCS.l, 'r4d-sm') + pcsdT(340, 160, 'สันข้าง ไปมุมฐาน', PCS.e, 'r4d-sm'), 'ยิ่งปลายเส้นอยู่ไกลจากกลางฐาน เส้นยิ่งยาว'],
      [pcsdT(220, 225, 'h < l < สันข้าง', H6C.p, 'r4d-big'), 'ความสูงสั้นที่สุด สันข้างยาวที่สุด']], 'ความสูงเอียงยาวกว่าความสูงเสมอ', { W: 440, H: 240 }),
    h6dOld('เปลี่ยนความสูงของพีระมิด', el => el.append(pcsdHeightLab())),
    h6dOld('ใช้ความสูงแบบใด', el => el.append(rjdPick('งานนี้ต้องใช้ความสูงแบบใด', [['หาปริมาตรของพีระมิด', 0], ['หาพื้นที่หน้าข้าง 1 หน้า', 1], ['หาพื้นที่ผิวข้างทั้งหมด', 1], ['หาว่าบรรจุทรายได้เท่าใด', 0]], ['ความสูง h', 'ความสูงเอียง l'],
      i => ['ปริมาตรใช้ความสูงตั้งฉาก h', 'หน้าข้างเป็นสามเหลี่ยม สูงเท่ากับ l', 'ผิวข้าง = หน้าข้างหลายหน้า ใช้ l', 'บรรจุได้ = ปริมาตร ใช้ h'][i]))),
    pgdTry(L, 'ความสูง 2 แบบ', 4)],

  3903: L => [
    h6dB('หน้าข้างคือรูปสามเหลี่ยม', [[pcsdTri2(20, 190, 8, 6, 20, ['ฐาน 8', 'สูง 6']), 'ทบทวน: พื้นที่สามเหลี่ยม = ½ × ฐาน × สูง = ½ × 8 × 6 = 24'],
      [pcsdPy(4, 220, 0, { hl: 'face', show: ['l'], lab: { l: 'l', a: 'a' } }), 'หน้าข้างของพีระมิดเป็นสามเหลี่ยม ฐาน = สันฐาน a สูง = ความสูงเอียง l'],
      [pcsdT(220, 245, 'หน้าข้าง 1 หน้า = ½ × a × l', H6C.g, 'r4d-big'), 'ใช้ความสูงเอียง ไม่ใช่ความสูงของพีระมิด']], 'หน้าข้าง 1 หน้า = ½ × สันฐาน × ความสูงเอียง', { W: 440, H: 260 }),
    q5dChip('พื้นที่ฐานหลายแบบ', 'แตะเลือกพีระมิด ดูพื้นที่ฐาน (ลองให้ครบ 3 แบบ)', [0, 1, 2, 3], i => ['ฐานจัตุรัส', 'ฐานผืนผ้า', 'ฐานสามเหลี่ยม', 'ฐานหกเหลี่ยม'][i], i => { if (i == null) return { s: pcsdT(200, 100, 'แตะพีระมิดด้านล่าง', '#8E86B0'), H: 200 };
      const D = [[4, {}, '6 × 6 = 36'], [4, { rect: [3, 1.8] }, '8 × 5 = 40'], [3, {}, '½ × 6 × 4 = 12'], [6, {}, '6 × 10 = 60']][i];
      return { s: pcsdAt(0, 0, pcsPyr(D[0], { W: 200, H: 200, hl: 'base', pitch: .7, pad: 26, ...D[1] })) + pcsdT(300, 80, ['ด้าน 6', 'ยาว 8 กว้าง 5', 'ฐาน 6 สูง 4', 'สามเหลี่ยม 6 รูป รูปละ 10'][i], H6C.ink, 'r4d-sm') + pcsdT(300, 130, D[2], '#C2185B', 'r4d-big'), H: 200, note: `พื้นที่ฐาน = ${D[2]} ตร.หน่วย ${i === 3 ? '(แบ่งหกเหลี่ยมด้านเท่าเป็นสามเหลี่ยม 6 รูป)' : ''}` }; }),
    q5dChip('รวมหน้าข้าง', 'แตะเลือกพีระมิดฐานจัตุรัส ดูพื้นที่หน้าข้าง (ลองให้ครบ 3 แบบ)', [[6, 5], [8, 5], [12, 10], [10, 13]], v => `ด้าน ${v[0]} l ${v[1]}`, v => { if (v == null) return { s: pcsdT(200, 100, 'แตะพีระมิดด้านล่าง', '#8E86B0'), H: 200 }; const [a, l] = v, f = a * l / 2;
      return { s: pcsdAt(0, 0, pcsPyr(4, { W: 200, H: 200, hl: 'face', show: ['l'], lab: { l: `${l}`, a: `${a}` }, pad: 26 })) + pcsdT(300, 70, `1 หน้า = ½ × ${a} × ${l} = ${f}`, H6C.g, 'r4d-sm') + pcsdT(300, 125, `4 หน้า = ${4 * f}`, H6C.p, 'r4d-big'), H: 200, note: `หน้าข้าง 4 หน้าเท่ากัน รวม = 4 × ${f} = <b>${4 * f}</b> ตร.หน่วย` }; }),
    pgdShow('พีระมิดฐานผืนผ้า หน้าข้าง 2 แบบ', { W: 300, H: 220, fig: pcsdAt(0, 0, pcsPyr(4, { W: 300, H: 220, rect: [3, 2.1], lab: { a: '20', d: '14' } })), q: 'พีระมิดฐานสี่เหลี่ยมผืนผ้ายาว 20 ซม. กว้าง 14 ซม. หน้าข้างบนด้านยาวสูงเอียง 25 ซม. หน้าข้างบนด้านกว้างสูงเอียง 26 ซม. หน้าข้างรวมกันมีพื้นที่เท่าใด',
      steps: [{ w: 'ด้านยาว 2 หน้า = 2 × ½ × 20 × 25 = 500', n: '' }, { w: 'ด้านกว้าง 2 หน้า = 2 × ½ × 14 × 26 = 364', n: 'ความสูงเอียงไม่เท่ากัน' }, { w: 'รวม = 500 + 364 = 864 ตร.ซม.', n: '', ans: 1 }], fin: 'ฐานผืนผ้ามีหน้าข้าง 2 แบบ แบบละ 2 หน้า', say: 'แปดร้อยหกสิบสี่ตารางเซนติเมตร' }),
    pgdTry(L, 'พื้นที่ฐานและหน้าข้าง', 5)],

  3904: L => [
    h6dB('รูปคลี่ของพีระมิด', [[pcsdAt(0, 0, pcsNet(4, { W: 220, H: 220, la: 'a', ll: 'l' })), 'คลี่พีระมิดออก ได้<b>ฐาน 1 รูป</b> และ<b>สามเหลี่ยม</b>เท่าจำนวนด้านของฐาน'],
      [pcsdT(330, 60, 'ผิวข้าง = สามเหลี่ยมทุกรูป', '#B07A00', 'r4d-sm'), '<b>พื้นที่ผิวข้าง</b> = หน้าข้างทุกหน้ารวมกัน (ไม่รวมฐาน)'], [pcsdT(330, 110, 'ผิวทั้งหมด = ฐาน + ผิวข้าง', H6C.p, 'r4d-sm'), '<b>พื้นที่ผิวทั้งหมด</b> = ทุกรูปในรูปคลี่'],
      [pcsdT(220, 245, 'ผิวข้าง = ½ × รอบฐาน × l', H6C.g, 'r4d-big'), 'ฐานด้านเท่า: n × ½ × a × l = ½ × (n × a) × l']], 'ผิวข้าง = ½ × ความยาวรอบฐาน × ความสูงเอียง', { W: 440, H: 260 }),
    h6dOld('คลี่และพับพีระมิด', el => el.append(pcsdFold())),
    pgdShow('พื้นที่ผิวทั้งหมดของพีระมิดฐานจัตุรัส', { W: 320, H: 230, fig: pcsdAt(0, 0, pcsNet(4, { W: 320, H: 230, la: '12', ll: '10' })), q: 'พีระมิดฐานจัตุรัสยาวด้านละ 12 ซม. ความสูงเอียง 10 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด',
      steps: [{ w: 'ฐาน = 12 × 12 = 144', n: '' }, { w: 'ผิวข้าง = ½ × (4 × 12) × 10 = 240', n: 'รอบฐาน = 48' }, { w: 'ผิวทั้งหมด = 144 + 240 = 384 ตร.ซม.', n: '', ans: 1 }], fin: 'อย่าลืมบวกฐาน', say: 'สามร้อยแปดสิบสี่ตารางเซนติเมตร' }),
    f6dEq('ผิวข้างของพีระมิดฐานหกเหลี่ยม', [{ e: 'ผิวข้าง = {1|2} × รอบฐาน × l' }, { e: '= {1|2} × (6 × 5) × 9', w: 'รอบฐาน = 6 × 5 = 30', n: '' }, { e: '= *135 ตร.ซม.', w: '', n: '', ans: 1 }], { q: 'พีระมิดฐานหกเหลี่ยมด้านเท่ายาวด้านละ 5 ซม. ความสูงเอียง 9 ซม. มีพื้นที่ผิวข้างเท่าใด', fin: 'หาความยาวรอบฐานก่อน', say: 'หนึ่งร้อยสามสิบห้าตารางเซนติเมตร' }),
    pgdTry(L, 'พื้นที่ผิวพีระมิด', 5)],

  3905: L => [
    h6dB('เททรายจากพีระมิดลงปริซึม', [[pcsdIn(pcsdPourSvg({ box: 'prism', src: 'pyr', lv: 0, sf: 1 })), 'พีระมิดกับปริซึมมี<b>ฐานเท่ากัน</b>และ<b>สูงเท่ากัน</b>'],
      [pcsdIn(pcsdPourSvg({ box: 'prism', src: 'pyr', lv: 1 / 3, sf: 1 })), 'เททรายเต็มพีระมิด 1 ครั้ง ได้ ⅓ ของปริซึม'], [pcsdIn(pcsdPourSvg({ box: 'prism', src: 'pyr', lv: 1, sf: 1 })), 'เท 3 ครั้งเต็มพอดี'],
      [pcsdCard(110, 6, 300, 40, '#FFF6E3') + pcsdT(260, 34, 'V = ⅓ × พื้นที่ฐาน × สูง = ⅓Bh', H6C.p), 'ปริมาตรพีระมิด = ⅓ ของปริซึมที่ฐานและสูงเท่ากัน']], 'V = ⅓Bh', { W: 520, H: 300 }),
    h6dOld('เททรายพีระมิด → ปริซึม', el => el.append(pcsdPour({ box: 'prism', srcs: [['เททรายจากพีระมิด', 'pyr', 1 / 3]], hk: [['สูง', 1], ['เตี้ย', .66]],
      cap: 'แตะ<b>เททรายจากพีระมิด</b> ลงปริซึมที่ฐานเท่ากันและสูงเท่ากัน นับว่าเทกี่ครั้งจึงเต็ม แล้วเปลี่ยนความสูงลองใหม่',
      info: st => st.over ? 'เต็มแล้ว เทต่อจะล้น — แตะ “เทออกให้ว่าง” เพื่อลองใหม่' : st.lv >= 1 - 1e-6 ? `เต็มพอดีเมื่อเท <b>${st.log.length} ครั้ง</b> → พีระมิดจุได้ ⅓ ของปริซึม` : `เทแล้ว ${st.log.length} ครั้ง ทรายสูง ${pcsdN(st.lv * 3)}/3 ของปริซึม`,
      missions: [['เททรายลงปริซึม 1 ครั้ง', st => st.log.length >= 1], ['เทจนปริซึมเต็มพอดี', st => st.fulls.length >= 1], ['เปลี่ยนความสูงแล้วเทจนเต็มอีกครั้ง', st => new Set(st.fulls.map(f => f.split('|')[0])).size >= 2]] }))),
    pgdShow('ปริมาตรพีระมิดฐานจัตุรัส', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsPyr(4, { W: 300, H: 230, show: ['h'], lab: { h: '8', a: '9' } })), q: 'พีระมิดฐานจัตุรัสยาวด้านละ 9 ซม. สูง 8 ซม. มีปริมาตรเท่าใด',
      steps: [{ w: 'พื้นที่ฐาน B = 9 × 9 = 81 ตร.ซม.', n: '' }, { w: 'V = ⅓ × 81 × 8', n: 'ใช้ความสูงตั้งฉาก' }, { w: '= 27 × 8 = 216 ลบ.ซม.', n: '', ans: 1 }], fin: 'หาพื้นที่ฐานก่อน แล้ว ⅓ × B × h', say: 'สองร้อยสิบหกลูกบาศก์เซนติเมตร' }),
    pgdShow('ปริมาตรพีระมิดฐานสามเหลี่ยม', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsPyr(3, { W: 300, H: 230, show: ['h'], lab: { h: '10' } })), q: 'พีระมิดฐานสามเหลี่ยม ฐานของสามเหลี่ยมยาว 8 ซม. สูง 6 ซม. พีระมิดสูง 10 ซม. มีปริมาตรเท่าใด',
      steps: [{ w: 'B = ½ × 8 × 6 = 24 ตร.ซม.', n: 'ความสูงของสามเหลี่ยมฐาน' }, { w: 'V = ⅓ × 24 × 10 = 80 ลบ.ซม.', n: 'ความสูงของพีระมิด', ans: 1 }], fin: 'มีความสูง 2 ค่า: ของฐาน และของพีระมิด', say: 'แปดสิบลูกบาศก์เซนติเมตร' }),
    pgdTry(L, 'ปริมาตรพีระมิด', 5)],

  3906: L => [
    f6dEq('หาความสูงจากปริมาตร', [{ e: '{1|3} × 48 × h = 192' }, { e: '16 × h = 192', w: '⅓ × 48 = 16', n: '' }, { e: 'h = 192 ÷ 16 = *12', w: '', n: '', ans: 1 }], { q: 'พีระมิดมีพื้นที่ฐาน 48 ตร.ซม. ปริมาตร 192 ลบ.ซม. สูงเท่าใด', fin: 'h = 3V ÷ B', say: 'สูงสิบสองเซนติเมตร' }),
    h6dOld('พื้นที่ผิว หรือ ปริมาตร', el => el.append(rjdPick('โจทย์นี้ต้องหาอะไร', [['แก้วที่ใช้หล่อที่ทับกระดาษทรงพีระมิด', 1], ['ผ้าทำเต็นท์ทรงพีระมิด', 0], ['ทาสีหลังคาทรงพีระมิด', 0], ['ทรายที่ใส่ในกล่องทรงพีระมิดได้', 1]], ['พื้นที่ผิว', 'ปริมาตร'],
      i => ['เนื้อแก้วข้างใน = ปริมาตร', 'ผ้าอยู่ด้านนอก = พื้นที่ผิว', 'สีอยู่ด้านนอก = พื้นที่ผิว', 'ทรายอยู่ข้างใน = ปริมาตร'][i]))),
    pgdShow('พื้นที่ผิวและปริมาตรของพีระมิดเดียวกัน', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsPyr(4, { W: 300, H: 230, show: ['h', 'l'], lab: { h: '6', l: '10', a: '16' } })), q: 'พีระมิดฐานจัตุรัสยาวด้านละ 16 ซม. สูง 6 ซม. ความสูงเอียง 10 ซม. มีพื้นที่ผิวทั้งหมดและปริมาตรเท่าใด',
      steps: [{ w: 'ผิว = 256 + ½ × 64 × 10 = 576', n: 'ใช้ l = 10 (ตร.ซม.)' }, { w: 'ปริมาตร = ⅓ × 256 × 6 = 512', n: 'ใช้ h = 6 (ลบ.ซม.)', ans: 1 }], fin: 'พื้นที่ผิวใช้ l ปริมาตรใช้ h', say: 'พื้นที่ผิวห้าร้อยเจ็ดสิบหก ปริมาตรห้าร้อยสิบสอง' }),
    pgdShow('เศษไม้จากการแกะพีระมิด', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsPyr(4, { W: 300, H: 230, a: 2.6, h: 2.6 })), q: 'ไม้ลูกบาศก์ยาวด้านละ 9 ซม. แกะเป็นพีระมิดที่มีฐานเป็นหน้าหนึ่งของลูกบาศก์และสูงเท่าลูกบาศก์ เศษไม้มีปริมาตรเท่าใด',
      steps: [{ w: 'ลูกบาศก์ = 9 × 9 × 9 = 729', n: '' }, { w: 'พีระมิด = ⅓ × 81 × 9 = 243', n: '' }, { w: 'เศษ = 729 − 243 = 486 ลบ.ซม.', n: '', ans: 1 }], fin: 'เศษ = ⅔ ของลูกบาศก์', say: 'สี่ร้อยแปดสิบหกลูกบาศก์เซนติเมตร' }),
    pgdTry(L, 'ประยุกต์พีระมิด', 6)],

  3907: L => [
    h6dB('จากพีระมิดสู่กรวย', [[pcsdPy(4, 0, 20, { W: 150, H: 170 }), 'พีระมิดฐานสี่เหลี่ยม'], [pcsdAt(150, 20, pcsPyr(10, { W: 150, H: 170, pad: 24 })), 'เพิ่มจำนวนด้านของฐานไปเรื่อย ๆ'],
      [pcsdAt(300, 20, pcsCone({ W: 150, H: 170, pad: 24 })), 'ฐานกลายเป็น<b>วงกลม</b> ได้<b>กรวย</b> ผิวข้างเป็นผิวโค้ง'], [pcsdT(225, 228, 'กรวย: ฐานวงกลม 1 วง จุดยอด 1 จุด', H6C.p), 'กรวยไม่มีสัน']], 'กรวยมีฐานเป็นวงกลมและมีจุดยอด', { W: 450, H: 245 }),
    h6dB('รัศมี ความสูง ความสูงเอียง', [[pcsdCo(0, 0, { show: ['r', 'd'], lab: { r: 'r', d: '' } }), '<b>รัศมี r</b> จากจุดศูนย์กลางของฐานถึงขอบ <b>เส้นผ่านศูนย์กลาง d = 2r</b>'],
      [pcsdCo(220, 0, { show: ['h', 'l'], lab: { h: 'h', l: 'l' } }), '<b>ความสูง h</b> ตั้งฉากกับฐาน <b>ความสูงเอียง l</b> จากจุดยอดถึงขอบฐาน'], [pcsdT(220, 235, 'ความสูงเอียงทุกเส้นยาวเท่ากัน', H6C.p), 'วัดจากจุดยอดไปขอบฐานจุดใดก็ได้']], 'r ที่ฐาน h ข้างใน l บนผิวข้าง', { W: 440, H: 250 }),
    h6dOld('หมุนกรวยแล้วแตะดูส่วนประกอบ', el => el.append(pcsdConeParts())),
    pgdShow('อ่านส่วนประกอบของกรวย', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsCone({ W: 300, H: 230, r: 1.25, h: 3, show: ['r', 'h', 'l'], lab: { r: '5', h: '12', l: '13' } })), q: 'จากรูป (หน่วยเป็นเซนติเมตร) กรวยมีรัศมี เส้นผ่านศูนย์กลาง ความสูง และความสูงเอียงเท่าใด',
      steps: [{ w: 'รัศมี = 5 ซม. เส้นผ่านศูนย์กลาง = 10 ซม.', n: 'd = 2r' }, { w: 'ความสูง = 12 ซม.', n: 'เส้นประตั้งฉากกับฐาน' }, { w: 'ความสูงเอียง = 13 ซม.', n: 'เส้นบนผิวข้าง', ans: 1 }], fin: 'ดูว่าเส้นใดอยู่ข้างใน เส้นใดอยู่บนผิว', say: 'รัศมีห้า ความสูงสิบสอง ความสูงเอียงสิบสาม' }),
    pgdTry(L, 'รู้จักกรวย', 4)],

  3908: L => [
    h6dB('สามเหลี่ยมมุมฉากในกรวย', [[pcsdCo(0, 10, { show: ['tri', 'r', 'h', 'l'], lab: { r: 'r', h: 'h', l: 'l' } }), 'ตัดกรวยผ่านจุดยอดและจุดศูนย์กลาง ได้สามเหลี่ยมมุมฉาก'],
      [`<path d="M260 190 L260 40 L360 190 Z" fill="${PCS.h}" fill-opacity=".12" stroke="none"/>` + pcsL([260, 190], [260, 40], PCS.h, 3.4) + pcsL([260, 190], [360, 190], PCS.r, 3.4) + pcsL([260, 40], [360, 190], PCS.e, 3.8) + `<path d="M260 176 h14 v14" fill="none" stroke="${PCS.ink}" stroke-width="2"/>` + pcsT(250, 120, 'h', PCS.h, 'end') + pcsT(310, 214, 'r', PCS.r) + pcsT(320, 108, 'l', PCS.e, 'start'), 'มุมฉากอยู่ที่จุดศูนย์กลางของฐาน l เป็นด้านตรงข้ามมุมฉาก'],
      [pcsdT(220, 245, 'l² = r² + h²', H6C.p, 'r4d-big'), 'ทฤษฎีบทพีทาโกรัส']], 'l² = r² + h²', { W: 440, H: 260 }),
    h6dOld('เลือก r และ h ดูความสูงเอียง', el => el.append(pcsdConeTri())),
    f6dEq('หาความสูงเอียง', [{ e: 'l² = 9² + 12²' }, { e: 'l² = 81 + 144 = 225', w: 'ยกกำลังสองแล้วบวก', n: '' }, { e: 'l = √225 = *15', w: 'ถอดรากที่สอง', n: '', ans: 1 }], { q: 'กรวยรัศมี 9 ซม. สูง 12 ซม. ความสูงเอียงยาวเท่าใด', fin: 'l² = r² + h²', say: 'ความสูงเอียงสิบห้าเซนติเมตร' }),
    f6dEq('หาความสูงของกรวย', [{ e: 'h² = 25² − 7²' }, { e: 'h² = 625 − 49 = 576', w: 'ด้านตั้งฉาก ใช้การลบ', n: '' }, { e: 'h = √576 = *24', w: '', n: '', ans: 1 }], { q: 'กรวยรัศมี 7 ซม. ความสูงเอียง 25 ซม. สูงเท่าใด', fin: 'h² = l² − r²', say: 'สูงยี่สิบสี่เซนติเมตร' }),
    pgdTry(L, 'l² = r² + h²', 5)],

  3909: L => [
    h6dB('คลี่ผิวข้างของกรวย', [[pcsdCo(0, 20, { show: ['l'], lab: { l: 'l' } }), 'ตัดผิวข้างของกรวยตามแนวความสูงเอียง'], [pcsdAt(200, 0, pcsSector(3, 5, { W: 240, H: 200, l: 'l', arc: '2πr' })), 'คลี่ออกได้<b>รูปเสี้ยววงกลม</b> (ภาคของวงกลม)'],
      [pcsdT(220, 230, 'รัศมีของภาค = l   ส่วนโค้ง = 2πr', H6C.p), 'ส่วนโค้งพันรอบฐานพอดี 1 รอบ']], 'ผิวข้างกรวยคลี่ได้ภาครัศมี l ส่วนโค้ง 2πr', { W: 440, H: 245 }),
    h6dOld('คลี่กรวยออกเป็นภาค', el => el.append(pcsdUnroll())),
    h6dB('ทำไมผิวข้าง = πrl', [[pcsdCard(10, 10, 420, 52, '#F7F4FF') + pcsdT(220, 44, 'วงกลมรัศมี l: พื้นที่ πl²  เส้นรอบวง 2πl', H6C.ink, 'r4d-sm'), 'ภาคเป็นส่วนหนึ่งของวงกลมรัศมี l'],
      [pcsdT(220, 110, 'ภาค = 2πr ÷ 2πl = r/l ของวงกลม', H6C.b), 'ส่วนโค้งยาว 2πr จากทั้งหมด 2πl'], [pcsdT(220, 165, 'พื้นที่ภาค = r/l × πl² = πrl', H6C.p, 'r4d-big'), 'ตัด l ที่ซ้ำกันออก']], 'พื้นที่ผิวข้างกรวย = πrl', { W: 440, H: 190 }),
    f6dEq('หาพื้นที่ผิวข้างของกรวย', [{ e: 'πrl = {22|7} × 14 × 20' }, { e: '= 44 × 20', w: '22/7 × 14 = 44', n: '' }, { e: '= *880 ตร.ซม.', w: '', n: '', ans: 1 }], { q: 'กรวยรัศมี 14 ซม. ความสูงเอียง 20 ซม. มีพื้นที่ผิวข้างเท่าใด (π ≈ 22/7)', fin: 'ใช้รัศมีกับความสูงเอียง', say: 'แปดร้อยแปดสิบตารางเซนติเมตร' }),
    pgdTry(L, 'ผิวข้างกรวย', 5)],

  3910: L => [
    h6dB('รูปคลี่ของกรวยทั้งหมด', [[pcsdAt(0, 0, pcsSector(3, 5, { W: 300, H: 200, base: 1, rl: 'πr²' })), 'รูปคลี่: ภาค (ผิวข้าง) + วงกลม (ฐาน)'],
      [pcsdT(370, 60, 'ผิวข้าง πrl', H6C.b), 'ภาคมีพื้นที่ πrl'], [pcsdT(370, 110, 'ฐาน πr²', '#C2185B'), 'ฐานเป็นวงกลมรัศมี r'], [pcsdT(220, 235, 'ผิวทั้งหมด = πr² + πrl = πr(r + l)', H6C.p, 'r4d-big'), 'รวมทุกส่วนของรูปคลี่']], 'ผิวทั้งหมดกรวย = πr² + πrl', { W: 440, H: 250 }),
    q5dChip('นับฐานด้วยหรือไม่', 'แตะเลือกสิ่งของทรงกรวย (r 7 ซม. l 25 ซม.) ดูว่าต้องนับส่วนใด (ลองให้ครบ 3 แบบ)', [0, 1, 2, 3], i => ['โคนไอศกรีม', 'หมวกปาร์ตี้', 'ที่ทับกระดาษตัน', 'กรวยตันทาสีทั้งชิ้น'][i], i => { if (i == null) return { s: pcsdT(200, 100, 'แตะสิ่งของด้านล่าง', '#8E86B0'), H: 200 };
      const b = i >= 2; return { s: pcsdAt(0, 0, pcsCone({ W: 200, H: 200, pad: 26, hl: b ? 'base' : null, pitch: .5 })) + pcsdT(300, 60, 'ผิวข้าง = 550', H6C.b) + pcsdT(300, 105, b ? 'ฐาน = 154' : 'ไม่มีฐาน', '#C2185B') + pcsdT(300, 155, `รวม ${b ? 704 : 550}`, H6C.ink, 'r4d-big'), H: 200, note: b ? 'ปิดทุกด้าน: ผิวข้าง + ฐาน = <b>704</b> ตร.ซม.' : 'ไม่มีฐาน: ใช้เฉพาะผิวข้าง = <b>550</b> ตร.ซม.' }; }),
    pgdShow('พื้นที่ผิวทั้งหมดของกรวย', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsCone({ W: 300, H: 230, show: ['r', 'l'], lab: { r: '7', l: '10' } })), q: 'กรวยตันรัศมี 7 ซม. ความสูงเอียง 10 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด (π ≈ 22/7)',
      steps: [{ w: 'ผิวข้าง = 22/7 × 7 × 10 = 220', n: '' }, { w: 'ฐาน = 22/7 × 7 × 7 = 154', n: '' }, { w: 'รวม = 220 + 154 = 374 ตร.ซม.', n: '', ans: 1 }], fin: 'ปิดทุกด้าน = ผิวข้าง + ฐาน', say: 'สามร้อยเจ็ดสิบสี่ตารางเซนติเมตร' }),
    pgdShow('เมื่อโจทย์ให้ความสูง', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsCone({ W: 300, H: 230, r: 1, h: 3.2, show: ['r', 'h'], lab: { r: '14', h: '48' } })), q: 'กรวยตันรัศมี 14 ซม. สูง 48 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด (π ≈ 22/7)',
      steps: [{ w: 'l = √(14² + 48²) = √2,500 = 50', n: 'หาความสูงเอียงก่อน' }, { w: 'ผิวข้าง = 22/7 × 14 × 50 = 2,200', n: '' }, { w: 'ฐาน = 22/7 × 14 × 14 = 616', n: '' }, { w: 'รวม = 2,816 ตร.ซม.', n: '', ans: 1 }], fin: 'สูตรผิวใช้ l ถ้าโจทย์ให้ h ต้องหา l ก่อน', say: 'สองพันแปดร้อยสิบหกตารางเซนติเมตร' }),
    pgdTry(L, 'ผิวทั้งหมดกรวย', 6)],

  3911: L => [
    h6dB('เทน้ำจากกรวยลงทรงกระบอก', [[pcsdIn(pcsdPourSvg({ box: 'cyl', src: 'cone', lv: 0, sf: 1 })), 'กรวยกับทรงกระบอกมี<b>รัศมีเท่ากัน</b>และ<b>สูงเท่ากัน</b>'],
      [pcsdIn(pcsdPourSvg({ box: 'cyl', src: 'cone', lv: 1 / 3, sf: 1 })), 'เทน้ำเต็มกรวย 1 ครั้ง ได้ ⅓ ของทรงกระบอก'], [pcsdIn(pcsdPourSvg({ box: 'cyl', src: 'cone', lv: 1, sf: 1 })), 'เท 3 ครั้งเต็มพอดี'],
      [pcsdCard(110, 6, 300, 40, '#EEF7FD') + pcsdT(260, 34, 'V = ⅓ × πr² × h = ⅓πr²h', H6C.p), 'ปริมาตรกรวย = ⅓ ของทรงกระบอกที่ฐานและสูงเท่ากัน']], 'V = ⅓πr²h', { W: 520, H: 300 }),
    h6dOld('เทน้ำกรวย → ทรงกระบอก', el => el.append(pcsdPour({ box: 'cyl', srcs: [['เทน้ำจากกรวย', 'cone', 1 / 3]], hk: [['สูง', 1], ['เตี้ย', .66]],
      cap: 'แตะ<b>เทน้ำจากกรวย</b> ลงทรงกระบอกที่รัศมีเท่ากันและสูงเท่ากัน นับว่าเทกี่ครั้งจึงเต็ม',
      info: st => st.over ? 'เต็มแล้ว เทต่อจะล้น — แตะ “เทออกให้ว่าง” เพื่อลองใหม่' : st.lv >= 1 - 1e-6 ? `เต็มพอดีเมื่อเท <b>${st.log.length} ครั้ง</b> → กรวยจุได้ ⅓ ของทรงกระบอก` : `เทแล้ว ${st.log.length} ครั้ง น้ำสูง ${pcsdN(st.lv * 3)}/3 ของทรงกระบอก`,
      missions: [['เทน้ำลงทรงกระบอก 1 ครั้ง', st => st.log.length >= 1], ['เทจนเต็มพอดี', st => st.fulls.length >= 1], ['เปลี่ยนความสูงแล้วเทจนเต็มอีกครั้ง', st => new Set(st.fulls.map(f => f.split('|')[0])).size >= 2]] }))),
    f6dEq('ปริมาตรกรวย', [{ e: 'V = {1|3} × {22|7} × 7² × 15' }, { e: '= {1|3} × 154 × 15', w: 'πr² = 22/7 × 49 = 154', n: '' }, { e: '= 154 × 5 = *770 ลบ.ซม.', w: '⅓ × 15 = 5', n: '', ans: 1 }], { q: 'กรวยรัศมี 7 ซม. สูง 15 ซม. มีปริมาตรเท่าใด (π ≈ 22/7)', fin: 'หาพื้นที่ฐาน πr² ก่อน', say: 'เจ็ดร้อยเจ็ดสิบลูกบาศก์เซนติเมตร' }),
    pgdShow('เมื่อโจทย์ให้ความสูงเอียง', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsCone({ W: 300, H: 230, r: 1.5, h: 2, show: ['r', 'l'], lab: { r: '21', l: '35' } })), q: 'กรวยรัศมี 21 ซม. ความสูงเอียง 35 ซม. มีปริมาตรเท่าใด (π ≈ 22/7)',
      steps: [{ w: 'h = √(35² − 21²) = √784 = 28', n: 'ปริมาตรต้องใช้ h' }, { w: 'πr² = 22/7 × 21 × 21 = 1,386', n: '' }, { w: 'V = ⅓ × 1,386 × 28 = 12,936 ลบ.ซม.', n: '', ans: 1 }], fin: 'โจทย์ให้ l ต้องหา h ก่อน', say: 'หนึ่งหมื่นสองพันเก้าร้อยสามสิบหกลูกบาศก์เซนติเมตร' }),
    pgdTry(L, 'ปริมาตรกรวย', 5)],

  3912: L => [
    f6dEq('หาความสูงจากปริมาตรกรวย', [{ e: '{1|3} × {22|7} × 7² × h = 1,232' }, { e: '{154|3} × h = 1,232', w: '⅓ × 154', n: '' }, { e: 'h = 1,232 × 3 ÷ 154', w: 'คูณ 3 แล้วหาร 154', n: '' }, { e: 'h = *24', w: '', n: '', ans: 1 }], { q: 'กรวยรัศมี 7 ซม. ปริมาตร 1,232 ลบ.ซม. สูงเท่าใด (π ≈ 22/7)', fin: 'h = 3V ÷ πr²', say: 'สูงยี่สิบสี่เซนติเมตร' }),
    h6dOld('งานนี้ใช้สูตรใด', el => el.append(rjdPick('สิ่งของทรงกรวยแต่ละอย่าง ต้องหาอะไร', [['กระดาษทำหมวกกรวย', 0], ['สีทาที่ทับกระดาษตันทุกด้าน', 1], ['ทรายในกองทรงกรวย', 2], ['น้ำที่กรวยใส่ได้', 2], ['ผ้าทำโคมไฟ (ไม่มีฐาน)', 0], ['กระดาษห่อกรวยตันทั้งชิ้น', 1]], ['ผิวข้าง', 'ผิวทั้งหมด', 'ปริมาตร'],
      i => ['หมวกไม่มีฐาน: ผิวข้าง πrl', 'ทาทุกด้านรวมฐาน: ผิวทั้งหมด', 'ทรายอยู่ข้างใน: ปริมาตร', 'ความจุ: ปริมาตร', 'ไม่มีฐาน: ผิวข้าง', 'ห่อทั้งชิ้น: ผิวทั้งหมด'][i]))),
    pgdShow('กองทรายทรงกรวย', { W: 300, H: 220, fig: pcsdAt(0, 0, pcsCone({ W: 300, H: 220, r: 2, h: 1.7, col: '#F4C77A', show: ['r', 'h'], lab: { r: '7 ม.', h: '6 ม.' } })), q: 'กองทรายทรงกรวยรัศมี 7 ม. สูง 6 ม. มีทรายกี่ลูกบาศก์เมตร (π ≈ 22/7)',
      steps: [{ w: 'πr² = 22/7 × 7 × 7 = 154', n: '' }, { w: 'V = ⅓ × 154 × 6 = 308 ลบ.ม.', n: '', ans: 1 }], fin: 'ทรายข้างใน = ปริมาตร', say: 'สามร้อยแปดลูกบาศก์เมตร' }),
    pgdShow('เทกรวยลงทรงกระบอก', { W: 320, H: 210, fig: pcsdAt(0, 0, pcsdPourSvg({ box: 'cyl', src: 'cone', lv: 1 / 3, sf: 0 }), .62), q: 'เทน้ำเต็มกรวยรัศมี 7 ซม. สูง 18 ซม. ลงทรงกระบอกรัศมี 7 ซม. น้ำสูงเท่าใด',
      steps: [{ w: 'น้ำในกรวย = ⅓ × πr² × 18', n: '' }, { w: 'ในทรงกระบอก = πr² × h', n: 'ฐานเท่ากัน' }, { w: 'h = ⅓ × 18 = 6 ซม.', n: '', ans: 1 }], fin: 'ฐานเท่ากัน น้ำสูง ⅓ ของกรวย', say: 'น้ำสูงหกเซนติเมตร' }),
    pgdTry(L, 'ประยุกต์กรวย', 6)],

  3913: L => [
    h6dB('ทรงกลมคืออะไร', [[pcsdSp(0, 10, { show: ['c'], lab: { c: 'O' } }), 'ทุกจุดบนผิวทรงกลมอยู่ห่างจาก<b>จุดศูนย์กลาง</b>เท่ากัน'], [pcsdSp(220, 10, { show: ['r'], lab: { r: 'r' } }), '<b>รัศมี r</b> จากจุดศูนย์กลางถึงผิว'],
      [pcsdT(220, 238, 'ไม่มีฐาน ไม่มีสัน ไม่มีจุดยอด', H6C.p), 'ทรงกลมมีแต่ผิวโค้งเรียบ']], 'ทุกจุดบนผิวห่างจากจุดศูนย์กลางเท่ากัน', { W: 440, H: 250 }),
    h6dOld('ลากจุดบนทรงกลม', el => el.append(pcsdSphere())),
    h6dB('ตัดทรงกลม', [[pcsdSp(0, 10, { show: ['gc', 'd'], lab: { d: 'd = 2r' } }), 'ตัดผ่านจุดศูนย์กลาง ได้<b>วงกลมใหญ่</b> รัศมีเท่ากับทรงกลม'], [pcsdSp(220, 10, { half: 1 }), 'แต่ละส่วนเรียกว่า<b>ครึ่งทรงกลม</b>'],
      [pcsdT(220, 238, 'เส้นผ่านศูนย์กลาง d = 2r', H6C.p), 'เส้นผ่านศูนย์กลางของวงกลมใหญ่ = เส้นผ่านศูนย์กลางของทรงกลม']], 'วงกลมใหญ่และครึ่งทรงกลม', { W: 440, H: 250 }),
    pgdShow('ลูกบอลในกล่อง', { W: 300, H: 220, fig: pcsdAt(40, 0, pcsSph({ W: 220, H: 220, show: ['d'], lab: { d: '18' } })), q: 'ลูกบอลใส่ในกล่องลูกบาศก์ยาวด้านละ 18 ซม. ได้พอดี ลูกบอลมีรัศมีเท่าใด',
      steps: [{ w: 'เส้นผ่านศูนย์กลาง = ด้านกล่อง = 18 ซม.', n: 'ลูกบอลแตะผนังทั้งสองข้าง' }, { w: 'r = 18 ÷ 2 = 9 ซม.', n: '', ans: 1 }], fin: 'r = d ÷ 2', say: 'รัศมีเก้าเซนติเมตร' }),
    pgdTry(L, 'รู้จักทรงกลม', 4)],

  3914: L => [
    h6dB('ปอกเปลือกส้ม', [[pcsdIn(pcsdPeelSvg(0, 1, false)), 'ส้มรัศมี r กับวงกลมรัศมี r จำนวน 4 วง'], [pcsdIn(pcsdPeelSvg(8, 1, false)), 'ปอกเปลือกวางลงในวงกลมทีละชิ้น'], [pcsdIn(pcsdPeelSvg(16, 1, false)), 'เปลือกทั้งลูกเต็มพอดี <b>4 วง</b>'],
      [pcsdCard(150, 4, 220, 36, '#FFF3E0') + pcsdT(260, 30, 'พื้นที่ผิว = 4πr²', H6C.p), 'พื้นที่ผิวทรงกลม = 4 เท่าของวงกลมรัศมีเท่ากัน']], 'พื้นที่ผิวทรงกลม = 4πr²', { W: 520, H: 290 }),
    h6dOld('ปอกเปลือกส้ม', el => el.append(pcsdPeel())),
    q5dChip('รัศมีเพิ่ม พื้นที่ผิวเพิ่มเท่าใด', 'แตะเลือกรัศมี ดูพื้นที่ผิวเทียบกับรัศมี 1 (ลองให้ครบ 3 ค่า)', [1, 2, 3], r => `r = ${r}`, r => r == null ? { s: pcsdT(200, 100, 'แตะรัศมีด้านล่าง', '#8E86B0'), H: 200 }
      : { s: pcsdAt(110 - 30 * r - 30, 100 - 30 * r - 30, pcsSph({ W: 60 * r + 60, H: 60 * r + 60 }), 1) + pcsdT(300, 70, `4π × ${r}² = ${4 * r * r}π`, H6C.b) + pcsdT(300, 125, `× ${r * r}`, H6C.p, 'r4d-big'), H: 200, note: `รัศมี ${r} เท่า → พื้นที่ผิว <b>${r * r} เท่า</b> (${r} × ${r})` }),
    pgdShow('พื้นที่ผิวในรูป π', { W: 260, H: 220, fig: pcsdAt(20, 0, pcsSph({ W: 220, H: 220, show: ['r'], lab: { r: '5' } })), q: 'ทรงกลมรัศมี 5 ซม. มีพื้นที่ผิวเท่าใด (ตอบในรูป π)',
      steps: [{ w: '4πr² = 4 × π × 5²', n: '' }, { w: '= 4 × 25 × π = 100π ตร.ซม.', n: '', ans: 1 }], fin: 'ยกกำลังสองรัศมีก่อน แล้วคูณ 4', say: 'หนึ่งร้อยพายตารางเซนติเมตร' }),
    pgdTry(L, 'สำรวจผิวทรงกลม', 5)],

  3915: L => [
    f6dEq('พื้นที่ผิวทรงกลม', [{ e: '4πr² = 4 × {22|7} × 14²' }, { e: '= 4 × 616', w: '22/7 × 196 = 616', n: '' }, { e: '= *2,464 ตร.ซม.', w: '', n: '', ans: 1 }], { q: 'ทรงกลมรัศมี 14 ซม. มีพื้นที่ผิวเท่าใด (π ≈ 22/7)', fin: 'หา πr² แล้วคูณ 4', say: 'สองพันสี่ร้อยหกสิบสี่ตารางเซนติเมตร' }),
    f6dEq('หารัศมีจากพื้นที่ผิว', [{ e: '4 × {22|7} × r² = 5,544' }, { e: 'r² = 5,544 × 7 ÷ 88 = 441', w: 'หาร 4 × 22/7', n: '' }, { e: 'r = √441 = *21', w: 'ถอดรากที่สอง', n: '', ans: 1 }], { q: 'ทรงกลมมีพื้นที่ผิว 5,544 ตร.ซม. รัศมียาวเท่าใด (π ≈ 22/7)', fin: 'หา r² ก่อน แล้วถอดรากที่สอง', say: 'รัศมียี่สิบเอ็ดเซนติเมตร' }),
    q5dChip('ทั้งลูกหรือครึ่งลูก', 'แตะเลือกสิ่งของ (รัศมี 7 ซม.) ดูพื้นที่ผิว (ลองให้ครบ 3 แบบ)', [0, 1, 2], i => ['ลูกบอลทั้งลูก', 'โดม (ผิวโค้ง)', 'ครึ่งทรงกลมตัน'][i], i => { if (i == null) return { s: pcsdT(200, 100, 'แตะสิ่งของด้านล่าง', '#8E86B0'), H: 200 };
      const A = [616, 308, 462][i], t = ['4πr²', '2πr²', '2πr² + πr² = 3πr²'][i]; return { s: pcsdAt(0, 0, pcsSph({ W: 200, H: 200, half: i > 0 })) + pcsdT(300, 80, t, H6C.b, 'r4d-sm') + pcsdT(300, 135, `${A} ตร.ซม.`, H6C.p, 'r4d-big'), H: 200, note: ['ผิวทรงกลมทั้งลูก = <b>616</b>', 'โดมมีแค่ผิวโค้งครึ่งลูก = <b>308</b>', 'ครึ่งทรงกลมตันมีหน้าตัดวงกลมด้วย = 308 + 154 = <b>462</b>'][i] }; }),
    pgdShow('ทาสีหลังคาโดม', { W: 260, H: 210, fig: pcsdAt(20, 0, pcsSph({ W: 220, H: 210, half: 1 })), q: 'หลังคาโดมครึ่งทรงกลมรัศมี 7 ม. ทาสีผิวโค้งด้านนอก ตารางเมตรละ 50 บาท เป็นเงินเท่าใด (π ≈ 22/7)',
      steps: [{ w: 'ผิวโค้ง = 2πr² = 2 × 22/7 × 49', n: 'ครึ่งหนึ่งของ 4πr²' }, { w: '= 308 ตร.ม.', n: '' }, { w: 'ค่าสี = 308 × 50 = 15,400 บาท', n: '', ans: 1 }], fin: 'โดม = ครึ่งหนึ่งของผิวทรงกลม', say: 'หนึ่งหมื่นห้าพันสี่ร้อยบาท' }),
    pgdTry(L, 'หาผิวทรงกลม', 6)],

  3916: L => [
    h6dB('ทรงกลมในทรงกระบอกที่ครอบพอดี', [[pcsdIn(pcsdPourSvg({ box: 'cyl', src: 'sph', lv: 0, sf: 1 })), 'ทรงกระบอกรัศมี r สูง 2r ครอบทรงกลมรัศมี r ได้พอดี'],
      [pcsdCard(100, 6, 320, 38, '#EEF7FD') + pcsdT(260, 32, 'ทรงกระบอก = πr² × 2r = 2πr³', H6C.b, 'r4d-sm'), 'ปริมาตรทรงกระบอก = 2πr³'],
      [pcsdIn(pcsdPourSvg({ box: 'cyl', src: 'sph', lv: 2 / 3, sf: 1 })), 'เทน้ำเต็มทรงกลมลงไป ได้ <b>⅔</b> ของทรงกระบอก'],
      [pcsdCard(100, 300, 320, 38, '#FDE2EA') + pcsdT(260, 326, 'ทรงกลม = ⅔ × 2πr³ = ⁴⁄₃πr³', H6C.p, 'r4d-sm'), 'V = ⁴⁄₃πr³']], 'ปริมาตรทรงกลม = ⁴⁄₃πr³', { W: 520, H: 342 }),
    h6dOld('เททรงกลมและกรวยลงทรงกระบอก', el => el.append(pcsdPour({ box: 'cyl', srcs: [['เทจากทรงกลม', 'sph', 2 / 3], ['เทจากกรวย', 'cone', 1 / 3]],
      cap: 'ทรงกลม กรวย และทรงกระบอก มีรัศมี r เท่ากัน กรวยและทรงกระบอกสูง 2r · แตะเทน้ำลงทรงกระบอก ดูว่าได้เท่าใด',
      info: st => st.over ? 'เทต่อจะล้น — แตะ “เทออกให้ว่าง” เพื่อลองใหม่' : st.lv >= 1 - 1e-6 ? `เต็มพอดี: ${st.log.map(s => s === 'sph' ? 'ทรงกลม' : 'กรวย').join(' + ')} — กรวย : ทรงกลม : ทรงกระบอก = <b>1 : 2 : 3</b>` : `น้ำ ${pcsdN(st.lv * 3)}/3 ของทรงกระบอก ${st.log.includes('sph') ? '(ทรงกลม 1 ลูก = ⅔)' : ''}`,
      missions: [['เททรงกลมลงทรงกระบอก', st => st.log.includes('sph')], ['เทกรวยต่อให้เต็มพอดี', st => st.fulls.some(f => f.includes('sph') && f.includes('cone'))], ['เทกรวยอย่างเดียวจนเต็ม', st => st.fulls.some(f => !f.includes('sph'))]] }))),
    q5dChip('รัศมีเพิ่ม ปริมาตรเพิ่มเท่าใด', 'แตะเลือกรัศมี ดูปริมาตรเทียบกับรัศมี 1 (ลองให้ครบ 3 ค่า)', [1, 2, 3], r => `r = ${r}`, r => r == null ? { s: pcsdT(200, 100, 'แตะรัศมีด้านล่าง', '#8E86B0'), H: 200 }
      : { s: pcsdAt(110 - 30 * r - 30, 100 - 30 * r - 30, pcsSph({ W: 60 * r + 60, H: 60 * r + 60, col: '#8FD3F4' }), 1) + pcsdT(300, 70, `⁴⁄₃π × ${r}³`, H6C.b) + pcsdT(300, 125, `× ${r ** 3}`, H6C.p, 'r4d-big'), H: 200, note: `รัศมี ${r} เท่า → ปริมาตร <b>${r ** 3} เท่า</b> (${r} × ${r} × ${r})` }),
    pgdShow('ปริมาตรในรูป π', { W: 260, H: 220, fig: pcsdAt(20, 0, pcsSph({ W: 220, H: 220, show: ['r'], lab: { r: '3' } })), q: 'ทรงกลมรัศมี 3 ซม. มีปริมาตรเท่าใด (ตอบในรูป π)',
      steps: [{ w: '⁴⁄₃πr³ = ⁴⁄₃ × π × 27', n: '3³ = 27' }, { w: '= 36π ลบ.ซม.', n: '', ans: 1 }], fin: 'ปริมาตรใช้ r³', say: 'สามสิบหกพายลูกบาศก์เซนติเมตร' }),
    pgdTry(L, 'สำรวจปริมาตรทรงกลม', 5)],

  3917: L => [
    f6dEq('ปริมาตรทรงกลม', [{ e: 'V = {4|3} × {22|7} × 21 × 21 × 21' }, { e: '= 88 × 7 × 3 × 21', w: '21 ÷ 3 = 7 และ 21 ÷ 7 = 3', n: '' }, { e: '= *38,808 ลบ.ซม.', w: '', n: '', ans: 1 }], { q: 'ทรงกลมรัศมี 21 ซม. มีปริมาตรเท่าใด (π ≈ 22/7)', fin: 'ตัดทอนก่อนคูณ', say: 'สามหมื่นแปดพันแปดร้อยแปดลูกบาศก์เซนติเมตร' }),
    pgdShow('ชามครึ่งทรงกลม', { W: 260, H: 210, fig: pcsdAt(20, 0, pcsSph({ W: 220, H: 210, half: 1, col: '#8FD3F4' })), q: 'ชามครึ่งทรงกลมรัศมีภายใน 21 ซม. จุน้ำได้กี่ลิตร (π ≈ 22/7)',
      steps: [{ w: 'ครึ่งทรงกลม = ½ × 38,808', n: 'ทรงกลมรัศมี 21 = 38,808' }, { w: '= 19,404 ลบ.ซม.', n: '' }, { w: '= 19.404 ลิตร', n: 'หาร 1,000', ans: 1 }], fin: 'ครึ่งทรงกลม = ⅔πr³', say: 'สิบเก้าจุดสี่ศูนย์สี่ลิตร' }),
    pgdShow('หลอมลูกเหล็ก', { W: 320, H: 200, fig: pcsdAt(0, 10, pcsSph({ W: 180, H: 180, col: '#B9C3D6' })) + [0, 1, 2].map(i => pcsdAt(190 + i * 42, 120, pcsSph({ W: 60, H: 60, col: '#B9C3D6' }))).join(''), q: 'หลอมลูกเหล็กรัศมี 12 ซม. เป็นลูกเล็กรัศมี 4 ซม. ได้กี่ลูก',
      steps: [{ w: 'จำนวนลูก = 12³ ÷ 4³', n: 'ปริมาตรลูกใหญ่ ÷ ลูกเล็ก ตัด ⁴⁄₃π' }, { w: '= (12 ÷ 4)³ = 3³', n: '' }, { w: '= 27 ลูก', n: '', ans: 1 }], fin: 'รัศมี k เท่า ปริมาตร k³ เท่า', say: 'ยี่สิบเจ็ดลูก' }),
    pgdTry(L, 'หาปริมาตรทรงกลม', 6)],

  3918: L => [
    h6dB('สูตรของบทนี้', [[pcsdCard(6, 6, 428, 62, '#FFF6E3') + pcsdT(20, 32, 'พีระมิด', '#B07A00', 'r4d-sm', 'start') + pcsdT(250, 32, 'ผิว = ฐาน + ½ × รอบฐาน × l', H6C.ink, 'r4d-sm') + pcsdT(250, 58, 'V = ⅓Bh', H6C.p, 'r4d-sm'), 'พีระมิด: ผิวใช้ l ปริมาตรใช้ h'],
      [pcsdCard(6, 76, 428, 62, '#EEF7FD') + pcsdT(20, 102, 'กรวย', H6C.b, 'r4d-sm', 'start') + pcsdT(250, 102, 'ผิว = πr² + πrl', H6C.ink, 'r4d-sm') + pcsdT(250, 128, 'V = ⅓πr²h', H6C.p, 'r4d-sm'), 'กรวย: ผิวใช้ l ปริมาตรใช้ h'],
      [pcsdCard(6, 146, 428, 62, '#FDE2EA') + pcsdT(20, 172, 'ทรงกลม', '#C2185B', 'r4d-sm', 'start') + pcsdT(250, 172, 'ผิว = 4πr²', H6C.ink, 'r4d-sm') + pcsdT(250, 198, 'V = ⁴⁄₃πr³', H6C.p, 'r4d-sm'), 'ทรงกลม: ใช้รัศมีอย่างเดียว'],
      [pcsdT(220, 236, 'ผิว: ตร.หน่วย   ปริมาตร: ลบ.หน่วย', H6C.g), 'พื้นที่ใช้หน่วยตาราง ปริมาตรใช้หน่วยลูกบาศก์']], 'เลือกสูตรจากรูปทรงและสิ่งที่ถาม', { W: 440, H: 250 }),
    h6dOld('ข้อมูลนี้คือ h r หรือ l', el => el.append(rjdPick('แต่ละข้อมูลคือความยาวชนิดใด', [['ระยะจากยอดกรวยถึงขอบฐานตามผิวข้าง', 2], ['ระยะจากยอดพีระมิดตั้งฉากลงที่ฐาน', 0], ['ระยะจากจุดศูนย์กลางทรงกลมถึงผิว', 1], ['ความสูงของหน้าข้างรูปสามเหลี่ยม', 2], ['ครึ่งหนึ่งของเส้นผ่านศูนย์กลางฐานกรวย', 1], ['ระยะจากยอดกรวยถึงจุดศูนย์กลางฐาน', 0]], ['ความสูง h', 'รัศมี r', 'ความสูงเอียง l'],
      i => ['ตามผิวข้าง = ความสูงเอียง', 'ตั้งฉากกับฐาน = ความสูง', 'จากจุดศูนย์กลางถึงผิว = รัศมี', 'ความสูงของหน้าข้าง = ความสูงเอียง', 'ครึ่งของเส้นผ่านศูนย์กลาง = รัศมี', 'จากยอดตรงลงกลางฐาน = ความสูง'][i]))),
    h6dOld('หน่วยของคำตอบ', el => el.append(rjdPick('คำตอบแต่ละข้อมีหน่วยใด', [['พื้นที่ผิวของลูกบอล', 0], ['ปริมาตรของกรวย', 1], ['ความสูงเอียงของพีระมิด', 2], ['ผ้าทำเต็นท์', 0], ['น้ำในชามครึ่งทรงกลม', 1], ['รัศมีของทรงกลม', 2]], ['ตร.ซม.', 'ลบ.ซม.', 'ซม.'],
      i => ['พื้นที่ = ตาราง', 'ปริมาตร = ลูกบาศก์', 'ความยาว = เซนติเมตร', 'ผ้าคลุม = พื้นที่', 'ความจุ = ลูกบาศก์', 'ความยาว = เซนติเมตร'][i]))),
    q5dChip('ขยายรัศมี k เท่า', 'แตะเลือก k ดูว่าพื้นที่ผิวและปริมาตรเพิ่มกี่เท่า (ลองให้ครบ 3 ค่า)', [1, 2, 3], k => `k = ${k}`, k => k == null ? { s: pcsdT(200, 100, 'แตะ k ด้านล่าง', '#8E86B0'), H: 200 }
      : { s: pcsdAt(110 - 30 * k - 30, 100 - 30 * k - 30, pcsSph({ W: 60 * k + 60, H: 60 * k + 60 }), 1) + pcsdT(300, 70, `ผิว × ${k * k}`, H6C.b, 'r4d-big') + pcsdT(300, 130, `ปริมาตร × ${k ** 3}`, H6C.p, 'r4d-big'), H: 200, note: `รัศมี ${k} เท่า: พื้นที่ผิว k² = <b>${k * k}</b> เท่า ปริมาตร k³ = <b>${k ** 3}</b> เท่า` }),
    pgdTry(L, 'เปรียบเทียบรูปทรง', 6)],

  3919: L => [
    h6dB('จัดรูปสูตรก่อนแทนค่า', [[pcsdT(220, 40, 'V = ⅓Bh  →  h = 3V ÷ B', '#B07A00'), 'พีระมิด: คูณ 3 แล้วหารพื้นที่ฐาน'], [pcsdT(220, 90, 'V = ⅓πr²h  →  h = 3V ÷ πr²', H6C.b), 'กรวย: คูณ 3 แล้วหาร πr²'],
      [pcsdT(220, 140, 'A = 4πr²  →  r² = A ÷ 4π', '#C2185B'), 'ทรงกลม: หาร 4π แล้วถอดรากที่สอง'], [pcsdT(220, 190, 'V = ⁴⁄₃πr³  →  r³ = 3V ÷ 4π', H6C.p), 'ทรงกลม: คูณ 3 หาร 4π แล้วถอดรากที่สาม']], 'แยกตัวที่ต้องการหาไว้ข้างเดียวก่อน', { W: 440, H: 215 }),
    f6dEq('หารัศมีจากปริมาตรทรงกลม', [{ e: '{4|3} × {22|7} × r³ = 38,808' }, { e: 'r³ = 38,808 × 21 ÷ 88', w: 'คูณ 3 × 7 แล้วหาร 4 × 22', n: '' }, { e: 'r³ = 9,261', w: '', n: '' }, { e: 'r = ∛9,261 = *21', w: '21 × 21 × 21 = 9,261', n: '', ans: 1 }], { q: 'ทรงกลมมีปริมาตร 38,808 ลบ.ซม. รัศมียาวเท่าใด (π ≈ 22/7)', fin: 'หา r³ ก่อน แล้วถอดรากที่สาม', say: 'รัศมียี่สิบเอ็ดเซนติเมตร' }),
    pgdShow('หาความยาวที่หายไปก่อน', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsPyr(4, { W: 300, H: 230, show: ['h', 'l'], lab: { h: '15', l: 'l = ?', a: '16' } })), q: 'พีระมิดฐานจัตุรัสยาวด้านละ 16 ซม. สูง 15 ซม. มีพื้นที่ผิวข้างเท่าใด',
      steps: [{ w: 'l² = 15² + 8² = 289 → l = 17', n: 'ครึ่งด้านฐาน = 8' }, { w: 'ผิวข้าง = ½ × (4 × 16) × 17', n: '' }, { w: '= 544 ตร.ซม.', n: '', ans: 1 }], fin: 'ผิวข้างต้องใช้ l ถ้ามีแต่ h ให้หา l ก่อน', say: 'ห้าร้อยสี่สิบสี่ตารางเซนติเมตร' }),
    pgdShow('จากสันข้างไปความสูงเอียง', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsPyr(4, { W: 300, H: 230, show: ['e', 'l'], lab: { e: '13', l: 'l = ?', a: '10' } })), q: 'พีระมิดฐานจัตุรัสยาวด้านละ 10 ซม. สันข้างยาว 13 ซม. มีพื้นที่ผิวข้างเท่าใด',
      steps: [{ w: 'บนหน้าข้าง: 13² = l² + 5²', n: 'สามเหลี่ยมมุมฉากบนหน้าข้าง' }, { w: 'l² = 169 − 25 = 144 → l = 12', n: '' }, { w: 'ผิวข้าง = ½ × 40 × 12 = 240 ตร.ซม.', n: '', ans: 1 }], fin: 'สันข้าง ความสูงเอียง และครึ่งด้านฐาน เป็นสามเหลี่ยมมุมฉาก', say: 'สองร้อยสี่สิบตารางเซนติเมตร' }),
    pgdTry(L, 'โจทย์ย้อนกลับ', 7)],

  3920: L => [
    h6dB('แยกรูปประกอบเป็นชิ้น', [[pcsdAt(0, 0, pcsdStack([['cyl', 1.4, 1.2], ['cone', 1.4, 1.2]], { W: 200, H: 230 })), 'กระโจม = ทรงกระบอก + กรวย'],
      [pcsdT(320, 60, 'ผนัง = 2πrh', '#1B8862', 'r4d-sm') + pcsdT(320, 100, 'หลังคา = πrl', H6C.b, 'r4d-sm'), 'ผ้า = ผิวข้างทรงกระบอก + ผิวข้างกรวย'], [pcsdT(320, 150, 'ไม่นับรอยต่อ', '#C2185B', 'r4d-sm'), 'ส่วนที่ติดกันอยู่ข้างใน ไม่ต้องใช้ผ้า'],
      [pcsdT(220, 238, 'แยกชิ้น → เลือกสูตรแต่ละชิ้น → รวม', H6C.p), 'ทำทีละชิ้นแล้วรวมกัน']], 'แยกเป็นรูปที่รู้จัก แล้วรวมกัน', { W: 440, H: 250 }),
    pgdShow('กระโจมผ้า', { W: 260, H: 240, fig: pcsdAt(20, 0, pcsdStack([['cyl', 1.4, 1.2], ['cone', 1.4, 1.2]], { W: 220, H: 240 })), q: 'กระโจมมีผนังเป็นทรงกระบอกรัศมี 7 ม. สูง 3 ม. หลังคาเป็นกรวยความสูงเอียง 10 ม. ไม่มีพื้น ใช้ผ้ากี่ตารางเมตร (π ≈ 22/7)',
      steps: [{ w: 'ผนัง = 2 × 22/7 × 7 × 3 = 132', n: '' }, { w: 'หลังคา = 22/7 × 7 × 10 = 220', n: '' }, { w: 'รวม = 352 ตร.ม.', n: '', ans: 1 }], fin: 'ผิวข้างทรงกระบอก + ผิวข้างกรวย', say: 'สามร้อยห้าสิบสองตารางเมตร' }),
    pgdShow('ไซโลเก็บข้าว', { W: 260, H: 240, fig: pcsdAt(20, 0, pcsdStack([['cyl', 1.2, 1.8, '#E8D8B8'], ['cone', 1.2, .8, '#C9A66B']], { W: 220, H: 240 })), q: 'ไซโลเป็นทรงกระบอกรัศมี 7 ม. สูง 8 ม. มีหลังคากรวยรัศมี 7 ม. สูง 6 ม. จุได้กี่ลูกบาศก์เมตร (π ≈ 22/7)',
      steps: [{ w: 'πr² = 154', n: '' }, { w: 'ทรงกระบอก = 154 × 8 = 1,232', n: '' }, { w: 'กรวย = ⅓ × 154 × 6 = 308', n: '' }, { w: 'รวม = 1,540 ลบ.ม.', n: '', ans: 1 }], fin: 'ปริมาตรรวม = ผลบวกของแต่ละชิ้น', say: 'หนึ่งพันห้าร้อยสี่สิบลูกบาศก์เมตร' }),
    pgdShow('ไอศกรีมจำลอง', { W: 260, H: 240, fig: `<path d="M60 110 L130 228 L200 110 Z" fill="#E9B35E" stroke="${PCS.ink}" stroke-width="2.4" stroke-linejoin="round"/><path d="M60 110 A70 70 0 0 1 200 110 A70 18 0 0 1 60 110 Z" fill="#F7A1BE" stroke="${PCS.ink}" stroke-width="2.4"/><ellipse cx="130" cy="110" rx="70" ry="18" fill="#FBC7D8" stroke="${PCS.ink}" stroke-width="2"/>` + pcsL([130, 110], [130, 228], PCS.h, 2.6, '6 4') + pcsT(122, 182, '10', PCS.h, 'end') + pcsL([130, 110], [200, 110], PCS.r, 3) + pcsT(165, 100, '21', PCS.r), q: 'กรวยรัศมี 21 ซม. สูง 10 ซม. มีครึ่งทรงกลมรัศมี 21 ซม. วางบนปากกรวย ทั้งหมดมีปริมาตรเท่าใด (π ≈ 22/7)',
      steps: [{ w: 'กรวย = ⅓ × 1,386 × 10 = 4,620', n: 'πr² = 1,386' }, { w: 'ครึ่งทรงกลม = ⅔πr³ = 19,404', n: '⅔ × 22/7 × 9,261' }, { w: 'รวม = 24,024 ลบ.ซม.', n: '', ans: 1 }], fin: 'แยกชิ้นแล้วรวม', say: 'สองหมื่นสี่พันยี่สิบสี่ลูกบาศก์เซนติเมตร' }),
    pgdTry(L, 'ภารกิจนักออกแบบ', 8)]
};
LESSONS_M3C9.forEach(L => { const f = PCSD_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
