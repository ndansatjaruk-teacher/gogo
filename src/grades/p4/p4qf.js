/* =========================================================
   v415 (ผู้ใช้ขอ: ทำเกมเสริม ป.4 ที่เหลือ) แบบฝึกหัดเสริม ป.4 บทที่ 6 เศษส่วน (ด่าน 1421–1438) · Q.addPlay · คำนำหน้า q4f · ชนิดเกม c4f*
   1421 c4fShade  ระบายพาย/แถบ/อินทผลัมให้ได้เศษส่วน → อ่าน → ส่วนที่ไม่ระบาย
   1422 c4fOne    แตะการ์ดเศษส่วนทุกใบที่เท่ากับ 1 (หลอก 4/5, 6/5)
   1423 c4fWhole  เรียงชิ้นเค้กใส่จานให้เต็มทีละวง (กดจำนวนชิ้นที่ถูก) → n/d = จำนวนนับ
   1424 c4fKind   แตะเศษส่วนแท้ / เศษเกิน (มี 5/5 เป็นกับดัก)
   1425 c4fMixed  แตะพายที่เต็มวงทีละวง → จำนวนคละ → การอ่าน
   1426 c4fConv   ตัดพายเต็มวงเป็นชิ้น (คละ → เศษเกิน) / รวมชิ้นเป็นวง (เศษเกิน → คละ)
   1427 c4fEqMul  แบ่งแต่ละช่องของแถบให้ได้ตัวส่วนที่ต้องการ → ตัวเศษใหม่ → วิธี
   1428 c4fEqDiv  รวมช่องของแถบทีละกลุ่มให้ได้ตัวส่วนที่ต้องการ
   1429 c4fLow    หารตัวเศษตัวส่วนด้วยตัวหารร่วม (÷2 ÷3 ÷5 ÷7) จนเป็นเศษส่วนอย่างต่ำ
   1430 c4fCmp    แบ่งแถบที่ตัวส่วนน้อยให้ตัวส่วนเท่ากัน → > < =
   1431 c4fCmpMix แตะเศษเกินเปลี่ยนเป็นจำนวนคละ → > < =
   1432 c4fOrder  แตะเรียงจากน้อยไปมาก ปักหมุดบนเส้นจำนวน 0–3 → มากที่สุด
   1433 c4fAdd / 1434 c4fSub  แบ่งแถบให้ตัวส่วนเท่ากัน (ลบ: หยิบชิ้นออกจากขวา) → ผลลัพธ์ → อย่างต่ำ
   1435 c4fMixOp  จำนวนคละบวก/ลบ: กดขั้นตอนตามลำดับ (รวมเต็ม · รวมเศษ · ทด / กระจาย 1 วง)
   1436–1438 c4fWord1 / c4fWord2 / c4fWord3  โจทย์บวกลบเศษส่วน (ตัวส่วนเท่ากัน / เป็นพหุคูณ / จำนวนคละ) มีแถบช่วยคิด
   ไฟล์นี้อยู่หลัง p4qt.js
   ========================================================= */
const q4fG = (a, b) => b ? q4fG(b, a % b) : a;
const q4fLow = (n, d) => { const g = q4fG(n, d) || 1; return [n / g, d / g]; };
const q4fMx = (n, d) => { const k = Math.floor(n / d), r = n % d; return k ? (r ? `${k} ${r}/${d}` : `${k}`) : `${r}/${d}`; };
const q4fAns = (n, d) => { const [a, b] = q4fLow(n, d); return q4fMx(a, b); };
const q4fW = (n, d) => `เศษ${thaiWords(n)}ส่วน${thaiWords(d)}`;
const q4fO = (ans, wr) => ({ ans, opts: shuffle([ans, ...[...new Set(wr)].filter(w => w && w !== ans)].slice(0, 3)), wide: true });
const Q4F_C = ['#F2C66A', '#7FC8F0', '#F49AC1', '#9CCB5A', '#C9B4F2'];
const q4fSet = (k, c, from = 0) => Object.fromEntries(range(from, from + k - 1).map(i => [i, c]));
/* จำนวนคละ / เศษส่วนบนภาพ */
const q4fNum = (x, y, n, d, s = 28, c = '#2B2550', mixed = true) => { const k = Math.floor(n / d), r = n % d; if (!mixed || !k) return j3fFr(x, y, n, d, s, c); if (!r) return ad1T(x, y + s * .4, k, { s: s * 1.3, c });
  return ad1T(x - s * .6, y + s * .45, k, { s: s * 1.3, c }) + j3fFr(x + s * .45, y, r, d, s * .85, c); };
/* พายหลายวงแสดง n/d (วงละ d ชิ้น) */
const q4fPies = (n, d, x0, cy, R, gap, col, o = {}) => { let s = ''; const P = Math.max(1, Math.ceil(n / d)); for (let p = 0; p < P; p++) s += j3fPie(x0 + p * gap, cy, R, d, q4fSet(Math.min(d, n - p * d), col), o.tap ? { tap: o.tap + p + '_' } : {}); return s; };

Object.assign(AD1_GEN, Object.fromEntries(['c4fShade', 'c4fOne', 'c4fWhole', 'c4fKind', 'c4fMixed', 'c4fConv', 'c4fEqMul', 'c4fEqDiv', 'c4fLow', 'c4fCmp', 'c4fCmpMix', 'c4fOrder', 'c4fAdd', 'c4fSub', 'c4fMixOp', 'c4fWord1', 'c4fWord2', 'c4fWord3'].map(k => [k, i => [i, 0, i % 3]])));

/* แถบตัวส่วน d ระบาย n ชิ้น (cols = สีต่อชิ้น) */
const q4fBar = (x, y, w, h, d, cols, o = {}) => { let s = ''; for (let i = 0; i < d; i++) s += `<g${o.tap ? ` data-t="${o.tap}${i}" class="ad1-tap"` : ''}><rect x="${(x + i * w / d).toFixed(1)}" y="${y}" width="${(w / d).toFixed(1)}" height="${h}" fill="${cols[i] || '#FFFBEA'}" stroke="#8A6D1E" stroke-width="2"${o.x && o.x.includes(i) ? ' opacity=".25"' : ''}/>${o.x && o.x.includes(i) ? `<path d="M${(x + i * w / d + 4).toFixed(1)} ${y + 4} l${(w / d - 8).toFixed(1)} ${h - 8}" stroke="#E04D5E" stroke-width="3"/>` : ''}</g>`; return s; };
const q4fCols = (n, c) => Array.from({ length: n }, () => c);

/* สองเศษส่วน d2 = k × d1 (สุ่ม) */
const q4fPair = (op, lv) => { for (let t = 0; t < 300; t++) { const d1 = rnd(2, 5), k = rnd(2, lv === 2 ? 4 : 3), d2 = d1 * k, a = rnd(1, d1 - 1), b = rnd(1, d2 - 1), A = a * k;
    if (op === '+' && (lv < 2 ? A + b < d2 : A + b > d2 && A + b < 2 * d2)) return { d1, d2, k, a, b, A };
    if (op === '−' && A > b) return { d1, d2, k, a, b, A };
    if (op === 'c' && A !== b) return { d1, d2, k, a, b, A }; }
  return { d1: 2, d2: 4, k: 2, a: 1, b: 1, A: 2 }; };

