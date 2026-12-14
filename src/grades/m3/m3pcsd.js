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
/* v488 (ผู้ใช้ขอ): หน้าดูภาพไม่ใช้พื้นหลังสีหลังสูตร — เหลือสีตัวอักษร · ตารางสรุปคั่นแถวด้วยเส้นบาง ๆ แทนแถบสี */
const pcsdRow = (x, y, w = 428) => `<path d="M${x + 8} ${y} H${x + w - 8}" stroke="#E9E2D3" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>`;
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
  const side = h('div', { class: 'pcs-side' + (o.wide ? ' wide' : '') }, ...rows, ...(acts ? [acts] : []));
  wrap.append(h('div', { class: 'cap', html: o.cap }), mis.el, h('div', { class: 'tg-row pcs-row' + (o.wide ? ' wide' : '') }, fig, side), out); draw(); return wrap;
}
const pcsdSv = (W, H, s) => `<svg viewBox="0 0 ${W} ${H}" class="tg-scene pcs-sv" aria-hidden="true">${s}</svg>`;

/* ① หมุนพีระมิด เปลี่ยนฐาน แตะดูส่วนประกอบ */
const PCSD_PART = { base: ['ฐาน', 'รูปหลายเหลี่ยม 1 รูป อยู่ด้านล่าง (หมุนขึ้นจะเห็นใต้ฐาน)'], apex: ['จุดยอด', 'จุดที่หน้าข้างทุกหน้ามาพบกัน ไม่อยู่บนระนาบของฐาน'], faces: ['หน้าข้าง', 'รูปสามเหลี่ยมที่มีจุดยอดร่วมกัน'], ledges: ['สันข้าง', 'เส้นจากมุมของฐานไปที่จุดยอด'], bedges: ['สันฐาน', 'ด้านของรูปฐาน'] };
const pcsdPartsLab = () => pcsdLab({ rot: 1, wide: 1, cap: '<b>ลากบนรูป</b>เพื่อหมุนพีระมิด — แตะเลือกฐาน แล้วแตะชื่อส่วนประกอบเพื่อดูว่าอยู่ตรงไหน', st0: { n: 4, part: null, parts: [] },
  rows: [{ key: 'n', lab: 'ฐาน', opts: [3, 4, 5, 6].map(n => [`${PCS_TH[n]}`, n]) }, { key: 'part', lab: 'ดู', opts: Object.entries(PCSD_PART).map(([k, v]) => [v[0], k]), on: st => ({ parts: [...new Set([...st.parts, st.part])] }) }],
  svg: (st, v) => pcsdSv(440, 320, pcsdIn(pcsPyr(st.n, { W: 440, H: 320, yaw: v.yaw, pitch: v.pitch, hl: st.part === 'apex' ? null : st.part, apex: st.part === 'apex', pad: 40 }))),
  info: st => st.part ? `<b>${PCSD_PART[st.part][0]}</b> — ${PCSD_PART[st.part][1]}` : `พีระมิดฐาน${PCS_TH[st.n]} — แตะชื่อส่วนประกอบด้านขวา`,
  missions: [['ลากหมุนพีระมิดดูรอบ ๆ', st => st.turn > 1.6], ['แตะดูส่วนประกอบให้ครบ 5 อย่าง', st => st.parts.length >= 5], ['ลองพีระมิดฐานอื่นอีก 2 แบบ', st => (st.seen.n?.size || 0) >= 2]] });
/* ① (หน้าแยก) นับหน้า สัน จุดยอด — ติดเลขลงบนรูปที่หมุนได้ */
const PCSD_CNT = { faces: ['หน้า', n => `หน้าข้าง ${n} + ฐาน 1 = <b>${n + 1} หน้า</b>`], edges: ['สัน', n => `สันฐาน ${n} (ชมพู) + สันข้าง ${n} (เขียว) = <b>${2 * n} สัน</b>`], verts: ['จุดยอด', n => `มุมของฐาน ${n} + ยอดด้านบน 1 = <b>${n + 1} จุด</b>`] };
const pcsdCountLab = () => pcsdLab({ rot: 1, wide: 1, cap: 'แตะเลือกฐาน แล้วแตะ<b>นับ</b>ดูเลขบนรูป (เลขสีจางอยู่ด้านหลัง ลากหมุนดูได้)', st0: { n: 5, c: null, done: [] },
  rows: [{ key: 'n', lab: 'ฐาน', opts: [3, 4, 5, 6].map(n => [`${PCS_TH[n]}`, n]), on: st => (st.c ? { done: [...new Set([...st.done, `${st.n}${st.c}`])] } : {}) }, { key: 'c', lab: 'นับ', opts: Object.entries(PCSD_CNT).map(([k, v]) => [v[0], k]), on: st => ({ done: [...new Set([...st.done, `${st.n}${st.c}`])] }) }],
  svg: (st, v) => { const F = { W: 440, H: 320, yaw: v.yaw, pitch: v.pitch, pad: 46 }; return pcsdSv(440, 320, pcsdIn(pcsPyr(st.n, F)) + (st.c ? pcsdIn(pcsPyr(st.n, { ...F, bare: 1, num: st.c, hl: st.c === 'edges' ? 'bedges' : null })) + (st.c === 'edges' ? pcsdIn(pcsPyr(st.n, { ...F, bare: 1, hl: 'ledges' })) : '') : '')); },
  info: st => st.c ? `พีระมิดฐาน${PCS_TH[st.n]}: ${PCSD_CNT[st.c][1](st.n)}` : `พีระมิดฐาน${PCS_TH[st.n]} — แตะ หน้า สัน หรือ จุดยอด เพื่อนับ`,
  missions: [['นับหน้า สัน และจุดยอดให้ครบ', st => ['faces', 'edges', 'verts'].every(c => st.done.some(d => d.endsWith(c)))], ['นับของพีระมิดฐานอื่นอีกแบบ', st => new Set(st.done.map(d => d[0])).size >= 2], ['ลากหมุนดูด้านหลัง', st => st.turn > 1.2]] });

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

/* ⑤ ⑪ ⑯ เทจริง: ยกภาชนะต้นทาง (พีระมิดหงาย กรวยหงาย ทรงกลมมีคอ) ไปเหนือปากภาชนะปลายทาง เอียงเท ทราย/น้ำไหลลงเป็นสาย ระดับในภาชนะค่อย ๆ สูงขึ้น แล้วยกกลับที่เดิม
   v367 (ผู้ใช้ขอ: เทให้เหมือนจริง ไม่ใช่แค่ลากเส้น · ภาพเต็มกรอบ · ไปขั้นถัดไปไม่วาดรูปใหม่)
   pcsdPG(o) เรขาคณิต · pcsdPourScene(o) ฉากทั้งหมด: o = { box: 'prism' | 'cyl', src: 'pyr' | 'cone' | 'sph', hk, slabs: [[ล่าง, บน]...], grow (ชั้นที่กำลังเพิ่ม), pose: 0..1 (ซิม) | css: true (กระดาน) } */
const PCSD_MAT = { pyr: ['#E9B35E', '#D49A42', '#F6CF83'], cone: ['#7EC8F2', '#5DB1E3', '#B5E0F8'], sph: ['#7EC8F2', '#5DB1E3', '#B5E0F8'] };
const pcsdPG = o => { const sph = o.src === 'sph', pr = o.box === 'prism', bw = 120, dx = pr ? 36 : 0, dy = pr ? 22 : 0, gy = 300, bh = sph ? 120 : Math.round(150 * (o.hk || 1)), x0 = pr ? 350 : 362, sx = 44, ry = 15;
  const top = gy - bh, piv = o.src === 'pyr' ? [sx + bw, gy - 4 - bh + 11] : o.src === 'cone' ? [sx + bw, gy - 4 - bh] : [sx + 70, gy - 142], to = [x0 + 24, top - 14], rot = { pyr: 100, cone: 104, sph: 118 }[o.src];
  return { sph, pr, bw, dx, dy, gy, bh, x0, sx, ry, top, piv, to, rot, mat: PCSD_MAT[o.src] }; };
