/* =========================================================
   v388 (ผู้ใช้ขอ: ทำเกมเสริมแนวเชาวน์ของบทที่เหลือใน ป.2 ทีละบท)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 11 แผนภูมิรูปภาพ (ด่าน 1041–1043) · ธีมชายหาด · Q.addPlay · คำนำหน้า bpc · ชนิดเกม c2p*
   1041 c2pTwo   1 รูปแทน 2: แตะนับทีละรูป (2 4 6 …) · วางรูปให้ได้จำนวนที่บอก · แถวมากที่สุด/น้อยที่สุด ต่างกันกี่ชิ้น (ไม่ใช่กี่รูป)
   1042 c2pFive  1 รูปแทน 5: แตะนับทีละ 5 · กุญแจหาย หา “1 รูปแทนเท่าไร” จากคำใบ้ · วางรูปวันที่ขายได้มากกว่าอีกวัน
   1043 c2pTen   1 รูปแทน 10 มีครึ่งรูป: แตะนับ (ครึ่งรูป = 5) · วางรูปเต็ม/ครึ่งรูป · เปลี่ยน 1 รูปแทน 5 เป็น 1 รูปแทน 10 แล้วรูปเป็นอย่างไร
   ไฟล์นี้อยู่หลัง p2cd.js
   ========================================================= */
