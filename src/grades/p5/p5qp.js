/* =========================================================
   v421 แบบฝึกหัดเสริม ป.5 บทที่ 5 ร้อยละ (ด่าน 601–614) · Q.addPlay · คำนำหน้า k5p · ชนิดเกม c5p* · ใช้ตัวช่วย k5* (p5qf.js) และ k5rAlign (p5qr.js)
   k5pBar() แถบร้อยละ 0–100% (ขีดทุก 5%) มีราคาเป็นบาทกำกับ: เติม (+50% +10% +5%) / ตัดออก (−10% −5%) จนพอดีเป้าหมาย เกินเป้า = ผิด
   601 c5pHund   ตาราง 100 ช่อง: เติมทีละแถว / ทีละช่อง → ร้อยละ → ทศนิยม (เศษส่วนอย่างต่ำ)
   602 c5pStretch ยืดกลุ่ม b คนเป็น 100: เลือกตัวคูณ → ร้อยละ
   603 c5pOf      ร้อยละของจำนวน: แยก 25% = 10% + 10% + 5% บนแถบเงิน → เท่าใด → เหลือเท่าใด
   604 c5pWord    นักสืบโจทย์ร้อยละ (แถบ 100%) · 605 c5pShow เรียงวิธีทำ · 606 c5pTri ไตรยางศ์ (ทั้งหมด → 100)
   607 c5pSale    ป้ายลดราคา: ตัดแถบราคาออก d% → ลดกี่บาท → จ่ายกี่บาท
   608 c5pCmp     สองร้านลดราคาไม่เท่ากัน (แตะป้ายดูราคาหลังลด) / ลดไปกี่เปอร์เซ็นต์ (ตัดแถบให้ถึงราคาขาย)
   609 c5pPL      คัดสินค้าลงตะกร้า กำไร / ขาดทุน / เท่าทุน (แถบทุนกับแถบขาย)
   610 c5pBase    ทุน 100 บาท: เติมกำไรจนถึง p% → ราคาขาย → ทุนอื่น
   611 c5pProfit / 613 c5pLoss  เติม/ตัดแถบทุนให้ถึงราคาขาย → กำไร/ขาดทุนกี่บาท → กี่เปอร์เซ็นต์
   612 c5pSellUp / 614 c5pSellDn  ไตรยางศ์: ทุน 100 → ขาย 100 ± p (หาราคาขาย หรือย้อนหาทุน)
   ไฟล์นี้อยู่หลัง p5qr.js
   ========================================================= */
Object.assign(AD1_GEN, Object.fromEntries(['c5pHund', 'c5pStretch', 'c5pOf', 'c5pWord', 'c5pShow', 'c5pTri', 'c5pSale', 'c5pCmp', 'c5pPL', 'c5pBase', 'c5pProfit', 'c5pSellUp', 'c5pLoss', 'c5pSellDn'].map(k => [k, i => [i, 0, i % 3]])));

/* แถบร้อยละ: c = { N, mode: of | cut | up | down, tgt (%), lab, tgtLab, ask, hint, steps, msg, B } */
function k5pBar(c) { const up = c.mode === 'of' || c.mode === 'up', start = c.mode === 'of' ? 0 : 100, maxP = c.mode === 'up' ? Math.max(150, c.tgt + 10) : 100, W = 440, X0 = 80, px = p => X0 + p / maxP * W, val = p => c.N * p / 100, B = c.B || (c.mode === 'of' ? [50, 10, 5] : [10, 5]);
  const fits = (st, b) => up ? st.p + b <= c.tgt : st.p - b >= c.tgt;
  return { ready: false, init(st) { st.p = start; st.h = []; },
    ask: st => !st.ready ? `${c.ask} (ตอนนี้ ${st.p}% = ${fmt(val(st.p))} บาท)` : st.done ? c.doneAsk : c.qs[st.step],
    hint: st => !st.ready ? c.hint : c.hs[st.step],
    draw(st) { let s = k5Bg(); const J = k5J(st), y = 126, H = 54;
      s += k5Card(24, 34, 552, 82, '#B59CF5') + k5Line(300, 68, c.L[0], 17) + k5Line(300, 100, c.L[1], 17, '#5B3FB8');
      if (maxP > 100) s += `<rect x="${px(100)}" y="${y + 40}" width="${px(maxP) - px(100)}" height="${H}" fill="none" stroke="#C9B4F2" stroke-width="2" stroke-dasharray="6 5"/>`;
      s += `<rect x="${X0}" y="${y + 40}" width="${px(100) - X0}" height="${H}" fill="#fff" stroke="#6A55D6" stroke-width="2.5"/>`;
      const a = Math.min(st.p, 100); s += `<rect class="${J && c.mode === 'of' ? 'k5-growx' : ''}" x="${X0}" y="${y + 40}" width="${(px(a) - X0).toFixed(1)}" height="${H}" fill="${K5C[0]}"/>`;
      if (st.p > 100) s += `<rect class="${J ? 'k5-growx' : ''}" x="${px(100)}" y="${y + 40}" width="${(px(st.p) - px(100)).toFixed(1)}" height="${H}" fill="${K5C[4]}"/>`;
      if (st.p < 100 && c.mode !== 'of') s += `<rect class="${J ? 'k5-in' : ''}" x="${px(st.p).toFixed(1)}" y="${y + 40}" width="${(px(100) - px(st.p)).toFixed(1)}" height="${H}" fill="#FFE0EC" stroke="#E5487A" stroke-width="2"/><path d="M${px(st.p).toFixed(1)} ${y + 40} l${(px(100) - px(st.p)).toFixed(1)} ${H}" stroke="#E5487A" stroke-width="2"/>`;
      for (let p = 5; p < maxP; p += 5) s += `<path d="M${px(p).toFixed(1)} ${y + 40} v${p % 10 ? 10 : H}" stroke="#4A3F7A" stroke-width="${p % 50 ? 1 : 2}" opacity="${p % 10 ? .5 : .35}"/>`;
      [0, 50, 100, ...(maxP > 100 ? [150] : [])].forEach(p => { if (p <= maxP) s += ad1T(px(p).toFixed(1), y + 112, `${p}%`, { s: 13, c: '#6A55D6' }); });
      s += ad1T(px(100).toFixed(1), y + 34, `${c.lab} ${fmt(c.N)}`, { s: 13, c: '#6A55D6', th: 1 });
      if (c.tgtLab) s += `<path d="M${px(c.tgt).toFixed(1)} ${y + 30} V${y + 102}" stroke="#E5A92E" stroke-width="3" stroke-dasharray="6 4"/>` + qzTag(px(c.tgt), y + 6, c.tgtLab, { s: 13, f: '#FFF1C9', st: '#E5A92E', c: '#8A5A1E', w: 150, th: 1 });
      s += `<g class="${J ? 'k5-pop' : ''}">${qzTag(Math.max(110, Math.min(490, px(st.p))), y + 134, `${st.p}% = ${fmt(val(st.p))} บาท`, { s: 15, ...QZ_BLU, w: 170, th: 1 })}</g>`;
      if (!st.ready) B.forEach((b, q) => { s += bvlBtn('b' + b, 300 - B.length * 70 + q * 140 + 6, 286, 128, 42, `${up ? '+' : '−'}${b}%  (${fmt(val(b))})`, '#7B5CD6', 15); });
      else s += ad1T(300, 312, st.h.map(b => `${up ? '+' : '−'}${b}%`).join(' ') + ` → ${st.p}%`, { s: 16, c: '#1E6B50' });
      return s; },
    tap(id, st) { if (st.ready) return; const b = +id.slice(1); if (!fits(st, b)) return { bad: `${up ? 'เติม' : 'ตัด'} ${b}% แล้วจะ${up ? 'เกิน' : 'ต่ำกว่า'}เป้าหมาย — ลองอันที่เล็กกว่า` }; st.p += up ? b : -b; st.h.push(b); k5Mk(st); sfx.pop && sfx.pop(Math.min(9, st.h.length + 2)); if (st.p === c.tgt) st.ready = true; },
    key: st => 'b' + B.find(b => fits(st, b)), solve(st) { st.h = []; let p = start; for (const b of B) while (up ? p + b <= c.tgt : p - b >= c.tgt) { p += up ? b : -b; st.h.push(b); } st.p = c.tgt; st.ready = true; },
    steps: c.steps, dots: () => [], doneMsg: () => c.msg }; }

