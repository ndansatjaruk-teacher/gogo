/* =========================================================
   v385 (ผู้ใช้ขอ: ทำเกมเสริมแนวเชาวน์ของบทที่เหลือใน ป.2 ทีละบท)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 8 การวัดปริมาตร (ด่าน 981–989) · ธีมชายหาดตวงน้ำ · Q.addPlay · คำนำหน้า bvl · ชนิดเกม c2l*
   981 c2lCups   เทใส่แก้วทีละแก้ว นับได้กี่แก้ว · สองอย่างเทียบกัน · แก้วใหญ่/แก้วเล็ก ได้จำนวนไม่เท่ากันแต่น้ำเท่ากัน
   982 c2lScoop  ตักแล้วต้องปาด (ตักซ้อนตอนพูน = ผิด) → นับช้อน · ถ้าช้อนเล็กลง / ตักพูน จะนับได้มากขึ้นหรือน้อยลง
   983 c2lTank   เทหรือตักออกทีละลิตรให้ตรงขีด · ด่านยากขีดบอกเลขแค่ 2 4 6 …
   984 c2lOne    แตะของที่จุมากกว่า / น้อยกว่า 1 ลิตร · ด่านยากเทขวด 1 ลิตรลงภาชนะ ล้นหรือไม่เต็ม
   985 c2lCmp    ถังไหนมากกว่า กี่ลิตร · ถังไหนน้อยที่สุด · เทให้สองถังเท่ากัน
   986 c2lSpoon  เทช้อนชาลงช้อนโต๊ะ (1 ช้อนโต๊ะ = 3 ช้อนชา) · สูตรขนม · 5 ช้อนชา กับ 2 ช้อนโต๊ะ ใครใส่มากกว่า
   987 c2lCap    เติมโอ่งแล้วกด “เต็มแล้ว” ให้ทันเวลา → ความจุ · โอ่งเหมือนกัน 3 ใบ ปริมาตรต่างกัน ความจุเท่ากัน
   988 c2lWhich  เทน้ำจากใบหนึ่งลงอีกใบ ล้นหรือไม่เต็ม → ใบไหนจุมากกว่า · เรียงความจุ · ตักถังเล็กกี่ครั้งเต็มโอ่ง
   989 c2lStory  ร้านน้ำมะพร้าว: เลือกประโยคสัญลักษณ์ (รวม / เหลือ / ต้องเติมอีก) แล้วหาคำตอบ
   ภาชนะใช้รูปทรง V_BODY ของ p2v.js (วาดใหม่ใน SVG 600×340 ด้วย bvlCont) · ไฟล์นี้อยู่หลัง p2vd.js
   ========================================================= */
let bvlUid = 0;
const bvlCl = v => Math.max(0, Math.min(1, v));
/* ภาชนะในกรอบ 64×80 ย่อ/ขยาย sc เท่า วางมุมซ้ายบนที่ (x, y) · o: col, marks (จำนวนขีด), every (ใส่เลขทุก ๆ กี่ขีด, 0 = ไม่ใส่), ls (ขนาดเลข), heap, spill */
function bvlCont(kind, x, y, sc, lvl, o = {}) { const id = 'bvc' + (++bvlUid), top = V_TOP[kind], bot = V_BOT[kind], yy = bot - (bot - top) * bvlCl(lvl), col = o.col || '#7FC8F0', ns = 'vector-effect="non-scaling-stroke"';
  let s = `<g transform="translate(${x} ${y}) scale(${sc})"><defs><clipPath id="${id}"><path d="${V_BODY[kind]}"/></clipPath></defs><path d="${V_BODY[kind]}" fill="${kind === 'sack' ? '#F3E3C2' : '#F4FBFF'}"/><g clip-path="url(#${id})"><rect x="0" y="${yy}" width="64" height="${81 - yy}" fill="${col}"/>${lvl > 0 && lvl < 1 ? `<rect x="0" y="${yy}" width="64" height="1.4" fill="#fff" opacity=".55"/>` : ''}</g>`;
  if (o.heap && V_EDGE[kind]) s += `<path d="M${V_EDGE[kind][0]} ${top} Q32 ${top - 15} ${V_EDGE[kind][1]} ${top} Z" fill="${col}" stroke="#6E6290" stroke-width="2" ${ns}/>`;
  const mk = [], MX = kind === 'tank' ? [47, 55, 58] : kind === 'jar' ? [26, 34, 37] : [38, 46, 49]; if (o.marks) for (let k = 1; k <= o.marks; k++) { const my = bot - (bot - top) * k / o.marks; s += `<path d="M${MX[0]} ${my} H${MX[1]}" stroke="#2B2550" stroke-width="${k % (o.every || 1) ? 1.4 : 2.4}" ${ns}/>`; if (o.every !== 0 && (!o.every || k % o.every === 0)) mk.push([k, my]); }
  s += `<path d="${V_BODY[kind]}" fill="none" stroke="#6E6290" stroke-width="3" stroke-linejoin="round" ${ns}/>`;
  if (kind === 'tank' && !o.marks) s += `<path d="M14 16 Q32 -6 50 16" fill="none" stroke="#6E6290" stroke-width="2.6" ${ns}/>`;
  if (kind === 'scoop') s += `<rect x="44" y="50" width="18" height="6" rx="3" fill="#C9B8FF" stroke="#6E6290" stroke-width="2" ${ns}/>`;
  if (o.spill) s += `<path d="M${V_EDGE[kind] ? V_EDGE[kind][1] : 48} ${top} q6 2 6 12 q0 6 -2 10" fill="none" stroke="${col}" stroke-width="3" ${ns}/><circle cx="${(V_EDGE[kind] ? V_EDGE[kind][1] : 48) + 5}" cy="${top + 30}" r="2.4" fill="${col}"/><circle cx="${(V_EDGE[kind] ? V_EDGE[kind][0] : 16) - 4}" cy="${top + 18}" r="2.2" fill="${col}"/><path d="M${V_EDGE[kind] ? V_EDGE[kind][0] : 16} ${top} q-5 2 -5 10" fill="none" stroke="${col}" stroke-width="3" ${ns}/>`;
  s += '</g>'; mk.forEach(([k, my]) => { s += ad1T(x + MX[2] * sc, y + my * sc + (o.ls || 14) * .36, k, { s: o.ls || 14, a: 'start', c: '#2B2550' }); }); return s; }
