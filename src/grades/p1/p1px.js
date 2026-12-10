/* =========================================================
   v362 (ผู้ใช้ขอ “ทำ” จากภาพตัวอย่าง · ด่าน 253 ตามรูปเกม “Dónde está?” ที่ผู้ใช้ส่งมา): แบบฝึกหัดเสริม ป.1 บทที่ 8 เมืองตำแหน่ง (ด่าน 251–254)
   โครง Q.addPlay (p1ax.js) + ภาพ ART ของเกมหลัก · สุ่มใหม่ทุกครั้ง · ขยับเบา ๆ · ชื่อบนสุดใช้คำนำหน้า pq (c8… มีใน p6o.js แล้ว)
   251 c8Place  ช่างภาพจัดฉาก: วางของตามคำสั่ง ข้างซ้าย ข้างขวา ระหว่าง ข้างหน้า ข้างหลัง (จุดข้างหลังถูกบังครึ่งหนึ่ง)
   252 c8Queue  แถวรถไอศกรีม: ใครอยู่อันดับที่ … → คนหน้าได้ไอศกรีมแล้วออกจากแถว แถวขยับ → ตอนนี้อยู่อันดับที่เท่าไร
   253 c8Find   ใครถูกล้อม? บัตร 3 × 3 มีของ 4 อย่างล้อมช่อง ? → หาในชั้นวาง (ชั้นที่ 1 ล่างสุด) → ชั้นที่เท่าไร ช่องที่เท่าไรจากซ้าย
   254 c8Podium พิธีมอบเหรียญ: รวมคะแนนโยนห่วง 2 รอบ แล้วแตะทีมขึ้นแท่นอันดับที่ 1 2 3
   ไฟล์นี้อยู่หลัง p1wx.js ก่อน app/lessons.js
   ========================================================= */
