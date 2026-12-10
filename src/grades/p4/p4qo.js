/* =========================================================
   v409 (ผู้ใช้ขอ: เกมเสริม ป.4 โจทย์เชาวน์ เน้นภาพ) แบบฝึกหัดเสริม ป.4 บทที่ 4 การบวก ลบ คูณ หารจำนวนนับ (ด่าน 471–484) · Q.addPlay · คำนำหน้า q4o · ชนิดเกม c4o*
   471–476 c4oBr3 / c4oBr4 / c4oAS / c4oMD / c4oMix3 / c4oMix4  ลำดับการคำนวณ: แตะเครื่องหมายที่ต้องคิด “ก่อน” ทีละตัว ตัวที่คิดแล้วยุบเป็นผลลัพธ์ (วงเล็บก่อน → × ÷ จากซ้าย → + − จากซ้าย) → ผลลัพธ์
   477 c4oPair    มีและไม่มีวงเล็บ: ตัวเลขชุดเดียวกันสองแถว (A ไม่มีวงเล็บ / B มีวงเล็บ) แตะลำดับการคิดทั้งสองแถว → แถวไหนมากกว่า → ต่างกันเท่าไร
   478 c4oPlan    โจทย์ 2 ขั้นตอน: ขั้นแรกต้องหาอะไร (แตะการ์ด) → ประโยคสัญลักษณ์ → คำตอบ
   479 c4oBar     แผนภาพแถบ 2 ขั้น: แตะส่วนของแถบที่ต้องหาก่อน → ขั้นที่ 1 → คำตอบ
   480 c4oShow    แสดงวิธีทำ 2 ขั้นตอน: เรียงการ์ด ถาม → บอก → ประโยค → ขั้นที่ 1 → ขั้นที่ 2 → ตอบ
   481 c4oMakeS   สร้างโจทย์ 2 ขั้นตอนจากประโยค: แตะการ์ดโจทย์ที่ตรง → คำตอบ
   482 c4oMakeP   สร้างโจทย์ 2 ขั้นตอนจากภาพ: ต่อประโยค ( □ ○ □ ) ○ □ ด้วยชิ้นตัวเลข/เครื่องหมาย (bmzBuilder) → คำตอบ
   483 c4oLevel   เกลี่ยกองทรายให้เท่ากัน: แตะกองสูงแล้วกองต่ำ ย้ายทีละก้อนจนเท่ากัน (ค่าเฉลี่ยเห็นเป็นภาพ) → ค่าเฉลี่ย → ประโยค
   484 c4oAvg     โจทย์ค่าเฉลี่ย: หาค่าเฉลี่ย / หาผลรวมจากค่าเฉลี่ย / หาจำนวนที่หายไป พร้อมแท่งภาพ
   ไฟล์นี้อยู่หลัง p4qm.js
   ========================================================= */
const Q4O_OP = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
/* ลำดับการคำนวณ: index ของเครื่องหมายที่ต้องทำก่อนใน tokens (ตัวเลข / '+' / '(' …) */
const q4oNext = T => { let lo = 0, hi = T.length; const o = T.lastIndexOf('('); if (o >= 0) { lo = o + 1; hi = T.indexOf(')', o); }
  for (let i = lo; i < hi; i++) if (T[i] === '×' || T[i] === '÷') return i; for (let i = lo; i < hi; i++) if (T[i] === '+' || T[i] === '−') return i; return -1; };
const q4oDo = (T, i) => { const v = Q4O_OP[T[i]](T[i - 1], T[i + 1]); let N = [...T.slice(0, i - 1), v, ...T.slice(i + 2)]; const k = i - 1; if (N[k - 1] === '(' && N[k + 1] === ')') N = [...N.slice(0, k - 1), N[k], ...N.slice(k + 2)]; return N; };
const q4oVal = T => { let t = T.slice(); for (let g = 0; g < 20 && t.length > 1; g++) { const i = q4oNext(t); if (i < 0) break; t = q4oDo(t, i); } return t[0]; };
const q4oL2R = T => { const t = T.filter(x => x !== '(' && x !== ')'); let v = t[0]; for (let i = 1; i < t.length; i += 2) v = Q4O_OP[t[i]](v, t[i + 1]); return v; };
const q4oTxt = T => T.map((x, i) => typeof x === 'number' ? fmt(x) : x).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
/* แถวนิพจน์: ตัวเลขเป็นบัตร เครื่องหมายเป็นวงกลมแตะได้ (id = pre + index) */
const q4oRow = (T, x0w, y, w, pre, last) => { const n = T.length, W = Math.min(86, w / n), x0 = x0w + w / 2 - (n - 1) * W / 2; let s = '';
  T.forEach((x, i) => { const cx = x0 + i * W, isOp = typeof x === 'string' && '+−×÷'.includes(x), isN = typeof x === 'number', hot = last === i && isN;
    s += isOp ? `<g${pre ? ` data-t="${pre}${i}" class="ad1-tap"` : ''}><circle cx="${cx}" cy="${y}" r="${Math.min(24, W / 2 - 2)}" fill="#FFF0F5" stroke="#E5487A" stroke-width="3"/>${ad1T(cx, y + 10, x, { s: 26, c: '#C2185B' })}</g>` : isN ? `<rect x="${cx - W / 2 + 3}" y="${y - 25}" width="${W - 6}" height="50" rx="10" fill="${hot ? '#FFE08A' : '#FFFDF6'}" stroke="${hot ? '#E5A92E' : '#C9B07A'}" stroke-width="${hot ? 3 : 2}"/>` + ad1T(cx, y + 7, fmt(x), { s: x >= 10000 ? (W > 80 ? 17 : 14) : x >= 1000 ? (W > 70 ? 19 : 16) : 20 }) : ad1T(cx, y + 12, x, { s: 38, c: '#7C5CE0' }); }); return s; };
