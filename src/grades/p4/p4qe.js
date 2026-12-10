/* =========================================================
   v416 (ผู้ใช้ขอ: ทำเกมเสริม ป.4 ที่เหลือ) แบบฝึกหัดเสริม ป.4 บทที่ 7 ทศนิยม (ด่าน 1441–1455) · Q.addPlay · คำนำหน้า q4e · ชนิดเกม c4e*
   1441 c4eTenth  ระบายแถบช็อกโกแลต 10 ช่อง (มีแท่งเต็มให้แล้วในระดับยาก) → ทศนิยม 1 ตำแหน่ง → เศษส่วน / การอ่าน
   1442 c4eHund   ตาราง 100 ช่อง: แตะแถวละ 0.1 แล้วแตะทีละช่อง 0.01 → ทศนิยม 2 ตำแหน่ง → เศษส่วน
   1443 c4eThou   ลูกคิดทศนิยม หน่วย | ส่วนสิบ | ส่วนร้อย | ส่วนพัน ใส่ลูกปัดให้ตรง → การอ่าน (เติม 0 ท้ายค่าไม่เปลี่ยน)
   1444 c4eExpand แตะบัตรค่าประจำหลักเรียงจากหลักซ้าย (หลอก 0.5 กับ 0.05) → ค่าของเลขโดด
   1445 c4eCmp    แข่งอูฐ: แตะทศนิยมเรียงจากน้อยไปมาก (2.5 กับ 2.48 กับ 2.505) → > <
   1446–1450 c4eAdd0 / c4eAdd1 / c4eAdd3 / c4eSub0 / c4eSub1  ตั้งจุดให้ตรงกัน เติม 0 แล้วกดตัวเลขผลลัพธ์ทีละหลักจากขวา เห็นการทด / การกระจาย
   1451 c4eMix    บวกลบระคน: แตะเครื่องหมายจากซ้ายไปขวา
   1452 / 1454 c4eWord1 / c4eWord2  โจทย์ 1 / 2 ขั้นตอน มีแถบช่วยคิด · 1453 / 1455 c4eShow1 / c4eShow2  เรียงการ์ดแสดงวิธีทำ
   ไฟล์นี้อยู่หลัง p4qf.js
   ========================================================= */
const Q4E_DW = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'];
const q4eS = (n, dp) => (n / 10 ** dp).toFixed(dp);
const q4eW = (n, dp) => { const [a, b] = q4eS(n, dp).split('.'); return thaiWords(+a) + (b ? 'จุด' + b.split('').map(c => Q4E_DW[+c]).join('') : ''); };
const q4eO = (ans, wr) => ({ ans, opts: shuffle([ans, ...[...new Set(wr)].filter(w => w && w !== ans)].slice(0, 3)), wide: true });

Object.assign(AD1_GEN, Object.fromEntries(['c4eTenth', 'c4eHund', 'c4eThou', 'c4eExpand', 'c4eCmp', 'c4eAdd0', 'c4eAdd1', 'c4eAdd3', 'c4eSub0', 'c4eSub1', 'c4eMix', 'c4eWord1', 'c4eShow1', 'c4eWord2', 'c4eShow2'].map(k => [k, i => [i, 0, i % 3]])));