/* 1433 / 1434 บวก ลบเศษส่วน (ตัวส่วนเป็นพหุคูณ) */
function q4fAddSub(op, r) { const lv = r.lv || 0, P = q4fPair(op, lv), { d1, d2, k, a, b, A } = P, R = op === '+' ? A + b : A - b, sw = rnd(0, 1) && op === '+', X = 60, W = 400;
  const e = op === '+' ? (sw ? `${b}/${d2} + ${a}/${d1}` : `${a}/${d1} + ${b}/${d2}`) : `${a}/${d1} − ${b}/${d2}`, low = q4fAns(R, d2);
  return { ready: false, init(st) { st.split = false; st.x = []; },
    ask: st => !st.ready ? (!st.split ? `${e} — ตัวส่วนไม่เท่ากัน แตะแถบที่ต้องแบ่งให้มีตัวส่วนเป็น ${d2}` : `แตะชิ้นสีเหลืองทีละชิ้นจากด้านขวา หยิบออก ${b} ชิ้น (${st.x.length}/${b})`) : st.done ? `${e} = ${low}` : st.step === 0 ? `${e} = □/${d2}` : 'เขียนเป็นเศษส่วนอย่างต่ำ (หรือจำนวนคละ)',
    hint: st => !st.ready ? (!st.split ? `${d2} = ${d1} × ${k} → แบ่งแต่ละช่องของแถบ ${a}/${d1} เป็น ${k} ส่วน` : 'หยิบชิ้นสีเหลืองที่อยู่ขวาสุดก่อน') : st.step === 0 ? `${a}/${d1} = ${A}/${d2}` : `หารตัวเศษและตัวส่วนด้วย ${q4fG(R, d2)}`,
    draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 36, e, { s: 22, ...QZ_BLU, w: 260 }), y1 = 84, y2 = 174;
      const top = st.split ? q4fBar(X, y1, W, 56, d2, q4fCols(A, Q4F_C[0]), { x: op === '−' ? st.x : [], tap: !st.ready && op === '−' ? 'x' : '' }) : `<g${st.ready ? '' : ' data-t="bA" class="ad1-tap"'}>${q4fBar(X, y1, W, 56, d1, q4fCols(a, Q4F_C[0]))}</g>`;
      s += top + ad1T(X + W + 50, y1 + 38, st.split ? `${A}/${d2}` : `${a}/${d1}`, { s: 22, c: '#8A5A1E' });
      if (op === '+') { s += `<g${st.ready ? '' : ' data-t="bB" class="ad1-tap"'}>${q4fBar(X, y2, W, 56, d2, q4fCols(b, Q4F_C[1]))}</g>` + ad1T(X + W + 50, y2 + 38, `${b}/${d2}`, { s: 22, c: '#1F5F94' });
        if (st.ready) s += q4fBar(X, 262, W, 44, d2, [...q4fCols(A, Q4F_C[0]), ...q4fCols(b, Q4F_C[1])]) + ad1T(X + W + 50, 292, st.done ? `${R}/${d2}` : '?', { s: 22, c: '#1E9C70' }); }
      else s += ad1T(300, y2 + 30, st.split ? `หยิบออก ${b}/${d2} = ${b} ชิ้น` : `ลบ ${b}/${d2}`, { s: 20, c: '#C2185B', th: 1 });
      return s; },
    tap(id, st) { if (st.ready) return; if (!st.split) { if (id !== 'bA') return { bad: `แถบนี้มีตัวส่วน ${d2} อยู่แล้ว — แบ่งแถบ ${a}/${d1}` }; st.split = true; sfx.pop && sfx.pop(4); if (op === '+') st.ready = true; return; }
      const i = +id.slice(1), want = A - 1 - st.x.length; if (i >= A) return { bad: 'ชิ้นนี้ไม่ได้ระบาย หยิบชิ้นสีเหลือง' }; if (i !== want) return { bad: 'หยิบชิ้นขวาสุดของสีเหลืองก่อน' }; st.x.push(i); sfx.pop && sfx.pop(st.x.length + 2); if (st.x.length === b) st.ready = true; },
    key: st => !st.split ? 'bA' : 'x' + (A - 1 - st.x.length), solve(st) { st.split = true; st.x = range(A - b, A - 1).reverse(); st.ready = true; },
    steps: [q4fO(String(R), [String(op === '+' ? a + b : Math.abs(a - b)), String(R + 1), String(R - 1 > 0 ? R - 1 : R + 2)]), ...(low !== `${R}/${d2}` ? [q4fO(low, [`${R}/${d2 + d1}`, op === '+' ? `${a + b}/${d1 + d2}` : `${Math.abs(a - b)}/${Math.abs(d2 - d1)}`, `${R}/${d1}`])] : [])].map((sp, i) => i === 0 ? { ...sp, opts: sp.opts.map(String) } : sp),
    dots: () => [], doneMsg: () => `ถูกต้อง! ${a}/${d1} = ${A}/${d2} → ${e} = ${R}/${d2}${low !== `${R}/${d2}` ? ` = ${low}` : ''}` }; }

