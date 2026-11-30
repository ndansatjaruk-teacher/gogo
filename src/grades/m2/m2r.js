/* =========================================================
   ม.2 บทที่ 2 ความรู้เบื้องต้นเกี่ยวกับจำนวนจริง — ด่าน 8201–8216 + บอส 8219 (v334 · ผู้ใช้ขอ) · prefix rj · เมือง 104 (โลกเมืองนักสืบ ม.2)
   ตามแผน 16 ด่านของผู้ใช้: ระบบจำนวน (1–4) · รากที่สอง (5–10) · รากที่สาม (11–13) · ประยุกต์ (14–15) · พิชิตจำนวนจริง (16)
   เน้น 4 เรื่องตามที่ผู้ใช้ขอ: ตรรกยะ/อตรรกยะจากหลักการ · "รากที่สองของ 9" = ±3 แต่ √9 = 3 · กำลังสองสมบูรณ์ 1²–20² · กรณฑ์อย่างง่ายเป็นทักษะแยก
   ไฟล์นี้: เส้นจำนวน แผนภาพระบบจำนวน ชนิดข้อ (ห่อ Q.tgNum/Q.tgOpt + .pgq ของบทที่ 1) เกมทุกด่าน และบอส · หน้าสอนอยู่ใน m2rd.js
   โจทย์แต่งใหม่ทั้งหมด (เอกสารที่ผู้ใช้ส่งใช้ดูระดับความยากเท่านั้น)
   ========================================================= */
const rjR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const rjP = a => a[Math.floor(Math.random() * a.length)];
const rjN = x => { const v = Math.round(x * 1e6) / 1e6; return (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 6 }); };
const rjF = (n, d) => (n < 0 ? '−' : '') + fqHTML(Math.abs(n), d);
const rjSq = n => `√${rjN(n)}`, rjCb = n => `∛${n < 0 ? '(' + rjN(n) + ')' : rjN(n)}`;
const rjGcd = (a, b) => b ? rjGcd(b, a % b) : Math.abs(a);
/* k√m in simplest form: n = k² × m */
const rjSimp = n => { let k = 1, m = n; for (let f = Math.floor(Math.sqrt(n)); f > 1; f--) if (n % (f * f) === 0) { k = f; m = n / (f * f); break; } return { k, m }; };
const rjSimpT = n => { const { k, m } = rjSimp(n); return m === 1 ? String(k) : (k === 1 ? '' : k) + '√' + m; };
/* speech: fractions, repeating dots, roots */
const rjSay = t => miSay(String(t).replace(/<span class="fq"><i>(\d+)<\/i><i>(\d+)<\/i><\/span>/g, ' $1 ส่วน $2 ').replace(/<span class="d1r">(\d)<i class="d1rm">.<\/i><\/span>/g, '$1 ซ้ำ ')
  .replace(/<[^>]+>/g, ' ').replace(/∛/g, ' รากที่สามของ ').replace(/√/g, ' รากที่สองของ ').replace(/π/g, ' พาย ').replace(/²/g, ' กำลังสอง ').replace(/³/g, ' กำลังสาม ').replace(/≈/g, ' ประมาณ ').replace(/…|\.\.\./g, ' ไปเรื่อย ๆ '));
const rjK = (q, kind, sig, diff, say, keep) => { const m0 = q.mount; return Object.assign(q, { __sig: `rj${kind} ${sig}`, __kind: 'rj' + kind, __diff: diff, __tier: 0, ...(say ? { say } : {}), mount(bd, ctx) { bd.classList.add('pgq', 'rjq'); const r = m0.call(this, bd, ctx);
  if (keep) bd.querySelectorAll('.opts').forEach(w => [...w.children].sort((a, b) => a.textContent.localeCompare(b.textContent)).forEach(b => w.append(b))); /* o.keep: ตัวเลือก A B C D เรียงตามลำดับ ไม่สลับ */ return r; } }); };
