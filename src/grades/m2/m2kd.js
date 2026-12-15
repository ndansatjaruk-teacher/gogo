/* =========================================================
   ม.2 บทที่ 9 เส้นขนาน — หน้าสอน (v339 · ผู้ใช้ขอ) × prefix lnd · วางท้าย order.txt
   ลงมือเอง (ตามที่ผู้ใช้เน้น):
   ① lndTap   แตะมุมตามตำแหน่ง (เหนือ/ใต้ ซ้าย/ขวา ภายใน/ภายนอก คู่มุมแต่ละแบบ) — จำแนกตำแหน่งให้แม่นก่อนคำนวณ
   ② lndTurn  หมุนเส้นตัด เห็นคู่มุมเปลี่ยนตาม แต่ยังเท่ากัน (หรือรวม 180°) เมื่อ ℓ // m (สมบัติไปข้างหน้า)
   ③ lndBend  เอียงเส้น m เห็นว่าคู่มุมเท่ากัน (หรือรวม 180°) พอดีเมื่อ m // ℓ เท่านั้น (บทกลับ)
   ④ lndDist  ลากจุดวัดระยะห่าง: เส้นขนานห่างเท่ากันตลอด เส้นไม่ขนานระยะเปลี่ยน
   ⑤ lndZig   ลากจุด E แตะแสดงเส้นช่วย เห็น ∠AEC = มุมที่ A + มุมที่ C
   ⑥ lndTri   ลากจุดยอด C เห็นเส้นขนานผ่าน C ทำให้มุมภายในรวม 180°
   ⑦ lndProof เติมเหตุผลการพิสูจน์เส้นขนานทีละบรรทัด
   ใช้ h6dB r4dShow f6dEq q5dChip g5dTry tgScene tgMission tgDrag และ pgdTry pgdWrap pgdHandle pgdShow rjdPick txdBig txdIn
   ========================================================= */
const lndT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const lndSc = svg => svg.replace('class="t6-svg ln-fig"', 'class="tg-scene"');
const lndIn = svg => txdIn(svg);
const lndPt = (fig, e) => { const s = fig.querySelector('svg'), m = s.getScreenCTM().inverse(), q = s.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; const r = q.matrixTransform(m); return [r.x, r.y]; };
/* which numbered angle (1–8) a point falls in: nearest crossing, then the region by direction */
const lndHit = (G, pt) => { const near = [[G.P, 0, 0], [G.Q, G.tilt, 4]].map(([I, al, off]) => ({ I, al, off, d: Math.hypot(pt[0] - I[0], pt[1] - I[1]) })).sort((a, b) => a.d - b.d)[0];
  if (near.d > 95 || near.d < 4) return null; let ang = Math.atan2(-(pt[1] - near.I[1]), pt[0] - near.I[0]) / LN_RAD;
  for (let k = 1; k <= 4; k++) { const r = G.reg(near.I, near.al, G.th, k); let a = ang; while (a < r[0]) a += 360; while (a >= r[0] + 360) a -= 360; if (a <= r[1]) return k + near.off; } return null; };

/* ---------- ① แตะมุมตามตำแหน่ง ---------- */
function lndTap(rounds) { const th = 62, W = 420, H = 270, G = lnGeo({ th });
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap lnd-q' }), fig = h('div', { class: 'tg-board ia lnd-tap' }), tag = h('div', { class: 'tg-mis' }, ...rounds.map((_, i) => h('span', { class: 'tg-mi', html: `ข้อ ${i + 1}` }))); let r = 0, got = [], lock = false;
  const draw = () => { const R = rounds[r] || rounds[rounds.length - 1]; fig.innerHTML = lndSc(lnFig({ th, nums: 1, hi: [...(R.given ? [R.given] : []), ...got] })); };
  const play = () => { got = []; lock = false; cap.innerHTML = rounds[r].q + ` (ข้อ ${r + 1}/${rounds.length})`; out.innerHTML = rounds[r].ans.length > 1 ? `แตะให้ครบ ${rounds[r].ans.length} มุม` : 'แตะที่มุมในรูป'; draw(); };
  fig.addEventListener('pointerdown', e => { if (lock || r >= rounds.length || (e.pointerType === 'mouse' && e.button !== 0)) return; e.preventDefault(); const p = lndHit(G, lndPt(fig, e)); if (!p) return; const R = rounds[r];
    if (got.includes(p) || p === R.given) return;
    if (!R.ans.includes(p)) { sfx.no(); out.innerHTML = R.why ? R.why(p) : (R.given ? `มุม ${p} กับมุม ${R.given} เป็น${LN_T[lnKind(p, R.given)] || 'มุมคู่อื่น'}` : `มุม ${p} อยู่${LN_POS[p]}`); return; }
    got.push(p); sfx.pop(got.length + 2); draw(); out.innerHTML = `มุม ${p} ✓ ${R.say ? R.say(p) : ''}`;
    if (got.length === R.ans.length) { lock = true; tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = R.fin || 'ถูกต้อง ✓'; if (++r < rounds.length) setTimeout(play, 1500); else teachDone(wrap); } });
  fig.__lnd = () => rounds[r] || {}; /* ให้ชุดทดสอบอ่านคำตอบของข้อปัจจุบัน */
  wrap.append(cap, tag, fig, out); play(); return wrap; }
const lndTapPairs = (kind, givens) => givens.map(g => ({ q: `แตะมุมที่เป็น<b>${LN_T[kind]}</b>กับมุม ${g}`, given: g, ans: [lnPartner(kind, g)], fin: `มุม ${g} กับมุม ${lnPartner(kind, g)} เป็น${LN_T[kind]} ✓` }));

/* ---------- ② หมุนเส้นตัด (ℓ // m) ---------- */
const LND_PR = { co: [2, 6], ai: [3, 6], ae: [2, 7], ci: [4, 6], ce: [2, 8] };
function lndTurn(kind, missions) { const [p, q] = LND_PR[kind], W = 420, H = 270, C = [W / 2, (76 + 198) / 2], eq = LN_EQ[kind];
  const hp = th => { const u = lnD(th); return [C[0] + u[0] * 122, C[1] + u[1] * 122]; };
  return txdBig(tgScene({ W, H, st: { th: 60 }, cap: `ℓ // m — ลาก<b>จุดสีส้ม</b>หมุนเส้นตัด t ดูมุม ${p} กับมุม ${q} (${LN_T[kind]})`,
    svg: st => { const G = lnGeo({ th: st.th }); return lndIn(lnFig({ th: st.th, par: 1, lab: { [p]: `${Math.round(G.val(p))}°`, [q]: `${Math.round(G.val(q))}°` }, hi: [p, q] })) + pgdHandle(...hp(st.th)); },
    drag: (pt, st) => { let th = Math.round(Math.atan2(-(pt[1] - C[1]), pt[0] - C[0]) / LN_RAD); if (th < 0) th += 180; if (Math.abs(th - 90) <= 4) th = 90; /* v455: ดูดเข้า 90° */ th = Math.max(28, Math.min(152, th)); return { ...st, th }; },
    info: st => { const G = lnGeo({ th: st.th }), a = Math.round(G.val(p)), b = Math.round(G.val(q)); return `มุม ${p} = ${a}°&emsp;มุม ${q} = ${b}°&emsp;${eq ? `<b>เท่ากัน</b>` : `${a}° + ${b}° = <b>180°</b>`} เสมอ เมื่อ ℓ // m`; }, missions })); }

