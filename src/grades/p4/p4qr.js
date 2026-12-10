/* =========================================================
   v418 (ผู้ใช้ขอ: ทำเกมเสริม ป.4 ที่เหลือ) แบบฝึกหัดเสริม ป.4 บทที่ 9 รูปสี่เหลี่ยมมุมฉาก (ด่าน 1481–1494) · Q.addPlay · คำนำหน้า q4r · ชนิดเกม c4r*
   1481 c4rKind   แตะรูปสี่เหลี่ยมจัตุรัส / ผืนผ้า / มุมฉากทั้งสี่ (หลอกด้านขนาน ขนมเปียกปูน คางหมู) → สมบัติ
   1482 c4rDiag   แตะจุดมุมสองจุดที่ตรงข้ามกันเพื่อลากเส้นทแยงมุม (แตะจุดติดกัน = ด้าน) → สมบัติเส้นทแยงมุม
   1483 c4rBuild  สร้างรูปบนกระดานจุด: แตะจุด B C D ตามความยาวที่กำหนด
   1484 c4rPerim  เดินรอบรั้ว: แตะด้านต่อกันทีละด้าน → ความยาวรอบรูป
   1485 c4rPolyP  รูปตัว L: แตะด้านที่ยังไม่รู้ความยาว เพื่อคิดจากด้านตรงข้าม → ความยาวรอบรูป
   1486 c4rCount  นับตาราง: แตะทีละแถวจากบนลงล่าง → พื้นที่
   1487 c4rUnit   เลือกหน่วย: แตะสิ่งที่วัดด้วย ตร.ซม. / ตร.ม. / ตารางวา → ความสัมพันธ์ของหน่วย
   1488 c4rApprox บึงในทะเลทราย: แตะช่องที่ไม่เต็มทุกช่อง (2 ช่อง ≈ 1 ช่อง) → พื้นที่โดยประมาณ
   1489 c4rArea / 1490 c4rSq  ปูกระเบื้องทีละแถว (แถวละกี่แผ่น) → กว้าง × ยาว / ด้าน × ด้าน
   1491 c4rPolyA  รูปตัว L แบ่งเป็นสองผืนผ้า → พื้นที่แต่ละส่วน → รวม (ระดับยาก: รูปใหญ่ลบส่วนที่ขาด)
   1492 c4rVs     พื้นที่เท่ากันแต่รอบรูปไม่เท่ากัน: แตะรูปที่รอบรูปยาวที่สุด / สั้นที่สุด / พื้นที่มากที่สุด
   1493 c4rWordP / 1494 c4rWordA  โจทย์รั้ว / ปูกระเบื้อง มีภาพช่วยคิด
   ไฟล์นี้อยู่หลัง p4qa.js
   ========================================================= */
const q4rO = (ans, wr) => ({ ans, opts: shuffle([ans, ...[...new Set(wr)].filter(w => w && w !== ans)].slice(0, 3)), wide: true });
const q4rNO = (ans, wr) => ({ ans: fmt(ans), opts: [...new Set([ans, ...wr])].filter(v => Number.isInteger(v) && v > 0).slice(0, 4).sort((a, b) => a - b).map(fmt) });
const q4rPoly = (P, f = '#FFE3A8', st = '#8A5A1E', w = 3) => `<path d="M${P.map(p => p.join(' ')).join(' L')} Z" fill="${f}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`;
const q4rGrid = (x0, y0, c, nc, nr, col = '#E8DCC0') => { let s = ''; for (let i = 0; i <= nc; i++) s += `<path d="M${x0 + i * c} ${y0} V${y0 + nr * c}" stroke="${col}" stroke-width="1.2"/>`; for (let j = 0; j <= nr; j++) s += `<path d="M${x0} ${y0 + j * c} H${x0 + nc * c}" stroke="${col}" stroke-width="1.2"/>`; return s; };
/* รูปตัว L: กล่องใหญ่ W × H ตัดมุมขวาบน w × h */
const q4rL = () => { const W = rnd(6, 10), H = rnd(5, 8), w = rnd(2, W - 3), h = rnd(2, H - 3); return { W, H, w, h, A: W * H - w * h, P: 2 * (W + H) }; };

Object.assign(AD1_GEN, Object.fromEntries(['c4rKind', 'c4rDiag', 'c4rBuild', 'c4rPerim', 'c4rPolyP', 'c4rCount', 'c4rUnit', 'c4rApprox', 'c4rArea', 'c4rSq', 'c4rPolyA', 'c4rVs', 'c4rWordP', 'c4rWordA'].map(k => [k, i => [i, 0, i % 3]])));

