/* =========================================================
   v431 เกมภาพใหม่ ป.6 บทที่ 9 รูปเรขาคณิตสามมิติ (ด่าน 861–868) · คำนำหน้า k6n · ชนิดเกม c6n*
   แบบฝึกหัดเสริมท้ายด่านแบบ ป.1: บทนี้ไม่มีเกมเชาวน์เดิม → เกมใหม่ชุดเดียว 4 รอบ ระดับ 0 1 1 2 (k6tAttach ของ p6et.js)
   861 c6nSort   ชั้นวางรูปทรง: แตะทุกปริซึม / พีระมิด (ทรงกระบอก กรวยหลอก) → นับหน้า สัน
   862 c6nRound  ทรงกระบอก กรวย ทรงกลม: แตะป้ายชี้ส่วน (ฐาน ยอด พื้นผิวโค้ง) / หารูปที่ไม่มีฐาน
   863 c6nNet    เลือกรูปคลี่ของปริซึม/พีระมิด (รูปคลี่หลอก: จำนวนหน้าข้างผิด ฐานผิดรูป)
   864 c6nCube   รูปคลี่ลูกบาศก์ 6 ช่อง: แตะทุกรูปที่พับได้ (พับจริงด้วย k6nFold) → หน้าตรงข้ามกับ ★
   865 c6nSplit  แตะเส้นแบ่งรูปขั้นบันไดเป็นทรงสี่เหลี่ยมมุมฉาก 2 ก้อน → ปริมาตรส่วน → รวม
   866 c6nTank   ตู้ปลา: แตะขนาด “ด้านใน” (ไม่ใช่ด้านนอก) → ความจุ ลบ.ซม. → ลิตร / น้ำที่มีอยู่ / จำนวนแก้ว
   867 c6nLayer  วางลูกบาศก์ทีละชั้นให้เต็มกล่อง → ชั้นละกี่ลูก → ปริมาตร (ยาก: ย้อนหาความสูง)
   868 c6nPour   เทน้ำทีละเหยือกจนเต็มตู้ → ความจุเป็นลิตร → กี่เหยือก / น้ำที่เหลือ / กี่นาที
   ไฟล์นี้อยู่หลัง p6eo.js · ใช้ k5v* (กล่องไอโซเมตริกของ p5qv.js) และ k6t* (p6et.js)
   ========================================================= */
const K6N_KINDS = ['c6nSort', 'c6nRound', 'c6nNet', 'c6nCube', 'c6nSplit', 'c6nTank', 'c6nLayer', 'c6nPour'];
K6N_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));

