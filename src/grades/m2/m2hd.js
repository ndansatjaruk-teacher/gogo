/* =========================================================
   ม.2 บทที่ 10 การให้เหตุผลทางเรขาคณิต — หน้าสอน (v340 · ผู้ใช้ขอ) × prefix grd · วางท้าย order.txt
   ลงมือเอง:
   ① grdLook  ภาพลวงตา 3 แบบ: ตอบก่อน แล้ววัดดู → ภาพที่เห็นไม่ใช่หลักฐาน
   ② grdBuild แตะเลือกขั้นตอนการสร้างตามลำดับ เห็นวงเวียนวาดทีละขั้น
   ③ grdEqui  ลากจุด P หาจุดที่ PA = PB หลาย ๆ จุด → อยู่บนเส้นแบ่งครึ่งตั้งฉาก (เหตุผลของการสร้าง)
   ④ grdSort  แตะเรียงบรรทัดของบทพิสูจน์
   ⑤ grdProof เติมเหตุผลแบบสองคอลัมน์
   ⑥ grdIso   ลากจุดยอด A: AB = AC ⇔ ∠B = ∠C
   ⑦ grdPar   ลากจุด D ของสี่เหลี่ยมด้านขนาน → ผืนผ้า ขนมเปียกปูน จัตุรัส ดูเส้นทแยงมุม
   ใช้ h6dB r4dShow f6dEq q5dChip g5dTry tgScene และ pgdTry pgdWrap pgdHandle pgdShow rjdPick txdBig txdIn lndZig (บทที่ 9)
   ========================================================= */
const grdT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const grdIn = svg => txdIn(svg);
const grdSc = svg => svg.replace(/class="t6-svg[^"]*"/, 'class="tg-scene"');

/* ---------- ① ภาพลวงตา ---------- */
const GRD_LOOK = [
  { q: 'เส้นสีฟ้าเส้นไหนยาวกว่า', opts: ['เส้นบน', 'เส้นล่าง', 'ยาวเท่ากัน'], ok: 2,
    svg: () => { const f = (y, out) => { const d = out ? -1 : 1; return `<path d="M110 ${y} H310" stroke="${GRC.ln}" stroke-width="4"/><path d="M${110 + d * 26} ${y - 22} L110 ${y} L${110 + d * 26} ${y + 22} M${310 - d * 26} ${y - 22} L310 ${y} L${310 - d * 26} ${y + 22}" fill="none" stroke="${GRC.ink}" stroke-width="3"/>`; }; return f(70, 0) + f(170, 1); },
    reveal: () => `<path d="M110 30 V210 M310 30 V210" stroke="${GRC.res}" stroke-width="2" stroke-dasharray="6 5"/>` + grdT(210, 232, 'วัดแล้วยาว 200 หน่วยเท่ากัน', GRC.res) },
  { q: 'วงกลมสีส้มวงไหนใหญ่กว่า', opts: ['วงซ้าย', 'วงขวา', 'ใหญ่เท่ากัน'], ok: 2,
    svg: () => { let s = ''; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; s += `<circle cx="${a4n(110 + 64 * Math.cos(a))}" cy="${a4n(120 + 64 * Math.sin(a))}" r="30" fill="#C9BFE6"/>`; } for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; s += `<circle cx="${a4n(310 + 34 * Math.cos(a))}" cy="${a4n(120 + 34 * Math.sin(a))}" r="8" fill="#C9BFE6"/>`; } return s + `<circle cx="110" cy="120" r="20" fill="#F08A24"/><circle cx="310" cy="120" r="20" fill="#F08A24"/>`; },
    reveal: () => `<path d="M90 214 H130 M290 214 H330" stroke="${GRC.res}" stroke-width="3"/>` + grdT(210, 238, 'วัดเส้นผ่านศูนย์กลางได้เท่ากัน', GRC.res) },
  { q: 'เส้นสีฟ้าสองเส้นนี้ขนานกันหรือไม่', opts: ['ขนานกัน', 'ไม่ขนาน', 'บอกไม่ได้'], ok: 0,
    svg: () => { let s = `<path d="M30 80 H390 M30 150 H390" stroke="${GRC.ln}" stroke-width="4"/>`; for (let x = 50; x < 380; x += 28) s += `<path d="M${x - 10} 64 L${x + 10} 96 M${x + 10} 134 L${x - 10} 166" stroke="${GRC.ink}" stroke-width="2.4"/>`; return s; },
    reveal: () => [70, 210, 350].map(x => `<path d="M${x} 80 V150" stroke="${GRC.res}" stroke-width="3"/>`).join('') + grdT(210, 200, 'วัดระยะห่างได้เท่ากันทุกจุด จึงขนานกัน', GRC.res) }];
function grdLook(list = GRD_LOOK) {
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), fig = h('div', { class: 'tg-board' }), row = h('div', { class: 'cy-tabs ia' }), tag = h('div', { class: 'tg-mis' }, ...list.map((_, i) => h('span', { class: 'tg-mi', html: `ภาพที่ ${i + 1}` }))); let r = 0, lock = false;
  const draw = rv => { fig.innerHTML = `<svg viewBox="0 0 420 250" class="tg-scene" aria-hidden="true">${list[r].svg()}${rv ? list[r].reveal() : ''}</svg>`; };
  const play = () => { lock = false; const R = list[r]; cap.innerHTML = `${R.q} — ตอบตามที่ตาเห็นก่อน แล้วค่อยวัด (ภาพที่ ${r + 1}/${list.length})`; draw(false); out.innerHTML = 'แตะคำตอบด้านล่าง';
    row.replaceChildren(...R.opts.map((t, i) => h('button', { class: 'btn cy-tab', onclick: e => { e.stopPropagation(); if (lock) return; lock = true; draw(true); tag.children[r].classList.add('ok'); (i === R.ok ? sfx.ok : sfx.pop)(3);
      out.innerHTML = `${i === R.ok ? 'ตาไม่หลอกคุณ!' : 'ตาหลอกเราได้!'} ${R.opts[R.ok]} — <b>ภาพที่เห็นไม่ใช่หลักฐาน</b> ต้องวัดหรือพิสูจน์`; if (++r < list.length) setTimeout(play, 2200); else teachDone(wrap); } }, t))); };
  wrap.append(cap, tag, row, fig, out); play(); return wrap; }