/* ตั้งบวก / ลบทศนิยม: กดตัวเลขผลลัพธ์ทีละหลักจากขวา */
function q4eCol(op, cfg, r) { const lv = r.lv || 0; let A, B, da, db, D;
  for (let t = 0; t < 500; t++) { [da, db] = cfg.dp(lv); D = Math.max(da, db); A = rnd(cfg.lo, cfg.hi) * 10 ** da + rnd(0, 10 ** da - 1); B = rnd(cfg.lo2 || 0, cfg.hi2 || cfg.hi) * 10 ** db + rnd(1, 10 ** db - 1);
    const a = A * 10 ** (D - da), b = B * 10 ** (D - db); if (op === '−' && a <= b) continue; const dg = (x, i) => Math.floor(x / 10 ** i) % 10, cols = String(Math.max(a, b)).length;
    const carry = range(0, cols - 1).some(i => op === '+' ? (dg(a, i) + dg(b, i) + (i ? 0 : 0)) >= 10 : dg(a, i) < dg(b, i)), zero = op === '−' && range(0, cols - 1).some(i => dg(a, i) === 0 && dg(b, i) > 0);
    if (cfg.carry === !!carry && (!cfg.zero || zero || lv < 2)) break; }
  const a = A * 10 ** (D - da), b = B * 10 ** (D - db), R = op === '+' ? a + b : a - b, dg = (x, i) => Math.floor(x / 10 ** i) % 10, NC = Math.max(String(a).length, String(b).length, String(R).length, D + 1);
  const RD = range(0, NC - 1).map(i => dg(R, i)), lead = i => i >= D + 1 && R < 10 ** i; /* หลักศูนย์นำหน้าของผลลัพธ์ไม่ต้องกรอก */
  const need = range(0, NC - 1).filter(i => !lead(i)), CR = []; let c = 0; for (let i = 0; i < NC; i++) { const s = op === '+' ? dg(a, i) + dg(b, i) + c : dg(a, i) - dg(b, i) - c; CR.push(c); c = op === '+' ? (s >= 10 ? 1 : 0) : (s < 0 ? 1 : 0); }
  const sA = q4eS(A, da), sB = q4eS(B, db), sR = q4eS(R, D), wrongAlign = op === '+' ? A + B : Math.abs(A - B), wrongS = q4eS(wrongAlign, Math.max(da, db));
  const H = st => G._h(st); let G;
  return G = { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? `${sA} ${op} ${sB} — ตั้งจุดให้ตรงกัน${da !== db ? ' (เติม 0 ให้ตำแหน่งเท่ากัน)' : ''} แล้วกดตัวเลขผลลัพธ์ทีละหลักจากขวา` : st.done ? `${sA} ${op} ${sB} = ${sR}` : 'ผลลัพธ์คือข้อใด',
    hint: st => H(st),
    _h: st => { const i = need[st.k]; if (i == null) return 'อ่านผลลัพธ์โดยใส่จุดตรงกับจุดของตัวตั้ง'; const s = op === '+' ? dg(a, i) + dg(b, i) + CR[i] : dg(a, i) - CR[i] - dg(b, i); return op === '+' ? `${dg(a, i)} + ${dg(b, i)}${CR[i] ? ' + 1 (ทด)' : ''} = ${s}${s >= 10 ? ` เขียน ${s % 10} ทด 1` : ''}` : (s < 0 ? `${dg(a, i) - CR[i]} ไม่พอลบ ${dg(b, i)} → ขอกระจายมา 10 ได้ ${s + 10}` : `${dg(a, i) - CR[i]} − ${dg(b, i)} = ${s}`); },
    draw(st) { let s = q4Bg({ cactus: false }); const cw = 54, n = NC, xr = 300 + (n - 1) * cw / 2 + 14, X = i => xr - i * cw - (i >= D ? 28 : 0), done = need.slice(0, st.k);
      const row = (x, y, col, pad) => range(0, n - 1).forEach(i => { const show = i < D ? (i >= D - (pad || 0) ? true : true) : x >= 10 ** i || i === D; if (!show) return; const isPad = pad != null && i < D - pad; s += ad1T(X(i), y, isPad ? 0 : dg(x, i), { s: 30, c: isPad ? '#C9B07A' : col }); });
      s += `<rect x="${X(n - 1) - 56}" y="26" width="${X(0) - X(n - 1) + 90}" height="220" rx="16" fill="#fff" stroke="#E0D6B8" stroke-width="2"/>`;
      const pa = D - da, pb = D - db;
      range(0, n - 1).forEach(i => { if (i < D || a >= 10 ** i || i === D) s += ad1T(X(i), 92, i < pa ? 0 : dg(a, i), { s: 30, c: i < pa ? '#C9B07A' : '#2B2550' }); if (i < D || b >= 10 ** i || i === D) s += ad1T(X(i), 146, i < pb ? 0 : dg(b, i), { s: 30, c: i < pb ? '#C9B07A' : '#2B2550' }); });
      s += ad1T(X(D) + 26, 92, '.', { s: 34 }) + ad1T(X(D) + 26, 146, '.', { s: 34 }) + ad1T(X(n - 1) - 40, 146, op, { s: 28, c: '#C2185B' }) + `<path d="M${X(n - 1) - 48} 160 H${X(0) + 26}" stroke="#2B2550" stroke-width="3"/>`;
      done.forEach(i => { s += ad1T(X(i), 206, RD[i], { s: 30, c: '#1E9C70' }); if (CR[i + 1] && done.includes(i)) s += op === '+' ? ad1T(X(i + 1), 52, '1', { s: 16, c: '#E5487A' }) : `<path d="M${X(i + 1) - 10} 66 l20 -14" stroke="#E5487A" stroke-width="2.5"/>` + ad1T(X(i + 1) + 2, 50, dg(a, i + 1) - 1 < 0 ? 9 : dg(a, i + 1) - 1, { s: 14, c: '#E5487A' }); });
      if (st.k > 0 && D) s += ad1T(X(D) + 26, 206, '.', { s: 34, c: '#1E9C70' });
      if (!st.ready && need[st.k] != null) s += `<rect x="${X(need[st.k]) - 22}" y="176" width="44" height="44" rx="10" fill="none" stroke="#E5A92E" stroke-width="3" stroke-dasharray="6 4"/>`;
      return s + (st.ready ? '' : q4Pad(272)); },
    tap(id, st) { if (st.ready) return; const v = +id.slice(1), i = need[st.k]; if (v !== RD[i]) return { bad: 'ยังไม่ถูก — ' + H(st) }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === need.length) st.ready = true; },
    key: st => 'k' + RD[need[st.k]], solve(st) { st.k = need.length; st.ready = true; },
    steps: [q4eO(sR, [wrongS, q4eS(R + 10 ** (D - 1 > 0 ? D - 1 : 0), D), q4eS(R * 10, D)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${sA} ${op} ${sB} = ${sR}` }; }

/* โจทย์ทศนิยม */
const q4eStory = (two, lv) => { const nm = q4bNm(), r3 = () => rnd(1100, 9800), r2 = () => rnd(110, 980) * 10;
  if (!two) { const a = r3(), b = rnd(300, a - 300), L = [[`ผ้าผืนแรกยาว ${q4eS(a, 3)} เมตร ผืนที่สองยาว ${q4eS(b, 3)} เมตร`, 'รวมยาวกี่เมตร', '+', a + b, 'เมตร'], [`${nm}มีน้ำ ${q4eS(a, 3)} ลิตร ใช้ไป ${q4eS(b, 3)} ลิตร`, 'เหลือน้ำกี่ลิตร', '−', a - b, 'ลิตร'], [`แตงโมหนัก ${q4eS(a, 3)} กิโลกรัม ฟักทองหนัก ${q4eS(b, 3)} กิโลกรัม`, 'แตงโมหนักกว่าฟักทองกี่กิโลกรัม', '−', a - b, 'กิโลกรัม']][lv];
    return { L: [L[0], L[1]], e: `${q4eS(a, 3)} ${L[2]} ${q4eS(b, 3)}`, ans: q4eS(L[3], 3), u: L[4], s1: `${q4eS(a, 3)} ${L[2]} ${q4eS(b, 3)} = ${q4eS(L[3], 3)}`, bars: L[2] === '+' ? [a, b, 0] : [a, b, 1], w: [`${q4eS(a, 3)} ${L[2] === '+' ? '−' : '+'} ${q4eS(b, 3)}`, `${q4eS(b, 3)} ${L[2]} ${q4eS(a, 3)}`] }; }
  const a = r2(), b = r2(), c = rnd(200, Math.min(a + b - 200, 4000)) ;
  const L = [[`${nm}ซื้อผลไม้ ${q4eS(a, 3)} กิโลกรัม และ ${q4eS(b, 3)} กิโลกรัม`, `แบ่งให้เพื่อน ${q4eS(c, 3)} กิโลกรัม เหลือกี่กิโลกรัม`, `(${q4eS(a, 3)} + ${q4eS(b, 3)}) − ${q4eS(c, 3)}`, a + b - c, `${q4eS(a, 3)} + ${q4eS(b, 3)} = ${q4eS(a + b, 3)}`, `${q4eS(a + b, 3)} − ${q4eS(c, 3)} = ${q4eS(a + b - c, 3)}`, 'กิโลกรัม'],
    [`เชือกยาว ${q4eS(a + b, 3)} เมตร ตัดไปผูกของ ${q4eS(a, 3)} เมตร`, `แล้วซื้อมาต่ออีก ${q4eS(c, 3)} เมตร ยาวกี่เมตร`, `(${q4eS(a + b, 3)} − ${q4eS(a, 3)}) + ${q4eS(c, 3)}`, b + c, `${q4eS(a + b, 3)} − ${q4eS(a, 3)} = ${q4eS(b, 3)}`, `${q4eS(b, 3)} + ${q4eS(c, 3)} = ${q4eS(b + c, 3)}`, 'เมตร'],
    [`ถังแดงมีน้ำ ${q4eS(a, 3)} ลิตร ถังฟ้ามีมากกว่าถังแดง ${q4eS(c, 3)} ลิตร`, 'สองถังมีน้ำรวมกี่ลิตร', `${q4eS(a, 3)} + (${q4eS(a, 3)} + ${q4eS(c, 3)})`, a + a + c, `${q4eS(a, 3)} + ${q4eS(c, 3)} = ${q4eS(a + c, 3)}`, `${q4eS(a, 3)} + ${q4eS(a + c, 3)} = ${q4eS(a + a + c, 3)}`, 'ลิตร']][lv];
  return { L: [L[0], L[1]], e: L[2], ans: q4eS(L[3], 3), u: L[6], s1: L[4], s2: L[5], w: [L[2].replace('−', '+'), L[2].replace(/\+/, '−')].filter(x => x !== L[2]).concat([`${q4eS(a, 3)} + ${q4eS(b, 3)} + ${q4eS(c, 3)}`]) }; };

function q4eWord(two, r) { const lv = r.lv || 0, T = q4eStory(two, lv), v = +T.ans.replace('.', '');
  return { ready: true,
    ask: st => st.done ? `ตอบ ${T.ans} ${T.u}` : st.step === 0 ? `${T.L.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : two && st.step === 1 ? 'ขั้นที่ 1 ได้เท่าใด' : 'คำตอบเท่าใด',
    hint: st => st.step === 0 ? (two ? 'หาสิ่งที่ยังไม่รู้ก่อน (ในวงเล็บ)' : 'รวม → บวก · เหลือ / มากกว่ากี่ → ลบ') : 'ตั้งจุดให้ตรงกัน',
    draw(st) { let s = q4Bg({ cactus: false }) + bmzStory(T.L, 6);
      if (T.bars) { const [a, b, sub] = T.bars, M = sub ? a : a + b, X = x => 60 + x / M * 480; s += `<rect x="60" y="120" width="${X(a) - 60}" height="44" rx="6" fill="#F2C66A" stroke="#8A5A1E" stroke-width="2"/>` + ad1T((60 + X(a)) / 2, 148, q4eS(a, 3), { s: 16 });
        s += sub ? `<rect x="60" y="180" width="${X(b) - 60}" height="44" rx="6" fill="#9CC9F2" stroke="#2F6FA0" stroke-width="2"/>` + ad1T((60 + X(b)) / 2, 208, q4eS(b, 3), { s: 16 }) + ad1T((X(b) + X(a)) / 2, 208, '?', { s: 22, c: '#C2185B' }) : `<rect x="${X(a)}" y="120" width="${X(a + b) - X(a)}" height="44" rx="6" fill="#9CC9F2" stroke="#2F6FA0" stroke-width="2"/>` + ad1T((X(a) + X(a + b)) / 2, 148, q4eS(b, 3), { s: 16 }) + `<path d="M60 182 H540" stroke="#C2185B" stroke-width="2.5"/>` + ad1T(300, 206, '? รวม', { s: 18, c: '#C2185B', th: 1 }); }
      else { if (st.step >= 1 || st.done) s += qzTag(300, 140, `ขั้นที่ 1: ${T.s1}`, { s: 17, ...QZ_BLU, w: 440, th: 1 }); if (st.step >= 2 || st.done) s += qzTag(300, 190, `ขั้นที่ 2: ${T.s2}`, { s: 17, ...QZ_GRN, w: 440, th: 1 }); }
      if (st.done) s += qzTag(300, 262, `ตอบ ${T.ans} ${T.u}`, { s: 20, ...QZ_GRN, w: 280 }); return s; },
    steps: [q4eO(T.e, T.w), ...(two ? [q4eO(T.s1.split(' = ')[1], [q4eS(+T.s1.split(' = ')[1].replace('.', '') + 100, 3), q4eS(Math.max(1, +T.s1.split(' = ')[1].replace('.', '') - 10), 3)])] : []), q4eO(T.ans, [q4eS(v + 1000, 3), q4eS(v + 100, 3), q4eS(Math.max(1, v - 10), 3)])],
    dots: () => [], doneMsg: () => `ถูกต้อง! ${T.e} = ${T.ans} ${T.u}` }; }

/* แสดงวิธีทำ: เรียงการ์ด */
function q4eShow(two, r) { const lv = r.lv || 0, T = q4eStory(two, lv), C = two ? [['ถาม', T.L[1]], ['บอก', T.L[0]], ['ประโยค', `${T.e} = □`], ['ขั้นที่ 1', T.s1], ['ขั้นที่ 2', T.s2], ['ตอบ', `${T.ans} ${T.u}`]] : [['ถาม', T.L[1]], ['บอก', T.L[0]], ['ประโยค', `${T.e} = □`], ['วิธีทำ', T.s1], ['ตอบ', `${T.ans} ${T.u}`]], n = C.length, P = shuffle(range(0, n - 1)), v = +T.ans.replace('.', '');
  return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? `แตะการ์ดเรียงขั้นแสดงวิธีทำ (${st.k} / ${n})` : st.done ? `ตอบ ${T.ans} ${T.u}` : 'คำตอบคือเท่าใด',
    hint: () => C.map(c => c[0]).join(' → '),
    draw(st) { let s = q4Bg({ cactus: false }); const h = Math.min(54, 324 / n); P.forEach((ci, j) => { const y = 8 + j * h, done = ci < st.k, txt = st.done || done || ci < n - 2 ? C[ci][1] : ci === n - 2 ? C[ci][1].replace(/= [\d.]+$/, '= …') : 'ตอบ …';
        s += `<g${st.ready || done ? '' : ` data-t="s${ci}" class="ad1-tap"`}><rect x="16" y="${y}" width="568" height="${h - 6}" rx="12" fill="${done ? '#D9F2E7' : '#FFFDF6'}" stroke="${done ? '#1E9C70' : '#C9B07A'}" stroke-width="2.5"/><rect x="24" y="${y + 7}" width="86" height="${h - 20}" rx="8" fill="${done ? '#1E9C70' : '#F2C66A'}"/>${ad1T(67, y + h / 2 + 2, done ? `${ci + 1}. ${C[ci][0]}` : C[ci][0], { s: 13, c: done ? '#fff' : '#6B3E12', th: 1 })}${ad1T(347, y + h / 2 + 3, txt, { s: 13, th: 1 })}</g>`; }); return s; },
    tap(id, st) { if (st.ready) return; const ci = +id.slice(1); if (ci !== st.k) return { bad: `ขั้นที่ ${st.k + 1} คือ “${C[st.k][0]}”` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === n) st.ready = true; },
    key: st => 's' + st.k, solve(st) { st.k = n; st.ready = true; },
    steps: [q4eO(T.ans, [q4eS(v + 1000, 3), q4eS(v + 100, 3), q4eS(Math.max(1, v - 10), 3)])], dots: () => [], doneMsg: () => `ถูกต้อง! ตอบ ${T.ans} ${T.u}` }; }

Object.assign(AD1_GAMES, {
  /* 1441 ทศนิยม 1 ตำแหน่ง */
  c4eTenth(_i, _b, _m, r) { const lv = r.lv || 0, W = lv, n = rnd(1, 9), V = W * 10 + n;
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `${W ? `มีช็อกโกแลตเต็มแท่ง ${W} แท่งแล้ว ` : ''}แตะระบายแท่งสุดท้ายให้ได้ ${n} ใน 10 ช่อง (${st.on.length}/${n})` : st.done ? `${q4eS(V, 1)} อ่านว่า ${q4eW(V, 1)}` : st.step === 0 ? 'ช็อกโกแลตที่ระบายเขียนเป็นทศนิยมได้เท่าใด' : 'อ่านว่าอย่างไร',
      hint: st => !st.ready ? '1 แท่งแบ่ง 10 ช่อง 1 ช่อง = 0.1' : st.step === 0 ? `${W} แท่งเต็มกับ ${n} ใน 10 = ${W} + ${n}/10` : 'อ่านจำนวนหน้าจุด แล้วอ่านเลขหลังจุดทีละตัว',
      draw(st) { let s = q4Bg({ cactus: false }); for (let w = 0; w < W; w++) s += q4fBar(60, 40 + w * 64, 400, 52, 10, q4fCols(10, '#8A5A1E')) + ad1T(510, 74 + w * 64, '1', { s: 22, c: '#6B3E12' });
        const y = 40 + W * 64; s += q4fBar(60, y, 400, 52, 10, Object.fromEntries(st.on.map(i => [i, '#C98A4B'])), { tap: st.ready ? '' : 'p' }) + ad1T(510, y + 34, st.ready ? `${n}/10` : '?', { s: 22, c: '#6B3E12' });
        for (let i = 0; i < 10; i++) s += ad1T(80 + i * 40, y + 76, '0.1', { s: 11, c: '#8A5A1E' });
        if (st.done) s += qzTag(300, 290, `= ${q4eS(V, 1)}`, { s: 24, ...QZ_GRN, w: 140 }); return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) { st.on = st.on.filter(x => x !== i); return; } if (st.on.length >= n) return { bad: `ระบายครบ ${n} ช่องแล้ว` }; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 1); if (st.on.length === n) st.ready = true; },
      key: st => 'p' + range(0, 9).find(i => !st.on.includes(i)), solve(st) { st.on = range(0, n - 1); st.ready = true; },
      steps: [q4eO(q4eS(V, 1), [`${W}.0${n}`, String(W * 10 + n), q4eS(W * 10 + 10 - n, 1)]), q4eO(q4eW(V, 1), [`${thaiWords(W)}จุด${thaiWords(n)}สิบ`, `${thaiWords(n)}จุด${Q4E_DW[W]}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${W ? `${W} กับ ` : ''}${n}/10 = ${q4eS(V, 1)}` }; },

  /* 1442 ทศนิยม 2 ตำแหน่ง */
  c4eHund(_i, _b, _m, r) { const lv = r.lv || 0, a = lv === 2 ? 0 : rnd(1, 8), b = rnd(1, 9), V = a * 10 + b;
    return { ready: false, init(st) { st.c = []; st.u = []; },
      ask: st => !st.ready ? `ระบายให้ได้ ${q4eS(V, 2)}${lv === 2 ? ' (ไม่มีส่วนสิบ!)' : ''} — แตะแถวละ 0.1 แล้วแตะทีละช่อง 0.01 (${st.c.length} แถว ${st.u.length} ช่อง)` : st.done ? `${q4eS(V, 2)} = ${V}/100` : st.step === 0 ? 'เขียนเป็นเศษส่วนได้เท่าใด' : 'อ่านว่าอย่างไร',
      hint: st => !st.ready ? `${q4eS(V, 2)} = ${a} แถว (0.${a}) กับ ${b} ช่อง (0.0${b})` : st.step === 0 ? `ระบาย ${V} ช่องจาก 100 ช่อง` : 'อ่านเลขหลังจุดทีละตัว',
      draw(st) { let s = q4Bg({ cactus: false }); const c = 24, x0 = 40, y0 = 30;
        for (let row = 0; row < 10; row++) { const full = st.c.includes(row), part = row === st.c.length && !full; s += `<g${st.ready || full || (part && st.c.length >= a) ? '' : ` data-t="r${row}" class="ad1-tap"`}>`;
          for (let k = 0; k < 10; k++) { const on = full || (part && st.u.includes(k)); s += `<rect x="${x0 + k * c}" y="${y0 + row * c}" width="${c}" height="${c}" fill="${on ? (full ? '#7FC8F0' : '#F49AC1') : '#FFFDF6'}" stroke="#8A6D1E" stroke-width="1"${part && !st.ready && st.c.length >= a ? ` data-t="u${k}" class="ad1-tap"` : ''}/>`; } s += '</g>'; }
        s += ad1T(430, 80, `แถว: ${st.c.length} × 0.1`, { s: 17, c: '#1F5F94', th: 1 }) + ad1T(430, 120, `ช่อง: ${st.u.length} × 0.01`, { s: 17, c: '#B5345F', th: 1 }) + `<rect x="330" y="150" width="200" height="90" rx="14" fill="#fff" stroke="#E0D6B8" stroke-width="2"/>` + ad1T(430, 208, q4eS(V, 2), { s: 38, c: '#2B2550' });
        if (!st.ready && st.c.length < a) s += ad1T(430, 280, 'แตะแถวที่ยังว่าง', { s: 15, c: '#6B3E12', th: 1 }); else if (!st.ready) s += ad1T(430, 280, 'แตะทีละช่องในแถวถัดไป', { s: 15, c: '#6B3E12', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1);
        if (id[0] === 'r') { if (st.c.length >= a) return { bad: `${q4eS(V, 2)} มี 0.1 แค่ ${a} แถว ต่อไปแตะทีละช่อง` }; if (!st.c.includes(i)) { st.c.push(i); st.c.sort((x, y) => x - y); } sfx.pop && sfx.pop(st.c.length + 1); }
        else { if (st.u.includes(i)) return; if (st.u.length >= b) return { bad: `ครบ ${b} ช่องแล้ว` }; st.u.push(i); sfx.pop && sfx.pop(st.u.length + 3); }
        st.c = range(0, st.c.length - 1); if (st.c.length === a && st.u.length === b) st.ready = true; },
      key: st => st.c.length < a ? 'r' + st.c.length : 'u' + range(0, 9).find(k => !st.u.includes(k)), solve(st) { st.c = range(0, a - 1); st.u = range(0, b - 1); st.ready = true; },
      steps: [q4eO(`${V}/100`, [`${V}/10`, `${b}/100`, `${V}/1000`]), q4eO(q4eW(V, 2), [`ศูนย์จุด${thaiWords(V)}`, `ศูนย์จุด${Q4E_DW[b]}${Q4E_DW[a]}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${a} แถวกับ ${b} ช่อง = ${V} ช่องจาก 100 = ${q4eS(V, 2)}` }; },

  /* 1443 ทศนิยม 3 ตำแหน่ง: ลูกคิด */
  c4eThou(_i, _b, _m, r) { const lv = r.lv || 0, D = [rnd(1, 9), rnd(lv ? 0 : 1, 9), rnd(0, 9), rnd(1, 9)]; if (lv === 2) D[2] = 0; const V = D[0] * 1000 + D[1] * 100 + D[2] * 10 + D[3], PL = ['หน่วย', 'ส่วนสิบ', 'ส่วนร้อย', 'ส่วนพัน'];
    return { ready: false, init(st) { st.b = [0, 0, 0, 0]; },
      ask: st => !st.ready ? `ใส่ลูกปัดให้ได้ ${q4eS(V, 3)} — แตะหลักที่ต้องการเพิ่มทีละลูก` : st.done ? `${q4eS(V, 3)} อ่านว่า ${q4eW(V, 3)}` : st.step === 0 ? 'อ่านว่าอย่างไร' : `${q4eS(V * 10, 4)} เท่ากับข้อใด`,
      hint: st => !st.ready ? `เลขหลังจุด: ตัวแรกส่วนสิบ ตัวที่สองส่วนร้อย ตัวที่สามส่วนพัน` : st.step === 0 ? 'อ่านเลขหลังจุดทีละตัว' : 'เติม 0 ท้ายทศนิยม ค่าไม่เปลี่ยน',
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 34, q4eS(V, 3), { s: 26, ...QZ_BLU, w: 160 }) + `<rect x="60" y="244" width="480" height="16" rx="6" fill="#8A5A1E"/>`;
        PL.forEach((p, i) => { const x = 120 + i * 120 + (i ? 20 : 0); s += `<g${st.ready ? '' : ` data-t="c${i}" class="ad1-tap"`}><rect x="${x - 46}" y="60" width="92" height="190" fill="#FFFFFF00"/><path d="M${x} 70 V244" stroke="#6B3E12" stroke-width="5"/>`;
          for (let k = 0; k < st.b[i]; k++) s += `<ellipse cx="${x}" cy="${234 - k * 18}" rx="26" ry="9" fill="${Q4_COL[i]}" stroke="#2B2550" stroke-width="1.5"/>`;
          s += '</g>' + ad1T(x, 282, p, { s: 14, c: '#4A2E10', th: 1 }) + ad1T(x, 306, st.b[i], { s: 16, c: '#1F5F94' }); });
        s += `<circle cx="190" cy="252" r="8" fill="#C2185B"/>`; return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.b[i] >= D[i]) return { bad: `หลัก${PL[i]}ของ ${q4eS(V, 3)} มี ${D[i]}` }; st.b[i]++; sfx.pop && sfx.pop(st.b[i]); if (st.b.every((x, j) => x === D[j])) st.ready = true; },
      key: st => 'c' + D.findIndex((x, j) => st.b[j] < x), solve(st) { st.b = D.slice(); st.ready = true; },
      steps: [q4eO(q4eW(V, 3), [`${thaiWords(D[0])}จุด${thaiWords(V % 1000)}`, q4eW(D[0] * 1000 + D[3] * 100 + D[2] * 10 + D[1], 3)]), q4eO(q4eS(V, 3), [q4eS(V * 10, 3), q4eS(V, 2) === q4eS(V, 3) ? '' : q4eS(Math.floor(V / 10), 2) + '0', `${D[0]}.0${q4eS(V, 3).split('.')[1]}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${q4eS(V, 3)} = ${q4eS(V * 10, 4)} (เติม 0 ท้ายค่าไม่เปลี่ยน)` }; },

  /* 1444 รูปกระจาย */
  c4eExpand(_i, _b, _m, r) { const lv = r.lv || 0, dp = lv === 0 ? 2 : 3, I = rnd(1, lv === 2 ? 99 : 9); let F; do { F = range(1, dp).map(() => rnd(0, 9)); } while (F.filter(Boolean).length < dp - (lv === 2 ? 1 : 0) || !F[dp - 1]);
    const V = I * 10 ** dp + F.reduce((s, x, i) => s + x * 10 ** (dp - 1 - i), 0), terms = [...(I >= 10 ? [String(Math.floor(I / 10) * 10)] : []), String(I % 10 || ''), ...F.map((x, i) => x ? q4eS(x, i + 1) : '')].filter(t => t && t !== '0');
    const fake = F.map((x, i) => x ? (i ? q4eS(x, i) : String(x)) : '').filter(t => t && !terms.includes(t)).concat([q4eS(F[0] || 1, 2)]).filter((t, i, a) => !terms.includes(t) && a.indexOf(t) === i).slice(0, 2), cards = shuffle([...terms, ...fake]), pick1 = F.findIndex(x => x), dg = F[pick1];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${q4eS(V, dp)} — แตะบัตรเขียนรูปกระจายเรียงจากหลักซ้ายไปขวา (${st.k}/${terms.length})` : st.done ? `${q4eS(V, dp)} = ${terms.join(' + ')}` : `เลข ${dg} หลังจุดตำแหน่งที่ ${pick1 + 1} มีค่าเท่าใด`,
      hint: st => !st.ready ? `เลขโดด ${F.join(', ')} หลังจุดอยู่หลักส่วนสิบ ส่วนร้อย ส่วนพัน ตามลำดับ` : `ตำแหน่งที่ ${pick1 + 1} หลังจุด = ส่วน${['สิบ', 'ร้อย', 'พัน'][pick1]}`,
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 36, q4eS(V, dp), { s: 28, ...QZ_BLU, w: 180 });
        s += qzTag(300, 104, `${q4eS(V, dp)} = ${terms.map((t, i) => i < st.k ? t : '□').join(' + ')}`, { s: 22, ...QZ_GRN, w: 540, th: 1 });
        const step = Math.min(108, 580 / cards.length), cw = step - 10; /* v436: บัตร 6–7 ใบเคยล้นกรอบ (แตะใบริมไม่ได้) → ย่อระยะให้พอดี 600 */
        cards.forEach((t, j) => { const used = terms.indexOf(t) >= 0 && terms.indexOf(t) < st.k, x = 300 - (cards.length - 1) * step / 2 + j * step; s += j3Card(st.ready || used ? '' : 'c' + j, x - cw / 2, 170, cw, 70, used, ad1T(x, 216, t, { s: cw < 90 ? 19 : 22 })); });
        return s; },
      tap(id, st) { if (st.ready) return; const t = cards[+id.slice(1)]; if (t !== terms[st.k]) return { bad: terms.includes(t) ? 'ยังไม่ใช่หลักนี้ เรียงจากหลักซ้าย' : `${t} ไม่ใช่ค่าของเลขโดดใน ${q4eS(V, dp)}` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === terms.length) st.ready = true; },
      key: st => 'c' + cards.indexOf(terms[st.k]), solve(st) { st.k = terms.length; st.ready = true; },
      steps: [q4eO(q4eS(dg, pick1 + 1), [String(dg), q4eS(dg, pick1 + 2), q4eS(dg, pick1 || 2)].filter(x => x !== q4eS(dg, pick1 + 1)))],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${q4eS(V, dp)} = ${terms.join(' + ')}` }; },

  /* 1445 เปรียบเทียบ เรียงลำดับ */
  c4eCmp(_i, _b, _m, r) { const lv = r.lv || 0, base = rnd(1, 8); let V; do { V = range(1, 4).map(() => { const dp = rnd(1, 3); return base * 1000 + rnd(0, lv === 0 ? 9 : 99) * (lv === 0 ? 100 : 10) + (dp === 3 ? rnd(1, 9) : 0); }); } while (new Set(V).size < 4);
    const T = V.map(v => { const s = q4eS(v, 3).replace(/0+$/, ''); return s.endsWith('.') ? s + '0' : s; }), ord = [0, 1, 2, 3].sort((a, b) => V[a] - V[b]), asc = lv !== 1, O = asc ? ord : ord.slice().reverse(), [p, q] = [O[0], O[3]];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะอูฐเรียงจาก${asc ? 'น้อยไปมาก' : 'มากไปน้อย'} (${st.on.length}/4)` : st.done ? `${T[0]} ${V[0] > V[1] ? '>' : '<'} ${T[1]}` : `${T[0]} ○ ${T[1]}`,
      hint: st => !st.ready ? 'เติม 0 ให้ตำแหน่งเท่ากัน แล้วเทียบทีละหลักจากซ้าย' : `${q4eS(V[0], 3)} กับ ${q4eS(V[1], 3)}`,
      draw(st) { let s = q4Bg({ cactus: false }); V.forEach((v, j) => { const y = 34 + j * 72, rk = st.on.indexOf(j); s += j3Card(st.ready || rk >= 0 ? '' : 'c' + j, 40, y, 520, 62, rk >= 0, j3wArt('camel', 100, y + 58, 52) + ad1T(300, y + 42, T[j], { s: 28 }) + (rk >= 0 ? ad1T(470, y + 40, `${q4eS(v, 3)}`, { s: 16, c: '#8A6D1E' }) + qzTag(530, y + 31, rk + 1, { s: 15, ...QZ_GRN, w: 34 }) : '')); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (j !== O[st.on.length]) return { bad: `ยังมีจำนวนที่${asc ? 'น้อย' : 'มาก'}กว่านี้` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === 4) st.ready = true; },
      key: st => 'c' + O[st.on.length], solve(st) { st.on = O.slice(); st.ready = true; },
      steps: [{ ans: V[0] > V[1] ? '>' : '<', opts: ['>', '<', '='] }], dots: () => [], doneMsg: () => `ถูกต้อง! ${O.map(j => T[j]).join(asc ? ' < ' : ' > ')}` }; },

  c4eAdd0: (_i, _b, _m, r) => q4eCol('+', { dp: lv => lv === 0 ? [1, 1] : lv === 1 ? [2, 2] : [2, 1], lo: 1, hi: 40, carry: false }, r),
  c4eAdd1: (_i, _b, _m, r) => q4eCol('+', { dp: lv => lv === 0 ? [1, 1] : lv === 1 ? [2, 2] : [2, 1], lo: 1, hi: 60, carry: true }, r),
  c4eAdd3: (_i, _b, _m, r) => q4eCol('+', { dp: lv => lv === 0 ? [3, 3] : lv === 1 ? [3, 2] : [3, 1], lo: 1, hi: 40, carry: true }, r),
  c4eSub0: (_i, _b, _m, r) => q4eCol('−', { dp: lv => lv === 0 ? [2, 2] : lv === 1 ? [3, 3] : [3, 2], lo: 20, hi: 90, lo2: 1, hi2: 19, carry: false }, r),
  c4eSub1: (_i, _b, _m, r) => q4eCol('−', { dp: lv => lv === 0 ? [2, 2] : lv === 1 ? [3, 3] : [2, 3], lo: 20, hi: 90, lo2: 1, hi2: 19, carry: true, zero: true }, r),

  /* 1451 บวก ลบระคน */
  c4eMix(_i, _b, _m, r) { const lv = r.lv || 0, dp = lv === 0 ? 1 : lv === 1 ? 2 : 3; let N, O;
    do { N = range(1, 3).map(() => rnd(10 ** dp, 40 * 10 ** dp)); O = shuffle(['+', '−']); } while ((O[0] === '−' && N[0] <= N[1]) || (O[0] === '+' ? N[0] + N[1] : N[0] - N[1]) + (O[1] === '+' ? N[2] : -N[2]) <= 0);
    const R1 = O[0] === '+' ? N[0] + N[1] : N[0] - N[1], R = O[1] === '+' ? R1 + N[2] : R1 - N[2], e = `${q4eS(N[0], dp)} ${O[0]} ${q4eS(N[1], dp)} ${O[1]} ${q4eS(N[2], dp)}`, wrong = O[1] === '+' ? (O[0] === '−' ? N[0] - (N[1] + N[2]) : R) : (O[0] === '+' ? N[0] + (N[1] - N[2]) : R);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${e} — แตะเครื่องหมายตามลำดับที่ต้องคิด` : st.done ? `${e} = ${q4eS(R, dp)}` : 'ผลลัพธ์เท่าใด',
      hint: () => 'มีแต่บวกลบ ทำจากซ้ายไปขวา',
      draw(st) { let s = q4Bg({ cactus: false }); const X = [80, 190, 300, 410, 520], T = st.k === 0 ? [q4eS(N[0], dp), O[0], q4eS(N[1], dp), O[1], q4eS(N[2], dp)] : st.k === 1 ? [null, null, q4eS(R1, dp), O[1], q4eS(N[2], dp)] : [null, null, null, null, q4eS(R, dp)];
        T.forEach((t, i) => { if (t == null) return; const op = i % 2; s += op ? `<g${st.ready ? '' : ` data-t="o${i}" class="ad1-tap"`}><circle cx="${X[i]}" cy="130" r="28" fill="#FFF0F5" stroke="#E5487A" stroke-width="3"/>${ad1T(X[i], 141, t, { s: 30, c: '#C2185B' })}</g>` : `<rect x="${X[i] - 54}" y="100" width="108" height="60" rx="12" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(X[i], 140, t, { s: 22 }); });
        if (st.k >= 1) s += qzTag(300, 220, `ขั้นที่ 1: ${q4eS(N[0], dp)} ${O[0]} ${q4eS(N[1], dp)} = ${q4eS(R1, dp)}`, { s: 17, ...QZ_GRN, w: 400, th: 1 });
        if (st.k >= 2) s += qzTag(300, 262, `ขั้นที่ 2: ${q4eS(R1, dp)} ${O[1]} ${q4eS(N[2], dp)} = ${q4eS(R, dp)}`, { s: 17, ...QZ_GRN, w: 400, th: 1 }); return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== (st.k === 0 ? 1 : 3)) return { bad: 'มีแต่บวกลบ ทำจากซ้ายไปขวา' }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 2) st.ready = true; },
      key: st => 'o' + (st.k === 0 ? 1 : 3), solve(st) { st.k = 2; st.ready = true; },
      steps: [q4eO(q4eS(R, dp), [wrong !== R && wrong > 0 ? q4eS(wrong, dp) : q4eS(R + 10 ** dp, dp), q4eS(R + 1, dp), q4eS(R * 10, dp)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${e} = ${q4eS(R, dp)}` }; },

  c4eWord1: (_i, _b, _m, r) => q4eWord(false, r), c4eShow1: (_i, _b, _m, r) => q4eShow(false, r), c4eWord2: (_i, _b, _m, r) => q4eWord(true, r), c4eShow2: (_i, _b, _m, r) => q4eShow(true, r)
});

/* ด่าน 1441–1455 */
[[1441, 'c4eTenth', 'ช็อกโกแลต 10 ช่อง'], [1442, 'c4eHund', 'ตาราง 100 ช่อง'], [1443, 'c4eThou', 'ลูกคิดทศนิยม'], [1444, 'c4eExpand', 'บัตรรูปกระจาย'], [1445, 'c4eCmp', 'แข่งอูฐทศนิยม'], [1446, 'c4eAdd0', 'ตั้งจุดบวก'], [1447, 'c4eAdd1', 'บวกมีทด'], [1448, 'c4eAdd3', 'บวกเติม 0'], [1449, 'c4eSub0', 'ตั้งจุดลบ'], [1450, 'c4eSub1', 'ลบมีกระจาย'],
  [1451, 'c4eMix', 'บวกลบระคน'], [1452, 'c4eWord1', 'โจทย์ 1 ขั้น'], [1453, 'c4eShow1', 'แสดงวิธีทำ'], [1454, 'c4eWord2', 'โจทย์ 2 ขั้น'], [1455, 'c4eShow2', 'แสดงวิธีทำ 2 ขั้น']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P4C7.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
