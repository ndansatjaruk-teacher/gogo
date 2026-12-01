/* =========================================================
   ม.2 บทที่ 6 พหุนาม — ด่าน 8601–8618 + บอส 8619 (v337 · ผู้ใช้ขอ) · prefix pn · เมือง 107
   ตามแผน 18 ด่านของผู้ใช้: ปูพื้นพีชคณิต (1–2) · เอกนาม (3–5) · พหุนาม บวก ลบ (6–9) · แบบรูป/ประยุกต์ (10–11) · คูณ (12–15) · หาร (16–17) · พิชิต (18)
   ผู้ใช้ขอ: แยกคูณเอกนาม × พหุนาม ออกจาก พหุนาม × พหุนาม · ยังไม่สอนสูตรผลต่างกำลังสอง/กำลังสองสมบูรณ์ (คูณแบบทั่วไปเท่านั้น)
   ไฟล์นี้: เครื่องคิดพหุนาม (pnM pnStr pnAdd pnMul pnDiv …) รูป ชนิดข้อ เกม บอส · หน้าสอนอยู่ใน m2nd.js
   ตัวลวงทุกข้อมาจากความผิดพลาดจริงของเด็ก: รวมพจน์ไม่คล้าย · บวกเลขชี้กำลังตอนบวก · ลืมเปลี่ยนเครื่องหมายหลังลบ · คูณเลขชี้กำลัง · ลืมพจน์กลาง · หารเลขชี้กำลัง
   ========================================================= */
const pnR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pnPk = a => a[Math.floor(Math.random() * a.length)];
const pnNz = (a, b) => { let v = 0; while (!v) v = pnR(a, b); return v; };
const PN_SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', pnSup = n => String(n).split('').map(d => d === '-' ? '⁻' : PN_SUP[+d]).join('');
const pnNum = n => (n < 0 ? '−' : '') + miN(Math.round(Math.abs(n) * 1000) / 1000);
/* a monomial { c, v: { x: 2, y: 1 } } (exponent 0 dropped) */
const pnM = (c, v = {}) => ({ c, v: Object.fromEntries(Object.entries(v).filter(([, e]) => e)) });
const pnVar = v => Object.keys(v).sort().map(k => k + (v[k] !== 1 ? pnSup(v[k]) : '')).join('');
const pnKey = m => pnVar(m.v), pnDeg = m => Object.values(m.v).reduce((a, b) => a + b, 0);
const pnTerm = (m, first) => { const vs = pnVar(m.v), a = Math.abs(m.c), cs = a === 1 && vs ? '' : pnNum(a).replace('−', ''); return (m.c < 0 ? (first ? '−' : '\u00a0−\u00a0') : first ? '' : '\u00a0+\u00a0') + cs + vs; }; /* ช่องว่างไม่ตัดบรรทัด: นิพจน์ไม่แยกสองบรรทัด */
const pnStr = P => (P = [].concat(P)).length ? P.map((m, i) => pnTerm(m, !i)).join('') : '0';
const pnB = P => `(${pnStr(P)})`; /* ในวงเล็บ */
const pnBn = m => m.c < 0 ? pnB(m) : pnStr(m); /* เอกนามติดลบใส่วงเล็บเมื่อบวก/ลบ */
const pnOrd = (a, b) => pnDeg(b) - pnDeg(a) || Object.keys(a.v).sort().map(k => k + (9 - a.v[k])).join('').localeCompare(Object.keys(b.v).sort().map(k => k + (9 - b.v[k])).join('')) || 0;
const pnSimp = P => { const g = new Map(); [].concat(P).forEach(m => { const k = pnKey(m); g.set(k, g.has(k) ? pnM(g.get(k).c + m.c, m.v) : pnM(m.c, m.v)); }); return [...g.values()].filter(m => Math.abs(m.c) > 1e-12).map(m => pnM(Math.round(m.c * 1e9) / 1e9, m.v)).sort(pnOrd); };
const pnNeg = P => [].concat(P).map(m => pnM(-m.c, m.v));
const pnAdd = (...Ps) => pnSimp(Ps.flatMap(p => [].concat(p))), pnSub = (P, Q) => pnAdd(P, pnNeg(Q));
const pnMulM = (a, b) => { const v = { ...a.v }; Object.entries(b.v).forEach(([k, e]) => v[k] = (v[k] || 0) + e); return pnM(a.c * b.c, v); };
const pnMul = (...Ps) => Ps.map(p => [].concat(p)).reduce((A, B) => pnSimp(A.flatMap(a => B.map(b => pnMulM(a, b)))));
const pnDivM = (a, b) => { const v = { ...a.v }; Object.entries(b.v).forEach(([k, e]) => v[k] = (v[k] || 0) - e); return pnM(a.c / b.c, v); };
const pnDiv = (P, d) => pnSimp([].concat(P).map(m => pnDivM(m, d)));
const pnDegP = P => Math.max(0, ...[].concat(P).map(pnDeg));
const pnVal = (P, vals) => [].concat(P).reduce((s, m) => s + m.c * Object.entries(m.v).reduce((p, [k, e]) => p * vals[k] ** e, 1), 0);
const pnX = (c, e = 1, y = 0) => pnM(c, { x: e, y }); /* ทางลัด: c·xᵉ·yʸ */
const pnLin = (a, b, v = 'x') => pnSimp([pnM(a, { [v]: 1 }), pnM(b)]);
const pnQuad = (a, b, c) => pnSimp([pnX(a, 2), pnX(b, 1), pnM(c)]);
/* wrong answers children write */
const pnW = {
  addExp: P => pnStr(pnSimp([].concat(P)).map(m => pnM(m.c, Object.fromEntries(Object.entries(m.v).map(([k, e]) => [k, e * 2]))))), /* บวกแล้วบวกเลขชี้กำลังด้วย */
  mulExp: (a, b) => { const v = { ...a.v }; Object.entries(b.v).forEach(([k, e]) => v[k] = (v[k] || 1) * e); return pnStr(pnM(a.c * b.c, v)); }, /* คูณเลขชี้กำลัง */
  divExp: (a, b) => { const v = { ...a.v }; Object.entries(b.v).forEach(([k, e]) => v[k] = Math.round(v[k] / e)); return pnStr(pnM(a.c / b.c, v)); }, /* หารเลขชี้กำลัง */
  subFirst: (P, Q) => pnStr(pnAdd(P, [pnM(-Q[0].c, Q[0].v), ...Q.slice(1)])), /* เปลี่ยนเครื่องหมายแค่พจน์แรก */
  ends: (P, Q) => pnStr(pnSimp([pnMulM(P[0], Q[0]), pnMulM(P[P.length - 1], Q[Q.length - 1])])) /* คูณแค่หัวกับหัว ท้ายกับท้าย */
};

