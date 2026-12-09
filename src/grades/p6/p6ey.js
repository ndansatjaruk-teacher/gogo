/* =========================================================
   v424 เกมภาพใหม่ ป.6 บทที่ 2 เศษส่วน · คำนำหน้า k6y · ชนิดเกม c6y* · v425: ต่อท้ายเกมของด่าน 731–742 คู่กับเกมเชาวน์เดิม (k6xPair ของ p6eb.js) แบบ ป.1
   โครง Q.addPlay + ตัวช่วย k5* (p5qf.js) k6* (p6eh.js) k6f* (p6ef.js: k6fFr k6fPair k6fCand k6fChk k6fNext k6fApply) · k6bGame ของ p6eb.js
   7301 c6yMul    แว่นขยาย: แตะตัวคูณให้ส่วนของเศษส่วนทั้งสองเป็น ค.ร.น. (แถบแบ่งชิ้นใหม่) แล้วแตะเครื่องหมาย > <
   7302 c6yTank   ถังน้ำจำนวนคละ: จำนวนเต็มต่างกันเลือกได้เลย · เท่ากันต้องเลือกตัวส่วนร่วมก่อน (ยาก: 3 จำนวน)
   7303 c6yBreak  ทุบก้อนน้ำแข็งเต็มเป็นชิ้นเล็ก (จำนวนคละ → เศษเกิน) แล้วเทียบกับเศษเกินอีกจำนวน
   7304 c6yStone  เยติกระโดดหินในลำธารจากน้อยไปมาก (ยาก: มากไปน้อย)
   7305 c6yRaft   เลือกไม้บรรทัด (ส่วน = ค.ร.น.) แพหิมะกระโดดบวก/ลบบนเส้นจำนวน
   7306 c6yCake   ร้านเค้ก: ตัดชิ้นให้เท่ากัน · รวมชิ้นครบเป็น 1 ก้อน (ทด) · ตัดก้อนเต็มเมื่อชิ้นไม่พอ (กระจาย)
   7307 c6yBrk    ใส่วงเล็บตรงไหนจึงได้ผลลัพธ์ตามป้าย
   7308 c6yDetect นักสืบ: หาบรรทัดแรกที่เพื่อนคำนวณผิด (ผิดลำดับ / คิดเลขผิด)
   7309 c6yRace   แข่งเลื่อน: ประโยคมีวงเล็บกับไม่มีวงเล็บ (จำนวนชุดเดียวกัน) คำนวณแล้วเทียบ
   7310 c6yBag    ร้านเสบียง: เลือกเครื่องหมายขั้นที่ 1 และ 2 ตามเรื่อง แล้วคำนวณทีละขั้น
   7311 c6yPizza  แบ่งพิซซ่าเป็นเศษส่วนของที่เหลือ 3 ขั้น ชิ้นของแต่ละคนขึ้นสีบนถาด
   7312 c6yFill   หิมะบังวิธีทำโจทย์ 3 ขั้นตอน เติมทีละช่อง
   ไฟล์นี้อยู่หลัง p6eb.js
   ========================================================= */
const K6Y_KINDS = ['c6yMul', 'c6yTank', 'c6yBreak', 'c6yStone', 'c6yRaft', 'c6yCake', 'c6yBrk', 'c6yDetect', 'c6yRace', 'c6yBag', 'c6yPizza', 'c6yFill'];
K6Y_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));
const k6yS = x => k5S(x[0], x[1]);
const k6yNum = t => t === 'w' ? [rnd(2, 5), 1] : t === 'm' ? (([k, r, d]) => [k * d + r, d])(k5Mix(1, 2, 4)) : k6fFr(2, 6);
const k6yX = T => T.map(t => Array.isArray(t) ? k6yS(t) : t).join(' ');
const k6yEv = T => { const H = [T]; let cur = T; for (let g = 0; g < 9 && cur.length > 1; g++) { const i = k6fNext(cur); if (i < 1) return null; const R = k5Op(cur[i - 1], cur[i], cur[i + 1]); if (!(R[0] > 0) || R[1] > 36 || R[0] > 400) return null; cur = k6fApply(cur, i, x => x); H.push(cur); } return cur.length === 1 && Array.isArray(cur[0]) ? { v: cur[0], H } : null; };
const k6yBar = (x, y, w, h, n, d, col) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="#7FA6CC" stroke-width="2"/>`; for (let k = 0; k < d; k++) { const px = x + k * w / d; if (k < n) s += `<rect x="${(px + 1).toFixed(1)}" y="${y + 1}" width="${(w / d - 2).toFixed(1)}" height="${h - 2}" rx="3" fill="${col}"/>`; if (k) s += `<path d="M${px.toFixed(1)} ${y} v${h}" stroke="#7FA6CC" stroke-width="${d > 24 ? 1 : 1.5}"/>`; } return s; };
const k6yPie = (cx, cy, R, n, d, col, cut = true) => { if (d === 1 || n >= d && !cut) return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${n ? col : '#fff'}" stroke="#8A6D1E" stroke-width="2"/>`; let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#FFF8EC" stroke="#8A6D1E" stroke-width="2"/>`;
  for (let k = 0; k < d; k++) { const a0 = -Math.PI / 2 + k * 2 * Math.PI / d, a1 = a0 + 2 * Math.PI / d, P = a => `${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`; s += `<path d="M${cx} ${cy} L${P(a0)} A${R} ${R} 0 0 1 ${P(a1)}Z" fill="${k < n ? col : 'none'}" stroke="#8A6D1E" stroke-width="1.2"/>`; } return s; };
const k6yOps = (n, lv) => { for (let t = 0; t < 99; t++) { const o = range(1, n - 1).map(() => pick(['+', '−', '×', '÷'])); if (o.some(x => x === '×' || x === '÷') && o.some(x => x === '+' || x === '−')) return o; } return n > 3 ? ['+', '×', '−'] : ['+', '×']; };
const k6yNums = (n, lv) => range(1, n).map(i => k6yNum(lv === 0 ? pick(['f', 'f', 'w']) : pick(['f', 'm', 'w', 'f'])));
const k6yNames = ['ภูผา', 'ใบเตย', 'ข้าวหอม'];

