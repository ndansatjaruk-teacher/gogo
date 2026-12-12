/* =========================================================
   ม.3 บทที่ 7 ระบบสมการเชิงเส้นสองตัวแปร — ด่าน 3701–3716 + บอส 3717 (v371 · ผู้ใช้ขอ · prefix lsy · เมือง 123)
   ตามแผน 16 ด่านของผู้ใช้: เข้าใจ 1–5 (สมการสองตัวแปร → คำตอบ → หลายคู่/กราฟ → ระบบ → คำตอบของระบบ)
     แก้ 6–14 (v373: คำตอบ 3 แบบ ตัด/ขนาน/ทับ → แก้ด้วยกราฟหาคำตอบเดียว → จัดรูป → แทนค่า → ฝึกแทนค่า → แนวคิดกำจัด → กำจัด → ผสม → ตรวจคำตอบ/จับผิด)
     โจทย์ปัญหา 15–16 (แปลงโจทย์เป็นระบบ → ประยุกต์ พร้อมตรวจความสมเหตุสมผล)
   เน้น 3 เรื่องที่ผู้ใช้ขอ: ระบบมีคำตอบกี่คำตอบ (ตัด/ขนาน/ทับ) · ทำไมการบวกสมการจึงใช้ได้ · ตั้งสมการทีละขั้น
   เอกสาร PDF ที่ผู้ใช้ส่งมาใช้เป็นรายการหัวข้อเท่านั้น — โจทย์ ตัวเลข ชื่อ และสถานการณ์แต่งใหม่ (ข้อมูลสมมติ) · ทุกระบบสร้างจากคำตอบจำนวนเต็มก่อน
   ไฟล์นี้: สมการ/กราฟ/ชนิดข้อ/เกม 16 ด่าน/บอส · หน้าสอนอยู่ใน m3syd.js
   ========================================================= */