/* ช้อนชา / ช้อนโต๊ะ: ตักน้ำเต็ม frac */
function bvlSpoon(x, y, r, frac, col) { const id = 'bvs' + (++bvlUid); return `<rect x="${x + r * .85}" y="${y - r * .12}" width="${r * 2.1}" height="${r * .24}" rx="${r * .12}" fill="#C9C3E3" stroke="#6E6290" stroke-width="2"/><defs><clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .62}"/></clipPath></defs><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#F4F2FB"/><rect clip-path="url(#${id})" x="${x - r}" y="${y + r * .62 - r * 1.24 * bvlCl(frac)}" width="${r * 2}" height="${r * 1.24}" fill="${col}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .62}" fill="none" stroke="#6E6290" stroke-width="2.5"/>`; }
const bvlBtn = (t, x, y, w, h, txt, col = '#2F7BC0', s = 18) => `<g data-t="${t}" class="ad1-tap"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${col}"/>${ad1T(x + w / 2, y + h / 2 + s * .36, txt, { s, c: '#fff', th: 1 })}</g>`;
const BVL_LIQ = [['jug', 'น้ำมะพร้าว', '#D8EFC4'], ['carton', 'น้ำส้ม', '#FFB534'], ['bottle', 'น้ำแตงโม', '#F47A86'], ['jar', 'ชาเย็น', '#E07B3C'], ['jug', 'น้ำใบเตย', '#7BC67E']];
const BVL_DRY = [['ถั่วแดง', '#B33A3A'], ['เมล็ดกาแฟ', '#6B4426'], ['เมล็ดพืช', '#8C6B3E'], ['ทรายสี', '#F2AE2E']];
const bvlNum = (ans, cand, hi = 100) => ({ ans, opts: bqOpts(ans, cand, 0, hi) });

