/* =========================================================
   ม.2 บทที่ 11 การแยกตัวประกอบของพหุนามดีกรีสอง — ด่าน 9101–9118 + บอส 9119 (v341 · ผู้ใช้ขอ ตามแผน 18 ด่าน) · prefix fc · เมือง 111
   หมวด 1 ทบทวน ① เอกนาม/พหุนาม ② บวกลบ ③ เอกนาม × พหุนาม ④ พหุนาม × พหุนาม
   หมวด 2 พื้นฐาน ⑤ ความหมาย ⑥ ดึงตัวร่วม ⑦ ห.ร.ม. ⑧ เครื่องหมายลบ
   หมวด 3 x² + bx + c ⑨ c บวก ⑩ c ลบ ⑪ b ลบ ⑫ หลายคู่/แยกไม่ได้ ⑬ ax² + bx + c (แยกพจน์กลาง จัดกลุ่ม)
   หมวด 4 รูปพิเศษ ⑭ กำลังสองสมบูรณ์ ⑮ กำลังสองสมบูรณ์ (ลบ) ⑯ ผลต่างกำลังสอง   หมวด 5 ⑰ เลือกวิธี ⑱ โจทย์ประยุกต์/ผสม
   ผู้ใช้เน้น: เข้าใจว่าทำไมเลือกคู่จำนวนนั้น (ตารางเครื่องหมาย ผลคูณ/ผลบวก) · ตรวจด้วยการกระจายกลับ · รู้ว่าเมื่อไรแยกไม่ได้ · ดึงตัวร่วมก่อนเสมอ
   รูปแบบข้อตามแผน: รู้จักรูปแบบ → เติมช่องว่าง → แยกเอง → หาข้อผิดพลาด → ประยุกต์ · ใช้เครื่องคิดพหุนามของบทที่ 6 (pnM pnStr pnMul …) · หน้าสอนอยู่ใน m2fd.js
   ========================================================= */
const fcR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fcPk = a => a[Math.floor(Math.random() * a.length)];
const fcNz = (a, b) => { let v = 0; while (!v) v = fcR(a, b); return v; };
const fcL = (a, b, v = 'x') => pnLin(a, b, v);                        /* ax + b */
const fcQ = (a, b, c) => pnStr(pnQuad(a, b, c));                       /* ax² + bx + c เป็นข้อความ */
const fcB = P => pnB(P);
const fcF = (k, ...Ps) => (k === 1 ? '' : k === -1 ? '−' : pnNum(k)) + Ps.map(P => [].concat(P).length > 1 ? fcB(P) : pnStr(P)).join('');  /* k(…)(…) */
const fcXX = (p, q) => fcF(1, fcL(1, p), fcL(1, q));                  /* (x + p)(x + q) */
const fcSq = s => s.replace(/\(x( [+−] \d+)\)\(x\1\)/, '(x$1)²');
const fcNw = t => `<span class="pn-nw">${t}</span>`;
const fcSay = t => pnSay(String(t).replace(/□/g, ' ช่องว่าง '));
const fcK = (q, kind, sig, diff, say, keep) => { const m0 = q.mount; return Object.assign(q, { __sig: `fc${kind} ${sig}`, __kind: 'fc' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'pnq', 'fcq'); const r = m0.call(this, bd, ctx);
  if (keep) bd.querySelectorAll('.opts').forEach(w => [...w.children].sort((a, b) => keep.indexOf(a.textContent.trim()) - keep.indexOf(b.textContent.trim())).forEach(b => w.append(b))); return r; } }); };