/* ---------- ตัวช่วย ---------- */
const K6N_PG = { 3: 'สามเหลี่ยม', 4: 'สี่เหลี่ยม', 5: 'ห้าเหลี่ยม', 6: 'หกเหลี่ยม' };
const k6nName = s => s.k === 'pr' ? `ปริซึม${K6N_PG[s.n]}` : s.k === 'py' ? `พีระมิดฐาน${K6N_PG[s.n]}` : s.k === 'cy' ? 'ทรงกระบอก' : s.k === 'co' ? 'กรวย' : 'ทรงกลม';
/* ทรงตันแบบเฉียง: ฐาน n เหลี่ยมด้านเท่าในระนาบพื้น (บีบความลึก .38) */
const k6nSolid = (s, cx, cy, R, H, col = '#DCEBFA', st = '#245A9C') => { const E = .38, b = a => [cx + R * Math.cos(a), cy + R * E * Math.sin(a)], P = (p, h) => [p[0], p[1] - h], pt = A => A.map(p => k6tF(p[0]) + ' ' + k6tF(p[1])).join(' L'), sh = f => k5vSh(col, f);
  if (s.k === 'cy' || s.k === 'co') { let o = `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${k6tF(R * E)}" fill="${sh(-.1)}" stroke="${st}" stroke-width="2"/>`;
    if (s.k === 'cy') o += `<path d="M${cx - R} ${cy} L${cx - R} ${cy - H} L${cx + R} ${cy - H} L${cx + R} ${cy} A${R} ${k6tF(R * E)} 0 0 1 ${cx - R} ${cy}Z" fill="${col}" stroke="${st}" stroke-width="2"/><ellipse cx="${cx}" cy="${cy - H}" rx="${R}" ry="${k6tF(R * E)}" fill="${sh(.35)}" stroke="${st}" stroke-width="2"/>`;
    else o += `<path d="M${cx - R} ${cy} L${cx} ${cy - H} L${cx + R} ${cy} A${R} ${k6tF(R * E)} 0 0 1 ${cx - R} ${cy}Z" fill="${col}" stroke="${st}" stroke-width="2"/>`; return o; }
  if (s.k === 'sp') return `<circle cx="${cx}" cy="${cy - R}" r="${R}" fill="${col}" stroke="${st}" stroke-width="2"/><ellipse cx="${cx}" cy="${cy - R}" rx="${R}" ry="${k6tF(R * .3)}" fill="none" stroke="${st}" stroke-width="1.2" stroke-dasharray="4 3"/><ellipse cx="${cx - R * .35}" cy="${cy - R * 1.4}" rx="${R * .22}" ry="${R * .14}" fill="#fff" opacity=".6"/>`;
  const n = s.n, a0 = Math.PI / 2 + Math.PI / n + .25, B = range(0, n - 1).map(i => b(a0 + i * 2 * Math.PI / n)); let o = `<path d="M${pt(B)}Z" fill="${sh(-.15)}" stroke="${st}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
  const SF = range(0, n - 1).map(i => { const p = B[i], q = B[(i + 1) % n]; return { z: (p[1] + q[1]) / 2, d: s.k === 'pr' ? [p, q, P(q, H), P(p, H)] : [p, q, [cx, cy - H]], f: (q[0] - p[0]) }; }).sort((u, v) => u.z - v.z);
  SF.forEach(f => { o += `<path d="M${pt(f.d)}Z" fill="${f.f < 0 ? sh(-.05) : sh(-.2)}" fill-opacity="${f.z > cy ? 1 : .35}" stroke="${st}" stroke-width="${f.z > cy ? 2 : 1.2}"${f.z > cy ? '' : ' stroke-dasharray="4 3"'}/>`; });
  if (s.k === 'pr') o += `<path d="M${pt(B.map(p => P(p, H)))}Z" fill="${sh(.35)}" stroke="${st}" stroke-width="2"/>`; return o; };
const k6nStat = s => s.k === 'pr' ? { f: s.n + 2, e: 3 * s.n, v: 2 * s.n } : { f: s.n + 1, e: 2 * s.n, v: s.n + 1 };
/* พับรูปคลี่ลูกบาศก์: ช่อง [x, y] → ทิศหน้าตั้งฉาก N (null ถ้าพับไม่ได้) */
const k6nFold = C => { const key = c => c.join(), at = new Map(C.map((c, i) => [key(c), i])), F = new Array(C.length).fill(null), neg = v => v.map(x => -x || 0);
  F[0] = { U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, -1] }; const Q = [0];
  while (Q.length) { const i = Q.shift(), f = F[i], [x, y] = C[i]; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const j = at.get(key([x + dx, y + dy])); if (j == null || F[j]) return;
    F[j] = dx === 1 ? { N: f.U, U: neg(f.N), V: f.V } : dx === -1 ? { N: neg(f.U), U: f.N, V: f.V } : dy === 1 ? { N: f.V, V: neg(f.N), U: f.U } : { N: neg(f.V), V: f.N, U: f.U }; Q.push(j); }); }
  const N = F.map(f => f && f.N.join()); return new Set(N).size === 6 && N.every(Boolean) ? F.map(f => f.N) : null; };
const k6nPoly6 = () => { for (let t = 0; t < 200; t++) { const C = [[0, 0]]; while (C.length < 6) { const [x, y] = pick(C), d = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), c = [x + d[0], y + d[1]]; if (!C.some(q => q[0] === c[0] && q[1] === c[1])) C.push(c); }
  const mx = Math.min(...C.map(c => c[0])), my = Math.min(...C.map(c => c[1])), D = C.map(c => [c[0] - mx, c[1] - my]); if (Math.max(...D.map(c => c[0])) <= 4 && Math.max(...D.map(c => c[1])) <= 3) return D; } return [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [1, -1]].map(c => [c[0], c[1] + 1]); };
const K6N_GOOD = [[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]], [[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]]];
const K6N_BAD = [[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [1, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [1, 2], [2, 2]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1]]];
const k6nFitO = (L, W, H, b) => k5vFit(L, W, H, b);
const k6nLab = (o, a, b, t, dx, dy, c) => k5vLab(o, a, b, t, dx, dy, c);

Object.assign(AD1_GAMES, {
  /* 861 ชั้นวางรูปทรง: แตะปริซึม / พีระมิด */
  c6nSort: (_i, _b, _m, r) => { const lv = r.lv || 0, want = lv === 1 ? 'py' : 'pr', other = want === 'pr' ? 'py' : 'pr', nOk = rnd(2, 3);
    const T = shuffle([...range(1, nOk).map(() => ({ k: want, n: pick([3, 4, 5, 6]) })), ...shuffle([{ k: other, n: pick([3, 4, 5]) }, { k: pick(['cy', 'co']) }, { k: other, n: pick([4, 6]) }]).slice(0, 4 - nOk)]), ti = T.findIndex(t => t.k === want), tg = T[ti], ST = k6nStat(tg);
    const ask2 = lv === 0 ? ['หน้าทั้งหมดกี่หน้า', ST.f, [tg.n, tg.n + 1, ST.e]] : lv === 1 ? ['หน้าทั้งหมดกี่หน้า', ST.f, [tg.n, tg.n + 2, ST.v + 1]] : ['สันทั้งหมดกี่สัน', ST.e, [2 * tg.n, ST.v, ST.f]];
    const WN = { pr: 'ปริซึม', py: 'พีระมิด' }, WHY = t => t.k === 'cy' || t.k === 'co' ? `${k6nName(t)}มีพื้นผิวโค้ง ไม่ใช่${WN[want]}` : want === 'pr' ? `${k6nName(t)} มียอดแหลม 1 จุด — ปริซึมต้องมีฐาน 2 ฐานที่เท่ากันและขนานกัน` : `${k6nName(t)} มีฐาน 2 ฐาน — พีระมิดมีฐาน 1 ฐานและยอดแหลม`;
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `${k6nName(tg)}: ${ST.f} หน้า ${ST.e} สัน ${ST.v} จุดยอด` : !st.ready ? `แตะทุกรูปที่เป็น${WN[want]}` : `รูป ★ (${k6nName(tg)}) มี${ask2[0]}`,
      hint: st => !st.ready ? (want === 'pr' ? 'ปริซึม: ฐาน 2 ฐานเท่ากันและขนานกัน หน้าข้างเป็นรูปสี่เหลี่ยม' : 'พีระมิด: ฐาน 1 ฐาน หน้าข้างเป็นรูปสามเหลี่ยมมาพบกันที่ยอด') : tg.k === 'pr' ? (lv === 2 ? `สันฐานบน ${tg.n} + ฐานล่าง ${tg.n} + สันข้าง ${tg.n}` : `หน้าข้าง ${tg.n} หน้า + ฐาน 2 หน้า`) : `หน้าข้าง ${tg.n} หน้า + ฐาน 1 หน้า`,
      draw(st) { let s = k6Bg(false); const J = k5J(st);
        T.forEach((t, i) => { const x = 30 + i * 136, on = st.on.includes(i) || (st.ready && t.k === want), bad = st.t === i && !on;
          s += `<g data-t="p${i}" class="ad1-tap">${k5Card(x, 66, 128, 170, on ? '#1E9C70' : bad ? '#E5487A' : '#C9B4F2', on ? '#EFFAF4' : bad ? '#FDEFF3' : '#fff')}</g><g pointer-events="none" class="${on && J && st.on.slice(-1)[0] === i ? 'k5-pop' : ''}">${k6nSolid(t, x + 64, 196, 40, 82, on ? '#B9E6CF' : '#DCEBFA', on ? '#1E9C70' : '#245A9C')}</g>`;
          if (st.ready && i === ti) s += ad1T(x + 16, 92, '★', { s: 22, c: '#F0A400', th: 1 }); if (st.done) s += ad1T(x + 64, 228, k6nName(t), { s: 11.5, c: t.k === want ? '#1E9C70' : '#7890AC', th: 1 }); });
        s += k5Card(30, 246, 540, 68, '#C9B4F2', '#FBF8FF') + k5Line(300, 276, st.ready ? `รูป ★ คือ${k6nName(tg)} ฐานเป็นรูป${K6N_PG[tg.n]}` : want === 'pr' ? 'ปริซึม = ฐาน 2 ฐานเท่ากันและขนานกัน' : 'พีระมิด = ฐาน 1 ฐาน มียอดแหลม', 15, '#5B3FB8') + (st.done ? k5Line(300, 302, `${ST.f} หน้า · ${ST.e} สัน · ${ST.v} จุดยอด`, 14, '#1E9C70') : '');
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; if (T[i].k !== want) return { bad: WHY(T[i]) };
        st.on.push(i); k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (T.every((t, k) => t.k !== want || st.on.includes(k))) st.ready = true; },
      key: st => 'p' + T.findIndex((t, k) => t.k === want && !st.on.includes(k)), solve(st) { st.on = T.map((t, k) => t.k === want ? k : -1).filter(k => k >= 0); st.ready = true; },
      steps: [k6tOI(ask2[1], ask2[2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k6nName(tg)} มี${ask2[0].replace('ทั้งหมดกี่', ' ').replace('กี่', ' ')} ${ask2[1]}` }; },

  /* 862 ทรงกระบอก กรวย ทรงกลม: แตะป้ายชี้ส่วน */
  c6nRound: (_i, _b, _m, r) => { const lv = r.lv || 0, cx = 200, cy = 262, R = 78, H = 160, E = .38, PG = ['ก', 'ข', 'ค', 'ง'];
    let PIN, TASK, S, obj; if (lv === 0) { obj = { k: 'cy' }; PIN = { top: [cx + 20, cy - H - 4, 'ฐานบน'], bot: [cx + 30, cy + R * E - 6, 'ฐานล่าง'], side: [cx - R + 16, cy - H / 2, 'พื้นผิวโค้ง'] }; TASK = [['top', 'bot']]; S = k6tOT('วงกลม', ['รูปสี่เหลี่ยมผืนผ้า', 'รูปสามเหลี่ยม']); }
    else if (lv === 1) { obj = { k: 'co' }; PIN = { apex: [cx, cy - H, 'ยอด'], bot: [cx + 30, cy + R * E - 6, 'ฐาน'], side: [cx - R / 2 + 4, cy - H / 2, 'พื้นผิวโค้ง'] }; TASK = [['apex'], ['bot']]; S = k6tOI(1, [2, 3]); }
    else { obj = null; TASK = [['s2']]; S = k6tOT('0 ฐาน', ['1 ฐาน', '2 ฐาน']); }
    const PO = lv < 2 ? shuffle(Object.keys(PIN)) : [], TL = shuffle([{ k: 'cy' }, { k: 'co' }, { k: 'sp' }]), si = TL.findIndex(t => t.k === 'sp');
    const ASK = { top: 'แตะป้ายที่ชี้ฐานทั้งสองของทรงกระบอก', apex: 'แตะป้ายที่ชี้ยอดของกรวย', bot: 'แตะป้ายที่ชี้ฐานของกรวย', s2: 'แตะรูปที่มีแต่พื้นผิวโค้ง ไม่มีฐาน' };
    return { ready: false, init(st) { st.ph = 0; st.on = []; st.got = []; st.t = ''; },
      ask: st => st.done ? (lv === 0 ? 'ทรงกระบอกมีฐาน 2 ฐานเป็นวงกลมที่เท่ากันและขนานกัน' : lv === 1 ? 'กรวยมีฐาน 1 ฐานเป็นวงกลม และมียอดแหลม' : 'ทรงกลมไม่มีฐาน ทุกจุดบนผิวห่างจากจุดศูนย์กลางเท่ากัน') : !st.ready ? ASK[TASK[st.ph][0]] : lv === 0 ? 'ฐานของทรงกระบอกเป็นรูปอะไร' : lv === 1 ? 'กรวยมีฐานกี่ฐาน' : 'ทรงกลมมีฐานกี่ฐาน',
      hint: st => !st.ready ? (lv === 2 ? 'ทรงกระบอกและกรวยมีฐานเป็นวงกลม' : 'ฐาน = หน้าเรียบที่เป็นวงกลม · ยอด = จุดแหลม') : lv === 0 ? 'ดูหน้าบนและหน้าล่าง' : lv === 1 ? 'กรวยมีหน้าเรียบด้านล่างเท่านั้น' : 'ทรงกลมไม่มีหน้าเรียบเลย',
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        if (lv < 2) { s += k6nSolid(obj, cx, cy, R, H, '#DCEBFA');
          PO.forEach((id, i) => { const [px, py] = PIN[id], has = st.got.includes(id) || st.on.includes(id) || (st.ready && TASK.flat().includes(id)), bad = st.t === id, lx = 340, ly = 96 + i * 70; s += k6tSeg([px, py], [lx - 26, ly], has ? '#1E9C70' : '#9B8BC9', 2, ' stroke-dasharray="4 3"') + k6oDot([px, py], has ? '#1E9C70' : '#7B61C9', 5);
            s += `<g data-t="${id}" class="ad1-tap"><circle cx="${lx}" cy="${ly}" r="24" fill="${has ? '#1E9C70' : bad ? '#E5487A' : '#7B61C9'}"${has && J && [...st.on, ...st.got].slice(-1)[0] === id ? ' class="k5-pop"' : ''}/>${ad1T(lx, ly + 7, PG[i], { s: 20, c: '#fff', th: 1 })}</g>`; if (st.done) s += ad1T(lx, ly + 40, PIN[id][2], { s: 12, c: '#1E9C70', th: 1 }); }); }
        else TL.forEach((t, i) => { const x = 36 + i * 120, on = st.ready && i === si, bad = st.t === 'w' + i; s += `<g data-t="w${i}" class="ad1-tap">${k5Card(x, 76, 112, 224, on ? '#1E9C70' : bad ? '#E5487A' : '#C9B4F2', on ? '#EFFAF4' : bad ? '#FDEFF3' : '#fff')}</g><g pointer-events="none">${k6nSolid(t, x + 56, 238, 38, 110, on ? '#B9E6CF' : '#DCEBFA')}</g>` + (st.done ? ad1T(x + 56, 288, k6nName(t), { s: 13, c: on ? '#1E9C70' : '#7890AC', th: 1 }) : ''); });
        s += k6Panel(lv === 0 ? ['ทรงกระบอก', 'ฐาน 2 ฐาน', 'พื้นผิวโค้ง 1 ส่วน'] : lv === 1 ? ['กรวย', 'ฐาน 1 ฐาน', 'ยอดแหลม 1 จุด'] : ['ทรงกลม', 'ไม่มีฐาน', 'ไม่มีสัน'], { c: ['', '#245A9C', '#245A9C'], gap: 40, x: lv < 2 ? 404 : 404 });
        return s; },
      tap(id, st) { if (st.ready) return; const need = TASK[st.ph]; if (st.on.includes(id)) return; st.t = id;
        if (lv === 2) { k5Mk(st); if (id !== 'w' + si) { const t = TL[+id.slice(1)]; return { bad: `${k6nName(t)}มีฐาน${t.k === 'cy' ? ' 2 ฐาน' : ' 1 ฐาน'}เป็นวงกลม` }; } st.ready = true; sfx.pop && sfx.pop(7); return; }
        if (!need.includes(id)) return { bad: `ป้ายนี้ชี้${PIN[id][2]}` };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === need.length) { st.got.push(...st.on); st.on = []; st.ph++; if (st.ph === TASK.length) st.ready = true; } },
      key: st => lv === 2 ? 'w' + si : TASK[st.ph].find(x => !st.on.includes(x)), solve(st) { st.got = TASK.flat(); st.ph = TASK.length; st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => lv === 0 ? 'ถูกต้อง! ฐานของทรงกระบอกเป็นวงกลม' : lv === 1 ? 'ถูกต้อง! กรวยมีฐาน 1 ฐาน' : 'ถูกต้อง! ทรงกลมไม่มีฐาน' }; },

  /* 863 เลือกรูปคลี่ของปริซึม/พีระมิด */
  c6nNet: (_i, _b, _m, r) => { const lv = r.lv || 0, k = lv === 1 ? 'py' : lv === 0 ? 'pr' : pick(['pr', 'py']), n = lv === 0 ? 3 : lv === 1 ? 4 : pick([5, 6, 3]), sol = { k, n };
    const OPT = shuffle([{ ok: 1, n, k, b: n }, { ok: 0, n: n + 1, k, b: n, why: `รูปคลี่นี้มีหน้าข้าง ${n + 1} หน้า แต่${k6nName(sol)}มีหน้าข้าง ${n} หน้า` }, { ok: 0, n, k, b: n === 4 ? 3 : 4, why: `ฐานในรูปคลี่นี้เป็นรูป${K6N_PG[n === 4 ? 3 : 4]} แต่ฐานของ${k6nName(sol)}เป็นรูป${K6N_PG[n]}` }]), ci = OPT.findIndex(o => o.ok), ST = k6nStat(sol);
    const netSVG = (o, x0, y0, w) => { const sq = Math.min(28, (w - 8) / Math.max(o.n, 3)), h = k === 'pr' ? sq * 1.5 : sq; let s = ''; const reg = (m, cx, cy, rr, rot) => k6tPoly(k6kReg(m, rr, rot).map(p => [cx + p[0], cy + p[1]]), '#FFE7A8', '#C98612', 1.6);
      if (k === 'pr') { const W = o.n * sq, x = x0 + (w - W) / 2, y = y0 + 34; for (let i = 0; i < o.n; i++) s += `<rect x="${k6tF(x + i * sq)}" y="${y}" width="${k6tF(sq)}" height="${h}" fill="#DCEBFA" stroke="#245A9C" stroke-width="1.6"/>`; const rr = sq / (2 * Math.sin(Math.PI / o.b)); s += reg(o.b, x + sq / 2, y - rr * Math.cos(Math.PI / o.b), rr, 90) + reg(o.b, x + sq / 2, y + h + rr * Math.cos(Math.PI / o.b), rr, -90); return s; }
      const cx = x0 + w / 2, cy = y0 + 84, rr = (o.b <= 4 ? 34 : 26) / (2 * Math.sin(Math.PI / o.b)), BP = k6kReg(o.b, rr, -90 + 180 / o.b).map(p => [cx + p[0], cy + p[1]]); s += k6tPoly(BP, '#FFE7A8', '#C98612', 1.6);
      for (let i = 0; i < o.n; i++) { const a = BP[i % o.b], b = BP[(i + 1) % o.b], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = k6tU([cx, cy], m), L = Math.hypot(b[0] - a[0], b[1] - a[1]) * .95, tip = [m[0] + u[0] * L, m[1] + u[1] * L]; s += i < o.b ? k6tPoly([a, b, tip], '#DCEBFA', '#245A9C', 1.6) : k6tPoly([b, [b[0] + u[0] * L * .6 + (b[0] - a[0]) * .5, b[1] + u[1] * L * .6 + (b[1] - a[1]) * .5], [b[0] + (b[0] - a[0]) * .9, b[1] + (b[1] - a[1]) * .9]], '#DCEBFA', '#245A9C', 1.6); } return s; };
    const S = lv === 0 ? k6tOI(n, [n + 2, 2, n + 1]) : lv === 1 ? k6tOI(n, [n + 1, 1, n - 1]) : k6tOI(ST.f, [ST.f - 1, ST.f + 1, n]);
    return { ready: false, init(st) { st.t = -1; },
      ask: st => st.done ? `รูปคลี่ของ${k6nName(sol)}มี ${ST.f} หน้า` : !st.ready ? `แตะรูปคลี่ที่พับแล้วได้${k6nName(sol)}` : lv === 0 ? 'รูปคลี่นี้มีรูปสี่เหลี่ยมผืนผ้า (หน้าข้าง) กี่รูป' : lv === 1 ? 'รูปคลี่นี้มีรูปสามเหลี่ยมกี่รูป' : 'รูปคลี่นี้มีทั้งหมดกี่หน้า',
      hint: st => !st.ready ? `นับหน้าข้าง (ต้องมี ${n} หน้า) และดูรูปของฐาน (รูป${K6N_PG[n]})` : k === 'pr' ? `หน้าข้าง ${n} + ฐาน 2` : `หน้าข้าง ${n} + ฐาน 1`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 62, 150, 252, '#C9B4F2', '#fff') + k6nSolid(sol, 105, 250, 52, 120) + ad1T(105, 92, k6nName(sol), { s: 13, c: '#5B3FB8', th: 1 }); const J = k5J(st);
        OPT.forEach((o, i) => { const x = 190 + i * 128, on = st.ready && i === ci, bad = st.t === i; s += `<g data-t="n${i}" class="ad1-tap">${k5Card(x, 62, 122, 252, on ? '#1E9C70' : bad ? '#E5487A' : '#C9B4F2', on ? '#EFFAF4' : bad ? '#FDEFF3' : '#fff')}</g><g pointer-events="none" class="${on && J ? 'k5-pop' : ''}">${netSVG(o, x, 88, 122)}</g>` + ad1T(x + 61, 300, `แบบ ${['ก', 'ข', 'ค'][i]}`, { s: 13, c: '#5B3FB8', th: 1 }); });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); st.t = i; k5Mk(st); if (!OPT[i].ok) return { bad: OPT[i].why }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'n' + ci, solve(st) { st.t = ci; st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => `ถูกต้อง! ${k6nName(sol)}: หน้าข้าง ${n} หน้า + ฐาน ${k === 'pr' ? 2 : 1} หน้า = ${ST.f} หน้า` }; },

  /* 864 รูปคลี่ลูกบาศก์ */
  c6nCube: (_i, _b, _m, r) => { const lv = r.lv || 0, nG = lv === 0 ? 1 : 2; let G = shuffle(K6N_GOOD).slice(0, nG).map(C => C.map(c => c.slice())), B = shuffle(K6N_BAD).slice(0, 4 - nG);
    if (lv === 2) { for (let t = 0; t < 50; t++) { const C = k6nPoly6(); if (k6nFold(C) && !G.some(g => g.join() === C.join())) { G[1] = C; break; } } }
    const T = shuffle([...G.map(C => ({ C, ok: 1 })), ...B.map(C => ({ C, ok: 0 }))]), ti = T.findIndex(t => t.ok), tg = T[ti], FN = k6nFold(tg.C), LET = shuffle(['A', 'B', 'C', 'D', 'E', 'F']), star = rnd(0, 5), opp = FN.findIndex(N => N.join() === FN[star].map(x => -x || 0).join());
    const S = k6tOT(LET[opp], shuffle(LET.filter((_, i) => i !== opp && i !== star)).slice(0, 2)), WHY = () => 'พับแล้วมีหน้าซ้อนกัน และมีหน้าที่ว่างไม่มีอะไรปิด — พับเป็นลูกบาศก์ไม่ได้';
    const draw1 = (C, x0, y0, w, h, lt) => { const mx = Math.max(...C.map(c => c[0])) + 1, my = Math.max(...C.map(c => c[1])) + 1, q = Math.min((w - 10) / mx, (h - 10) / my, 30), ox = x0 + (w - mx * q) / 2, oy = y0 + (h - my * q) / 2; return C.map((c, i) => `<rect x="${k6tF(ox + c[0] * q)}" y="${k6tF(oy + c[1] * q)}" width="${k6tF(q)}" height="${k6tF(q)}" fill="${lt && i === star ? '#FFE7A8' : '#DCEBFA'}" stroke="#245A9C" stroke-width="1.6"/>` + (lt ? ad1T(k6tF(ox + c[0] * q + q / 2), k6tF(oy + c[1] * q + q / 2 + 5), (i === star ? '★' : '') + LET[i], { s: 12, c: '#2B2550' }) : '')).join(''); };
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `หน้า ${LET[star]} อยู่ตรงข้ามกับหน้า ${LET[opp]}` : !st.ready ? 'แตะทุกรูปคลี่ที่พับแล้วเป็นลูกบาศก์ได้' : `พับรูปคลี่ ★ เป็นลูกบาศก์ หน้าใดอยู่ตรงข้ามกับหน้า ${LET[star]}`,
      hint: st => !st.ready ? 'ลองนึกพับ: ช่องที่เรียงกัน 4 ช่องพันรอบเป็นหน้าข้าง อีก 2 ช่องต้องอยู่คนละข้างเป็นฝาบนกับฝาล่าง' : 'หน้าตรงข้ามกันจะไม่ติดกันในรูปคลี่ — มักเว้นกัน 1 ช่องในแถวเดียวกัน',
      draw(st) { let s = k6Bg(false); const J = k5J(st);
        T.forEach((t, i) => { const x = 30 + i * 136, on = st.on.includes(i) || (st.ready && t.ok), bad = st.t === i && !on; s += `<g data-t="c${i}" class="ad1-tap">${k5Card(x, 66, 128, 140, on ? '#1E9C70' : bad ? '#E5487A' : '#C9B4F2', on ? '#EFFAF4' : bad ? '#FDEFF3' : '#fff')}</g><g pointer-events="none" class="${on && J && st.on.slice(-1)[0] === i ? 'k5-pop' : ''}">${draw1(t.C, x, 70, 128, 132, false)}</g>`; if (st.ready && i === ti) s += ad1T(x + 14, 90, '★', { s: 20, c: '#F0A400', th: 1 }); });
        s += k5Card(30, 214, 540, 100, '#C9B4F2', '#FBF8FF'); if (st.ready) s += draw1(tg.C, 40, 218, 220, 92, true) + k5Line(420, 254, `รูปคลี่ ★ พับเป็นลูกบาศก์`, 14, '#5B3FB8') + (st.done ? k5Line(420, 284, `${LET[star]} ตรงข้ามกับ ${LET[opp]}`, 15, '#1E9C70') : '');
        else s += k5Line(300, 256, 'ลูกบาศก์มี 6 หน้า — รูปคลี่ต้องพับแล้วไม่มีหน้าซ้อนกัน', 14, '#5B3FB8') + k5Line(300, 286, `เลือกแล้ว ${st.on.length} รูป`, 13, '#7890AC');
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; if (!T[i].ok) return { bad: WHY(T[i].C) };
        st.on.push(i); k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (T.every((t, k) => !t.ok || st.on.includes(k))) st.ready = true; },
      key: st => 'c' + T.findIndex((t, k) => t.ok && !st.on.includes(k)), solve(st) { st.on = T.map((t, k) => t.ok ? k : -1).filter(k => k >= 0); st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => `ถูกต้อง! หน้า ${LET[star]} อยู่ตรงข้ามกับหน้า ${LET[opp]}` }; },

  /* 865 แตะเส้นแบ่งรูปขั้นบันได */
  c6nSplit: (_i, _b, _m, r) => { const lv = r.lv || 0, W = rnd(2, 4), L1 = rnd(2, 4), L2 = rnd(2, 4), H1 = rnd(4, 6), H2 = rnd(2, H1 - 1), q = pick([2, 3, 4]), u = lv === 1 ? 'ม.' : 'ซม.', u3 = lv === 1 ? 'ลบ.ม.' : 'ลบ.ซม.';
    const CUT = [{ ok: [L1 * W * H1, L2 * W * H2], t: 'v' }, { ok: [(L1 + L2) * W * H2, L1 * W * (H1 - H2)], t: 'h' }, { t: 'd', why: 'แบ่งแนวเฉียงได้รูปที่ไม่ใช่ทรงสี่เหลี่ยมมุมฉาก — หาปริมาตรยาก' }], tot = L1 * W * H1 + L2 * W * H2, L = L1 + L2;
    const o = k5vFit(L, W, H1, { x: 40, y: 78, w: 340, h: 222, max: 30 }), o2 = { ...o, x: o.x + L1 * o.s * K5V_C, y: o.y + L1 * o.s * .5 }, P = (i, j, k) => k5vP(o, i, j, k);
    const LN = { v: [P(L1, W, 0), P(L1, W, H2)], h: [P(0, W, H2), P(L1, W, H2)], d: [P(L1, W, 0), P(L, W, H2)] }, STP = [k6tOI(CUT[0].ok[0], [CUT[0].ok[1], CUT[0].ok[0] + W, L1 * W])]; STP.push(k6tOI(tot, [tot + W, L * W * H1, tot - L2])); if (lv === 2) STP.push(k6tOI(tot * q, [tot + q, tot * q + q, (tot + 1) * q]));
    const cs = c => k6tOI(c.ok[0], [c.ok[1], c.ok[0] + W, c.ok[0] * 2]);
    return { ready: false, init(st) { st.c = -1; st.t = ''; },
      ask: st => st.done ? `ปริมาตรรวม ${tot} ${u3}` : !st.ready ? 'แตะเส้นประที่แบ่งรูปเป็นทรงสี่เหลี่ยมมุมฉาก 2 ก้อน' : st.step === 0 ? `ก้อนสีฟ้ามีปริมาตรกี่${u3 === 'ลบ.ม.' ? 'ลูกบาศก์เมตร' : 'ลูกบาศก์เซนติเมตร'}` : st.step === 1 ? `รูปทั้งหมดมีปริมาตรกี่${u3 === 'ลบ.ม.' ? 'ลูกบาศก์เมตร' : 'ลูกบาศก์เซนติเมตร'}` : `ถ้าใช้ไม้ ลบ.ซม. ละ ${q} กรัม รูปนี้หนักกี่กรัม`,
      hint: st => !st.ready ? 'เลือกเส้นที่แบ่งแล้วได้กล่องสี่เหลี่ยม 2 ก้อน' : st.step === 0 ? 'กว้าง × ยาว × สูง ของก้อนสีฟ้า' : st.step === 1 ? `${(CUT[st.c] || CUT[0]).ok.join(' + ')}` : `${tot} × ${q}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), c = CUT[st.c], blue = '#A8D8F5', org = '#FDD7A8';
        if (c && c.t === 'h') s += k5vBox(o, L, W, H2, { fill: blue }) + k5vBox({ ...o, y: o.y - H2 * o.s }, L1, W, H1 - H2, { fill: org });
        else s += k5vBox(o, L1, W, H1, { fill: c ? blue : '#DDEBFA' }) + k5vBox(o2, L2, W, H2, { fill: c ? org : '#DDEBFA' });
        s += k5vLab(o, [0, W, 0], [L1, W, 0], `${L1} ${u}`, -10, 16) + k5vLab(o2, [0, W, 0], [L2, W, 0], `${L2} ${u}`, -10, 16) + k5vLab(o, [0, 0, 0], [0, W, 0], `${W} ${u}`, -22, 10) + k5vLab(o, [0, W, 0], [0, W, H1], `${H1} ${u}`, -30, 0) + k5vLab(o2, [L2, 0, 0], [L2, 0, H2], `${H2} ${u}`, 30, 0);
        [['v', 0], ['d', 2], ['h', 1]].forEach(([id, i]) => { const [a, b] = LN[id], on = st.c === i, bad = st.t === i; if (!st.ready || on) s += k6tSeg(a, b, on ? '#F08A24' : bad ? '#E5487A' : '#7B61C9', on ? 4 : 2.8, ' stroke-dasharray="7 4"' + (on && J ? ' class="k5-in"' : '')); if (!st.ready) s += k6tHit('c' + i, a, b, 6, 18); });
        s += k6Panel(['รูปขั้นบันได', 'แบ่งเป็น 2 กล่อง', st.ready && (st.step > 0 || st.done) ? `ฟ้า ${c.ok[0]}` : '', st.ready && (st.step > 1 || st.done) ? `รวม ${tot} ${u3}` : '', lv === 2 ? `${q} กรัม / ลบ.ซม.` : ''], { c: ['', '#5B3FB8', '#3D7CC9', '#1E9C70', '#C2410C'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); st.t = i; k5Mk(st); if (!CUT[i].ok) return { bad: CUT[i].why }; st.c = i; STP[0] = cs(CUT[i]); st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'c0', solve(st) { st.c = 0; STP[0] = cs(CUT[0]); st.ready = true; },
      steps: STP, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ปริมาตรรวม ${tot} ${u3}${lv === 2 ? ` หนัก ${fmt(tot * q)} กรัม` : ''}` }; },

  /* 866 ตู้ปลา: ขนาดด้านใน → ความจุ */
  c6nTank: (_i, _b, _m, r) => { const lv = r.lv || 0, [L, W, H] = pick([[20, 10, 15], [25, 20, 10], [20, 20, 20], [30, 20, 15], [25, 10, 20], [40, 10, 20], [20, 15, 10]]), cap = L * W * H, hw = lv === 1 ? pick([5, 10].filter(x => x < H)) : H, wv = L * W * hw, gl = 250;
    const TAG = shuffle([['iL', `ยาวด้านใน ${L} ซม.`, 1], ['iW', `กว้างด้านใน ${W} ซม.`, 1], ['iH', `สูงด้านใน ${H} ซม.`, 1], ['oL', `ยาวด้านนอก ${L + 2} ซม.`, 0], ['oH', `สูงด้านนอก ${H + 1} ซม.`, 0]]), NEED = ['iL', 'iW', 'iH'];
    const S = lv === 0 ? [k6tOI(cap, [(L + 2) * (W + 2) * (H + 1) <= 10000 ? (L + 2) * (W + 2) * (H + 1) : cap + 100, L * W, cap / 10]), k5eO(k5eT(cap / 1000), [k5eT(cap / 100), k5eT(cap), k5eT(cap / 1000 + 1)], 3)] : lv === 1 ? [k6tOI(wv, [cap, L * W, wv + L * W]), k5eO(k5eT(wv / 1000), [k5eT(wv / 100), k5eT(cap / 1000), k5eT(wv / 1000 + 1)], 3)] : [k6tOI(cap, [L * W, cap + 1000, (L + 2) * (W + 2) * (H + 1) <= 10000 ? (L + 2) * (W + 2) * (H + 1) : cap + 500]), k6tOI(cap / gl, [cap / 100, cap / gl + 2, cap / 500 === Math.round(cap / 500) ? cap / 500 : cap / gl - 1])];
    const o = k5vFit(L / 5, W / 5, H / 5, { x: 46, y: 84, w: 330, h: 210, max: 60 });
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `ความจุ ${fmt(cap)} ลบ.ซม. = ${k5eT(cap / 1000)} ลิตร` : !st.ready ? 'ตู้ปลากระจกหนา 1 ซม. — ความจุใช้ขนาดด้านใน แตะป้ายขนาดด้านในให้ครบ 3 ป้าย' : lv === 0 ? (st.step === 0 ? 'ตู้ปลามีความจุกี่ลูกบาศก์เซนติเมตร' : 'ความจุกี่ลิตร (1 ลิตร = 1,000 ลบ.ซม.)') : lv === 1 ? (st.step === 0 ? `มีน้ำสูง ${hw} ซม. น้ำมีปริมาตรกี่ลูกบาศก์เซนติเมตร` : 'น้ำในตู้มีกี่ลิตร') : (st.step === 0 ? 'ตู้ปลามีความจุกี่ลูกบาศก์เซนติเมตร' : `ตักน้ำแก้วละ ${gl} ลบ.ซม. ต้องเทกี่แก้วจึงเต็มตู้`),
      hint: st => !st.ready ? 'ป้ายที่เขียนว่า “ด้านใน”' : lv === 0 ? (st.step === 0 ? `${L} × ${W} × ${H}` : `${fmt(cap)} ÷ 1,000`) : lv === 1 ? (st.step === 0 ? `${L} × ${W} × ${hw}` : `${fmt(wv)} ÷ 1,000`) : (st.step === 0 ? `${L} × ${W} × ${H}` : `${fmt(cap)} ÷ ${gl}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), sc = { ...o, s: o.s / 5 };
        if (st.ready) s += `<g class="${J && st.step === 0 && !st.done ? 'k5-in' : ''}">${k5vBox(sc, L, W, hw, { fill: '#7FC4F2', op: .8 })}</g>`;
        s += k5vBox(sc, L, W, H, { fill: '#E8F4FD', op: .35, hid: 1, st: '#3E6FB0' });
        if (st.ready) s += k5vDims(sc, L, W, H, `${L}`, `${W}`, `${H}`);
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 84, 'ป้ายขนาด', 13, '#5B3FB8');
        TAG.forEach(([id, t, ok], i) => { const on = st.on.includes(id) || (st.ready && ok); s += k6tBtn(id, 410, 96 + i * 43, 174, 38, t, false, on ? '#1E9C70' : st.t === id ? '#E5487A' : st.ready ? '#B8C6D6' : '#2F7BC0', 12.5); });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (!NEED.includes(id)) return { bad: 'นี่คือขนาดด้านนอก (รวมความหนาของกระจก) — ความจุใช้ขนาดด้านใน' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (st.on.length === 3) st.ready = true; },
      key: st => NEED.find(x => !st.on.includes(x)), solve(st) { st.on = NEED.slice(); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 1 ? `ถูกต้อง! ${L} × ${W} × ${hw} = ${fmt(wv)} ลบ.ซม. = ${k5eT(wv / 1000)} ลิตร` : lv === 2 ? `ถูกต้อง! ${fmt(cap)} ÷ ${gl} = ${cap / gl} แก้ว` : `ถูกต้อง! ${L} × ${W} × ${H} = ${fmt(cap)} ลบ.ซม. = ${k5eT(cap / 1000)} ลิตร` }; },

  /* 867 วางลูกบาศก์ทีละชั้น */
  c6nLayer: (_i, _b, _m, r) => { const lv = r.lv || 0, L = rnd(3, 5), W = rnd(2, 4), H = rnd(2, 4), base = L * W, V = base * H, q = pick([50, 100, 150].filter(x => V * x <= 9000)) || 50, u = lv === 1 ? 'ม.' : 'ซม.';
    const S = lv === 0 ? [k6tOI(base, [L + W, 2 * (L + W), base + L]), k6tOI(V, [base + H, V + base, L * W + W * H + L * H])] : lv === 1 ? [k6tOI(V, [base + H, V + base, V - base]), k6tOI(V * q, [V + q, (V + 1) * q, V * q - q])] : [k6tOI(base, [L + W, base + W, 2 * (L + W)]), k6tOI(H, [H + 1, H - 1 || H + 2, V - base])];
    const o = k5vFit(L, W, 5, { x: 46, y: 84, w: 330, h: 216, max: 34 });
    return { ready: false, init(st) { st.k = 0; st.t = ''; },
      ask: st => st.done ? `ปริมาตร = ${L} × ${W} × ${H} = ${V} ลูกบาศก์${u === 'ม.' ? 'เมตร' : 'เซนติเมตร'}` : !st.ready ? (lv === 2 ? `กล่องยาว ${L} กว้าง ${W} ซม. ใส่ลูกบาศก์ 1 ลบ.ซม. ได้ ${V} ลูก พอดี — วางทีละชั้นจนครบ แล้วแตะ “เต็มแล้ว”` : `${lv === 1 ? 'เทคอนกรีตฐานรากทีละชั้น ชั้นละ 1 ม.' : 'วางลูกบาศก์ 1 ลบ.ซม. ทีละชั้น'} ให้สูง ${H} ชั้น แล้วแตะ “เต็มแล้ว”`) : lv === 0 ? (st.step === 0 ? 'ชั้นละกี่ลูก' : 'กล่องมีปริมาตรกี่ลูกบาศก์เซนติเมตร') : lv === 1 ? (st.step === 0 ? 'คอนกรีตมีปริมาตรกี่ลูกบาศก์เมตร' : `ค่าคอนกรีต ลบ.ม. ละ ${q} บาท ต้องจ่ายกี่บาท`) : (st.step === 0 ? 'ชั้นละกี่ลูก (ยาว × กว้าง)' : 'กล่องสูงกี่เซนติเมตร'),
      hint: st => !st.ready ? (lv === 2 ? `นับลูกบาศก์ให้ได้ ${V} ลูก` : `วางให้ครบ ${H} ชั้นพอดี`) : lv === 0 ? (st.step === 0 ? `${L} × ${W}` : `${base} × ${H}`) : lv === 1 ? (st.step === 0 ? `${L} × ${W} × ${H}` : `${V} × ${q}`) : (st.step === 0 ? `${L} × ${W}` : `${V} ÷ ${base}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), C = [];
        for (let k = 0; k < st.k; k++) for (let i = 0; i < L; i++) for (let j = 0; j < W; j++) C.push({ i, j, k, c: lv === 1 ? '#B8B8C0' : ['#8EC5FA', '#F7B7CC', '#FFD98A', '#B9E6CF'][k % 4], cls: J && k === st.k - 1 ? 'k5-pop' : '' });
        s += k5vBox(o, L, W, lv === 2 ? 5 : H, { fill: '#F3F8FD', op: .25, hid: 1 }) + k5vCubes(o, C);
        s += k5vLab(o, [0, W, 0], [L, W, 0], `${L} ${u}`, -16, 18) + k5vLab(o, [L, 0, 0], [L, W, 0], `${W} ${u}`, 22, 18) + (lv === 2 && !st.done ? '' : k5vLab(o, [L, 0, 0], [L, 0, H], `${H} ${u}`, 34, 0));
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, lv === 2 ? `วางแล้ว ${base * st.k} ลูก` : `วางแล้ว ${st.k} ชั้น`, 15, (lv === 2 ? base * st.k === V : st.k === H) ? '#1E9C70' : '#5B3FB8') + k5Line(497, 116, lv === 2 ? `ต้องการ ${V} ลูก` : `ต้องการ ${H} ชั้น`, 12, '#7890AC');
        if (!st.ready) s += k6tBtn('add', 414, 146, 166, 56, 'วางเพิ่ม 1 ชั้น', false, st.t === 'add' ? '#E5487A' : '#C98612', 15) + k6tBtn('ok', 414, 222, 166, 56, 'เต็มแล้ว', false, st.t === 'ok' ? '#E5487A' : '#1E9C70', 16);
        else if (lv === 1) s += k5Line(497, 190, `ลบ.ม. ละ ${q} บาท`, 14, '#C2410C');
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; if (id === 'add') { if (st.k >= H) return { bad: lv === 2 ? `วางครบ ${V} ลูกแล้ว — แตะ “เต็มแล้ว”` : `ครบ ${H} ชั้นแล้ว — แตะ “เต็มแล้ว”` }; st.k++; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(4 + st.k); return; }
        if (st.k < H) return { bad: lv === 2 ? `ยังไม่ครบ ${V} ลูก (วางแล้ว ${base * st.k} ลูก)` : `ยังไม่ครบ ${H} ชั้น` }; st.ready = true; st.t = ''; k5Mk(st); },
      key: st => st.k < H ? 'add' : 'ok', solve(st) { st.k = H; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 1 ? `ถูกต้อง! ${V} × ${q} = ${fmt(V * q)} บาท` : lv === 2 ? `ถูกต้อง! ${V} ÷ ${base} = ${H} ซม.` : `ถูกต้อง! ${base} × ${H} = ${V} ลบ.ซม.` }; },

  /* 868 เทน้ำทีละเหยือก */
  c6nPour: (_i, _b, _m, r) => { const lv = r.lv || 0; let L, W, H, cap, J, n, h0 = 0, rem;
    for (let t = 0; t < 80; t++) { [L, W, H] = pick([[20, 10, 20], [25, 20, 10], [20, 20, 20], [20, 20, 10], [25, 20, 20], [40, 10, 20], [30, 20, 10], [20, 10, 10]]); cap = L * W * H; J = lv === 2 ? pick([500, 1000]) : pick([500, 1000, 2000]); h0 = lv === 1 ? pick([5, 10].filter(x => x < H)) : 0; rem = L * W * (H - h0); n = rem / J; if (Number.isInteger(n) && n >= 2 && n <= 12) break; }
    const Jl = J / 1000, Cl = cap / 1000, Rl = rem / 1000;
    const S = lv === 0 ? [k5eO(k5eT(Cl), [k5eT(cap / 100), k5eT(Cl + 1), k5eT(Cl * 2)], 3), k6tOI(n, [n + 1, n - 1 || n + 2, Math.round(Cl)])] : lv === 1 ? [k5eO(k5eT(Rl), [k5eT(Cl), k5eT(L * W * h0 / 1000), k5eT(Rl + 1)], 3), k6tOI(n, [Math.round(Cl / Jl), n + 1, n - 1 || n + 2])] : [k5eO(k5eT(Cl), [k5eT(cap / 100), k5eT(Cl + 1), k5eT(Cl * 2)], 3), k6tOI(n, [n + 1, n * 2, n - 1 || n + 3])];
    const o = k5vFit(L / 5, W / 5, H / 5, { x: 46, y: 84, w: 300, h: 214, max: 60 }), sc = { ...o, s: o.s / 5 }, unit = lv === 2 ? `ก๊อกน้ำไหลนาทีละ ${k5eT(Jl)} ลิตร` : `เหยือกละ ${k5eT(Jl)} ลิตร`;
    return { ready: false, init(st) { st.k = 0; st.t = ''; },
      ask: st => st.done ? (lv === 2 ? `เปิดก๊อก ${n} นาที` : `เท ${n} เหยือก`) : !st.ready ? (lv === 2 ? `ตู้ขนาด ${L} × ${W} × ${H} ซม. ${unit} — เปิดก๊อกทีละนาทีจนเต็ม แล้วแตะ “เต็มแล้ว”` : `ตู้ขนาด ${L} × ${W} × ${H} ซม.${h0 ? ` มีน้ำอยู่แล้วสูง ${h0} ซม.` : ''} ${unit} — เทจนเต็มพอดี แล้วแตะ “เต็มแล้ว”`) : lv === 0 ? (st.step === 0 ? 'ตู้มีความจุกี่ลิตร' : 'ต้องเทน้ำกี่เหยือก') : lv === 1 ? (st.step === 0 ? 'ต้องเติมน้ำอีกกี่ลิตร' : 'ต้องเทน้ำกี่เหยือก') : (st.step === 0 ? 'ตู้มีความจุกี่ลิตร' : 'ต้องเปิดก๊อกกี่นาที'),
      hint: st => !st.ready ? 'เทจนน้ำถึงขอบพอดี ไม่ล้น' : st.step === 0 ? (lv === 1 ? `${L} × ${W} × (${H} − ${h0}) ÷ 1,000` : `${L} × ${W} × ${H} = ${fmt(cap)} ลบ.ซม. ÷ 1,000`) : `${k5eT(lv === 1 ? Rl : Cl)} ÷ ${k5eT(Jl)}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J2 = k5J(st), lev = h0 + (H - h0) * st.k / n;
        if (lev > 0) s += `<g class="${J2 && st.k ? 'k5-in' : ''}">${k5vBox(sc, L, W, lev, { fill: '#7FC4F2', op: .85 })}</g>`;
        s += k5vBox(sc, L, W, H, { fill: '#E8F4FD', op: .3, hid: 1 }) + k5vDims(sc, L, W, H, `${L} ซม.`, `${W} ซม.`, `${H} ซม.`);
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 90, lv === 2 ? `เปิดแล้ว ${st.k} นาที` : `เทแล้ว ${st.k} เหยือก`, 15, st.k === n ? '#1E9C70' : '#5B3FB8') + k5Line(497, 114, unit, 11.5, '#7890AC');
        if (!st.ready) s += k6tBtn('add', 414, 140, 166, 56, lv === 2 ? 'เปิดก๊อก 1 นาที' : 'เทอีก 1 เหยือก', false, st.t === 'add' ? '#E5487A' : '#3D7CC9', 15) + k6tBtn('ok', 414, 214, 166, 56, 'เต็มแล้ว', false, st.t === 'ok' ? '#E5487A' : '#1E9C70', 16);
        else s += k5Line(497, 170, '1 ลิตร = 1,000 ลบ.ซม.', 13, '#C2410C');
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; if (id === 'add') { if (st.k >= n) return { bad: 'น้ำเต็มตู้แล้ว ถ้าเทอีกจะล้น — แตะ “เต็มแล้ว”' }; st.k++; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(4 + Math.min(6, st.k)); return; }
        if (st.k < n) return { bad: 'น้ำยังไม่เต็มตู้ — เทต่ออีก' }; st.ready = true; st.t = ''; k5Mk(st); },
      key: st => st.k < n ? 'add' : 'ok', solve(st) { st.k = n; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${k5eT(lv === 1 ? Rl : Cl)} ÷ ${k5eT(Jl)} = ${n}` }; }
});
k6Wrap(K6N_KINDS);
k6tAttach([[861, 'c6nSort', 'ชั้นวางปริซึมและพีระมิด'], [862, 'c6nRound', 'ทรงกระบอก กรวย ทรงกลม'], [863, 'c6nNet', 'เลือกรูปคลี่'], [864, 'c6nCube', 'รูปคลี่ลูกบาศก์'], [865, 'c6nSplit', 'แบ่งรูปขั้นบันได'], [866, 'c6nTank', 'ความจุตู้ปลา'], [867, 'c6nLayer', 'วางลูกบาศก์ทีละชั้น'], [868, 'c6nPour', 'เทน้ำจนเต็มตู้']], LESSONS_P6C9);