const rjNum = (kind, o) => rjK(Q.tgNum({ story: o.story, q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: 'rj' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, rjSay((o.story ? o.story + ' ' : '') + o.q));
const rjOpt = (kind, o) => { const opts = [...new Set(o.opts.map(String))].slice(0, o.max || 3), r = String(o.right), op = opts.includes(r) ? opts : [r, ...opts.slice(0, -1)];
  return rjK(Q.tgOpt({ story: o.story, q: o.q, fig: o.fig, opts: op, right: r, hint: o.hint, sig: 'rj' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, rjSay((o.story ? o.story + ' ' : '') + o.q), o.keep); };
const rjTF = (text, ok, why, diff = 3) => rjK({ ...Q.hTF({ text, ok, why }), say: rjSay(text + ' ถูกต้องหรือไม่') }, 'tf', text, diff);
const RJ_CMP = ['<', '>', '='];
const rjCmp = (kind, a, b, va, vb, diff, hint) => rjOpt(kind, { q: `เติมเครื่องหมาย &lt; &gt; หรือ = &emsp;<b>${a} ☐ ${b}</b>`, opts: RJ_CMP.map(s => s.replace('<', '&lt;').replace('>', '&gt;')), right: (Math.abs(va - vb) < 1e-12 ? '=' : va < vb ? '&lt;' : '&gt;'), hint, sig: a + '?' + b, diff, keep: 1 });

/* ---------- number line (svg 440 × 120): marks [{ v, t, col, up }] · points labelled above, numbers below ---------- */
function rjNL(lo, hi, marks = [], o = {}) { const W = o.W || 440, H = o.H || 120, x0 = 30, x1 = W - 30, y = o.y || 70, st = o.step || 1, X = v => x0 + (v - lo) * (x1 - x0) / (hi - lo);
  let s = `<path d="M${x0 - 14} ${y} H${x1 + 14}" stroke="#2B2550" stroke-width="2.6"/><path d="M${x1 + 14} ${y} l-9 -6 v12 z M${x0 - 14} ${y} l9 -6 v12 z" fill="#2B2550"/>`;
  for (let k = 0, v = lo; v <= hi + 1e-9; k++, v = lo + k * st) { const big = Math.abs(v - Math.round(v)) < 1e-9; s += `<path d="M${a4n(X(v))} ${y - (big ? 9 : 5)} V${y + (big ? 9 : 5)}" stroke="#2B2550" stroke-width="${big ? 2 : 1.2}"/>` + (big || o.all ? pgTx(X(v), y + 32, rjN(v), '#2B2550', 'tg-sv') : ''); }
  marks.forEach(m => { s += `<circle cx="${a4n(X(m.v))}" cy="${y}" r="7.5" fill="${m.col || PGC.c}" stroke="#fff" stroke-width="2.4"/>` + (m.t ? pgTx(X(m.v), y - 18, m.t, m.col || PGC.c, 'tg-sv') : ''); });
  return { X, y, W, H, s, svg: `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri rj-nl" aria-hidden="true">${s}</svg>` }; }

/* ---------- the number system as nested boxes: จำนวนจริง ⊃ ตรรกยะ (⊃ จำนวนเต็ม ⊃ จำนวนนับ) + อตรรกยะ · hl = key to colour · items [[key, text]] ---------- */
const RJ_SET = { real: [10, 10, 420, 250, 'จำนวนจริง', '#F2EEFB'], rat: [22, 40, 244, 210, 'จำนวนตรรกยะ', '#DCEBFA'], int: [34, 80, 172, 160, 'จำนวนเต็ม', '#D5F1E3'], nat: [46, 120, 104, 110, 'จำนวนนับ', '#FFF1C9'], irr: [278, 40, 140, 210, 'จำนวนอตรรกยะ', '#FCDDE7'] };
function rjVenn(o = {}) { const W = 430, H = 262; let s = '';
  ['real', 'rat', 'int', 'nat', 'irr'].forEach(k => { const [x, y, w, h, t, c] = RJ_SET[k], on = o.hl === k; s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}" stroke="${on ? PGC.c : '#7A70A0'}" stroke-width="${on ? 4 : 1.8}"/>` + pgTx(x + w / 2, y + 22, t, on ? PGC.c : '#3A2F6B', 'pg-lb'); });
  if (o.letters) Object.entries(o.letters).forEach(([k, t]) => { const [x, y, w, h] = RJ_SET[k], cx = k === 'rat' ? x + w - 34 : k === 'int' ? x + w - 32 : x + w / 2; s += `<circle cx="${cx}" cy="${y + h - 30}" r="16" fill="#fff" stroke="#2B2550" stroke-width="2"/>` + pgTx(cx, y + h - 23, t, '#2B2550', 'tg-sv'); });
  (o.items || []).forEach(([k, t], i) => { const [x, y, w, h] = RJ_SET[k], n = (o.items.filter(z => z[0] === k)).findIndex(z => z[1] === t); s += pgTx(x + (k === 'rat' ? w - 38 : k === 'int' ? w - 36 : w / 2), y + 52 + n * 26, t, '#2B2550', 'r4d-tx'); });
  return { s, W, H, svg: `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri rj-venn" aria-hidden="true">${s}</svg>` }; }
/* a square of side s units on a light grid with its area written inside (for √) */
const rjSqFig = (lab, area, o = {}) => { const W = 240, H = 236, a = o.px || 170, x = (W - a) / 2, y = 16;
  return `<svg viewBox="0 0 ${W} ${H}" class="tg-tri pg-tri" aria-hidden="true"><rect x="${x}" y="${y}" width="${a}" height="${a}" fill="#D6EAFA" stroke="#2F7BC0" stroke-width="3"/>${pgTx(W / 2, y + a / 2 + 9, area, '#2B2550', 'pg-ar')}${pgTx(W / 2, y + a + 30, lab, PGC.c, 'tg-sv')}</svg>`; };
const rjCubeFig = (lab, o = {}) => s9solid([[0, 0, 0, 4, 4, 4]], { labels: [[[0, 0, 4], [4, 0, 4], lab, 'down']], col: o.col || '#9FD0F0', W: 360, H: 250, pad: 50, extra: o.vol ? `<text x="180" y="30" text-anchor="middle" class="t6-sv s9-l">${o.vol}</text>` : '' });

/* =========================================================
   games ① … ⑯
   ========================================================= */
/* ① ทบทวนระบบจำนวน */
const rjG1 = () => { const a = rjR(2, 9), b = rjR(-9, -2), c = rjP([[1, 2], [3, 4], [2, 5], [7, 10]]), lo = -rjR(2, 5) - .5, hi = rjR(1, 4) + .4, nInt = Math.floor(hi) - Math.ceil(lo) + 1, d = rjP([[3, 4, .75], [2, 5, .4], [7, 8, .875], [9, 20, .45]]), x = rjP([-1.5, -2.5, .5, 1.5]), m = rjR(3, 8), n = rjR(m + 1, 12);
  const big = rjP([[[-2.5, '−2.5'], [-1.5, rjF(-3, 2)], [-2, '−2']], [[0.4, '0.4'], [0.5, rjF(1, 2)], [0.45, '0.45']], [[-0.3, '−0.3'], [-0.25, rjF(-1, 4)], [-0.5, '−0.5']]]), bigR = big.reduce((p, q) => q[0] > p[0] ? q : p);
  return [
    rjOpt('nat', { q: 'จำนวนใดเป็นจำนวนนับ', opts: [String(a), '0', '−' + a], right: String(a), hint: 'จำนวนนับคือ 1, 2, 3, … ไม่รวม 0 และจำนวนลบ', sig: a, diff: 1 }),
    rjOpt('neg', { q: 'จำนวนใดเป็นจำนวนเต็มลบ', opts: [rjN(b), rjN(-b), rjN(b / 2)], right: rjN(b), hint: 'จำนวนเต็มลบไม่มีทศนิยมหรือเศษส่วน และน้อยกว่า 0', sig: b, diff: 2 }),
    rjOpt('zero', { q: '0 เป็นจำนวนชนิดใด', opts: ['จำนวนเต็มที่ไม่เป็นบวกและไม่เป็นลบ', 'จำนวนนับ', 'จำนวนเต็มลบ'], right: 'จำนวนเต็มที่ไม่เป็นบวกและไม่เป็นลบ', hint: 'จำนวนนับเริ่มที่ 1', sig: 0, diff: 2 }),
    rjCmp('cmp', rjN(-m), rjN(-n), -m, -n, 3, 'บนเส้นจำนวน จำนวนที่อยู่ทางขวามากกว่า'),
    rjOpt('big', { q: 'จำนวนใดมากที่สุด', opts: big.map(z => z[1]), right: bigR[1], hint: 'เขียนทุกจำนวนเป็นทศนิยมก่อนแล้วเทียบ', sig: big.map(z => z[0]).join(), diff: 5 }),
    rjNum('dec', { q: `เขียน ${rjF(d[0], d[1])} ในรูปทศนิยม`, a: d[2], hint: 'นำตัวเศษหารด้วยตัวส่วน', sig: d.join(), diff: 3 }),
    rjNum('ints', { q: `จำนวนเต็มที่อยู่ระหว่าง ${rjN(lo)} กับ ${rjN(hi)} มีกี่จำนวน`, a: nInt, hint: `นับ ${Math.ceil(lo)}, ${Math.ceil(lo) + 1}, … ถึง ${Math.floor(hi)}`, sig: lo + ',' + hi, diff: 5 }),
    rjOpt('pt', { q: 'จากเส้นจำนวน จุด A แทนจำนวนใด', fig: rjNL(-3, 3, [{ v: x, t: 'A' }], { step: .5 }).svg, opts: [rjN(x), rjN(-x), rjN(x > 0 ? x + .5 : x - .5)], right: rjN(x), hint: 'แต่ละช่องเล็กยาวครึ่งหน่วย', sig: x, diff: 4 }),
    rjTF('จำนวนนับทุกจำนวนเป็นจำนวนเต็ม', true, 'จำนวนนับ 1, 2, 3, … เป็นจำนวนเต็มบวก', 3),
    rjTF('จำนวนเต็มทุกจำนวนเป็นจำนวนนับ', false, '0 และจำนวนเต็มลบเป็นจำนวนเต็มแต่ไม่ใช่จำนวนนับ', 4),
    rjOpt('ord', { q: 'ข้อใดเรียงจากน้อยไปมากได้ถูกต้อง', opts: [`−2, ${rjF(-1, 2)}, 0.3, 1`, `${rjF(-1, 2)}, −2, 0.3, 1`, `−2, 0.3, ${rjF(-1, 2)}, 1`], right: `−2, ${rjF(-1, 2)}, 0.3, 1`, hint: 'จำนวนลบที่ห่างจาก 0 มากกว่าจะน้อยกว่า', sig: 'ord', diff: 6 })
  ]; };

/* ② จำนวนตรรกยะ */
const RJ_REP = [[1, 3, '0.[3]'], [2, 3, '0.[6]'], [1, 6, '0.1[6]'], [5, 6, '0.8[3]'], [2, 9, '0.[2]'], [4, 11, '0.[36]'], [5, 11, '0.[45]'], [1, 12, '0.08[3]'], [7, 9, '0.[7]'], [2, 11, '0.[18]']];
/* a wrong place for the repeat dots: 0.[36] → 0.3[6] · 0.1[6] → 0.[16] · 0.[3] → 0.0[3] */
const rjRepAlt = t => /^0\.\[\d\]$/.test(t) ? t.replace('0.[', '0.0[') : /^0\.\[(\d)(\d+)\]$/.test(t) ? t.replace(/^0\.\[(\d)(\d+)\]$/, '0.$1[$2]') : t.replace(/^0\.(\d*)(\d)\[(\d+)\]$/, '0.$1[$2$3]');
const RJ_TERM = [[1, 4, '0.25'], [3, 8, '0.375'], [7, 20, '0.35'], [3, 5, '0.6'], [9, 25, '0.36'], [5, 16, '0.3125']];
const rjG2 = () => { const r = rjP(RJ_REP), r2 = rjP(RJ_REP.filter(z => z !== r)), t = rjP(RJ_TERM), w = rjR(2, 9), pos = rjR(15, 40), dg = rjP(['142857', '36', '285714', '45']), digit = dg[(pos - 1) % dg.length];
  const fx = rjP([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.65, '13/20'], [0.04, '1/25']]);
  return [
    rjOpt('wh', { q: `${w} เขียนในรูปเศษส่วนได้ตามข้อใด`, opts: [rjF(w, 1), rjF(1, w), rjF(w, 10)], right: rjF(w, 1), hint: 'จำนวนเต็มใด ๆ เขียนเป็นเศษส่วนที่มีตัวส่วนเป็น 1 ได้', sig: w, diff: 1 }),
    rjOpt('def', { q: 'ข้อใดเป็นความหมายของจำนวนตรรกยะ', opts: ['จำนวนที่เขียนในรูป a/b ได้ เมื่อ a, b เป็นจำนวนเต็ม และ b ≠ 0', 'จำนวนที่เป็นทศนิยมเท่านั้น', 'จำนวนที่มากกว่า 0'], right: 'จำนวนที่เขียนในรูป a/b ได้ เมื่อ a, b เป็นจำนวนเต็ม และ b ≠ 0', hint: 'ตรรกยะ มาจากคำว่า อัตราส่วน', sig: 'd', diff: 2 }),
    rjNum('t2f', { q: `เขียน ${fx[0]} ในรูปเศษส่วนอย่างต่ำ (กด / คั่นตัวเศษกับตัวส่วน)`, a: fx[1], hint: `${fx[0]} = ${Math.round(fx[0] * 1000)}/1000 แล้วทำเป็นเศษส่วนอย่างต่ำ`, sig: fx[0], diff: 3 }),
    rjOpt('which', { q: 'เศษส่วนใดเขียนเป็นทศนิยมซ้ำ', opts: [rjF(r[0], r[1]), rjF(t[0], t[1]), rjF(1, 2)], right: rjF(r[0], r[1]), hint: 'ตัวส่วน (อย่างต่ำ) มีตัวประกอบเฉพาะอื่นนอกจาก 2 และ 5 จะเป็นทศนิยมซ้ำ', sig: r.join() + t.join(), diff: 4 }),
    rjOpt('f2r', { q: `${rjF(r2[0], r2[1])} เขียนเป็นทศนิยมได้ตามข้อใด`, opts: [d1Rep(r2[2]), r2[2].replace(/[[\]]/g, ''), d1Rep(rjRepAlt(r2[2]))], right: d1Rep(r2[2]), hint: 'หารยาวจนเห็นเศษซ้ำ', sig: r2.join(), diff: 4 }),
    rjOpt('r2f', { q: `${d1Rep(r[2])} เขียนในรูปเศษส่วนได้ตามข้อใด`, opts: [rjF(r[0] / rjGcd(r[0], r[1]), r[1] / rjGcd(r[0], r[1])), rjF(+r[2].replace(/[[\]]/g, '').slice(2), 10 ** (r[2].replace(/[[\]]/g, '').length - 2)), rjF(+r[2].replace(/[[\]]/g, '').slice(2), 10 ** (r[2].replace(/[[\]]/g, '').length - 1))], right: rjF(r[0] / rjGcd(r[0], r[1]), r[1] / rjGcd(r[0], r[1])), hint: 'ทศนิยมซ้ำไม่จบ จึงไม่เท่ากับเศษส่วนที่ตัวส่วนเป็น 10, 100', sig: 'b' + r.join(), diff: 6 }),
    rjNum('digit', { q: `เลขโดดในตำแหน่งที่ ${pos} หลังจุดทศนิยมของ ${d1Rep('0.[' + dg + ']')} คือเลขใด`, a: +digit, hint: `ชุดที่ซ้ำมี ${dg.length} ตัว หารตำแหน่งด้วย ${dg.length} ดูเศษ`, sig: dg + pos, diff: 7 }),
    rjTF('ทศนิยมซ้ำทุกจำนวนเป็นจำนวนตรรกยะ', true, 'ทศนิยมซ้ำเขียนในรูปเศษส่วนได้เสมอ', 3),
    rjTF('ทศนิยมที่ไม่สิ้นสุดทุกจำนวนเป็นจำนวนตรรกยะ', false, 'ทศนิยมไม่สิ้นสุดที่ไม่ซ้ำ (เช่น 1.4142…) ไม่ใช่จำนวนตรรกยะ', 5),
    rjOpt('nine', { q: `${d1Rep('0.[9]')} เท่ากับข้อใด`, opts: ['1', '0.9', '0.99'], right: '1', hint: `ให้ x = ${d1Rep('0.[9]')} แล้ว 10x − x = 9`, sig: '9', diff: 8 }),
    rjOpt('mix', { q: `${d1Rep('0.1[6]')} เขียนในรูปเศษส่วนอย่างต่ำได้ตามข้อใด`, opts: [rjF(1, 6), rjF(16, 100), rjF(16, 99)], right: rjF(1, 6), hint: 'ให้ x = 0.1666… แล้ว 100x − 10x = 15', sig: '16', diff: 8 })
  ]; };

/* ③ จำนวนอตรรกยะ */
const RJ_NSQ = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 15, 17, 18, 20];
const rjG3 = () => { const q1 = rjP(RJ_NSQ), q2 = rjP([4, 9, 16, 25, 36, 49]), q3 = rjP(RJ_NSQ.filter(z => z !== q1)), lim = rjR(9, 20), irrCnt = lim - Math.floor(Math.sqrt(lim)), r = rjP(RJ_REP);
  return [
    rjOpt('irr', { q: 'จำนวนใดเป็นจำนวนอตรรกยะ', opts: [rjSq(q1), rjSq(q2), d1Rep(r[2])], right: rjSq(q1), hint: 'รากที่สองของจำนวนที่ไม่ใช่กำลังสองสมบูรณ์เป็นจำนวนอตรรกยะ', sig: q1 + ',' + q2, diff: 2 }),
    rjOpt('rat', { q: 'จำนวนใดเป็นจำนวนตรรกยะ', opts: [rjSq(q2), rjSq(q3), 'π'], right: rjSq(q2), hint: `${rjSq(q2)} = ${Math.sqrt(q2)}`, sig: 'r' + q2 + ',' + q3, diff: 2 }),
    rjOpt('decs', { q: 'ทศนิยมใดเป็นจำนวนอตรรกยะ', opts: ['0.1010010001…', d1Rep('0.[12]'), '0.125'], right: '0.1010010001…', hint: 'ดูว่ามีชุดตัวเลขซ้ำเดิมหรือไม่', sig: 'd', diff: 3 }),
    rjOpt('def', { q: 'ข้อใดเป็นลักษณะของจำนวนอตรรกยะ', opts: ['เป็นทศนิยมไม่รู้จบแบบไม่ซ้ำ', 'เป็นทศนิยมซ้ำ', 'เป็นทศนิยมรู้จบ'], right: 'เป็นทศนิยมไม่รู้จบแบบไม่ซ้ำ', hint: 'ทศนิยมรู้จบและทศนิยมซ้ำเขียนเป็นเศษส่วนได้', sig: 'def', diff: 2 }),
    rjTF('π = 22/7 พอดี', false, '22/7 เป็นค่าประมาณของ π เท่านั้น π เป็นจำนวนอตรรกยะ', 4),
    rjTF(`${rjSq(q1)} เป็นทศนิยมไม่รู้จบแบบไม่ซ้ำ`, true, `${q1} ไม่ใช่กำลังสองสมบูรณ์`, 3),
    rjNum('cnt', { q: `ในจำนวน √1, √2, √3, …, √${lim} มีจำนวนอตรรกยะกี่จำนวน`, a: irrCnt, hint: `ลบจำนวนที่เป็นกำลังสองสมบูรณ์ (1, 4, 9, …) ออกจาก ${lim}`, sig: lim, diff: 6 }),
    rjOpt('when', { q: '√n (n เป็นจำนวนนับ) เป็นจำนวนตรรกยะเมื่อใด', opts: ['เมื่อ n เป็นจำนวนกำลังสองสมบูรณ์', 'เมื่อ n เป็นจำนวนคู่', 'ทุกครั้ง'], right: 'เมื่อ n เป็นจำนวนกำลังสองสมบูรณ์', hint: 'เช่น √4 = 2 แต่ √8 ไม่ลงตัว', sig: 'w', diff: 4 }),
    rjOpt('mul', { q: `√${q1} × √${q1} มีค่าเท่าใด`, opts: [String(q1), rjSq(q1), String(q1 * q1)], right: String(q1), hint: `(√a)² = a`, sig: 'm' + q1, diff: 5 }),
    rjOpt('pi', { q: 'จำนวนใดเป็นจำนวนอตรรกยะ', opts: ['π', '3.14', rjF(22, 7)], right: 'π', hint: '3.14 และ 22/7 เป็นค่าประมาณของ π', sig: 'pi', diff: 5 })
  ]; };

/* ④ ระบบจำนวนจริง */
const rjG4 = () => { const n = rjR(-9, -2), q = rjP(RJ_NSQ), list = shuffle(['−3', '0.5', rjSq(q), '7', rjF(2, 3), 'π']), rat = list.filter(z => !/√|π/.test(z)).length;
  const place = rjP([[rjSq(q), 'irr'], ['−4', 'int'], ['6', 'nat'], [rjF(3, 5), 'rat'], ['π', 'irr'], [d1Rep('0.[3]'), 'rat']]), L = { nat: 'A', int: 'B', rat: 'C', irr: 'D' };
  return [
    rjOpt('cls', { q: `${rjN(n)} เป็นจำนวนประเภทใด`, opts: ['จำนวนเต็ม ตรรกยะ และจำนวนจริง', 'จำนวนนับ', 'จำนวนอตรรกยะ'], right: 'จำนวนเต็ม ตรรกยะ และจำนวนจริง', hint: 'จำนวนเต็มทุกจำนวนเป็นจำนวนตรรกยะ', sig: n, diff: 3 }),
    rjOpt('notR', { q: 'ข้อใดไม่เป็นจำนวนจริง', opts: ['√(−4)', '−√4', '0'], right: '√(−4)', hint: 'ไม่มีจำนวนจริงใดยกกำลังสองแล้วได้จำนวนลบ', sig: 'n', diff: 5 }),
    rjNum('cnt', { q: `ในจำนวน ${list.join(', ')} มีจำนวนตรรกยะกี่จำนวน`, a: rat, hint: 'จำนวนที่เขียนเป็นเศษส่วนได้', sig: list.join(), diff: 5 }),
    rjTF('จำนวนจริงประกอบด้วยจำนวนตรรกยะและจำนวนอตรรกยะ', true, 'ทุกจำนวนจริงเป็นตรรกยะหรืออตรรกยะอย่างใดอย่างหนึ่ง', 2),
    rjTF('จำนวนบางจำนวนเป็นทั้งจำนวนตรรกยะและจำนวนอตรรกยะ', false, 'จำนวนตรรกยะกับอตรรกยะไม่มีส่วนที่ซ้อนกัน', 4),
    rjOpt('venn', { q: `จากแผนภาพ ${place[0]} อยู่ในส่วนใด (เลือกส่วนที่เล็กที่สุดที่มีจำนวนนั้น)`, fig: rjVenn({ letters: L }).svg, opts: ['A', 'B', 'C', 'D'].map(x => 'ส่วน ' + x), right: 'ส่วน ' + L[place[1]], hint: 'ตรวจทีละชั้น: นับ → เต็ม → ตรรกยะ หรืออตรรกยะ', sig: place[0], diff: 6, max: 4, keep: 1 }),
    rjOpt('sub', { q: 'ข้อใดถูกต้อง', opts: ['จำนวนเต็มทุกจำนวนเป็นจำนวนตรรกยะ', 'จำนวนตรรกยะทุกจำนวนเป็นจำนวนเต็ม', 'จำนวนจริงทุกจำนวนเป็นจำนวนตรรกยะ'], right: 'จำนวนเต็มทุกจำนวนเป็นจำนวนตรรกยะ', hint: 'จำนวนเต็ม a = a/1', sig: 's', diff: 4 }),
    rjOpt('frac', { q: `${rjF(5, 8)} เป็นจำนวนประเภทใด`, opts: ['จำนวนตรรกยะ', 'จำนวนอตรรกยะ', 'จำนวนเต็ม'], right: 'จำนวนตรรกยะ', hint: 'เขียนในรูป a/b ได้', sig: 'f', diff: 2 }),
    rjOpt('dec', { q: '2.7182818284… (ทศนิยมไม่ซ้ำ) เป็นจำนวนประเภทใด', opts: ['จำนวนอตรรกยะ', 'จำนวนตรรกยะ', 'ไม่ใช่จำนวนจริง'], right: 'จำนวนอตรรกยะ', hint: 'ทศนิยมไม่รู้จบแบบไม่ซ้ำ', sig: 'e', diff: 4 }),
    rjOpt('nat', { q: 'จำนวนใดเป็นทั้งจำนวนเต็มและจำนวนตรรกยะ แต่ไม่เป็นจำนวนนับ', opts: ['−5', '5', '0.5'], right: '−5', hint: 'จำนวนเต็มที่ไม่ใช่ 1, 2, 3, …', sig: 'nn', diff: 6 })
  ]; };

/* ⑤ กำลังสองและรากที่สอง */
const rjG5 = () => { const a = rjR(4, 13), b = rjR(4, 12), c = rjR(5, 15), d = rjR(3, 9), e = rjR(6, 14), f = rjR(2, 12);
  return [
    rjNum('sq', { q: `(−${a})² มีค่าเท่าใด`, a: a * a, hint: `(−${a}) × (−${a}) ลบคูณลบได้บวก`, sig: a, diff: 1 }),
    rjNum('sqn', { q: `−${d}² มีค่าเท่าใด`, a: -d * d, hint: `ยกกำลังเฉพาะ ${d} แล้วจึงใส่เครื่องหมายลบ`, sig: d, diff: 4 }),
    rjOpt('roots', { q: `รากที่สองของ ${b * b} คือข้อใด`, opts: [`${b} และ −${b}`, String(b), `−${b}`], right: `${b} และ −${b}`, hint: `${b}² = ${b * b} และ (−${b})² = ${b * b}`, sig: b, diff: 2 }),
    rjOpt('val', { q: `√${c * c} มีค่าเท่าใด`, opts: [String(c), `${c} และ −${c}`, `−${c}`], right: String(c), hint: '√ หมายถึงรากที่สองที่เป็นบวก (ไม่เป็นลบ) เท่านั้น', sig: c, diff: 3 }),
    rjOpt('neg', { q: `−√${e * e} มีค่าเท่าใด`, opts: [`−${e}`, String(e), `${e} และ −${e}`], right: `−${e}`, hint: `√${e * e} = ${e} แล้วใส่เครื่องหมายลบ`, sig: e, diff: 4 }),
    rjTF('รากที่สองของ 0 คือ 0', true, '0² = 0 และมีรากเดียว', 3),
    rjTF('รากที่สองของ −16 คือ 4 และ −4', false, '4² และ (−4)² เป็นบวก ไม่มีจำนวนจริงยกกำลังสองได้ −16', 4),
    rjNum('neg2', { q: `ถ้า x² = ${f * f} และ x < 0 แล้ว x มีค่าเท่าใด`, a: -f, hint: 'x เป็นรากที่สองที่เป็นลบ', sig: f, diff: 5 }),
    rjOpt('back', { q: `(√${a + 7})² มีค่าเท่าใด`, opts: [String(a + 7), rjSq(a + 7), String((a + 7) ** 2)], right: String(a + 7), hint: 'ยกกำลังสองกับถอดรากที่สองหักล้างกัน', sig: 'b' + a, diff: 5 }),
    rjNum('absq', { q: `√((−${b})²) มีค่าเท่าใด`, a: b, hint: `(−${b})² = ${b * b} แล้ว √ ให้ค่าบวก`, sig: 'q' + b, diff: 7 })
  ]; };

/* ⑥ รากที่สองของจำนวนกำลังสองสมบูรณ์ */
const rjG6 = () => { const a = rjR(11, 20), fr = rjP([[4, 9], [9, 16], [16, 25], [25, 36], [49, 64], [36, 121]]), dc = rjP([[0.09, 0.3], [0.49, 0.7], [1.44, 1.2], [0.0025, 0.05], [2.25, 1.5], [0.16, 0.4]]), big = rjP([[676, 26], [576, 24], [784, 28], [1225, 35], [1024, 32]]);
  const ex = rjP([[[2, 2], [3, 2]], [[2, 4], [5, 2]], [[3, 2], [5, 2]], [[2, 2], [7, 2]]]), exV = Math.sqrt(ex.reduce((t, [b, e]) => t * b ** e, 1)), per = rjP([144, 169, 196, 225, 256, 289]), np = [per + 6, per - 4].map(String);
  return [
    rjOpt('perf', { q: 'จำนวนใดเป็นจำนวนกำลังสองสมบูรณ์', opts: [String(per), ...np], right: String(per), hint: 'เป็นกำลังสองของจำนวนเต็ม', sig: per, diff: 2 }),
    rjNum('int', { q: `√${(a * a).toLocaleString('en-US')} มีค่าเท่าใด`, a, hint: 'ใช้ตารางกำลังสอง 11² ถึง 20²', sig: a, diff: 2 }),
    rjNum('frac', { q: `√(${fr[0]}/${fr[1]}) มีค่าเท่าใด (ตอบเป็นเศษส่วน)`, a: `${Math.sqrt(fr[0])}/${Math.sqrt(fr[1])}`, hint: 'หารากที่สองของตัวเศษและตัวส่วนแยกกัน', sig: fr.join(), diff: 4 }),
    rjNum('dec', { q: `√${dc[0]} มีค่าเท่าใด`, a: dc[1], hint: `${dc[1]} × ${dc[1]} = ?  นับตำแหน่งทศนิยมให้ครบ`, sig: dc[0], diff: 5 }),
    rjOpt('decR', { q: `รากที่สองของ ${dc[0]} คือข้อใด`, opts: [`${dc[1]} และ −${dc[1]}`, `${dc[0] / 2} และ −${dc[0] / 2}`, `${dc[1] / 10} และ −${dc[1] / 10}`], right: `${dc[1]} และ −${dc[1]}`, hint: 'ยกกำลังสองตัวเลือกแล้วตรวจ', sig: 'r' + dc[0], diff: 5 }),
    rjNum('exp', { q: `√(${ex.map(([b, e]) => `${b}${e === 2 ? '²' : '⁴'}`).join(' × ')}) มีค่าเท่าใด`, a: exV, hint: 'ลดเลขชี้กำลังลงครึ่งหนึ่งแล้วคูณกัน', sig: JSON.stringify(ex), diff: 6 }),
    rjNum('fact', { q: `√${big[0].toLocaleString('en-US')} มีค่าเท่าใด (แยกตัวประกอบช่วย)`, a: big[1], hint: 'แยกตัวประกอบเป็นคู่ ๆ แล้วหยิบมาคู่ละตัว', sig: big[0], diff: 7 }),
    rjNum('eq', { q: `x² = ${dc[0]} และ x > 0 หาค่า x`, a: dc[1], hint: 'x คือรากที่สองที่เป็นบวก', sig: 'e' + dc[0], diff: 6 }),
    rjNum('eq2', { q: `x² − 36 = ${a * a - 36} หาค่า x ที่เป็นบวก`, a, hint: 'ย้าย 36 ไปบวกก่อน', sig: 'n' + a, diff: 7 }),
    rjTF(`√${a * a + 1} เป็นจำนวนเต็ม`, false, `${a * a + 1} ไม่ใช่กำลังสองสมบูรณ์ (${a}² = ${a * a})`, 4)
  ]; };

/* ⑦ ประมาณค่ารากที่สอง */
const rjG7 = () => { const n = rjP(RJ_NSQ.concat([30, 40, 50, 60, 70, 80, 90])), lo = Math.floor(Math.sqrt(n)), m = rjP([30, 40, 50, 55, 70, 85, 110]), mlo = Math.floor(Math.sqrt(m)), near = (m - mlo * mlo) <= ((mlo + 1) ** 2 - m) ? mlo : mlo + 1;
  const k = rjP([7, 10, 13, 20, 28, 45]), kv = Math.sqrt(k), apx = Math.round(kv * 10) / 10, big = rjP([40, 60, 90, 120, 150]), t = rjP([20, 30, 45, 60]), tlo = Math.floor(Math.sqrt(t)), half = tlo + .5;
  return [
    rjOpt('btw', { q: `√${n} อยู่ระหว่างจำนวนเต็มคู่ใด`, opts: [`${lo} กับ ${lo + 1}`, `${lo - 1} กับ ${lo}`, `${lo + 1} กับ ${lo + 2}`], right: `${lo} กับ ${lo + 1}`, hint: `${lo}² = ${lo * lo} และ ${lo + 1}² = ${(lo + 1) ** 2}`, sig: n, diff: 2 }),
    rjOpt('near', { q: `√${m} ใกล้จำนวนเต็มใดที่สุด`, opts: [String(near), String(near === mlo ? mlo + 1 : mlo), String(near + 2)], right: String(near), hint: `${m} ใกล้ ${mlo * mlo} หรือ ${(mlo + 1) ** 2} มากกว่ากัน`, sig: m, diff: 4 }),
    rjOpt('nl', { q: `จากเส้นจำนวน จุดใดแทน √${k}`, fig: rjNL(0, 7, [{ v: kv, t: 'A', col: PGC.c }, { v: kv > 5 ? kv - 2.4 : kv + 1.3, t: 'B', col: PGC.a }, { v: kv > 5 ? kv - 1.2 : Math.max(.3, kv - 1.1), t: 'C', col: PGC.b }]).svg, opts: ['A', 'B', 'C'], keep: 1, right: 'A', hint: `√${k} อยู่ระหว่าง ${Math.floor(kv)} กับ ${Math.floor(kv) + 1}`, sig: k, diff: 3 }),
    rjOpt('apx', { q: `√${k} มีค่าประมาณเท่าใด (ทศนิยม 1 ตำแหน่ง)`, opts: [String(apx), String(Math.round((apx + .4) * 10) / 10), String(Math.round(k / 2 * 10) / 10)], right: String(apx), hint: `ลองยกกำลังสองตัวเลือก เทียบกับ ${k}`, sig: 'a' + k, diff: 6 }),
    rjNum('fl', { q: `จำนวนเต็มที่มากที่สุดที่น้อยกว่า √${big} คือจำนวนใด`, a: Math.floor(Math.sqrt(big)), hint: `หาจำนวนที่ยกกำลังสองแล้วไม่เกิน ${big}`, sig: big, diff: 5 }),
    rjNum('cnt', { q: `จำนวนนับที่น้อยกว่า √${big} มีกี่จำนวน`, a: Math.floor(Math.sqrt(big)) - (Number.isInteger(Math.sqrt(big)) ? 1 : 0), hint: `นับ 1, 2, 3, … ที่ยกกำลังสองแล้วน้อยกว่า ${big}`, sig: 'c' + big, diff: 6 }),
    rjTF(`√${t} > ${half}`, half * half < t, `${half}² = ${half * half} ${half * half < t ? 'น้อยกว่า' : 'มากกว่า'} ${t}`, 6),
    rjTF('√50 อยู่ระหว่าง 7 กับ 8', true, '7² = 49 และ 8² = 64', 3),
    rjOpt('neg', { q: `−√${n} อยู่ระหว่างจำนวนเต็มคู่ใด`, opts: [`−${lo + 1} กับ −${lo}`, `${lo} กับ ${lo + 1}`, `−${lo} กับ −${lo - 1}`], right: `−${lo + 1} กับ −${lo}`, hint: `√${n} อยู่ระหว่าง ${lo} กับ ${lo + 1} แล้วกลับเครื่องหมาย`, sig: 'n' + n, diff: 7 })
  ]; };

/* ⑧ เปรียบเทียบและเรียงลำดับ */
const rjG8 = () => { const n = rjP([45, 50, 60, 80, 99, 110]), k = Math.round(Math.sqrt(n)), p = rjP([[3, 5, 5, 3], [2, 7, 3, 3], [4, 2, 2, 5], [5, 2, 3, 5]]) /* a√b vs c√d */, A2 = p[0] ** 2 * p[1], B2 = p[2] ** 2 * p[3];
  const lo = rjP([5, 8, 10, 15]), hi = rjP([40, 50, 60, 70]), cnt = Math.floor(Math.sqrt(hi - 1e-9)) - Math.ceil(Math.sqrt(lo + 1e-9)) + 1, m = rjP([18, 20, 24, 30]), mk = Math.floor(Math.sqrt(m));
  const sets = rjP([[['3', 3], ['√10', Math.sqrt(10)], ['π', Math.PI]], [['√5', Math.sqrt(5)], ['2.2', 2.2], [rjF(9, 4), 2.25]], [['2√3', Math.sqrt(12)], ['3.5', 3.5], ['√11', Math.sqrt(11)]]]), asc = [...sets].sort((a, b) => a[1] - b[1]).map(z => z[0]);
  const mx = rjP([[['√50', Math.sqrt(50)], ['7.2', 7.2], ['2√13', Math.sqrt(52)]], [['3√3', Math.sqrt(27)], ['5.1', 5.1], ['√26', Math.sqrt(26)]], [['4√2', Math.sqrt(32)], ['5.7', 5.7], ['√33', Math.sqrt(33)]]]), mxR = mx.reduce((a, b) => b[1] > a[1] ? b : a)[0];
  return [
    rjCmp('cmpI', `√${n}`, String(k), Math.sqrt(n), k, 2, `${k}² = ${k * k} เทียบกับ ${n}`),
    rjCmp('cmpN', `−√${m}`, `−${mk}`, -Math.sqrt(m), -mk, 6, `√${m} มากกว่า ${mk} ดังนั้นเมื่อเป็นลบจะกลับกัน`),
    rjOpt('ab', { q: `${p[0]}√${p[1]} กับ ${p[2]}√${p[3]} จำนวนใดมากกว่า`, opts: [A2 > B2 ? `${p[0]}√${p[1]}` : `${p[2]}√${p[3]}`, A2 > B2 ? `${p[2]}√${p[3]}` : `${p[0]}√${p[1]}`, 'เท่ากัน'], right: A2 > B2 ? `${p[0]}√${p[1]}` : `${p[2]}√${p[3]}`, hint: `ยกกำลังสอง: (${p[0]}√${p[1]})² = ${A2} และ (${p[2]}√${p[3]})² = ${B2}`, sig: p.join(), diff: 6 }),
    rjOpt('asc', { q: 'ข้อใดเรียงจากน้อยไปมากได้ถูกต้อง', opts: [asc.join(', '), [asc[1], asc[0], asc[2]].join(', '), [asc[0], asc[2], asc[1]].join(', ')], right: asc.join(', '), hint: 'เปลี่ยนเป็นทศนิยมโดยประมาณ หรือยกกำลังสองทุกจำนวน', sig: asc.join(), diff: 5 }),
    rjOpt('max', { q: 'จำนวนใดมากที่สุด', opts: mx.map(z => z[0]), right: mxR, hint: 'ยกกำลังสองทุกจำนวนแล้วเทียบ', sig: mx.map(z => z[0]).join(), diff: 7 }),
    rjNum('cnt', { q: `จำนวนเต็มที่อยู่ระหว่าง √${lo} กับ √${hi} มีกี่จำนวน`, a: cnt, hint: `√${lo} ≈ ${(Math.round(Math.sqrt(lo) * 10) / 10)} และ √${hi} ≈ ${(Math.round(Math.sqrt(hi) * 10) / 10)}`, sig: lo + ',' + hi, diff: 6 }),
    rjCmp('cmpS', `√${n}`, `√${n + 3}`, Math.sqrt(n), Math.sqrt(n + 3), 1, 'จำนวนใต้เครื่องหมาย √ มากกว่า ค่าก็มากกว่า'),
    rjTF('3√2 > 2√3', true, '(3√2)² = 18 และ (2√3)² = 12', 5),
    rjTF('√2 + √3 = √5', false, '√2 + √3 ≈ 1.41 + 1.73 = 3.14 แต่ √5 ≈ 2.24', 7)
  ]; };

/* ⑨ การคูณ หาร และกรณฑ์อย่างง่าย */
const RJ_SIMP = [8, 12, 18, 20, 24, 27, 28, 32, 45, 48, 50, 54, 63, 72, 75, 80, 98, 200];
const rjG9 = () => { const s = rjP(RJ_SIMP), s2 = rjP(RJ_SIMP.filter(z => z !== s)), { k, m } = rjSimp(s), mp = rjP([[3, 12, 6], [2, 8, 4], [5, 20, 10], [2, 18, 6], [3, 27, 9], [6, 24, 12]]), dv = rjP([[50, 2, 5], [48, 3, 4], [72, 2, 6], [45, 5, 3], [98, 2, 7]]);
  const ab = rjP([[2, 3, 3, 2], [3, 5, 2, 2], [4, 2, 5, 3], [2, 7, 3, 7]]), abR = ab[0] * ab[2] + (ab[1] === ab[3] ? '' : '√' + ab[1] * ab[3]), abR2 = ab[1] === ab[3] ? String(ab[0] * ab[2] * ab[1]) : abR, back = rjP([[3, 5], [2, 7], [4, 3], [5, 2]]);
  const so = (n => { const z = rjSimp(n); return [rjSimpT(n), `${z.m}√${z.k}`, `${z.k * 2}√${z.m}`, `√${n / 2}`]; })(s);
  return [
    rjNum('mul', { q: `√${mp[0]} × √${mp[1]} มีค่าเท่าใด`, a: mp[2], hint: `√a × √b = √(a × b) = √${mp[0] * mp[1]}`, sig: mp.join(), diff: 2 }),
    rjNum('div', { q: `√${dv[0]} ÷ √${dv[1]} มีค่าเท่าใด`, a: dv[2], hint: `√a ÷ √b = √(a ÷ b) = √${dv[0] / dv[1]}`, sig: dv.join(), diff: 3 }),
    rjOpt('simp', { q: `√${s} เขียนในรูปอย่างง่ายได้ตามข้อใด`, opts: so, right: so[0], hint: `หาจำนวนกำลังสองสมบูรณ์ที่ใหญ่ที่สุดที่หาร ${s} ลงตัว`, sig: s, diff: 4 }),
    rjOpt('simp2', { q: `√${s2} เขียนในรูปอย่างง่ายได้ตามข้อใด`, opts: (n => { const z = rjSimp(n); return [rjSimpT(n), `${z.m}√${z.k}`, `${z.k + 1}√${z.m}`]; })(s2), right: rjSimpT(s2), hint: `${s2} = ${rjSimp(s2).k ** 2} × ${rjSimp(s2).m}`, sig: s2, diff: 5 }),
    rjOpt('ab', { q: `${ab[0]}√${ab[1]} × ${ab[2]}√${ab[3]} มีค่าเท่าใด`, opts: [abR2, `${ab[0] + ab[2]}√${ab[1] * ab[3]}`, `${ab[0] * ab[2]}√${ab[1] + ab[3]}`], right: abR2, hint: 'คูณตัวเลขนอกกรณฑ์ด้วยกัน และคูณจำนวนในกรณฑ์ด้วยกัน', sig: ab.join(), diff: 6 }),
    rjOpt('back', { q: `${back[0]}√${back[1]} เขียนในรูป √a ได้ตามข้อใด`, opts: [`√${back[0] ** 2 * back[1]}`, `√${back[0] * back[1]}`, `√${back[0] + back[1]}`], right: `√${back[0] ** 2 * back[1]}`, hint: `นำ ${back[0]} เข้าไปในกรณฑ์เป็น ${back[0]}²`, sig: back.join(), diff: 5 }),
    rjTF('√(a × b) = √a × √b เมื่อ a, b ไม่เป็นลบ', true, 'เป็นสมบัติของกรณฑ์', 2),
    rjTF(`√${k * k * m} = ${k * k}√${m}`, false, `${k * k * m} = ${k}² × ${m} จึงได้ ${k}√${m}`, 4),
    rjNum('mul2', { q: `√${s} × √${s} มีค่าเท่าใด`, a: s, hint: '(√a)² = a', sig: 's' + s, diff: 3 }),
    rjOpt('frac', { q: `√${dv[0]} ÷ √${dv[1] * 4} เท่ากับข้อใด`, opts: [rjF(dv[2], 2), String(dv[2] * 2), rjF(dv[2], 4)], right: rjF(dv[2], 2), hint: `√${dv[0]} ÷ √${dv[1] * 4} = √(${dv[0]}/${dv[1] * 4})`, sig: 'f' + dv.join(), diff: 7 })
  ]; };

/* ⑩ โจทย์ผสมเกี่ยวกับรากที่สอง */
const rjG10 = () => { const a = rjR(2, 6), b = rjR(2, 7), r = rjP([2, 3, 5, 7]), pr = rjP([[12, 27, 3, 5], [8, 18, 2, 5], [20, 45, 5, 5], [50, 8, 2, 7], [48, 12, 3, 6]]) /* √x + √y = c√r */, mi = rjP([[3, 2, 8, 1], [5, 3, 12, 3], [4, 5, 20, 2], [6, 2, 18, 3]]) /* a√r − √y = c√r */;
  const dist = rjP([[3, 2], [2, 5], [5, 3]]), sq = rjP([[2, 3], [3, 2], [1, 5]]) /* (a + √b)² */;
  return [
    rjOpt('add', { q: `${a}√${r} + ${b}√${r} มีค่าเท่าใด`, opts: [`${a + b}√${r}`, `${a + b}√${2 * r}`, `${a * b}√${r}`], right: `${a + b}√${r}`, hint: 'เหมือนรวมพจน์ที่คล้ายกัน: a√r + b√r = (a + b)√r', sig: a + ',' + b + ',' + r, diff: 2 }),
    rjOpt('sub', { q: `${a + b}√${r} − ${a}√${r} มีค่าเท่าใด`, opts: [`${b}√${r}`, String(b), `${b}√0`], right: `${b}√${r}`, hint: 'ลบเฉพาะตัวเลขหน้ากรณฑ์', sig: 's' + a + ',' + b + r, diff: 3 }),
    rjOpt('mixA', { q: `√${pr[0]} + √${pr[1]} มีค่าเท่าใด`, opts: [`${pr[3]}√${pr[2]}`, `√${pr[0] + pr[1]}`, `${pr[3]}√${pr[2] * 2}`], right: `${pr[3]}√${pr[2]}`, hint: 'ทำแต่ละพจน์ให้อยู่ในรูปอย่างง่ายก่อน แล้วรวม', sig: pr.join(), diff: 6 }),
    rjOpt('mixS', { q: `${mi[0]}√${mi[1]} − √${mi[2]} มีค่าเท่าใด`, opts: [mi[3] === 1 ? `√${mi[1]}` : `${mi[3]}√${mi[1]}`, `${mi[0] - 1}√${mi[1]}`, `√${mi[0] ** 2 * mi[1] - mi[2]}`], right: mi[3] === 1 ? `√${mi[1]}` : `${mi[3]}√${mi[1]}`, hint: `√${mi[2]} = ${rjSimpT(mi[2])}`, sig: mi.join(), diff: 7 }),
    rjOpt('dist', { q: `√${dist[0]}(${dist[1]} + √${dist[0]}) มีค่าเท่าใด`, opts: [`${dist[1]}√${dist[0]} + ${dist[0]}`, `${dist[1]}√${dist[0]} + √${dist[0]}`, `${dist[1] + dist[0]}√${dist[0]}`], right: `${dist[1]}√${dist[0]} + ${dist[0]}`, hint: `แจกแจง: √${dist[0]} × √${dist[0]} = ${dist[0]}`, sig: dist.join(), diff: 7 }),
    rjTF(`${a}√${r} + ${b}√${r + 1} = ${a + b}√${2 * r + 1}`, false, 'รวมกันได้เฉพาะเมื่อจำนวนในกรณฑ์เหมือนกัน', 4),
    rjNum('val', { q: `${a}√${r * r} + ${b} มีค่าเท่าใด`, a: a * r + b, hint: `√${r * r} = ${r}`, sig: 'v' + a + b + r, diff: 3 }),
    rjOpt('sq', { q: `(${sq[0]} + √${sq[1]})² มีค่าเท่าใด`, opts: [`${sq[0] ** 2 + sq[1]} + ${2 * sq[0]}√${sq[1]}`, `${sq[0] ** 2 + sq[1]}`, `${sq[0] ** 2} + √${sq[1]}`], right: `${sq[0] ** 2 + sq[1]} + ${2 * sq[0]}√${sq[1]}`, hint: '(a + b)² = a² + 2ab + b²', sig: sq.join(), diff: 8 }),
    rjOpt('like', { q: 'คู่ใดรวมกันเป็นพจน์เดียวได้', opts: ['√8 กับ √18', '√2 กับ √3', '√5 กับ √10'], right: '√8 กับ √18', hint: 'ทำให้อยู่ในรูปอย่างง่ายก่อน ดูว่าจำนวนในกรณฑ์เหมือนกันไหม', sig: 'l', diff: 5 })
  ]; };

/* ⑪ กำลังสามและรากที่สาม */
const rjG11 = () => { const a = rjR(2, 6), b = rjR(2, 5), c = rjR(3, 9), d = rjR(2, 10), e = rjR(2, 7);
  return [
    rjNum('cube', { q: `${a}³ มีค่าเท่าใด`, a: a ** 3, hint: `${a} × ${a} × ${a}`, sig: a, diff: 1 }),
    rjNum('cubeN', { q: `(−${b})³ มีค่าเท่าใด`, a: -(b ** 3), hint: 'ลบคูณกัน 3 ตัว ได้ลบ', sig: b, diff: 2 }),
    rjOpt('root', { q: `รากที่สามของ ${c ** 3} คือข้อใด`, opts: [String(c), `${c} และ −${c}`, String(Number.isInteger(Math.sqrt(c ** 3)) ? Math.sqrt(c ** 3) : c * 3)], right: String(c), hint: 'รากที่สามของจำนวนจริงมีเพียงค่าเดียว', sig: c, diff: 3 }),
    rjOpt('rootN', { q: `รากที่สามของ −${d ** 3} คือข้อใด`, opts: [`−${d}`, String(d), 'ไม่มี'], right: `−${d}`, hint: `(−${d})³ = −${d ** 3}`, sig: d, diff: 4 }),
    rjTF('จำนวนลบมีรากที่สามที่เป็นจำนวนจริง', true, 'เช่น (−2)³ = −8 รากที่สามของ −8 คือ −2', 3),
    rjTF('รากที่สามของ 8 คือ 2 และ −2', false, '(−2)³ = −8 ไม่ใช่ 8 รากที่สามของ 8 จึงมีค่าเดียวคือ 2', 4),
    rjOpt('diff', { q: 'ข้อใดถูกต้อง', opts: ['รากที่สามของจำนวนจริงมีค่าเดียวเสมอ', 'รากที่สามของจำนวนบวกมี 2 ค่า', 'จำนวนลบไม่มีรากที่สาม'], right: 'รากที่สามของจำนวนจริงมีค่าเดียวเสมอ', hint: 'ต่างจากรากที่สองที่มีทั้งบวกและลบ', sig: 'df', diff: 5 }),
    rjOpt('back', { q: `(∛${e + 3})³ มีค่าเท่าใด`, opts: [String(e + 3), `∛${e + 3}`, String((e + 3) ** 3)], right: String(e + 3), hint: 'ยกกำลังสามกับถอดรากที่สามหักล้างกัน', sig: 'b' + e, diff: 4 }),
    rjNum('sym', { q: `${rjCb(-(e ** 3))} มีค่าเท่าใด`, a: -e, hint: `(−${e})³ = −${e ** 3}`, sig: 'n' + e, diff: 5 }),
    rjOpt('sq3', { q: `รากที่สองของ 64 กับรากที่สามของ 64 ต่างกันอย่างไร`, opts: ['รากที่สอง: 8 และ −8 · รากที่สาม: 4', 'เท่ากันคือ 8', 'รากที่สอง: 8 · รากที่สาม: 4 และ −4'], right: 'รากที่สอง: 8 และ −8 · รากที่สาม: 4', hint: '8² = 64 และ 4³ = 64', sig: '64', diff: 6 })
  ]; };

/* ⑫ รากที่สามของจำนวนกำลังสามสมบูรณ์ */
const rjG12 = () => { const a = rjR(6, 12), b = rjR(3, 10), fr = rjP([[8, 27], [27, 64], [1, 125], [64, 125], [8, 125], [27, 1000]]), dc = rjP([[0.064, 0.4], [0.008, 0.2], [0.125, 0.5], [0.343, 0.7], [0.001, 0.1]]), big = rjP([[1728, 12], [2744, 14], [3375, 15], [4096, 16], [8000, 20]]);
  const ex = rjP([[2, 5], [2, 3], [3, 5], [2, 7]]), eq = rjP([-8000, -1000, -27000, 729000]), per = rjP([216, 343, 512, 729, 1000]);
  return [
    rjOpt('perf', { q: 'จำนวนใดเป็นจำนวนกำลังสามสมบูรณ์', opts: [String(per), String(per + 8), String(per * 2)], right: String(per), hint: 'เป็นกำลังสามของจำนวนเต็ม', sig: per, diff: 2 }),
    rjNum('int', { q: `${rjCb(a ** 3)} มีค่าเท่าใด`, a, hint: 'ใช้ตารางกำลังสาม', sig: a, diff: 2 }),
    rjNum('neg', { q: `${rjCb(-(b ** 3))} มีค่าเท่าใด`, a: -b, hint: 'รากที่สามของจำนวนลบเป็นจำนวนลบ', sig: b, diff: 3 }),
    rjNum('frac', { q: `∛(${fr[0]}/${fr[1]}) มีค่าเท่าใด (ตอบเป็นเศษส่วน)`, a: `${Math.round(Math.cbrt(fr[0]))}/${Math.round(Math.cbrt(fr[1]))}`, hint: 'หารากที่สามของตัวเศษและตัวส่วนแยกกัน', sig: fr.join(), diff: 4 }),
    rjNum('dec', { q: `∛${dc[0]} มีค่าเท่าใด`, a: dc[1], hint: 'ทศนิยม 3 ตำแหน่ง ถอดรากที่สามได้ทศนิยม 1 ตำแหน่ง', sig: dc[0], diff: 5 }),
    rjNum('exp', { q: `∛(${ex[0]}³ × ${ex[1]}³) มีค่าเท่าใด`, a: ex[0] * ex[1], hint: 'ลดเลขชี้กำลัง 3 ลงเป็น 1', sig: ex.join(), diff: 5 }),
    rjNum('fact', { q: `∛${big[0].toLocaleString('en-US')} มีค่าเท่าใด (แยกตัวประกอบช่วย)`, a: big[1], hint: 'แยกตัวประกอบเป็นกลุ่มละ 3 ตัวที่เหมือนกัน', sig: big[0], diff: 7 }),
    rjNum('eq', { q: `x³ = ${eq.toLocaleString('en-US').replace('-', '−')} หาค่า x`, a: Math.round(Math.cbrt(eq)), hint: 'x คือรากที่สามของจำนวนนั้น', sig: eq, diff: 6 }),
    rjNum('neg2', { q: `${rjCb(-dc[0])} มีค่าเท่าใด`, a: -dc[1], hint: 'รากที่สามของจำนวนลบเป็นลบ', sig: 'n' + dc[0], diff: 6 }),
    rjTF(`∛${(a ** 3).toLocaleString('en-US')} = ${a * 3}`, false, `${a}³ = ${a ** 3} จึงได้ ${a} ไม่ใช่ ${a * 3}`, 4)
  ]; };

/* ⑬ ประมาณค่ารากที่สาม */
const rjG13 = () => { const n = rjP([10, 20, 30, 40, 50, 70, 100, 150, 200, 300, 500]), lo = Math.floor(Math.cbrt(n) + 1e-9), m = rjP([10, 20, 50, 100, 200, 400]), ml = Math.floor(Math.cbrt(m) + 1e-9), near = (m - ml ** 3) <= ((ml + 1) ** 3 - m) ? ml : ml + 1;
  const k = rjP([10, 20, 30, 50, 100]), kv = Math.cbrt(k), ng = rjP([10, 30, 50, 100]), nl = Math.floor(Math.cbrt(ng)), big = rjP([100, 200, 300, 600, 900]);
  return [
    rjOpt('btw', { q: `∛${n} อยู่ระหว่างจำนวนเต็มคู่ใด`, opts: [`${lo} กับ ${lo + 1}`, `${lo - 1} กับ ${lo}`, `${lo + 1} กับ ${lo + 2}`], right: `${lo} กับ ${lo + 1}`, hint: `${lo}³ = ${lo ** 3} และ ${lo + 1}³ = ${(lo + 1) ** 3}`, sig: n, diff: 2 }),
    rjOpt('near', { q: `∛${m} ใกล้จำนวนเต็มใดที่สุด`, opts: [String(near), String(near === ml ? ml + 1 : ml), String(near + 2)], right: String(near), hint: `${m} ใกล้ ${ml ** 3} หรือ ${(ml + 1) ** 3} มากกว่ากัน`, sig: m, diff: 4 }),
    rjOpt('nl', { q: `จากเส้นจำนวน จุดใดแทน ∛${k}`, fig: rjNL(0, 6, [{ v: kv, t: 'A', col: PGC.c }, { v: Math.min(5.8, kv + 1.5), t: 'B', col: PGC.a }, { v: Math.max(.4, kv - 1.5), t: 'C', col: PGC.b }]).svg, opts: ['A', 'B', 'C'], keep: 1, right: 'A', hint: `∛${k} อยู่ระหว่าง ${Math.floor(kv)} กับ ${Math.floor(kv) + 1}`, sig: k, diff: 4 }),
    rjOpt('neg', { q: `∛(−${ng}) อยู่ระหว่างจำนวนเต็มคู่ใด`, opts: [`−${nl + 1} กับ −${nl}`, `${nl} กับ ${nl + 1}`, `−${nl} กับ −${nl - 1}`], right: `−${nl + 1} กับ −${nl}`, hint: `∛${ng} อยู่ระหว่าง ${nl} กับ ${nl + 1} แล้วกลับเครื่องหมาย`, sig: 'n' + ng, diff: 6 }),
    rjNum('fl', { q: `จำนวนเต็มที่มากที่สุดที่น้อยกว่า ∛${big} คือจำนวนใด`, a: Math.floor(Math.cbrt(big)), hint: `หาจำนวนที่ยกกำลังสามแล้วไม่เกิน ${big}`, sig: big, diff: 5 }),
    rjCmp('cmp', `∛${big}`, String(Math.floor(Math.cbrt(big)) + 1), Math.cbrt(big), Math.floor(Math.cbrt(big)) + 1, 5, 'ยกกำลังสามทั้งสองข้างแล้วเทียบ'),
    rjTF('∛30 อยู่ระหว่าง 3 กับ 4', true, '3³ = 27 และ 4³ = 64', 3),
    rjTF('∛100 มากกว่า 5', false, '5³ = 125 ซึ่งมากกว่า 100', 5),
    rjOpt('sq3', { q: 'จำนวนใดมากที่สุด', opts: ['√50', '∛50', '∛(−50)'], right: '√50', hint: '√50 ≈ 7.1 · ∛50 ≈ 3.7 · ∛(−50) เป็นลบ', sig: 'm', diff: 6 })
  ]; };

/* ⑭ ประยุกต์รากที่สอง */
const rjG14 = () => { const a = rjR(5, 15), b = rjP([18, 32, 50, 72, 8, 20]), r = rjP([[72, 2, 6], [98, 2, 7], [48, 3, 4], [75, 3, 5]]) /* area, ratio, width */, f = rjR(20, 45), t = rjP([[0.25, 0.5], [0.36, 0.6], [1.44, 1.2], [2.25, 1.5]]), dg = rjR(2, 6);
  return [
    rjNum('side', { q: 'รูปสี่เหลี่ยมจัตุรัสมีพื้นที่ดังรูป ยาวด้านละกี่เซนติเมตร', fig: rjSqFig('ด้าน = ?', `${a * a} ตร.ซม.`), a, unit: 'ซม.', hint: 'ด้าน = √พื้นที่', sig: a, diff: 1 }),
    rjOpt('sideR', { q: `รูปสี่เหลี่ยมจัตุรัสมีพื้นที่ ${b} ตารางเซนติเมตร ยาวด้านละเท่าใด`, opts: [`${rjSimpT(b)} ซม.`, `${b / 2} ซม.`, `${b / 4} ซม.`], right: `${rjSimpT(b)} ซม.`, hint: `ด้าน = √${b} แล้วทำให้อยู่ในรูปอย่างง่าย`, sig: b, diff: 4 }),
    rjNum('rect', { q: `สี่เหลี่ยมผืนผ้ามีพื้นที่ ${r[0]} ตารางเซนติเมตร ยาวเป็น ${r[1]} เท่าของกว้าง กว้างกี่เซนติเมตร`, a: r[2], unit: 'ซม.', hint: `กว้าง × ${r[1]} × กว้าง = ${r[0]} → กว้าง² = ${r[0] / r[1]}`, sig: r.join(), diff: 6 }),
    rjNum('fence', { story: `สนามรูปสี่เหลี่ยมจัตุรัสมีพื้นที่ ${(f * f).toLocaleString('en-US')} ตารางเมตร`, q: 'ล้อมรั้วรอบสนามต้องใช้รั้วยาวกี่เมตร', a: 4 * f, unit: 'ม.', hint: 'หาความยาวด้านก่อน แล้วคูณ 4', sig: f, diff: 5 }),
    rjNum('tile', { q: `กระเบื้องรูปสี่เหลี่ยมจัตุรัสมีพื้นที่ ${t[0]} ตารางเมตร ยาวด้านละกี่เมตร`, a: t[1], unit: 'ม.', hint: `${t[1]} × ${t[1]} = ?`, sig: t[0], diff: 3 }),
    rjOpt('diag', { q: `รูปสี่เหลี่ยมจัตุรัสยาวด้านละ ${dg} ซม. เส้นทแยงมุมยาวเท่าใด`, opts: [`${dg}√2 ซม.`, `${2 * dg} ซม.`, `√${2 * dg} ซม.`], right: `${dg}√2 ซม.`, hint: `เส้นทแยงมุม² = ${dg}² + ${dg}² = ${2 * dg * dg}`, sig: dg, diff: 6 }),
    rjOpt('dbl', { q: 'ถ้าพื้นที่ของรูปสี่เหลี่ยมจัตุรัสเพิ่มเป็น 4 เท่า ความยาวด้านเพิ่มเป็นกี่เท่า', opts: ['2 เท่า', '4 เท่า', '16 เท่า'], right: '2 เท่า', hint: 'ด้าน = √พื้นที่ และ √4 = 2', sig: 'd', diff: 6 }),
    rjNum('cnt', { story: `แบ่งที่ดินรูปสี่เหลี่ยมจัตุรัสพื้นที่ ${(a * a * 4).toLocaleString('en-US')} ตารางเมตร เป็นแปลงสี่เหลี่ยมจัตุรัสเท่า ๆ กัน 4 แปลง (2 × 2)`, q: 'แต่ละแปลงยาวด้านละกี่เมตร', a, unit: 'ม.', hint: `ที่ดินยาวด้านละ √${a * a * 4} แล้วแบ่งครึ่ง`, sig: 'c' + a, diff: 7 }),
    rjTF('รูปสี่เหลี่ยมจัตุรัสพื้นที่ 50 ตร.ซม. ยาวด้านละ 25 ซม.', false, 'ด้าน = √50 ≈ 7.07 ไม่ใช่ 50 ÷ 2', 3)
  ]; };

/* ⑮ ประยุกต์รากที่สาม */
const rjG15 = () => { const a = rjR(2, 9), b = rjR(3, 8), c = rjP([10, 20, 30]), d = rjP([[0.125, 0.5], [0.216, 0.6], [0.027, 0.3]]), s = rjR(3, 7), k = rjP([[8, 2], [27, 3], [64, 4]]);
  return [
    rjNum('edge', { q: 'ลูกบาศก์มีปริมาตรดังรูป ยาวด้านละกี่เซนติเมตร', fig: rjCubeFig('?', { vol: `ปริมาตร ${a ** 3} ลบ.ซม.` }), a, unit: 'ซม.', hint: 'ด้าน = ∛ปริมาตร', sig: a, diff: 1 }),
    rjNum('vol', { q: 'ลูกบาศก์ยาวด้านละเท่าในรูป มีปริมาตรกี่ลูกบาศก์เซนติเมตร', fig: rjCubeFig(`${b} ซม.`), a: b ** 3, unit: 'ลบ.ซม.', hint: 'ปริมาตร = ด้าน × ด้าน × ด้าน', sig: b, diff: 2 }),
    rjNum('tank', { story: `ถังน้ำทรงลูกบาศก์มีความจุ ${(c ** 3).toLocaleString('en-US')} ลูกบาศก์เซนติเมตร`, q: 'ถังสูงกี่เซนติเมตร', a: c, unit: 'ซม.', hint: 'ด้าน = ∛ความจุ', sig: c, diff: 4 }),
    rjNum('dec', { q: `ลูกบาศก์มีปริมาตร ${d[0]} ลูกบาศก์เมตร ยาวด้านละกี่เมตร`, a: d[1], unit: 'ม.', hint: `${d[1]} × ${d[1]} × ${d[1]} = ?`, sig: d[0], diff: 5 }),
    rjNum('surf', { q: `ลูกบาศก์มีพื้นที่ผิวทั้งหมด ${6 * s * s} ตารางเซนติเมตร มีปริมาตรกี่ลูกบาศก์เซนติเมตร`, a: s ** 3, unit: 'ลบ.ซม.', hint: 'พื้นที่ 1 หน้า = พื้นที่ผิว ÷ 6 → ด้าน = √(พื้นที่ 1 หน้า)', sig: s, diff: 7 }),
    rjOpt('k', { q: `ถ้าปริมาตรของลูกบาศก์เพิ่มเป็น ${k[0]} เท่า ความยาวด้านเพิ่มเป็นกี่เท่า`, opts: [`${k[1]} เท่า`, `${k[0] / 2} เท่า`, `${k[0]} เท่า`], right: `${k[1]} เท่า`, hint: `∛${k[0]} = ${k[1]}`, sig: k.join(), diff: 6 }),
    rjNum('small', { story: `ลูกบาศก์ใหญ่ปริมาตร ${(b ** 3)} ลูกบาศก์เซนติเมตร ตัดเป็นลูกบาศก์เล็กยาวด้านละ 1 ซม.`, q: 'ลูกบาศก์ใหญ่ยาวด้านละกี่เซนติเมตร', a: b, unit: 'ซม.', hint: 'ด้าน = ∛ปริมาตร', sig: 's' + b, diff: 3 }),
    rjTF('ลูกบาศก์ปริมาตร 27 ลบ.ซม. ยาวด้านละ 9 ซม.', false, '∛27 = 3 (27 ÷ 3 = 9 ไม่ใช่วิธีหาด้าน)', 3),
    rjOpt('which', { q: 'จะหาความยาวด้านของลูกบาศก์จากปริมาตร ต้องใช้วิธีใด', opts: ['หารากที่สามของปริมาตร', 'หารากที่สองของปริมาตร', 'หารปริมาตรด้วย 3'], right: 'หารากที่สามของปริมาตร', hint: 'ปริมาตร = ด้าน³', sig: 'w', diff: 2 })
  ]; };

/* ⑯ พิชิตจำนวนจริง */
const RJ_TOOL = ['หารากที่สอง', 'หารากที่สาม', 'ยกกำลังสอง'];
const rjG16 = () => { const a = rjR(6, 15), b = rjR(3, 9);
  const tool = [
    rjOpt('tool', { story: `สี่เหลี่ยมจัตุรัสมีพื้นที่ ${a * a} ตร.ซม. ต้องการหาความยาวด้าน`, q: 'ต้องใช้วิธีใด', opts: RJ_TOOL, right: RJ_TOOL[0], hint: 'พื้นที่ = ด้าน²', sig: 'a' + a, diff: 2 }),
    rjOpt('tool', { story: `ลูกบาศก์มีปริมาตร ${b ** 3} ลบ.ซม. ต้องการหาความยาวด้าน`, q: 'ต้องใช้วิธีใด', opts: RJ_TOOL, right: RJ_TOOL[1], hint: 'ปริมาตร = ด้าน³', sig: 'b' + b, diff: 2 }),
    rjOpt('tool', { story: `สี่เหลี่ยมจัตุรัสยาวด้านละ ${a} ซม. ต้องการหาพื้นที่`, q: 'ต้องใช้วิธีใด', opts: RJ_TOOL, right: RJ_TOOL[2], hint: 'พื้นที่ = ด้าน × ด้าน', sig: 'c' + a, diff: 2 })];
  const mix = [rjG2, rjG3, rjG4, rjG6, rjG7, rjG8, rjG9, rjG10, rjG12, rjG13, rjG14, rjG15].flatMap(g => shuffle(g().filter(q => (q.__diff || 0) >= 3)).slice(0, 1));
  return [...tool, ...mix.map(q => Object.assign(q, { __diff: Math.max(3, q.__diff) }))]; };

/* =========================================================
   lessons (teach pages come from m2rd.js)
   ========================================================= */
const LR2 = (no, place, title, short, goal, game) => ({ id: 8200 + no, no, place, title, short, tone: TONES5[(no + 4) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M2C2 = [
  LR2(1, 'ห้องเก็บแฟ้มจำนวน', 'ทบทวนระบบจำนวนที่เคยเรียน', 'ทบทวนจำนวน', 'บอกชนิดของจำนวนนับ จำนวนเต็ม เศษส่วน ทศนิยม และเปรียบเทียบจำนวนบวกและลบได้', rjG1),
  LR2(2, 'ตู้เศษส่วนลับ', 'จำนวนตรรกยะ', 'ตรรกยะ', 'บอกความหมายของจำนวนตรรกยะ เขียนจำนวนเต็มและทศนิยมรู้จบในรูปเศษส่วน และเปลี่ยนทศนิยมซ้ำเป็นเศษส่วน', rjG2),
  LR2(3, 'ห้องทศนิยมไม่รู้จบ', 'จำนวนอตรรกยะ', 'อตรรกยะ', 'บอกความหมายของจำนวนอตรรกยะ (ทศนิยมไม่รู้จบแบบไม่ซ้ำ) และแยกจำนวนตรรกยะกับอตรรกยะจากหลักการ', rjG3),
  LR2(4, 'ผังรวมคดีจำนวน', 'ระบบจำนวนจริง', 'จำนวนจริง', 'อธิบายความสัมพันธ์ของจำนวนนับ จำนวนเต็ม ตรรกยะ อตรรกยะ และจำนวนจริงด้วยแผนภาพ และจัดกลุ่มจำนวนได้', rjG4),
  LR2(5, 'ห้องรากที่สอง', 'กำลังสองและรากที่สอง', 'รากที่สอง', 'เชื่อมการยกกำลังสองกับรากที่สอง บอกว่ารากที่สองของ a มีทั้งบวกและลบ แต่ √a ให้ค่าที่ไม่เป็นลบเท่านั้น', rjG5),
  LR2(6, 'ตารางกำลังสอง', 'รากที่สองของจำนวนกำลังสองสมบูรณ์', 'กำลังสองสมบูรณ์', 'หารากที่สองของจำนวนกำลังสองสมบูรณ์ ทั้งจำนวนเต็ม เศษส่วน ทศนิยม และใช้การแยกตัวประกอบหรือเลขยกกำลังช่วย', rjG6),
  LR2(7, 'หอประมาณค่า', 'ประมาณค่ารากที่สอง', 'ประมาณค่า', 'ประมาณค่ารากที่สองของจำนวนที่ไม่เป็นกำลังสองสมบูรณ์จากกำลังสองสมบูรณ์ที่ใกล้เคียง และบอกตำแหน่งบนเส้นจำนวน', rjG7),
  LR2(8, 'ห้องเรียงลำดับ', 'เปรียบเทียบและเรียงลำดับจำนวนที่มีกรณฑ์', 'เปรียบเทียบ', 'เปรียบเทียบและเรียงลำดับจำนวนที่อยู่ในรูปกรณฑ์ โดยยกกำลังสองหรือประมาณค่า', rjG8),
  LR2(9, 'โรงงานกรณฑ์', 'คูณ หาร และกรณฑ์อย่างง่าย', 'กรณฑ์อย่างง่าย', 'คูณและหารจำนวนในรูปกรณฑ์ และทำกรณฑ์ให้อยู่ในรูปอย่างง่ายโดยแยกตัวประกอบที่เป็นกำลังสองสมบูรณ์', rjG9),
  LR2(10, 'ห้องรวมพจน์', 'โจทย์ผสมเกี่ยวกับรากที่สอง', 'บวกลบกรณฑ์', 'บวกลบจำนวนที่มีกรณฑ์ รวมพจน์ที่คล้ายกัน และจัดรูปนิพจน์ที่มีกรณฑ์หลายขั้นตอน', rjG10),
  LR2(11, 'ห้องลูกบาศก์', 'กำลังสามและรากที่สาม', 'รากที่สาม', 'เชื่อมการยกกำลังสามกับรากที่สาม และบอกความต่างของรากที่สองกับรากที่สาม (รากที่สามมีค่าเดียว และหาได้แม้จำนวนลบ)', rjG11),
  LR2(12, 'ตารางกำลังสาม', 'รากที่สามของจำนวนกำลังสามสมบูรณ์', 'กำลังสามสมบูรณ์', 'หารากที่สามของจำนวนกำลังสามสมบูรณ์ ทั้งจำนวนเต็มบวก เต็มลบ เศษส่วน และทศนิยม', rjG12),
  LR2(13, 'หอประมาณลูกบาศก์', 'ประมาณค่ารากที่สาม', 'ประมาณรากที่สาม', 'ประมาณค่ารากที่สามจากกำลังสามสมบูรณ์ที่ใกล้เคียง เปรียบเทียบ และบอกตำแหน่งบนเส้นจำนวน', rjG13),
  LR2(14, 'ลานพื้นที่', 'การประยุกต์ใช้รากที่สอง', 'ใช้รากที่สอง', 'ใช้รากที่สองหาความยาวด้านจากพื้นที่ของรูปสี่เหลี่ยมจัตุรัส รูปสี่เหลี่ยมผืนผ้า และโจทย์สถานการณ์', rjG14),
  LR2(15, 'คลังกล่อง', 'การประยุกต์ใช้รากที่สาม', 'ใช้รากที่สาม', 'ใช้รากที่สามหาความยาวด้านของลูกบาศก์จากปริมาตร และหาปริมาตรจากความยาวด้าน', rjG15),
  LR2(16, 'สำนักงานนักสืบจำนวน', 'พิชิตจำนวนจริง', 'พิชิตจำนวนจริง', 'จำแนกจำนวนจริง หารากที่สองและรากที่สาม ประมาณค่า จัดรูปกรณฑ์ และแก้โจทย์ผสม', rjG16)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const EXAM_M2C2 = xrot([
  { q: 'จำนวนใดเป็นจำนวนอตรรกยะ', opts: ['√7', '√49', '0.252525…', '22/7'], a: 0 },
  { q: 'จำนวนใดเป็นจำนวนตรรกยะ', opts: ['√0.25', '√0.5', 'π', '√3'], a: 0 },
  { q: '0.363636… (36 ซ้ำ) เขียนในรูปเศษส่วนอย่างต่ำได้ตามข้อใด', opts: ['4/11', '36/100', '9/25', '3/10'], a: 0 },
  { q: 'ข้อใดถูกต้อง', opts: ['จำนวนเต็มทุกจำนวนเป็นจำนวนตรรกยะ', 'จำนวนตรรกยะทุกจำนวนเป็นจำนวนเต็ม', 'ทศนิยมไม่รู้จบทุกจำนวนเป็นจำนวนอตรรกยะ', 'π = 3.14'], a: 0 },
  { q: 'รากที่สองของ 81 คือข้อใด', opts: ['9 และ −9', '9', '−9', '40.5'], a: 0 },
  { q: '√81 มีค่าเท่าใด', opts: ['9', '9 และ −9', '−9', '27'], a: 0 },
  { q: '√(49/144) มีค่าเท่าใด', opts: ['7/12', '49/12', '7/72', '7/144'], a: 0 },
  { q: '√0.0016 มีค่าเท่าใด', opts: ['0.04', '0.4', '0.004', '0.0008'], a: 0 },
  { q: '√70 อยู่ระหว่างจำนวนเต็มคู่ใด', opts: ['8 กับ 9', '7 กับ 8', '9 กับ 10', '35 กับ 36'], a: 0 },
  { q: 'ข้อใดเรียงจากน้อยไปมากได้ถูกต้อง', opts: ['√8, 3, √10', '3, √8, √10', '√10, 3, √8', '√8, √10, 3'], a: 0 },
  { q: '4√3 กับ 3√5 จำนวนใดมากกว่า', opts: ['3√5', '4√3', 'เท่ากัน', 'เปรียบเทียบไม่ได้'], a: 0 },
  { q: '√72 เขียนในรูปอย่างง่ายได้ตามข้อใด', opts: ['6√2', '2√6', '3√8', '36√2'], a: 0 },
  { q: '√6 × √24 มีค่าเท่าใด', opts: ['12', '√30', '144', '6√4'], a: 0 },
  { q: '√50 + √18 มีค่าเท่าใด', opts: ['8√2', '√68', '2√17', '15√2'], a: 0 },
  { q: 'รากที่สามของ −343 คือข้อใด', opts: ['−7', '7', '7 และ −7', 'ไม่มีรากที่สาม'], a: 0 },
  { q: '∛(8/125) มีค่าเท่าใด', opts: ['2/5', '4/25', '2/25', '8/5'], a: 0 },
  { q: 'จำนวนเต็มที่มากที่สุดที่น้อยกว่า ∛150 คือจำนวนใด', opts: ['5', '6', '12', '50'], a: 0 },
  { q: 'สนามรูปสี่เหลี่ยมจัตุรัสพื้นที่ 1,225 ตร.ม. ล้อมรั้วรอบสนามต้องใช้รั้วยาวเท่าใด', opts: ['140 ม.', '35 ม.', '306.25 ม.', '4,900 ม.'], a: 0 },
  { q: 'ถังทรงลูกบาศก์มีความจุ 27,000 ลบ.ซม. ถังสูงเท่าใด', opts: ['30 ซม.', '9,000 ซม.', '90 ซม.', '300 ซม.'], a: 0 },
  { q: 'x² = 0.49 และ x < 0 x มีค่าเท่าใด', opts: ['−0.7', '0.7', '−0.07', '−0.245'], a: 0 }
], 7);
LESSONS_M2C2.push({ id: 8219, boss: true, place: 'รังจอมโจรกรณฑ์', title: 'ด่านบอส: ม.2 บทที่ 2 ความรู้เบื้องต้นเกี่ยวกับจำนวนจริง', short: 'ด่านบอส · ข้อสอบ', tone: 'mint',
  goal: 'ตอบคำถามเรื่องจำนวนจริง รากที่สอง และรากที่สาม 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อจับจอมโจรกรณฑ์',
  exam: EXAM_M2C2, pass: 16, bossName: 'จอมโจรกรณฑ์', bossPal: 'mint', emblem: '√', bossKind: 'owlthief',
  winLine: 'จับจอมโจรกรณฑ์ได้แล้ว! แยกจำนวนจริงและหารากได้คล่องเหมือนนักสืบตัวจริง', loseLine: 'จอมโจรกรณฑ์ยังหนีไปได้ ลองทวนรากที่สองกับรากที่สามอีกนิดแล้วมาไล่จับใหม่นะ!' });