let bpcUid = 0;
const BPC_TH = [{ t: 'เปลือกหอยที่เก็บได้', u: 'ชิ้น', a: 'shell', L: () => shuffle(BTM_NM.slice()).slice(0, 4) }, { t: 'ไอศกรีมที่ขายได้', u: 'โคน', a: 'icecream', L: () => ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี'] },
  { t: 'ปลาที่เรือแต่ละลำจับได้', u: 'ตัว', a: 'fish', L: () => ['เรือแดง', 'เรือฟ้า', 'เรือเขียว', 'เรือเหลือง'] }, { t: 'มะพร้าวที่ขายได้', u: 'ลูก', a: 'coconut', L: () => ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี'] }];
/* แผนภูมิรูปภาพ: rows = [[ชื่อ, ค่า]] · o: tapRow (แตะแถวได้), tapIco = แถวที่แตะนับรูปได้, cnt = นับไปแล้วกี่รูป, hl = แถวที่เน้น, key = ข้อความกุญแจ */
function bpcChart(T, rows, k, o = {}) { const n = rows.length, gap = Math.min(58, 218 / n), y0 = 66, S = 34, DX = 40; let s = `<rect width="600" height="340" fill="#FFF8EA"/><rect x="10" y="8" width="580" height="324" rx="16" fill="#fff" stroke="#E8C48F" stroke-width="3"/>` + ad1T(300, 38, T.t + (o.unitT ? '' : ''), { s: 18, th: 1, c: '#6B3E12' });
  rows.forEach(([lab, v], i) => { const y = y0 + i * gap + gap / 2, f = Math.floor(v / k), hf = v % k ? 1 : 0, hl = o.hl === i, tapI = o.tapIco === i;
    s += `<g${o.tapRow ? ` data-t="r${i}" class="ad1-tap"` : ''}><rect x="20" y="${y - gap / 2 + 3}" width="560" height="${gap - 6}" rx="10" fill="${hl ? '#FFF0B8' : i % 2 ? '#FBF6EA' : '#FFFDF7'}" stroke="${hl ? '#E5A92E' : 'none'}" stroke-width="3"/>` + ad1T(80, y + 6, lab, { s: 16, th: 1 });
    s += `<path d="M140 ${y - gap / 2 + 6} V${y + gap / 2 - 6}" stroke="#E8C48F" stroke-width="2"/>`;
    for (let j = 0; j < f + hf; j++) { const x = 166 + j * DX, half = j === f, done = tapI && j < (o.cnt || 0), id = 'bpc' + (++bpcUid), ic = p1Art(T.a, x, y + S * .42, S);
      const body = half ? `<defs><clipPath id="${id}"><rect x="${x - S / 2 - 2}" y="${y - S}" width="${S / 2 + 2}" height="${S * 2}"/></clipPath></defs><g clip-path="url(#${id})">${ic}</g>` : ic;
      s += tapI ? `<g data-t="i${j}" class="ad1-tap"><rect x="${x - DX / 2 + 1}" y="${y - gap / 2 + 4}" width="${DX - 2}" height="${gap - 8}" rx="8" fill="${done ? '#FFE08A' : 'transparent'}"/>${body}${done ? `<g class="tx-pop">${qzTag(x, y - gap / 2 + 2, (j + 1) * k - (half ? k / 2 : 0), { s: 12, ...QZ_GRN, w: 34 })}</g>` : ''}</g>` : body; }
    if (o.vals) s += ad1T(560, y + 6, `${v}`, { s: 15, th: 1, c: '#1E7A55', a: 'end' });
    s += '</g>'; });
  const ky = y0 + n * gap + 18; s += p1Art(T.a, 196, ky + 14, 30) + ad1T(222, ky + 8, o.key || `แทน${T.t.replace(/ที่.*$/, '')} ${k} ${T.u}`, { s: 15, th: 1, a: 'start', c: '#C2185B' }) + ad1T(160, ky + 8, 'กำหนดให้', { s: 14, th: 1, a: 'end', c: '#6B3E12' });
  return s; }
/* ปุ่มวางรูป */
const bpcBtns = (half) => (half ? bvlBtn('h', 362, 290, 54, 38, '+ครึ่ง', '#7C5CE0', 13) : '') + bvlBtn('p', 420, 290, 54, 38, '+1 รูป', '#2F7BC0', 13) + bvlBtn('m', 478, 290, 54, 38, '−1 รูป', '#8C84A8', 13) + bvlBtn('ok', 536, 290, 50, 38, 'เสร็จ', '#1E9C70', 13);
/* แถวที่ต้องวางรูปเอง: n รูปเต็ม + hf ครึ่ง */
function bpcVals(k, n, lo, hi, half) { const out = []; while (out.length < n) { const v = (half ? rnd(lo * 2, hi * 2) * k / 2 : rnd(lo, hi) * k); if (!out.includes(v)) out.push(v); } return out; }

Object.assign(AD1_GEN, Object.fromEntries(['c2pTwo', 'c2pFive', 'c2pTen'].map(k => [k, i => [i, 0, i % 3]])));

/* เกมเดียวใช้ได้ทั้ง 3 ด่าน: K = 2 / 5 / 10 */
function bpcGame(K, r) { const lv = r.lv || 0, T = pick(BPC_TH), labs = T.L(), HALF = K === 10, unitP = T.t.replace(/ที่.*$/, '');
  /* lv0: แตะนับแถว */
  if (lv === 0) { const V = bpcVals(K, 4, HALF ? 2 : 3, HALF ? 7 : (K === 2 ? 9 : 8), false); const i = rnd(0, 3); if (HALF) V[i] = rnd(2, 6) * 10 + 5; const rows = labs.map((l, j) => [l, V[j]]), v = V[i], n = Math.ceil(v / K);
    return { ready: false, init(st) { st.cnt = 0; },
      ask: st => !st.ready ? `แตะรูปของแถว “${labs[i]}” ทีละรูป นับทีละ ${K}${HALF ? ' (ครึ่งรูป = 5)' : ''}` : st.done ? `${labs[i]} ${v} ${T.u}` : `${labs[i]} มี${unitP}กี่${T.u}`,
      hint: st => !st.ready ? 'เริ่มแตะจากรูปแรกทางซ้าย' : `${Math.floor(v / K)} รูป × ${K}${HALF && v % K ? ' + ครึ่งรูป 5' : ''}`,
      draw: st => bpcChart(T, rows, K, { tapIco: st.ready ? -1 : i, cnt: st.cnt, hl: i, vals: st.done }),
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (j !== st.cnt) return { bad: 'นับจากรูปแรกทางซ้ายไปทีละรูป' }; st.cnt++; sfx.pop && sfx.pop(st.cnt + 1); if (st.cnt === n) st.ready = true; },
      key: st => 'i' + st.cnt, solve(st) { st.cnt = n; st.ready = true; },
      steps: [bmzNum(v, [n, v + K, HALF ? Math.ceil(v / K) * K : v - K], 1000)], dots: () => [], doneMsg: () => `ถูกต้อง! ${labs[i]} ${v} ${T.u}` }; }
  /* lv1: ด่าน 2 และ 10 วางรูปเอง · ด่าน 5 กุญแจหาย */
  if (lv === 1 && K === 5) { const V = bpcVals(5, 4, 2, 9, false), rows = labs.map((l, j) => [l, V[j]]), i = rnd(0, 3), j2 = (i + rnd(1, 3)) % 4, KC = [2, 4, 5, 10];
    return { ready: false, init() { },
      ask: st => !st.ready ? `กุญแจหาย! ${labs[i]} มี ${V[i]} ${T.u} — 1 รูปแทนเท่าไร (แตะ)` : st.done ? `${labs[j2]} ${V[j2]} ${T.u}` : `${labs[j2]} มี${unitP}กี่${T.u}`,
      hint: st => !st.ready ? `${labs[i]} มี ${V[i] / 5} รูป · ${V[i] / 5} × ? = ${V[i]}` : `${V[j2] / 5} รูป × 5`,
      draw(st) { let s = bpcChart(T, rows, 5, { hl: st.ready ? j2 : i, key: st.ready ? undefined : `แทน${unitP} ? ${T.u}` });
        if (!st.ready) KC.forEach((c, x) => { s += `<g data-t="c${c}" class="ad1-tap"><rect x="${380 + x * 52}" y="288" width="46" height="40" rx="10" fill="#FFF0F5" stroke="#E5487A" stroke-width="2.5"/>${ad1T(403 + x * 52, 315, c, { s: 18, c: '#C2185B' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const c = +id.slice(1); if (c !== 5) return { bad: `ถ้า 1 รูปแทน ${c} — ${labs[i]} จะมี ${V[i] / 5 * c} ${T.u} ไม่ใช่ ${V[i]}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'c5', solve(st) { st.ready = true; }, steps: [bmzNum(V[j2], [V[j2] / 5, V[j2] + 5, V[j2] - 5])], dots: () => [], doneMsg: () => `ถูกต้อง! 1 รูปแทน 5 · ${labs[j2]} ${V[j2]} ${T.u}` }; }
  if (lv === 1) { const V = bpcVals(K, 3, HALF ? 2 : 3, HALF ? 6 : 8, false), Vt = HALF ? rnd(2, 6) * 10 + 5 : rnd(3, 9) * 2, rows = [...labs.slice(0, 3).map((l, j) => [l, V[j]]), [labs[3], 0]], need = Math.floor(Vt / K), hfN = Vt % K ? 1 : 0;
    const s2 = HALF ? { ans: '1 รูปครึ่ง', opts: ['1 รูป', '1 รูปครึ่ง', '2 รูป', '15 รูป'], wide: true } : bmzNum(2, [4, 1, 3], 20);
    return { ready: false, init(st) { st.n = 0; st.h = 0; },
      ask: st => !st.ready ? `${labs[3]} มี ${Vt} ${T.u} — วางรูปในแถวสุดท้ายให้ถูก แล้วแตะ “เสร็จ”` : st.done ? `${labs[3]} ใช้ ${need} รูป${hfN ? 'ครึ่ง' : ''}` : HALF ? `ถ้า${labs[3]}มีเพิ่มอีก 15 ${T.u} ต้องวาดเพิ่มกี่รูป` : `ถ้า${labs[3]}มีเพิ่มอีก 4 ${T.u} ต้องวาดเพิ่มกี่รูป`,
      hint: st => !st.ready ? `${Vt} ÷ ${K}${HALF ? ' (เหลือ 5 = ครึ่งรูป)' : ''}` : HALF ? '10 = 1 รูป · 5 = ครึ่งรูป' : '1 รูปแทน 2 → 4 ใช้ 2 รูป',
      draw(st) { const cur = st.n * K + st.h * K / 2; let s = bpcChart(T, [...rows.slice(0, 3), [labs[3], cur]], K, { hl: 3 }); if (!st.ready) s += bpcBtns(HALF); return s; },
      tap(id, st) { if (st.ready) return; if (id === 'p') { if (st.h) return { bad: 'ครึ่งรูปต้องอยู่ท้ายสุด — แตะ “−1 รูป” เอาครึ่งรูปออกก่อน' }; if (st.n >= 10) return; st.n++; sfx.pop && sfx.pop(3); return; }
        if (id === 'm') { if (st.h) st.h = 0; else if (st.n > 0) st.n--; return; } if (id === 'h') { if (st.h) return { bad: 'ครึ่งรูปมีได้แค่รูปเดียว' }; st.h = 1; return; }
        if (id === 'ok') { const cur = st.n * K + st.h * K / 2; if (cur !== Vt) { st.n = 0; st.h = 0; return { bad: `วางไว้ ${cur} ${T.u} ไม่ใช่ ${Vt} ${T.u} — ลองใหม่` }; } st.ready = true; sfx.pop && sfx.pop(6); } },
      key: st => st.h && !hfN || st.h && st.n !== need ? 'm' : st.n < need ? 'p' : st.n > need ? 'm' : hfN && !st.h ? 'h' : 'ok', solve(st) { st.n = need; st.h = hfN; st.ready = true; },
      steps: [s2], dots: () => [], doneMsg: () => HALF ? `ถูกต้อง! ${Vt} ${T.u} = ${need} รูปครึ่ง · 15 ${T.u} = 1 รูปครึ่ง` : `ถูกต้อง! ${Vt} ${T.u} = ${need} รูป · 4 ${T.u} = 2 รูป` }; }
  /* lv2 */
  if (K === 5) { const V = bpcVals(5, 3, 2, 6, false), d = pick([5, 10, 15]), b = rnd(0, 2), Vt = V[b] + d, rows = [...labs.slice(0, 3).map((l, j) => [l, V[j]]), [labs[3], 0]], need = Vt / 5;
    return { ready: false, init(st) { st.n = 0; },
      ask: st => !st.ready ? `${labs[3]} มีมากกว่า${labs[b]} ${d} ${T.u} — วางรูปในแถวสุดท้าย แล้วแตะ “เสร็จ”` : st.done ? `รวม ${V[b] + Vt} ${T.u}` : `${labs[b]}และ${labs[3]} รวมกันมีกี่${T.u}`,
      hint: st => !st.ready ? `${labs[b]} ${V[b]} + ${d} = ${Vt} → ${Vt} ÷ 5 รูป` : `${V[b]} + ${Vt}`,
      draw(st) { let s = bpcChart(T, [...rows.slice(0, 3), [labs[3], st.n * 5]], 5, { hl: 3 }); if (!st.ready) s += bpcBtns(false); return s; },
      tap(id, st) { if (st.ready) return; if (id === 'p') { if (st.n < 10) st.n++; sfx.pop && sfx.pop(3); return; } if (id === 'm') { if (st.n > 0) st.n--; return; }
        if (id === 'ok') { if (st.n !== need) { return { bad: `วางไว้ ${st.n * 5} ${T.u} — ${labs[3]} ต้องมี ${labs[b]} ${V[b]} + ${d}` }; } st.ready = true; sfx.pop && sfx.pop(6); } },
      key: st => st.n < need ? 'p' : st.n > need ? 'm' : 'ok', solve(st) { st.n = need; st.ready = true; },
      steps: [bmzNum(V[b] + Vt, [V[b] + d, Vt, V[b] + Vt + 5])], dots: () => [], doneMsg: () => `ถูกต้อง! ${V[b]} + ${Vt} = ${V[b] + Vt} ${T.u}` }; }
  if (K === 10) { const V = bpcVals(5, 4, 3, 10, false); if (!V.some(v => v % 10)) V[0] = 35; const rows = labs.map((l, j) => [l, V[j]]), i = V.findIndex(v => v % 10), f = Math.floor(V[i] / 10), sR = `${f} รูปครึ่ง`;
    return { ready: false, init(st) { st.sw = 0; },
      ask: st => !st.ready ? 'แผนภูมินี้ 1 รูปแทน 5 — แตะ “เปลี่ยนเป็น 1 รูปแทน 10” แล้วดูว่ารูปเปลี่ยนไปอย่างไร' : st.done ? 'รูปน้อยลงครึ่งหนึ่ง' : st.step === 0 ? `เมื่อ 1 รูปแทน 10 — ${labs[i]} (${V[i]} ${T.u}) ใช้กี่รูป` : 'เปลี่ยนจาก 1 รูปแทน 5 เป็น 1 รูปแทน 10 จำนวนรูปเป็นอย่างไร',
      hint: st => !st.ready ? 'แตะปุ่มสีม่วงด้านล่าง' : st.step === 0 ? `${V[i]} = ${f} สิบ กับอีก 5 → ครึ่งรูป` : 'นับรูปก่อนและหลังเปลี่ยน',
      draw(st) { let s = bpcChart(T, rows, st.sw ? 10 : 5, { hl: st.ready ? i : -1 }); if (!st.ready) s += bvlBtn('sw', 390, 290, 194, 38, 'เปลี่ยนเป็น 1 รูปแทน 10', '#7C5CE0', 13); return s; },
      tap(id, st) { if (st.ready || id !== 'sw') return; st.sw = 1; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'sw', solve(st) { st.sw = 1; st.ready = true; },
      steps: [{ ans: sR, opts: [`${f} รูป`, sR, `${f + 1} รูป`, `${V[i] / 5} รูป`], wide: true }, { ans: 'น้อยลงครึ่งหนึ่ง', opts: ['น้อยลงครึ่งหนึ่ง', 'เท่าเดิม', 'มากขึ้นเท่าตัว'], wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${V[i]} ${T.u}: 1 รูปแทน 5 ใช้ ${V[i] / 5} รูป · 1 รูปแทน 10 ใช้ ${sR}` }; }
  /* K = 2 lv2: แถวมากสุด/น้อยสุด ต่างกันกี่ชิ้น */
  const V = bpcVals(2, 4, 2, 10, false), rows = labs.map((l, j) => [l, V[j]]), want = pick(['max', 'min']), i = V.indexOf(want === 'max' ? Math.max(...V) : Math.min(...V)), dV = Math.max(...V) - Math.min(...V);
  return { ready: false, init() { },
    ask: st => !st.ready ? `แถวไหนมี${unitP}${want === 'max' ? 'มากที่สุด' : 'น้อยที่สุด'} (แตะแถว)` : st.done ? `ต่างกัน ${dV} ${T.u}` : `แถวที่มากที่สุดกับน้อยที่สุด ต่างกันกี่${T.u}`,
    hint: st => !st.ready ? 'แถวที่รูปยาวที่สุด/สั้นที่สุด' : `ต่างกัน ${dV / 2} รูป · 1 รูปแทน 2`,
    draw: st => bpcChart(T, rows, 2, { tapRow: !st.ready, hl: st.ready ? i : -1, vals: st.done }),
    tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (j !== i) return { bad: `${labs[j]} มี ${V[j] / 2} รูป — ยังไม่ใช่${want === 'max' ? 'มากที่สุด' : 'น้อยที่สุด'}` }; st.ready = true; sfx.pop && sfx.pop(5); },
    key: () => 'r' + i, solve(st) { st.ready = true; }, steps: [bmzNum(dV, [dV / 2, dV + 2, dV - 2 > 0 ? dV - 2 : dV + 4], 100)], dots: () => [], doneMsg: () => `ถูกต้อง! ต่างกัน ${dV / 2} รูป = ${dV} ${T.u}` }; }

Object.assign(AD1_GAMES, { c2pTwo: (_i, _b, _m, r) => bpcGame(2, r), c2pFive: (_i, _b, _m, r) => bpcGame(5, r), c2pTen: (_i, _b, _m, r) => bpcGame(10, r) });

[[1041, 'c2pTwo', 'หนึ่งรูปแทนสอง'], [1042, 'c2pFive', 'หนึ่งรูปแทนห้า'], [1043, 'c2pTen', 'หนึ่งรูปแทนสิบ']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C11.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
