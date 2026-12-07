/* =========================================================
   v382 (ผู้ใช้ขอ “จัดทำเกมเสริมของชายหาดสูตรคูณ ออกแบบเกมสนุก … ฟีลเกมเชาวน์ปัญญา … ป2 ของแต่ละด่าน ส่งรูปมาด้วย”)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 5 การคูณ (ด่าน 921–932) · ธีมชายหาด · Q.addPlay · คำนำหน้า bmx · ชนิดเกม c2x*
   921 c2xBucket  ใส่เปลือกหอยลงถังให้ทุกถังเท่ากัน → ประโยคการคูณ (a กลุ่ม กลุ่มละ b = a × b)
   922 c2xArr     ไข่เต่าใต้ผ้าขนหนู: เห็นแค่แถวแรกกับหลักแรก → กี่แถว แถวละกี่ ทั้งหมดกี่ (ด่านยาก สลับที่การคูณ)
   923 c2xZero    เปลือกหอยประโยคการคูณ: แตะทุกประโยคที่ได้ผลตามป้าย (คูณ 0 ได้ 0 · คูณ 1 ได้ตัวเดิม)
   924 c2xHop     กบกระโดดแม่ 2 / 5 / 10 บนใบบัว (มีใบบัวหลอก) → กระโดด k ครั้ง ครั้งละ n
   925 c2xLegs    นับขาโต๊ะ 4 ขา เก้าอี้ 3 ขา (ด่านยาก: เห็นแต่ขาใต้ผ้าใบ หาว่ามีเก้าอี้กี่ตัว)
   926 c2xFix     ปูเขียนสูตรคูณแม่ 6 / 7 ผิด: แตะบรรทัดที่ผิด แล้วแก้ให้ถูก
   927 c2xBalloon ลูกโป่งแม่ 8 / 9: แตะทุกลูกที่อยู่ในแม่ (มีเลขหลอกจากแม่อื่น)
   928 c2xTens    มัดไม้สิบ: คูณกับ 10 20 … 90 จากสูตรคูณ (3 × 2 = 6 → 3 × 20 = 60)
   929 c2xHide    ปูซ่อนเลขในการตั้งคูณ (ไม่มีทด) ด่านยากซ่อนตัวตั้ง
   930 c2xSpot    ปูตัวไหนตั้งคูณถูก (มีทด) ตัวที่ผิดผิดเพราะอะไร
   931 c2xLock    แม่กุญแจหีบสมบัติ 3 ลูก: หาตัวไม่ทราบค่าในประโยคการคูณ
   932 c2xShop    ร้านค้าชายหาด: หาคำว่า “ละ” → ประโยค → คำตอบ (ด่านยาก 2 ขั้น)
   ตัวเลขไม่เกิน 1,000 · ใช้ตัวช่วย bh* (p2bh.js) bb* (p2bb.js) qz* (p1qz.js) · ไฟล์นี้อยู่หลัง p2xd.js
   ========================================================= */
const BMX_NM = ['ภูผา', 'น้ำฝน', 'ต้นข้าว', 'ใบเตย', 'มะปราง', 'ก้อนเมฆ'];
const bmxBucket = (x, y, n, full) => `<path d="M${x - 40} ${y - 34} L${x - 32} ${y + 30} H${x + 32} L${x + 40} ${y - 34}Z" fill="${full ? '#D9F2E7' : '#9AD0F5'}" stroke="${full ? '#1E9C70' : '#2F7BC0'}" stroke-width="3"/><path d="M${x - 40} ${y - 34} Q${x} ${y - 70} ${x + 40} ${y - 34}" fill="none" stroke="#7C74A6" stroke-width="2.5"/>` + bhTag(x, y + 48, n, full ? '#1E9C70' : '#2F7BC0', 14);
const bmxEgg = (x, y, r = 11) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#FFFDF2" stroke="#C9B98A" stroke-width="2"/>`;
const bmxLine = (a, b, op = '×') => `${a} ${op} ${b}`;
/* ตัวเลือกประโยค: ไม่ซ้ำกัน ครบ 3 ตัว (เติมจาก extra) */
const bmxSents = (L, extra) => { const o = [...new Set(L)]; for (const e of extra) { if (o.length >= 3) break; if (!o.includes(e)) o.push(e); } return shuffle(o.slice(0, 3)); };
/* คำตอบหลอกของการตั้งคูณมีทด */
const bmxCarry = (a, b) => Math.floor((a % 10) * b / 10);