/* ---------- ② ขั้นตอนการสร้าง ---------- */
const GRD_FAKE = { pb: 'วัดความยาว AB ด้วยไม้บรรทัด แล้วหารสอง', ab: 'วัดมุมด้วยไม้โปรแทรกเตอร์ แล้วหารสอง', pp: 'กะด้วยสายตาให้ดูตั้งฉาก', pe: 'ลากจาก P ลงมาตรง ๆ ตามสายตา', cs: 'วัด AB ด้วยไม้บรรทัดแล้ววัด CD' };
const GRD_WHY = { pb: 'PA = PB = QA = QB (รัศมีเท่ากัน) → △APQ ≅ △BPQ (ด.ด.ด.) → … → AM = BM และ PQ ⊥ AB', ab: 'OX = OY, XZ = YZ, OZ ร่วม → △OXZ ≅ △OYZ (ด.ด.ด.) → ∠XOZ = ∠YOZ', pp: 'PX = PY, ZX = ZY, PZ ร่วม → △PXZ ≅ △PYZ (ด.ด.ด.) → มุมที่ P เท่ากันและรวม 180° → 90°', pe: 'PX = PY และ ZX = ZY → PZ เป็นเส้นแบ่งครึ่งตั้งฉากของ XY → PZ ⊥ เส้นตรง', cs: 'วงเวียนเก็บความยาว AB ไว้เป็นรัศมี จึงได้ CD = AB' };
function grdBuild(kind) { const S = GR_STEP[kind];
  const wrap = pgdWrap(), out = fNote2(), fig = h('div', { class: 'tg-board grd-con' }), cards = h('div', { class: 'grd-cards ia' }), list = h('ol', { class: 'grd-list' }); let k = 0;
  const draw = () => { fig.innerHTML = grdSc(grCon(kind, k)); };
  shuffle([...S, GRD_FAKE[kind]]).forEach(t => cards.append(h('button', { class: 'btn grd-card', html: t, onclick: e => { e.stopPropagation(); const b = e.currentTarget; if (b.disabled || k >= S.length) return;
    if (t !== S[k]) { sfx.no(); out.innerHTML = t === GRD_FAKE[kind] ? 'การสร้างใช้แค่วงเวียนและสันตรง ไม่ใช้การวัด' : `ยังไม่ใช่ขั้นนี้ — ตอนนี้ทำไปแล้ว ${k} ขั้น ต้องมีสิ่งที่ขั้นนี้ใช้ก่อน`; return; }
    b.disabled = true; b.classList.add('ok'); list.append(h('li', { html: t })); k++; sfx.pop(k + 2); draw(); out.innerHTML = `ขั้นที่ ${k} ✓`;
    if (k === S.length) { sfx.ok(); out.innerHTML = `สร้างเสร็จ ✓ <b>ทำไมถูก:</b> ${GRD_WHY[kind]}`; teachDone(wrap); } } })));
  wrap.append(h('div', { class: 'cap', html: `${GR_NAME[kind]} — แตะขั้นตอนตามลำดับ` }), h('div', { class: 'grd-row' }, fig, h('div', { class: 'grd-side' }, cards, list)), out); draw(); out.innerHTML = 'เริ่มจากขั้นแรก: ใช้วงเวียนกับจุดที่มีอยู่แล้ว'; return wrap; }

/* ---------- ③ PA = PB ---------- */
function grdEqui() { const A = [110, 196], B = [310, 196], U = 40, W = 420, H = 260;
  const dd = (p, q) => Math.round(Math.hypot(p[0] - q[0], p[1] - q[1]) / U * 10) / 10;
  return txdBig(tgScene({ W, H, st: { p: [150, 80], ys: [] }, cap: 'ลาก<b>จุดสีส้ม P</b> หาตำแหน่งที่ P อยู่ห่างจาก A และ B เท่ากัน (PA = PB) ให้ได้หลาย ๆ จุด',
    svg: st => { const P = st.p, eq = dd(P, A) === dd(P, B); let s = '';
      if (st.ys.length >= 3) s += `<path d="M210 14 V250" stroke="${GRC.res}" stroke-width="3"/>` + `<path d="M210 184 h12 v12" fill="none" stroke="${GRC.res}" stroke-width="2"/>`;
      s += st.ys.map(y => `<circle cx="210" cy="${y}" r="6" fill="${GRC.res}"/>`).join('') + grLine(A, B) + grLine(P, A, eq ? GRC.res : GRC.arc, 2.4, 1) + grLine(P, B, eq ? GRC.res : GRC.arc, 2.4, 1);
      s += grT((P[0] + A[0]) / 2 - 14, (P[1] + A[1]) / 2, `${dd(P, A)}`, eq ? GRC.res : GRC.arc, 'ln-lb', 'end') + grT((P[0] + B[0]) / 2 + 14, (P[1] + B[1]) / 2, `${dd(P, B)}`, eq ? GRC.res : GRC.arc, 'ln-lb', 'start') + grDot(A, 'A', -4, 26) + grDot(B, 'B', 4, 26) + grT(P[0], P[1] - 18, 'P', GRC.ink);
      return s + pgdHandle(P[0], P[1]); },
    drag: (pt, st) => { let x = Math.round(Math.max(30, Math.min(W - 30, pt[0]))); const y = Math.round(Math.max(24, Math.min(170, pt[1]))); if (Math.abs(x - 210) < 7) x = 210; const ys = x === 210 && !st.ys.some(v => Math.abs(v - y) < 24) ? [...st.ys, y] : st.ys; return { p: [x, y], ys }; },
    info: st => { const P = st.p, a = dd(P, A), b = dd(P, B); return st.ys.length >= 3 ? `พบ ${st.ys.length} จุด ทุกจุดอยู่บน<b>เส้นแบ่งครึ่งและตั้งฉากกับ AB</b> (เส้นสีเขียว) — เพราะ △PAM ≅ △PBM (ด.ด.ด.)` : `PA = ${a}&ensp;PB = ${b}&emsp;${a === b ? '<b style="color:#1B8862">PA = PB ✓</b>' : 'ยังไม่เท่ากัน'}`; },
    missions: [['ทำให้ PA = PB', st => st.ys.length >= 1], ['หาจุด P อื่นที่ PA = PB อีก 2 จุด', st => st.ys.length >= 3]] })); }

/* ---------- ④ เรียงบรรทัดบทพิสูจน์ ---------- */
const GRD_SORT = { bow: { fig: () => cgBow({ t1: { 0: 1, 2: 2 }, t2: { 0: 1, 2: 2 } }), given: 'AO = BO และ CO = DO', goal: 'AC = BD' }, kite: { fig: () => cgKite({ t1: { 0: 1, 1: 2 }, t2: { 0: 1, 1: 2 } }), given: 'AB = AD และ CB = CD', goal: '∠BAC = ∠DAC' }, par: { fig: () => lnFig({ th: 62, par: 1, nums: 1, hi: [1, 8] }), given: 'ℓ // m', goal: '∠1 = ∠8' } };
function grdSort(keys) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'cgd-pf' }), tag = h('div', { class: 'tg-mis' }, ...keys.map((_, i) => h('span', { class: 'tg-mi', html: `บทพิสูจน์ ${i + 1}` }))); let r = 0;
  const play = () => { const K = keys[r], P = GRD_SORT[K], S = GR_SEQ[K]; let n = 0; const ol = h('ol', { class: 'grd-list grd-proof' }), cards = h('div', { class: 'grd-cards ia' });
    shuffle(S.map((t, i) => [t, i])).forEach(([t, i]) => cards.append(h('button', { class: 'btn grd-card', html: t, onclick: e => { e.stopPropagation(); const b = e.currentTarget; if (b.disabled || n >= S.length) return;
      if (i !== n) { sfx.no(); out.innerHTML = i > n ? 'ยังเร็วไป — บรรทัดนี้ต้องใช้ผลจากบรรทัดก่อนหน้า' : 'ใส่ไปแล้ว'; return; }
      b.disabled = true; b.classList.add('ok'); ol.append(h('li', { html: t })); n++; sfx.pop(n + 2); out.innerHTML = `บรรทัดที่ ${n} ✓`;
      if (n === S.length) { tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = `พิสูจน์ได้ว่า <b>${P.goal}</b> ✓ จากสิ่งที่กำหนดให้ ไปสู่ข้อสรุปทีละขั้น`; if (++r < keys.length) setTimeout(play, 2000); else teachDone(wrap); } } })));
    area.replaceChildren(h('div', { class: 'cgd-pl' }, h('div', { class: 'tg-board cgd-fig', html: P.fig() }), h('div', { class: 'cgd-gv', html: `<b>กำหนดให้</b> ${P.given}<br><b>ต้องการพิสูจน์</b> ${P.goal}` })), h('div', { class: 'cgd-pr' }, ol, cards)); out.innerHTML = 'แตะบรรทัดที่ควรมาก่อน ทีละบรรทัด'; };
  wrap.append(h('div', { class: 'cap', html: 'เรียงบรรทัดของบทพิสูจน์ให้ถูกลำดับ' }), tag, area, out); play(); return wrap; }