/* ปูกระเบื้องทีละแถว */
function q4rTile(sq, r) { const lv = r.lv || 0, a = sq ? rnd(3, lv === 2 ? 9 : 7) : rnd(2, 6), b = sq ? a : a + rnd(1, lv === 2 ? 6 : 4), B = shuffle([b, b + 1, Math.max(1, b - 1) === b ? b + 2 : b - 1]), c = Math.min(30, 210 / a, 420 / b), x0 = 300 - b * c / 2, y0 = 60;
  return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? `ปูกระเบื้องพื้น${sq ? `จัตุรัสด้านละ ${a} เมตร` : `กว้าง ${a} เมตร ยาว ${b} เมตร`} (แผ่นละ 1 ตารางเมตร) — แตะปุ่มที่ถูกเพื่อปูทีละแถว (${st.k}/${a})` : st.done ? `พื้นที่ = ${a} × ${b} = ${a * b} ตารางเมตร` : st.step === 0 ? 'พื้นที่กี่ตารางเมตร' : 'ใช้สูตรใด',
    hint: st => !st.ready ? `ด้านยาว ${b} เมตร แถวหนึ่งจึงมี ${b} แผ่น` : st.step === 0 ? `${a} แถว แถวละ ${b} แผ่น` : sq ? 'ด้าน × ด้าน' : 'กว้าง × ยาว',
    draw(st) { let s = q4Bg({ cactus: false }); for (let i = 0; i < st.k; i++) for (let j = 0; j < b; j++) s += `<rect x="${x0 + j * c + 1}" y="${y0 + i * c + 1}" width="${c - 2}" height="${c - 2}" rx="3" fill="${(i + j) % 2 ? '#F2C66A' : '#E8B866'}"/>`;
      s += `<rect x="${x0}" y="${y0}" width="${b * c}" height="${a * c}" fill="none" stroke="#8A5A1E" stroke-width="3"/>` + q4rGrid(x0, y0, c, b, a, '#E8DCC000') + ad1T(300, y0 - 14, `${b} ม.`, { s: 16, c: '#6B3E12' }) + ad1T(x0 - 12, y0 + a * c / 2 + 5, `${a} ม.`, { s: 16, c: '#6B3E12', a: 'end' });
      if (!st.ready) B.forEach((v, j) => { s += bvlBtn('b' + v, 40 + j * 180, 286, 160, 44, `แถวละ ${v} แผ่น`, ['#2F7BC0', '#1E9C70', '#E5A92E'][j], 16); });
      else s += qzTag(300, 304, `${a} แถว × ${b} แผ่น = ${a * b} แผ่น`, { s: 17, ...QZ_GRN, w: 320, th: 1 }); return s; },
    tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== b) return { bad: `ด้านยาว ${b} เมตร วางแผ่น 1 × 1 ได้แถวละ ${b} แผ่น ไม่ใช่ ${v}` }; st.k++; sfx.pop && sfx.pop(st.k % 8 + 1); if (st.k === a) st.ready = true; },
    key: () => 'b' + b, solve(st) { st.k = a; st.ready = true; },
    steps: [q4rNO(a * b, [2 * (a + b), a + b, a * b + b]), q4rO(sq ? `ด้าน × ด้าน = ${a} × ${a}` : `กว้าง × ยาว = ${a} × ${b}`, [sq ? `4 × ด้าน = 4 × ${a}` : `2 × (กว้าง + ยาว) = 2 × (${a} + ${b})`, sq ? `ด้าน + ด้าน = ${a} + ${a}` : `กว้าง + ยาว = ${a} + ${b}`])],
    dots: () => [], doneMsg: () => `ถูกต้อง! ${a} × ${b} = ${a * b} ตารางเมตร` }; }

/* โจทย์ */
function q4rWord(area, r) { const lv = r.lv || 0, nm = q4bNm(); let T;
  if (!area) { const a = rnd(8, 30), b = a + rnd(3, 20), P = 2 * (a + b);
    T = [{ L: [`สวนผืนผ้ากว้าง ${a} เมตร ยาว ${b} เมตร`, 'ล้อมรั้วรอบสวนต้องใช้รั้วยาวกี่เมตร'], e: `2 × (${a} + ${b})`, w: [`${a} × ${b}`, `${a} + ${b}`], ans: P, u: 'เมตร', fig: [a, b] },
      { L: [`ลานจัตุรัสยาวด้านละ ${a} เมตร`, `ล้อมรั้ว 3 รอบ ใช้รั้วกี่เมตร`], e: `4 × ${a} × 3`, w: [`4 × ${a}`, `${a} × ${a} × 3`], ans: 12 * a, u: 'เมตร', fig: [a, a] },
      { L: [`รั้วรอบสนามผืนผ้ายาว ${P} เมตร สนามยาว ${b} เมตร`, 'สนามกว้างกี่เมตร'], e: `(${P} ÷ 2) − ${b}`, w: [`${P} − ${b}`, `(${P} − ${b}) ÷ 2`], ans: a, u: 'เมตร', fig: [a, b], hide: 1 }][lv]; }
  else { const a = rnd(3, 9), b = a + rnd(1, 6), p = pick([50, 80, 120, 150]);
    T = [{ L: [`ห้องกว้าง ${a} เมตร ยาว ${b} เมตร`, 'ปูกระเบื้องเต็มห้อง พื้นที่กี่ตารางเมตร'], e: `${a} × ${b}`, w: [`2 × (${a} + ${b})`, `${a} + ${b}`], ans: a * b, u: 'ตารางเมตร', fig: [a, b] },
      { L: [`ห้องกว้าง ${a} เมตร ยาว ${b} เมตร ปูพรมตารางเมตรละ ${p} บาท`, 'ต้องจ่ายเงินกี่บาท'], e: `(${a} × ${b}) × ${p}`, w: [`2 × (${a} + ${b}) × ${p}`, `(${a} + ${b}) × ${p}`], ans: a * b * p, u: 'บาท', fig: [a, b] },
      { L: [`สนามผืนผ้าพื้นที่ ${a * b} ตารางเมตร กว้าง ${a} เมตร`, 'สนามยาวกี่เมตร'], e: `${a * b} ÷ ${a}`, w: [`${a * b} − ${a}`, `${a * b} × ${a}`], ans: b, u: 'เมตร', fig: [a, b], hide: 2 }][lv]; }
  const [fa, fb] = T.fig, k = Math.min(130 / fa, 380 / fb, 30), x0 = 300 - fb * k / 2, y0 = 130;
  return { ready: true,
    ask: st => st.done ? `ตอบ ${fmt(T.ans)} ${T.u}` : st.step === 0 ? `${T.L.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : 'คำตอบเท่าใด',
    hint: st => st.step === 0 ? (area ? 'พื้นที่ = กว้าง × ยาว' : 'ความยาวรอบรูป = ผลบวกความยาวทุกด้าน') : 'คิดในวงเล็บก่อน',
    draw(st) { let s = q4Bg({ cactus: false }) + bmzStory(T.L, 6); s += `<rect x="${x0}" y="${y0}" width="${fb * k}" height="${fa * k}" fill="${area ? '#F2C66A' : '#D8EFC4'}" stroke="${area ? '#8A5A1E' : '#8A5A1E'}" stroke-width="${area ? 3 : 6}" stroke-dasharray="${area ? '' : '10 5'}"/>`;
      s += ad1T(300, y0 - 10, T.hide === 2 && !st.done ? '? ม.' : `${fb} ม.`, { s: 15, c: '#6B3E12' }) + ad1T(x0 - 10, y0 + fa * k / 2 + 5, T.hide === 1 && !st.done ? '? ม.' : `${fa} ม.`, { s: 15, c: '#6B3E12', a: 'end' });
      if (st.done) s += qzTag(300, 300, `${T.e} = ${fmt(T.ans)}`, { s: 18, ...QZ_GRN, w: 340 }); return s; },
    steps: [q4rO(T.e, T.w), q4rNO(T.ans, [T.ans + 10, T.ans * 2, Math.max(1, T.ans - 4)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.e} = ${fmt(T.ans)} ${T.u}` }; }