const fcNum = (kind, o) => fcK(Q.tgNum({ q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: 'fc' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, fcSay(o.q));
const fcOpt = (kind, o) => { const raw = [...new Set(o.opts.map(String))], r = String(o.right), op0 = (raw.includes(r) ? raw : [r, ...raw]).slice(0, o.max || 3), op = op0.includes(r) ? op0 : [r, ...op0.slice(0, -1)], wrap = o.plain ? (x => x) : fcNw;
  return fcK(Q.tgOpt({ q: o.q, fig: o.fig, opts: op.map(wrap), right: wrap(r), hint: o.hint, sig: 'fc' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, fcSay(o.q), o.keep ? op : null); };
const fcTF = (text, ok, why, diff = 3) => fcK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, fcSay(text + ' ถูกต้องหรือไม่'));
/* คู่จำนวนที่คูณได้ c และบวกได้ b */
const fcPairs = c => { const out = []; for (let p = -Math.abs(c); p <= Math.abs(c); p++) if (p && c % p === 0 && p <= c / p) out.push([p, c / p]); return out; };
/* ตัวลวงของ (x + p)(x + q): เครื่องหมายสลับ, คู่อื่นที่คูณได้ c, เครื่องหมายผสม */
const fcWrongXX = (p, q) => { const c = p * q, other = fcPairs(c).filter(([a, b]) => !(a === Math.min(p, q) && b === Math.max(p, q)) && a + b !== p + q), w = [fcXX(-p, -q), fcXX(p, -q), fcXX(-p, q)];
  if (other.length) w.unshift(fcXX(...fcPk(other))); return [...new Set(w)].filter(s => s !== fcXX(p, q) && s !== fcXX(q, p)); };
const fcXXq = (kind, p, q, diff, o = {}) => fcOpt(kind, { q: o.q || `แยกตัวประกอบ ${fcQ(1, p + q, p * q)}`, opts: [fcXX(p, q), ...fcWrongXX(p, q).slice(0, 2)], right: fcXX(p, q), hint: o.hint || `หาสองจำนวนที่คูณกันได้ ${pnNum(p * q)} และบวกกันได้ ${pnNum(p + q)}`, sig: kind + p + ',' + q, diff });
/* เติมช่องว่าง: (x + p)(x + □) ให้ตอบค่าบวก (เครื่องหมายเขียนไว้นอกช่อง) */
const fcBox = (kind, p, q, diff) => { const sq = q < 0 ? '−' : '+'; return fcNum(kind, { q: `${fcQ(1, p + q, p * q)} = ${fcB(fcL(1, p))}(x ${sq} □) ช่อง □ คือจำนวนใด`, a: Math.abs(q), hint: `${pnNum(p)} × □ ต้องได้ ${pnNum(p * q)} และ ${pnNum(p)} + □ ต้องได้ ${pnNum(p + q)}`, sig: kind + p + ',' + q, diff }); };
const fcExp = (P, Q) => pnStr(pnMul(P, Q));

/* =========================================================
   games ① … ⑱
   ========================================================= */
/* ① ทบทวนเอกนามและพหุนาม */
const fcG1 = () => { const a = fcNz(-9, 9), e = fcR(2, 5), b = fcR(2, 9), c = fcNz(-9, 9), x = fcR(-3, 4), k = fcR(2, 6);
  return [
    fcNum('coef', { q: `สัมประสิทธิ์ของ ${pnStr(pnX(Math.abs(a) * 1, e))} คือจำนวนใด`, a: Math.abs(a), hint: 'จำนวนที่คูณอยู่กับตัวแปร', sig: 'c' + a + e, diff: 1 }),
    fcNum('deg', { q: `ดีกรีของเอกนาม ${pnStr(pnM(k, { x: e, y: 2 }))} คือเท่าใด`, a: e + 2, hint: 'บวกเลขชี้กำลังของตัวแปรทุกตัว', sig: 'd' + e + k, diff: 2 }),
    fcNum('pdeg', { q: `ดีกรีของพหุนาม ${fcQ(b, c, a)} คือเท่าใด`, a: 2, hint: 'ดีกรีสูงสุดของพจน์', sig: 'pd' + b + c, diff: 1 }),
    fcNum('terms', { q: `พหุนาม ${pnStr(pnSimp([pnX(b, 3), pnX(c, 2), pnX(-k, 1), pnM(a)]))} มีกี่พจน์`, a: 4, unit: 'พจน์', hint: 'นับส่วนที่คั่นด้วย + หรือ −', sig: 't' + b + c, diff: 1 }),
    fcOpt('like', { q: `ข้อใดเป็นพจน์ที่คล้ายกับ ${pnStr(pnX(b, 2))}`, opts: [pnStr(pnX(-k, 2)), pnStr(pnX(b, 3)), pnStr(pnX(b, 1))], right: pnStr(pnX(-k, 2)), hint: 'ตัวแปรเดียวกัน เลขชี้กำลังเท่ากัน', sig: 'l' + b + k, diff: 2 }),
    fcOpt('quad', { q: 'ข้อใดเป็นพหุนามดีกรีสอง', opts: [fcQ(1, b, c), pnStr([pnX(1, 3), pnM(b)]), pnStr(fcL(b, c))], right: fcQ(1, b, c), hint: 'เลขชี้กำลังสูงสุดของ x เป็น 2', sig: 'q' + b + c, diff: 2 }),
    fcNum('val', { q: `ค่าของ ${fcQ(1, b, c)} เมื่อ x = ${pnNum(x)} เท่ากับเท่าใด (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)`, a: x * x + b * x + c, hint: `แทนค่า x = ${pnNum(x)} ใส่วงเล็บเมื่อติดลบ`, sig: 'v' + b + c + x, diff: 4 }),
    fcNum('const', { q: `ค่าคงตัวของ ${fcQ(k, b, Math.abs(c) + 1)} คือเท่าใด`, a: Math.abs(c) + 1, hint: 'พจน์ที่ไม่มีตัวแปร', sig: 'k' + k + b + c, diff: 1 }),
    fcTF(`${pnStr(pnX(b, 2))} กับ ${pnStr(pnX(b, 1))} เป็นพจน์ที่คล้ายกัน`, false, 'เลขชี้กำลังของ x ต่างกัน', 3),
    fcNum('bcoef', { q: `ในพหุนาม ${fcQ(k, b, c)} สัมประสิทธิ์ของ x คือเท่าใด`, a: b, hint: 'ดูพจน์ที่มี x กำลังหนึ่ง', sig: 'b' + k + b + c, diff: 3 })
  ].filter(q => q.a == null || Number.isFinite(q.a)); };

/* ② การบวกและลบพหุนาม */
const fcG2 = () => { const P = pnQuad(fcR(1, 5), fcNz(-8, 8), fcNz(-9, 9)), Q2 = pnQuad(fcR(1, 4), fcNz(-8, 8), fcNz(-9, 9)), P2 = pnQuad(fcR(2, 6), fcNz(-7, 7), fcNz(-9, 9)), Q3 = pnQuad(fcNz(-4, 4), fcNz(-7, 7), fcNz(-9, 9)), a = fcR(2, 9), b = fcR(2, 9);
  const add = pnAdd(P, Q2), sub = pnSub(P2, Q3);
  return [
    fcNum('sx', { q: `${pnStr(pnX(a))} + ${pnStr(pnX(b))} = □x ช่อง □ คือเท่าใด`, a: a + b, hint: 'บวกสัมประสิทธิ์', sig: 'sx' + a + b, diff: 1 }),
    fcOpt('add', { q: `(${pnStr(P)}) + (${pnStr(Q2)}) เท่ากับข้อใด`, opts: [pnStr(add), pnW.addExp(add), pnStr(pnSub(P, Q2))], right: pnStr(add), hint: 'รวมพจน์ที่คล้ายกัน', sig: 'a' + pnStr(P) + pnStr(Q2), diff: 2 }),
    fcOpt('sub', { q: `(${pnStr(P2)}) − (${pnStr(Q3)}) เท่ากับข้อใด`, opts: [pnStr(sub), pnW.subFirst(P2, Q3), pnStr(pnAdd(P2, Q3))], right: pnStr(sub), hint: 'ลบวงเล็บ เปลี่ยนเครื่องหมายทุกพจน์ในวงเล็บ', sig: 's' + pnStr(P2) + pnStr(Q3), diff: 4 }),
    fcNum('x2', { q: `(${pnStr(P)}) + (${pnStr(Q2)}) สัมประสิทธิ์ของ x² คือเท่าใด`, a: P[0].c + Q2[0].c, hint: 'บวกสัมประสิทธิ์ของ x²', sig: 'x2' + pnStr(P) + pnStr(Q2), diff: 2 }),
    fcTF(`${pnStr(pnX(a, 2))} + ${pnStr(pnX(b, 1))} = ${pnStr(pnX(a + b, 3))}`, false, 'x² กับ x ไม่ใช่พจน์ที่คล้ายกัน รวมกันไม่ได้', 3),
    fcOpt('ord', { q: `จัด ${pnStr([pnM(b), pnX(a, 1), pnX(1, 2)])} ให้เรียงดีกรีจากมากไปน้อยได้ข้อใด`, opts: [fcQ(1, a, b), fcQ(b, a, 1), fcQ(a, 1, b)], right: fcQ(1, a, b), hint: 'x² ก่อน แล้ว x แล้วค่าคงตัว', sig: 'o' + a + b, diff: 2 }),
    fcNum('c', { q: `(${pnStr(P2)}) − (${pnStr(Q3)}) ค่าคงตัวของผลลัพธ์คือเท่าใด (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)`, a: P2[P2.length - 1].c - Q3[Q3.length - 1].c, hint: 'ค่าคงตัวลบค่าคงตัว', sig: 'cc' + pnStr(P2) + pnStr(Q3), diff: 5 }),
    fcOpt('miss', { q: `${pnStr(P)} + □ = ${pnStr(add)} □ คือข้อใด`, opts: [pnStr(Q2), pnStr(pnNeg(Q2)), pnStr(add)], right: pnStr(Q2), hint: 'ผลลัพธ์ลบด้วยพหุนามที่รู้', sig: 'm' + pnStr(P) + pnStr(Q2), diff: 6 }),
    fcOpt('neg', { q: `−(${pnStr(Q3)}) เท่ากับข้อใด`, opts: [pnStr(pnNeg(Q3)), pnStr([pnM(-Q3[0].c, Q3[0].v), ...Q3.slice(1)]), pnStr(Q3)], right: pnStr(pnNeg(Q3)), hint: 'เปลี่ยนเครื่องหมายทุกพจน์', sig: 'n' + pnStr(Q3), diff: 3 }),
    fcNum('xs', { q: `(${pnStr(P2)}) − (${pnStr(Q3)}) สัมประสิทธิ์ของ x คือเท่าใด (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)`, a: (P2.find(m => pnKey(m) === 'x') || { c: 0 }).c - (Q3.find(m => pnKey(m) === 'x') || { c: 0 }).c, hint: 'สัมประสิทธิ์ของ x ลบกัน', sig: 'xs' + pnStr(P2) + pnStr(Q3), diff: 5 })
  ].filter(q => q.a == null || (Number.isFinite(q.a) && q.a !== 0)); };

/* ③ เอกนาม × พหุนาม */
const fcG3 = () => { const k = fcR(2, 7), a = fcR(1, 5), b = fcNz(-9, 9), m = fcR(2, 5), c = fcNz(-6, 6), d = fcR(2, 6);
  const P = fcL(a, b), X = pnX(m, 1);
  return [
    fcNum('k', { q: `${k}(x + ${d}) = ${k}x + □ ช่อง □ คือเท่าใด`, a: k * d, hint: `${k} × ${d}`, sig: 'k' + k + d, diff: 1 }),
    fcOpt('kp', { q: `${pnNum(k)}${fcB(P)} เท่ากับข้อใด`, opts: [pnStr(pnMul(pnM(k), P)), pnStr([pnX(k * a), pnM(b)]), pnStr([pnX(a), pnM(k * b)])], right: pnStr(pnMul(pnM(k), P)), hint: 'คูณทุกพจน์ในวงเล็บ', sig: 'kp' + k + a + b, diff: 2 }),
    fcOpt('xp', { q: `${pnStr(X)}${fcB(P)} เท่ากับข้อใด`, opts: [pnStr(pnMul(X, P)), pnStr([pnX(m * a, 1), pnX(b, 1)]), pnStr([pnX(m * a, 2), pnM(b)])], right: pnStr(pnMul(X, P)), hint: 'x × x = x²', sig: 'xp' + m + a + b, diff: 3 }),
    fcNum('x2', { q: `${pnStr(X)}${fcB(P)} สัมประสิทธิ์ของ x² คือเท่าใด`, a: m * a, hint: `${m} × ${a}`, sig: 'x2' + m + a + b, diff: 2 }),
    fcOpt('neg', { q: `−${d}${fcB(fcL(1, c))} เท่ากับข้อใด`, opts: [pnStr(pnMul(pnM(-d), fcL(1, c))), pnStr([pnX(-d), pnM(d * c)]), pnStr([pnX(-d), pnM(c)])], right: pnStr(pnMul(pnM(-d), fcL(1, c))), hint: 'คูณด้วยจำนวนลบ เครื่องหมายเปลี่ยนทุกพจน์', sig: 'ng' + d + c, diff: 4 }),
    fcTF(`${k}(x + ${d}) = ${k}x + ${d}`, false, `ต้องคูณ ${d} ด้วย ${k} ด้วย ได้ ${k}x + ${k * d}`, 2),
    fcOpt('back', { q: `${pnStr(pnMul(pnM(k), fcL(1, d)))} = ${k}(□) □ คือข้อใด`, opts: [pnStr(fcL(1, d)), pnStr(fcL(k, d)), pnStr(fcL(1, k * d))], right: pnStr(fcL(1, d)), hint: 'นี่คือการทำย้อนกลับ (แยกตัวประกอบ)', sig: 'bk' + k + d, diff: 5 }),
    fcNum('xx', { q: `${pnStr(pnX(m, 1))}(${pnStr(fcL(a, b))}) − ${pnStr(pnX(a * m, 2))} มีค่าเท่ากับ □x ช่อง □ คือเท่าใด (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)`, a: m * b, hint: 'กระจายแล้ว x² หักล้างกัน', sig: 'xx' + m + a + b, diff: 6 }),
    fcOpt('area', { q: `สี่เหลี่ยมผืนผ้ากว้าง x หน่วย ยาว (x + ${d}) หน่วย มีพื้นที่เท่ากับข้อใด`, opts: [fcQ(1, d, 0), fcQ(1, 0, d), pnStr(fcL(2, d))], right: fcQ(1, d, 0), hint: 'พื้นที่ = กว้าง × ยาว', sig: 'ar' + d, diff: 3 }),
    fcNum('xyz', { q: `${pnStr(X)}(${fcQ(1, c, d)}) มีกี่พจน์`, a: 3, unit: 'พจน์', hint: 'คูณครบทุกพจน์ ได้สามพจน์ที่ไม่คล้ายกัน', sig: 'tt' + m + c + d, diff: 4 })
  ].filter(q => q.a == null || (Number.isFinite(q.a) && q.a !== 0)); };

/* ④ พหุนาม × พหุนาม */
const fcG4 = () => { const p = fcNz(-8, 8), q0 = fcNz(-8, 8), q = q0 === -p ? q0 + 1 || 2 : q0, a = fcR(1, 4), r = fcR(2, 9), s = fcNz(-7, 7), t = fcR(2, 3);
  return [
    fcNum('mid', { q: `(x + ${Math.abs(p)})(x + ${Math.abs(q)}) = x² + □x + ${Math.abs(p * q)} ช่อง □ คือเท่าใด`, a: Math.abs(p) + Math.abs(q), hint: 'พจน์กลาง = ผลบวกของสองจำนวน', sig: 'md' + p + q, diff: 1 }),
    fcNum('end', { q: `(x + ${Math.abs(p)})(x + ${Math.abs(q)}) = x² + ${Math.abs(p) + Math.abs(q)}x + □ ช่อง □ คือเท่าใด`, a: Math.abs(p * q), hint: 'พจน์ท้าย = ผลคูณของสองจำนวน', sig: 'ed' + p + q, diff: 1 }),
    fcOpt('xx', { q: `${fcXX(p, q)} เท่ากับข้อใด`, opts: [fcQ(1, p + q, p * q), fcQ(1, 0, p * q), fcQ(1, p * q, p + q)], right: fcQ(1, p + q, p * q), hint: 'คูณครบ 4 คู่ แล้วรวมพจน์ที่คล้ายกัน', sig: 'xx' + p + q, diff: 2 }),
    ((q) => fcOpt('ax', { q: `${fcF(1, fcL(a + 1, p), fcL(1, q))} เท่ากับข้อใด`, opts: [fcExp(fcL(a + 1, p), fcL(1, q)), fcQ(a + 1, p + q, p * q), pnW.ends(fcL(a + 1, p), fcL(1, q))], right: fcExp(fcL(a + 1, p), fcL(1, q)), hint: 'พจน์กลาง = (a+1)·q + p·1', sig: 'ax' + a + p + q, diff: 4 }))([q, q + 1, q + 2, -q].find(v => v && (a + 1) * v + p !== 0)), /* v458: พจน์กลางเป็น 0 แล้วซ้ำกับตัวเลือก ends */
    fcNum('sum', { q: `(x + p)(x + q) = x² + ${r}x + ${r - 1} ถ้า p และ q เป็นจำนวนเต็มบวก p + q เท่ากับเท่าใด`, a: r, hint: 'สัมประสิทธิ์ของ x คือ p + q', sig: 'sm' + r, diff: 3 }),
    fcTF(`(x + ${r})² = x² + ${r * r}`, false, `ลืมพจน์กลาง 2·${r}·x ที่ถูกคือ x² + ${2 * r}x + ${r * r}`, 3),
    fcOpt('sq', { q: `(x ${s < 0 ? '−' : '+'} ${Math.abs(s)})² เท่ากับข้อใด`, opts: [fcQ(1, 2 * s, s * s), fcQ(1, 0, s * s), fcQ(1, s, s * s)], right: fcQ(1, 2 * s, s * s), hint: '(x + s)(x + s) คูณครบ 4 คู่', sig: 'sq' + s, diff: 4 }),
    fcOpt('diff', { q: `(x + ${r})(x − ${r}) เท่ากับข้อใด`, opts: [fcQ(1, 0, -r * r), fcQ(1, 2 * r, -r * r), fcQ(1, 0, r * r)], right: fcQ(1, 0, -r * r), hint: 'พจน์กลาง +' + r + 'x กับ −' + r + 'x หักล้างกัน', sig: 'df' + r, diff: 4 }),
    fcNum('mid2', { q: `${fcF(1, fcL(t, s), fcL(1, r))} สัมประสิทธิ์ของ x คือเท่าใด (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)`, a: t * r + s, hint: `${t}x × ${r} + ${pnNum(s)} × x`, sig: 'm2' + t + s + r, diff: 6 }),
    fcNum('area', { q: `สี่เหลี่ยมผืนผ้ากว้าง (x + ${Math.abs(p)}) ยาว (x + ${r}) พื้นที่เท่ากับ x² + □x + ${Math.abs(p) * r} ช่อง □ คือเท่าใด`, a: Math.abs(p) + r, hint: 'กระจายพจน์', sig: 'ar' + p + r, diff: 5 })
  ].filter(q => q.a == null || (Number.isFinite(q.a) && q.a !== 0)); };

/* ⑤ ความหมายของการแยกตัวประกอบ */
const fcG5 = () => { const p = fcR(1, 6), q = fcR(2, 7), k = fcR(2, 6);
  const S = fcQ(1, p + q, p * q);
  return [
    fcOpt('def', { q: 'การแยกตัวประกอบของพหุนามหมายถึงข้อใด', opts: ['เขียนพหุนามให้อยู่ในรูปการคูณของพหุนามที่มีดีกรีต่ำกว่า', 'กระจายวงเล็บออก', 'รวมพจน์ที่คล้ายกัน'], right: 'เขียนพหุนามให้อยู่ในรูปการคูณของพหุนามที่มีดีกรีต่ำกว่า', plain: 1, keep: 1, hint: 'ตรงข้ามกับการกระจาย', sig: 'd', diff: 1 }),
    fcOpt('form', { q: `ข้อใดอยู่ในรูปการแยกตัวประกอบของ ${S}`, opts: [fcXX(p, q), pnStr([pnX(1, 2), pnX(p + q, 1)]) + ` + ${p * q}`, `x(x + ${p + q}) + ${p * q}`], right: fcXX(p, q), hint: 'ต้องเป็นผลคูณทั้งหมด ไม่มี + ค้างอยู่ข้างนอก', sig: 'f' + p + q, diff: 2 }),
    fcOpt('notf', { q: 'ข้อใด<b>ยังไม่อยู่</b>ในรูปการแยกตัวประกอบ', opts: [`x(x + ${k}) + ${k}`, fcF(k, fcL(1, 2)), fcXX(p, q)], right: `x(x + ${k}) + ${k}`, hint: 'มีการบวกอยู่ข้างนอกวงเล็บ', sig: 'nf' + k, diff: 3 }),
    fcOpt('rev', { q: `การแยกตัวประกอบเป็นการกระทำตรงข้ามกับข้อใด`, opts: ['การกระจาย (การคูณพหุนาม)', 'การบวกพหุนาม', 'การหารพหุนาม'], right: 'การกระจาย (การคูณพหุนาม)', plain: 1, hint: 'คูณออก ↔ แยกเป็นผลคูณ', sig: 'r', diff: 1 }),
    fcOpt('check', { q: `ตรวจว่า ${S} = ${fcXX(p, q)} ถูกหรือไม่ ทำอย่างไรดีที่สุด`, opts: ['กระจาย (x + ' + p + ')(x + ' + q + ') ดูว่าได้พหุนามเดิมหรือไม่', 'ดูว่าตัวเลขเหมือนกันไหม', 'แทน x = 0 ค่าเดียวก็พอ'], right: 'กระจาย (x + ' + p + ')(x + ' + q + ') ดูว่าได้พหุนามเดิมหรือไม่', plain: 1, hint: 'ตรวจด้วยการกระจายกลับ', sig: 'ck' + p + q, diff: 2 }),
    fcTF(`${S} = ${fcXX(p, q)}`, true, `กระจายได้ x² + ${p + q}x + ${p * q} ตรงกัน`, 2),
    fcTF(`${fcQ(1, p + q, p * q)} = ${fcXX(p + 1, q - 1)}`, (p + 1) * (q - 1) === p * q, `กระจาย ${fcXX(p + 1, q - 1)} ได้ ${fcQ(1, p + q, (p + 1) * (q - 1))}`, 4),
    fcNum('val', { q: `ถ้า ${S} = (x + ${p})(x + ${q}) แล้วเมื่อ x = 1 ทั้งสองข้างมีค่าเท่าใด`, a: (1 + p) * (1 + q), hint: `(1 + ${p})(1 + ${q})`, sig: 'v' + p + q, diff: 4 }),
    fcOpt('fac', { q: `${k}x + ${k * p} แยกตัวประกอบได้ข้อใด`, opts: [fcF(k, fcL(1, p)), fcF(k, fcL(k, p)), fcF(1, fcL(k, p))], right: fcF(k, fcL(1, p)), hint: `${k} เป็นตัวประกอบร่วมของทั้งสองพจน์`, sig: 'fc' + k + p, diff: 3 }),
    fcNum('deg', { q: `${S} เขียนเป็นผลคูณของพหุนามดีกรีหนึ่งได้กี่ตัว`, a: 2, unit: 'ตัว', hint: 'ดีกรีสอง = ดีกรีหนึ่ง × ดีกรีหนึ่ง', sig: 'dg', diff: 2 })
  ]; };

/* ⑥ ดึงตัวประกอบร่วม (สมบัติการแจกแจง) */
const fcG6 = () => { const k = fcR(2, 9), a0 = fcR(1, 6), a = a0 === k ? a0 + 1 : a0, b = fcR(1, 9), m = fcR(2, 5), c = fcR(2, 9);
  return [
    fcNum('box', { q: `${k}x + ${k * b} = ${k}(x + □) ช่อง □ คือเท่าใด`, a: b, hint: `${k * b} ÷ ${k}`, sig: 'b' + k + b, diff: 1 }),
    fcOpt('k', { q: `แยกตัวประกอบ ${pnStr([pnX(k * a), pnM(k * b)])}`, opts: [fcF(k, fcL(a, b)), fcF(k, fcL(k * a, b)), fcF(a, fcL(k, b))], right: fcF(k, fcL(a, b)), hint: `ดึง ${k} ออก`, sig: 'k' + k + a + b, diff: 2 }),
    fcOpt('x', { q: `แยกตัวประกอบ ${fcQ(1, c, 0)}`, opts: [fcF(1, pnX(1), fcL(1, c)), fcF(1, pnX(1), fcL(c, 1)), `x² (1 + ${c}x)`], right: fcF(1, pnX(1), fcL(1, c)), hint: 'ทั้งสองพจน์มี x', sig: 'x' + c, diff: 2 }),
    fcNum('xbox', { q: `${fcQ(m, m * c, 0)} = ${m}x(x + □) ช่อง □ คือเท่าใด`, a: c, hint: `${m * c}x ÷ ${m}x`, sig: 'xb' + m + c, diff: 3 }),
    fcOpt('three', { q: `แยกตัวประกอบ ${pnStr([pnX(k, 2), pnX(k * b, 1), pnM(k * c)])}`, opts: [fcF(k, pnQuad(1, b, c)), fcF(k, pnQuad(1, k * b, k * c)), fcF(k, pnQuad(1, b, k * c))], right: fcF(k, pnQuad(1, b, c)), hint: 'หารทุกพจน์ด้วย ' + k, sig: 'th' + k + b + c, diff: 4 }),
    fcTF(`${k}x + ${k} = ${k}x`, false, `${k}x + ${k} = ${k}(x + 1) — เมื่อดึง ${k} ออกจาก ${k} จะเหลือ 1 ไม่ใช่ 0`, 4),
    fcOpt('one', { q: `แยกตัวประกอบ ${pnStr([pnX(k), pnM(k)])}`, opts: [fcF(k, fcL(1, 1)), fcF(k, pnX(1)), `${k}(x + 0)`], right: fcF(k, fcL(1, 1)), hint: `${k} = ${k} × 1`, sig: 'one' + k, diff: 5 }),
    fcOpt('group', { q: `แยกตัวประกอบ x(x + ${c}) + ${k}(x + ${c})`, opts: [fcF(1, fcL(1, c), fcL(1, k)), fcF(1, pnX(1), fcL(1, c + k)), `(x + ${c})(x × ${k})`], right: fcF(1, fcL(1, c), fcL(1, k)), hint: `(x + ${c}) เป็นตัวประกอบร่วม`, sig: 'g' + c + k, diff: 6 }),
    fcNum('check', { q: `${k}x(x + ${b}) กระจายแล้วได้ ${k}x² + □x ช่อง □ คือเท่าใด`, a: k * b, hint: 'ตรวจด้วยการกระจาย', sig: 'ck' + k + b, diff: 2 }),
    fcOpt('ab', { q: `แยกตัวประกอบ ${pnStr([pnM(a + 1, { a: 1, b: 1 }), pnM(a + 1, { a: 1, c: 1 })])}`, opts: [`${a + 1}a(b + c)`, `${a + 1}(ab + c)`, `a(${a + 1}b + c)`], right: `${a + 1}a(b + c)`, hint: `${a + 1}a เป็นตัวร่วม`, sig: 'ab' + a, diff: 5 })
  ]; };

/* ⑦ ห.ร.ม. */
const fcGcd = (a, b) => b ? fcGcd(b, a % b) : Math.abs(a);
const fcG7 = () => { const g = fcPk([2, 3, 4, 5, 6]), u = fcPk([2, 3, 5]), v = fcPk([3, 4, 7].filter(x => x !== u)), e = fcR(2, 3), k = fcR(2, 4);
  const A = g * u, B = g * v;
  return [
    fcNum('num', { q: `ห.ร.ม. ของ ${A} และ ${B} คือเท่าใด`, a: fcGcd(A, B), hint: 'จำนวนที่มากที่สุดที่หารทั้งสองจำนวนลงตัว', sig: 'n' + A + B, diff: 1 }),
    fcOpt('mono', { q: `ห.ร.ม. ของ ${pnStr(pnX(A, 2))} และ ${pnStr(pnX(B, 1))} คือข้อใด`, opts: [pnStr(pnX(fcGcd(A, B), 1)), pnStr(pnX(fcGcd(A, B), 2)), pnStr(pnX(A * B, 1))], right: pnStr(pnX(fcGcd(A, B), 1)), hint: 'ตัวเลขใช้ ห.ร.ม. ตัวแปรใช้เลขชี้กำลังที่น้อยที่สุด', sig: 'm' + A + B, diff: 2 }),
    fcOpt('full', { q: `แยกตัวประกอบ ${pnStr([pnX(A, 2), pnX(B, 1)])} ให้สมบูรณ์`, opts: [fcF(1, pnX(fcGcd(A, B)), fcL(A / fcGcd(A, B), B / fcGcd(A, B))), fcF(1, pnX(1), fcL(A, B)), fcF(fcGcd(A, B), pnSimp([pnX(A / fcGcd(A, B), 2), pnX(B / fcGcd(A, B), 1)]))], right: fcF(1, pnX(fcGcd(A, B)), fcL(A / fcGcd(A, B), B / fcGcd(A, B))), hint: 'ดึง ห.ร.ม. ทั้งตัวเลขและตัวแปร', sig: 'fu' + A + B, diff: 4 }),
    fcTF(`${pnStr([pnX(4, 2), pnX(8, 1)])} = 2x(2x + 4) แยกตัวประกอบสมบูรณ์แล้ว`, false, 'ยังดึง 2 ออกจาก (2x + 4) ได้อีก ที่สมบูรณ์คือ 4x(x + 2)', 4),
    fcNum('xe', { q: `ห.ร.ม. ของ x${pnSup(e + 2)} และ x${pnSup(e)} คือ x กำลังเท่าใด`, a: e, hint: 'ใช้เลขชี้กำลังที่น้อยที่สุด', sig: 'xe' + e, diff: 2 }),
    fcNum('box', { q: `${pnStr([pnX(A, 2), pnX(B, 1)])} = ${pnNum(fcGcd(A, B))}x(□x + ${B / fcGcd(A, B)}) ช่อง □ คือเท่าใด`, a: A / fcGcd(A, B), hint: `${A}x² ÷ ${fcGcd(A, B)}x`, sig: 'bx' + A + B, diff: 3 }),
    fcOpt('three', { q: `แยกตัวประกอบ ${pnStr([pnX(k * 2, 3), pnX(k * 4, 2), pnX(k * 6, 1)])} ให้สมบูรณ์`, opts: [fcF(1, pnX(2 * k), pnQuad(1, 2, 3)), fcF(1, pnX(k), pnQuad(2, 4, 6)), fcF(1, pnX(2 * k, 2), fcL(1, 2)) + ` + ${6 * k}x`], right: fcF(1, pnX(2 * k), pnQuad(1, 2, 3)), hint: `ห.ร.ม. ของ ${2 * k}, ${4 * k}, ${6 * k} คือ ${2 * k} และทุกพจน์มี x`, sig: 'th' + k, diff: 5 }),
    fcNum('xy', { q: `ห.ร.ม. ของ ${pnStr(pnM(A, { x: 2, y: 1 }))} และ ${pnStr(pnM(B, { x: 1, y: 3 }))} มีสัมประสิทธิ์เท่าใด`, a: fcGcd(A, B), hint: 'ตัวเลขใช้ ห.ร.ม.', sig: 'xy' + A + B, diff: 4 }),
    fcOpt('xy2', { q: `ห.ร.ม. ของ ${pnStr(pnM(A, { x: 2, y: 1 }))} และ ${pnStr(pnM(B, { x: 1, y: 3 }))} คือข้อใด`, opts: [pnStr(pnM(fcGcd(A, B), { x: 1, y: 1 })), pnStr(pnM(fcGcd(A, B), { x: 2, y: 3 })), pnStr(pnM(fcGcd(A, B), { x: 1 }))], right: pnStr(pnM(fcGcd(A, B), { x: 1, y: 1 })), hint: 'x ใช้กำลังน้อยสุด y ใช้กำลังน้อยสุด', sig: 'x2' + A + B, diff: 6 }),
    fcNum('num3', { q: `ห.ร.ม. ของ ${A}, ${B} และ ${g * 11} คือเท่าใด`, a: fcGcd(fcGcd(A, B), g * 11), hint: 'หาที่หารทั้งสามจำนวนลงตัว', sig: 'n3' + A + B + g, diff: 3 })
  ]; };

/* ⑧ เมื่อมีเครื่องหมายลบ */
const fcG8 = () => { const k = fcR(2, 8), b = fcR(1, 9), c = fcR(2, 9), m = fcR(2, 5);
  return [
    fcOpt('neg', { q: `แยกตัวประกอบ ${pnStr([pnX(-k), pnM(-k * b)])} โดยดึงจำนวนลบออก`, opts: [fcF(-k, fcL(1, b)), fcF(-k, fcL(1, -b)), fcF(k, fcL(-1, b))], right: fcF(-k, fcL(1, b)), hint: `ดึง −${k} ออก เครื่องหมายในวงเล็บเปลี่ยนทุกพจน์`, sig: 'n' + k + b, diff: 1 }),
    fcNum('box', { q: `${pnStr([pnX(-k), pnM(k * b)])} = −${k}(x − □) ช่อง □ คือเท่าใด`, a: b, hint: `${k * b} ÷ (−${k}) = −${b}`, sig: 'b' + k + b, diff: 2 }),
    fcOpt('x', { q: `แยกตัวประกอบ ${fcQ(-1, c, 0)}`, opts: [fcF(1, pnX(-1), fcL(1, -c)), fcF(1, pnX(-1), fcL(1, c)), fcF(1, pnX(1), fcL(-1, -c))], right: fcF(1, pnX(-1), fcL(1, -c)), hint: '−x × x = −x² และ −x × (−' + c + ') = +' + c + 'x', sig: 'x' + c, diff: 3 }),
    fcTF(`−${k}x + ${k * b} = −${k}(x + ${b})`, false, `กระจายได้ −${k}x − ${k * b} ไม่ตรง ที่ถูกคือ −${k}(x − ${b})`, 3),
    fcOpt('lead', { q: `ทำให้สัมประสิทธิ์ของ x² เป็นบวก: ${fcQ(-1, -c, b * 0 + k)} = −(□) □ คือข้อใด`, opts: [fcQ(1, c, -k), fcQ(1, -c, k), fcQ(-1, c, k)], right: fcQ(1, c, -k), hint: 'เปลี่ยนเครื่องหมายทุกพจน์ในวงเล็บ', sig: 'ld' + c + k, diff: 4 }),
    fcOpt('mx', { q: `แยกตัวประกอบ ${fcQ(-m, -m * c, 0)}`, opts: [fcF(1, pnX(-m), fcL(1, c)), fcF(1, pnX(-m), fcL(1, -c)), fcF(1, pnX(m), fcL(1, c))], right: fcF(1, pnX(-m), fcL(1, c)), hint: `ดึง −${m}x ออก`, sig: 'mx' + m + c, diff: 4 }),
    fcNum('check', { q: `−${k}(x − ${b}) กระจายแล้วได้ −${k}x + □ ช่อง □ คือเท่าใด`, a: k * b, hint: '(−) × (−) = (+)', sig: 'ck' + k + b, diff: 2 }),
    fcOpt('swap', { q: `${b} − x เขียนในรูป −(□) ได้อย่างไร`, opts: [pnStr(fcL(1, -b)), pnStr(fcL(1, b)), pnStr(fcL(-1, b))], right: pnStr(fcL(1, -b)), hint: `${b} − x = −(x − ${b})`, sig: 'sw' + b, diff: 5 }),
    fcOpt('grp', { q: `แยกตัวประกอบ x(x − ${c}) − ${k}(x − ${c})`, opts: [fcF(1, fcL(1, -c), fcL(1, -k)), fcF(1, fcL(1, -c), fcL(1, k)), fcF(1, pnX(1), fcL(1, -c - k))], right: fcF(1, fcL(1, -c), fcL(1, -k)), hint: `(x − ${c}) เป็นตัวร่วม เหลือ x − ${k}`, sig: 'gr' + c + k, diff: 6 }),
    fcOpt('grp2', { q: `แยกตัวประกอบ x(x − ${c}) + ${k}(${c} − x)`, opts: [fcF(1, fcL(1, -c), fcL(1, -k)), fcF(1, fcL(1, -c), fcL(1, k)), fcF(1, fcL(1, c), fcL(1, -k))], right: fcF(1, fcL(1, -c), fcL(1, -k)), hint: `${c} − x = −(x − ${c}) จึงได้ x(x − ${c}) − ${k}(x − ${c})`, sig: 'g2' + c + k, diff: 7 })
  ]; };

/* ⑨–⑪ x² + bx + c */
const fcXXset = (gen, lvl) => { const out = [];
  for (let i = 0; i < 4; i++) { const [p, q] = gen(); out.push(i % 2 ? fcBox('box', p, q, 1 + i) : fcXXq('fac', p, q, 1 + i)); }
  const [p, q] = gen(), c = p * q, b = p + q;
  out.push(fcOpt('pair', { q: `แยกตัวประกอบ ${fcQ(1, b, c)} ต้องหาสองจำนวนที่…`, opts: [`คูณกันได้ ${pnNum(c)} และบวกกันได้ ${pnNum(b)}`, `คูณกันได้ ${pnNum(b)} และบวกกันได้ ${pnNum(c)}`, `บวกกันได้ ${pnNum(c)} เท่านั้น`], right: `คูณกันได้ ${pnNum(c)} และบวกกันได้ ${pnNum(b)}`, plain: 1, hint: 'ค่าคงตัวคือผลคูณ สัมประสิทธิ์ของ x คือผลบวก', sig: 'pr' + p + q, diff: 1 }));
  out.push(fcOpt('sign', { q: `${fcQ(1, b, c)} สองจำนวนที่ต้องการมีเครื่องหมายแบบใด`, opts: [lvl.sign(p, q), ...shuffle(['บวกทั้งคู่', 'ลบทั้งคู่', 'บวกหนึ่งลบหนึ่ง โดยตัวบวกมีค่ามากกว่า', 'บวกหนึ่งลบหนึ่ง โดยตัวลบมีค่าสัมบูรณ์มากกว่า'].filter(x => x !== lvl.sign(p, q))).slice(0, 2)], right: lvl.sign(p, q), plain: 1, hint: 'ผลคูณบวก = เครื่องหมายเหมือนกัน ผลคูณลบ = ต่างกัน แล้วดูผลบวก', sig: 'sg' + p + q, diff: 3 }));
  { const [p2, q2] = gen(); out.push(fcOpt('err', { q: `นักเรียนแยกตัวประกอบ ${fcQ(1, p2 + q2, p2 * q2)} = ${fcXX(-p2, -q2)} ข้อใดถูก`, opts: [`ผิด ที่ถูกคือ ${fcXX(p2, q2)}`, 'ถูกแล้ว', `ผิด ที่ถูกคือ ${fcXX(p2, -q2)}`], right: `ผิด ที่ถูกคือ ${fcXX(p2, q2)}`, plain: 1, hint: 'กระจายคำตอบของนักเรียนดู', sig: 'er' + p2 + q2, diff: 5 })); }
  { const [p3, q3] = gen(); out.push(fcNum('exp', { q: `ตรวจคำตอบ ${fcXX(p3, q3)} โดยกระจาย ได้ x² + □x ${p3 * q3 < 0 ? '−' : '+'} ${Math.abs(p3 * q3)} ช่อง □ คือเท่าใด (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)`, a: p3 + q3, hint: 'พจน์กลาง = ผลบวก', sig: 'ex' + p3 + q3, diff: 2 })); }
  { const [p4, q4] = gen(); const k = fcR(2, 3); out.push(fcOpt('k', { q: `แยกตัวประกอบ ${pnStr(pnMul(pnM(k), pnQuad(1, p4 + q4, p4 * q4)))} ให้สมบูรณ์`, opts: [fcF(k, fcL(1, p4), fcL(1, q4)), fcXX(p4, q4), fcF(k, fcL(1, -p4), fcL(1, -q4))], right: fcF(k, fcL(1, p4), fcL(1, q4)), hint: `ดึง ${k} ออกก่อน`, sig: 'kk' + k + p4 + q4, diff: 6 })); }
  { const [p5, q5] = gen(); out.push(fcOpt('rev', { q: `ข้อใดแยกตัวประกอบได้เป็น ${fcXX(p5, q5)}`, opts: [fcQ(1, p5 + q5, p5 * q5), fcQ(1, p5 * q5, p5 + q5), fcQ(1, -(p5 + q5), p5 * q5)], right: fcQ(1, p5 + q5, p5 * q5), hint: 'กระจายวงเล็บ: ผลบวกเป็นพจน์กลาง ผลคูณเป็นพจน์ท้าย', sig: 'rv' + p5 + q5, diff: 2 })); }
  { const [p6, q6] = gen(); out.push(fcXXq('fac2', p6, q6, 6, { q: `ห้องลับเปิดได้เมื่อแยกตัวประกอบ ${fcQ(1, p6 + q6, p6 * q6)} ได้ถูกต้อง รหัสคือข้อใด` })); }
  return out.filter(q => q.a == null || (Number.isFinite(q.a) && q.a !== 0)); };
const FC_L9 = { sign: () => 'บวกทั้งคู่' }, FC_L10 = { sign: (p, q) => p + q > 0 ? 'บวกหนึ่งลบหนึ่ง โดยตัวบวกมีค่ามากกว่า' : 'บวกหนึ่งลบหนึ่ง โดยตัวลบมีค่าสัมบูรณ์มากกว่า' }, FC_L11 = { sign: (p, q) => p * q > 0 ? 'ลบทั้งคู่' : 'บวกหนึ่งลบหนึ่ง โดยตัวลบมีค่าสัมบูรณ์มากกว่า' };
const fcG9 = () => fcXXset(() => { const p = fcR(1, 7); let q = fcR(1, 9); if (q === p) q = p + 1; return [p, q]; }, FC_L9);
const fcG10 = () => fcXXset(() => { let p = fcR(2, 9), q = -fcR(1, 8); if (p + q === 0) p++; return fcR(0, 1) ? [p, q] : [q, p]; }, FC_L10);
const fcG11 = () => fcXXset(() => fcR(0, 1) ? [-fcR(1, 7), -fcR(2, 8)] : (() => { let p = fcR(1, 6), q = -fcR(2, 9); if (p + q >= 0) q = -p - fcR(1, 4); return [p, q]; })(), FC_L11);

/* ⑫ หลายคู่ และแยกไม่ได้ */
const FC_MANY = [[36, 13], [36, 15], [24, 11], [24, 10], [24, 14], [48, 14], [48, 16], [30, 11], [30, 13], [60, 17], [60, 16], [72, 17], [40, 13], [40, 14]];
const fcG12 = () => { const out = [];
  shuffle(FC_MANY).slice(0, 4).forEach(([c, b], i) => { const [p, q] = fcPairs(c).find(([x, y]) => x + y === b) || [1, c]; out.push(fcXXq('many', p, q, 2 + i, { hint: `คู่ที่คูณได้ ${c}: ${fcPairs(c).filter(([x]) => x > 0).map(([x, y]) => `${x} × ${y}`).join(', ')} — คู่ไหนบวกได้ ${b}` })); });
  const c0 = fcPk([12, 18, 20, 36]); out.push(fcNum('cnt', { q: `จำนวนเต็มบวกสองจำนวนที่คูณกันได้ ${c0} มีกี่คู่ (ไม่นับสลับที่)`, a: fcPairs(c0).filter(([x]) => x > 0).length, unit: 'คู่', hint: 'ไล่ 1 × …, 2 × …, 3 × … จนตัวหน้าเกินตัวหลัง', sig: 'ct' + c0, diff: 1 }));
  const nf = fcPk([[1, 1], [2, 5], [3, 5], [1, 3], [4, 6], [5, 8]]); out.push(fcOpt('no', { q: `${fcQ(1, nf[0], nf[1])} แยกตัวประกอบเป็น (x + p)(x + q) ที่ p, q เป็นจำนวนเต็มได้หรือไม่`, opts: ['ไม่ได้ ไม่มีจำนวนเต็มสองจำนวนที่คูณได้ ' + nf[1] + ' และบวกได้ ' + nf[0], fcXX(1, nf[1]), 'ได้เสมอทุกพหุนาม'], right: 'ไม่ได้ ไม่มีจำนวนเต็มสองจำนวนที่คูณได้ ' + nf[1] + ' และบวกได้ ' + nf[0], plain: 1, hint: 'ไล่ทุกคู่ที่คูณได้ ' + nf[1], sig: 'nf' + nf.join(), diff: 4 }));
  out.push(fcTF('ทุกพหุนาม x² + bx + c แยกตัวประกอบเป็นพหุนามดีกรีหนึ่งที่มีสัมประสิทธิ์เป็นจำนวนเต็มได้เสมอ', false, 'เช่น x² + x + 1 ไม่มีคู่จำนวนเต็มที่คูณได้ 1 และบวกได้ 1', 3));
  out.push(fcOpt('which', { q: 'พหุนามใดแยกตัวประกอบ (สัมประสิทธิ์จำนวนเต็ม) <b>ไม่ได้</b>', opts: [fcQ(1, 4, 5), fcQ(1, 6, 5), fcQ(1, 4, -5)], right: fcQ(1, 4, 5), hint: 'คู่ที่คูณได้ 5 มี 1 × 5 บวกได้ 6 ไม่ใช่ 4', sig: 'wh', diff: 5 }));
  const [c1, b1] = fcPk(FC_MANY); out.push(fcNum('find', { q: `x² + ${b1}x + ${c1} = (x + p)(x + q) โดย p < q และเป็นจำนวนเต็มบวก ค่า q เท่ากับเท่าใด`, a: (fcPairs(c1).find(([x, y]) => x + y === b1) || [1, c1])[1], hint: 'หาคู่ที่บวกได้ ' + b1, sig: 'fd' + c1 + b1, diff: 6 }));
  out.push(fcNum('bval', { q: 'x² + bx + 12 แยกตัวประกอบได้เป็น (x + p)(x + q) ที่ p, q เป็นจำนวนเต็มบวก ค่า b ที่มากที่สุดคือเท่าใด', a: 13, hint: 'คู่ 1 × 12 ให้ผลบวกมากที่สุด', sig: 'bv', diff: 7 }));
  return out; };

/* ⑬ ax² + bx + c (a ≠ 1) */
const fcAx = () => { let a, b, c, d; do { a = fcR(2, 3); c = fcR(1, 2); b = fcNz(-5, 5); d = fcNz(-5, 5); } while (fcGcd(a, b) !== 1 || fcGcd(c, d) !== 1 || a * d + b * c === 0); return [a, b, c, d]; }; /* (ax + b)(cx + d) */
const fcG13 = () => { const out = [];
  for (let i = 0; i < 4; i++) { const [a, b, c, d] = fcAx(), P = fcL(a, b), Q2 = fcL(c, d), S = pnStr(pnMul(P, Q2)), R = fcF(1, P, Q2);
    const w = [[fcL(a, d), fcL(c, b)], [fcL(a, -b), fcL(c, -d)], [fcL(a * c, b), fcL(1, d)], [fcL(a, -d), fcL(c, -b)], [fcL(a, -b), fcL(c, d)], [fcL(a, b), fcL(c, -d)]].filter(([U, V]) => pnStr(pnMul(U, V)) !== S).map(([U, V]) => fcF(1, U, V)).filter((x, j, A) => x !== R && A.indexOf(x) === j);
    out.push(i % 2 ? fcNum('acb', { q: `แยกพจน์กลางของ ${S} ต้องหาสองจำนวนที่คูณได้ (สัมประสิทธิ์ของ x²) × (ค่าคงตัว) = □ ช่อง □ คือเท่าใด (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)`, a: a * c * b * d, hint: 'คูณสัมประสิทธิ์ของ x² กับค่าคงตัว', sig: 'ac' + a + b + c + d, diff: 2 + i })
      : fcOpt('ax', { q: `แยกตัวประกอบ ${S}`, opts: [R, ...w.slice(0, 2)], right: R, hint: `กระจายตัวเลือกตรวจ: พจน์กลางต้องได้ ${pnNum(a * d + b * c)}x`, sig: 'ax' + a + b + c + d, diff: 3 + i })); }
  out.push(fcOpt('split', { q: '6x² + 7x + 2 แยกพจน์กลาง 7x อย่างไรจึงจัดกลุ่มได้', opts: ['3x + 4x (เพราะ 3 × 4 = 6 × 2 และ 3 + 4 = 7)', '6x + x', '5x + 2x'], right: '3x + 4x (เพราะ 3 × 4 = 6 × 2 และ 3 + 4 = 7)', plain: 1, hint: 'หาสองจำนวนที่คูณได้ ac = 12 และบวกได้ 7', sig: 'sp', diff: 2 }));
  out.push(fcOpt('grp', { q: '6x² + 3x + 4x + 2 จัดกลุ่มได้ข้อใด', opts: ['3x(2x + 1) + 2(2x + 1) = (3x + 2)(2x + 1)', '6x(x + 3) + 2(2x + 1)', '(6x + 3)(4x + 2)'], right: '3x(2x + 1) + 2(2x + 1) = (3x + 2)(2x + 1)', plain: 1, hint: 'ดึงตัวร่วมสองพจน์แรก และสองพจน์หลัง', sig: 'gp', diff: 4 }));
  out.push(fcTF('2x² + 5x + 3 = (2x + 3)(x + 1)', true, 'กระจาย: 2x² + 2x + 3x + 3 = 2x² + 5x + 3', 3));
  out.push(fcTF('3x² + 7x + 2 = (3x + 2)(x + 1)', false, 'กระจายได้ 3x² + 5x + 2 ที่ถูกคือ (3x + 1)(x + 2)', 5));
  { const [a, b, c, d] = fcAx(); out.push(fcNum('mid', { q: `(${pnStr(fcL(a, b))})(${pnStr(fcL(c, d))}) กระจายแล้ว สัมประสิทธิ์ของ x คือเท่าใด (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)`, a: a * d + b * c, hint: `${a}x × ${pnNum(d)} + ${pnNum(b)} × ${c}x`, sig: 'md' + a + b + c + d, diff: 4 })); }
  out.push(fcOpt('lead', { q: '2x² − 8x + 6 แยกตัวประกอบให้สมบูรณ์ได้ข้อใด', opts: ['2(x − 1)(x − 3)', '(2x − 2)(x − 3)', '2(x + 1)(x + 3)'], right: '2(x − 1)(x − 3)', plain: 1, hint: 'ดึง 2 ออกก่อน: 2(x² − 4x + 3)', sig: 'ld', diff: 6 }));
  return out.filter(q => q.a == null || (Number.isFinite(q.a) && q.a !== 0)); };

/* ⑭–⑮ กำลังสองสมบูรณ์ */
const fcPS = sg => { const out = [];
  for (let i = 0; i < 3; i++) { const n = fcR(1, 9) * sg, S = fcQ(1, 2 * n, n * n), R = `(x ${sg > 0 ? '+' : '−'} ${Math.abs(n)})²`;
    out.push(fcOpt('ps', { q: `แยกตัวประกอบ ${S}`, opts: [R, `(x ${sg > 0 ? '−' : '+'} ${Math.abs(n)})²`, fcXX(n, -n)], right: R, hint: `${n * n} = ${Math.abs(n)}² และ ${Math.abs(2 * n)}x = 2 × x × ${Math.abs(n)}`, sig: 'ps' + n, diff: 1 + 2 * i })); }
  const n = fcR(2, 9) * sg, m = fcR(2, 4);
  out.push(fcNum('box', { q: `x² ${sg > 0 ? '+' : '−'} ${Math.abs(2 * n)}x + ${n * n} = (x ${sg > 0 ? '+' : '−'} □)² ช่อง □ คือเท่าใด`, a: Math.abs(n), hint: `√${n * n}`, sig: 'bx' + n, diff: 2 }));
  out.push(fcNum('c', { q: `x² ${sg > 0 ? '+' : '−'} ${Math.abs(2 * n)}x + □ เป็นกำลังสองสมบูรณ์ ช่อง □ คือเท่าใด`, a: n * n, hint: `(ครึ่งหนึ่งของ ${Math.abs(2 * n)})²`, sig: 'cc' + n, diff: 4 }));
  out.push(fcOpt('is', { q: 'ข้อใดเป็นกำลังสองสมบูรณ์', opts: [fcQ(1, 2 * n, n * n), fcQ(1, n, n * n), fcQ(1, 2 * n, -n * n)], right: fcQ(1, 2 * n, n * n), hint: 'พจน์กลางต้องเป็น 2 เท่าของ x × √(ค่าคงตัว) และค่าคงตัวต้องเป็นบวก', sig: 'is' + n, diff: 3 }));
  out.push(fcOpt('ax', { q: `แยกตัวประกอบ ${fcQ(m * m, 2 * m * n, n * n)}`, opts: [`(${pnStr(fcL(m, n))})²`, `(${pnStr(fcL(m * m, n))})²`, fcF(1, fcL(m, n), fcL(m, -n))], right: `(${pnStr(fcL(m, n))})²`, hint: `${m * m}x² = (${m}x)² และ ${n * n} = ${Math.abs(n)}²`, sig: 'ax' + m + n, diff: 6 }));
  out.push(fcTF(`x² ${sg > 0 ? '+' : '−'} ${Math.abs(n)}x + ${n * n} = (x ${sg > 0 ? '+' : '−'} ${Math.abs(n)})²`, false, `พจน์กลางต้องเป็น ${Math.abs(2 * n)}x`, 4));
  out.push(fcNum('mental', { q: sg > 0 ? `ใช้กำลังสองสมบูรณ์คิดเร็ว: 21² = 20² + 2(20)(1) + 1² = □ ช่อง □ คือเท่าใด` : `ใช้กำลังสองสมบูรณ์คิดเร็ว: 19² = 20² − 2(20)(1) + 1² = □ ช่อง □ คือเท่าใด`, a: sg > 0 ? 441 : 361, hint: sg > 0 ? '400 + 40 + 1' : '400 − 40 + 1', sig: 'mt' + sg, diff: 5 }));
  out.push(fcOpt('err', { q: `นักเรียนเขียน (x ${sg > 0 ? '+' : '−'} ${Math.abs(n)})² = x² + ${n * n} ผิดตรงไหน`, opts: [`ลืมพจน์กลาง ${sg > 0 ? '+' : '−'}${Math.abs(2 * n)}x`, 'ถูกแล้ว', 'ค่าคงตัวต้องเป็น ' + Math.abs(2 * n)], right: `ลืมพจน์กลาง ${sg > 0 ? '+' : '−'}${Math.abs(2 * n)}x`, plain: 1, hint: '(a + b)² = a² + 2ab + b²', sig: 'er' + n, diff: 5 }));
  return out; };
const fcG14 = () => fcPS(1), fcG15 = () => fcPS(-1);

/* ⑯ ผลต่างของกำลังสอง */
const fcG16 = () => { const out = [];
  for (let i = 0; i < 3; i++) { const n = fcR(1, 12), R = fcF(1, fcL(1, n), fcL(1, -n));
    out.push(fcOpt('ds', { q: `แยกตัวประกอบ ${fcQ(1, 0, -n * n)}`, opts: [R, `(x − ${n})²`, `(x + ${n})²`], right: R, hint: `${n * n} = ${n}² ใช้ a² − b² = (a + b)(a − b)`, sig: 'ds' + n, diff: 1 + i })); }
  const n = fcR(2, 9), m = fcR(2, 5), k = fcR(2, 3);
  out.push(fcNum('box', { q: `x² − ${n * n} = (x + □)(x − □) ช่อง □ คือเท่าใด`, a: n, hint: `√${n * n}`, sig: 'bx' + n, diff: 1 }));
  out.push(fcOpt('ax', { q: `แยกตัวประกอบ ${fcQ(m * m, 0, -n * n)}`, opts: [fcF(1, fcL(m, n), fcL(m, -n)), fcF(1, fcL(m * m, n), fcL(1, -n)), `(${pnStr(fcL(m, -n))})²`], right: fcF(1, fcL(m, n), fcL(m, -n)), hint: `${m * m}x² = (${m}x)²`, sig: 'ax' + m + n, diff: 4 }));
  out.push(fcOpt('sum', { q: 'x² + 9 แยกตัวประกอบ (สัมประสิทธิ์จำนวนเต็ม) ได้หรือไม่', opts: ['ไม่ได้ เป็นผลบวกของกำลังสอง ไม่ใช่ผลต่าง', '(x + 3)(x − 3)', '(x + 3)²'], right: 'ไม่ได้ เป็นผลบวกของกำลังสอง ไม่ใช่ผลต่าง', plain: 1, hint: 'กระจาย (x + 3)(x − 3) ได้ x² − 9', sig: 'sm', diff: 5 }));
  out.push(fcNum('mental', { q: `ใช้ผลต่างกำลังสองคิดเร็ว: ${50 + n}² − ${50 - n}² = □ ช่อง □ คือเท่าใด`, a: 200 * n, hint: `(${50 + n} + ${50 - n})(${50 + n} − ${50 - n}) = 100 × ${2 * n}`, sig: 'mt' + n, diff: 6 }));
  out.push(fcOpt('gcf', { q: `แยกตัวประกอบ ${fcQ(k, 0, -k * n * n)} ให้สมบูรณ์`, opts: [fcF(k, fcL(1, n), fcL(1, -n)), fcF(k, fcQ(1, 0, -n * n) && pnQuad(1, 0, -n * n)), fcF(1, fcL(k, n), fcL(k, -n))], right: fcF(k, fcL(1, n), fcL(1, -n)), hint: `ดึง ${k} ออกก่อน แล้วแยก x² − ${n * n}`, sig: 'gc' + k + n, diff: 6 }));
  out.push(fcTF(`x² − ${n * n} = (x − ${n})²`, false, `(x − ${n})² = x² − ${2 * n}x + ${n * n} ที่ถูกคือ (x + ${n})(x − ${n})`, 3));
  out.push(fcNum('area', { q: `กระดาษสี่เหลี่ยมจัตุรัสด้าน ${10 + n} ซม. ตัดมุมออกเป็นสี่เหลี่ยมจัตุรัสด้าน ${n} ซม. เหลือพื้นที่กี่ตารางเซนติเมตร (ใช้ a² − b²)`, a: (10 + n) * (10 + n) - n * n, unit: 'ตร.ซม.', hint: `(${10 + n} + ${n})(${10 + n} − ${n})`, sig: 'ar' + n, diff: 5 }));
  return out; };

/* ⑰ เลือกวิธี */
const FC_M = ['ดึงตัวประกอบร่วม', 'หาสองจำนวน (คูณได้ c บวกได้ b)', 'กำลังสองสมบูรณ์', 'ผลต่างของกำลังสอง'];
const fcG17 = () => { const n = fcR(2, 9), p = fcR(1, 6), q = fcR(2, 7), k = fcR(2, 5);
  const its = [[fcQ(k, k * p, 0), 0], [fcQ(1, 2 * p + 1 + q, p * (p + 1 + q)), 1], [fcQ(1, 2 * n, n * n), 2], [fcQ(1, 0, -n * n), 3]];
  const out = its.map(([S, i], j) => fcOpt('m', { q: `${S} ควรแยกตัวประกอบด้วยวิธีใดเป็นหลัก`, opts: [FC_M[i], ...shuffle(FC_M.filter((_, x) => x !== i)).slice(0, 2)], right: FC_M[i], plain: 1, hint: ['ทุกพจน์มีตัวร่วม', 'สามพจน์ แต่ไม่ใช่กำลังสองสมบูรณ์', 'พจน์แรกและพจน์ท้ายเป็นกำลังสอง พจน์กลาง = 2ab', 'สองพจน์ กำลังสองลบกำลังสอง'][i], sig: 'm' + i + S, diff: 1 + j }));
  out.push(fcOpt('first', { q: `${fcQ(k, 0, -k * n * n)} ควรทำอะไรก่อน`, opts: [`ดึง ${k} ออกก่อน แล้วใช้ผลต่างกำลังสอง`, 'ใช้กำลังสองสมบูรณ์', 'แยกไม่ได้'], right: `ดึง ${k} ออกก่อน แล้วใช้ผลต่างกำลังสอง`, plain: 1, hint: 'ตรวจหาตัวประกอบร่วมก่อนเสมอ', sig: 'f' + k + n, diff: 4 }));
  out.push(fcOpt('full', { q: `แยกตัวประกอบ ${pnStr(pnMul(pnM(k), pnQuad(1, p + q, p * q)))} ให้สมบูรณ์`, opts: [fcF(k, fcL(1, p), fcL(1, q)), fcF(1, fcL(k, p), fcL(1, q * k)), fcF(k, pnQuad(1, p + q, p * q))], right: fcF(k, fcL(1, p), fcL(1, q)), hint: `ดึง ${k} แล้วแยกต่อ`, sig: 'fu' + k + p + q, diff: 5 }));
  out.push(fcOpt('x3', { q: `แยกตัวประกอบ x³ − ${n * n}x ให้สมบูรณ์`, opts: [fcF(1, pnX(1), fcL(1, n), fcL(1, -n)), fcF(1, pnX(1), pnQuad(1, 0, -n * n)), fcF(1, fcL(1, n), fcL(1, -n))], right: fcF(1, pnX(1), fcL(1, n), fcL(1, -n)), hint: `x(x² − ${n * n}) แล้วแยกต่อ`, sig: 'x3' + n, diff: 6 }));
  out.push(fcTF(`2x² − 18 = 2(x² − 9) แยกตัวประกอบสมบูรณ์แล้ว`, false, 'x² − 9 ยังแยกได้อีกเป็น (x + 3)(x − 3)', 4));
  out.push(fcOpt('none', { q: 'ข้อใดแยกตัวประกอบ (สัมประสิทธิ์จำนวนเต็ม) ไม่ได้', opts: ['x² + 16', 'x² − 16', 'x² + 8x + 16'], right: 'x² + 16', plain: 1, hint: 'ผลบวกของกำลังสอง', sig: 'nn', diff: 5 }));
  out.push(fcOpt('sq2', { q: `x² − ${2 * n}x + ${n * n} กับ x² − ${n * n} แยกตัวประกอบได้ต่างกันอย่างไร`, opts: [`(x − ${n})² กับ (x + ${n})(x − ${n})`, `ได้เหมือนกัน`, `(x + ${n})² กับ (x − ${n})²`], right: `(x − ${n})² กับ (x + ${n})(x − ${n})`, plain: 1, hint: 'กำลังสองสมบูรณ์ vs ผลต่างกำลังสอง', sig: 's2' + n, diff: 6 }));
  return out; };

/* ⑱ โจทย์ประยุกต์และผสม */
const fcG18 = () => { const p = fcR(2, 6), q = p + fcR(1, 5), x = fcR(3, 8), n = fcR(2, 6), w = fcR(2, 6);
  return [
    fcOpt('rect', { q: `สี่เหลี่ยมผืนผ้ามีพื้นที่ ${fcQ(1, p + q, p * q)} ตารางหน่วย และกว้าง (x + ${p}) หน่วย ยาวเท่าใด`, opts: [pnStr(fcL(1, q)), pnStr(fcL(1, p * q)), pnStr(fcL(1, p + q))], right: pnStr(fcL(1, q)), hint: 'แยกตัวประกอบพื้นที่', sig: 'r' + p + q, diff: 1 }),
    fcNum('val', { q: `สี่เหลี่ยมผืนผ้ามีพื้นที่ ${fcQ(1, p + q, p * q)} และกว้าง (x + ${p}) ถ้า x = ${x} ด้านยาวยาวกี่หน่วย`, a: x + q, hint: `ยาว = x + ${q}`, sig: 'v' + p + q + x, diff: 3 }),
    fcOpt('sq', { q: `สี่เหลี่ยมจัตุรัสมีพื้นที่ ${fcQ(1, 2 * n, n * n)} ตารางหน่วย ด้านยาวเท่าใด`, opts: [pnStr(fcL(1, n)), pnStr(fcL(1, n * n)), pnStr(fcL(2, n))], right: pnStr(fcL(1, n)), hint: 'กำลังสองสมบูรณ์', sig: 'sq' + n, diff: 2 }),
    fcNum('calc', { q: `คำนวณ ${100 + n}² − ${100 - n}² โดยใช้ผลต่างกำลังสอง`, a: 400 * n, hint: `(${100 + n} + ${100 - n})(${100 + n} − ${100 - n})`, sig: 'c' + n, diff: 4 }),
    fcOpt('rearr', { q: `จัดรูปแล้วแยกตัวประกอบ: x² + ${p + q}x = −${p * q}`, opts: [`${fcXX(p, q)} = 0`, `${fcXX(-p, -q)} = 0`, `x(x + ${p + q}) = ${p * q}`], right: `${fcXX(p, q)} = 0`, hint: `ย้าย −${p * q} มาทางซ้าย`, sig: 'ra' + p + q, diff: 4 }),
    fcOpt('multi', { q: `แยกตัวประกอบ ${pnStr(pnMul(pnX(w), pnQuad(1, 0, -n * n)))} ให้สมบูรณ์`, opts: [fcF(1, pnX(w), fcL(1, n), fcL(1, -n)), fcF(1, pnX(w), pnQuad(1, 0, -n * n)), fcF(w, fcL(1, n), fcL(1, -n))], right: fcF(1, pnX(w), fcL(1, n), fcL(1, -n)), hint: `ดึง ${w}x แล้วใช้ผลต่างกำลังสอง`, sig: 'mu' + w + n, diff: 5 }),
    fcNum('box3', { q: `กล่องมีปริมาตร x³ + ${p + q}x² + ${p * q}x ลูกบาศก์หน่วย สูง x หน่วย ฐานกว้าง (x + ${p}) ยาว (x + □) ช่อง □ คือเท่าใด`, a: q, hint: `x(x² + ${p + q}x + ${p * q})`, sig: 'b3' + p + q, diff: 6 }),
    fcOpt('err', { q: `นักเรียนแยก ${fcQ(1, -(p + q), p * q)} = ${fcXX(p, -q)} ผิดตรงไหน`, opts: [`ผลคูณ ${p} × (−${q}) ติดลบ แต่ค่าคงตัวเป็นบวก ที่ถูกคือ ${fcXX(-p, -q)}`, 'ถูกแล้ว', `ต้องเป็น ${fcXX(p, q)}`], right: `ผลคูณ ${p} × (−${q}) ติดลบ แต่ค่าคงตัวเป็นบวก ที่ถูกคือ ${fcXX(-p, -q)}`, plain: 1, hint: 'ตรวจด้วยการกระจาย', sig: 'er' + p + q, diff: 5 }),
    fcNum('path', { q: `สนามสี่เหลี่ยมจัตุรัสด้าน x เมตร ล้อมด้วยทางเดินกว้าง ${n} เมตรรอบด้าน พื้นที่ทางเดินคือ (x + ${2 * n})² − x² = ${4 * n}x + □ ช่อง □ คือเท่าใด`, a: 4 * n * n, hint: `กระจาย (x + ${2 * n})² แล้วลบ x²`, sig: 'pa' + n, diff: 6 }),
    fcOpt('cmp', { q: `(${fcQ(1, p + q, p * q)}) − (${fcQ(1, 0, -q * q)}) แยกตัวประกอบร่วมได้ข้อใด`, opts: [`${fcB(fcL(1, q))}[(x + ${p}) − (x − ${q})] = ${fcB(fcL(1, q))}(${p + q})`, `(x + ${q})(x − ${q})`, `(x + ${p})(x + ${q}) − x`], right: `${fcB(fcL(1, q))}[(x + ${p}) − (x − ${q})] = ${fcB(fcL(1, q))}(${p + q})`, plain: 1, hint: `ทั้งสองแยกได้แล้วมี (x + ${q}) เป็นตัวร่วม`, sig: 'cm' + p + q, diff: 7 })
  ]; };

/* =========================================================
   lessons (teach pages come from m2fd.js)
   ========================================================= */
const LF11 = (no, place, title, short, goal, game) => ({ id: 9100 + no, no, place, title, short, tone: TONES5[(no + 4) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M2C11 = [
  LF11(1, 'ห้องทบทวน', 'การทบทวนเอกนามและพหุนาม', 'ทบทวนพหุนาม', 'ตัวแปร สัมประสิทธิ์ ดีกรี พจน์ และพจน์ที่คล้ายกัน', fcG1),
  LF11(2, 'ห้องบวกลบ', 'การบวกและลบพหุนาม', 'บวกลบพหุนาม', 'รวมพจน์ที่คล้ายกัน เปลี่ยนเครื่องหมายเมื่อลบ และจัดรูปเรียงดีกรี', fcG2),
  LF11(3, 'ห้องกระจาย', 'การคูณเอกนามกับพหุนาม', 'เอกนาม × พหุนาม', 'ใช้สมบัติการแจกแจงคูณทุกพจน์ในวงเล็บ', fcG3),
  LF11(4, 'ห้องสองวงเล็บ', 'การคูณพหุนามกับพหุนาม', 'พหุนาม × พหุนาม', 'กระจายสองวงเล็บครบทุกคู่ เห็นว่าพจน์กลางมาจากผลบวก พจน์ท้ายมาจากผลคูณ', fcG4),
  LF11(5, 'ห้องย้อนกลับ', 'ความหมายของการแยกตัวประกอบ', 'ความหมาย', 'เขียนพหุนามเป็นผลคูณของพหุนามที่ดีกรีต่ำกว่า และตรวจด้วยการกระจายกลับ', fcG5),
  LF11(6, 'ห้องตัวร่วม', 'การแยกตัวประกอบด้วยสมบัติการแจกแจง', 'ดึงตัวร่วม', 'ดึงตัวประกอบร่วมออกจากทุกพจน์ รวมถึงวงเล็บที่เป็นตัวร่วม', fcG6),
  LF11(7, 'ห้อง ห.ร.ม.', 'การหาตัวประกอบร่วมมาก', 'ห.ร.ม.', 'หา ห.ร.ม. ของตัวเลขและตัวแปร แล้วแยกตัวประกอบให้สมบูรณ์', fcG7),
  LF11(8, 'ห้องเครื่องหมายลบ', 'การแยกตัวประกอบเมื่อมีเครื่องหมายลบ', 'ดึงตัวลบ', 'ดึงจำนวนลบออกเป็นตัวประกอบร่วม และเปลี่ยนเครื่องหมายทุกพจน์ในวงเล็บ', fcG8),
  LF11(9, 'ห้องคู่บวก', 'แยกตัวประกอบ x² + bx + c เมื่อ c เป็นบวก', 'c บวก', 'หาสองจำนวนที่คูณได้ c บวกได้ b (บวกทั้งคู่)', fcG9),
  LF11(10, 'ห้องคู่ต่างสี', 'แยกตัวประกอบ x² + bx + c เมื่อ c เป็นลบ', 'c ลบ', 'ผลคูณลบ: สองจำนวนเครื่องหมายต่างกัน ดูผลบวกว่าตัวไหนมีค่ามากกว่า', fcG10),
  LF11(11, 'ห้องคู่ลบ', 'แยกตัวประกอบเมื่อ b เป็นลบ', 'b ลบ', 'ผลคูณบวกผลบวกลบ: ลบทั้งคู่ · ผลคูณลบผลบวกลบ: ตัวลบมีค่าสัมบูรณ์มากกว่า', fcG11),
  LF11(12, 'ห้องเลือกคู่', 'แยกตัวประกอบเมื่อมีหลายคู่จำนวนที่เป็นไปได้', 'หลายคู่', 'ไล่คู่ตัวประกอบอย่างเป็นระบบ เลือกคู่ที่ตรงเงื่อนไข และรู้ว่าเมื่อไรแยกไม่ได้', fcG12),
  LF11(13, 'ห้องแยกพจน์กลาง', 'แยกตัวประกอบ ax² + bx + c เมื่อ a ≠ 1', 'ax² + bx + c', 'หาสองจำนวนที่คูณได้ ac บวกได้ b แยกพจน์กลาง แล้วจัดกลุ่ม', fcG13),
  LF11(14, 'ห้องจัตุรัส', 'การแยกตัวประกอบกำลังสองสมบูรณ์', 'กำลังสองสมบูรณ์', 'สังเกตรูป a² + 2ab + b² = (a + b)²', fcG14),
  LF11(15, 'ห้องจัตุรัสลบ', 'กำลังสองสมบูรณ์ที่มีเครื่องหมายลบ', 'กำลังสองสมบูรณ์ (ลบ)', 'สังเกตรูป a² − 2ab + b² = (a − b)²', fcG15),
  LF11(16, 'ห้องตัดมุม', 'การแยกตัวประกอบผลต่างของกำลังสอง', 'ผลต่างกำลังสอง', 'สังเกตรูป a² − b² = (a + b)(a − b) และรู้ว่า a² + b² แยกไม่ได้', fcG16),
  LF11(17, 'ห้องเลือกเครื่องมือ', 'การวิเคราะห์และเลือกวิธีแยกตัวประกอบ', 'เลือกวิธี', 'ดูโจทย์แล้วเลือก: ดึงตัวร่วมก่อนเสมอ แล้วใช้สูตรหรือหาสองจำนวน', fcG17),
  LF11(18, 'สำนักงานใหญ่', 'โจทย์ประยุกต์และโจทย์ผสม', 'ประยุกต์', 'แยกตัวประกอบหลายขั้น โจทย์พื้นที่ จัดรูปก่อนแยก และคิดเลขเร็วด้วยสูตร', fcG18)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const EXAM_M2C11 = xrot([
  { q: 'ดีกรีของพหุนาม 7x² − 3x + 11 คือเท่าใด', opts: ['2', '3', '1', '7'], a: 0 },
  { q: '(4x² − 2x + 5) − (x² − 6x + 1) เท่ากับข้อใด', opts: ['3x² + 4x + 4', '3x² − 8x + 4', '5x² − 8x + 6', '3x² + 4x + 6'], a: 0 },
  { q: '(x + 7)(x − 2) เท่ากับข้อใด', opts: ['x² + 5x − 14', 'x² − 5x − 14', 'x² + 9x − 14', 'x² − 14'], a: 0 },
  { q: 'ข้อใดอยู่ในรูปการแยกตัวประกอบ', opts: ['(x + 4)(x − 1)', 'x(x + 3) − 4', 'x² + 3x − 4', 'x² + 3(x − 1)'], a: 0 },
  { q: 'แยกตัวประกอบ 9x² + 15x', opts: ['3x(3x + 5)', '3(3x² + 5x)', 'x(9x + 15)', '9x(x + 15)'], a: 0 },
  { q: 'แยกตัวประกอบ −4x + 20', opts: ['−4(x − 5)', '−4(x + 5)', '4(x − 5)', '−4(x − 20)'], a: 0 },
  { q: 'แยกตัวประกอบ x² + 9x + 20', opts: ['(x + 4)(x + 5)', '(x + 2)(x + 10)', '(x − 4)(x − 5)', '(x + 1)(x + 20)'], a: 0 },
  { q: 'แยกตัวประกอบ x² + 3x − 28', opts: ['(x + 7)(x − 4)', '(x − 7)(x + 4)', '(x + 14)(x − 2)', '(x − 7)(x − 4)'], a: 0 },
  { q: 'แยกตัวประกอบ x² − 11x + 24', opts: ['(x − 3)(x − 8)', '(x + 3)(x + 8)', '(x − 4)(x − 6)', '(x − 2)(x − 12)'], a: 0 },
  { q: 'แยกตัวประกอบ x² − 2x − 35', opts: ['(x − 7)(x + 5)', '(x + 7)(x − 5)', '(x − 7)(x − 5)', '(x − 35)(x + 1)'], a: 0 },
  { q: 'x² + 2x + 7 แยกตัวประกอบเป็น (x + p)(x + q) ที่ p, q เป็นจำนวนเต็มได้หรือไม่', opts: ['ไม่ได้', '(x + 1)(x + 7)', '(x − 1)(x − 7)', '(x + 7)(x − 1)'], a: 0 },
  { q: 'แยกตัวประกอบ 3x² + 10x + 8', opts: ['(3x + 4)(x + 2)', '(3x + 2)(x + 4)', '(3x + 8)(x + 1)', '(x + 4)(x + 2)'], a: 0 },
  { q: 'แยกตัวประกอบ x² + 14x + 49', opts: ['(x + 7)²', '(x − 7)²', '(x + 7)(x − 7)', '(x + 49)(x + 1)'], a: 0 },
  { q: 'แยกตัวประกอบ 4x² − 12x + 9', opts: ['(2x − 3)²', '(2x + 3)²', '(4x − 3)(x − 3)', '(2x − 3)(2x + 3)'], a: 0 },
  { q: 'แยกตัวประกอบ 25x² − 36', opts: ['(5x + 6)(5x − 6)', '(5x − 6)²', '(25x + 6)(x − 6)', 'แยกไม่ได้'], a: 0 },
  { q: 'แยกตัวประกอบ 3x² − 48 ให้สมบูรณ์', opts: ['3(x + 4)(x − 4)', '3(x² − 16)', '(3x + 4)(x − 4)', '3(x − 4)²'], a: 0 },
  { q: 'แยกตัวประกอบ x³ − 25x ให้สมบูรณ์', opts: ['x(x + 5)(x − 5)', 'x(x² − 25)', '(x + 5)(x − 5)', 'x(x − 5)²'], a: 0 },
  { q: 'สี่เหลี่ยมผืนผ้ามีพื้นที่ x² + 10x + 21 ตารางหน่วย กว้าง (x + 3) หน่วย ยาวเท่าใด', opts: ['x + 7', 'x + 18', 'x + 21', 'x + 10'], a: 0 },
  { q: '87² − 13² มีค่าเท่าใด', opts: ['7,400', '5,476', '7,569', '74'], a: 0 },
  { q: 'นักเรียนเขียน x² − 10x + 25 = (x − 5)(x + 5) ข้อใดถูก', opts: ['ผิด ที่ถูกคือ (x − 5)²', 'ถูกแล้ว', 'ผิด ที่ถูกคือ (x + 5)²', 'ผิด แยกไม่ได้'], a: 0 }
].map(x => ({ ...x })), 4);
LESSONS_M2C11.push({ id: 9119, boss: true, place: 'รังจอมโจรตัวประกอบ', title: 'ด่านบอส: ม.2 บทที่ 11 การแยกตัวประกอบของพหุนามดีกรีสอง', short: 'ด่านบอส · ข้อสอบ', tone: 'orange',
  goal: 'ตอบคำถามเรื่องการแยกตัวประกอบ 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อจับจอมโจรตัวประกอบ',
  exam: EXAM_M2C11, pass: 16, bossName: 'จอมโจรตัวประกอบ', bossPal: 'orange', emblem: '( )', bossKind: 'owlthief',
  winLine: 'จับจอมโจรตัวประกอบได้แล้ว! แยกได้ทุกรูปแบบ แถมตรวจด้วยการกระจายกลับ', loseLine: 'จอมโจรตัวประกอบยังหนีไปได้ ลองทวนการหาสองจำนวนที่คูณได้ c บวกได้ b อีกนิดแล้วมาไล่จับใหม่นะ!' });