/* สร้างนิพจน์ตามแบบ (ค่าทุกขั้นเป็นจำนวนนับ) */
function q4oMake(kind) { for (let t = 0; t < 400; t++) { const r = (a, b) => rnd(a, b); let T;
    if (kind === 'Br3') T = pick([['(', r(120, 900), '+', r(50, 400), ')', '×', r(2, 9)], [r(800, 3000), '−', '(', r(20, 90), '×', r(2, 9), ')'], ['(', r(200, 900), '−', r(20, 150), ')', '÷', pick([2, 4, 5])]]);
    else if (kind === 'Br4') T = pick([['(', r(100, 500), '+', r(100, 500), ')', '×', '(', r(12, 30), '−', r(2, 9), ')'], [r(2000, 9000), '−', '(', r(12, 40), '×', r(10, 50), ')', '+', r(100, 900)], ['(', r(100, 600), '×', r(2, 9), ')', '÷', '(', r(2, 6), '+', r(1, 4), ')']]);
    else if (kind === 'AS') T = [r(2000, 9000), pick(['+', '−']), r(100, 1500), pick(['+', '−']), r(100, 1500), pick(['+', '−']), r(50, 900)];
    else if (kind === 'MD') T = pick([[r(12, 60), '×', r(2, 9), '÷', pick([2, 3, 4, 6])], [r(200, 900) * 6, '÷', pick([2, 3, 6]), '×', r(2, 9)], [r(10, 40) * 12, '÷', 4, '÷', 3, '×', r(2, 9)]]);
    else if (kind === 'Mix3') T = pick([[r(100, 900), '+', r(12, 60), '×', r(2, 9)], [r(500, 3000), '−', r(200, 900), '÷', pick([2, 4, 5])], [r(12, 60), '×', r(2, 9), '−', r(10, 90)]]);
    else T = pick([[r(500, 2000), '+', r(12, 40), '×', r(2, 9), '−', r(200, 900), '÷', pick([2, 4, 5])], [r(12, 50), '×', r(10, 40), '−', r(100, 300), '+', r(600, 1800), '÷', 3], [r(2000, 6000), '−', r(100, 400), '×', r(2, 9), '+', r(50, 99)]]);
    let ok = true, s = T.slice(); for (let g = 0; g < 10 && s.length > 1; g++) { const i = q4oNext(s); if (i < 0) break; const v = Q4O_OP[s[i]](s[i - 1], s[i + 1]); if (!Number.isInteger(v) || v < 0) { ok = false; break; } s = q4oDo(s, i); }
    const L = q4oL2R(T); if (ok && s.length === 1 && Number.isInteger(s[0]) && (kind === 'AS' || kind === 'MD' || L !== s[0])) return T; }
  return [100, '+', 20, '×', 3]; }
function q4oOrder(kind, r) { const T0 = q4oMake(kind), ans = q4oVal(T0), l2r = q4oL2R(T0), rule = { Br3: 'ทำในวงเล็บก่อน', Br4: 'ทำในวงเล็บก่อน (วงเล็บไหนก่อนก็ได้ เริ่มจากซ้าย)', AS: 'มีแต่ + − ทำจากซ้ายไปขวา', MD: 'มีแต่ × ÷ ทำจากซ้ายไปขวา', Mix3: 'ไม่มีวงเล็บ: × ÷ ก่อน + −', Mix4: 'ไม่มีวงเล็บ: × ÷ ก่อน (จากซ้าย) แล้วจึง + − (จากซ้าย)' }[kind];
  const nextL = T => { if (kind !== 'Br4') return q4oNext(T); const o = T.indexOf('('); if (o < 0) return q4oNext(T); const c = T.indexOf(')', o), sub = T.slice(o + 1, c); let j = -1; for (let i = 0; i < sub.length; i++) if (sub[i] === '×' || sub[i] === '÷') { j = i; break; } if (j < 0) for (let i = 0; i < sub.length; i++) if (sub[i] === '+' || sub[i] === '−') { j = i; break; } return o + 1 + j; };
  return { ready: false, init(st) { st.T = T0.slice(); st.last = null; st.log = []; },
    ask: st => !st.ready ? `${q4oTxt(T0)} — แตะเครื่องหมายที่ต้องคิดก่อน (${rule})` : st.done ? `${q4oTxt(T0)} = ${fmt(ans)}` : 'ผลลัพธ์เท่ากับเท่าใด',
    hint: st => !st.ready ? rule : `คิดตามลำดับที่แตะได้ ${fmt(ans)}`,
    draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 40, q4oTxt(T0), { s: 18, ...QZ_BLU, w: Math.min(560, q4oTxt(T0).length * 11 + 40), th: 1 }) + q4oRow(st.T, 20, 120, 560, st.ready ? null : 'o', st.last);
      (st.log || []).forEach((t, j) => { s += qzTag(300, 186 + j * 36, `ขั้นที่ ${j + 1}: ${t}`, { s: 15, ...QZ_GRN, w: 330, th: 1 }); });
      return s; },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1), want = nextL(st.T); if (i !== want) { return { bad: `${rule} — ${fmt(st.T[i - 1])} ${st.T[i]} ${fmt(st.T[i + 1])} ยังไม่ใช่ตัวที่ต้องคิดก่อน` }; }
      const v = Q4O_OP[st.T[i]](st.T[i - 1], st.T[i + 1]); (st.log = st.log || []).push(`${fmt(st.T[i - 1])} ${st.T[i]} ${fmt(st.T[i + 1])} = ${fmt(v)}`); st.T = q4oDo(st.T, i); st.last = st.T.indexOf(v); sfx.pop && sfx.pop(st.T.length % 8 + 2); if (st.T.length === 1) st.ready = true; },
    key: st => 'o' + nextL(st.T), solve(st) { st.log = st.log || []; for (let g = 0; g < 10 && st.T.length > 1; g++) { const i = nextL(st.T); st.log.push(`${fmt(st.T[i - 1])} ${st.T[i]} ${fmt(st.T[i + 1])} = ${fmt(Q4O_OP[st.T[i]](st.T[i - 1], st.T[i + 1]))}`); st.T = q4oDo(st.T, i); } st.ready = true; },
    steps: [{ ans: fmt(ans), opts: q4Opts(ans, [l2r, ans + 10, ans + 100].filter(v => Number.isInteger(v) && v >= 0 && v !== ans)), wide: ans >= 10000 }], dots: () => [], doneMsg: () => `ถูกต้อง! ${q4oTxt(T0)} = ${fmt(ans)}${l2r !== ans && Number.isInteger(l2r) ? ` (ถ้าคิดจากซ้ายไปขวาตรง ๆ จะได้ ${fmt(l2r)} ซึ่งผิด)` : ''}` }; }