Object.assign(AD1_GAMES, {
  /* 7301 แว่นขยายเศษส่วน */
  c6yMul: (_i, _b, _m, r) => { const lv = r.lv || 0; let P = [1, 2, 1, 3, 6]; for (let t = 0; t < 600; t++) { const Q2 = k6fPair([12, 24, 36][lv], { cop: lv > 0 }); if (Q2[4] / Q2[1] <= 6 && Q2[4] / Q2[3] <= 6) { P = Q2; break; } }
    const [a, b, c, d, L] = P, k1 = L / b, k2 = L / d, A2 = a * k1, C2 = c * k2, sg = k6fSign(A2, C2), DF = k5S(Math.abs(A2 - C2), L), SID = { '>': 'sg', '<': 'sl', '=': 'se' };
    return { ready: false, init(st) { st.m1 = 0; st.m2 = 0; },
      ask: st => !st.m1 || !st.m2 ? `ทำส่วนให้เท่ากับ ค.ร.น. ของ ${b} และ ${d}: แตะตัวคูณของ${!st.m1 ? ` ${a}/${b}` : ` ${c}/${d}`}` : !st.ready ? `ตอนนี้ ${A2}/${L} กับ ${C2}/${L} — แตะเครื่องหมาย` : st.done ? `${a}/${b} ${sg} ${c}/${d} ต่างกัน ${DF}` : `${a}/${b} กับ ${c}/${d} ต่างกันเท่าใด`,
      hint: st => !st.m1 || !st.m2 ? `ค.ร.น. ของ ${b} และ ${d} คือ ${L} → ${!st.m1 ? `${b} × ${k1}` : `${d} × ${k2}`} = ${L}` : !st.ready ? `เทียบตัวเศษ ${A2} กับ ${C2}` : `${Math.max(A2, C2)}/${L} − ${Math.min(A2, C2)}/${L}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st);
        [[a, b, k1, st.m1, 62, 'a', '#8DB9E6'], [c, d, k2, st.m2, 164, 'c', '#F6B37A']].forEach(([n, dd, k, m, y, id, col]) => { const D2 = m ? dd * m : dd, N2 = m ? n * m : n;
          s += k5Fr(78, y + 30, `${n}/${dd}`, 24) + (m ? ad1T(78, y + 92, `= ${N2}/${D2}`, { s: 16, c: m === k ? '#1E9C70' : '#C2185B' }) : '') + `<g class="${J && m ? 'k5-in' : ''}">${k6yBar(126, y + 20, 290, 40, N2, D2, col)}</g>` + ad1T(271, y + 80, m ? `แบ่ง ${D2} ชิ้น ระบาย ${N2} ชิ้น` : `แบ่ง ${dd} ชิ้น ระบาย ${n} ชิ้น`, { s: 12.5, c: '#7890AC', th: 1 });
          range(1, 6).forEach(v => { const x = 432 + ((v - 1) % 3) * 44, yy = y + 8 + Math.floor((v - 1) / 3) * 44; s += m ? (v === m ? `<rect x="${x}" y="${yy}" width="40" height="40" rx="10" fill="#D9F2E7" stroke="#1E9C70" stroke-width="2"/>${ad1T(x + 20, yy + 26, '×' + v, { s: 15, c: '#1E9C70' })}` : `<rect x="${x}" y="${yy}" width="40" height="40" rx="10" fill="#EEF2F7"/>${ad1T(x + 20, yy + 26, '×' + v, { s: 15, c: '#A9B6C6' })}`) : bvlBtn(id + v, x, yy, 40, 40, '×' + v, '#3D7CC9', 15); }); });
        ['>', '<', '='].forEach((g, q) => { const x = 186 + q * 84, on = st.ready && g === sg; s += st.ready ? `<rect x="${x}" y="268" width="72" height="44" rx="12" fill="${on ? '#D9F2E7' : '#EEF2F7'}" stroke="${on ? '#1E9C70' : 'none'}" stroke-width="2"/>${ad1T(x + 36, 299, g, { s: 26, c: on ? '#1E9C70' : '#A9B6C6' })}` : bvlBtn(SID[g], x, 268, 72, 44, g, st.m1 && st.m2 ? '#E07B39' : '#B9C7D6', 26); });
        s += ad1T(92, 296, st.m1 && st.m2 ? 'เทียบตัวเศษ' : `ค.ร.น. ของ ${b}, ${d}`, { s: 13, c: '#5B3FB8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id[0] === 's') { if (!st.m1 || !st.m2) return { bad: 'ทำส่วนของเศษส่วนทั้งสองให้เท่ากันก่อน แล้วค่อยเปรียบเทียบ' }; const g = id === 'sg' ? '>' : id === 'sl' ? '<' : '='; if (g !== sg) return { bad: `${A2}/${L} ${sg} ${C2}/${L} เพราะ ${A2} ${sg} ${C2}` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); return; }
        const row = id[0], v = +id.slice(1), dd = row === 'a' ? b : d; if (row === 'a' ? st.m1 : st.m2) return; if (dd * v !== L) return { bad: `${dd} × ${v} = ${dd * v} ไม่ใช่ ${L} (ค.ร.น. ของ ${b} และ ${d})` }; if (row === 'a') st.m1 = v; else st.m2 = v; k5Mk(st); sfx.pop && sfx.pop(5); },
      key: st => !st.m1 ? 'a' + k1 : !st.m2 ? 'c' + k2 : SID[sg], solve(st) { st.m1 = k1; st.m2 = k2; st.ready = true; },
      steps: [k5O(DF, [`${Math.abs(A2 - C2)}/${b + d}`, `${Math.abs(a - c) || 1}/${L}`, k5S(Math.abs(A2 - C2) + 1, L), `${Math.abs(A2 - C2)}/${L * 2}`])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a}/${b} = ${A2}/${L} · ${c}/${d} = ${C2}/${L} → ${a}/${b} ${sg} ${c}/${d}` }; },

  /* 7302 ถังน้ำจำนวนคละ */
  c6yTank: (_i, _b, _m, r) => { const lv = r.lv || 0; let G, L = 0, pb = 0, pd = 0;
    if (lv === 0) { const w1 = rnd(1, 3); let w2 = rnd(1, 3); while (w2 === w1) w2 = rnd(1, 3); G = [[w1, ...k6fFr(2, 8)], [w2, ...k6fFr(2, 8)]]; }
    else { const [a, b, c, d, LL] = k6fPair(24, { cop: lv === 2 }), W = lv === 2 ? rnd(2, 3) : rnd(1, 3); L = LL; pb = b; pd = d; G = [[W, a, b], [W, c, d]]; if (lv === 2) G.push([W - 1, ...k6fFr(2, 8)]); G = shuffle(G); }
    const V = g => g[0] + g[1] / g[2], St = g => k5M(g[0], g[1], g[2]), big = G.reduce((m, g, i) => V(g) > V(G[m]) ? i : m, 0), srt = [...G].sort((x, y) => V(y) - V(x)), C = L ? k6fCand(L, pb, pd) : [];
    const DF = k5S(...((x, y) => [x[0] * y[1] - y[0] * x[1], x[1] * y[1]])([srt[0][0] * srt[0][2] + srt[0][1], srt[0][2]], [srt[1][0] * srt[1][2] + srt[1][1], srt[1][2]]));
    const S = [k5O(DF, [k5S(Math.abs(srt[0][1] - srt[1][1]) || 1, srt[0][2] === srt[1][2] ? srt[0][2] : Math.abs(srt[0][2] - srt[1][2]) || 2), `${srt[0][0] - srt[1][0] || 1}`, k5S(Math.abs(srt[0][1] - srt[1][1]) + 1, L || srt[0][2])])];
    return { ready: false, init(st) { st.L = 0; },
      ask: st => !st.ready ? (L && !st.L ? `จำนวนเต็มเท่ากัน! เลือกตัวส่วนร่วม (ค.ร.น. ของ ${pb} และ ${pd}) ก่อนเทียบ` : `แตะถังน้ำที่มีน้ำมากที่สุด`) : st.done ? `${St(srt[0])} มากกว่า ${St(srt[1])} อยู่ ${DF}` : `${St(srt[0])} มากกว่า ${St(srt[1])} อยู่เท่าใด`,
      hint: st => !st.ready ? (L && !st.L ? `ค.ร.น. ของ ${pb} และ ${pd} คือ ${L}` : 'ดูจำนวนเต็ม (ถังเต็ม) ก่อน ถ้าเท่ากันจึงเทียบเศษส่วน') : `${St(srt[0])} − ${St(srt[1])}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), CX = G.length === 3 ? [116, 300, 484] : [170, 430];
        G.forEach((g, i) => { const [w, n, d] = g, cx = CX[i], tot = w + 1, x0 = cx - tot * 18, tie = L && G.filter(z => z[0] === g[0]).length > 1, dd = tie && st.L ? st.L : d, nn = n * dd / d, on = st.ready && i === big;
          s += `<g${st.ready ? '' : ` data-t="p${i}" class="ad1-tap"`}><rect x="${x0 - 8}" y="58" width="${tot * 36 + 16}" height="190" rx="14" fill="${on ? '#FFF6D6' : '#fff'}" fill-opacity="${on ? 1 : 0}" stroke="${on ? '#E5A92E' : 'none'}" stroke-width="3"/>` + k5Fr(cx, 80, St(g), 20);
          for (let k = 0; k < tot; k++) { const x = x0 + k * 36, full = k < w, hh = full ? 92 : 92 * n / d; s += `<rect x="${x}" y="120" width="28" height="92" rx="6" fill="#F6FAFF" stroke="#5C86B8" stroke-width="2"/><rect x="${x + 2}" y="${(212 - hh).toFixed(1)}" width="24" height="${(hh - 2).toFixed(1)}" rx="4" fill="#5B9BE0"/>`; if (!full) for (let q = 1; q < dd; q++) s += `<path d="M${x} ${(212 - 92 * q / dd).toFixed(1)} h8" stroke="#245A9C" stroke-width="1.5"/>`; }
          if (tie && st.L) s += `<g class="${J ? 'k5-in' : ''}">${ad1T(cx, 238, `= ${w} ${nn}/${dd}`, { s: 15, c: '#1E9C70' })}</g>`; s += '</g>'; });
        if (L && !st.L && !st.ready) { s += ad1T(300, 262, 'ตัวส่วนร่วม (ค.ร.น.)', { s: 13, c: '#5B3FB8', th: 1 }); C.forEach((v, q) => { s += bvlBtn('L' + v, 120 + q * 94, 270, 84, 40, v, '#3D7CC9', 18); }); }
        else s += ad1T(300, 292, st.ready ? `${St(G[big])} มากที่สุด` : L ? `ส่วนเท่ากันแล้ว (${st.L}) เทียบตัวเศษได้` : 'จำนวนเต็มต่างกัน ดูถังเต็มก่อน', { s: 15, c: st.ready ? '#1E9C70' : '#245A9C', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id[0] === 'L') { if (!L || st.L) return; const v = +id.slice(1), m = k6fChk(v, L, pb, pd); if (m) return { bad: m }; st.L = v; k5Mk(st); sfx.pop && sfx.pop(5); return; }
        const i = +id.slice(1); if (L && !st.L) return { bad: `จำนวนเต็มเท่ากัน ต้องทำส่วนให้เท่ากันก่อน — เลือกตัวส่วนร่วม` };
        if (i !== big) return { bad: G[i][0] < G[big][0] ? `${St(G[i])} มีจำนวนเต็ม ${G[i][0]} น้อยกว่า ${G[big][0]}` : `${G[i][1] * L / G[i][2]}/${L} น้อยกว่า ${G[big][1] * L / G[big][2]}/${L}` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => L && !st.L ? 'L' + L : 'p' + big, solve(st) { st.L = L; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${St(G[big])} มากที่สุด` }; },

  /* 7303 ทุบก้อนน้ำแข็ง */
  c6yBreak: (_i, _b, _m, r) => { const lv = r.lv || 0; let m = 1, rr = 1, d = 2, n = 5, e = 2;
    for (let t = 0; t < 3000; t++) { m = rnd(1, 3); [rr, d] = k6fFr(2, 6); e = lv === 0 ? d : rnd(2, 8); n = rnd(e + 1, 4 * e - 1); const vA = m + rr / d, vB = n / e; if (n % e === 0 || k5G(n, e) !== 1 || (lv && e === d) || Math.abs(vA - vB) < 1e-9 || k5L(d, e) > 24 || (lv === 2 && Math.abs(vA - vB) > .4) || (lv < 2 && Math.abs(vA - vB) > 1.2)) continue; break; }
    const IA = m * d + rr, L = k5L(d, e), bigA = IA / d > n / e, sg = bigA ? '>' : '<';
    return { ready: false, init(st) { st.br = []; },
      ask: st => st.br.length < m ? `${k5M(m, rr, d)} มีก้อนเต็ม ${m} ก้อน — แตะทุบก้อนเต็มให้เป็นชิ้นละ 1/${d}` : !st.ready ? `${IA}/${d} กับ ${n}/${e} — แตะฝั่งที่มากกว่า` : st.done ? `${k5M(m, rr, d)} = ${IA}/${d}` : `${k5M(m, rr, d)} เขียนเป็นเศษเกินได้เท่าใด`,
      hint: st => st.br.length < m ? 'แตะก้อนน้ำแข็งที่ยังเต็มอยู่' : !st.ready ? (e === d ? `ส่วนเท่ากัน เทียบ ${IA} กับ ${n}` : `ค.ร.น. ของ ${d} และ ${e} = ${L}: ${IA * L / d}/${L} กับ ${n * L / e}/${L}`) : `${m} × ${d} + ${rr} = ${IA}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), last = st.br[st.br.length - 1], all = st.br.length === m;
        s += `<path d="M300 44 V250" stroke="#DCD2EE" stroke-width="2" stroke-dasharray="6 5"/>`;
        s += k5Fr(165, 64, k5M(m, rr, d), 20) + (all ? ad1T(165, 104, `= ${IA}/${d}`, { s: 17, c: '#1E9C70' }) : '');
        const bw = Math.min(54, 230 / (m + 1) - 8); for (let k = 0; k <= m; k++) { const x = 165 - (m + 1) * (bw + 8) / 2 + k * (bw + 8) + 4, y = 128, full = k < m, broke = st.br.includes(k), cut = !full || broke;
          s += `<g${full && !broke && !st.ready ? ` data-t="k${k}" class="ad1-tap"` : ''}><g class="${J && k === last ? 'k5-pop' : ''}"><rect x="${x}" y="${y}" width="${bw}" height="${bw}" rx="6" fill="#fff" stroke="#5C86B8" stroke-width="2"/>`;
          for (let q = 0; q < d; q++) if (full || q < rr) s += `<rect x="${(x + 1.5 + q * bw / d).toFixed(1)}" y="${y + 1.5}" width="${(bw / d - 3).toFixed(1)}" height="${bw - 3}" rx="2" fill="${full && !broke ? '#8DB9E6' : '#BFD8EE'}"/>`;
          if (cut) for (let q = 1; q < d; q++) s += `<path d="M${(x + q * bw / d).toFixed(1)} ${y} v${bw}" stroke="#245A9C" stroke-width="1.5"/>`;
          s += `</g></g>`; }
        s += ad1T(165, 212, all ? `ชิ้นละ 1/${d} ทั้งหมด ${IA} ชิ้น` : `ทุบแล้ว ${st.br.length}/${m} ก้อน`, { s: 13, c: all ? '#1E9C70' : '#7890AC', th: 1 });
        s += k5Fr(435, 64, `${n}/${e}`, 20); const fw = Math.floor(n / e), bw2 = Math.min(54, 230 / (fw + 1) - 8); for (let k = 0; k <= fw; k++) { const x = 435 - (fw + 1) * (bw2 + 8) / 2 + k * (bw2 + 8) + 4, y = 128, cnt = k < fw ? e : n % e; s += `<rect x="${x}" y="${y}" width="${bw2}" height="${bw2}" rx="6" fill="#fff" stroke="#B85A1E" stroke-width="2"/>`; for (let q = 0; q < cnt; q++) s += `<rect x="${(x + 1.5 + q * bw2 / e).toFixed(1)}" y="${y + 1.5}" width="${(bw2 / e - 3).toFixed(1)}" height="${bw2 - 3}" rx="2" fill="#F6B37A"/>`; for (let q = 1; q < e; q++) s += `<path d="M${(x + q * bw2 / e).toFixed(1)} ${y} v${bw2}" stroke="#B85A1E" stroke-width="1.5"/>`; }
        s += ad1T(435, 212, `ชิ้นละ 1/${e} ทั้งหมด ${n} ชิ้น`, { s: 13, c: '#B85A1E', th: 1 });
        if (all && e !== d) s += ad1T(300, 244, `ค.ร.น. ของ ${d} และ ${e} = ${L}`, { s: 13, c: '#5B3FB8', th: 1 });
        [['A', 120, `${k5M(m, rr, d)} มากกว่า`], ['B', 330, `${n}/${e} มากกว่า`]].forEach(([id, x, t]) => { const on = st.ready && (id === 'A') === bigA; s += st.ready ? `<rect x="${x}" y="262" width="150" height="46" rx="12" fill="${on ? '#D9F2E7' : '#EEF2F7'}" stroke="${on ? '#1E9C70' : 'none'}" stroke-width="2"/>${k5Line(x + 75, 291, t, 15, on ? '#1E9C70' : '#A9B6C6')}` : `<g data-t="${id}" class="ad1-tap"><rect x="${x}" y="262" width="150" height="46" rx="12" fill="${all ? '#E07B39' : '#B9C7D6'}"/>${k5Line(x + 75, 291, t, 15, '#fff')}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; if (id[0] === 'k') { const k = +id.slice(1); if (!st.br.includes(k)) { st.br.push(k); k5Mk(st); sfx.pop && sfx.pop(st.br.length + 3); } return; }
        if (st.br.length < m) return { bad: 'ทุบก้อนเต็มให้หมดก่อน จะได้นับชิ้นทั้งหมดเป็นเศษเกิน' };
        if ((id === 'A') !== bigA) return { bad: e === d ? `${IA}/${d} ${sg} ${n}/${e} เพราะ ${IA} ${sg} ${n}` : `${IA * L / d}/${L} ${sg} ${n * L / e}/${L}` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => st.br.length < m ? 'k' + range(0, m - 1).find(k => !st.br.includes(k)) : bigA ? 'A' : 'B', solve(st) { st.br = range(0, m - 1); st.ready = true; },
      steps: [k5O(`${IA}/${d}`, [`${m + rr}/${d}`, `${m * rr + d}/${d}`, `${IA + 1}/${d}`])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k5M(m, rr, d)} = ${IA}/${d} ${sg} ${n}/${e}` }; },

  /* 7304 เยติกระโดดหินเรียงลำดับ */
  c6yStone: (_i, _b, _m, r) => { const lv = r.lv || 0, NN = lv ? 5 : 4, DEN = [[2, 4, 8], [2, 3, 4, 6, 12], [3, 4, 6, 8, 12]][lv], MX = [1, 2, 3][lv], desc = lv === 2; let Vs = [];
    for (let t = 0; t < 400 && Vs.length < NN; t++) { const d = pick(DEN), n = rnd(1, d * MX - 1), [a, b] = k5Lo(n, d); if (b === 1 || Vs.some(v => v[0] * b === a * v[1])) continue; Vs.push([a, b]); }
    const ord = range(0, NN - 1).sort((i, j) => (Vs[i][0] / Vs[i][1] - Vs[j][0] / Vs[j][1]) * (desc ? -1 : 1)), POS = shuffle([[110, 140], [200, 232], [290, 140], [380, 232], [470, 140], [530, 240]].slice(0, NN));
    const midK = 1, MS = k6yS(Vs[ord[midK]]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `พาเยติข้ามลำธาร: แตะหินจาก${desc ? 'มากไปน้อย' : 'น้อยไปมาก'} (${st.k}/${NN})` : st.done ? `เรียงแล้ว: ${ord.map(i => k6yS(Vs[i])).join(desc ? ' > ' : ' < ')}` : `หินก้อนที่ 2 ที่เยติกระโดดคือจำนวนใด`,
      hint: st => { if (st.ready) return `ดูลำดับที่เรียงไว้ ก้อนที่ 2`; const L = Vs.reduce((m, v) => k5L(m, v[1]), 1); return `ทำส่วนเป็น ${L}: ${Vs.map(v => `${k6yS(v)} = ${v[0] * L / v[1]}/${L}`).slice(0, 3).join(' · ')} …`; },
      draw(st) { let s = k6Bg(false); const J = k5J(st), done = ord.slice(0, st.k), last = done[done.length - 1];
        s += `<path d="M0 104 Q150 92 300 106 T600 100 V290 Q450 300 300 288 T0 292Z" fill="#9CC9F2"/><path d="M40 160 q20 -6 40 0 M240 200 q20 -6 40 0 M420 170 q20 -6 40 0 M120 270 q20 -6 40 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7"/>`;
        s += k6bSign(300, 42, 360, desc ? 'กระโดดจากจำนวนมากไปน้อย' : 'กระโดดจากจำนวนน้อยไปมาก', '#245A9C', 15);
        Vs.forEach((v, i) => { const [x, y] = POS[i], ok = done.includes(i); s += `<g${st.ready || ok ? '' : ` data-t="s${i}" class="ad1-tap"`}><ellipse cx="${x}" cy="${y + 26}" rx="46" ry="12" fill="#5C86B8" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="44" ry="32" fill="${ok ? '#D9F2E7' : '#E6EDF5'}" stroke="${ok ? '#1E9C70' : '#7890AC'}" stroke-width="3"/>${k5Fr(x, y - 2, k6yS(v), 17, '#1C2D48')}${ok ? ad1T(x + 34, y - 22, done.indexOf(i) + 1, { s: 13, c: '#1E9C70' }) : ''}</g>`; });
        const [yx, yy] = st.k ? POS[last] : [40, 200]; s += k6Yeti(yx, yy - 40, .62, '#FFFFFF', J && st.k ? ' class="k5-in"' : ' class="p1-bob"');
        s += ad1T(300, 322, st.ready ? ord.map(i => k6yS(Vs[i])).join(desc ? '  >  ' : '  <  ') : `กระโดดแล้ว ${st.k} ก้อน`, { s: 15, c: st.ready ? '#1E9C70' : '#245A9C', th: !st.ready });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), nx = ord[st.k]; if (ord.slice(0, st.k).includes(i)) return;
        if (i !== nx) { const L = k5L(Vs[i][1], Vs[nx][1]); return { bad: `${k6yS(Vs[i])} = ${Vs[i][0] * L / Vs[i][1]}/${L} ${desc ? 'น้อยกว่า' : 'มากกว่า'} ${k6yS(Vs[nx])} = ${Vs[nx][0] * L / Vs[nx][1]}/${L} — ยังไม่ใช่ตัวที่${desc ? 'มาก' : 'น้อย'}ที่สุดที่เหลือ` }; }
        st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === NN) st.ready = true; },
      key: st => 's' + ord[st.k], solve(st) { st.k = NN; st.ready = true; },
      steps: [k5O(MS, ord.filter((_, k) => k !== midK).map(i => k6yS(Vs[i])))], dots: () => [], doneMsg: () => `ถูกต้อง! ${ord.map(i => k6yS(Vs[i])).join(desc ? ' > ' : ' < ')}` }; },

  /* 7305 แพหิมะบนเส้นจำนวน */
  c6yRaft: (_i, _b, _m, r) => { const lv = r.lv || 0, op = lv === 1 ? '−' : '+'; let P = [1, 4, 1, 3, 12];
    for (let t = 0; t < 2000; t++) { const Q2 = k6fPair(24); const [a, b, c, d] = Q2, v = op === '+' ? a / b + c / d : a / b - c / d; if ((lv === 0 && v < 1) || (lv === 1 && v > 0) || (lv === 2 && v > 1 && v < 2)) { P = Q2; break; } }
    const [a, b, c, d, L] = P, A2 = a * L / b, C2 = c * L / d, R = op === '+' ? A2 + C2 : A2 - C2, M = R > L || A2 > L ? 2 : 1, RS = k5S(R, L), raw = `${R}/${L}`, C = k6fCand(L, b, d), two = RS !== raw;
    const S = [k5O(raw, [`${op === '+' ? a + c : Math.abs(a - c) || 1}/${op === '+' ? b + d : Math.abs(b - d) || L}`, `${R + 1}/${L}`, `${R}/${L * 2}`])]; if (two) S.push(k5O(RS, [`${R}/${L}`.replace(/^\d+/, String(R + 1)), k5S(R + L, L), `${Math.floor(R / L) || 1} ${R % L || 1}/${L * 2}`]));
    return { ready: false, init(st) { st.L = 0; },
      ask: st => !st.ready ? `${a}/${b} ${op} ${c}/${d}: เลือกไม้บรรทัดที่แบ่งช่วงละ 1 เป็นส่วนเท่ากัน (ค.ร.น. ของ ${b} และ ${d})` : st.done ? `${a}/${b} ${op} ${c}/${d} = ${RS}` : st.step === 0 ? `แพหยุดที่ตำแหน่งใด (ส่วนเป็น ${L})` : 'ทำเป็นเศษส่วนอย่างต่ำหรือจำนวนคละได้เท่าใด',
      hint: st => !st.ready ? `ค.ร.น. ของ ${b} และ ${d} = ${L}` : st.step === 0 ? `${A2}/${L} ${op} ${C2}/${L} = ${R}/${L}` : `ทำให้อย่างต่ำ: ${R}/${L} = ${RS}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), x0 = 60, x1 = 540, X = v => x0 + v / (M * L) * (x1 - x0), y = 190;
        s += k5Expr(300, 70, `${a}/${b} ${op} ${c}/${d}`, 24);
        s += `<path d="M${x0 - 10} ${y} H${x1 + 10}" stroke="#245A9C" stroke-width="3"/>`; for (let w = 0; w <= M; w++) s += `<path d="M${X(w * L)} ${y - 12} v24" stroke="#245A9C" stroke-width="3"/>` + ad1T(X(w * L), y + 34, w, { s: 18 });
        if (st.L) { for (let q = 1; q < M * L; q++) if (q % L) s += `<path d="M${X(q).toFixed(1)} ${y - 7} v14" stroke="#7FA6CC" stroke-width="1.5"/>`;
          s += `<g class="${J ? 'k5-in' : ''}"><path d="M${x0} ${y - 8} Q${X(A2 / 2).toFixed(1)} ${y - 70} ${X(A2).toFixed(1)} ${y - 8}" fill="none" stroke="#3D7CC9" stroke-width="3" stroke-dasharray="6 4"/>${ad1T(X(A2 / 2).toFixed(1), y - 46, `+${A2}/${L}`, { s: 13, c: '#245A9C' })}`
            + `<path d="M${X(A2).toFixed(1)} ${y + 8} Q${X((A2 + R) / 2).toFixed(1)} ${y + 62} ${X(R).toFixed(1)} ${y + 8}" fill="none" stroke="${op === '+' ? '#1E9C70' : '#E5487A'}" stroke-width="3" stroke-dasharray="6 4"/>${ad1T(X((A2 + R) / 2).toFixed(1), y + 70, `${op}${C2}/${L}`, { s: 13, c: op === '+' ? '#1E9C70' : '#C2185B' })}</g>`;
          s += `<g class="${J ? 'k5-in' : ''}"><path d="M${(X(R) - 22).toFixed(1)} ${y - 14} h44 l-6 10 h-32Z" fill="#C98A4B"/>${k6Yeti(X(R), y - 36, .5)}</g>`; }
        else s += `<path d="M${x0 - 22} ${y - 14} h44 l-6 10 h-32Z" fill="#C98A4B"/>` + k6Yeti(x0, y - 36, .5);
        if (!st.ready) { s += ad1T(300, 262, 'ไม้บรรทัดแบ่งช่วงละ 1 เป็นกี่ส่วน', { s: 13, c: '#5B3FB8', th: 1 }); C.forEach((v, q) => { s += bvlBtn('L' + v, 120 + q * 94, 272, 84, 40, v, '#3D7CC9', 18); }); }
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1), m = k6fChk(v, L, b, d); if (m) return { bad: m }; st.L = v; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'L' + L, solve(st) { st.L = L; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${A2}/${L} ${op} ${C2}/${L} = ${R}/${L}${two ? ' = ' + RS : ''}` }; },

  /* 7306 ร้านเค้กจำนวนคละ */
  c6yCake: (_i, _b, _m, r) => { const lv = r.lv || 0, op = lv === 2 ? '−' : '+'; let P = [1, 4, 1, 3, 12], w1 = 1, w2 = 1;
    for (let t = 0; t < 3000; t++) { const Q2 = k6fPair(24, { hi: 8 }), [a, b, c, d] = Q2, s2 = a / b + c / d; w1 = lv === 2 ? rnd(2, 3) : rnd(1, 3); w2 = lv === 2 ? rnd(1, w1 - 1) : rnd(1, 3);
      if ((lv === 0 && s2 < 1) || (lv === 1 && s2 > 1) || (lv === 2 && a / b < c / d)) { P = Q2; break; } }
    const [a, b, c, d, L] = P, A2 = a * L / b, C2 = c * L / d, RV = k5Op([w1 * b + a, b], op, [w2 * d + c, d]), RS = k6yS(RV), C = k6fCand(L, b, d), nRg = lv === 1, nBw = lv === 2;
    const W = lv === 0 ? `${w1 + w2} ${a + c}/${b + d}` : lv === 1 ? `${w1 + w2} ${A2 + C2 - L}/${L}` : `${w1 - w2} ${C2 - A2}/${L}`;
    return { ready: false, init(st) { st.L = 0; st.rg = false; st.bw = false; },
      ask: st => !st.L ? `${k5M(w1, a, b)} ${op} ${k5M(w2, c, d)}: ตัดชิ้นเค้กให้ขนาดเท่ากัน — เลือกจำนวนชิ้นต่อก้อน (ค.ร.น.)` : nRg && !st.rg ? `ชิ้นรวม ${A2} + ${C2} = ${A2 + C2} ชิ้น เกิน ${L} — แตะ “รวมเป็น 1 ก้อน”` : nBw && !st.bw ? `${A2} ชิ้น ลบ ${C2} ชิ้นไม่พอ — แตะเค้กก้อนเต็มแถวบนเพื่อตัดเป็น ${L} ชิ้น` : st.done ? `${k5M(w1, a, b)} ${op} ${k5M(w2, c, d)} = ${RS}` : `${k5M(w1, a, b)} ${op} ${k5M(w2, c, d)} เท่ากับเท่าใด`,
      hint: st => !st.L ? `ค.ร.น. ของ ${b} และ ${d} = ${L}` : nRg && !st.rg ? `${L} ชิ้นรวมเป็น 1 ก้อน` : nBw && !st.bw ? 'ยืมเค้ก 1 ก้อนมาตัดเป็นชิ้น' : op === '+' ? `ก้อน ${w1} + ${w2}${nRg ? ' + 1' : ''} · ชิ้น ${A2} + ${C2}${nRg ? ` − ${L}` : ''}` : `ก้อน ${w1} − 1 − ${w2} · ชิ้น ${L} + ${A2} − ${C2}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), dd = st.L || 0;
        [[w1, a, b, A2, 110, 'แถวบน', '#F7A1BD'], [w2, c, d, C2, 226, 'แถวล่าง', '#F6C177']].forEach(([w, n, den, N2, y, lab, col], row) => { s += k5Fr(70, y - 4, k5M(w, n, den), 18);
          const wk = row === 0 && st.bw ? w - 1 : w; for (let k = 0; k < wk; k++) s += `<g${row === 0 && nBw && st.L && !st.bw && !st.ready ? ` data-t="w${k}" class="ad1-tap"` : ''}>${k6yPie(140 + k * 60, y, 26, 1, 1, col)}</g>`;
          let x = 140 + wk * 60; if (row === 0 && st.bw) { s += `<g class="${J ? 'k5-pop' : ''}">${k6yPie(x, y, 26, dd, dd, col)}</g>`; x += 60; }
          s += `<g class="${J && dd ? 'k5-in' : ''}">${k6yPie(x, y, 26, dd ? N2 : n, dd || den, col)}</g>` + ad1T(x, y + 46, dd ? `${N2}/${dd}` : `${n}/${den}`, { s: 13, c: '#2B2550' }); });
        s += ad1T(212, 300, !dd ? 'ตัดชิ้นให้เท่ากันก่อน' : nRg ? (st.rg ? `${A2 + C2} ชิ้น = 1 ก้อน กับ ${A2 + C2 - L} ชิ้น` : `ชิ้นรวม ${A2 + C2} ชิ้น (ครบ ${L} = 1 ก้อน)`) : nBw ? (st.bw ? `แถวบนมี ${L + A2} ชิ้นแล้ว ลบ ${C2} ได้` : `${A2} ชิ้น น้อยกว่า ${C2} ชิ้น`) : `ชิ้นรวม ${A2 + C2} ชิ้น`, { s: 13.5, c: '#245A9C', th: 1 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF');
        if (!st.L) s += k5Line(497, 90, 'ชิ้นต่อก้อน', 15, '#5B3FB8') + k6fCandBtns(C, 418, 112);
        else if (nRg && !st.rg) s += k5Line(497, 96, `ครบ ${L} ชิ้น`, 14, '#5B3FB8') + bvlBtn('rg', 418, 120, 158, 56, 'รวมเป็น 1 ก้อน', '#1E9C70', 16);
        else if (nBw && !st.bw) s += k5Line(497, 96, 'ชิ้นไม่พอลบ', 14, '#C2185B') + k5Line(497, 124, 'แตะเค้กก้อนเต็ม', 13) + k5Line(497, 146, 'แถวบน', 13);
        else s += k5Line(497, 100, `ชิ้นละ 1/${L}`, 15, '#1E9C70') + k5Line(497, 136, 'พร้อมคำนวณแล้ว', 13, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; if (id[0] === 'L') { if (st.L) return; const v = +id.slice(1), m = k6fChk(v, L, b, d); if (m) return { bad: m }; st.L = v; k5Mk(st); sfx.pop && sfx.pop(5); if (!nRg && !nBw) st.ready = true; return; }
        if (!st.L) return { bad: 'ตัดชิ้นให้ขนาดเท่ากันก่อน' };
        if (id === 'rg' && nRg) { st.rg = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); return; }
        if (id[0] === 'w' && nBw) { st.bw = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); } },
      key: st => !st.L ? 'L' + L : nRg ? 'rg' : 'w0', solve(st) { st.L = L; st.rg = nRg; st.bw = nBw; st.ready = true; },
      steps: [k5O(RS, [W, k5S(RV[0] + RV[1], RV[1]), k5S(Math.max(1, RV[0] - RV[1]), RV[1])])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k5M(w1, a, b)} ${op} ${k5M(w2, c, d)} = ${RS}` }; },

  /* 7307 ใส่วงเล็บให้ได้คำตอบ */
  c6yBrk: (_i, _b, _m, r) => { const lv = r.lv || 0, n = lv ? 4 : 3; let OPT = null, ti = 0;
    for (let t = 0; t < 4000 && !OPT; t++) { const N = k6yNums(n, lv), o = k6yOps(n, lv); let pl;
      if (n === 3) pl = [['(', N[0], o[0], N[1], ')', o[1], N[2]], [N[0], o[0], '(', N[1], o[1], N[2], ')']];
      else pl = [['(', N[0], o[0], N[1], ')', o[1], N[2], o[2], N[3]], [N[0], o[0], '(', N[1], o[1], N[2], ')', o[2], N[3]], [N[0], o[0], N[1], o[1], '(', N[2], o[2], N[3], ')']];
      if (lv === 2) pl.push(N.flatMap((x, i) => i ? [o[i - 1], x] : [x]));
      const E = pl.map(T => ({ T, e: k6yEv(T) })); if (E.some(x => !x.e) || E.some(x => x.e.v[1] > 24)) continue; let U = E; if (lv === 2) { const none = E[E.length - 1], v0 = k6yS(none.e.v); U = [...E.slice(0, -1).filter(x => k6yS(x.e.v) !== v0), none]; } const vs = U.map(x => k6yS(x.e.v)); if (new Set(vs).size !== vs.length || U.length < (n === 3 ? 2 : 3)) continue; const tg = U[rnd(0, U.length - (lv === 2 ? 2 : 1))]; OPT = shuffle(U); ti = OPT.indexOf(tg); }
    OPT = OPT || [{ T: [[1, 2], '+', [1, 2]], e: { v: [1, 1] } }, { T: [[1, 1]], e: { v: [1, 1] } }];
    const TG = k6yS(OPT[ti].e.v), TT = OPT[ti].T, ib = TT.indexOf('('), ie = TT.indexOf(')'), inner = ib >= 0 ? k6yEv(TT.slice(ib + 1, ie)) : null, IV = inner ? k6yS(inner.v) : TG;
    const S = [k5O(IV, OPT.filter((_, k) => k !== ti).map(x => k6yS(x.e.v)).concat([TG]))];
    return { ready: false, init(st) { st.tr = []; },
      ask: st => !st.ready ? `ใส่วงเล็บตรงไหนจึงได้ผลลัพธ์ ${TG} — แตะประโยคที่ถูก` : st.done ? `${k6yX(TT)} = ${TG}` : 'ค่าในวงเล็บของประโยคนี้เท่ากับเท่าใด',
      hint: st => !st.ready ? 'ลองคำนวณในวงเล็บก่อน แล้ว × ÷ ก่อน + −' : `คำนวณ ${k6yX(TT.slice(ib + 1, ie))}`,
      draw(st) { let s = k6Bg(false) + k6bSign(300, 46, 260, `ต้องได้ = ${TG}`, '#C2185B', 18); const J = k5J(st), hh = OPT.length > 3 ? 52 : 62;
        OPT.forEach((x, q) => { const y = 80 + q * (hh + 6), tried = st.tr.includes(q), ok = st.ready && q === ti; s += `<g${st.ready ? '' : ` data-t="o${q}" class="ad1-tap"`}><rect x="40" y="${y}" width="520" height="${hh}" rx="14" fill="${ok ? '#D9F2E7' : tried ? '#FDEFF3' : '#fff'}" stroke="${ok ? '#1E9C70' : tried ? '#E5487A' : '#9CB4CC'}" stroke-width="2.5"/>${k5Expr(260, y + hh / 2 - 2, k6yX(x.T), n > 3 ? 19 : 22)}${tried || ok ? `<g class="${J ? 'k5-in' : ''}">${ad1T(470, y + hh / 2 + 4, '=', { s: 18, c: ok ? '#1E9C70' : '#C2185B' })}${k5Fr(515, y + hh / 2 - 6, k6yS(x.e.v), 16, ok ? '#1E9C70' : '#C2185B')}</g>` : ''}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const q = +id.slice(1); if (!st.tr.includes(q)) st.tr.push(q); k5Mk(st); if (q !== ti) return { bad: `ประโยคนี้ได้ ${k6yS(OPT[q].e.v)} ไม่ใช่ ${TG}` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'o' + ti, solve(st) { st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${k6yX(TT)} = ${TG}` }; },

  /* 7308 นักสืบลำดับการคำนวณ */
  c6yDetect: (_i, _b, _m, r) => { const lv = r.lv || 0, typ = lv === 0 ? 'o' : lv === 1 ? 'c' : pick(['o', 'c']); let G = null;
    for (let t = 0; t < 5000 && !G; t++) { const N = k6yNums(4, 1), o = k6yOps(4, 1), T = N.flatMap((x, i) => i ? [o[i - 1], x] : [x]), E = k6yEv(T); if (!E || E.v[1] > 24) continue; let F = [T], cur = T, ok = true;
      if (typ === 'o') { if (k6fNext(T) === 1) continue; for (let g = 0; g < 3; g++) { const R = k5Op(cur[0], cur[1], cur[2]); if (!(R[0] > 0) || R[1] > 36 || R[0] > 400) { ok = false; break; } cur = [R, ...cur.slice(3)]; F.push(cur); } }
      else { const ws = rnd(0, 2); for (let g = 0; g < 3; g++) { const i = k6fNext(cur); let R = k5Op(cur[i - 1], cur[i], cur[i + 1]); if (g === ws) R = k5Lo(R[0] + 1, R[1]); if (!(R[0] > 0) || R[1] > 36 || R[0] > 400) { ok = false; break; } cur = [...cur.slice(0, i - 1), R, ...cur.slice(i + 2)]; F.push(cur); } }
      if (!ok || k6yX(F[3]) === k6yX(E.H[3])) continue; const wl = [1, 2, 3].find(k => k6yX(F[k]) !== k6yX(E.H[k])) - 1; G = { T, E, F, wl }; }
    G = G || (() => { const T = [[1, 2], '+', [1, 2], '×', [2, 1], '−', [1, 2]], E = k6yEv(T); return { T, E, F: [T, [[1, 1], '×', [2, 1], '−', [1, 2]], [[2, 1], '−', [1, 2]], [[3, 2]]], wl: 0 }; })();
    const { T, E, F, wl } = G, FS = k6yS(E.v), first = T[k6fNext(T)], S = []; if (typ === 'o') S.push({ ans: first, opts: shuffle(['+', '−', '×', '÷']) }); S.push(k5O(FS, [k6yS(F[3][0]), k6yS(E.H[2].length === 3 ? E.H[2][0] : E.v), k5S(E.v[0] + 1, E.v[1])]));
    return { ready: false, init(st) { st.f = false; },
      ask: st => !st.ready ? 'เพื่อนคำนวณมา 3 บรรทัด — แตะบรรทัดแรกที่ผิด' : st.done ? `${k6yX(T)} = ${FS}` : typ === 'o' && st.step === 0 ? 'ประโยคนี้ต้องคำนวณเครื่องหมายใดก่อน' : 'คำตอบที่ถูกต้องคือเท่าใด',
      hint: st => !st.ready ? 'ตรวจทีละบรรทัด: × ÷ ก่อน + − แล้วคิดเลขให้ถูก' : typ === 'o' && st.step === 0 ? 'ไม่มีวงเล็บ ทำ × ÷ ก่อน + −' : E.H.slice(1).map(k6yX).join(' → '),
      draw(st) { let s = k6Bg(false) + k5Card(30, 26, 540, 296, '#C9B4F2', '#fff'); const J = k5J(st);
        s += k5Expr(290, 64, k6yX(T), 22) + `<g transform="translate(530 64)"><circle r="16" fill="#fff" stroke="#245A9C" stroke-width="4"/><path d="M11 11 L22 22" stroke="#245A9C" stroke-width="6" stroke-linecap="round"/></g>`;
        [1, 2, 3].forEach(k => { const y = 104 + (k - 1) * 66, bad = st.ready && k - 1 === wl; s += `<g${st.ready ? '' : ` data-t="l${k - 1}" class="ad1-tap"`}><rect x="50" y="${y}" width="500" height="54" rx="12" fill="${bad ? '#FDEFF3' : '#F6FAFF'}" stroke="${bad ? '#E5487A' : '#C7D6E6'}" stroke-width="2"/>${ad1T(78, y + 34, '=', { s: 22, c: '#7890AC' })}${k5Expr(300, y + 25, k6yX(F[k]), 20, bad ? '#C2185B' : '#2B2550')}${bad ? ad1T(530, y + 34, '✗', { s: 22, c: '#E5487A' }) : st.ready && k - 1 < wl ? ad1T(530, y + 34, '✓', { s: 20, c: '#1E9C70' }) : ''}</g>`; });
        if (st.ready) s += `<g class="${J ? 'k5-in' : ''}">${ad1T(64, 314, 'ที่ถูก:', { s: 13, c: '#1E9C70', a: 'start', th: 1 })}${k5Expr(320, 304, k6yX(E.H[wl + 1]), 16, '#1E9C70')}</g>`;
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (k !== wl) return { bad: k < wl ? 'บรรทัดนี้ถูกแล้ว' : 'มีบรรทัดที่ผิดอยู่ก่อนหน้านี้' }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: () => 'l' + wl, solve(st) { st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${E.H.slice(1).map(k6yX).join(' → ')}` }; },

  /* 7309 แข่งเลื่อน มีวงเล็บกับไม่มีวงเล็บ */
  c6yRace: (_i, _b, _m, r) => { const lv = r.lv || 0, n = lv ? 4 : 3; let G = null;
    for (let t = 0; t < 4000 && !G; t++) { const N = k6yNums(n, lv), o = k6yOps(n, lv), T1 = N.flatMap((x, i) => i ? [o[i - 1], x] : [x]); const at = rnd(0, n - 2), T2 = []; N.forEach((x, i) => { if (i) T2.push(o[i - 1]); if (i === at) T2.push('('); T2.push(x); if (i === at + 1) T2.push(')'); });
      const E1 = k6yEv(T1), E2 = k6yEv(T2); if (!E1 || !E2 || E1.v[1] > 24 || E2.v[1] > 24 || E1.v[0] * E2.v[1] === E2.v[0] * E1.v[1]) continue; G = { T1, T2, E1, E2 }; }
    G = G || { T1: [[1, 2], '+', [1, 2], '×', [2, 1]], T2: ['(', [1, 2], '+', [1, 2], ')', '×', [2, 1]], E1: { v: [3, 2] }, E2: { v: [2, 1] } };
    const { T1, T2, E1, E2 } = G, v1 = E1.v[0] / E1.v[1], v2 = E2.v[0] / E2.v[1], sg = v1 > v2 ? '>' : '<', S1 = k6yS(E1.v), S2 = k6yS(E2.v), MX = Math.max(v1, v2) * 1.15;
    return { ready: true,
      ask: st => st.done ? `เลื่อนฟ้า ${S1} ${sg} เลื่อนส้ม ${S2}` : st.step === 0 ? `เลื่อนฟ้า: ${k6yX(T1)} มีค่าเท่าใด` : st.step === 1 ? `เลื่อนส้ม: ${k6yX(T2)} มีค่าเท่าใด` : `${S1} กับ ${S2} — เลื่อนฟ้ากับเลื่อนส้ม แตะเครื่องหมาย`,
      hint: st => st.step === 0 ? 'ไม่มีวงเล็บ: × ÷ ก่อน + −' : st.step === 1 ? 'มีวงเล็บ: ทำในวงเล็บก่อน' : `เทียบ ${S1} กับ ${S2}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), x0 = 70, x1 = 530, X = v => x0 + v / MX * (x1 - x0);
        [[T1, v1, 116, '#3D7CC9', '#A8CAEB', 0], [T2, v2, 228, '#E07B39', '#FFD6B0', 1]].forEach(([T, v, y, c, f, k]) => { const gone = st.step > k || st.done; s += k5Expr(300, y - 56, k6yX(T), 20, c) + `<path d="M${x0} ${y + 18} H${x1}" stroke="#BFD8EE" stroke-width="10" stroke-linecap="round"/>`;
          const x = gone ? X(v) : x0; s += `<g class="${gone && J && st.step === k + 1 ? 'k5-in' : ''}"><path d="M${(x - 26).toFixed(1)} ${y + 6} h46 q10 0 10 -10" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><rect x="${(x - 22).toFixed(1)}" y="${y - 10}" width="38" height="14" rx="5" fill="${f}" stroke="${c}" stroke-width="2"/>${k6Yeti(x - 4, y - 28, .5)}</g>` + (gone ? k5Fr(Math.min(x1 - 10, x + 40), y - 14, k ? S2 : S1, 15, c) : ''); });
        s += `<path d="M${x0} 92 V262" stroke="#7890AC" stroke-width="2" stroke-dasharray="4 3"/>` + ad1T(x0, 282, '0', { s: 13, c: '#7890AC' });
        if (st.done) s += ad1T(300, 304, `${sg === '>' ? 'เลื่อนฟ้า' : 'เลื่อนส้ม'}ไปได้ไกลกว่า!`, { s: 15, c: '#1E9C70', th: 1 });
        return s; },
      onStep(st) { k5Mk(st); },
      steps: [k5O(S1, [S2, k5S(E1.v[0] + 1, E1.v[1]), k5S(E1.v[0] + E1.v[1], E1.v[1])]), k5O(S2, [S1, k5S(E2.v[0] + 1, E2.v[1]), k5S(E2.v[0] + E2.v[1], E2.v[1])]), { ans: sg, opts: ['>', '<', '='] }], dots: () => [], doneMsg: () => `ถูกต้อง! ${S1} ${sg} ${S2} — วงเล็บเปลี่ยนลำดับ ผลลัพธ์จึงต่างกัน` }; },

  /* 7310 ร้านเสบียง โจทย์ 2 ขั้นตอน */
  c6yBag: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(); let G = null;
    for (let t = 0; t < 3000 && !G; t++) { const typ = lv === 0 ? pick([1, 2]) : lv === 1 ? 3 : pick([4, 1, 3]);
      const Q = (([k, rr, d]) => [k * d + rr, d])(k5Mix(2, 4, 4)), x = k6yNum(pick(['f', 'm'])), y = k6fFr(2, 4), k = rnd(2, 5);
      let o, A, B, story, ic, why;
      if (typ === 1) { o = ['−', '+']; A = x; B = y; story = `${nm}มีแป้ง ${k6yS(Q)} กิโลกรัม ใช้ทำขนม ${k6yS(x)} กิโลกรัม แล้วซื้อมาเพิ่ม ${k6yS(y)} กิโลกรัม ตอนนี้มีแป้งกี่กิโลกรัม`; ic = 'sack'; why = ['ใช้ไป = ลบ', 'ซื้อเพิ่ม = บวก']; }
      else if (typ === 2) { o = ['+', '−']; A = x; B = y; story = `ถังมีน้ำ ${k6yS(Q)} ลิตร เติมน้ำอีก ${k6yS(x)} ลิตร แล้วใช้ไป ${k6yS(y)} ลิตร เหลือน้ำกี่ลิตร`; ic = 'tank'; why = ['เติม = บวก', 'ใช้ไป = ลบ']; }
      else if (typ === 3) { const q = k6fFr(2, 4); o = ['×', '−']; A = [k, 1]; B = x; story = `${nm}ซื้อน้ำผลไม้ ${k} ขวด ขวดละ ${k6yS(q)} ลิตร ดื่มไป ${k6yS(x)} ลิตร เหลือกี่ลิตร`; ic = 'bottle'; why = [`ขวดละ … ${k} ขวด = คูณ`, 'ดื่มไป = ลบ']; Q[0] = q[0]; Q[1] = q[1]; }
      else { o = ['−', '÷']; A = x; B = [k, 1]; story = `เชือกยาว ${k6yS(Q)} เมตร ตัดไปใช้ ${k6yS(x)} เมตร ที่เหลือแบ่งให้ ${k} คนเท่า ๆ กัน ได้คนละกี่เมตร`; ic = 'rope'; why = ['ตัดไปใช้ = ลบ', `แบ่งให้ ${k} คนเท่า ๆ กัน = หาร`]; }
      const R1 = k5Op(Q, o[0], A); if (!(R1[0] > 0) || R1[1] > 24) continue; const R2 = k5Op(R1, o[1], B); if (!(R2[0] > 0) || R2[1] > 36) continue; if (k5L(Q[1], A[1]) > 12 && lv === 0) continue;
      G = { typ, Q, A, B, o, R1, R2, story, ic, why, k }; }
    G = G || { typ: 1, Q: [5, 2], A: [1, 2], B: [1, 4], o: ['−', '+'], R1: [2, 1], R2: [9, 4], story: 'มีแป้ง 2 1/2 กิโลกรัม ใช้ 1/2 กิโลกรัม ซื้อเพิ่ม 1/4 กิโลกรัม เหลือกี่กิโลกรัม', ic: 'sack', why: ['ใช้ไป = ลบ', 'ซื้อเพิ่ม = บวก'] };
    const { Q, A, B, o, R1, R2, story, ic, why } = G, RS1 = k6yS(R1), RS2 = k6yS(R2), OPS = ['+', '−', '×', '÷'];
    const icon = { sack: `<path d="M70 150 q-14 70 24 76 h52 q38 -6 24 -76 q-10 -12 -50 -12 q-40 0 -50 12z" fill="#F2D9B3" stroke="#A8743A" stroke-width="2.5"/>${ad1T(120, 200, 'แป้ง', { s: 15, c: '#7A4E1E', th: 1 })}`, tank: `<rect x="76" y="140" width="88" height="92" rx="10" fill="#EAF3FB" stroke="#245A9C" stroke-width="2.5"/><rect x="80" y="182" width="80" height="46" rx="6" fill="#5B9BE0"/>`, bottle: [0, 1, 2].map(q => `<path d="M${74 + q * 32} 232 v-62 l8 -12 v-10 h10 v10 l8 12 v62z" fill="#FFD6B0" stroke="#B85A1E" stroke-width="2"/>`).join(''), rope: `<path d="M60 200 q40 -50 80 0 t80 0" fill="none" stroke="#C98A4B" stroke-width="7" stroke-linecap="round"/>` }[ic];
    return { ready: false, init(st) { st.o = []; },
      ask: st => !st.ready ? `${story} — แตะเครื่องหมายของขั้นที่ ${st.o.length + 1}` : st.done ? `ตอบ ${RS2}` : st.step === 0 ? `ขั้นที่ 1: ${k6yS(Q)} ${o[0]} ${k6yS(A)} = ?` : `ขั้นที่ 2: ${RS1} ${o[1]} ${k6yS(B)} = ?`,
      hint: st => !st.ready ? why[st.o.length] : st.step === 0 ? `${k6yS(Q)} ${o[0]} ${k6yS(A)}` : `${RS1} ${o[1]} ${k6yS(B)}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 26, 540, 296, '#C9B4F2', '#fff') + icon; const J = k5J(st), ws = story.split(' '), lines = ['']; ws.forEach(w => { if ((lines[lines.length - 1] + ' ' + w).length > 40) lines.push(w); else lines[lines.length - 1] += (lines[lines.length - 1] ? ' ' : '') + w; });
        lines.slice(0, 4).forEach((t, k) => { s += k5Line(390, 56 + k * 22, t, 13, '#2B2550'); });
        const slot = (y, a, k, b, res) => { const g = st.o[k]; s += `<rect x="226" y="${y - 22}" width="324" height="40" rx="10" fill="#F6FAFF" stroke="#C7D6E6" stroke-width="1.5"/>` + ad1T(240, y + 4, `ขั้น ${k + 1}`, { s: 12, c: '#7890AC', a: 'start', th: 1 }) + k5Expr(420, y - 4, `${a} ${g || '?'} ${b}`, 17, g ? '#1E9C70' : '#2B2550') + (res ? ad1T(536, y + 4, `= ${res}`, { s: 13, c: '#1E9C70', a: 'end' }) : ''); if (!g && st.o.length === k) s += `<rect class="k5-glow" x="226" y="${y - 22}" width="324" height="40" rx="10" fill="none" stroke="#E5A92E" stroke-width="2.5"/>`; };
        slot(162, k6yS(Q), 0, k6yS(A), st.step > 0 || st.done ? RS1 : ''); slot(212, st.step > 0 || st.done ? RS1 : '□', 1, k6yS(B), st.done ? RS2 : '');
        if (!st.ready) OPS.forEach((g, q) => { s += bvlBtn('o' + q, 226 + q * 82, 252, 74, 52, g, '#3D7CC9', 28); }); else s += ad1T(388, 284, 'เลือกเครื่องหมายครบแล้ว คำนวณทีละขั้น', { s: 13, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const g = OPS[+id.slice(1)], k = st.o.length; if (g !== o[k]) return { bad: `ขั้นที่ ${k + 1}: ${why[k]}` }; st.o.push(g); k5Mk(st); sfx.pop && sfx.pop(k + 5); if (st.o.length === 2) st.ready = true; },
      key: st => 'o' + OPS.indexOf(o[st.o.length]), solve(st) { st.o = [...o]; st.ready = true; },
      steps: [k5O(RS1, [k6yS(k5Op(Q, o[0] === '+' ? '−' : '+', A)), k5S(R1[0] + 1, R1[1]), k5S(R1[0] + R1[1], R1[1])]), k5O(RS2, [k6yS(k5Op(Q, o[1], B)), k5S(R2[0] + 1, R2[1]), RS1])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k6yS(Q)} ${o[0]} ${k6yS(A)} = ${RS1} แล้ว ${RS1} ${o[1]} ${k6yS(B)} = ${RS2}` }; },

  /* 7311 แบ่งพิซซ่า 3 ขั้นตอน */
  c6yPizza: (_i, _b, _m, r) => { const lv = r.lv || 0, N = lv === 0 ? 12 : 24, np = lv === 0 ? 2 : 3, FR = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 6], [5, 6], [3, 8], [1, 8]]; let F = null, cnt = [];
    for (let t = 0; t < 4000 && !F; t++) { const f = range(1, np).map(() => pick(FR)); let rem = N; const c = []; let ok = true; f.forEach((x, i) => { const base = i ? rem : N, v = base * x[0] / x[1]; if (!Number.isInteger(v) || v < 1 || v >= rem) ok = false; c.push(v); rem -= v; }); if (ok && rem > 0) { F = f; cnt = c; } }
    F = F || [[1, 4], [1, 3]]; if (!cnt.length) cnt = [3, 3]; const left = N - cnt.reduce((x, y) => x + y, 0), LF = k5S(left, N), COL = ['#E5487A', '#3D7CC9', '#1E9C70'];
    const S = cnt.map((c, i) => k6bO(c, [i && Number.isInteger(N * F[i][0] / F[i][1]) && N * F[i][0] / F[i][1] !== c ? N * F[i][0] / F[i][1] : c + 2, c * 2, Math.max(1, N - c)])); S.push(lv === 2 ? k5O(LF, [k5S(left + 1, N), `${left}/${N - 1}`, k5S(N - left, N)]) : k6bO(left, [left + 1, left + cnt[np - 1], Math.max(1, left - 1)]));
    return { ready: true,
      ask: st => st.done ? `เหลือ ${left} ชิ้น = ${LF} ของถาด` : st.step < np ? `${k6yNames[st.step]}กินพิซซ่า ${F[st.step][0]}/${F[st.step][1]} ${st.step ? 'ของที่เหลือ' : 'ของถาด'} — ได้กี่ชิ้น` : lv === 2 ? 'พิซซ่าที่เหลือคิดเป็นเศษส่วนเท่าใดของถาด' : 'เหลือพิซซ่ากี่ชิ้น',
      hint: st => { const k = st.step; if (k >= np) return lv === 2 ? `เหลือ ${left} ชิ้น จาก ${N} ชิ้น` : `${N} − ${cnt.join(' − ')}`; const base = k ? N - cnt.slice(0, k).reduce((x, y) => x + y, 0) : N; return `${F[k][0]}/${F[k][1]} × ${base}`; },
      draw(st) { let s = k6Bg(false); const J = k5J(st), cx = 168, cy = 186, R = 124, own = []; let q = 0; cnt.forEach((c, i) => { for (let k = 0; k < c; k++) own[q++] = i; });
        s += `<circle cx="${cx}" cy="${cy}" r="${R + 10}" fill="#E0C49A" stroke="#A8743A" stroke-width="3"/>`;
        for (let k = 0; k < N; k++) { const a0 = -Math.PI / 2 + k * 2 * Math.PI / N, a1 = a0 + 2 * Math.PI / N, P = a => `${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`, o2 = own[k], on = o2 != null && (st.step > o2 || st.done); s += `<path class="${on && J && st.step === o2 + 1 ? 'k5-pop' : ''}" d="M${cx} ${cy} L${P(a0)} A${R} ${R} 0 0 1 ${P(a1)}Z" fill="${on ? COL[o2] : '#FFD27A'}" stroke="#C98A4B" stroke-width="1.5"/>`; if (!on && k % 3 === 0) s += `<circle cx="${(cx + R * .6 * Math.cos((a0 + a1) / 2)).toFixed(1)}" cy="${(cy + R * .6 * Math.sin((a0 + a1) / 2)).toFixed(1)}" r="4" fill="#C0392B"/>`; }
        s += k5Card(318, 40, 252, 274, '#C9B4F2', '#FBF8FF') + k5Line(444, 66, `พิซซ่า 1 ถาด ${N} ชิ้น`, 14, '#5B3FB8');
        F.forEach((f, i) => { const y = 102 + i * 50, gone = st.step > i || st.done; s += `<rect x="332" y="${y - 18}" width="18" height="18" rx="4" fill="${COL[i]}"/>` + ad1T(358, y - 4, `${k6yNames[i]}: ${f[0]}/${f[1]} ${i ? 'ของที่เหลือ' : 'ของถาด'}`, { s: 13, c: '#2B2550', a: 'start', th: 1 }) + (gone ? ad1T(358, y + 16, `ได้ ${cnt[i]} ชิ้น`, { s: 13, c: COL[i], a: 'start', th: 1 }) : ''); });
        s += ad1T(444, 290, st.done || st.step > np - 1 ? `เหลือ ${left} ชิ้น` : 'แต่ละคนกินจากส่วนที่เหลือ', { s: 13, c: '#245A9C', th: 1 });
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${cnt.map((c, i) => `${k6yNames[i]} ${c}`).join(' · ')} ชิ้น เหลือ ${left} ชิ้น = ${LF} ของถาด` }; },

  /* 7312 หิมะบังวิธีทำ */
  c6yFill: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(); let G = null;
    for (let t = 0; t < 3000 && !G; t++) { const f1 = pick([[1, 4], [1, 3], [2, 5], [3, 8], [1, 6], [2, 3], [3, 4]]), f2 = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 5], [2, 7]]), T = rnd(2, [10, 25, 40][lv]) * f1[1] * f2[1];
      const x1 = T * f1[0] / f1[1], r1 = T - x1, x2 = r1 * f2[0] / f2[1], r2 = r1 - x2; if (!Number.isInteger(x2) || r2 < 1 || T > [240, 600, 960][lv] || T < 24) continue; G = { f1, f2, T, x1, r1, x2, r2 }; }
    G = G || { f1: [1, 4], f2: [1, 3], T: 120, x1: 30, r1: 90, x2: 30, r2: 60 };
    const { f1, f2, T, x1, r1, x2, r2 } = G, tp = pick([['มีเงิน', 'บาท', 'ซื้อหนังสือ', 'ซื้อขนม'], ['มีเชือกยาว', 'เมตร', 'ตัดไปผูกเต็นท์', 'ตัดไปทำราว'], ['มีมะม่วง', 'ผล', 'ขายไป', 'แจกเพื่อนบ้าน']]), [hv, u, w1, w2] = tp;
    const STORY = `${nm}${hv} ${T} ${u} ${w1} ${f1[0]}/${f1[1]} ของทั้งหมด แล้ว${w2} ${f2[0]}/${f2[1]} ของที่เหลือ เหลือกี่${u}`;
    const LN = [[`${w1} ${f1[0]}/${f1[1]} × ${T} = `, 'x1', ` ${u}`], ['เหลือ ', T, ' − ', 'x1', ' = ', 'r1', ` ${u}`], [`${w2} ${f2[0]}/${f2[1]} × `, 'r1', ' = ', 'x2', ` ${u}`], ['เหลือ ', 'r1', ' − ', 'x2', ' = ', 'r2', ` ${u}`]], VAL = { x1, r1, x2, r2 };
    const BL = lv === 0 ? ['x1', 'x2', 'r2'] : ['x1', 'r1', 'x2', 'r2'], WR = { x1: [T / f1[1], T - x1 === x1 ? x1 + 5 : T - x1, x1 + f1[1]], r1: [x1, r1 - 10 > 0 ? r1 - 10 : r1 + 20, r1 + 10], x2: [T * f2[0] / f2[1] === x2 ? x2 + 2 : T * f2[0] / f2[1], r1 / f2[1] === x2 ? x2 + 3 : r1 / f2[1], x2 + 10], r2: [x2, r2 + 10, T - x2 === r2 || T - x2 > 999 ? r2 + 4 : T - x2] };
    const S = BL.map(k => k6bO(VAL[k], WR[k]));
    return { ready: true,
      ask: st => st.done ? `ตอบ เหลือ ${r2} ${u}` : `เติมช่องหิมะที่ ${st.step + 1} (กรอบเหลือง) ในวิธีทำ`,
      hint: st => { const k = BL[st.step]; return k === 'x1' ? `${f1[0]}/${f1[1]} × ${T}` : k === 'r1' ? `${T} − ${x1}` : k === 'x2' ? `${f2[0]}/${f2[1]} × ${r1}` : `${r1} − ${x2}`; },
      draw(st) { let s = k6Bg(false) + k5Card(30, 22, 540, 70, '#C9B4F2', '#FBF8FF'); const J = k5J(st), ws = STORY.split(' '), lines = ['']; ws.forEach(w => { if ((lines[lines.length - 1] + ' ' + w).length > 62) lines.push(w); else lines[lines.length - 1] += (lines[lines.length - 1] ? ' ' : '') + w; });
        lines.slice(0, 2).forEach((t, k) => { s += k5Line(300, 48 + k * 24, t, 13.5, '#2B2550'); });
        s += k5Card(30, 102, 540, 220, '#C9B4F2', '#fff') + ad1T(52, 128, 'วิธีทำ', { s: 15, c: '#5B3FB8', a: 'start', th: 1 });
        const cur = st.done ? null : BL[st.step], shown = k => !BL.includes(k) || st.done || BL.indexOf(k) < st.step;
        LN.forEach((L, i) => { const y = 160 + i * 38, txt = L.map(p => VAL[p] != null ? (shown(p) ? String(VAL[p]) : p === cur ? '[ ? ]' : '[ ❄ ]') : String(p)).join(''), hit = L.includes(cur); if (hit) s += `<rect class="k5-glow" x="44" y="${y - 24}" width="512" height="34" rx="10" fill="#FFF6D6" stroke="#E5A92E" stroke-width="2"/>`; s += k5Line(300, y, txt, 16, hit ? '#7A5A08' : '#2B2550'); });
        s += k5Line(300, 312, `ตอบ เหลือ ${shown('r2') ? r2 : '…'} ${u}`, 15, st.done ? '#1E9C70' : '#7890AC');
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! เหลือ ${r2} ${u}` }; }
});
k6Wrap(K6Y_KINDS);
k6xPair([[731, 'c6yMul', 'แว่นขยายเศษส่วน'], [732, 'c6yTank', 'ถังน้ำจำนวนคละ'], [733, 'c6yBreak', 'ทุบก้อนน้ำแข็ง'], [734, 'c6yStone', 'เยติกระโดดหิน'], [735, 'c6yRaft', 'แพหิมะ'], [736, 'c6yCake', 'ร้านเค้กจำนวนคละ'], [737, 'c6yBrk', 'ใส่วงเล็บ'], [738, 'c6yDetect', 'นักสืบลำดับ'], [739, 'c6yRace', 'แข่งเลื่อน'], [740, 'c6yBag', 'ร้านเสบียง'], [741, 'c6yPizza', 'แบ่งพิซซ่า'], [742, 'c6yFill', 'หิมะบังวิธีทำ']], LESSONS_P6C2);
