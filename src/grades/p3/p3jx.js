/* =========================================================
   v405 (ผู้ใช้ขอ: เกมเสริม ป.3 ภาคเรียนที่ 2) แบบฝึกหัดเสริม ป.3 บทที่ 13 การบวก ลบ คูณ หารระคน (ด่าน 1401–1406) · Q.addPlay · คำนำหน้า j3x · ชนิดเกม c3x*
   ป.3 เขียนประโยคระคนมีวงเล็บเสมอ (ใช้ bmzVal / bmzTxt / bmzBuilder ของ p2bmz.js: t = [a, op, b, op, c], br 'L' = (a op b) op c · 'R' = a op (b op c))
   1401 c3xBrk    ทำในวงเล็บก่อน: แตะเครื่องหมายในวงเล็บ (ผิด = ช่วย) → ในวงเล็บได้เท่าไร → ผลลัพธ์
   1402 c3xSense  ไม่ต้องคิดทั้งหมด: เทียบ > < = 2 คู่ที่มีส่วนเหมือนกัน (ดูแค่ส่วนที่ต่าง) → เหตุผล · ระดับ 3 เลือกจำนวนให้ได้ผลลัพธ์ตามเป้า
   1403 c3xBuild  สถานการณ์ในภาพ → ต่อประโยคสัญลักษณ์ด้วยชิ้นตัวเลข/เครื่องหมาย (bmzBuilder) → คำตอบ
   1404 c3xShow   แสดงวิธีทำ 2 ขั้นตอน: ประโยคสัญลักษณ์ → ขั้นที่ 1 → ขั้นที่ 2 (มีแผนภาพ)
   1405 c3xMore   โจทย์ 2 ขั้นตอนที่มีการเปรียบเทียบ (มากกว่า/น้อยกว่า) และการแบ่ง พร้อมแผนภาพแถบ
   1406 c3xMake   นักแต่งโจทย์: แตะการ์ดโจทย์ที่ตรงกับประโยคสัญลักษณ์ (ตัวลวงสลับเครื่องหมาย/ลำดับ) → หาคำตอบ
   ไฟล์นี้อยู่หลัง p3xd.js · ตัวเลขไม่เกิน 100,000
   ========================================================= */
const j3xTok = (t, br) => [...(br === 'L' ? ['('] : []), t[0], t[1], ...(br === 'R' ? ['('] : []), t[2], ...(br === 'L' ? [')'] : []), t[3], t[4], ...(br === 'R' ? [')'] : [])];
const j3xIn = (t, br) => br === 'L' ? BMZ_OP[t[1]](t[0], t[2]) : BMZ_OP[t[3]](t[2], t[4]);
/* แถบเปรียบเทียบ: rows [[ชื่อ, ค่า, สี, ป้าย]] */
const j3xBars = (rows, y0, mx, o = {}) => rows.map(([n, v, c, lb], i) => { const w = Math.max(30, v / mx * (o.W || 380)), y = y0 + i * 44; return ad1T(o.x0 - 10 || 140, y + 22, n, { s: 14, a: 'end', th: 1 }) + `<rect x="${o.x0 || 150}" y="${y}" width="${w}" height="32" rx="6" fill="${c}"/>` + ad1T((o.x0 || 150) + w / 2, y + 22, lb, { s: 14, th: 1 }); }).join('');

