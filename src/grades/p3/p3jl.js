/* =========================================================
   v401 (ผู้ใช้ขอ: เกมเสริม ป.3 ภาคเรียนที่ 2) แบบฝึกหัดเสริม ป.3 บทที่ 9 การวัดความยาว (ด่าน 1321–1331) · Q.addPlay · คำนำหน้า j3l · ชนิดเกม c3l*
   1321 c3lCut    ตัดริบบิ้นบนไม้บรรทัด: แตะ +1 ซม. / +1 มม. / −1 มม. ให้ปลายตรงความยาวที่สั่ง แล้วตัด → ? มม.
   1322 c3lMeter  วัดเถาวัลย์: วางไม้เมตรทีละอัน เหลือไม่ถึง 1 ม. ใช้สายวัดวัดส่วนที่เหลือ → ? ม. ? ซม. = ? ซม.
   1323 c3lTrail  เดินป่าไปธง: +1 กม. / +100 ม. ห้ามเลยธง → ? กม. ? ม. = ? ม.
   1324 c3lTool   เลือกเครื่องมือ (แตะเครื่องมือในภาพ) และหน่วยที่เหมาะ
   1325 c3lSpan   คาดคะเนด้วยคืบ / ก้าว / ไม้บรรทัด 30 ซม.: วางทีละคืบจนเต็ม → กี่คืบ → ประมาณกี่ ซม.
   1326 c3lStair  บันไดหน่วย กม. ม. ซม. มม.: แตะลูกศรลง (× 1,000 / × 100 / × 10) หรือขึ้น (÷) ทีละขั้นจนถึงหน่วยที่ถาม
   1327 c3lSnake  งูขดตัว (มองความยาวไม่ออก) ป้ายคนละหน่วย: แตะจากยาวที่สุดไปสั้นที่สุด → ต่างกันกี่ ซม.
   1328 c3lJoin   ตั้งบวก/ลบสองหน่วย: หน่วยเล็กก่อน (ทด / กระจาย — ตัวเลือกเป็นข้อผิดพลาดที่เด็กทำบ่อย) → คำตอบ
   1329 c3lFence  รั้วไม้ไผ่: วางท่อนยาวเท่ากันต่อกัน → ประโยค × → คำตอบ (ทด) · ระดับ 3 แบ่งเชือก: เปลี่ยนเป็นหน่วยเล็ก → ÷ → สองหน่วย
   1330 c3lMap    แผนที่ป่า: ทางผ่านตลาดยาวเท่าไร → ทางไหนสั้นกว่า (แตะทางในภาพได้) → สั้นกว่ากี่เมตร
   1331 c3lStory  โจทย์คูณหาร: วิ่งรอบสนาม / ตัดเชือกเป็นเส้นละ 50 ซม. (ต้องเปลี่ยนหน่วยก่อน) / แบ่งริบบิ้น
   ไฟล์นี้อยู่หลัง p3ld.js · ตัวเลขไม่เกิน 100,000
   ========================================================= */
const j3lU2 = (a, b, U0, U1) => !a && b ? `${fmt(b)} ${U1}` : b ? `${fmt(a)} ${U0} ${fmt(b)} ${U1}` : `${fmt(a)} ${U0}`;
const j3lKM = v => v >= 1000 ? j3lU2(Math.floor(v / 1000), v % 1000, 'กม.', 'ม.') : `${fmt(v)} ม.`;
const j3lMC = v => v >= 100 ? j3lU2(Math.floor(v / 100), v % 100, 'ม.', 'ซม.') : `${v} ซม.`;
const j3lCM = v => j3lU2(Math.floor(v / 10), v % 10, 'ซม.', 'มม.');
/* ตัวเลือกข้อความไม่ซ้ำ (เติมจากรายการสำรองจนครบ n) */
const j3lUniq = (ans, cand, n = 3) => { const o = [ans]; cand.forEach(c => { if (o.length < n && c && !o.includes(c)) o.push(c); }); return shuffle(o); };
/* ไม้บรรทัดขีด มม. (u = พิกเซลต่อ มม.) */
const j3lRul = (x0, y, mm, u) => { let s = `<rect x="${x0 - 12}" y="${y}" width="${mm * u + 24}" height="46" rx="5" fill="#FFF3B0" stroke="#E3A21C" stroke-width="1.6"/>`;
  for (let v = 0; v <= mm; v++) { const L = v % 10 ? v % 5 ? 7 : 11 : 18; s += `<path d="M${(x0 + v * u).toFixed(1)} ${y} v${L}" stroke="#4A4560" stroke-width="${v % 10 ? .8 : 1.5}"/>`; if (!(v % 10)) s += ad1T(x0 + v * u, y + 38, v / 10, { s: 13, c: '#4A4560' }); }
  return s + ad1T(x0 + mm * u - 22, y + 38, 'ซม.', { s: 10, c: '#7A70A0', th: 1 }); };
const j3lTool = (k, x, y, w) => `<svg x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}" viewBox="${p2vb(P2_TOOLS[k][1]).join(' ')}">${p2art(P2_TOOLS[k][1])}</svg>`;
const J3L_TOOL = [['ความยาวของดินสอ', 'pencil', 'ruler', 'ซม.', ['ม.', 'กม.']], ['ความกว้างของหนังสือ', 'book', 'ruler', 'ซม.', ['ม.', 'กม.']], ['ความยาวของเตียง', 'bed', 'meter', 'ม.', ['มม.', 'กม.']],
  ['ความกว้างของห้องเรียน', 'house', 'reel', 'ม.', ['มม.', 'กม.']], ['ความยาวของรถยนต์', 'car', 'reel', 'ม.', ['มม.', 'กม.']], ['ความยาวของเรือ', 'boat', 'reel', 'ม.', ['มม.', 'กม.']],
  ['รอบเอวของน้องฟ้า', 'girl', 'tape', 'ซม.', ['มม.', 'กม.']], ['รอบลำต้นของต้นไม้', 'tree', 'tape', 'ซม.', ['มม.', 'กม.']]];
const J3L_UNIT = [['ความหนาของเหรียญ', 'coin', 'มม.', ['ม.', 'กม.']], ['ความยาวของเต่าทอง', 'ladybug', 'มม.', ['ม.', 'กม.']], ['ระยะทางจากบ้านไปตลาด', 'map', 'กม.', ['มม.', 'ซม.']], ['ระยะทางจากกรุงเทพฯ ไปเชียงใหม่', 'car', 'กม.', ['ซม.', 'มม.']], ['ความสูงของตึก', 'building', 'ม.', ['มม.', 'กม.']]];
const J3L_UN = ['กม.', 'ม.', 'ซม.', 'มม.'], J3L_F = [1000, 100, 10];