const k5pN20 = (lo, hi) => 20 * rnd(Math.ceil(lo / 20), Math.floor(hi / 20));
const k5pNum = (ans, cand) => k5eO(fmt(ans), cand.filter(v => Number.isInteger(v) && v > 0 && v !== ans).map(fmt));

Object.assign(AD1_GAMES, {
  /* 601 ตาราง 100 ช่อง */
  c5pHund: (_i, _b, _m, r) => { const lv = r.lv || 0; let n = 37; for (let t = 0; t < 99; t++) { n = lv === 2 ? 5 * rnd(2, 19) : rnd(11, 99); if (lv === 2 ? k5G(n, 100) > 1 && n % 10 : n % 10) break; }
    const [NM, COL] = pick([['คริสตัลสีม่วง', K5C[0]], ['คริสตัลสีฟ้า', K5C[1]], ['คริสตัลสีชมพู', K5C[2]]]), x0 = 60, y0 = 44, cs = 23;
    return { ready: false, init(st) { st.c = 0; },
      ask: st => !st.ready ? `ในถ้ำมีคริสตัล 100 ก้อน เป็น${NM} ${n} ก้อน — ระบายตารางให้ได้ ${n} ช่อง (${st.c}/${n})` : st.done ? `${n}/100 = ${n}%` : st.step === 0 ? `${n}/100 เขียนเป็นร้อยละได้อย่างไร` : lv === 2 ? `${n}% เขียนเป็นเศษส่วนอย่างต่ำได้อย่างไร` : `${n}% เขียนเป็นทศนิยมได้อย่างไร`,
      hint: st => !st.ready ? `เติมทีละแถว (10) ก่อน แล้วค่อยทีละช่อง` : st.step === 0 ? `ส่วน 100 อ่านว่าร้อยละ → ${n}%` : lv === 2 ? `${n}/100 หารด้วย ${k5G(n, 100)}` : `${n}/100 = 0.${n}`,
      draw(st) { let s = k5Bg(); const J = k5J(st);
        for (let i = 0; i < 100; i++) { const on = i < st.c; s += `<rect class="${J && on && i >= st.lc ? 'k5-pop' : ''}" x="${x0 + (i % 10) * cs}" y="${y0 + Math.floor(i / 10) * cs}" width="${cs}" height="${cs}" fill="${on ? COL : '#FFFDF6'}" stroke="#B59CF5" stroke-width="1"/>`; }
        s += `<rect x="${x0}" y="${y0}" width="${cs * 10}" height="${cs * 10}" fill="none" stroke="#6A55D6" stroke-width="2.5"/>` + k5Card(320, 44, 260, 140) + k5Fr(400, 104, `${st.c}/100`, 26, '#5B3FB8') + ad1T(470, 116, '=', { s: 26, c: '#C2185B' }) + ad1T(530, 116, st.ready && (st.step > 0 || st.done) ? `${n}%` : '?%', { s: 26, c: '#1E9C70' });
        if (!st.ready) s += bvlBtn('r', 330, 204, 120, 58, '+ 1 แถว (10)', '#7B5CD6', 16) + bvlBtn('c', 460, 204, 110, 58, '+ 1 ช่อง', '#2F7BC0', 17);
        else s += k5Card(320, 200, 260, 70, '#1E9C70', '#E3F6EE') + ad1T(450, 244, lv === 2 ? `${n}% = ${st.done ? k5S(n, 100) : '?'}` : `${n}% = ${st.done ? k5eT(n / 100) : '?'}`, { s: 22, c: '#1E6B50' });
        return s; },
      tap(id, st) { if (st.ready) return; const add = id === 'r' ? 10 : 1; if (st.c + add > n) return { bad: `เติมอีก ${add} ช่องจะเกิน ${n} — ${id === 'r' ? 'เติมทีละช่อง' : ''}` }; st.lc = st.c; st.c += add; k5Mk(st); sfx.pop && sfx.pop(Math.min(9, Math.floor(st.c / 10) + 2)); if (st.c === n) st.ready = true; },
      key: st => n - st.c >= 10 ? 'r' : 'c', solve(st) { st.c = n; st.ready = true; },
      steps: [k5eO(`${n}%`, [`${n / 10}%`, `${100 - n}%`, `${n * 10}%`].map(v => v.replace('.', '.'))), lv === 2 ? k5O(k5S(n, 100), [`${n}/10`, k5S(100 - n, 100), `1/${n}`]) : k5eO(k5eT(n / 100), [k5eT(n / 10), k5eT(n / 1000), String(n)])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${n}/100 = ${n}% = ${lv === 2 ? k5S(n, 100) : k5eT(n / 100)}` }; },

  /* 602 ยืดกลุ่มเป็น 100 */
  c5pStretch: (_i, _b, _m, r) => { const lv = r.lv || 0, b = pick([[10, 20], [4, 5, 25], [2, 50, 20]][lv]); let a = 1; for (let t = 0; t < 50; t++) { a = rnd(1, b - 1); if (b <= 4 || a > 1) break; }
    const m = 100 / b, P = a * m, M = [2, 4, 5, 10, 20, 25, 50], what = pick([['นักเรียน', 'คน', 'ใส่แว่นตา'], ['ค้างคาว', 'ตัว', 'กำลังนอน'], ['คริสตัล', 'ก้อน', 'เป็นสีฟ้า']]);
    return { ready: false, init(st) { st.ok = false; },
      ask: st => !st.ok ? `${what[0]} ${b} ${what[1]} ${what[2]} ${a} ${what[1]} คิดเป็นร้อยละเท่าใด — ยืด ${b} ให้เป็น 100: แตะตัวคูณ` : st.done ? `${a}/${b} = ${P}%` : `${a}/${b} = ${P}/100 = ?%`,
      hint: st => !st.ok ? `${b} × ${m} = 100` : `ส่วน 100 → ร้อยละ ${P}`,
      draw(st) { let s = k5Bg(); const J = k5J(st);
        if (!st.ok) { const cols = Math.min(10, b), rows = Math.ceil(b / cols), cz = Math.min(44, 270 / cols); for (let i = 0; i < b; i++) s += `<circle cx="${50 + cz / 2 + (i % cols) * cz}" cy="${70 + Math.floor(i / cols) * cz}" r="${cz * .38}" fill="${i < a ? K5C[1] : '#ECE7F5'}" stroke="#4A3F7A" stroke-width="1.6"/>`; s += ad1T(190, 70 + rows * cz + 10, `${a} จาก ${b} ${what[1]}`, { s: 18, c: '#5B3FB8', th: 1 }); }
        else { const cs = 22; for (let i = 0; i < 100; i++) s += `<rect class="${J ? 'k5-pop' : ''}" x="${50 + (i % 10) * cs}" y="${46 + Math.floor(i / 10) * cs}" width="${cs}" height="${cs}" fill="${i < P ? K5C[1] : '#FFFDF6'}" stroke="#B59CF5" stroke-width="1"/>`; s += `<rect x="50" y="46" width="220" height="220" fill="none" stroke="#6A55D6" stroke-width="2.5"/>`; }
        s += k5Card(320, 40, 260, 120) + k5Expr(450, 100, st.ok ? [`${a}/${b}`, '=', `${P}/100`] : [`${a}/${b}`, '=', '?'], 24, '#2B2550', { col: { 2: '#1E9C70' } });
        if (!st.ok) M.forEach((x, q) => { s += bvlBtn('m' + x, 324 + (q % 4) * 64, 180 + Math.floor(q / 4) * 60, 56, 50, '×' + x, '#7B5CD6', 17); });
        else s += k5Card(320, 180, 260, 80, '#1E9C70', '#E3F6EE') + ad1T(450, 230, `= ${st.done ? P : '?'}%`, { s: 28, c: '#1E6B50' });
        return s; },
      tap(id, st) { if (st.ok) return; const x = +id.slice(1); if (b * x !== 100) return { bad: `${b} × ${x} = ${b * x} ไม่ใช่ 100` }; st.ok = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'm' + m, solve(st) { st.ok = true; st.ready = true; },
      steps: [k5eO(`${P}%`, [`${a}%`, `${a * 10}%`, `${100 - P}%`, `${b}%`])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a}/${b} = ${P}/100 = ${P}%` }; },

  /* 603 ร้อยละของจำนวน */
  c5pOf: (_i, _b, _m, r) => { const lv = r.lv || 0, N = k5pN20(100, lv === 2 ? 2000 : 600), p = 5 * rnd(1, lv ? 19 : 10), v = N * p / 100, what = pick(['ค่าขนม', 'เงินเก็บ', 'ค่าตั๋วถ้ำ']);
    return k5pBar({ N, mode: 'of', tgt: p, lab: 'ทั้งหมด', L: [`${what} ${fmt(N)} บาท ใช้ไป ${p}%`, `แยก ${p}% เป็น 50% 10% 5% บนแถบ แล้วนับเงิน`], ask: `เติมแถบให้ได้ ${p}% ของ ${fmt(N)}`, hint: `50% = ${fmt(N / 2)} · 10% = ${fmt(N / 10)} · 5% = ${fmt(N / 20)}`,
      qs: [`${p}% ของ ${fmt(N)} เท่ากับกี่บาท`, 'เหลือเงินกี่บาท'], hs: [`${p}/100 × ${fmt(N)} = ${fmt(v)}`, `${fmt(N)} − ${fmt(v)}`], doneAsk: `${p}% ของ ${fmt(N)} = ${fmt(v)} · เหลือ ${fmt(N - v)} บาท`,
      steps: [k5pNum(v, [N - v, p * 10, v + N / 20, N / p]), k5pNum(N - v, [v, N - p, N - v + N / 10])], msg: `ถูกต้อง! ${p}% ของ ${fmt(N)} = ${p}/100 × ${fmt(N)} = ${fmt(v)} บาท` }); },

  /* 604 นักสืบโจทย์ร้อยละ */
  c5pWord: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const N = 20 * rnd(2, 3), p = 5 * rnd(3, 15), v = N * p / 100, q = rnd(2, 4); return k5fAnalyze({ dec: 1, L: [`ห้องเรียนมีนักเรียน ${N} คน เป็นนักเรียนหญิง ${p}%`, `มีครูประจำชั้น ${q} คน มีนักเรียนหญิงกี่คน`], chips: [[`${N} คน`, 1], [`${p}%`, 1], [`ครู ${q} คน`, 0]], e: `${p}/100 × ${N}`, ew: [`${p} × ${N}`, `${N}/100 × ${p} + ${q}`, `100/${p} × ${N}`], ans: String(v), aw: [String(N - v), String(p), String(v + q)], unit: 'คน', model: 'pct', mp: { p, top: `${N} คน` }, why: `${p}% ของ ${N} คือ ${p}/100 × ${N}` }); }
    if (lv === 1) { const P = 50 * rnd(4, 20), d = 5 * rnd(2, 8), v = P * d / 100, t = rnd(2, 7); return k5fAnalyze({ dec: 1, L: [`เสื้อตัวหนึ่งราคา ${fmt(P)} บาท ร้านลดราคา ${d}%`, `ลดราคาอีก ${t} วัน ร้านลดราคาเสื้อไปกี่บาท`], chips: [[`${fmt(P)} บาท`, 1], [`ลด ${d}%`, 1], [`${t} วัน`, 0]], e: `${d}/100 × ${P}`, ew: [`${P} − ${d}`, `${d}/100 × ${t}`, `${P}/${d}`], ans: String(v), aw: [String(P - v), String(P - d), String(v * 2)], unit: 'บาท', model: 'pct', mp: { p: d, top: `${fmt(P)} บาท` }, why: `ลด ${d}% ของ ${fmt(P)} คือ ${d}/100 × ${P}` }); }
    const N = 50 * rnd(3, 10), p = 10 * rnd(2, 7), v = N * (100 - p) / 100, f = rnd(3, 6); return k5fAnalyze({ dec: 1, L: [`สวนมีต้นไม้ ${N} ต้น เป็นมะม่วง ${p}% ที่เหลือเป็นมะพร้าว`, `ปลูกมานาน ${f} ปี มีต้นมะพร้าวกี่ต้น`], chips: [[`${N} ต้น`, 1], [`มะม่วง ${p}%`, 1], [`${f} ปี`, 0]], e: `${100 - p}/100 × ${N}`, ew: [`${p}/100 × ${N}`, `${N} − ${p}`, `${100 - p} × ${N}`], ans: String(v), aw: [String(N - v), String(N - p), String(v + f)], unit: 'ต้น', model: 'pct', mp: { p, top: `${N} ต้น`, rest: 1 }, why: `มะพร้าว 100% − ${p}% = ${100 - p}% ของ ${N}` }); },

  /* 605 เรียงการ์ดวิธีทำร้อยละ */
  c5pShow: (_i, _b, _m, r) => { const lv = r.lv || 0;
    if (lv === 0) { const N = 100 * rnd(4, 12), p = 5 * rnd(3, 13), u = N * p / 100; return k5fShow({ L: [`มีเงิน ${fmt(N)} บาท ใช้ซื้อหนังสือ ${p}% ของเงินที่มี`, 'เหลือเงินกี่บาท'], cards: [`ใช้ไป ${p}/100 × ${fmt(N)} = ${fmt(u)} บาท`, `เหลือ ${fmt(N)} − ${fmt(u)}`, 'ตอบ ? บาท'], ans: fmt(N - u), aw: [fmt(u), fmt(N - p), fmt(N - u + 100)], why: `${fmt(N)} − ${fmt(u)} = ${fmt(N - u)}` }); }
    if (lv === 1) { const N = 20 * rnd(3, 8), a = 5 * rnd(4, 9), b = 5 * rnd(2, 6), ua = N * a / 100, ub = N * b / 100; return k5fShow({ L: [`มีส้ม ${N} กิโลกรัม วันแรกขายได้ ${a}% วันที่สองขายได้ ${b}%`, `ของส้มทั้งหมด เหลือส้มกี่กิโลกรัม`], cards: [`วันแรก ${a}/100 × ${N} = ${ua}`, `วันที่สอง ${b}/100 × ${N} = ${ub}`, `เหลือ ${N} − ${ua} − ${ub}`, 'ตอบ ? กิโลกรัม'], ans: String(N - ua - ub), aw: [String(ua + ub), String(N - ua), String(N - a - b)], why: `${N} − ${ua} − ${ub} = ${N - ua - ub}` }); }
    const N = 40, a = 5 * rnd(4, 8), b = 5 * rnd(2, 5), c = 100 - a - b; return k5fShow({ L: [`ห้องเรียน ${N} คน ชอบฟุตบอล ${a}% ชอบบาสเกตบอล ${b}%`, 'ที่เหลือชอบว่ายน้ำ มีคนชอบว่ายน้ำกี่คน'], cards: [`100% − ${a}% − ${b}% = ${c}%`, `${c}/100 × ${N}`, 'ตอบ ? คน'], ans: String(N * c / 100), aw: [String(c), String(N * (a + b) / 100), String(N - c)], why: `${c}/100 × ${N} = ${N * c / 100}` }); },

  /* 606 ไตรยางศ์ร้อยละ */
  c5pTri: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 2) { const p = 5 * rnd(2, 18), N = 20 * rnd(3, 20), v = N * p / 100, d = rnd(2, 6); return k5rAlign({ L: [`${nm}ฝากเงิน ${fmt(N)} บาท ได้ดอกเบี้ย ${p}% ต่อปี (ฝากมา ${d} ปี)`, `ปีแรกได้ดอกเบี้ยกี่บาท`], uX: 'เงินฝาก', uY: 'ดอกเบี้ย', x1: 100, y1: p, x2: N, ans: v, dec: d, e: `${p}/100 × ${N}`, ew: [`100/${p} × ${N}`, `${p} × ${N}`, `${N}/100 × ${d}`], aw: [String(v * d), String(N - v), String(v + p)], why: `${p}/100 × ${N} = ${v}` }); }
    const T = pick([20, 25, 40, 50]), s = rnd(Math.ceil(T * .3), T - 1), P = s * 100 / T; if (!Number.isInteger(P)) return AD1_GAMES.c5pTri(0, 0, 0, { lv: 2 });
    return k5rAlign({ L: lv === 0 ? [`${nm}สอบได้ ${s} คะแนน จากคะแนนเต็ม ${T} คะแนน`, `ห้องสอบมีนักเรียน ${T + 5} คน ${nm}ได้คะแนนคิดเป็นร้อยละเท่าใด`] : [`ปลูกต้นไม้ ${T} ต้น รอด ${s} ต้น`, `ปลูกเมื่อ ${rnd(2, 5)} เดือนก่อน ต้นไม้รอดคิดเป็นร้อยละเท่าใด`], uX: lv === 0 ? 'คะแนนเต็ม' : 'ปลูก (ต้น)', uY: lv === 0 ? 'ได้ (คะแนน)' : 'รอด (ต้น)', x1: T, y1: s, x2: 100, ans: P, dec: lv === 0 ? T + 5 : (s + 3), e: `${s}/${T} × 100`, ew: [`${T}/${s} × 100`, `${s} × 100`, `${s}/100 × ${T}`], aw: [String(s), String(100 - P), String(P + 5)], why: `${s}/${T} × 100 = ${P}` }); },

  /* 607 ป้ายลดราคา */
  c5pSale: (_i, _b, _m, r) => { const lv = r.lv || 0, P = k5pN20(200, lv === 2 ? 3000 : 1200), d = 5 * rnd(1, lv ? 10 : 6), off = P * d / 100, item = pick(['รองเท้า', 'กระเป๋า', 'ไฟฉายถ้ำ', 'เต็นท์']);
    return k5pBar({ N: P, mode: 'cut', tgt: 100 - d, lab: 'ราคาเต็ม', L: [`${item}ราคา ${fmt(P)} บาท ป้ายเขียนว่า “ลด ${d}%”`, `ตัดแถบราคาออก ${d}% จะเหลือราคาที่ต้องจ่าย`], ask: `ตัดแถบออก ${d}% ให้เหลือ ${100 - d}%`, hint: `10% = ${fmt(P / 10)} · 5% = ${fmt(P / 20)}`,
      qs: ['ลดราคาไปกี่บาท', 'ต้องจ่ายเงินกี่บาท'], hs: [`${d}/100 × ${fmt(P)} = ${fmt(off)}`, `${fmt(P)} − ${fmt(off)}`], doneAsk: `ลด ${fmt(off)} บาท จ่าย ${fmt(P - off)} บาท`,
      steps: [k5pNum(off, [P - off, d * 10, off + P / 20]), k5pNum(P - off, [off, P - d, P - off - P / 10])], msg: `ถูกต้อง! ลด ${d}% = ${fmt(off)} บาท จ่าย ${fmt(P - off)} บาท` }); },

  /* 608 สองร้าน / ลดกี่เปอร์เซ็นต์ */
  c5pCmp: (_i, _b, _m, r) => { const lv = r.lv || 0, item = pick(['หมวกนิรภัย', 'รองเท้าเดินป่า', 'ไฟฉายคาดหัว']);
    if (lv === 2) { const P = k5pN20(200, 2000), d = 5 * rnd(2, 8), S = P * (100 - d) / 100; return k5pBar({ N: P, mode: 'down', tgt: 100 - d, lab: 'ราคาเดิม', tgtLab: `ขาย ${fmt(S)} บาท`, L: [`${item}ราคาเดิม ${fmt(P)} บาท ขายจริง ${fmt(S)} บาท`, 'ตัดแถบให้ถึงราคาขาย แล้วดูว่าลดไปกี่เปอร์เซ็นต์'], ask: `ตัดแถบจนถึง ${fmt(S)} บาท`, hint: `10% = ${fmt(P / 10)} บาท`,
      qs: ['ลดราคาไปกี่บาท', 'ลดราคาไปกี่เปอร์เซ็นต์'], hs: [`${fmt(P)} − ${fmt(S)}`, `${fmt(P - S)}/${fmt(P)} × 100`], doneAsk: `ลด ${fmt(P - S)} บาท = ${d}%`, steps: [k5pNum(P - S, [S, P - S + 10, d]), k5eO(`${d}%`, [`${100 - d}%`, `${d + 5}%`, `${(P - S) % 100 ? d * 2 : (P - S) / 10}%`])], msg: `ถูกต้อง! ลด ${fmt(P - S)} จาก ${fmt(P)} = ${d}%` }); }
    let PA = k5pN20(300, 1000), PB = PA + 20 * rnd(-5, 5), dA = 5 * rnd(2, 6), dB = 5 * rnd(2, 6); if (PB < 200) PB = PA + 100; let A = PA * (100 - dA) / 100, Bp = PB * (100 - dB) / 100; if (A === Bp) { dB += 5; Bp = PB * (100 - dB) / 100; } const ch = A < Bp ? 'ร้าน ก' : 'ร้าน ข', SH = [['ร้าน ก', PA, dA, A, '#7B5CD6'], ['ร้าน ข', PB, dB, Bp, '#2F9BB5']];
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `${item} ร้าน ก ${fmt(PA)} บาท ลด ${dA}% · ร้าน ข ${fmt(PB)} บาท ลด ${dB}% — แตะป้ายราคาเพื่อลดราคา (${st.u.length}/2)` : st.done ? `${ch}ถูกกว่า ${fmt(Math.abs(A - Bp))} บาท` : st.step === 0 ? 'ซื้อร้านใดถูกกว่า' : 'ถูกกว่ากันกี่บาท',
      hint: st => !st.ready ? 'แตะป้ายทั้งสองร้าน' : st.step === 0 ? `ร้าน ก จ่าย ${fmt(A)} · ร้าน ข จ่าย ${fmt(Bp)}` : `${fmt(Math.max(A, Bp))} − ${fmt(Math.min(A, Bp))}`,
      draw(st) { let s = k5Bg(); const J = k5J(st);
        SH.forEach(([n, P, d, S, c], j) => { const x = 40 + j * 280, on = st.u.includes(j); s += `<g${on || st.ready ? '' : ` data-t="s${j}" class="ad1-tap"`}><path d="M${x} 90 L${x + 40} 50 H${x + 240} V250 H${x + 40} L${x} 210Z" fill="#FFFDF6" stroke="${c}" stroke-width="3"/><circle cx="${x + 30}" cy="150" r="9" fill="#fff" stroke="${c}" stroke-width="3"/>${ad1T(x + 140, 86, n, { s: 22, c, th: 1 })}${ad1T(x + 140, 136, `${fmt(P)} บาท`, { s: 26, c: on ? '#B5A8D8' : '#2B2550', th: 1 })}${on ? `<path d="M${x + 76} 128 H${x + 204}" stroke="#E04D5E" stroke-width="3"/>` : ''}${qzTag(x + 140, 176, `ลด ${d}%`, { s: 17, ...QZ_RED, w: 110, th: 1 })}${on ? `<g class="${J && st.u[st.u.length - 1] === j ? 'k5-in' : ''}">${ad1T(x + 140, 228, `จ่าย ${fmt(S)} บาท`, { s: 22, c: '#1E9C70', th: 1 })}</g>` : ''}</g>`; });
        if (st.ready) s += qzTag(300, 296, st.done ? `${ch}ถูกกว่า ${fmt(Math.abs(A - Bp))} บาท` : 'ร้านไหนถูกกว่า?', { s: 18, ...QZ_GRN, w: 300, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.u.includes(j)) return; st.u.push(j); k5Mk(st); sfx.pop && sfx.pop(4 + st.u.length); if (st.u.length === 2) st.ready = true; },
      key: st => 's' + [0, 1].find(j => !st.u.includes(j)), solve(st) { st.u = [0, 1]; st.ready = true; },
      steps: [k5eO(ch, [ch === 'ร้าน ก' ? 'ร้าน ข' : 'ร้าน ก', 'ราคาเท่ากัน']), k5pNum(Math.abs(A - Bp), [Math.abs(PA - PB) || 30, Math.abs(dA - dB) || 15, Math.abs(A - Bp) + 20])], dots: () => [], doneMsg: () => `ถูกต้อง! ร้าน ก ${fmt(A)} ร้าน ข ${fmt(Bp)} → ${ch}ถูกกว่า` }; },

  /* 609 กำไร ขาดทุน เท่าทุน */
  c5pPL: (_i, _b, _m, r) => { const lv = r.lv || 0, want = shuffle(lv ? ['g', 'l', 'e', pick(['g', 'l'])] : ['g', 'l', 'g', 'l']), IT = shuffle(['ตุ๊กตา', 'กระเป๋า', 'หมวก', 'ไฟฉาย', 'นาฬิกา', 'ร่ม']);
    const C = want.map((w, i) => { const c = 10 * rnd(10, 50), d = 10 * rnd(1, 8); return [IT[i], c, w === 'g' ? c + d : w === 'l' ? c - d : c, w]; }), BI = ['g', 'l', 'e'], BL = ['กำไร', 'ขาดทุน', 'เท่าทุน'], BC = [['#D9F2E7', '#1E9C70'], ['#FFE0EC', '#E5487A'], ['#FFF1C9', '#A87A0C']], last = C[3], amt = Math.abs(last[2] - last[1]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ชิ้นที่ ${st.k + 1}/4: ${C[st.k][0]} ทุน ${C[st.k][1]} บาท ขาย ${C[st.k][2]} บาท — กำไร ขาดทุน หรือเท่าทุน` : st.done ? `${last[0]} ${BL[BI.indexOf(last[3])]} ${amt} บาท` : last[3] === 'e' ? `${last[0]} ขายแล้วได้เงินคืนเท่าไร เทียบกับทุน` : `${last[0]} ${BL[BI.indexOf(last[3])]}กี่บาท`,
      hint: st => { const c = st.ready ? last : C[st.k]; return c[2] > c[1] ? `ขาย ${c[2]} มากกว่าทุน ${c[1]} → กำไร ${c[2] - c[1]}` : c[2] < c[1] ? `ขาย ${c[2]} น้อยกว่าทุน ${c[1]} → ขาดทุน ${c[1] - c[2]}` : 'ขายเท่ากับทุน → เท่าทุน'; },
      draw(st) { let s = k5Bg(); const J = k5J(st), c = st.ready ? last : C[st.k], mx = Math.max(c[1], c[2]), w = v => v / mx * 300;
        s += `<g class="${J && !st.ready ? 'k5-in' : ''}">${k5Card(60, 32, 480, 140, '#B59CF5')}${ad1T(300, 60, c[0], { s: 20, c: '#5B3FB8', th: 1 })}${ad1T(84, 98, 'ทุน', { s: 16, c: '#2B2550', th: 1, a: 'start' })}<rect x="150" y="80" width="${w(c[1]).toFixed(1)}" height="26" rx="6" fill="${K5C[0]}"/>${ad1T(160 + w(c[1]), 99, c[1], { s: 15, c: '#5B3FB8', a: 'start' })}${ad1T(84, 146, 'ขาย', { s: 16, c: '#2B2550', th: 1, a: 'start' })}<rect x="150" y="128" width="${w(c[2]).toFixed(1)}" height="26" rx="6" fill="${K5C[3]}"/>${ad1T(160 + w(c[2]), 147, c[2], { s: 15, c: '#8A5A1E', a: 'start' })}</g>`;
        BL.forEach((t, j) => { const cx = 110 + j * 190, got = C.slice(0, st.k).map((x, q) => [x, q]).filter(([x]) => x[3] === BI[j]); s += `<g data-t="b${j}" class="ad1-tap"><path d="M${cx - 86} 190 H${cx + 86} L${cx + 70} 316 H${cx - 70}Z" fill="${BC[j][0]}" stroke="${BC[j][1]}" stroke-width="3"/>${ad1T(cx, 222, t, { s: 20, c: BC[j][1], th: 1 })}`;
          got.forEach(([x, q], u) => { s += `<g class="${J && q === st.k - 1 ? 'k5-in' : ''}">${qzTag(cx, 254 + u * 30, x[0], { s: 13, f: '#fff', st: BC[j][1], c: BC[j][1], w: 110, th: 1 })}</g>`; }); s += '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (BI[j] !== C[st.k][3]) return { bad: this.hint(st) }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === 4) st.ready = true; },
      key: st => 'b' + BI.indexOf(C[st.k][3]), solve(st) { st.k = 4; st.ready = true; },
      steps: [last[3] === 'e' ? k5eO('เท่าทุน ได้คืนเท่ากับทุนพอดี', ['กำไร 10 บาท', 'ขาดทุน 10 บาท']) : k5pNum(amt, [last[1], last[2], amt + 10])], dots: () => [], doneMsg: () => `ถูกต้อง! ${last[0]} ทุน ${last[1]} ขาย ${last[2]} → ${BL[BI.indexOf(last[3])]}${last[3] === 'e' ? '' : ' ' + amt + ' บาท'}` }; },

  /* 610 ทุน 100 บาท */
  c5pBase: (_i, _b, _m, r) => { const lv = r.lv || 0, p = 5 * rnd(2, lv ? 9 : 6), C2 = k5pN20(200, 1000), S2 = C2 * (100 + p) / 100;
    return k5pBar({ N: 100, mode: 'up', tgt: 100 + p, lab: 'ทุน', L: [`กำไร ${p}% หมายความว่า ทุน 100 บาท ได้กำไร ${p} บาท`, `เติมกำไรต่อจากทุน 100 บาท ให้ได้ ${p}%`], ask: `เติมกำไรจนถึง ${100 + p}%`, hint: `กำไร ${p}% ของทุน 100 คือ ${p} บาท`,
      qs: ['ทุน 100 บาท กำไร ' + p + '% ขายกี่บาท', `ถ้าทุน ${fmt(C2)} บาท กำไร ${p}% ขายกี่บาท`], hs: [`100 + ${p}`, `ทุน 100 → ขาย ${100 + p} ดังนั้นทุน ${fmt(C2)} → ${100 + p}/100 × ${fmt(C2)}`], doneAsk: `ทุน ${fmt(C2)} ขาย ${fmt(S2)} บาท`,
      steps: [k5pNum(100 + p, [p, 100 - p, 100 + p * 2]), k5pNum(S2, [C2 + p, C2 * p / 100, S2 + C2 / 20])], msg: `ถูกต้อง! ทุน 100 ขาย ${100 + p} · ทุน ${fmt(C2)} ขาย ${fmt(S2)}` }); },

  /* 611 กำไรกี่บาท กี่เปอร์เซ็นต์ */
  c5pProfit: (_i, _b, _m, r) => { const lv = r.lv || 0, C = k5pN20(200, lv === 2 ? 2400 : 1000), p = 5 * rnd(1, 8), S = C * (100 + p) / 100, item = pick(['โคมไฟคริสตัล', 'กระเป๋าผ้า', 'ตุ๊กตาค้างคาว']);
    return k5pBar({ N: C, mode: 'up', tgt: 100 + p, lab: 'ทุน', tgtLab: `ขาย ${fmt(S)} บาท`, L: [`ซื้อ${item}มา ${fmt(C)} บาท ขายไป ${fmt(S)} บาท`, 'เติมกำไรต่อจากแถบทุน ให้ถึงราคาขาย'], ask: `เติมแถบให้ถึง ${fmt(S)} บาท`, hint: `10% ของทุน = ${fmt(C / 10)} บาท · 5% = ${fmt(C / 20)} บาท`,
      qs: ['ได้กำไรกี่บาท', 'ได้กำไรกี่เปอร์เซ็นต์'], hs: [`${fmt(S)} − ${fmt(C)}`, `${fmt(S - C)}/${fmt(C)} × 100`], doneAsk: `กำไร ${fmt(S - C)} บาท = ${p}%`,
      steps: [k5pNum(S - C, [S, C - p, S - C + 10]), k5eO(`${p}%`, [`${100 + p}%`, `${p + 5}%`, `${Math.round((S - C) / S * 100)}%`])], msg: `ถูกต้อง! กำไร ${fmt(S - C)} บาท คิดเป็น ${fmt(S - C)}/${fmt(C)} × 100 = ${p}%` }); },

  /* 613 ขาดทุนกี่บาท กี่เปอร์เซ็นต์ */
  c5pLoss: (_i, _b, _m, r) => { const lv = r.lv || 0, C = k5pN20(200, lv === 2 ? 2400 : 1000), p = 5 * rnd(1, 8), S = C * (100 - p) / 100, item = pick(['รองเท้า', 'หมวก', 'แว่นกันแดด']);
    return k5pBar({ N: C, mode: 'down', tgt: 100 - p, lab: 'ทุน', tgtLab: `ขาย ${fmt(S)} บาท`, L: [`ซื้อ${item}มา ${fmt(C)} บาท ขายไป ${fmt(S)} บาท`, 'ตัดแถบทุนออก ให้เหลือเท่าราคาขาย'], ask: `ตัดแถบจนเหลือ ${fmt(S)} บาท`, hint: `10% ของทุน = ${fmt(C / 10)} บาท · 5% = ${fmt(C / 20)} บาท`,
      qs: ['ขาดทุนกี่บาท', 'ขาดทุนกี่เปอร์เซ็นต์'], hs: [`${fmt(C)} − ${fmt(S)}`, `${fmt(C - S)}/${fmt(C)} × 100`], doneAsk: `ขาดทุน ${fmt(C - S)} บาท = ${p}%`,
      steps: [k5pNum(C - S, [S, C - p, C - S + 10]), k5eO(`${p}%`, [`${100 - p}%`, `${p + 5}%`, `${Math.round((C - S) / S * 100) || p + 10}%`])], msg: `ถูกต้อง! ขาดทุน ${fmt(C - S)} บาท คิดเป็น ${fmt(C - S)}/${fmt(C)} × 100 = ${p}%` }); },

  /* 612 / 614 หาราคาขาย หรือย้อนหาทุน */
  c5pSellUp: (_i, _b, _m, r) => k5pSell(1, r), c5pSellDn: (_i, _b, _m, r) => k5pSell(-1, r)
});
function k5pSell(sg, r) { const lv = r.lv || 0, p = 5 * rnd(1, 8), K = 100 + sg * p, word = sg > 0 ? 'กำไร' : 'ขาดทุน', item = pick(['หม้อหุงข้าว', 'พัดลม', 'กระทะไฟฟ้า', 'เตารีด']), nm = k5Nm();
  if (lv === 1) { let C = k5pN20(400, 3000); for (let t = 0; t < 99 && (C * K) % 100; t++) C = k5pN20(400, 3000); const S = C * K / 100, dd = rnd(2, 9);
    return k5rAlign({ L: [`${nm}ขาย${item}ไป ${fmt(S)} บาท ${word} ${p}%`, `ขายเมื่อ ${dd} วันก่อน ${nm}ซื้อ${item}มาราคาเท่าใด (ทุน)`], uX: 'ขาย (บาท)', uY: 'ทุน (บาท)', x1: K, y1: 100, x2: S, ans: C, dec: dd, e: `100/${K} × ${S}`, ew: [`${K}/100 × ${S}`, `${p}/100 × ${S}`, `${S} ${sg > 0 ? '−' : '+'} ${p}`], aw: [String(S * K / 100 | 0), String(sg > 0 ? S - S * p / 100 | 0 : S + S * p / 100 | 0), String(sg > 0 ? S - p : S + p)], why: `ทุน 100 → ขาย ${K} ดังนั้นขาย ${fmt(S)} → ทุน 100/${K} × ${S} = ${fmt(C)}` }); }
  const C = k5pN20(200, lv === 2 ? 3000 : 1200), S = C * K / 100, dd = rnd(2, 9);
  return k5rAlign({ L: [`${nm}ซื้อ${item}มา ${fmt(C)} บาท ต้องการขายให้${word} ${p}%`, `ร้านอยู่ห่าง ${dd} กิโลเมตร ต้องขายราคาเท่าใด`], uX: 'ทุน (บาท)', uY: 'ขาย (บาท)', x1: 100, y1: K, x2: C, ans: S, dec: dd, e: `${K}/100 × ${C}`, ew: [`100/${K} × ${C}`, `${p}/100 × ${C}`, `${C} ${sg > 0 ? '+' : '−'} ${p}`], aw: [String(C * p / 100), String(sg > 0 ? C + p : C - p), String(sg > 0 ? C - C * p / 100 : C + C * p / 100)], why: `ทุน 100 → ขาย ${K} ดังนั้นทุน ${fmt(C)} → ${K}/100 × ${C} = ${fmt(S)}` }); }

/* ด่าน 601–614 */
[[601, 'c5pHund', 'ตาราง 100 ช่อง'], [602, 'c5pStretch', 'ยืดให้เป็น 100'], [603, 'c5pOf', 'แยกร้อยละบนแถบ'], [604, 'c5pWord', 'นักสืบโจทย์ร้อยละ'], [605, 'c5pShow', 'เรียงวิธีทำร้อยละ'], [606, 'c5pTri', 'ไตรยางศ์ร้อยละ'], [607, 'c5pSale', 'ป้ายลดราคา'], [608, 'c5pCmp', 'สองร้านลดราคา'], [609, 'c5pPL', 'กำไรหรือขาดทุน'], [610, 'c5pBase', 'ทุน 100 บาท'], [611, 'c5pProfit', 'กำไรกี่เปอร์เซ็นต์'], [612, 'c5pSellUp', 'ขายให้ได้กำไร'], [613, 'c5pLoss', 'ขาดทุนกี่เปอร์เซ็นต์'], [614, 'c5pSellDn', 'ขาดทุนแล้วขายเท่าไร']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P5C5.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