Object.assign(AD1_GEN, Object.fromEntries(['c2xBucket', 'c2xArr', 'c2xZero', 'c2xHop', 'c2xLegs', 'c2xFix', 'c2xBalloon', 'c2xTens', 'c2xHide', 'c2xSpot', 'c2xLock', 'c2xShop'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 921 ใส่เปลือกหอยลงถังให้เท่ากัน */
  c2xBucket(_i, _b, _m, r) { const lv = r.lv || 0, [a, b] = pick(lv === 0 ? [[2, 3], [2, 4], [3, 2]] : lv === 1 ? [[3, 4], [4, 3], [3, 5]] : [[5, 3], [4, 4], [3, 5]]), P = a * b, XS = j => 300 - (a - 1) * 60 + j * 120;
    const sent = `${a} × ${b}`, rep = Array(a).fill(b).join(' + ');
    return { ready: false, init(st) { st.c = Array(a).fill(0); },
      ask: st => !st.ready ? `แตะถังเพื่อใส่เปลือกหอยทีละชิ้น ให้ ${a} ถัง มีถังละ ${b} ชิ้น เท่ากัน` : st.done ? `${sent} = ${P}` : lv === 1 && st.step === 0 ? 'ภาพนี้เขียนเป็นประโยคการคูณได้อย่างไร' : lv === 2 && st.step === 0 ? `${rep} = ?` : `${sent} = ?`,
      hint: st => !st.ready ? `ทุกถังต้องมี ${b} ชิ้นเท่ากัน` : lv === 1 && st.step === 0 ? `${a} กลุ่ม กลุ่มละ ${b} เขียนว่า ${sent}` : `นับเพิ่มทีละ ${b}: ${Array.from({ length: a }, (_, k) => b * (k + 1)).join(', ')}`,
      draw(st) { let s = bhSand() + qzTag(300, 28, `${a} ถัง ถังละ ${b} ชิ้น`, { s: 18, ...QZ_BLU, th: 1, w: 220 });
        st.c.forEach((n, j) => { const x = XS(j), full = n === b;
          s += `<g data-t="k${j}" class="ad1-tap"><rect x="${x - 54}" y="60" width="108" height="170" fill="#fff" opacity=".01"/>${bmxBucket(x, 180, n, full)}${Array.from({ length: n }, (_, q) => p1Art('shell', x - 18 + (q % 3) * 18, 204 - Math.floor(q / 3) * 20, 24)).join('')}</g>`; });
        const left = P - st.c.reduce((x, y) => x + y, 0); s += Array.from({ length: left }, (_, q) => p1Art('shell', 60 + (q % 12) * 44, 290 + Math.floor(q / 12) * 26, 30)).join('');
        if (st.ready && (lv !== 1 || st.step >= 1 || st.done)) s += qzTag(300, 300, (lv === 2 ? `${rep} = ${sent}` : sent) + (st.done ? ` = ${P}` : ''), { s: 17, ...QZ_GRN, w: 360 });
        s += p1Move('p1-sway', p1Art('crab', 548, 90, 56), -.5); return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (st.c[j] >= b) return { bad: `ถังนี้มี ${b} ชิ้นแล้ว — ทุกถังต้องมีเท่ากัน ใส่ถังอื่น` };
        st.c[j]++; sfx.pop && sfx.pop(3); if (st.c.every(n => n === b)) st.ready = true; },
      key: st => 'k' + st.c.findIndex(n => n < b), solve(st) { st.c = Array(a).fill(b); st.ready = true; },
      steps: lv === 1 ? [{ ans: sent, opts: bmxSents([sent, `${a} + ${b}`, `${a} × ${a}`], [`${b} + ${b}`, `${a} − ${b}`, `${a + 1} × ${b}`]), wide: true }, { ans: P, opts: bhOpts(P, [a + b, P + b, P - b]) }]
        : lv === 2 ? [{ ans: P, opts: bhOpts(P, [P + b, P - b, a + b]) }, { ans: sent, opts: bmxSents([sent, `${b} + ${a}`, `${b} × ${b}`], [`${a} + ${a}`, `${a + 1} × ${b}`]), wide: true }] : [{ ans: P, opts: bhOpts(P, [a + b, P + 1, P - 1]) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${a} กลุ่ม กลุ่มละ ${b} → ${rep} = ${sent} = ${P}` }; },

  /* 922 ไข่เต่าใต้ผ้าขนหนู */
  c2xArr(_i, _b, _m, r) { const lv = r.lv || 0, R = lv === 0 ? rnd(2, 3) : lv === 1 ? rnd(3, 4) : rnd(4, 5), C = lv === 0 ? rnd(3, 5) : lv === 1 ? rnd(4, 6) : rnd(5, 7), P = R * C, s0 = 40, X0 = 300 - (C - 1) * s0 / 2, Y0 = 120;
    return { ready: true, init() { },
      ask: st => st.done ? `${R} × ${C} = ${P}` : lv < 2 ? [`ไข่เต่าถูกผ้าคลุมไว้ — มีไข่กี่แถว`, `แถวละกี่ฟอง`, `ไข่ทั้งหมดกี่ฟอง`][st.step] : st.step === 0 ? `ไข่ ${R} แถว แถวละ ${C} ฟอง มีทั้งหมดกี่ฟอง` : `ถ้าหมุนรัง จะเห็น ${C} แถว แถวละ ${R} ฟอง ประโยคไหนได้ผลเท่ากัน`,
      hint: st => lv < 2 && st.step === 0 ? 'นับไข่ที่โผล่ตามแนวตั้ง (หลักแรก)' : lv < 2 && st.step === 1 ? 'นับไข่ที่โผล่ตามแนวนอน (แถวแรก)' : lv === 2 && st.step === 1 ? 'สลับที่ตัวตั้งกับตัวคูณ ผลคูณเท่าเดิม' : `${R} แถว แถวละ ${C} = ${R} × ${C}`,
      draw(st) { let s = bhSand() + `<ellipse cx="300" cy="${Y0 + (R - 1) * s0 / 2}" rx="${C * s0 / 2 + 50}" ry="${R * s0 / 2 + 40}" fill="#EAD29C"/>`;
        for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) s += bmxEgg(X0 + j * s0, Y0 + i * s0);
        if (!st.done) s += `<g><rect x="${X0 + s0 / 2 - 4}" y="${Y0 + s0 / 2 - 4}" width="${(C - 1) * s0 + 4}" height="${(R - 1) * s0 + 4}" rx="10" fill="#FFB3C1" stroke="#E5487A" stroke-width="3"/>${Array.from({ length: Math.max(1, C - 1) }, (_, q) => `<rect x="${X0 + s0 / 2 + q * s0 + 6}" y="${Y0 + s0 / 2}" width="12" height="${(R - 1) * s0 - 4}" fill="#fff" opacity=".5"/>`).join('')}</g>`;
        if (lv < 2 && st.step >= 1 || st.done) s += `<path d="M${X0 - 30} ${Y0 - 14} V${Y0 + (R - 1) * s0 + 14}" stroke="#2F7BC0" stroke-width="4"/>` + bhTag(X0 - 44, Y0 + (R - 1) * s0 / 2, R, '#2F7BC0', 15);
        if (lv < 2 && st.step >= 2 || st.done) s += `<path d="M${X0 - 14} ${Y0 - 30} H${X0 + (C - 1) * s0 + 14}" stroke="#E5487A" stroke-width="4"/>` + bhTag(X0 + (C - 1) * s0 / 2, Y0 - 44, C, '#E5487A', 15);
        if (st.done) s += qzTag(300, 316, `${R} × ${C} = ${C} × ${R} = ${P}`, { s: 18, ...QZ_GRN, w: 280 });
        s += p1Move('p1-bob', p1Art('turtle', 540, 320, 70), -.4); return s; },
      steps: lv < 2 ? [{ ans: R, opts: bqOpts(R, [R + 1, R - 1, C], 1, 9) }, { ans: C, opts: bqOpts(C, [C + 1, C - 1, R], 1, 9) }, { ans: P, opts: bhOpts(P, [R + C, P + C, P - R]) }]
        : [{ ans: P, opts: bhOpts(P, [R + C, P + C, P - R]) }, { ans: `${C} × ${R}`, opts: bmxSents([`${C} × ${R}`, `${C} + ${R}`, `${C} × ${C}`], [`${R} + ${R}`, `${C + 1} × ${R}`]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${R} × ${C} = ${P}` }; },

  /* 923 แตะทุกประโยคที่ได้ผลตามป้าย (0 และ 1 กับการคูณ) */
  c2xZero(_i, _b, _m, r) { const lv = r.lv || 0, n = rnd(3, 9), v = lv === 0 ? 0 : lv === 1 ? n : pick([0, n]);
    const pool = [[`${n} × 0`, 0], [`0 × ${n}`, 0], [`${n} × 1`, n], [`1 × ${n}`, n], [`${n} + 0`, n], [`${n} − ${n}`, 0], [`${n} + 1`, n + 1], [`1 × 0`, 0], [`${n} × ${n}`, n * n], [`0 + ${n}`, n], [`1 × 1`, 1], [`${n} − 1`, n - 1]];
    const good = shuffle(pool.filter(c => c[1] === v)).slice(0, 3), bad = shuffle(pool.filter(c => c[1] !== v && (v === 0 ? /× 1|1 ×|\+/.test(c[0]) : /× 0|0 ×|\+ 1|× \d/.test(c[0])))).slice(0, 3);
    const cards = shuffle([...good.map(c => ({ t: c[0], ok: 1 })), ...bad.map(c => ({ t: c[0], v: c[1] }))]), XY = j => [100 + (j % 3) * 200, j < 3 ? 160 : 262], NG = good.length;
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.win ? 'เจอครบแล้ว!' : `แตะเปลือกหอยทุกฝาที่ได้ผลลัพธ์เท่ากับ ${v} (${st.on.length}/${NG})`,
      hint: () => 'จำนวนใดคูณกับ 0 ได้ 0 · จำนวนใดคูณกับ 1 ได้จำนวนนั้น',
      draw(st) { let s = bhSea(90) + bhSign(300, 46, 190, `ผลลัพธ์ = ${v}`, { s: 24, f: '#fff', st: '#E5487A', c: '#C2185B' }) + p1Move('p1-sway', p1Art('crab', 120, 70, 54), -.3) + p1Move('p1-bob', p1Art('starfishA', 484, 74, 50), -1);
        cards.forEach((c, j) => { const [x, y] = XY(j), on = st.on.includes(j);
          s += `<g data-t="c${j}" class="ad1-tap"><path d="M${x - 84} ${y + 30} Q${x - 88} ${y - 32} ${x} ${y - 38} Q${x + 88} ${y - 32} ${x + 84} ${y + 30} Z" fill="${on ? '#D9F2E7' : '#FFF0F4'}" stroke="${on ? '#1E9C70' : '#E5487A'}" stroke-width="3"/>${ad1T(x, y + 10, c.t, { s: 26, c: '#2B2550' })}${on ? ad1T(x, y + 32, `= ${v} ✓`, { s: 15, c: '#1E9C70' }) : ''}</g>`; });
        return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.on.includes(j)) return; if (!cards[j].ok) return { bad: `${cards[j].t} = ${cards[j].v} ไม่ใช่ ${v}` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === NG) st.win = true; },
      key: st => 'c' + cards.findIndex((c, j) => c.ok && !st.on.includes(j)), solve(st) { st.on = cards.map((c, j) => c.ok ? j : -1).filter(j => j >= 0); },
      steps: [], dots: () => [], doneMs: 1800, revealMsg: () => good.map(c => c[0]).join(' · ') + ` = ${v}`, doneMsg: () => `ถูกต้อง! ${good.map(c => c[0]).join(' · ')} ได้ ${v}` }; },

  /* 924 กบกระโดดแม่ 2 / 5 / 10 */
  c2xHop(_i, _b, _m, r) { const lv = r.lv || 0, n = [2, 5, 10][lv], k = rnd(4, lv === 2 ? 8 : 7), M = Array.from({ length: k }, (_, q) => n * (q + 1));
    let D, t = 0; do { t++; D = shuffle([...new Set(M.map(v => v + pick([1, -1, n === 2 ? 3 : 2])))].filter(v => v > 0 && v % n && !M.includes(v))).slice(0, 4); } while (t < 50 && D.length < 3);
    const pads = shuffle([...M, ...D]), XY = j => [80 + (j % 4) * 124 + (Math.floor(j / 4) % 2) * 50, 132 + Math.floor(j / 4) * 80];
    return { ready: false, init(st) { st.h = 0; },
      ask: st => !st.ready ? `พากบกระโดดครั้งละ ${n} จาก 0 — แตะใบบัวตามลำดับ (${st.h}/${k} ครั้ง)` : st.done ? `${n} × ${k} = ${n * k}` : `กระโดด ${k} ครั้ง ครั้งละ ${n} → ${n} × ${k} = ?`,
      hint: st => !st.ready ? `นับเพิ่มทีละ ${n}: ${M.slice(0, Math.max(2, st.h + 1)).join(', ')} …` : `${M.join(', ')}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#8FD3F4"/>` + [60, 150, 240, 320].map(y => `<path d="M0 ${y} q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0" fill="none" stroke="#fff" stroke-width="2.5" opacity=".5"/>`).join('');
        s += `<ellipse cx="50" cy="62" rx="40" ry="18" fill="#7BC67E" stroke="#3E8E41" stroke-width="2.5"/>` + ad1T(50, 69, '0', { s: 18, c: '#1B5E20' }) + ad1T(110, 69, 'เริ่ม', { s: 15, c: '#1F5F94', th: 1, a: 'start' });
        let cur = [50, 62];
        pads.forEach((v, j) => { const [x, y] = XY(j), done = M.indexOf(v) >= 0 && M.indexOf(v) < st.h; if (done && M.indexOf(v) === st.h - 1) cur = [x, y];
          s += `<g data-t="p${j}" class="ad1-tap"><ellipse cx="${x}" cy="${y}" rx="46" ry="24" fill="${done ? '#FFE08A' : '#7BC67E'}" stroke="${done ? '#E5A92E' : '#3E8E41'}" stroke-width="3"/><path d="M${x} ${y} L${x + 30} ${y - 14}" stroke="${done ? '#E5A92E' : '#3E8E41'}" stroke-width="2.5"/>${ad1T(x, y + 8, v, { s: 22, c: '#1B5E20' })}</g>`; });
        s += `<g class="tx-pop">${p1Art('frog', cur[0], cur[1] - 8, 46)}</g>`;
        if (st.ready) s += qzTag(360, 40, `${M.join(' → ')}`, { s: 16, ...QZ_GRN, w: 420 }); return s; },
      tap(t, st) { if (st.ready) return; const v = pads[+t.slice(1)]; if (v !== M[st.h]) return { bad: `${v} ไม่ใช่ ${st.h ? M[st.h - 1] : 0} + ${n} — ครั้งต่อไปต้องลงที่ ${st.h ? M[st.h - 1] : 0} + ${n}` }; st.h++; sfx.pop && sfx.pop(Math.min(7, st.h + 2)); if (st.h === k) st.ready = true; },
      key: st => 'p' + pads.indexOf(M[st.h]), solve(st) { st.h = k; st.ready = true; },
      steps: [{ ans: n * k, opts: bhOpts(n * k, [n * k + n, n * k - n, n + k]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${n} × ${k} = ${n * k}` }; },

  /* 925 นับขาโต๊ะ 4 ขา เก้าอี้ 3 ขา */
  c2xLegs(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(2, lv === 1 ? 4 : 6), b = lv === 1 ? rnd(2, 4) : lv === 2 ? rnd(3, 7) : 0, T4 = 4 * a, T3 = 3 * b;
    const table = (x, y, k) => `<rect x="${x - 36}" y="${y - 66}" width="72" height="12" rx="4" fill="${k === 4 ? '#C98A4B' : '#7CC8EE'}" stroke="${k === 4 ? '#8A5A34' : '#2F7BC0'}" stroke-width="2"/>` + (k === 4 ? [-30, -11, 11, 30] : [-26, 0, 26]).map(d => `<path d="M${x + d * .6} ${y - 54} L${x + d} ${y}" stroke="${k === 4 ? '#8A5A34' : '#2F7BC0'}" stroke-width="6" stroke-linecap="round"/>`).join('');
    return { ready: true, init() { },
      ask: st => st.done ? (lv === 2 ? `มีเก้าอี้ ${b} ตัว` : lv === 1 ? `ขาทั้งหมด ${T4 + T3} ขา` : `ขาโต๊ะ ${T4} ขา`) : lv === 0 ? `โต๊ะ ${a} ตัว ตัวละ 4 ขา มีขาทั้งหมดกี่ขา` : lv === 1 ? [`ขาโต๊ะ (ตัวละ 4 ขา) มีกี่ขา`, `ขาเก้าอี้ (ตัวละ 3 ขา) มีกี่ขา`, 'ขาทั้งหมดกี่ขา'][st.step] : st.step === 0 ? `ใต้ผ้าใบมีแต่เก้าอี้ 3 ขา นับขาได้ ${T3} ขา ประโยคไหนใช้หาจำนวนเก้าอี้` : 'มีเก้าอี้กี่ตัว',
      hint: st => lv === 2 ? (st.step === 0 ? `เก้าอี้ ☐ ตัว ตัวละ 3 ขา → ☐ × 3 = ${T3}` : `ท่องแม่ 3 หาว่าอะไรคูณ 3 ได้ ${T3}`) : lv === 1 && st.step === 1 ? `${b} × 3` : lv === 1 && st.step === 2 ? `${T4} + ${T3}` : `${a} × 4 — นับเพิ่มทีละ 4`,
      draw(st) { let s = bhSand();
        if (lv < 2) { for (let q = 0; q < a; q++) s += table(70 + (q % 6) * 92, lv ? 186 : 250, 4); if (lv === 1) for (let q = 0; q < b; q++) s += table(90 + q * 110, 310, 3);
          s += bhSign(500, 70, 150, lv ? 'โต๊ะ 4 ขา · เก้าอี้ 3 ขา' : 'โต๊ะตัวละ 4 ขา', { s: 14, th: 1, f: '#fff', st: '#C98A4B' }); }
        else { s += `<path d="M40 240 Q300 ${st.done ? 120 : 110} 560 240 Z" fill="${st.done ? 'none' : '#2F7BC0'}" stroke="#1F5F94" stroke-width="3" opacity="${st.done ? .2 : 1}"/>`;
          for (let q = 0; q < b; q++) { const x = 300 - (b - 1) * 38 + q * 76; s += st.done ? table(x, 300, 3) : [-16, 0, 16].map(d => `<path d="M${x + d * .5} 240 L${x + d} 300" stroke="#2F7BC0" stroke-width="6" stroke-linecap="round"/>`).join(''); }
          if (!st.done) s += ad1T(300, 210, 'ผ้าใบ', { s: 20, c: '#fff', th: 1 }); s += bhSign(470, 70, 190, `ขาทั้งหมด ${T3} ขา`, { s: 17, th: 1, f: '#fff', st: '#2F7BC0', c: '#1F5F94' }); }
        if (st.done) s += qzTag(170, 40, lv === 2 ? `${b} × 3 = ${T3}` : lv === 1 ? `${a} × 4 + ${b} × 3 = ${T4 + T3}` : `${a} × 4 = ${T4}`, { s: 17, ...QZ_GRN, w: 280 }); return s; },
      steps: lv === 0 ? [{ ans: T4, opts: bhOpts(T4, [a + 4, T4 + 4, T4 - 4]) }] : lv === 1 ? [{ ans: T4, opts: bhOpts(T4, [a + 4, T4 + 4, T4 - 4]) }, { ans: T3, opts: bhOpts(T3, [b + 3, T3 + 3, T3 - 3]) }, { ans: T4 + T3, opts: bhOpts(T4 + T3, [T4 + T3 + 1, (a + b) * 4, (a + b) * 3]) }]
        : [{ ans: `☐ × 3 = ${T3}`, opts: shuffle([`☐ × 3 = ${T3}`, `${T3} × 3 = ☐`, `☐ + 3 = ${T3}`]), wide: true }, { ans: b, opts: bqOpts(b, [b + 1, b - 1, T3 - 3], 1, 30) }], dots: () => [],
      doneMsg: () => lv === 2 ? `ถูกต้อง! ${b} × 3 = ${T3} → มีเก้าอี้ ${b} ตัว` : lv === 1 ? `ถูกต้อง! ${T4} + ${T3} = ${T4 + T3} ขา` : `ถูกต้อง! ${a} × 4 = ${T4}` }; },

  /* 926 ปูเขียนสูตรคูณผิด */
  c2xFix(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 0 ? 6 : lv === 1 ? 7 : pick([6, 7]), nb = lv === 2 ? 2 : 1, K = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6).sort((x, y) => x - y);
    const W = shuffle([...Array(6).keys()].filter(j => K[j] > 1)).slice(0, nb).sort((x, y) => x - y), V = K.map((k, j) => { if (!W.includes(j)) return n * k; const c = n * k; return pick([c + n, c - n, c + 1, c - 1, c + 2].filter(v => v > 0 && v !== c)); });
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `ปูเขียนสูตรคูณแม่ ${n} ผิด ${nb} บรรทัด — แตะบรรทัดที่ผิด (${st.on.length}/${nb})` : st.done ? `${n} × ${K[W[0]]} = ${n * K[W[0]]}` : `${n} × ${K[W[0]]} ที่ถูกต้องเท่ากับเท่าใด`,
      hint: st => !st.ready ? `แม่ ${n} เพิ่มทีละ ${n}: ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => n * k).join(', ')}` : `${n} × ${K[W[0]] - 1} = ${n * (K[W[0]] - 1)} แล้วบวกอีก ${n}`,
      draw(st) { let s = bhSand() + `<rect x="150" y="58" width="300" height="270" rx="16" fill="#2F5D50" stroke="#8A5A34" stroke-width="8"/>` + ad1T(300, 88, `สูตรคูณแม่ ${n}`, { s: 18, c: '#FFE08A', th: 1 });
        K.forEach((k, j) => { const y = 124 + j * 34, on = st.on.includes(j) || st.done && W.includes(j);
          const fx = on && st.done; s += `<g data-t="l${j}" class="ad1-tap"><rect x="172" y="${y - 22}" width="256" height="30" rx="8" fill="${fx ? '#1E9C70' : on ? '#E5487A' : '#fff'}" opacity="${on ? .35 : .01}"/>${ad1T(300, y, `${n} × ${k} = ${fx ? n * k : V[j]}`, { s: 22, c: fx ? '#A8E6C1' : on ? '#FFB3C1' : '#fff' })}${on && !fx ? `<path d="M196 ${y - 8} H404" stroke="#FF8A80" stroke-width="3"/>` : ''}</g>`;
          if (on && st.done) s += ad1T(420, y, '✓', { s: 18, c: '#A8E6C1' }); });
        s += p1Move('p1-sway', p1Art('crab', 80, 310, 84), -.5) + p1Move('p1-bob', p1Art('shell', 520, 310, 50), -1.1); return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (st.on.includes(j)) return;
        if (!W.includes(j)) return { bad: `${n} × ${K[j]} = ${n * K[j]} ถูกแล้ว — หาบรรทัดอื่น` };
        st.on.push(j); sfx.pop && sfx.pop(4); if (st.on.length === nb) st.ready = true; },
      key: st => 'l' + W.find(j => !st.on.includes(j)), solve(st) { st.on = W.slice(); st.ready = true; },
      steps: [{ ans: n * K[W[0]], opts: bhOpts(n * K[W[0]], [V[W[0]], n * K[W[0]] + n, n * K[W[0]] - n]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${W.map(j => `${n} × ${K[j]} = ${n * K[j]}`).join(' · ')}` }; },

  /* 927 ลูกโป่งแม่ 8 / 9 */
  c2xBalloon(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 0 ? 8 : lv === 1 ? 9 : pick([8, 9]), o = n === 8 ? 9 : 8;
    const good = shuffle([2, 3, 4, 5, 6, 7, 8, 9].map(k => n * k).filter(v => v !== 72)).slice(0, 4);
    const bads = lv === 0 ? shuffle([2, 3, 4, 5, 6, 7, 8, 9].map(k => n * k + pick([1, -1, 2]))).filter(v => v % n) : lv === 1 ? shuffle([2, 3, 4, 5, 6, 7, 8, 9].map(k => n * k).map(v => Number(String(v).split('').reverse().join('')) + 1).concat([2, 3, 4, 5, 6, 7].map(k => k * 9 + 1))).filter(v => v % n && v > 10) : shuffle([2, 3, 4, 5, 6, 7, 8, 9].map(k => o * k).concat([2, 3, 4, 5, 6, 7].map(k => k * 7))).filter(v => v % n);
    const bad = [...new Set(bads)].filter(v => !good.includes(v)).slice(0, 5), V = shuffle([...good, ...bad]), XY = j => [70 + (j % 5) * 115, j < 5 ? 130 : 250];
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.win ? `เจอแม่ ${n} ครบแล้ว!` : `แตะลูกโป่งทุกลูกที่เป็นผลคูณในแม่ ${n} (${st.on.length}/${good.length})`,
      hint: () => `แม่ ${n}: ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => n * k).join(', ')}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#E3F4FF"/><path d="M0 300 Q150 286 300 300 T600 300 V340 H0Z" fill="#F6E3B4"/>` + bhSign(300, 30, 170, `แม่ ${n}`, { s: 22, f: '#fff', st: '#E5487A', c: '#C2185B' });
        V.forEach((v, j) => { const [x, y] = XY(j), on = st.on.includes(j), col = ['#FF8A80', '#9AD0F5', '#FFE08A', '#A8E6C1', '#D7B8F3'][j % 5];
          if (on) { s += `<g class="tx-pop">${ad1T(x, y, '✓ ' + v, { s: 20, c: '#1E9C70' })}</g>`; return; }
          s += `<g data-t="b${j}" class="ad1-tap"><g class="p1-bob" style="--dl:${(-j * .37).toFixed(2)}s"><path d="M${x} ${y + 40} q-6 22 4 40" fill="none" stroke="#9C97B6" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="40" ry="46" fill="${col}" stroke="${p1Line(col)}" stroke-width="2.5"/><path d="M${x - 6} ${y + 44} h12 l-6 8z" fill="${col}"/>${ad1T(x, y + 9, v, { s: 26 })}</g></g>`; });
        s += p1Move('p1-sway', p1Art('crab', 548, 330, 52), -.4); return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.on.includes(j)) return; const v = V[j];
        if (!good.includes(v)) return { bad: `${v} ไม่อยู่ในแม่ ${n}${v % o === 0 && v <= o * 9 ? ` (อยู่ในแม่ ${o}: ${o} × ${v / o})` : ''}` };
        st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === good.length) st.win = true; },
      key: st => 'b' + V.findIndex((v, j) => good.includes(v) && !st.on.includes(j)), solve(st) { st.on = V.map((v, j) => good.includes(v) ? j : -1).filter(j => j >= 0); st.win = true; },
      steps: [], dots: () => [], doneMs: 1800, revealMsg: () => good.map(v => `${n} × ${v / n} = ${v}`).join(' · '), doneMsg: () => `ถูกต้อง! ${good.sort((x, y) => x - y).map(v => `${n} × ${v / n} = ${v}`).join(' · ')}` }; },

  /* 928 มัดไม้สิบ คูณกับ 10 20 … 90 */
  c2xTens(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(2, lv === 0 ? 4 : 6), b = rnd(2, lv === 0 ? 5 : 8), P = a * b * 10;
    return { ready: true, init() { },
      ask: st => st.done ? `${a} × ${b}0 = ${P}` : lv === 0 ? [`${a} × ${b} = ?`, `${a} กลุ่ม กลุ่มละ ${b} สิบ → ${a} × ${b}0 = ?`][st.step] : lv === 1 ? `${a} × ${b}0 = ?` : st.step === 0 ? `☐ × ${b}0 = ${P} — ก่อนอื่น ☐ × ${b} = ${a * b} ☐ คือ` : `แล้ว ${a} × ${b}0 เท่ากับเท่าใด`,
      hint: st => `${a} × ${b} = ${a * b} → ${a} × ${b} สิบ = ${a * b} สิบ = ${P}`,
      draw(st) { let s = bhSand(); const gw = 560 / a;
        for (let g = 0; g < a; g++) { const x0 = 20 + g * gw; s += `<rect x="${x0 + 4}" y="74" width="${gw - 8}" height="180" rx="12" fill="#FFF6E6" stroke="#E8C48F" stroke-width="2.5"/>`;
          for (let q = 0; q < b; q++) { const per = Math.max(1, Math.floor((gw - 20) / 14)), x = x0 + 12 + (q % per) * 14, y = 90 + Math.floor(q / per) * 76; s += bbRod(x, y, 66); } }
        s += ad1T(300, 54, `${a} กลุ่ม · กลุ่มละ ${b} มัด · มัดละ 10`, { s: 17, th: 1, c: '#6B3E12' }) + `<g transform="translate(470 270)">${bbRod(0, 0, 44)}${ad1T(30, 30, '= 10', { s: 16, a: 'start' })}</g>`;
        const lines = [st.step >= 1 || st.done ? `${a} × ${b} = ${a * b}` : null, st.done ? `${a} × ${b}0 = ${P}` : null].filter(Boolean);
        lines.forEach((t, q) => { s += qzTag(170, 282 + q * 34, t, { s: 17, ...QZ_GRN, w: 200 }); }); return s; },
      steps: lv === 0 ? [{ ans: a * b, opts: bhOpts(a * b, [a + b, a * b + 1, a * b - 1]) }, { ans: P, opts: bhOpts(P, [a * b, P + 10, P - 10]) }]
        : lv === 1 ? [{ ans: P, opts: bhOpts(P, [a * b, P + 10, a + b * 10]) }] : [{ ans: a, opts: bqOpts(a, [a + 1, a - 1, b], 1, 9) }, { ans: P, opts: bhOpts(P, [a * b, P + 10, P - 10]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${a} × ${b} = ${a * b} → ${a} × ${b}0 = ${P}` }; },

  /* 929 ปูซ่อนเลขในการตั้งคูณ (ไม่มีทด) */
  c2xHide(_i, _b, _m, r) { const lv = r.lv || 0; let t1, u, b, t = 0;
    do { t++; b = rnd(2, 4); t1 = rnd(1, 4); u = rnd(0, 3); } while (t < 200 && (t1 * b > 9 || u * b > 9 || (lv === 2 && (u === 0 || t1 === 1))));
    const a = t1 * 10 + u, P = a * b, rows = [String(a), String(b), String(P)], order = lv === 0 ? ['2,1', '2,0'] : lv === 1 ? ['0,1', '2,0'] : ['0,1', '0,0'], digit = k => +rows[+k[0]].padStart(2, ' ')[+k[2]], C = [270, 330];
    const PL = ['หลักสิบ', 'หลักหน่วย'], ex = k => { const ci = +k[2]; return ci === 1 ? `หลักหน่วย: ${u} × ${b} = ${u * b}` : `หลักสิบ: ${t1} × ${b} = ${t1 * b}`; };
    return { ready: true, init() { },
      ask: st => st.done ? `${a} × ${b} = ${P}` : `ปูตัวที่ ${st.step + 1} ซ่อนเลขอะไรไว้ (${PL[+order[st.step][2]]}${order[st.step][0] === '0' ? ' ของตัวตั้ง' : ' ของผลคูณ'})`,
      hint: st => { const k = order[Math.min(st.step, order.length - 1)]; return k[0] === '0' ? `อะไรคูณ ${b} ได้ ${k[2] === '1' ? P % 10 : Math.floor(P / 10)}` : ex(k); },
      draw(st) { let s = bhSand() + `<rect x="170" y="60" width="260" height="250" rx="18" fill="#FFFDF6" stroke="#E8DDB5" stroke-width="3"/>` + ['สิบ', 'หน่วย'].map((p, i) => ad1T(C[i], 82, p, { s: 13, c: '#9C6B3E', th: 1 })).join('') + ad1T(214, 196, '×', { s: 40, c: '#2F7BC0' }) + `<path d="M200 220 H360" stroke="#2B2550" stroke-width="3"/>`;
        rows.forEach((rw, ri) => rw.padStart(2, ' ').split('').forEach((d, ci) => { if (d === ' ') return; const k = ri + ',' + ci, y = 140 + ri * 58 + (ri === 2 ? 14 : 0), hid = order.indexOf(k), shown = hid < 0 || st.done || hid < st.step;
          s += shown ? ad1T(C[ci], y, d, { s: 42, c: hid >= 0 ? '#1E9C70' : ri === 2 ? '#C2185B' : '#2B2550' }) : `<g class="${hid === st.step ? 'tx-pop' : ''}">${p1Art('crab', C[ci], y + 14, 52)}</g>` + bhTag(C[ci] + 22, y - 30, hid + 1, hid === st.step ? '#E5487A' : '#9C97B6', 12); }));
        s += p1Move('p1-bob', p1Art('starfishA', 520, 300, 60), -.4); return s; },
      steps: order.map(k => ({ ans: digit(k), opts: bqOpts(digit(k), [digit(k) + 1, digit(k) - 1, (digit(k) + 5) % 10], 0, 9) })), dots: () => [], doneMsg: () => `ถูกต้อง! ${a} × ${b} = ${P}` }; },

  /* 930 ปูตัวไหนตั้งคูณถูก (มีทด) */
  c2xSpot(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, t = 0;
    do { t++; a = rnd(12, lv === 2 ? 99 : 49); b = rnd(2, lv === 0 ? 5 : 9); } while (t < 500 && (bmxCarry(a, b) < 1 || a * b > 999 || (Math.floor(a / 10) + bmxCarry(a, b)) * b * 10 + (a % 10) * b % 10 > 999 || (lv === 2 && a * b < 100)));
    const R = a * b, c = bmxCarry(a, b), forgot = R - c * 10, early = (Math.floor(a / 10) + c) * b * 10 + (a % 10) * b % 10;
    const W = [{ v: R, ok: 1 }, { v: forgot, m: 'ลืมบวกตัวทด' }, { v: early, m: 'บวกตัวทดก่อนแล้วจึงคูณ' }].filter((w, i, A) => A.findIndex(x => x.v === w.v) === i);
    if (W.length < 3) W.push({ v: R + 10, m: 'ตั้งหลักไม่ตรงกัน' });
    const Cc = shuffle(W), jOk = Cc.findIndex(w => w.ok), jBad = Cc.findIndex(w => !w.ok), M = ['ลืมบวกตัวทด', 'บวกตัวทดก่อนแล้วจึงคูณ', 'ตั้งหลักไม่ตรงกัน'];
    return { ready: true, init() { },
      ask: st => st.done ? `${a} × ${b} = ${R}` : st.step === 0 ? `ปู 3 ตัวตั้งคูณ ${a} × ${b} ตัวไหนคิดถูก (แตะปู)` : `ปูตัวที่ ${jBad + 1} ได้ ${Cc[jBad].v} ผิดเพราะอะไร`,
      hint: st => st.step === 0 ? `หลักหน่วย ${a % 10} × ${b} = ${(a % 10) * b} เขียน ${(a % 10) * b % 10} ทด ${c} · หลักสิบ ${Math.floor(a / 10)} × ${b} = ${Math.floor(a / 10) * b} แล้วบวกทด ${c}` : `${a} × ${b} = ${R} — ดูว่าปูตัวนี้ทำอะไรกับตัวทด ${c}`,
      draw(st) { let s = bhSand() + bhSign(300, 30, 180, `${a} × ${b}`, { s: 26, f: '#fff', st: '#2F7BC0', c: '#1F5F94' });
        Cc.forEach((w, j) => { const x = 105 + j * 195, on = st.step >= 1 && j === jOk, bd = st.step >= 1 && j === jBad;
          s += `<g data-t="k${j}" class="ad1-tap"><rect x="${x - 82}" y="62" width="164" height="150" rx="14" fill="${on ? '#D9F2E7' : bd ? '#FFF0F4' : '#FFFDF6'}" stroke="${on ? '#1E9C70' : bd ? '#E5487A' : '#C98A4B'}" stroke-width="3"/>`
            + ad1T(x + 3, 80, c, { s: 13, c: '#9C97B6' }) + ad1T(x + 40, 104, a, { s: 22, a: 'end' }) + ad1T(x - 40, 130, '×', { s: 22, c: '#2F7BC0' }) + ad1T(x + 40, 130, b, { s: 22, a: 'end' }) + `<path d="M${x - 56} 142 H${x + 48}" stroke="#2B2550" stroke-width="2.4"/>` + ad1T(x + 40, 172, w.v, { s: 24, c: '#C2185B', a: 'end' })
            + (on ? ad1T(x, 200, '✓ ถูก', { s: 16, c: '#1E9C70', th: 1 }) : bd ? ad1T(x, 200, '✗ ผิด', { s: 16, c: '#E5487A', th: 1 }) : '') + p1Move('p1-sway', p1Art('crab', x, 300, 76, { tint: j === 1 ? ['coral', 'orange'] : j === 2 ? ['coral', 'lilac'] : null }), -j * .5) + bhTag(x + 34, 238, j + 1, '#9C6B3E', 13) + `</g>`; });
        return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: `ปูตัวที่ ${+t.slice(1) + 1}` }; }, key: () => 'k' + jOk,
      steps: [{ ans: `ปูตัวที่ ${jOk + 1}`, opts: ['ปูตัวที่ 1', 'ปูตัวที่ 2', 'ปูตัวที่ 3'], wide: true }, { ans: Cc[jBad].m, opts: shuffle(M), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} × ${b} = ${R} (ทด ${c})` }; },

  /* 931 แม่กุญแจหีบสมบัติ */
  c2xLock(_i, _b, _m, r) { const lv = r.lv || 0, L = [];
    for (let q = 0; q < 3; q++) { let n, k, pos; if (lv === 0) { n = pick([2, 5, 10]); k = rnd(2, 9); pos = 1; } else if (lv === 1) { n = rnd(3, 9); k = rnd(2, 9); pos = rnd(0, 1); } else { n = rnd(2, 9); k = q === 1 ? pick([0, 1]) : rnd(3, 9); pos = rnd(0, 1); }
      L.push({ n, k, pos, p: n * k, s: pos ? `${n} × ☐ = ${n * k}` : `☐ × ${n} = ${n * k}` }); }
    return { ready: true, init() { },
      ask: st => st.done ? 'เปิดหีบสมบัติได้แล้ว!' : `แม่กุญแจลูกที่ ${st.step + 1}: ${L[st.step].s} — ☐ คือเท่าใด`,
      hint: st => { const o = L[Math.min(st.step, 2)]; return o.p === 0 ? `อะไรคูณ ${o.n} ได้ 0` : `ท่องแม่ ${o.n}: ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => o.n * k).filter(v => v <= o.p).join(', ')}`; },
      draw(st) { let s = bhSand() + `<rect x="200" y="222" width="200" height="100" rx="14" fill="#C98A4B" stroke="#8A5A34" stroke-width="4"/><rect x="286" y="236" width="28" height="30" rx="5" fill="#FFD54F" stroke="#C99A2E" stroke-width="2.5"/><path d="M200 ${st.done ? 186 : 222} Q300 ${st.done ? 140 : 182} 400 ${st.done ? 186 : 222}" fill="#E8B877" stroke="#8A5A34" stroke-width="4"/>` + (st.done ? `<g class="tx-pop">${p1Art('star', 300, 218, 44)}${p1Art('medal', 252, 222, 34)}${p1Art('coin', 348, 222, 34)}</g>` : '');
        L.forEach((o, j) => { const x = 110 + j * 190, y = 84, open = st.step > j || st.done, cur = st.step === j && !st.done;
          s += `<path d="M${x - 18} ${y - 6} V${y - 30} Q${x} ${y - 52} ${x + 18} ${y - 30} V${y - (open ? 44 : 6)}" fill="none" stroke="#7C74A6" stroke-width="6"/><rect x="${x - 40}" y="${y - 8}" width="80" height="60" rx="10" fill="${open ? '#A8E6C1' : '#FFD54F'}" stroke="${cur ? '#E5487A' : '#C99A2E'}" stroke-width="${cur ? 4 : 2.5}"/>${ad1T(x, y + 30, open ? `☐ = ${o.k}` : '?', { s: 18, th: 1 })}`
            + ad1T(x, y + 82, o.s, { s: 17, c: cur ? '#C2185B' : '#2B2550' }); });
        s += p1Move('p1-bob', p1Art('crab', 520, 320, 60), -.3); return s; },
      steps: L.map(o => ({ ans: o.k, opts: bqOpts(o.k, [o.k + 1, o.k - 1, o.p > 9 ? o.p - o.n : o.n], 0, 81) })), dots: () => [],
      doneMsg: () => `ถูกต้อง! ${L.map(o => o.s.replace('☐', o.k)).join(' · ')}` }; },

  /* 932 ร้านค้าชายหาด */
  c2xShop(_i, _b, _m, r) { const lv = r.lv || 0, [n1] = shuffle(BMX_NM), it = pick([['ไอศกรีม', 'แท่ง', 'icecream', 'บาท'], ['ปลาย่าง', 'ไม้', 'fish', 'บาท'], ['ขนม', 'ห่อ', 'cookie', 'บาท']]), a = rnd(3, 8), b = rnd(4, 9), P = a * b, c = rnd(5, 20), x = rnd(20, 40);
    const story = lv === 0 ? `${n1}ซื้อ${it[0]} ${a} ${it[1]} ราคา${it[1]}ละ ${b} บาท ต้องจ่ายกี่บาท` : lv === 1 ? `ร้านมี${it[0]} ${x} ${it[1]} ${n1}ซื้อ ${a} ${it[1]} ราคา${it[1]}ละ ${b} บาท ต้องจ่ายกี่บาท` : `${n1}ซื้อ${it[0]} ${a} ${it[1]} ราคา${it[1]}ละ ${b} บาท และซื้อน้ำอีก ${c} บาท จ่ายทั้งหมดกี่บาท`;
    const sR = `${a} × ${b}`, F = lv === 2 ? P + c : P;
    return { ready: true, init() { },
      ask: st => st.done ? `จ่าย ${F} บาท` : st.step === 0 ? (lv === 2 ? `ค่า${it[0]}กี่บาท` : 'ประโยคไหนใช้หาคำตอบ') : lv === 2 ? `รวมค่าน้ำแล้วจ่ายทั้งหมดกี่บาท` : 'ต้องจ่ายกี่บาท',
      hint: st => st.step === 0 ? `หาคำว่า “ละ”: ${it[1]}ละ ${b} บาท ซื้อ ${a} ${it[1]} → ${a} × ${b}${lv === 1 ? ` (จำนวน ${x} ${it[1]}ที่ร้านมี ไม่ได้ใช้)` : ''}` : lv === 2 ? `${P} + ${c}` : `${a} × ${b}`,
      draw(st) { let s = bhSand() + `<rect x="16" y="54" width="568" height="62" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(300, 92, story, { s: story.length > 60 ? 15 : 17, th: 1 });
        s += `<rect x="40" y="136" width="300" height="160" rx="12" fill="#FFF6E6" stroke="#E8C48F" stroke-width="3"/><path d="M40 136 l20 -16 h260 l20 16" fill="#FF8A80" stroke="#E5487A" stroke-width="2.5"/>` + bhSign(190, 312, 170, `${it[1]}ละ ${b} บาท`, { s: 16, th: 1, f: '#FFE08A', st: '#C99A2E' });
        for (let q = 0; q < a; q++) s += p1Art(it[2], 80 + (q % 4) * 70, 210 + Math.floor(q / 4) * 74, 54);
        s += p1Move('p1-bob', p1Art('kid' + (a + 3) % 12, 460, 300, 110), -.3);
        if (st.step >= 1 || st.done) s += qzTag(460, 150, lv === 2 ? `${sR} = ${P}` : sR + (st.done ? ` = ${P}` : ''), { s: 17, ...QZ_GRN, w: 180 });
        if (st.done && lv === 2) s += qzTag(460, 186, `${P} + ${c} = ${F}`, { s: 17, ...QZ_GRN, w: 180 }); return s; },
      steps: lv === 2 ? [{ ans: P, opts: bhOpts(P, [a + b, P + b, P - a]) }, { ans: F, opts: bhOpts(F, [P, F + 10, P - c > 0 ? P - c : F + 1]) }]
        : [{ ans: sR, opts: bmxSents([sR, `${a} + ${b}`, lv === 1 ? `${x} × ${b}` : `${b} + ${b}`], [`${a} + ${a}`, `${b} − ${a}`, `${a + 1} × ${b}`]), wide: true }, { ans: P, opts: bhOpts(P, [a + b, P + b, P - b]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${sR} = ${P}${lv === 2 ? ` → ${P} + ${c} = ${F}` : ''} บาท` }; }
});

[[921, 'c2xBucket', 'ใส่เปลือกหอยลงถังให้เท่ากัน'], [922, 'c2xArr', 'ไข่เต่าใต้ผ้าขนหนู'], [923, 'c2xZero', 'เปลือกหอยหนึ่งและศูนย์'], [924, 'c2xHop', 'กบกระโดดตามแม่'], [925, 'c2xLegs', 'นับขาโต๊ะ ขาเก้าอี้'], [926, 'c2xFix', 'ปูเขียนสูตรคูณผิด'],
  [927, 'c2xBalloon', 'ลูกโป่งแม่ 8 แม่ 9'], [928, 'c2xTens', 'มัดไม้สิบ'], [929, 'c2xHide', 'ปูซ่อนเลขในการตั้งคูณ'], [930, 'c2xSpot', 'ปูตัวไหนตั้งคูณถูก'], [931, 'c2xLock', 'แม่กุญแจหีบสมบัติ'], [932, 'c2xShop', 'ร้านค้าชายหาด']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C5.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