/* 1436–1438 โจทย์ */
function q4fWord(kind, r) { const lv = r.lv || 0, nm = q4bNm(); let T;
  if (kind === 1) { const d = rnd(5, 10), a = rnd(1, d - 2), b = rnd(1, d - 1 - a);
    T = [{ L: [`${nm}ดื่มนมตอนเช้า ${a}/${d} กล่อง ตอนเย็น ${b}/${d} กล่อง`, 'รวมดื่มนมกี่กล่อง'], e: `${a}/${d} + ${b}/${d}`, w: [`${a}/${d} − ${b}/${d}`, `${a}/${d} + ${b}/${d + d}`], n: a + b, d, bars: [[a, b]] },
      { L: [`ผ้าผืนหนึ่ง ${nm}ตัดไปใช้ ${a + b}/${d} ของผืน`, `แล้วได้คืนมา ${b}/${d} ผืน จะใช้ไปจริงกี่ผืน`], e: `${a + b}/${d} − ${b}/${d}`, w: [`${a + b}/${d} + ${b}/${d}`, `${b}/${d} − ${a + b}/${d}`], n: a, d, bars: [[a + b, 0]] },
      { L: [`พิซซ่า 1 ถาด ${nm}กิน ${a}/${d} น้องกิน ${b}/${d}`, 'เหลือพิซซ่ากี่ส่วนของถาด'], e: `1 − ${a}/${d} − ${b}/${d}`, w: [`${a}/${d} + ${b}/${d}`, `1 − ${a}/${d}`], n: d - a - b, d, bars: [[a, b]] }][lv]; }
  else if (kind === 2) { const P = q4fPair(lv === 1 ? '−' : '+', lv === 2 ? 0 : 0), { d1, d2, a, b, A } = P, R = lv === 1 ? A - b : A + b;
    T = lv === 1 ? { L: [`น้ำในเหยือก ${a}/${d1} ลิตร เทใส่แก้ว ${b}/${d2} ลิตร`, 'เหลือน้ำในเหยือกกี่ลิตร'], e: `${a}/${d1} − ${b}/${d2}`, w: [`${a}/${d1} + ${b}/${d2}`, `${b}/${d2} − ${a}/${d1}`], n: R, d: d2, conv: `${a}/${d1} = ${A}/${d2}`, convW: [`${a}/${d1} = ${a}/${d2}`, `${a}/${d1} = ${A + 1}/${d2}`], bars: [[A, 0]] }
      : { L: [`${nm}เดิน ${a}/${d1} กิโลเมตร แล้ววิ่งต่ออีก ${b}/${d2} กิโลเมตร`, 'รวมระยะทางกี่กิโลเมตร'], e: `${a}/${d1} + ${b}/${d2}`, w: [`${a}/${d1} − ${b}/${d2}`, `${a + b}/${d1 + d2}`], n: R, d: d2, conv: `${a}/${d1} = ${A}/${d2}`, convW: [`${a}/${d1} = ${a}/${d2}`, `${a}/${d1} = ${a + b}/${d2}`], bars: [[A, b]] }; }
  else { const d = pick([3, 4, 5, 6, 8]), k1 = rnd(1, 4), k2 = rnd(1, 3), n1 = rnd(1, d - 1), n2 = rnd(1, d - 1), A = k1 * d + n1, B = k2 * d + n2;
    T = lv === 2 && A > B ? { L: [`เชือกยาว ${k1} ${n1}/${d} เมตร ตัดไป ${k2} ${n2}/${d} เมตร`, 'เหลือเชือกยาวกี่เมตร'], e: `${k1} ${n1}/${d} − ${k2} ${n2}/${d}`, w: [`${k1} ${n1}/${d} + ${k2} ${n2}/${d}`, `${k2} ${n2}/${d} − ${k1} ${n1}/${d}`], n: A - B, d, mixed: 1 }
      : { L: [`ทรายกองแรก ${k1} ${n1}/${d} ถัง กองที่สอง ${k2} ${n2}/${d} ถัง`, 'รวมทรายกี่ถัง'], e: `${k1} ${n1}/${d} + ${k2} ${n2}/${d}`, w: [`${k1} ${n1}/${d} − ${k2} ${n2}/${d}`, `${k1 + k2} ${n1 + n2}/${d + d}`], n: A + B, d, mixed: 1 }; }
  const ans = q4fAns(T.n, T.d), [ln, ld] = q4fLow(T.n, T.d), wr = [`${T.n}/${T.d + T.d}`, q4fMx(T.n + 1, T.d), q4fMx(Math.max(1, T.n - 1), T.d), `${ln + 1}/${ld}`].filter(w => w !== ans);
  return { ready: true,
    ask: st => st.done ? `${T.e} = ${ans}` : st.step === 0 ? `${T.L.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : T.conv && st.step === 1 ? 'ทำตัวส่วนให้เท่ากันก่อน: ข้อใดถูก' : 'คำตอบ (เศษส่วนอย่างต่ำ หรือจำนวนคละ)',
    hint: st => st.step === 0 ? (/เหลือ|ตัดไป|เท/.test(T.L.join('')) ? 'เหลือ / ใช้ไป → ลบ' : 'รวม → บวก') : T.conv && st.step === 1 ? 'คูณตัวเศษและตัวส่วนด้วยจำนวนเดียวกัน' : `ได้ ${T.n}/${T.d} แล้วทำให้อย่างต่ำ`,
    draw(st) { let s = q4Bg({ cactus: false }) + bmzStory(T.L, 6);
      if (T.bars) { const D = T.d; T.bars.forEach(([x, y]) => { s += q4fBar(80, 130, 440, 54, D, [...q4fCols(x, Q4F_C[0]), ...q4fCols(y, Q4F_C[1])]); }); s += ad1T(300, 214, `1 ส่วน = 1/${D}`, { s: 15, c: '#6B3E12', th: 1 }); }
      else { const Pn = Math.ceil(T.n / T.d), gap = Math.min(104, 520 / Pn); s += q4fPies(T.n, T.d, 300 - (Pn - 1) * gap / 2, 170, gap / 2 - 8, gap, Q4F_C[3]); }
      if (st.done) s += qzTag(300, 266, `${T.e} = ${ans}`, { s: 18, ...QZ_GRN, w: 360 }); return s; },
    steps: [q4fO(T.e, T.w), ...(T.conv ? [q4fO(T.conv, T.convW)] : []), q4fO(ans, wr)],
    dots: () => [], doneMsg: () => `ถูกต้อง! ${T.e} = ${ans}` }; }

Object.assign(AD1_GAMES, {
  /* 1421 ระบายให้ได้เศษส่วน */
  c4fShade(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 0 ? rnd(3, 8) : lv === 1 ? rnd(5, 10) : rnd(6, 10), n = rnd(1, d - 1), col = pick(Q4F_C);
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะระบาย${lv === 2 ? 'อินทผลัม' : 'ชิ้น'}ให้ได้ ${n}/${d} ของทั้งหมด (${st.on.length}/${n})` : st.done ? `${n}/${d} อ่านว่า ${q4fW(n, d)}` : st.step === 0 ? `${n}/${d} อ่านว่าอย่างไร` : 'ส่วนที่ไม่ได้ระบายเป็นเศษส่วนเท่าใด',
      hint: st => !st.ready ? `ทั้งหมดแบ่งเป็น ${d} ส่วนเท่า ๆ กัน ระบาย ${n} ส่วน` : st.step === 0 ? 'อ่านตัวเศษก่อน แล้วตามด้วยตัวส่วน' : `${d} − ${n} = ${d - n}`,
      draw(st) { let s = q4Bg({ cactus: false }); const F = Object.fromEntries(st.on.map(i => [i, col])), tap = st.ready ? '' : 'p';
        if (lv === 0) s += j3fPie(220, 178, 110, d, F, tap ? { tap } : {});
        else if (lv === 1) s += q4fBar(50, 140, 380, 80, d, F, { tap });
        else for (let i = 0; i < d; i++) { const x = 70 + (i % 5) * 76, y = 120 + Math.floor(i / 5) * 92, on = st.on.includes(i); s += `<g${tap ? ` data-t="p${i}" class="ad1-tap"` : ''}><rect x="${x - 34}" y="${y - 40}" width="68" height="80" rx="12" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#D8C9A0'}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="16" ry="24" fill="${on ? '#8A4A1E' : '#C98A4B'}"/></g>`; }
        return s + `<rect x="470" y="90" width="110" height="150" rx="16" fill="#fff" stroke="#E0D6B8" stroke-width="2"/>` + j3fFr(525, 160, n, d, 40, '#8A5A1E'); },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) { st.on = st.on.filter(x => x !== i); return; } if (st.on.length >= n) return { bad: `ระบายครบ ${n} ส่วนแล้ว` }; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === n) st.ready = true; },
      key: st => 'p' + range(0, d - 1).find(i => !st.on.includes(i)), solve(st) { st.on = range(0, n - 1); st.ready = true; },
      steps: [q4fO(q4fW(n, d), [q4fW(d, n), q4fW(n, d + 1), q4fW(d - n, d)].filter(w => w !== q4fW(n, d))), q4fO(`${d - n}/${d}`, [`${n}/${d}`, `${d}/${d - n}`, `${d - n}/${n}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ระบาย ${n}/${d} ไม่ได้ระบาย ${d - n}/${d}` }; },

  /* 1422 เศษส่วนที่เท่ากับ 1 */
  c4fOne(_i, _b, _m, r) { const lv = r.lv || 0; let C; do { C = range(1, 6).map(() => { const d = rnd(2, 9), t = rnd(0, 2); return t === 0 ? [d, d] : t === 1 ? [rnd(1, d - 1), d] : [d + rnd(1, 3), d]; }); } while (C.filter(([n, d]) => n === d).length < 2 || C.filter(([n, d]) => n !== d).length < 2 || new Set(C.map(c => c.join('/'))).size < 6);
    const T = C.map(([n, d], i) => n === d ? i : -1).filter(i => i >= 0);
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะการ์ดทุกใบที่มีค่าเท่ากับ 1 (${st.on.length}/${T.length})` : st.done ? 'ตัวเศษเท่ากับตัวส่วน → เท่ากับ 1' : st.step === 0 ? 'เศษส่วนที่เท่ากับ 1 มีลักษณะอย่างไร' : `${lv + 4}/${lv + 4} เท่ากับเท่าใด`,
      hint: st => !st.ready ? 'ระบายครบทุกส่วน = 1 ทั้งหมด' : 'ตัวเศษกับตัวส่วนเท่ากัน',
      draw(st) { let s = q4Bg({ cactus: false }); C.forEach(([n, d], j) => { const x = 20 + (j % 3) * 190, y = 18 + Math.floor(j / 3) * 150, on = st.on.includes(j) || (st.ready && n === d);
          s += j3Card(st.ready ? '' : 'c' + j, x, y, 176, 136, on, j3fFr(x + 52, y + 62, n, d, 30) + q4fBar(x + 96, y + 34, 64, 28, d, q4fCols(Math.min(n, d), Q4F_C[1])) + (n > d ? q4fBar(x + 96, y + 74, 64, 28, d, q4fCols(n - d, Q4F_C[1])) : '')); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1), [n, d] = C[j]; if (st.on.includes(j)) return; if (n !== d) return { bad: `${n}/${d} ${n < d ? 'ยังไม่เต็ม 1' : 'เกิน 1'} — ตัวเศษกับตัวส่วนไม่เท่ากัน` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === T.length) st.ready = true; },
      key: st => 'c' + T.find(j => !st.on.includes(j)), solve(st) { st.on = T.slice(); st.ready = true; },
      steps: [q4fO('ตัวเศษเท่ากับตัวส่วน', ['ตัวเศษมากกว่าตัวส่วน', 'ตัวเศษน้อยกว่าตัวส่วน']), { ans: '1', opts: ['0', '1', String(lv + 4), String(2 * (lv + 4))] }],
      dots: () => [], doneMsg: () => 'ถูกต้อง! ตัวเศษเท่ากับตัวส่วน มีค่าเท่ากับ 1' }; },

  /* 1423 เท่ากับจำนวนนับ */
  c4fWhole(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 0 ? rnd(2, 4) : rnd(3, 6), k = lv === 2 ? rnd(3, 5) : rnd(2, 3), n = k * d, B = shuffle([d, d + 1, d - 1 > 1 ? d - 1 : d + 2]);
    return { ready: false, init(st) { st.f = 0; },
      ask: st => !st.ready ? `เค้ก ${n} ชิ้น (จานละ ${d} ชิ้นจึงเต็ม 1 วง) — แตะปุ่มที่ถูกเพื่อเรียงใส่จานทีละวง` : st.done ? `${n}/${d} = ${k}` : `${n}/${d} เท่ากับเท่าใด`,
      hint: st => !st.ready ? `วงกลมแบ่งเป็น ${d} ส่วน ต้องใช้ ${d} ชิ้น` : `${n} ÷ ${d}`,
      draw(st) { let s = q4Bg({ cactus: false }); const gap = Math.min(110, 520 / k);
        for (let p = 0; p < k; p++) s += j3fPie(300 - (k - 1) * gap / 2 + p * gap, 120, Math.min(46, gap / 2 - 6), d, p < st.f ? q4fSet(d, Q4F_C[2]) : {}) + (p < st.f ? ad1T(300 - (k - 1) * gap / 2 + p * gap, 188, '1', { s: 18, c: '#1E9C70' }) : '');
        s += qzTag(300, 220, `ชิ้นเค้กที่เหลือ ${n - st.f * d} ชิ้น`, { s: 17, ...QZ_BLU, w: 240 });
        if (!st.ready) B.forEach((v, j) => { s += bvlBtn('b' + v, 40 + j * 180, 262, 160, 46, `ใส่ ${v} ชิ้น`, ['#2F7BC0', '#1E9C70', '#E5A92E'][j], 17); });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== d) return { bad: `วงกลมแบ่งเป็น ${d} ส่วน — ใส่ ${v} ชิ้น${v > d ? 'เกินวง' : 'ไม่เต็มวง'}` }; st.f++; sfx.pop && sfx.pop(st.f + 2); if (st.f === k) st.ready = true; },
      key: () => 'b' + d, solve(st) { st.f = k; st.ready = true; },
      steps: [{ ans: String(k), opts: [...new Set([k, n, d, k + 1])].sort((a, b) => a - b).map(String) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${n}/${d} = ${k} (เต็ม ${k} วง)` }; },

  /* 1424 เศษส่วนแท้ เศษเกิน */
  c4fKind(_i, _b, _m, r) { const lv = r.lv || 0, want = lv === 0 ? 'p' : 'i'; let C; do { C = range(1, 6).map((_, j) => { const d = rnd(3, 9), t = lv === 2 && j < 2 ? 2 : rnd(0, 1); return t === 0 ? [rnd(1, d - 1), d] : t === 1 ? [d + rnd(1, 5), d] : [d, d]; }); } while (new Set(C.map(c => c.join('/'))).size < 6 || C.filter(([n, d]) => (n < d) === (want === 'p')).length < 2 || C.filter(([n, d]) => (n < d) !== (want === 'p')).length < 2);
    C = shuffle(C); const T = C.map(([n, d], i) => (n < d) === (want === 'p') ? i : -1).filter(i => i >= 0), W = want === 'p' ? 'เศษส่วนแท้' : 'เศษเกิน';
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะ${W}ทุกใบ (${st.on.length}/${T.length})` : st.done ? (want === 'p' ? 'เศษส่วนแท้ ตัวเศษน้อยกว่าตัวส่วน' : 'เศษเกิน ตัวเศษมากกว่าหรือเท่ากับตัวส่วน') : `${W}คือเศษส่วนแบบใด`,
      hint: () => want === 'p' ? 'ตัวเศษน้อยกว่าตัวส่วน (น้อยกว่า 1)' : 'ตัวเศษมากกว่าหรือเท่ากับตัวส่วน (5/5 ก็เป็นเศษเกิน)',
      draw(st) { let s = q4Bg({ cactus: false }); C.forEach(([n, d], j) => { const x = 20 + (j % 3) * 190, y = 18 + Math.floor(j / 3) * 150, on = st.on.includes(j) || (st.ready && T.includes(j));
          s += j3Card(st.ready ? '' : 'c' + j, x, y, 176, 136, on, j3fFr(x + 88, y + 62, n, d, 34)); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1), [n, d] = C[j]; if (st.on.includes(j)) return; if (!T.includes(j)) return { bad: `${n}/${d} ${n < d ? 'ตัวเศษน้อยกว่าตัวส่วน เป็นเศษส่วนแท้' : 'ตัวเศษไม่น้อยกว่าตัวส่วน เป็นเศษเกิน'}` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === T.length) st.ready = true; },
      key: st => 'c' + T.find(j => !st.on.includes(j)), solve(st) { st.on = T.slice(); st.ready = true; },
      steps: [want === 'p' ? q4fO('ตัวเศษน้อยกว่าตัวส่วน', ['ตัวเศษมากกว่าหรือเท่ากับตัวส่วน', 'ตัวเศษเท่ากับตัวส่วนเท่านั้น']) : q4fO('ตัวเศษมากกว่าหรือเท่ากับตัวส่วน', ['ตัวเศษน้อยกว่าตัวส่วน', 'ตัวเศษมากกว่าตัวส่วนเท่านั้น'])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${W} ${want === 'p' ? 'ตัวเศษน้อยกว่าตัวส่วน' : 'ตัวเศษมากกว่าหรือเท่ากับตัวส่วน'}` }; },

  /* 1425 จำนวนคละ */
  c4fMixed(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(3, lv ? 8 : 6), k = rnd(1, lv === 2 ? 3 : 2), n = rnd(1, d - 1), P = shuffle(range(0, k));
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะพายที่เต็มวงทีละวง (${st.on.length}/${k})` : st.done ? `${k} ${n}/${d} อ่านว่า ${thaiWords(k)} ${q4fW(n, d)}` : st.step === 0 ? 'เขียนเป็นจำนวนคละได้อย่างไร' : 'อ่านว่าอย่างไร',
      hint: st => !st.ready ? `เต็มวง = ทุกชิ้นถูกระบาย (${d} ชิ้น)` : st.step === 0 ? `เต็ม ${k} วง กับอีก ${n}/${d}` : 'อ่านจำนวนเต็มก่อน แล้วอ่านเศษส่วน',
      draw(st) { let s = q4Bg({ cactus: false }); const gap = Math.min(150, 560 / (k + 1)), x0 = 300 - k * gap / 2;
        P.forEach((p, j) => { const full = p < k, x = x0 + j * gap, on = st.on.includes(j); s += `<g${st.ready ? '' : ` data-t="p${j}" class="ad1-tap"`}><circle cx="${x}" cy="150" r="${gap / 2 - 4}" fill="${on ? '#FFF0B8' : 'transparent'}"/>${j3fPie(x, 150, gap / 2 - 14, d, full ? q4fSet(d, Q4F_C[0]) : q4fSet(n, Q4F_C[0]))}</g>` + (on ? ad1T(x, 150 + gap / 2 + 18, '1 วง', { s: 16, c: '#1E9C70', th: 1 }) : ''); });
        return s + (st.done ? qzTag(300, 290, `${k} ${n}/${d}`, { s: 24, ...QZ_GRN, w: 160 }) : ''); },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (P[j] >= k) return { bad: `วงนี้ระบาย ${n} ใน ${d} ส่วน ยังไม่เต็มวง` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === k) st.ready = true; },
      key: st => 'p' + P.findIndex((p, j) => p < k && !st.on.includes(j)), solve(st) { st.on = P.map((p, j) => p < k ? j : -1).filter(j => j >= 0); st.ready = true; },
      steps: [q4fO(`${k} ${n}/${d}`, [`${n} ${k}/${d}`, `${k + 1} ${n}/${d}`, `${k} ${d - n}/${d}`]), q4fO(`${thaiWords(k)} ${q4fW(n, d)}`, [`${thaiWords(n)} ${q4fW(k, d)}`, `${q4fW(n, d)} ${thaiWords(k)}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! เต็ม ${k} วงกับอีก ${n}/${d} = ${k} ${n}/${d}` }; },

  /* 1426 จำนวนคละ ↔ เศษเกิน */
  c4fConv(_i, _b, _m, r) { const lv = r.lv || 0, toImp = lv < 2, d = rnd(3, lv ? 6 : 5), k = rnd(1, lv ? 3 : 2), n = rnd(1, d - 1), N = k * d + n, P = shuffle(range(0, k));
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? (toImp ? `${k} ${n}/${d} — แตะพายที่เต็มวงเพื่อตัดเป็น ${d} ชิ้น (${st.on.length}/${k})` : `${N}/${d} — แตะพายที่มีชิ้นครบ ${d} ชิ้น เพื่อรวมเป็น 1 วง (${st.on.length}/${k})`) : st.done ? `${k} ${n}/${d} = ${N}/${d}` : toImp ? `${k} ${n}/${d} เขียนเป็นเศษเกินได้เท่าใด` : `${N}/${d} เขียนเป็นจำนวนคละได้เท่าใด`,
      hint: st => !st.ready ? (toImp ? 'ตัดพายวงที่ยังไม่ได้แบ่ง' : `พายที่ชิ้นครบ ${d} ชิ้น`) : toImp ? `${k} × ${d} + ${n} = ${N}` : `${N} ÷ ${d} = ${k} เศษ ${n}`,
      draw(st) { let s = q4Bg({ cactus: false }); const gap = Math.min(150, 560 / (k + 1)), x0 = 300 - k * gap / 2, R = gap / 2 - 14;
        P.forEach((p, j) => { const full = p < k, x = x0 + j * gap, on = st.on.includes(j);
          const pie = full ? (toImp !== on ? `<circle cx="${x}" cy="150" r="${R + 4}" fill="#8A6D1E"/><circle cx="${x}" cy="150" r="${R}" fill="${Q4F_C[3]}" stroke="#8A6D1E" stroke-width="2.5"/>` : j3fPie(x, 150, R, d, q4fSet(d, Q4F_C[3]))) : j3fPie(x, 150, R, d, q4fSet(n, Q4F_C[3]));
          s += `<g${st.ready ? '' : ` data-t="p${j}" class="ad1-tap"`}>${pie}</g>` + ad1T(x, 150 + R + 26, full ? (toImp ? (on ? `${d}/${d}` : '1') : (on ? '1' : `${d}/${d}`)) : `${n}/${d}`, { s: 16, c: '#6B3E12' }); });
        return s + qzTag(300, 290, st.done ? `${k} ${n}/${d} = ${N}/${d}` : toImp ? `${k} ${n}/${d} = □/${d}` : `${N}/${d} = □`, { s: 20, ...(st.done ? QZ_GRN : QZ_BLU), w: 240 }); },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (P[j] >= k) return { bad: toImp ? 'วงนี้แบ่งไว้แล้ว' : `วงนี้มีแค่ ${n} ชิ้น ยังไม่ครบ ${d}` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === k) st.ready = true; },
      key: st => 'p' + P.findIndex((p, j) => p < k && !st.on.includes(j)), solve(st) { st.on = P.map((p, j) => p < k ? j : -1).filter(j => j >= 0); st.ready = true; },
      steps: [toImp ? q4fO(`${N}/${d}`, [`${k + n}/${d}`, `${k * n + d}/${d}`, `${N}/${k}`]) : q4fO(`${k} ${n}/${d}`, [`${n} ${k}/${d}`, `${k + 1} ${n}/${d}`, `${k} ${n}/${N}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${k} × ${d} + ${n} = ${N} → ${k} ${n}/${d} = ${N}/${d}` }; },

  /* 1427 เศษส่วนเท่ากัน (คูณ) */
  c4fEqMul(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(2, 5), n = rnd(1, d - 1), k = rnd(2, lv === 2 ? 4 : 3), D = d * k, B = shuffle([...new Set([2, 3, 4, k])]).slice(0, 3); if (!B.includes(k)) B[0] = k;
    return { ready: false, init(st) { st.k = 1; },
      ask: st => !st.ready ? `ทำ ${n}/${d} ให้มีตัวส่วนเป็น ${D} — แตะปุ่มแบ่งแต่ละช่องของแถบ` : st.done ? `${n}/${d} = ${n * k}/${D}` : st.step === 0 ? `${n}/${d} = □/${D}` : 'ทำได้อย่างไร',
      hint: st => !st.ready ? `${d} × ? = ${D}` : st.step === 0 ? `ระบาย ${n} ช่อง แต่ละช่องแบ่งเป็น ${k}` : `คูณทั้งตัวเศษและตัวส่วนด้วย ${k}`,
      draw(st) { let s = q4Bg({ cactus: false }) + q4fBar(60, 60, 400, 60, d, q4fCols(n, Q4F_C[1])) + ad1T(520, 100, `${n}/${d}`, { s: 24, c: '#1F5F94' });
        s += q4fBar(60, 150, 400, 60, d * st.k, q4fCols(n * st.k, Q4F_C[1])) + ad1T(520, 190, st.k > 1 ? `${n * k}/${D}` : '?', { s: 24, c: '#1E9C70' });
        if (!st.ready) B.forEach((v, j) => { s += bvlBtn('b' + v, 40 + j * 180, 252, 160, 46, `แบ่งช่องละ ${v}`, ['#2F7BC0', '#1E9C70', '#E5A92E'][j], 17); });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== k) return { bad: `แบ่งช่องละ ${v} → ตัวส่วนเป็น ${d * v} ไม่ใช่ ${D}` }; st.k = k; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'b' + k, solve(st) { st.k = k; st.ready = true; },
      steps: [q4fO(String(n * k), [String(n + k), String(n * k + 1), String(n)]), q4fO(`คูณทั้งตัวเศษและตัวส่วนด้วย ${k}`, [`คูณตัวส่วนด้วย ${k} อย่างเดียว`, `บวกทั้งตัวเศษและตัวส่วนด้วย ${k}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${n}/${d} = ${n} × ${k} / ${d} × ${k} = ${n * k}/${D}` }; },

  /* 1428 เศษส่วนเท่ากัน (หาร) */
  c4fEqDiv(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(2, 5), n = rnd(1, d - 1), k = rnd(2, lv === 2 ? 4 : 3), D = d * k, N = n * k, B = [2, 3, 4].filter(v => v !== k).concat([k]).slice(-3);
    return { ready: false, init(st) { st.k = 1; },
      ask: st => !st.ready ? `ทำ ${N}/${D} ให้มีตัวส่วนเป็น ${d} — แตะปุ่มรวมช่องของแถบทีละกลุ่ม` : st.done ? `${N}/${D} = ${n}/${d}` : st.step === 0 ? `${N}/${D} = □/${d}` : 'ทำได้อย่างไร',
      hint: st => !st.ready ? `${D} ÷ ? = ${d}` : st.step === 0 ? `${N} ÷ ${k}` : `หารทั้งตัวเศษและตัวส่วนด้วย ${k}`,
      draw(st) { let s = q4Bg({ cactus: false }) + q4fBar(60, 60, 400, 60, D, q4fCols(N, Q4F_C[2])) + ad1T(520, 100, `${N}/${D}`, { s: 24, c: '#B5345F' });
        s += q4fBar(60, 150, 400, 60, st.k > 1 ? d : D, q4fCols(st.k > 1 ? n : N, Q4F_C[2])) + ad1T(520, 190, st.k > 1 ? `${n}/${d}` : '?', { s: 24, c: '#1E9C70' });
        if (!st.ready) shuffle(B).forEach((v, j) => { s += bvlBtn('b' + v, 40 + j * 180, 252, 160, 46, `รวมทีละ ${v} ช่อง`, ['#2F7BC0', '#1E9C70', '#E5A92E'][j], 17); });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== k) return { bad: D % v ? `${D} ช่อง รวมทีละ ${v} ไม่ลงตัว` : `รวมทีละ ${v} → ตัวส่วนเป็น ${D / v} ไม่ใช่ ${d}` }; st.k = k; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'b' + k, solve(st) { st.k = k; st.ready = true; },
      steps: [q4fO(String(n), [String(N - k), String(N), String(n + 1)]), q4fO(`หารทั้งตัวเศษและตัวส่วนด้วย ${k}`, [`หารตัวส่วนด้วย ${k} อย่างเดียว`, `ลบทั้งตัวเศษและตัวส่วนด้วย ${k}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${N} ÷ ${k} / ${D} ÷ ${k} = ${n}/${d}` }; },

  /* 1429 เศษส่วนอย่างต่ำ */
  c4fLow(_i, _b, _m, r) { const lv = r.lv || 0; let n, d, g; do { d = rnd(2, 6); n = rnd(1, d - 1); } while (q4fG(n, d) !== 1); g = lv === 0 ? pick([2, 3]) : lv === 1 ? pick([4, 6]) : pick([6, 8, 9, 10]); const N = n * g, D = d * g, PR = [2, 3, 5, 7];
    return { ready: false, init(st) { st.h = [[N, D]]; },
      ask: st => !st.ready ? `ทำ ${N}/${D} ให้เป็นเศษส่วนอย่างต่ำ — แตะตัวหารที่หารทั้งตัวเศษและตัวส่วนลงตัว` : st.done ? `${N}/${D} = ${n}/${d}` : `เศษส่วนอย่างต่ำของ ${N}/${D} คือ`,
      hint: st => { const [a, b] = st.h[st.h.length - 1]; return !st.ready ? `${a} กับ ${b} หารด้วยอะไรลงตัวทั้งคู่` : 'ตัวเศษกับตัวส่วนไม่มีตัวหารร่วม (นอกจาก 1)'; },
      draw(st) { let s = q4Bg({ cactus: false }); const [a, b] = st.h[st.h.length - 1];
        s += qzTag(300, 50, st.h.map(([x, y]) => `${x}/${y}`).join('  →  '), { s: 20, ...QZ_BLU, w: 520, th: 1 });
        s += q4fBar(60, 100, 480, 56, b, q4fCols(a, Q4F_C[4])) + ad1T(300, 190, `ตัวเศษ ${a} · ตัวส่วน ${b}`, { s: 17, c: '#6B3E12', th: 1 });
        if (!st.ready) PR.forEach((v, j) => { s += bvlBtn('b' + v, 50 + j * 130, 232, 110, 50, `÷ ${v}`, ['#2F7BC0', '#1E9C70', '#E5A92E', '#C2185B'][j], 22); });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1), [a, b] = st.h[st.h.length - 1]; if (a % v || b % v) return { bad: `${a} กับ ${b} หารด้วย ${v} ลงตัวไม่ทั้งคู่` }; st.h.push([a / v, b / v]); sfx.pop && sfx.pop(st.h.length + 2); if (q4fG(a / v, b / v) === 1) st.ready = true; },
      key: st => { const [a, b] = st.h[st.h.length - 1]; return 'b' + PR.find(v => !(a % v) && !(b % v)); }, solve(st) { st.h.push([n, d]); st.ready = true; },
      steps: [q4fO(`${n}/${d}`, [`${N / (g > 3 ? 2 : 1)}/${D / (g > 3 ? 2 : 1)}`, `${n + 1}/${d}`, `${d}/${n}`, `${n}/${d + 1}`].filter(x => x !== `${n}/${d}`))],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${N}/${D} = ${n}/${d} ซึ่งหารต่อไม่ได้แล้ว` }; },

  /* 1430 เปรียบเทียบเศษส่วน */
  c4fCmp(_i, _b, _m, r) { const lv = r.lv || 0, P = q4fPair('c', lv), { d1, d2, k, a, b, A } = P, flip = rnd(0, 1), sign = A > b ? '>' : '<';
    const L = flip ? [`${b}/${d2}`, `${a}/${d1}`] : [`${a}/${d1}`, `${b}/${d2}`], S = flip ? (sign === '>' ? '<' : '>') : sign;
    return { ready: false, init(st) { st.split = false; },
      ask: st => !st.ready ? `${L[0]} กับ ${L[1]} — ตัวส่วนไม่เท่ากัน แตะแถบที่ต้องแบ่งให้ตัวส่วนเท่ากัน` : st.done ? `${L[0]} ${S} ${L[1]}` : `${L[0]} ○ ${L[1]} ใส่เครื่องหมายใด`,
      hint: st => !st.ready ? `แบ่งแถบ ${a}/${d1} แต่ละช่องเป็น ${k} ส่วน` : `${a}/${d1} = ${A}/${d2} เทียบ ${A} กับ ${b}`,
      draw(st) { let s = q4Bg({ cactus: false }); const rows = flip ? ['B', 'A'] : ['A', 'B'];
        rows.forEach((R, i) => { const y = 50 + i * 110, isA = R === 'A'; s += `<g${st.ready ? '' : ` data-t="b${R}" class="ad1-tap"`}>${isA ? (st.split ? q4fBar(60, y, 400, 64, d2, q4fCols(A, Q4F_C[0])) : q4fBar(60, y, 400, 64, d1, q4fCols(a, Q4F_C[0]))) : q4fBar(60, y, 400, 64, d2, q4fCols(b, Q4F_C[1]))}</g>` + ad1T(520, y + 42, isA ? (st.split ? `${A}/${d2}` : `${a}/${d1}`) : `${b}/${d2}`, { s: 24, c: isA ? '#8A5A1E' : '#1F5F94' }); });
        if (st.done) s += qzTag(300, 290, `${L[0]} ${S} ${L[1]}`, { s: 24, ...QZ_GRN, w: 200 }); return s; },
      tap(id, st) { if (st.ready) return; if (id !== 'bA') return { bad: `แถบนี้ตัวส่วน ${d2} อยู่แล้ว — แบ่งแถบ ${a}/${d1}` }; st.split = true; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'bA', solve(st) { st.split = true; st.ready = true; },
      steps: [{ ans: S, opts: ['>', '<', '='] }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a}/${d1} = ${A}/${d2} จึง ${L[0]} ${S} ${L[1]}` }; },

  /* 1431 เปรียบเทียบเศษเกินกับจำนวนคละ */
  c4fCmpMix(_i, _b, _m, r) { const lv = r.lv || 0; let V; do { const d = pick([3, 4, 5, 6, 8]), mk = () => d * rnd(1, 3) + rnd(1, d - 1); let x = mk(), y = mk(); if (lv === 2) { const y2 = y * 2; V = [[x, d, 1], [y2, d * 2, 0]]; } else V = [[x, d, 1], [y, d, lv === 0 ? 0 : 1]]; } while (V[0][0] / V[0][1] === V[1][0] / V[1][1]);
    V = shuffle(V); const val = ([n, d]) => n / d, S = val(V[0]) > val(V[1]) ? '>' : '<', txt = ([n, d], conv) => conv ? q4fMx(n, d) : `${n}/${d}`, T = V.map((v, i) => v[2] ? i : -1).filter(i => i >= 0);
    return { ready: false, init(st) { st.c = []; },
      ask: st => !st.ready ? `${V.map(v => v[2] ? `${v[0]}/${v[1]}` : q4fMx(v[0], v[1])).join(' กับ ')} — แตะเศษเกินเพื่อเปลี่ยนเป็นจำนวนคละก่อนเทียบ` : st.done ? `${txt(V[0], 1)} ${S} ${txt(V[1], 1)}` : 'ใส่เครื่องหมายใด',
      hint: st => !st.ready ? 'เศษเกินคือการ์ดที่ตัวเศษมากกว่าตัวส่วน' : 'เทียบจำนวนเต็มก่อน ถ้าเท่ากันจึงเทียบเศษส่วน',
      draw(st) { let s = q4Bg({ cactus: false }); V.forEach(([n, d, imp], j) => { const x = 40 + j * 290, on = st.c.includes(j), show = !imp || on;
          s += j3Card(st.ready ? '' : 'c' + j, x, 30, 230, 240, on, (show ? q4fNum(x + 115, 80, n, d, 32) : j3fFr(x + 115, 80, n, d, 34)) + q4fPies(n, d, x + 36, 206, 20, 48, Q4F_C[j])); });
        s += ad1T(300, 160, st.done ? S : '○', { s: 40, c: '#C2185B' }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (!V[j][2]) return { bad: 'การ์ดนี้เป็นจำนวนคละอยู่แล้ว' }; if (st.c.includes(j)) return; st.c.push(j); sfx.pop && sfx.pop(4); if (st.c.length === T.length) st.ready = true; },
      key: st => 'c' + T.find(j => !st.c.includes(j)), solve(st) { st.c = T.slice(); st.ready = true; },
      steps: [{ ans: S, opts: ['>', '<', '='] }], dots: () => [], doneMsg: () => `ถูกต้อง! ${txt(V[0], 1)} ${S} ${txt(V[1], 1)}` }; },

  /* 1432 เรียงลำดับ */
  c4fOrder(_i, _b, _m, r) { const lv = r.lv || 0, D = pick([[2, 4, 8], [3, 6], [2, 4], [5, 10]]); let V; do { V = range(1, 4).map(() => { const d = pick(D); return [rnd(1, 3 * d - 1), d]; }); } while (new Set(V.map(([n, d]) => n / d)).size < 4);
    const ord = [0, 1, 2, 3].sort((a, b) => V[a][0] / V[a][1] - V[b][0] / V[b][1]), show = ([n, d]) => lv === 2 || n < d ? `${n}/${d}` : q4fMx(n, d), mx = V[ord[3]];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะเรียงจากน้อยไปมาก (${st.on.length}/4)` : st.done ? `มากที่สุดคือ ${show(mx)}` : 'จำนวนใดมากที่สุด',
      hint: () => 'ดูจำนวนเต็มก่อน แล้วทำตัวส่วนให้เท่ากัน',
      draw(st) { let s = q4Bg({ cactus: false }); const X = v => 50 + v / 3 * 500;
        s += `<path d="M40 250 H560" stroke="#5C3D25" stroke-width="4"/>`; for (let i = 0; i <= 3; i++) s += `<path d="M${X(i)} 240 V260" stroke="#5C3D25" stroke-width="3"/>` + ad1T(X(i), 284, i, { s: 18 });
        V.forEach(([n, d], j) => { const x = 50 + j * 128, rk = st.on.indexOf(j); s += j3Card(st.ready || rk >= 0 ? '' : 'c' + j, x, 30, 112, 110, rk >= 0, (lv === 2 || n < d ? j3fFr(x + 56, 74, n, d, 28) : q4fNum(x + 56, 74, n, d, 26)) + (rk >= 0 ? qzTag(x + 100, 40, rk + 1, { s: 14, ...QZ_GRN, w: 30 }) : ''));
          if (rk >= 0) s += `<path d="M${X(n / d)} 236 V250" stroke="${Q4F_C[j]}" stroke-width="4"/><circle cx="${X(n / d)}" cy="228" r="9" fill="${Q4F_C[j]}" stroke="#5C3D25" stroke-width="2"/>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (j !== ord[st.on.length]) return { bad: 'ยังมีจำนวนที่น้อยกว่านี้' }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === 4) st.ready = true; },
      key: st => 'c' + ord[st.on.length], solve(st) { st.on = ord.slice(); st.ready = true; },
      steps: [q4fO(show(mx), V.filter(v => v !== mx).map(show))], dots: () => [], doneMsg: () => `ถูกต้อง! ${ord.map(j => show(V[j])).join(' < ')}` }; },

  c4fAdd: (_i, _b, _m, r) => q4fAddSub('+', r), c4fSub: (_i, _b, _m, r) => q4fAddSub('−', r),

  /* 1435 บวก ลบ จำนวนคละ: กดขั้นตอนตามลำดับ */
  c4fMixOp(_i, _b, _m, r) { const lv = r.lv || 0, sub = lv === 2, d = pick([3, 4, 5, 6, 8]); let k1, n1, k2, n2;
    do { k1 = rnd(sub ? 3 : 1, 4); k2 = rnd(1, sub ? k1 - 1 : 3); n1 = rnd(1, d - 1); n2 = rnd(1, d - 1); } while (sub ? n1 >= n2 : lv === 0 ? n1 + n2 >= d : n1 + n2 <= d);
    const A = k1 * d + n1, B = k2 * d + n2, R = sub ? A - B : A + B, e = `${k1} ${n1}/${d} ${sub ? '−' : '+'} ${k2} ${n2}/${d}`;
    const S = sub ? [['brk', `กระจาย 1 วง: ${k1} ${n1}/${d} = ${k1 - 1} ${n1 + d}/${d}`], ['fr', `ลบเศษ: ${n1 + d}/${d} − ${n2}/${d} = ${n1 + d - n2}/${d}`], ['wh', `ลบจำนวนเต็ม: ${k1 - 1} − ${k2} = ${k1 - 1 - k2}`]]
      : [['wh', `รวมจำนวนเต็ม: ${k1} + ${k2} = ${k1 + k2}`], ['fr', `รวมเศษ: ${n1}/${d} + ${n2}/${d} = ${n1 + n2}/${d}`], ...(n1 + n2 >= d ? [['car', `${n1 + n2}/${d} เกิน 1 → ทด 1 วง`]] : [])], B2 = shuffle(S.map((x, i) => i));
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${e} — แตะขั้นตอนตามลำดับ (${st.k}/${S.length})` : st.done ? `${e} = ${q4fAns(R, d)}` : 'ผลลัพธ์เท่าใด',
      hint: st => !st.ready ? (sub ? `${n1}/${d} ไม่พอลบ ${n2}/${d} ต้องกระจาย 1 วงก่อน` : 'รวมจำนวนเต็ม แล้วรวมเศษ ถ้าเศษเกิน 1 ทดเป็นจำนวนเต็ม') : `ได้ ${q4fMx(R, d)}`,
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 30, e, { s: 22, ...QZ_BLU, w: 300 });
        s += q4fPies(A, d, 50, 106, 24, 56, Q4F_C[0]) + (sub ? '' : q4fPies(B, d, 50 + Math.ceil(A / d) * 56 + 16, 106, 24, 56, Q4F_C[1]));
        B2.forEach((i, j) => { const y = 160 + j * 50, done = i < st.k; s += `<g${st.ready || done ? '' : ` data-t="s${i}" class="ad1-tap"`}><rect x="40" y="${y}" width="520" height="42" rx="12" fill="${done ? '#D9F2E7' : '#FFFDF6'}" stroke="${done ? '#1E9C70' : '#C9B07A'}" stroke-width="2.5"/>${ad1T(300, y + 28, (done ? `${i + 1}. ` : '') + S[i][1], { s: 16, th: 1, c: done ? '#146B4C' : '#2B2550' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== st.k) return { bad: sub && st.k === 0 ? `${n1}/${d} ลบ ${n2}/${d} ไม่ได้ ต้องกระจาย 1 วงก่อน` : 'ยังไม่ใช่ขั้นนี้' }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === S.length) st.ready = true; },
      key: st => 's' + st.k, solve(st) { st.k = S.length; st.ready = true; },
      steps: [q4fO(q4fAns(R, d), [sub ? `${k1 - k2} ${Math.abs(n1 - n2)}/${d}` : `${k1 + k2} ${n1 + n2}/${d + d}`, q4fMx(R + 1, d), q4fMx(R + d, d)])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${e} = ${q4fAns(R, d)}` }; },

  c4fWord1: (_i, _b, _m, r) => q4fWord(1, r), c4fWord2: (_i, _b, _m, r) => q4fWord(2, r), c4fWord3: (_i, _b, _m, r) => q4fWord(3, r)
});

/* ด่าน 1421–1438 */
[[1421, 'c4fShade', 'ระบายเศษส่วน'], [1422, 'c4fOne', 'เศษส่วนที่เท่ากับ 1'], [1423, 'c4fWhole', 'จัดเค้กใส่จาน'], [1424, 'c4fKind', 'แท้หรือเกิน'], [1425, 'c4fMixed', 'จำนวนคละ'], [1426, 'c4fConv', 'ตัด / รวมพาย'], [1427, 'c4fEqMul', 'แบ่งช่องแถบ'], [1428, 'c4fEqDiv', 'รวมช่องแถบ'], [1429, 'c4fLow', 'เศษส่วนอย่างต่ำ'],
  [1430, 'c4fCmp', 'เทียบเศษส่วน'], [1431, 'c4fCmpMix', 'เทียบเศษเกิน จำนวนคละ'], [1432, 'c4fOrder', 'เรียงบนเส้นจำนวน'], [1433, 'c4fAdd', 'บวกเศษส่วน'], [1434, 'c4fSub', 'ลบเศษส่วน'], [1435, 'c4fMixOp', 'บวกลบจำนวนคละ'], [1436, 'c4fWord1', 'โจทย์ตัวส่วนเท่ากัน'], [1437, 'c4fWord2', 'โจทย์ตัวส่วนพหุคูณ'], [1438, 'c4fWord3', 'โจทย์จำนวนคละ']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P4C6.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