const lsyR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const lsyP = a => a[Math.floor(Math.random() * a.length)];
const lsyNz = (a, b) => { let v = 0; while (!v) v = lsyR(a, b); return v; };
const lsyM = n => String(n).replace(/^-/, '−');
const LSY = { ink: '#2B2550', a: '#2F7BC0', b: '#E5487A', p: '#EC7F1E', ok: '#1B8862', v: '#7C5CE0', fade: '#B7AED3' };
/* พจน์: 2x · −x · x */
const lsyTm = (k, v, first) => { if (!k) return ''; const s = k < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ', n = Math.abs(k); return s + (n === 1 && v ? '' : n) + v; };
/* ax + by = c  (a หรือ b เป็น 0 ได้) */
const lsyE = (a, b, c, vx = 'x', vy = 'y') => { const L = (lsyTm(a, vx, true) + lsyTm(b, vy, !a)) || '0'; return `${L} = ${lsyM(c)}`; };
/* Ax + By + C = 0 */
const lsyE0 = (a, b, c) => `${lsyTm(a, 'x', true)}${lsyTm(b, 'y', !a)}${c ? lsyTm(c, '', false) : ''} = 0`;
/* y = mx + k */
const lsyEy = (m, k, vy = 'y', vx = 'x') => `${vy} = ${(lsyTm(m, vx, true) + (k ? lsyTm(k, '', !m) : '')) || '0'}`;
const lsyPr = (x, y) => `(${lsyM(x)}, ${lsyM(y)})`;
/* ระบบสมการ (HTML ในกล่องโจทย์) */
/* v373 (ผู้ใช้ขอ): ไม่มีวงเล็บปีกกาด้านหน้า · หลังสมการมีเส้นขีดกับเลขในวงกลม ①② · ตัวใหญ่ ไม่มีกรอบขาว */
const lsyTag = n => `<span class="lsy-tag"><i></i><b>${n}</b></span>`;
const lsySys = (e1, e2, nums = true) => `<div class="lsy-sys${nums ? '' : ' lsy-nonum'}"><div class="lsy-e">${e1}</div>${nums ? lsyTag(1) : ''}<div class="lsy-e">${e2}</div>${nums ? lsyTag(2) : ''}</div>`;
const lsyFr = (n, d) => `<span class="lsy-fr"><b>${n}</b><b>${d}</b></span>`;
/* สร้างระบบจากคำตอบ (x0, y0): ax + by = c, dx + ey = f */
function lsyMk(x0, y0, o = {}) { const L = o.lim || 5; for (let t = 0; t < 200; t++) { const a = o.a ?? lsyNz(-L, L), b = o.b ?? lsyNz(-L, L), d = o.d ?? lsyNz(-L, L), e = o.e ?? lsyNz(-L, L);
    if (a * e - b * d === 0 || (o.pos && (a < 0 || d < 0))) continue; return { a, b, c: a * x0 + b * y0, d, e, f: d * x0 + e * y0, x: x0, y: y0 }; } return { a: 1, b: 1, c: x0 + y0, d: 1, e: -1, f: x0 - y0, x: x0, y: y0 }; }
const lsyS2 = s => lsySys(lsyE(s.a, s.b, s.c), lsyE(s.d, s.e, s.f));
/* ---------- กราฟ ---------- */
const lsyPl = (o = {}) => k1Plane({ W: o.W || 300, H: o.H || 260, xr: o.xr || [-6, 6], yr: o.yr || [-6, 6], xs: 1, ys: 1, xl: 2, yl: 2, nums: o.nums });
const lsyLn = (P, a, b, c, col = LSY.a, sw = 2.8, lab) => k1Line(P, b ? -a / b : null, b ? c / b : c / a, col, sw, lab);
const lsyG = (lines, o = {}) => { const P = lsyPl(o); return k1Svg(P, lines.map(([a, b, c, col, lab, sw]) => lsyLn(P, a, b, c, col, sw || 2.8, lab)).join('') + (o.pts || []).map(([x, y, col, lab]) => k1Dot(P, x, y, col || LSY.p, lab || '')).join(''), 'k1fig lsy-fig'); };
/* ---------- ชนิดข้อ ---------- */
const lsyK = (q, kind, diff) => { const m0 = q.mount; return Object.assign(q, { __kind: 'lsy' + kind, __diff: diff, __tier: 0, mount(bd, ctx) { bd.classList.add('pgq', 'lsyq'); return m0.call(this, bd, ctx); } }); };
const lsyNum = (kind, o) => lsyK(Q.tgNum({ story: o.story, q: o.q, fig: o.fig, a: o.a, unit: o.unit ?? '', hint: o.hint, sig: 'lsy' + kind + (o.sig ?? o.q + (o.story || '')) }), kind, o.diff ?? 5);
const lsyOpt = (kind, o) => { const opts = [...new Set(o.opts.map(String))].slice(0, 3), r = String(o.right), op = opts.includes(r) ? opts : [r, ...opts.slice(0, -1)];
  return lsyK(Q.tgOpt({ story: o.story, q: o.q, fig: o.fig, opts: op, right: r, hint: o.hint, sig: 'lsy' + kind + (o.sig ?? o.q + (o.story || '')) }), kind, o.diff ?? 5); };
const lsyTF = (text, ok, why, diff = 3) => lsyK({ ...Q.hTF({ text, ok: !!ok, why }) }, 'tf', diff);
const lsyPlot = (q, P, want, inner, diff, hint, story) => Object.assign(Q.k1Plot({ q, P, want, inner, hint, sig: 'lsyplot' + q + want, diff, story }), { __diff: diff, __kind: 'lsyplot' });
/* ข้อเลือก 3 ตัวเลือกที่ต่างกันเสมอ */
const lsyPairs = (x, y) => [lsyPr(x, y), lsyPr(y, x) === lsyPr(x, y) ? lsyPr(x + 1, y - 1) : lsyPr(y, x), lsyPr(-x || 1, y)];

/* =========================================================
   หมวด 1 เข้าใจระบบสมการ
   ========================================================= */
/* v373 (ผู้ใช้ขอ: ด่าน 1 ยังไม่แปลงสมการ มีแค่จัดรูป A B C ยากขึ้น หลากหลาย ไม่ซ้ำ) · จัดรูปเป็น Ax + By + C = 0 โดย A เป็นจำนวนบวก
   แบบสมการ: yR 3x = 2y + 6 · xyR 6 = −3x + 2y · cBoth 3x + 4 = −2y + 10 · yForm y = 3x − 4 · allR 0 = … · paren 3(x − 2) = 2y + 1 · mix 2y + 5 = −3x + 1 */
const lsyGcd = (a, b) => b ? lsyGcd(b, a % b) : Math.abs(a);
const lsySide = T => { const t = T.filter(([k]) => k); return t.length ? t.map(([k, v], i) => lsyTm(k, v, !i)).join('') : '0'; };
const LSY_ABC = ['yR', 'xyR', 'cBoth', 'yForm', 'allR', 'paren', 'mix'];
function lsyAbc(kind) { for (let t = 0; t < 300; t++) { let A = lsyR(1, 7), B = lsyNz(-7, 7), C = lsyNz(-12, 12), L, R; const k2 = lsyNz(-9, 9);
    if (kind === 'yForm') B = -1; if (kind === 'paren') A = lsyR(2, 5);
    if (lsyGcd(lsyGcd(A, B), C) !== 1 || (A === 1 && Math.abs(B) === 1 && kind !== 'yForm')) continue;
    if (kind === 'yR') { L = [[A, 'x']]; R = shuffle([[-B, 'y'], [-C, '']]); }
    else if (kind === 'xyR') { L = [[C, '']]; R = shuffle([[-A, 'x'], [-B, 'y']]); }
    else if (kind === 'cBoth') { if (C + k2 === 0) continue; L = [[A, 'x'], [C + k2, '']]; R = shuffle([[-B, 'y'], [k2, '']]); }
    else if (kind === 'yForm') { L = [[1, 'y']]; R = shuffle([[A, 'x'], [C, '']]); }
    else if (kind === 'allR') { L = []; R = shuffle([[-A, 'x'], [-B, 'y'], [-C, '']]); }
    else if (kind === 'mix') { if (k2 - C === 0) continue; L = shuffle([[B, 'y'], [k2, '']]); R = shuffle([[-A, 'x'], [k2 - C, '']]); }
    else { const q = lsyNz(-5, 5), c2 = A * q - C; if (!c2) continue; return { eq: `${A}(x ${q < 0 ? '−' : '+'} ${Math.abs(q)}) = ${lsySide(shuffle([[-B, 'y'], [c2, '']]))}`, A, B, C, kind, k2: A * q }; }
    const eq = `${lsySide(L)} = ${lsySide(R)}`; if (eq.length > 26) continue; return { eq, A, B, C, kind, k2 }; } return { eq: '3x = 2y + 6', A: 3, B: -2, C: -6, kind: 'yR', k2: 0 }; }
const lsyAbcHint = E => `ย้ายทุกพจน์ไปข้างซ้าย (ย้ายข้างแล้วเครื่องหมายเปลี่ยน)${E.kind === 'paren' ? ' กระจายวงเล็บก่อน' : ''}${E.kind === 'cBoth' || E.kind === 'mix' ? ' แล้วรวมค่าคงตัว' : ''} ได้ ${lsyE0(E.A, E.B, E.C)}`;
const lsyAbcQs = () => { const K = shuffle(LSY_ABC), E = K.map(k => lsyAbc(k)), q = e => `เขียน ${e.eq} ในรูป Ax + By + C = 0 โดย A เป็นจำนวนบวก`;
  return [
    lsyNum('abcB', { q: q(E[0]) + ' ค่า B เท่ากับเท่าใด', a: E[0].B, hint: lsyAbcHint(E[0]), sig: 'B' + E[0].eq, diff: 3 }),
    lsyNum('abcC', { q: q(E[1]) + ' ค่า C เท่ากับเท่าใด', a: E[1].C, hint: lsyAbcHint(E[1]), sig: 'C' + E[1].eq, diff: 3 }),
    lsyNum('abcA', { q: q(E[2]) + ' ค่า A เท่ากับเท่าใด', a: E[2].A, hint: lsyAbcHint(E[2]), sig: 'A' + E[2].eq, diff: 3 }),
    lsyNum('abcS', { q: q(E[3]) + ' ค่า A + B + C เท่ากับเท่าใด', a: E[3].A + E[3].B + E[3].C, hint: lsyAbcHint(E[3]) + ' แล้วบวกค่าทั้งสาม', sig: 'S' + E[3].eq, diff: 4 }),
    lsyOpt('abcF', { q: q(E[4]) + ' ได้ข้อใด', opts: [lsyE0(E[4].A, E[4].B, E[4].C), lsyE0(E[4].A, -E[4].B, E[4].C), lsyE0(E[4].A, E[4].B, -E[4].C)], right: lsyE0(E[4].A, E[4].B, E[4].C), hint: lsyAbcHint(E[4]), sig: 'F' + E[4].eq, diff: 3 }),
    lsyNum('abcB2', { q: q(E[5]) + ' ค่า B เท่ากับเท่าใด', a: E[5].B, hint: lsyAbcHint(E[5]), sig: 'B2' + E[5].eq, diff: 4 }),
    lsyNum('abcC2', { q: q(E[6]) + ' ค่า C เท่ากับเท่าใด', a: E[6].C, hint: lsyAbcHint(E[6]), sig: 'C2' + E[6].eq, diff: 4 })]; };
/* ① สมการเชิงเส้นสองตัวแปร */
const lsyG1 = () => { const a = lsyR(2, 6), b = lsyNz(-5, 5), c = lsyNz(-9, 12), p = lsyR(5, 15), q = p + lsyR(2, 15), n = lsyR(3, 8), T = p * n + q * lsyR(2, 6), k = lsyR(2, 7), m = lsyR(2, 9), r = lsyNz(-9, 9);
  return [
    lsyOpt('lin', { q: 'ข้อใดเป็นสมการเชิงเส้นสองตัวแปร', opts: [lsyE(a, b, c), `${a}x² + y = ${lsyM(c)}`, `${a}xy + ${Math.abs(b)}y = ${lsyM(c)}`], right: lsyE(a, b, c), hint: 'มีตัวแปร 2 ตัว เลขชี้กำลังของตัวแปรเป็น 1 และไม่มีตัวแปรคูณกัน', sig: 'lin', diff: 1 }),
    lsyOpt('notlin', { q: 'ข้อใดไม่เป็นสมการเชิงเส้นสองตัวแปร', opts: [`${a}x + ${k}x = ${lsyM(c)}`, lsyE(a, b, c), `y = ${a}x ${r < 0 ? '−' : '+'} ${Math.abs(r)}`], right: `${a}x + ${k}x = ${lsyM(c)}`, hint: 'ดูว่ามีตัวแปรกี่ตัว', sig: 'nl', diff: 2 }),
    lsyOpt('vars', { q: `สมการ ${lsyE(k, -m, r, 'm', 'n')} มีตัวแปรคือข้อใด`, opts: ['m และ n', `${k} และ ${m}`, 'x และ y'], right: 'm และ n', hint: 'ตัวแปรคือตัวอักษรที่แทนจำนวนที่ยังไม่ทราบค่า', sig: 'v', diff: 1 }),
    lsyNum('cy', { q: `สมการ ${lsyE(a, b, c)} สัมประสิทธิ์ของ y เท่ากับเท่าใด`, a: b, hint: 'สัมประสิทธิ์คือจำนวนที่คูณอยู่กับตัวแปร รวมเครื่องหมายด้วย', sig: 'cy' + a + b, diff: 2 }),
    lsyTF('xy = 12 เป็นสมการเชิงเส้นสองตัวแปร', false, 'มีตัวแปรคูณกัน (xy) จึงไม่เป็นสมการเชิงเส้น', 2),
    lsyTF(`${a}x + ${k} = ${a + k}x เป็นสมการเชิงเส้นสองตัวแปร`, false, 'มีตัวแปรเพียงตัวเดียวคือ x', 2),
    lsyTF(`${lsyE(a, b, c)} เป็นสมการเชิงเส้นสองตัวแปร`, true, 'มีตัวแปร x และ y เลขชี้กำลังเป็น 1 ทั้งคู่', 1),
    lsyOpt('zero', { q: 'ในสมการ ax + by = c ทำไม a และ b ต้องไม่เป็นศูนย์พร้อมกัน', opts: ['ถ้าเป็นศูนย์ทั้งคู่ จะไม่เหลือตัวแปรเลย', 'เพราะ c ต้องเป็นศูนย์', 'เพราะ x ต้องเท่ากับ y'], right: 'ถ้าเป็นศูนย์ทั้งคู่ จะไม่เหลือตัวแปรเลย', hint: 'ลองแทน a = 0 และ b = 0', sig: 'z', diff: 4 }),
    ...lsyAbcQs()
  ]; };

/* ② คำตอบของสมการสองตัวแปร */
const lsyG2 = () => { const x0 = lsyNz(-4, 6), y0 = lsyNz(-4, 6), a = lsyNz(-5, 6), b = lsyNz(-5, 6), c = a * x0 + b * y0, b1 = lsyP([1, 2, 3]), x1 = lsyR(1, 6), y1 = lsyR(-3, 6), c1 = 2 * x1 + b1 * y1, k = lsyR(2, 5), yk = lsyR(1, 5), ck = k * lsyR(1, 6) + 3 * yk, xk = (ck - 3 * yk) / k, mm = lsyR(2, 6), xm = lsyNz(1, 5), ym = lsyNz(-4, 5), cm = mm * xm + 4 * ym;
  const bad = [x0 + 1, y0], badOk = a * bad[0] + b * bad[1] === c;
  return [
    lsyTF(`${lsyPr(x0, y0)} เป็นคำตอบของสมการ ${lsyE(a, b, c)}`, true, `แทน x = ${lsyM(x0)}, y = ${lsyM(y0)} ได้ ${lsyM(c)} = ${lsyM(c)} เป็นจริง`, 2),
    lsyTF(`${lsyPr(...bad)} เป็นคำตอบของสมการ ${lsyE(a, b, c)}`, badOk, `แทนค่าได้ ${lsyM(a * bad[0] + b * bad[1])} ${badOk ? '=' : '≠'} ${lsyM(c)}`, 3),
    lsyNum('y', { q: `สมการ ${lsyE(2, b1, c1)} เมื่อ x = ${x1} ค่า y เท่ากับเท่าใด`, a: y1, hint: `แทน x = ${x1}: ${2 * x1}${lsyTm(b1, 'y', false)} = ${lsyM(c1)}`, sig: 'y' + x1 + b1 + c1, diff: 2 }),
    lsyNum('x', { q: `สมการ ${lsyE(k, 3, ck)} เมื่อ y = ${yk} ค่า x เท่ากับเท่าใด`, a: xk, hint: `แทน y = ${yk}: ${k}x + ${3 * yk} = ${ck}`, sig: 'x' + k + ck + yk, diff: 3 }),
    lsyOpt('pick', { q: `คู่อันดับใดเป็นคำตอบของสมการ ${lsyE(a, b, c)}`, opts: [lsyPr(x0, y0), ...[[y0, x0], [x0 + 1, y0], [x0, y0 - 1], [-x0, y0], [x0 + 2, y0 + 1]].filter(([u, v]) => a * u + b * v !== c && lsyPr(u, v) !== lsyPr(x0, y0)).slice(0, 2).map(([u, v]) => lsyPr(u, v))], right: lsyPr(x0, y0), hint: 'แทนค่า x (ตัวหน้า) และ y (ตัวหลัง) แล้วดูว่าเป็นจริงหรือไม่', sig: 'pk' + x0 + y0 + a + b, diff: 3 }),
    lsyNum('m', { q: `ถ้า ${lsyPr(xm, ym)} เป็นคำตอบของสมการ mx + 4y = ${lsyM(cm)} ค่า m เท่ากับเท่าใด`, a: mm, hint: `แทนค่า: ${lsyM(xm)}m + ${lsyM(4 * ym)} = ${lsyM(cm)}`, sig: 'm' + xm + ym + cm, diff: 5 }),
    lsyOpt('swap', { q: `นักเรียนแทน x = ${lsyM(y0)} และ y = ${lsyM(x0)} ลงใน ${lsyE(a, b, c)} เพื่อตรวจคู่อันดับ ${lsyPr(x0, y0)} ผิดตรงไหน`, opts: ['สลับค่า — ตัวหน้าของคู่อันดับคือค่า x', 'ต้องแทนเฉพาะ x', 'ถูกต้องแล้ว'], right: 'สลับค่า — ตัวหน้าของคู่อันดับคือค่า x', hint: 'คู่อันดับเขียนเป็น (x, y)', sig: 'sw', diff: 3 }),
    lsyTF('สมการเชิงเส้นสองตัวแปรหนึ่งสมการมีคำตอบได้คู่เดียวเท่านั้น', false, 'มีคำตอบมากมาย เช่น x + y = 5 มี (1, 4), (2, 3), (0, 5) …', 3),
    lsyNum('neg', { q: `สมการ ${lsyE(3, -2, 3 * 2 - 2 * yk)} เมื่อ x = 2 ค่า y เท่ากับเท่าใด`, a: yk, hint: `6 − 2y = ${lsyM(6 - 2 * yk)}`, sig: 'ng' + yk, diff: 4 }),
    lsyNum('y0', { q: `สมการ ${lsyE(a, 1, c)} เมื่อ x = 0 ค่า y เท่ากับเท่าใด`, a: c, hint: 'แทน x = 0 พจน์ของ x หายไป', sig: 'y0' + a + c, diff: 1 }),
    lsyOpt('form', { q: 'คำตอบของสมการสองตัวแปรนิยมเขียนในรูปใด', opts: ['คู่อันดับ (x, y)', 'จำนวนเดียว', 'เศษส่วน x/y'], right: 'คู่อันดับ (x, y)', hint: 'ต้องบอกทั้งค่า x และค่า y', sig: 'fm', diff: 1 })
  ]; };

/* ③ หนึ่งสมการมีคำตอบหลายคู่ และกราฟเป็นเส้นตรง */
const lsyG3 = () => { const n = lsyR(5, 12), a = lsyP([1, 2, 3]), b = lsyP([1, 2]), xi = lsyNz(-4, 5), yi = lsyNz(-4, 5), c = a * b * lsyNz(-3, 4), n2 = lsyR(7, 15), P = lsyPl(), x2 = lsyR(-2, 4), s = lsyR(1, 5);
  const fig = lsyG([[1, 1, s, LSY.a, `x + y = ${s}`]]);
  return [
    lsyOpt('many', { q: 'สมการเชิงเส้นสองตัวแปร (x, y เป็นจำนวนจริง) มีคำตอบกี่คู่', opts: ['มากมายไม่จำกัด', '1 คู่', '2 คู่'], right: 'มากมายไม่จำกัด', hint: 'เลือกค่า x ได้ทุกค่า แล้วหาค่า y ที่คู่กัน', sig: 'mn', diff: 1 }),
    lsyOpt('shape', { q: 'เมื่อนำคำตอบทั้งหมดของ 2x + y = 6 ไปเขียนกราฟ จะได้รูปใด', opts: ['เส้นตรง', 'เส้นโค้ง', 'จุดเพียงจุดเดียว'], right: 'เส้นตรง', hint: 'สมการเชิงเส้น = กราฟเป็นเส้นตรง', sig: 'sh', diff: 1 }),
    lsyNum('cnt', { q: `ถ้า x และ y เป็นจำนวนเต็มบวก สมการ x + y = ${n} มีคำตอบกี่คู่`, a: n - 1, hint: `(1, ${n - 1}), (2, ${n - 2}), … , (${n - 1}, 1)`, sig: 'ct' + n, diff: 4 }),
    lsyNum('cnt2', { q: `ถ้า x และ y เป็นจำนวนเต็มบวก สมการ 2x + y = ${n2} มีคำตอบกี่คู่`, a: Math.floor((n2 - 1) / 2), hint: 'x = 1, 2, 3, … ไปจนกว่า y จะไม่เป็นจำนวนบวก', sig: 'c2' + n2, diff: 6 }),
    lsyNum('xi', { q: `กราฟของ ${lsyE(a, b, c)} ตัดแกน X ที่จุด (p, 0) ค่า p เท่ากับเท่าใด`, a: c / a, hint: 'บนแกน X ค่า y = 0', sig: 'xi' + a + b + c, diff: 3 }),
    lsyNum('yi', { q: `กราฟของ ${lsyE(a, b, c)} ตัดแกน Y ที่จุด (0, q) ค่า q เท่ากับเท่าใด`, a: c / b, hint: 'บนแกน Y ค่า x = 0', sig: 'yi' + a + b + c, diff: 3 }),
    lsyPlot(`แตะจุดบนกราฟของ x + y = ${s} ที่มี x = ${x2}`, P, [x2, s - x2], lsyLn(P, 1, 1, s, LSY.a, 2.8), 3, `แทน x = ${x2} ได้ y = ${s - x2}`),
    lsyOpt('onl', { q: 'จากกราฟ จุดใดอยู่บนเส้นตรง', fig, opts: [lsyPr(x2, s - x2), lsyPr(x2, s - x2 + 2), lsyPr(x2 + 1, s - x2 + 1)], right: lsyPr(x2, s - x2), hint: `จุดบนเส้นทำให้ x + y = ${s}`, sig: 'ol' + s + x2, diff: 3 }),
    lsyOpt('which', { q: 'กราฟนี้เป็นกราฟของสมการใด', fig, opts: [`x + y = ${s}`, `x − y = ${s}`, `x + y = ${s + 1}`], right: `x + y = ${s}`, hint: 'อ่านจุดตัดแกน X และแกน Y', sig: 'wh' + s, diff: 4 }),
    lsyTF('ทุกจุดบนกราฟของสมการเชิงเส้นสองตัวแปร เป็นคำตอบของสมการนั้น', true, 'พิกัดของทุกจุดบนเส้นทำให้สมการเป็นจริง', 2),
    lsyTF(`จุด ${lsyPr(xi, yi)} ที่ไม่อยู่บนกราฟของสมการ ก็อาจเป็นคำตอบของสมการนั้นได้`, false, 'คำตอบทุกคู่อยู่บนกราฟพอดี', 4)
  ]; };

/* ④ ความหมายของระบบสมการ */
const lsyG4 = () => { const t = lsyR(10, 20), d = lsyR(1, 5) * 2 - (t % 2 ? 1 : 0), s = lsyMk(lsyR(1, 5), lsyR(1, 5)), pa = lsyR(5, 12), pb = lsyR(13, 25), na = lsyR(2, 6), nb = lsyR(2, 6), tot = na + nb, money = pa * na + pb * nb;
  return [
    lsyOpt('is', { q: 'ข้อใดเป็นระบบสมการเชิงเส้นสองตัวแปร', opts: [`${lsyE(s.a, s.b, s.c)} และ ${lsyE(s.d, s.e, s.f)}`, lsyE(s.a, s.b, s.c), `x² + y = 5 และ x − y = 1`], right: `${lsyE(s.a, s.b, s.c)} และ ${lsyE(s.d, s.e, s.f)}`, hint: 'ระบบสมการมีสมการเชิงเส้นตั้งแต่ 2 สมการ ที่ต้องเป็นจริงพร้อมกัน', sig: 'is', diff: 1 }),
    lsyTF('คำตอบของระบบสมการต้องทำให้สมการทุกสมการในระบบเป็นจริงพร้อมกัน', true, 'นี่คือความหมายของคำตอบของระบบ', 1),
    lsyTF('คู่อันดับที่ทำให้สมการ (1) เป็นจริงเพียงสมการเดียว เป็นคำตอบของระบบสมการได้', false, 'ต้องเป็นจริงทั้งสองสมการพร้อมกัน', 2),
    lsyNum('cx', { story: lsyS2(s), q: 'สัมประสิทธิ์ของ x ในสมการ (2) เท่ากับเท่าใด', a: s.d, hint: 'จำนวนที่คูณกับ x ในสมการที่สอง', sig: 'cx' + s.d + s.e, diff: 2 }),
    lsyNum('cy', { story: lsyS2(s), q: 'สัมประสิทธิ์ของ y ในสมการ (1) เท่ากับเท่าใด', a: s.b, hint: 'จำนวนที่คูณกับ y ในสมการแรก รวมเครื่องหมาย', sig: 'cy' + s.a + s.b, diff: 2 }),
    lsyOpt('st', { story: `ภูมิและฟ้ามีลูกแก้วรวมกัน ${t} ลูก ภูมิมีมากกว่าฟ้า ${d} ลูก ให้ภูมิมี x ลูก ฟ้ามี y ลูก`, q: 'เขียนเป็นระบบสมการได้ข้อใด', opts: [`x + y = ${t} และ x − y = ${d}`, `x + y = ${t} และ y − x = ${d}`, `x − y = ${t} และ x + y = ${d}`], right: `x + y = ${t} และ x − y = ${d}`, hint: '“รวมกัน” ใช้บวก “มากกว่า” ใช้ลบโดยเอาตัวที่มากเป็นตัวตั้ง', sig: 'st' + t + d, diff: 3 }),
    lsyOpt('st2', { story: `ร้านขายปากกาด้ามละ ${pa} บาท และสมุดเล่มละ ${pb} บาท ดาวซื้อรวม ${tot} ชิ้น จ่าย ${money} บาท ให้ปากกา x ด้าม สมุด y เล่ม`, q: 'ระบบสมการคือข้อใด', opts: [`x + y = ${tot} และ ${pa}x + ${pb}y = ${money}`, `x + y = ${money} และ ${pa}x + ${pb}y = ${tot}`, `${pa}x + ${pb}y = ${tot} และ x − y = ${money}`], right: `x + y = ${tot} และ ${pa}x + ${pb}y = ${money}`, hint: 'เงื่อนไขแรกนับจำนวนชิ้น เงื่อนไขที่สองนับเงิน', sig: 's2' + pa + pb, diff: 4 }),
    lsyOpt('why', { q: 'ทำไมโจทย์ “มีลูกแก้วรวมกัน 12 ลูก” เพียงข้อเดียวจึงบอกไม่ได้ว่าแต่ละคนมีกี่ลูก', opts: ['เพราะ x + y = 12 มีคำตอบได้หลายคู่', 'เพราะ 12 เป็นจำนวนคู่', 'เพราะไม่มีคำตอบเลย'], right: 'เพราะ x + y = 12 มีคำตอบได้หลายคู่', hint: 'ต้องมีเงื่อนไขที่สองเพื่อเลือกคู่ที่ถูก', sig: 'wy', diff: 3 }),
    lsyNum('neq', { q: 'ระบบสมการเชิงเส้นสองตัวแปรที่เรียนในบทนี้ประกอบด้วยสมการกี่สมการ', a: 2, unit: 'สมการ', hint: 'สองสมการ สองตัวแปร', sig: 'nq', diff: 1 }),
    lsyOpt('const', { story: lsyS2(s), q: 'ค่าคงตัวทางขวาของสมการ (2) คือข้อใด', opts: [lsyM(s.f), ...[s.c, s.e, s.d, s.f + 1, s.f - 1].map(lsyM).filter((v, i, A) => v !== lsyM(s.f) && A.indexOf(v) === i).slice(0, 2)], right: lsyM(s.f), hint: 'จำนวนที่อยู่หลังเครื่องหมาย = ของสมการที่สอง', sig: 'cs' + s.f + s.c, diff: 2 })
  ]; };

/* ⑤ คำตอบของระบบสมการ */
const lsyG5 = () => { const x0 = lsyR(-3, 5), y0 = lsyR(-3, 5), s = lsyMk(x0, y0), sm = lsyR(6, 14), df = lsyR(1, 4) * 2 - (sm % 2), a = (sm + df) / 2, b = (sm - df) / 2, k = lsyR(2, 5), mm = lsyR(2, 5), ym = lsyR(1, 5), xm = lsyR(1, 5), em = lsyR(1, 4);
  /* คู่ที่จริงเฉพาะสมการ (1): เดินไปตามเส้น (1) */
  const p1 = [x0 + s.b, y0 - s.a], p2 = [x0 + s.e, y0 - s.d];
  return [
    lsyOpt('pick', { story: lsyS2(s), q: 'คู่อันดับใดเป็นคำตอบของระบบสมการ', opts: [lsyPr(x0, y0), lsyPr(...p1), lsyPr(...p2)], right: lsyPr(x0, y0), hint: 'แทนค่าในสมการทั้งสอง ต้องเป็นจริงทั้งคู่', sig: 'pk' + x0 + y0 + s.a + s.d, diff: 3 }),
    lsyTF(`${lsyPr(...p1)} เป็นคำตอบของระบบสมการ ${lsyE(s.a, s.b, s.c)} และ ${lsyE(s.d, s.e, s.f)}`, false, `เป็นจริงในสมการ (1) แต่สมการ (2) ได้ ${lsyM(s.d * p1[0] + s.e * p1[1])} ≠ ${lsyM(s.f)}`, 4),
    lsyTF(`${lsyPr(x0, y0)} เป็นคำตอบของระบบสมการ ${lsyE(s.a, s.b, s.c)} และ ${lsyE(s.d, s.e, s.f)}`, true, 'แทนค่าแล้วเป็นจริงทั้งสองสมการ', 3),
    lsyOpt('only1', { story: lsyS2(s), q: `คู่อันดับ ${lsyPr(...p1)} เป็นคำตอบของสมการใด`, opts: ['สมการ (1) เท่านั้น', 'ทั้งสองสมการ', 'สมการ (2) เท่านั้น'], right: 'สมการ (1) เท่านั้น', hint: 'แทนค่าทีละสมการ', sig: 'o1' + x0 + y0, diff: 4 }),
    lsyNum('sd', { story: lsySys(`x + y = ${sm}`, `x − y = ${df}`), q: 'คำตอบของระบบคือ (a, b) ค่า a เท่ากับเท่าใด', a, hint: 'หาจำนวนสองจำนวนที่บวกกันได้ ' + sm + ' และต่างกัน ' + df, sig: 'sd' + sm + df, diff: 3 }),
    lsyNum('k', { story: lsySys(`${k}x + y = ${k * 2 + ym}`, `x + ${em}y = ${2 + em * ym}`), q: `ถ้า (2, p) เป็นคำตอบของระบบสมการ ค่า p เท่ากับเท่าใด`, a: ym, hint: 'แทน x = 2 ในสมการใดก็ได้ แล้วตรวจกับอีกสมการ', sig: 'k' + k + ym + em, diff: 4 }),
    lsyNum('m', { story: lsySys(lsyE(3, 1, 3 * xm + ym), `mx − ${em}y = ${mm * xm - em * ym}`), q: `ถ้า ${lsyPr(xm, ym)} เป็นคำตอบของระบบสมการ ค่า m เท่ากับเท่าใด`, a: mm, hint: 'แทน x, y ในสมการ (2)', sig: 'm' + xm + ym + mm + em, diff: 5 }),
    lsyOpt('tab', { story: `(1) x + y = ${sm} &emsp; (2) y = 2x ${sm - 6 < 0 ? '−' : '+'} ${Math.abs(sm - 6)}<table class="k1tab"><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>y จาก (1)</th><td>${sm}</td><td>${sm - 1}</td><td>${sm - 2}</td><td>${sm - 3}</td></tr><tr><th>y จาก (2)</th><td>${lsyM(sm - 6)}</td><td>${sm - 4}</td><td>${sm - 2}</td><td>${sm}</td></tr></table>`, q: 'จากตาราง คู่อันดับใดเป็นคำตอบของทั้งสองสมการ', opts: [lsyPr(2, sm - 2), lsyPr(1, sm - 1), lsyPr(3, sm - 3)], right: lsyPr(2, sm - 2), hint: 'หาค่า x ที่ทำให้ y ของทั้งสองแถวเท่ากัน', sig: 'tb' + sm, diff: 4 }),
    lsyTF('ระบบสมการ x + y = 10 และ x − y = 4 มี (7, 3) เป็นคำตอบ', true, '7 + 3 = 10 และ 7 − 3 = 4', 2),
    lsyTF('ระบบสมการ x + y = 10 และ x − y = 4 มี (6, 4) เป็นคำตอบ', false, '6 + 4 = 10 แต่ 6 − 4 = 2 ≠ 4', 2)
  ]; };

/* =========================================================
   หมวด 2 การแก้ระบบสมการ
   ========================================================= */
/* ระบบที่วาดกราฟได้สวย: คำตอบในช่วง −4..4 สัมประสิทธิ์เล็ก */
const lsyMkG = () => { for (let t = 0; t < 100; t++) { const x = lsyR(-3, 4), y = lsyR(-3, 4), s = lsyMk(x, y, { lim: 3 }); if (Math.abs(s.a * s.e - s.b * s.d) >= 2 && Math.abs(s.c) <= 12 && Math.abs(s.f) <= 12) return s; } return lsyMk(1, 2, { a: 1, b: 1, d: 1, e: -1 }); };
/* ⑥ (v373 สลับกับด่าน 7 ตามที่ผู้ใช้ขอ) ระบบสมการมีคำตอบ 3 แบบ: ตัดกัน 1 คำตอบ · ขนาน ไม่มีคำตอบ · ทับกัน มากมาย */
const lsyG6 = () => { const s = lsyMkG(), fig = lsyG([[s.a, s.b, s.c, LSY.a], [s.d, s.e, s.f, LSY.b]]), m = lsyNz(-2, 2), k1 = lsyR(-3, 0), k2 = k1 + lsyR(2, 4), a = lsyNz(-4, 4), b = lsyNz(1, 4), c = lsyNz(-9, 9), k = lsyP([2, 3, -2]), f = k * c + lsyNz(-3, 3), b1 = lsyR(-4, 4), b2 = b1 + lsyNz(-3, 3);
  const cb = lsyP([1, -1, 2]), cc = lsyR(1, 4) * (cb === 2 ? 2 : 1), ck = lsyP([2, 3]);
  const par = lsyG([[-m, 1, k1, LSY.a], [-m, 1, k2, LSY.b]]), co = lsyG([[1, cb, cc, LSY.a, '', 7], [ck, ck * cb, ck * cc, LSY.b, '', 2.6]]);
  const typ = lsyP(['one', 'none', 'many']), sys = typ === 'one' ? [lsyE(a, b, c), lsyE(a + 1, b, c + 2)] : typ === 'none' ? [lsyE(a, b, c), lsyE(k * a, k * b, f)] : [lsyE(a, b, c), lsyE(k * a, k * b, k * c)];
  const A1 = lsyR(2, 6), B1 = lsyR(2, 6), Cc = lsyR(5, 15), D = lsyR(1, 9), ratio = lsyP([2, 3]);
  const S3 = shuffle([['one', lsySys(lsyE(a, b, c), lsyE(a + 1, b, c + 2), false)], ['none', lsySys(lsyE(a, b, c), lsyE(k * a, k * b, f), false)], ['many', lsySys(lsyE(a, b, c), lsyE(k * a, k * b, k * c), false)]]), want = lsyP(['none', 'many']);
  return [
    lsyOpt('one', { story: lsyS2(s), fig, q: 'จากกราฟ ระบบสมการนี้มีคำตอบกี่คำตอบ', opts: ['1 คำตอบ', 'ไม่มีคำตอบ', 'มากมายไม่จำกัด'], right: '1 คำตอบ', hint: 'ตัดกันที่จุดเดียว', sig: 'on' + s.a + s.d, diff: 2 }),
    lsyOpt('par', { story: lsySys(lsyEy(m, k1), lsyEy(m, k2)), fig: par, q: 'จากกราฟ ระบบสมการนี้มีคำตอบกี่คำตอบ', opts: ['ไม่มีคำตอบ', '1 คำตอบ', 'มากมายไม่จำกัด'], right: 'ไม่มีคำตอบ', hint: 'เส้นตรงสองเส้นขนานกัน ไม่มีจุดร่วม', sig: 'pa' + m + k1 + k2, diff: 3 }),
    lsyOpt('co', { story: lsySys(lsyE(1, cb, cc), lsyE(ck, ck * cb, ck * cc)), fig: co, q: 'จากกราฟ ระบบสมการนี้มีคำตอบกี่คำตอบ', opts: ['มากมายไม่จำกัด', '1 คำตอบ', 'ไม่มีคำตอบ'], right: 'มากมายไม่จำกัด', hint: 'สองเส้นทับกันเป็นเส้นเดียว ทุกจุดบนเส้นเป็นคำตอบ', sig: 'co' + cb + cc + ck, diff: 3 }),
    lsyOpt('pic', { q: 'ระบบสมการที่ไม่มีคำตอบ กราฟมีลักษณะอย่างไร', opts: ['เส้นตรงสองเส้นขนานกัน', 'เส้นตรงสองเส้นตัดกัน', 'เส้นตรงสองเส้นทับกัน'], right: 'เส้นตรงสองเส้นขนานกัน', hint: 'ไม่มีจุดร่วม', sig: 'pc', diff: 2 }),
    lsyOpt('pic2', { q: 'ระบบสมการที่มีคำตอบมากมายไม่จำกัด กราฟมีลักษณะอย่างไร', opts: ['เส้นตรงสองเส้นทับกัน', 'เส้นตรงสองเส้นขนานกัน', 'เส้นตรงสองเส้นตัดกัน'], right: 'เส้นตรงสองเส้นทับกัน', hint: 'ทุกจุดบนเส้นเป็นคำตอบของทั้งสองสมการ', sig: 'p2', diff: 2 }),
    lsyOpt('pic1', { q: 'ระบบสมการที่มีคำตอบเดียว กราฟมีลักษณะอย่างไร', opts: ['เส้นตรงสองเส้นตัดกันจุดเดียว', 'เส้นตรงสองเส้นขนานกัน', 'เส้นตรงสองเส้นทับกัน'], right: 'เส้นตรงสองเส้นตัดกันจุดเดียว', hint: 'จุดตัดมีจุดเดียว', sig: 'p1', diff: 1 }),
    lsyOpt('nsol', { story: lsySys(...sys), q: 'ระบบสมการนี้มีคำตอบกี่คำตอบ', opts: ['1 คำตอบ', 'ไม่มีคำตอบ', 'มากมายไม่จำกัด'], right: { one: '1 คำตอบ', none: 'ไม่มีคำตอบ', many: 'มากมายไม่จำกัด' }[typ], hint: 'ถ้าคูณสมการหนึ่งแล้วข้างซ้ายเท่ากันทุกพจน์: ข้างขวาเท่ากันด้วย → ทับกัน ข้างขวาไม่เท่ากัน → ขนาน', sig: 'ns' + typ + a + b + c, diff: 5 }),
    lsyOpt('slope', { story: lsySys(lsyEy(m, b1), lsyEy(m, b2)), q: 'ระบบสมการนี้มีคำตอบกี่คำตอบ', opts: ['ไม่มีคำตอบ', '1 คำตอบ', 'มากมายไม่จำกัด'], right: 'ไม่มีคำตอบ', hint: `สัมประสิทธิ์ของ x เท่ากัน (${lsyM(m)}) แต่ค่าคงตัวต่างกัน → เส้นขนาน`, sig: 'sl' + m + b1 + b2, diff: 4 }),
    lsyOpt('slope2', { story: lsySys(lsyEy(m, b1), lsyEy(m + 1, b1 + 2)), q: 'ระบบสมการนี้มีคำตอบกี่คำตอบ', opts: ['1 คำตอบ', 'ไม่มีคำตอบ', 'มากมายไม่จำกัด'], right: '1 คำตอบ', hint: 'สัมประสิทธิ์ของ x ต่างกัน เส้นจึงตัดกันจุดเดียว', sig: 's2' + m + b1, diff: 4 }),
    lsyOpt('which', { story: S3.map(([, h], i) => `<div class="lsy-pick"><b>${'กขค'[i]}</b>${h}</div>`).join(''), q: `ระบบสมการใด${want === 'none' ? 'ไม่มีคำตอบ' : 'มีคำตอบมากมายไม่จำกัด'}`, opts: ['ระบบ ก', 'ระบบ ข', 'ระบบ ค'], right: 'ระบบ ' + 'กขค'[S3.findIndex(z => z[0] === want)], hint: 'คูณสมการแรกให้ข้างซ้ายเท่ากับสมการที่สอง แล้วดูข้างขวา: เท่ากัน → ทับ (มากมาย) · ไม่เท่ากัน → ขนาน (ไม่มี)', sig: 'wh' + a + b + c + k + want, diff: 5 }),
    lsyNum('n', { story: lsySys(lsyE(A1, -B1, Cc), `nx − ${B1 * ratio}y = ${Cc * ratio + D}`), q: 'ถ้าระบบสมการนี้ไม่มีคำตอบ ค่า n เท่ากับเท่าใด', a: A1 * ratio, hint: `ข้างซ้ายของ (2) ต้องเป็น ${ratio} เท่าของข้างซ้ายของ (1) แต่ข้างขวาไม่ใช่`, sig: 'n' + A1 + B1 + ratio, diff: 7 }),
    lsyNum('k', { story: lsySys(`2x + 3y = ${Cc}`, `4x + 6y = k`), q: 'ถ้าระบบสมการนี้มีคำตอบมากมายไม่จำกัด ค่า k เท่ากับเท่าใด', a: 2 * Cc, hint: 'สมการ (2) ต้องเป็น 2 เท่าของสมการ (1) ทั้งสองข้าง', sig: 'k' + Cc, diff: 6 }),
    lsyTF('ถ้ากราฟของสมการทั้งสองขนานกัน ระบบสมการมีคำตอบเดียว', false, 'ขนานกันไม่มีจุดตัด จึงไม่มีคำตอบ', 2),
    lsyTF('ระบบสมการเชิงเส้นสองตัวแปรอาจมีคำตอบ 2 คำตอบพอดี', false, 'เส้นตรงสองเส้นตัดกันได้มากที่สุด 1 จุด (หรือทับกันทั้งเส้น)', 4),
    lsyTF('ถ้าสมการ (2) ได้จากการคูณสมการ (1) ด้วย 3 ทั้งสองข้าง ระบบมีคำตอบมากมายไม่จำกัด', true, 'สองสมการเป็นเส้นตรงเส้นเดียวกัน', 3)
  ]; };

/* ⑦ (v373 สลับกับด่าน 6) แก้ระบบสมการด้วยกราฟ: จุดตัดคือคำตอบเดียวของระบบ */
const lsyG7 = () => { const s = lsyMkG(), s2 = lsyMkG(), s3 = lsyMkG(), P = lsyPl(), fig = lsyG([[s.a, s.b, s.c, LSY.a], [s.d, s.e, s.f, LSY.b]]), fig2 = lsyG([[s2.a, s2.b, s2.c, LSY.a], [s2.d, s2.e, s2.f, LSY.b]]), p1 = [s.x + s.b, s.y - s.a];
  const wx = s3.x + 1, okw = s3.a * wx + s3.b * s3.y === s3.c && s3.d * wx + s3.e * s3.y === s3.f;
  return [
    lsyNum('gx', { story: lsyS2(s), fig, q: 'จากกราฟ ค่า x ของคำตอบของระบบสมการเท่ากับเท่าใด', a: s.x, hint: 'คำตอบคือจุดตัดของกราฟสองเส้น อ่านค่าบนแกน X', sig: 'gx' + s.a + s.b + s.d, diff: 2 }),
    lsyNum('gy', { story: lsyS2(s2), fig: fig2, q: 'จากกราฟ ค่า y ของคำตอบของระบบสมการเท่ากับเท่าใด', a: s2.y, hint: 'อ่านค่าบนแกน Y ของจุดตัด', sig: 'gy' + s2.a + s2.b + s2.d, diff: 2 }),
    lsyOpt('gp', { story: lsyS2(s), fig, q: 'คำตอบของระบบสมการคือข้อใด', opts: lsyPairs(s.x, s.y), right: lsyPr(s.x, s.y), hint: 'จุดตัด (x, y) — ตัวหน้าเป็นค่า x', sig: 'gp' + s.a + s.b + s.d, diff: 2 }),
    lsyPlot('แตะจุดที่เป็นคำตอบของระบบสมการ', P, [s2.x, s2.y], lsyLn(P, s2.a, s2.b, s2.c, LSY.a) + lsyLn(P, s2.d, s2.e, s2.f, LSY.b), 3, 'แตะที่จุดตัดของเส้นตรงทั้งสอง', lsyS2(s2)),
    lsyNum('sum', { story: lsyS2(s2), fig: fig2, q: 'ถ้าคำตอบของระบบคือ (a, b) ค่า a + b เท่ากับเท่าใด', a: s2.x + s2.y, hint: 'อ่านจุดตัดก่อน แล้วนำค่ามาบวกกัน', sig: 'sm' + s2.a + s2.d, diff: 4 }),
    lsyOpt('check', { story: lsyS2(s), fig, q: 'อ่านจุดตัดจากกราฟแล้ว ควรทำอะไรต่อเพื่อให้มั่นใจ', opts: ['แทนค่าในสมการทั้งสองเพื่อตรวจ', 'วาดกราฟเส้นที่สาม', 'ไม่ต้องทำอะไร'], right: 'แทนค่าในสมการทั้งสองเพื่อตรวจ', hint: 'การอ่านกราฟอาจคลาดเคลื่อน', sig: 'ck', diff: 3 }),
    lsyOpt('why', { q: 'ทำไมจุดตัดของกราฟสองเส้นจึงเป็นคำตอบของระบบสมการ', opts: ['จุดตัดอยู่บนเส้นทั้งสอง จึงทำให้สมการทั้งสองเป็นจริงพร้อมกัน', 'จุดตัดอยู่บนแกน X เสมอ', 'จุดตัดเป็นจุดที่ใกล้จุดกำเนิดที่สุด'], right: 'จุดตัดอยู่บนเส้นทั้งสอง จึงทำให้สมการทั้งสองเป็นจริงพร้อมกัน', hint: 'จุดบนเส้นใดก็เป็นคำตอบของสมการของเส้นนั้น', sig: 'wy', diff: 2 }),
    lsyOpt('pt1', { story: lsyS2(s), fig: lsyG([[s.a, s.b, s.c, LSY.a], [s.d, s.e, s.f, LSY.b]], { pts: [[p1[0], p1[1], LSY.p, 'P']] }), q: 'จุด P อยู่บนเส้นสีฟ้า (สมการ 1) แต่ไม่อยู่บนเส้นสีชมพู จุด P เป็นอะไร', opts: ['คำตอบของสมการ (1) แต่ไม่ใช่คำตอบของระบบ', 'คำตอบของระบบสมการ', 'ไม่เป็นคำตอบของสมการใดเลย'], right: 'คำตอบของสมการ (1) แต่ไม่ใช่คำตอบของระบบ', hint: 'คำตอบของระบบต้องอยู่บนทั้งสองเส้น', sig: 'p1' + s.a + s.d, diff: 3 }),
    lsyTF(`อ่านจุดตัดจากกราฟได้ ${lsyPr(wx, s3.y)} แล้ว ${lsyPr(wx, s3.y)} เป็นคำตอบของระบบ ${lsyE(s3.a, s3.b, s3.c)} และ ${lsyE(s3.d, s3.e, s3.f)}`, okw, `แทนค่าในสมการ (1) ได้ ${lsyM(s3.a * wx + s3.b * s3.y)} ${s3.a * wx + s3.b * s3.y === s3.c ? '=' : '≠'} ${lsyM(s3.c)} — คำตอบจริงคือ ${lsyPr(s3.x, s3.y)}`, 4),
    lsyOpt('line1', { story: lsyS2(s2), fig: fig2, q: 'เส้นสีฟ้าเป็นกราฟของสมการใด', opts: ['สมการ ①', 'สมการ ②', 'ไม่ใช่ทั้งสองสมการ'], right: 'สมการ ①', hint: 'ลองแทนจุดบนเส้นสีฟ้าลงในสมการ ①', sig: 'l1' + s2.a + s2.b + s2.d, diff: 3 }),
    lsyNum('gxy', { story: lsyS2(s3), fig: lsyG([[s3.a, s3.b, s3.c, LSY.a], [s3.d, s3.e, s3.f, LSY.b]]), q: 'ถ้าคำตอบของระบบคือ (a, b) ค่า a − b เท่ากับเท่าใด', a: s3.x - s3.y, hint: 'อ่านจุดตัดก่อน แล้วนำค่ามาลบกัน', sig: 'xy' + s3.a + s3.d + s3.c, diff: 4 })
  ]; };

/* ⑧ เขียนตัวแปรหนึ่งในรูปของอีกตัวแปร */
const lsyG8 = () => { const a = lsyR(2, 6), c = lsyNz(-9, 12), b = lsyR(2, 6), d = lsyNz(-9, 12), p = lsyR(1, 4), q = lsyNz(-6, 6), x0 = lsyR(1, 5), A = 2 * p, B = 2, C = 2 * q * -1;
  return [
    lsyOpt('y', { q: `จาก ${lsyE(a, 1, c)} เขียน y ในรูปของ x ได้ข้อใด`, opts: [lsyEy(-a, c), lsyEy(a, -c), lsyEy(a, c)], right: lsyEy(-a, c), hint: `ย้าย ${a}x ไปอีกข้าง เครื่องหมายเปลี่ยนเป็นลบ`, sig: 'y' + a + c, diff: 2 }),
    lsyOpt('x', { q: `จาก ${lsyE(1, -b, d)} เขียน x ในรูปของ y ได้ข้อใด`, opts: [lsyEy(b, d, 'x', 'y'), lsyEy(-b, d, 'x', 'y'), lsyEy(b, -d, 'x', 'y')], right: lsyEy(b, d, 'x', 'y'), hint: `ย้าย −${b}y ไปอีกข้าง กลายเป็น +${b}y`, sig: 'x' + b + d, diff: 2 }),
    lsyNum('p', { q: `จาก ${lsyE(A, -B, -C)} เขียนในรูป y = px + q ค่า p เท่ากับเท่าใด`, a: p, hint: `−2y = ${lsyM(-C)} − ${A}x แล้วหารด้วย −2 ทั้งสองข้าง`, sig: 'pp' + A + C, diff: 4 }),
    lsyNum('q', { q: `จาก ${lsyE(A, -B, -C)} เขียนในรูป y = px + q ค่า q เท่ากับเท่าใด`, a: -q, hint: 'หารด้วย −2 ทุกพจน์ ระวังเครื่องหมาย', sig: 'qq' + A + C, diff: 4 }),
    lsyOpt('easy', { story: lsySys(lsyE(3, 5, 7), lsyE(1, 4, 6)), q: 'ถ้าจะใช้วิธีแทนค่า ควรเขียนตัวแปรใดในรูปของอีกตัวแปรก่อน จึงไม่มีเศษส่วน', opts: ['x จากสมการ (2)', 'y จากสมการ (1)', 'x จากสมการ (1)'], right: 'x จากสมการ (2)', hint: 'เลือกตัวแปรที่มีสัมประสิทธิ์เป็น 1', sig: 'es', diff: 3 }),
    lsyOpt('frac', { q: `จาก 2x + 3y = ${3 * c} เขียน y ในรูปของ x ได้ข้อใด`, opts: [`y = (${3 * c} − 2x) ÷ 3`, `y = ${3 * c} − 2x − 3`, `y = (${3 * c} + 2x) ÷ 3`], right: `y = (${3 * c} − 2x) ÷ 3`, hint: 'ย้าย 2x ก่อน แล้วหารด้วย 3 ทั้งข้าง', sig: 'fr' + c, diff: 5 }),
    lsyTF(`จาก 2x − y = ${Math.abs(c)} ได้ y = 2x + ${Math.abs(c)}`, false, `ย้ายข้างได้ −y = ${Math.abs(c)} − 2x แล้วคูณ −1: y = 2x − ${Math.abs(c)}`, 4),
    lsyNum('val', { q: `จาก y = ${a}x ${c < 0 ? '+' : '−'} ${Math.abs(c)} เมื่อ x = ${x0} ค่า y เท่ากับเท่าใด`, a: a * x0 - c, hint: 'แทนค่า x แล้วคำนวณ', sig: 'vl' + a + c + x0, diff: 2 }),
    lsyOpt('why', { q: 'ทำไมต้องเขียนตัวแปรหนึ่งในรูปของอีกตัวแปรก่อนแทนค่า', opts: ['เพื่อแทนลงในอีกสมการ แล้วเหลือตัวแปรเดียว', 'เพื่อให้ได้คำตอบหลายคู่', 'เพื่อวาดกราฟให้สวย'], right: 'เพื่อแทนลงในอีกสมการ แล้วเหลือตัวแปรเดียว', hint: 'สมการตัวแปรเดียวแก้ได้ทันที', sig: 'wy', diff: 3 }),
    lsyNum('xy', { q: `จาก ${lsyE(1, b, d)} เขียนในรูป x = my + n ค่า m เท่ากับเท่าใด`, a: -b, hint: `x = ${lsyEy(-b, d, '', 'y').replace(/^ = /, '')}`, sig: 'm' + b + d, diff: 3 })
  ]; };

/* ⑨ วิธีแทนค่า */
const lsyG9 = () => { const x0 = lsyNz(-4, 5), y0 = lsyNz(-4, 6), m = lsyNz(-3, 3), k = y0 - m * x0, a = lsyNz(1, 5), b = lsyNz(-4, 4), c = a * x0 + b * y0, x1 = lsyR(1, 6), y1 = lsyNz(-3, 5), p = lsyR(2, 4), q = x1 - p * y1, d = lsyR(2, 5), e = lsyNz(-4, 4), f = d * x1 + e * y1;
  const sub = `${a}x${lsyTm(b, '', false)}(${lsyTm(m, 'x', true)}${k ? lsyTm(k, '', false) : ''}) = ${lsyM(c)}`;
  return [
    lsyOpt('step', { story: lsySys(lsyEy(m, k), lsyE(a, b, c)), q: 'แทน y จากสมการ (1) ลงในสมการ (2) ได้ข้อใด', opts: [sub, `${a}x${lsyTm(b, 'x', false)}${k ? lsyTm(k, '', false) : ''} = ${lsyM(c)}`, `${a}(${lsyTm(m, 'x', true)}${k ? lsyTm(k, '', false) : ''})${lsyTm(b, 'y', false)} = ${lsyM(c)}`], right: sub, hint: 'เขียนวงเล็บแทนที่ y ทั้งก้อน', sig: 'st' + m + k + a + b, diff: 3 }),
    lsyNum('x', { story: lsySys(lsyEy(m, k), lsyE(a, b, c)), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: x0, hint: 'แทน y จาก (1) ลงใน (2) แล้วแก้สมการตัวแปรเดียว', sig: 'x' + m + k + a + b, diff: 4 }),
    lsyNum('y', { story: lsySys(lsyEy(m, k), lsyE(a, b, c)), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: y0, hint: 'หา x ก่อน แล้วแทนกลับใน (1)', sig: 'y' + m + k + a + b, diff: 5 }),
    lsyOpt('pair', { story: lsySys(`x = ${p}y${q ? lsyTm(q, '', false) : ''}`, lsyE(d, e, f)), q: 'คำตอบของระบบสมการคือข้อใด', opts: lsyPairs(x1, y1), right: lsyPr(x1, y1), hint: 'แทน x จาก (1) ลงใน (2) หา y ก่อน', sig: 'pr' + p + q + d + e, diff: 5 }),
    lsyNum('y2', { story: lsySys(`x = ${p}y${q ? lsyTm(q, '', false) : ''}`, lsyE(d, e, f)), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: y1, hint: `${d}(${p}y${q ? lsyTm(q, '', false) : ''})${lsyTm(e, 'y', false)} = ${lsyM(f)}`, sig: 'y2' + p + q + d + e, diff: 5 }),
    lsyOpt('order', { q: 'ขั้นตอนของวิธีแทนค่าเรียงถูกต้องคือข้อใด', opts: ['จัดรูป → แทนในอีกสมการ → แก้หาตัวแปรแรก → แทนกลับหาอีกตัว', 'แทนกลับ → จัดรูป → แก้สมการ', 'บวกสมการ → หาร → ตรวจคำตอบ'], right: 'จัดรูป → แทนในอีกสมการ → แก้หาตัวแปรแรก → แทนกลับหาอีกตัว', hint: 'เริ่มจากเขียนตัวแปรหนึ่งในรูปอีกตัว', sig: 'or', diff: 3 }),
    lsyOpt('mist', { story: lsySys(lsyEy(2, 1), '3x + 2y = 16'), q: 'นักเรียนเขียน 3x + 2(2x) + 1 = 16 ผิดตรงไหน', opts: ['ลืมคูณ 2 เข้าไปกับ 1 ในวงเล็บ', 'ควรแทน x แทน y', 'ถูกต้องแล้ว'], right: 'ลืมคูณ 2 เข้าไปกับ 1 ในวงเล็บ', hint: 'ต้องเป็น 3x + 2(2x + 1) = 16', sig: 'ms', diff: 4 }),
    lsyNum('sub', { story: lsySys(lsyEy(2, 1), '3x + 2y = 16'), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: 2, hint: '3x + 2(2x + 1) = 16 → 7x + 2 = 16', sig: 'sb', diff: 3 }),
    lsyTF('ไม่ว่าจะเขียนตัวแปรใดในรูปของอีกตัวแปรก่อน คำตอบของระบบสมการเหมือนกัน', true, 'เป็นระบบเดียวกัน คำตอบจึงเท่ากัน', 3),
    lsyNum('xy', { story: lsySys('x = 2y', `x + y = ${3 * y1 > 0 ? 3 * Math.abs(y1) : 6}`), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: 3 * y1 > 0 ? Math.abs(y1) : 2, hint: 'แทน x = 2y ใน (2): 3y = …', sig: 'xy' + y1, diff: 3 }),
    lsyTF('หลังแทนค่าแล้ว จะได้สมการที่มีตัวแปรเดียว', true, 'นี่คือเป้าหมายของวิธีแทนค่า', 2)
  ]; };

/* ⑩ ฝึกแทนค่า: ต้องจัดรูปก่อน มีสัมประสิทธิ์ เศษส่วน วงเล็บ */
const lsyG10 = () => { const x0 = lsyR(-3, 6), y0 = lsyR(-3, 6), s = lsyMk(x0, y0, { a: lsyR(2, 5), b: 1 }), x2 = 2 * lsyR(1, 4), y2 = 3 * lsyNz(-2, 3), k1 = x2 / 2 + y2 / 3, s2 = { d: 1, e: -1, f: x2 - y2 }, x3 = lsyR(1, 6), y3 = lsyR(1, 6), c3 = 3 * (x3 - 1) - 2 * y3, x4 = lsyR(2, 7), y4 = lsyR(1, 5);
  const x5 = 4 * lsyR(1, 3), y5 = 2 * lsyR(1, 4), s5 = x5 / 4 + y5 / 2;
  return [
    lsyNum('x', { story: lsyS2(s), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: x0, hint: 'เขียน y จากสมการ (1) ในรูปของ x แล้วแทนลงใน (2)', sig: 'x' + s.a + s.c + s.d + s.e, diff: 5 }),
    lsyNum('y', { story: lsyS2(s), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: y0, hint: 'หา x ก่อน แล้วแทนกลับ', sig: 'y' + s.a + s.c + s.d + s.e, diff: 6 }),
    lsyNum('fr', { story: lsySys(`${lsyFr('x', 2)} + ${lsyFr('y', 3)} = ${lsyM(k1)}`, lsyE(1, -1, s2.f)), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: x2, hint: 'คูณสมการ (1) ด้วย 6 ก่อน: 3x + 2y = ' + lsyM(6 * k1), sig: 'fr' + x2 + y2, diff: 7 }),
    lsyNum('fr2', { story: lsySys(`${lsyFr('x', 4)} + ${lsyFr('y', 2)} = ${s5}`, `x = 2y${x5 - 2 * y5 ? lsyTm(x5 - 2 * y5, '', false) : ''}`), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: y5, hint: 'คูณ (1) ด้วย 4 แล้วแทน x จาก (2)', sig: 'f2' + x5 + y5, diff: 7 }),
    lsyNum('br', { story: lsySys(`3(x − 1) = 2y${c3 > 0 ? ' + ' + c3 : c3 < 0 ? ' − ' + -c3 : ''}`, lsyE(1, 1, x3 + y3)), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: x3, hint: 'กระจายวงเล็บและจัดรูปสมการ (1) ก่อน แล้วใช้ y = ' + (x3 + y3) + ' − x', sig: 'br' + x3 + y3, diff: 7 }),
    lsyOpt('none', { story: lsySys('y = 2x + 3', '4x − 2y = 5'), q: 'แทนค่าแล้วได้ 4x − 2(2x + 3) = 5 หรือ −6 = 5 แสดงว่าอะไร', opts: ['ระบบสมการไม่มีคำตอบ', 'x = 0', 'ระบบมีคำตอบมากมาย'], right: 'ระบบสมการไม่มีคำตอบ', hint: 'ได้ประโยคที่เป็นเท็จเสมอ', sig: 'nn', diff: 6 }),
    lsyOpt('many', { story: lsySys('y = 3 − x', '2x + 2y = 6'), q: 'แทนค่าแล้วได้ 6 = 6 แสดงว่าอะไร', opts: ['ระบบมีคำตอบมากมายไม่จำกัด', 'ระบบไม่มีคำตอบ', 'x = 6'], right: 'ระบบมีคำตอบมากมายไม่จำกัด', hint: 'ได้ประโยคที่เป็นจริงเสมอ', sig: 'mn', diff: 6 }),
    lsyNum('both', { story: lsySys(lsyE(2, -1, 2 * x4 - y4), lsyE(3, 2, 3 * x4 + 2 * y4)), q: 'ถ้าคำตอบคือ (a, b) ค่า a + b เท่ากับเท่าใด', a: x4 + y4, hint: `จาก (1): y = 2x − ${lsyM(2 * x4 - y4)}`, sig: 'bt' + x4 + y4, diff: 6 }),
    lsyNum('yy', { story: lsySys(lsyE(2, 1, 2 * x4 + y4), lsyE(3, 2, 3 * x4 + 2 * y4)), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: y4, hint: 'จาก (1): y = … − 2x แล้วแทนใน (2)', sig: 'yy' + x4 + y4, diff: 6 }),
    lsyTF('ถ้าแทนค่าแล้วได้ 0 = 0 แสดงว่าระบบไม่มีคำตอบ', false, '0 = 0 เป็นจริงเสมอ แสดงว่ามีคำตอบมากมาย', 5),
    lsyOpt('pick', { story: lsySys(lsyE(5, 3, 5 * 2 + 3 * 7), lsyE(1, -2, 2 - 14)), q: 'ควรเขียนตัวแปรใดจากสมการใดก่อนจึงสะดวกที่สุด', opts: ['x จากสมการ (2)', 'y จากสมการ (1)', 'x จากสมการ (1)'], right: 'x จากสมการ (2)', hint: 'x ในสมการ (2) มีสัมประสิทธิ์ 1', sig: 'pk', diff: 4 })
  ]; };

/* ⑪ แนวคิดการกำจัดตัวแปร */
const lsyG11 = () => { const sm = lsyR(8, 20), df = lsyR(1, 6) * 2 - (sm % 2), x0 = (sm + df) / 2, y0 = (sm - df) / 2, a = lsyR(2, 5), b = lsyR(1, 4), p = lsyR(1, 6), q = lsyR(1, 6), A = a * p + b * q, B = p + b * q;
  return [
    lsyOpt('add', { story: lsySys(`x + y = ${sm}`, `x − y = ${df}`), q: 'นำสมการ (1) + (2) ได้ข้อใด', opts: [`2x = ${sm + df}`, `2y = ${sm + df}`, `2x = ${sm - df}`], right: `2x = ${sm + df}`, hint: 'y กับ −y บวกกันได้ 0 — ข้างซ้ายบวกข้างซ้าย ข้างขวาบวกข้างขวา', sig: 'ad' + sm + df, diff: 2 }),
    lsyNum('x', { story: lsySys(`x + y = ${sm}`, `x − y = ${df}`), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: x0, hint: `2x = ${sm + df}`, sig: 'x' + sm + df, diff: 2 }),
    lsyNum('sub', { story: lsySys(`x + y = ${sm}`, `x − y = ${df}`), q: 'นำสมการ (1) − (2) ได้ 2y = เท่าใด', a: sm - df, hint: 'y − (−y) = 2y และ ' + sm + ' − ' + df, sig: 'sb' + sm + df, diff: 3 }),
    lsyOpt('op', { story: lsySys(lsyE(a, b, A), lsyE(1, b, B)), q: 'ต้องทำอย่างไรจึงจะกำจัด y ได้ทันที', opts: ['นำสมการ (1) − (2)', 'นำสมการ (1) + (2)', 'คูณสมการ (2) ด้วย 2'], right: 'นำสมการ (1) − (2)', hint: 'สัมประสิทธิ์ของ y เท่ากัน (เครื่องหมายเหมือนกัน) → ลบกัน', sig: 'op' + a + b, diff: 3 }),
    lsyNum('subx', { story: lsySys(lsyE(a, b, A), lsyE(1, b, B)), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: p, hint: `(1) − (2): ${a - 1}x = ${A - B}`, sig: 'sx' + a + b + p + q, diff: 4 }),
    lsyOpt('op2', { story: lsySys(lsyE(a, -b, a * p - b * q), lsyE(1, b, B)), q: 'ต้องทำอย่างไรจึงจะกำจัด y ได้ทันที', opts: ['นำสมการ (1) + (2)', 'นำสมการ (1) − (2)', 'กำจัดไม่ได้'], right: 'นำสมการ (1) + (2)', hint: 'สัมประสิทธิ์ของ y เป็นจำนวนตรงข้ามกัน → บวกกัน', sig: 'o2' + a + b, diff: 3 }),
    lsyTF('การบวกสมการ คือการนำข้างซ้ายบวกข้างซ้าย และข้างขวาบวกข้างขวา', true, 'ถ้า a = b และ c = d แล้ว a + c = b + d', 2),
    lsyOpt('why', { q: 'ทำไมนำสมการสองสมการมาบวกกันได้ แล้วยังเป็นจริง', opts: ['สมบัติการเท่ากัน: ถ้า a = b และ c = d แล้ว a + c = b + d', 'เพราะตัวแปรหายไปเอง', 'เพราะกราฟเป็นเส้นตรง'], right: 'สมบัติการเท่ากัน: ถ้า a = b และ c = d แล้ว a + c = b + d', hint: 'ของที่เท่ากันบวกของที่เท่ากัน ผลย่อมเท่ากัน', sig: 'wy', diff: 3 }),
    lsyOpt('mist', { story: lsySys(`3x + y = ${3 * 4 + 2}`, `x + y = 6`), q: 'นักเรียนลบสมการได้ 2x = 14 − 6 แต่เขียน 2x + 2y = 8 ผิดตรงไหน', opts: ['y − y = 0 ไม่ใช่ 2y', 'ต้องได้ 4x', 'ถูกต้องแล้ว'], right: 'y − y = 0 ไม่ใช่ 2y', hint: 'ลบกันพจน์ต่อพจน์', sig: 'ms', diff: 4 }),
    lsyTF('ถ้าสัมประสิทธิ์ของ y เป็น 3 และ −3 ให้นำสมการมาลบกันเพื่อกำจัด y', false, '3y + (−3y) = 0 ต้องบวกกัน', 4)
  ]; };

/* ⑫ วิธีกำจัดตัวแปร */
const lsyG12 = () => { const S = () => lsyMk(lsyNz(-4, 5), lsyNz(-4, 5), { lim: 6 }), s1 = S(), s2 = S(), s3 = S(), a = lsyR(2, 5), d = lsyR(2, 5) + (a === 4 ? 1 : 0), x4 = lsyR(1, 5), y4 = lsyR(1, 5);
  const lcm = (p, q) => { const g = (m, n) => n ? g(n, m % n) : m; return p / g(p, q) * q; }, L = lcm(Math.abs(a), Math.abs(d));
  const dec = { x: lsyR(1, 5), y: lsyR(1, 5) };
  return [
    lsyOpt('mul', { story: lsySys(`${a}x + 3y = ${a * x4 + 3 * y4}`, `${d}x − 2y = ${d * x4 - 2 * y4}`), q: 'ถ้าต้องการกำจัด x ควรทำอย่างไร', opts: [`(1) × ${L / a} และ (2) × ${L / d} แล้วนำมาลบกัน`, `(1) × ${d} แล้วบวกกับ (2)`, 'บวกสมการทันที'], right: `(1) × ${L / a} และ (2) × ${L / d} แล้วนำมาลบกัน`, hint: `ทำสัมประสิทธิ์ของ x ให้เท่ากันเป็น ค.ร.น. ของ ${a} และ ${d} คือ ${L}`, sig: 'ml' + a + d, diff: 4 }),
    lsyOpt('muly', { story: lsySys(`${a}x + 3y = ${a * x4 + 3 * y4}`, `${d}x − 2y = ${d * x4 - 2 * y4}`), q: 'ถ้าต้องการกำจัด y ควรทำอย่างไร', opts: ['(1) × 2 และ (2) × 3 แล้วนำมาบวกกัน', '(1) × 2 และ (2) × 3 แล้วนำมาลบกัน', '(1) × 3 และ (2) × 2'], right: '(1) × 2 และ (2) × 3 แล้วนำมาบวกกัน', hint: 'ได้ 6y กับ −6y เป็นจำนวนตรงข้ามกัน จึงบวก', sig: 'my' + a + d, diff: 5 }),
    lsyNum('x', { story: lsySys(`${a}x + 3y = ${a * x4 + 3 * y4}`, `${d}x − 2y = ${d * x4 - 2 * y4}`), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: x4, hint: '(1) × 2 + (2) × 3 กำจัด y', sig: 'x' + a + d + x4 + y4, diff: 5 }),
    lsyNum('x1', { story: lsyS2(s1), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: s1.x, hint: 'ทำสัมประสิทธิ์ของตัวแปรหนึ่งให้เท่ากัน (หรือตรงข้ามกัน) แล้วบวก/ลบ', sig: 'x1' + s1.a + s1.b + s1.d + s1.e, diff: 6 }),
    lsyNum('y2', { story: lsyS2(s2), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: s2.y, hint: 'กำจัด x ก่อน จะได้ค่า y ทันที', sig: 'y2' + s2.a + s2.b + s2.d + s2.e, diff: 6 }),
    lsyNum('sum', { story: lsyS2(s3), q: 'ถ้าคำตอบคือ (a, b) ค่า a + b เท่ากับเท่าใด', a: s3.x + s3.y, hint: 'หาทั้ง a และ b ก่อน', sig: 'sm' + s3.a + s3.b + s3.d + s3.e, diff: 7 }),
    lsyNum('dec', { story: lsySys(`0.${2}x + 0.${3}y = ${Math.round(2 * dec.x + 3 * dec.y) / 10}`, `x − y = ${lsyM(dec.x - dec.y)}`), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: dec.x, hint: 'คูณสมการ (1) ด้วย 10 ให้เป็นจำนวนเต็มก่อน', sig: 'dc' + dec.x + dec.y, diff: 7 }),
    lsyOpt('lcm', { story: lsySys(`4x + 3y = ${4 * x4 + 3 * y4}`, `6x − 5y = ${6 * x4 - 5 * y4}`), q: 'ทำสัมประสิทธิ์ของ x ให้เท่ากัน ควรทำให้เป็นจำนวนใดจึงคูณน้อยที่สุด', opts: ['12', '24', '10'], right: '12', hint: 'ค.ร.น. ของ 4 และ 6', sig: 'lc', diff: 4 }),
    lsyTF('ถ้านำสมการ (1) คูณด้วย 3 ต้องคูณทุกพจน์ รวมทั้งค่าคงตัวทางขวาด้วย', true, 'สมบัติการเท่ากันสำหรับการคูณ', 2),
    lsyNum('y4', { story: lsySys(`${a}x + 3y = ${a * x4 + 3 * y4}`, `${d}x − 2y = ${d * x4 - 2 * y4}`), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: y4, hint: 'หา x ก่อน แล้วแทนกลับ', sig: 'y4' + a + d + x4 + y4, diff: 6 })
  ]; };

/* ⑬ แบบผสม: เลือกวิธีให้เหมาะ */
const lsyG13 = () => { const S = () => lsyMk(lsyNz(-4, 5), lsyNz(-4, 5), { lim: 5 }), s1 = S(), s2 = S(), x0 = lsyR(-3, 5), y0 = lsyR(-3, 5), m = lsyNz(-3, 3), k = y0 - m * x0, a = lsyR(2, 5), b = lsyNz(-4, 4), typ = lsyP(['none', 'many']), A = lsyR(1, 4), B = lsyNz(-3, 3), C = lsyNz(-8, 8), K = lsyP([2, 3]);
  return [
    lsyOpt('mth1', { story: lsySys(lsyEy(m, k), lsyE(a, b, a * x0 + b * y0)), q: 'ระบบนี้เหมาะกับวิธีใดที่สุด', opts: ['แทนค่า — สมการ (1) เขียน y ไว้แล้ว', 'กำจัดตัวแปร — ต้องคูณทั้งสองสมการ', 'วาดกราฟเท่านั้น'], right: 'แทนค่า — สมการ (1) เขียน y ไว้แล้ว', hint: 'ถ้ามีตัวแปรหนึ่งอยู่ในรูปของอีกตัวแล้ว แทนค่าได้ทันที', sig: 'm1', diff: 3 }),
    lsyOpt('mth2', { story: lsySys(`${a}x + ${Math.abs(b)}y = ${a * x0 + Math.abs(b) * y0}`, `${a + 1}x − ${Math.abs(b)}y = ${(a + 1) * x0 - Math.abs(b) * y0}`), q: 'ระบบนี้เหมาะกับวิธีใดที่สุด', opts: ['กำจัดตัวแปร — บวกสมการแล้ว y หายไปทันที', 'แทนค่า — ต้องจัดรูปเป็นเศษส่วน', 'วาดกราฟเท่านั้น'], right: 'กำจัดตัวแปร — บวกสมการแล้ว y หายไปทันที', hint: 'สัมประสิทธิ์ของ y เป็นจำนวนตรงข้ามกันอยู่แล้ว', sig: 'm2', diff: 3 }),
    lsyNum('x1', { story: lsyS2(s1), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: s1.x, hint: 'เลือกวิธีที่สะดวก แล้วตรวจคำตอบด้วยการแทนค่า', sig: 'x1' + s1.a + s1.b + s1.d + s1.e, diff: 6 }),
    lsyNum('y1', { story: lsyS2(s2), q: 'ค่า y ของคำตอบเท่ากับเท่าใด', a: s2.y, hint: 'เลือกวิธีที่สะดวก', sig: 'y1' + s2.a + s2.b + s2.d + s2.e, diff: 6 }),
    lsyNum('sub', { story: lsySys(lsyEy(m, k), lsyE(a, b, a * x0 + b * y0)), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: x0, hint: 'แทน y จาก (1) ลงใน (2)', sig: 'sb' + m + k + a + b, diff: 5 }),
    lsyOpt('spec', { story: lsySys(lsyE(A, B, C), lsyE(K * A, K * B, typ === 'many' ? K * C : K * C + lsyNz(-3, 3))), q: 'ผลการแก้ระบบสมการนี้เป็นอย่างไร', opts: ['ไม่มีคำตอบ', 'มีคำตอบมากมายไม่จำกัด', 'มีคำตอบเดียว'], right: typ === 'many' ? 'มีคำตอบมากมายไม่จำกัด' : 'ไม่มีคำตอบ', hint: `ลอง (1) × ${K} แล้วเทียบกับ (2)`, sig: 'sp' + typ + A + B + C, diff: 6 }),
    lsyNum('expr', { story: lsyS2(s1), q: 'ถ้าคำตอบคือ (a, b) ค่า 2a − b เท่ากับเท่าใด', a: 2 * s1.x - s1.y, hint: 'หา a, b ก่อนแล้วแทนในนิพจน์', sig: 'ex' + s1.a + s1.b + s1.d + s1.e, diff: 7 }),
    lsyTF('ระบบสมการเดียวกัน ใช้วิธีแทนค่าหรือกำจัดตัวแปร ต้องได้คำตอบเท่ากัน', true, 'วิธีต่างกันแต่ระบบเดียวกัน', 2),
    lsyNum('x2', { story: lsyS2(s2), q: 'ค่า x ของคำตอบเท่ากับเท่าใด', a: s2.x, hint: 'เลือกวิธีที่สะดวก', sig: 'x2' + s2.a + s2.b + s2.d + s2.e, diff: 6 }),
    lsyOpt('sw', { story: lsySys('x = 3y', 'x + y = 20'), q: 'วิธีที่สั้นที่สุดคือข้อใด', opts: ['แทน x = 3y ใน (2) ได้ 4y = 20', 'คูณ (2) ด้วย 3 แล้วลบ', 'วาดกราฟ'], right: 'แทน x = 3y ใน (2) ได้ 4y = 20', hint: 'x อยู่ในรูปของ y แล้ว', sig: 'sw', diff: 3 })
  ]; };

/* ⑭ ตรวจสอบคำตอบ / จับผิดวิธีทำ */
const lsyG14 = () => { const s = lsyMk(lsyNz(-3, 5), lsyNz(-3, 5), { lim: 5 }), p1 = [s.x + s.b, s.y - s.a], sm = lsyR(8, 16), df = 2 * lsyR(1, 3) - (sm % 2), xx = (sm + df) / 2;
  const s2 = lsyMk(lsyR(1, 5), lsyR(1, 5), { lim: 4 });
  return [
    lsyTF(`นักเรียนได้คำตอบ ${lsyPr(...p1)} สำหรับระบบ ${lsyE(s.a, s.b, s.c)} และ ${lsyE(s.d, s.e, s.f)} คำตอบนี้ถูกต้อง`, false, `แทนในสมการ (1) เป็นจริง แต่สมการ (2) ได้ ${lsyM(s.d * p1[0] + s.e * p1[1])} ≠ ${lsyM(s.f)} — ต้องตรวจทั้งสองสมการ`, 4),
    lsyTF(`นักเรียนได้คำตอบ ${lsyPr(s.x, s.y)} สำหรับระบบ ${lsyE(s.a, s.b, s.c)} และ ${lsyE(s.d, s.e, s.f)} คำตอบนี้ถูกต้อง`, true, 'แทนค่าแล้วเป็นจริงทั้งสองสมการ', 3),
    lsyOpt('enough', { q: 'ตรวจคำตอบของระบบสมการโดยแทนค่าในสมการเดียวพอหรือไม่', opts: ['ไม่พอ ต้องแทนในทั้งสองสมการ', 'พอ ถ้าสมการแรกเป็นจริง', 'ไม่ต้องตรวจ'], right: 'ไม่พอ ต้องแทนในทั้งสองสมการ', hint: 'มีคู่อันดับมากมายที่เป็นจริงในสมการเดียว', sig: 'en', diff: 2 }),
    lsyOpt('err1', { story: `<div class="lsy-wk">x + y = ${sm} …(1)<br>x − y = ${df} …(2)<br>① (1) − (2): 0 = ${sm - df}<br>② ระบบไม่มีคำตอบ</div>`, q: 'วิธีทำนี้ผิดที่ขั้นใด และผิดอย่างไร', opts: ['ขั้น ① y − (−y) = 2y ไม่ใช่ 0', 'ขั้น ② ควรตอบว่ามีคำตอบมากมาย', 'ไม่ผิด'], right: 'ขั้น ① y − (−y) = 2y ไม่ใช่ 0', hint: 'ลบจำนวนลบ = บวก', sig: 'e1' + sm, diff: 5 }),
    lsyOpt('err2', { story: `<div class="lsy-wk">2x + 3y = ${2 * s2.x + 3 * s2.y} …(1)<br>x − y = ${lsyM(s2.x - s2.y)} …(2)<br>① (2) × 2: 2x − 2y = ${lsyM(s2.x - s2.y)}<br>② (1) − ①: 5y = …</div>`, q: 'วิธีทำนี้ผิดที่ขั้นใด', opts: ['ขั้น ① ลืมคูณ 2 กับข้างขวา', 'ขั้น ② ต้องบวกแทนลบ', 'ไม่ผิด'], right: 'ขั้น ① ลืมคูณ 2 กับข้างขวา', hint: `ต้องได้ 2x − 2y = ${lsyM(2 * (s2.x - s2.y))}`, sig: 'e2' + s2.x + s2.y, diff: 5 }),
    lsyOpt('err3', { story: `<div class="lsy-wk">y = x + 2 …(1)<br>3x + y = 14 …(2)<br>① 3x + x + 2 = 14<br>② 4x = 16 → x = 4<br>③ y = 4 + 2 = 6</div>`, q: 'วิธีทำนี้ผิดที่ขั้นใด', opts: ['ขั้น ② 4x = 12 ไม่ใช่ 16', 'ขั้น ① แทนค่าผิด', 'ขั้น ③ ต้องแทนใน (2)'], right: 'ขั้น ② 4x = 12 ไม่ใช่ 16', hint: '4x + 2 = 14 → 4x = 12 → x = 3, y = 5', sig: 'e3', diff: 6 }),
    lsyNum('xx', { story: lsySys(`x + y = ${sm}`, `x − y = ${df}`), q: 'คำตอบที่ถูกต้อง ค่า x เท่ากับเท่าใด', a: xx, hint: '(1) + (2): 2x = ' + (sm + df), sig: 'xx' + sm + df, diff: 3 }),
    lsyNum('2ab', { story: lsyS2(s2), q: 'ถ้า (a, b) เป็นคำตอบของระบบ ค่า 2a + b เท่ากับเท่าใด', a: 2 * s2.x + s2.y, hint: 'แก้ระบบหา a และ b ก่อน', sig: '2a' + s2.a + s2.b + s2.d + s2.e, diff: 6 }),
    lsyNum('yy', { story: lsySys(`x + y = ${sm}`, `x − y = ${df}`), q: 'คำตอบที่ถูกต้อง ค่า y เท่ากับเท่าใด', a: sm - xx, hint: 'แทน x กลับในสมการ (1)', sig: 'yy' + sm + df, diff: 3 }),
    lsyOpt('sense', { story: 'แก้โจทย์ “จำนวนนักเรียนชายและหญิง” ได้ x = 12.5', q: 'คำตอบนี้สมเหตุสมผลหรือไม่', opts: ['ไม่สมเหตุสมผล จำนวนคนต้องเป็นจำนวนเต็ม', 'สมเหตุสมผล', 'สมเหตุสมผลถ้าปัดเป็น 13'], right: 'ไม่สมเหตุสมผล จำนวนคนต้องเป็นจำนวนเต็ม', hint: 'ตรวจคำตอบกับสถานการณ์จริงด้วย', sig: 'sn', diff: 4 })
  ]; };

/* =========================================================
   หมวด 3 โจทย์ปัญหา
   ========================================================= */
/* สถานการณ์ (ข้อมูลสมมติ · ชื่อไทย) → { story, ask, sys: [eq1, eq2, wrong...], ans, unit, v: [x แทน, y แทน] } */
const LSY_ST = [
  () => { const v1 = lsyP([5, 10]), v2 = lsyP([1, 2]), x = lsyR(4, 20), y = lsyR(4, 25); return { story: `กระปุกของมินมีเหรียญ ${v1} บาทและเหรียญ ${v2} บาท รวม ${x + y} เหรียญ คิดเป็นเงิน ${v1 * x + v2 * y} บาท`, ask: `มีเหรียญ ${v1} บาทกี่เหรียญ`, vx: `จำนวนเหรียญ ${v1} บาท`, vy: `จำนวนเหรียญ ${v2} บาท`, e1: `x + y = ${x + y}`, e2: `${v1}x + ${v2}y = ${v1 * x + v2 * y}`, w: [`${v2}x + ${v1}y = ${v1 * x + v2 * y}`, `x + y = ${v1 * x + v2 * y}`], a: x, ay: y, unit: 'เหรียญ' }; },
  () => { const pa = lsyP([60, 80, 100]), pc = lsyP([30, 40, 50]), x = lsyR(20, 90), y = lsyR(20, 120); return { story: `สวนน้ำขายบัตรผู้ใหญ่ใบละ ${pa} บาท บัตรเด็กใบละ ${pc} บาท วันหนึ่งขายได้ ${x + y} ใบ ได้เงิน ${(pa * x + pc * y).toLocaleString('en-US')} บาท`, ask: 'ขายบัตรผู้ใหญ่ได้กี่ใบ', vx: 'จำนวนบัตรผู้ใหญ่', vy: 'จำนวนบัตรเด็ก', e1: `x + y = ${x + y}`, e2: `${pa}x + ${pc}y = ${(pa * x + pc * y).toLocaleString('en-US')}`, w: [`${pc}x + ${pa}y = ${(pa * x + pc * y).toLocaleString('en-US')}`, `x − y = ${x + y}`], a: x, ay: y, unit: 'ใบ' }; },
  () => { const x = lsyR(5, 20), y = lsyR(5, 20); return { story: `ฟาร์มของลุงเกษมเลี้ยงไก่และกระต่ายรวม ${x + y} ตัว นับขาได้ ${2 * x + 4 * y} ขา`, ask: 'มีไก่กี่ตัว', vx: 'จำนวนไก่', vy: 'จำนวนกระต่าย', e1: `x + y = ${x + y}`, e2: `2x + 4y = ${2 * x + 4 * y}`, w: [`4x + 2y = ${2 * x + 4 * y}`, `x + y = ${2 * x + 4 * y}`], a: x, ay: y, unit: 'ตัว' }; },
  () => { const w = lsyR(5, 20), d = lsyR(2, 9), l = w + d; return { story: `ที่ดินรูปสี่เหลี่ยมผืนผ้ายาวรอบรูป ${2 * (w + l)} เมตร ด้านยาวยาวกว่าด้านกว้าง ${d} เมตร`, ask: 'ด้านยาวยาวกี่เมตร', vx: 'ความยาว (เมตร)', vy: 'ความกว้าง (เมตร)', e1: `2x + 2y = ${2 * (w + l)}`, e2: `x − y = ${d}`, w: [`x + y = ${2 * (w + l)}`, `y − x = ${d}`], a: l, ay: w, unit: 'ม.', extra: { q: 'ที่ดินมีพื้นที่กี่ตารางเมตร', a: w * l, unit: 'ตร.ม.' } }; },
  () => { const t = lsyR(1, 8), u = t + lsyR(1, 9 - t); if (u > 9) return LSY_ST[0](); return { story: `จำนวนสองหลักจำนวนหนึ่ง ผลบวกของเลขโดดเท่ากับ ${t + u} ถ้าสลับหลักกัน จำนวนใหม่มากกว่าจำนวนเดิม ${9 * (u - t)}`, ask: 'จำนวนเดิมคือจำนวนใด', vx: 'เลขโดดหลักสิบ', vy: 'เลขโดดหลักหน่วย', e1: `x + y = ${t + u}`, e2: `(10y + x) − (10x + y) = ${9 * (u - t)}`, w: [`(10x + y) − (10y + x) = ${9 * (u - t)}`, `x − y = ${t + u}`], a: 10 * t + u, ay: null, unit: '' }; },
  () => { const s = lsyR(6, 14), k = lsyP([3, 4]), f0 = k * s, back = lsyR(2, 5), m2 = lsyP([2, 3]); const F = f0, S = s; /* ปัจจุบัน: พ่อ = k × ลูก ; อีก n ปี พ่อ = m2 × ลูก → n = (F − m2·S)/(m2 − 1) */ const n = (F - m2 * S) / (m2 - 1); if (!(n > 0 && Number.isInteger(n))) return { story: `ปัจจุบันแม่อายุมากกว่าลูก ${F - S} ปี และอายุแม่เป็น ${k} เท่าของอายุลูก`, ask: 'ปัจจุบันลูกอายุกี่ปี', vx: 'อายุแม่ (ปี)', vy: 'อายุลูก (ปี)', e1: `x − y = ${F - S}`, e2: `x = ${k}y`, w: [`y − x = ${F - S}`, `y = ${k}x`], a: S, ay: null, unit: 'ปี' };
    return { story: `ปัจจุบันพ่ออายุเป็น ${k} เท่าของอายุลูก อีก ${n} ปีข้างหน้า พ่อจะมีอายุเป็น ${m2} เท่าของอายุลูก`, ask: 'ปัจจุบันลูกอายุกี่ปี', vx: 'อายุพ่อตอนนี้ (ปี)', vy: 'อายุลูกตอนนี้ (ปี)', e1: `x = ${k}y`, e2: `x + ${n} = ${m2}(y + ${n})`, w: [`x + ${n} = ${m2}y + ${n}`, `y = ${k}x`], a: S, ay: null, unit: 'ปี' }; },
  () => { const p = lsyR(5, 15), q = lsyR(8, 25), a1 = lsyR(2, 4), b1 = lsyR(1, 4), a2 = a1 + lsyR(1, 3), b2 = lsyR(1, 5); if (a1 * b2 === a2 * b1) return LSY_ST[2](); return { story: `ซื้อแอปเปิล ${a1} ผลกับสาลี่ ${b1} ผล จ่าย ${a1 * p + b1 * q} บาท ถ้าซื้อแอปเปิล ${a2} ผลกับสาลี่ ${b2} ผล จ่าย ${a2 * p + b2 * q} บาท`, ask: 'แอปเปิลราคาผลละกี่บาท', vx: 'ราคาแอปเปิลผลละ (บาท)', vy: 'ราคาสาลี่ผลละ (บาท)', e1: `${a1}x + ${b1}y = ${a1 * p + b1 * q}`, e2: `${a2}x + ${b2}y = ${a2 * p + b2 * q}`, w: [a1 === b1 ? `${a1}x − ${b1}y = ${a1 * p + b1 * q}` : `${b1}x + ${a1}y = ${a1 * p + b1 * q}`, `x + y = ${a1 * p + b1 * q + a2 * p + b2 * q}`], a: p, ay: q, unit: 'บาท' }; },
  () => { const x = 1000 * lsyR(5, 30), y = 1000 * lsyR(5, 30), r1 = lsyP([2, 3, 4]), r2 = r1 + lsyP([2, 3]); return { story: `ครูวิไลแบ่งเงิน ${(x + y).toLocaleString('en-US')} บาท ฝากบัญชี ก ได้ดอกเบี้ย ${r1}% ต่อปี และบัญชี ข ได้ดอกเบี้ย ${r2}% ต่อปี ครบปีได้ดอกเบี้ยรวม ${((r1 * x + r2 * y) / 100).toLocaleString('en-US')} บาท`, ask: 'ฝากบัญชี ก กี่บาท', vx: 'เงินในบัญชี ก (บาท)', vy: 'เงินในบัญชี ข (บาท)', e1: `x + y = ${(x + y).toLocaleString('en-US')}`, e2: `${r1}x/100 + ${r2}y/100 = ${((r1 * x + r2 * y) / 100).toLocaleString('en-US')}`, w: [`${r1}x + ${r2}y = ${((r1 * x + r2 * y) / 100).toLocaleString('en-US')}`, `x − y = ${(x + y).toLocaleString('en-US')}`], a: x, ay: y, unit: 'บาท' }; },
  () => { const v1 = lsyR(40, 70), v2 = lsyR(30, v1 - 5), t = lsyP([1, 2, 3]); return { story: `บ้านของต้นกับบ้านของน้ำห่างกัน ${(v1 + v2) * t} กม. ทั้งสองขับรถออกพร้อมกันเข้าหากัน พบกันในเวลา ${t} ชั่วโมง โดยต้นขับได้ไกลกว่าน้ำ ${(v1 - v2) * t} กม.`, ask: 'ต้นขับรถด้วยอัตราเร็วกี่กิโลเมตรต่อชั่วโมง', vx: 'อัตราเร็วของต้น (กม./ชม.)', vy: 'อัตราเร็วของน้ำ (กม./ชม.)', e1: `${t}x + ${t}y = ${(v1 + v2) * t}`, e2: `${t}x − ${t}y = ${(v1 - v2) * t}`, w: [`x + y = ${(v1 + v2) * t * t}`, `${t}y − ${t}x = ${(v1 - v2) * t}`], a: v1, ay: v2, unit: 'กม./ชม.' }; },
  () => { const L = lsyP([20, 40]), pa = lsyP([10, 20]), pb = pa + lsyP([20, 40]), pm = pa + (pb - pa) * lsyP([1, 2, 3]) / 4; const yb = L * (pm - pa) / (pb - pa), xa = L - yb; if (!Number.isInteger(xa)) return LSY_ST[0](); return { story: `ผสมน้ำเชื่อมความหวาน ${pa}% กับ ${pb}% ให้ได้ ${L} ลิตร ที่มีความหวาน ${pm}%`, ask: `ต้องใช้น้ำเชื่อม ${pa}% กี่ลิตร`, vx: `น้ำเชื่อม ${pa}% (ลิตร)`, vy: `น้ำเชื่อม ${pb}% (ลิตร)`, e1: `x + y = ${L}`, e2: `${pa}x + ${pb}y = ${pm * L}`, w: [`${pb}x + ${pa}y = ${pm * L}`, `${pa}x + ${pb}y = ${pm}`], a: xa, ay: yb, unit: 'ลิตร' }; }
];
/* ⑮ แปลงโจทย์ภาษาเป็นระบบสมการ */
/* v468: สัมประสิทธิ์ 1 ไม่เขียน (1x + 1y → x + y) */
const lsyOne = e => String(e).replace(/(^|[^\d.\/])1([xy])(?![\w])/g, '$1$2');
const lsyStC = o => ({ ...o, e1: lsyOne(o.e1), e2: lsyOne(o.e2), w: o.w.map(lsyOne) });
const lsyG15 = () => { const pick = () => lsyStC(LSY_ST[lsyR(0, LSY_ST.length - 1)]()), A = [pick(), pick(), pick(), pick()];
  return [
    lsyOpt('var', { story: A[0].story, q: 'ขั้นแรก ควรกำหนดตัวแปรอย่างไร', opts: [`x แทน${A[0].vx} และ y แทน${A[0].vy}`, 'x แทนเงินทั้งหมด และ y แทนจำนวนทั้งหมด', 'ไม่ต้องกำหนดตัวแปร'], right: `x แทน${A[0].vx} และ y แทน${A[0].vy}`, hint: 'ตัวแปรแทนสิ่งที่ยังไม่ทราบค่า', sig: 'vr' + A[0].story, diff: 2 }),
    lsyOpt('e1', { story: A[1].story + `<br>ให้ x แทน${A[1].vx} y แทน${A[1].vy}`, q: 'สมการจากเงื่อนไขแรกคือข้อใด', opts: [A[1].e1, ...A[1].w.slice(1, 2), A[1].w[0]], right: A[1].e1, hint: 'อ่านเงื่อนไขแรกให้ดี แล้วแปลงทีละคำ', sig: 'e1' + A[1].story, diff: 3 }),
    lsyOpt('e2', { story: A[2].story + `<br>ให้ x แทน${A[2].vx} y แทน${A[2].vy}`, q: 'สมการจากเงื่อนไขที่สองคือข้อใด', opts: [A[2].e2, A[2].w[0], A[2].e1], right: A[2].e2, hint: 'เงื่อนไขที่สองมักเกี่ยวกับเงิน ขา หรือส่วนต่าง', sig: 'e2' + A[2].story, diff: 4 }),
    lsyOpt('sys', { story: A[3].story + `<br>ให้ x แทน${A[3].vx} y แทน${A[3].vy}`, q: 'ระบบสมการที่ถูกต้องคือข้อใด', opts: [`${A[3].e1} และ ${A[3].e2}`, `${A[3].e1} และ ${A[3].w[0]}`, `${A[3].w[1]} และ ${A[3].e2}`], right: `${A[3].e1} และ ${A[3].e2}`, hint: 'ต้องถูกทั้งสองสมการ', sig: 'sy' + A[3].story, diff: 5 }),
    lsyOpt('order', { q: 'ขั้นตอนการแก้โจทย์ปัญหาด้วยระบบสมการ เรียงถูกต้องคือข้อใด', opts: ['ระบุสิ่งที่ไม่รู้ → กำหนดตัวแปร → เขียน 2 สมการ → แก้ระบบ → ตรวจกับโจทย์', 'แก้ระบบ → กำหนดตัวแปร → ตรวจ', 'เขียนสมการ → ตอบ → กำหนดตัวแปร'], right: 'ระบุสิ่งที่ไม่รู้ → กำหนดตัวแปร → เขียน 2 สมการ → แก้ระบบ → ตรวจกับโจทย์', hint: 'ตรวจคำตอบเป็นขั้นสุดท้าย', sig: 'od', diff: 2 }),
    lsyOpt('more', { q: '“A มากกว่า B อยู่ 7” เขียนเป็นสมการได้ข้อใด (x แทน A, y แทน B)', opts: ['x − y = 7', 'y − x = 7', 'x + y = 7'], right: 'x − y = 7', hint: 'ตัวที่มากกว่าเป็นตัวตั้ง', sig: 'mr', diff: 2 }),
    lsyOpt('times', { q: '“A เป็น 3 เท่าของ B” เขียนเป็นสมการได้ข้อใด (x แทน A, y แทน B)', opts: ['x = 3y', 'y = 3x', 'x + 3 = y'], right: 'x = 3y', hint: 'B คูณ 3 ได้ A', sig: 'tm', diff: 3 }),
    lsyOpt('half', { q: '“ครึ่งหนึ่งของผลบวกของสองจำนวนเท่ากับ 20” เขียนเป็นสมการได้ข้อใด', opts: ['(x + y) ÷ 2 = 20', 'x + y ÷ 2 = 20', 'x + y = 10'], right: '(x + y) ÷ 2 = 20', hint: 'ต้องบวกกันก่อนแล้วจึงหาร 2', sig: 'hf', diff: 4 }),
    lsyOpt('digit', { q: 'จำนวนสองหลักที่มีเลขโดดหลักสิบ x และหลักหน่วย y เขียนแทนด้วยข้อใด', opts: ['10x + y', 'x + y', 'xy'], right: '10x + y', hint: 'หลักสิบมีค่าประจำหลัก 10', sig: 'dg', diff: 4 }),
    lsyOpt('age', { q: '“อีก 5 ปีข้างหน้า อายุพ่อเป็น 2 เท่าของอายุลูก” (x = อายุพ่อตอนนี้, y = อายุลูกตอนนี้)', opts: ['x + 5 = 2(y + 5)', 'x + 5 = 2y + 5', 'x = 2y + 5'], right: 'x + 5 = 2(y + 5)', hint: 'ทั้งสองคนอายุเพิ่ม 5 ปี', sig: 'ag', diff: 5 })
  ]; };

/* ⑯ โจทย์ประยุกต์ */
const lsyG16 = () => { const items = [], used = new Set();
  for (let i = 0; i < LSY_ST.length; i++) { const t = lsyStC(LSY_ST[i]()); if (used.has(t.story)) continue; used.add(t.story);
    items.push(lsyNum('ap' + i, { story: t.story, q: t.ask, a: t.a, unit: t.unit, hint: `ให้ x แทน${t.vx} y แทน${t.vy}: ${t.e1} และ ${t.e2}`, sig: 'ap' + i + t.story, diff: 5 + (i % 4) }));
    if (t.extra) items.push(lsyNum('ex' + i, { story: t.story, q: t.extra.q, a: t.extra.a, unit: t.extra.unit, hint: 'หาความกว้างและความยาวก่อน แล้วคูณกัน', sig: 'ex' + t.story, diff: 8 })); }
  return [...items, lsyOpt('sense', { story: 'แก้โจทย์จำนวนไก่และกระต่ายได้ คำตอบเป็น x = −3', q: 'ควรทำอย่างไร', opts: ['ตรวจสมการใหม่ เพราะจำนวนสัตว์ติดลบไม่ได้', 'ตอบ −3 ตัว', 'ปัดเป็น 3 ตัว'], right: 'ตรวจสมการใหม่ เพราะจำนวนสัตว์ติดลบไม่ได้', hint: 'คำตอบต้องสมเหตุสมผลกับสถานการณ์', sig: 'sn', diff: 4 })]; };

/* =========================================================
   lessons (หน้าสอนมาจาก m3syd.js)
   ========================================================= */
const LSL = (no, place, title, short, goal, game) => ({ id: 3700 + no, no, place, title, short, tone: TONES5[(no + 3) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M3C7 = [
  LSL(1, 'ท่าเรือสองตัวแปร', 'รู้จักสมการเชิงเส้นสองตัวแปร', 'สมการสองตัวแปร', 'รู้จักรูป ax + by = c และ Ax + By + C = 0 ตัวแปร สัมประสิทธิ์ และค่าคงตัว', lsyG1),
  LSL(2, 'สะพานคู่อันดับ', 'คำตอบของสมการสองตัวแปร', 'คำตอบของสมการ', 'แทนค่า x และ y เพื่อตรวจว่าคู่อันดับใดเป็นคำตอบของสมการ', lsyG2),
  LSL(3, 'ลานเส้นตรง', 'หนึ่งสมการมีคำตอบได้หลายคู่', 'คำตอบหลายคู่', 'คำตอบของสมการเชิงเส้นสองตัวแปรมีมากมาย และเรียงเป็นเส้นตรงบนกราฟ', lsyG3),
  LSL(4, 'ประตูคู่แฝด', 'ความหมายของระบบสมการ', 'ระบบสมการ', 'ระบบสมการคือสมการตั้งแต่สองสมการที่ต้องเป็นจริงพร้อมกัน', lsyG4),
  LSL(5, 'ด่านตรวจคู่อันดับ', 'คำตอบของระบบสมการ', 'คำตอบของระบบ', 'หาคู่อันดับที่ทำให้สมการทั้งสองเป็นจริงพร้อมกัน', lsyG5),
  LSL(6, 'ทางแยกน้ำแข็ง', 'ระบบสมการมีคำตอบกี่แบบ', 'คำตอบ 3 แบบ', 'ระบบสมการมีคำตอบได้ 3 แบบ: ตัดกัน 1 คำตอบ · ขนานกัน ไม่มีคำตอบ · ทับกัน มีคำตอบมากมายไม่จำกัด', lsyG6),
  LSL(7, 'หอสังเกตกราฟ', 'แก้ระบบสมการด้วยกราฟ', 'แก้ด้วยกราฟ', 'เขียนกราฟของสมการทั้งสอง อ่านจุดตัดเป็นคำตอบเดียวของระบบ แล้วตรวจด้วยการแทนค่า', lsyG7),
  LSL(8, 'ห้องจัดรูป', 'เขียนตัวแปรหนึ่งในรูปของอีกตัวแปร', 'จัดรูปสมการ', 'จัดรูปสมการเพื่อเขียน x ในรูปของ y หรือ y ในรูปของ x', lsyG8),
  LSL(9, 'สถานีแทนค่า', 'วิธีแทนค่า', 'วิธีแทนค่า', 'นำสมการหนึ่งไปแทนในอีกสมการ ให้เหลือตัวแปรเดียว แล้วหาคำตอบ', lsyG9),
  LSL(10, 'โรงฝึกแทนค่า', 'ฝึกแก้ระบบสมการด้วยวิธีแทนค่า', 'ฝึกแทนค่า', 'จัดรูปก่อนแทนค่า ทั้งระบบที่มีสัมประสิทธิ์ วงเล็บ และเศษส่วน', lsyG10),
  LSL(11, 'ตาชั่งสมการ', 'แนวคิดการกำจัดตัวแปร', 'แนวคิดกำจัด', 'บวกหรือลบสมการ (ข้างซ้ายกับข้างซ้าย ข้างขวากับข้างขวา) ทำให้ตัวแปรหนึ่งหายไป', lsyG11),
  LSL(12, 'โรงงานกำจัด', 'วิธีกำจัดตัวแปร', 'วิธีกำจัดตัวแปร', 'คูณสมการให้สัมประสิทธิ์เท่ากันหรือตรงข้ามกัน แล้วบวกหรือลบสมการ', lsyG12),
  LSL(13, 'ทางสองแพร่ง', 'ฝึกแก้ระบบสมการแบบผสม', 'เลือกวิธีแก้', 'เลือกวิธีแทนค่าหรือกำจัดตัวแปรให้เหมาะ และรู้จักระบบที่ไม่มีคำตอบหรือมีมากมาย', lsyG13),
  LSL(14, 'ห้องตรวจงาน', 'ตรวจสอบคำตอบของระบบสมการ', 'ตรวจคำตอบ', 'แทนคำตอบกลับในทั้งสองสมการ และจับผิดวิธีทำที่ผิดพลาด', lsyG14),
  LSL(15, 'ห้องแปลโจทย์', 'แปลงโจทย์ภาษาเป็นระบบสมการ', 'ตั้งสมการ', 'กำหนดตัวแปร แล้วสร้างสมการสองสมการจากเงื่อนไขในโจทย์', lsyG15),
  LSL(16, 'ยอดธารน้ำแข็ง', 'โจทย์ประยุกต์ระบบสมการ', 'โจทย์ประยุกต์', 'แก้โจทย์หลายขั้นตอน (เหรียญ บัตร ขาสัตว์ อายุ เลขโดด ราคา ดอกเบี้ย อัตราเร็ว ส่วนผสม) และตรวจความสมเหตุสมผล', lsyG16)
];
/* ---------- บอส 20 ข้อ (แต่งใหม่ · ตัวเลือกผิดเป็นข้อผิดพลาดที่พบบ่อย) ---------- */
const lsyBX = html => `<div class="xfig">${html}</div>`;
const EXAM_M3C7 = xrot([
  { q: 'ข้อใดเป็นสมการเชิงเส้นสองตัวแปร', opts: ['4x − 3y = 10', '4xy − 3y = 10', '4x² − 3y = 10', '4x − 3 = 10'], a: 0 },
  { q: 'คู่อันดับใดเป็นคำตอบของสมการ 3x + 2y = 16', opts: ['(4, 2)', '(2, 4)', '(3, 2)', '(4, 3)'], a: 0 },
  { q: 'สมการ 5x − y = 7 เมื่อ x = 3 ค่า y เท่ากับเท่าใด', opts: ['8', '−8', '22', '2'], a: 0 },
  { q: 'ถ้า x และ y เป็นจำนวนเต็มบวก x + y = 9 มีคำตอบกี่คู่', opts: ['8', '9', '10', 'มากมายไม่จำกัด'], a: 0 },
  { q: 'คู่อันดับใดเป็นคำตอบของระบบ x + y = 11 และ x − y = 3', opts: ['(7, 4)', '(4, 7)', '(8, 3)', '(6, 5)'], a: 0 },
  { q: 'จากกราฟ เส้นสีฟ้าคือ x + y = 4 เส้นสีชมพูคือ x − y = 2 คำตอบของระบบสมการคือข้อใด' + lsyBX(lsyG([[1, 1, 4, LSY.a], [1, -1, 2, LSY.b]], { W: 260, H: 220 })), opts: ['(3, 1)', '(1, 3)', '(4, 0)', '(2, 0)'], a: 0 },
  { q: 'ระบบสมการ y = 3x + 1 และ y = 3x − 4 มีคำตอบกี่คำตอบ', opts: ['ไม่มีคำตอบ', '1 คำตอบ', '2 คำตอบ', 'มากมายไม่จำกัด'], a: 0 },
  { q: 'ระบบสมการ x − 2y = 3 และ 3x − 6y = 9 มีคำตอบกี่คำตอบ', opts: ['มากมายไม่จำกัด', 'ไม่มีคำตอบ', '1 คำตอบ', '3 คำตอบ'], a: 0 },
  { q: 'จาก 4x + y = 9 เขียน y ในรูปของ x ได้ข้อใด', opts: ['y = 9 − 4x', 'y = 4x − 9', 'y = 9 + 4x', 'y = 4x + 9'], a: 0 },
  { q: 'แทน y = 2x − 1 ลงใน 3x + 2y = 12 ได้สมการใด', opts: ['3x + 2(2x − 1) = 12', '3x + 4x − 1 = 12', '3(2x − 1) + 2y = 12', '3x + 2x − 1 = 12'], a: 0 },
  { q: 'คำตอบของระบบ y = x + 3 และ 2x + y = 12 คือข้อใด', opts: ['(3, 6)', '(6, 3)', '(4, 7)', '(3, 3)'], a: 0 },
  { q: 'นำ (x + y = 15) + (x − y = 5) จะได้สมการใด', opts: ['2x = 20', '2y = 20', '2x = 10', '2x + 2y = 20'], a: 0 },
  { q: 'จะกำจัด y จากระบบ 2x + 3y = 13 และ 5x − 3y = 1 ควรทำอย่างไร', opts: ['นำสมการมาบวกกัน', 'นำสมการมาลบกัน', 'คูณสมการแรกด้วย 3', 'กำจัดไม่ได้'], a: 0 },
  { q: 'คำตอบของระบบ 3x + 2y = 7 และ 5x − 2y = 9 คือข้อใด', opts: ['(2, 1/2)', '(2, 1)', '(1, 2)', '(4, −5/2)'], a: 0 },
  { q: 'ถ้า (a, b) เป็นคำตอบของระบบ 2x + y = 8 และ x − y = 1 แล้ว a + b เท่ากับเท่าใด', opts: ['5', '3', '4', '6'], a: 0 },
  { q: 'นักเรียนได้ (2, 3) เป็นคำตอบของระบบ x + y = 5 และ 2x − y = 4 ข้อใดถูก', opts: ['ผิด เพราะแทนในสมการที่สองได้ 1 ≠ 4', 'ถูก เพราะ 2 + 3 = 5', 'ถูก เพราะเป็นจำนวนเต็ม', 'ตรวจไม่ได้'], a: 0 },
  { q: 'ไก่และวัวรวม 20 ตัว นับขาได้ 56 ขา ให้ไก่ x ตัว วัว y ตัว ระบบสมการคือข้อใด', opts: ['x + y = 20 และ 2x + 4y = 56', 'x + y = 56 และ 2x + 4y = 20', 'x + y = 20 และ 4x + 2y = 56', 'x − y = 20 และ 2x + 4y = 56'], a: 0 },
  { q: 'จากข้อที่แล้ว (ไก่และวัวรวม 20 ตัว 56 ขา) มีวัวกี่ตัว', opts: ['8 ตัว', '12 ตัว', '10 ตัว', '14 ตัว'], a: 0 },
  { q: 'บัตรผู้ใหญ่ใบละ 50 บาท บัตรเด็กใบละ 30 บาท ขายได้ 40 ใบ เป็นเงิน 1,600 บาท ขายบัตรผู้ใหญ่ได้กี่ใบ', opts: ['20 ใบ', '30 ใบ', '10 ใบ', '25 ใบ'], a: 0 },
  { q: 'จำนวนสองหลักมีผลบวกเลขโดดเป็น 10 สลับหลักแล้วมากขึ้น 36 จำนวนเดิมคือข้อใด', opts: ['37', '73', '46', '28'], a: 0 }
].map(x => ({ ...x, q: x.q.replace(/ − (?=\d)/g, '\u00a0−\u00a0'), opts: x.opts.map(o => o.replace(/ − (?=\d)/g, '\u00a0−\u00a0')) })), 9);
LESSONS_M3C7.push({ id: 3717, boss: true, place: 'ปราการธารน้ำแข็งคู่', title: 'ด่านบอส: ม.3 บทที่ 7 ระบบสมการเชิงเส้นสองตัวแปร', short: 'ด่านบอส · ข้อสอบ', tone: 'sky',
  goal: 'ตอบคำถามเรื่องระบบสมการเชิงเส้นสองตัวแปร 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อชนะเยติฝาแฝด',
  exam: EXAM_M3C7, pass: 16, bossName: 'เยติฝาแฝด', bossPal: 'sky', emblem: '✕', bossKind: 'yeti',
  winLine: 'ชนะเยติฝาแฝดแล้ว! หาคำตอบที่ทำให้สมการทั้งสองเป็นจริงพร้อมกันได้แม่นยำ', loseLine: 'เยติฝาแฝดยังยืนอยู่ — อย่าลืมตรวจคำตอบในทั้งสองสมการ แล้วลองใหม่' });