/* ---------- ⑤ สองคอลัมน์ ---------- */
const GRD_PG = () => { const A = [60, 210], B = [290, 210], C = [360, 70], D = [130, 70]; return cgDraw([{ P: [A, B, C], N: ['A', 'B', 'C'], arcs: { 0: 1, 2: 2 } }, { P: [C, D, A], N: ['', 'D', ''], col: CGC.b, fill: CGC.bf, arcs: { 0: 1, 2: 2 } }], { W: 420, H: 250 }); };
const GRD_PF = {
  two1: { fig: GR_TWO[0].fig, given: 'AO = BO และ CO = DO', goal: 'AC = BD', rows: GR_TWO[0].rows, rs: ['given', 'vt', 'com', 'sas', 'asa', 'sss', 'cpct'] },
  two2: { fig: GR_TWO[1].fig, given: '∠BAC = ∠DAC และ ∠BCA = ∠DCA', goal: 'AB = AD', rows: GR_TWO[1].rows, rs: ['given', 'vt', 'com', 'sas', 'asa', 'sss', 'cpct'] },
  iso: { fig: () => cgIso({ t1: { 0: 1, 1: 2 }, t2: { 0: 1, 1: 2 } }), given: 'AB = AC และ D เป็นจุดกึ่งกลางของ BC', goal: '∠B = ∠C', rows: [['AB = AC', 'given'], ['BD = CD', 'given'], ['AD = AD', 'com'], ['△ABD ≅ △ACD', 'sss'], ['∠B = ∠C', 'cpct']], rs: ['given', 'vt', 'com', 'sas', 'sss', 'cpct', 'iso'] },
  bowp: { fig: () => cgBow({ t1: { 0: 1, 2: 2 }, t2: { 0: 1, 2: 2 } }), given: 'AO = BO และ CO = DO', goal: 'AC // BD', rows: [['AO = BO', 'given'], ['∠AOC = ∠BOD', 'vt'], ['CO = DO', 'given'], ['△AOC ≅ △BOD', 'sas'], ['∠OAC = ∠OBD', 'cpct'], ['AC // BD', 'cv']], rs: ['given', 'vt', 'com', 'sas', 'cpct', 'ai', 'cv'] },
  pg: { fig: GRD_PG, given: 'ABCD เป็นสี่เหลี่ยมด้านขนาน (AB // DC, AD // BC)', goal: 'AB = CD', rows: [['∠BAC = ∠DCA', 'ai'], ['AC = CA', 'com'], ['∠BCA = ∠DAC', 'ai'], ['△ABC ≅ △CDA', 'asa'], ['AB = CD', 'cpct']], rs: ['given', 'vt', 'com', 'ai', 'asa', 'sas', 'cpct'] } };
function grdProof(keys) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'cgd-pf' }), tag = h('div', { class: 'tg-mis' }, ...keys.map((_, i) => h('span', { class: 'tg-mi', html: `บทพิสูจน์ ${i + 1}` }))); let r = 0;
  const play = () => { const P = GRD_PF[keys[r]]; let n = 0; const tb = h('table', { class: 'cgd-tb' }), chips = h('div', { class: 'cgd-rs ia' });
    tb.append(h('tr', null, h('th', null, 'ข้อความ'), h('th', null, 'เหตุผล'))); const cells = P.rows.map(([s]) => { const td = h('td', { class: 'cgd-why', html: '?' }); tb.append(h('tr', null, h('td', { html: s }), td)); return td; });
    const mark = () => cells.forEach((c, i) => c.classList.toggle('cur', i === n));
    P.rs.forEach(k => chips.append(h('button', { class: 'btn pnd-tile cgd-r', 'data-k': k, html: GR_RS[k], onclick: e => { e.stopPropagation(); if (n >= P.rows.length) return; const [s, kk] = P.rows[n];
      if (k !== kk) { sfx.no(); out.innerHTML = kk === 'cpct' ? 'บรรทัดนี้มาหลังจากรู้ว่ารูปเท่ากันทุกประการแล้ว' : ['sas', 'asa', 'sss'].includes(kk) ? 'ดูสามบรรทัดก่อนหน้า: เป็นด้านหรือมุม และเรียงกันอย่างไร' : kk === 'cv' ? 'ได้มุมแย้งเท่ากันแล้ว ใช้บทกลับสรุปว่าขนาน' : `${s} — มาจากโจทย์ จากรูป หรือจากสมบัติ?`; return; }
      cells[n].innerHTML = GR_RS[k]; cells[n].classList.add('ok'); n++; sfx.pop(n + 2); mark(); out.innerHTML = `บรรทัดที่ ${n} ✓`;
      if (n === P.rows.length) { tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = `พิสูจน์ได้ว่า <b>${P.goal}</b> ✓`; if (++r < keys.length) setTimeout(play, 2000); else teachDone(wrap); } } })));
    area.replaceChildren(h('div', { class: 'cgd-pl' }, h('div', { class: 'tg-board cgd-fig', html: P.fig() }), h('div', { class: 'cgd-gv', html: `<b>กำหนดให้</b> ${P.given}<br><b>ต้องการพิสูจน์</b> ${P.goal}` })), h('div', { class: 'cgd-pr' }, tb, chips)); mark(); out.innerHTML = 'แตะเหตุผลของบรรทัดที่มีกรอบสีเหลือง ทีละบรรทัด'; };
  wrap.append(h('div', { class: 'cap', html: 'เติมเหตุผลให้ทุกบรรทัด (ข้อความ | เหตุผล)' }), tag, area, out); play(); return wrap; }