/* ---------- figures: a labelled rectangle, matchstick squares ---------- */
const pnT = (x, y, t, col = '#2B2550', cls = 'pn-lb', anc = 'middle') => `<text x="${a4n(x)}" y="${a4n(y)}" text-anchor="${anc}" class="${cls}" style="fill:${col}">${t}</text>`;
const pnRect = (wl, hl, o = {}) => { const W = o.W || 360, H = o.H || 230, w = o.w || 220, h = o.h || 130, x = (W - w) / 2 + 20, y = (H - h) / 2 - 6;
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg pn-fig" aria-hidden="true"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${o.fill || '#FFE7C4'}" stroke="#2B2550" stroke-width="2.6"/>${pnT(x + w / 2, y + h + 30, wl)}${pnT(x - 12, y + h / 2 + 7, hl, '#2B2550', 'pn-lb', 'end')}${o.inner ? pnT(x + w / 2, y + h / 2 + 8, o.inner, '#C2185B') : ''}</svg>`; };
const pnTri = (a, b, c) => `<svg viewBox="0 0 360 230" class="t6-svg pn-fig" aria-hidden="true"><path d="M60 190 L300 190 L170 40 Z" fill="#DDF5EA" stroke="#2B2550" stroke-width="2.6" stroke-linejoin="round"/>${pnT(180, 220, a)}${pnT(98, 108, b, '#2B2550', 'pn-lb', 'end')}${pnT(245, 108, c, '#2B2550', 'pn-lb', 'start')}</svg>`;
const pnSticks = (k, o = {}) => { const U = 46, W = o.W || 400, H = o.H || 150; let s = '', x0 = 16; for (let f = 1; f <= k; f++) { const w = f * U + 18; for (let i = 0; i < f; i++) { const x = x0 + i * U, y = 40; s += `<path d="M${x} ${y} h${U} M${x} ${y + U} h${U} M${x} ${y} v${U}${i === f - 1 ? ` M${x + U} ${y} v${U}` : ''}" stroke="#C27A1A" stroke-width="5" stroke-linecap="round"/>`; } s += pnT(x0 + f * U / 2, 125, `รูปที่ ${f}`, '#2B2550', 'pn-sm'); x0 += w; }
  return `<svg viewBox="0 0 ${Math.max(W, x0)} ${H}" class="t6-svg pn-fig pn-sticks" aria-hidden="true">${s}</svg>`; };

/* ---------- question types ---------- */
const pnSay = t => miSay(String(t).replace(/<[^>]+>/g, ' ').replace(/([a-z])⁻¹/g, '$1 กำลังลบหนึ่ง').replace(/²/g, ' กำลังสอง ').replace(/³/g, ' กำลังสาม ').replace(/⁴/g, ' กำลังสี่ ').replace(/⁵/g, ' กำลังห้า ').replace(/⁶/g, ' กำลังหก ').replace(/⁷/g, ' กำลังเจ็ด ').replace(/⁸/g, ' กำลังแปด ').replace(/⁰/g, ' กำลังศูนย์ ').replace(/□/g, ' ช่องว่าง '));
const pnNw = t => `<span class="pn-nw">${t}</span>`;
const pnK = (q, kind, sig, diff, say, keep) => { const m0 = q.mount; return Object.assign(q, { __sig: `pn${kind} ${sig}`, __kind: 'pn' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'pnq'); const r = m0.call(this, bd, ctx);
  if (keep) bd.querySelectorAll('.opts').forEach(w => [...w.children].sort((a, b) => keep.indexOf(a.textContent.trim()) - keep.indexOf(b.textContent.trim())).forEach(b => w.append(b))); return r; } }); };
const pnNumQ = (kind, o) => pnK(Q.tgNum({ q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: 'pn' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, pnSay(o.q));
const pnOpt = (kind, o) => { const raw = [...new Set(o.opts.map(String))], r = String(o.right), op0 = (raw.includes(r) ? raw : [r, ...raw]).slice(0, o.max || 3), op = op0.includes(r) ? op0 : [r, ...op0.slice(0, -1)], wrap = o.plain ? (x => x) : pnNw;
  return pnK(Q.tgOpt({ q: o.q, fig: o.fig, opts: op.map(wrap), right: wrap(r), hint: o.hint, sig: 'pn' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, pnSay(o.q), o.keep ? op : null); };
/* an expression answer: right polynomial + wrong strings (duplicates and copies of the right one removed) */
const pnEx = (kind, o) => { const r = typeof o.right === 'string' ? o.right : pnStr(o.right), w = [...new Set(o.wrong.map(x => typeof x === 'string' ? x : pnStr(x)).filter(x => x && x !== r))];
  if (w.length < 2 && typeof o.right !== 'string') { const R = [].concat(o.right), n = R.length; /* ตัวลวงสำรอง: เครื่องหมายพจน์ท้าย/พจน์กลางผิด หรือค่าคงตัวคลาดไป 1 */
    [n > 1 && R.map((t, i) => i === n - 1 ? pnM(-t.c, t.v) : t), n > 2 && R.map((t, i) => i === 1 ? pnM(-t.c, t.v) : t), R.map((t, i) => i === n - 1 ? pnM(t.c + 1, t.v) : t)].filter(Boolean).map(pnStr).forEach(x => { if (w.length < 2 && x !== r && !w.includes(x)) w.push(x); }); }
  return pnOpt(kind, { ...o, right: r, opts: [r, ...w] }); };
const pnTF = (text, ok, why, diff = 3) => pnK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, pnSay(text + ' ถูกต้องหรือไม่'));
const PN_V = ['x', 'y'], pnRandM = (o = {}) => { const v = {}; (o.vars || PN_V).forEach(k => { const e = pnR(o.min ?? 0, o.max ?? 3); if (e) v[k] = e; }); if (!Object.keys(v).length) v[(o.vars || PN_V)[0]] = pnR(1, 3); return pnM(o.c ?? pnNz(-9, 9), v); };

/* =========================================================
   games ① … ⑱
   ========================================================= */
/* ① ทบทวนพื้นฐานพีชคณิต */
const pnG1 = () => { const a = pnR(2, 9), b = (() => { let v; do v = pnR(1, 9); while (v === a); return v; })(), x = pnR(2, 6), c = pnR(2, 5), d = pnR(2, 9), y = pnR(1, 4), xn = pnR(-4, -1), w = pnR(2, 6), m = pnR(2, 5);
  return [
    pnOpt('var', { q: `ในนิพจน์ ${a}x + ${b} ข้อใดเป็นตัวแปร`, opts: ['x', String(a), String(b)], right: 'x', hint: 'ตัวแปรเป็นตัวอักษรที่แทนจำนวนที่เปลี่ยนค่าได้', sig: a + ',' + b, diff: 1 }),
    pnOpt('const', { q: `ในนิพจน์ ${c}y − ${d} ค่าคงตัวคือข้อใด`, opts: [`−${d}`, String(c), 'y'], right: `−${d}`, hint: 'ค่าคงตัวคือจำนวนที่ไม่มีตัวแปรติด (รวมเครื่องหมายหน้ามันด้วย)', sig: c + ',' + d, diff: 2 }),
    pnNumQ('coef', { q: `สัมประสิทธิ์ของ x ใน −${a}x คือเท่าใด`, a: -a, hint: 'สัมประสิทธิ์คือจำนวนที่คูณอยู่กับตัวแปร รวมเครื่องหมาย', sig: 'c' + a, diff: 2 }),
    pnOpt('mul', { q: `${c} × x × y เขียนให้สั้นได้อย่างไร`, opts: [`${c}xy`, `x${c}y`, `${c} + x + y`], right: `${c}xy`, hint: 'เขียนจำนวนไว้หน้า ตามด้วยตัวแปร ไม่ต้องเขียนเครื่องหมายคูณ', sig: 'm' + c, diff: 1 }),
    (() => { const k = pnR(2, 5), w = ['สองเท่า', 'สามเท่า', 'สี่เท่า', 'ห้าเท่า'][k - 2]; return pnOpt('words', { q: `"${w}ของจำนวนหนึ่ง แล้วบวกด้วย ${b}" เขียนเป็นนิพจน์ได้อย่างไร`, opts: [`${k}x + ${b}`, `${k}(x + ${b})`, `x + ${k * b}`], right: `${k}x + ${b}`, hint: 'ทำตามลำดับในประโยค: คูณก่อน แล้วจึงบวก', sig: 'w' + k + b, diff: 3 }); })(),
    pnOpt('words2', { q: `"จำนวนหนึ่งลบด้วย ${b} แล้วคูณด้วย ${c}" เขียนเป็นนิพจน์ได้อย่างไร`, opts: [`${c}(x − ${b})`, `${c}x − ${b}`, `x − ${b * c}`], right: `${c}(x − ${b})`, hint: 'ลบก่อน จึงต้องใส่วงเล็บ แล้วคูณทั้งวงเล็บ', sig: 'w2' + c + b, diff: 4 }),
    pnNumQ('sub', { q: `ถ้า x = ${x} ค่าของ ${a}x − ${b} เท่ากับเท่าใด`, a: a * x - b, hint: `แทน x ด้วย ${x}: ${a} × ${x} − ${b}`, sig: 's' + a + b + x, diff: 2 }),
    pnNumQ('sub2', { q: `ถ้า x = ${x} และ y = ${y} ค่าของ 2x + y² เท่ากับเท่าใด`, a: 2 * x + y * y, hint: 'y² = y × y', sig: 's2' + x + y, diff: 4 }),
    pnNumQ('neg', { q: `ถ้า x = ${pnNum(xn)} ค่าของ x² − 3x เท่ากับเท่าใด`, a: xn * xn - 3 * xn, hint: `ใส่วงเล็บตอนแทนค่า: (${pnNum(xn)})² − 3(${pnNum(xn)})`, sig: 'n' + xn, diff: 6 }),
    pnTF('x × x เขียนได้เป็น 2x', false, 'x × x = x² ส่วน 2x = x + x', 3),
    pnNumQ('per', { q: `สี่เหลี่ยมผืนผ้ากว้าง x ซม. ยาว x + ${m} ซม. ถ้า x = ${w} ความยาวรอบรูปเป็นกี่เซนติเมตร`, fig: pnRect(`x + ${m}`, 'x'), a: 2 * (w + w + m), unit: 'ซม.', hint: `ยาวรอบรูป = 2 × (กว้าง + ยาว) แทน x = ${w}`, sig: 'p' + m + w, diff: 5 })
  ]; };

/* ② เลขชี้กำลังของตัวแปร */
const pnG2 = () => { const n = pnR(3, 6), a = pnR(2, 5), b = pnR(2, 5), p = pnR(6, 9), q = pnR(2, 4), x = pnR(2, 4), e1 = pnR(2, 4), e2 = pnR(2, 4), f1 = pnR(1, 3), f2 = pnR(1, 3), g1 = pnR(4, 7), g2 = pnR(2, 4), h1 = pnR(1, 3);
  return [
    pnOpt('pow', { q: `x × x × x${n > 3 ? ' × x'.repeat(n - 3) : ''} เขียนในรูปเลขยกกำลังได้อย่างไร`, opts: [`x${pnSup(n)}`, `${n}x`, `x${pnSup(n - 1)}`], right: `x${pnSup(n)}`, hint: 'นับจำนวน x ที่คูณกัน เป็นเลขชี้กำลัง', sig: 'p' + n, diff: 1 }),
    pnOpt('same', { q: 'ข้อใดเท่ากับ x × x', opts: ['x²', '2x', 'x + x'], right: 'x²', hint: 'x + x = 2x แต่ x × x = x²', sig: 's', diff: 1 }),
    pnNumQ('mul', { q: `x${pnSup(a)} × x${pnSup(b)} = x ยกกำลังเท่าใด`, a: a + b, hint: 'ฐานเดียวกันคูณกัน: นำเลขชี้กำลังมาบวกกัน', sig: 'm' + a + b, diff: 2 }),
    pnNumQ('div', { q: `x${pnSup(p)} ÷ x${pnSup(q)} = x ยกกำลังเท่าใด`, a: p - q, hint: 'ฐานเดียวกันหารกัน: นำเลขชี้กำลังมาลบกัน', sig: 'd' + p + q, diff: 2 }),
    pnNumQ('val', { q: `ถ้า x = ${x} ค่าของ 2x² เท่ากับเท่าใด`, a: 2 * x * x, hint: `ยกกำลังก่อน แล้วจึงคูณ 2: 2 × ${x}²`, sig: 'v' + x, diff: 3 }),
    pnEx('m3', { q: `a${pnSup(e1)} × a${pnSup(e2)} × a มีค่าเท่ากับข้อใด`, right: `a${pnSup(e1 + e2 + 1)}`, wrong: [`a${pnSup(e1 * e2)}`, `a${pnSup(e1 + e2)}`, `3a${pnSup(e1 + e2 + 1)}`], hint: 'a = a¹ อย่าลืมนับด้วย', sig: e1 + ',' + e2, diff: 4 }),
    pnTF(`x³ × x² = x⁶`, false, 'ต้องบวกเลขชี้กำลัง: x³ × x² = x⁵', 3),
    pnNumQ('zero', { q: 'x⁰ (เมื่อ x ≠ 0) มีค่าเท่าใด', a: 1, hint: 'จำนวนใด ๆ (ยกเว้น 0) ยกกำลังศูนย์ได้ 1', sig: 'z', diff: 4 }),
    pnEx('xy', { q: `x${pnSup(f1 + 1)}y × xy${pnSup(f2 + 1)} มีค่าเท่ากับข้อใด`, right: pnMul(pnM(1, { x: f1 + 1, y: 1 }), pnM(1, { x: 1, y: f2 + 1 })), wrong: [`x${pnSup(f1 + 1)}y${pnSup(f2 + 1)}`, pnW.mulExp(pnM(1, { x: f1 + 1, y: 1 }), pnM(1, { x: 1, y: f2 + 1 })), `2x${pnSup(f1 + 2)}y${pnSup(f2 + 2)}`], hint: 'บวกเลขชี้กำลังของ x กับ x และ y กับ y แยกกัน', sig: 'xy' + f1 + f2, diff: 5 }),
    pnEx('dxy', { q: `x${pnSup(g1)}y${pnSup(g2 + 1)} ÷ x${pnSup(h1)}y มีค่าเท่ากับข้อใด`, right: pnDiv([pnM(1, { x: g1, y: g2 + 1 })], pnM(1, { x: h1, y: 1 })), wrong: [`x${pnSup(g1 + h1)}y${pnSup(g2 + 2)}`, `x${pnSup(g1 - h1)}y${pnSup(g2 + 1)}`, `x${pnSup(Math.round(g1 / h1))}y${pnSup(g2 + 1)}`], hint: 'ลบเลขชี้กำลังของตัวแปรเดียวกัน (y = y¹)', sig: 'dx' + g1 + g2 + h1, diff: 6 }),
    pnOpt('xsq', { q: `ถ้า x = ${x} ข้อใดมีค่ามากที่สุด`, opts: [`x${pnSup(3)}`, '3x', 'x + 3'], right: 'x³', hint: `x³ = ${x ** 3} · 3x = ${3 * x} · x + 3 = ${x + 3}`, sig: 'q' + x, diff: 5, keep: 1 })
  ]; };

/* ③ รู้จักเอกนาม */
const pnG3 = () => { const m = pnRandM({ min: 1, max: 3 }), m2 = pnRandM({ vars: ['a', 'b', 'c'], min: 0, max: 3 }), k = pnR(2, 15), c = pnR(2, 9), d = pnR(1, 3), e = pnR(1, 3), f = pnR(1, 2);
  return [
    pnOpt('is', { q: 'ข้อใดเป็นเอกนาม', opts: [`−${c}x²y`, 'x + y', `${c}/x`], right: `−${c}x²y`, hint: 'เอกนามคือจำนวนคูณกับตัวแปร โดยเลขชี้กำลังเป็นจำนวนเต็มบวกหรือศูนย์ ไม่มีการบวกลบ ไม่มีตัวแปรเป็นตัวหาร', sig: 'i' + c, diff: 1 }),
    pnTF(`${k} เป็นเอกนาม`, true, `${k} = ${k}x⁰ จึงเป็นเอกนาม (ดีกรี 0)`, 2),
    pnNumQ('coef', { q: `สัมประสิทธิ์ของเอกนาม ${pnStr(m)} คือเท่าใด`, a: m.c, hint: 'สัมประสิทธิ์คือส่วนที่เป็นจำนวน รวมเครื่องหมาย', sig: 'c' + pnStr(m), diff: 2 }),
    pnNumQ('deg', { q: `ดีกรีของเอกนาม ${pnStr(m)} คือเท่าใด`, a: pnDeg(m), hint: 'ดีกรี = ผลบวกเลขชี้กำลังของตัวแปรทุกตัว', sig: 'd' + pnStr(m), diff: 3 }),
    pnOpt('part', { q: `ส่วนที่เป็นตัวแปรของ ${c}a²b คือข้อใด`, opts: ['a²b', String(c), `${c}a²b`], right: 'a²b', hint: 'เอกนาม = สัมประสิทธิ์ × ส่วนที่เป็นตัวแปร', sig: 'p' + c, diff: 2 }),
    pnNumQ('d0', { q: `ดีกรีของเอกนาม ${k} คือเท่าใด`, a: 0, hint: `${k} = ${k}x⁰`, sig: 'd0' + k, diff: 4 }),
    pnOpt('not', { q: 'ข้อใดไม่เป็นเอกนาม', opts: [`${c}x⁻¹`, `−x${pnSup(d + 1)}`, `${c}xy`], right: `${c}x⁻¹`, hint: 'เลขชี้กำลังของตัวแปรในเอกนามต้องเป็นจำนวนเต็มบวกหรือศูนย์', sig: 'n' + c + d, diff: 4 }),
    pnNumQ('c1', { q: `สัมประสิทธิ์ของ −x${pnSup(d + 1)}y คือเท่าใด`, a: -1, hint: '−x³y = (−1) × x³y', sig: 'c1' + d, diff: 5 }),
    pnNumQ('deg3', { q: `ดีกรีของเอกนาม ${c}x${pnSup(d + 1)}y${pnSup(e)}z${f > 1 ? pnSup(f) : ''} คือเท่าใด`, a: d + 1 + e + f, hint: 'บวกเลขชี้กำลังของ x, y และ z (z = z¹)', sig: 'd3' + d + e + f, diff: 5 }),
    pnNumQ('coef2', { q: `สัมประสิทธิ์ของเอกนาม ${pnStr(m2)} คือเท่าใด`, a: m2.c, hint: 'ดูจำนวนที่อยู่หน้าตัวแปร', sig: 'c2' + pnStr(m2), diff: 3 }),
    pnTF('ดีกรีของเอกนาม 3x²y³ คือ 3', false, 'ดีกรี = 2 + 3 = 5 (ไม่ใช่สัมประสิทธิ์)', 4)
  ]; };

/* ④ เอกนามที่คล้ายกัน */
const pnG4 = () => { const c = pnNz(-9, 9), d = pnR(2, 9), e = pnR(2, 3), m = pnRandM({ vars: ['a', 'b'], min: 1, max: 3 });
  return [
    pnOpt('like', { q: `เอกนามใดคล้ายกับ ${d}x²y`, opts: [`${pnNum(c)}x²y`, `${d}xy²`, `${d}x²`], right: `${pnNum(c)}x²y`, hint: 'คล้ายกัน = ตัวแปรชุดเดียวกัน และเลขชี้กำลังของตัวแปรเดียวกันเท่ากัน (สัมประสิทธิ์ต่างได้)', sig: 'l' + c + d, diff: 1 }),
    pnTF(`${d}x กับ ${d}y เป็นเอกนามที่คล้ายกัน`, false, 'ตัวแปรต่างกัน (x กับ y) จึงไม่คล้ายกัน', 2),
    pnTF(`${d}abc กับ −${e}cba เป็นเอกนามที่คล้ายกัน`, true, 'abc กับ cba คือตัวแปรชุดเดียวกัน เลขชี้กำลังเท่ากัน (สลับลำดับได้)', 3),
    pnOpt('unlike', { q: 'คู่ใดไม่คล้ายกัน', opts: [`${d}a²b กับ ${d}ab²`, `−x กับ ${d}x`, 'yx กับ xy'], right: `${d}a²b กับ ${d}ab²`, hint: 'a²b มี a กำลังสอง แต่ ab² มี a กำลังหนึ่ง', sig: 'u' + d, diff: 3 }),
    pnNumQ('count', { q: `จากเอกนาม 3x, 5y, −2x, x², 7x และ ${d}xy มีกี่เอกนามที่คล้ายกับ 3x (นับ 3x ด้วย)`, a: 3, hint: 'หาเอกนามที่มีแต่ x กำลังหนึ่ง', sig: 'n' + d, diff: 4 }),
    pnTF('จำนวนสองจำนวนใด ๆ เช่น 7 กับ −3 เป็นเอกนามที่คล้ายกัน', true, 'ทั้งคู่ไม่มีตัวแปร (เป็น 7x⁰ กับ −3x⁰)', 4),
    pnOpt('group', { q: `จัดกลุ่มเอกนามที่คล้ายกัน: 2x², ${d}x, −x², 3x ข้อใดถูกต้อง`, opts: [`{2x², −x²} และ {${d}x, 3x}`, `{2x², ${d}x} และ {−x², 3x}`, `{2x², 3x} และ {${d}x, −x²}`], right: `{2x², −x²} และ {${d}x, 3x}`, hint: 'จับคู่ x² กับ x² และ x กับ x', sig: 'g' + d, diff: 5 }),
    pnTF(`${d}x⁰y กับ 2y เป็นเอกนามที่คล้ายกัน`, true, 'x⁰ = 1 จึงเหลือ y เหมือนกัน', 6),
    (() => { let rc; do rc = pnNz(-9, 9); while (rc === m.c); const r = pnM(rc, m.v), o2 = pnM(m.c, { a: m.v.b || 1, b: m.v.a || 2 }); return pnEx('like2', { q: `เอกนามใดคล้ายกับ ${pnStr(m)}`, right: r, wrong: [pnKey(o2) === pnKey(m) ? pnM(m.c, { ...m.v, a: (m.v.a || 0) + 1 }) : o2, pnM(m.c, { ...m.v, b: (m.v.b || 0) + 1 })], hint: 'ดูเลขชี้กำลังของ a และ b ทีละตัว', sig: 'l2' + pnStr(m), diff: 3 }); })(),
    pnOpt('comb', { q: 'ข้อใดรวมให้เป็นพจน์เดียวไม่ได้', opts: [`${d}x + ${e}x²`, `${d}x + ${e}x`, `${d}x² − ${e}x²`], right: `${d}x + ${e}x²`, hint: 'รวมได้เฉพาะพจน์ที่คล้ายกัน', sig: 'cb' + d + e, diff: 5 })
  ]; };

/* ⑤ การบวกและการลบเอกนาม */
const pnG5 = () => { const a = pnR(2, 9), b = pnR(2, 9), c = pnR(5, 12), d = pnR(8, 15), e = pnR(2, 6), f = pnR(2, 6), g = pnR(1, 4), m = pnRandM({ min: 1, max: 2, c: 1 }), V = pnStr(pnM(1, m.v)).replace(/^1/, '');
  return [
    pnEx('add', { q: `${a}${V} + ${b}${V} เท่ากับข้อใด`, right: pnM(a + b, m.v), wrong: [pnW.addExp(pnM(a + b, m.v)), pnM(a * b, m.v), `${a + b}`], hint: 'บวกเฉพาะสัมประสิทธิ์ ส่วนที่เป็นตัวแปรเหมือนเดิม', sig: a + V + b, diff: 1 }),
    pnEx('sub', { q: `${c}a − ${d}a เท่ากับข้อใด`, right: pnM(c - d, { a: 1 }), wrong: [pnM(d - c, { a: 1 }), pnM(-(c + d), { a: 1 }), pnM(c - d)], hint: 'ลบสัมประสิทธิ์: c − d (ระวังผลลบ)', sig: 's' + c + d, diff: 2 }),
    pnEx('zero', { q: `${e + f}m + (−${e}m) + (−${f}m) เท่ากับข้อใด`, right: '0', wrong: ['m', `${2 * (e + f)}m`, '−m'], hint: `${e + f} − ${e} − ${f} = 0 จึงได้ 0 × m = 0`, sig: 'z' + e + f, diff: 3 }),
    pnEx('unl', { q: `${a}x + ${b}z เท่ากับข้อใด`, right: `${a}x + ${b}z`, wrong: [`${a + b}xz`, `${a + b}x`, `${a * b}xz`], hint: 'x กับ z ไม่คล้ายกัน รวมกันไม่ได้ ตอบในรูปเดิม', sig: 'u' + a + b, diff: 3 }),
    pnEx('neg', { q: `(−${c}st²) − (−${e}st²) เท่ากับข้อใด`, right: pnM(-c + e, { s: 1, t: 2 }), wrong: [pnM(-c - e, { s: 1, t: 2 }), pnM(c - e, { s: 1, t: 2 }), pnM(c + e, { s: 1, t: 2 })], hint: 'ลบด้วยจำนวนลบ = บวกจำนวนบวก: −c + e', sig: 'n' + c + e, diff: 4 }),
    pnEx('three', { q: `${a}x² + (−${b}x³) + (−${a}x²) เท่ากับข้อใด`, right: pnX(-b, 3), wrong: [pnX(-b, 5), pnSimp([pnX(-b, 3), pnX(2 * a, 2)]), pnX(-b, 2)], hint: `จับคู่พจน์ที่คล้ายกัน: ${a}x² กับ −${a}x² หักล้างกัน`, sig: 't' + a + b, diff: 5 }),
    pnEx('br', { q: `[${a}x − (−${g}x)] − x เท่ากับข้อใด`, right: pnX(a + g - 1), wrong: [pnX(a - g - 1), pnX(a + g + 1), pnX(a + g)], hint: `ทำในวงเล็บก่อน: ${a}x + ${g}x = ${a + g}x`, sig: 'b' + a + g, diff: 6 }),
    pnNumQ('coef', { q: `${a}x + (−${a + e}x) − (−${f}x) + (−x) = □x ช่อง □ คือเท่าใด`, a: a - (a + e) + f - 1, hint: `รวมสัมประสิทธิ์: ${a} − ${a + e} + ${f} − 1`, sig: 'c' + a + e + f, diff: 6 }),
    pnTF('x + x = x²', false, 'x + x = 2x (บวกสัมประสิทธิ์ ไม่ใช่คูณ)', 2),
    pnEx('mix', { q: `${e}a + ${g}b − a + ${f}b เท่ากับข้อใด`, right: pnSimp([pnM(e - 1, { a: 1 }), pnM(g + f, { b: 1 })]), wrong: [`${e - 1 + g + f}ab`, pnSimp([pnM(e + 1, { a: 1 }), pnM(g + f, { b: 1 })]), pnSimp([pnM(e - 1, { a: 1 }), pnM(g - f, { b: 1 })])], hint: 'รวม a กับ a และ b กับ b แยกกัน', sig: 'mx' + e + g + f, diff: 7 })
  ]; };

/* ⑥ รู้จักพหุนาม */
const PN_NAME = { 1: 'เอกนาม (1 พจน์)', 2: 'ทวินาม (2 พจน์)', 3: 'ตรีนาม (3 พจน์)' };
const pnG6 = () => { const a = pnR(2, 9), b = pnR(1, 9), c = pnR(1, 9), P4 = pnSimp([pnX(pnNz(-5, 5), 3), pnX(pnNz(-5, 5), 2), pnX(pnNz(-5, 5), 1), pnM(pnNz(-9, 9))]).slice(0, pnR(2, 4)), P3 = pnQuad(pnNz(-6, 6), pnNz(-6, 6), pnNz(-9, 9));
  return [
    pnOpt('is', { q: 'ข้อใดเป็นพหุนาม', opts: [`${a}x² − ${b}x + ${c}`, `${a}/x + ${b}`, `√x + ${c}`], right: `${a}x² − ${b}x + ${c}`, hint: 'พหุนาม = เอกนามหรือผลบวกของเอกนาม (ไม่มีตัวแปรเป็นตัวหาร ไม่มีรากของตัวแปร)', sig: 'i' + a + b, diff: 1 }),
    pnNumQ('terms', { q: `พหุนาม ${pnStr(P4)} มีกี่พจน์`, a: P4.length, unit: 'พจน์', hint: 'นับเอกนามที่บวกหรือลบกันอยู่', sig: 't' + pnStr(P4), diff: 1 }),
    pnOpt('name', { q: `พหุนาม ${a}x − ${b} เป็นพหุนามแบบใด`, opts: Object.values(PN_NAME), right: PN_NAME[2], keep: 1, plain: 1, hint: 'นับจำนวนพจน์', sig: 'n2' + a, diff: 2 }),
    pnTF('เอกนามทุกเอกนามเป็นพหุนาม', true, 'พหุนามอาจมีพจน์เดียวก็ได้', 3),
    pnTF(`x² + ${a}/x เป็นพหุนาม`, false, `${a}/x = ${a}x⁻¹ เลขชี้กำลังติดลบ จึงไม่ใช่เอกนาม`, 4),
    pnNumQ('simp', { q: `จัดรูป ${a}x + ${b} − x + ${c} ให้อย่างง่ายแล้ว เหลือกี่พจน์`, a: a === 1 ? 1 : 2, unit: 'พจน์', hint: 'รวมพจน์ที่คล้ายกันก่อนนับ', sig: 's' + a + b + c, diff: 5 }),
    pnOpt('sum', { q: `${pnStr(P3)} เป็นผลบวกของเอกนามชุดใด`, opts: [P3.map(m => pnStr(m)).join(', '), P3.map(m => pnStr(pnM(Math.abs(m.c), m.v))).join(', '), P3.map(m => pnStr(m)).slice(0, 2).join(', '), P3.map(m => pnStr(pnM(-m.c, m.v))).join(', ')], right: P3.map(m => pnStr(m)).join(', '), hint: 'เครื่องหมายลบเป็นของพจน์ที่ตามหลัง', sig: 'su' + pnStr(P3), diff: 4 }),
    pnOpt('name3', { q: `พหุนาม ${pnStr(P3)} เป็นพหุนามแบบใด`, opts: Object.values(PN_NAME), right: PN_NAME[P3.length], keep: 1, plain: 1, hint: 'นับจำนวนพจน์', sig: 'n3' + pnStr(P3), diff: 3 }),
    pnTF(`${a}xy + y² เป็นพหุนาม`, true, 'พหุนามมีตัวแปรได้หลายตัว', 3),
    pnNumQ('terms2', { q: `พหุนาม ${pnStr(P3)} มีกี่พจน์`, a: P3.length, unit: 'พจน์', hint: 'นับพจน์ที่คั่นด้วย + หรือ −', sig: 't2' + pnStr(P3), diff: 2 })
  ]; };

/* ⑦ ส่วนประกอบและดีกรีของพหุนาม */
const pnG7 = () => { const P = pnSimp([pnX(pnNz(-6, 6), 3), pnX(pnNz(-6, 6), 2), pnX(pnNz(-6, 6), 1), pnM(pnNz(-9, 9))]), shuf = shuffle([...P]), m = pnRandM({ min: 1, max: 3 }), a = pnR(2, 6), b = pnR(2, 6), c = pnR(1, 9);
  const PQ = pnSimp([pnM(a, { x: 2, y: 2 }), pnM(-b, { x: 1, y: 1 }), pnM(1, { y: 3 })]);
  return [
    pnNumQ('coef', { q: `สัมประสิทธิ์ของ x² ในพหุนาม ${pnStr(shuf)} คือเท่าใด`, a: P.find(t => pnKey(t) === 'x²').c, hint: 'หาพจน์ที่มี x² แล้วดูจำนวนหน้ามัน (รวมเครื่องหมาย)', sig: 'c' + pnStr(shuf), diff: 2 }),
    pnNumQ('degt', { q: `ดีกรีของพจน์ ${pnStr(m)} คือเท่าใด`, a: pnDeg(m), hint: 'ผลบวกเลขชี้กำลังของตัวแปรในพจน์นั้น', sig: 'dt' + pnStr(m), diff: 2 }),
    pnNumQ('degp', { q: `ดีกรีของพหุนาม ${pnStr(shuf)} คือเท่าใด`, a: 3, hint: 'ดีกรีของพหุนาม = ดีกรีสูงสุดของพจน์', sig: 'dp' + pnStr(shuf), diff: 3 }),
    pnNumQ('const', { q: `พจน์ที่เป็นค่าคงตัวของ ${pnStr(shuf)} คือเท่าใด`, a: P[P.length - 1].c, hint: 'พจน์ที่ไม่มีตัวแปร (รวมเครื่องหมาย)', sig: 'k' + pnStr(shuf), diff: 3 }),
    pnEx('std', { q: `เขียน ${pnStr(shuf)} ในรูปมาตรฐาน (ดีกรีจากมากไปน้อย) ได้ข้อใด`, right: P, wrong: [[...P].reverse().map((t, i) => pnTerm(t, !i)).join(''), pnStr(P.map(t => pnM(Math.abs(t.c), t.v))), pnStr([P[1], P[0], ...P.slice(2)])], hint: 'เรียง x³, x², x แล้วค่าคงตัว พร้อมเครื่องหมายของแต่ละพจน์', sig: 's' + pnStr(shuf), diff: 4 }),
    pnNumQ('degq', { q: `ดีกรีของพหุนาม ${pnStr(PQ)} คือเท่าใด`, a: 4, hint: `พจน์ ${a}x²y² มีดีกรี 2 + 2 = 4`, sig: 'dq' + pnStr(PQ), diff: 5 }),
    pnTF('ดีกรีของพหุนามคือผลบวกดีกรีของทุกพจน์', false, 'ดีกรีของพหุนามคือดีกรีที่สูงที่สุดของพจน์ ไม่ใช่ผลบวก', 4),
    pnNumQ('degs', { q: `ดีกรีของพหุนาม ${a}x³ + ${b}x − ${a}x³ + ${c} คือเท่าใด`, a: 1, hint: 'จัดรูปก่อน: x³ หักล้างกันหมด', sig: 'ds' + a + b + c, diff: 7 }),
    pnNumQ('c1', { q: `สัมประสิทธิ์ของ x ในพหุนาม ${a}x² − x + ${c} คือเท่าใด`, a: -1, hint: '−x = (−1)x', sig: 'c1' + a + c, diff: 5 }),
    pnEx('lead', { q: `พจน์ที่มีดีกรีสูงสุดของ ${pnStr(shuf)} คือข้อใด`, right: P[0], wrong: [shuf[0] === P[0] ? shuf[1] : shuf[0], pnM(Math.abs(P[0].c) === 1 ? 2 : Math.abs(P[0].c) + 1, P[0].v), P[P.length - 1]], hint: 'หาพจน์ที่ x มีเลขชี้กำลังมากที่สุด', sig: 'l' + pnStr(shuf), diff: 4 })
  ]; };

/* ⑧ การบวกพหุนาม */
const pnG8 = () => { const L1 = pnLin(pnR(2, 7), pnNz(-9, 9)), L2 = pnLin(pnR(2, 7), pnNz(-9, 9)), Q1 = pnQuad(pnNz(-5, 5), pnNz(-6, 6), pnNz(-9, 9)), Q2 = pnQuad(pnNz(-5, 5), pnNz(-6, 6), pnNz(-9, 9)), a = pnR(2, 5), b = pnR(2, 5), c = pnR(2, 6), d = pnR(1, 6);
  const M1 = pnSimp([pnM(a, { x: 1, y: 1 }), pnM(b, { y: 1 })]), M2 = pnSimp([pnM(-1, { x: 1, y: 1 }), pnM(c, { x: 1 })]), Q3 = pnQuad(pnNz(-4, 4), pnNz(-5, 5), pnNz(-6, 6));
  return [
    pnEx('lin', { q: `${pnB(L1)} + ${pnB(L2)} เท่ากับข้อใด`, right: pnAdd(L1, L2), wrong: [`${L1[0].c + L2[0].c + L1[1].c + L2[1].c}x`, pnAdd(L1, pnNeg(L2)), pnSimp([pnX(L1[0].c + L2[0].c), pnM(L1[1].c - L2[1].c)])], hint: 'รวม x กับ x และค่าคงตัวกับค่าคงตัว', sig: pnStr(L1) + pnStr(L2), diff: 1 }),
    pnTF(`(x² + ${a}x) + (2x² − x) = 3x² + ${a - 1}x`, true, `x² + 2x² = 3x² และ ${a}x − x = ${a - 1}x`, 2),
    pnEx('quad', { q: `${pnB(Q1)} + ${pnB(Q2)} เท่ากับข้อใด`, right: pnAdd(Q1, Q2), wrong: [pnW.addExp(pnAdd(Q1, Q2)), pnAdd(Q1, pnNeg(Q2)), pnSimp([...pnAdd(Q1, Q2).slice(0, 1), ...pnAdd(Q1, Q2).slice(1).map(t => pnM(-t.c, t.v))])], hint: 'จับคู่ x² กับ x² · x กับ x · ค่าคงตัวกับค่าคงตัว', sig: pnStr(Q1) + pnStr(Q2), diff: 3 }),
    pnNumQ('cx', { q: `สัมประสิทธิ์ของ x ในผลบวก ${pnB(Q1)} + ${pnB(Q2)} คือเท่าใด`, a: (Q1.find(t => pnKey(t) === 'x') || { c: 0 }).c + (Q2.find(t => pnKey(t) === 'x') || { c: 0 }).c, hint: 'บวกเฉพาะสัมประสิทธิ์ของพจน์ x', sig: 'cx' + pnStr(Q1) + pnStr(Q2), diff: 3 }),
    pnEx('xy', { q: `${pnB(M1)} + ${pnB(M2)} เท่ากับข้อใด`, right: pnAdd(M1, M2), wrong: [`${a - 1 + b + c}xy`, pnSimp([pnM(a + 1, { x: 1, y: 1 }), pnM(b, { y: 1 }), pnM(c, { x: 1 })]), pnSimp([pnM(a - 1, { x: 1, y: 1 }), pnM(b + c, { x: 1, y: 1 })])], hint: 'xy กับ xy รวมกันได้ ส่วน x กับ y แยกกันอยู่', sig: 'xy' + a + b + c, diff: 5 }),
    pnEx('neg', { q: `(${a}x² − ${b}x) + (−${c}x² + ${d}x) เท่ากับข้อใด`, right: pnSimp([pnX(a - c, 2), pnX(-b + d)]), wrong: [pnSimp([pnX(a + c, 2), pnX(-b + d)]), pnSimp([pnX(a - c, 2), pnX(-b - d)]), pnSimp([pnX(a - c, 4), pnX(-b + d, 2)])], hint: 'บวกจำนวนลบ = ลบ ระวังเครื่องหมายของแต่ละพจน์', sig: 'n' + a + b + c + d, diff: 4 }),
    pnEx('three', { q: `${pnB(L1)} + ${pnB(L2)} + ${pnB(Q3)} เท่ากับข้อใด`, right: pnAdd(L1, L2, Q3), wrong: [pnAdd(L1, Q3), pnAdd(L1, pnNeg(L2), Q3), pnW.addExp(pnAdd(L1, L2, Q3))], hint: 'รวมทีละชนิดของพจน์ เรียงจากดีกรีมากไปน้อย', sig: '3' + pnStr(L1) + pnStr(L2) + pnStr(Q3), diff: 6 }),
    pnOpt('why', { q: `นักเรียนคนหนึ่งบวก (2x + ${a}) + (4x² + x) ได้ 6x² + x + ${a} ผิดเพราะอะไร`, opts: ['รวม 2x กับ 4x² ซึ่งไม่คล้ายกัน', 'ลืมบวกค่าคงตัว', 'บวกสัมประสิทธิ์ผิด'], right: 'รวม 2x กับ 4x² ซึ่งไม่คล้ายกัน', plain: 1, hint: `คำตอบที่ถูกคือ 4x² + 3x + ${a}`, sig: 'w' + a, diff: 6 }),
    pnEx('col', { q: `ผลบวกของ ${pnStr(Q1)} และ ${pnStr(L2)} เท่ากับข้อใด`, right: pnAdd(Q1, L2), wrong: [pnSimp([pnX(Q1[0].c + L2[0].c, 2), ...Q1.slice(1), pnM(L2[1].c)]), pnAdd(Q1, pnNeg(L2)), pnW.addExp(pnAdd(Q1, L2))], hint: 'วางพจน์ที่คล้ายกันให้ตรงกันแล้วบวก', sig: 'co' + pnStr(Q1) + pnStr(L2), diff: 5 }),
    pnEx('std', { q: `(${d} − ${a}x + x²) + (${b}x − ${c}) เขียนผลบวกในรูปมาตรฐานได้ข้อใด`, right: pnSimp([pnX(1, 2), pnX(b - a), pnM(d - c)]), wrong: [[pnM(d - c), pnX(b - a), pnX(1, 2)].filter(t => t.c).map((t, i) => pnTerm(t, !i)).join(''), pnSimp([pnX(1, 2), pnX(-b - a), pnM(d + c)]), pnSimp([pnX(1, 2), pnX(b - a), pnM(d + c)])], hint: 'รวมพจน์ แล้วเรียง x², x, ค่าคงตัว', sig: 'st' + a + b + c + d, diff: 7 })
  ]; };

/* ⑨ การลบพหุนาม */
const pnG9 = () => { const a = pnR(3, 8), b = pnR(1, 9), c = pnR(1, a - 1), d = pnR(1, 9), Q1 = pnQuad(pnNz(-5, 5), pnNz(-6, 6), pnNz(-9, 9)), Q2 = pnQuad(pnNz(-5, 5), pnNz(-6, 6), pnNz(-9, 9)), e = pnR(2, 6), f = pnR(1, 6), g = pnR(2, 6);
  const A = pnLin(a, -b), B = pnLin(c, -d), T = pnSimp([pnM(e, { x: 1 }), pnM(-f, { y: 1 }), pnM(g)]), M1 = pnSimp([pnM(e, { x: 1, y: 1 }), pnM(-f, { y: 2 })]), M2 = pnSimp([pnM(g, { x: 1, y: 1 }), pnM(f + 2, { y: 2 })]);
  return [
    pnEx('easy', { q: `(${a}x + ${b}) − (${c}x + ${d}) เท่ากับข้อใด`, right: pnSub(pnLin(a, b), pnLin(c, d)), wrong: [pnW.subFirst(pnLin(a, b), pnLin(c, d)), pnAdd(pnLin(a, b), pnLin(c, d)), pnLin(a - c, d - b)], hint: 'เปลี่ยนเครื่องหมายทุกพจน์ในวงเล็บหลัง แล้วบวก', sig: 'e' + a + b + c + d, diff: 1 }),
    pnEx('open', { q: `−${pnB(T)} เท่ากับข้อใด`, right: pnNeg(T), wrong: [pnSimp([pnM(-e, { x: 1 }), pnM(-f, { y: 1 }), pnM(g)]), pnSimp([pnM(-e, { x: 1 }), pnM(f, { y: 1 }), pnM(g)]), T], hint: 'ลบหน้าวงเล็บ เปลี่ยนเครื่องหมายทุกพจน์ในวงเล็บ', sig: 'o' + pnStr(T), diff: 2 }),
    pnEx('neg', { q: `${pnB(A)} − ${pnB(B)} เท่ากับข้อใด`, right: pnSub(A, B), wrong: [pnW.subFirst(A, B), pnAdd(A, B), pnSub(B, A)], hint: `− (${pnStr(B)}) = ${pnStr(pnNeg(B))}`, sig: 'n' + pnStr(A) + pnStr(B), diff: 3 }),
    pnEx('quad', { q: `${pnB(Q1)} − ${pnB(Q2)} เท่ากับข้อใด`, right: pnSub(Q1, Q2), wrong: [pnW.subFirst(Q1, Q2), pnAdd(Q1, Q2), pnSub(Q2, Q1)], hint: 'เปิดวงเล็บหลังโดยเปลี่ยนเครื่องหมายทั้งสามพจน์', sig: 'q' + pnStr(Q1) + pnStr(Q2), diff: 4 }),
    pnNumQ('c', { q: `สัมประสิทธิ์ของ x ในผลลบ ${pnB(Q1)} − ${pnB(Q2)} คือเท่าใด`, a: (Q1.find(t => pnKey(t) === 'x') || { c: 0 }).c - (Q2.find(t => pnKey(t) === 'x') || { c: 0 }).c, hint: 'สัมประสิทธิ์ของ x ตัวแรก ลบ สัมประสิทธิ์ของ x ตัวหลัง', sig: 'c' + pnStr(Q1) + pnStr(Q2), diff: 4 }),
    pnOpt('why', { q: `นักเรียนคนหนึ่งหา (${a}x + ${b}) − (${c}x + ${d}) ได้ ${pnW.subFirst(pnLin(a, b), pnLin(c, d))} ผิดเพราะอะไร`, opts: ['เปลี่ยนเครื่องหมายเฉพาะพจน์แรกในวงเล็บ', 'ลืมรวมพจน์ x', 'บวกแทนการลบทั้งหมด'], right: 'เปลี่ยนเครื่องหมายเฉพาะพจน์แรกในวงเล็บ', plain: 1, hint: `ต้องเป็น ${pnStr(pnSub(pnLin(a, b), pnLin(c, d)))}`, sig: 'w' + a + b + c + d, diff: 5 }),
    pnEx('xy', { q: `${pnB(M1)} − ${pnB(M2)} เท่ากับข้อใด`, right: pnSub(M1, M2), wrong: [pnW.subFirst(M1, M2), pnAdd(M1, M2), pnSub(M2, M1)], hint: 'จับคู่ xy กับ xy และ y² กับ y²', sig: 'xy' + pnStr(M1) + pnStr(M2), diff: 6 }),
    pnTF('A − B ได้ผลเท่ากับ B − A เสมอ', false, 'B − A เป็นจำนวนตรงข้ามของ A − B (เครื่องหมายสลับกันทุกพจน์)', 4),
    pnEx('from', { q: `นำ ${pnStr(pnSimp([pnX(c, 2), pnX(-1)]))} ไปลบออกจาก ${pnStr(pnSimp([pnX(a, 2), pnX(b)]))} ได้ผลเท่าใด`, right: pnSub(pnSimp([pnX(a, 2), pnX(b)]), pnSimp([pnX(c, 2), pnX(-1)])), wrong: [pnSub(pnSimp([pnX(c, 2), pnX(-1)]), pnSimp([pnX(a, 2), pnX(b)])), pnSimp([pnX(a - c, 2), pnX(b - 1)]), pnAdd(pnSimp([pnX(a, 2), pnX(b)]), pnSimp([pnX(c, 2), pnX(-1)]))], hint: '“นำ A ไปลบออกจาก B” คือ B − A', sig: 'f' + a + b + c, diff: 6 }),
    pnEx('pq', { q: `ถ้า P = ${pnStr(A)} และ Q = ${pnStr(B)} แล้ว (P + Q) − (P − Q) เท่ากับข้อใด`, right: pnMul(pnM(2), B), wrong: [pnMul(pnM(2), A), '0', pnAdd(A, B)], hint: 'P − P หักล้างกัน เหลือ Q + Q', sig: 'pq' + pnStr(A) + pnStr(B), diff: 7 })
  ]; };

/* ⑩ แบบรูปกับนิพจน์พหุนาม */
const pnG10 = () => { const d = pnR(2, 6), s = pnR(-3, 4), seq = [1, 2, 3, 4].map(n => d * n + s), N = pnR(12, 30), k = pnR(8, 25), sq = pnR(1, 3), N2 = pnR(8, 15);
  const rule = n => pnStr(pnLin(d, s, 'n')), e = pnR(2, 4), f = pnR(-2, 3), g = pnR(1, 3), h = pnR(-3, 2);
  return [
    pnNumQ('next', { q: `แบบรูป ${seq.join(', ')}, … จำนวนถัดไปคือเท่าใด`, a: d * 5 + s, hint: `เพิ่มขึ้นทีละ ${d}`, sig: 'nx' + d + s, diff: 1 }),
    pnEx('rule', { q: `แบบรูป ${seq.join(', ')}, … พจน์ที่ n เขียนเป็นนิพจน์ได้ข้อใด`, right: pnLin(d, s, 'n'), wrong: [pnLin(1, d, 'n'), pnLin(d, s + d, 'n'), pnLin(s, d, 'n')], hint: `เพิ่มทีละ ${d} จึงเป็น ${d}n แล้วปรับค่าคงตัวให้พจน์แรกเป็น ${seq[0]}`, sig: 'r' + d + s, diff: 3 }),
    pnNumQ('nth', { q: `พจน์ที่ n ของแบบรูปคือ ${rule()} พจน์ที่ ${N} มีค่าเท่าใด`, a: d * N + s, hint: `แทน n = ${N}`, sig: 'nt' + d + s + N, diff: 3 }),
    pnEx('stick', { q: 'จากแบบรูปสี่เหลี่ยมไม้ขีด รูปที่ n ใช้ไม้ขีดกี่ก้าน', fig: pnSticks(3), right: pnLin(3, 1, 'n'), wrong: [pnLin(4, 0, 'n'), pnLin(3, 0, 'n'), pnLin(4, -1, 'n')], hint: 'รูปที่ 1 ใช้ 4 ก้าน แล้วเพิ่มทีละ 3', sig: 'st', diff: 4 }),
    pnNumQ('sticks', { q: `จากแบบรูปสี่เหลี่ยมไม้ขีด (รูปที่ n ใช้ 3n + 1 ก้าน) รูปที่ ${N2} ใช้ไม้ขีดกี่ก้าน`, fig: pnSticks(3), a: 3 * N2 + 1, unit: 'ก้าน', hint: `3 × ${N2} + 1`, sig: 'ss' + N2, diff: 5 }),
    pnEx('sq', { q: `แบบรูป ${[1, 2, 3, 4].map(n => n * n + sq).join(', ')}, … พจน์ที่ n คือข้อใด`, right: pnSimp([pnM(1, { n: 2 }), pnM(sq)]), wrong: [pnLin(2 * 1 + 1, sq - 1, 'n'), pnSimp([pnM(2, { n: 1 }), pnM(sq)]), pnSimp([pnM(1, { n: 2 }), pnM(-sq)])], hint: 'ลองเทียบกับ 1, 4, 9, 16 (n²)', sig: 'q' + sq, diff: 6 }),
    pnEx('sum', { q: `แบบรูป A มีพจน์ที่ n เป็น ${pnStr(pnLin(e, f, 'n'))} และแบบรูป B มีพจน์ที่ n เป็น ${pnStr(pnLin(g, h, 'n'))} ผลบวกพจน์ที่ n ของทั้งสองแบบรูปคือข้อใด`, right: pnAdd(pnLin(e, f, 'n'), pnLin(g, h, 'n')), wrong: [pnSub(pnLin(e, f, 'n'), pnLin(g, h, 'n')), pnLin(e + g, f - h, 'n'), `${e + g + f + h}n`], hint: 'บวกพหุนามสองพหุนาม', sig: 's' + e + f + g + h, diff: 6 }),
    pnNumQ('which', { q: `พจน์ที่ n ของแบบรูปคือ ${rule()} พจน์ใดมีค่าเท่ากับ ${d * k + s}`, a: k, hint: `แก้สมการ ${rule()} = ${d * k + s}`, sig: 'w' + d + s + k, diff: 6 }),
    pnEx('diff', { q: `แบบรูป A มีพจน์ที่ n เป็น ${pnStr(pnLin(e + 2, f, 'n'))} และแบบรูป B มีพจน์ที่ n เป็น ${pnStr(pnLin(e, h, 'n'))} พจน์ที่ n ของ A มากกว่าของ B เท่าใด`, right: pnSub(pnLin(e + 2, f, 'n'), pnLin(e, h, 'n')), wrong: [pnAdd(pnLin(e + 2, f, 'n'), pnLin(e, h, 'n')), pnSub(pnLin(e, h, 'n'), pnLin(e + 2, f, 'n')), pnW.subFirst(pnLin(e + 2, f, 'n'), pnLin(e, h, 'n'))], hint: 'ลบพหุนาม: เปลี่ยนเครื่องหมายทุกพจน์ของ B', sig: 'd' + e + f + h, diff: 7 }),
    pnTF(`แบบรูป ${seq.join(', ')}, … เพิ่มขึ้นทีละ ${d} จึงมีพจน์ที่ n อยู่ในรูป ${d}n + ค่าคงตัว`, true, 'แบบรูปที่เพิ่มขึ้นเท่ากันทุกครั้ง เขียนเป็น (ค่าที่เพิ่ม)n + ค่าคงตัว', 3)
  ]; };

/* ⑪ โจทย์บวกและลบพหุนามประยุกต์ */
const pnG11 = () => { const a = pnR(2, 4), b = pnR(1, 6), c = pnR(1, 5), x = pnR(3, 9), m = pnR(3, 8), n = pnR(5, 20), p = pnR(2, 6), q = pnR(1, 9);
  const W = pnLin(a, b), H = pnLin(1, c), per = pnMul(pnM(2), pnAdd(W, H)), s1 = pnLin(2, 1), s2 = pnLin(1, 3), s3 = pnLin(a, c), P3 = pnAdd(s1, s2, s3);
  return [
    pnEx('rect', { q: 'ความยาวรอบรูปของสี่เหลี่ยมผืนผ้านี้เท่ากับข้อใด', fig: pnRect(pnStr(W), pnStr(H)), right: per, wrong: [pnAdd(W, H), pnAdd(pnMul(pnM(2), W), H), pnMul(W, H)], hint: 'ยาวรอบรูป = 2 × (กว้าง + ยาว)', sig: 'r' + a + b + c, diff: 2 }),
    pnEx('tri', { q: 'ความยาวรอบรูปของสามเหลี่ยมนี้เท่ากับข้อใด', fig: pnTri(pnStr(s3), pnStr(s1), pnStr(s2)), right: P3, wrong: [pnAdd(s1, s2), pnW.addExp(P3), pnSimp([pnX(P3[0].c), pnM(P3[1] ? P3[1].c - 1 : 0)])], hint: 'บวกความยาวทั้งสามด้าน', sig: 't' + a + c, diff: 3 }),
    pnEx('age', { q: `พี่อายุ x + ${m} ปี น้องอายุ x − ${p} ปี ทั้งสองคนอายุรวมกันกี่ปี`, right: pnLin(2, m - p), wrong: [pnLin(2, m + p), pnLin(1, m - p), `${2 + m - p}x`], hint: 'บวกพหุนามสองพหุนาม', sig: 'a' + m + p, diff: 2 }),
    pnNumQ('agediff', { q: `พี่อายุ x + ${m} ปี น้องอายุ x − ${p} ปี พี่อายุมากกว่าน้องกี่ปี`, a: m + p, unit: 'ปี', hint: `(x + ${m}) − (x − ${p}) = ${m} + ${p}`, sig: 'ad' + m + p, diff: 3 }),
    pnEx('money', { q: `มีเงิน ${p + 2}x + ${n + 10} บาท ใช้ไป ${p}x + ${n} บาท เหลือเงินกี่บาท`, right: pnLin(2, 10), wrong: [pnLin(2 * p + 2, 2 * n + 10), pnLin(2, 2 * n + 10), `${12}x`], hint: 'เงินที่เหลือ = มี − ใช้ไป', sig: 'm' + p + n, diff: 3 }),
    pnEx('area', { q: `ห้องสองห้องมีพื้นที่ ${a}x² ตร.ม. และ x² + ${b}x ตร.ม. รวมกันมีพื้นที่เท่าใด`, right: pnSimp([pnX(a + 1, 2), pnX(b)]), wrong: [`${a + 1 + b}x²`, pnSimp([pnX(a + 1, 4), pnX(b)]), pnSimp([pnX(a, 2), pnX(b + 1)])], hint: 'x² รวมกับ x² ได้ ส่วน x แยกไว้', sig: 'ar' + a + b, diff: 4 }),
    pnNumQ('val', { q: `สี่เหลี่ยมผืนผ้ายาวรอบรูป ${pnStr(per)} ซม. ถ้า x = ${x} ยาวรอบรูปกี่เซนติเมตร`, a: pnVal(per, { x }), unit: 'ซม.', hint: `แทน x = ${x}`, sig: 'v' + pnStr(per) + x, diff: 5 }),
    pnNumQ('solve', { q: `สี่เหลี่ยมผืนผ้ายาวรอบรูป ${pnStr(per)} ซม. ถ้ายาวรอบรูปเท่ากับ ${pnVal(per, { x })} ซม. ค่า x เท่ากับเท่าใด`, fig: pnRect(pnStr(W), pnStr(H)), a: x, hint: `แก้สมการ ${pnStr(per)} = ${pnVal(per, { x })}`, sig: 's' + pnStr(per) + x, diff: 6 }),
    pnEx('side', { q: `สามเหลี่ยมรูปหนึ่งยาวรอบรูป ${pnStr(P3)} ด้านสองด้านยาว ${pnStr(s1)} และ ${pnStr(s2)} ด้านที่สามยาวเท่าใด`, right: s3, wrong: [pnAdd(P3, s1, s2), pnSub(P3, s1), pnW.subFirst(P3, pnAdd(s1, s2))], hint: 'ด้านที่สาม = ยาวรอบรูป − (ผลบวกสองด้าน)', sig: 'sd' + a + c, diff: 6 }),
    pnEx('more', { q: `ถนนสาย A ยาว ${pnStr(pnQuad(1, q, 4))} กม. สาย B ยาว ${pnStr(pnQuad(1, -2, 1))} กม. สาย A ยาวกว่าสาย B เท่าใด`, right: pnSub(pnQuad(1, q, 4), pnQuad(1, -2, 1)), wrong: [pnW.subFirst(pnQuad(1, q, 4), pnQuad(1, -2, 1)), pnAdd(pnQuad(1, q, 4), pnQuad(1, -2, 1)), pnSimp([pnX(q - 2), pnM(3)])], hint: 'A − B: เปลี่ยนเครื่องหมายทุกพจน์ของ B', sig: 'mo' + q, diff: 5 })
  ]; };

/* ⑫ สมบัติการคูณและการแจกแจง */
const pnG12 = () => { const a = pnR(2, 9), b = pnR(2, 9), c = pnR(2, 6), d = pnR(2, 6), e = pnR(1, 3), f = pnR(1, 3), g = pnR(1, 3), h = pnR(1, 3), k = pnR(3, 9), q = pnR(1, 4);
  return [
    pnEx('dist', { q: `${a}(x + ${b}) เท่ากับข้อใด`, right: pnLin(a, a * b), wrong: [pnLin(a, b), pnLin(1, a * b), `${a + a * b}x`], hint: `คูณ ${a} เข้ากับทุกพจน์ในวงเล็บ`, sig: 'd' + a + b, diff: 1 }),
    pnTF('a × b = b × a เป็นสมบัติการสลับที่ของการคูณ', true, 'คูณสลับลำดับได้ผลเท่าเดิม', 1),
    pnEx('mm', { q: `(${c}x)(${d}x) เท่ากับข้อใด`, right: pnX(c * d, 2), wrong: [pnX(c * d, 1), pnX(c + d, 2), pnX(c * d, 0).c + 'x'], hint: 'คูณสัมประสิทธิ์กัน และคูณ x × x = x²', sig: 'mm' + c + d, diff: 2 }),
    pnOpt('assoc', { q: `2 × (${c} × x) = (2 × ${c}) × x ใช้สมบัติใด`, opts: ['สมบัติการเปลี่ยนหมู่', 'สมบัติการสลับที่', 'สมบัติการแจกแจง'], right: 'สมบัติการเปลี่ยนหมู่', keep: 1, plain: 1, hint: 'จับกลุ่มใหม่ (ย้ายวงเล็บ) ลำดับเดิม', sig: 'as' + c, diff: 2 }),
    pnOpt('distn', { q: `${a}(x + ${b}) = ${a}x + ${a * b} ใช้สมบัติใด`, opts: ['สมบัติการเปลี่ยนหมู่', 'สมบัติการสลับที่', 'สมบัติการแจกแจง'], right: 'สมบัติการแจกแจง', keep: 1, plain: 1, hint: 'คูณกระจายเข้าไปในวงเล็บ', sig: 'dn' + a + b, diff: 2 }),
    pnEx('neg', { q: `−${c}(x − ${b}) เท่ากับข้อใด`, right: pnLin(-c, c * b), wrong: [pnLin(-c, -c * b), pnLin(-c, b), pnLin(c, -c * b)], hint: `(−${c}) × (−${b}) = +${c * b}`, sig: 'n' + c + b, diff: 3 }),
    pnNumQ('mental', { q: `ใช้สมบัติการแจกแจงหา ${k} × 98 = ${k} × 100 − ${k} × 2 ได้เท่าใด`, a: k * 98, hint: `${k * 100} − ${k * 2}`, sig: 'mt' + k, diff: 3 }),
    pnEx('mm2', { q: `(−${c}a${pnSup(e + 1)}b)(${d}ab${pnSup(f + 1)}) เท่ากับข้อใด`, right: pnMulM(pnM(-c, { a: e + 1, b: 1 }), pnM(d, { a: 1, b: f + 1 })), wrong: [pnW.mulExp(pnM(-c, { a: e + 1, b: 1 }), pnM(d, { a: 1, b: f + 1 })), pnMulM(pnM(c, { a: e + 1, b: 1 }), pnM(d, { a: 1, b: f + 1 })), pnM(-c + d, { a: e + 2, b: f + 2 })], hint: 'คูณสัมประสิทธิ์ (ระวังเครื่องหมาย) แล้วบวกเลขชี้กำลังของตัวแปรเดียวกัน', sig: 'm2' + c + d + e + f, diff: 4 }),
    pnOpt('why', { q: `(${c}x${pnSup(g + 1)})(${d}x${pnSup(h + 1)}) = ${c * d}x${pnSup((g + 1) * (h + 1))} ผิดเพราะอะไร`, opts: ['คูณเลขชี้กำลังแทนการบวก', 'ลืมคูณสัมประสิทธิ์', 'บวกสัมประสิทธิ์แทนการคูณ'], right: 'คูณเลขชี้กำลังแทนการบวก', plain: 1, hint: `ที่ถูกคือ ${c * d}x${pnSup(g + h + 2)}`, sig: 'w' + c + d + g + h, diff: 5 }),
    pnEx('cube', { q: '(−x)(−x)(−x) เท่ากับข้อใด', right: '−x³', wrong: ['x³', '−3x', '3x³'], hint: 'ลบคูณลบได้บวก แล้วคูณลบอีกครั้งได้ลบ', sig: 'cb', diff: 5 })
  ]; };

/* ⑬ การคูณเอกนามกับพหุนาม */
const pnG13 = () => { const a = pnR(2, 5), b = pnR(1, 9), c = pnR(2, 4), d = pnR(1, 6), e = pnR(1, 5), f = pnR(1, 5), g = pnR(2, 4);
  const M = pnX(a), L = pnLin(1, b), N = pnX(-c), L2 = pnLin(2, -d), A4 = pnM(4, { a: 1 }), T = pnSimp([pnM(1, { a: 2 }), pnM(-e, { a: 1 }), pnM(f)]), XY = pnM(1, { x: 1, y: 1 }), L3 = pnSimp([pnM(c, { x: 1 }), pnM(-g, { y: 1 })]), N2 = pnX(-2, 2), Q = pnQuad(1, -c, g + 1);
  return [
    pnEx('easy', { q: `${pnStr(M)}${pnB(L)} เท่ากับข้อใด`, right: pnMul(M, L), wrong: [pnSimp([pnX(a, 2), pnM(b)]), pnSimp([pnX(a, 2), pnX(b)]), pnSimp([pnX(a), pnX(a * b)])], hint: `คูณ ${pnStr(M)} เข้ากับทั้ง x และ ${b}`, sig: 'e' + a + b, diff: 1 }),
    pnTF('x(x + 1) = x² + 1', false, 'ต้องคูณ x กับ 1 ด้วย: x(x + 1) = x² + x', 2),
    pnEx('neg', { q: `${pnStr(N)}${pnB(L2)} เท่ากับข้อใด`, right: pnMul(N, L2), wrong: [pnSimp([pnX(-2 * c, 2), pnX(-c * d)]), pnSimp([pnX(-2 * c, 2), pnM(c * d)]), pnSimp([pnX(2 * c, 2), pnX(-c * d)])], hint: `(−${c}x) × (−${d}) = +${c * d}x`, sig: 'n' + c + d, diff: 3 }),
    pnNumQ('cx2', { q: `สัมประสิทธิ์ของ x² ใน ${pnStr(M)}${pnB(L2)} คือเท่าใด`, a: 2 * a, hint: `${a}x × 2x = ${2 * a}x²`, sig: 'c' + a + d, diff: 3 }),
    pnEx('area', { q: 'พื้นที่ของสี่เหลี่ยมผืนผ้านี้เท่ากับข้อใด', fig: pnRect(pnStr(pnLin(1, b)), `${a}x`), right: pnMul(M, L), wrong: [pnAdd(M, L), pnMul(pnM(2), pnAdd(M, L)), pnSimp([pnX(a, 2), pnM(b)])], hint: 'พื้นที่ = กว้าง × ยาว', sig: 'a' + a + b, diff: 3 }),
    pnEx('tri', { q: `${pnStr(A4)}${pnB(T)} เท่ากับข้อใด`, right: pnMul(A4, T), wrong: [pnSimp([pnM(4, { a: 3 }), pnM(-4 * e, { a: 2 }), pnM(f)]), pnSimp([pnM(4, { a: 2 }), pnM(-4 * e, { a: 1 }), pnM(4 * f)]), pnSimp([pnM(4, { a: 3 }), pnM(4 * e, { a: 2 }), pnM(4 * f, { a: 1 })])], hint: 'คูณ 4a ทีละพจน์ ทั้งสามพจน์', sig: 't' + e + f, diff: 4 }),
    pnOpt('why', { q: `2x(x + ${b}) = 2x² + ${b} ผิดเพราะอะไร`, opts: [`ลืมคูณ 2x กับ ${b}`, 'คูณเลขชี้กำลังผิด', 'เครื่องหมายผิด'], right: `ลืมคูณ 2x กับ ${b}`, plain: 1, hint: `ที่ถูกคือ 2x² + ${2 * b}x`, sig: 'w' + b, diff: 4 }),
    pnEx('xy', { q: `${pnStr(XY)}${pnB(L3)} เท่ากับข้อใด`, right: pnMul(XY, L3), wrong: [pnSimp([pnM(c, { x: 2, y: 1 }), pnM(-g, { y: 2 })]), pnSimp([pnM(c, { x: 2, y: 1 }), pnM(g, { x: 1, y: 2 })]), pnSimp([pnM(c, { x: 1, y: 1 }), pnM(-g, { x: 1, y: 1 })])], hint: 'xy × cx = cx²y และ xy × (−gy) = −gxy²', sig: 'xy' + c + g, diff: 5 }),
    pnEx('big', { q: `${pnStr(N2)}${pnB(Q)} เท่ากับข้อใด`, right: pnMul(N2, Q), wrong: [pnSimp(Q.map(t => pnM(-2 * t.c, { x: (t.v.x || 0) * 2 }))), pnSimp(Q.map(t => pnMulM(pnX(2, 2), t))), pnSimp([pnMulM(N2, Q[0]), ...Q.slice(1)])], hint: 'คูณ −2x² กับทุกพจน์ บวกเลขชี้กำลัง และระวังเครื่องหมาย', sig: 'b' + pnStr(Q), diff: 6 }),
    pnEx('two', { q: `${a}x(x + 2) − x(x − ${d}) เท่ากับข้อใด`, right: pnSub(pnMul(M, pnLin(1, 2)), pnMul(pnX(1), pnLin(1, -d))), wrong: [pnAdd(pnMul(M, pnLin(1, 2)), pnMul(pnX(1), pnLin(1, -d))), pnW.subFirst(pnMul(M, pnLin(1, 2)), pnMul(pnX(1), pnLin(1, -d))), pnSimp([pnX(a - 1, 2), pnX(2 * a - d)])], hint: 'คูณกระจายทั้งสองส่วนก่อน แล้วจึงลบ (เปลี่ยนเครื่องหมายทั้งวงเล็บหลัง)', sig: 'tw' + a + d, diff: 7 })
  ]; };

/* ⑭ การคูณพหุนามกับพหุนาม */
const pnG14 = () => { const a = pnR(1, 6), b = pnR(1, 6), c = pnR(2, 6), d = pnR(1, 5), e = pnR(2, 3), f = pnR(1, 5), g = pnR(1, 4), h = pnR(1, 5), k = pnR(2, 4), m = pnR(1, 5);
  const A = pnLin(1, a), B = pnLin(1, b), C = pnLin(1, -c), D = pnLin(1, d), E = pnLin(e, 1), F = pnLin(1, -f), G = pnLin(1, g), T = pnQuad(1, -1, h), X = pnSimp([pnM(1, { x: 1 }), pnM(1, { y: 1 })]), Y = pnSimp([pnM(1, { x: 1 }), pnM(-k, { y: 1 })]), N = pnLin(-1, m), P = pnLin(2, -1);
  return [
    pnEx('easy', { q: `${pnB(A)}${pnB(B)} เท่ากับข้อใด`, right: pnMul(A, B), wrong: [pnW.ends(A, B), pnQuad(1, a * b, a + b), pnQuad(1, a + b, a + b)], hint: 'คูณทุกพจน์ของวงเล็บแรกกับทุกพจน์ของวงเล็บหลัง (4 คู่) แล้วรวม', sig: 'e' + a + b, diff: 1 }),
    pnNumQ('pairs', { q: `(x + ${a})(x + ${b}) ก่อนรวมพจน์ที่คล้ายกัน ต้องคูณกันทั้งหมดกี่คู่`, a: 4, unit: 'คู่', hint: '2 พจน์ × 2 พจน์', sig: 'p' + a + b, diff: 2 }),
    pnEx('abcd', { q: '(a + b)(c + d) เท่ากับข้อใด', right: 'ac + ad + bc + bd', wrong: ['ac + bd', 'ab + cd', 'ac + bc'], hint: 'a คูณทั้ง c และ d แล้ว b คูณทั้ง c และ d', sig: 'abcd', diff: 2 }),
    pnNumQ('cx', { q: `สัมประสิทธิ์ของ x ใน (x + ${a})(x + ${b}) คือเท่าใด`, a: a + b, hint: `x × ${b} + ${a} × x`, sig: 'cx' + a + b, diff: 3 }),
    pnEx('neg', { q: `${pnB(C)}${pnB(D)} เท่ากับข้อใด`, right: pnMul(C, D), wrong: [pnW.ends(C, D), pnQuad(1, c - d, -c * d), pnQuad(1, d - c, c * d)], hint: `พจน์กลาง: ${d}x − ${c}x`, sig: 'n' + c + d, diff: 3 }),
    pnNumQ('k', { q: `พจน์ที่เป็นค่าคงตัวของ (2x − ${c})(x + ${d}) คือเท่าใด`, a: -c * d, hint: `(−${c}) × ${d}`, sig: 'k' + c + d, diff: 4 }),
    pnEx('coef', { q: `${pnB(E)}${pnB(F)} เท่ากับข้อใด`, right: pnMul(E, F), wrong: [pnW.ends(E, F), pnQuad(e, -e * f - 1, f), pnQuad(e, e * f - 1, -f)], hint: `${e}x × x, ${e}x × (−${f}), 1 × x, 1 × (−${f})`, sig: 'c' + e + f, diff: 4 }),
    pnEx('xy', { q: `${pnB(X)}${pnB(Y)} เท่ากับข้อใด`, right: pnMul(X, Y), wrong: [pnW.ends(X, Y), pnSimp([pnM(1, { x: 2 }), pnM(-(k + 1), { x: 1, y: 1 }), pnM(-k, { y: 2 })]), pnSimp([pnM(1, { x: 2 }), pnM(1 + k, { x: 1, y: 1 }), pnM(-k, { y: 2 })])], hint: 'xy กับ yx เป็นพจน์ที่คล้ายกัน รวมเข้าด้วยกัน', sig: 'xy' + k, diff: 5 }),
    pnEx('tri', { q: `${pnB(G)}${pnB(T)} เท่ากับข้อใด`, right: pnMul(G, T), wrong: [pnSimp([pnMulM(G[0], T[0]), pnMulM(G[1], T[2])]), pnSimp([...pnMul(pnX(1), T), pnM(g)]), pnSimp(pnMul(G, T).map(t => pnKey(t) === 'x' ? pnM(-t.c, t.v) : t))], hint: '2 พจน์ × 3 พจน์ = 6 คู่ แล้วรวมพจน์ที่คล้ายกัน', sig: 't' + g + h, diff: 6 }),
    pnEx('neg2', { q: `${pnB(N)}${pnB(P)} เท่ากับข้อใด`, right: pnMul(N, P), wrong: [pnW.ends(N, P), pnSimp(pnMul(N, P).map(t => pnM(-t.c, t.v))), pnSimp([pnX(-2, 2), pnX(2 * m - 1), pnM(-m)])], hint: '(−x)(2x) = −2x² · พจน์กลาง: x + 2mx', sig: 'n2' + m, diff: 6 })
  ]; };

/* ⑮ การคูณพหุนามระดับสูง */
const pnG15 = () => { const a = pnR(1, 3), b = pnR(1, 3), c = pnR(1, 3), d = pnR(1, 4), e = pnR(1, 3), f = pnR(1, 4), g = pnR(2, 4), h = pnR(1, 4), x = pnR(1, 3), k = pnR(2, 3), m = pnR(1, 3);
  const A = pnLin(1, a), B = pnLin(1, b), C = pnLin(1, c), D = pnLin(1, -d), X2 = pnSimp([pnX(1, 2), pnM(e)]), Y2 = pnSimp([pnX(1, 2), pnM(-f)]), P = pnSimp([pnM(1, { x: 1, y: 1 }), pnM(g)]), Q = pnSimp([pnM(1, { x: 1, y: 1 }), pnM(-h)]), U = pnSimp([pnM(2, { a: 1 }), pnM(-1, { b: 1 })]), V = pnSimp([pnM(1, { a: 1 }), pnM(k, { b: 1 })]);
  return [
    pnNumQ('chk', { q: `ตรวจ (x + ${a})(x + ${b}) = ${pnStr(pnMul(A, B))} โดยแทน x = ${x} ทั้งสองข้างได้ค่าเท่าใด`, a: (x + a) * (x + b), hint: `ซ้าย: ${x + a} × ${x + b}`, sig: 'ch' + a + b + x, diff: 3 }),
    pnTF(`(x + ${d})(x + ${d}) = x² + ${d * d}`, false, `ต้องคูณครบ 4 คู่: x² + ${2 * d}x + ${d * d}`, 4),
    pnNumQ('deg', { q: `ดีกรีของผลคูณ (x³ + ${a})(x² − x) คือเท่าใด`, a: 5, hint: 'พจน์ดีกรีสูงสุด x³ × x² = x⁵', sig: 'dg' + a, diff: 4 }),
    pnEx('two', { q: `${k}${pnB(A)}${pnB(D)} เท่ากับข้อใด`, right: pnMul(pnM(k), A, D), wrong: [pnSimp([pnMulM(pnM(k), pnMul(A, D)[0]), ...pnMul(A, D).slice(1)]), pnMul(A, D), pnMul(pnM(k), pnSimp([pnX(1, 2), pnM(-a * d)]))], hint: `คูณ (x + ${a})(x − ${d}) ก่อน แล้วคูณ ${k} ทุกพจน์`, sig: 'tw' + k + a + d, diff: 5 }),
    pnEx('sq', { q: `${pnB(X2)}${pnB(Y2)} เท่ากับข้อใด`, right: pnMul(X2, Y2), wrong: [pnSimp([pnX(1, 4), pnM(-e * f)]), pnSimp([pnX(1, 4), pnX(e - f, 2), pnM(e * f)]), pnSimp([pnX(1, 4), pnX(f - e, 2), pnM(-e * f)])], hint: 'x² × x² = x⁴ และพจน์กลางเป็นพจน์ x²', sig: 'sq' + e + f, diff: 5 }),
    pnEx('frame', { q: `กรอบรูปเป็นสี่เหลี่ยมผืนผ้าใหญ่ขนาด (x + ${2 * m}) × (x + ${2 * m}) เว้นช่องตรงกลางขนาด x × x พื้นที่ของกรอบเท่ากับข้อใด`, right: pnSub(pnMul(pnLin(1, 2 * m), pnLin(1, 2 * m)), [pnX(1, 2)]), wrong: [pnMul(pnLin(1, 2 * m), pnLin(1, 2 * m)), pnSimp([pnX(2 * m), pnM(4 * m * m)]), pnSimp([pnX(4 * m), pnM(2 * m * 2)])], hint: 'พื้นที่กรอบ = พื้นที่รูปใหญ่ − พื้นที่ช่องกลาง', sig: 'fr' + m, diff: 6 }),
    pnEx('xy', { q: `${pnB(P)}${pnB(Q)} เท่ากับข้อใด`, right: pnMul(P, Q), wrong: [pnW.ends(P, Q), pnSimp([pnM(1, { x: 2, y: 2 }), pnM(h - g, { x: 1, y: 1 }), pnM(-g * h)]), pnSimp([pnM(1, { x: 1, y: 1 }), pnM(g - h, { x: 1, y: 1 }), pnM(-g * h)])], hint: 'xy × xy = x²y² แล้วพจน์กลางเป็น xy', sig: 'xy' + g + h, diff: 6 }),
    pnEx('ab', { q: `${pnB(U)}${pnB(V)} เท่ากับข้อใด`, right: pnMul(U, V), wrong: [pnW.ends(U, V), pnSimp([pnM(2, { a: 2 }), pnM(2 * k + 1, { a: 1, b: 1 }), pnM(-k, { b: 2 })]), pnSimp([pnM(2, { a: 2 }), pnM(2 * k - 1, { a: 1, b: 1 }), pnM(k, { b: 2 })])], hint: `2a × ${k}b = ${2 * k}ab และ (−b) × a = −ab`, sig: 'ab' + k, diff: 6 }),
    pnEx('triple', { q: `${pnB(A)}${pnB(B)}${pnB(C)} เท่ากับข้อใด`, right: pnMul(A, B, C), wrong: [pnSimp([pnX(1, 3), pnM(a * b * c)]), pnSimp([pnX(1, 3), pnX(a + b + c, 2), pnX(a + b + c), pnM(a * b * c)]), pnAdd(pnMul(A, B), C)], hint: 'คูณสองวงเล็บแรกก่อน แล้วนำผลไปคูณกับวงเล็บที่สาม', sig: 'tr' + a + b + c, diff: 7 }),
    pnEx('diff', { q: `${pnB(A)}${pnB(B)} − ${pnB(pnLin(1, 1))}${pnB(pnLin(1, -1))} เท่ากับข้อใด`, right: pnSub(pnMul(A, B), pnMul(pnLin(1, 1), pnLin(1, -1))), wrong: [pnW.subFirst(pnMul(A, B), pnMul(pnLin(1, 1), pnLin(1, -1))), pnAdd(pnMul(A, B), pnMul(pnLin(1, 1), pnLin(1, -1))), pnSimp([pnX(a + b), pnM(a * b - 1)])], hint: 'คูณทั้งสองส่วนก่อน แล้วลบ (เปลี่ยนเครื่องหมายทั้งผลคูณหลัง)', sig: 'df' + a + b, diff: 7 })
  ]; };

/* ⑯ การหารเอกนามด้วยเอกนาม */
const pnG16 = () => { const q = pnR(2, 6), d = pnR(2, 5), e = pnR(1, 3), f = pnR(2, 4), g = pnR(1, 2), h = pnR(1, 3), k = pnR(2, 5), m = pnR(2, 4), n = pnR(2, 4);
  const A = pnX(q * d, e + f), B = pnX(d, f), C = pnM(-q * 5, { a: e + 2, b: g + 1 }), D = pnM(5, { a: 1, b: 1 }), E = pnM(q * k, { x: 4, y: h + 2 }), F = pnM(-k, { x: 4, y: 1 });
  return [
    pnEx('easy', { q: `${pnStr(A)} ÷ ${pnStr(B)} เท่ากับข้อใด`, right: pnDivM(A, B), wrong: [pnX(q * d - d, e), pnX(q, e + 2 * f), pnW.divExp(A, B)], hint: 'หารสัมประสิทธิ์ และลบเลขชี้กำลังของ x', sig: 'e' + q + d + e + f, diff: 1 }),
    pnTF('x⁶ ÷ x² = x³', false, 'ลบเลขชี้กำลัง: x⁶ ÷ x² = x⁴', 2),
    pnNumQ('coef', { q: `สัมประสิทธิ์ของผลหาร ${pnStr(A)} ÷ ${pnStr(B)} คือเท่าใด`, a: q, hint: `${q * d} ÷ ${d}`, sig: 'c' + q + d, diff: 2 }),
    pnNumQ('exp', { q: `${pnStr(A)} ÷ ${pnStr(B)} = ${q}x ยกกำลังเท่าใด`, a: e, hint: `${e + f} − ${f}`, sig: 'x' + e + f, diff: 2 }),
    pnEx('ab', { q: `${pnStr(C)} ÷ ${pnStr(D)} เท่ากับข้อใด`, right: pnDivM(C, D), wrong: [pnDivM(pnM(q * 5, C.v), D), pnM(-q, { a: e + 3, b: g + 2 }), pnM(-q * 5 - 5, { a: e + 1, b: g })], hint: 'b = b¹ และ a = a¹ ลบเลขชี้กำลังของแต่ละตัว', sig: 'ab' + q + e + g, diff: 3 }),
    pnEx('one', { q: 'x³ ÷ x³ เท่ากับข้อใด (x ≠ 0)', right: '1', wrong: ['0', 'x', '−1'], hint: 'x³ ÷ x³ = x⁰ = 1', sig: 'o', diff: 4 }),
    pnEx('neg', { q: `${pnStr(E)} ÷ (${pnStr(F)}) เท่ากับข้อใด`, right: pnDivM(E, F), wrong: [pnDivM(E, pnM(k, F.v)), pnM(-q, { x: 1, y: h + 1 }), pnM(-q, { y: h + 3 })], hint: 'บวกหารลบได้ลบ · x⁴ ÷ x⁴ = 1', sig: 'n' + q + k + h, diff: 5 }),
    pnOpt('why', { q: `${k * 3}x⁶ ÷ ${k}x² = 3x³ ผิดเพราะอะไร`, opts: ['หารเลขชี้กำลังแทนการลบ', 'หารสัมประสิทธิ์ผิด', 'ควรบวกเลขชี้กำลัง'], right: 'หารเลขชี้กำลังแทนการลบ', plain: 1, hint: 'ที่ถูกคือ 3x⁴', sig: 'w' + k, diff: 5 }),
    pnEx('box', { q: `□ × ${m}x² = ${m * n}x${pnSup(e + 2)} ช่อง □ คือข้อใด`, right: pnX(n, e), wrong: [pnX(n, e + 4), pnX(m * n - m, e), pnX(n, Math.round((e + 2) / 2))], hint: `□ = ${m * n}x${pnSup(e + 2)} ÷ ${m}x²`, sig: 'bx' + m + n + e, diff: 6 }),
    pnEx('mix', { q: `(${m * 2}x²)(${n * 2}x³) ÷ ${m * n}x เท่ากับข้อใด`, right: pnX(4, 4), wrong: [pnX(4, 6), pnX(4, 5), pnX(2 * m + 2 * n - m * n, 4)], hint: 'คูณก่อน: ได้ ' + pnStr(pnX(4 * m * n, 5)) + ' แล้วจึงหาร', sig: 'mx' + m + n, diff: 7 })
  ]; };

/* ⑰ การหารพหุนามด้วยเอกนาม */
const pnG17 = () => { const a = pnR(2, 5), b = pnR(2, 6), c = pnR(1, 4), d = pnR(1, 3), e = pnR(2, 4), f = pnR(2, 5), g = pnR(1, 5), k = pnR(2, 4);
  const P1 = pnSimp([pnX(a * b, 2), pnX(a * c)]), d1 = pnX(a), P2 = pnSimp([pnX(4 * e, 3), pnX(-4 * d, 2), pnX(4 * c)]), d2 = pnX(4), P3 = pnSimp([pnM(5 * f, { a: 2, b: 1 }), pnM(-5 * g, { a: 1, b: 2 })]), d3 = pnM(-5, { a: 1, b: 1 }), P4 = pnSimp([pnM(4 * a, { x: 4, y: 2 }), pnM(-4 * c, { x: 2, y: 3 }), pnM(4, { x: 2, y: 2 })]), d4 = pnM(4, { x: 2, y: 2 });
  return [
    pnEx('easy', { q: `${pnB(P1)} ÷ ${pnStr(d1)} เท่ากับข้อใด`, right: pnDiv(P1, d1), wrong: [pnX(b), pnSimp([pnX(b, 2), pnM(c)]), pnSimp([pnX(a * b - a), pnM(a * c - a)])], hint: 'หารทีละพจน์ด้วยตัวหารเดียวกัน', sig: 'e' + a + b + c, diff: 1 }),
    pnOpt('check', { q: 'ตรวจคำตอบของการหารพหุนามด้วยเอกนามได้อย่างไร', opts: ['นำผลหารคูณกับตัวหาร ต้องได้ตัวตั้ง', 'นำผลหารบวกกับตัวหาร', 'นำตัวตั้งลบตัวหาร'], right: 'นำผลหารคูณกับตัวหาร ต้องได้ตัวตั้ง', plain: 1, hint: 'การคูณเป็นการดำเนินการย้อนกลับของการหาร', sig: 'ck', diff: 2 }),
    pnNumQ('terms', { q: `ผลหาร ${pnB(P2)} ÷ ${pnStr(d2)} มีกี่พจน์`, a: 3, unit: 'พจน์', hint: 'หารทีละพจน์ จำนวนพจน์เท่าเดิม', sig: 't' + pnStr(P2), diff: 2 }),
    pnEx('tri', { q: `${pnB(P2)} ÷ ${pnStr(d2)} เท่ากับข้อใด`, right: pnDiv(P2, d2), wrong: [pnSimp([pnX(e, 3), pnX(-d, 2), pnX(c)]), pnSimp([pnX(e, 2), pnX(-d), pnX(c)]), pnSimp([pnX(e, 2), pnX(d), pnM(c)])], hint: 'แต่ละพจน์: หารสัมประสิทธิ์ด้วย 4 และลดเลขชี้กำลังของ x ลง 1', sig: 'tr' + pnStr(P2), diff: 3 }),
    pnNumQ('coef', { q: `สัมประสิทธิ์ของ x ในผลหาร ${pnB(P2)} ÷ ${pnStr(d2)} คือเท่าใด`, a: -d, hint: `−${4 * d}x² ÷ 4x = −${d}x`, sig: 'cx' + pnStr(P2), diff: 3 }),
    pnOpt('why', { q: `(${2 * b}x² + ${b}x) ÷ ${b}x = 2x ผิดเพราะอะไร`, opts: [`ลืมหารพจน์ที่สอง (${b}x ÷ ${b}x = 1)`, 'หารสัมประสิทธิ์ผิด', 'ควรคูณแทนการหาร'], right: `ลืมหารพจน์ที่สอง (${b}x ÷ ${b}x = 1)`, plain: 1, hint: 'ที่ถูกคือ 2x + 1', sig: 'w' + b, diff: 4 }),
    pnEx('area', { q: `สี่เหลี่ยมผืนผ้ามีพื้นที่ ${pnStr(P1)} ตร.ซม. กว้าง ${pnStr(d1)} ซม. ยาวเท่าใด`, fig: pnRect('?', pnStr(d1), { inner: pnStr(P1) }), right: pnDiv(P1, d1), wrong: [pnMul(P1, d1), pnSub(P1, d1), pnX(b)], hint: 'ยาว = พื้นที่ ÷ กว้าง', sig: 'ar' + a + b + c, diff: 4 }),
    pnEx('neg', { q: `${pnB(P3)} ÷ (${pnStr(d3)}) เท่ากับข้อใด`, right: pnDiv(P3, d3), wrong: [pnDiv(P3, pnM(5, d3.v)), pnSimp([pnM(-f, { a: 1 }), pnM(-g, { b: 1 })]), pnSimp([pnM(-f, { a: 2 }), pnM(g, { b: 2 })])], hint: 'หารด้วยจำนวนลบ เครื่องหมายทุกพจน์เปลี่ยน', sig: 'n' + f + g, diff: 5 }),
    pnEx('box', { q: `□ ÷ ${k}x = x + ${g} ช่อง □ คือข้อใด`, right: pnMul(pnX(k), pnLin(1, g)), wrong: [pnSimp([pnX(k, 2), pnM(g)]), pnLin(k + 1, g), pnSimp([pnX(1, 2), pnX(g)])], hint: `□ = (x + ${g}) × ${k}x`, sig: 'bx' + k + g, diff: 6 }),
    pnEx('big', { q: `${pnB(P4)} ÷ ${pnStr(d4)} เท่ากับข้อใด`, right: pnDiv(P4, d4), wrong: [pnSimp([pnX(a, 2), pnM(-c, { y: 1 })]), pnSimp([pnX(a, 2), pnM(-c, { y: 1 }), pnM(4)]), pnSimp([pnX(a, 2), pnM(c, { y: 1 }), pnM(1)])], hint: 'พจน์สุดท้าย 4x²y² ÷ 4x²y² = 1 อย่าลืม', sig: 'bg' + a + c, diff: 7 })
  ]; };

/* ⑱ พิชิตพหุนาม */
const pnG18 = () => { const a = pnR(2, 5), b = pnR(1, 6), c = pnR(1, 4), W = pnLin(1, b), H = pnLin(1, c);
  const mix = [pnG5, pnG8, pnG9, pnG13, pnG14, pnG15, pnG16, pnG17].flatMap(g => shuffle(g().filter(q => (q.__diff || 0) >= 4 && q.__kind !== 'pntf')).slice(0, 1));
  return [
    pnOpt('kind', { q: `${a}x²y เป็นนิพจน์ชนิดใด`, opts: ['เอกนาม', 'ทวินาม', 'ไม่เป็นพหุนาม'], right: 'เอกนาม', plain: 1, keep: 1, hint: 'มีพจน์เดียว', sig: 'k' + a, diff: 3 }),
    pnEx('rectA', { q: 'พื้นที่ของสี่เหลี่ยมผืนผ้านี้เท่ากับข้อใด', fig: pnRect(pnStr(W), pnStr(H)), right: pnMul(W, H), wrong: [pnW.ends(W, H), pnMul(pnM(2), pnAdd(W, H)), pnAdd(W, H)], hint: 'พื้นที่ = กว้าง × ยาว (คูณครบ 4 คู่)', sig: 'ra' + b + c, diff: 4 }),
    ...mix.map(q => Object.assign(q, { __diff: Math.max(4, q.__diff) }))]; };

/* =========================================================
   lessons (teach pages come from m2nd.js)
   ========================================================= */
const LN6 = (no, place, title, short, goal, game) => ({ id: 8600 + no, no, place, title, short, tone: TONES5[(no + 4) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M2C6 = [
  LN6(1, 'ห้องตัวแปร', 'ทบทวนพื้นฐานพีชคณิต', 'พื้นฐานพีชคณิต', 'รู้จักตัวแปร ค่าคงตัว สัมประสิทธิ์ เขียนนิพจน์จากข้อความ และแทนค่าตัวแปรในนิพจน์', pnG1),
  LN6(2, 'ห้องเลขชี้กำลัง', 'เข้าใจเลขชี้กำลังของตัวแปร', 'เลขชี้กำลัง', 'เขียนตัวแปรในรูปเลขยกกำลัง คูณและหารเลขยกกำลังที่ฐานเดียวกัน และแยก x² กับ 2x', pnG2),
  LN6(3, 'ห้องเอกนาม', 'รู้จักเอกนาม', 'เอกนาม', 'บอกว่านิพจน์ใดเป็นเอกนาม บอกสัมประสิทธิ์ ส่วนที่เป็นตัวแปร และดีกรีของเอกนาม', pnG3),
  LN6(4, 'ห้องจับคู่', 'เอกนามที่คล้ายกัน', 'คล้ายกัน', 'บอกว่าเอกนามใดคล้ายกัน (ตัวแปรชุดเดียวกัน เลขชี้กำลังเท่ากัน) และจัดกลุ่มเอกนามที่คล้ายกัน', pnG4),
  LN6(5, 'ห้องรวมพจน์', 'การบวกและการลบเอกนาม', 'บวกลบเอกนาม', 'บวกและลบเอกนามที่คล้ายกันด้วยการรวมสัมประสิทธิ์ รวมทั้งสัมประสิทธิ์ติดลบและวงเล็บ', pnG5),
  LN6(6, 'ห้องพหุนาม', 'รู้จักพหุนาม', 'พหุนาม', 'บอกว่านิพจน์ใดเป็นพหุนาม นับจำนวนพจน์ และเรียกชื่อเอกนาม ทวินาม ตรีนาม', pnG6),
  LN6(7, 'ห้องดีกรี', 'ส่วนประกอบและดีกรีของพหุนาม', 'ดีกรี', 'บอกสัมประสิทธิ์และดีกรีของแต่ละพจน์ ดีกรีของพหุนาม และเขียนพหุนามในรูปมาตรฐาน', pnG7),
  LN6(8, 'ห้องบวกพหุนาม', 'การบวกพหุนาม', 'บวกพหุนาม', 'บวกพหุนามด้วยการจับคู่พจน์ที่คล้ายกัน ทั้งตัวแปรเดียว หลายตัวแปร และสัมประสิทธิ์ติดลบ', pnG8),
  LN6(9, 'ห้องลบพหุนาม', 'การลบพหุนาม', 'ลบพหุนาม', 'ลบพหุนามด้วยการเปลี่ยนเครื่องหมายทุกพจน์ในวงเล็บหลัง แล้วรวมพจน์ที่คล้ายกัน', pnG9),
  LN6(10, 'ห้องแบบรูป', 'การใช้แบบรูปเพื่อสร้างนิพจน์พหุนาม', 'แบบรูป', 'สังเกตแบบรูปของจำนวนและรูปเรขาคณิต แล้วเขียนพหุนามแทนพจน์ที่ n', pnG10),
  LN6(11, 'ห้องโจทย์', 'โจทย์บวกและลบพหุนามประยุกต์', 'โจทย์บวกลบ', 'เขียนโจทย์ความยาว รอบรูป พื้นที่ อายุ และเงิน เป็นพหุนาม แล้วบวกลบและหาค่าที่ไม่ทราบ', pnG11),
  LN6(12, 'ห้องแจกแจง', 'ทบทวนสมบัติการคูณและการแจกแจง', 'สมบัติการคูณ', 'ใช้สมบัติการสลับที่ การเปลี่ยนหมู่ และการแจกแจง คูณจำนวนกับวงเล็บ และคูณเอกนามกับเอกนาม', pnG12),
  LN6(13, 'ห้องคูณกระจาย', 'การคูณเอกนามกับพหุนาม', 'เอกนาม × พหุนาม', 'คูณเอกนามกับทุกพจน์ของพหุนาม คูณสัมประสิทธิ์ บวกเลขชี้กำลัง และระวังเครื่องหมายลบ', pnG13),
  LN6(14, 'ห้องตารางคูณ', 'การคูณพหุนามกับพหุนาม', 'พหุนาม × พหุนาม', 'คูณพหุนามกับพหุนามให้ครบทุกคู่ด้วยโมเดลพื้นที่หรือตาราง แล้วรวมพจน์ที่คล้ายกัน', pnG14),
  LN6(15, 'ห้องคูณขั้นสูง', 'การคูณพหุนามโจทย์ระดับสูง', 'คูณขั้นสูง', 'คูณพหุนามหลายวงเล็บ หลายตัวแปร ตรวจผลคูณด้วยการแทนค่า และโจทย์พื้นที่', pnG15),
  LN6(16, 'ห้องหารเอกนาม', 'การหารเอกนามด้วยเอกนาม', 'เอกนาม ÷ เอกนาม', 'หารสัมประสิทธิ์และลบเลขชี้กำลังของตัวแปรเดียวกัน', pnG16),
  LN6(17, 'ห้องหารทีละพจน์', 'การหารพหุนามด้วยเอกนาม', 'พหุนาม ÷ เอกนาม', 'หารพหุนามด้วยเอกนามทีละพจน์ และตรวจคำตอบด้วยการคูณย้อนกลับ', pnG17),
  LN6(18, 'สำนักงานนักสืบพหุนาม', 'พิชิตพหุนาม', 'พิชิตพหุนาม', 'จำแนก หาดีกรี รวมพจน์ บวก ลบ คูณ หารพหุนาม และแก้โจทย์หลายขั้นตอนเรื่องพื้นที่และรอบรูป', pnG18)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const EXAM_M2C6 = xrot([
  { q: 'ข้อใดเป็นเอกนาม', opts: ['−4x²y', 'x + 4', '4/x', 'x⁻²'], a: 0 },
  { q: 'สัมประสิทธิ์และดีกรีของ −7a³b² คือข้อใด', opts: ['−7 และ 5', '7 และ 5', '−7 และ 3', '−7 และ 6'], a: 0 },
  { q: 'คู่ใดเป็นเอกนามที่คล้ายกัน', opts: ['3xy² กับ −y²x', '3x²y กับ 3xy²', '5x กับ 5y', 'x² กับ x³'], a: 0 },
  { q: '6x²y + (−9x²y) เท่ากับข้อใด', opts: ['−3x²y', '−15x²y', '3x²y', '−3x⁴y²'], a: 0 },
  { q: '5x − 3y + 2x + 8y เท่ากับข้อใด', opts: ['7x + 5y', '12xy', '7x − 11y', '3x + 5y'], a: 0 },
  { q: 'ดีกรีของพหุนาม 4x²y³ − 2xy + 7 คือข้อใด', opts: ['5', '3', '6', '2'], a: 0 },
  { q: '(3x² − 2x + 5) + (x² + 6x − 8) เท่ากับข้อใด', opts: ['4x² + 4x − 3', '4x² − 8x − 3', '4x⁴ + 4x² − 3', '3x² + 4x − 3'], a: 0 },
  { q: '(5a + 2) − (3a − 4) เท่ากับข้อใด', opts: ['2a + 6', '2a − 2', '8a − 2', '2a − 6'], a: 0 },
  { q: '−(2x − 3y + 1) เท่ากับข้อใด', opts: ['−2x + 3y − 1', '−2x − 3y + 1', '2x − 3y + 1', '−2x + 3y + 1'], a: 0 },
  { q: 'แบบรูป 5, 8, 11, 14, … พจน์ที่ n คือข้อใด', opts: ['3n + 2', 'n + 3', '5n', '3n + 5'], a: 0 },
  { q: 'สี่เหลี่ยมผืนผ้ากว้าง x + 2 ยาว 2x + 3 ยาวรอบรูปเท่าใด', opts: ['6x + 10', '3x + 5', '2x² + 7x + 6', '6x + 5'], a: 0 },
  { q: '(−3a²b)(4ab³) เท่ากับข้อใด', opts: ['−12a³b⁴', '−12a²b³', '12a³b⁴', '−12a²b⁴'], a: 0 },
  { q: '−2x(3x − 5) เท่ากับข้อใด', opts: ['−6x² + 10x', '−6x² − 10x', '−6x + 10', '6x² + 10x'], a: 0 },
  { q: '(x + 4)(x + 3) เท่ากับข้อใด', opts: ['x² + 7x + 12', 'x² + 12', 'x² + 12x + 7', 'x² + 7x + 7'], a: 0 },
  { q: '(2x − 1)(x + 5) เท่ากับข้อใด', opts: ['2x² + 9x − 5', '2x² − 5', '2x² + 11x − 5', '2x² + 9x + 5'], a: 0 },
  { q: '(x + 2)(x² − x + 1) เท่ากับข้อใด', opts: ['x³ + x² − x + 2', 'x³ + 2', 'x³ − x² + x + 2', 'x³ + x² + x + 2'], a: 0 },
  { q: '24x⁶y³ ÷ 6x²y เท่ากับข้อใด', opts: ['4x⁴y²', '4x³y³', '18x⁴y²', '4x⁸y⁴'], a: 0 },
  { q: '(12x³ − 8x² + 4x) ÷ 4x เท่ากับข้อใด', opts: ['3x² − 2x + 1', '3x² − 2x', '3x³ − 2x² + x', '3x² + 2x + 1'], a: 0 },
  { q: 'สี่เหลี่ยมผืนผ้ามีพื้นที่ 6x² + 9x กว้าง 3x ยาวเท่าใด', opts: ['2x + 3', '2x + 9', '3x + 6', '2x² + 3x'], a: 0 },
  { q: '(x + 3)(x − 2) − x(x + 1) เท่ากับข้อใด', opts: ['−6', '2x − 6', 'x² − 6', '−2x − 6'], a: 0 }
].map(x => ({ ...x })), 3);
LESSONS_M2C6.push({ id: 8619, boss: true, place: 'รังจอมโจรพหุนาม', title: 'ด่านบอส: ม.2 บทที่ 6 พหุนาม', short: 'ด่านบอส · ข้อสอบ', tone: 'pink',
  goal: 'ตอบคำถามเรื่องเอกนาม พหุนาม การบวก ลบ คูณ หาร 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อจับจอมโจรพหุนาม',
  exam: EXAM_M2C6, pass: 16, bossName: 'จอมโจรพหุนาม', bossPal: 'pink', emblem: 'x²', bossKind: 'owlthief',
  winLine: 'จับจอมโจรพหุนามได้แล้ว! รวมพจน์ คูณ หาร ได้แม่นทุกพจน์', loseLine: 'จอมโจรพหุนามยังหนีไปได้ ลองทวนการรวมพจน์และการคูณอีกนิดแล้วมาไล่จับใหม่นะ!' });