const pcsdP = pts => pts.map(p => `${s9r1(p[0])} ${s9r1(p[1])}`).join(' L');
/* ภาชนะต้นทางที่ตำแหน่งพัก — fill: มีทราย/น้ำเต็ม (ห่อด้วย g ให้ซิมปรับความทึบได้) */
function pcsdSrc(G, src, cont = 1, drainStyle = '') { const [c0, c1, c2] = G.mat, k = PCS.ink; let s = '';
  if (src === 'pyr') { const yr = G.piv[1], B = [[G.sx, yr], [G.sx + G.bw, yr], [G.sx + G.bw + 36, yr - 22], [G.sx + 36, yr - 22]], A = [G.sx + G.bw / 2 + 18, yr - 11 + G.bh];
    s += `<path d="M${pcsdP([B[3], A])}" fill="none" stroke="${PCS.fade}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    s += `<path d="M${pcsdP([B[0], B[1], A])} Z" fill="#FCEBD0" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${pcsdP([B[1], B[2], A])} Z" fill="#F1D9B0" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>`;
    s += `<path d="M${pcsdP(B)} Z" fill="#6B5636" fill-opacity=".35" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>`;
    s += `<g style="${drainStyle}" opacity="${cont}"><path d="M${pcsdP(B)} Z" fill="${c2}" stroke="${c1}" stroke-width="1.6"/></g>`; }
  if (src === 'cone') { const cx = G.sx + G.bw / 2, yr = G.piv[1], R = G.bw / 2;
    s += `<path d="M${cx - R} ${yr} L${cx} ${yr + G.bh} L${cx + R} ${yr} A${R} ${G.ry} 0 0 1 ${cx - R} ${yr} Z" fill="#E6F4FC" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>`;
    s += `<ellipse cx="${cx}" cy="${yr}" rx="${R}" ry="${G.ry}" fill="#2F5D7A" fill-opacity=".25" stroke="${k}" stroke-width="2.4"/>`;
    s += `<g style="${drainStyle}" opacity="${cont}"><ellipse cx="${cx}" cy="${yr}" rx="${R - 3}" ry="${G.ry - 2}" fill="${c2}" stroke="${c1}" stroke-width="1.6"/><path d="M${cx - R + 4} ${yr + 3} L${cx} ${yr + G.bh - 6} L${cx + R - 4} ${yr + 3} A${R - 4} ${G.ry - 2} 0 0 1 ${cx - R + 4} ${yr + 3} Z" fill="${c0}" fill-opacity=".7"/></g>`; }
  if (src === 'sph') { const R = 60, cx = G.sx + 60, cy = G.gy - 4 - R;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#E6F4FC" stroke="${k}" stroke-width="2.4"/><g style="${drainStyle}" opacity="${cont}"><circle cx="${cx}" cy="${cy}" r="${R - 4}" fill="${c0}" fill-opacity=".85"/><ellipse cx="${cx - 18}" cy="${cy - 22}" rx="14" ry="9" fill="#fff" fill-opacity=".55"/></g>`;
    s += `<path d="M${cx - 10} ${cy - R + 2} V${cy - R - 18} H${cx + 10} V${cy - R + 2}" fill="#E6F4FC" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>`; }
  return s; }
/* ทราย/น้ำในภาชนะปลายทาง ช่วง [a, b] (เศษส่วนของความสูง) */
function pcsdSlab(G, a, b, src, style = '') { const [c0, c1, c2] = G.mat, ya = G.gy - a * G.bh, yb = G.gy - b * G.bh, x = G.x0, w = G.bw;
  if (b - a < 1e-3) return '';
  if (G.pr) return `<g style="${style}"><path d="M${pcsdP([[x, ya], [x + w, ya], [x + w, yb], [x, yb]])} Z" fill="${c0}"/><path d="M${pcsdP([[x + w, ya], [x + w + G.dx, ya - G.dy], [x + w + G.dx, yb - G.dy], [x + w, yb]])} Z" fill="${c1}"/><path d="M${pcsdP([[x, yb], [x + w, yb], [x + w + G.dx, yb - G.dy], [x + G.dx, yb - G.dy]])} Z" fill="${c2}"/></g>`;
  const R = w / 2, cx = x + R; return `<g style="${style}"><path d="M${x} ${ya} A${R} ${G.ry} 0 0 0 ${x + w} ${ya} V${yb} A${R} ${G.ry} 0 0 1 ${x} ${yb} Z" fill="${c0}"/><ellipse cx="${cx}" cy="${yb}" rx="${R}" ry="${G.ry}" fill="${c2}"/></g>`; }