/* ---------- ⑥ สามเหลี่ยมหน้าจั่ว ---------- */
function grdIso() { const B = [110, 236], C = [310, 236], U = 40, W = 420, H = 260;
  const m = A => { const ab = Math.round(Math.hypot(A[0] - B[0], A[1] - B[1]) / U * 10) / 10, ac = Math.round(Math.hypot(A[0] - C[0], A[1] - C[1]) / U * 10) / 10, b = Math.round(Math.atan2(B[1] - A[1], A[0] - B[0]) / LN_RAD), c = Math.round(Math.atan2(C[1] - A[1], C[0] - A[0]) / LN_RAD); return { ab, ac, b, c, a: 180 - b - c }; };
  return txdBig(tgScene({ W, H, st: { a: [150, 100] }, cap: 'ลาก<b>จุดสีส้ม A</b> ดูความยาว AB, AC และขนาดของมุม B, C',
    svg: st => { const A = st.a, v = m(A), iso = v.ab === v.ac; return grdIn(cgDraw([{ P: [A, B, C], N: ['A', 'B', 'C'], ticks: iso ? { 0: 1, 2: 1 } : {}, arcs: v.b === v.c ? { 1: 1, 2: 1 } : {}, al: { 1: `${v.b}°`, 2: `${v.c}°` }, sl: { 0: v.ab, 2: v.ac } }], { W, H })) + pgdHandle(A[0], A[1]); },
    drag: (p, st) => { let x = Math.round(Math.max(60, Math.min(W - 60, p[0]))); const y = Math.round(Math.max(30, Math.min(196, p[1]))); if (Math.abs(x - 210) < 7) x = 210; return { a: [x, y] }; },
    info: st => { const v = m(st.a); return `AB = ${v.ab}&ensp;AC = ${v.ac}&ensp;∠B = ${v.b}°&ensp;∠C = ${v.c}°&emsp;${v.ab === v.ac ? '<b style="color:#1B8862">AB = AC ⇔ ∠B = ∠C ✓</b>' : 'ด้านไม่เท่ากัน มุมฐานก็ไม่เท่ากัน'}${v.ab === v.ac && v.b === 60 ? ' และเป็นสามเหลี่ยมด้านเท่า' : ''}`; },
    missions: [['ทำให้ AB = AC', st => { const v = m(st.a); return v.ab === v.ac; }], ['ทำให้ ∠B = ∠C = 60°', st => { const v = m(st.a); return v.b === 60 && v.c === 60; }]] })); }

/* ---------- ⑦ สี่เหลี่ยมด้านขนาน ---------- */
function grdPar() { const A = [70, 226], B = [230, 226], L = 160, W = 420, H = 260, U = 40;
  const fix = D => { let [x, y] = D; if (Math.abs(x - A[0]) < 7) x = A[0]; const ad = Math.hypot(x - A[0], y - A[1]); if (Math.abs(ad - L) < 7) { const k = L / ad; x = A[0] + (x - A[0]) * k; y = A[1] + (y - A[1]) * k; if (Math.abs(x - A[0]) < 1) x = A[0]; } return [Math.round(x * 10) / 10, Math.round(y * 10) / 10]; };
  const m = D => { const C = [B[0] + D[0] - A[0], B[1] + D[1] - A[1]], ad = Math.hypot(D[0] - A[0], D[1] - A[1]), ang = Math.round(Math.atan2(A[1] - D[1], D[0] - A[0]) / LN_RAD), ac = Math.hypot(C[0] - A[0], C[1] - A[1]), bd = Math.hypot(D[0] - B[0], D[1] - B[1]), u = [C[0] - A[0], C[1] - A[1]], w = [D[0] - B[0], D[1] - B[1]], cr = Math.round(Math.acos(Math.abs(u[0] * w[0] + u[1] * w[1]) / (ac * bd)) / LN_RAD);
    return { C, ad: Math.round(ad / U * 10) / 10, ang, ac: Math.round(ac / U * 10) / 10, bd: Math.round(bd / U * 10) / 10, cr, rect: ang === 90, rhom: Math.abs(ad - L) < .5 }; };
  return txdBig(tgScene({ W, H, st: { d: [140, 110] }, cap: 'ลาก<b>จุดสีส้ม D</b> เปลี่ยนรูปสี่เหลี่ยมด้านขนาน ABCD ดูด้าน มุม และเส้นทแยงมุม',
    svg: st => { const D = st.d, v = m(D), C = v.C, O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]; let s = grdIn(cgDraw([{ P: [A, B, C, D], N: ['A', 'B', 'C', 'D'], arcs: v.rect ? { 0: 'r' } : {}, ticks: v.rhom ? { 0: 1, 1: 1, 2: 1, 3: 1 } : {} }], { W, H }));
      s += grLine(A, C, GRC.arc, 2.2, 1) + grLine(B, D, GRC.arc, 2.2, 1) + cgTicks(A, O, 1, GRC.res) + cgTicks(O, C, 1, GRC.res) + cgTicks(B, O, 2, GRC.res) + cgTicks(O, D, 2, GRC.res) + grT(O[0] + 14, O[1] + 20, 'O', GRC.ink, 'ln-nm', 'start');
      return s + pgdHandle(D[0], D[1]); },
    drag: (p, st) => ({ d: fix([Math.max(30, Math.min(240, p[0])), Math.max(40, Math.min(196, p[1]))]) }),
    info: st => { const v = m(st.d); return `AB = 4&ensp;AD = ${v.ad}&ensp;∠A = ${v.ang}°&ensp;AC = ${v.ac}&ensp;BD = ${v.bd}&ensp;มุมที่ O = ${v.cr}°&emsp;AO = OC, BO = OD เสมอ${v.rect && v.rhom ? ' — <b>จัตุรัส</b>' : v.rect ? ' — <b>ผืนผ้า: AC = BD</b>' : v.rhom ? ' — <b>ขนมเปียกปูน: AC ⊥ BD</b>' : ''}`; },
    missions: [['ทำให้เป็นสี่เหลี่ยมผืนผ้า (∠A = 90°)', st => m(st.d).rect], ['ทำให้เป็นสี่เหลี่ยมขนมเปียกปูน (AD = AB)', st => m(st.d).rhom], ['ทำให้เป็นสี่เหลี่ยมจัตุรัส', st => { const v = m(st.d); return v.rect && v.rhom; }]] })); }

/* =========================================================
   หน้าสอนของแต่ละด่าน
   ========================================================= */
