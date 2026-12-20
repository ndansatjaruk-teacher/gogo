/* =========================================================
   ม.2 บทที่ 8 ความเท่ากันทุกประการ — หน้าสอน (v338 · ผู้ใช้ขอ) × prefix cgd · วางท้าย order.txt
   ลงมือเอง (จุดที่เด็กสับสนบ่อย):
   ① cgdTrace  กระดาษลอกลาย: ลากเลื่อน แตะหมุน/พลิก ให้ทับรูปสีฟ้า (มีรอบหนึ่งที่ทับไม่สนิท)
   ② cgdMatch  ดูขีดและส่วนโค้ง แล้วแตะตัวอักษรเติม △ABC ≅ △___ ให้ถูกลำดับ
   ③ cgdBuild  สร้างสามเหลี่ยมตามเงื่อนไข ด.ด.ด. / ด.ม.ด. / ม.ด.ม. ลากจุด A หาให้ครบทุกตำแหน่ง → ได้รูปเดียว (ภาพสะท้อนทับกันสนิท)
   ④ cgdSSA    ด.ด.ม. ลากจุด C บนแขนของมุม → BC ยาวเท่ากันได้ 2 ตำแหน่ง แต่ได้สามเหลี่ยมคนละรูป
   ⑤ cgdProof  เติมเหตุผลทีละบรรทัดของการพิสูจน์
   ใช้ h6dB r4dShow f6dEq q5dChip g5dTry tgScene และ pgdTry pgdWrap pgdHandle pgdShow rjdPick txdBig txdIn txdAt
   ========================================================= */