Object.assign(AD1_GAMES, {
  /* 1481 ชนิดของรูปสี่เหลี่ยมมุมฉาก */
  c4rKind(_i, _b, _m, r) { const lv = r.lv || 0, SH = { sq: 'จัตุรัส', re: 'ผืนผ้า', pa: 'ด้านขนาน', rh: 'ขนมเปียกปูน', tr: 'คางหมู' }, want = lv === 0 ? ['sq'] : lv === 1 ? ['re'] : ['sq', 're'], pool = lv === 1 ? ['re', 're', 'pa', 'rh', 'tr'] : ['sq', 're', 'sq', 'pa', 'rh', 'tr', 're'];
    let K; do { K = range(1, 6).map(() => pick(pool)); } while (K.filter(k => want.includes(k)).length < 2 || K.filter(k => !want.includes(k)).length < 2);
    const T = K.map((k, i) => want.includes(k) ? i : -1).filter(i => i >= 0), W = lv === 0 ? 'รูปสี่เหลี่ยมจัตุรัส' : lv === 1 ? 'รูปสี่เหลี่ยมผืนผ้า' : 'รูปสี่เหลี่ยมมุมฉาก (จัตุรัสหรือผืนผ้า)';
    const shp = (k, cx, cy) => { const s = 40, w = 62; const P = { sq: [[-s, -s], [s, -s], [s, s], [-s, s]], re: [[-w, -30], [w, -30], [w, 30], [-w, 30]], pa: [[-48, -30], [62, -30], [48, 30], [-62, 30]], rh: [[0, -46], [40, 0], [0, 46], [-40, 0]], tr: [[-34, -30], [34, -30], [60, 30], [-60, 30]] }[k];
      return q4rPoly(P.map(([x, y]) => [cx + x, cy + y]), Q4_COL[['sq', 're', 'pa', 'rh', 'tr'].indexOf(k)], '#2B2550', 2.5) + (k === 'sq' || k === 're' ? `<path d="M${cx + P[0][0]} ${cy + P[0][1] + 10} h10 v-10" fill="none" stroke="#2B2550" stroke-width="1.5"/>` : ''); };
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะ${W}ทุกรูป (${st.on.length}/${T.length})` : st.done ? `${W}` : `${W}มีสมบัติอย่างไร`,
      hint: () => lv === 0 ? 'มุมฉาก 4 มุม ด้านยาวเท่ากันทุกด้าน' : lv === 1 ? 'มุมฉาก 4 มุม ด้านตรงข้ามยาวเท่ากัน ด้านกว้างไม่เท่าด้านยาว' : 'ดูว่ามีมุมฉากครบ 4 มุมไหม',
      draw(st) { let s = q4Bg({ cactus: false }); K.forEach((k, j) => { const x = 20 + (j % 3) * 190, y = 18 + Math.floor(j / 3) * 154, on = st.on.includes(j) || (st.ready && T.includes(j)); s += j3Card(st.ready ? '' : 'c' + j, x, y, 176, 140, on, shp(k, x + 88, y + 70)); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (!want.includes(K[j])) return { bad: `รูปนี้คือรูปสี่เหลี่ยม${SH[K[j]]}${['pa', 'rh', 'tr'].includes(K[j]) ? ' ไม่มีมุมฉาก' : ''}` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === T.length) st.ready = true; },
      key: st => 'c' + T.find(j => !st.on.includes(j)), solve(st) { st.on = T.slice(); st.ready = true; },
      steps: [lv === 0 ? q4rO('มุมฉาก 4 มุม ด้านยาวเท่ากันทุกด้าน', ['มุมฉาก 4 มุม ด้านตรงข้ามยาวเท่ากันเท่านั้น', 'ด้านยาวเท่ากันทุกด้าน ไม่มีมุมฉาก']) : lv === 1 ? q4rO('มุมฉาก 4 มุม ด้านตรงข้ามยาวเท่ากัน', ['ด้านยาวเท่ากันทุกด้าน ไม่มีมุมฉาก', 'มีด้านคู่หนึ่งขนานกันเท่านั้น']) : q4rO('มีมุมฉากทั้ง 4 มุม', ['มีด้านยาวเท่ากันทุกด้าน', 'มีด้านขนานกัน 1 คู่'])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${W}` }; },

  /* 1482 เส้นทแยงมุม */
  c4rDiag(_i, _b, _m, r) { const lv = r.lv || 0, sq = lv === 2, w = sq ? 200 : rnd(240, 320), h = sq ? 200 : rnd(130, 190), x0 = 300 - w / 2, y0 = 170 - h / 2, L4 = shuffle(Q4A_L.slice()).slice(0, 4), P = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], cm = sq ? rnd(4, 9) : 0;
    return { ready: false, init(st) { st.sel = null; st.d = []; },
      ask: st => !st.ready ? `ลากเส้นทแยงมุมทั้งสองเส้น — แตะจุดมุม แล้วแตะจุดมุมที่อยู่ตรงข้าม (${st.d.length}/2)` : st.done ? (sq ? 'ยาวเท่ากัน แบ่งครึ่งกัน และตัดกันเป็นมุมฉาก' : 'ยาวเท่ากัน และแบ่งครึ่งซึ่งกันและกัน') : lv === 1 ? `เส้นทแยงมุม ${L4[0]}${L4[2]} ยาว 10 ซม. เส้น ${L4[1]}${L4[3]} ยาวเท่าใด` : 'เส้นทแยงมุมของรูปนี้มีสมบัติอย่างไร',
      hint: st => !st.ready ? 'เส้นทแยงมุมเชื่อมจุดมุมที่ไม่อยู่ติดกัน' : 'วัดความยาวเส้นทแยงมุมทั้งสองเส้นดู',
      draw(st) { let s = q4Bg({ cactus: false }) + `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#FFF3C9" stroke="#8A5A1E" stroke-width="3"/>`;
        st.d.forEach(([i, j], k) => { s += `<path d="M${P[i][0]} ${P[i][1]} L${P[j][0]} ${P[j][1]}" stroke="${['#E5487A', '#2F7BC0'][k]}" stroke-width="4"/>`; });
        if (st.d.length === 2) { s += `<circle cx="300" cy="170" r="6" fill="#1E9C70"/>`; if (sq) s += `<path d="M300 156 L314 170 L300 184 L286 170Z" fill="none" stroke="#1E9C70" stroke-width="2"/>`; }
        P.forEach((p, i) => { s += `<g${st.ready ? '' : ` data-t="v${i}" class="ad1-tap"`}><circle cx="${p[0]}" cy="${p[1]}" r="18" fill="#FFFFFF01"/><circle cx="${p[0]}" cy="${p[1]}" r="${st.sel === i ? 11 : 7}" fill="${st.sel === i ? '#E5A92E' : '#2B2550'}"/></g>` + ad1T(p[0] + (i === 1 || i === 2 ? 20 : -20), p[1] + (i < 2 ? -8 : 22), L4[i], { s: 20 }); });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.sel == null) { if (st.d.some(([a, b]) => a === i || b === i)) return { bad: 'จุดนี้มีเส้นทแยงมุมแล้ว เลือกจุดมุมอื่น' }; st.sel = i; return; }
        if (i === st.sel) { st.sel = null; return; } if ((i + 2) % 4 !== st.sel) { const s0 = st.sel; st.sel = null; return { bad: `${L4[s0]}${L4[i]} คือด้านของรูป ไม่ใช่เส้นทแยงมุม` }; } st.d.push([st.sel, i]); st.sel = null; sfx.pop && sfx.pop(st.d.length + 4); if (st.d.length === 2) st.ready = true; },
      key: st => { if (st.sel != null) return 'v' + (st.sel + 2) % 4; return 'v' + [0, 1].find(i => !st.d.some(([a, b]) => a === i || b === i)); }, solve(st) { st.d = [[0, 2], [1, 3]]; st.ready = true; },
      steps: [lv === 1 ? { ans: '10 ซม.', opts: ['5 ซม.', '10 ซม.', '20 ซม.'] } : sq ? q4rO('ยาวเท่ากัน แบ่งครึ่งกัน และตัดกันเป็นมุมฉาก', ['ยาวไม่เท่ากัน', 'ยาวเท่ากัน แต่ไม่ตัดกัน']) : q4rO('ยาวเท่ากัน และแบ่งครึ่งซึ่งกันและกัน', ['ยาวไม่เท่ากัน', 'ตัดกันเป็นมุมฉากเสมอ'])],
      dots: () => [], doneMsg: () => `ถูกต้อง! เส้นทแยงมุม ${L4[0]}${L4[2]} กับ ${L4[1]}${L4[3]} ยาวเท่ากัน${cm ? '' : ''}` }; },

  /* 1483 สร้างรูปสี่เหลี่ยมบนกระดานจุด */
  c4rBuild(_i, _b, _m, r) { const lv = r.lv || 0, sq = lv === 0, a = sq ? rnd(2, 4) : rnd(2, 4), b = sq ? a : a + rnd(2, 4), c = 40, NC = 11, NR = 6, x0 = 100, y0 = 60, A = [rnd(0, NC - 1 - b), NR - 1], S = [[A[0] + b, A[1]], [A[0] + b, A[1] - a], [A[0], A[1] - a]], NM = ['B', 'C', 'D'];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `สร้างรูปสี่เหลี่ยม${sq ? `จัตุรัสด้านละ ${a}` : `ผืนผ้ากว้าง ${a} ยาว ${b}`} ซม. (ช่องละ 1 ซม.) จาก A — แตะจุด ${NM[st.k]}` : st.done ? `ได้รูปสี่เหลี่ยม${sq ? 'จัตุรัส' : 'ผืนผ้า'} รอบรูป ${2 * (a + b)} ซม.` : 'ความยาวรอบรูปกี่เซนติเมตร',
      hint: st => !st.ready ? (st.k === 0 ? `จาก A ไปทางขวา ${b} ช่อง` : st.k === 1 ? `ขึ้นไป ${a} ช่อง (ตั้งฉาก)` : `ไปทางซ้าย ${b} ช่อง`) : `${a} + ${b} + ${a} + ${b}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>`; const X = cc => x0 + cc * c, Y = rr => y0 + rr * c, pts = [A, ...S.slice(0, st.k)];
        if (st.ready) s += q4rPoly([A, ...S].map(([cc, rr]) => [X(cc), Y(rr)]), '#FFE3A8', '#1E9C70', 4);
        else if (pts.length > 1) s += `<path d="M${pts.map(([cc, rr]) => `${X(cc)} ${Y(rr)}`).join(' L')}" fill="none" stroke="#1E9C70" stroke-width="4"/>`;
        for (let cc = 0; cc < NC; cc++) for (let rr = 0; rr < NR; rr++) s += `<g${st.ready ? '' : ` data-t="g${cc}_${rr}" class="ad1-tap"`}><circle cx="${X(cc)}" cy="${Y(rr)}" r="15" fill="#FFFFFF01"/><circle cx="${X(cc)}" cy="${Y(rr)}" r="4" fill="#C9B07A"/></g>`;
        pts.forEach(([cc, rr], i) => { s += `<circle pointer-events="none" cx="${X(cc)}" cy="${Y(rr)}" r="8" fill="#C2185B"/>` + ad1T(X(cc) - 14, Y(rr) + (rr === NR - 1 ? 26 : -12), ['A', ...NM][i], { s: 18, c: '#C2185B' }); });
        return s; },
      tap(id, st) { if (st.ready) return; const [cc, rr] = id.slice(1).split('_').map(Number), [tc, tr] = S[st.k], prev = st.k ? S[st.k - 1] : A; if (cc !== tc || rr !== tr) { const dx = Math.abs(cc - prev[0]), dy = Math.abs(rr - prev[1]); return { bad: dx && dy ? 'ด้านของรูปสี่เหลี่ยมมุมฉากต้องเป็นแนวตรง (ตั้งฉาก)' : `จุดนี้ห่าง ${dx || dy} ซม. — ต้องการ ${st.k === 1 ? a : b} ซม.` }; } st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.ready = true; },
      key: st => `g${S[st.k][0]}_${S[st.k][1]}`, solve(st) { st.k = 3; st.ready = true; },
      steps: [q4rNO(2 * (a + b), [a * b, a + b, 2 * (a + b) + 2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} ซม.` }; },

  /* 1484 ความยาวรอบรูป */
  c4rPerim(_i, _b, _m, r) { const lv = r.lv || 0, sq = lv === 2, a = rnd(4, 20), b = sq ? a : a + rnd(3, 25), u = lv ? 'ม.' : 'ซม.', k = Math.min(160 / a, 360 / b), w = b * k, h = a * k, x0 = 300 - w / 2, y0 = 160 - h / 2;
    const SD = [[[x0, y0], [x0 + w, y0], b], [[x0 + w, y0], [x0 + w, y0 + h], a], [[x0 + w, y0 + h], [x0, y0 + h], b], [[x0, y0 + h], [x0, y0], a]];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `อูฐเดินรอบรั้ว${sq ? 'จัตุรัส' : 'ผืนผ้า'} — แตะด้านต่อกันตามเข็มนาฬิกา เริ่มจากด้านบน (${st.k}/4)` : st.done ? `รอบรูป = ${2 * (a + b)} ${u}` : 'ความยาวรอบรูปเท่าใด',
      hint: st => !st.ready ? 'เดินต่อจากมุมที่อูฐยืนอยู่' : sq ? `4 × ${a}` : `2 × (${a} + ${b})`,
      draw(st) { let s = q4Bg({ cactus: false }) + `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#D8EFC4" stroke="#C9B07A" stroke-width="3"/>`;
        SD.forEach(([p, q, L], i) => { const done = i < st.k, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; s += `<g${st.ready || done ? '' : ` data-t="s${i}" class="ad1-tap"`}><path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="${done ? '#E5487A' : '#8A5A1E'}" stroke-width="${done ? 8 : 5}" stroke-dasharray="${done ? '' : '10 6'}"/><path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="#FFFFFF01" stroke-width="28"/></g>` + ((i === 0 || i === 3) || sq && i === 0 || done ? ad1T(mx + (i === 1 ? 26 : i === 3 ? -26 : 0), my + (i === 0 ? -12 : i === 2 ? 26 : 5), `${L} ${u}`, { s: 16, c: done ? '#C2185B' : '#6B3E12', a: i === 1 ? 'start' : i === 3 ? 'end' : 'middle' }) : ''); });
        const pos = SD[Math.min(st.k, 3)][st.k === 4 ? 1 : 0]; s += j3wArt('camel', pos[0], pos[1] + 10, 44);
        if (st.k) s += qzTag(300, 300, SD.slice(0, st.k).map(x => x[2]).join(' + ') + (st.done ? ` = ${2 * (a + b)}` : ''), { s: 17, ...QZ_BLU, w: 300 }); return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== st.k) return { bad: 'เดินต่อจากมุมที่อูฐยืน ตามเข็มนาฬิกา' }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 4) st.ready = true; },
      key: st => 's' + st.k, solve(st) { st.k = 4; st.ready = true; },
      steps: [q4rNO(2 * (a + b), [a * b, a + b, 2 * (a + b) + a])], dots: () => [], doneMsg: () => `ถูกต้อง! ${b} + ${a} + ${b} + ${a} = ${2 * (a + b)} ${u}` }; },

  /* 1485 รอบรูปหลายเหลี่ยม (ตัว L) */
  c4rPolyP(_i, _b, _m, r) { const lv = r.lv || 0, G = q4rL(), { W, H, w, h } = G, k = Math.min(226 / H, 420 / W, 34), x0 = 300 - W * k / 2, y0 = 40; /* v436: เว้นที่ให้ป้ายด้านล่างไม่ทับแถบวิธีคิด */
    const V = [[0, 0], [W - w, 0], [W - w, h], [W, h], [W, H], [0, H]].map(([x, y]) => [x0 + x * k, y0 + y * k]), LEN = [W - w, h, w, H - h, W, H], miss = lv === 2 ? [1, 2] : [0, 3];
    return { ready: false, init(st) { st.f = []; },
      ask: st => !st.ready ? `รูปตัว L ยังไม่รู้ความยาว 2 ด้าน (?) — แตะด้านนั้นเพื่อคิดจากด้านตรงข้าม (${st.f.length}/2)` : st.done ? `รอบรูป = ${G.P} ซม.` : 'ความยาวรอบรูปเท่าใด',
      hint: st => !st.ready ? 'ด้านที่มี ? คิดจากด้านที่ขนานกันฝั่งตรงข้าม' : `${LEN.join(' + ')}`,
      draw(st) { let s = q4Bg({ cactus: false }) + q4rPoly(V, '#FFE3A8');
        V.forEach((p, i) => { const q = V[(i + 1) % 6], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, horiz = p[1] === q[1], known = !miss.includes(i) || st.f.includes(i), out = i === 5 ? -1 : i === 4 ? 1 : i === 0 || i === 2 ? -1 : 1;
          s += `<g${st.ready ? '' : ` data-t="s${i}" class="ad1-tap"`}><path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="${miss.includes(i) ? (known ? '#1E9C70' : '#E5487A') : '#8A5A1E'}" stroke-width="${miss.includes(i) ? 6 : 3}"/><path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="#FFFFFF01" stroke-width="26"/></g>`;
          s += ad1T(mx + (horiz ? 0 : out * 24), my + (horiz ? (i === 4 ? 24 : -10) : 5), known ? `${LEN[i]}` : '?', { s: 18, c: miss.includes(i) ? (known ? '#1E9C70' : '#C2185B') : '#6B3E12' }); });
        if (st.f.length) s += qzTag(300, 316, st.f.map(i => i === 0 ? `${W} − ${w} = ${W - w}` : i === 3 ? `${H} − ${h} = ${H - h}` : i === 1 ? `${H} − ${H - h} = ${h}` : `${W} − ${W - w} = ${w}`).join('   และ   '), { s: 15, ...QZ_GRN, w: 420, th: 1 }); return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (!miss.includes(i)) return { bad: 'ด้านนี้รู้ความยาวแล้ว — หาด้านที่มี ?' }; if (st.f.includes(i)) return; st.f.push(i); sfx.pop && sfx.pop(st.f.length + 3); if (st.f.length === 2) st.ready = true; },
      key: st => 's' + miss.find(i => !st.f.includes(i)), solve(st) { st.f = miss.slice(); st.ready = true; },
      steps: [q4rNO(G.P, [G.A, G.P - h, G.P + w])], dots: () => [], doneMsg: () => `ถูกต้อง! ${LEN.join(' + ')} = ${G.P} ซม.` }; },

  /* 1486 นับตาราง */
  c4rCount(_i, _b, _m, r) { const lv = r.lv || 0, NR = rnd(3, 5), R = range(1, NR).map(() => [rnd(0, 2), rnd(3, lv ? 9 : 6)]), cnt = R.map(([s, n]) => n), A = cnt.reduce((x, y) => x + y, 0), c = 36, x0 = 120, y0 = 50;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `นับพื้นที่ทีละแถว — แตะแถวจากบนลงล่าง (${st.k}/${NR})` : st.done ? `พื้นที่ ${A} ตารางหน่วย` : 'พื้นที่ทั้งหมดกี่ตารางหน่วย',
      hint: st => !st.ready ? 'เริ่มจากแถวบนสุด' : cnt.join(' + '),
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>` + q4rGrid(x0, y0, c, 11, NR + 1);
        R.forEach(([s0, n], i) => { const done = i < st.k; s += `<g${st.ready || done ? '' : ` data-t="r${i}" class="ad1-tap"`}><rect x="${x0 + s0 * c}" y="${y0 + i * c}" width="${n * c}" height="${c}" fill="#FFFFFF01"/>`; for (let j = 0; j < n; j++) s += `<rect x="${x0 + (s0 + j) * c + 2}" y="${y0 + i * c + 2}" width="${c - 4}" height="${c - 4}" rx="4" fill="${done ? '#9CCB5A' : '#F2C66A'}" stroke="#8A5A1E" stroke-width="1.2"/>`;
          s += '</g>' + (done ? ad1T(x0 - 12, y0 + i * c + 24, n, { s: 18, c: '#1E9C70', a: 'end' }) : ''); });
        if (st.k) s += qzTag(300, 316, cnt.slice(0, st.k).join(' + ') + (st.done ? ` = ${A}` : ''), { s: 17, ...QZ_BLU, w: 300 }); return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== st.k) return { bad: 'นับเรียงจากแถวบนลงมา จะได้ไม่นับซ้ำหรือตกหล่น' }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === NR) st.ready = true; },
      key: st => 'r' + st.k, solve(st) { st.k = NR; st.ready = true; },
      steps: [q4rNO(A, [A + 1, A - 1, A + NR])], dots: () => [], doneMsg: () => `ถูกต้อง! ${cnt.join(' + ')} = ${A} ตารางหน่วย` }; },

  /* 1487 หน่วยของพื้นที่ */
  c4rUnit(_i, _b, _m, r) { const lv = r.lv || 0, U = ['ตารางเซนติเมตร', 'ตารางเมตร', 'ตารางวา'], O = [['แสตมป์', 0], ['พื้นห้องเรียน', 1], ['ที่ดินปลูกบ้าน', 2]], want = lv, P = shuffle([0, 1, 2]);
    const ico = (k, x, y) => k === 0 ? `<rect x="${x - 28}" y="${y - 34}" width="56" height="68" rx="4" fill="#fff" stroke="#E5487A" stroke-width="3" stroke-dasharray="4 3"/>` + p1Art('star', x, y + 14, 34)
      : k === 1 ? `<path d="M${x - 60} ${y + 30} L${x - 40} ${y - 30} H${x + 40} L${x + 60} ${y + 30}Z" fill="#E8C07A" stroke="#8A5A1E" stroke-width="2.5"/><rect x="${x - 20}" y="${y - 10}" width="40" height="18" fill="#C98A4B"/>` : `<rect x="${x - 70}" y="${y - 30}" width="140" height="66" fill="#9CCB5A" stroke="#4F9E35" stroke-width="2.5"/>` + p1Art('house', x, y + 30, 44);
    return { ready: false, init(st) { },
      ask: st => !st.ready ? `สิ่งใดควรวัดพื้นที่เป็น “${U[want]}” — แตะภาพ` : st.done ? (lv === 2 ? '1 ตารางวา = 4 ตารางเมตร' : lv === 1 ? '1 ตารางเมตร คือพื้นที่จัตุรัสด้านละ 1 เมตร' : '1 ตารางเซนติเมตร คือพื้นที่จัตุรัสด้านละ 1 ซม.') : lv === 2 ? '1 ตารางวาเท่ากับกี่ตารางเมตร' : `1 ${U[want]} คือพื้นที่ของรูปจัตุรัสที่ยาวด้านละเท่าใด`,
      hint: st => !st.ready ? 'ของเล็ก → ตร.ซม. · ห้อง → ตร.ม. · ที่ดิน → ตารางวา' : lv === 2 ? '1 วา = 2 เมตร → 2 × 2' : 'ดูชื่อหน่วย',
      draw(st) { let s = q4Bg({ cactus: false }); P.forEach((k, j) => { const x = 110 + j * 190; s += j3Card(st.ready ? '' : 'c' + k, x - 86, 50, 172, 200, st.ready && k === want, ico(k, x, 140) + ad1T(x, 230, O[k][0], { s: 15, th: 1 })); });
        if (st.ready && lv === 2) s += `<rect x="230" y="262" width="60" height="60" fill="#D8EFC4" stroke="#4F9E35" stroke-width="2"/><path d="M260 262 V322 M230 292 H290" stroke="#4F9E35" stroke-width="1.5" stroke-dasharray="4 3"/>` + ad1T(360, 298, '2 ม. × 2 ม.', { s: 16, c: '#4F9E35' });
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (k !== want) return { bad: `${O[k][0]}ควรวัดเป็น${U[k]}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'c' + want, solve(st) { st.ready = true; },
      steps: [lv === 2 ? { ans: '4', opts: ['2', '4', '10', '100'] } : q4rO(lv === 0 ? '1 เซนติเมตร' : '1 เมตร', ['1 เซนติเมตร', '1 เมตร', '1 วา'])], dots: () => [], doneMsg: () => `ถูกต้อง! ${O[want][0]}วัดเป็น${U[want]}` }; },

  /* 1488 พื้นที่โดยประมาณ */
  c4rApprox(_i, _b, _m, r) { const lv = r.lv || 0, NC = 10, NR = 6, c = 34, x0 = 130, y0 = 40, cx = rnd(4, 5) + .5, cy = 3, rx = 2.2 + lv * .3 + rnd(0, 3) / 10, ry = 1.6 + lv * .2;
    const inside = (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, cls = []; for (let i = 0; i < NC; i++) for (let j = 0; j < NR; j++) { const k = [[0, 0], [1, 0], [0, 1], [1, 1], [.5, .5]].filter(([a, b]) => inside(i + a, j + b)).length; cls.push(k === 5 ? 'f' : k > 0 ? 'h' : 'n'); }
    const F = cls.filter(x => x === 'f').length, Hs = cls.map((x, i) => x === 'h' ? i : -1).filter(i => i >= 0), H = Hs.length, ans = F + Math.floor(H / 2);
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `บึงน้ำ — แตะช่องที่ไม่เต็มทุกช่อง (${st.on.length}/${H}) ช่องเต็มมี ${F} ช่อง` : st.done ? `พื้นที่ประมาณ ${F} + ${H} ÷ 2 ≈ ${ans} ตารางหน่วย` : 'พื้นที่โดยประมาณกี่ตารางหน่วย',
      hint: st => !st.ready ? 'ช่องที่น้ำไม่เต็มช่อง (ขอบบึง)' : `ช่องเต็ม ${F} + ช่องไม่เต็ม ${H} ช่องคิดเป็นประมาณ ${Math.floor(H / 2)} ช่อง`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>` + `<ellipse cx="${x0 + cx * c}" cy="${y0 + cy * c}" rx="${rx * c}" ry="${ry * c}" fill="#7FC8F0" stroke="#2F7BC0" stroke-width="3"/>`;
        cls.forEach((k, idx) => { const i = Math.floor(idx / NR), j = idx % NR, on = st.on.includes(idx); s += `<g${st.ready || k === 'n' ? '' : ` data-t="c${idx}" class="ad1-tap"`}><rect x="${x0 + i * c}" y="${y0 + j * c}" width="${c}" height="${c}" fill="${on ? '#FFE08A' : '#FFFFFF01'}" fill-opacity="${on ? .7 : 1}" stroke="#8A6D1E" stroke-width="1"/></g>`; });
        s += ad1T(x0 + NC * c / 2, 270, `ช่องเต็ม ${F} · ไม่เต็ม ${st.on.length}`, { s: 17, c: '#1F5F94', th: 1 }); return s; },
      tap(id, st) { if (st.ready) return; const idx = +id.slice(1); if (st.on.includes(idx)) return; if (cls[idx] === 'f') return { bad: 'ช่องนี้น้ำเต็มช่องแล้ว' }; st.on.push(idx); sfx.pop && sfx.pop(st.on.length % 8 + 1); if (st.on.length === H) st.ready = true; },
      key: st => 'c' + Hs.find(i => !st.on.includes(i)), solve(st) { st.on = Hs.slice(); st.ready = true; },
      steps: [q4rNO(ans, [F, F + H, ans + 3])], dots: () => [], doneMsg: () => `ถูกต้อง! ${F} + ${H} ÷ 2 ≈ ${ans} ตารางหน่วย` }; },

  c4rArea: (_i, _b, _m, r) => q4rTile(false, r), c4rSq: (_i, _b, _m, r) => q4rTile(true, r),

  /* 1491 พื้นที่รูปหลายเหลี่ยม */
  c4rPolyA(_i, _b, _m, r) { const lv = r.lv || 0, G = q4rL(), { W, H, w, h } = G, k = Math.min(240 / H, 400 / W, 32), x0 = 300 - W * k / 2, y0 = 30, sub = lv === 2;
    const V = [[0, 0], [W - w, 0], [W - w, h], [W, h], [W, H], [0, H]].map(([x, y]) => [x0 + x * k, y0 + y * k]), A1 = (W - w) * h, A2 = W * (H - h);
    return { ready: true,
      ask: st => st.done ? `พื้นที่ = ${G.A} ตารางเมตร` : sub ? (st.step === 0 ? `ถ้าเติมมุมให้เต็ม เป็นผืนผ้า ${W} × ${H} พื้นที่เท่าใด` : st.step === 1 ? `ส่วนที่ขาด (${w} × ${h}) พื้นที่เท่าใด` : 'พื้นที่รูปตัว L เท่าใด') : (st.step === 0 ? `ส่วนบน (สีฟ้า) พื้นที่เท่าใด` : st.step === 1 ? 'ส่วนล่าง (สีชมพู) พื้นที่เท่าใด' : 'พื้นที่ทั้งหมดเท่าใด'),
      hint: st => sub ? (st.step < 2 ? 'กว้าง × ยาว' : `${W * H} − ${w * h}`) : (st.step === 0 ? `${W - w} × ${h}` : st.step === 1 ? `${W} × ${H - h}` : `${A1} + ${A2}`),
      draw(st) { let s = q4Bg({ cactus: false });
        if (sub) s += `<rect x="${x0}" y="${y0}" width="${W * k}" height="${H * k}" fill="#FFF0B8" stroke="#C9B07A" stroke-width="2" stroke-dasharray="6 4"/>` + `<rect x="${x0 + (W - w) * k}" y="${y0}" width="${w * k}" height="${h * k}" fill="#F49AC1" fill-opacity=".5"/>` + q4rPoly(V, '#9CC9F2');
        else s += `<rect x="${x0}" y="${y0}" width="${(W - w) * k}" height="${h * k}" fill="#9CC9F2" stroke="#2F6FA0" stroke-width="2"/><rect x="${x0}" y="${y0 + h * k}" width="${W * k}" height="${(H - h) * k}" fill="#F49AC1" stroke="#B5345F" stroke-width="2"/>` + q4rPoly(V, 'none');
        s += ad1T(x0 + (W - w) * k / 2, y0 - 8, `${W - w} ม.`, { s: 14 }) + ad1T(x0 + W * k / 2, y0 + H * k + 20, `${W} ม.`, { s: 14 }) + ad1T(x0 - 8, y0 + H * k / 2, `${H} ม.`, { s: 14, a: 'end' }) + ad1T(x0 + W * k + 8, y0 + (h + H) * k / 2, `${H - h} ม.`, { s: 14, a: 'start' }) + ad1T(x0 + (W - w) * k + 6, y0 + h * k / 2, `${h} ม.`, { s: 14, a: 'start' });
        if (st.done) s += qzTag(300, 316, sub ? `${W * H} − ${w * h} = ${G.A}` : `${A1} + ${A2} = ${G.A}`, { s: 17, ...QZ_GRN, w: 280 }); return s; },
      steps: sub ? [q4rNO(W * H, [2 * (W + H), W * H + w, W + H]), q4rNO(w * h, [w + h, 2 * (w + h), w * h + 1]), q4rNO(G.A, [W * H + w * h, G.P, G.A + 1])] : [q4rNO(A1, [(W - w) + h, A1 + h, W * h]), q4rNO(A2, [W + H - h, A2 + W, W * H]), q4rNO(G.A, [W * H, G.P, G.A + 2])],
      dots: () => [], doneMsg: () => `ถูกต้อง! พื้นที่ ${G.A} ตารางเมตร` }; },

  /* 1492 พื้นที่กับความยาวรอบรูป */
  c4rVs(_i, _b, _m, r) { const lv = r.lv || 0; let S, val, W;
    if (lv < 2) { const A = pick([12, 16, 18, 24]), F = range(1, A).filter(d => A % d === 0 && d <= A / d && A / d <= 12), P = shuffle(F).slice(0, 3); S = P.map(d => [d, A / d]); while (S.length < 3) S.push([S[0][0], S[0][1]]); val = ([a, b]) => 2 * (a + b); W = lv === 0 ? 'max' : 'min'; }
    else { const P = pick([16, 20, 24]), F = range(1, P / 2 - 1).filter(a => a <= P / 2 - a && P / 2 - a <= 11); S = shuffle(F).slice(0, 3).map(a => [a, P / 2 - a]); val = ([a, b]) => a * b; W = 'max'; }
    const V = S.map(val), best = W === 'max' ? Math.max(...V) : Math.min(...V), ok = V.filter(v => v === best).length === 1 && new Set(S.map(s => s.join())).size === 3;
    if (!ok) return AD1_GAMES.c4rVs(_i, _b, _m, r);
    const bi = V.indexOf(best), c = Math.min(22, 200 / Math.max(...S.map(x => x[1])), 150 / Math.max(...S.map(x => x[0]))), ques = lv === 2 ? 'พื้นที่มากที่สุด' : W === 'max' ? 'ความยาวรอบรูปยาวที่สุด' : 'ความยาวรอบรูปสั้นที่สุด';
    return { ready: false, init(st) { },
      ask: st => !st.ready ? `${lv === 2 ? 'รูปทั้งสามมีความยาวรอบรูปเท่ากัน' : 'รูปทั้งสามมีพื้นที่เท่ากัน'} — แตะรูปที่${ques}` : st.done ? `${ques} = ${best} ${lv === 2 ? 'ตารางหน่วย' : 'หน่วย'}` : `รูปนั้น${lv === 2 ? 'มีพื้นที่' : 'ยาวรอบรูป'}เท่าใด`,
      hint: st => !st.ready ? (lv === 2 ? 'รูปที่ใกล้เคียงจัตุรัสมีพื้นที่มากที่สุด' : 'รูปยาวผอม รอบรูปยาว · รูปใกล้จัตุรัส รอบรูปสั้น') : lv === 2 ? `${S[bi][0]} × ${S[bi][1]}` : `2 × (${S[bi][0]} + ${S[bi][1]})`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>`; S.forEach(([a, b], j) => { const x = 20 + j * 194, on = st.ready && j === bi; s += j3Card(st.ready ? '' : 'c' + j, x, 30, 180, 270, on, q4rGrid(x + 90 - a * c / 2, 60, c, a, b) + `<rect x="${x + 90 - a * c / 2}" y="60" width="${a * c}" height="${b * c}" fill="${Q4_COL[j]}" fill-opacity=".6" stroke="#2B2550" stroke-width="2"/>` + ad1T(x + 90, 286, `${a} × ${b}`, { s: 16 })); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (j !== bi) return { bad: `รูป ${S[j][0]} × ${S[j][1]} ${lv === 2 ? `พื้นที่ ${V[j]}` : `รอบรูป ${V[j]}`} — ยังไม่ใช่${W === 'max' ? 'มากที่สุด' : 'น้อยที่สุด'}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'c' + bi, solve(st) { st.ready = true; },
      steps: [q4rNO(best, V.filter(v => v !== best).concat([best + 2]))], dots: () => [], doneMsg: () => `ถูกต้อง! ${S.map(([a, b], j) => `${a} × ${b} → ${V[j]}`).join(' · ')}` }; },

  c4rWordP: (_i, _b, _m, r) => q4rWord(false, r), c4rWordA: (_i, _b, _m, r) => q4rWord(true, r)
});

/* ด่าน 1481–1494 */
[[1481, 'c4rKind', 'ชนิดสี่เหลี่ยม'], [1482, 'c4rDiag', 'ลากเส้นทแยงมุม'], [1483, 'c4rBuild', 'สร้างบนกระดานจุด'], [1484, 'c4rPerim', 'เดินรอบรั้ว'], [1485, 'c4rPolyP', 'รอบรูปตัว L'], [1486, 'c4rCount', 'นับตาราง'], [1487, 'c4rUnit', 'หน่วยพื้นที่'], [1488, 'c4rApprox', 'พื้นที่บึง'], [1489, 'c4rArea', 'ปูกระเบื้องผืนผ้า'], [1490, 'c4rSq', 'ปูกระเบื้องจัตุรัส'],
  [1491, 'c4rPolyA', 'พื้นที่ตัว L'], [1492, 'c4rVs', 'พื้นที่กับรอบรูป'], [1493, 'c4rWordP', 'โจทย์รั้ว'], [1494, 'c4rWordA', 'โจทย์พื้นที่']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P4C9.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