Object.assign(AD1_GEN, Object.fromEntries(['c3xBrk', 'c3xSense', 'c3xBuild', 'c3xShow', 'c3xMore', 'c3xMake'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1401 ทำในวงเล็บก่อน */
  c3xBrk(_i, _b, _m, r) { const lv = r.lv || 0; let t, br;
    for (let n = 0; n < 200; n++) { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9);
      if (lv === 0) { t = pick([[a * 10 + b, '+', c * 6, '×', rnd(2, 4)], [rnd(30, 90), '−', rnd(5, 25), '×', rnd(2, 5)]]); br = 'L'; }
      else if (lv === 1) { t = pick([[rnd(100, 900), '−', a * 10, '÷', 0], [a * 100, '+', b * 50, '÷', 5]]); if (t[4] === 0) { const k = pick([2, 3, 4, 5]); t[4] = k; t[0] = t[2] + k * rnd(20, 90); } br = 'L'; }
      else { t = pick([[rnd(200, 900), '−', a, '×', b * 10], [rnd(10, 60), '×', b, '+', c], [rnd(2, 9) * 100, '÷', 0, '×', 0]]); if (t[2] === 0) { const k = pick([2, 4, 5]), m = rnd(2, 5); t = [k * m * 100, '÷', k, '×', m]; } br = 'R'; }
      const v = bmzVal(t, br), inn = j3xIn(t, br); if (Number.isInteger(v) && v > 0 && v <= 100000 && Number.isInteger(inn) && inn > 0 && v !== bmzVal(t, br === 'L' ? 'R' : 'L')) break; }
    const val = bmzVal(t, br), inner = j3xIn(t, br), wrongV = bmzVal(t, br === 'L' ? 'R' : 'L'), first = br === 'L' ? 'o1' : 'o3', tok = j3xTok(t, br);
    return { ready: false, init(st) { },
      ask: st => !st.ready ? `${bmzTxt(t, br).replace(/\d+/g, d => fmt(+d))} — แตะเครื่องหมายที่ต้องคำนวณ<b>ก่อน</b>` : st.done ? `${bmzTxt(t, br).replace(/\d+/g, d => fmt(+d))} = ${fmt(val)}` : st.step === 0 ? 'ในวงเล็บได้เท่าใด' : 'ผลลัพธ์เท่ากับเท่าใด',
      hint: st => !st.ready ? 'ทำในวงเล็บก่อนเสมอ' : st.step === 0 ? `คิด ${br === 'L' ? `${t[0]} ${t[1]} ${t[2]}` : `${t[2]} ${t[3]} ${t[4]}`}` : br === 'L' ? `${fmt(inner)} ${t[3]} ${t[4]}` : `${t[0]} ${t[1]} ${fmt(inner)}`,
      draw(st) { let s = j3Bg() + p1Move('p1-sway', p1Art('frog', 80, 300, 56), -.3); const W = 60, x0 = 300 - (tok.length - 1) * W / 2; let oi = 0;
        tok.forEach((v, i) => { const x = x0 + i * W, isOp = typeof v === 'string' && '+−×÷'.includes(v); if (isOp) oi++; const id = isOp ? (oi === 1 ? 'o1' : 'o3') : '', done = st.ready && id === first;
          s += isOp ? `<g${st.ready ? '' : ` data-t="${id}" class="ad1-tap"`}><circle cx="${x}" cy="130" r="28" fill="${done ? '#FFE08A' : '#FFF0F5'}" stroke="${done ? '#E5A92E' : '#E5487A'}" stroke-width="3"/>${ad1T(x, 142, v, { s: 32, c: '#C2185B' })}</g>` : ad1T(x, 144, typeof v === 'number' ? fmt(v) : v, { s: v === '(' || v === ')' ? 44 : typeof v === 'number' && v >= 1000 ? 24 : 30, c: v === '(' || v === ')' ? '#7C5CE0' : '#2B2550' }); });
        if (st.ready) { const lo = br === 'L' ? x0 : x0 + 3 * W, hi = br === 'L' ? x0 + 4 * W : x0 + 7 * W; s += `<path d="M${lo} 176 Q${(lo + hi) / 2} 210 ${hi} 176" fill="none" stroke="#1E9C70" stroke-width="3"/>` + qzTag((lo + hi) / 2, 232, st.step >= 1 || st.done ? fmt(inner) : '?', { s: 22, ...QZ_GRN, w: 100 });
          if (st.step >= 1 || st.done) s += qzTag(300, 290, br === 'L' ? `${fmt(inner)} ${t[3]} ${t[4]} = ${st.done ? fmt(val) : '?'}` : `${t[0]} ${t[1]} ${fmt(inner)} = ${st.done ? fmt(val) : '?'}`, { s: 20, ...QZ_BLU, w: 270 }); }
        return s; },
      tap(id, st) { if (st.ready) return; if (id !== first) return { bad: `ถ้าทำเครื่องหมายนี้ก่อนจะได้ ${fmt(wrongV)} — ต้องทำในวงเล็บก่อน` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => first, solve(st) { st.ready = true; },
      steps: [{ ans: fmt(inner), opts: j3Opts(inner, [inner + 10, inner - 1, inner * 2].filter(x => x > 0 && x !== inner)) }, { ans: fmt(val), opts: j3Opts(val, [wrongV, val + 10, val - 10].filter(x => x > 0 && x !== val && x <= 100000)) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ในวงเล็บได้ ${fmt(inner)} → ผลลัพธ์ ${fmt(val)}` }; },

  /* 1402 ความรู้สึกเชิงจำนวน */
  c3xSense(_i, _b, _m, r) { const lv = r.lv || 0;
    if (lv === 2) { const k = rnd(3, 6), x = rnd(4, 12), add = rnd(2, 8), tgt = (x + add) * k, T = shuffle([x, x + 2, x - 2, x + 5].filter(v => v > 0)).slice(0, 4);
      return { ready: false, init(st) { st.g = null; },
        ask: st => !st.ready ? `( □ + ${add} ) × ${k} = ${tgt} — แตะจำนวนที่ใส่ใน □ แล้วได้ผลลัพธ์พอดี` : st.done ? `( ${x} + ${add} ) × ${k} = ${tgt}` : `ในวงเล็บต้องได้เท่าใด`,
        hint: st => !st.ready ? `${tgt} ÷ ${k} = ${tgt / k} — ในวงเล็บต้องได้ ${tgt / k}` : `${tgt} ÷ ${k}`,
        draw(st) { let s = j3Bg() + qzTag(300, 70, `( ${st.g != null ? st.g : '□'} + ${add} ) × ${k} = ${tgt}`, { s: 28, ...QZ_BLU, w: 380 });
          T.forEach((v, j) => { const on = st.g === v; s += `<g${st.ready ? '' : ` data-t="n${j}" class="ad1-tap"`}><ellipse cx="${135 + j * 110}" cy="200" rx="44" ry="32" fill="${on ? '#FFE08A' : '#5FAE48'}" stroke="#2E7D32" stroke-width="3"/>${ad1T(135 + j * 110, 210, v, { s: 26, c: on ? '#2B2550' : '#fff' })}</g>`; });
          return s + p1Move('p1-sway', p1Art('frog', 520, 300, 50), -.3); },
        tap(id, st) { if (st.ready) return; const v = T[+id.slice(1)]; if (v !== x) return { bad: `( ${v} + ${add} ) × ${k} = ${fmt((v + add) * k)} ${(v + add) * k > tgt ? 'มากไป' : 'น้อยไป'}` }; st.g = v; st.ready = true; },
        key: () => 'n' + T.indexOf(x), solve(st) { st.g = x; st.ready = true; },
        steps: [{ ans: tgt / k, opts: [...new Set([tgt / k, tgt - k, tgt / k + 1, tgt / k - add])].filter(v => v > 0).slice(0, 4).sort((a, b) => a - b) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${x} + ${add} = ${x + add} และ ${x + add} × ${k} = ${tgt}` }; }
    const mk = () => { if (lv === 0) { const a = rnd(20, 90), b = rnd(10, 60), m1 = rnd(2, 9); let m2 = rnd(2, 9); if (rnd(0, 3) === 0) m2 = m1; return { L: `( ${a} + ${b} ) × ${m1}`, R: `( ${a} + ${b} ) × ${m2}`, sg: m1 > m2 ? '>' : m1 < m2 ? '<' : '=', why: m1 === m2 ? 'ทั้งสองข้างเหมือนกันทุกตัว' : `ในวงเล็บเท่ากัน คูณ ${Math.max(m1, m2)} ได้มากกว่าคูณ ${Math.min(m1, m2)}` }; }
      const a = rnd(5, 12), b = rnd(3, 9), c1 = rnd(5, 40); let c2 = rnd(5, 40); if (rnd(0, 3) === 0) c2 = c1; return { L: `( ${a} × ${b} ) − ${c1}`, R: `( ${a} × ${b} ) − ${c2}`, sg: c1 < c2 ? '>' : c1 > c2 ? '<' : '=', why: c1 === c2 ? 'ทั้งสองข้างเหมือนกันทุกตัว' : `ในวงเล็บเท่ากัน ลบออกน้อยกว่า (${Math.min(c1, c2)}) เหลือมากกว่า` }; };
    let P; do { P = [mk(), mk()]; } while (P[0].L === P[1].L && P[0].R === P[1].R);
    const last = P[1], WH = [last.why, lv === 0 ? 'ต้องคำนวณทั้งสองข้างให้หมดก่อนจึงจะรู้' : 'ลบออกมากกว่า เหลือมากกว่า', 'ตัวเลขข้างซ้ายมากกว่าเสมอ'];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ข้อ ${st.k + 1} / 2: เติม > < หรือ = โดย<b>ไม่ต้องคำนวณทั้งหมด</b> (ดูเฉพาะส่วนที่ต่างกัน)` : st.done ? last.why : 'ข้อ 2 ตอบได้เพราะอะไร',
      hint: st => !st.ready ? 'ส่วนที่เหมือนกันไม่ต้องคิด — ดูแค่ตัวเลขที่ต่างกัน' : 'ดูส่วนที่ต่างกันเท่านั้น',
      draw(st) { let s = j3Bg({ trees: false });
        P.forEach((p, j) => { const y = 90 + j * 90, done = j < st.k, cur = j === st.k && !st.ready; s += `<rect x="20" y="${y - 36}" width="560" height="72" rx="14" fill="${done ? '#E8F8EF' : cur ? '#FFFDF6' : '#F2F0FA'}" stroke="${done ? '#1E9C70' : cur ? '#E5A92E' : '#D9D3EC'}" stroke-width="${cur ? 3 : 2}"/>` + ad1T(150, y + 8, p.L, { s: 22 }) + ad1T(450, y + 8, p.R, { s: 22 }) + `<rect x="274" y="${y - 24}" width="52" height="48" rx="10" fill="#fff" stroke="#C9C3E3" stroke-width="2"/>` + ad1T(300, y + 10, done ? p.sg : '?', { s: 26, c: done ? '#1E9C70' : '#B0A8D0' }); });
        if (!st.ready) ['>', '<', '='].forEach((g, j) => { s += `<g data-t="g${j}" class="ad1-tap"><rect x="${150 + j * 110}" y="262" width="90" height="56" rx="14" fill="#2F7BC0"/>${ad1T(195 + j * 110, 300, g, { s: 30, c: '#fff' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const g = ['>', '<', '='][+id.slice(1)], p = P[st.k]; if (g !== p.sg) return { bad: `ไม่ใช่ “${g}” — ${p.why}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 2) st.ready = true; },
      key: st => 'g' + ['>', '<', '='].indexOf(P[st.k].sg), solve(st) { st.k = 2; st.ready = true; },
      steps: [{ ans: last.why, opts: shuffle(WH), wide: true, cls: 'bl-long' }], dots: () => [], doneMsg: () => `ถูกต้อง! ${last.why}` }; },

  /* 1403 สถานการณ์ → ต่อประโยค */
  c3xBuild(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM); let T;
    if (lv === 0) { const a = rnd(3, 6), b = rnd(4, 8), c = rnd(3, a * b - 4); T = { t: [a, '×', b, '−', c], br: 'L', L: [`${nm}มีมะม่วง ${a} ตะกร้า ตะกร้าละ ${b} ผล`, `แจกเพื่อนไป ${c} ผล เหลือมะม่วงกี่ผล`], pic: ['mango', a, b, c], u: 'ผล' }; }
    else if (lv === 1) { const c = pick([3, 4, 5, 6]), q = rnd(4, 9), a = rnd(10, c * q - 5), b = c * q - a; T = { t: [a, '+', b, '÷', c], br: 'L', L: [`ร้านมีขนม ${a} ชิ้น ทำเพิ่มอีก ${b} ชิ้น`, `แบ่งใส่ถุง ถุงละ ${c} ชิ้น ได้กี่ถุง`], pic: ['cookie', a, b, c], u: 'ถุง' }; }
    else { const a = rnd(3, 8), b = rnd(5, 15), c = Math.ceil((a * b + 5) / 50) * 50 + pick([0, 50]); T = { t: [c, '−', a, '×', b], br: 'R', L: [`${nm}ซื้อดินสอ ${a} แท่ง แท่งละ ${b} บาท`, `จ่ายเงิน ${c} บาท ได้เงินทอนกี่บาท`], pic: ['pencil', a, b, c], u: 'บาท' }; }
    const val = bmzVal(T.t, T.br), B = bmzBuilder(T.t, T.br, ['+', '−', '×', '÷'], T.t[0] + T.t[2]);
    return { ready: false, init(st) { st.fill = []; },
      ask: st => !st.ready ? `${T.L.join(' ')} — ต่อประโยคสัญลักษณ์ (แตะชิ้นลงช่องตามลำดับ)` : st.done ? `${bmzTxt(T.t, T.br)} = ${val}` : 'ตอบเท่าไร',
      hint: st => !st.ready ? (st.wrong >= 2 ? `ลองต่อเป็น ${bmzTxt(T.t, T.br).replace(/\d+/g, '□')}` : 'อ่านว่าเกิดอะไรขึ้นก่อน สิ่งที่ทำก่อนอยู่ในวงเล็บ') : `ทำในวงเล็บก่อน ได้ ${j3xIn(T.t, T.br)}`,
      draw(st) { let s = j3Bg({ trees: false }) + bmzStory(T.L, 8); const [e, a, b] = T.pic;
        if (!st.ready || st.done) { for (let j = 0; j < Math.min(a, 6); j++) { const x = 300 - (Math.min(a, 6) - 1) * 44 + j * 88; s += e === 'cookie' ? '' : `<rect x="${x - 34}" y="104" width="68" height="50" rx="10" fill="${e === 'pencil' ? '#FFFDF6' : '#E0B07A'}" stroke="#9A6A3A" stroke-width="2"/>` + (e === 'pencil' ? p1Art(e, x, 146, 40) + ad1T(x, 168, `${b} บาท`, { s: 11, c: '#C2185B', th: 1 }) : range(0, Math.min(b, 8) - 1).map(t => p1Art(e, x - 24 + (t % 4) * 16, 128 + Math.floor(t / 4) * 18, 18)).join('')); }
          if (e === 'cookie') s += p1Art('cookie', 200, 160, 60) + ad1T(200, 176, `${a} ชิ้น`, { s: 13, th: 1 }) + p1Art('cookie', 400, 160, 60) + ad1T(400, 176, `${b} ชิ้น`, { s: 13, th: 1 }); }
        if (!st.ready) s += B.draw(st, 210); else s += qzTag(300, 250, bmzTxt(T.t, T.br) + (st.done ? ` = ${val}` : ' = ?'), { s: 24, ...QZ_BLU, w: 340 });
        return s; },
      tap(id, st) { if (st.ready) return; return B.tap(id, st); },
      key: st => B.key(st), solve(st) { st.fill = T.t.slice(); st.ready = true; },
      steps: [{ ans: val, opts: [...new Set([val, bmzVal(T.t, T.br === 'L' ? 'R' : 'L'), val + 1, val + 10, Math.max(1, val - 2)])].filter(v => Number.isInteger(v) && v > 0).slice(0, 4).sort((a, b) => a - b) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${bmzTxt(T.t, T.br)} = ${val} ตอบ ${val} ${T.u}` }; },

  /* 1404 แสดงวิธีทำ 2 ขั้นตอน */
  c3xShow(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM); let T;
    if (lv === 0) { const a = rnd(4, 9), b = rnd(12, 48), c = rnd(20, a * b - 20); T = { L: [`แม่ค้ามีมังคุด ${a} ลัง ลังละ ${b} ผล`, `ขายไป ${fmt(c)} ผล เหลือมังคุดกี่ผล`], t: [a, '×', b, '−', c], br: 'L', s1: `${a} × ${b} = ${fmt(a * b)}`, w1: [`${a} + ${b} = ${a + b}`, `${b} − ${a} = ${b - a}`], s2: `${fmt(a * b)} − ${fmt(c)} = ${fmt(a * b - c)}`, ans: a * b - c, u: 'ผล', what: 'หามังคุดทั้งหมดก่อน' }; }
    else if (lv === 1) { const k = pick([4, 5, 6, 8]), q = rnd(15, 60), tot = k * q, a = rnd(100, tot - 50), b = tot - a; T = { L: [`โรงเรียนมีสมุด ${fmt(a)} เล่ม ได้บริจาคเพิ่ม ${fmt(b)} เล่ม`, `แบ่งให้ ${k} ห้องเท่า ๆ กัน ได้ห้องละกี่เล่ม`], t: [a, '+', b, '÷', k], br: 'L', s1: `${fmt(a)} + ${fmt(b)} = ${fmt(tot)}`, w1: [`${fmt(a)} ÷ ${k}`, `${fmt(b)} − ${fmt(a)}`], s2: `${fmt(tot)} ÷ ${k} = ${q}`, ans: q, u: 'เล่ม', what: 'หาสมุดทั้งหมดก่อน' }; }
    else { const p = rnd(15, 45), n = rnd(3, 6), pay = Math.ceil((p * n + 10) / 100) * 100; T = { L: [`${nm}ซื้อเสื้อ ${n} ตัว ตัวละ ${p} บาท`, `จ่ายธนบัตร ${fmt(pay)} บาท ได้เงินทอนเท่าไร`], t: [pay, '−', n, '×', p], br: 'R', s1: `${n} × ${p} = ${p * n}`, w1: [`${fmt(pay)} − ${n} = ${pay - n}`, `${fmt(pay)} ÷ ${n}`], s2: `${fmt(pay)} − ${p * n} = ${pay - p * n}`, ans: pay - p * n, u: 'บาท', what: 'หาราคาเสื้อทั้งหมดก่อน' }; }
    const sent = bmzTxt(T.t, T.br).replace(/\d+/g, d => fmt(+d)) + ' = □', wrongS = bmzTxt(T.t, T.br === 'L' ? 'R' : 'L').replace(/\d+/g, d => fmt(+d)) + ' = □', s2w = T.s2.replace(/= [\d,]+$/, m => `= ${fmt(+m.slice(2).replace(/,/g, '') + 10)}`);
    return { ready: true,
      ask: st => st.done ? `ตอบ ${fmt(T.ans)} ${T.u}` : st.step === 0 ? `${T.L.join(' ')} — เขียนประโยคสัญลักษณ์` : st.step === 1 ? `ขั้นที่ 1: ${T.what}` : 'ขั้นที่ 2: คำนวณต่อ',
      hint: st => st.step === 0 ? 'สิ่งที่ต้องหาก่อนอยู่ในวงเล็บ' : st.step === 1 ? T.what : 'นำผลขั้นที่ 1 มาคิดต่อ',
      draw(st) { let s = j3Bg() + bmzStory(T.L, 8) + `<rect x="90" y="110" width="420" height="${st.done ? 186 : 40 + st.step * 46}" rx="14" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2"/>` + ad1T(110, 138, 'วิธีทำ', { s: 15, a: 'start', c: '#6B3E12', th: 1 });
        if (st.step >= 1 || st.done) s += ad1T(300, 176, sent, { s: 20 }); if (st.step >= 2 || st.done) s += ad1T(300, 222, `ขั้นที่ 1: ${T.s1}`, { s: 18, c: '#1F5F94' }); if (st.done) s += ad1T(300, 266, `ขั้นที่ 2: ${T.s2}`, { s: 18, c: '#1E7A58' }) + ad1T(300, 290, `ตอบ ${fmt(T.ans)} ${T.u}`, { s: 16, c: '#C2185B', th: 1 });
        return s; },
      steps: [{ ans: sent, opts: shuffle([sent, wrongS, sent.replace(T.t[1], T.t[1] === '+' ? '−' : '+')]), wide: true }, { ans: T.s1, opts: shuffle([T.s1, ...T.w1]), wide: true }, { ans: T.s2, opts: shuffle([T.s2, s2w, T.s2.replace(/^[\d,]+/, m => m === T.s2.match(/^[\d,]+/)[0] ? fmt(+m.replace(/,/g, '') + 100) : m).replace(/= [\d,]+$/, m => `= ${fmt(+m.slice(2).replace(/,/g, '') + 100)}`)]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${T.s1} แล้ว ${T.s2} ตอบ ${fmt(T.ans)} ${T.u}` }; },

  /* 1405 โจทย์ 2 ขั้นตอน: เปรียบเทียบ + แบ่ง */
  c3xMore(_i, _b, _m, r) { const lv = r.lv || 0; let T;
    if (lv === 0) { const a = rnd(120, 480), d = rnd(20, 90); T = { L: [`พี่ภูผามีเงิน ${a} บาท น้องน้ำฝนมีน้อยกว่าพี่ ${d} บาท`, 'ทั้งสองคนมีเงินรวมกันกี่บาท'], sent: `${a} + (${a} − ${d})`, w: [`${a} + ${d}`, `${a} − ${d}`], ans: a + (a - d), bars: [['พี่', a, '#F49AC1', a], ['น้อง', a - d, '#9CC9F2', `${a} − ${d}`]], u: 'บาท' }; }
    else if (lv === 1) { const c = pick([4, 5, 6]), q = rnd(12, 30), b0 = c * q; let d = rnd(15, 60); if (d * 2 === b0) d += 3; const a = b0 - d; T = { L: [`มีส้ม ${a} ผล มีมังคุดมากกว่าส้ม ${d} ผล`, `นำมังคุดใส่ถุง ถุงละ ${c} ผล ได้กี่ถุง`], sent: `(${a} + ${d}) ÷ ${c}`, w: [`(${a} − ${d}) ÷ ${c}`, `(${a} + ${d}) × ${c}`], ans: q, bars: [['ส้ม', a, '#FFB534', a], ['มังคุด', b0, '#9C6BD6', `${a} + ${d}`]], u: 'ถุง' }; }
    else { const k = pick([3, 4, 5]), x = rnd(25, 60), big = x * k, d = rnd(30, 90); T = { L: [`ไก่มี ${x} ตัว เป็ดมีมากกว่าไก่ ${k} เท่า`, `เป็ดมากกว่าไก่กี่ตัว`], sent: `(${x} × ${k}) − ${x}`, w: [`(${x} + ${k}) − ${x}`, `(${x} × ${k}) + ${x}`], ans: big - x, bars: [['ไก่', x, '#F2D16B', x], ['เป็ด', big, '#7FC8F0', `${x} × ${k}`]], u: 'ตัว' }; }
    const mx = Math.max(...T.bars.map(b => b[1]));
    return { ready: true,
      ask: st => st.done ? `ตอบ ${fmt(T.ans)} ${T.u}` : st.step === 0 ? `${T.L.join(' ')} — เขียนประโยคสัญลักษณ์` : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 0 ? 'หาเงินของน้องก่อน (น้อยกว่า → ลบ) แล้วรวม' : lv === 1 ? 'หามังคุดก่อน (มากกว่า → บวก) แล้วแบ่ง' : 'หาเป็ดก่อน (มากกว่า … เท่า → คูณ) แล้วหาผลต่าง') : 'ทำในวงเล็บก่อน',
      draw(st) { let s = j3Bg({ trees: false }) + bmzStory(T.L, 8) + j3xBars(T.bars.map(([n, v, c, lb]) => [n, v, c, st.step >= 1 || st.done ? String(lb) : String(lb).includes(' ') ? '?' : String(lb)]), 140, mx, { x0: 150, W: 380 });
        if (st.done) s += qzTag(300, 280, `ตอบ ${fmt(T.ans)} ${T.u}`, { s: 18, ...QZ_GRN, w: 200 });
        return s; },
      steps: [{ ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: fmt(T.ans), opts: j3Opts(T.ans, [T.ans + 10, T.ans - 10, T.ans + 1].filter(x => x > 0)) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} = ${fmt(T.ans)} ตอบ ${fmt(T.ans)} ${T.u}` }; },

  /* 1406 นักแต่งโจทย์ */
  c3xMake(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM); let t, br, S;
    if (lv === 0) { const a = rnd(3, 8), b = rnd(5, 12), c = rnd(5, 20); t = [a, '×', b, '+', c]; br = 'L'; S = [`มีกล่องดินสอ ${a} กล่อง กล่องละ ${b} แท่ง และมีดินสออีก ${c} แท่ง มีดินสอทั้งหมดกี่แท่ง`, `มีกล่องดินสอ ${a} กล่อง กล่องละ ${b} แท่ง ให้เพื่อนไป ${c} แท่ง เหลือกี่แท่ง`, `มีดินสอ ${a} แท่ง ซื้อเพิ่มอีก ${b} แท่ง และอีก ${c} แท่ง มีกี่แท่ง`]; }
    else if (lv === 1) { const c = pick([2, 3, 4, 5]), q = rnd(8, 20), b = rnd(3, 9); t = [c * q + b, '−', b, '÷', c]; br = 'L'; S = [`มีไข่ ${fmt(t[0])} ฟอง แตกไป ${t[2]} ฟอง ที่เหลือใส่แผง แผงละ ${c} ฟอง ได้กี่แผง`, `มีไข่ ${fmt(t[0])} ฟอง ซื้อเพิ่ม ${t[2]} ฟอง ใส่แผง แผงละ ${c} ฟอง ได้กี่แผง`, `มีไข่ ${fmt(t[0])} ฟอง แบ่งเป็น ${c} แผงเท่า ๆ กัน แล้วแตกไป ${t[2]} ฟอง`]; }
    else { const a = pick([100, 200, 500]), n = rnd(2, 6), p = rnd(10, Math.floor((a - 10) / n)); t = [a, '−', n, '×', p]; br = 'R'; S = [`${nm}มีเงิน ${a} บาท ซื้อขนม ${n} ชิ้น ชิ้นละ ${p} บาท เหลือเงินกี่บาท`, `${nm}มีเงิน ${a} บาท ได้เพิ่ม ${n} บาท แล้วซื้อขนมชิ้นละ ${p} บาท`, `${nm}มีเงิน ${a} บาท ใช้ไป ${n} บาท แล้วแบ่งเป็น ${p} ส่วน`]; }
    const val = bmzVal(t, br), right = S[0], C = shuffle(S);
    return { ready: false, init(st) { st.on = null; },
      ask: st => !st.ready ? `โจทย์ใดเขียนเป็น ${bmzTxt(t, br)} = □ ได้ (แตะการ์ด)` : st.done ? `${bmzTxt(t, br)} = ${val}` : 'หาคำตอบของโจทย์นี้',
      hint: st => !st.ready ? 'ดูว่าโจทย์ทำอะไรก่อน (ในวงเล็บ) แล้วทำอะไรต่อ' : `ทำในวงเล็บก่อน ได้ ${j3xIn(t, br)}`,
      draw(st) { let s = j3Bg({ trees: false }) + qzTag(300, 40, `${bmzTxt(t, br)} = □`, { s: 24, ...QZ_BLU, w: 300 });
        C.forEach((txt, j) => { const y = 76 + j * 78, on = st.on === j, ok = st.ready && txt === right; s += `<g${st.ready ? '' : ` data-t="c${j}" class="ad1-tap"`}><rect x="20" y="${y}" width="560" height="70" rx="14" fill="${ok ? '#D9F2E7' : '#FFFDF6'}" stroke="${ok ? '#1E9C70' : on ? '#E04D5E' : '#C9C3E3'}" stroke-width="${ok || on ? 3 : 2}"/>`;
          const words = txt.split(' '); let mid = Math.ceil(words.length / 2); while (mid < words.length - 1 && /^[\d,]+$/.test(words[mid - 1])) mid++; [words.slice(0, mid).join(' '), words.slice(mid).join(' ')].forEach((ln, li) => { s += ad1T(300, y + 30 + li * 24, ln, { s: 15, th: 1 }); }); s += '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); st.on = j; if (C[j] !== right) return { bad: 'โจทย์นี้ใช้เครื่องหมายหรือลำดับไม่ตรงกับประโยค' }; st.ready = true; },
      key: () => 'c' + C.indexOf(right), solve(st) { st.ready = true; },
      steps: [{ ans: fmt(val), opts: j3Opts(val, [bmzVal(t, br === 'L' ? 'R' : 'L'), val + 10, val - 1].filter(x => Number.isInteger(x) && x > 0 && x !== val)) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${bmzTxt(t, br)} = ${fmt(val)}` }; }
});

/* ด่าน 1401–1406 */
[[1401, 'c3xBrk', 'ทำในวงเล็บก่อน'], [1402, 'c3xSense', 'ไม่ต้องคิดทั้งหมด'], [1403, 'c3xBuild', 'ต่อประโยคจากภาพ'], [1404, 'c3xShow', 'แสดงวิธีทำ'], [1405, 'c3xMore', 'โจทย์เปรียบเทียบ'], [1406, 'c3xMake', 'นักแต่งโจทย์']].forEach(([id, kind, title]) => { const L = LESSONS_P3C13.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