const PQ_AN = [['chick', 'ลูกไก่'], ['cat', 'แมว'], ['dog', 'หมา'], ['rabbit', 'กระต่าย'], ['pig', 'หมู'], ['frog', 'กบ'], ['panda', 'แพนด้า'], ['fish', 'ปลา']];
const PQ_FR = [['apple', 'แอปเปิล'], ['orange', 'ส้ม'], ['strawberry', 'สตรอว์เบอร์รี'], ['grape', 'องุ่น'], ['pear', 'ลูกแพร์'], ['lemon', 'มะนาว'], ['mango', 'มะม่วง'], ['watermelon', 'แตงโม']];
/* ตาราง R × C สุ่ม ให้รูปแบบ (บน ล่าง ซ้าย ขวา) ของช่องเป้าหมายมีที่เดียว */
function pqGrid(R, C, K) {
  for (let t = 0; t < 400; t++) { const G = range(0, R - 1).map(() => range(0, C - 1).map(() => rnd(0, K - 1))), r = rnd(1, R - 2), c = rnd(1, C - 2), sig = (i, j) => [G[i - 1][j], G[i + 1][j], G[i][j - 1], G[i][j + 1]].join();
    if (new Set([G[r - 1][c], G[r + 1][c], G[r][c - 1], G[r][c + 1], G[r][c]]).size < 4) continue;
    let dup = false; for (let i = 1; i < R - 1 && !dup; i++) for (let j = 1; j < C - 1; j++) if ((i !== r || j !== c) && sig(i, j) === sig(r, c)) { dup = true; break; }
    if (!dup) return { G, r, c }; }
  return null;
}
const pqIce = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-9 -16 L0 6 L9 -16 Z" fill="url(#l-cookie)" stroke="${PAL.cookie[3]}" stroke-width="1.4"/><circle cx="0" cy="-20" r="9" ${txF('pink')}/></g>`;
const pqTruck = (x, y) => `<g transform="translate(${x} ${y})"><rect x="0" y="-104" width="150" height="90" rx="14" ${txL('sky')}/><rect x="16" y="-90" width="70" height="44" rx="8" fill="#FFFDF8" stroke="${PAL.sky[3]}" stroke-width="1.6"/><path d="M-6 -104 h162 l-12 -22 h-138 z" ${txL('pink')}/>` + ad1T(75, -110, 'ไอศกรีม', { s: 14, c: '#fff', th: 1 }) + pqIce(52, -58) + txWheel(30, -12, 14) + txWheel(120, -12, 14) + '</g>';

Object.assign(AD1_GEN, { c8Find: i => [i, 0, i], c8Place: i => [i, 0, 0], c8Queue: i => [i, 0, i], c8Podium: i => [i, 0, i % 2] });

Object.assign(AD1_GAMES, {
  /* 253 ใครถูกล้อม? */
  c8Find(_i, _b, _m, r) { const lv = r.lv || 0, set = lv === 1 ? PQ_FR : PQ_AN, R = 5, C = lv === 2 ? 7 : 6, P = pqGrid(R, C, 8), { G } = P, tr = P.r, tc = P.c, CW = C === 7 ? 42 : 46, CH = 50, GX = 76, GY = 22, nm = k => set[k][1];
    const nb = (i, j) => [[i - 1, j, 'ข้างบน'], [i + 1, j, 'ข้างล่าง'], [i, j - 1, 'ข้างซ้าย'], [i, j + 1, 'ข้างขวา']];
    return { ready: false, init(st) { st.bad = []; st.found = false; },
      ask: st => !st.ready ? `ดูบัตร: มี${lv === 1 ? 'ผลไม้' : 'สัตว์'} 4 อย่างล้อมรอบช่อง ? หาในชั้นวางว่าอันไหนถูกล้อมอยู่ แล้วแตะอันนั้น` : st.step === 0 ? `เจอแล้ว! ${nm(G[tr][tc])}ตัวนี้อยู่ชั้นที่เท่าไร (ชั้นที่ 1 อยู่ล่างสุด)` : `นับจากข้างซ้าย ${nm(G[tr][tc])}ตัวนี้อยู่ช่องที่เท่าไร`,
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: หา${nm(G[tr][tc - 1])}ก่อน → ดูว่าข้างขวาของมันมีอะไร → ข้างบนต้องเป็น${nm(G[tr - 1][tc])} ข้างล่างต้องเป็น${nm(G[tr + 1][tc])}` : `ข้างบนต้องเป็น${nm(G[tr - 1][tc])} ข้างล่างต้องเป็น${nm(G[tr + 1][tc])}`) : st.step === 0 ? 'นับชั้นจากล่างขึ้นบน: ชั้นที่ 1, 2, 3 …' : 'นับช่องจากข้างซ้าย: ช่องที่ 1, 2, 3 …',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect x="${GX - 8}" y="${GY - 8}" width="${C * CW + 16}" height="${R * CH + 16}" rx="14" ${txL('tan')}/>`;
        G.forEach((row, i) => { s += ad1T(GX - 14, GY + i * CH + 32, `ชั้นที่ ${R - i}`, { s: 11, c: st.help && st.ready && st.step === 0 && i === tr ? '#E04D5E' : '#A87140', a: 'end', th: 1 });
          row.forEach((k, j) => { const x = GX + j * CW, y = GY + i * CH; s += `<g data-t="g${i}_${j}" class="ad1-tap"><rect x="${x + 2}" y="${y + 2}" width="${CW - 4}" height="${CH - 4}" rx="8" fill="#FFFDF8"/>${p1Art(set[k][0], x + CW / 2, y + CH - 6, Math.min(40, CW - 6))}</g>`; }); }); /* v398 (ผู้ใช้ขอ — ให้เสถียร): ของในชั้นวางนิ่ง ไม่ขยับ แตะง่าย */
        st.bad.forEach(([i, j]) => { const x = GX + j * CW, y = GY + i * CH; s += `<g class="ad1-tag"><rect x="${x + 2}" y="${y + 2}" width="${CW - 4}" height="${CH - 4}" rx="8" fill="none" stroke="#E04D5E" stroke-width="3"/><path d="M${x + 10} ${y + 12} l${CW - 20} 26 M${x + CW - 10} ${y + 12} l-${CW - 20} 26" stroke="#E04D5E" stroke-width="3" stroke-linecap="round"/></g>`; });
        if (st.found || st.ready) { nb(tr, tc).forEach(([i, j]) => { s += `<rect pointer-events="none" x="${GX + j * CW}" y="${GY + i * CH}" width="${CW}" height="${CH}" rx="8" fill="#7E6ED6" opacity=".16" stroke="#7E6ED6" stroke-width="2.4" class="tx-pop"/>`; }); const fx = GX + tc * CW, fy = GY + tr * CH; s += `<g pointer-events="none"><rect x="${fx - 2}" y="${fy - 2}" width="${CW + 4}" height="${CH + 4}" rx="9" fill="#2FBF8C" fill-opacity=".38" stroke="#1E9C70" stroke-width="4.5"/>` + p1Art(set[G[tr][tc]][0], fx + CW / 2, fy + CH - 6, Math.min(40, CW - 6)) + `<g class="tx-pop"><circle cx="${fx + CW - 4}" cy="${fy + 4}" r="11" fill="#1E9C70" stroke="#fff" stroke-width="2.4"/><path d="M${fx + CW - 9} ${fy + 4} l4 4 l7 -8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`; } /* v398: ช่องที่ถูกเป็นสีเขียวชัด + เครื่องหมายถูก */
        if (st.help && st.ready && st.step === 1) for (let j = 0; j <= tc; j++) s += txTag(GX + j * CW + CW / 2, GY + tr * CH + 8, j + 1);
        const S = 54, x0 = GX + C * CW + 40, y0 = 70, win = st.ready || st.found; s += `<rect x="${x0 - 10}" y="${y0 - 34}" width="${3 * S + 20}" height="${3 * S + 44}" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(x0 + 1.5 * S, y0 - 12, win ? 'เจอแล้ว!' : 'ใครถูกล้อมอยู่ตรงกลาง?', { s: 14, c: '#7E6ED6', th: 1 });
        for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const cx = x0 + b * S, cy = y0 + a * S, corner = a !== 1 && b !== 1, mid = a === 1 && b === 1;
          s += `<rect x="${cx + 2}" y="${cy + 2}" width="${S - 4}" height="${S - 4}" rx="8" fill="${corner ? '#EEEBF5' : mid ? '#FFF1C9' : '#FFFDF8'}" stroke="${mid ? '#F2AE2E' : '#DCD6EA'}" stroke-width="${mid ? 2.6 : 1.6}"${mid && !win ? ' stroke-dasharray="6 4"' : ''}/>`;
          if (!corner && !mid) s += p1Art(set[G[tr + a - 1][tc + b - 1]][0], cx + S / 2, cy + S - 6, 44); if (mid) s += win ? `<g class="tx-pop">${p1Art(set[G[tr][tc]][0], cx + S / 2, cy + S - 6, 44)}</g>` : ad1T(cx + S / 2, cy + S / 2 + 10, '?', { s: 28, c: '#E04D5E' }); }
        s += ad1T(x0 + 1.5 * S, 300, 'บน ล่าง ซ้าย ขวา ต้องตรงกันหมด', { s: 12, c: '#9C97B6', th: 1 });
        return s; },
      tap(t, st) { if (st.ready) return; const [i, j] = t.slice(1).split('_').map(Number); if (i === tr && j === tc) { st.found = true; st.ready = true; sfx.ok && sfx.ok(); return; }
        if (!st.bad.some(([a, b]) => a === i && b === j)) st.bad.push([i, j]);
        const MY = nb(i, j), TG = nb(tr, tc), q = Math.max(0, MY.findIndex(([a, b], n) => !G[a] || G[a][b] == null || G[a][b] !== G[TG[n][0]][TG[n][1]])), mis = MY[q], want = TG[q];
        return { bad: mis && G[mis[0]] && G[mis[0]][mis[1]] != null ? `${want[2]}ของตัวที่แตะเป็น${nm(G[mis[0]][mis[1]])} แต่ในบัตรต้องเป็น${nm(G[want[0]][want[1]])}` : `ตัวที่แตะอยู่ริมชั้นวาง ไม่มีของล้อมครบ 4 ด้าน` }; },
      solve(st) { st.found = true; }, key: () => `g${tr}_${tc}`,
      steps: [{ ans: R - tr, opts: [1, 2, 3, 4, 5] }, { ans: tc + 1, opts: fvOpts(tc + 1, 1, C) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${nm(G[tr][tc])}อยู่ชั้นที่ ${R - tr} ช่องที่ ${tc + 1} จากข้างซ้าย` }; },

  /* 251 ช่างภาพจัดฉาก */
  c8Place() { const [aE, aN] = pick([['house', 'บ้าน'], ['shop', 'ร้านค้า'], ['school', 'โรงเรียน']]), IT = shuffle([['ball', 'ลูกบอล'], ['cat', 'แมว'], ['dog', 'หมา'], ['chick', 'ลูกไก่'], ['rabbit', 'กระต่าย'], ['duck', 'เป็ด']]).slice(0, 3);
    const Z = { L: [96, 252, `ข้างซ้ายของ${aN}`], B: [316, 252, `ระหว่าง${aN}กับต้นไม้`], R: [540, 252, 'ข้างขวาของต้นไม้'], FA: [200, 296, `ข้างหน้า${aN}`], FB: [430, 296, 'ข้างหน้าต้นไม้'], HB: [452, 224, 'ข้างหลังต้นไม้'], HA: [262, 206, `ข้างหลัง${aN}`] };
    const CMD = shuffle(Object.keys(Z)).slice(0, 3), HELP = { L: 'ข้างซ้าย = ทางมือซ้ายของเรา', R: 'ข้างขวา = ทางมือขวาของเรา', B: 'ระหว่าง = อยู่ตรงกลางของสองสิ่ง', FA: 'ข้างหน้า = อยู่ใกล้เรา ไม่ถูกบัง', FB: 'ข้างหน้า = อยู่ใกล้เรา ไม่ถูกบัง', HA: 'ข้างหลัง = อยู่ไกลกว่า ถูกบังไปบางส่วน', HB: 'ข้างหลัง = อยู่ไกลกว่า ถูกบังไปบางส่วน' };
    return { ready: false, init(st) { st.k = 0; st.last = -1; },
      ask: st => st.k < 3 ? `ช่างภาพจัดฉาก: วาง${IT[st.k][1]}ไว้${Z[CMD[st.k]][2]} แตะจุดที่จะวาง` : 'จัดฉากเสร็จแล้ว ถ่ายภาพ!',
      hint: st => { const c = CMD[Math.min(st.k, 2)]; return st.wrong >= 2 ? `วิธีคิดทีละขั้น: หา${c.endsWith('A') || c === 'L' ? aN : 'ต้นไม้'}ก่อน → ${HELP[c]}` : HELP[c]; },
      draw(st) { const placed = c => { const i = CMD.indexOf(c); return i >= 0 && i < st.k ? i : -1; };
        const zone = c => { const [x, y] = Z[c], i = placed(c); if (i >= 0) { const a = p1Art(IT[i][0], x, y + 4, 52); return i === st.last ? `<g class="tx-pop">${a}</g>` : p1Move('p1-bob', a, -i); }
          return st.k < 3 ? `<g${c[0] === 'H' ? '' : ` data-t="z${c}" class="ad1-tap"`}><ellipse cx="${x}" cy="${y}" rx="32" ry="13" fill="#fff" opacity=".55" stroke="#7E6ED6" stroke-width="2.2" stroke-dasharray="6 5"/><rect x="${x - 34}" y="${y - 30}" width="68" height="46" fill="transparent"/></g>` : ''; };
        const hit = c => st.k < 3 && placed(c) < 0 ? `<g data-t="z${c}"><rect x="${Z[c][0] - 34}" y="${Z[c][1] - 22}" width="68" height="34" fill="transparent"/></g>` : ''; /* จุดข้างหลังถูกบัง: พื้นที่แตะอยู่ชั้นบน */
        let s = p1Sky({ ground: 230 }) + zone('HA') + zone('HB') + p1Art(aE, 200, 238, 150) + p1Move('p1-sway', p1Art('tree', 430, 248, 130), -1) + hit('HA') + hit('HB');
        ['L', 'B', 'R', 'FA', 'FB'].forEach(c => { s += zone(c); });
        s += `<rect x="16" y="14" width="150" height="40" rx="12" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(91, 40, `ภาพที่ ${Math.min(st.k + 1, 3)} / 3`, { s: 15, c: '#5E5883', th: 1 });
        if (st.k < 3) s += `<rect x="470" y="14" width="114" height="72" rx="12" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(527, 30, 'วางชิ้นนี้', { s: 11, c: '#9C97B6', th: 1 }) + p1Move('p1-float', p1Art(IT[st.k][0], 527, 80, 46), -.3);
        if (st.done) s += `<rect x="8" y="8" width="584" height="324" rx="18" fill="none" stroke="#fff" stroke-width="10" class="tx-pop"/>` + ad1Bubble(300, 40, 160, 'แชะ! สวยมาก');
        st.last = -1; return s; },
      tap(t, st) { if (st.k >= 3) return; const c = t.slice(1); if (c !== CMD[st.k]) return { bad: null }; st.last = st.k; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === 3) st.win = true; },
      solve(st) { st.k = 3; }, key: st => 'z' + CMD[st.k], steps: [], dots: () => [], doneMs: 1900, doneMsg: () => 'ถ่ายภาพสวยมาก! วางของถูกตำแหน่งทั้งหมด' }; },

  /* 252 แถวรถไอศกรีม */
  c8Queue(_i, _b, _m, r) { const lv = r.lv || 0, Q = shuffle(PQ_AN.slice(0, 7)).slice(0, 5), k = rnd(2, 5), sv = lv === 2 ? 2 : 1, X = rnd(sv, 4), nameAt = i => Q[i][1], X0 = rnd(sv + 1, 5) - 1;
    const pos = (i, served) => 372 - (i - served) * 68;
    return { ready: true, init(st) { st.sv = 0; st.go = false; }, onStep(st) { if (st.step === 1) { st.sv = sv; st.go = true; } },
      ask: st => st.step === 0 ? `ใครอยู่อันดับที่ ${k} ของแถว (หัวแถวอยู่ใกล้รถ · แตะในภาพก็ได้)` : `${sv === 1 ? 'คนที่ 1 ได้ไอศกรีมแล้ว' : 'คนที่ 1 และ 2 ได้ไอศกรีมแล้ว'} เดินออกจากแถว ตอนนี้${nameAt(X0)}อยู่อันดับที่เท่าไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: เริ่มนับจากตัวที่อยู่ใกล้รถที่สุด = อันดับที่ 1 แล้วนับไปทางซ้าย` : 'คนที่อยู่ใกล้รถที่สุดคืออันดับที่ 1') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ตอนนี้ใครอยู่ใกล้รถที่สุด = อันดับที่ 1 → นับไปจนถึง${nameAt(X0)}` : 'แถวขยับแล้ว นับใหม่จากหัวแถว'),
      draw(st) { let s = p1Sky({ ground: 250, gc: '#F3E6C8', gc2: '#EBDDB9' }) + pqTruck(430, 300) + `<path d="M30 318 H410" stroke="#C98E55" stroke-width="3" stroke-dasharray="8 6"/>` + ad1T(420, 332, 'หัวแถว', { s: 13, c: '#A87140', a: 'start', th: 1 });
        Q.forEach(([e], i) => { if (i < st.sv) { if (st.go) s += `<g class="fv-away">${p1Art(e, pos(i, 0), 292, 62)}</g>` + `<g class="fv-away">${pqIce(pos(i, 0) + 14, 236)}</g>`; return; }
          const a = p1Art(e, pos(i, st.sv), 292, 62), mv = st.go ? `<g class="sx-in" style="--fx:${-68 * st.sv}px;--fy:0px">${a}</g>` : p1Move('p1-bob', a, -i * .4);
          s += `<g data-t="a${i}" class="ad1-tap"><rect x="${pos(i, st.sv) - 32}" y="226" width="64" height="70" fill="transparent"/>${mv}</g>`;
          if (st.help) s += txTag(pos(i, st.sv), 222, i - st.sv + 1); });
        if (st.go) s += ad1T(300, 40, 'แถวขยับไปข้างหน้า', { s: 16, c: '#7E6ED6', th: 1 }); st.go = false;
        return s; },
      tap(t, st) { if (st.step !== 0) return 'ข้อนี้ตอบด้วยปุ่มด้านข้างนะ'; return { pick: nameAt(+t.slice(1)) }; },
      steps: [{ ans: nameAt(k - 1), opts: Q.map(q => q[1]), pick: true }, { ans: X0 - sv + 1, opts: fvOpts(X0 - sv + 1, 1, 5 - sv) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ตอนนี้${nameAt(X0)}อยู่อันดับที่ ${X0 - sv + 1}` }; },

  /* 254 พิธีมอบเหรียญ */
  c8Podium(_i, _b, _m, r) { const T = shuffle([['ทีมแดง', 'red', 'cat'], ['ทีมฟ้า', 'sky', 'rabbit'], ['ทีมเขียว', 'mint', 'frog']]);
    let S; do { S = T.map(() => [rnd(1, 9), rnd(1, 9)]); } while (new Set(S.map(([a, b]) => a + b)).size < 3 || Math.max(...S.map(([a, b]) => a + b)) - Math.min(...S.map(([a, b]) => a + b)) > 6);
    const tot = S.map(([a, b]) => a + b), order = [0, 1, 2].sort((p, q) => tot[q] - tot[p]), PD = [[419, 196], [349, 226], [489, 244]];
    return { ready: false, init(st) { st.on = []; st.last = -1; },
      ask: st => `โยนห่วง 2 รอบ รวมคะแนนแต่ละทีม แล้วแตะทีมให้ขึ้นแท่น อันดับที่ ${Math.min(st.on.length + 1, 3)}`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: บวกคะแนน 2 รอบของทุกทีม → ทีมที่คะแนนรวมมากที่สุดที่ยังเหลือ ขึ้นอันดับถัดไป` : 'รวมคะแนนก่อน คะแนนรวมมากกว่าได้อันดับดีกว่า',
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect y="290" width="600" height="50" fill="#EFE6D6"/><rect x="16" y="14" width="300" height="190" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(166, 40, 'ตารางคะแนนโยนห่วง', { s: 15, c: '#7E6ED6', th: 1 }) + ad1T(166, 192, 'รอบที่ 1 + รอบที่ 2', { s: 12, c: '#9C97B6', th: 1 });
        T.forEach(([n, k, e], i) => { const y = 72 + i * 44, on = st.on.includes(i), show = on || st.help || st.done;
          s += `<g${on ? '' : ` data-t="t${i}" class="ad1-tap${st.help ? '' : ''}"`}><rect x="24" y="${y - 26}" width="284" height="38" rx="10" fill="${on ? '#DDF5EA' : 'transparent'}"/><circle cx="40" cy="${y - 6}" r="10" ${txF(k)}/>` + ad1T(58, y, n, { s: 15, a: 'start', th: 1 }) + ad1T(166, y, `${S[i][0]} + ${S[i][1]}`, { s: 16 }) + ad1T(250, y, show ? `= ${tot[i]}` : '= ?', { s: 16, c: show ? '#1E9C70' : '#E04D5E' }) + '</g>'; });
        s += `<rect x="384" y="${PD[0][1]}" width="70" height="${290 - PD[0][1]}" rx="6" ${txL('yellow')}/><rect x="314" y="${PD[1][1]}" width="70" height="${290 - PD[1][1]}" rx="6" ${txL('grey')}/><rect x="454" y="${PD[2][1]}" width="70" height="${290 - PD[2][1]}" rx="6" ${txL('orange')}/>` + ad1T(419, 252, '1', { s: 30, c: '#fff' }) + ad1T(349, 270, '2', { s: 26, c: '#fff' }) + ad1T(489, 280, '3', { s: 24, c: '#fff' });
        st.on.forEach((ti, j) => { const [x, y] = PD[j], a = p1Art(T[ti][2], x, y + 2, 58); s += j === st.last ? `<g class="tx-pop">${a}</g>` : p1Move('p1-bob', a, -j); s += `<circle cx="${x + 18}" cy="${y + 24}" r="13" ${txF(['yellow', 'grey', 'orange'][j])}/>` + ad1T(x + 18, y + 29, j + 1, { s: 13, c: '#fff' }); });
        for (let j = st.on.length; j < 3; j++) { const [x, y] = PD[j]; s += `<rect x="${x - 27}" y="${y - 58}" width="54" height="54" rx="10" fill="none" stroke="#C9C3DD" stroke-width="2" stroke-dasharray="6 5"/>` + ad1T(x, y - 22, '?', { s: 22, c: '#9C97B6' }); }
        s += `<rect x="540" y="230" width="44" height="60" rx="6" ${txL('tan')}/>` + [0, 1, 2].map(i => `<line x1="${548 + i * 14}" y1="230" x2="${548 + i * 14}" y2="196" stroke="${PAL.tan[3]}" stroke-width="4"/>` + p1Move('p1-float', `<ellipse cx="${548 + i * 14}" cy="${222 - i * 4}" rx="9" ry="3.4" fill="none" stroke="${['#E5505E', '#3F8BDB', '#26A97B'][i]}" stroke-width="3"/>`, -i)).join('') + ad1T(562, 306, 'โยนห่วง', { s: 12, c: '#A87140', th: 1 });
        st.last = -1; return s; },
      tap(t, st) { const i = +t.slice(1); if (st.on.includes(i)) return; if (i !== order[st.on.length]) return { bad: null }; st.on.push(i); st.last = st.on.length - 1; sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === 3) st.win = true; },
      solve(st) { st.on = order.slice(); }, key: st => 't' + order[st.on.length], steps: [], dots: () => [], doneMs: 1900,
      revealMsg: () => 'อันดับคือ ' + order.map((i, j) => `${j + 1}. ${T[i][0]} (${tot[i]})`).join(' '), doneMsg: () => `ยินดีด้วย! ${order.map((i, j) => `อันดับที่ ${j + 1} ${T[i][0]}`).join(' · ')}` }; }
});