/* ---------- ③ เอียงเส้น m (บทกลับ) ---------- */
function lndBend(kind, cap) { const [p, q] = LND_PR[kind], W = 420, H = 270, th = 62, eq = LN_EQ[kind], G0 = lnGeo({ th }), Q = G0.Q;
  const hp = t => [Q[0] + Math.cos(t * LN_RAD) * 150, Q[1] - Math.sin(t * LN_RAD) * 150];
  return txdBig(tgScene({ W, H, st: { tilt: 9, far: 0 }, cap: cap || `ลาก<b>จุดสีส้ม</b>เอียงเส้น m ดูมุม ${p} กับมุม ${q} (${LN_T[kind]}) แล้วหาตำแหน่งที่ m // ℓ`,
    svg: st => { const G = lnGeo({ th, tilt: st.tilt }); return lndIn(lnFig({ th, tilt: st.tilt, par: st.tilt ? 0 : 1, lab: { [p]: `${Math.round(G.val(p))}°`, [q]: `${Math.round(G.val(q))}°` }, hi: [p, q] })) + pgdHandle(...hp(st.tilt)); },
    drag: (pt, st) => { let t = Math.max(-18, Math.min(18, Math.round(Math.atan2(-(pt[1] - Q[1]), pt[0] - Q[0]) / LN_RAD))); if (Math.abs(t) <= 2) t = 0; /* v455: ดูดเข้าแนวขนาน */ return { tilt: t, far: Math.max(st.far, Math.abs(t)) }; },
    info: st => { const G = lnGeo({ th, tilt: st.tilt }), a = Math.round(G.val(p)), b = Math.round(G.val(q)), ok = eq ? a === b : a + b === 180;
      return `มุม ${p} = ${a}°&emsp;มุม ${q} = ${b}°&emsp;${ok ? `<b style="color:#1B8862">${eq ? 'เท่ากัน' : 'รวมกัน 180°'} → ℓ // m ✓</b>` : `${eq ? 'ไม่เท่ากัน' : `รวมกัน ${a + b}°`} → ℓ กับ m ไม่ขนาน (ลากต่อไปจะตัดกัน)`}`; },
    missions: [[`ทำให้มุม ${p} กับมุม ${q} ${eq ? 'เท่ากัน' : 'รวมกันได้ 180°'}`, st => st.tilt === 0], ['เอียง m ออกไปอย่างน้อย 12° แล้วดูมุมทั้งสอง', st => st.far >= 12]] })); }

/* ---------- ④ ระยะห่าง ---------- */
function lndDist(tilt, missions, cap) { const W = 420, H = 230, y1 = 64, M = [210, 154], U = 30, tn = Math.tan(tilt * LN_RAD), my = x => M[1] - tn * (x - M[0]);
  const foot = x => { const d = [Math.cos(tilt * LN_RAD), -Math.sin(tilt * LN_RAD)], v = [x - M[0], y1 - M[1]], t = v[0] * d[0] + v[1] * d[1]; return [M[0] + d[0] * t, M[1] + d[1] * t]; };
  const dist = x => { const F = foot(x); return Math.round(Math.hypot(x - F[0], y1 - F[1]) / U * 10) / 10; };
  return txdBig(tgScene({ W, H, st: { x: 210, lo: 210, hi: 210 }, cap,
    svg: st => { const F = foot(st.x), d = dist(st.x), n = [F[0] - st.x, F[1] - y1], L = Math.hypot(...n), un = [n[0] / L, n[1] / L], ud = [Math.cos(tilt * LN_RAD), -Math.sin(tilt * LN_RAD)];
      let s = `<path d="M14 ${y1} H${W - 14}" stroke="${LNC.ln}" stroke-width="3"/><path d="M14 ${a4n(my(14))} L${W - 14} ${a4n(my(W - 14))}" stroke="${LNC.ln}" stroke-width="3"/>`;
      if (!tilt) s += lnChev(W - 60, y1, [1, 0]) + lnChev(W - 60, my(W - 60), [1, 0]);
      s += `<path d="M${st.x} ${y1} L${a4n(F[0])} ${a4n(F[1])}" stroke="${LNC.t}" stroke-width="3"/><path d="M${a4n(F[0] - un[0] * 12)} ${a4n(F[1] - un[1] * 12)} l${a4n(ud[0] * 12)} ${a4n(ud[1] * 12)} l${a4n(un[0] * 12)} ${a4n(un[1] * 12)}" fill="none" stroke="${LNC.ink}" stroke-width="1.8"/>`;
      s += lnT(st.x + 12, (y1 + F[1]) / 2 + 6, `${d} ซม.`, LNC.t, 'ln-lb', 'start') + lnT(st.x, y1 - 14, 'X', LNC.ink, 'ln-nm') + lnT(W - 18, y1 - 10, 'ℓ', LNC.ln, 'ln-nm', 'end') + lnT(W - 18, my(W - 18) - 10, 'm', LNC.ln, 'ln-nm', 'end');
      return s + pgdHandle(st.x, y1); },
    drag: (pt, st) => { const x = Math.round(Math.max(40, Math.min(W - 40, pt[0]))); return { x, lo: Math.min(st.lo, x), hi: Math.max(st.hi, x) }; },
    info: st => tilt ? `ระยะห่างจาก X ถึง m = <b>${dist(st.x)} ซม.</b>&emsp;เปลี่ยนไปตามตำแหน่ง → ℓ กับ m ไม่ขนาน` : `ระยะห่างจาก X ถึง m = <b>${dist(st.x)} ซม.</b> เท่าเดิมทุกตำแหน่ง → ℓ // m`, missions: missions.map(([t, f]) => [t, st => f(st, dist(st.x))]) })); }

/* ---------- ⑤ เส้นช่วย (ซิกแซก) ---------- */
function lndZig(missions) { const A = [90, 50], C = [90, 206];
  const wrap = txdBig(pgdWrap()), _t = wrap.classList.add('tx-tabs'), fig = h('div', { class: 'tg-board ia' }), out = fNote2(), mis = tgMission(missions, wrap), row = h('div', { class: 'cy-tabs ia' }); let st = { E: [250, 100], aux: false };
  const ang = E => { const a = Math.round(Math.atan2(E[1] - A[1], E[0] - A[0]) / LN_RAD), c = Math.round(Math.atan2(C[1] - E[1], E[0] - C[0]) / LN_RAD); return { a, c, x: a + c }; };
  const draw = () => { const m = ang(st.E), ra = m.a * LN_RAD, rc = m.c * LN_RAD, tt = (C[1] - A[1]) / (Math.sin(ra) + Math.cos(ra) * Math.tan(rc)), E2 = [A[0] + tt * Math.cos(ra), A[1] + tt * Math.sin(ra)]; fig.innerHTML = lndSc(lnZig({ aa: m.a, cc: m.c, a: `${m.a}°`, c: `${m.c}°`, x: `${m.x}°`, aux: st.aux, pa: `${m.a}°`, pc: `${m.c}°` })).replace('</svg>', pgdHandle(E2[0], E2[1]) + '</svg>');
    out.innerHTML = st.aux ? `เส้นช่วยผ่าน E ขนานกับ AB: ∠AEC = ${m.a}° + ${m.c}° = <b>${m.x}°</b> (มุมแย้งสองคู่)` : `มุมที่ A = ${m.a}°&ensp;มุมที่ C = ${m.c}°&ensp;∠AEC = <b>${m.x}°</b>&emsp;แตะ "แสดงเส้นช่วย" เพื่อดูว่าทำไม`; mis.check({ ...st, ...m }); };
  const btn = h('button', { class: 'btn cy-tab', onclick: e => { e.stopPropagation(); st.aux = !st.aux; btn.textContent = st.aux ? 'ซ่อนเส้นช่วย' : 'แสดงเส้นช่วย'; btn.classList.toggle('on', st.aux); sfx.pop(3); draw(); } }, 'แสดงเส้นช่วย'); row.append(btn);
  tgDrag(fig, p => { const E = [Math.round(Math.max(150, Math.min(380, p[0]))), Math.round(Math.max(76, Math.min(180, p[1])))]; const m = ang(E); if (m.a < 8 || m.c < 8) return; st.E = E; draw(); });
  wrap.append(h('div', { class: 'cap', html: 'AB // CD — ลาก<b>จุดสีส้ม E</b> ไปมา ดู ∠AEC เทียบกับมุมที่ A และที่ C' }), mis.el, row, fig, out); draw(); return wrap; }

/* ---------- ⑥ มุมภายในสามเหลี่ยม ---------- */
function lndTri(missions) { const A = [60, 210], B = [330, 210];
  const ang = c => { const a = Math.round(Math.atan2(A[1] - c[1], c[0] - A[0]) / LN_RAD), b = Math.round(Math.atan2(B[1] - c[1], B[0] - c[0]) / LN_RAD); return { a, b, c: 180 - a - b }; };
  return txdBig(tgScene({ W: 420, H: 250, st: { c: [200, 70] }, cap: 'ลาก<b>จุดสีส้ม C</b> เปลี่ยนรูปสามเหลี่ยม ดูเส้น DE ที่ผ่าน C และขนานกับ AB',
    svg: st => { const m = ang(st.c); return lndIn(lnTri({ par: 1, cx: st.c[0], cy: st.c[1], A: `${m.a}°`, B: `${m.b}°`, C: `${m.c}°`, d: `${m.a}°`, e: `${m.b}°` })) + pgdHandle(st.c[0], st.c[1]); },
    drag: (p, st) => { const c = [Math.round(Math.max(90, Math.min(300, p[0]))), Math.round(Math.max(48, Math.min(160, p[1])))]; return { ...st, c }; },
    info: st => { const m = ang(st.c); return `∠DCA = ∠A = ${m.a}°, ∠ECB = ∠B = ${m.b}° (มุมแย้ง) → ${m.a}° + ${m.c}° + ${m.b}° = <b>180°</b> (มุมตรงบน DE)`; },
    missions: missions.map(([t, f]) => [t, st => f(ang(st.c))]) })); }

/* ---------- ⑦ เติมเหตุผลการพิสูจน์ ---------- */
const LND_RS = ['กำหนดให้', 'มุมตรงข้ามเท่ากัน', 'มุมบนเส้นตรงรวม 180°', 'สมบัติของการเท่ากัน', 'ขนาน → มุมสมนัยเท่ากัน', 'มุมสมนัยเท่ากัน → ขนาน', 'มุมแย้งภายในเท่ากัน → ขนาน'];
const LND_PF = {
  ae: { fig: () => lnFig({ th: 62, nums: 1, hi: [1, 8] }), given: 'มุม 1 = มุม 8', goal: 'ℓ // m', rows: [['มุม 1 = มุม 8', 0], ['มุม 1 = มุม 4', 1], ['มุม 8 = มุม 5', 1], ['มุม 4 = มุม 5', 3], ['ℓ // m', 6]] },
  ci: { fig: () => lnFig({ th: 62, nums: 1, hi: [3, 5] }), given: 'มุม 3 + มุม 5 = 180°', goal: 'ℓ // m', rows: [['มุม 3 + มุม 5 = 180°', 0], ['มุม 5 + มุม 6 = 180°', 2], ['มุม 3 = มุม 6', 3], ['ℓ // m', 6]] },
  fw: { fig: () => lnFig({ th: 62, par: 1, nums: 1, hi: [1, 8] }), given: 'ℓ // m', goal: 'มุม 1 = มุม 8', rows: [['ℓ // m', 0], ['มุม 1 = มุม 5', 4], ['มุม 5 = มุม 8', 1], ['มุม 1 = มุม 8', 3]] },
  pp: { fig: () => lnFig({ th: 90, nums: 1, hi: [2, 6] }), given: 'ℓ ⊥ t และ m ⊥ t', goal: 'ℓ // m', rows: [['มุม 2 = 90°', 0], ['มุม 6 = 90°', 0], ['มุม 2 = มุม 6', 3], ['ℓ // m', 5]] } };
const LND_WHY = ['โจทย์บอกมา', 'อยู่ที่จุดตัดเดียวกัน หันหน้าเข้าหากัน', 'สองมุมอยู่บนเส้นตรงเดียวกัน', 'เท่ากับสิ่งเดียวกัน หรือแทนค่าแล้วเท่ากัน', 'รู้แล้วว่าขนาน จึงใช้สมบัติไปข้างหน้าได้', 'บทกลับของมุมสมนัย', 'บทกลับของมุมแย้งภายใน'];
function lndProof(keys) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'cgd-pf' }), tag = h('div', { class: 'tg-mis' }, ...keys.map((_, i) => h('span', { class: 'tg-mi', html: `บทพิสูจน์ ${i + 1}` }))); let r = 0;
  const play = () => { const P = LND_PF[keys[r]]; let n = 0; const tb = h('table', { class: 'cgd-tb' }), chips = h('div', { class: 'cgd-rs ia' });
    tb.append(h('tr', null, h('th', null, 'ข้อความ'), h('th', null, 'เหตุผล'))); const cells = P.rows.map(([s]) => { const td = h('td', { class: 'cgd-why', html: '?' }); tb.append(h('tr', null, h('td', { html: s }), td)); return td; });
    const mark = () => cells.forEach((c, i) => c.classList.toggle('cur', i === n));
    LND_RS.forEach((t, j) => chips.append(h('button', { class: 'btn pnd-tile cgd-r', html: t, onclick: e => { e.stopPropagation(); if (n >= P.rows.length) return; const [s, k] = P.rows[n];
      if (j !== k) { sfx.no(); out.innerHTML = n === P.rows.length - 1 ? 'บรรทัดสุดท้าย: ตอนนี้ยังพิสูจน์อยู่ว่าขนาน หรือรู้แล้วว่าขนาน?' : j === 4 && keys[r] !== 'fw' ? 'ยังไม่รู้ว่า ℓ // m จึงใช้สมบัติของเส้นขนานไม่ได้' : `${s} — มาจากโจทย์ จากมุมตรงข้าม หรือจากมุมบนเส้นตรง?`; return; }
      cells[n].innerHTML = t; cells[n].classList.add('ok'); out.innerHTML = `${s}: ${LND_WHY[k]}`; n++; sfx.pop(n + 2); mark();
      if (n === P.rows.length) { tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = `พิสูจน์ได้ว่า <b>${P.goal}</b> ✓`; if (++r < keys.length) setTimeout(play, 2000); else teachDone(wrap); } } })));
    area.replaceChildren(h('div', { class: 'cgd-pl' }, h('div', { class: 'tg-board cgd-fig', html: P.fig() }), h('div', { class: 'cgd-gv', html: `<b>กำหนดให้</b> ${P.given}<br><b>ต้องการพิสูจน์</b> ${P.goal}` })), h('div', { class: 'cgd-pr' }, tb, chips)); mark(); out.innerHTML = 'แตะเหตุผลของบรรทัดที่มีกรอบสีเหลือง ทีละบรรทัด'; };
  wrap.append(h('div', { class: 'cap', html: 'เติมเหตุผลให้ทุกบรรทัดของการพิสูจน์' }), tag, area, out); play(); return wrap; }