const GRD_TEACH = {
  9001: L => [
    h6dB('ภาษาเรขาคณิตพื้นฐาน', [[grDot([60, 50], 'A', 0, -14) + grdT(90, 56, 'จุด: บอกตำแหน่ง ไม่มีขนาด', H6C.b, 'r4d-sm', 'start'), '<b>จุด</b> ใช้ตัวอักษรภาษาอังกฤษตัวพิมพ์ใหญ่'], [grLine([60, 130], [200, 130], GRC.ln) + grDot([60, 130], 'A') + grDot([200, 130], 'B') + grdT(300, 136, 'ส่วนของเส้นตรง AB', H6C.b, 'r4d-sm'), 'มีจุดปลายสองจุด'],
      [grLine([60, 200], [380, 200], GRC.res) + lnChev(384, 200, [1, 0], 1, GRC.res) + grDot([60, 200], 'O') + grLine([60, 200], [200, 120], GRC.res) + lnArcP([60, 200], 0, 30, 34, GRC.arc) + grdT(250, 186, '∠ = รังสีสองเส้นที่มีจุดปลายร่วมกัน', H6C.p, 'r4d-sm'), '<b>มุม</b>: จุดปลายร่วมเรียกว่าจุดยอด']], 'จุด เส้น ส่วนของเส้นตรง รังสี มุม', { W: 420, H: 220 }),
    h6dOld('แตะเลือกชนิด', el => el.append(rjdPick('แต่ละข้อเป็นอะไร', [['ยาวไม่สิ้นสุดทั้งสองทาง', 0], ['มีจุดปลายสองจุด', 1], ['มีจุดปลายจุดเดียว', 2], ['ขอบโต๊ะด้านหนึ่ง', 1], ['แสงจากไฟฉาย', 2], ['เส้นจำนวนที่ไม่มีที่สิ้นสุด', 0]], ['เส้นตรง', 'ส่วนของเส้นตรง', 'รังสี'], i => ['ไม่มีจุดปลาย', 'วัดความยาวได้', 'เริ่มที่จุดหนึ่ง', 'มีปลายสองข้าง', 'เริ่มที่หลอดไฟ พุ่งไปทางเดียว', 'ยาวไปทั้งสองทาง'][i]))),
    pgdTry(L, 'ทบทวนพื้นฐาน', 3)],

  9002: L => [
    h6dB('สัญลักษณ์ที่ต้องอ่านเป็น', [[grdT(210, 32, '≅ เท่ากันทุกประการ', H6C.b) + grdT(210, 58, '// ขนาน    ⊥ ตั้งฉาก', H6C.b), 'สัญลักษณ์ความสัมพันธ์'], [grdT(210, 86, '∠ABC มุม ABC    △ABC สามเหลี่ยม ABC', H6C.p), 'สัญลักษณ์รูป'], [grdIn(cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 2: 'r' }, a2: { 2: 'r' } })).replace('<path', '<g transform="translate(60 96) scale(.75)"><path') + '</g>', 'บนรูป: ขีด = ด้านเท่า ส่วนโค้ง = มุมเท่า สี่เหลี่ยมเล็ก = มุมฉาก']], 'อ่านสัญลักษณ์และเครื่องหมายบนรูป', { W: 420, H: 300 }),
    h6dOld('อ่านถูกหรือผิด', el => el.append(rjdPick('แต่ละข้ออ่านถูกหรือผิด', [['AB // CD : AB ขนานกับ CD', 0], ['PQ ⊥ RS : PQ ยาวเท่ากับ RS', 1], ['△ABC ≅ △DEF : A สมนัยกับ D', 0], ['ขีดหนึ่งขีดบนสองด้าน : สองด้านยาวเท่ากัน', 0], ['∠ABC : มุมที่จุด A', 1], ['ลูกศรบนสองเส้น : สองเส้นขนานกัน', 0]], ['ถูก', 'ผิด'], i => ['// คือขนาน', '⊥ คือตั้งฉาก', 'ตัวแรกคู่ตัวแรก', 'ขีดจำนวนเท่ากัน', 'จุดยอดคือ B (ตัวกลาง)', 'ลูกศรแบบเดียวกัน'][i]))),
    pgdTry(L, 'สัญลักษณ์', 4)],

  9003: L => [
    h6dB('สังเกต คาดเดา พิสูจน์', [[grdT(210, 40, 'สังเกต: วัดมุม 5 สามเหลี่ยม ได้ 180° ทุกรูป', H6C.b), 'ดูจากตัวอย่าง'], [grdT(210, 90, 'คาดเดา: "มุมภายในสามเหลี่ยมรวม 180°" (อุปนัย)', H6C.p), 'อาจถูกหรือผิดก็ได้'], [grdT(210, 140, 'พิสูจน์: ใช้เส้นขนานและมุมแย้ง (นิรนัย)', H6C.g), 'ยืนยันได้ทุกรูป'], [grdT(210, 196, 'ตัวอย่างค้านตัวเดียว ล้มข้อคาดเดาได้', H6C.o, 'r4d-big'), 'ข้อความ "ทุก…" ต้องจริงทุกกรณี']], 'อุปนัย = จากตัวอย่าง  นิรนัย = จากสิ่งที่ยอมรับ', { W: 420, H: 214 }),
    h6dOld('ตาหลอกเราได้', el => el.append(grdLook())),
    h6dOld('อุปนัยหรือนิรนัย', el => el.append(rjdPick('แต่ละข้อเป็นการให้เหตุผลแบบใด', [['วัดมุม 10 รูปแล้วสรุปว่าจริงเสมอ', 0], ['ใช้สมบัติมุมตรงข้ามพิสูจน์ ∠1 = ∠3', 1], ['เห็นแบบรูป 2, 4, 6, 8 แล้วเดาว่าตัวถัดไปคือ 10', 0], ['มุมตรงรวม 180° จึงได้ x = 180 − 70', 1], ['ทดลองพับกระดาษ 5 ครั้งแล้วสรุป', 0], ['ใช้ ด.ม.ด. แสดงว่าสามเหลี่ยมเท่ากันทุกประการ', 1]], ['อุปนัย', 'นิรนัย'], i => ['สรุปจากตัวอย่าง', 'ใช้สมบัติที่ยอมรับ', 'เดาจากแบบรูป', 'ใช้สมบัติที่ยอมรับ', 'สรุปจากการทดลอง', 'ใช้เงื่อนไขที่พิสูจน์แล้ว'][i]))),
    pgdTry(L, 'สังเกต คาดเดา พิสูจน์', 4)],

  9004: L => [
    h6dB('ถ้า…แล้ว…', [[grdT(210, 40, 'ถ้า ℓ // m แล้วมุมแย้งเท่ากัน', H6C.ink, 'r4d-big'), 'ข้อความแบบ ถ้า…แล้ว…'], [grdT(110, 90, 'เหตุ: ℓ // m', H6C.b) + grdT(310, 90, 'ผล: มุมแย้งเท่ากัน', H6C.p), 'หลัง "ถ้า" คือเหตุ หลัง "แล้ว" คือผล'], [grdT(210, 140, 'บทกลับ: ถ้ามุมแย้งเท่ากัน แล้ว ℓ // m', H6C.g), 'สลับเหตุกับผล'], [grdT(210, 190, 'ระวัง: ข้อความจริง บทกลับอาจไม่จริง', H6C.o, 'r4d-big'), 'เช่น จัตุรัส → มุมฉาก 4 มุม แต่บทกลับไม่จริง']], 'เหตุ → ผล  และบทกลับ', { W: 420, H: 208 }),
    h6dOld('บทกลับจริงหรือไม่', el => el.append(rjdPick('บทกลับของแต่ละข้อเป็นจริงหรือไม่', [['ถ้า ℓ // m แล้วมุมสมนัยเท่ากัน', 0], ['ถ้าเป็นจัตุรัส แล้วด้านเท่ากันทุกด้าน', 1], ['ถ้า AB = AC แล้ว ∠B = ∠C (ใน △ABC)', 0], ['ถ้าเป็นมุมตรงข้าม แล้วเท่ากัน', 1], ['ถ้าเป็นสามเหลี่ยมด้านเท่า แล้วมุมเป็น 60° ทุกมุม', 0], ['ถ้าเป็นจัตุรัส แล้วเป็นผืนผ้า', 1]], ['บทกลับจริง', 'บทกลับไม่จริง'], i => ['มุมสมนัยเท่ากัน → ขนาน', 'ขนมเปียกปูนด้านเท่ากันแต่ไม่ใช่จัตุรัส', 'มุมฐานเท่ากัน → ด้านเท่ากัน', 'มุมที่เท่ากันไม่จำเป็นต้องอยู่ตรงข้าม', 'มุม 60° ทุกมุม → ด้านเท่า', 'ผืนผ้า 2 × 5 ไม่ใช่จัตุรัส'][i]))),
    pgdTry(L, 'เหตุและผล', 4)],

  9005: L => [
    h6dB('สมบัติที่ใช้เป็นเหตุผลได้เลย', [[grdIn(lnStraight(120, 'a', 'b')).replace('<path', '<g transform="translate(0 -20) scale(.55)"><path') + '</g>' + grdT(110, 92, 'a + b = 180°', H6C.b), 'มุมบนเส้นตรง'], [grdIn(lnCross(40, 'c', 'd')).replace('<path', '<g transform="translate(210 -10) scale(.55)"><path') + '</g>' + grdT(316, 110, 'c = d', H6C.p), 'มุมตรงข้าม'], [grdT(110, 170, 'รอบจุด 360°', H6C.g, 'r4d-big'), 'มุมรอบจุด'], [grdT(310, 170, 'ในสามเหลี่ยม 180°', H6C.g, 'r4d-big'), 'มุมภายในสามเหลี่ยม'], [grdT(210, 214, 'ℓ // m → มุมแย้ง/สมนัยเท่ากัน ภายในข้างเดียวกันรวม 180°', H6C.o, 'r4d-sm'), 'สมบัติเส้นขนาน (บทที่ 9)']], 'เครื่องมือพื้นฐานของการพิสูจน์', { W: 420, H: 230 }),
    pgdShow('พิสูจน์ว่ามุมตรงข้ามเท่ากัน', { W: 380, H: 200, fig: grdIn(lnCross(40, '∠1', '∠3')) + grdT(170, 50, '∠2', GRC.ink, 'r4d-sm'), q: 'เส้นตรงสองเส้นตัดกัน แสดงว่า ∠1 = ∠3',
      steps: [{ w: '∠1 + ∠2 = 180°', n: 'มุมบนเส้นตรง' }, { w: '∠2 + ∠3 = 180°', n: 'มุมบนเส้นตรง' }, { w: '∠1 = 180° − ∠2 = ∠3', n: 'สมบัติของการเท่ากัน', ans: 1 }], fin: 'มุมตรงข้ามเท่ากัน พิสูจน์จากมุมบนเส้นตรง', say: 'มุมหนึ่งเท่ากับมุมสาม' }),
    pgdTry(L, 'สมบัติพื้นฐาน', 5)],

  9006: L => [
    h6dB('การสร้างทางเรขาคณิต', [[grdT(210, 40, 'ใช้วงเวียน + สันตรงเท่านั้น', H6C.b, 'r4d-big'), 'สันตรงใช้ลากเส้น ไม่ใช้วัด'], [grdT(210, 90, 'วงเวียน: เขียนส่วนโค้ง และ "ถ่าย" ความยาว', H6C.p), 'จุดบนส่วนโค้งห่างจากจุดศูนย์กลางเท่ากันทุกจุด'], [grdT(210, 140, 'ทุกขั้นตอนมีเหตุผลรองรับ', H6C.g, 'r4d-big'), 'อธิบายได้ด้วยความเท่ากันทุกประการ']], 'วงเวียนและสันตรง', { W: 420, H: 160 }),
    h6dOld('สร้างส่วนของเส้นตรงยาวเท่ากัน', el => el.append(grdBuild('cs'))),
    h6dOld('แบ่งครึ่งส่วนของเส้นตรง', el => el.append(grdBuild('pb'))),
    pgdTry(L, 'สร้างส่วนของเส้นตรง', 4)],

  9007: L => [
    h6dOld('แบ่งครึ่งมุม', el => el.append(grdBuild('ab'))),
    h6dB('มุมที่สร้างได้ด้วยวงเวียน', [[grdT(210, 36, '60°: สามเหลี่ยมด้านเท่า (รัศมีเดิมสามครั้ง)', H6C.b), 'มุมพื้นฐาน'], [grdT(210, 76, '30° = แบ่งครึ่ง 60°', H6C.p), 'แบ่งครึ่ง'], [grdT(210, 116, '90°: สร้างเส้นตั้งฉาก   45° = แบ่งครึ่ง 90°', H6C.g), 'ตั้งฉากแล้วแบ่งครึ่ง'], [grdT(210, 156, '120° = 60° + 60°   135° = 90° + 45°', H6C.o), 'นำมุมมาต่อกัน']], 'สร้าง แบ่งครึ่ง ต่อกัน', { W: 420, H: 172 }),
    pgdTry(L, 'สร้างมุม', 5)],

  9008: L => [
    h6dOld('ตั้งฉากที่จุดบนเส้นตรง', el => el.append(grdBuild('pp'))),
    h6dOld('ตั้งฉากจากจุดภายนอก', el => el.append(grdBuild('pe'))),
    h6dB('สร้างเส้นขนานผ่านจุด P', [[grdIn(lnFig({ th: 58, par: 1, names: { l: 'เส้นใหม่', m: 'ℓ', t: '' }, lab: { 2: 'ก', 6: 'ก' }, hi: [2, 6] })), 'ลากเส้นตัดผ่าน P แล้วสร้างมุมที่ P ให้เท่ากับมุมที่ ℓ (มุมสมนัย)'], [grdT(210, 290, 'มุมสมนัยเท่ากัน → ขนาน (บทกลับ)', H6C.g, 'r4d-big'), 'เหตุผลของการสร้าง']], 'ใช้การสร้างมุมให้เท่ากัน', { W: 420, H: 304 }),
    pgdTry(L, 'ตั้งฉากและขนาน', 5)],

  9009: L => [
    h6dOld('จุดที่ห่างจาก A และ B เท่ากัน', el => el.append(grdEqui())),
    pgdShow('ทำไมแบ่งครึ่งมุมได้', { W: 420, H: 280, fig: grdIn(grCon('ab', 3)), q: 'อธิบายว่าทำไม OZ แบ่งครึ่ง ∠XOY',
      steps: [{ w: 'OX = OY', n: 'รัศมีเดียวกันจาก O' }, { w: 'XZ = YZ', n: 'รัศมีเท่ากันจาก X และ Y' }, { w: 'OZ = OZ', n: 'ด้านร่วม' }, { w: '△OXZ ≅ △OYZ', n: 'ด.ด.ด.' }, { w: '∠XOZ = ∠YOZ', n: 'ส่วนที่สมนัยกัน', ans: 1 }], fin: 'ทุกการสร้างอธิบายด้วยความเท่ากันทุกประการ', say: 'มุมเอ็กซ์โอแซดเท่ากับมุมวายโอแซด' }),
    pgdTry(L, 'เหตุผลของการสร้าง', 5)],

  9010: L => [
    h6dB('อ่านโจทย์พิสูจน์', [[grdT(210, 36, '"กำหนดให้ AB = AC และ AD แบ่งครึ่ง ∠BAC', H6C.ink), 'อ่านโจทย์ทั้งประโยค'], [grdT(210, 66, 'จงพิสูจน์ว่า BD = CD"', H6C.ink), ''], [grdT(210, 110, 'กำหนดให้ → ใส่เครื่องหมายบนรูป', H6C.b), 'ขีดบน AB, AC ส่วนโค้งที่มุม A'], [grdT(210, 150, 'ต้องการพิสูจน์ → เป้าหมาย (ห้ามใช้เป็นเหตุผล)', H6C.p), 'ยังไม่รู้ว่าจริง'], [grdT(210, 190, 'ชนิดโจทย์: ด้านเท่ากัน → หาสามเหลี่ยมที่เท่ากันทุกประการ', H6C.g, 'r4d-sm'), 'วางแผนจากสิ่งที่ต้องพิสูจน์']], 'รู้อะไร ต้องการอะไร ใช้อะไรเชื่อม', { W: 420, H: 206 }),
    h6dOld('กำหนดให้ หรือ ต้องพิสูจน์', el => el.append(rjdPick('โจทย์: "กำหนดให้ AO = BO และ CO = DO (AB ตัด CD ที่ O) จงพิสูจน์ว่า AC // BD" แต่ละข้อเป็นอะไร', [['AO = BO', 0], ['AC // BD', 1], ['CO = DO', 0], ['AB ตัด CD ที่ O', 0], ['∠OAC = ∠OBD (ต้องพิสูจน์ระหว่างทาง)', 1], ['△AOC ≅ △BOD (ต้องพิสูจน์ระหว่างทาง)', 1]], ['รู้แล้ว (ใช้ได้เลย)', 'ยังต้องพิสูจน์'], i => ['โจทย์บอก', 'เป้าหมาย', 'โจทย์บอก', 'โจทย์บอก', 'ต้องได้จาก ≅ ก่อน', 'ต้องหาส่วนที่เท่ากันก่อน'][i]))),
    pgdTry(L, 'อ่านโจทย์', 5)],

  9011: L => [
    h6dB('เหตุผลที่ใช้บ่อย', [[grdT(210, 34, 'กำหนดให้ — โจทย์บอก', H6C.b), ''], [grdT(210, 70, 'ด้านร่วม — ด้านเดียวกันของสองรูป', H6C.p), ''], [grdT(210, 106, 'มุมตรงข้ามเท่ากัน — เส้นตรงสองเส้นตัดกัน', H6C.g), ''], [grdT(210, 142, 'มุมแย้ง/สมนัยเท่ากัน — มีเส้นขนาน', H6C.o), ''], [grdT(210, 178, 'ส่วนที่สมนัยกันเท่ากัน — หลังพิสูจน์ ≅ แล้ว', H6C.b), 'ห้ามใช้ก่อนพิสูจน์ ≅']], 'ทุกบรรทัดต้องมีเหตุผล', { W: 420, H: 194 }),
    h6dOld('จับคู่ข้อความกับเหตุผล', el => el.append(rjdPick('จากรูปว่าวและรูปผีเสื้อ แต่ละบรรทัดใช้เหตุผลใด', [['AC = AC (รูปว่าว)', 1], ['∠AOC = ∠BOD (รูปผีเสื้อ)', 2], ['AB = AD (โจทย์บอก)', 0], ['BD = BD (ด้านของสองรูป)', 1], ['∠1 = ∠3 (เส้นสองเส้นตัดกัน)', 2], ['CO = DO (โจทย์บอก)', 0]], ['กำหนดให้', 'ด้านร่วม', 'มุมตรงข้าม'], i => ['ด้านของทั้งสองรูป', 'ที่จุดตัด O', 'โจทย์บอก', 'ด้านร่วม', 'มุมตรงข้าม', 'โจทย์บอก'][i]))),
    pgdTry(L, 'เหตุผลจากรูป', 5)],

  9012: L => [
    h6dB('จากสิ่งที่รู้ ไปสู่สิ่งที่ต้องการ', [[grdT(210, 36, '① กำหนดให้', H6C.b, 'r4d-big'), 'เริ่มจากสิ่งที่รู้'], [grdT(210, 76, '② หาส่วนที่เท่ากันเพิ่ม (มุมตรงข้าม ด้านร่วม)', H6C.p), 'ให้ครบสามคู่'], [grdT(210, 116, '③ สรุปว่าเท่ากันทุกประการ (ด.ม.ด. ฯลฯ)', H6C.g), 'บอกเงื่อนไข'], [grdT(210, 156, '④ สรุปสิ่งที่ต้องพิสูจน์ (ส่วนที่สมนัย)', H6C.o), 'บรรทัดสุดท้าย']], 'ลำดับต้องถูก ใช้สิ่งที่ยังไม่ได้พิสูจน์ไม่ได้', { W: 420, H: 172 }),
    h6dOld('เรียงบทพิสูจน์', el => el.append(grdSort(['bow', 'kite']))),
    pgdTry(L, 'ลำดับขั้น', 5)],

  9013: L => [
    h6dB('การพิสูจน์แบบสองคอลัมน์', [[`<rect x="40" y="20" width="340" height="150" rx="10" fill="#fff" stroke="#E4DDF6" stroke-width="2"/><path d="M200 20 V170 M40 50 H380" stroke="#E4DDF6" stroke-width="2"/>` + grdT(120, 42, 'ข้อความ', '#6B6390', 'r4d-sm') + grdT(290, 42, 'เหตุผล', '#6B6390', 'r4d-sm'), 'ซ้าย = ข้อความ ขวา = เหตุผล'], [grdT(120, 82, 'AO = BO', H6C.ink) + grdT(290, 82, 'กำหนดให้', H6C.b) + grdT(120, 116, '∠AOC = ∠BOD', H6C.ink) + grdT(290, 116, 'มุมตรงข้าม', H6C.p) + grdT(120, 150, '△AOC ≅ △BOD', H6C.ink) + grdT(290, 150, 'ด.ม.ด.', H6C.g), 'บรรทัดต่อบรรทัด']], 'ข้อความ | เหตุผล', { W: 420, H: 186 }),
    h6dOld('เติมเหตุผลสองคอลัมน์', el => el.append(grdProof(['two1', 'two2']))),
    pgdTry(L, 'สองคอลัมน์', 5)],

  9014: L => [
    h6dB('ต้องพิสูจน์อะไร → ใช้อะไร', [[grdT(210, 34, 'ด้านเท่ากัน / มุมเท่ากัน → สามเหลี่ยมที่เท่ากันทุกประการ', H6C.b, 'r4d-sm'), 'แล้วใช้ส่วนที่สมนัย'], [grdT(210, 72, 'เส้นขนาน → มุมแย้ง/สมนัยเท่ากัน (บทกลับ)', H6C.p, 'r4d-sm'), ''], [grdT(210, 110, 'ตั้งฉาก → มุมคู่เท่ากันและรวมเป็นมุมตรง', H6C.g, 'r4d-sm'), ''], [grdT(210, 148, 'เท่ากันทุกประการ → หาสามคู่ตามเงื่อนไข', H6C.o, 'r4d-sm'), ''], [grdT(210, 190, 'ไม่มีคู่ให้ใช้? → ลากเส้นช่วย', H6C.ink, 'r4d-big'), 'เส้นทแยงมุม เส้นขนาน เส้นแบ่งครึ่ง']], 'ดูเป้าหมายก่อนเลือกเครื่องมือ', { W: 420, H: 206 }),
    h6dOld('เลือกเครื่องมือ', el => el.append(rjdPick('ต้องการพิสูจน์แต่ละข้อ ควรใช้อะไรเป็นหลัก', [['AB = CD', 0], ['ℓ // m', 1], ['∠ABD = ∠CBD', 0], ['AD ⊥ BC', 2], ['PQ // RS', 1], ['KL ⊥ MN', 2]], ['ใช้ ≅', 'มุมแย้ง', 'มุมตรง'], i => ['สามเหลี่ยมที่เท่ากันทุกประการ แล้วใช้ด้านที่สมนัยกัน', 'มุมแย้ง/สมนัยเท่ากัน → ขนาน (บทกลับ)', 'มุมที่สมนัยกันของสามเหลี่ยมที่เท่ากันทุกประการ', 'มุมคู่ที่ D เท่ากันและรวมเป็นมุมตรง จึงเป็น 90°', 'บทกลับของเส้นขนาน', 'มุมคู่เท่ากันและรวมเป็นมุมตรง'][i]))),
    pgdTry(L, 'เลือกสมบัติ', 6)],

  9015: L => [
    h6dB('สามเหลี่ยมหน้าจั่ว', [[grdIn(cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 1: 1 }, a2: { 1: 1 } })), 'AB = AC'], [grdT(200, 278, 'AB = AC  ⇔  ∠B = ∠C', H6C.p, 'r4d-big'), 'มุมที่ฐานเท่ากัน และบทกลับก็จริง'], [grdT(200, 314, 'เส้นแบ่งครึ่งมุมยอด ⊥ ฐาน และแบ่งครึ่งฐาน', H6C.g), 'พิสูจน์ด้วย △ABD ≅ △ACD']], 'หน้าจั่ว: ด้านเท่า ⇔ มุมฐานเท่า', { W: 400, H: 330 }),
    h6dOld('ลากจุดยอด A', el => el.append(grdIso())),
    pgdShow('ด้านกับมุม', { W: 360, H: 90, fig: grdT(180, 40, '△ABC: ∠A = 75°, ∠B = 45°', H6C.ink, 'r4d-big') + grdT(180, 76, 'ด้านใดยาวที่สุด', H6C.b), q: 'หาด้านที่ยาวที่สุด',
      steps: [{ w: '∠C = 180° − 75° − 45° = 60°', n: 'มุมภายในรวม 180°' }, { w: 'มุมใหญ่สุดคือ ∠A = 75°', n: '' }, { w: 'ด้านยาวสุดคือ BC', n: 'ด้านตรงข้ามมุมใหญ่สุด', ans: 1 }], fin: 'มุมใหญ่อยู่ตรงข้ามด้านยาว', say: 'บีซียาวที่สุด' }),
    pgdTry(L, 'สมบัติสามเหลี่ยม', 5)],

  9016: L => [
    h6dOld('พิสูจน์เกี่ยวกับสามเหลี่ยม', el => el.append(grdProof(['iso', 'bowp']))),
    pgdShow('แผนการพิสูจน์', { W: 400, H: 256, fig: grdIn(cgIso({ t1: { 0: 1 }, t2: { 0: 1 }, a1: { 0: 1 }, a2: { 0: 1 } })), q: 'AB = AC และ AD แบ่งครึ่ง ∠BAC จงพิสูจน์ว่า AD ⊥ BC',
      steps: [{ w: '△ABD ≅ △ACD', n: 'ด.ม.ด. (AB = AC, มุมที่ A, AD ร่วม)' }, { w: '∠ADB = ∠ADC', n: 'ส่วนที่สมนัยกัน' }, { w: '∠ADB + ∠ADC = 180°', n: 'มุมบนเส้นตรง' }, { w: '∠ADB = 90° จึงได้ AD ⊥ BC', n: '', ans: 1 }], fin: 'พิสูจน์ตั้งฉาก: มุมคู่เท่ากัน + รวม 180°', say: 'เอดีตั้งฉากกับบีซี' }),
    pgdTry(L, 'พิสูจน์สามเหลี่ยม', 6)],

  9017: L => [
    h6dB('เส้นช่วย', [[grdT(210, 36, 'มุมในสามเหลี่ยม → ลากผ่านจุดยอด ขนานกับฐาน', H6C.b, 'r4d-sm'), ''], [grdT(210, 76, 'มุมในสี่เหลี่ยม → ลากเส้นทแยงมุม', H6C.p, 'r4d-sm'), ''], [grdT(210, 116, 'หน้าจั่ว/ว่าว → ลากเส้นแบ่งครึ่งหรือเส้นทแยงมุม', H6C.g, 'r4d-sm'), ''], [grdT(210, 156, 'มุมระหว่างเส้นขนาน → ลากเส้นขนานผ่านจุดหักมุม', H6C.o, 'r4d-sm'), ''], [grdT(210, 196, 'เส้นช่วยสร้างคู่มุมหรือสามเหลี่ยมใหม่ให้ใช้', H6C.ink), 'เลือกเส้นที่ทำให้ใช้สมบัติที่รู้ได้']], 'ไม่มีคู่ให้ใช้ → สร้างเอง', { W: 420, H: 212 }),
    h6dOld('ลากจุด E (เส้นช่วยขนาน)', el => el.append(lndZig([['แตะแสดงเส้นช่วย', st => st.aux], ['ทำให้ ∠AEC = 90°', st => st.x === 90], ['ทำให้มุมที่ A = มุมที่ C', st => st.a === st.c]]))),
    pgdShow('มุมภายในรูปหลายเหลี่ยม', { W: 360, H: 90, fig: grdT(180, 40, 'รูป n เหลี่ยม', H6C.ink, 'r4d-big') + grdT(180, 76, 'ลากเส้นทแยงมุมจากจุดยอดเดียว', H6C.b), q: 'หาผลรวมมุมภายในของรูปหกเหลี่ยม',
      steps: [{ w: 'ได้สามเหลี่ยม 6 − 2 = 4 รูป', n: 'เส้นทแยงมุมจากจุดยอดเดียว' }, { w: '4 × 180° = 720°', n: 'สามเหลี่ยมละ 180°', ans: 1 }], fin: 'ผลรวม = (n − 2) × 180°', say: 'เจ็ดร้อยยี่สิบองศา' }),
    pgdTry(L, 'หลายขั้น เส้นช่วย', 6)],

  9018: L => [
    h6dB('สมบัติของรูปสี่เหลี่ยม', [[grdIn(GRD_PG()), 'สี่เหลี่ยมด้านขนาน ABCD กับเส้นทแยงมุม AC'], [grdT(210, 272, 'ด้านตรงข้ามยาวเท่ากัน มุมตรงข้ามเท่ากัน เส้นทแยงมุมแบ่งครึ่งกัน', H6C.p, 'r4d-sm'), 'พิสูจน์จาก △ABC ≅ △CDA'], [grdT(210, 304, 'ผืนผ้า: ทแยงยาวเท่ากัน   ขนมเปียกปูน: ทแยงตั้งฉาก', H6C.g, 'r4d-sm'), 'สมบัติเพิ่มของรูปพิเศษ']], 'ใช้เส้นทแยงมุมแบ่งเป็นสามเหลี่ยม', { W: 420, H: 320 }),
    h6dOld('ลากจุด D', el => el.append(grdPar())),
    h6dOld('พิสูจน์ด้านตรงข้ามเท่ากัน', el => el.append(grdProof(['pg']))),
    pgdTry(L, 'รูปสี่เหลี่ยม', 7)]
};
LESSONS_M2C10.forEach(L => { const f = GRD_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