/* โจทย์ 2 ขั้นตอน (478–482) */
const q4oStory = lv => { const nm = q4bNm();
  if (lv === 0) { const n = rnd(12, 36), p = rnd(15, 85), pay = Math.ceil((n * p + 100) / 1000) * 1000; return { t: [pay, '−', n, '×', p], br: 'R', L: [`${nm}ซื้อสมุด ${n} เล่ม ราคาเล่มละ ${p} บาท`, `จ่ายเงิน ${fmt(pay)} บาท ได้เงินทอนเท่าไร`], first: 'ราคาสมุดทั้งหมด', fw: ['เงินทอน', 'ราคาสมุด 1 เล่ม'], s1: `${n} × ${p} = ${fmt(n * p)}`, s2: `${fmt(pay)} − ${fmt(n * p)} = ${fmt(pay - n * p)}`, ans: pay - n * p, u: 'บาท', bars: { whole: pay, parts: [n * p, pay - n * p], q: 0, a: 'p1', nm: ['เงินที่จ่าย', 'ราคาสมุดทั้งหมด', 'เงินทอน'] } }; }
  if (lv === 1) { const a = rnd(1200, 4800), b = rnd(800, 3600), k = pick([4, 5, 6, 8]); const tot = a + b - (a + b) % k; return { t: [tot - b, '+', b, '÷', k], br: 'L', L: [`ฟาร์มเก็บไข่ได้ ${fmt(tot - b)} ฟอง และ ${fmt(b)} ฟอง`, `แบ่งใส่ ${k} ลังเท่า ๆ กัน ได้ลังละกี่ฟอง`], first: 'ไข่ทั้งหมด', fw: ['ไข่ 1 ลัง', 'จำนวนลัง'], s1: `${fmt(tot - b)} + ${fmt(b)} = ${fmt(tot)}`, s2: `${fmt(tot)} ÷ ${k} = ${fmt(tot / k)}`, ans: tot / k, u: 'ฟอง', bars: { whole: tot, parts: [tot - b, b], q: 2, a: '', nm: ['ไข่ทั้งหมด', 'ชุดแรก', 'ชุดที่สอง'] } }; }
  const x = rnd(1500, 6000), d = rnd(200, 900); return { t: [x, '+', x, '−', d], br: 'R', L: [`ปีที่แล้วมีนักท่องเที่ยว ${fmt(x)} คน ปีนี้น้อยกว่าปีที่แล้ว ${fmt(d)} คน`, 'สองปีมีนักท่องเที่ยวรวมกี่คน'], first: 'นักท่องเที่ยวปีนี้', fw: ['นักท่องเที่ยวรวม', 'นักท่องเที่ยวปีที่แล้ว'], s1: `${fmt(x)} − ${fmt(d)} = ${fmt(x - d)}`, s2: `${fmt(x)} + ${fmt(x - d)} = ${fmt(x + x - d)}`, ans: x + x - d, u: 'คน', bars: { whole: x + x - d, parts: [x, x - d], q: 1, a: 'w', nm: ['รวมสองปี', 'ปีที่แล้ว', 'ปีนี้'] } }; };
const q4oSent = T => bmzTxt(T.t, T.br).replace(/\d+/g, d => fmt(+d));