Object.assign(AD1_GEN, Object.fromEntries(['c2lCups', 'c2lScoop', 'c2lTank', 'c2lOne', 'c2lCmp', 'c2lSpoon', 'c2lCap', 'c2lWhich', 'c2lStory'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 981 เทใส่แก้ว */
  c2lCups(_i, _b, _m, r) { const lv = r.lv || 0, [S1, S2] = shuffle(BVL_LIQ.slice()), k = rnd(2, 3);
    let a = rnd(2, 7), b = rnd(2, 7); while (b === a) b = rnd(2, 7);
    const P = lv === 0 ? [{ S: S1, n: rnd(3, 7), big: 1 }] : lv === 1 ? [{ S: S1, n: a, big: 1 }, { S: S2, n: b, big: 1 }] : [{ S: S1, n: k, big: 1, who: 'พี่ · แก้วใหญ่' }, { S: S1, n: 2 * k, big: 0, who: 'น้อง · แก้วเล็ก' }];
    const more = a > b ? S1[1] : S2[1], sR = 'แก้วเล็กจุน้อยกว่า จึงต้องใช้หลายแก้ว';
    const steps = lv === 0 ? [bvlNum(P[0].n, [P[0].n + 1, P[0].n - 1], 20)] : lv === 1 ? [{ ans: more, opts: shuffle([S1[1], S2[1]]), wide: true }, bvlNum(Math.abs(a - b), [a + b, Math.abs(a - b) + 1], 20)]
      : [{ ans: 'เท่ากัน', opts: ['ของพี่มากกว่า', 'เท่ากัน', 'ของน้องมากกว่า'], wide: true }, { ans: sR, opts: shuffle([sR, 'น้องเทน้ำเพิ่มลงในเหยือก', 'แก้วเล็กจุมากกว่าแก้วใหญ่']), wide: true, cls: 'bl-long' }];
    return { ready: false, init(st) { st.ph = 0; st.k = 0; },
      ask: st => !st.ready ? (lv === 2 ? (st.ph === 0 ? `พี่ตวง${S1[1]}ด้วยแก้วใหญ่ — แตะ “เท” จนหมดเหยือก` : `เติม${S1[1]}ให้เต็มเท่าเดิม น้องตวงด้วยแก้วเล็ก — แตะ “เท”`) : `ตวง${P[st.ph].S[1]}ด้วยแก้ว — แตะ “เท” ทีละแก้วจนหมด`)
        : st.done ? (lv === 2 ? 'จำนวนแก้วต่างกันเพราะแก้วขนาดไม่เท่ากัน' : 'ถูกต้อง!') : lv === 0 ? `${S1[1]}ตวงได้กี่แก้ว` : lv === 1 ? (st.step === 0 ? 'ของเหลวใดมีปริมาตรมากกว่า' : 'มากกว่ากันกี่แก้ว') : (st.step === 0 ? `${S1[1]}ของพี่กับของน้อง ใครมีมากกว่า` : 'ทำไมนับจำนวนแก้วได้ไม่เท่ากัน'),
      hint: st => !st.ready ? 'แตะ “เท” ไปเรื่อย ๆ จนเหยือกหมด' : lv === 0 ? 'นับแก้วที่มีน้ำ' : lv === 1 ? 'ใช้แก้วขนาดเดียวกัน — ได้หลายแก้วกว่า = มากกว่า' : 'เทจากเหยือกเดียวกันที่เต็มเท่ากัน',
      draw(st) { const cur = P[Math.min(st.ph, P.length - 1)], lvl = st.ready ? 0 : .9 * (1 - st.k / cur.n);
        let s = bhSand() + bvlCont(cur.S[0], 22, 44, 1.9, lvl, { col: cur.S[2] }) + ad1T(83, 222, cur.S[1], { s: 16, th: 1 });
        P.forEach((p, j) => { if (j > st.ph && !st.ready) return; const n = j < st.ph || st.ready ? p.n : st.k, y0 = P.length === 1 ? 110 : 54 + j * 128, sc = p.big ? .85 : .62, dx = p.big ? 56 : 46;
          s += ad1T(196, y0 - 10, p.who || p.S[1], { s: 15, th: 1, a: 'start', c: '#6B3E12' });
          for (let i = 0; i < n; i++) s += `<g class="tx-pop">${bvlCont('glass', 190 + i * dx, y0 + (p.big ? 0 : 18), sc, .85, { col: p.S[2] })}</g>`;
          if (j === st.ph && !st.ready) s += `<g opacity=".45">${bvlCont('glass', 190 + n * dx, y0 + (p.big ? 0 : 18), sc, 0)}</g>`; });
        if (!st.ready) s += bvlBtn('go', 13, 250, 140, 58, 'เท 1 แก้ว');
        return s; },
      tap(t, st) { if (st.ready || t !== 'go') return; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === P[st.ph].n) { if (st.ph < P.length - 1) { st.ph++; st.k = 0; } else st.ready = true; } },
      key: () => 'go', solve(st) { st.ph = P.length - 1; st.k = P[st.ph].n; st.ready = true; },
      steps, dots: () => [], doneMsg: () => lv === 0 ? `ถูกต้อง! ${S1[1]}ตวงได้ ${P[0].n} แก้ว` : lv === 1 ? `ถูกต้อง! ${more}มากกว่า ${Math.abs(a - b)} แก้ว` : `ถูกต้อง! น้ำเท่ากัน — แก้วใหญ่ ${k} แก้ว = แก้วเล็ก ${2 * k} แก้ว` }; },

  /* 982 ตักแล้วปาด */
  c2lScoop(_i, _b, _m, r) { const lv = r.lv || 0, [G, col] = pick(BVL_DRY), N = lv === 0 ? rnd(3, 5) : lv === 1 ? rnd(4, 6) : rnd(4, 7);
    const O = [`น้อยกว่า ${N} ช้อน`, `${N} ช้อนเท่าเดิม`, `มากกว่า ${N} ช้อน`], q2 = lv === 1 ? 'ถ้าใช้ช้อนที่เล็กกว่านี้ตวง จะนับได้กี่ช้อน' : 'ถ้าตักพูนทุกครั้งแต่ไม่ปาด จะนับได้กี่ช้อน', a2 = lv === 1 ? O[2] : O[0];
    return { ready: false, init(st) { st.n = 0; st.heap = false; },
      ask: st => !st.ready ? `ตวง${G}ในกระสอบด้วยช้อนตวง — ตักแล้ว<b>ปาด</b>ทุกครั้ง จนหมดกระสอบ` : st.done ? `${G}ตวงได้ ${N} ช้อน` : st.step === 0 ? `${G}ตวงได้กี่ช้อน` : q2,
      hint: st => !st.ready ? (st.heap ? 'ช้อนพูนอยู่ — แตะ “ปาด” ให้เรียบก่อน' : 'แตะ “ตัก”') : st.step === 0 ? 'นับช้อนที่เรียงไว้ด้านล่าง' : lv === 1 ? 'ช้อนเล็ก ตักได้ทีละน้อย ต้องตักหลายครั้งขึ้น' : 'ตักพูน ได้ทีละมากขึ้น จึงหมดเร็วขึ้น',
      draw(st) { let s = bhSand() + bvlCont('sack', 18, 46, 1.8, st.ready ? 0 : .9 * (1 - st.n / N), { col }) + ad1T(76, 210, G, { s: 16, th: 1 });
        s += bvlCont('scoop', 150, -50, 2.8, st.heap ? 1 : 0, { col, heap: st.heap }) + (st.heap ? ad1T(240, 30, 'พูน!', { s: 17, th: 1, c: '#E5487A' }) : '');
        for (let i = 0; i < st.n; i++) s += `<g class="tx-pop">${bvlCont('scoop', 150 + i * 62, 186, 1.1, 1, { col })}</g>`;
        s += `<path d="M150 272 H590" stroke="#C99A2E" stroke-width="3"/>` + ad1T(370, 300, 'ช้อนที่ตวงแล้ว', { s: 14, th: 1, c: '#6B3E12' });
        if (!st.ready) s += bvlBtn('go', 420, 46, 150, 58, 'ตัก', '#2F7BC0', 20) + bvlBtn('lv', 420, 120, 150, 58, 'ปาดให้เรียบ', st.heap ? '#E5487A' : '#B9B3D3', 18);
        return s; },
      tap(t, st) { if (st.ready) return; if (t === 'go') { if (st.heap) return { bad: 'ช้อนยังพูนอยู่ — ต้องปาดให้เรียบก่อน แต่ละช้อนจึงเท่ากัน' }; st.heap = true; sfx.pop && sfx.pop(3); return; }
        if (t === 'lv') { if (!st.heap) return { bad: 'ยังไม่ได้ตัก — แตะ “ตัก” ก่อน' }; st.heap = false; st.n++; sfx.pop && sfx.pop(st.n + 3); if (st.n === N) st.ready = true; } },
      key: st => st.heap ? 'lv' : 'go', solve(st) { st.n = N; st.heap = false; st.ready = true; },
      steps: lv === 0 ? [bvlNum(N, [N + 1, N - 1], 20)] : [bvlNum(N, [N + 1, N - 1], 20), { ans: a2, opts: O, wide: true }], dots: () => [],
      doneMsg: () => lv === 0 ? `ถูกต้อง! ${G}ตวงได้ ${N} ช้อน` : lv === 1 ? 'ถูกต้อง! ช้อนเล็กลง → นับได้มากขึ้น' : 'ถูกต้อง! ตักพูน → นับได้น้อยลง และไม่แม่นยำ' }; },

  /* 983 เติมถังให้ตรงขีด */
  c2lTank(_i, _b, _m, r) { const lv = r.lv || 0, a0 = lv === 1 ? rnd(2, 4) : 0, T = lv === 0 ? rnd(3, 7) : lv === 1 ? a0 + rnd(3, 5) : pick([3, 5, 7, 9]), ev = lv === 2 ? 2 : 1;
    const step = lv === 0 ? { ...bvlNum(T + 2, [T, T + 1, T + 3], 20), q: `ถ้าเทเพิ่มอีก 2 ลิตร จะมีน้ำกี่ลิตร` } : lv === 1 ? { ...bvlNum(T - a0, [T, a0, T - a0 + 1], 20), q: 'เติมน้ำลงไปกี่ลิตร' } : { ...bvlNum(10 - T, [T, 10 - T + 1, 10 - T - 1], 20), q: 'ถังจุ 10 ลิตร ต้องเติมอีกกี่ลิตรจึงจะเต็ม' };
    return { ready: false, init(st) { st.v = a0; },
      ask: st => !st.ready ? `${a0 ? `ถังมีน้ำอยู่แล้ว ` : ''}เติมน้ำให้ได้ ${T} ลิตร (ดูขีดข้างถัง) แล้วแตะ “ได้แล้ว”` : st.done ? `ถูกต้อง!` : step.q,
      hint: st => !st.ready ? (lv === 2 ? 'ขีดที่ไม่มีเลขอยู่ระหว่างเลขสองตัว เช่น ระหว่าง 4 กับ 6 คือ 5' : 'ผิวน้ำต้องตรงขีดของเลขที่ต้องการ') : lv === 1 ? `ตอนแรก ${a0} ลิตร ตอนนี้ ${T} ลิตร → ${T} − ${a0}` : lv === 0 ? `${T} + 2` : `10 − ${T}`,
      draw(st) { let s = bhSand() + bvlCont('tank', 60, 20, 3.6, st.v / 10, { col: '#7FC8F0', marks: 10, every: ev, ls: 17 }) + bhSign(470, 44, 220, `เติมให้ได้ ${T} ลิตร`, { s: 18, th: 1, f: '#fff', st: '#2F7BC0', c: '#1F5F94' });
        if (lv === 1 && st.ready) s += qzTag(470, 300, `ตอนแรก ${a0} ลิตร`, { s: 16, ...QZ_BLU, w: 170 });
        if (!st.ready) s += bvlBtn('p', 360, 100, 116, 62, 'เท 1 ลิตร', '#2F7BC0', 17) + bvlBtn('m', 486, 100, 104, 62, 'ตักออก', '#8C84A8', 17) + bvlBtn('go', 386, 186, 180, 58, 'ได้แล้ว', '#1E9C70', 19);
        return s; },
      tap(t, st) { if (st.ready) return; if (t === 'p') { if (st.v >= 10) return { bad: 'ถังเต็มแล้ว' }; st.v++; sfx.pop && sfx.pop(3); return; } if (t === 'm') { if (st.v > 0) st.v--; return; }
        if (t === 'go') { if (st.v !== T) return { bad: `น้ำในถังตอนนี้ ${st.v} ลิตร ยังไม่ใช่ ${T} ลิตร` }; st.ready = true; sfx.pop && sfx.pop(6); } },
      key: st => st.v < T ? 'p' : st.v > T ? 'm' : 'go', solve(st) { st.v = T; st.ready = true; },
      steps: [{ ans: step.ans, opts: step.opts }], dots: () => [], doneMsg: () => `ถูกต้อง! ${step.q.replace(/^ถังจุ 10 ลิตร /, '')} ${step.ans} ลิตร` }; },

  /* 984 มากกว่าหรือน้อยกว่า 1 ลิตร */
  c2lOne(_i, _b, _m, r) { const lv = r.lv || 0;
    const MORE = [['tank', 'ถังน้ำ'], ['basin', 'กะละมัง'], ['jar', 'โอ่ง'], ['A:bathtub', 'อ่างอาบน้ำ']].filter(x => x[0].slice(0, 2) !== 'A:' || ART[x[0].slice(2)]), LESS = [['scoop', 'ช้อนตวง'], ['A:can', 'กระป๋องน้ำอัดลม'], ['A:milk', 'กล่องนมเล็ก'], ['glass', 'แก้วน้ำ'], ['A:coconut', 'ลูกมะพร้าว'], ['cup', 'ถ้วยกาแฟ']];
    const want = lv === 0 ? 'more' : 'less', I = lv < 2 ? shuffle([...shuffle(MORE.slice()).slice(0, lv === 0 ? 2 : 3).map(x => [...x, 1]), ...shuffle(LESS.slice()).slice(0, lv === 0 ? 4 : 3).map(x => [...x, 0])]) : [];
    const R = I.map((x, j) => (want === 'more') === !!x[2] ? j : -1).filter(j => j >= 0);
    const ovA = rnd(0, 1), kS = pick(['glass', 'bowl', 'cup']), kL = pick(['jug', 'basin', 'tank']), [kA, kB] = ovA ? [kS, kL] : [kL, kS], big = ovA ? 'ข' : 'ก';
    return { ready: lv < 2 ? false : false, init(st) { st.on = []; st.pA = 0; st.pB = 0; },
      ask: st => lv < 2 ? (st.win ? 'ถูกต้อง!' : `แตะทุกอย่างที่ใส่น้ำได้${want === 'more' ? 'มากกว่า' : 'น้อยกว่า'} 1 ลิตร (${st.on.length}/${R.length})`)
        : !st.ready ? 'เทน้ำจากขวด 1 ลิตรลงในภาชนะ ก และ ข — แตะที่ภาชนะ' : st.done ? `ภาชนะ ${big} จุมากกว่า 1 ลิตร` : st.step === 0 ? 'ภาชนะใดมีความจุมากกว่า 1 ลิตร' : `ความจุของภาชนะ ${ovA ? 'ก' : 'ข'} … 1 ลิตร`,
      hint: st => lv < 2 ? 'นึกถึงขวดน้ำดื่ม 1 ลิตร — ใส่ได้หลายขวดหรือไม่ถึงขวด' : !st.ready ? 'แตะภาชนะ ก แล้วแตะภาชนะ ข' : 'น้ำล้น = ใส่ได้ไม่ถึง 1 ลิตร · ไม่เต็ม = ใส่ได้มากกว่า 1 ลิตร',
      draw(st) { let s = bhSand();
        if (lv < 2) { I.forEach(([k, n], j) => { const cx = 110 + (j % 3) * 190, cy = 92 + Math.floor(j / 3) * 150, on = st.on.includes(j) || st.win && R.includes(j);
            s += `<g data-t="i${j}" class="ad1-tap"><rect x="${cx - 86}" y="${cy - 72}" width="172" height="136" rx="14" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}"/>`
              + (k.slice(0, 2) === 'A:' ? p1Art(k.slice(2), cx, cy - 4, 56) : (sz => bvlCont(k, cx - 32 * sz, cy + 30 - 80 * sz, sz, .7, { col: '#9AD0F5' }))(I[j][2] ? 1.15 : .72)) + ad1T(cx, cy + 52, n, { s: 15, th: 1 }) + '</g>'; }); return s; }
        s += bvlCont('bottle', 268, 8, 1, st.pA && st.pB ? 0 : .95, { col: '#7FC8F0' }) + qzTag(300, 104, 'ขวด 1 ลิตร', { s: 14, ...QZ_BLU, w: 110 });
        [[kA, 'ก', st.pA, ovA, 70], [kB, 'ข', st.pB, !ovA, 390]].forEach(([k, n, p, ov, x], j) => { s += `<g data-t="${j ? 'b' : 'a'}" class="ad1-tap"><rect x="${x - 16}" y="120" width="172" height="200" rx="14" fill="#FFFDF6" stroke="${p ? (ov ? '#E5487A' : '#1E9C70') : '#E8DDB5'}" stroke-width="3"/>`
          + bvlCont(k, x + 8, 132, 1.9, p ? (ov ? 1 : .55) : 0, { col: '#7FC8F0', spill: p && ov }) + ad1T(x + 70, 306, `ภาชนะ ${n}${p ? (ov ? ' · ล้น!' : ' · ไม่เต็ม') : ''}`, { s: 15, th: 1, c: p ? (ov ? '#C2185B' : '#1E7A55') : '#2B2550' }) + '</g>'; });
        return s; },
      tap(t, st) { if (lv < 2) { if (st.win) return; const j = +t.slice(1); if (st.on.includes(j)) return; if (!R.includes(j)) return { bad: `${I[j][1]}ใส่น้ำได้${I[j][2] ? 'มากกว่า' : 'น้อยกว่า'} 1 ลิตร` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === R.length) st.win = true; return; }
        if (st.ready) return; if (t === 'a') st.pA = 1; if (t === 'b') st.pB = 1; sfx.pop && sfx.pop(4); if (st.pA && st.pB) st.ready = true; },
      key: st => lv < 2 ? 'i' + R.find(j => !st.on.includes(j)) : !st.pA ? 'a' : 'b', solve(st) { if (lv < 2) { st.on = R.slice(); st.win = true; } else { st.pA = st.pB = 1; st.ready = true; } },
      steps: lv < 2 ? [] : [{ ans: `ภาชนะ ${big}`, opts: ['ภาชนะ ก', 'ภาชนะ ข'], wide: true }, { ans: 'น้อยกว่า', opts: VCW.slice(), wide: true }], dots: () => [], doneMs: 1800,
      revealMsg: () => lv < 2 ? I.filter((_, j) => R.includes(j)).map(x => x[1]).join(' ') : `ภาชนะ ${big}`, doneMsg: () => lv < 2 ? `ถูกต้อง! ${I.filter((_, j) => R.includes(j)).map(x => x[1]).join(' ')}` : `ถูกต้อง! ภาชนะ ${big} จุมากกว่า 1 ลิตร` }; },

  /* 985 เทียบถัง */
  c2lCmp(_i, _b, _m, r) { const lv = r.lv || 0, N = lv === 1 ? 3 : 2, NM = ['ก', 'ข', 'ค'], COL = shuffle(['#7FC8F0', '#FFB534', '#F47A86', '#7BC67E']);
    let V = []; if (lv === 2) { const d = pick([2, 4, 6]), b = rnd(1, 9 - d); V = [b + d, b]; } else { while (V.length < N) { const v = rnd(2, 9); if (!V.includes(v)) V.push(v); } }
    const tgt = lv === 0 ? V.indexOf(Math.max(...V)) : V.indexOf(Math.min(...V)), V0 = V.slice(), d0 = V0[0] - V0[1];
    const steps = lv === 0 ? [bvlNum(Math.abs(V[0] - V[1]), [V[0] + V[1], Math.max(...V)], 20)] : lv === 1 ? [bvlNum(Math.max(...V) - Math.min(...V), [Math.max(...V), Math.min(...V) + 1], 20)] : [bvlNum((V0[0] + V0[1]) / 2, [V0[0], V0[1], d0], 20), bvlNum(d0 / 2, [d0, d0 + 1], 20)];
    return { ready: false, init(st) { st.v = V0.slice(); },
      ask: st => !st.ready ? (lv === 0 ? 'ถังไหนมีน้ำมากกว่า (แตะ)' : lv === 1 ? 'ถังไหนมีน้ำน้อยที่สุด (แตะ)' : 'เทน้ำทีละ 1 ลิตร ให้สองถังมีน้ำเท่ากัน') : st.done ? 'ถูกต้อง!' : lv === 0 ? 'มากกว่ากันกี่ลิตร' : lv === 1 ? 'ถังที่มากที่สุดมากกว่าถังที่น้อยที่สุดกี่ลิตร' : st.step === 0 ? 'ตอนนี้แต่ละถังมีน้ำกี่ลิตร' : 'เทจากถัง ก ไปถัง ข กี่ลิตร',
      hint: st => !st.ready ? (lv === 2 ? 'เทจากถังที่มีมากกว่าไปถังที่มีน้อยกว่า' : 'อ่านเลขที่ขีดตรงผิวน้ำของแต่ละถัง') : lv === 2 ? (st.step === 0 ? 'อ่านขีดของถังใดถังหนึ่ง' : `ถัง ก จาก ${V0[0]} เหลือ ${(V0[0] + V0[1]) / 2}`) : 'ลบจำนวนลิตรที่มากด้วยจำนวนลิตรที่น้อย',
      draw(st) { let s = bhSand(); const W = N === 3 ? [26, 218, 410] : [70, 350], sc = N === 3 ? 2.5 : lv === 2 ? 2.3 : 2.7;
        st.v.forEach((v, j) => { const x = W[j], on = st.ready && lv < 2 && j === tgt;
          s += `<g data-t="k${j}" class="ad1-tap"><rect x="${x - 10}" y="16" width="${64 * sc + 30}" height="${80 * sc + 30}" rx="14" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}" opacity=".9"/>` + bvlCont('tank', x, 22, sc, v / 10, { col: COL[j], marks: 10, ls: 13 }) + '</g>'
            + ad1T(x + 32 * sc, 80 * sc + 72, `ถัง ${NM[j]}${st.ready || st.done ? ` · ${v} ลิตร` : ''}`, { s: 16, th: 1 }); });
        if (lv === 2 && !st.ready) s += bvlBtn('ab', 40, 284, 250, 50, 'เท ก → ข 1 ลิตร', '#2F7BC0', 17) + bvlBtn('ba', 310, 284, 250, 50, 'เท ข → ก 1 ลิตร', '#8C84A8', 17);
        return s; },
      tap(t, st) { if (st.ready) return;
        if (lv === 2) { if (t === 'ba') return { bad: 'ถัง ข มีน้อยกว่าอยู่แล้ว เทออกจะยิ่งต่างกันมากขึ้น' }; if (t !== 'ab') return; st.v[0]--; st.v[1]++; sfx.pop && sfx.pop(4); if (st.v[0] === st.v[1]) st.ready = true; return; }
        const j = +t.slice(1); if (j !== tgt) return { bad: `ถัง ${NM[j]} มี ${V[j]} ลิตร — ${lv === 0 ? 'ยังไม่ใช่ถังที่มากกว่า' : 'ยังมีถังที่น้อยกว่านี้'}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => lv === 2 ? 'ab' : 'k' + tgt, solve(st) { if (lv === 2) st.v = [(V0[0] + V0[1]) / 2, (V0[0] + V0[1]) / 2]; st.ready = true; },
      steps, dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! เท ${d0 / 2} ลิตร ถังละ ${(V0[0] + V0[1]) / 2} ลิตร` : `ถูกต้อง! ${Math.max(...V)} − ${Math.min(...V)} = ${Math.max(...V) - Math.min(...V)} ลิตร` }; },

  /* 986 ช้อนชา ช้อนโต๊ะ */
  c2lSpoon(_i, _b, _m, r) { const lv = r.lv || 0, m = lv === 0 ? 1 : rnd(2, 3), [n1, n2] = shuffle(BTM_NM.slice()), p = pick([4, 5, 7, 8]), q = 2, col = pick(['#E3A21C', '#C47A2C', '#7A4B2A']);
    const thing = pick(['น้ำเชื่อม', 'น้ำผึ้ง', 'น้ำปลา']), win = p > 3 * q ? n1 : n2;
    return { ready: false, init(st) { st.k = 0; st.c = []; },
      ask: st => !st.ready ? (lv === 0 ? `เท${thing}จากช้อนชาลงช้อนโต๊ะจนเต็ม — แตะ “เทช้อนชา”` : lv === 1 ? `สูตรขนมใช้${thing} ${m} ช้อนโต๊ะ แต่มีแค่ช้อนชา — เทให้เต็มทุกช้อนโต๊ะ` : `${n1}ใส่${thing} ${p} ช้อนชา ${n2}ใส่ ${q} ช้อนโต๊ะ — แตะช้อนโต๊ะเพื่อเปลี่ยนเป็นช้อนชา`)
        : st.done ? `1 ช้อนโต๊ะ = 3 ช้อนชา` : lv === 0 ? '1 ช้อนโต๊ะ เท่ากับกี่ช้อนชา' : lv === 1 ? `${m} ช้อนโต๊ะ ใช้ช้อนชากี่ช้อน` : st.step === 0 ? `${q} ช้อนโต๊ะ เท่ากับกี่ช้อนชา` : `ใครใส่${thing}มากกว่า`,
      hint: st => !st.ready ? 'แตะไปเรื่อย ๆ จนช้อนโต๊ะเต็ม' : lv === 2 && st.step === 1 ? `${p} ช้อนชา กับ ${3 * q} ช้อนชา` : 'นับช้อนชาที่เทลงไป · 1 ช้อนโต๊ะ = 3 ช้อนชา',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF6E6"/><rect x="0" y="250" width="600" height="90" fill="#E8C48F"/>`;
        if (lv < 2) { const tot = 3 * m; s += bvlSpoon(80, 110, 30, st.ready ? 0 : 1, col) + ad1T(110, 168, 'ช้อนชา', { s: 15, th: 1 });
          for (let j = 0; j < m; j++) { const f = Math.min(3, Math.max(0, st.k - 3 * j)) / 3; s += bvlSpoon(260 + j * 0 + (m === 1 ? 70 : 0), 70 + j * (m === 3 ? 66 : 92) + (m === 1 ? 50 : 0), m === 3 ? 34 : 44, f, col); }
          s += ad1T(m === 1 ? 330 : 330, m === 1 ? 180 : 20, m === 1 ? 'ช้อนโต๊ะ' : `ช้อนโต๊ะ ${m} ช้อน`, { s: 15, th: 1, a: m === 1 ? 'middle' : 'start' });
          for (let i = 0; i < st.k; i++) s += `<g class="tx-pop">${bvlSpoon(36 + i * 64, 292, 14, 0, col)}</g>`; s += ad1T(20, 268, 'ช้อนชาที่เทแล้ว', { s: 13, th: 1, a: 'start', c: '#6B3E12' });
          if (!st.ready) s += bvlBtn('go', 420, 172, 160, 58, 'เทช้อนชา', '#2F7BC0', 18); return s; }
        s += `<rect x="16" y="20" width="270" height="220" rx="16" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/><rect x="314" y="20" width="270" height="220" rx="16" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(150, 50, n1, { s: 17, th: 1 }) + ad1T(450, 50, n2, { s: 17, th: 1 });
        for (let i = 0; i < p; i++) s += bvlSpoon(44 + (i % 3) * 84, 92 + Math.floor(i / 3) * 52, 19, 1, col);
        for (let j = 0; j < q; j++) { const y = 96 + j * 80; s += st.c.includes(j) ? [0, 1, 2].map(i => `<g class="tx-pop">${bvlSpoon(346 + i * 82, y, 19, 1, col)}</g>`).join('') : `<g data-t="t${j}" class="ad1-tap"><rect x="330" y="${y - 34}" width="236" height="68" rx="12" fill="#F6F2FF" stroke="#C9C3E3" stroke-width="2"/>${bvlSpoon(392, y, 32, 1, col)}${ad1T(520, y + 6, 'แตะ', { s: 14, th: 1, c: '#7C5CE0' })}</g>`; }
        s += ad1T(150, 230, `${p} ช้อนชา`, { s: 16, th: 1, c: '#1F5F94' }) + ad1T(450, 230, st.ready ? `${3 * q} ช้อนชา` : `${q} ช้อนโต๊ะ`, { s: 16, th: 1, c: '#1F5F94' }); return s; },
      tap(t, st) { if (st.ready) return; if (lv < 2) { if (t !== 'go') return; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === 3 * m) st.ready = true; return; }
        const j = +t.slice(1); if (st.c.includes(j)) return; st.c.push(j); sfx.pop && sfx.pop(5); if (st.c.length === q) st.ready = true; },
      key: st => lv < 2 ? 'go' : 't' + [0, 1].find(j => !st.c.includes(j)), solve(st) { st.k = 3 * m; st.c = [0, 1]; st.ready = true; },
      steps: lv === 0 ? [bvlNum(3, [2, 4, 1], 20)] : lv === 1 ? [bvlNum(3 * m, [m, m + 3, 3 * m + 1], 20)] : [bvlNum(3 * q, [q, q + 3, 5], 20), { ans: win, opts: [n1, n2], wide: true }], dots: () => [],
      doneMsg: () => lv === 2 ? `ถูกต้อง! ${q} ช้อนโต๊ะ = ${3 * q} ช้อนชา · ${win}ใส่มากกว่า` : `ถูกต้อง! ${m} ช้อนโต๊ะ = ${3 * m} ช้อนชา` }; },

  /* 987 ปริมาตร กับ ความจุ */
  c2lCap(_i, _b, _m, r) { const lv = r.lv || 0, C = lv === 2 ? 8 : rnd(6, 9), a0 = lv === 1 ? rnd(2, C - 3) : 0, NM = ['ก', 'ข', 'ค'];
    const L3 = shuffle([1, 2, 3, 4, 5, 6, 7]).slice(0, 3), mx = L3.indexOf(Math.max(...L3)), mn = Math.min(...L3);
    const steps = lv === 0 ? [bvlNum(C, [C - 1, C + 1, 10], 20)] : lv === 1 ? [bvlNum(C - a0, [C, a0, C - a0 + 1], 20), bvlNum(C, [C - a0, C + 1, a0], 20)] : [{ ans: 'ความจุ', opts: ['ความจุ', 'ปริมาตร'], wide: true }, bvlNum(C - mn, [mn, C, C - mn + 1], 20)];
    return { ready: false, init(st) { st.v = a0; },
      ask: st => !st.ready ? (lv === 2 ? 'โอ่ง 3 ใบเหมือนกันทุกอย่าง — โอ่งใบไหนมีปริมาตรน้ำมากที่สุด (แตะ)' : `${a0 ? 'โอ่งมีน้ำอยู่แล้ว ' : ''}เติมน้ำทีละ 1 ลิตร แล้วแตะ “เต็มแล้ว” ตอนเต็มพอดี`)
        : st.done ? 'ความจุ = ปริมาตรเมื่อเต็มภาชนะพอดี' : lv === 0 ? 'โอ่งใบนี้มีความจุกี่ลิตร' : lv === 1 ? (st.step === 0 ? 'เติมน้ำลงไปกี่ลิตร' : 'โอ่งใบนี้มีความจุกี่ลิตร') : st.step === 0 ? 'โอ่งทั้งสามใบมี … เท่ากัน' : 'โอ่งที่มีน้ำน้อยที่สุด ต้องเติมอีกกี่ลิตรจึงจะเต็ม',
      hint: st => !st.ready ? (lv === 2 ? 'ดูผิวน้ำ อันไหนสูงที่สุด' : st.v >= C ? 'เต็มแล้ว แตะ “เต็มแล้ว”' : 'ยังไม่เต็ม เติมต่อ') : lv === 1 && st.step === 0 ? `ตอนแรก ${a0} ลิตร เต็มที่ ${C} ลิตร` : lv === 2 && st.step === 0 ? 'โอ่งเหมือนกัน ใส่น้ำได้มากที่สุดเท่ากัน' : 'ความจุ = ปริมาตรเมื่อเต็มพอดี',
      draw(st) { let s = bhSand();
        if (lv === 2) { [30, 222, 414].forEach((x, j) => { const on = st.ready && j === mx; s += `<g data-t="k${j}" class="ad1-tap"><rect x="${x - 8}" y="14" width="172" height="232" rx="14" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}"/>` + bvlCont('jar', x + 6, 28, 2.4, L3[j] / C, { col: '#7FC8F0', marks: C, ls: 13 }) + '</g>' + ad1T(x + 80, 274, `โอ่ง ${NM[j]}${st.ready ? ` · ${L3[j]} ลิตร` : ''}`, { s: 16, th: 1 }); }); return s; }
        s += bvlCont('jar', 70, 18, 3.7, st.v / C, { col: '#7FC8F0', marks: C, ls: 16 }) + (st.ready ? qzTag(170, 318, `เต็ม = ${C} ลิตร`, { s: 17, ...QZ_GRN, w: 160 }) : '');
        if (lv === 1 && st.ready) s += qzTag(470, 300, `ตอนแรก ${a0} ลิตร`, { s: 16, ...QZ_BLU, w: 170 });
        if (!st.ready) s += bvlBtn('go', 380, 70, 190, 62, 'เติม 1 ลิตร', '#2F7BC0', 18) + bvlBtn('ok', 380, 160, 190, 62, 'เต็มแล้ว!', '#1E9C70', 19);
        return s; },
      tap(t, st) { if (st.ready) return;
        if (lv === 2) { const j = +t.slice(1); if (j !== mx) return { bad: `โอ่ง ${NM[j]} มี ${L3[j]} ลิตร ยังไม่มากที่สุด` }; st.ready = true; sfx.pop && sfx.pop(5); return; }
        if (t === 'go') { if (st.v >= C) return { bad: 'น้ำล้นแล้ว! โอ่งเต็มตั้งแต่ครั้งก่อน' }; st.v++; sfx.pop && sfx.pop(3); return; }
        if (t === 'ok') { if (st.v < C) return { bad: `ยังไม่เต็ม — ผิวน้ำอยู่ที่ ${st.v} ลิตร` }; st.ready = true; sfx.pop && sfx.pop(6); } },
      key: st => lv === 2 ? 'k' + mx : st.v < C ? 'go' : 'ok', solve(st) { st.v = C; st.ready = true; },
      steps, dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ความจุเท่ากัน ${C} ลิตร แต่ปริมาตรต่างกัน` : `ถูกต้อง! โอ่งใบนี้มีความจุ ${C} ลิตร` }; },

  /* 988 ใบไหนจุมากกว่า */
  c2lWhich(_i, _b, _m, r) { const lv = r.lv || 0, kA = pick(['bottle', 'jug', 'glass']), kB = pick(['basin', 'bowl', 'jar']), ov = rnd(0, 1);
    const CAP = shuffle([['ถังน้ำ', 'tank', 10, 20], ['กะละมัง', 'basin', 6, 16], ['ชามใบใหญ่', 'bowl', 3, 9], ['เหยือก', 'jug', 2, 5]]).slice(0, 3); const cv = []; CAP.forEach(([, , lo, hi]) => { let v = rnd(lo, hi); while (cv.includes(v)) v = rnd(lo, hi); cv.push(v); }); const ord = [0, 1, 2].sort((x, y) => cv[y] - cv[x]);
    const c = pick([2, 3, 4, 5]), kk = c === 5 ? rnd(3, 4) : rnd(3, 5), J = c * kk, bigN = ov ? 'ภาชนะ ก' : 'ภาชนะ ข';
    const steps = lv === 0 ? [{ ans: bigN, opts: ['ภาชนะ ก', 'ภาชนะ ข'], wide: true }, { ans: ov ? 'มากกว่า' : 'น้อยกว่า', opts: VCW.slice(), wide: true }] : lv === 1 ? [bvlNum(cv[ord[0]] - cv[ord[2]], [cv[ord[0]], cv[ord[0]] - cv[ord[1]]], 30)] : [bvlNum(J, [c + kk, kk, J + c], 100)];
    return { ready: false, init(st) { st.k = 0; st.on = []; },
      ask: st => !st.ready ? (lv === 0 ? 'ภาชนะ ก มีน้ำเต็ม — แตะ “เท” เทน้ำทั้งหมดลงภาชนะ ข' : lv === 1 ? `แตะภาชนะเรียงจากความจุมากไปน้อย (${st.on.length}/3)` : `ตักน้ำด้วยถังจุ ${c} ลิตร เทลงโอ่งจนเต็ม — แตะ “ตักเท”`)
        : st.done ? 'ถูกต้อง!' : lv === 0 ? (st.step === 0 ? 'ภาชนะใดมีความจุมากกว่า' : 'ความจุของภาชนะ ก … ภาชนะ ข') : lv === 1 ? 'ใบที่จุมากที่สุดจุมากกว่าใบที่จุน้อยที่สุดกี่ลิตร' : 'โอ่งใบนี้มีความจุกี่ลิตร',
      hint: st => !st.ready ? (lv === 1 ? 'ดูเลขลิตรที่ป้าย' : 'แตะปุ่มเท') : lv === 0 ? (ov ? 'น้ำล้น = ภาชนะ ข จุได้น้อยกว่า' : 'ภาชนะ ข ยังไม่เต็ม = จุได้มากกว่า') : lv === 1 ? 'มากที่สุด − น้อยที่สุด' : `ตัก ${kk} ครั้ง ครั้งละ ${c} ลิตร`,
      draw(st) { let s = bhSand();
        if (lv === 0) { const poured = st.ready; s += `<rect x="40" y="30" width="200" height="236" rx="14" fill="#FFFDF6" stroke="#E8DDB5" stroke-width="2.5"/><rect x="330" y="30" width="230" height="236" rx="14" fill="#FFFDF6" stroke="#E8DDB5" stroke-width="2.5"/>`
            + bvlCont(kA, 76, 50, 2, poured ? 0 : 1, { col: '#7FC8F0' }) + bvlCont(kB, 380, 54, 2, poured ? (ov ? 1 : .55) : 0, { col: '#7FC8F0', spill: poured && ov }) + ad1T(140, 292, poured ? 'ภาชนะ ก · เทหมดแล้ว' : 'ภาชนะ ก', { s: 16, th: 1 }) + ad1T(445, 292, poured ? (ov ? 'ภาชนะ ข · ล้น!' : 'ภาชนะ ข · ไม่เต็ม') : 'ภาชนะ ข', { s: 16, th: 1, c: poured && ov ? '#C2185B' : '#2B2550' });
          void 0; if (!poured) s += bvlBtn('go', 230, 280, 140, 52, 'เท ก → ข', '#2F7BC0', 18); return s; }
        if (lv === 1) { CAP.forEach(([n, k], j) => { const x = 26 + j * 192, rk = st.on.indexOf(j), on = rk >= 0 || st.ready;
            s += `<g data-t="c${j}" class="ad1-tap"><rect x="${x}" y="30" width="170" height="250" rx="14" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}"/>` + bvlCont(k, x + 24, 70, 1.9, .65, { col: '#7FC8F0' }) + ad1T(x + 85, 248, n, { s: 16, th: 1 }) + qzTag(x + 85, 48, `จุ ${cv[j]} ลิตร`, { s: 15, ...QZ_BLU, w: 120 }) + (on ? qzTag(x + 85, 304, `อันดับ ${(rk >= 0 ? rk : ord.indexOf(j)) + 1}`, { s: 14, ...QZ_GRN, w: 100 }) : '') + '</g>'; }); return s; }
        s += bvlCont('jar', 290, 18, 3.6, st.k / kk, { col: '#7FC8F0', marks: kk, every: 0 }) + bvlCont('tank', 70, 120, 1.6, st.ready ? 0 : 1, { col: '#7FC8F0' }) + qzTag(122, 268, `ถังจุ ${c} ลิตร`, { s: 15, ...QZ_BLU, w: 130 });
        for (let i = 0; i < st.k; i++) s += `<g class="tx-pop"><circle cx="${40 + i * 34}" cy="80" r="13" fill="#2F7BC0"/>${ad1T(40 + i * 34, 86, i + 1, { s: 14, c: '#fff' })}</g>`;
        if (!st.ready) s += bvlBtn('go', 40, 290, 170, 46, 'ตักเท', '#2F7BC0', 18); return s; },
      tap(t, st) { if (st.ready) return; if (lv === 1) { const j = +t.slice(1); if (st.on.includes(j)) return; if (j !== ord[st.on.length]) return { bad: `${CAP[j][0]}จุ ${cv[j]} ลิตร — ยังมีใบที่จุมากกว่านี้` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === 3) st.ready = true; return; }
        if (t !== 'go') return; if (lv === 0) { st.ready = true; sfx.pop && sfx.pop(5); return; } st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === kk) st.ready = true; },
      key: st => lv === 1 ? 'c' + ord[st.on.length] : 'go', solve(st) { st.k = kk; st.on = ord.slice(); st.ready = true; },
      steps, dots: () => [], doneMsg: () => lv === 0 ? `ถูกต้อง! ${bigN}จุมากกว่า` : lv === 1 ? `ถูกต้อง! ${cv[ord[0]]} − ${cv[ord[2]]} = ${cv[ord[0]] - cv[ord[2]]} ลิตร` : `ถูกต้อง! ${kk} ครั้ง ครั้งละ ${c} ลิตร = ${J} ลิตร` }; },

  /* 989 ร้านน้ำมะพร้าว */
  c2lStory(_i, _b, _m, r) { const lv = r.lv || 0, [n1] = shuffle(BTM_NM.slice()); let a, b, ans, add, story, unk;
    if (lv === 0) { a = rnd(2, 5) * 10 + rnd(1, 9); b = rnd(1, 3) * 10 + rnd(1, 9); ans = a + b; add = 1; story = `ร้านของ${n1}มีน้ำมะพร้าว ${a} ลิตร คั้นเพิ่มอีก ${b} ลิตร`; unk = 'มีน้ำมะพร้าวรวมกี่ลิตร'; }
    else if (lv === 1) { a = rnd(5, 9) * 10 + rnd(0, 9); b = rnd(2, 4) * 10 + rnd(1, 9); ans = a - b; add = 0; story = `ร้านของ${n1}มีน้ำมะพร้าว ${a} ลิตร ขายไป ${b} ลิตร`; unk = 'เหลือน้ำมะพร้าวกี่ลิตร'; }
    else { a = pick([60, 70, 80, 90]); b = rnd(2, 5) * 10 + rnd(1, 9); if (b >= a) b = a - 13; ans = a - b; add = 0; story = `โอ่งจุ ${a} ลิตร มีน้ำมะพร้าวอยู่ ${b} ลิตร`; unk = 'ต้องเติมอีกกี่ลิตรจึงจะเต็มโอ่ง'; }
    const sR = add ? `${a} + ${b}` : `${a} − ${b}`, sW = add ? `${a} − ${b}` : `${a} + ${b}`, wrong = add ? a - b : a + b;
    return { ready: true, init() { },
      ask: st => st.done ? `${sR} = ${ans} ลิตร` : st.step === 0 ? `${unk} — เลือกประโยคสัญลักษณ์` : `${sR} = ?`,
      hint: st => st.step === 0 ? (lv === 0 ? 'เพิ่มขึ้น/รวมกัน → บวก' : lv === 1 ? 'ขายไป เหลือ → ลบ' : 'ขาดอีกเท่าไรจึงเต็ม → ความจุ − ที่มีอยู่') : 'ตั้งแล้วคิดทีละหลัก',
      draw(st) { let s = bhSand() + `<rect x="16" y="14" width="568" height="80" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(300, 48, story, { s: 18, th: 1 }) + ad1T(300, 80, unk, { s: 17, th: 1, c: '#C2185B' }) + p1Art('coconut', 70, 170, 70);
        const W = 400, X0 = 140, full = lv === 0 ? ans : a, xa = X0 + W * (lv === 0 ? a / full : lv === 1 ? b / full : b / full);
        if (st.step >= 1 || st.done) { s += `<rect x="${X0}" y="${lv === 0 ? 170 : 150}" width="${W}" height="36" rx="6" fill="#DCEBFF" stroke="#2F7BC0" stroke-width="2"/>` + ad1T(X0 + W / 2, lv === 0 ? 160 : 140, lv === 0 ? 'รวม ? ลิตร' : lv === 1 ? `มี ${a} ลิตร` : `โอ่งจุ ${a} ลิตร`, { s: 16, th: 1, c: '#1F5F94' });
          s += lv === 0 ? `<rect x="${X0}" y="214" width="${xa - X0}" height="32" rx="6" fill="#D8EFC4" stroke="#1E9C70" stroke-width="2"/><rect x="${xa}" y="214" width="${X0 + W - xa}" height="32" rx="6" fill="#FFE08A" stroke="#E5A92E" stroke-width="2"/>` + ad1T((X0 + xa) / 2, 236, `${a}`, { s: 16, th: 1 }) + ad1T((xa + X0 + W) / 2, 236, `${b}`, { s: 16, th: 1 })
            : `<rect x="${X0}" y="194" width="${xa - X0}" height="32" rx="6" fill="${lv === 1 ? '#FFB3C1' : '#D8EFC4'}" stroke="${lv === 1 ? '#E5487A' : '#1E9C70'}" stroke-width="2"/><rect x="${xa}" y="194" width="${X0 + W - xa}" height="32" rx="6" fill="#FFF6E6" stroke="#E5A92E" stroke-width="2" stroke-dasharray="6 4"/>` + ad1T((X0 + xa) / 2, 216, lv === 1 ? `ขาย ${b}` : `มี ${b}`, { s: 15, th: 1 }) + ad1T((xa + X0 + W) / 2, 216, lv === 1 ? 'เหลือ ?' : 'เติม ?', { s: 15, th: 1, c: '#C2185B' }); }
        else s += ad1T(340, 200, 'อ่านเรื่อง แล้วเลือกประโยคสัญลักษณ์', { s: 17, th: 1, c: '#6B3E12' });
        if (st.done) s += qzTag(340, 300, `${sR} = ${ans} ลิตร`, { s: 18, ...QZ_GRN, w: 230 }); return s; },
      steps: [{ ans: sR, opts: shuffle([sR, sW]), wide: true }, bvlNum(ans, [wrong, ans + 10, ans - 10], 200)], dots: () => [], doneMsg: () => `ถูกต้อง! ${sR} = ${ans} ลิตร` }; }
});

[[981, 'c2lCups', 'เทใส่แก้วทีละแก้ว'], [982, 'c2lScoop', 'ตักแล้วต้องปาด'], [983, 'c2lTank', 'เติมถังให้ตรงขีด'], [984, 'c2lOne', 'มากกว่าหรือน้อยกว่าหนึ่งลิตร'], [985, 'c2lCmp', 'ถังไหนมากกว่า'], [986, 'c2lSpoon', 'ช้อนชากับช้อนโต๊ะ'],
  [987, 'c2lCap', 'เติมโอ่งให้เต็มพอดี'], [988, 'c2lWhich', 'ใบไหนจุมากกว่า'], [989, 'c2lStory', 'ร้านน้ำมะพร้าว']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C8.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