/* ภาชนะปลายทาง: back = เส้นด้านหลัง (ก่อนทราย) · front = เส้นด้านหน้า (หลังทราย) */
function pcsdBox(G, part) { const x = G.x0, w = G.bw, gy = G.gy, t = G.top, k = PCS.ink;
  if (G.pr) return part === 'back' ? `<path d="M${pcsdP([[x, gy], [x + G.dx, gy - G.dy], [x + w + G.dx, gy - G.dy]])} M${x + G.dx} ${gy - G.dy} V${t - G.dy}" fill="none" stroke="${PCS.fade}" stroke-width="1.6" stroke-dasharray="5 4"/>`
    : `<path d="M${pcsdP([[x, gy], [x + w, gy], [x + w, t], [x, t]])} Z M${pcsdP([[x + w, gy], [x + w + G.dx, gy - G.dy], [x + w + G.dx, t - G.dy], [x + w, t]])} M${pcsdP([[x, t], [x + G.dx, t - G.dy], [x + w + G.dx, t - G.dy]])}" fill="none" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const R = w / 2, cx = x + R; return part === 'back' ? `<path d="M${x} ${gy} A${R} ${G.ry} 0 0 1 ${x + w} ${gy}" fill="none" stroke="${PCS.fade}" stroke-width="1.6" stroke-dasharray="5 4"/>` + (G.sph ? `<circle cx="${cx}" cy="${gy - R}" r="${R}" fill="none" stroke="${PCS.r}" stroke-width="1.8" stroke-dasharray="6 5"/>` : '')
    : `<path d="M${x} ${t} V${gy} A${R} ${G.ry} 0 0 0 ${x + w} ${gy} V${t}" fill="none" stroke="${k}" stroke-width="2.4"/><ellipse cx="${cx}" cy="${t}" rx="${R}" ry="${G.ry}" fill="none" stroke="${k}" stroke-width="2.4"/>`; }
/* สายทราย/น้ำที่ไหลจากปากภาชนะลงไปที่ผิว */
function pcsdStream(G, lv, src, style = '', grains = null) { const [c0, c1] = G.mat, px = G.to[0] + 6, py = G.to[1] + 4, ys = G.gy - lv * G.bh - (G.pr ? G.dy / 2 : 0);
  let s = `<path d="M${px - 3} ${py} C${px + 8} ${py + 4}, ${px + 14} ${py + 14}, ${px + 13} ${py + 30} L${px + 12} ${ys} L${px + 22} ${ys} L${px + 21} ${py + 30} C${px + 21} ${py + 12}, ${px + 12} ${py - 2}, ${px - 3} ${py - 6} Z" fill="${c0}" stroke="${c1}" stroke-width="1.2"/>`;
  s += `<ellipse cx="${px + 17}" cy="${ys}" rx="20" ry="6" fill="${c1}" fill-opacity=".6"/>`;
  if (grains) grains.forEach(g => { s += `<circle cx="${s9r1(px + 13 + g[0])}" cy="${s9r1(py + 30 + g[1] * (ys - py - 34))}" r="2.6" fill="${c1}"/>`; });
  return `<g style="${style}">${s}</g>`; }
const PCSD_PD = 3.4, PCSD_PDL = .3; /* กระดาน: เทนานกี่วินาที เริ่มหลังกี่วินาที */
function pcsdPourScene(o) { const G = pcsdPG(o), sl = o.slabs || [], cur = sl.length ? sl[sl.length - 1][1] : 0; let s = '';
  s += pcsdBox(G, 'back') + sl.map(([a, b]) => pcsdSlab(G, a, b, o.src)).join('');
  if (o.grow) { const [a, b] = o.grow, ya = G.gy - a * G.bh;
    s += pcsdSlab(G, a, o.css ? b : a + (b - a) * o.fill, o.src, o.css ? `transform-box:view-box;transform-origin:${G.x0}px ${s9r1(ya)}px;animation:pcsGrow ${PCSD_PD * .58}s ease-in-out ${PCSD_PDL + PCSD_PD * .23}s both` : ''); }
  s += pcsdBox(G, 'front');
  for (let i = 1; i < 3; i++) { const y = G.gy - G.bh * i / 3; s += `<path d="M${G.x0 - 16} ${s9r1(y)} h11" stroke="${PCS.fade}" stroke-width="2"/>` + pcsT(G.x0 - 20, y + 6, `${i}/3`, PCS.fade, 'end', 'cy-lb pcs-sm'); }
  const [tx, ty] = [G.to[0] - G.piv[0], G.to[1] - G.piv[1]];
  if (o.css && o.grow) { const anim = `--tx:${s9r1(tx)}px;--ty:${s9r1(ty)}px;--rot:${G.rot}deg;transform-box:view-box;transform-origin:${G.piv[0]}px ${s9r1(G.piv[1])}px;animation:pcsPM ${PCSD_PD}s ease-in-out ${PCSD_PDL}s both`;
    s += pcsdStream(G, o.grow[0], o.src, `animation:pcsST ${PCSD_PD}s linear ${PCSD_PDL}s both`) + `<g style="${anim}">${pcsdSrc(G, o.src, 1, `animation:pcsPD ${PCSD_PD}s linear ${PCSD_PDL}s both`)}</g>`; }
  else if (o.pose != null) { const u = o.pose, e = t => t * t * (3 - 2 * t), kk = u < .2 ? e(u / .2) : u > .8 ? e((1 - u) / .2) : 1, lvNow = o.grow ? o.grow[0] + (o.grow[1] - o.grow[0]) * o.fill : cur;
    if (u > .22 && u < .8) s += pcsdStream(G, lvNow, o.src, `opacity:${s9r1(Math.min(1, (u - .22) / .05, (.8 - u) / .05))}`, o.grains);
    s += `<g transform="translate(${s9r1(tx * kk)} ${s9r1(ty * kk)}) rotate(${s9r1(G.rot * kk)} ${G.piv[0]} ${s9r1(G.piv[1])})">${pcsdSrc(G, o.src, o.cont ?? 1)}</g>`; }
  else s += `<g>${pcsdSrc(G, o.src, 1)}</g>`;
  return s; }
/* กระดาน: beat ของการเท 1 ครั้ง (clear: ชิ้นที่เหมือนเดิมอยู่กับที่ ชิ้นที่เพิ่มคือทรายชั้นใหม่กับสายทราย ภาชนะต้นทางเคลื่อนด้วย CSS) */
const pcsdPourBeat = (o, slabs, grow, t) => ({ ink: pcsdPourScene({ ...o, slabs, grow, css: true }), t, clear: true });
const pcsdPourStill = (o, slabs) => pcsdPourScene({ ...o, slabs });
function pcsdPour(o) { /* o = { box, srcs: [[ชื่อปุ่ม, src, frac]], hk: [[ป้าย, ค่า]], missions, cap, info } */
  const lab = pcsdLab({ cap: o.cap, st0: { slabs: [], log: [], src: o.srcs[0][1], hk: o.hk ? o.hk[0][1] : 1, busy: 0, fulls: [], over: 0, lv: 0, pose: null },
    rows: o.hk ? [{ key: 'hk', lab: 'ความสูง', opts: o.hk, on: () => ({ slabs: [], log: [], lv: 0 }) }] : [],
    acts: [...o.srcs.map(([lb, src, fr]) => [lb, (st, redraw) => { if (st.busy) return false; if (st.lv + fr > 1 + 1e-6) { st.over = 1; return false; } st.src = src; st.over = 0; st.busy = 1; const a = st.lv, b = Math.round((a + fr) * 12) / 12, t0 = performance.now(), D = 1900;
      const step = () => { const u = Math.min(1, (performance.now() - t0) / D), g = Math.max(0, Math.min(1, (u - .25) / .52)), tt = performance.now() / 1000;
        st.pose = u; st.grow = [a, b]; st.fill = g; st.cont = u > .92 ? 1 : 1 - Math.max(0, Math.min(1, (u - .26) / .5)); st.grains = [0, 1, 2, 3, 4].map(i => [Math.sin(i * 7 + tt * 9) * 3, (tt * 2.2 + i / 5) % 1]);
        if (u < 1) { redraw(); requestAnimationFrame(step); } else { st.busy = 0; st.pose = null; st.grow = null; st.slabs = [...st.slabs, [a, b]]; st.lv = b; st.log = [...st.log, src]; if (b >= 1 - 1e-6) st.fulls = [...st.fulls, `${st.hk}|${st.log.join(',')}`]; redraw(); } };
      requestAnimationFrame(step); }]), ['เทออกให้ว่าง', st => { if (st.busy) return false; st.slabs = []; st.lv = 0; st.log = []; st.over = 0; }]],
    svg: st => pcsdSv(520, 310, pcsdPourScene({ box: o.box, src: st.src, hk: st.hk, slabs: st.slabs, grow: st.pose != null ? st.grow : null, fill: st.fill, pose: st.pose ?? null, cont: st.cont, grains: st.grains })),
    info: st => st.busy ? `กำลังเท${o.srcs.find(s => s[1] === st.src)[0].replace('เท', '')}…` : o.info(st), missions: o.missions });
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
const pcsdConeParts = () => pcsdLab({ rot: 1, wide: 1, cap: '<b>ลากบนรูป</b>เพื่อหมุนกรวย แล้วแตะชื่อส่วนประกอบเพื่อดูว่าอยู่ตรงไหน', st0: { part: null, parts: [] },
  rows: [['ที่ฐาน', ['base', 'r', 'd']], ['ด้านบน', ['apex', 'h', 'l']]].map(([lab, ks]) => ({ key: 'part', lab, opts: ks.map(k => [PCSD_CP[k][0], k]), on: st => ({ parts: [...new Set([...st.parts, st.part])] }) })),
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
  const left = 1 - k / 16; s = (lab ? `<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/>` : '') + (left > .01 ? `<g transform="translate(${cx0 - 92 * R} ${cy0 - 145 * R}) scale(${R})" opacity="${s9r1(.3 + .7 * left)}">${pcsdIn(pcsSph({ W: 184, H: 290, col: '#FFB347' }))}</g>` + (lab ? pcsT(cx0, 276, `เหลือเปลือก ${Math.round(left * 100)}%`, PCS.fade, 'middle', 'cy-lb pcs-sm') : '') : lab ? pcsT(cx0, cy0, 'ปอกหมดแล้ว', PCS.fade, 'middle', 'cy-lb pcs-sm') : '');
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
/* กระดาน (ผู้ใช้ขอ): รูปเดียวตลอดทั้งกระดาน แล้วค่อยเติมทีละอย่างลงบนรูปนั้น — ดินสอจึงไปที่สิ่งที่กำลังพูดถึง
   pcsdK พีระมิด · pcsdKc กรวย · pcsdKs ทรงกลม (ขนาดกรอบเดียวกัน ส่ง bare: 1 ได้เฉพาะสิ่งที่วาดทับ) · pcsdB(ink, คำอธิบาย, clear) clear = ชิ้นที่เหมือนเดิมอยู่กับที่ ชิ้นที่ไม่มีแล้วจางหาย */
const pcsdB = (ink, t, clear) => ({ ink, t, clear: !!clear });
const PCSD_F = { W: 440, H: 236, pad: 22 };
const pcsdK = (n, o = {}) => pcsdIn(pcsPyr(n, { ...PCSD_F, ...o }));
const pcsdKc = (o = {}) => pcsdIn(pcsCone({ ...PCSD_F, ...o }));
const pcsdKs = (o = {}) => pcsdIn(pcsSph({ W: 440, H: 250, ...o }));
const pcsdFoot = (t, col = H6C.p, y = 264, cls = 'r4d-tx') => pcsdT(220, y, t, col, cls);
const PCSD_TEACH = {
  3901: L => [
    h6dB('พีระมิดคืออะไร', [[pcsdK(4, { bare: 1, hl: 'base' }), 'เริ่มจาก<b>ฐาน</b> — รูปหลายเหลี่ยม 1 รูป (รูปนี้เป็นรูปสี่เหลี่ยม)'],
      [pcsdK(4, { bare: 1, apex: 1 }), 'มี<b>จุดยอด</b> 1 จุดอยู่ด้านบน ไม่อยู่บนระนาบเดียวกับฐาน'], [pcsdK(4), 'ลากเส้นจากทุกมุมของฐานไปที่จุดยอด ได้รูปพีระมิด'],
      [pcsdK(4, { bare: 1, hl: 'faces' }), '<b>หน้าข้าง</b>ทุกหน้าเป็นรูปสามเหลี่ยม มาพบกันที่จุดยอด'], [pcsdFoot('พีระมิดฐานสี่เหลี่ยม'), 'เรียกชื่อพีระมิดตามรูปของฐาน']], 'ชื่อ = พีระมิดฐาน + ชื่อรูปของฐาน', { W: 440, H: 278 }),
    (() => { const F = { pitch: .42 }, S = pcsdK(5, F), be = pcsdK(5, { ...F, bare: 1, hl: 'bedges' }) + pcsdT(100, 262, 'สันฐาน 5', PCS.r), le = pcsdK(5, { ...F, bare: 1, hl: 'ledges' }) + pcsdT(340, 262, 'สันข้าง 5', PCS.e);
      return h6dB('หน้า สัน จุดยอด', [pcsdB(S, 'พีระมิดฐานห้าเหลี่ยม'), pcsdB(S + pcsdK(5, { ...F, bare: 1, num: 'faces' }), 'นับ<b>หน้า</b>: หน้าข้าง 5 หน้า + ฐาน 1 หน้า = 6 หน้า (เลขสีจางอยู่ด้านหลัง)'),
        pcsdB(S + be, '<b>สันฐาน</b> คือด้านของรูปฐาน มี 5 สัน', 1), pcsdB(S + be + le, '<b>สันข้าง</b> ลากจากมุมของฐานไปที่จุดยอด มี 5 สัน รวมเป็น 10 สัน', 1),
        pcsdB(S + pcsdK(5, { ...F, bare: 1, num: 'verts' }), 'นับ<b>จุดยอด</b>: มุมของฐาน 5 จุด + ยอดด้านบน 1 จุด = 6 จุด', 1), pcsdB(S + pcsdFoot('ฐาน n เหลี่ยม: หน้า n + 1   สัน 2n   จุดยอด n + 1'), 'ใช้ได้กับพีระมิดทุกแบบ', 1)], 'นับส่วนประกอบได้จากจำนวนด้านของฐาน', { W: 440, H: 278 }); })(),
    h6dOld('หมุนพีระมิดแล้วแตะดูส่วนประกอบ', el => el.append(pcsdPartsLab())),
    h6dOld('นับหน้า สัน จุดยอด', el => el.append(pcsdCountLab())),
    pgdShow('นับส่วนประกอบของพีระมิดฐานหกเหลี่ยม', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsPyr(6, { W: 300, H: 230 })), q: 'พีระมิดฐานหกเหลี่ยมมีหน้า สัน และจุดยอดอย่างละเท่าใด',
      steps: [{ w: 'หน้า = 1 + 6 = 7 หน้า', n: 'ฐาน 1 + หน้าข้าง 6', ink: pcsdIn(pcsPyr(6, { W: 300, H: 230, bare: 1, num: 'faces' })), tmp: 1 }, { w: 'สัน = 6 + 6 = 12 สัน', n: 'สันฐาน 6 + สันข้าง 6', ink: pcsdIn(pcsPyr(6, { W: 300, H: 230, bare: 1, hl: 'bedges' })) + pcsdIn(pcsPyr(6, { W: 300, H: 230, bare: 1, hl: 'ledges' })), tmp: 1 },
        { w: 'จุดยอด = 6 + 1 = 7 จุด', n: 'มุมของฐาน 6 + ยอด 1', ink: pcsdIn(pcsPyr(6, { W: 300, H: 230, bare: 1, num: 'verts' })), ans: 1 }], fin: 'นับแยกส่วนฐานกับส่วนที่ไปที่จุดยอด', say: 'เจ็ดหน้า สิบสองสัน เจ็ดจุดยอด' }),
    pgdTry(L, 'รู้จักพีระมิด', 4)],

  3902: L => [
    h6dB('ความสูง 2 แบบของพีระมิด', [[pcsdK(4), 'พีระมิดฐานสี่เหลี่ยม'], [pcsdK(4, { bare: 1, show: ['h'], lab: { h: 'h' } }), '<b>ความสูง (h)</b> ลากจากจุดยอด<b>ตั้งฉากกับฐาน</b> อยู่ข้างในพีระมิด (เส้นประ)'],
      [pcsdK(4, { bare: 1, show: ['l'], lab: { l: 'l' } }), '<b>ความสูงเอียง (l)</b> อยู่บนหน้าข้าง ลากจากจุดยอดตั้งฉากกับสันฐานที่จุดกึ่งกลาง'],
      [pcsdFoot('h ใช้หาปริมาตร   l ใช้หาพื้นที่หน้าข้าง'), 'ต้องดูให้ดีว่าโจทย์ให้ความสูงแบบใด']], 'h ตั้งฉากกับฐาน l อยู่บนหน้าข้าง', { W: 440, H: 278 }),
    h6dB('สามเส้นที่ออกจากจุดยอด', [[pcsdK(4), 'จากจุดยอดลากเส้นสำคัญได้ 3 เส้น'], [pcsdK(4, { bare: 1, show: ['h'], lab: { h: 'h' } }), '<b>h</b> ลงตรงกลางฐาน สั้นที่สุด'],
      [pcsdK(4, { bare: 1, show: ['l'], lab: { l: 'l' } }), '<b>l</b> ไปที่กึ่งกลางสันฐาน ยาวกว่า h'], [pcsdK(4, { bare: 1, show: ['e'], lab: { e: 'สันข้าง' } }), '<b>สันข้าง</b> ไปถึงมุมของฐาน ยาวที่สุด'],
      [pcsdFoot('h < l < สันข้าง', H6C.p, 266, 'r4d-big'), 'ยิ่งปลายเส้นอยู่ไกลจากกลางฐาน เส้นยิ่งยาว']], 'ความสูงเอียงยาวกว่าความสูงเสมอ', { W: 440, H: 280 }),
    h6dOld('เปลี่ยนความสูงของพีระมิด', el => el.append(pcsdHeightLab())),
    h6dOld('ใช้ความสูงแบบใด', el => el.append(rjdPick('งานนี้ต้องใช้ความสูงแบบใด', [['หาปริมาตรของพีระมิด', 0], ['หาพื้นที่หน้าข้าง 1 หน้า', 1], ['หาพื้นที่ผิวข้างทั้งหมด', 1], ['หาว่าบรรจุทรายได้เท่าใด', 0]], ['ความสูง h', 'ความสูงเอียง l'],
      i => ['ปริมาตรใช้ความสูงตั้งฉาก h', 'หน้าข้างเป็นสามเหลี่ยม สูงเท่ากับ l', 'ผิวข้าง = หน้าข้างหลายหน้า ใช้ l', 'บรรจุได้ = ปริมาตร ใช้ h'][i]))),
    pgdTry(L, 'ความสูง 2 แบบ', 4)],

  3903: L => [
    h6dB('หน้าข้างคือรูปสามเหลี่ยม', [[`<path d="M80 216 L360 216 L220 40 Z" fill="${PCS.side}" stroke="${PCS.ink}" stroke-width="2.6" stroke-linejoin="round"/>`, 'หน้าข้าง 1 หน้าของพีระมิด คือรูปสามเหลี่ยม'],
      [pcsL([80, 216], [360, 216], PCS.r, 6) + pcsdT(220, 246, 'ฐาน = สันฐาน a', PCS.r), 'ฐานของสามเหลี่ยม คือสันฐานของพีระมิด (a)'],
      [pcsL([220, 40], [220, 216], PCS.l, 3.4, '8 6') + `<path d="M220 202 h14 v14" fill="none" stroke="${PCS.ink}" stroke-width="2"/>` + pcsdT(232, 140, 'สูง = l', PCS.l, 'r4d-tx', 'start'), 'ความสูงของสามเหลี่ยม คือความสูงเอียง l'],
      [pcsdFoot('หน้าข้าง 1 หน้า = ½ × a × l', H6C.g, 284, 'r4d-big'), 'พื้นที่สามเหลี่ยม = ½ × ฐาน × สูง — ใช้ความสูงเอียง ไม่ใช่ความสูงของพีระมิด']], 'หน้าข้าง 1 หน้า = ½ × สันฐาน × ความสูงเอียง', { W: 440, H: 298 }),
    q5dChip('พื้นที่ฐานหลายแบบ', 'แตะเลือกพีระมิด ดูพื้นที่ฐาน (ลองให้ครบ 3 แบบ)', [0, 1, 2, 3], i => ['ฐานจัตุรัส', 'ฐานผืนผ้า', 'ฐานสามเหลี่ยม', 'ฐานหกเหลี่ยม'][i], i => { if (i == null) return { s: pcsdT(200, 100, 'แตะพีระมิดด้านล่าง', '#8E86B0'), H: 200 };
      const D = [[4, {}, '6 × 6 = 36'], [4, { rect: [3, 1.8] }, '8 × 5 = 40'], [3, {}, '½ × 6 × 4 = 12'], [6, {}, '6 × 10 = 60']][i];
      return { s: pcsdAt(0, 0, pcsPyr(D[0], { W: 200, H: 200, hl: 'base', pitch: .7, pad: 26, ...D[1] })) + pcsdT(300, 80, ['ด้าน 6', 'ยาว 8 กว้าง 5', 'ฐาน 6 สูง 4', 'สามเหลี่ยม 6 รูป รูปละ 10'][i], H6C.ink, 'r4d-sm') + pcsdT(300, 130, D[2], '#C2185B', 'r4d-big'), H: 200, note: `พื้นที่ฐาน = ${D[2]} ตร.หน่วย ${i === 3 ? '(แบ่งหกเหลี่ยมด้านเท่าเป็นสามเหลี่ยม 6 รูป)' : ''}` }; }),
    q5dChip('รวมหน้าข้าง', 'แตะเลือกพีระมิดฐานจัตุรัส ดูพื้นที่หน้าข้าง (ลองให้ครบ 3 แบบ)', [[6, 5], [8, 5], [12, 10], [10, 13]], v => `ด้าน ${v[0]} l ${v[1]}`, v => { if (v == null) return { s: pcsdT(200, 100, 'แตะพีระมิดด้านล่าง', '#8E86B0'), H: 200 }; const [a, l] = v, f = a * l / 2;
      return { s: pcsdAt(0, 0, pcsPyr(4, { W: 200, H: 200, hl: 'face', show: ['l'], lab: { l: `${l}`, a: `${a}` }, pad: 26 })) + pcsdT(300, 70, `1 หน้า = ½ × ${a} × ${l} = ${f}`, H6C.g, 'r4d-sm') + pcsdT(300, 125, `4 หน้า = ${4 * f}`, H6C.p, 'r4d-big'), H: 200, note: `หน้าข้าง 4 หน้าเท่ากัน รวม = 4 × ${f} = <b>${4 * f}</b> ตร.หน่วย` }; }),
    pgdShow('พีระมิดฐานผืนผ้า หน้าข้าง 2 แบบ', { W: 300, H: 220, fig: pcsdAt(0, 0, pcsPyr(4, { W: 300, H: 220, rect: [3, 2.1], lab: { a: '20', d: '14' } })), q: 'พีระมิดฐานสี่เหลี่ยมผืนผ้ายาว 20 ซม. กว้าง 14 ซม. หน้าข้างบนด้านยาวสูงเอียง 25 ซม. หน้าข้างบนด้านกว้างสูงเอียง 26 ซม. หน้าข้างรวมกันมีพื้นที่เท่าใด',
      steps: [{ w: 'ด้านยาว 2 หน้า = 2 × ½ × 20 × 25 = 500', n: '' }, { w: 'ด้านกว้าง 2 หน้า = 2 × ½ × 14 × 26 = 364', n: 'ความสูงเอียงไม่เท่ากัน' }, { w: 'รวม = 500 + 364 = 864 ตร.ซม.', n: '', ans: 1 }], fin: 'ฐานผืนผ้ามีหน้าข้าง 2 แบบ แบบละ 2 หน้า', say: 'แปดร้อยหกสิบสี่ตารางเซนติเมตร' }),
    pgdTry(L, 'พื้นที่ฐานและหน้าข้าง', 5)],

  3904: L => [
    h6dB('รูปคลี่ของพีระมิด', [[pcsdIn(pcsNet(4, { W: 440, H: 250, mono: 1 })), 'คลี่พีระมิดฐานสี่เหลี่ยมออก ได้รูปคลี่'], [pcsdIn(pcsNet(4, { W: 440, H: 250, part: 'tris' })), 'สามเหลี่ยม 4 รูป คือหน้าข้าง รวมกันเป็น<b>พื้นที่ผิวข้าง</b>'],
      [pcsdIn(pcsNet(4, { W: 440, H: 250, part: 'base' })), 'สี่เหลี่ยมตรงกลางคือ<b>ฐาน</b> — พื้นที่ผิวทั้งหมด = ฐาน + ผิวข้าง'], [pcsdFoot('ผิวข้าง = ½ × รอบฐาน × l', H6C.g, 280, 'r4d-big'), 'ฐานด้านเท่า: n × ½ × a × l = ½ × (n × a) × l']], 'ผิวข้าง = ½ × ความยาวรอบฐาน × ความสูงเอียง', { W: 440, H: 294 }),
    h6dOld('คลี่และพับพีระมิด', el => el.append(pcsdFold())),
    pgdShow('พื้นที่ผิวทั้งหมดของพีระมิดฐานจัตุรัส', { W: 320, H: 230, fig: pcsdAt(0, 0, pcsNet(4, { W: 320, H: 230, la: '12', ll: '10' })), q: 'พีระมิดฐานจัตุรัสยาวด้านละ 12 ซม. ความสูงเอียง 10 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด',
      steps: [{ w: 'ฐาน = 12 × 12 = 144', n: '' }, { w: 'ผิวข้าง = ½ × (4 × 12) × 10 = 240', n: 'รอบฐาน = 48' }, { w: 'ผิวทั้งหมด = 144 + 240 = 384 ตร.ซม.', n: '', ans: 1 }], fin: 'อย่าลืมบวกฐาน', say: 'สามร้อยแปดสิบสี่ตารางเซนติเมตร' }),
    f6dEq('ผิวข้างของพีระมิดฐานหกเหลี่ยม', [{ e: 'ผิวข้าง = {1|2} × รอบฐาน × l' }, { e: '= {1|2} × (6 × 5) × 9', w: 'รอบฐาน = 6 × 5 = 30', n: '' }, { e: '= *135 ตร.ซม.', w: '', n: '', ans: 1 }], { q: 'พีระมิดฐานหกเหลี่ยมด้านเท่ายาวด้านละ 5 ซม. ความสูงเอียง 9 ซม. มีพื้นที่ผิวข้างเท่าใด', fin: 'หาความยาวรอบฐานก่อน', say: 'หนึ่งร้อยสามสิบห้าตารางเซนติเมตร' }),
    pgdTry(L, 'พื้นที่ผิวพีระมิด', 5)],

  3905: L => [
    (() => { const O = { box: 'prism', src: 'pyr' }, a = [0, 1 / 3], b = [1 / 3, 2 / 3], c = [2 / 3, 1]; return h6dB('เททรายจากพีระมิดลงปริซึม', [pcsdB(pcsdPourStill(O, []), 'พีระมิด (หงายขึ้น ใส่ทรายเต็ม) กับปริซึม มี<b>ฐานเท่ากัน</b>และ<b>สูงเท่ากัน</b>'),
      pcsdPourBeat(O, [], a, 'เททรายเต็มพีระมิดลงไป 1 ครั้ง ได้ ⅓ ของปริซึม'), pcsdPourBeat(O, [a], b, 'เทครั้งที่ 2 ได้ ⅔'), pcsdPourBeat(O, [a, b], c, 'เทครั้งที่ 3 เต็มพอดี'),
      pcsdB(pcsdPourStill(O, [a, b, c]) + '' + pcsdT(260, 37, 'V = ⅓ × พื้นที่ฐาน × สูง = ⅓Bh', H6C.p), 'ปริมาตรพีระมิด = ⅓ ของปริซึมที่ฐานและสูงเท่ากัน', 1)], 'V = ⅓Bh', { W: 520, H: 310 }); })(),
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
    h6dB('จากพีระมิดสู่กรวย', [pcsdB(pcsdK(4), 'พีระมิดฐานสี่เหลี่ยม'), pcsdB(pcsdK(10), 'เพิ่มจำนวนด้านของฐานเป็น 10 ด้าน ฐานเริ่มกลม', 1), pcsdB(pcsdKc(), 'เพิ่มไปเรื่อย ๆ ฐานกลายเป็น<b>วงกลม</b> ได้<b>กรวย</b> ผิวข้างเป็นผิวโค้ง', 1),
      pcsdB(pcsdKc() + pcsdFoot('กรวย: ฐานวงกลม 1 วง จุดยอด 1 จุด ไม่มีสัน'), 'กรวยมีจุดยอดเหมือนพีระมิด แต่ไม่มีสัน', 1)], 'กรวยมีฐานเป็นวงกลมและมีจุดยอด', { W: 440, H: 278 }),
    h6dB('รัศมี ความสูง ความสูงเอียง', [[pcsdKc(), 'กรวย'], [pcsdKc({ bare: 1, show: ['r'], lab: { r: 'r' } }), '<b>รัศมี r</b> จากจุดศูนย์กลางของฐานถึงขอบ'], [pcsdKc({ bare: 1, show: ['d'], lab: { d: 'd = 2r' } }), '<b>เส้นผ่านศูนย์กลาง d</b> ผ่านจุดศูนย์กลาง ยาว 2 เท่าของรัศมี'],
      [pcsdKc({ bare: 1, show: ['h'], lab: { h: 'h' } }), '<b>ความสูง h</b> จากจุดยอดตั้งฉากกับฐาน (อยู่ข้างใน)'], [pcsdKc({ bare: 1, show: ['l'], lab: { l: 'l' } }), '<b>ความสูงเอียง l</b> จากจุดยอดถึงขอบฐานตามผิวข้าง'],
      [pcsdFoot('ความสูงเอียงทุกเส้นยาวเท่ากัน'), 'วัดจากจุดยอดไปขอบฐานจุดใดก็ได้']], 'r ที่ฐาน h ข้างใน l บนผิวข้าง', { W: 440, H: 278 }),
    h6dOld('หมุนกรวยแล้วแตะดูส่วนประกอบ', el => el.append(pcsdConeParts())),
    pgdShow('อ่านส่วนประกอบของกรวย', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsCone({ W: 300, H: 230, r: 1.25, h: 3, show: ['r', 'h', 'l'], lab: { r: '5', h: '12', l: '13' } })), q: 'จากรูป (หน่วยเป็นเซนติเมตร) กรวยมีรัศมี เส้นผ่านศูนย์กลาง ความสูง และความสูงเอียงเท่าใด',
      steps: [{ w: 'รัศมี = 5 ซม. เส้นผ่านศูนย์กลาง = 10 ซม.', n: 'd = 2r' }, { w: 'ความสูง = 12 ซม.', n: 'เส้นประตั้งฉากกับฐาน' }, { w: 'ความสูงเอียง = 13 ซม.', n: 'เส้นบนผิวข้าง', ans: 1 }], fin: 'ดูว่าเส้นใดอยู่ข้างใน เส้นใดอยู่บนผิว', say: 'รัศมีห้า ความสูงสิบสอง ความสูงเอียงสิบสาม' }),
    pgdTry(L, 'รู้จักกรวย', 4)],

  3908: L => [
    h6dB('สามเหลี่ยมมุมฉากในกรวย', [[pcsdKc(), 'กรวย'], [pcsdKc({ bare: 1, show: ['tri'] }), 'ตัดกรวยผ่านจุดยอดและจุดศูนย์กลางของฐาน ได้<b>สามเหลี่ยมมุมฉาก</b>'],
      [pcsdKc({ bare: 1, show: ['r', 'h', 'l'], lab: { r: 'r', h: 'h', l: 'l' } }), 'ด้านของสามเหลี่ยมคือ r h และ l — มุมฉากอยู่ที่จุดศูนย์กลางของฐาน l อยู่ตรงข้ามมุมฉาก'],
      [pcsdFoot('l² = r² + h²', H6C.p, 268, 'r4d-big'), 'ใช้ทฤษฎีบทพีทาโกรัส']], 'l² = r² + h²', { W: 440, H: 282 }),
    h6dOld('เลือก r และ h ดูความสูงเอียง', el => el.append(pcsdConeTri())),
    f6dEq('หาความสูงเอียง', [{ e: 'l² = 9² + 12²' }, { e: 'l² = 81 + 144 = 225', w: 'ยกกำลังสองแล้วบวก', n: '' }, { e: 'l = √225 = *15', w: 'ถอดรากที่สอง', n: '', ans: 1 }], { q: 'กรวยรัศมี 9 ซม. สูง 12 ซม. ความสูงเอียงยาวเท่าใด', fin: 'l² = r² + h²', say: 'ความสูงเอียงสิบห้าเซนติเมตร' }),
    f6dEq('หาความสูงของกรวย', [{ e: 'h² = 25² − 7²' }, { e: 'h² = 625 − 49 = 576', w: 'ด้านตั้งฉาก ใช้การลบ', n: '' }, { e: 'h = √576 = *24', w: '', n: '', ans: 1 }], { q: 'กรวยรัศมี 7 ซม. ความสูงเอียง 25 ซม. สูงเท่าใด', fin: 'h² = l² − r²', say: 'สูงยี่สิบสี่เซนติเมตร' }),
    pgdTry(L, 'l² = r² + h²', 5)],

  3909: L => [
    h6dB('คลี่ผิวข้างของกรวย', [pcsdB(pcsdKc({ show: ['l'], lab: { l: 'l' } }), 'กรวยที่มีความสูงเอียง l'), pcsdB(pcsdIn(pcsSector(3, 5, { W: 440, H: 250, l: 'l' })), 'ตัดตามแนวความสูงเอียงแล้วคลี่ออก ได้<b>รูปเสี้ยววงกลม</b> (ภาค) รัศมีเท่ากับ l', 1),
      pcsdB(pcsdIn(pcsSector(3, 5, { W: 440, H: 250, only: 'arc', arc: '2πr' })), 'ส่วนโค้งพันรอบฐานพอดี 1 รอบ จึงยาวเท่า<b>เส้นรอบฐาน 2πr</b>'),
      [pcsdT(220, 272, 'รัศมีของภาค = l   ส่วนโค้ง = 2πr', H6C.p), 'จำไว้ใช้หาพื้นที่ผิวข้าง']], 'ผิวข้างกรวยคลี่ได้ภาครัศมี l ส่วนโค้ง 2πr', { W: 440, H: 284 }),
    h6dOld('คลี่กรวยออกเป็นภาค', el => el.append(pcsdUnroll())),
    h6dB('ทำไมผิวข้าง = πrl', [[pcsdIn(pcsSector(3, 5, { W: 440, H: 250, l: 'l' })), 'ผิวข้างที่คลี่ออก: ภาครัศมี l'], [pcsdIn(pcsSector(3, 5, { W: 440, H: 250, only: 'circle' })), 'ภาคเป็นส่วนหนึ่งของ<b>วงกลมรัศมี l</b> ซึ่งมีพื้นที่ πl² และเส้นรอบวง 2πl'],
      [pcsdIn(pcsSector(3, 5, { W: 440, H: 250, only: 'arc', arc: '2πr' })), 'ส่วนโค้งยาว 2πr จากทั้งวง 2πl จึงเป็น r/l ของวงกลม'], [pcsdT(220, 272, 'พื้นที่ภาค = r/l × πl² = πrl', H6C.p, 'r4d-big'), 'ตัด l ที่ซ้ำกันออก']], 'พื้นที่ผิวข้างกรวย = πrl', { W: 440, H: 286 }),
    f6dEq('หาพื้นที่ผิวข้างของกรวย', [{ e: 'πrl = {22|7} × 14 × 20' }, { e: '= 44 × 20', w: '22/7 × 14 = 44', n: '' }, { e: '= *880 ตร.ซม.', w: '', n: '', ans: 1 }], { q: 'กรวยรัศมี 14 ซม. ความสูงเอียง 20 ซม. มีพื้นที่ผิวข้างเท่าใด (π ≈ 22/7)', fin: 'ใช้รัศมีกับความสูงเอียง', say: 'แปดร้อยแปดสิบตารางเซนติเมตร' }),
    pgdTry(L, 'ผิวข้างกรวย', 5)],

  3910: L => [
    h6dB('รูปคลี่ของกรวยทั้งหมด', [[pcsdIn(pcsSector(3, 5, { W: 440, H: 236, base: 1 })), 'รูปคลี่ของกรวย: ภาค (ผิวข้าง) + วงกลม (ฐาน)'], [pcsdIn(pcsSector(3, 5, { W: 440, H: 236, base: 1, only: 'labs', ls: 'πrl' })), 'ภาคคือผิวข้าง มีพื้นที่ πrl'],
      [pcsdIn(pcsSector(3, 5, { W: 440, H: 236, base: 1, only: 'labs', rl: 'πr²' })), 'วงกลมคือฐาน มีพื้นที่ πr²'], [pcsdT(220, 262, 'ผิวทั้งหมด = πr² + πrl = πr(r + l)', H6C.p, 'r4d-big'), 'รวมทุกส่วนของรูปคลี่']], 'ผิวทั้งหมดกรวย = πr² + πrl', { W: 440, H: 276 }),
    q5dChip('นับฐานด้วยหรือไม่', 'แตะเลือกสิ่งของทรงกรวย (r 7 ซม. l 25 ซม.) ดูว่าต้องนับส่วนใด (ลองให้ครบ 3 แบบ)', [0, 1, 2, 3], i => ['โคนไอศกรีม', 'หมวกปาร์ตี้', 'ที่ทับกระดาษตัน', 'กรวยตันทาสีทั้งชิ้น'][i], i => { if (i == null) return { s: pcsdT(200, 100, 'แตะสิ่งของด้านล่าง', '#8E86B0'), H: 200 };
      const b = i >= 2; return { s: pcsdAt(0, 0, pcsCone({ W: 200, H: 200, pad: 26, hl: b ? 'base' : null, pitch: .5 })) + pcsdT(300, 60, 'ผิวข้าง = 550', H6C.b) + pcsdT(300, 105, b ? 'ฐาน = 154' : 'ไม่มีฐาน', '#C2185B') + pcsdT(300, 155, `รวม ${b ? 704 : 550}`, H6C.ink, 'r4d-big'), H: 200, note: b ? 'ปิดทุกด้าน: ผิวข้าง + ฐาน = <b>704</b> ตร.ซม.' : 'ไม่มีฐาน: ใช้เฉพาะผิวข้าง = <b>550</b> ตร.ซม.' }; }),
    pgdShow('พื้นที่ผิวทั้งหมดของกรวย', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsCone({ W: 300, H: 230, show: ['r', 'l'], lab: { r: '7', l: '10' } })), q: 'กรวยตันรัศมี 7 ซม. ความสูงเอียง 10 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด (π ≈ 22/7)',
      steps: [{ w: 'ผิวข้าง = 22/7 × 7 × 10 = 220', n: '' }, { w: 'ฐาน = 22/7 × 7 × 7 = 154', n: '' }, { w: 'รวม = 220 + 154 = 374 ตร.ซม.', n: '', ans: 1 }], fin: 'ปิดทุกด้าน = ผิวข้าง + ฐาน', say: 'สามร้อยเจ็ดสิบสี่ตารางเซนติเมตร' }),
    pgdShow('เมื่อโจทย์ให้ความสูง', { W: 300, H: 230, fig: pcsdAt(0, 0, pcsCone({ W: 300, H: 230, r: 1, h: 3.2, show: ['r', 'h'], lab: { r: '14', h: '48' } })), q: 'กรวยตันรัศมี 14 ซม. สูง 48 ซม. มีพื้นที่ผิวทั้งหมดเท่าใด (π ≈ 22/7)',
      steps: [{ w: 'l = √(14² + 48²) = √2,500 = 50', n: 'หาความสูงเอียงก่อน' }, { w: 'ผิวข้าง = 22/7 × 14 × 50 = 2,200', n: '' }, { w: 'ฐาน = 22/7 × 14 × 14 = 616', n: '' }, { w: 'รวม = 2,816 ตร.ซม.', n: '', ans: 1 }], fin: 'สูตรผิวใช้ l ถ้าโจทย์ให้ h ต้องหา l ก่อน', say: 'สองพันแปดร้อยสิบหกตารางเซนติเมตร' }),
    pgdTry(L, 'ผิวทั้งหมดกรวย', 6)],

  3911: L => [
    (() => { const O = { box: 'cyl', src: 'cone' }, a = [0, 1 / 3], b = [1 / 3, 2 / 3], c = [2 / 3, 1]; return h6dB('เทน้ำจากกรวยลงทรงกระบอก', [pcsdB(pcsdPourStill(O, []), 'กรวย (หงายขึ้น ใส่น้ำเต็ม) กับทรงกระบอก มี<b>รัศมีเท่ากัน</b>และ<b>สูงเท่ากัน</b>'),
      pcsdPourBeat(O, [], a, 'เทน้ำเต็มกรวย 1 ครั้ง ได้ ⅓ ของทรงกระบอก'), pcsdPourBeat(O, [a], b, 'เทครั้งที่ 2 ได้ ⅔'), pcsdPourBeat(O, [a, b], c, 'เทครั้งที่ 3 เต็มพอดี'),
      pcsdB(pcsdPourStill(O, [a, b, c]) + '' + pcsdT(260, 37, 'V = ⅓ × πr² × h = ⅓πr²h', H6C.p), 'ปริมาตรกรวย = ⅓ ของทรงกระบอกที่ฐานและสูงเท่ากัน', 1)], 'V = ⅓πr²h', { W: 520, H: 310 }); })(),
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
    pgdShow('เทกรวยลงทรงกระบอก', { W: 320, H: 200, fig: pcsdAt(0, 0, pcsdPourStill({ box: 'cyl', src: 'cone' }, [[0, 1 / 3]]), .62), q: 'เทน้ำเต็มกรวยรัศมี 7 ซม. สูง 18 ซม. ลงทรงกระบอกรัศมี 7 ซม. น้ำสูงเท่าใด',
      steps: [{ w: 'น้ำในกรวย = ⅓ × πr² × 18', n: '' }, { w: 'ในทรงกระบอก = πr² × h', n: 'ฐานเท่ากัน' }, { w: 'h = ⅓ × 18 = 6 ซม.', n: '', ans: 1 }], fin: 'ฐานเท่ากัน น้ำสูง ⅓ ของกรวย', say: 'น้ำสูงหกเซนติเมตร' }),
    pgdTry(L, 'ประยุกต์กรวย', 6)],

  3913: L => [
    h6dB('ทรงกลมคืออะไร', [[pcsdKs(), 'ทรงกลม เช่น ลูกบอล'], [pcsdKs({ bare: 1, show: ['c'], lab: { c: 'O' } }), '<b>จุดศูนย์กลาง O</b> อยู่ตรงกลางพอดี'], [pcsdKs({ bare: 1, show: ['r'], lab: { r: 'r' } }), '<b>รัศมี r</b> จาก O ถึงผิว — ทุกจุดบนผิวห่างจาก O เท่ากัน'],
      [pcsdFoot('ไม่มีฐาน ไม่มีสัน ไม่มีจุดยอด', H6C.p, 270), 'ทรงกลมมีแต่ผิวโค้งเรียบ']], 'ทุกจุดบนผิวห่างจากจุดศูนย์กลางเท่ากัน', { W: 440, H: 284 }),
    h6dOld('ลากจุดบนทรงกลม', el => el.append(pcsdSphere())),
    h6dB('ตัดทรงกลม', [[pcsdKs(), 'ทรงกลม'], [pcsdKs({ bare: 1, show: ['gc'] }), 'ตัดผ่านจุดศูนย์กลาง ได้<b>วงกลมใหญ่</b> รัศมีเท่ากับทรงกลม'], [pcsdKs({ bare: 1, show: ['d'], lab: { d: 'd = 2r' } }), '<b>เส้นผ่านศูนย์กลาง</b> ของวงกลมใหญ่ = เส้นผ่านศูนย์กลางของทรงกลม'],
      [pcsdFoot('แต่ละส่วนที่ตัดได้เรียกว่า ครึ่งทรงกลม', H6C.p, 270), 'เหมือนชามหรือโดม']], 'วงกลมใหญ่และครึ่งทรงกลม', { W: 440, H: 284 }),
    pgdShow('ลูกบอลในกล่อง', { W: 300, H: 220, fig: pcsdAt(40, 0, pcsSph({ W: 220, H: 220, show: ['d'], lab: { d: '18' } })), q: 'ลูกบอลใส่ในกล่องลูกบาศก์ยาวด้านละ 18 ซม. ได้พอดี ลูกบอลมีรัศมีเท่าใด',
      steps: [{ w: 'เส้นผ่านศูนย์กลาง = ด้านกล่อง = 18 ซม.', n: 'ลูกบอลแตะผนังทั้งสองข้าง' }, { w: 'r = 18 ÷ 2 = 9 ซม.', n: '', ans: 1 }], fin: 'r = d ÷ 2', say: 'รัศมีเก้าเซนติเมตร' }),
    pgdTry(L, 'รู้จักทรงกลม', 4)],

  3914: L => [
    h6dB('ปอกเปลือกส้ม', [pcsdB(pcsdIn(pcsdPeelSvg(0, 1, false)), 'ส้มรัศมี r กับวงกลมรัศมี r จำนวน 4 วง'), pcsdB(pcsdIn(pcsdPeelSvg(8, 1, false)), 'ปอกเปลือกวางลงในวงกลมทีละชิ้น', 1), pcsdB(pcsdIn(pcsdPeelSvg(16, 1, false)), 'เปลือกทั้งลูกเต็มพอดี <b>4 วง</b>', 1),
      pcsdB(pcsdIn(pcsdPeelSvg(16, 1, false)) + '' + pcsdT(260, 29, 'พื้นที่ผิว = 4πr²', H6C.p), 'พื้นที่ผิวทรงกลม = 4 เท่าของวงกลมรัศมีเท่ากัน', 1)], 'พื้นที่ผิวทรงกลม = 4πr²', { W: 520, H: 290 }),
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
      const A = [616, 308, 462][i], t = ['4πr²', '2πr²', '2πr² + πr² = 3πr²'][i]; return { s: pcsdAt(0, 0, pcsSph({ W: 200, H: 200, half: i > 0 })) + pcsdT(300, 80, t, H6C.b, 'r4d-sm') + pcsdT(300, 135, `${A} ตร.ซม.`, H6C.p, 'r4d-big'), H: 200, note: [nxRows([{ k: 'ผิวทรงกลมทั้งลูก 4πr²', v: '616 ตร.ซม.', hi: 1 }], ''), nxRows([{ k: 'ผิวโค้งครึ่งลูก 2πr²', v: '308 ตร.ซม.', hi: 1 }], 'โดมมีแค่ผิวโค้ง'), nxRows([{ k: 'ผิวโค้งครึ่งลูก', v: '308' }, { op: '+', k: 'หน้าตัดวงกลม πr²', v: '154' }, { k: 'รวม', v: '462 ตร.ซม.', tot: 1 }], 'ครึ่งทรงกลมตันมีหน้าตัดวงกลมด้วย', { ops: true })][i] /* v458 */ }; }),
    pgdShow('ทาสีหลังคาโดม', { W: 260, H: 210, fig: pcsdAt(20, 0, pcsSph({ W: 220, H: 210, half: 1 })), q: 'หลังคาโดมครึ่งทรงกลมรัศมี 7 ม. ทาสีผิวโค้งด้านนอก ตารางเมตรละ 50 บาท เป็นเงินเท่าใด (π ≈ 22/7)',
      steps: [{ w: 'ผิวโค้ง = 2πr² = 2 × 22/7 × 49', n: 'ครึ่งหนึ่งของ 4πr²' }, { w: '= 308 ตร.ม.', n: '' }, { w: 'ค่าสี = 308 × 50 = 15,400 บาท', n: '', ans: 1 }], fin: 'โดม = ครึ่งหนึ่งของผิวทรงกลม', say: 'หนึ่งหมื่นห้าพันสี่ร้อยบาท' }),
    pgdTry(L, 'หาผิวทรงกลม', 6)],

  3916: L => [
    (() => { const O = { box: 'cyl', src: 'sph' }, c1 = '' + pcsdT(133, 33, 'ทรงกระบอก = πr² × 2r = 2πr³', H6C.b, 'r4d-sm'), c2 = '' + pcsdT(389, 33, 'ทรงกลม = ⅔ × 2πr³ = ⁴⁄₃πr³', H6C.p, 'r4d-sm');
      return h6dB('ทรงกลมในทรงกระบอกที่ครอบพอดี', [pcsdB(pcsdPourStill(O, []), 'ทรงกระบอกรัศมี r สูง 2r ครอบทรงกลมรัศมี r ได้พอดี (เส้นประสีชมพู)'), pcsdB(c1, 'ปริมาตรทรงกระบอก = πr² × 2r = 2πr³'),
        { ...pcsdPourBeat(O, [], [0, 2 / 3], 'เทน้ำเต็มทรงกลมลงไป ได้ <b>⅔</b> ของทรงกระบอก'), ink: c1 + pcsdPourScene({ ...O, slabs: [], grow: [0, 2 / 3], css: true }) },
        pcsdB(c2, 'ปริมาตรทรงกลม = ⅔ × 2πr³ = ⁴⁄₃πr³')], 'ปริมาตรทรงกลม = ⁴⁄₃πr³', { W: 520, H: 310 }); })(),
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
    h6dB('สูตรของบทนี้', [[pcsdRow(6, 68) + pcsdT(20, 32, 'พีระมิด', '#B07A00', 'r4d-sm', 'start') + pcsdT(250, 32, 'ผิว = ฐาน + ½ × รอบฐาน × l', H6C.ink, 'r4d-sm') + pcsdT(250, 58, 'V = ⅓Bh', H6C.p, 'r4d-sm'), 'พีระมิด: ผิวใช้ l ปริมาตรใช้ h'],
      [pcsdRow(6, 138) + pcsdT(20, 102, 'กรวย', H6C.b, 'r4d-sm', 'start') + pcsdT(250, 102, 'ผิว = πr² + πrl', H6C.ink, 'r4d-sm') + pcsdT(250, 128, 'V = ⅓πr²h', H6C.p, 'r4d-sm'), 'กรวย: ผิวใช้ l ปริมาตรใช้ h'],
      [pcsdRow(6, 208) + pcsdT(20, 172, 'ทรงกลม', '#C2185B', 'r4d-sm', 'start') + pcsdT(250, 172, 'ผิว = 4πr²', H6C.ink, 'r4d-sm') + pcsdT(250, 198, 'V = ⁴⁄₃πr³', H6C.p, 'r4d-sm'), 'ทรงกลม: ใช้รัศมีอย่างเดียว'],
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