const cgdT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const cgdN = v => String(Math.round(v * 10) / 10).replace('-', '−');
const cgdAng = (p, v, q) => { const a = Math.atan2(p[1] - v[1], p[0] - v[0]), b = Math.atan2(q[1] - v[1], q[0] - v[0]); let d = Math.abs(a - b) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
/* v504 (ผู้ใช้ขอ): ลงมือเลือกเงื่อนไข ทีละการ์ด มีรูป — สามเหลี่ยมคู่ ทำเครื่องหมายส่วนที่เท่ากันตามข้อมูล (ด้าน = ขีด, มุม = ส่วนโค้ง, คู่ที่ 1/2/3 = 1/2/3 ขีด) แทนการ์ดตัวหนังสือ 6 ใบติดกัน */
const CGD_NM = [['ABC', 'DEF'], ['PQR', 'XYZ'], ['KLM', 'UVW']];
const cgdMarks = t => { const cl = t.split(/,\s*/), all = t.replace(/[^A-Z]/g, ''), nm = CGD_NM.find(([a]) => [...all].some(c => a.includes(c))) || CGD_NM[0], N = nm[0], ticks = {}, arcs = {};
  cl.forEach((c, i) => { const L = c.split('=')[0].trim(); if (L.startsWith('∠')) arcs[N.indexOf(L[1])] = i + 1; else { const a = N.indexOf(L[0]), b = N.indexOf(L[1]); ticks[(b - a + 3) % 3 === 1 ? a : b] = i + 1; } });
  return { L1: [...N], L2: [...nm[1]], ticks, arcs }; };
const cgdLines = C => C.map(([t, k]) => [`<span class="cgd1-ls">${t.split(/,\s*/).map((c, j) => { const an = c.trim().startsWith('∠'); return `<span class="cgd1-c ${an ? 'an' : 'sd'}"><i class="cgd1-mk">${(an ? '⌒' : '|').repeat(j + 1)}</i>${c}</span>`; }).join('')}</span>`, k]);
const cgdPic = cards => i => cgPair({ sh: [0, 1, 3, 2, 0, 1][i % 6], r1: 0, r2: 180, ...cgdMarks(cards[i][0]) });
const cgdDist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cgdSvgPt = (fig, e) => { const s = fig.querySelector('svg'), m = s.getScreenCTM().inverse(), q = s.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; const r = q.matrixTransform(m); return [r.x, r.y]; };

/* ---------- ① กระดาษลอกลาย ---------- */
const CGD_TR = [{ sh: 0, tR: 1, tF: 0, r0: 0, f0: 0 }, { sh: 1, tR: 2, tF: 1, r0: 0, f0: 0 }, { sh: 2, tR: 0, tF: 0, r0: 1, f0: 0, k: .78 }, { sh: 3, tR: 3, tF: 1, r0: 1, f0: 0 }];
/* local shape points (svg px, centred at the centroid): flip x first, then turn rot × 90° (ทวนเข็ม) */
const cgdXf = (sh, rot, flip, cx, cy, k = 1, s = 31) => { const S = CG_SH[sh], c = cgMean(S), t = rot * Math.PI / 2;
  return S.map(p => { let x = p[0] - c[0], y = p[1] - c[1]; if (flip) x = -x; return [cx + (x * Math.cos(t) - y * Math.sin(t)) * s * k, cy - (x * Math.sin(t) + y * Math.cos(t)) * s * k]; }); };
function cgdTrace(rounds = CGD_TR) { const W = 460, H = 300, T0 = [338, 146];
  const wrap = txdBig(pgdWrap()), _t = wrap.classList.add('tx-tabs'), fig = h('div', { class: 'tg-board ia cgd-trace' }), out = fNote2(), row = h('div', { class: 'cy-tabs ia' }), tag = h('div', { class: 'tg-mis' }, ...rounds.map((_, i) => h('span', { class: 'tg-mi', html: `ข้อ ${i + 1}` })));
  let k = 0, st, drag = null, lock = false;
  const R = () => rounds[k], same = () => !(R().k && R().k !== 1);
  const poly = (P, col, fill, op, dash) => `<path d="M${P.map(p => `${a4n(p[0])} ${a4n(p[1])}`).join(' L')} Z" fill="${fill}" fill-opacity="${op}" stroke="${col}" stroke-width="3" stroke-linejoin="round"${dash ? ' stroke-dasharray="7 5"' : ''}/>` + `<circle cx="${a4n(P[0][0])}" cy="${a4n(P[0][1])}" r="7" fill="${col}"/>`;
  const draw = () => { const r = R(), G = cgdXf(r.sh, r.tR, r.tF, ...T0), P = cgdXf(r.sh, st.rot, st.flip, st.x, st.y, r.k || 1);
    fig.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="tg-scene" aria-hidden="true">${poly(G, CGC.a, CGC.af, .9)}${poly(P, CGC.b, CGC.bf, .55, 1)}${cgdT(T0[0], 290, 'รูปต้นแบบ', CGC.a, 'r4d-sm')}</svg>`; };
  const start = () => { const r = R(); st = { x: 116, y: 146, rot: r.r0, flip: r.f0 }; lock = false; draw(); out.innerHTML = same() ? 'ลากรูปสีชมพู (กระดาษลอกลาย) ไปวางบนรูปสีฟ้า แตะ<b>หมุน</b>หรือ<b>พลิก</b>ให้หันตรงกัน — จุดกลมต้องอยู่มุมเดียวกัน' : 'ลองลาก หมุน พลิก ให้ทับรูปสีฟ้า… ถ้าทำอย่างไรก็ทับไม่สนิท แตะ <b>ทับกันไม่สนิท</b>'; };
  const win = msg => { lock = true; tag.children[k].classList.add('ok'); sfx.ok(); out.innerHTML = msg; if (++k === rounds.length) { teachDone(wrap); out.innerHTML += ' — ครบทุกข้อแล้ว'; return; } setTimeout(start, 1500); };
  const check = () => { const r = R(), near = Math.hypot(st.x - T0[0], st.y - T0[1]) < 26, turn = ((st.rot % 4) + 4) % 4 === r.tR && st.flip === r.tF;
    if (near && turn && same()) { st.x = T0[0]; st.y = T0[1]; draw(); win('ทับกันสนิท ✓ รูปทั้งสอง<b>เท่ากันทุกประการ</b> (เลื่อน หมุน หรือพลิกแล้วทับกันได้สนิท)'); return; }
    if (near && turn && !same()) { st.x = T0[0]; st.y = T0[1]; draw(); out.innerHTML = 'หันตรงกันแล้ว แต่รูปสีชมพูเล็กกว่า ทับไม่สนิท — แตะ <b>ทับกันไม่สนิท</b>'; return; }
    if (near && !turn) out.innerHTML = 'วางตรงที่แล้ว แต่ยังหันไม่ตรงกัน ลองแตะ<b>หมุน</b>หรือ<b>พลิก</b> (ดูจุดกลม)'; };
  [['หมุน 90°', () => { st.rot = (st.rot + 1) % 4; }], ['พลิก (กลับด้าน)', () => { st.flip = 1 - st.flip; st.rot = (4 - st.rot) % 4; }]].forEach(([t, f]) => row.append(h('button', { class: 'btn cy-tab', onclick: e => { e.stopPropagation(); if (lock || k >= rounds.length) return; f(); sfx.pop(3); draw(); check(); } }, t)));
  row.append(h('button', { class: 'btn cy-tab cgd-no', onclick: e => { e.stopPropagation(); if (lock || k >= rounds.length) return; if (same()) { sfx.no(); out.innerHTML = 'รูปนี้ทับกันได้สนิท ลองเลื่อน หมุน หรือพลิกอีกครั้ง'; return; } win('ถูกต้อง ✓ รูปร่างเหมือนกันแต่<b>ขนาดต่างกัน</b> จึง<b>ไม่</b>เท่ากันทุกประการ'); } }, 'ทับกันไม่สนิท'));
  fig.addEventListener('pointerdown', e => { if (drag || lock || k >= rounds.length || (e.pointerType === 'mouse' && e.button !== 0)) return; e.preventDefault(); const p = cgdSvgPt(fig, e); drag = { id: e.pointerId, d: [st.x - p[0], st.y - p[1]] }; try { fig.setPointerCapture(e.pointerId); } catch (_) { } });
  fig.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; e.preventDefault(); const p = cgdSvgPt(fig, e); st.x = Math.max(60, Math.min(W - 60, p[0] + drag.d[0])); st.y = Math.max(60, Math.min(H - 60, p[1] + drag.d[1])); draw(); });
  ['pointerup', 'pointercancel'].forEach(t => fig.addEventListener(t, e => { if (!drag || e.pointerId !== drag.id) return; drag = null; check(); }));
  wrap.append(h('div', { class: 'cap', html: 'กระดาษลอกลาย: <b>ลาก</b>รูปสีชมพูไปทับรูปสีฟ้า แตะ<b>หมุน</b>หรือ<b>พลิก</b>เมื่อหันไม่ตรง' }), tag, row, fig, out); start(); return wrap; }

/* ---------- ② จับคู่จุดยอดที่สมนัยกัน ---------- */
const CGD_MA = [{ sh: 0, r2: 180, f2: 0, M: ['E', 'F', 'D'], arcs: 1 }, { sh: 1, r2: 150, f2: 1, M: ['R', 'P', 'Q'], arcs: 1 }, { sh: 3, r2: 240, f2: 1, M: ['Z', 'Y', 'X'], arcs: 0 }];
function cgdMatch(rounds = CGD_MA) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'pnd-minus' }), tag = h('div', { class: 'tg-mis' }, ...rounds.map((_, i) => h('span', { class: 'tg-mi', html: `ข้อ ${i + 1}` }))); let r = 0;
  const play = () => { const R = rounds[r], M = R.M; let n = 0; const fig = h('div', { class: 'tg-board cgd-fig', html: cgPair({ sh: R.sh, r2: R.r2, f2: R.f2, L2: M, ticks: { 0: 1, 1: 2, 2: 3 }, arcs: R.arcs ? { 0: 1, 1: 2, 2: 3 } : {} }) });
    const slots = M.map(() => h('span', { class: 'cgd-slot', html: '?' })), line = h('div', { class: 'pnd-line' }, h('span', { html: '△ABC ≅ △' }), ...slots), chips = h('div', { class: 'pnd-line ia' }), fin = h('div', { class: 'pnd-line pnd-fin cgd-fin' });
    [...M].sort().forEach(c => chips.append(h('button', { class: 'btn pnd-tile', html: c, onclick: e => { e.stopPropagation(); const b = e.currentTarget; if (b.disabled || n >= 3) return;
      if (c !== M[n]) { sfx.no(); out.innerHTML = R.arcs ? `จุด ${'ABC'[n]} มีมุมแบบ ${n + 1} ส่วนโค้ง หาจุดของรูปสีชมพูที่มีมุมแบบเดียวกัน` : `จุด ${'ABC'[n]} อยู่ระหว่างด้าน ${['1 ขีด กับ 3 ขีด', '1 ขีด กับ 2 ขีด', '2 ขีด กับ 3 ขีด'][n]} หาจุดของรูปสีชมพูที่อยู่ระหว่างด้านแบบเดียวกัน`; return; }
      b.disabled = true; b.classList.add('ok'); slots[n].innerHTML = c; slots[n].classList.add('ok'); n++; sfx.pop(n + 2); out.innerHTML = `${'ABC'[n - 1]} ↔ ${c}`;
      if (n === 3) { fin.innerHTML = `AB = ${M[0]}${M[1]}&ensp;BC = ${M[1]}${M[2]}&ensp;CA = ${M[2]}${M[0]}&emsp;∠A = ∠${M[0]}&ensp;∠B = ∠${M[1]}&ensp;∠C = ∠${M[2]}`; tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = 'เขียนถูกลำดับแล้ว ✓ ตัวอักษรตำแหน่งเดียวกันคือจุดที่สมนัยกัน';
        if (++r < rounds.length) setTimeout(play, 2200); else teachDone(wrap); } } })));
    area.replaceChildren(fig, line, chips, fin); out.innerHTML = R.arcs ? 'ขีดเท่ากัน = ด้านยาวเท่ากัน ส่วนโค้งเท่ากัน = มุมเท่ากัน แตะตัวอักษรที่คู่กับ A, B, C ตามลำดับ' : 'รอบนี้มีแต่ขีดบอกด้าน: จุด A อยู่ระหว่างด้าน 1 ขีด กับ 3 ขีด'; };
  wrap.append(h('div', { class: 'cap', html: 'แตะตัวอักษรของรูปสีชมพูที่<b>สมนัย</b>กับ A, B, C ตามลำดับ' }), tag, area, out); play(); return wrap; }

/* ---------- ③ สร้างสามเหลี่ยมตามเงื่อนไข: ลากจุด A (BC ยาว 6 หน่วย) ---------- */
const CGD_U = 46, CGD_B = [96, 220];
const cgdPx = p => [CGD_B[0] + p[0] * CGD_U, CGD_B[1] - p[1] * CGD_U];
const CGD_BUILD = (() => { const r = d => d * Math.PI / 180, aB = 50, aC = 60, ab = 6 * Math.sin(r(aC)) / Math.sin(r(180 - aB - aC)), x3 = (25 - 16 + 36) / 12;
  return {
    sss: { name: 'ด.ด.ด.', cond: 'AB = 5 และ AC = 4 หน่วย', sol: [x3, Math.sqrt(25 - x3 * x3)], ok: m => Math.abs(m.ab - 5) < .05 && Math.abs(m.ac - 4) < .05, ticks: { 0: 1, 1: 3, 2: 2 }, arcs: {},
      guide: () => `<circle cx="${CGD_B[0]}" cy="${CGD_B[1]}" r="${5 * CGD_U}" fill="none" stroke="${CGC.fade}" stroke-width="1.6" stroke-dasharray="5 5"/><circle cx="${CGD_B[0] + 6 * CGD_U}" cy="${CGD_B[1]}" r="${4 * CGD_U}" fill="none" stroke="${CGC.fade}" stroke-width="1.6" stroke-dasharray="5 5"/>` },
    sas: { name: 'ด.ม.ด.', cond: '∠B = 50° และ AB = 4.5 หน่วย', sol: [4.5 * Math.cos(r(50)), 4.5 * Math.sin(r(50))], ok: m => Math.abs(m.b - 50) < .5 && Math.abs(m.ab - 4.5) < .05, ticks: { 0: 1, 1: 2 }, arcs: { 1: 1 },
      guide: () => [1, -1].map(s => { const e = cgdPx([7 * Math.cos(r(50)), s * 7 * Math.sin(r(50))]); return `<path d="M${CGD_B[0]} ${CGD_B[1]} L${a4n(e[0])} ${a4n(e[1])}" stroke="${CGC.fade}" stroke-width="1.6" stroke-dasharray="5 5"/>`; }).join('') + `<circle cx="${CGD_B[0]}" cy="${CGD_B[1]}" r="${4.5 * CGD_U}" fill="none" stroke="${CGC.fade}" stroke-width="1.6" stroke-dasharray="5 5"/>` },
    asa: { name: 'ม.ด.ม.', cond: '∠B = 50° และ ∠C = 60°', sol: [ab * Math.cos(r(aB)), ab * Math.sin(r(aB))], ok: m => Math.abs(m.b - 50) < .5 && Math.abs(m.c - 60) < .5, ticks: { 1: 1 }, arcs: { 1: 1, 2: 2 },
      guide: () => [1, -1].map(s => { const e1 = cgdPx([7 * Math.cos(r(50)), s * 7 * Math.sin(r(50))]), e2 = cgdPx([6 - 6.5 * Math.cos(r(60)), s * 6.5 * Math.sin(r(60))]), C = cgdPx([6, 0]); return `<path d="M${CGD_B[0]} ${CGD_B[1]} L${a4n(e1[0])} ${a4n(e1[1])} M${C[0]} ${C[1]} L${a4n(e2[0])} ${a4n(e2[1])}" stroke="${CGC.fade}" stroke-width="1.6" stroke-dasharray="5 5"/>`; }).join('') } }; })();
function cgdBuild(kind) { const K = CGD_BUILD[kind], W = 440, H = 440, B = CGD_B, C = cgdPx([6, 0]);
  const meas = A => { const a = cgdPx(A); return { ab: cgdDist(A, [0, 0]), ac: cgdDist(A, [6, 0]), b: cgdAng(a, B, C), c: cgdAng(a, C, B) }; };
  const tri = (A, col, fill, op, lab) => { const a = cgdPx(A); return cgDraw([{ P: [a, B, C], N: lab ? ['A', 'B', 'C'] : [], col, fill, op, ticks: K.ticks, arcs: K.arcs, nl: { 0: [-1.7, A[1] > 0 ? -1.1 : 1.1], 1: [-1, .3], 2: [1, .3] } }], { W, H }).replace(/^<svg[^>]*>|<\/svg>$/g, ''); };
  return txdBig(tgScene({ W, H, st: { a: [2, 2.6], f: 0 }, cap: `ลาก<b>จุดสีส้ม A</b> ให้ได้สามเหลี่ยมที่ BC = 6 หน่วย และ <b>${K.cond}</b> `,
    svg: st => { let s = K.guide(); if (st.f === 3) s += tri([K.sol[0], -K.sol[1]], CGC.b, CGC.bf, .35, 0); s += tri(st.a, CGC.a, CGC.af, .7, 1); const a = cgdPx(st.a); return s + pgdHandle(a[0], a[1]); },
    drag: (p, st) => { let A = [(Math.max(30, Math.min(W - 30, p[0])) - B[0]) / CGD_U, (B[1] - Math.max(24, Math.min(H - 24, p[1]))) / CGD_U]; let f = st.f;
      [1, -1].forEach((sg, i) => { const S = [K.sol[0], sg * K.sol[1]]; if (cgdDist(A, S) < .32) { A = S; f |= 1 << i; } }); if (Math.abs(A[1]) < .3) return null; return { a: A, f }; },
    info: st => { const m = meas(st.a), g = (t, ok) => ok ? `<b style="color:#1B8862">${t} ✓</b>` : t;
      const v = `AB = ${cgdN(m.ab)}&ensp;AC = ${cgdN(m.ac)}&ensp;∠B = ${Math.round(m.b)}°&ensp;∠C = ${Math.round(m.c)}°`; return st.f === 3 ? `${v}&emsp;ได้ 2 ตำแหน่ง แต่เป็น<b>ภาพสะท้อน</b>กัน ทับกันสนิท → เงื่อนไข ${K.name} ได้สามเหลี่ยมแบบเดียว` : `${v}&emsp;${g(K.ok(m) ? 'ได้ตามเงื่อนไข' : 'ยังไม่ได้ตามเงื่อนไข', K.ok(m))}`; },
    missions: [[`วาง A ให้ ${K.cond}`, st => st.f > 0], ['หาตำแหน่งอื่นของ A ที่ได้ตามเงื่อนไขเหมือนกัน', st => st.f === 3]] })); }

/* ---------- ④ ด.ด.ม. ไม่พอ: ลากจุด C บนแขนของมุม A ---------- */
function cgdSSA() { const W = 460, H = 330, U = 28, A = [50, 290], t = 40 * Math.PI / 180, B = [A[0] + 8 * U * Math.cos(t), A[1] - 8 * U * Math.sin(t)], R = 6 * U, d = Math.sqrt(R * R - (A[1] - B[1]) ** 2), X = [B[0] - d, B[0] + d];
  const tri = (cx, col, fill, op, lab, mk = 1) => cgDraw([{ P: [A, B, [cx, A[1]]], N: lab ? ['A', 'B', 'C'] : [], col, fill, op, ticks: mk ? { 0: 1, 1: 2 } : {}, arcs: mk ? { 0: 1 } : {}, nl: { 0: [-1, .3] } }], { W, H }).replace(/^<svg[^>]*>|<\/svg>$/g, '');
  return txdBig(tgScene({ W, H, st: { c: 400, f: 0 }, cap: '<b>AB = 8, ∠A = 40°, BC = 6</b> — ลาก<b>จุดสีส้ม C</b>',
    svg: st => { let s = `<path d="M${A[0]} ${A[1]} H${W - 10}" stroke="${CGC.ink}" stroke-width="2"/><circle cx="${a4n(B[0])}" cy="${a4n(B[1])}" r="${R}" fill="none" stroke="${CGC.fade}" stroke-width="1.6" stroke-dasharray="5 5"/>`;
      if (st.f === 3) s += tri(X[1], CGC.b, CGC.bf, .25, 0, 0) + tri(X[0], CGC.a, CGC.af, .55, 0, 0) + cgdT(X[0], A[1] + 30, 'C₁', CGC.a) + cgdT(X[1], A[1] + 30, 'C₂', CGC.b) + cgdT(a4n(B[0]), a4n(B[1] - 18), 'B', CGC.ink) + cgdT(A[0] - 14, A[1] + 6, 'A', CGC.ink, 'r4d-tx', 'end');
      else s += tri(st.c, CGC.a, CGC.af, .7, 1); return s + pgdHandle(st.c, A[1]); },
    drag: (p, st) => { let c = Math.max(A[0] + 30, Math.min(W - 16, p[0])), f = st.f; X.forEach((x, i) => { if (Math.abs(c - x) < 12) { c = x; f |= 1 << i; } }); return { c, f }; },
    info: st => { const bc = cgdDist(B, [st.c, A[1]]) / U, ac = (st.c - A[0]) / U;
      return st.f === 3 ? `C₁: AC ≈ ${cgdN((X[0] - A[0]) / U)}&ensp;C₂: AC ≈ ${cgdN((X[1] - A[0]) / U)}&emsp;BC = 6 ทั้งสองแบบ แต่ได้สามเหลี่ยม<b>คนละรูป</b> → ด.ด.ม. ยืนยันไม่ได้` : `AB = 8&ensp;∠A = 40°&ensp;BC = ${cgdN(bc)}&ensp;AC = ${cgdN(ac)}${Math.abs(bc - 6) < .05 ? '&emsp;<b style="color:#1B8862">BC = 6 ✓</b>' : ''}`; },
    missions: [['เลื่อน C ให้ BC = 6 หน่วย', st => st.f > 0], ['หาอีกตำแหน่งของ C ที่ BC = 6 หน่วย', st => st.f === 3]] })); }

/* ---------- ⑤ เติมเหตุผลในการพิสูจน์ ---------- */
const CGD_RS = ['กำหนดให้', 'ด้านร่วม', 'มุมตรงข้าม', 'ด.ม.ด.', 'ม.ด.ม.', 'ด.ด.ด.', 'ส่วนที่สมนัยกัน'];
const CGD_PF = {
  bow: { fig: () => cgBow({ t1: { 0: 1, 2: 2 }, t2: { 0: 1, 2: 2 } }), given: 'AO = BO และ CO = DO', goal: 'AC = BD', rows: [['AO = BO', 0], ['∠AOC = ∠BOD', 2], ['CO = DO', 0], ['△AOC ≅ △BOD', 3], ['AC = BD', 6]] },
  kite: { fig: () => cgKite({ t1: { 0: 1, 1: 2 }, t2: { 0: 1, 1: 2 } }), given: 'AB = AD และ CB = CD', goal: '∠BAC = ∠DAC', rows: [['AB = AD', 0], ['CB = CD', 0], ['AC = AC', 1], ['△ABC ≅ △ADC', 5], ['∠BAC = ∠DAC', 6]] },
  iso: { fig: () => cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 0: 1 }, a2: { 0: 1 } }), given: 'AB = AC และ ∠BAD = ∠CAD', goal: 'BD = CD', rows: [['AB = AC', 0], ['∠BAD = ∠CAD', 0], ['AD = AD', 1], ['△ABD ≅ △ACD', 3], ['BD = CD', 6]] },
  bowA: { fig: () => cgBow({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 1: 1 }, a2: { 1: 1 } }), given: 'AO = BO และ ∠OAC = ∠OBD', goal: 'CO = DO', rows: [['∠OAC = ∠OBD', 0], ['AO = BO', 0], ['∠AOC = ∠BOD', 2], ['△AOC ≅ △BOD', 4], ['CO = DO', 6]] } };
const CGD_WHY = ['โจทย์บอกมาแล้ว', 'ด้านนี้เป็นของทั้งสองรูป', 'เกิดจากเส้นตรงสองเส้นตัดกัน', 'ด้าน มุมที่อยู่ระหว่าง ด้าน', 'มุม ด้านที่อยู่ระหว่าง มุม', 'ด้านเท่ากันครบสามคู่', 'พิสูจน์ได้ว่าเท่ากันทุกประการแล้ว ส่วนที่สมนัยกันจึงเท่ากัน'];
function cgdProof(keys) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'cgd-pf' }), tag = h('div', { class: 'tg-mis' }, ...keys.map((_, i) => h('span', { class: 'tg-mi', html: `บทพิสูจน์ ${i + 1}` }))); let r = 0;
  const play = () => { const P = CGD_PF[keys[r]]; let n = 0; const tb = h('table', { class: 'cgd-tb' }), chips = h('div', { class: 'cgd-rs ia' });
    tb.append(h('tr', null, h('th', null, 'ข้อความ'), h('th', null, 'เหตุผล'))); const cells = P.rows.map(([s]) => { const td = h('td', { class: 'cgd-why', html: '?' }); tb.append(h('tr', null, h('td', { html: s }), td)); return td; });
    const mark = () => cells.forEach((c, i) => c.classList.toggle('cur', i === n));
    CGD_RS.forEach((t, j) => chips.append(h('button', { class: 'btn pnd-tile cgd-r', html: t, onclick: e => { e.stopPropagation(); if (n >= P.rows.length) return; const [s, k] = P.rows[n];
      if (j !== k) { sfx.no(); out.innerHTML = n === 3 ? 'ดูสามบรรทัดบนว่าเป็น ด้าน หรือ มุม และเรียงกันอย่างไร' : n === 4 ? 'บรรทัดสุดท้ายมาจากรูปที่เท่ากันทุกประการแล้ว' : `${s} — มาจากโจทย์ จากรูป หรือจากมุมที่ตัดกัน?`; return; }
      cells[n].innerHTML = t; cells[n].classList.add('ok'); out.innerHTML = `${s}: ${CGD_WHY[k]}`; n++; sfx.pop(n + 2); mark();
      if (n === P.rows.length) { tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = `พิสูจน์ได้ว่า <b>${P.goal}</b> ✓`; if (++r < keys.length) setTimeout(play, 2000); else teachDone(wrap); } } })));
    area.replaceChildren(h('div', { class: 'cgd-pl' }, h('div', { class: 'tg-board cgd-fig', html: P.fig() }), h('div', { class: 'cgd-gv', html: `<b>กำหนดให้</b> ${P.given}<br><b>ต้องการพิสูจน์</b> ${P.goal}` })), h('div', { class: 'cgd-pr' }, tb, chips)); mark(); out.innerHTML = 'แตะเหตุผลของบรรทัดที่มีกรอบสีเหลือง ทีละบรรทัด'; };
  wrap.append(h('div', { class: 'cap', html: 'เติมเหตุผลให้ทุกบรรทัดของการพิสูจน์' }), tag, area, out); play(); return wrap; }

/* ---------- รูปประกอบบนกระดาน ---------- */
const cgdRiver = (o = {}) => { const A = [100, 34], B = [100, 160], C = [220, 160], D = [340, 160], E = [340, 286];
  let s = `<rect x="0" y="52" width="440" height="84" fill="#CFE8F7"/><path d="M0 52 H440 M0 136 H440" stroke="#7FB6DA" stroke-width="2"/>` + cgdT(400, 100, 'แม่น้ำ', '#3D86B8', 'r4d-sm');
  s += `<path d="M${A} L${B} L${C} Z" fill="${CGC.af}" fill-opacity=".7" stroke="${CGC.a}" stroke-width="2.6"/><path d="M${E} L${D} L${C} Z" fill="${CGC.bf}" fill-opacity=".7" stroke="${CGC.b}" stroke-width="2.6"/>`;
  s += cgArc(A, B, C, 'r') + cgArc(E, D, C, 'r') + cgTicks(B, C, 1) + cgTicks(C, D, 1) + cgArc(A, C, B, 1) + cgArc(E, C, D, 1);
  s += [[A, 'A', 0, -6], [B, 'B', -16, 8], [C, 'C', 0, 26], [D, 'D', 16, -8], [E, 'E', 16, 8]].map(([p, t, dx, dy]) => cgT(p[0] + dx, p[1] + dy, t, CGC.ink)).join('');
  if (o.q) s += cgT(80, 104, '?', CGC.mk, 'cg-lb', 'end'); if (o.de) s += cgT(328, 236, o.de, CGC.ink, 'cg-sv', 'end'); return s; };
const cgdP = o => txdIn(cgPair(o));

/* =========================================================
   หน้าสอนของแต่ละด่าน
   ========================================================= */
const CGD_TEACH = {
  8801: L => [
    h6dB('ทับกันได้สนิท', [[cgdP({ sh: 0, r2: 180, L1: [], L2: [] }), 'สามเหลี่ยมสองรูป รูปหนึ่งหันกลับหัว'], [cgdT(210, 236, 'หมุนรูปสีชมพูครึ่งรอบ แล้วเลื่อนไปทับรูปสีฟ้า', H6C.p), 'ถ้าเลื่อน หมุน หรือพลิกแล้วทับกันได้สนิททุกส่วน'], [cgdT(210, 268, 'รูปทั้งสองเท่ากันทุกประการ', H6C.g, 'r4d-big'), 'ขนาดเท่ากัน รูปร่างเหมือนกัน หันไปทางไหนก็ได้']], 'เท่ากันทุกประการ = ทับกันได้สนิท', { W: 440, H: 284 }),
    h6dOld('กระดาษลอกลาย', el => el.append(cgdTrace())),
    h6dB('พื้นที่เท่ากันยังไม่พอ', [[`<rect x="30" y="60" width="160" height="40" fill="${CGC.af}" stroke="${CGC.a}" stroke-width="2.6"/>` + cgdT(110, 50, '8', CGC.ink) + cgdT(20, 86, '2', CGC.ink, 'r4d-tx', 'end'), 'สี่เหลี่ยม 2 × 8 พื้นที่ 16'], [`<rect x="260" y="30" width="80" height="80" fill="${CGC.bf}" stroke="${CGC.b}" stroke-width="2.6"/>` + cgdT(300, 22, '4', CGC.ink) + cgdT(250, 76, '4', CGC.ink, 'r4d-tx', 'end'), 'สี่เหลี่ยม 4 × 4 พื้นที่ 16 เท่ากัน'],
      [cgdT(210, 160, 'แต่ทับกันไม่สนิท → ไม่เท่ากันทุกประการ', H6C.p), 'พื้นที่เท่ากัน หรือยาวรอบรูปเท่ากัน ยังไม่พอ'], [cgdT(210, 200, 'เท่ากันทุกประการแล้ว พื้นที่และยาวรอบรูปเท่ากันเสมอ', H6C.g), 'แต่กลับข้อความไม่ได้']], 'ทับกันสนิท → พื้นที่เท่ากัน (กลับไม่ได้)', { W: 420, H: 216 }),
    pgdTry(L, 'รู้จักความเท่ากันทุกประการ', 3)],

  8802: L => [
    h6dB('เส้น มุม วงกลม', [[`<path d="M30 50 H170 M30 90 H170" stroke="${CGC.a}" stroke-width="3"/>` + cgTicks([30, 50], [170, 50], 1) + cgTicks([30, 90], [170, 90], 1) + cgdT(100, 124, 'AB ≅ CD', CGC.a), 'ส่วนของเส้นตรงยาวเท่ากัน → AB ≅ CD'], [`<path d="M250 110 L370 110 M250 110 L327 18" stroke="${CGC.b}" stroke-width="3"/>` + cgArc([370, 110], [250, 110], [327, 18], 1) + cgdT(310, 140, 'มุมขนาดเท่ากัน', CGC.b), 'มุมขนาดเท่ากันเท่ากันทุกประการ (ความยาวของแขนไม่เกี่ยว)'],
      [`<circle cx="120" cy="210" r="40" fill="${CGC.af}" stroke="${CGC.a}" stroke-width="2.6"/><circle cx="300" cy="210" r="40" fill="${CGC.bf}" stroke="${CGC.b}" stroke-width="2.6"/><path d="M120 210 h40 M300 210 h40" stroke="${CGC.ink}" stroke-width="2"/>` + cgdT(140, 202, 'r', CGC.ink, 'r4d-sm') + cgdT(320, 202, 'r', CGC.ink, 'r4d-sm'), 'วงกลมรัศมีเท่ากันเท่ากันทุกประการ']], 'ยาวเท่ากัน มุมเท่ากัน รัศมีเท่ากัน', { W: 420, H: 260 }),
    q5dChip('แขนยาวขึ้น มุมเปลี่ยนไหม', 'แตะเลือกความยาวของแขนมุม (ลองให้ครบ 3 แบบ)', [60, 110, 160], v => `แขนยาว ${v / 20} ซม.`, v => { const V = [60, 170], a = 50 * Math.PI / 180; if (v == null) return { s: cgdT(200, 100, 'แตะความยาวด้านล่าง', '#8E86B0'), H: 200 }; const P = [V[0] + v * 1.4, V[1]], Q = [V[0] + v * 1.4 * Math.cos(a), V[1] - v * 1.4 * Math.sin(a)];
      return { s: `<path d="M${Q} L${V} L${P}" fill="none" stroke="${CGC.a}" stroke-width="3"/>` + cgArc(P, V, Q, 1) + cgdT(V[0] + 52, V[1] - 14, '50°', CGC.ang, 'r4d-sm', 'start'), H: 200, note: nxRows([{ k: 'แขนยาว', v: `${v / 20} ซม.` }, { k: 'ขนาดมุม', v: '50°', hi: 1 }], ['มุมยังเท่าเดิม', 'ขนาดของมุมไม่ขึ้นกับความยาวแขน']) /* v458 */ }; }),
    f6dEq('จุดกึ่งกลาง', [{ e: 'M เป็นจุดกึ่งกลางของ AB ยาว 14 ซม.' }, { e: 'AM ≅ MB', w: 'จุดกึ่งกลางแบ่งเท่ากัน', n: '' }, { e: 'AM = 14 ÷ 2', w: '', n: '' }, { e: '= *7 ซม.', w: '', n: '', ans: 1 }], { q: 'หาความยาว AM', fin: 'AM ≅ MB จึงยาวครึ่งหนึ่งของ AB', say: 'เจ็ดเซนติเมตร' }),
    pgdTry(L, 'เส้น มุม วงกลม', 3)],

  8803: L => [
    h6dB('ความสมนัย', [[cgdP({ sh: 0, r2: 180, L2: ['D', 'E', 'F'], ticks: { 0: 1, 1: 2, 2: 3 }, arcs: { 0: 1, 1: 2, 2: 3 } }), 'ขีดเท่ากัน = ด้านยาวเท่ากัน ส่วนโค้งเท่ากัน = มุมเท่ากัน'], [cgdT(210, 262, 'A ↔ D   B ↔ E   C ↔ F', H6C.p, 'r4d-big'), 'จุดที่คู่กันเรียกว่า<b>จุดที่สมนัยกัน</b>'],
      [cgdT(210, 300, '△ABC ≅ △DEF', H6C.g, 'r4d-big'), 'เขียนตัวอักษรตามลำดับที่สมนัยกัน: ตัวแรกคู่ตัวแรก']], 'ลำดับตัวอักษรบอกคู่ที่สมนัยกัน', { W: 440, H: 316 }),
    h6dOld('จับคู่จุดที่สมนัยกัน', el => el.append(cgdMatch())),
    pgdShow('อ่านความสมนัย', { W: 360, H: 90, fig: cgdT(180, 56, '△PQR ≅ △XZY', H6C.ink, 'r4d-big'), q: 'ด้าน QR สมนัยกับด้านใด และ ∠R สมนัยกับมุมใด',
      steps: [{ w: 'P ↔ X, Q ↔ Z, R ↔ Y', n: 'จับคู่ตามตำแหน่ง' }, { w: 'QR ↔ ZY', n: 'ตัวที่ 2 กับตัวที่ 3', ans: 1 }, { w: '∠R ↔ ∠Y', n: 'ตัวที่ 3', ans: 1 }], fin: 'ดูตำแหน่งของตัวอักษร ไม่ใช่ลำดับในพยัญชนะ', say: 'คิวอาร์คู่กับแซดวาย มุมอาร์คู่กับมุมวาย' }),
    pgdTry(L, 'ความสมนัย', 4)],

  8804: L => [
    h6dB('รูปหลายเหลี่ยมที่เท่ากันทุกประการ', [[txdIn(cgQuadFig({ s1: { 0: 4, 1: 8, 2: 3, 3: 8 }, s2: { 0: 4, 1: 8, 2: 3, 3: 8 } })), 'ABCD ≅ PQRS (หมุนครึ่งรอบ)'], [cgdT(220, 262, 'AB ↔ PQ   BC ↔ QR   CD ↔ RS   DA ↔ SP', H6C.p), 'ด้านที่สมนัยกันยาวเท่ากันทุกคู่'],
      [cgdT(220, 298, '∠A = ∠P   ∠B = ∠Q   ∠C = ∠R   ∠D = ∠S', H6C.g), 'มุมที่สมนัยกันเท่ากันทุกคู่']], 'ด้านและมุมที่สมนัยกันเท่ากันทุกคู่', { W: 440, H: 312 }),
    pgdShow('หามุมที่ไม่ทราบ', { W: 360, H: 100, fig: cgdT(180, 40, 'ABCD ≅ PQRS', H6C.ink, 'r4d-big') + cgdT(180, 80, '∠A = 75°, ∠B = 90°, ∠S = 80°', H6C.b), q: 'หาขนาดของ ∠R',
      steps: [{ w: '∠D = ∠S = 80°', n: 'มุมที่สมนัยกัน' }, { w: '∠C = 360° − 75° − 90° − 80°', n: 'มุมภายในสี่เหลี่ยมรวม 360°' }, { w: '∠C = 115°', n: '' }, { w: '∠R = ∠C = 115°', n: '', ans: 1 }], fin: 'หามุมในรูปเดียว แล้วส่งต่อไปยังมุมที่สมนัยกัน', say: 'มุมอาร์ร้อยสิบห้าองศา' }),
    pgdTry(L, 'รูปหลายเหลี่ยม', 4)],

  8805: L => [
    h6dB('สมบัติ 3 ข้อ', [[cgdT(210, 46, 'สะท้อน: A ≅ A', H6C.b, 'r4d-big'), 'ทุกรูปเท่ากันทุกประการกับตัวเอง'], [cgdT(210, 100, 'สมมาตร: A ≅ B → B ≅ A', H6C.p, 'r4d-big'), 'สลับข้างได้'], [cgdT(210, 154, 'ถ่ายทอด: A ≅ B, B ≅ C → A ≅ C', H6C.g, 'r4d-big'), 'ส่งต่อผ่านรูปตรงกลาง']], 'สะท้อน สมมาตร ถ่ายทอด', { W: 420, H: 176 }),
    h6dOld('แตะเลือกสมบัติ', el => el.append(rjdPick('แต่ละข้อใช้สมบัติใด', [['△ABC ≅ △ABC', 0], ['AB ≅ CD จึงได้ CD ≅ AB', 1], ['△P ≅ △Q และ △Q ≅ △R จึงได้ △P ≅ △R', 2], ['∠X ≅ ∠X', 0], ['วงกลม O ≅ วงกลม P จึงได้วงกลม P ≅ วงกลม O', 1], ['รูป 1 ≅ รูป 2 ≅ รูป 3 จึงได้รูป 1 ≅ รูป 3', 2]], ['สะท้อน', 'สมมาตร', 'ถ่ายทอด'],
      i => ['รูปเดียวกันกับตัวเอง', 'สลับข้าง', 'ส่งต่อผ่าน △Q', 'มุมเดียวกันกับตัวเอง', 'สลับข้าง', 'ส่งต่อผ่านรูป 2'][i]))),
    pgdTry(L, 'สมบัติ', 4)],

  8806: L => [
    h6dB('สามเหลี่ยมมี 6 ส่วน', [[cgdP({ sh: 0, r2: 180, L2: ['D', 'E', 'F'], ticks: { 0: 1, 1: 2, 2: 3 }, arcs: { 0: 1, 1: 2, 2: 3 } }), 'ด้าน 3 คู่ และมุม 3 คู่ รวม 6 คู่'], [cgdT(210, 262, 'ไม่ต้องตรวจครบ 6 คู่ ใช้แค่ 3 คู่ที่เลือกให้ถูกแบบ', H6C.p), 'แบบที่ใช้ได้: ด.ม.ด. ม.ด.ม. ด.ด.ด. ม.ม.ด. ฉ.ด.ด.'], [cgdT(210, 298, 'ม.ม.ม. และ ด.ด.ม. ใช้ไม่ได้', H6C.o, 'r4d-big'), 'มาลองดูว่าทำไม']], '3 คู่ ถ้าเลือกให้ถูกแบบ', { W: 440, H: 314 }),
    q5dChip('ม.ม.ม. ไม่พอ', 'แตะเลือกขนาดของรูปสีชมพู (มุมเท่ารูปสีฟ้าทุกมุม) ลองให้ครบ 3 แบบ', [.55, .8, 1], v => v === 1 ? 'ขนาดเท่ากัน' : `ย่อ ${Math.round(v * 100)}%`, v => v == null ? { s: cgdT(200, 100, 'แตะเลือกขนาดด้านล่าง', '#8E86B0'), H: 200 } : { s: txdAt(-10, -12, cgPair({ sh: 0, r2: 0, k2: v, L1: [], L2: [], arcs: { 0: 1, 1: 2, 2: 3 } }), 1), H: 230,
      note: v === 1 ? 'มุมเท่ากันและขนาดเท่ากัน รูปนี้ทับกันสนิท' : 'มุมเท่ากันทุกคู่ แต่รูปเล็กกว่า <b>ไม่</b>เท่ากันทุกประการ → ม.ม.ม. ใช้ไม่ได้' }),
    h6dOld('ด.ด.ม. ไม่พอ', el => el.append(cgdSSA())),
    pgdTry(L, 'ต้องรู้อะไรบ้าง', 4)],

  8807: L => [
    h6dB('ด้าน–มุม–ด้าน', [[cgdP({ sh: 1, r2: 200, f2: 1, ticks: { 0: 1, 2: 2 }, arcs: { 0: 1 } }), 'AB = DE, ∠A = ∠D, AC = DF'], [cgdT(210, 262, '∠A อยู่ระหว่างด้าน AB กับ AC', H6C.p), 'มุมต้องอยู่<b>ระหว่าง</b>ด้านสองด้านที่เท่ากัน'], [cgdT(210, 298, '△ABC ≅ △DEF (ด.ม.ด.)', H6C.g, 'r4d-big'), 'จึงเท่ากันทุกประการ']], 'ด้าน มุมที่อยู่ระหว่าง ด้าน', { W: 440, H: 314 }),
    h6dOld('สร้างสามเหลี่ยมแบบ ด.ม.ด.', el => el.append(cgdBuild('sas'))),
    pgdShow('มุมตรงข้ามช่วยได้', { W: 400, H: 258, fig: txdIn(cgBow({ t1: { 0: 1, 2: 2 }, t2: { 0: 1, 2: 2 } })), q: 'AB กับ CD ตัดกันที่ O โดย AO = BO และ CO = DO △AOC ≅ △BOD หรือไม่',
      steps: [{ w: 'AO = BO', n: 'กำหนดให้' }, { w: '∠AOC = ∠BOD', n: 'มุมตรงข้าม' }, { w: 'CO = DO', n: 'กำหนดให้' }, { w: '△AOC ≅ △BOD (ด.ม.ด.)', n: '', ans: 1 }], fin: 'มุมตรงข้ามเท่ากันเสมอ ใช้เป็นมุมที่อยู่ระหว่างด้านได้', say: 'เท่ากันทุกประการแบบด้านมุมด้าน' }),
    pgdTry(L, 'ด.ม.ด.', 4)],

  8808: L => [
    h6dB('มุม–ด้าน–มุม', [[cgdP({ sh: 1, r2: 200, f2: 1, ticks: { 0: 1 }, arcs: { 0: 1, 1: 2 } }), '∠A = ∠D, AB = DE, ∠B = ∠E'], [cgdT(210, 262, 'AB อยู่ระหว่าง ∠A กับ ∠B', H6C.p), 'ด้านต้องอยู่<b>ระหว่าง</b>มุมสองมุมที่เท่ากัน'], [cgdT(210, 298, '△ABC ≅ △DEF (ม.ด.ม.)', H6C.g, 'r4d-big'), 'จึงเท่ากันทุกประการ']], 'มุม ด้านที่อยู่ระหว่าง มุม', { W: 440, H: 314 }),
    h6dOld('สร้างสามเหลี่ยมแบบ ม.ด.ม.', el => el.append(cgdBuild('asa'))),
    pgdShow('ด้านร่วม', { W: 400, H: 262, fig: txdIn(cgKite({ a1: { 0: 1, 2: 2 }, a2: { 0: 1, 2: 2 } })), q: '∠BAC = ∠DAC และ ∠BCA = ∠DCA △ABC ≅ △ADC หรือไม่',
      steps: [{ w: '∠BAC = ∠DAC', n: 'กำหนดให้' }, { w: 'AC = AC', n: 'ด้านร่วม' }, { w: '∠BCA = ∠DCA', n: 'กำหนดให้' }, { w: '△ABC ≅ △ADC (ม.ด.ม.)', n: '', ans: 1 }], fin: 'ด้านร่วมยาวเท่ากับตัวเอง นับเป็นหนึ่งคู่ได้', say: 'เท่ากันทุกประการแบบมุมด้านมุม' }),
    pgdTry(L, 'ม.ด.ม.', 4)],

  8809: L => [
    h6dB('ด้าน–ด้าน–ด้าน', [[cgdP({ sh: 2, r2: 160, ticks: { 0: 1, 1: 2, 2: 3 } }), 'AB = DE, BC = EF, CA = FD'], [cgdT(210, 262, 'ด้านเท่ากันครบสามคู่', H6C.p), 'ไม่ต้องรู้มุมเลย'], [cgdT(210, 298, '△ABC ≅ △DEF (ด.ด.ด.)', H6C.g, 'r4d-big'), 'จึงเท่ากันทุกประการ']], 'ด้านเท่ากันสามคู่', { W: 440, H: 314 }),
    h6dOld('สร้างสามเหลี่ยมแบบ ด.ด.ด.', el => el.append(cgdBuild('sss'))),
    h6dB('ทำไมโครงหลังคาเป็นสามเหลี่ยม', [[`<path d="M30 180 L140 60 L250 180 Z" fill="none" stroke="#9C6B3C" stroke-width="7" stroke-linejoin="round"/>` + cgdT(140, 214, 'ไม้ 3 ท่อนต่อกันได้รูปเดียว', H6C.g), 'รู้ความยาวสามด้าน รูปสามเหลี่ยมเปลี่ยนรูปไม่ได้ (ด.ด.ด.)'], [`<path d="M300 180 L350 80 L470 80 L420 180 Z" fill="none" stroke="#9C6B3C" stroke-width="7" stroke-linejoin="round"/><path d="M300 180 L300 80 L420 80 L420 180" fill="none" stroke="#C9BFE6" stroke-width="3" stroke-dasharray="6 5"/>` + cgdT(390, 214, 'สี่เหลี่ยมโยกบิดได้', H6C.p), 'ด้านเท่าเดิม แต่มุมเปลี่ยนได้']], 'สามเหลี่ยมแข็งแรงเพราะ ด.ด.ด.', { W: 520, H: 230 }),
    pgdTry(L, 'ด.ด.ด.', 4)],

  8810: L => [
    h6dB('มุม–มุม–ด้าน', [[cgdP({ sh: 1, r2: 200, f2: 1, ticks: { 1: 1 }, arcs: { 0: 1, 1: 2 } }), '∠A = ∠D, ∠B = ∠E, BC = EF'], [cgdT(210, 262, 'BC ไม่อยู่ระหว่าง ∠A กับ ∠B', H6C.p), 'แต่มุมคู่ที่สามเท่ากันด้วย (รวม 180°)'], [cgdT(210, 298, '∠C = ∠F → เป็น ม.ด.ม. ได้', H6C.g, 'r4d-big'), 'ด้าน BC อยู่ระหว่าง ∠B กับ ∠C']], 'มุมสองคู่ + ด้านที่สมนัยกันหนึ่งคู่', { W: 440, H: 314 }),
    pgdShow('ม.ม.ด. กลายเป็น ม.ด.ม.', { W: 360, H: 100, fig: cgdT(180, 40, '∠A = ∠D = 70°, ∠B = ∠E = 45°', H6C.b) + cgdT(180, 80, 'BC = EF = 6', H6C.ink), q: '△ABC ≅ △DEF หรือไม่',
      steps: [{ w: '∠C = 180° − 70° − 45° = 65°', n: 'มุมภายในรวม 180°' }, { w: '∠F = 180° − 70° − 45° = 65°', n: '' }, { w: '∠B = ∠E, BC = EF, ∠C = ∠F', n: 'ด้านอยู่ระหว่างมุม' }, { w: '△ABC ≅ △DEF', n: 'ม.ด.ม. (หรือ ม.ม.ด.)', ans: 1 }], fin: 'ด้านต้องเป็นคู่ที่สมนัยกัน', say: 'เท่ากันทุกประการ' }),
    h6dOld('แยก ม.ด.ม. กับ ม.ม.ด.', el => el.append(rjdPick('ด้านที่เท่ากันอยู่ตรงไหน', cgdLines([['∠A = ∠D, AB = DE, ∠B = ∠E', 0], ['∠A = ∠D, ∠B = ∠E, BC = EF', 1], ['∠P = ∠X, PQ = XY, ∠Q = ∠Y', 0], ['∠P = ∠X, ∠Q = ∠Y, PR = XZ', 1], ['∠K = ∠U, ∠L = ∠V, KM = UW', 1], ['∠L = ∠V, LM = VW, ∠M = ∠W', 0]]), ['ม.ด.ม.', 'ม.ม.ด.'],
      i => ['AB อยู่ระหว่าง ∠A กับ ∠B', 'BC ไม่อยู่ระหว่าง ∠A กับ ∠B', 'PQ อยู่ระหว่าง ∠P กับ ∠Q', 'PR ไม่อยู่ระหว่าง ∠P กับ ∠Q', 'KM ไม่อยู่ระหว่าง ∠K กับ ∠L', 'LM อยู่ระหว่าง ∠L กับ ∠M'][i], cgdPic([['∠A = ∠D, AB = DE, ∠B = ∠E', 0], ['∠A = ∠D, ∠B = ∠E, BC = EF', 1], ['∠P = ∠X, PQ = XY, ∠Q = ∠Y', 0], ['∠P = ∠X, ∠Q = ∠Y, PR = XZ', 1], ['∠K = ∠U, ∠L = ∠V, KM = UW', 1], ['∠L = ∠V, LM = VW, ∠M = ∠W', 0]])))),
    pgdTry(L, 'ม.ม.ด.', 4)],

  8811: L => [
    h6dB('ฉาก–ด้าน–ด้าน', [[txdIn(cgRt({ t: { 1: 1, 2: 2 } })), 'สามเหลี่ยมมุมฉากสองรูป'], [cgdT(210, 262, 'ด้านตรงข้ามมุมฉาก BC = EF', H6C.p), 'ด้านตรงข้ามมุมฉากเท่ากัน'], [cgdT(210, 298, 'ด้านประกอบมุมฉาก CA = FD → ≅ (ฉ.ด.ด.)', H6C.g), 'และด้านอีกหนึ่งคู่เท่ากัน']], 'ใช้กับสามเหลี่ยมมุมฉากเท่านั้น', { W: 440, H: 314 }),
    pgdShow('ทำไม ฉ.ด.ด. ใช้ได้', { W: 420, H: 240, fig: txdIn(cgRt({ t: { 1: 1, 2: 2 }, s1: { 1: 13, 2: 5 }, s2: { 1: 13, 2: 5 } })), q: 'มุมฉากที่ A และ D, BC = EF = 13, CA = FD = 5 หา AB และ DE',
      steps: [{ w: 'AB = √(13² − 5²) = √144 = 12', n: 'ทฤษฎีบทพีทาโกรัส' }, { w: 'DE = √(13² − 5²) = 12', n: '' }, { w: 'ด้านเท่ากันครบสามคู่ → ด.ด.ด.', n: 'ฉ.ด.ด. จึงใช้ได้', ans: 1 }], fin: 'รู้สองด้านของสามเหลี่ยมมุมฉาก หาด้านที่สามได้', say: 'ด้านที่สามยาวสิบสองเท่ากัน' }),
    pgdTry(L, 'ฉ.ด.ด.', 5)],

  8812: L => [
    h6dB('สรุป 5 เงื่อนไข', [[cgdT(210, 34, 'ด.ม.ด.  มุมอยู่ระหว่างด้าน', H6C.b), 'ใช้ได้'], [cgdT(210, 70, 'ม.ด.ม.  ด้านอยู่ระหว่างมุม', H6C.b), 'ใช้ได้'], [cgdT(210, 106, 'ด.ด.ด.  ด้านครบสามคู่', H6C.b), 'ใช้ได้'], [cgdT(210, 142, 'ม.ม.ด.  ด้านไม่อยู่ระหว่างมุม', H6C.b), 'ใช้ได้ (หามุมที่สามได้)'], [cgdT(210, 178, 'ฉ.ด.ด.  เฉพาะสามเหลี่ยมมุมฉาก', H6C.b), 'ใช้ได้'], [cgdT(210, 222, 'ม.ม.ม. และ ด.ด.ม.  ใช้ไม่ได้', H6C.o, 'r4d-big'), 'ระวัง!']], 'ดูว่ามุมกับด้านอยู่ตำแหน่งไหน', { W: 420, H: 240 }),
    h6dOld('แตะเลือกเงื่อนไข', el => el.append(rjdPick('ข้อมูลแต่ละการ์ดสรุปได้แบบใด', cgdLines([['AB = DE, ∠B = ∠E, BC = EF', 0], ['∠A = ∠D, AB = DE, ∠B = ∠E', 1], ['PQ = XY, ∠Q = ∠Y, QR = YZ', 0], ['∠A = ∠D, ∠B = ∠E, ∠C = ∠F', 2], ['AB = DE, BC = EF, ∠A = ∠D', 2], ['∠B = ∠E, BC = EF, ∠C = ∠F', 1]]), ['ด.ม.ด.', 'ม.ด.ม.', 'สรุปไม่ได้'],
      i => ['∠B อยู่ระหว่าง AB กับ BC', 'AB อยู่ระหว่าง ∠A กับ ∠B', '∠Q อยู่ระหว่าง PQ กับ QR', 'ม.ม.ม. ไม่รู้ขนาด', '∠A ไม่อยู่ระหว่าง AB กับ BC (ด.ด.ม.)', 'BC อยู่ระหว่าง ∠B กับ ∠C'][i], cgdPic([['AB = DE, ∠B = ∠E, BC = EF', 0], ['∠A = ∠D, AB = DE, ∠B = ∠E', 1], ['PQ = XY, ∠Q = ∠Y, QR = YZ', 0], ['∠A = ∠D, ∠B = ∠E, ∠C = ∠F', 2], ['AB = DE, BC = EF, ∠A = ∠D', 2], ['∠B = ∠E, BC = EF, ∠C = ∠F', 1]])))),
    pgdTry(L, 'เลือกเงื่อนไข', 5)],

  8813: L => [
    f6dEq('ด้านที่สมนัยกันยาวเท่ากัน', [{ e: 'AB = DE' }, { e: '2x + 3 = 15', w: 'AB สมนัยกับ DE', n: '' }, { e: '2x = 12', w: 'ลบ 3 ทั้งสองข้าง', n: '' }, { e: 'x = *6', w: '', n: '', ans: 1 }], { q: '△ABC ≅ △DEF ถ้า AB = 2x + 3 และ DE = 15 หาค่า x', fin: 'ตั้งสมการจากส่วนที่สมนัยกัน', say: 'เอ็กซ์เท่ากับหก' }),
    f6dEq('มุมที่สมนัยกันเท่ากัน', [{ e: '∠Q = ∠Y' }, { e: '2y + 10 = 70', w: '∠Q สมนัยกับ ∠Y', n: '' }, { e: '2y = 60', w: 'ลบ 10 ทั้งสองข้าง', n: '' }, { e: 'y = *30', w: '', n: '', ans: 1 }], { q: '△PQR ≅ △XYZ ถ้า ∠Q = (2y + 10)° และ ∠Y = 70° หาค่า y', fin: 'มุมที่สมนัยกันมีขนาดเท่ากัน', say: 'วายเท่ากับสามสิบ' }),
    pgdShow('ตัวแปรสองข้าง', { W: 360, H: 80, fig: cgdT(180, 48, 'AB = 4x,  DE = x + 9', H6C.ink, 'r4d-big'), q: '△ABC ≅ △DEF หาความยาว AB',
      steps: [{ w: '4x = x + 9', n: 'ด้านที่สมนัยกัน' }, { w: '3x = 9 ได้ x = 3', n: '' }, { w: 'AB = 4(3) = 12', n: 'อย่าลืมแทนค่ากลับ', ans: 1 }], fin: 'โจทย์ถามความยาว ต้องแทนค่า x กลับ', say: 'เอบียาวสิบสอง' }),
    pgdTry(L, 'หาค่าตัวแปร', 5)],

  8814: L => [
    h6dB('ขั้นตอนการพิสูจน์', [[cgdT(210, 36, '1. เขียนสิ่งที่กำหนดให้ และสิ่งที่ต้องพิสูจน์', H6C.b), 'รู้อะไร ต้องการอะไร'], [cgdT(210, 80, '2. หาส่วนที่เท่ากัน 3 คู่ พร้อมเหตุผล', H6C.p), 'กำหนดให้ ด้านร่วม มุมตรงข้าม'], [cgdT(210, 124, '3. สรุปว่าเท่ากันทุกประการด้วยเงื่อนไข', H6C.g), 'ด.ม.ด. ม.ด.ม. ด.ด.ด. …'],
      [cgdT(210, 168, '4. สรุปส่วนที่ต้องการจากส่วนที่สมนัยกัน', H6C.o), 'เพราะรูปเท่ากันทุกประการแล้ว']], 'ทุกบรรทัดต้องมีเหตุผล', { W: 420, H: 186 }),
    h6dOld('เติมเหตุผลการพิสูจน์', el => el.append(cgdProof(['bow', 'kite']))),
    h6dOld('พิสูจน์อีกสองข้อ', el => el.append(cgdProof(['iso', 'bowA']))),
    pgdTry(L, 'การพิสูจน์', 5)],

  8815: L => [
    pgdShow('วัดความกว้างแม่น้ำ', { W: 440, H: 300, fig: cgdRiver({ q: 1, de: 'DE = 85 ม.' }), q: 'ปักหลัก B ตรงข้าม A เดินจาก B ไปตั้งฉากกับ AB ถึง C แล้วเดินต่อเท่าเดิมถึง D เดินตั้งฉากไปถึง E ที่มองเห็น C และ A อยู่แนวเดียวกัน วัด DE ได้ 85 ม.',
      steps: [{ w: '∠B = ∠D = 90°', n: 'เดินตั้งฉาก' }, { w: 'BC = DC', n: 'เดินระยะเท่ากัน' }, { w: '∠ACB = ∠ECD', n: 'มุมตรงข้าม' }, { w: '△ABC ≅ △EDC (ม.ด.ม.)', n: '' }, { w: 'AB = ED = 85 ม.', n: 'ด้านที่สมนัยกัน', ans: 1 }], fin: 'วัดระยะบนฝั่งแทนการข้ามแม่น้ำ', say: 'แม่น้ำกว้างแปดสิบห้าเมตร' }),
    h6dB('สามเหลี่ยมหน้าจั่ว', [[txdIn(cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 0: 1 }, a2: { 0: 1 } })), 'AB = AC และ AD แบ่งครึ่ง ∠A'], [cgdT(200, 284, '△ABD ≅ △ACD (ด.ม.ด.)', H6C.p), 'AD เป็นด้านร่วม'], [cgdT(200, 320, '∠B = ∠C,  BD = CD,  AD ⊥ BC', H6C.g, 'r4d-big'), 'มุมที่ฐานเท่ากัน AD แบ่งครึ่งฐานและตั้งฉาก']], 'หน้าจั่ว: มุมที่ฐานเท่ากัน', { W: 400, H: 336 }),
    pgdTry(L, 'นำไปใช้', 5)],

  8816: L => [
    h6dB('สรุปบทความเท่ากันทุกประการ', [[cgdT(210, 36, 'ทับกันสนิท = เท่ากันทุกประการ', H6C.b), 'เลื่อน หมุน พลิกได้'], [cgdT(210, 76, '△ABC ≅ △DEF: ตัวที่ตำแหน่งเดียวกันสมนัยกัน', H6C.p), 'อ่านลำดับให้ถูก'], [cgdT(210, 116, 'ด.ม.ด.  ม.ด.ม.  ด.ด.ด.  ม.ม.ด.  ฉ.ด.ด.', H6C.g, 'r4d-big'), 'เงื่อนไขที่ใช้ได้'], [cgdT(210, 156, 'ด้านร่วม มุมตรงข้าม ช่วยหาคู่ที่เท่ากัน', H6C.o), 'ตัวช่วยในรูป'], [cgdT(210, 196, 'พิสูจน์แล้ว ส่วนที่สมนัยกันเท่ากัน', H6C.b), 'ใช้หาความยาวและมุม']], 'ทวนก่อนสู้บอส', { W: 420, H: 214 }),
    h6dOld('ถูกหรือผิด', el => el.append(rjdPick('ข้อความแต่ละข้อถูกหรือผิด', [['รูปที่พื้นที่เท่ากันเท่ากันทุกประการ', 1], ['△ABC ≅ △DEF แล้ว BC = EF', 0], ['ม.ม.ม. ยืนยันความเท่ากันทุกประการได้', 1], ['ด้านร่วมนับเป็นด้านที่เท่ากันหนึ่งคู่', 0], ['ฉ.ด.ด. ใช้ได้กับสามเหลี่ยมทุกชนิด', 1], ['มุมตรงข้ามมีขนาดเท่ากัน', 0]], ['ถูก', 'ผิด'],
      i => ['เช่น 2 × 8 กับ 4 × 4', 'ด้านที่สมนัยกัน', 'ขนาดอาจต่างกัน', 'ยาวเท่ากับตัวเอง', 'ใช้กับสามเหลี่ยมมุมฉากเท่านั้น', 'เกิดจากเส้นตรงสองเส้นตัดกัน'][i]))),
    pgdTry(L, 'พิชิตความเท่ากันทุกประการ', 7)]
};
LESSONS_M2C8.forEach(L => { const f = CGD_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
