/* =========================================================
   v425 เกมภาพใหม่ ป.6 บทที่ 3 ทศนิยม (ด่าน 751–760) · คำนำหน้า k6z · ชนิดเกม c6z*
   ใช้เป็น “แบบฝึกหัดเสริม” ต่อท้ายเกมของด่าน คู่กับเกมเชาวน์เดิม (c6d*) แบบ ป.1: ชุดเดียว 4 รอบ สลับเกมละ 2 รอบ (k6xPair ใน p6eb.js)
   751 c6zGrid    ตาราง 100 ช่อง: ระบายให้ได้เศษส่วนที่กำหนด (+แถว +ช่อง) → ทศนิยม (ยาก: จำนวนคละ 2 ตาราง)
   752 c6zFrac    ป้ายเศษส่วน: แตะเศษส่วนที่เท่ากับทศนิยมแต่ละตัว (ส่วน 10) → หารตัวเศษ
   753 c6zSame    ทำส่วนให้เท่ากัน (10 · 100 · 1,000) แล้วหารตัวเศษ (ทศนิยม 2–3 ตำแหน่ง)
   754 c6zCheck   บอลลูนตรวจคำตอบ: แตะผลหาร แล้วคูณกลับดูว่าได้ตัวตั้งไหม (ตัวลวง = จุดผิดตำแหน่ง)
   755 c6zPoint   หารยาวได้ตัวเลขแล้ว — แตะช่องวางจุดทศนิยมของผลหาร
   756 c6zBottle  แบ่งน้ำใส่ขวด: แตะประโยคที่เลื่อนจุดถูกต้อง แล้วหาจำนวนขวด
   757 c6zPrice   สองร้านต่างประเทศ (อัตราสมมติ): แตะป้ายแลกเป็นบาท แล้วแตะร้านที่ถูกกว่า
   758 c6zBag     ร้านเสบียงทศนิยม: เลือกเครื่องหมายขั้นที่ 1 และ 2 แล้วคิดทีละขั้น
   759 c6zTrip    เดินป่า 3 ขั้นตอน: เส้นทางขึ้นสีทีละช่วงเมื่อตอบถูก
   760 c6zFill    หิมะบังวิธีทำโจทย์ทศนิยม เติมทีละช่อง
   ไฟล์นี้อยู่หลัง p6ey.js
   ========================================================= */
const K6Z_KINDS = ['c6zGrid', 'c6zFrac', 'c6zSame', 'c6zCheck', 'c6zPoint', 'c6zBottle', 'c6zPrice', 'c6zBag', 'c6zTrip', 'c6zFill'];
const k6zT = v => k5eT(v), k6zR = v => Math.round(v * 1000) / 1000, k6zM = v => k6M(v);
const k6zDec = (lo, hi, dp) => k6zR(rnd(lo * 10 ** dp, hi * 10 ** dp) / 10 ** dp);
const k6zOD = (ans, wr) => k5eO(k6zT(ans), wr.map(k6zT));
K6Z_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));