/* =========================================================
   หน้าสอนของแต่ละด่าน
   ========================================================= */
const lndF = o => lndIn(lnFig(o));
const lndShape = (kind, th = 62) => { const [p, q] = LND_PR[kind]; return lndF({ th, par: 1, nums: 1, hi: [p, q] }); };
const LND_TEACH = {
  8901: L => [
    h6dB('เส้นตรง ส่วนของเส้นตรง รังสี', [[`<path d="M30 50 H390" stroke="${LNC.ln}" stroke-width="3"/>` + lnChev(392, 50, [1, 0]) + lnChev(28, 50, [-1, 0]) + `<circle cx="140" cy="50" r="5" fill="${LNC.ink}"/><circle cx="280" cy="50" r="5" fill="${LNC.ink}"/>` + lndT(140, 36, 'A') + lndT(280, 36, 'B') + lndT(210, 84, 'เส้นตรง AB: ยาวไม่สิ้นสุดทั้งสองทาง', LNC.ln, 'r4d-sm'), '<b>เส้นตรง</b> ไม่มีจุดปลาย'],
      [`<path d="M140 130 H280" stroke="${LNC.t}" stroke-width="3"/><circle cx="140" cy="130" r="5" fill="${LNC.ink}"/><circle cx="280" cy="130" r="5" fill="${LNC.ink}"/>` + lndT(140, 116, 'A') + lndT(280, 116, 'B') + lndT(210, 160, 'ส่วนของเส้นตรง AB: มีจุดปลาย 2 จุด', LNC.t, 'r4d-sm'), '<b>ส่วนของเส้นตรง</b> วัดความยาวได้'],
      [`<path d="M140 210 H390" stroke="${LNC.g}" stroke-width="3"/>` + lnChev(392, 210, [1, 0], 1, LNC.g) + `<circle cx="140" cy="210" r="5" fill="${LNC.ink}"/><circle cx="280" cy="210" r="5" fill="${LNC.ink}"/>` + lndT(140, 196, 'A') + lndT(280, 196, 'B') + lndT(210, 240, 'รังสี AB: เริ่มที่ A ยาวไปทาง B ไม่สิ้นสุด', LNC.g, 'r4d-sm'), '<b>รังสี</b> มีจุดปลายจุดเดียว']], 'ไม่มีปลาย / มีสองปลาย / มีปลายเดียว', { W: 420, H: 256 }),
    h6dB('มุมบนเส้นตรงและมุมตรงข้าม', [[lndIn(lnStraight(130, 'a', 'b')), 'สองมุมบนเส้นตรงเดียวกัน'], [lndT(190, 30, 'a + b = 180°', H6C.p, 'r4d-big'), 'รวมกันเป็น<b>มุมตรง</b> 180°'], [lndIn(lnCross(40, 'c', 'd')).replace('<path', '<g transform="translate(0 170)"><path') + '</g>', 'เส้นตรงสองเส้นตัดกัน'], [lndT(190, 400, 'c = d (มุมตรงข้าม)', H6C.g, 'r4d-big'), 'มุมตรงข้ามมีขนาดเท่ากัน']], 'มุมตรง 180° และมุมตรงข้ามเท่ากัน', { W: 380, H: 410 }),
    h6dOld('แตะเลือกชนิดของมุม', el => el.append(typeof window !== 'undefined' && window.__ANGV ? kdaPick('มุมแต่ละขนาดเป็นมุมชนิดใด', [35, 90, 128, 89, 180, 91]) : rjdPick('มุมแต่ละขนาดเป็นมุมชนิดใด', [['35°', 0], ['90°', 1], ['128°', 2], ['89°', 0], ['180°', 3], ['91°', 2]], ['แหลม', 'ฉาก', 'ป้าน', 'ตรง'], i => ['น้อยกว่า 90°', 'พอดี 90°', 'มากกว่า 90° แต่น้อยกว่า 180°', 'ยังน้อยกว่า 90°', 'มุมตรง', 'เกิน 90° นิดเดียวก็เป็นมุมป้าน'][i]))), /* v492 ข้อเสนอ: แบบใหม่ทดลองด้วย window.__ANGV = 'A'|'B'|'C' */
    pgdTry(L, 'เส้นตรงและมุม', 3)],

  8902: L => [
    h6dB('เส้นขนาน', [[lndF({ th: 62, par: 1, names: { l: 'ℓ', m: 'm', t: '' } }).replace(/<path d="M[^"]*" stroke="#E5487A"[^>]*\/>/, ''), 'เส้น ℓ กับ m อยู่บนระนาบเดียวกัน'], [lndT(210, 140, 'ลากต่อไปเท่าไรก็ไม่ตัดกัน', H6C.p), '<b>เส้นขนาน</b>: อยู่บนระนาบเดียวกันและไม่ตัดกัน'], [lndT(210, 250, 'เขียน ℓ // m  อ่านว่า ℓ ขนานกับ m', H6C.g, 'r4d-big'), 'ลูกศรแบบเดียวกันบนเส้น บอกว่าเส้นขนานกัน']], 'บนระนาบเดียวกัน + ไม่ตัดกัน', { W: 420, H: 270 }),
    h6dB('ไม่ตัดกัน แต่ไม่ขนาน', [[`<path d="M60 60 L260 60 L320 120 L120 120 Z" fill="#EEF4FB" stroke="${LNC.fade}" stroke-width="2"/><path d="M60 60 V180 M260 60 V180 M320 120 V230 M120 120 V230" stroke="${LNC.fade}" stroke-width="1.6"/><path d="M60 180 L260 180 L320 230 L120 230 Z" fill="none" stroke="${LNC.fade}" stroke-width="1.6"/>` + `<path d="M60 60 L260 60" stroke="${LNC.ln}" stroke-width="4"/><path d="M320 120 L320 230" stroke="${LNC.t}" stroke-width="4"/>`, 'กล่อง: ขอบบนสีฟ้ากับขอบตั้งสีชมพู'], [lndT(210, 262, 'ไม่ตัดกัน แต่อยู่คนละระนาบ → ไม่ขนาน', H6C.o), 'เส้นขนานต้องอยู่บนระนาบเดียวกันด้วย']], 'ต้องครบสองเงื่อนไข', { W: 420, H: 276 }),
    h6dOld('ขนานหรือไม่ขนาน', el => el.append(rjdPick('แต่ละคู่ขนานกันหรือไม่', [['รางรถไฟสองข้าง', 0], ['ขอบบนกับขอบล่างของกระดาน', 0], ['ใบกรรไกรที่กางอยู่', 1], ['เส้นบรรทัดในสมุด', 0], ['เข็มนาฬิกาตอน 6 นาฬิกา', 1], ['สองเส้นที่ค่อย ๆ เข้าหากัน', 1]], ['ขนาน', 'ไม่ขนาน'], i => ['ห่างเท่ากันตลอด', 'ห่างเท่ากันตลอด', 'ตัดกันที่หมุด', 'ห่างเท่ากันทุกบรรทัด', 'เป็นเส้นตรงเดียวกัน ชี้คนละทาง', 'ลากต่อไปจะตัดกัน'][i]))),
    pgdTry(L, 'ความหมายของเส้นขนาน', 3)],

  8903: L => [
    h6dB('ระยะห่างระหว่างเส้นขนาน', [[lndIn(lnDist({ segs: [[110, 0, 'EF'], [300, 0, 'XY']] })), 'ลาก EF และ XY ตั้งฉากกับ CD'], [lndT(210, 236, 'AB // CD → EF = XY เสมอ', H6C.p, 'r4d-big'), 'เส้นขนานห่างกันเท่ากันตลอด'], [lndT(210, 270, 'วัดตามแนวตั้งฉาก (สั้นที่สุด)', H6C.g), 'แนวเฉียงยาวกว่า ไม่ใช่ระยะห่าง']], 'วัดตั้งฉาก ห่างเท่ากันตลอด', { W: 420, H: 284 }),
    h6dOld('วัดระยะห่างของเส้นขนาน', el => el.append(lndDist(0, [['ลาก X ไปทางซ้าย', (st) => st.lo < 130], ['ลาก X ไปทางขวา', (st) => st.hi > 290]], 'ℓ // m — ลาก<b>จุดสีส้ม X</b> ไปตามเส้น ℓ ดูระยะห่างถึง m'))),
    h6dOld('ถ้าเส้นไม่ขนาน', el => el.append(lndDist(8, [['หาตำแหน่งที่ระยะห่าง = 2.5 ซม.', (st, d) => d === 2.5], ['หาตำแหน่งที่ระยะห่าง = 3.5 ซม.', (st, d) => d === 3.5]], 'ℓ กับ m ไม่ขนาน — ลาก<b>จุดสีส้ม X</b> หาตำแหน่งตามภารกิจ'))),
    pgdTry(L, 'ระยะห่าง', 4)],

  8904: L => [
    h6dB('เส้นตัดทำให้เกิด 8 มุม', [[lndF({ th: 62, names: { l: 'ℓ', m: 'm', t: 't' } }), 'เส้น t ตัดเส้น ℓ และ m เรียก t ว่า<b>เส้นตัด</b>'], [lndF({ th: 62, nums: 1 }), 'ที่จุดตัดละ 4 มุม รวม 8 มุม'], [lndT(210, 294, '1 2 / 3 4 ที่ ℓ   และ   5 6 / 7 8 ที่ m', H6C.p), 'ตำแหน่ง: เหนือ/ใต้เส้น และซ้าย/ขวาของ t']], '8 มุม จาก 2 จุดตัด', { W: 420, H: 308 }),
    h6dOld('แตะมุมตามตำแหน่ง', el => el.append(lndTap([{ q: 'แตะมุมที่อยู่<b>เหนือ m ขวาของ t</b>', ans: [6] }, { q: 'แตะมุมที่อยู่<b>ใต้ ℓ ซ้ายของ t</b>', ans: [3] }, { q: 'แตะมุมที่เป็น<b>มุมตรงข้าม</b>กับมุม 5', given: 5, ans: [8] }, { q: 'แตะมุมที่<b>รวมกับมุม 2 เป็นมุมตรง</b> (มีสองมุม)', given: 2, ans: [1, 4], why: p => `มุม ${p} ไม่ได้อยู่บนเส้นตรงเดียวกับมุม 2` }]))),
    pgdTry(L, 'เส้นตัด', 4)],

  8905: L => [
    h6dB('มุมภายในและมุมภายนอก', [[`<rect x="14" y="76" width="392" height="122" fill="#FFF3D6"/>` + lndF({ th: 62, nums: 1 }), 'ช่องสีเหลืองคือบริเวณระหว่าง ℓ กับ m'], [lndT(210, 296, 'มุมภายใน: 3, 4, 5, 6', H6C.o, 'r4d-big'), 'อยู่<b>ระหว่าง</b>เส้นทั้งสอง'], [lndT(210, 330, 'มุมภายนอก: 1, 2, 7, 8', H6C.b, 'r4d-big'), 'อยู่<b>นอก</b>เส้นทั้งสอง']], 'ภายใน = ในช่อง  ภายนอก = นอกช่อง', { W: 420, H: 344 }),
    h6dOld('แตะมุมภายในและภายนอก', el => el.append(lndTap([{ q: 'แตะ<b>มุมภายใน</b>ให้ครบทุกมุม', ans: [3, 4, 5, 6], why: p => `มุม ${p} อยู่นอกช่องระหว่าง ℓ กับ m จึงเป็นมุมภายนอก` }, { q: 'แตะ<b>มุมภายนอก</b>ให้ครบทุกมุม', ans: [1, 2, 7, 8], why: p => `มุม ${p} อยู่ระหว่าง ℓ กับ m จึงเป็นมุมภายใน` }, { q: 'แตะมุมภายในที่อยู่<b>ทางซ้ายของ t</b>', ans: [3, 5], why: p => `มุม ${p} ${lnIn(p) ? 'อยู่ทางขวาของ t' : 'เป็นมุมภายนอก'}` }]))),
    pgdTry(L, 'ภายใน/ภายนอก', 4)],

  8906: L => [
    h6dB('มุมสมนัย', [[lndShape('co'), 'มุม 2 กับมุม 6: อยู่ตำแหน่งเดียวกัน (บนขวา) ของแต่ละจุดตัด'], [lndT(210, 294, 'คู่มุมสมนัย: 1–5, 2–6, 3–7, 4–8', H6C.p), 'เลื่อนจุดตัดบนลงมาทับจุดตัดล่าง มุมจะทับกัน'], [lndT(210, 326, 'ถ้า ℓ // m → มุมสมนัยเท่ากัน', H6C.g, 'r4d-big'), 'ใช้ได้<b>เฉพาะ</b>เมื่อเส้นขนาน']], 'ตำแหน่งเดียวกัน → เท่ากัน (เมื่อขนาน)', { W: 420, H: 340 }),
    h6dOld('แตะมุมสมนัย', el => el.append(lndTap(lndTapPairs('co', [1, 7, 4])))),
    h6dOld('หมุนเส้นตัด', el => el.append(lndTurn('co', [['ทำให้มุม 2 = 50°', st => st.th === 50], ['ทำให้มุม 2 เป็นมุมป้าน', st => st.th > 90], ['ทำให้ t ตั้งฉากกับ ℓ', st => st.th === 90]]))),
    h6dOld('ถ้า ℓ กับ m ไม่ขนาน', el => el.append(lndBend('co'))),
    pgdTry(L, 'มุมสมนัย', 4)],

  8907: L => [
    h6dB('มุมแย้งภายใน', [[lndShape('ai'), 'มุม 3 กับมุม 6: อยู่ภายใน และคนละข้างของ t (รูปตัว Z)'], [lndT(210, 294, 'คู่มุมแย้งภายใน: 3–6 และ 4–5', H6C.p), 'มีแค่ 2 คู่'], [lndT(210, 326, 'ถ้า ℓ // m → มุมแย้งภายในเท่ากัน', H6C.g, 'r4d-big'), 'ใช้ได้เฉพาะเมื่อเส้นขนาน']], 'ภายใน + คนละข้าง → เท่ากัน', { W: 420, H: 340 }),
    h6dOld('แตะมุมแย้งภายใน', el => el.append(lndTap(lndTapPairs('ai', [3, 5])))),
    h6dOld('หมุนเส้นตัด', el => el.append(lndTurn('ai', [['ทำให้มุม 3 = 70°', st => st.th === 70], ['ทำให้มุม 6 = 120°', st => st.th === 120], ['ทำให้มุม 3 = มุม 4', st => st.th === 90]]))),
    pgdShow('ทำไมมุมแย้งภายในเท่ากัน', { W: 420, H: 270, fig: lndF({ th: 62, par: 1, nums: 1, hi: [3, 6] }), q: 'ℓ // m แสดงว่ามุม 3 = มุม 6',
      steps: [{ w: 'มุม 3 = มุม 2', n: 'มุมตรงข้าม' }, { w: 'มุม 2 = มุม 6', n: 'มุมสมนัย (ℓ // m)' }, { w: 'มุม 3 = มุม 6', n: '', ans: 1 }], fin: 'มุมแย้งภายในเท่ากัน มาจากมุมตรงข้าม + มุมสมนัย', say: 'มุมสามเท่ากับมุมหก' }),
    pgdTry(L, 'มุมแย้งภายใน', 4)],

  8908: L => [
    h6dB('มุมแย้งภายนอก', [[lndShape('ae'), 'มุม 2 กับมุม 7: อยู่ภายนอก และคนละข้างของ t'], [lndT(210, 294, 'คู่มุมแย้งภายนอก: 1–8 และ 2–7', H6C.p), 'มีแค่ 2 คู่'], [lndT(210, 326, 'ถ้า ℓ // m → มุมแย้งภายนอกเท่ากัน', H6C.g, 'r4d-big'), 'ใช้ได้เฉพาะเมื่อเส้นขนาน']], 'ภายนอก + คนละข้าง → เท่ากัน', { W: 420, H: 340 }),
    h6dOld('แตะมุมแย้งภายนอก', el => el.append(lndTap(lndTapPairs('ae', [1, 7])))),
    h6dOld('หมุนเส้นตัด', el => el.append(lndTurn('ae', [['ทำให้มุม 2 = 45°', st => st.th === 45], ['ทำให้มุม 7 = 135°', st => st.th === 135]]))),
    pgdTry(L, 'มุมแย้งภายนอก', 4)],

  8909: L => [
    h6dB('มุมภายในข้างเดียวกัน', [[lndShape('ci'), 'มุม 4 กับมุม 6: อยู่ภายใน และข้างเดียวกันของ t (รูปตัว C)'], [lndT(210, 294, 'คู่: 3–5 และ 4–6', H6C.p), 'มีแค่ 2 คู่'], [lndT(210, 326, 'ถ้า ℓ // m → รวมกันได้ 180°', H6C.g, 'r4d-big'), 'ไม่ใช่เท่ากัน! มุมหนึ่งแหลม อีกมุมป้าน']], 'ภายใน + ข้างเดียวกัน → รวม 180°', { W: 420, H: 340 }),
    h6dOld('แตะมุมภายในข้างเดียวกัน', el => el.append(lndTap(lndTapPairs('ci', [3, 6])))),
    h6dOld('หมุนเส้นตัด', el => el.append(lndTurn('ci', [['ทำให้มุม 4 = 110°', st => st.th === 70], ['ทำให้มุม 4 กับมุม 6 เท่ากัน', st => st.th === 90]]))),
    pgdShow('ทำไมรวมกัน 180°', { W: 420, H: 270, fig: lndF({ th: 62, par: 1, nums: 1, hi: [4, 6] }), q: 'ℓ // m แสดงว่ามุม 4 + มุม 6 = 180°',
      steps: [{ w: 'มุม 4 = มุม 8', n: 'มุมสมนัย (ℓ // m)' }, { w: 'มุม 6 + มุม 8 = 180°', n: 'มุมบนเส้นตรง m' }, { w: 'มุม 6 + มุม 4 = 180°', n: 'แทนมุม 8 ด้วยมุม 4', ans: 1 }], fin: 'ภายในข้างเดียวกันรวมกัน 180°', say: 'รวมกันหนึ่งร้อยแปดสิบองศา' }),
    pgdTry(L, 'ภายในข้างเดียวกัน', 4)],

  8910: L => [
    h6dB('มุมภายนอกข้างเดียวกัน', [[lndShape('ce'), 'มุม 2 กับมุม 8: อยู่ภายนอก และข้างเดียวกันของ t'], [lndT(210, 294, 'คู่: 1–7 และ 2–8', H6C.p), 'มีแค่ 2 คู่'], [lndT(210, 326, 'ถ้า ℓ // m → รวมกันได้ 180°', H6C.g, 'r4d-big'), 'เหมือนมุมภายในข้างเดียวกัน']], 'ภายนอก + ข้างเดียวกัน → รวม 180°', { W: 420, H: 340 }),
    h6dOld('แตะมุมภายนอกข้างเดียวกัน', el => el.append(lndTap(lndTapPairs('ce', [1, 8])))),
    h6dOld('หมุนเส้นตัด', el => el.append(lndTurn('ce', [['ทำให้มุม 2 = 40°', st => st.th === 40], ['ทำให้มุม 8 = 100°', st => st.th === 80]]))),
    h6dOld('สรุป 5 คู่', el => el.append(rjdPick('ถ้า ℓ // m คู่มุมแต่ละคู่เท่ากันหรือรวมกัน 180°', [['มุมสมนัย', 0], ['มุมแย้งภายใน', 0], ['มุมภายในข้างเดียวกัน', 1], ['มุมแย้งภายนอก', 0], ['มุมภายนอกข้างเดียวกัน', 1], ['มุมตรงข้าม', 0]], ['เท่ากัน', 'รวม 180°'], i => ['ตำแหน่งเดียวกัน', 'รูปตัว Z', 'รูปตัว C', 'Z ด้านนอก', 'C ด้านนอก', 'เท่ากันเสมอ ไม่ต้องขนาน'][i]))),
    pgdTry(L, 'ภายนอกข้างเดียวกัน', 4)],

  8911: L => [
    h6dB('ถ้าขนาน มุมมีแค่ 2 ขนาด', [[lndF({ th: 62, par: 1, lab: { 1: '118°', 2: '62°', 3: '62°', 4: '118°', 5: '118°', 6: '62°', 7: '62°', 8: '118°' } }), 'รู้มุมเดียว ก็รู้ทั้ง 8 มุม'], [lndT(210, 284, 'มุม 2, 3, 6, 7 = 62°   มุม 1, 4, 5, 8 = 118°', H6C.p), 'มุมแหลมเท่ากันหมด มุมป้านเท่ากันหมด'], [lndT(210, 316, '62° + 118° = 180°', H6C.g, 'r4d-big'), 'มุมแหลม + มุมป้าน = 180°']], 'แหลมเท่ากัน ป้านเท่ากัน แหลม + ป้าน = 180°', { W: 420, H: 330 }),
    pgdShow('หามุมทีละทอด', { W: 420, H: 270, fig: lndF({ th: 58, par: 1, nums: 1, lab: { 1: '122°', 7: '?' } }), q: 'ℓ // m และมุม 1 = 122° หามุม 7',
      steps: [{ w: 'มุม 5 = 122°', n: 'สมนัยกับมุม 1' }, { w: 'มุม 7 = 180° − 122°', n: 'มุม 5 กับมุม 7 อยู่บนเส้นตรง t' }, { w: 'มุม 7 = 58°', n: '', ans: 1 }], fin: 'ทางลัด: มุม 1 กับมุม 7 เป็นมุมภายนอกข้างเดียวกัน รวม 180°', say: 'มุมเจ็ดห้าสิบแปดองศา' }),
    pgdTry(L, 'หามุม', 5)],

  8912: L => [
    f6dEq('มุมที่เท่ากัน', [{ e: 'มุม 3 = มุม 6 (แย้งภายใน)' }, { e: '3x − 15 = 2x + 20', w: 'ตั้งสมการ', n: '' }, { e: '3x − 2x = 20 + 15', w: 'ย้ายข้าง', n: '' }, { e: 'x = *35', w: '', n: '', ans: 1 }], { q: 'ℓ // m มุม 3 = (3x − 15)° และมุม 6 = (2x + 20)° หาค่า x', fin: 'คู่ที่เท่ากัน: ตั้งให้เท่ากัน', say: 'เอ็กซ์เท่ากับสามสิบห้า' }),
    f6dEq('มุมที่รวมกัน 180°', [{ e: 'มุม 4 + มุม 6 = 180°' }, { e: '(2x + 30) + (x + 15) = 180', w: 'ตั้งสมการ', n: 'มุมภายในข้างเดียวกันรวม 180°' }, { e: '3x + 45 = 180', w: 'รวมพจน์', n: '' }, { e: '3x = 135 ได้ x = *45', w: '', n: '', ans: 1 }], { q: 'ℓ // m มุม 4 = (2x + 30)° และมุม 6 = (x + 15)° หาค่า x', fin: 'คู่ที่รวม 180°: ตั้งผลบวกเท่ากับ 180', say: 'เอ็กซ์เท่ากับสี่สิบห้า' }),
    h6dOld('เท่ากันหรือรวม 180°', el => el.append(rjdPick('ถ้า ℓ // m ควรตั้งสมการแบบใด', [['มุม 2 กับมุม 6', 0], ['มุม 3 กับมุม 5', 1], ['มุม 4 กับมุม 5', 0], ['มุม 2 กับมุม 8', 1], ['มุม 1 กับมุม 8', 0], ['มุม 6 กับมุม 8', 1]], ['ตั้งให้เท่ากัน', 'ผลบวก = 180'], i => ['สมนัย', 'ภายในข้างเดียวกัน', 'แย้งภายใน', 'ภายนอกข้างเดียวกัน', 'แย้งภายนอก', 'อยู่บนเส้นตรงเดียวกัน'][i]))),
    pgdTry(L, 'หาค่าตัวแปร', 5)],

  8913: L => [
    h6dB('เส้นช่วย', [[lndIn(lnZig({ aa: 40, cc: 30, a: '40°', c: '30°' })), 'AB // CD จุด E อยู่ระหว่างเส้น ต้องการหา ∠AEC'], [lndIn(lnZig({ aa: 40, cc: 30, a: '40°', c: '30°', aux: 1, pa: '40°', pc: '30°' })), 'ลากเส้นผ่าน E ขนานกับ AB (เส้นประ)'], [lndT(210, 284, '∠AEC = 40° + 30° = 70°', H6C.g, 'r4d-big'), 'มุมแย้งสองคู่ต่อกัน']], 'ไม่มีคู่มุมให้ใช้ → ลากเส้นขนานเพิ่ม', { W: 420, H: 298 }),
    h6dOld('ลากจุด E', el => el.append(lndZig([['แตะแสดงเส้นช่วย', st => st.aux], ['ทำให้ ∠AEC = 90°', st => st.x === 90], ['ทำให้มุมที่ A = มุมที่ C', st => st.a === st.c]]))),
    pgdShow('สี่เหลี่ยมคางหมู', { W: 360, H: 90, fig: lndT(180, 40, 'ABCD: AB // DC', H6C.ink, 'r4d-big') + lndT(180, 76, '∠A = 108°, ∠C = 64°', H6C.b), q: 'หา ∠D และ ∠B',
      steps: [{ w: '∠D = 180° − 108° = 72°', n: '∠A, ∠D ภายในข้างเดียวกัน (เส้นตัด AD)' }, { w: '∠B = 180° − 64° = 116°', n: '∠B, ∠C ภายในข้างเดียวกัน (เส้นตัด BC)', ans: 1 }], fin: 'ด้านที่ไม่ขนานทำหน้าที่เป็นเส้นตัด', say: 'มุมดีเจ็ดสิบสององศา มุมบีหนึ่งร้อยสิบหกองศา' }),
    pgdTry(L, 'โจทย์ผสม', 6)],

  8914: L => [
    h6dB('สมบัติไปข้างหน้า กับ บทกลับ', [[lndT(210, 40, 'ไปข้างหน้า: ℓ // m  →  มุมแย้งภายในเท่ากัน', H6C.b), 'รู้ว่าขนาน ใช้หามุม'], [lndT(210, 96, 'บทกลับ: มุมแย้งภายในเท่ากัน  →  ℓ // m', H6C.p), 'รู้มุม ใช้พิสูจน์ว่าขนาน'], [lndT(210, 152, 'ใช้ได้ทั้ง สมนัย แย้งภายใน แย้งภายนอก', H6C.g), 'เท่ากัน → ขนาน'], [lndT(210, 192, 'ภายใน/ภายนอกข้างเดียวกันรวม 180° → ขนาน', H6C.g), 'รวม 180° → ขนาน'], [lndT(210, 236, 'ภาพที่ดูขนาน ไม่ใช่หลักฐาน!', H6C.o, 'r4d-big'), 'ต้องมีมุมยืนยัน']], 'ขนาน → มุม  และ  มุม → ขนาน', { W: 420, H: 252 }),
    h6dOld('ไปข้างหน้าหรือบทกลับ', el => el.append(rjdPick('แต่ละประโยคใช้สมบัติแบบใด', [['รู้ว่า ℓ // m จึงได้มุม 3 = มุม 6', 0], ['มุม 2 = มุม 6 จึงสรุปว่า ℓ // m', 1], ['ℓ // m จึงได้มุม 4 + มุม 6 = 180°', 0], ['มุม 3 + มุม 5 = 180° จึงสรุปว่า ℓ // m', 1], ['มุม 1 = มุม 8 จึงสรุปว่า ℓ // m', 1], ['ℓ // m จึงได้มุม 2 = มุม 7', 0]], ['ขนาน → มุม', 'มุม → ขนาน'], i => ['เริ่มจากรู้ว่าขนาน', 'เริ่มจากมุม สรุปว่าขนาน', 'เริ่มจากรู้ว่าขนาน', 'เริ่มจากมุม', 'เริ่มจากมุม (แย้งภายนอก)', 'เริ่มจากรู้ว่าขนาน'][i]))),
    h6dOld('ทำให้มุมแย้งภายในเท่ากัน', el => el.append(lndBend('ai'))),
    h6dOld('ทำให้ภายในข้างเดียวกันรวม 180°', el => el.append(lndBend('ci'))),
    pgdTry(L, 'บทกลับ', 5)],

  8915: L => [
    h6dB('ขั้นตอนพิสูจน์ว่าเส้นขนาน', [[lndT(210, 36, '1. เขียนสิ่งที่กำหนดให้ และสิ่งที่ต้องพิสูจน์', H6C.b), 'รู้อะไร ต้องการอะไร'], [lndT(210, 80, '2. หาคู่มุมที่เท่ากัน (หรือรวม 180°) พร้อมเหตุผล', H6C.p), 'มุมตรงข้าม มุมบนเส้นตรง'], [lndT(210, 124, '3. สรุปว่าขนานด้วยบทกลับ', H6C.g), 'มุมแย้ง/สมนัยเท่ากัน → ขนาน'], [lndT(210, 168, 'ห้ามใช้ "เพราะเส้นขนาน" ก่อนพิสูจน์ได้!', H6C.o), 'ยังไม่รู้ว่าขนาน']], 'ทุกบรรทัดต้องมีเหตุผล', { W: 420, H: 186 }),
    h6dOld('เติมเหตุผล (บทกลับ)', el => el.append(lndProof(['ae', 'ci']))),
    h6dOld('เติมเหตุผลอีกสองข้อ', el => el.append(lndProof(['fw', 'pp']))),
    pgdTry(L, 'พิสูจน์หลายขั้น', 6)],

  8916: L => [
    h6dB('มุมภายในสามเหลี่ยมรวม 180°', [[lndIn(lnTri({ A: 'a', B: 'b', C: 'c' })), 'สามเหลี่ยม ABC'], [lndIn(lnTri({ par: 1, d: 'a', e: 'b' })), 'ลาก DE ผ่าน C ขนานกับ AB: ∠DCA = a, ∠ECB = b (มุมแย้ง)'], [lndT(210, 284, 'a + c + b = 180° (มุมตรงบน DE)', H6C.g, 'r4d-big'), 'มุมภายในสามเหลี่ยมรวมกันได้ 180°']], 'เส้นขนานช่วยพิสูจน์', { W: 420, H: 298 }),
    h6dOld('ลากจุดยอด C', el => el.append(lndTri([['ทำให้ ∠ACB = 90°', m => m.c === 90], ['ทำให้ ∠ACB เป็นมุมป้าน', m => m.c > 90], ['ทำให้ ∠A = ∠B', m => m.a === m.b]]))),
    pgdShow('มุมภายนอก', { W: 420, H: 250, fig: lndIn(lnTri({ A: '55°', C: '70°', ext: '?' })), q: '∠A = 55° และ ∠ACB = 70° หามุมภายนอกที่ B',
      steps: [{ w: '∠ABC = 180° − 55° − 70° = 55°', n: 'มุมภายในรวม 180°' }, { w: 'มุมภายนอก = 180° − 55° = 125°', n: 'มุมบนเส้นตรง' }, { w: '= 55° + 70° = 125°', n: 'มุมภายนอก = ผลบวกมุมภายในที่ไม่ประชิด', ans: 1 }], fin: 'มุมภายนอก = ผลบวกของมุมภายในที่ไม่ประชิด', say: 'หนึ่งร้อยยี่สิบห้าองศา' }),
    pgdTry(L, 'เส้นขนานกับสามเหลี่ยม', 7)]
};
LESSONS_M2C9.forEach(L => { const f = LND_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });

/* ---------- v492 ข้อเสนอ (ผู้ใช้: ไม่ชอบหน้า “แตะเลือกชนิดของมุม”) — 3 แบบ สลับด้วย KDA_V (window.__ANGV ตอนทดลอง)
   A ทีละมุม มีรูปมุมจริง · B คัดมุมเข้ากล่อง · C หมุนแขนมุมเอง ดูชนิดเปลี่ยนตามองศา ---------- */
let KDA_V = 'A';
const KDA_T = ['แหลม', 'ฉาก', 'ป้าน', 'ตรง'], KDA_C = ['#2F7BC0', '#1F9D6B', '#D9822B', '#7C5CE0'], KDA_W = ['น้อยกว่า 90°', 'เท่ากับ 90° พอดี', 'มากกว่า 90° แต่น้อยกว่า 180°', 'เท่ากับ 180° แขนทั้งสองเป็นเส้นตรงเดียวกัน'];
const kdaKind = d => d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : 3;
function kdaSVG(deg, sz = 220, o = {}) { const W = sz, H = deg > 90 ? sz * .62 : sz * .74, cx = deg > 90 ? W / 2 : W * .2, cy = H - 18, R = Math.min(W * (deg > 90 ? .42 : .7), H - 26), k = kdaKind(deg), col = o.col || KDA_C[k], a = deg * Math.PI / 180;
  const x2 = cx + R * Math.cos(a), y2 = cy - R * Math.sin(a), r = Math.max(22, R * .26), ax = cx + r * Math.cos(a), ay = cy - r * Math.sin(a), lx = cx + (r + 20) * Math.cos(a / 2), ly = cy - (r + 20) * Math.sin(a / 2);
  const arc = deg === 90 ? `<path d="M${cx + 18} ${cy}V${cy - 18}H${cx}" fill="none" stroke="${col}" stroke-width="3"/>` : `<path d="M${cx + r} ${cy}A${r} ${r} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="${col}" fill-opacity=".14" stroke="${col}" stroke-width="3"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="kda-svg" style="width:${o.w || W}px;max-width:100%">${arc}<line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#2B2550" stroke-width="4" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#2B2550" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="#2B2550"/>${o.lab === false ? '' : `<text x="${lx.toFixed(1)}" y="${(ly + 6).toFixed(1)}" text-anchor="middle" font-size="${o.fs || 22}" font-weight="800" fill="${col}">${deg}°</text>`}</svg>`; }
const kdaIcon = k => kdaSVG([45, 90, 130, 180][k], 70, { lab: false, w: 46, col: KDA_C[k] });
function kdaPick(cap, degs) { const v = (typeof window !== 'undefined' && window.__ANGV) || KDA_V; return v === 'B' ? kdaSort(cap, degs) : v === 'C' ? kdaTurn(cap) : kdaOne(cap, degs); }
function kdaOne(cap, degs) { const wrap = pgdWrap(), out = fNote2(), fig = h('div', { class: 'kda-fig' }), q = h('div', { class: 'kda-q' }), btns = h('div', { class: 'kda-btns' }), dots = h('div', { class: 'kda-dots' }), sum = h('div', { class: 'kda-sum' }); let i = 0, lock = false;
  const show = () => { const d = degs[i]; fig.innerHTML = kdaSVG(d, 340, { fs: 30 }); q.innerHTML = `มุม <b>${d}°</b> เป็นมุมชนิดใด`; dots.innerHTML = degs.map((_, j) => `<i class="${j < i ? 'd' : j === i ? 'on' : ''}"></i>`).join(''); btns.querySelectorAll('button').forEach(b => b.classList.remove('no', 'on')); lock = false; out.innerHTML = `มุมที่ ${i + 1} จาก ${degs.length}`; };
  KDA_T.forEach((t, k) => btns.append(h('button', { class: 'btn kda-b ia', style: { '--kc': KDA_C[k] }, html: `${kdaIcon(k)}<span>มุม${t}</span>`, onclick: e => { e.stopPropagation(); if (lock) return; const d = degs[i], r = kdaKind(d), b = e.currentTarget;
    if (k !== r) { sfx.no(); b.classList.add('no'); out.innerHTML = `ยังไม่ใช่ — มุม${t} ${KDA_W[k]} แต่มุมนี้ ${d}°`; return; }
    lock = true; b.classList.add('on'); sfx.pop(i + 2); out.innerHTML = `ถูกต้อง! ${d}° ${KDA_W[r]} → <b style="color:${KDA_C[r]}">มุม${t}</b>`; sum.insertAdjacentHTML('beforeend', `<span class="kda-chip" style="--kc:${KDA_C[r]}">${kdaSVG(d, 80, { lab: false, w: 44 })}${d}° ${t}</span>`);
    setTimeout(() => { if (++i < degs.length) show(); else { dots.innerHTML = degs.map(() => '<i class="d"></i>').join(''); out.innerHTML = 'ครบทุกมุมแล้ว ✓'; sfx.ok(); teachDone(wrap); } }, 1300); } })));
  wrap.append(h('div', { class: 'cap', html: cap }), h('div', { class: 'kda-one' }, fig, h('div', { class: 'kda-side' }, q, btns, dots)), sum, out); show(); return wrap; }
function kdaSort(cap, degs) { const wrap = pgdWrap(), out = fNote2(), top = h('div', { class: 'kda-tiles' }), bins = h('div', { class: 'kda-bins' }); let sel = null, n = 0;
  const tiles = degs.map((d, i) => { const t = h('button', { class: 'btn kda-tile ia', html: kdaSVG(d, 150, { w: 108, fs: 20 }), onclick: e => { e.stopPropagation(); if (t.classList.contains('ok')) return; tiles.forEach(x => x.classList.remove('sel')); t.classList.add('sel'); sel = i; sfx.pop(2); out.innerHTML = `เลือกมุม ${d}° แล้ว — แตะกล่องที่ใช่`; } }); top.append(t); return t; });
  const bx = KDA_T.map((t, k) => { const b = h('button', { class: 'btn kda-bin ia', style: { '--kc': KDA_C[k] }, html: `<span class="kda-bh">${kdaIcon(k)}มุม${t}</span><small>${KDA_W[k]}</small><span class="kda-in"></span>`, onclick: e => { e.stopPropagation(); if (sel == null) { out.innerHTML = 'แตะมุมด้านบนก่อน แล้วค่อยแตะกล่อง'; return; } const d = degs[sel];
      if (kdaKind(d) !== k) { sfx.no(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); out.innerHTML = `ยังไม่ใช่ — ${d}° ไม่ใช่มุม${t} (มุม${t} ${KDA_W[k]})`; return; }
      tiles[sel].classList.remove('sel'); tiles[sel].classList.add('ok'); b.querySelector('.kda-in').insertAdjacentHTML('beforeend', `<i>${d}°</i>`); sel = null; n++; sfx.pop(n + 2); out.innerHTML = `ถูกต้อง (${n}/${degs.length})`; if (n === degs.length) { sfx.ok(); out.innerHTML = 'คัดครบทุกมุมแล้ว ✓'; teachDone(wrap); } } }); bins.append(b); return b; });
  wrap.append(h('div', { class: 'cap', html: cap.replace('เป็นมุมชนิดใด', 'แตะมุม แล้วแตะกล่องชนิดของมุม') }), top, bins, out); return wrap; }
function kdaTurn(cap) { const wrap = pgdWrap(), out = fNote2(), W = 520, H = 300, cx = 260, cy = 262, R = 210; let deg = 40;
  const svg = h('div', { class: 'kda-turn' }), mis = [['ทำมุมแหลม', d => d > 0 && d < 90], ['ทำมุมฉาก 90°', d => d === 90], ['ทำมุมป้าน', d => d > 90 && d < 180], ['ทำมุมตรง 180°', d => d === 180]], el = h('div', { class: 'tg-mis seq' }, ...mis.map(([t], i) => h('span', { class: 'tg-mi', html: `<i class="tg-mn">${i + 1}</i>${t}` }))); let cur = 0;
  const mark = () => [...el.children].forEach((c, i) => { c.classList.toggle('cur', i === cur); c.classList.toggle('lock', i > cur); });
  const zone = (a0, a1, c) => { const p = a => [cx + R * Math.cos(a * Math.PI / 180), cy - R * Math.sin(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${c}" fill-opacity=".09"/>`; };
  const draw = () => { const k = kdaKind(deg), a = deg * Math.PI / 180, x2 = cx + R * Math.cos(a), y2 = cy - R * Math.sin(a), r = 60, ax = cx + r * Math.cos(a), ay = cy - r * Math.sin(a);
    let ticks = ''; for (let t = 0; t <= 180; t += 10) { const c = Math.cos(t * Math.PI / 180), s = Math.sin(t * Math.PI / 180), l = t % 30 ? 8 : 14; ticks += `<line x1="${(cx + (R + 4) * c).toFixed(1)}" y1="${(cy - (R + 4) * s).toFixed(1)}" x2="${(cx + (R + 4 + l) * c).toFixed(1)}" y2="${(cy - (R + 4 + l) * s).toFixed(1)}" stroke="#B9B2D6" stroke-width="2"/>`; }
    svg.innerHTML = `<svg viewBox="-20 -10 ${W + 40} ${H + 20}" class="kda-tsvg">${zone(0, 89.5, KDA_C[0])}${zone(90.5, 179.5, KDA_C[2])}<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - R}" stroke="${KDA_C[1]}" stroke-width="2" stroke-dasharray="6 6"/>${ticks}
      <text x="${cx + R * .62}" y="${cy - 40}" font-size="18" font-weight="800" fill="${KDA_C[0]}" text-anchor="middle">แหลม</text><text x="${cx - R * .62}" y="${cy - 40}" font-size="18" font-weight="800" fill="${KDA_C[2]}" text-anchor="middle">ป้าน</text>
      ${deg === 90 ? `<path d="M${cx + 26} ${cy}V${cy - 26}H${cx}" fill="none" stroke="${KDA_C[1]}" stroke-width="3.5"/>` : `<path d="M${cx + r} ${cy}A${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="${KDA_C[k]}" fill-opacity=".18" stroke="${KDA_C[k]}" stroke-width="3.5"/>`}
      <line x1="${cx - (deg === 180 ? 0 : 0)}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#2B2550" stroke-width="5" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#2B2550" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="#2B2550"/>
      <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="20" fill="#F08A24" fill-opacity=".2"/><circle class="kda-h" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="11" fill="#F08A24" stroke="#fff" stroke-width="3"/></svg>`;
    out.innerHTML = `<b style="font-size:1.35em;color:${KDA_C[k]}">${deg}° = มุม${KDA_T[k]}</b> · ${KDA_W[k]}`; };
  const setFrom = ev => { const s = svg.querySelector('svg'), pt = s.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const p = pt.matrixTransform(s.getScreenCTM().inverse()); let d = Math.round(Math.atan2(cy - p.y, p.x - cx) * 180 / Math.PI); if (d < 0) d = d < -90 ? 180 : 1; d = Math.max(1, Math.min(180, d)); if (Math.abs(d - 90) <= 3) d = 90; if (d >= 177) d = 180; deg = d; draw(); };
  svg.addEventListener('click', e => e.stopPropagation()); let drag = false; svg.addEventListener('pointerdown', e => { e.stopPropagation(); drag = true; svg.setPointerCapture && svg.setPointerCapture(e.pointerId); setFrom(e); });
  svg.addEventListener('pointermove', e => { if (drag) setFrom(e); }); svg.addEventListener('pointerup', e => { if (!drag) return; drag = false; if (cur < mis.length && mis[cur][1](deg)) { el.children[cur].classList.add('ok'); cur++; mark(); if (cur === mis.length) { sfx.ok(); teachDone(wrap); } else sfx.pop(cur + 3); } });
  wrap.classList.add('kda-tw'); wrap.append(h('div', { class: 'cap', html: 'ลากจุดสีส้ม หมุนแขนของมุม แล้วดูว่ามุมเปลี่ยนชนิดเมื่อไร' }), h('div', { class: 'kda-trow' }, svg, h('div', { class: 'kda-tcol' }, el, out))); mark(); draw(); return wrap; }