Object.assign(AD1_GEN, Object.fromEntries(['c4oBr3', 'c4oBr4', 'c4oAS', 'c4oMD', 'c4oMix3', 'c4oMix4', 'c4oPair', 'c4oPlan', 'c4oBar', 'c4oShow', 'c4oMakeS', 'c4oMakeP', 'c4oLevel', 'c4oAvg'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  c4oBr3: (_i, _b, _m, r) => q4oOrder('Br3', r), c4oBr4: (_i, _b, _m, r) => q4oOrder('Br4', r), c4oAS: (_i, _b, _m, r) => q4oOrder('AS', r), c4oMD: (_i, _b, _m, r) => q4oOrder('MD', r), c4oMix3: (_i, _b, _m, r) => q4oOrder('Mix3', r), c4oMix4: (_i, _b, _m, r) => q4oOrder('Mix4', r),

  /* 477 มีและไม่มีวงเล็บ: ตัวเลขชุดเดียวกัน ผลต่างกัน */
  c4oPair(_i, _b, _m, r) { const lv = r.lv || 0; let A, B; for (let t = 0; t < 200; t++) { const a = rnd(20, 90), b = rnd(10, 60), c = rnd(2, 9);
      if (lv === 0) { A = [a, '+', b, '×', c]; B = ['(', a, '+', b, ')', '×', c]; } else if (lv === 1) { const k = c * rnd(10, 40); A = [k + b, '−', b, '÷', c]; B = ['(', k + b, '−', b, ')', '÷', c]; if (b % c) continue; } else { A = [a * 10, '−', b, '−', c * 5]; B = [a * 10, '−', '(', b, '−', c * 5, ')']; if (b <= c * 5) continue; }
      if (Number.isInteger(q4oVal(A)) && Number.isInteger(q4oVal(B)) && q4oVal(A) !== q4oVal(B)) break; }
    const vA = q4oVal(A), vB = q4oVal(B), big = vA > vB ? 'A' : 'B';
    return { ready: false, init(st) { st.T = [A.slice(), B.slice()]; st.row = 0; st.last = [null, null]; },
      ask: st => !st.ready ? `ตัวเลขชุดเดียวกัน — แถว ${st.row ? 'B' : 'A'}: แตะเครื่องหมายที่ต้องคิดก่อน` : st.done ? `A = ${fmt(vA)} · B = ${fmt(vB)} ต่างกัน ${fmt(Math.abs(vA - vB))}` : st.step === 0 ? 'แถวไหนได้ผลลัพธ์มากกว่า' : 'ผลลัพธ์ต่างกันเท่าไร',
      hint: st => !st.ready ? (st.row ? 'มีวงเล็บ ทำในวงเล็บก่อน' : 'ไม่มีวงเล็บ: × ÷ ก่อน + −, ถ้ามีแต่ + − ทำจากซ้าย') : st.step === 0 ? 'ดูผลลัพธ์ทั้งสองแถว' : `${fmt(Math.max(vA, vB))} − ${fmt(Math.min(vA, vB))}`,
      draw(st) { let s = q4Bg({ cactus: false }); [A, B].forEach((T0, k) => { const y = 70 + k * 130, T = st.T[k], on = !st.ready && st.row === k; s += `<rect x="14" y="${y - 50}" width="572" height="116" rx="16" fill="${on ? '#FFF8E1' : '#FFFFFFAA'}" stroke="${on ? '#E5A92E' : '#E0D6B8'}" stroke-width="${on ? 3 : 2}"/>` + ad1T(40, y - 22, k ? 'B' : 'A', { s: 22, c: k ? '#C2185B' : '#2F7BC0' }) + ad1T(320, y - 22, q4oTxt(T0), { s: 16, c: '#6B5A3A', th: 1 }) + q4oRow(T, 40, y + 16, 520, on ? 'ab'[k] : null, st.last[k]);
          if (T.length === 1) s += qzTag(510, y - 22, `= ${fmt(T[0])}`, { s: 17, ...QZ_GRN, w: 100 }); }); return s; },
      tap(id, st) { if (st.ready) return; const k = 'ab'.indexOf(id[0]); if (k !== st.row) return { bad: `ทำแถว ${st.row ? 'B' : 'A'} ก่อน` }; const T = st.T[k], i = +id.slice(1), want = q4oNext(T);
        if (i !== want) return { bad: k ? 'มีวงเล็บ — ทำในวงเล็บก่อน' : (T.includes('×') || T.includes('÷')) && !'×÷'.includes(T[i]) ? 'ไม่มีวงเล็บ — × ÷ ก่อน + −' : 'ทำจากซ้ายไปขวา' };
        const v = Q4O_OP[T[i]](T[i - 1], T[i + 1]); st.T[k] = q4oDo(T, i); st.last[k] = st.T[k].indexOf(v); sfx.pop && sfx.pop(st.T[k].length % 8 + 2); if (st.T[k].length === 1) { if (k === 0) st.row = 1; else st.ready = true; } },
      key: st => 'ab'[st.row] + q4oNext(st.T[st.row]), solve(st) { st.T = [[vA], [vB]]; st.ready = true; },
      steps: [{ ans: big, opts: ['A', 'B'] }, { ans: fmt(Math.abs(vA - vB)), opts: q4Opts(Math.abs(vA - vB), [Math.abs(vA - vB) + 10, vA + vB, Math.abs(vA - vB) * 2].filter(v => v !== Math.abs(vA - vB))), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! วงเล็บเปลี่ยนลำดับการคิด จึงได้ผลต่างกัน (${fmt(vA)} กับ ${fmt(vB)})` }; },

  /* 478 วางแผน 2 ขั้น */
  c4oPlan(_i, _b, _m, r) { const T = q4oStory(r.lv || 0), sent = q4oSent(T), wrongS = bmzTxt(T.t, T.br === 'L' ? 'R' : 'L').replace(/\d+/g, d => fmt(+d));
    return { ready: true,
      ask: st => st.done ? `${sent} = ${fmt(T.ans)}` : st.step === 0 ? `${T.L.join(' ')} — ขั้นแรกต้องหาอะไร` : st.step === 1 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? 'สิ่งที่โจทย์ยังไม่บอกแต่ต้องใช้ หาก่อน' : st.step === 1 ? 'สิ่งที่หาก่อนอยู่ในวงเล็บ' : `${T.s1} แล้ว ${T.s2.split('=')[0]}`,
      draw(st) { let s = q4Bg({ cactus: false }) + bmzStory(T.L, 8); if (st.step >= 1 || st.done) s += qzTag(300, 140, `ขั้นที่ 1: ${T.s1}`, { s: 18, ...QZ_BLU, w: 380 }); if (st.step >= 2 || st.done) s += qzTag(300, 190, sent + ' = □', { s: 18, ...QZ_BLU, w: 380 }); if (st.done) s += qzTag(300, 240, `ขั้นที่ 2: ${T.s2}`, { s: 18, ...QZ_GRN, w: 380 });
        return s + p1Move('p1-bob', j3wArt('camel', 540, 310, 80), -.3); },
      steps: [{ ans: T.first, opts: shuffle([T.first, ...T.fw]), wide: true }, { ans: sent, opts: shuffle([sent, wrongS, sent.replace(T.t[1], T.t[1] === '+' ? '−' : '+')]).filter((v, i, a) => a.indexOf(v) === i), wide: true }, { ans: fmt(T.ans), opts: q4Opts(T.ans, [T.ans + 10, T.ans * 2, T.ans + 100].filter(v => v !== T.ans)), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${T.s1} → ${T.s2}` }; },

  /* 479 แผนภาพแถบ 2 ขั้น */
  c4oBar(_i, _b, _m, r) { const T = q4oStory(r.lv || 0), B = T.bars, L = 60, R = 540, mid = L + Math.min(.7, Math.max(.3, B.parts[0] / B.whole)) * (R - L);
    const firstK = T.bars.q === 0 ? 'p0' : T.bars.q === 1 ? 'p1' : 'w';
    return { ready: false, init(st) { },
      ask: st => !st.ready ? `${T.L.join(' ')} — แตะส่วนของแถบที่ต้องหาก่อน (${T.first})` : st.done ? `ตอบ ${fmt(T.ans)} ${T.u}` : st.step === 0 ? `ขั้นที่ 1: ${T.first}เท่าไร` : 'ตอบเท่าไร',
      hint: st => !st.ready ? `${T.first} อยู่ส่วนไหนของแถบ` : st.step === 0 ? T.s1 : T.s2,
      draw(st) { let s = q4Bg({ cactus: false }) + bmzStory(T.L, 8); const on = k => st.ready && k === firstK, lab = (k, v) => (k === firstK && !(st.step >= 1 || st.done)) || (k === B.a && !st.done) ? '?' : fmt(v);
        s += `<g${st.ready ? '' : ' data-t="w" class="ad1-tap"'}><rect x="${L}" y="134" width="${R - L}" height="44" rx="8" fill="${on('w') ? '#FFE08A' : '#F2C66A'}" stroke="#8A5A1E" stroke-width="2.5"/>${ad1T((L + R) / 2, 150, B.nm[0], { s: 12, c: '#4A2E10', th: 1 })}${ad1T((L + R) / 2, 171, lab('w', B.whole), { s: 16, c: '#4A2E10' })}</g>`;
        s += `<g${st.ready ? '' : ' data-t="p0" class="ad1-tap"'}><rect x="${L}" y="196" width="${mid - L}" height="44" rx="8" fill="${on('p0') ? '#FFE08A' : '#9CC9F2'}" stroke="#2F6FA0" stroke-width="2.5"/>${ad1T((L + mid) / 2, 212, B.nm[1], { s: 12, c: '#1F3F64', th: 1 })}${ad1T((L + mid) / 2, 233, lab('p0', B.parts[0]), { s: 15, c: '#1F3F64' })}</g>`;
        s += `<g${st.ready ? '' : ' data-t="p1" class="ad1-tap"'}><rect x="${mid}" y="196" width="${R - mid}" height="44" rx="8" fill="${on('p1') ? '#FFE08A' : '#F49AC1'}" stroke="#B5345F" stroke-width="2.5"/>${ad1T((mid + R) / 2, 212, B.nm[2], { s: 12, c: '#6A1F3A', th: 1 })}${ad1T((mid + R) / 2, 233, lab('p1', B.parts[1]), { s: 15, c: '#6A1F3A' })}</g>`;
        if (st.done) s += qzTag(300, 290, `${T.s1} → ${T.s2}`, { s: 14, ...QZ_GRN, w: 540, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id !== firstK) return { bad: `ส่วนนี้ยังหาไม่ได้หรือโจทย์บอกแล้ว — ต้องหา${T.first}ก่อน` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => firstK, solve(st) { st.ready = true; },
      steps: [{ ans: T.s1.split(' = ').pop(), opts: q4Opts(+T.s1.split(' = ').pop().replace(/,/g, ''), [+T.s1.split(' = ').pop().replace(/,/g, '') + 10, +T.s1.split(' = ').pop().replace(/,/g, '') + 100]), wide: true }, { ans: fmt(T.ans), opts: q4Opts(T.ans, [T.ans + 10, T.ans + 100].filter(v => v !== T.ans)), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${T.s1} → ${T.s2}` }; },

  /* 480 แสดงวิธีทำ 2 ขั้นตอน */
  c4oShow(_i, _b, _m, r) { const T = q4oStory(r.lv || 0), sent = q4oSent(T), C = [['ถาม', T.L[1]], ['บอก', T.L[0]], ['ประโยค', `${sent} = □`], ['ขั้นที่ 1', T.s1], ['ขั้นที่ 2', T.s2], ['ตอบ', `${fmt(T.ans)} ${T.u}`]], P = shuffle([0, 1, 2, 3, 4, 5]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `แตะการ์ดเรียงขั้นแสดงวิธีทำ (${st.k} / 6)` : st.done ? `ตอบ ${fmt(T.ans)} ${T.u}` : 'คำตอบคือเท่าใด',
      hint: () => 'ถาม → บอก → ประโยคสัญลักษณ์ → ขั้นที่ 1 → ขั้นที่ 2 → ตอบ',
      draw(st) { let s = q4Bg({ cactus: false }); P.forEach((ci, j) => { const y = 8 + j * 54, done = ci < st.k; s += `<g${st.ready || done ? '' : ` data-t="s${ci}" class="ad1-tap"`}><rect x="20" y="${y}" width="560" height="48" rx="12" fill="${done ? '#D9F2E7' : '#FFFDF6'}" stroke="${done ? '#1E9C70' : '#C9B07A'}" stroke-width="2.5"/><rect x="28" y="${y + 8}" width="92" height="32" rx="8" fill="${done ? '#1E9C70' : '#F2C66A'}"/>${ad1T(74, y + 30, done ? `${ci + 1}. ${C[ci][0]}` : C[ci][0], { s: 13, c: done ? '#fff' : '#6B3E12', th: 1 })}${ad1T(345, y + 31, st.done || done || ci < 4 ? C[ci][1] : ci === 4 ? C[ci][1].replace(/= [\d,]+$/, '= …') : 'ตอบ …', { s: 14, th: 1 })}</g>`; }); return s; },
      tap(id, st) { if (st.ready) return; const ci = +id.slice(1); if (ci !== st.k) return { bad: `ขั้นที่ ${st.k + 1} คือ “${C[st.k][0]}”` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === 6) st.ready = true; },
      key: st => 's' + st.k, solve(st) { st.k = 6; st.ready = true; },
      steps: [{ ans: fmt(T.ans), opts: q4Opts(T.ans, [T.ans + 10, T.ans + 100].filter(v => v !== T.ans)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.s1} → ${T.s2}` }; },

  /* 481 สร้างโจทย์ 2 ขั้นตอนจากประโยค */
  c4oMakeS(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(12, 40), b = rnd(15, 60), c = rnd(100, 900), nm = q4bNm(); let t, br, S;
    if (lv === 0) { t = [a, '×', b, '+', c]; br = 'L'; S = [`ร้านมีน้ำ ${a} แพ็ก แพ็กละ ${b} ขวด และมีขวดเดี่ยวอีก ${c} ขวด มีน้ำกี่ขวด`, `ร้านมีน้ำ ${a} แพ็ก แพ็กละ ${b} ขวด ขายไป ${c} ขวด เหลือกี่ขวด`, `ร้านมีน้ำ ${a} ขวด ซื้อเพิ่ม ${b} ขวด และอีก ${c} ขวด มีกี่ขวด`]; }
    else if (lv === 1) { const k = pick([2, 3, 4, 5]), tot = k * rnd(120, 450); t = [tot - b * 5, '+', b * 5, '÷', k]; br = 'L'; S = [`มีกล่อง ${fmt(tot - b * 5)} ใบ ได้มาอีก ${b * 5} ใบ แบ่งให้ ${k} ห้องเท่า ๆ กัน ได้ห้องละกี่ใบ`, `มีกล่อง ${fmt(tot - b * 5)} ใบ แบ่งให้ ${k} ห้อง แล้วได้มาอีก ${b * 5} ใบ`, `มีกล่อง ${fmt(tot - b * 5)} ใบ ให้ไป ${b * 5} ใบ ที่เหลือแบ่ง ${k} ห้อง`]; }
    else { const pay = Math.ceil((a * b + 50) / 100) * 100 + 100; t = [pay, '−', a, '×', b]; br = 'R'; S = [`${nm}มีเงิน ${fmt(pay)} บาท ซื้อปากกา ${a} ด้าม ด้ามละ ${b} บาท เหลือเงินกี่บาท`, `${nm}มีเงิน ${fmt(pay)} บาท ได้เพิ่ม ${a} บาท แล้วซื้อของ ${b} บาท`, `${nm}มีเงิน ${fmt(pay)} บาท ซื้อปากกา ${a} ด้าม ด้ามละ ${b} บาท จ่ายไปทั้งหมดกี่บาท`]; }
    const sent = bmzTxt(t, br).replace(/\d+/g, d => fmt(+d)), val = bmzVal(t, br), right = S[0], C = shuffle(S);
    return { ready: false, init(st) { st.on = null; },
      ask: st => !st.ready ? `โจทย์ใดเขียนเป็น ${sent} = □ ได้ — แตะการ์ด` : st.done ? `${sent} = ${fmt(val)}` : '□ เท่ากับเท่าใด',
      hint: () => 'ดูว่าโจทย์ทำอะไรก่อน (ในวงเล็บ) แล้วทำอะไรต่อ',
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 34, `${sent} = □`, { s: 20, ...QZ_BLU, w: 360 }); C.forEach((txt, j) => { const y = 66 + j * 86, ok = st.ready && txt === right, on = st.on === j, w = txt.split(' '); let mid = Math.ceil(w.length / 2); while (mid < w.length - 1 && /^[\d,]+$/.test(w[mid - 1])) mid++; s += `<g${st.ready ? '' : ` data-t="c${j}" class="ad1-tap"`}><rect x="20" y="${y}" width="560" height="76" rx="14" fill="${ok ? '#D9F2E7' : '#FFFDF6'}" stroke="${ok ? '#1E9C70' : on ? '#E04D5E' : '#C9C3E3'}" stroke-width="${ok || on ? 3 : 2}"/>${ad1T(300, y + 31, w.slice(0, mid).join(' '), { s: 15, th: 1 })}${ad1T(300, y + 57, w.slice(mid).join(' '), { s: 15, th: 1 })}</g>`; }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); st.on = j; if (C[j] !== right) return { bad: 'โจทย์นี้ลำดับหรือเครื่องหมายไม่ตรงกับประโยค' }; st.ready = true; },
      key: () => 'c' + C.indexOf(right), solve(st) { st.ready = true; },
      steps: [{ ans: fmt(val), opts: q4Opts(val, [bmzVal(t, br === 'L' ? 'R' : 'L'), val + 10, val + 100].filter(v => Number.isInteger(v) && v > 0 && v !== val)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${sent} = ${fmt(val)}` }; },

  /* 482 สร้างโจทย์ 2 ขั้นตอนจากภาพ */
  c4oMakeP(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(3, 6), b = rnd(12, 30), c = rnd(5, a * b - 5); let T;
    if (lv === 0) T = { t: [a, '×', b, '−', c], br: 'L', L: [`อูฐ ${a} ตัว ขนอินทผลัมตัวละ ${b} กล่อง`, `ระหว่างทางกล่องหล่นหาย ${c} กล่อง เหลือกี่กล่อง`], pic: 'camel' };
    else if (lv === 1) T = { t: [a, '×', b, '+', c], br: 'L', L: [`อูฐ ${a} ตัว ขนอินทผลัมตัวละ ${b} กล่อง`, `และรถขนมาอีก ${c} กล่อง มีกี่กล่อง`], pic: 'camel' };
    else { const k = pick([2, 3, 4]), q = rnd(10, 30); T = { t: [k * q - 6, '+', 6, '÷', k], br: 'L', L: [`มีอินทผลัม ${k * q - 6} กล่อง ได้มาอีก 6 กล่อง`, `แบ่งให้ ${k} หมู่บ้านเท่า ๆ กัน ได้หมู่บ้านละกี่กล่อง`], pic: 'house', k }; }
    const val = bmzVal(T.t, T.br), B = bmzBuilder(T.t, T.br, ['+', '−', '×', '÷'], T.t[0] + T.t[2]);
    return { ready: false, init(st) { st.fill = []; },
      ask: st => !st.ready ? `${T.L.join(' ')} — ต่อประโยคสัญลักษณ์จากภาพ` : st.done ? `${bmzTxt(T.t, T.br)} = ${val}` : 'ตอบเท่าไร',
      hint: st => !st.ready ? 'สิ่งที่เกิดก่อนอยู่ในวงเล็บ' : `ในวงเล็บได้ ${j3xIn(T.t, T.br)}`,
      draw(st) { let s = q4Bg({ cactus: false }) + bmzStory(T.L, 6);
        if (T.pic === 'camel') for (let j = 0; j < a; j++) s += j3wArt('camel', 110 + j * 80, 196, 64) + `<rect x="${92 + j * 80}" y="132" width="36" height="22" rx="4" fill="#C98A4B"/>`; else for (let j = 0; j < T.k; j++) s += p1Art('house', 160 + j * 120, 196, 66);
        if (!st.ready) s += B.draw(st, 210); else s += qzTag(300, 262, bmzTxt(T.t, T.br) + (st.done ? ` = ${val}` : ' = ?'), { s: 22, ...QZ_BLU, w: 360 });
        return s; },
      tap(id, st) { if (st.ready) return; return B.tap(id, st); },
      key: st => B.key(st), solve(st) { st.fill = T.t.slice(); st.ready = true; },
      steps: [{ ans: val, opts: [...new Set([val, bmzVal(T.t, T.br === 'L' ? 'R' : 'L'), val + 1, val + 10])].filter(v => Number.isInteger(v) && v > 0).slice(0, 4).sort((x, y) => x - y) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${bmzTxt(T.t, T.br)} = ${val}` }; },

  /* 483 เกลี่ยกองทรายให้เท่ากัน */
  c4oLevel(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 0 ? 3 : lv === 1 ? 4 : 5, avg = rnd(4, 8); let H; do { H = range(1, n).map(() => rnd(Math.max(1, avg - 4), avg + 4)); const d = n * avg - H.reduce((a, b) => a + b, 0); H[0] += d; } while (H.some(h => h < 1 || h > 12) || H.every(h => h === avg));
    const tot = n * avg, NM = ['กอง ก', 'กอง ข', 'กอง ค', 'กอง ง', 'กอง จ'].slice(0, n), u = Math.min(22, 236 / Math.max(...H)); /* v436: กองสูง 12 ก้อนเคยล้นขอบบน */
    return { ready: false, init(st) { st.h = H.slice(); st.src = null; },
      ask: st => !st.ready ? `กองทราย ${n} กองสูงไม่เท่ากัน — แตะกองที่สูงกว่าแล้วแตะกองที่ต่ำกว่า เพื่อย้ายทีละก้อนจนทุกกองเท่ากัน` : st.done ? `ค่าเฉลี่ย = ${tot} ÷ ${n} = ${avg}` : st.step === 0 ? 'เมื่อเท่ากันแล้ว แต่ละกองสูงกี่ก้อน (ค่าเฉลี่ย)' : 'หาค่าเฉลี่ยด้วยประโยคใด',
      hint: st => !st.ready ? 'ย้ายจากกองที่สูงที่สุดไปกองที่ต่ำที่สุด' : st.step === 0 ? 'นับก้อนในกองหนึ่ง' : 'ค่าเฉลี่ย = ผลรวม ÷ จำนวนข้อมูล',
      draw(st) { let s = q4Bg({ cactus: false }); const W = 520 / n;
        st.h.forEach((h, j) => { const x = 40 + j * W + W / 2, sel = st.src === j; s += `<g${st.ready ? '' : ` data-t="h${j}" class="ad1-tap"`}><rect x="${x - W / 2 + 6}" y="20" width="${W - 12}" height="276" rx="12" fill="${sel ? '#FFF0B8' : 'transparent'}" stroke="${sel ? '#E5A92E' : 'none'}" stroke-width="3"/>`;
          for (let k = 0; k < h; k++) s += `<rect x="${x - 26}" y="${270 - (k + 1) * u}" width="52" height="${u - 2}" rx="4" fill="${k < avg ? '#E8C07A' : '#F2A65A'}" stroke="#8A5A1E" stroke-width="1.5"/>`;
          s += '</g>' + ad1T(x, 292, NM[j], { s: 12, c: '#6B3E12', th: 1 }) + ad1T(x, 270 - h * u - 8, h, { s: 16, c: '#1F5F94' }); });
        if (st.ready) s += `<path d="M30 ${270 - avg * u} H570" stroke="#1E9C70" stroke-width="3" stroke-dasharray="10 6"/>`;
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1);
        if (st.src == null) { if (st.h[j] <= Math.min(...st.h)) return { bad: 'เลือกกองที่สูงกว่าก่อน (ย้ายทรายออก)' }; st.src = j; sfx.pop && sfx.pop(3); return; }
        if (j === st.src) { st.src = null; return; } if (st.h[j] >= st.h[st.src]) { st.src = null; return { bad: 'ย้ายไปกองที่ต่ำกว่าเท่านั้น' }; }
        st.h[st.src]--; st.h[j]++; st.src = null; sfx.pop && sfx.pop(5); if (st.h.every(h => h === avg)) st.ready = true; },
      key: st => { if (st.src == null) { const m = Math.max(...st.h); return 'h' + st.h.indexOf(m); } const m = Math.min(...st.h); return 'h' + st.h.indexOf(m); }, solve(st) { st.h = range(1, n).map(() => avg); st.ready = true; },
      steps: [{ ans: avg, opts: [avg - 1, avg, avg + 1, avg + 2] }, { ans: `${H.join(' + ')} = ${tot} แล้ว ${tot} ÷ ${n} = ${avg}`, opts: shuffle([`${H.join(' + ')} = ${tot} แล้ว ${tot} ÷ ${n} = ${avg}`, `${H.join(' + ')} = ${tot} แล้ว ${tot} × ${n}`, `${Math.max(...H)} − ${Math.min(...H)} = ${Math.max(...H) - Math.min(...H)}`]), wide: true, cls: 'bl-long' }],
      dots: () => [], doneMsg: () => `ถูกต้อง! เกลี่ยแล้วกองละ ${avg} ก้อน = ${tot} ÷ ${n}` }; },

  /* 484 โจทย์ค่าเฉลี่ย */
  c4oAvg(_i, _b, _m, r) { const lv = r.lv || 0, nm = q4bNm(); let T;
    if (lv === 0) { const n = rnd(4, 6), avg = rnd(35, 90), V = range(1, n).map(() => avg); for (let k = 0; k < n - 1; k++) { const d = rnd(1, 9); V[k] += d; V[k + 1] -= d; } T = { L: [`${nm}อ่านหนังสือ ${n} วัน วันละ ${V.join(', ')} หน้า`, 'เฉลี่ยวันละกี่หน้า'], sent: `(${V.join(' + ')}) ÷ ${n}`, w: [`(${V.join(' + ')}) × ${n}`, `${Math.max(...V)} − ${Math.min(...V)}`], ans: avg, V, u: 'หน้า' }; }
    else if (lv === 1) { const n = rnd(5, 9), avg = rnd(120, 480); T = { L: [`ร้านขายน้ำได้เฉลี่ยวันละ ${avg} ขวด`, `${n} วันขายได้ทั้งหมดกี่ขวด`], sent: `${avg} × ${n}`, w: [`${avg} ÷ ${n}`, `${avg} + ${n}`], ans: avg * n, V: range(1, n).map(() => avg), u: 'ขวด' }; }
    else { const avg = rnd(70, 90), a = avg + rnd(-8, 8), b = avg + rnd(-8, 8), c = avg * 3 - a - b; T = { L: [`${nm}สอบ 3 ครั้ง ได้คะแนนเฉลี่ย ${avg} คะแนน ครั้งแรก ${a} ครั้งที่สอง ${b}`, 'ครั้งที่สามได้กี่คะแนน'], sent: `(${avg} × 3) − (${a} + ${b})`, w: [`(${avg} × 3) + (${a} + ${b})`, `${avg} − ${a} − ${b}`], ans: c, V: [a, b, c], u: 'คะแนน', miss: 2 }; }
    const mx = Math.max(...T.V) * 1.15;
    return { ready: true,
      ask: st => st.done ? `ตอบ ${fmt(T.ans)} ${T.u}` : st.step === 0 ? `${T.L.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 0 ? 'ค่าเฉลี่ย = ผลรวม ÷ จำนวนวัน' : lv === 1 ? 'ผลรวม = ค่าเฉลี่ย × จำนวนวัน' : 'ผลรวมทั้งหมด = ค่าเฉลี่ย × 3 แล้วลบคะแนนที่รู้') : 'คิดในวงเล็บก่อน',
      draw(st) { let s = q4Bg({ cactus: false }) + bmzStory(T.L, 6); const n = T.V.length, W = Math.min(70, 440 / n);
        T.V.forEach((v, j) => { const x = 300 - (n - 1) * W / 2 + j * W, h = v / mx * 150, hide = T.miss === j && !st.done; s += `<rect x="${x - W / 2 + 6}" y="${290 - h}" width="${W - 12}" height="${h}" rx="6" fill="${hide ? '#FFF0B8' : '#9CC9F2'}" stroke="${hide ? '#E5A92E' : '#2F6FA0'}" stroke-width="2" ${hide ? 'stroke-dasharray="6 4"' : ''}/>` + ad1T(x, 282 - h, hide ? '?' : lv === 1 && !st.done ? '' : fmt(v), { s: 13, c: '#1F3F64' }); });
        if (lv !== 1 || st.done) { const ay = 290 - (lv === 1 ? T.V[0] : T.ans === T.V[0] ? T.ans : (T.V.reduce((a, b) => a + b, 0) / n)) / mx * 150; s += `<path d="M60 ${ay} H540" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="8 5"/>` + ad1T(560, ay + 5, 'เฉลี่ย', { s: 12, c: '#C2185B', th: 1, a: 'end' }); }
        return s; },
      steps: [{ ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: fmt(T.ans), opts: q4Opts(T.ans, [T.ans + 1, T.ans + 10, Math.max(1, T.ans - 5)].filter(v => v !== T.ans)) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} = ${fmt(T.ans)}` }; }
});

/* ด่าน 471–484 */
[[471, 'c4oBr3', 'ลำดับการคิด (วงเล็บ)'], [472, 'c4oBr4', 'ลำดับการคิด (หลายวงเล็บ)'], [473, 'c4oAS', 'บวกลบจากซ้าย'], [474, 'c4oMD', 'คูณหารจากซ้าย'], [475, 'c4oMix3', 'คูณหารก่อน'], [476, 'c4oMix4', 'คูณหารก่อน (หลายตัว)'], [477, 'c4oPair', 'มีและไม่มีวงเล็บ'], [478, 'c4oPlan', 'วางแผน 2 ขั้น'], [479, 'c4oBar', 'แถบ 2 ขั้น'], [480, 'c4oShow', 'แสดงวิธีทำ'], [481, 'c4oMakeS', 'สร้างโจทย์จากประโยค'], [482, 'c4oMakeP', 'สร้างโจทย์จากภาพ'], [483, 'c4oLevel', 'เกลี่ยกองทราย'], [484, 'c4oAvg', 'โจทย์ค่าเฉลี่ย']].forEach(([id, kind, title]) => { const L = LESSONS_P4C4.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