/* เกมตั้งบวก/ลบสองหน่วย (U = [หน่วยใหญ่, หน่วยเล็ก, อัตรา]) · ขั้น 1 หน่วยเล็ก (ตัวเลือก = ข้อผิดพลาดที่พบบ่อย) · ขั้น 2 คำตอบ · deco(svg) แต่งภาพ — ใช้ในบทความยาว น้ำหนัก ปริมาตร เงิน */
function j3lColG(U, A0, A1, B0, B1, op, deco = s => s) { const R = U[2];
    const f = (a, b) => j3lU2(a, b, U[0], U[1]), sm = A1 + B1, tp = A1 + R, bt = tp - B1, X1 = op === '+' ? sm - R : bt, X0 = op === '+' ? A0 + B0 + 1 : A0 - 1 - B0;
    const s0 = op === '+' ? { ans: `${fmt(sm - R)} ${U[1]} ทด 1 ${U[0]}`, w: [`${fmt(sm)} ${U[1]}`, `${fmt(sm - R)} ${U[1]} ไม่ต้องทด`] } : { ans: `กระจาย ${fmt(tp)} − ${fmt(B1)} = ${fmt(bt)} ${U[1]}`, w: [`${fmt(B1)} − ${fmt(A1)} = ${fmt(B1 - A1)} ${U[1]}`, `${fmt(A1)} − ${fmt(B1)} ไม่ได้ ตอบ 0 ${U[1]}`] };
    const fin = f(X0, X1), wr = op === '+' ? [f(A0 + B0, X1), f(A0 + B0, sm)] : [f(A0 - B0, B1 - A1), f(A0 - B0, X1)];
    return { ready: true,
      ask: st => st.done ? `${f(A0, A1)} ${op} ${f(B0, B1)} = ${fin}` : st.step === 0 ? `เริ่มที่หน่วยเล็ก (${U[1]}) — ข้อใดถูก` : `${f(A0, A1)} ${op} ${f(B0, B1)} เท่ากับเท่าใด`,
      hint: st => st.step === 0 ? (op === '+' ? `${A1} + ${B1} = ${sm} ครบ ${fmt(R)} ${U[1]} = 1 ${U[0]} ต้องทด` : `${A1} ลบ ${B1} ไม่ได้ กระจาย 1 ${U[0]} = ${fmt(R)} ${U[1]} → ${fmt(tp)} − ${fmt(B1)}`) : op === '+' ? `${U[0]}: ${A0} + ${B0} + 1 (ที่ทด)` : `${U[0]}: ${A0} − 1 (กระจายไปแล้ว) − ${B0}`,
      draw(st) { const x1 = 260, x2 = 400; let s = j3Bg() + `<rect x="130" y="24" width="340" height="250" rx="18" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(x1, 56, U[0], { s: 17, c: '#2F7BC0', th: 1 }) + ad1T(x2, 56, U[1], { s: 17, c: '#2F7BC0', th: 1 }) + `<path d="M${(x1 + x2) / 2} 40 V246" stroke="#D9D3EC" stroke-width="2"/>`;
        const dim = op === '−' && st.step >= 1; s += ad1T(x1, 104, fmt(A0), { s: 28, c: dim ? '#A9A3C3' : '#2B2550' }) + ad1T(x2, 104, fmt(A1), { s: 28, c: dim ? '#A9A3C3' : '#2B2550' });
        if (dim) s += `<path d="M${x1 - 24} 108 L${x1 + 24} 80 M${x2 - 30} 108 L${x2 + 30} 80" stroke="#E5487A" stroke-width="2.5"/>` + ad1T(x1, 76, fmt(A0 - 1), { s: 17, c: '#E5487A' }) + ad1T(x2, 76, fmt(tp), { s: 17, c: '#E5487A' });
        if (op === '+' && st.step >= 1) s += ad1T(x1, 76, '+1', { s: 17, c: '#E5487A' });
        s += ad1T(170, 154, op, { s: 28 }) + ad1T(x1, 154, fmt(B0), { s: 28 }) + ad1T(x2, 154, fmt(B1), { s: 28 }) + `<path d="M150 172 H450" stroke="#2B2550" stroke-width="3"/>`;
        if (st.step >= 1) s += ad1T(x2, 220, fmt(X1), { s: 28, c: '#1E9C70' }); if (st.done) s += ad1T(x1, 220, fmt(X0), { s: 28, c: '#1E9C70' });
        return deco(s); },
      steps: [{ ans: s0.ans, opts: shuffle([s0.ans, ...s0.w]), wide: true }, { ans: fin, opts: j3lUniq(fin, [...wr, f(X0 + (op === '+' ? -1 : 1), X1)]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${f(A0, A1)} ${op} ${f(B0, B1)} = ${fin}` }; }

Object.assign(AD1_GEN, Object.fromEntries(['c3lCut', 'c3lMeter', 'c3lTrail', 'c3lTool', 'c3lSpan', 'c3lStair', 'c3lSnake', 'c3lJoin', 'c3lFence', 'c3lMap', 'c3lStory'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1321 ตัดริบบิ้น */
  c3lCut(_i, _b, _m, r) { const lv = r.lv || 0; let T; do { T = lv === 0 ? rnd(21, 79) : rnd(31, 115); } while (T % 10 === 0 || (lv === 2 && T > 99));
    const c = Math.floor(T / 10), mm = T % 10, u = 520 / 120, X = v => 40 + v * u, tgt = lv === 2 ? `${T} มิลลิเมตร` : `${c} เซนติเมตร ${mm} มิลลิเมตร`;
    return { ready: false, init(st) { st.v = 0; },
      ask: st => !st.ready ? `ตัดริบบิ้นให้ยาว ${tgt} — แตะปุ่มเลื่อนกรรไกร แล้วแตะ “ตัด”` : st.done ? `ริบบิ้นยาว ${j3lCM(T)} = ${T} มม.` : lv === 2 ? `${T} มม. เท่ากับเท่าใด` : 'ริบบิ้นยาวกี่มิลลิเมตร',
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${lv === 2 ? `${T} มม. = ${c} ซม. ${mm} มม. — ` : ''}แตะ +1 ซม. ${c} ครั้ง (ถึงขีดยาวเลข ${c}) แล้ว +1 มม. อีก ${mm} ครั้ง` : 'ขีดยาวมีเลข = เซนติเมตร · ขีดเล็ก 1 ช่อง = 1 มิลลิเมตร') : lv === 2 ? '10 มม. = 1 ซม.' : `${c} ซม. = ${c * 10} มม. แล้วบวกอีก ${mm} มม.`,
      draw(st) { const v = st.v; let s = j3Bg({ trees: false }) + j3lRul(40, 150, 120, u);
        s += v ? `<rect x="${X(0)}" y="116" width="${v * u}" height="24" rx="4" fill="${st.ready ? '#7FD3A8' : '#F49AC1'}" stroke="${st.ready ? '#1E9C70' : '#C2185B'}" stroke-width="1.8"/>` : '';
        s += `<path d="M${X(v)} 104 V200" stroke="#E04D5E" stroke-width="2.5" stroke-dasharray="5 3"/><g transform="translate(${X(v)} 96)"><circle cx="-7" cy="-10" r="6" fill="none" stroke="#E04D5E" stroke-width="3"/><circle cx="7" cy="-10" r="6" fill="none" stroke="#E04D5E" stroke-width="3"/><path d="M-4 -5 L4 8 M4 -5 L-4 8" stroke="#5E5883" stroke-width="3"/></g>`;
        if (!st.ready) s += bvlBtn('cp', 40, 236, 120, 46, '+1 ซม.', '#2F7BC0', 18) + bvlBtn('mp', 172, 236, 120, 46, '+1 มม.', '#1E9C70', 18) + bvlBtn('mm', 304, 236, 120, 46, '−1 มม.', '#EC7F1E', 18) + bvlBtn('cut', 436, 236, 124, 46, 'ตัด ✂', '#7E6ED6', 18);
        else s += qzTag(300, 262, lv === 2 ? `${T} มม.` : `${j3lCM(T)}`, { s: 20, ...QZ_GRN, w: 180 });
        return s + qzTag(300, 44, `ยาว ${tgt}`, { s: 18, ...QZ_BLU, w: 290, th: 1 }); },
      tap(id, st) { if (st.ready) return; const v = st.v;
        if (id === 'cp') { if (v + 10 > 120) return { bad: 'ไม้บรรทัดยาวแค่ 12 ซม.' }; st.v += 10; sfx.pop && sfx.pop(4); return; }
        if (id === 'mp') { if (v + 1 > 120) return { bad: 'สุดไม้บรรทัดแล้ว' }; st.v++; sfx.pop && sfx.pop(6); return; }
        if (id === 'mm') { if (v <= 0) return { bad: 'ยังไม่ได้เลื่อนกรรไกร' }; st.v--; sfx.pop && sfx.pop(2); return; }
        if (id === 'cut') { if (v !== T) return { bad: `ตอนนี้ยาว ${j3lCM(v)} ${v > T ? 'ยาวเกินไป' : 'ยังสั้นไป'} — ต้องการ ${j3lCM(T)}` }; st.ready = true; } },
      key: st => st.v + 10 <= T ? 'cp' : st.v < T ? 'mp' : st.v > T ? 'mm' : 'cut', solve(st) { st.v = T; st.ready = true; },
      steps: lv === 2 ? [{ ans: j3lCM(T), opts: j3lUniq(j3lCM(T), [`${mm} ซม. ${c} มม.`, `${T} ซม.`, `${c * 10} ซม. ${mm} มม.`]), wide: true }] : [{ ans: T, opts: j3Opts(T, [c + mm, c * 100 + mm, c * 10]).map(x => +x.replace(/,/g, '')) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${j3lCM(T)} = ${c * 10} + ${mm} = ${T} มิลลิเมตร` }; },

  /* 1322 วัดเถาวัลย์ด้วยไม้เมตร */
  c3lMeter(_i, _b, _m, r) { const lv = r.lv || 0, m = lv === 0 ? rnd(1, 3) : rnd(2, 4), c = lv === 0 ? rnd(1, 19) * 5 : lv === 1 ? rnd(11, 98) : rnd(1, 9), L = m * 100 + c, px = 500 / ((m + 1) * 100), X = v => 50 + v * px;
    return { ready: false, init(st) { st.k = 0; st.tp = false; },
      ask: st => !st.ready ? `เถาวัลย์ยาวเท่าไร — วางไม้เมตรทีละอัน ส่วนที่เหลือไม่ถึง 1 เมตร ใช้สายวัด` : st.done ? `ยาว ${j3lMC(L)} = ${L} ซม.` : st.step === 0 ? 'เถาวัลย์ยาวเท่าไร' : `${j3lMC(L)} เท่ากับกี่เซนติเมตร`,
      hint: st => !st.ready ? (st.wrong >= 2 ? 'วิธีคิดทีละขั้น: ไม้เมตรวางได้เมื่อเถาวัลย์ที่เหลือยาวตั้งแต่ 1 เมตรขึ้นไป · ที่เหลือสั้นกว่า แตะ “สายวัด”' : 'ไม้เมตร 1 อัน = 1 เมตร = 100 เซนติเมตร') : st.step === 0 ? `ไม้เมตร ${m} อัน = ${m} เมตร และสายวัดอ่านได้ ${c} เซนติเมตร` : `${m} ม. = ${m * 100} ซม. แล้วบวกอีก ${c} ซม.${c < 10 ? ` (ไม่ใช่ ${m}${c})` : ''}`,
      draw(st) { let s = j3Bg({ trees: false }) + `<path d="M${X(0)} 132 C${X(L * .25)} 118 ${X(L * .5)} 146 ${X(L * .75)} 128 S${X(L)} 134 ${X(L)} 130" fill="none" stroke="#4E8B32" stroke-width="10" stroke-linecap="round"/>`;
        for (let j = 0; j <= Math.floor(L / 60); j++) s += `<ellipse cx="${X(j * 60 + 20)}" cy="${118 + (j % 2) * 26}" rx="11" ry="6" fill="#7CCB5A" transform="rotate(${j % 2 ? 30 : -30} ${X(j * 60 + 20)} ${118 + (j % 2) * 26})"/>`;
        for (let j = 0; j < st.k; j++) for (let t = 0; t < 10; t++) s += `<rect x="${X(j * 100 + t * 10)}" y="156" width="${10 * px}" height="16" fill="${t % 2 ? '#fff' : '#E04D5E'}" stroke="#7A3030" stroke-width=".8"/>`;
        for (let j = 0; j < st.k; j++) s += ad1T(X(j * 100 + 50), 196, `${j + 1} ม.`, { s: 13, c: '#7A3030', th: 1 });
        if (st.tp) s += `<rect x="${X(st.k * 100)}" y="156" width="${c * px}" height="16" fill="#FFD23F" stroke="#B88A00" stroke-width="1.2"/>` + ad1T(X(st.k * 100 + c / 2), 196, `${c} ซม.`, { s: 13, c: '#8A6400', th: 1 });
        s += `<path d="M${X(L)} 104 V176" stroke="#5E5883" stroke-width="2" stroke-dasharray="4 3"/>`;
        if (!st.ready) s += bvlBtn('stick', 120, 232, 170, 48, 'วางไม้เมตร', '#E04D5E', 18) + bvlBtn('tape', 310, 232, 170, 48, 'สายวัด', '#C9A100', 18);
        else s += qzTag(300, 256, `ไม้เมตร ${m} อัน กับอีก ${c} ซม.`, { s: 16, ...QZ_GRN, w: 260, th: 1 });
        return s + p1Move('p1-sway', p1Art('frog', 556, 110, 46), -.3); },
      tap(id, st) { if (st.ready) return; const left = L - st.k * 100;
        if (id === 'stick') { if (left < 100) return { bad: `เถาวัลย์ที่เหลือไม่ถึง 1 เมตร วางไม้เมตรอีกอันจะเกินปลาย — ใช้สายวัด` }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; }
        if (id === 'tape') { if (left >= 100) return { bad: `ที่เหลือยังยาวตั้งแต่ 1 เมตร วางไม้เมตรได้อีก` }; st.tp = true; st.ready = true; } },
      key: st => L - st.k * 100 >= 100 ? 'stick' : 'tape', solve(st) { st.k = m; st.tp = true; st.ready = true; },
      steps: [{ ans: j3lMC(L), opts: j3lUniq(j3lMC(L), [j3lU2(m + 1, c, 'ม.', 'ซม.'), j3lU2(m, c < 50 ? c + 10 : c - 10, 'ม.', 'ซม.'), j3lU2(c, m, 'ม.', 'ซม.')]), wide: true }, { ans: fmt(L), opts: j3Opts(L, [+(String(m) + String(c)), m * 1000 + c, m + c]) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${j3lMC(L)} = ${m * 100} + ${c} = ${L} เซนติเมตร` }; },

  /* 1323 เดินป่าไปธง */
  c3lTrail(_i, _b, _m, r) { const lv = r.lv || 0, k = lv === 0 ? rnd(1, 2) : rnd(2, 5), h = rnd(1, 9), D = k * 1000 + h * 100, Mx = (k + 1) * 1000, X = v => 50 + v / Mx * 500, Y = v => 200 - Math.sin(v / Mx * Math.PI * 2) * 34;
    const path = range(0, 50).map(i => `${i ? 'L' : 'M'}${X(i * Mx / 50).toFixed(1)} ${Y(i * Mx / 50).toFixed(1)}`).join(' ');
    return { ready: false, init(st) { st.v = 0; },
      ask: st => !st.ready ? `เดินจากจุดเริ่มไปถึงธง (ธงอยู่ห่าง ${lv === 2 ? `${fmt(D)} เมตร` : j3lKM(D)}) — แตะ +1 กม. หรือ +100 ม. ห้ามเลยธง` : st.done ? `${j3lKM(D)} = ${fmt(D)} ม.` : st.step === 0 ? 'เดินไปทั้งหมดเท่าไร' : `${j3lKM(D)} เท่ากับกี่เมตร`,
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${fmt(D)} ม. = ${fmt(k * 1000)} ม. + ${h * 100} ม. — แตะ +1 กม. ${k} ครั้ง แล้ว +100 ม. ${h} ครั้ง` : '1 กิโลเมตร = 1,000 เมตร = 100 เมตร 10 ครั้ง') : st.step === 0 ? `เดิน +1 กม. ${k} ครั้ง และ +100 ม. ${h} ครั้ง` : `${k} กม. = ${fmt(k * 1000)} ม. แล้วบวกอีก ${h * 100} ม.`,
      draw(st) { let s = j3Bg({ trees: false }) + `<path d="${path}" fill="none" stroke="#C9A56A" stroke-width="22" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#E8D3A6" stroke-width="16" stroke-linecap="round"/>`;
        for (let j = 0; j <= k + 1; j++) { const v = j * 1000, x = X(v), y = Y(v); s += `<rect x="${x - 3}" y="${y - 52}" width="6" height="40" fill="#7A5F44"/><rect x="${x - 30}" y="${y - 70}" width="60" height="24" rx="6" fill="#FFFDF6" stroke="#7A5F44" stroke-width="2"/>` + ad1T(x, y - 52, `${j} กม.`, { s: 13, c: '#6B3E12', th: 1 }); }
        for (let j = 1; j < (k + 1) * 10; j++) if (j % 10) s += `<circle cx="${X(j * 100)}" cy="${Y(j * 100)}" r="2.6" fill="#9A7A4A"/>`;
        s += `<path d="M${X(D)} ${Y(D)} V${Y(D) - 56}" stroke="#5E5883" stroke-width="3"/><path d="M${X(D)} ${Y(D) - 56} l26 9 l-26 9z" fill="#E5487A"/>`;
        if (st.v) s += `<path d="${range(0, 50).filter(i => i * Mx / 50 <= st.v).map((i, n) => `${n ? 'L' : 'M'}${X(i * Mx / 50).toFixed(1)} ${Y(i * Mx / 50).toFixed(1)}`).join(' ')} L${X(st.v).toFixed(1)} ${Y(st.v).toFixed(1)}" fill="none" stroke="#1E9C70" stroke-width="6" stroke-linecap="round"/>`;
        s += p1Art('kid3', X(st.v), Y(st.v) + 6, 40) + (st.ready ? '' : qzTag(X(st.v) < 300 ? X(st.v) + 70 : X(st.v) - 70, Y(st.v) + 34, `${fmt(st.v)} ม.`, { s: 14, ...QZ_GRN, w: 90 }));
        if (!st.ready) s += bvlBtn('km', 70, 280, 150, 46, '+1 กม.', '#2F7BC0', 18) + bvlBtn('hm', 230, 280, 150, 46, '+100 ม.', '#1E9C70', 18) + bvlBtn('fin', 390, 280, 150, 46, 'ถึงธงแล้ว', '#7E6ED6', 17);
        return s; },
      tap(id, st) { if (st.ready) return; const v = st.v;
        if (id === 'km') { if (v + 1000 > D) return { bad: `เดินอีก 1 กม. จะเลยธง (เหลืออีก ${fmt(D - v)} ม.)` }; st.v += 1000; sfx.pop && sfx.pop(3); return; }
        if (id === 'hm') { if (v + 100 > D) return { bad: 'เดินอีก 100 ม. จะเลยธง' }; st.v += 100; sfx.pop && sfx.pop(5); return; }
        if (id === 'fin') { if (v !== D) return { bad: `ยังไม่ถึงธง เหลืออีก ${fmt(D - v)} ม.` }; st.ready = true; } },
      key: st => st.v + 1000 <= D ? 'km' : st.v < D ? 'hm' : 'fin', solve(st) { st.v = D; st.ready = true; },
      steps: [{ ans: j3lKM(D), opts: j3lUniq(j3lKM(D), [j3lU2(k, h * 10, 'กม.', 'ม.'), j3lU2(k + 1, h * 100, 'กม.', 'ม.'), j3lU2(k, h, 'กม.', 'ม.')]), wide: true }, { ans: fmt(D), opts: j3Opts(D, [k * 100 + h * 10, k * 1000 + h * 10, k * 1000 + h]) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${j3lKM(D)} = ${fmt(k * 1000)} + ${h * 100} = ${fmt(D)} เมตร` }; },

  /* 1324 เลือกเครื่องมือและหน่วย */
  c3lTool(_i, _b, _m, r) { const lv = r.lv || 0;
    if (lv === 2) { const [t, e, u, w] = pick(J3L_UNIT); return { ready: true,
      ask: st => st.done ? `${t} ใช้หน่วย ${u}` : `${t} — ควรบอกเป็นหน่วยใด`, hint: () => 'ของเล็กมาก → มม. · ของในห้อง → ซม. / ม. · ระยะทางไกล → กม.',
      draw: st => j3Bg() + qzTag(300, 56, t, { s: 20, ...QZ_BLU, w: 360, th: 1 }) + p1Move('p1-bob', p1Art(e, 300, 250, 120), -.4) + (st.done ? qzTag(300, 290, u, { s: 22, ...QZ_GRN, w: 100 }) : ''),
      steps: [{ ans: u, opts: shuffle([u, ...w]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${t} บอกเป็น${{ 'มม.': 'มิลลิเมตร', 'ซม.': 'เซนติเมตร', 'ม.': 'เมตร', 'กม.': 'กิโลเมตร' }[u]}` }; }
    const [t, e, tool, u, w] = pick(J3L_TOOL.filter((x, i) => lv === 0 ? ['ruler', 'tape'].includes(x[2]) : ['meter', 'reel', 'tape'].includes(x[2]))), bad = { meter: 'reel', reel: 'meter' }[tool], T3 = [tool, ...shuffle(['ruler', 'meter', 'reel', 'tape'].filter(k => k !== tool && k !== bad)).slice(0, 2)], TO = shuffle(T3), NM = k => P2_TOOLS[k][0];
    return { ready: true,
      ask: st => st.done ? `${t}: ${NM(tool)} · หน่วย ${u}` : st.step === 0 ? `${t} — ควรใช้เครื่องมือใดวัด (แตะเครื่องมือได้)` : `ควรบอก${t}เป็นหน่วยใด`,
      hint: st => st.step === 0 ? (tool === 'tape' ? 'วัดรอบ ๆ สิ่งที่โค้ง → สายวัดตัวที่โค้งงอได้' : tool === 'ruler' ? 'ของสั้น ๆ วางบนโต๊ะได้ → ไม้บรรทัด' : 'ของยาวหลายเมตร → ไม้เมตร / สายวัดชนิดตลับ') : 'ของเล็กในมือ → ซม. · ของใหญ่หลายเมตร → ม.',
      draw(st) { let s = j3Bg() + qzTag(300, 50, t, { s: 20, ...QZ_BLU, w: 340, th: 1 }) + p1Move('p1-bob', p1Art(e, 170, 250, 110), -.4);
        TO.forEach((k, j) => { const y = 108 + j * 72, on = st.step > 0 && k === tool; s += `<g${st.step === 0 ? ` data-t="t${j}" class="ad1-tap"` : ''}><rect x="330" y="${y - 30}" width="230" height="62" rx="14" fill="${on ? '#D9F2E7' : '#FFFDF6'}" stroke="${on ? '#1E9C70' : '#C9C3E3'}" stroke-width="${on ? 3 : 2}"/>${j3lTool(k, 368, y, 50)}${ad1T(476, y + 7, NM(k), { s: 16, c: '#2B2550', th: 1 })}</g>`; });
        return s; },
      tap(id, st) { if (st.step !== 0) return; return { pick: NM(TO[+id.slice(1)]) }; },
      steps: [{ ans: NM(tool), opts: TO.map(NM), wide: true }, { ans: u, opts: shuffle([u, ...w]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${t} ใช้${NM(tool)} บอกเป็น ${u}` }; },

  /* 1325 คาดคะเนด้วยคืบ / ก้าว / ไม้บรรทัด */
  c3lSpan(_i, _b, _m, r) { const lv = r.lv || 0, M = [{ u: 'คืบ', cm: 15, obj: 'โต๊ะ', n: rnd(4, 8) }, { u: 'ก้าว', cm: 50, obj: 'ทางเดินในสวน', n: rnd(4, 9) }, { u: 'ไม้บรรทัด', cm: 30, obj: 'กระดาน', n: rnd(3, 7) }][lv], n = M.n, A = n * M.cm, sp = Math.min(74, 480 / n), x0 = 300 - n * sp / 2, unit = lv === 2 ? 'อัน' : M.u;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${M.obj}ยาวประมาณเท่าไร — แตะ “วาง${M.u}” ต่อกันไปจนสุดปลาย (1 ${M.u} ≈ ${M.cm} ซม.)` : st.done ? `${n} ${unit} ≈ ${fmt(A)} ซม.` : st.step === 0 ? `${M.obj}ยาวกี่${lv === 2 ? 'ไม้บรรทัด' : M.u}` : `${M.obj}ยาวประมาณกี่เซนติเมตร`,
      hint: st => !st.ready ? `วาง${M.u}ต่อกันจนถึงปลาย${M.obj} แล้วแตะ “ครบแล้ว”` : st.step === 0 ? `นับ${M.u}ที่วางไว้` : `${M.u}ละประมาณ ${M.cm} ซม. — ${n} × ${M.cm} = ${fmt(A)}`,
      draw(st) { let s = j3Bg({ trees: lv === 1 });
        if (lv === 1) s += `<rect x="${x0}" y="150" width="${n * sp}" height="44" rx="10" fill="#E8D3A6" stroke="#C9A56A" stroke-width="2"/>`; else s += `<rect x="${x0}" y="150" width="${n * sp}" height="22" rx="4" fill="${lv === 0 ? '#C98A4B' : '#3E7C5A'}" stroke="#6B3E12" stroke-width="2"/>` + (lv === 0 ? `<rect x="${x0 + 10}" y="172" width="10" height="60" fill="#A9744A"/><rect x="${x0 + n * sp - 20}" y="172" width="10" height="60" fill="#A9744A"/>` : `<rect x="${x0}" y="150" width="${n * sp}" height="80" rx="4" fill="#3E7C5A" stroke="#6B3E12" stroke-width="3"/>`);
        for (let j = 0; j < st.k; j++) { const a = x0 + j * sp, b = a + sp, c = ['#E5487A', '#2F7BC0', '#EC7F1E'][j % 3];
          s += lv === 1 ? `<ellipse cx="${a + sp / 2}" cy="${j % 2 ? 182 : 162}" rx="${Math.min(16, sp / 3)}" ry="8" fill="${c}" opacity=".85"/><path d="M${a + 2} 140 H${b - 2}" stroke="${c}" stroke-width="3"/>` : lv === 0 ? `<path d="M${a + 2} 144 Q${(a + b) / 2} 100 ${b - 2} 144" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="${a + 3}" cy="144" r="4" fill="${c}"/><circle cx="${b - 3}" cy="144" r="4" fill="${c}"/>` : `<rect x="${a + 1}" y="126" width="${sp - 2}" height="18" rx="2" fill="#FFF3B0" stroke="${c}" stroke-width="2"/>`;
          s += ad1T(a + sp / 2, lv === 0 ? 112 : 120, j + 1, { s: 14, c }); }
        if (!st.ready) s += bvlBtn('put', 140, 268, 170, 48, `วาง${M.u}`, '#2F7BC0', 18) + bvlBtn('fin', 330, 268, 140, 48, 'ครบแล้ว', '#7E6ED6', 17);
        else s += qzTag(300, 290, `${n} ${unit}`, { s: 18, ...QZ_GRN, w: 140 });
        return s + qzTag(300, 42, `1 ${M.u} ≈ ${M.cm} ซม.`, { s: 17, ...QZ_BLU, w: 220, th: 1 }); },
      tap(id, st) { if (st.ready) return; if (id === 'put') { if (st.k >= n) return { bad: `ถึงปลาย${M.obj}แล้ว` }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; } if (id === 'fin') { if (st.k < n) return { bad: `ยังไม่ถึงปลาย${M.obj}` }; st.ready = true; } },
      key: st => st.k < n ? 'put' : 'fin', solve(st) { st.k = n; st.ready = true; },
      steps: [{ ans: n, opts: [n - 1, n, n + 1, n + 2] }, { ans: fmt(A), opts: j3Opts(A, [n * 10, A + M.cm, A - M.cm, n + M.cm]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${n} ${unit} × ${M.cm} ซม. ≈ ${fmt(A)} ซม.${A >= 100 ? ` (≈ ${j3lMC(A)})` : ''}` }; },

  /* 1326 บันไดหน่วย */
  c3lStair(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, v;
    if (lv === 0) { a = rnd(0, 2); b = a + 1; v = a === 2 ? rnd(3, 40) : rnd(2, 9); } else if (lv === 1) { a = 1; b = 3; v = rnd(2, 9); } else { b = rnd(0, 2); a = b + 1; v = rnd(2, 9) * J3L_F[b]; if (b === 2) v = rnd(3, 60) * 10; }
    let ans = v; if (b > a) for (let i = a; i < b; i++) ans *= J3L_F[i]; else for (let i = a - 1; i >= b; i--) ans /= J3L_F[i];
    const Y = i => 66 + i * 70;
    return { ready: false, init(st) { st.c = a; st.v = v; },
      ask: st => !st.ready ? `${fmt(v)} ${J3L_UN[a]} = ? ${J3L_UN[b]} — แตะลูกศรเดินบนบันไดหน่วยทีละขั้น` : st.done ? `${fmt(v)} ${J3L_UN[a]} = ${fmt(ans)} ${J3L_UN[b]}` : `${fmt(v)} ${J3L_UN[a]} เท่ากับกี่${J3L_UN[b]}`,
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: จาก ${J3L_UN[st.c]} ${b > st.c ? `ลงไป ${J3L_UN[st.c + 1]} ใช้ × ${fmt(J3L_F[st.c])}` : `ขึ้นไป ${J3L_UN[st.c - 1]} ใช้ ÷ ${fmt(J3L_F[st.c - 1])}`}` : 'หน่วยใหญ่ → หน่วยเล็ก ลงบันได (คูณ) · หน่วยเล็ก → หน่วยใหญ่ ขึ้นบันได (หาร)') : 'ดูตัวเลขบนบันไดขั้นสุดท้าย',
      draw(st) { let s = j3Bg({ trees: false });
        J3L_UN.forEach((u, i) => { const on = i === st.c, tg = i === b; s += `<rect x="200" y="${Y(i) - 24}" width="200" height="48" rx="12" fill="${on ? '#FFF0B8' : tg ? '#EEF6FF' : '#E8D3A6'}" stroke="${on ? '#E5A92E' : tg ? '#2F7BC0' : '#9A7A4A'}" stroke-width="${on || tg ? 3.5 : 2}"/>` + ad1T(240, Y(i) + 8, u, { s: 20, c: '#6B3E12' }) + (on ? ad1T(340, Y(i) + 9, fmt(st.v), { s: 22, c: '#C2185B' }) : tg && !st.ready ? ad1T(340, Y(i) + 9, '?', { s: 22, c: '#2F7BC0' }) : ''); });
        for (let i = 0; i < 3; i++) { const yM = (Y(i) + Y(i + 1)) / 2; s += `<g${st.ready ? '' : ` data-t="d${i}" class="ad1-tap"`}><rect x="420" y="${yM - 24}" width="130" height="48" rx="12" fill="#D9F2E7" stroke="#1E9C70" stroke-width="2.5"/><path d="M440 ${yM - 12} v22 m-7 -8 l7 9 l7 -9" fill="none" stroke="#1E9C70" stroke-width="3"/>${ad1T(500, yM + 7, '× ' + fmt(J3L_F[i]), { s: 16, c: '#1E7A58' })}</g>`;
          s += `<g${st.ready ? '' : ` data-t="u${i}" class="ad1-tap"`}><rect x="50" y="${yM - 24}" width="130" height="48" rx="12" fill="#FFF0F4" stroke="#E5487A" stroke-width="2.5"/><path d="M70 ${yM + 12} v-22 m-7 8 l7 -9 l7 9" fill="none" stroke="#E5487A" stroke-width="3"/>${ad1T(130, yM + 7, '÷ ' + fmt(J3L_F[i]), { s: 16, c: '#B5345F' })}</g>`; }
        return s + p1Move('p1-sway', p1Art('frog', 300, Y(st.c) - 16, 34), -.3); },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), dn = id[0] === 'd';
        if (dn ? i !== st.c : i !== st.c - 1) return { bad: `ลูกศรนี้ไม่ได้เริ่มจากขั้น ${J3L_UN[st.c]} ที่อยู่ตอนนี้` };
        if (dn !== (b > st.c)) return { bad: dn ? `${J3L_UN[b]} อยู่ข้างบน ต้องขึ้นบันได (หาร)` : `${J3L_UN[b]} อยู่ข้างล่าง ต้องลงบันได (คูณ)` };
        st.v = dn ? st.v * J3L_F[i] : st.v / J3L_F[i]; st.c = dn ? st.c + 1 : st.c - 1; sfx.pop && sfx.pop(st.c + 3); if (st.c === b) st.ready = true; },
      key: st => b > st.c ? 'd' + st.c : 'u' + (st.c - 1), solve(st) { st.c = b; st.v = ans; st.ready = true; },
      steps: [{ ans: fmt(ans), opts: j3Opts(ans, b > a ? [ans / 10, ans * 10] : [ans * 10, v * J3L_F[b]].filter(x => x <= 100000)) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(v)} ${J3L_UN[a]} = ${fmt(ans)} ${J3L_UN[b]}` }; },

  /* 1327 งูขดตัว เรียงจากยาวไปสั้น */
  c3lSnake(_i, _b, _m, r) { const lv = r.lv || 0; let V;
    do { V = lv === 2 ? [rnd(10, 19) * 100 + rnd(0, 1) * 50, rnd(10, 19) * 100 + rnd(0, 9) * 5, 1000 + rnd(1, 9) * 10] : [rnd(12, 29) * 10 + rnd(0, 9), rnd(12, 29) * 10, rnd(1, 2) * 100 + rnd(1, 9)]; } while (new Set(V).size < 3 || Math.min(...V.map((x, i) => Math.min(...V.filter((y, j) => j !== i).map(y => Math.abs(x - y))))) < 4);
    const L = lv === 2 ? [j3lKM(V[0]), `${fmt(V[1])} ม.`, j3lKM(V[2])] : lv === 1 ? [`${fmt(V[0] * 10)} มม.`, `${V[1]} ซม.`, j3lMC(V[2])] : [j3lMC(V[0]), `${V[1]} ซม.`, j3lMC(V[2])], U = lv === 2 ? 'ม.' : 'ซม.', ORD = [0, 1, 2].sort((x, y) => V[y] - V[x]), P = shuffle([0, 1, 2]), CO = ['#4E9A3A', '#D9822B', '#7E6ED6'];
    const coil = (x, y, c, k) => `<path d="M${x} ${y} m-46 0 a46 30 0 1 0 92 0 a38 24 0 1 0 -76 0 a28 18 0 1 0 58 0 a18 12 0 1 0 -38 0" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" transform="rotate(${k * 20 - 20} ${x} ${y})"/><circle cx="${x - 46}" cy="${y - 4}" r="10" fill="${c}"/><circle cx="${x - 49}" cy="${y - 7}" r="2.4" fill="#fff"/>`;
    return { ready: false, init(st) { st.o = []; },
      ask: st => !st.ready ? `${lv === 2 ? 'ทางเดิน' : 'งู'}ตัวไหนยาวที่สุด — แตะเรียงจากยาวที่สุดไปสั้นที่สุด (เปลี่ยนเป็นหน่วยเดียวกันก่อน)` : st.done ? `ยาวที่สุดยาวกว่าสั้นที่สุด ${fmt(V[ORD[0]] - V[ORD[2]])} ${U}` : `ยาวที่สุดยาวกว่าสั้นที่สุดกี่${lv === 2 ? 'เมตร' : 'เซนติเมตร'}`,
      hint: st => !st.ready ? (st.wrong >= 1 ? 'เปลี่ยนเป็น' + (lv === 2 ? 'เมตร' : 'เซนติเมตร') + ': ' + P.map(i => `${L[i]} = ${fmt(V[i])} ${U}`).join(' · ') : 'หน่วยต่างกัน เปลี่ยนให้เป็นหน่วยเดียวกันก่อนเปรียบเทียบ') : `${fmt(V[ORD[0]])} − ${fmt(V[ORD[2]])}`,
      draw(st) { let s = j3Bg({ trees: false });
        P.forEach((i, j) => { const x = 110 + j * 190, done = st.o.includes(i), rk = st.o.indexOf(i);
          s += `<g${st.ready ? '' : ` data-t="s${i}" class="ad1-tap"`}><rect x="${x - 86}" y="76" width="172" height="200" rx="18" fill="${done ? '#D9F2E7' : '#FFFDF6'}" stroke="${done ? '#1E9C70' : '#C9C3E3'}" stroke-width="${done ? 3 : 2}"/>${lv === 2 ? `<path d="M${x - 60} 200 C${x - 20} 120 ${x + 20} 240 ${x + 60} 150" fill="none" stroke="${CO[j]}" stroke-width="10" stroke-dasharray="14 8" stroke-linecap="round"/>` : coil(x, 170, CO[j], j)}${ad1T(x, 110, L[i], { s: 17, c: '#2B2550', th: 1 })}${done ? ad1T(x, 258, `= ${fmt(V[i])} ${U}`, { s: 16, c: '#1E7A58', th: 1 }) : ''}</g>`;
          if (done) s += `<circle cx="${x + 70}" cy="84" r="17" fill="#1E9C70"/>` + ad1T(x + 70, 91, rk + 1, { s: 18, c: '#fff' }); });
        return s + ad1T(300, 312, 'ยาวที่สุด → สั้นที่สุด', { s: 15, c: '#5E5883', th: 1 }); },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.o.includes(i)) return; if (i !== ORD[st.o.length]) return { bad: `${L[i]} = ${fmt(V[i])} ${U} — ยังไม่ใช่${st.o.length ? 'ตัวที่ยาวรองลงมา' : 'ตัวที่ยาวที่สุด'}` }; st.o.push(i); sfx.pop && sfx.pop(st.o.length + 3); if (st.o.length === 3) st.ready = true; },
      key: st => 's' + ORD[st.o.length], solve(st) { st.o = ORD.slice(); st.ready = true; },
      steps: [{ ans: fmt(V[ORD[0]] - V[ORD[2]]), opts: j3Opts(V[ORD[0]] - V[ORD[2]], [V[ORD[0]] - V[ORD[1]], V[ORD[1]] - V[ORD[2]], V[ORD[0]] + V[ORD[2]]].filter(x => x > 0 && x !== V[ORD[0]] - V[ORD[2]])) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(V[ORD[0]])} − ${fmt(V[ORD[2]])} = ${fmt(V[ORD[0]] - V[ORD[2]])} ${U}` }; },

  /* 1328 ตั้งบวก / ลบ สองหน่วย */
  c3lJoin(_i, _b, _m, r) { const lv = r.lv || 0, op = lv === 1 || (lv === 2 && rnd(0, 1)) ? '−' : '+', U = lv === 0 ? ['ซม.', 'มม.', 10] : lv === 1 ? ['ม.', 'ซม.', 100] : ['กม.', 'ม.', 1000], R = U[2];
    let A0, A1, B0, B1; do { A0 = lv === 2 ? rnd(2, 9) : rnd(12, 68); B0 = lv === 2 ? rnd(1, A0 - 1) : rnd(5, A0 - 3); A1 = rnd(1, R - 1); B1 = rnd(1, R - 1); } while (op === '+' ? A1 + B1 < R || A1 + B1 === R : A1 >= B1);
    return j3lColG(U, A0, A1, B0, B1, op, s => s + p1Move('p1-sway', p1Art('frog', 530, 280, 52), -.3)); },

  /* 1329 รั้วไม้ไผ่ (คูณ) / แบ่งเชือก (หาร) */
  c3lFence(_i, _b, _m, r) { const lv = r.lv || 0;
    if (lv === 2) { const n = rnd(2, 5), qm = rnd(1, 3), qc = rnd(5, 95), q = qm * 100 + qc, T = q * n, tm = Math.floor(T / 100), tc = T % 100;
      return { ready: true,
        ask: st => st.done ? `คนละ ${j3lMC(q)}` : st.step === 0 ? `เชือกยาว ${j3lMC(T)} แบ่งให้ ${n} คนเท่า ๆ กัน — ขั้นแรก เปลี่ยนเป็นเซนติเมตร` : st.step === 1 ? `${fmt(T)} ÷ ${n} = ? ซม.` : `${q} ซม. เท่ากับเท่าใด`,
        hint: st => st.step === 0 ? `${tm} ม. = ${tm * 100} ซม. บวกอีก ${tc} ซม.` : st.step === 1 ? `หารยาว ${fmt(T)} ÷ ${n}` : `${q} ซม. = ${qm} ม. ${qc} ซม.`,
        draw(st) { let s = j3Bg() + qzTag(300, 50, `เชือก ${j3lMC(T)} แบ่ง ${n} คน`, { s: 20, ...QZ_BLU, w: 330, th: 1 }) + `<path d="M70 170 C200 150 400 190 530 170" fill="none" stroke="#C98A4B" stroke-width="10" stroke-linecap="round"/>`;
          if (st.step >= 2) for (let j = 1; j < n; j++) s += `<path d="M${70 + j * 460 / n} 150 v40" stroke="#E04D5E" stroke-width="3" stroke-dasharray="4 3"/>`;
          for (let j = 0; j < n; j++) s += p1Art('kid' + [1, 4, 7, 10, 2][j], 70 + (j + .5) * 460 / n, 270, 50) + (st.done ? ad1T(70 + (j + .5) * 460 / n, 214, j3lMC(q), { s: 13, c: '#1E7A58', th: 1 }) : '');
          return s; },
        steps: [{ ans: fmt(T), opts: j3Opts(T, [tm * 10 + tc, tm * 1000 + tc, tm + tc]), wide: true }, { ans: fmt(q), opts: j3Opts(q, [q + 10, q * 10, Math.floor(T / 10 / n)].filter(x => x !== q)) }, { ans: j3lMC(q), opts: j3lUniq(j3lMC(q), [j3lU2(qm, qc + 10 > 99 ? qc - 10 : qc + 10, 'ม.', 'ซม.'), j3lU2(q, 0, 'ม.', 'ซม.'), j3lU2(qm + 1, qc, 'ม.', 'ซม.')]), wide: true }],
        dots: () => [], doneMsg: () => `ถูกต้อง! ${j3lMC(T)} = ${fmt(T)} ซม. ÷ ${n} = ${q} ซม. = ${j3lMC(q)}` }; }
    const n = rnd(3, 5), cmm = lv === 1, U = cmm ? ['ซม.', 'มม.', 10] : ['ม.', 'ซม.', 100]; let a, b; do { a = cmm ? rnd(8, 15) : 1; b = cmm ? rnd(2, 9) : rnd(3, 19) * 5; } while (b * n < U[2]);
    const p = a * U[2] + b, T = p * n, f = v => j3lU2(Math.floor(v / U[2]), v % U[2], U[0], U[1]), item = cmm ? 'ดินสอ' : 'ไม้ไผ่', cnt = cmm ? 'แท่ง' : 'ท่อน', W = Math.min(110, 480 / n), x0 = 300 - n * W / 2;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${item}${cnt}ละ ${f(p)} วางต่อกัน ${n} ${cnt} — แตะ “วางต่อ” ทีละ${cnt}แล้วแตะ “ครบ”` : st.done ? `${f(p)} × ${n} = ${f(T)}` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : `ยาวรวมเท่าไร`,
      hint: st => !st.ready ? `วาง ${n} ${cnt}` : st.step === 0 ? `ยาวเท่ากัน ${n} ${cnt} → คูณ` : `${U[1]}: ${b} × ${n} = ${b * n} = ${f(b * n)} → ทด · ${U[0]}: ${a} × ${n} + ${Math.floor(b * n / U[2])}`,
      draw(st) { let s = j3Bg({ trees: false }) + qzTag(300, 42, `${cnt}ละ ${f(p)}`, { s: 18, ...QZ_BLU, w: 220, th: 1 });
        for (let j = 0; j < st.k; j++) { const x = x0 + j * W; s += cmm ? `<rect x="${x + 2}" y="140" width="${W - 16}" height="20" rx="3" fill="${['#7FD3A8', '#F49AC1', '#9CC9F2', '#FFD23F', '#C9B4F2'][j]}" stroke="#4A4560" stroke-width="1.5"/><path d="M${x + W - 14} 140 l12 10 l-12 10z" fill="#F2D2A2" stroke="#4A4560" stroke-width="1.5"/>` : `<rect x="${x + 2}" y="138" width="${W - 4}" height="22" rx="10" fill="#9CCB5A" stroke="#5E8E2E" stroke-width="2"/><path d="M${x + W / 2} 138 v22" stroke="#5E8E2E" stroke-width="2"/>`; s += ad1T(x + W / 2, 186, j + 1, { s: 14, c: '#5E5883' }); }
        if (st.ready) s += `<path d="M${x0} 206 H${x0 + n * W}" stroke="#1E9C70" stroke-width="2.5"/><path d="M${x0} 198 v16 M${x0 + n * W} 198 v16" stroke="#1E9C70" stroke-width="2.5"/>` + ad1T(300, 232, st.done ? f(T) : `${n} ${cnt} = ?`, { s: 17, c: '#1E7A58', th: 1 });
        if (!st.ready) s += bvlBtn('add', 140, 266, 170, 48, 'วางต่อ', '#2F7BC0', 18) + bvlBtn('fin', 330, 266, 140, 48, 'ครบ', '#7E6ED6', 18);
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'add') { if (st.k >= n) return { bad: `ครบ ${n} ${cnt}แล้ว` }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; } if (id === 'fin') { if (st.k < n) return { bad: `ยังวางไม่ครบ ${n} ${cnt}` }; st.ready = true; } },
      key: st => st.k < n ? 'add' : 'fin', solve(st) { st.k = n; st.ready = true; },
      steps: [{ ans: `${f(p)} × ${n}`, opts: shuffle([`${f(p)} × ${n}`, `${f(p)} + ${n}`, `${f(p)} ÷ ${n}`]), wide: true }, { ans: f(T), opts: j3lUniq(f(T), [j3lU2(a * n, b * n, U[0], U[1]), f(T + U[2]), f(T - U[2])]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${f(p)} × ${n} = ${f(T)}` }; },

  /* 1330 แผนที่ป่า */
  c3lMap(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, c; do { a = lv === 0 ? rnd(20, 70) * 10 : rnd(lv === 1 ? 6 : 12, lv === 1 ? 19 : 35) * 100 + rnd(1, 9) * 10; b = lv === 0 ? rnd(20, 70) * 10 : rnd(lv === 1 ? 6 : 12, lv === 1 ? 19 : 35) * 100 + rnd(1, 9) * 10; c = a + b + (rnd(0, 1) ? 1 : -1) * rnd(3, 40) * 10; } while (c <= Math.max(a, b) + 50 || c > 100000);
    const S = a + b, sh = S < c ? 'ทางผ่านตลาด' : 'ทางตรง', d = Math.abs(S - c);
    return { ready: true,
      ask: st => st.done ? `${sh}สั้นกว่า ${j3lKM(d)}` : st.step === 0 ? 'ทางผ่านตลาด (บ้าน → ตลาด → โรงเรียน) ยาวเท่าไร' : st.step === 1 ? 'ทางไหนสั้นกว่า (แตะทางในภาพได้)' : 'สั้นกว่ากี่เมตร',
      hint: st => st.step === 0 ? `${j3lKM(a)} + ${j3lKM(b)} — ครบ 1,000 ม. = 1 กม.` : st.step === 1 ? `เทียบ ${j3lKM(S)} กับ ${j3lKM(c)}` : `${fmt(Math.max(S, c))} − ${fmt(Math.min(S, c))} ม.`,
      draw(st) { let s = j3Bg({ trees: false }); const A = [80, 250], M = [300, 96], B = [520, 250], hl = st.step >= 2 || st.done;
        s += `<g${st.step === 1 ? ' data-t="rA" class="ad1-tap"' : ''}><path d="M${A} L${M} L${B}" fill="none" stroke="${hl && sh === 'ทางผ่านตลาด' ? '#1E9C70' : '#EC7F1E'}" stroke-width="12" stroke-linejoin="round" stroke-dasharray="20 8"/></g>`;
        s += `<g${st.step === 1 ? ' data-t="rB" class="ad1-tap"' : ''}><path d="M${A} Q300 330 ${B}" fill="none" stroke="${hl && sh === 'ทางตรง' ? '#1E9C70' : '#2F7BC0'}" stroke-width="12" stroke-dasharray="20 8"/></g>`;
        s += p1Art('house', A[0], A[1] + 12, 62) + p1Art('shop', M[0], M[1] + 10, 60) + p1Art('building', B[0], B[1] + 12, 62) + ad1T(A[0], A[1] + 34, 'บ้าน', { s: 13, th: 1 }) + ad1T(M[0], M[1] - 52, 'ตลาด', { s: 13, th: 1 }) + ad1T(B[0], B[1] + 34, 'โรงเรียน', { s: 13, th: 1 });
        s += qzTag(170, 150, j3lKM(a), { s: 15, f: '#FFF6E8', st: '#EC7F1E', c: '#B85A0A', th: 1 }) + qzTag(430, 150, j3lKM(b), { s: 15, f: '#FFF6E8', st: '#EC7F1E', c: '#B85A0A', th: 1 }) + qzTag(300, 300, j3lKM(c), { s: 15, ...QZ_BLU, th: 1 });
        if (st.step >= 1) s += qzTag(300, 196, `ผ่านตลาด = ${j3lKM(S)}`, { s: 15, ...QZ_GRN, th: 1, w: 230 });
        return s; },
      tap(id, st) { if (st.step !== 1) return; return { pick: id === 'rA' ? 'ทางผ่านตลาด' : 'ทางตรง' }; },
      steps: [{ ans: j3lKM(S), opts: j3lUniq(j3lKM(S), [j3lKM(S + 1000), j3lKM(S - 1000 > 0 ? S - 1000 : S + 2000), `${fmt(S)} กม.`]), wide: true }, { ans: sh, opts: ['ทางผ่านตลาด', 'ทางตรง'], wide: true }, { ans: j3lKM(d), opts: j3lUniq(j3lKM(d), [j3lKM(d + 100), j3lKM(d + 1000), j3lKM(S + c > 100000 ? d + 10 : S + c)]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ทางผ่านตลาด ${j3lKM(S)} · ทางตรง ${j3lKM(c)} → ${sh}สั้นกว่า ${j3lKM(d)}` }; },

  /* 1331 โจทย์คูณหาร */
  c3lStory(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM); let T;
    if (lv === 0) { const lap = pick([200, 400, 500]), n = rnd(3, 9), D = lap * n; T = { story: [`${nm}วิ่งรอบสนาม รอบละ ${lap} เมตร วิ่ง ${n} รอบ`, 'วิ่งได้ระยะทางเท่าไร'], sent: `${lap} × ${n}`, w: [`${lap} + ${n}`, `${lap} ÷ ${n}`], ans: j3lKM(D), aw: [j3lKM(D + 1000), `${fmt(D)} กม.`, j3lKM(lap + n)], pic: 'track', n, why: `${fmt(D)} ม. = ${j3lKM(D)}` }; }
    else if (lv === 1) { const A = rnd(2, 9), pc = pick([20, 25, 50]), N = A * 100 / pc; T = { story: [`${nm}มีเชือกยาว ${A} เมตร`, `ตัดเป็นเส้นละ ${pc} เซนติเมตร ได้กี่เส้น`], sent: `${A * 100} ÷ ${pc}`, w: [`${A} ÷ ${pc}`, `${A * 100} × ${pc}`], ans: `${N} เส้น`, aw: [`${N + 1} เส้น`, `${A * pc} เส้น`, `${Math.max(1, N - 2)} เส้น`], pic: 'rope', n: Math.min(N, 12), why: `เปลี่ยน ${A} ม. = ${A * 100} ซม. ก่อน แล้วหาร` }; }
    else { const n = rnd(2, 5), q = rnd(15, 95), Tm = q * n; T = { story: [`ริบบิ้นยาว ${j3lMC(Tm)} แบ่งให้เพื่อน ${n} คนเท่า ๆ กัน`, 'ได้คนละกี่เซนติเมตร'], sent: `${Tm} ÷ ${n}`, w: [`${Tm} × ${n}`, `${Math.floor(Tm / 100)} ÷ ${n}`], ans: `${q} ซม.`, aw: [`${q + 10} ซม.`, `${Math.floor(q / 10) || q + 1} ซม.`, `${q * 10} ซม.`], pic: 'ribbon', n, why: `${j3lMC(Tm)} = ${Tm} ซม. แล้วหารด้วย ${n}` }; }
    return { ready: true,
      ask: st => st.done ? `ตอบ ${T.ans}` : st.step === 0 ? `${T.story.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 0 ? 'วิ่งรอบละเท่ากันหลายรอบ → คูณ' : `หน่วยต่างกัน เปลี่ยนเป็นเซนติเมตรก่อน แล้วหาร`) : T.why,
      draw(st) { let s = j3Bg() + bmzStory(T.story, 10);
        if (T.pic === 'track') { s += `<ellipse cx="300" cy="210" rx="190" ry="70" fill="#E58A5A"/><ellipse cx="300" cy="210" rx="150" ry="42" fill="#8CC36A"/>`; for (let j = 0; j < T.n; j++) s += `<circle cx="${210 + j * 22}" cy="210" r="8" fill="${j % 2 ? '#2F7BC0' : '#E5487A'}"/>`; s += p1Art('kid4', 470, 222, 46) + ad1T(300, 236, `${T.n} รอบ`, { s: 14, c: '#1E5A2A', th: 1 }); }
        else if (T.pic === 'rope') { s += `<path d="M60 180 C200 160 400 200 540 180" fill="none" stroke="#C98A4B" stroke-width="10" stroke-linecap="round"/>`; if (st.step >= 1) for (let j = 1; j < T.n; j++) s += `<path d="M${60 + j * 480 / T.n} 160 v40" stroke="#E04D5E" stroke-width="3" stroke-dasharray="4 3"/>`; s += p1Art('kid1', 300, 296, 56); }
        else { s += `<rect x="60" y="160" width="480" height="24" rx="4" fill="#F49AC1" stroke="#C2185B" stroke-width="2"/>`; if (st.step >= 1) for (let j = 1; j < T.n; j++) s += `<path d="M${60 + j * 480 / T.n} 150 v44" stroke="#5E5883" stroke-width="3" stroke-dasharray="4 3"/>`; for (let j = 0; j < T.n; j++) s += p1Art('kid' + [2, 5, 9, 0, 3][j], 60 + (j + .5) * 480 / T.n, 290, 48); }
        return s; },
      steps: [{ ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: T.ans, opts: j3lUniq(T.ans, T.aw), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} → ${T.ans}` }; }
});

/* ด่าน 1321–1331 */
[[1321, 'c3lCut', 'ตัดริบบิ้น'], [1322, 'c3lMeter', 'วัดเถาวัลย์'], [1323, 'c3lTrail', 'เดินป่าไปธง'], [1324, 'c3lTool', 'เลือกเครื่องมือวัด'], [1325, 'c3lSpan', 'คาดคะเนความยาว'], [1326, 'c3lStair', 'บันไดหน่วย'], [1327, 'c3lSnake', 'งูตัวไหนยาวที่สุด'], [1328, 'c3lJoin', 'บวก ลบ สองหน่วย'], [1329, 'c3lFence', 'รั้วไม้ไผ่'], [1330, 'c3lMap', 'แผนที่ป่า'], [1331, 'c3lStory', 'โจทย์คูณหารความยาว']].forEach(([id, kind, title]) => { const L = LESSONS_P3C9.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