Object.assign(AD1_GAMES, {
  /* 751 ตาราง 100 ช่อง */
  c6zGrid: (_i, _b, _m, r) => { const lv = r.lv || 0, F = pick([[[1, 2], [1, 4], [3, 4], [2, 5], [3, 5], [7, 10], [3, 10]], [[7, 20], [9, 25], [13, 50], [11, 20], [17, 25], [21, 50]], [[1, 4], [2, 5], [3, 20], [7, 25], [9, 50], [3, 4]]][lv]), W = lv === 2 ? rnd(1, 2) : 0, T = F[0] * 100 / F[1], ans = W + T / 100, FS = W ? `${W} ${F[0]}/${F[1]}` : `${F[0]}/${F[1]}`;
    return { ready: false, init(st) { st.c = 0; },
      ask: st => !st.ready ? `ระบายตาราง 100 ช่องให้ได้ ${FS}${W ? ` (มีตารางเต็มแล้ว ${W} ตาราง)` : ''} — แตะปุ่มเพิ่มแถว/ช่อง แล้วแตะ “ตรวจ” (ระบายแล้ว ${st.c} ช่อง)` : st.done ? `${FS} = ${k6zT(ans)}` : `${FS} เขียนเป็นทศนิยมได้เท่าใด`,
      hint: st => !st.ready ? `${F[0]}/${F[1]} = ${T}/100 ต้องระบาย ${T} ช่อง` : `${T} ช่องจาก 100 ช่อง = ${k6zT(T / 100)}${W ? ` รวมกับ ${W}` : ''}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), u = 19, x0 = W ? 214 : 116, y0 = 76;
        if (W) { s += `<rect x="40" y="${y0}" width="${u * 8.5}" height="${u * 8.5}" fill="#8DB9E6" stroke="#245A9C" stroke-width="2"/>` + ad1T(40 + u * 4.25, y0 + u * 4.25 + 6, W > 1 ? `เต็ม ${W} ตาราง` : 'เต็ม 1 ตาราง', { s: 13, c: '#fff', th: 1 }); }
        const us = W ? 15.5 : u; for (let k = 0; k < 100; k++) { const rr = Math.floor(k / 10), cc = k % 10, on = k < st.c; s += `<rect class="${on && J && k >= st.c - (st.lastAdd || 0) ? 'k5-pop' : ''}" x="${x0 + cc * us}" y="${y0 + rr * us}" width="${us - 1.5}" height="${us - 1.5}" rx="2" fill="${on ? '#5B9BE0' : '#F6FAFF'}" stroke="#BFD3E8" stroke-width="1"/>`; }
        s += ad1T(x0 + us * 5, y0 + us * 10 + 20, `${st.c}/100${W ? ` + ${W}` : ''}`, { s: 15, c: '#245A9C' });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, `ระบายให้ได้ ${FS}`, 14, '#5B3FB8');
        if (!st.ready) [['r', '+ 1 แถว (10)'], ['c', '+ 1 ช่อง'], ['m', '− 1 ช่อง'], ['ok', 'ตรวจ']].forEach(([id, t], q) => { s += bvlBtn(id, 418, 104 + q * 50, 158, 42, t, id === 'ok' ? '#1E9C70' : id === 'm' ? '#8A7FC4' : '#3D7CC9', 15); });
        else s += k5Line(497, 150, `${T} ช่อง = ${T}/100`, 14, '#1E9C70') + k5Line(497, 186, 'ถูกต้อง!', 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; st.lastAdd = 0; if (id === 'r') { if (st.c + 10 > 100) return { bad: 'เกิน 100 ช่องแล้ว' }; st.c += 10; st.lastAdd = 10; } else if (id === 'c') { if (st.c >= 100) return { bad: 'เต็ม 100 ช่องแล้ว' }; st.c++; st.lastAdd = 1; } else if (id === 'm') { if (st.c > 0) st.c--; } else if (id === 'ok') { if (st.c !== T) return { bad: `ระบาย ${st.c} ช่อง แต่ ${F[0]}/${F[1]} = ${T}/100 ต้องระบาย ${T} ช่อง` }; st.ready = true; } k5Mk(st); sfx.pop && sfx.pop(Math.min(12, Math.floor(st.c / 10) + 3)); },
      key: st => st.c === T ? 'ok' : st.c > T ? 'm' : T - st.c >= 10 ? 'r' : 'c', solve(st) { st.c = T; st.ready = true; },
      steps: [k6zOD(ans, [W + F[0] / 10, W + T / 1000, W + T / 10, W + F[0] / F[1] + .1])], dots: () => [], doneMsg: () => `ถูกต้อง! ${FS} = ${W ? W + ' + ' : ''}${T}/100 = ${k6zT(ans)}` }; },

  /* 752 ป้ายเศษส่วน (ตัวหาร 1 ตำแหน่ง) */
  c6zFrac: (_i, _b, _m, r) => { const lv = r.lv || 0; let a = 24, b = 6;
    for (let t = 0; t < 200; t++) { b = rnd(2, 9); const q = lv === 0 ? rnd(2, 9) : lv === 1 ? rnd(11, 30) : rnd(2, 9) * 10 + 5 * (rnd(0, 1)); a = b * q; if (a % 10 && a < 1000) break; }
    const A = a / 10, B = b / 10, Q2 = a / b, D = [[A, a], [B, b]], OPT = D.map(([v, n]) => shuffle([`${n}/10`, `${n}/100`, `${n * 10}/10`].filter((x, i, X) => X.indexOf(x) === i)));
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${k6zT(A)} ÷ ${k6zT(B)}: แตะเศษส่วนที่เท่ากับ ${k6zT(D[st.k][0])}` : st.done ? `${k6zT(A)} ÷ ${k6zT(B)} = ${Q2}` : `${a}/10 ÷ ${b}/10 = ${a} ÷ ${b} เท่ากับเท่าใด`,
      hint: st => !st.ready ? `${k6zT(D[st.k][0])} มีทศนิยม 1 ตำแหน่ง = ส่วน 10` : `ส่วนเท่ากัน หารตัวเศษได้เลย ${a} ÷ ${b}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st);
        D.forEach(([v, n], k) => { const x = 160 + k * 280, done = st.k > k || st.ready; s += `<rect x="${x - 90}" y="56" width="180" height="70" rx="16" fill="#EAF3FC" stroke="#3D7CC9" stroke-width="2.5"/>` + ad1T(x, 104, k6zT(v), { s: 32, c: '#245A9C' }) + (k === 0 ? ad1T(300, 104, '÷', { s: 32, c: '#7890AC' }) : '');
          if (done) s += `<g class="${J && st.k === k + 1 ? 'k5-in' : ''}">${k5Fr(x, 160, `${n}/10`, 26, '#1E9C70')}</g>`;
          else if (st.k === k) OPT[k].forEach((t, q) => { s += `<g data-t="f${q}" class="ad1-tap"><rect x="${x - 120 + q * 82}" y="146" width="74" height="78" rx="14" fill="#fff" stroke="#9CB4CC" stroke-width="2.5"/>${k5Fr(x - 83 + q * 82, 176, t, 20)}</g>`; }); });
        s += st.ready ? ad1T(300, 270, `${a}/10 ÷ ${b}/10 = ${a} ÷ ${b}`, { s: 22, c: '#1E9C70' }) + ad1T(300, 304, 'ส่วนเท่ากัน → หารตัวเศษได้เลย', { s: 14, c: '#5B3FB8', th: 1 }) : ad1T(300, 286, 'ทศนิยม 1 ตำแหน่ง = เศษส่วนที่มีส่วนเป็น 10', { s: 14, c: '#7890AC', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const t = OPT[st.k][+id.slice(1)], n = D[st.k][1]; if (t !== `${n}/10`) { const [tn, td] = t.split('/').map(Number); return { bad: `${t} = ${k6zT(tn / td)} ไม่ใช่ ${k6zT(D[st.k][0])}` }; } st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === 2) st.ready = true; },
      key: st => 'f' + OPT[st.k].indexOf(`${D[st.k][1]}/10`), solve(st) { st.k = 2; st.ready = true; },
      steps: [k6zOD(Q2, [Q2 / 10, Q2 * 10, Q2 + 1])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k6zT(A)} ÷ ${k6zT(B)} = ${a} ÷ ${b} = ${Q2}` }; },

  /* 753 ทำส่วนให้เท่ากัน */
  c6zSame: (_i, _b, _m, r) => { const lv = r.lv || 0; let A = 3.6, B = .4, P = 10;
    for (let t = 0; t < 400; t++) { const pa = lv === 0 ? 2 : pick([2, 3]), pb = lv === 0 ? 1 : lv === 1 ? 2 : 3, q = pick([rnd(2, lv === 2 ? 40 : 30), rnd(11, 99) / 10, rnd(2, 9) / 10]); const bn = rnd(2, 99); const B2 = bn / 10 ** pb, A2 = k6zR(B2 * q); const dpA = (String(A2).split('.')[1] || '').length; if (dpA !== pa || A2 >= 100 || bn % 10 === 0 || Math.abs(B2 * q - A2) > 1e-9 || A2 < .01) continue; A = A2; B = B2; P = 10 ** Math.max(pa, pb); break; }
    if (Math.round(A * P) % 1 || Math.round(B * P) % 1) { A = 3.6; B = .4; P = 10; }
    const NA = Math.round(A * P), NB = Math.round(B * P), Q2 = NA / NB, DEN = [10, 100, 1000];
    return { ready: false, init(st) { st.d = 0; },
      ask: st => !st.ready ? `${k6zT(A)} ÷ ${k6zT(B)}: เลือกตัวส่วนที่ทำให้ทั้งสองเป็นเศษส่วนส่วนเท่ากัน (ตัวเศษเป็นจำนวนนับ)` : st.done ? `${k6zT(A)} ÷ ${k6zT(B)} = ${NA} ÷ ${NB} = ${k6zT(Q2)}` : `${NA}/${P} ÷ ${NB}/${P} = ${NA} ÷ ${NB} เท่ากับเท่าใด`,
      hint: st => !st.ready ? `ดูทศนิยมที่มีตำแหน่งมากที่สุด: ${Math.log10(P)} ตำแหน่ง → ส่วน ${fmt(P)}` : `${NA} ÷ ${NB}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), d = st.d;
        [[A, 170], [B, 430]].forEach(([v, x], k) => { s += `<rect x="${x - 100}" y="54" width="200" height="66" rx="16" fill="#EAF3FC" stroke="#3D7CC9" stroke-width="2.5"/>` + ad1T(x, 100, k6zT(v), { s: 30, c: '#245A9C' });
          if (d) { const n = k6zR(v * d), ok = Number.isInteger(n); s += `<g class="${J ? 'k5-in' : ''}">${ok ? k5Fr(x, 160, `${n}/${d}`, 24, '#1E9C70') : ad1T(x, 172, `${k6zT(n)}/${d}`, { s: 20, c: '#C2185B' }) + ad1T(x, 200, 'ตัวเศษไม่ใช่จำนวนนับ', { s: 12, c: '#C2185B', th: 1 })}</g>`; } });
        s += ad1T(300, 100, '÷', { s: 30, c: '#7890AC' });
        if (!st.ready) DEN.forEach((v, q) => { s += bvlBtn('d' + v, 120 + q * 130, 252, 110, 50, `ส่วน ${fmt(v)}`, '#3D7CC9', 16); });
        else s += ad1T(300, 260, `${NA} ÷ ${NB}`, { s: 26, c: '#1E9C70' }) + ad1T(300, 296, 'ส่วนเท่ากัน หารตัวเศษได้เลย', { s: 14, c: '#5B3FB8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); st.d = v; k5Mk(st); if (v < P) return { bad: `ส่วน ${fmt(v)} ยังได้ตัวเศษเป็นทศนิยม — ต้องใช้ส่วน ${fmt(P)}` }; if (v > P) return { bad: `ส่วน ${fmt(v)} ใช้ได้ แต่ตัวเลขใหญ่เกินไป ใช้ส่วน ${fmt(P)} ก็พอ` }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'd' + P, solve(st) { st.d = P; st.ready = true; },
      steps: [k6zOD(Q2, [Q2 * 10, Q2 / 10, Q2 + 1])], dots: () => [], doneMsg: () => `ถูกต้อง! ${NA}/${P} ÷ ${NB}/${P} = ${NA} ÷ ${NB} = ${k6zT(Q2)}` }; },

  /* 754 บอลลูนตรวจคำตอบ */
  c6zCheck: (_i, _b, _m, r) => { const lv = r.lv || 0, B = k6zDec(.2, lv === 2 ? 9.9 : 4.9, 1) || .4, q = lv === 0 ? rnd(2, 12) : lv === 1 ? rnd(11, 60) : k6zR(rnd(12, 99) / 10), A = k6zR(B * q);
    const C = shuffle([q, k6zR(q * 10), k6zR(q / 10), k6zR(q + 1)].filter((v, i, X) => X.indexOf(v) === i && v > 0)), COL = ['#E5487A', '#3D7CC9', '#E5B82E', '#4FBF8A'];
    return { ready: false, init(st) { st.t = []; },
      ask: st => !st.ready ? `${k6zT(A)} ÷ ${k6zT(B)} = ? — แตะบอลลูนผลหาร แล้วคูณกลับตรวจว่าได้ ${k6zT(A)}` : st.done ? `${k6zT(A)} ÷ ${k6zT(B)} = ${k6zT(q)}` : `ตรวจคำตอบ: ${k6zT(B)} × ${k6zT(q)} เท่ากับเท่าใด`,
      hint: st => !st.ready ? `ผลหาร × ตัวหาร ต้องได้ตัวตั้ง — ลองประมาณ ${k6zT(A)} ÷ ${k6zT(B)} ใกล้ ${Math.round(A / B)}` : `${k6zT(B)} × ${k6zT(q)}`,
      draw(st) { let s = k6Bg(false) + k6bSign(300, 40, 260, `${k6zT(A)} ÷ ${k6zT(B)} = ?`, '#245A9C', 20); const J = k5J(st), last = st.t[st.t.length - 1];
        C.forEach((v, k) => { const x = 105 + k * 130, y = 130, tried = st.t.includes(k), ok = tried && v === q; s += `<g${st.ready || tried ? '' : ` data-t="b${k}" class="ad1-tap"`}><g class="${tried ? (J && k === last ? 'k5-pop' : '') : 'p1-bob'}" style="--dl:${k * .4}s"><path d="M${x} ${y + 44} q-6 20 4 40" stroke="#7890AC" stroke-width="1.5" fill="none"/><ellipse cx="${x}" cy="${y}" rx="46" ry="52" fill="${tried && !ok ? '#D3DFEA' : COL[k]}" opacity="${tried && !ok ? .6 : 1}"/><ellipse cx="${x - 16}" cy="${y - 20}" rx="10" ry="14" fill="#fff" opacity=".4"/>${ad1T(x, y + 9, k6zT(v), { s: String(k6zT(v)).length > 4 ? 20 : 24, c: '#fff' })}</g></g>`;
          if (tried) s += `<g class="${J && k === last ? 'k5-in' : ''}">${ad1T(x, 222, `${k6zT(B)} × ${k6zT(v)}`, { s: 14, c: '#2B2550' })}${ad1T(x, 246, `= ${k6zT(k6zR(B * v))}`, { s: 15, c: ok ? '#1E9C70' : '#C2185B' })}${ad1T(x, 270, ok ? '✓ ได้ตัวตั้ง' : '✗', { s: 14, c: ok ? '#1E9C70' : '#C2185B', th: 1 })}</g>`; });
        s += ad1T(300, 314, 'ผลหาร × ตัวหาร = ตัวตั้ง', { s: 14, c: '#5B3FB8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (st.t.includes(k)) return; st.t.push(k); k5Mk(st); const v = C[k]; if (v !== q) return { bad: `${k6zT(B)} × ${k6zT(v)} = ${k6zT(k6zR(B * v))} ไม่ใช่ ${k6zT(A)} — จุดทศนิยมผิดตำแหน่ง` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'b' + C.indexOf(q), solve(st) { st.t = [C.indexOf(q)]; st.ready = true; },
      steps: [k6zOD(A, [A * 10, A / 10, k6zR(A + B)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k6zT(B)} × ${k6zT(q)} = ${k6zT(A)} จึง ${k6zT(A)} ÷ ${k6zT(B)} = ${k6zT(q)}` }; },

  /* 755 วางจุดทศนิยมของผลหาร */
  c6zPoint: (_i, _b, _m, r) => { const lv = r.lv || 0; let A = 1.25, B = .05, q = 25;
    for (let t = 0; t < 400; t++) { const pb = 2, bn = rnd(2, 40), B2 = bn / 100, qn = lv === 0 ? rnd(11, 99) : rnd(101, 999), qd = lv === 0 ? 0 : lv === 1 ? 1 : 2, Q3 = qn / 10 ** qd, A2 = k6zR(B2 * Q3); if (bn % 10 === 0 || qn % 10 === 0 || Math.abs(B2 * Q3 - A2) > 1e-9 || A2 >= 100 || (String(A2).split('.')[1] || '').length > 3) continue; A = A2; B = B2; q = Q3; break; }
    const ds = String(Math.round(q * 1000)).replace(/0+$/, ''), dp = (String(q).split('.')[1] || '').length, nd = ds.length, at = nd - dp, SA = k6zR(A * 100), SB = Math.round(B * 100);
    return { ready: false, init(st) { st.g = -1; },
      ask: st => !st.ready ? `${k6zT(A)} ÷ ${k6zT(B)} = ${k6zT(SA)} ÷ ${SB} หารยาวได้ตัวเลข ${ds.split('').join(' ')} — แตะช่องวางจุดทศนิยมของผลหาร (ไม่มีจุดแตะช่องท้ายสุด)` : st.done ? `${k6zT(A)} ÷ ${k6zT(B)} = ${k6zT(q)}` : `ตรวจ: ${k6zT(q)} × ${k6zT(B)} เท่ากับเท่าใด`,
      hint: st => !st.ready ? `เลื่อนจุดตัวหาร 2 ตำแหน่ง ตัวตั้งก็เลื่อน 2 ตำแหน่ง: ${k6zT(A)} → ${k6zT(SA)} แล้ว ${k6zT(SA)} ÷ ${SB} ≈ ${Math.round(SA / SB)}` : `${k6zT(q)} × ${k6zT(B)}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), w = 54, x0 = 300 - nd * w / 2;
        s += k5Line(300, 66, `${k6zT(A)} ÷ ${k6zT(B)}  →  ${k6zT(SA)} ÷ ${SB}`, 20, '#245A9C') + ad1T(300, 100, 'เลื่อนจุดตัวตั้งและตัวหารไป 2 ตำแหน่ง', { s: 13, c: '#7890AC', th: 1 });
        ds.split('').forEach((d, k) => { s += `<rect x="${x0 + k * w + 4}" y="134" width="${w - 8}" height="64" rx="10" fill="#F6FAFF" stroke="#7FA6CC" stroke-width="2"/>` + ad1T(x0 + k * w + w / 2, 180, d, { s: 32, c: '#1C2D48' }); });
        for (let g = 1; g <= nd; g++) { const x = x0 + g * w, on = st.g === g, ok = st.ready && g === at; s += `<g${st.ready ? '' : ` data-t="g${g}" class="ad1-tap"`}><rect x="${x - 14}" y="${g === nd ? 134 : 196}" width="28" height="${g === nd ? 64 : 34}" rx="8" fill="${ok ? '#D9F2E7' : on ? '#FDEFF3' : '#fff'}" fill-opacity="${ok || on ? 1 : .01}" stroke="${ok ? '#1E9C70' : on ? '#E5487A' : '#C7D6E6'}" stroke-dasharray="${ok || on ? '' : '4 3'}" stroke-width="2"/>${ok || on ? `<circle class="${J ? 'k5-pop' : ''}" cx="${x}" cy="${g === nd ? 186 : 212}" r="6" fill="${ok ? '#1E9C70' : '#E5487A'}"/>` : ''}</g>`; }
        s += ad1T(300, 262, st.ready ? `ผลหาร = ${k6zT(q)}` : `ประมาณ: ${k6zT(SA)} ÷ ${SB} ใกล้ ${Math.round(SA / SB)}`, { s: 18, c: st.ready ? '#1E9C70' : '#5B3FB8', th: !st.ready });
        return s; },
      tap(id, st) { if (st.ready) return; const g = +id.slice(1); st.g = g; k5Mk(st); if (g !== at) { const v = +ds.slice(0, g) + (g < nd ? +('0.' + ds.slice(g)) : 0); return { bad: `ได้ ${k6zT(v)} แต่ ${k6zT(SA)} ÷ ${SB} ใกล้ ${Math.round(SA / SB)}` }; } st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'g' + at, solve(st) { st.g = at; st.ready = true; },
      steps: [k6zOD(A, [A * 10, A / 10, k6zR(A + 1)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k6zT(A)} ÷ ${k6zT(B)} = ${k6zT(q)}` }; },

  /* 756 แบ่งน้ำใส่ขวด */
  c6zBottle: (_i, _b, _m, r) => { const lv = r.lv || 0, B = pick([[.125, .375, .625, .875], /* v500: ตัวหารทศนิยม 3 ตำแหน่งทุกตัว (× 1,000 ทำให้ตัวหารเป็นจำนวนนับพอดี) */ [.125, .175, .225, .375], [.125, .075, .045, .035]][lv]), q = lv === 2 ? rnd(4, 30) : rnd(4, 40), A = k6zR(B * q), SA = Math.round(A * 1000), SB = Math.round(B * 1000);
    const C = shuffle([[`${k6zT(SA)} ÷ ${SB}`, 1], [`${k6zT(k6zR(A * 10))} ÷ ${SB}`, 0], [`${k6zT(A)} ÷ ${SB}`, 0]]);
    return { ready: false, init(st) { st.p = -1; },
      ask: st => !st.ready ? `น้ำ ${k6zT(A)} ลิตร แบ่งใส่ขวด ขวดละ ${k6zT(B)} ลิตร — แตะประโยคที่เลื่อนจุดถูกต้อง` : st.done ? `ได้ ${q} ขวด` : `${k6zT(SA)} ÷ ${SB} = ? ได้กี่ขวด`,
      hint: st => !st.ready ? 'ตัวหารมีทศนิยม 3 ตำแหน่ง เลื่อนจุดตัวตั้งและตัวหารไป 3 ตำแหน่งเท่ากัน (× 1,000)' : `${SB} × ? = ${k6zT(SA)}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), nb = Math.min(q, 12);
        s += `<path d="M60 120 h70 l10 -24 h-14 v-14 h-62 v14 h-14z" fill="#A8CAEB" stroke="#245A9C" stroke-width="2"/><rect x="50" y="120" width="90" height="110" rx="12" fill="#A8CAEB" stroke="#245A9C" stroke-width="2.5"/><rect x="54" y="${st.done ? 222 : 150}" width="82" height="${st.done ? 6 : 78}" rx="8" fill="#5B9BE0"/>` + ad1T(95, 254, `${k6zT(A)} ลิตร`, { s: 15, c: '#245A9C', th: 1 });
        for (let k = 0; k < nb; k++) { const x = 176 + (k % 6) * 44, y = 74 + Math.floor(k / 6) * 76, full = st.done || (st.ready && k < 2); s += `<g class="${st.done && J ? 'k5-in' : ''}"><path d="M${x} ${y + 60} v-36 l8 -10 v-10 h10 v10 l8 10 v36z" fill="${full ? '#5B9BE0' : '#F6FAFF'}" stroke="#245A9C" stroke-width="2"/></g>`; }
        if (q > 12) s += ad1T(316, 236, `… ทั้งหมด ${st.done ? q : '?'} ขวด`, { s: 13, c: '#245A9C', th: 1 }); else s += ad1T(316, 236, st.done ? `${q} ขวด` : 'ขวดละ ' + k6zT(B) + ' ลิตร', { s: 13, c: '#245A9C', th: 1 });
        s += k5Card(430, 46, 128, 186, '#C9B4F2', '#FBF8FF') + k5Line(494, 74, 'เลื่อนจุด', 14, '#5B3FB8') + k5Line(494, 100, `${k6zT(B)} → ${SB}`, 13) + k5Line(494, 124, '(× 1,000)', 12, '#7890AC');
        C.forEach(([t, ok], k) => { const x = 48 + k * 176, on = st.p === k, good = st.ready && ok; s += `<g${st.ready ? '' : ` data-t="c${k}" class="ad1-tap"`}><rect x="${x}" y="262" width="164" height="46" rx="12" fill="${good ? '#D9F2E7' : on ? '#FDEFF3' : '#fff'}" stroke="${good ? '#1E9C70' : on ? '#E5487A' : '#9CB4CC'}" stroke-width="2.5"/>${ad1T(x + 82, 292, t, { s: 17, c: good ? '#1E9C70' : '#1C2D48' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); st.p = k; k5Mk(st); if (!C[k][1]) return { bad: `ต้องคูณทั้งตัวตั้งและตัวหารด้วย 1,000 เท่ากัน: ${k6zT(A)} × 1,000 = ${k6zT(SA)}` }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'c' + C.findIndex(c => c[1]), solve(st) { st.p = C.findIndex(c => c[1]); st.ready = true; },
      steps: [k6bO(q, [q * 10, Math.max(1, Math.round(q / 10)) === q ? q + 3 : Math.max(1, Math.round(q / 10)), q + 1])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k6zT(A)} ÷ ${k6zT(B)} = ${k6zT(SA)} ÷ ${SB} = ${q} ขวด` }; },

  /* 757 สองร้านต่างประเทศ */
  c6zPrice: (_i, _b, _m, r) => { const lv = r.lv || 0, CUR = [['ดอลลาร์สหรัฐ', 1, [33.5, 34.25, 34.5, 35.25]], ['ยูโร', 1, [37.4, 37.8, 38.2]], ['หยวน', 1, [4.7, 4.8, 4.9]], ['ริงกิต', 1, [7.4, 7.6, 7.75]], ['เยน', 100, [22.8, 23.4, 23.8]], ['วอน', 1000, [25.6, 26.2, 26.8]]];
    let G = null; for (let t = 0; t < 500 && !G; t++) { const [c1, c2] = shuffle(CUR).slice(0, 2), r1 = pick(c1[2]), r2 = pick(c2[2]), item = pick(['เสื้อกันหนาว', 'รองเท้าปีนเขา', 'ถุงนอน', 'กระติกน้ำ', 'ไฟฉาย']);
      const p1 = c1[1] > 1 ? rnd(2, lv ? 99 : 30) * c1[1] : (lv ? k6zDec(5, 99, 1) : rnd(5, 60)), p2 = c2[1] > 1 ? rnd(2, lv ? 99 : 30) * c2[1] : (lv ? k6zDec(5, 99, 1) : rnd(5, 60));
      const b1 = k6zR(p1 / c1[1] * r1), b2 = k6zR(p2 / c2[1] * r2); if (Math.abs(b1 - b2) < 5 || b1 > 9999 || b2 > 9999 || (lv === 2 && Math.abs(b1 - b2) > 60) || Math.abs(p1 / c1[1] * r1 * 100 - Math.round(p1 / c1[1] * r1 * 100)) > 1e-6 || Math.abs(p2 / c2[1] * r2 * 100 - Math.round(p2 / c2[1] * r2 * 100)) > 1e-6) continue; G = { c1, c2, r1, r2, p1, p2, b1: Math.round(b1 * 100) / 100, b2: Math.round(b2 * 100) / 100, item }; }
    G = G || { c1: CUR[0], c2: CUR[2], r1: 34.5, r2: 4.8, p1: 20, p2: 150, b1: 690, b2: 720, item: 'ถุงนอน' };
    const { c1, c2, r1, r2, p1, p2, b1, b2, item } = G, cheap = b1 < b2 ? 0 : 1, DF = Math.round(Math.abs(b1 - b2) * 100) / 100, lab = (c, p) => `${fmt(p)} ${c[0]}`, rt = (c, x) => `${fmt(c[1])} ${c[0]} = ${x} บาท`;
    return { ready: false, init(st) { st.cv = []; },
      ask: st => st.cv.length < 2 ? `${item}ราคาต่างกันสองร้าน (อัตราแลกเปลี่ยนสมมติ) — แตะป้ายราคาเพื่อแลกเป็นบาททั้งสองร้าน` : !st.ready ? 'แตะร้านที่ขายถูกกว่า' : st.done ? `ร้าน${cheap ? 'ส้ม' : 'ฟ้า'}ถูกกว่า ${k6zM(DF)} บาท` : 'ร้านที่ถูกกว่า ถูกกว่ากี่บาท',
      hint: st => st.cv.length < 2 ? `แลกเป็นบาท: ราคา ÷ ${c1[1] > 1 ? c1[1] + ' ' : ''}× อัตรา` : !st.ready ? `${k6zM(b1)} บาท กับ ${k6zM(b2)} บาท` : `${k6zM(Math.max(b1, b2))} − ${k6zM(Math.min(b1, b2))}`,
      draw(st) { let s = k6Bg(false); const J = k5J(st);
        [[c1, p1, b1, r1, 40, '#3D7CC9', '#EAF3FC'], [c2, p2, b2, r2, 310, '#E07B39', '#FFF1E6']].forEach(([c, p, b, rr, x, col, f], k) => { const cv = st.cv.includes(k), win = st.ready && k === cheap;
          s += `<g${st.cv.length === 2 && !st.ready ? ` data-t="s${k}" class="ad1-tap"` : ''}><rect x="${x}" y="40" width="250" height="276" rx="18" fill="${win ? '#D9F2E7' : f}" stroke="${win ? '#1E9C70' : col}" stroke-width="3"/><path d="M${x} 80 h250" stroke="${col}" stroke-width="2"/>${ad1T(x + 125, 68, `ร้าน${k ? 'ส้ม' : 'ฟ้า'} · ${c[0]}`, { s: 15, c: col, th: 1 })}`;
          s += `<rect x="${x + 70}" y="96" width="110" height="80" rx="12" fill="#fff" stroke="#9CB4CC" stroke-width="2"/>` + `<rect x="${x + 102}" y="112" width="46" height="40" rx="5" fill="${col}" opacity=".75"/><path d="M${x + 102} 124 h46 M${x + 125} 112 v40" stroke="#fff" stroke-width="4"/><path d="M${x + 125} 112 q-12 -14 -18 -4 q4 6 18 4 q12 -14 18 -4 q-4 6 -18 4" fill="none" stroke="${col}" stroke-width="3"/>` + ad1T(x + 125, 196, item, { s: 13, c: '#2B2550', th: 1 }) + ad1T(x + 125, 222, rt(c, rr), { s: 12, c: '#7890AC', th: 1 }) + '</g>';
          s += `<g${cv || st.ready ? '' : ` data-t="p${k}" class="ad1-tap"`}><rect x="${x + 25}" y="236" width="200" height="66" rx="14" fill="${cv ? '#fff' : col}" stroke="${col}" stroke-width="2.5"/>${cv ? `<g class="${J ? 'k5-in' : ''}">${ad1T(x + 125, 262, lab(c, p), { s: 14, c: col })}${ad1T(x + 125, 290, `= ${k6zM(b)} บาท`, { s: 18, c: '#1C2D48' })}</g>` : ad1T(x + 125, 266, lab(c, p), { s: 17, c: '#fff' }) + ad1T(x + 125, 290, 'แตะเพื่อแลกเป็นบาท', { s: 12, c: '#fff', th: 1 })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (id[0] === 'p') { if (!st.cv.includes(k)) { st.cv.push(k); k5Mk(st); sfx.pop && sfx.pop(5); } return; } if (st.cv.length < 2) return; if (k !== cheap) return { bad: `${k6zM(k ? b2 : b1)} บาท มากกว่า ${k6zM(k ? b1 : b2)} บาท` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => st.cv.length < 2 ? 'p' + [0, 1].find(k => !st.cv.includes(k)) : 's' + cheap, solve(st) { st.cv = [0, 1]; st.ready = true; },
      steps: [k5eO(k6zM(DF), [k6zM(DF + 10), k6zM(DF / 10), k6zM(b1 + b2)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k6zM(b1)} กับ ${k6zM(b2)} บาท ต่างกัน ${k6zM(DF)} บาท` }; },

  /* 758 ร้านเสบียงทศนิยม 2 ขั้นตอน */
  c6zBag: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(); let G = null;
    for (let t = 0; t < 600 && !G; t++) { const typ = lv === 0 ? 1 : lv === 1 ? pick([2, 3]) : pick([3, 4]); let o, X, Y, Z, story, why, R1, R2, u;
      if (typ === 1) { X = k6zDec(10, 90, 2); Y = k6zDec(10, 90, 2); Z = pick([200, 500]); o = ['+', '−']; story = `${nm}ซื้อขนมปัง ${k6zM(X)} บาท และนม ${k6zM(Y)} บาท จ่ายเงิน ${Z} บาท ได้เงินทอนกี่บาท`; why = ['ซื้อสองอย่าง รวมราคา = บวก', 'จ่ายเงิน แล้วหาเงินทอน = ลบ']; R1 = k6zR(X + Y); R2 = k6zR(Z - R1); u = 'บาท'; }
      else if (typ === 2) { X = rnd(3, 9); Y = k6zDec(5, 30, 2); Z = pick([200, 500]); o = ['×', '−']; story = `ซื้อสมุด ${X} เล่ม เล่มละ ${k6zM(Y)} บาท จ่ายเงิน ${Z} บาท ได้เงินทอนกี่บาท`; why = [`${X} เล่ม เล่มละเท่ากัน = คูณ`, 'หาเงินทอน = ลบ']; R1 = k6zR(X * Y); R2 = k6zR(Z - R1); u = 'บาท'; [X, Y] = [Y, X]; }
      else if (typ === 3) { X = k6zDec(10, 40, 1); Y = k6zDec(1, 9, 1); Z = rnd(2, 6); o = ['−', '÷']; story = `เชือกยาว ${k6zT(X)} เมตร ตัดไปใช้ ${k6zT(Y)} เมตร ที่เหลือแบ่งเป็น ${Z} ท่อนเท่า ๆ กัน ท่อนละกี่เมตร`; why = ['ตัดไปใช้ = ลบ', `แบ่งเป็น ${Z} ท่อนเท่า ๆ กัน = หาร`]; R1 = k6zR(X - Y); R2 = k6zR(R1 / Z); u = 'เมตร'; }
      else { X = k6zDec(1, 3, 2); Y = rnd(4, 12); Z = k6zDec(.5, 4, 2); o = ['×', '+']; story = `น้ำผลไม้ขวดละ ${k6zT(X)} ลิตร ซื้อ ${Y} ขวด แล้วมีน้ำเดิมอีก ${k6zT(Z)} ลิตร รวมมีน้ำกี่ลิตร`; why = [`${Y} ขวด ขวดละเท่ากัน = คูณ`, 'รวมกับน้ำเดิม = บวก']; R1 = k6zR(X * Y); R2 = k6zR(R1 + Z); u = 'ลิตร'; }
      if (!(R1 > 0) || !(R2 > 0) || (String(R2).split('.')[1] || '').length > 3 || Math.abs((typ === 3 ? R1 / Z : R2) - R2) > 1e-9) continue; G = { o, X, Y, Z, story, why, R1, R2, u, typ }; }
    const { o, X, Y, Z, story, why, R1, R2, u, typ } = G, money = u === 'บาท', F = v => money ? k6zM(v) : k6zT(v), OPS = ['+', '−', '×', '÷'];
    const L1 = typ === 1 ? `${F(X)} + ${F(Y)}` : typ === 2 ? `${Y} × ${F(X)}` : `${F(X)} ${o[0]} ${F(Y)}`, L2 = typ === 1 || typ === 2 ? `${Z} − ${F(R1)}` : `${F(R1)} ${o[1]} ${F(Z)}`;
    return { ready: false, init(st) { st.o = []; },
      ask: st => !st.ready ? `${story} — แตะเครื่องหมายของขั้นที่ ${st.o.length + 1}` : st.done ? `ตอบ ${F(R2)} ${u}` : st.step === 0 ? `ขั้นที่ 1: ${L1} = ?` : `ขั้นที่ 2: ${L2} = ?`,
      hint: st => !st.ready ? why[st.o.length] : st.step === 0 ? L1 : L2,
      draw(st) { let s = k6Bg(false) + k5Card(30, 26, 540, 296, '#C9B4F2', '#fff'); const ws = story.split(' '), lines = ['']; ws.forEach(w => { if ((lines[lines.length - 1] + ' ' + w).length > 52) lines.push(w); else lines[lines.length - 1] += (lines[lines.length - 1] ? ' ' : '') + w; });
        lines.slice(0, 3).forEach((t, k) => { s += k5Line(300, 58 + k * 24, t, 14, '#2B2550'); });
        const slot = (y, k, txt, res) => { const g = st.o[k]; s += `<rect x="60" y="${y - 24}" width="480" height="42" rx="12" fill="#F6FAFF" stroke="#C7D6E6" stroke-width="1.5"/>` + ad1T(78, y + 4, `ขั้น ${k + 1}`, { s: 13, c: '#7890AC', a: 'start', th: 1 }) + ad1T(300, y + 5, g ? txt : txt.replace(/ [+−×÷] /, ' ? '), { s: 19, c: g ? '#1E9C70' : '#2B2550' }) + (res ? ad1T(526, y + 5, `= ${res}`, { s: 15, c: '#1E9C70', a: 'end' }) : ''); if (!g && st.o.length === k) s += `<rect class="k5-glow" x="60" y="${y - 24}" width="480" height="42" rx="12" fill="none" stroke="#E5A92E" stroke-width="2.5"/>`; };
        slot(154, 0, L1, st.step > 0 || st.done ? F(R1) : ''); slot(206, 1, st.step > 0 || st.done ? L2 : L2.replace(F(R1), '□'), st.done ? F(R2) : '');
        if (!st.ready) OPS.forEach((g, q) => { s += bvlBtn('o' + q, 110 + q * 100, 250, 84, 54, g, '#3D7CC9', 28); }); else s += ad1T(300, 284, 'เลือกเครื่องหมายครบแล้ว คำนวณทีละขั้น', { s: 14, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const g = OPS[+id.slice(1)], k = st.o.length; if (g !== o[k]) return { bad: `ขั้นที่ ${k + 1}: ${why[k]}` }; st.o.push(g); k5Mk(st); sfx.pop && sfx.pop(k + 5); if (st.o.length === 2) st.ready = true; },
      key: st => 'o' + OPS.indexOf(o[st.o.length]), solve(st) { st.o = [...o]; st.ready = true; },
      steps: [k5eO(F(R1), [F(R1 * 10), F(R1 / 10), F(k6zR(R1 + 1))]), k5eO(F(R2), [F(R2 * 10), F(R2 / 10), F(R1)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${L1} = ${F(R1)} แล้ว ${L2.replace('□', F(R1))} = ${F(R2)} ${u}` }; },

  /* 759 เดินป่า 3 ขั้นตอน */
  c6zTrip: (_i, _b, _m, r) => { const lv = r.lv || 0; let G = null;
    for (let t = 0; t < 400 && !G; t++) { const a = k6zDec(2, 8, lv ? 2 : 1), b = k6zDec(.5, 3, lv ? 2 : 1), D = lv === 2 ? k6zDec(20, 30, 1) : rnd(15, 25); const d2 = k6zR(a + b), w = k6zR(a + d2), left = k6zR(D - w); if (left <= .5) continue; G = { a, b, D, d2, w, left }; }
    const { a, b, D, d2, w, left } = G, T = k6zT, S = [k5eO(T(d2), [T(k6zR(a - b)), T(k6zR(d2 + 1)), T(k6zR(a + b * 10))]), k5eO(T(w), [T(k6zR(w + b)), T(d2), T(k6zR(w * 10))]), k5eO(T(left), [T(k6zR(left + 1)), T(k6zR(D - d2)), T(k6zR(left * 10))])];
    return { ready: true,
      ask: st => st.done ? `ยังเหลืออีก ${T(left)} กิโลเมตร` : [`วันที่สองเดินมากกว่าวันแรก ${T(b)} กม. — วันที่สองเดินกี่กิโลเมตร`, 'สองวันเดินรวมกี่กิโลเมตร', `ทางทั้งหมด ${T(D)} กม. ยังเหลืออีกกี่กิโลเมตร`][st.step],
      hint: st => [`${T(a)} + ${T(b)}`, `${T(a)} + ${T(d2)}`, `${T(D)} − ${T(w)}`][Math.min(st.step, 2)],
      draw(st) { let s = k6Bg(false) + k5Card(30, 22, 540, 62, '#C9B4F2', '#FBF8FF') + k5Line(300, 48, `เส้นทางเดินป่ายาว ${T(D)} กม. วันแรกเดิน ${T(a)} กม.`, 14, '#2B2550') + k5Line(300, 70, `วันที่สองเดินมากกว่าวันแรก ${T(b)} กม. ยังเหลืออีกกี่ กม.`, 14, '#C2185B'); const J = k5J(st), X = v => 60 + v / D * 480, y = 210;
        s += `<path d="M60 ${y} H540" stroke="#D3DFEA" stroke-width="16" stroke-linecap="round"/><path d="M60 ${y} H${X(a).toFixed(1)}" stroke="#3D7CC9" stroke-width="16" stroke-linecap="round"/>` + ad1T(X(a / 2), y - 22, `วัน 1: ${T(a)}`, { s: 13, c: '#245A9C', th: 1 });
        if (st.step > 0 || st.done) s += `<path class="${J && st.step === 1 ? 'k5-growx' : ''}" d="M${X(a).toFixed(1)} ${y} H${X(w).toFixed(1)}" stroke="#E07B39" stroke-width="16"/>` + ad1T(X(a + d2 / 2), y - 22, `วัน 2: ${T(d2)}`, { s: 13, c: '#B85A1E', th: 1 });
        if (st.step > 1 || st.done) s += ad1T(X(w / 2), y + 40, `รวม ${T(w)} กม.`, { s: 14, c: '#1E9C70', th: 1 }) + `<path d="M60 ${y + 18} H${X(w).toFixed(1)}" stroke="#1E9C70" stroke-width="2" stroke-dasharray="4 3"/>`;
        if (st.done) s += `<g class="${J ? 'k5-in' : ''}">${ad1T(X((w + D) / 2), y - 22, `เหลือ ${T(left)}`, { s: 14, c: '#C2185B', th: 1 })}</g>`;
        s += k6Yeti(st.done ? X(w) : st.step > 0 ? X(w) : X(a), y - 34, .6, '#FFFFFF', J ? ' class="k5-in"' : ' class="p1-bob"') + `<path d="M540 ${y} V${y - 50}" stroke="#7890AC" stroke-width="2.5"/><path d="M540 ${y - 50} l26 8 l-26 8z" fill="#FFD84D"/>` + ad1T(60, y + 40, '0', { s: 13, c: '#7890AC' }) + ad1T(540, y + 40, `${T(D)} กม.`, { s: 13, c: '#7890AC' });
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! วัน 2 = ${T(d2)} รวม ${T(w)} เหลือ ${T(left)} กม.` }; },

  /* 760 หิมะบังวิธีทำทศนิยม */
  c6zFill: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(), k = rnd(2, 6), p = k6zDec(5, lv ? 40 : 20, 2), m = rnd(2, 5), q = k6zDec(8, lv ? 60 : 30, 2), x1 = k6zR(k * p), x2 = k6zR(m * q), tt = k6zR(x1 + x2), Z = lv === 2 || tt >= 480 ? 1000 : 500, ch = k6zR(Z - tt);
    const VAL = { x1, x2, tt, ch }, M = v => k6zM(v), LN = [[`ปากกา ${k} × ${M(p)} = `, 'x1', ' บาท'], [`สมุด ${m} × ${M(q)} = `, 'x2', ' บาท'], ['รวม ', 'x1', ' + ', 'x2', ' = ', 'tt', ' บาท'], [`เงินทอน ${fmt(Z)} − `, 'tt', ' = ', 'ch', ' บาท']];
    const BL = lv === 0 ? ['x1', 'tt', 'ch'] : ['x1', 'x2', 'tt', 'ch'], WR = { x1: [x1 * 10, x1 / 10, k6zR(x1 + p)], x2: [x2 * 10, x2 / 10, k6zR(x2 + q)], tt: [tt * 10, k6zR(tt + 1), k6zR(x1 + q)], ch: [k6zR(ch + 1), k6zR(Z - x1), ch / 10] };
    const S = BL.map(b => k5eO(M(VAL[b]), WR[b].map(M)));
    return { ready: true,
      ask: st => st.done ? `ตอบ เงินทอน ${M(ch)} บาท` : `เติมช่องหิมะที่ ${st.step + 1} (กรอบเหลือง) ในวิธีทำ`,
      hint: st => { const b = BL[st.step]; return b === 'x1' ? `${k} × ${M(p)}` : b === 'x2' ? `${m} × ${M(q)}` : b === 'tt' ? `${M(x1)} + ${M(x2)}` : `${fmt(Z)} − ${M(tt)}`; },
      draw(st) { let s = k6Bg(false) + k5Card(30, 22, 540, 70, '#C9B4F2', '#FBF8FF') + k5Line(300, 48, `${nm}ซื้อปากกา ${k} ด้าม ด้ามละ ${M(p)} บาท สมุด ${m} เล่ม เล่มละ ${M(q)} บาท`, 13.5, '#2B2550') + k5Line(300, 72, `จ่ายเงิน ${fmt(Z)} บาท ได้เงินทอนกี่บาท`, 13.5, '#C2185B');
        s += k5Card(30, 102, 540, 220, '#C9B4F2', '#fff') + ad1T(52, 128, 'วิธีทำ', { s: 15, c: '#5B3FB8', a: 'start', th: 1 });
        const cur = st.done ? null : BL[st.step], shown = b => !BL.includes(b) || st.done || BL.indexOf(b) < st.step;
        LN.forEach((L, i) => { const y = 160 + i * 38, txt = L.map(t => VAL[t] != null ? (shown(t) ? M(VAL[t]) : t === cur ? '[ ? ]' : '[ ❄ ]') : String(t)).join(''), hit = L.includes(cur); if (hit) s += `<rect class="k5-glow" x="44" y="${y - 24}" width="512" height="34" rx="10" fill="#FFF6D6" stroke="#E5A92E" stroke-width="2"/>`; s += k5Line(300, y, txt, 16, hit ? '#7A5A08' : '#2B2550'); });
        s += k5Line(300, 312, `ตอบ เงินทอน ${shown('ch') ? M(ch) : '…'} บาท`, 15, st.done ? '#1E9C70' : '#7890AC');
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! เงินทอน ${M(ch)} บาท` }; }
});
k6Wrap(K6Z_KINDS);
k6xPair([[751, 'c6zGrid', 'ตาราง 100 ช่อง'], [752, 'c6zFrac', 'ป้ายเศษส่วน'], [753, 'c6zSame', 'ทำส่วนให้เท่ากัน'], [754, 'c6zCheck', 'บอลลูนตรวจคำตอบ'], [755, 'c6zPoint', 'วางจุดผลหาร'], [756, 'c6zBottle', 'แบ่งน้ำใส่ขวด'], [757, 'c6zPrice', 'สองร้านต่างประเทศ'], [758, 'c6zBag', 'ร้านเสบียงทศนิยม'], [759, 'c6zTrip', 'เดินป่า 3 ขั้น'], [760, 'c6zFill', 'หิมะบังวิธีทำ']], LESSONS_P6C3);
