/* =========================================================
   v372 (ผู้ใช้ขอ “หาเกมเชาว์ปัญญาที่สอดคล้องกับเนื้อหาเมืองโจทย์ ป1 เป็นเกมเสริม … ใช้รูปภาพ” → ส่งภาพตัวอย่างแล้ว ผู้ใช้ตอบ “ลองทำ”)
   แบบฝึกหัดเสริม (เกมเชาว์) ป.1 บทที่ 14 โจทย์ปัญหาการบวกและโจทย์ปัญหาการลบ (ด่าน 331–339) · โครง Q.addPlay (p1ax.js) · คำนำหน้า qz
   331 c14Comic  การ์ตูน 3 ช่อง: แตะเรียงเรื่อง (ตอนแรก → มีมาเพิ่ม → ตอนนี้) → เลือกประโยคสัญลักษณ์ → หาคำตอบ
   332 c14Pyr    ปิรามิดลังผลไม้: ลังบน = สองลังที่รองอยู่รวมกัน (มีการทด) เติมทีละชั้นจนถึงยอด
   333 c14Pair   จับคู่ 1 ต่อ 1 (กระต่าย–แครอท ฯลฯ) → ตัวที่ไม่มีคู่มีกี่ตัว → ประโยคการลบแบบเปรียบเทียบ
   334 c14Maze   เขาวงกตลบ: เริ่มที่ N ผ่านช่องไหนลบเลขนั้น ทางไหนไปถึงประตู T พอดี (มีการกระจาย) · เลือกผิด = เห็นค่าระหว่างทางของทางนั้น
   335 c14Fork   ทางแยกเครื่องหมาย: อ่านเรื่อง แตะทาง + หรือ − ตามคำสำคัญ (ให้ไป กินไป น้อยกว่า / ซื้อเพิ่ม รวม มากกว่า) → หาคำตอบ
   336 c14Shop   ร้านค้าพอดีเงิน: มีเงิน M ซื้อของ 2 ชิ้นให้หมดพอดี (ด่านยาก: ได้เงินทอน c) · แตะชิ้นที่ไม่มีคู่ราคา = บอกว่าต้องหาของราคาเท่าไร
   337 c14Scale  ตาชั่งสมดุล: แตะกล่องจากถาดวางทางขวา ตาชั่งเอียงตามน้ำหนัก (ภาพเคลื่อนไหว) จนสมดุล → ประโยคที่ใช้หาส่วนที่ขาด
   338 c14Train  รถไฟส่วนย่อย ส่วนรวม: รู้ผู้โดยสารทั้งขบวนกับบางตู้ หาตู้ที่ไม่รู้ (แถบส่วนรวม–ส่วนย่อย) · ตอบถูกรถไฟออก
   339 c14Bus    รถเมล์ปริศนา: แตะรถไปป้ายถัดไป คนเดินขึ้นลงทีละคน → ประโยคระคน → คำตอบ · ด่านยาก: สร้างโจทย์ (ประโยค → ภาพที่ตรงกัน)
   ตัวเลขไม่เกิน 100 · ใช้ภาพ ART ของเกมหลัก (p1Art) · ไฟล์นี้อยู่หลัง p1ls.js ก่อน app/lessons.js
   ========================================================= */
const qzOff = rnd(0, 11); /* เลื่อนชุดภาพตามข้อ (ข้อติดกันไม่ซ้ำภาพ) */
const QZ_NM = ['ต้นข้าว', 'น้ำฝน', 'ภูผา', 'ใบเตย', 'ข้าวหอม', 'มะปราง', 'ก้อนเมฆ', 'ดาวเหนือ'];
const qzCarry = (x, y) => x % 10 + y % 10 >= 10;
const qzBorrow = (x, y) => x % 10 < y % 10;
const qzNoCarry = (x, y) => (Math.floor(x / 10) + Math.floor(y / 10)) * 10 + (x % 10 + y % 10) % 10; /* ลืมทด */
const qzRev = (x, y) => (Math.floor(x / 10) - Math.floor(y / 10)) * 10 + Math.abs(x % 10 - y % 10); /* ลบกลับข้าง (ไม่กระจาย) */
const qzTag = (x, y, t, o = {}) => { const s = o.s || 20, w = o.w || Math.max(44, String(t).length * s * (o.th ? .5 : .62) + 22), hh = o.h || s + 16;
  return `<rect x="${x - w / 2}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${Math.min(14, hh / 2)}" fill="${o.f || '#fff'}" stroke="${o.st || '#CFC7E6'}" stroke-width="2.4"${o.d ? ' stroke-dasharray="6 4"' : ''}/>` + ad1T(x, y + s * .36, t, { s, c: o.c || '#2B2550', th: o.th }); };
const qzBadge = (x, y, n, col = '#E5487A') => `<circle cx="${x}" cy="${y}" r="15" fill="${col}"/>` + ad1T(x, y + 6, n, { s: 17, c: '#fff' });
const qzRing = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="4 3"/>`;
const qzSO = (right, bad) => shuffle([right, ...[...new Set(bad.filter(t => t !== right))].slice(0, 2)]);
const QZ_BLU = { f: '#DCEBFF', st: '#2F7BD0', c: '#2F7BD0' }, QZ_GRN = { f: '#D9F2E7', st: '#1E9C70', c: '#1E9C70' }, QZ_RED = { f: '#FFF0F4', st: '#E5487A', c: '#E5487A', d: 1 };
const QZ_PAIR = [{ t: 'rabbit', f: 'carrot', tn: 'กระต่าย', fn: 'แครอท', tu: 'ตัว', fu: 'หัว' }, { t: 'cat', f: 'fish', tn: 'แมว', fn: 'ปลา', tu: 'ตัว', fu: 'ตัว' }, { t: 'kid', f: 'balloon', tn: 'เด็ก', fn: 'ลูกโป่ง', tu: 'คน', fu: 'ลูก' }];
const QZ_SHOP = [['car', 'รถของเล่น'], ['ball', 'ลูกบอล'], ['book', 'หนังสือ'], ['croissant', 'ขนมปัง'], ['cupcake', 'คัพเค้ก'], ['teddy', 'ตุ๊กตาหมี'], ['icecream', 'ไอศกรีม'], ['donut', 'โดนัท'], ['lollipop', 'อมยิ้ม'], ['mug', 'แก้วน้ำ'], ['drum', 'กลอง'], ['basketball', 'ลูกบาส']];
const QZ_COL = ['#2F7BC0', '#EC7F1E', '#E5487A'], QZ_LB = ['ทางสีฟ้า', 'ทางสีส้ม', 'ทางสีชมพู'], QZ_SC = ['ภาพ ก', 'ภาพ ข', 'ภาพ ค'];
/* รถเมล์ (ใช้ทั้งฉากใหญ่และภาพเล็ก) · lab = ข้อความบนตัวรถ */
const qzBus = (x, y, k, lab) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-150" y="-150" width="300" height="150" rx="26" fill="#F5C443" stroke="#C99A2E" stroke-width="3"/>`
  + [-130, -70, -10].map(dx => `<rect x="${dx}" y="-130" width="50" height="44" rx="8" fill="#fff" stroke="#C99A2E" stroke-width="2"/>`).join('') + `<rect x="70" y="-130" width="56" height="112" rx="8" fill="#FFE9A8" stroke="#C99A2E" stroke-width="3"/>`
  + [-100, 80].map(dx => `<circle cx="${dx}" cy="2" r="20" fill="#3A3366"/><circle cx="${dx}" cy="2" r="8" fill="#9C97B6"/>`).join('') + (lab != null ? ad1T(-40, -36, lab, { s: 26, c: '#8A6410', th: 1 }) : '') + `</g>`;

Object.assign(AD1_GEN, Object.fromEntries(['c14Comic', 'c14Pyr', 'c14Pair', 'c14Maze', 'c14Fork', 'c14Shop', 'c14Scale', 'c14Train', 'c14Bus'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 331 การ์ตูน 3 ช่อง */
  c14Comic(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, t = 0;
    do { a = rnd(lv ? 21 : 10, lv === 2 ? 76 : 60); b = rnd(lv ? 11 : 2, 30); t++; } while (t < 400 && (a + b > 99 || qzCarry(a, b)));
    const TH = [{ k: 'chick', n: 'ลูกเจี๊ยบ', u: 'ตัว', s: [['มีลูกเจี๊ยบ', `${a} ตัว`], ['เดินมาอีก', `${b} ตัว`], ['ตอนนี้มี', 'ลูกเจี๊ยบกี่ตัว?']] },
      { k: 'apple', n: 'แอปเปิล', u: 'ผล', s: [['ในตะกร้ามีแอปเปิล', `${a} ผล`], ['แม่ซื้อมาเพิ่ม', `${b} ผล`], ['ตอนนี้มี', 'แอปเปิลกี่ผล?']] },
      { k: 'fish', n: 'ปลา', u: 'ตัว', s: [['ในตู้มีปลา', `${a} ตัว`], ['ใส่ปลาเพิ่ม', `${b} ตัว`], ['ตอนนี้ในตู้', 'มีปลากี่ตัว?']] },
      { k: 'sunflower', n: 'ดอกทานตะวัน', u: 'ดอก', s: [['ในสวนมีดอกทานตะวัน', `${a} ดอก`], ['ปลูกเพิ่มอีก', `${b} ดอก`], ['ตอนนี้มี', 'ดอกทานตะวันกี่ดอก?']] }], T = TH[(r.a + qzOff) % TH.length];
    let ord; do ord = shuffle([0, 1, 2]); while (ord.join() === '0,1,2');
    const X = [16, 212, 408], right = `${a} + ${b} = ☐`, sum = a + b;
    const panel = (pos, e, st) => { const x = X[pos], n = st.ord.indexOf(e), k = T.k, ic = (dx, y, s) => p1Art(k, x + dx, y, s);
      let s = `<g data-t="p${pos}" class="ad1-tap"><rect x="${x}" y="22" width="176" height="252" rx="16" fill="#fff" stroke="${n >= 0 ? '#1E9C70' : '#BFE3CC'}" stroke-width="3"/><ellipse cx="${x + 88}" cy="182" rx="76" ry="26" fill="${k === 'fish' ? '#CDEBFA' : '#E4F4D2'}"/>`;
      if (e === 0) s += ic(46, 190, 40) + ic(88, 196, 40) + ic(130, 190, 40) + qzTag(x + 88, 88, a, { s: 26, ...QZ_BLU });
      if (e === 1) s += p1Move('p1-bob', ic(60, 158, 36) + ic(100, 150, 36), -.5) + `<path d="M${x + 36} 120 q-14 52 40 72" stroke="#1E9C70" stroke-width="3" fill="none" stroke-dasharray="6 4"/><path d="M${x + 70} 186 l8 6 l-9 4" fill="none" stroke="#1E9C70" stroke-width="3"/>` + qzTag(x + 120, 88, b, { s: 26, ...QZ_GRN });
      if (e === 2) s += [[36, 196], [76, 200], [116, 196], [146, 192], [56, 166], [96, 168], [136, 164]].map(([dx, y], j) => ic(dx, y, 34)).join('') + qzTag(x + 88, 74, st.done ? sum : '?', st.done ? { s: 26, ...QZ_GRN } : { s: 26, ...QZ_RED });
      s += ad1T(x + 88, 238, T.s[e][0], { s: 15, c: '#5E5883', th: 1 }) + ad1T(x + 88, 260, T.s[e][1], { s: 16, c: '#2B2550', th: 1 });
      return s + (n >= 0 ? qzBadge(x + 156, 44, n + 1, '#1E9C70') : qzRing(x + 156, 44)) + `</g>`; };
    return { ready: false, init(st) { st.ord = []; },
      ask: st => !st.ready ? `ภาพการ์ตูนสลับกันอยู่ — แตะภาพเรียงเรื่อง 1 → 2 → 3 (${st.ord.length}/3)` : st.done ? `${T.n}มี ${sum} ${T.u}` : st.step === 0 ? `${T.s[2].join('')} เลือกประโยคสัญลักษณ์` : `${right} — ☐ คือเท่าไร`,
      hint: st => !st.ready ? 'เรื่องเริ่มจาก “ตอนแรกมีเท่าไร” → แล้ว “มีมาเพิ่ม” → สุดท้าย “ตอนนี้มีเท่าไร”' : st.step === 0 ? 'มีอยู่แล้ว มีมาเพิ่มอีก จำนวนมากขึ้น → ใช้การบวก' : st.wrong >= 2 ? `${a} + ${b}: หน่วย ${a % 10} + ${b % 10} = ${(a + b) % 10} · สิบ ${Math.floor(a / 10)} + ${Math.floor(b / 10)} = ${Math.floor(sum / 10)} → ${sum}` : `คิด ${a} + ${b} หน่วยบวกหน่วย สิบบวกสิบ`,
      draw(st) { let s = `<rect width="600" height="340" fill="#EEF8F1"/>`; const show = st.ready ? [0, 1, 2] : ord;
        show.forEach((e, pos) => { s += panel(pos, e, st); });
        if (st.ready) s += [196, 392].map(x => `<path d="M${x - 4} 148 l12 0 m-5 -6 l6 6 l-6 6" stroke="#1E9C70" stroke-width="3" fill="none"/>`).join('');
        s += ad1T(300, 312, st.ready ? (st.step >= 1 || st.done ? right.replace('☐', st.done ? sum : '☐') : 'เรียงเรื่องได้แล้ว!') : 'ช่องไหนเกิดก่อน ช่องไหนเกิดทีหลัง?', { s: st.ready && st.step >= 1 ? 24 : 17, c: '#7C5CE0', th: !(st.ready && st.step >= 1) });
        return s; },
      tap(t, st) { if (st.ready) return; const e = ord[+t.slice(1)]; if (st.ord.includes(e)) return 'ภาพนี้เรียงแล้ว';
        if (e !== st.ord.length) return { bad: ['ภาพแรกต้องบอกว่า “ตอนแรกมีเท่าไร”', 'ภาพที่ 2 คือสิ่งที่เกิดขึ้น (มีมาเพิ่ม)', ''][st.ord.length] };
        st.ord.push(e); sfx.pop && sfx.pop(st.ord.length); if (st.ord.length === 3) st.ready = true; },
      key: st => 'p' + ord.indexOf(st.ord.length), solve(st) { st.ord = [0, 1, 2]; },
      steps: [{ ans: right, opts: qzSO(right, [`${a} − ${b} = ☐`, `${sum} − ${a} = ☐`]), wide: true }, { ans: sum, opts: bqOpts(sum, [a - b >= 0 ? a - b : sum + 10, sum + 10 <= 100 ? sum + 10 : sum - 2, sum - 1]) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${a} + ${b} = ${sum} ตอนนี้มี${T.n} ${sum} ${T.u}` }; },

  /* 332 ปิรามิดลังผลไม้ (มีการทด) */
  c14Pyr(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, c, t = 0;
    do { a = rnd(8, 35); b = rnd(8, lv ? 29 : 22); c = rnd(8, 35); t++; } while (t < 800 && (a + 2 * b + c > (lv === 2 ? 99 : 90) || !(qzCarry(a, b) || qzCarry(b, c)) || (lv === 2 && !qzCarry(a + b, b + c)) || a === c || a === b || b === c));
    const m1 = a + b, m2 = b + c, top = m1 + m2, F = pick([['apple', 'orange', 'pear'], ['mango', 'banana', 'lemon'], ['strawberry', 'grape', 'plum']]), S = [[a, b, m1], [b, c, m2], [m1, m2, top]];
    const B = [[100, 186, a, F[0]], [240, 186, b, F[1]], [380, 186, c, F[2]], [170, 106, m1, F[0]], [310, 106, m2, F[2]], [240, 26, top, F[1]]];
    const opt = ([x, y, s]) => bqOpts(s, [qzCarry(x, y) ? qzNoCarry(x, y) : s + 10, s - 10 >= 0 ? s - 10 : s + 2, s + 1]);
    return { ready: true, init() { },
      ask: st => st.done ? `ลังยอดสุดมี ${top} ผล` : `ลังบน = ลังสองใบที่รองอยู่รวมกัน — ลังที่กะพริบมีกี่ผล`,
      hint: st => { const [x, y, s] = S[Math.min(st.step, 2)]; return st.wrong >= 2 ? `${x} + ${y}: หน่วย ${x % 10} + ${y % 10} = ${x % 10 + y % 10}${qzCarry(x, y) ? ' ทด 1 ไปหลักสิบ' : ''} → ${s}` : `ลังนี้มีลัง ${x} กับ ${y} รองอยู่ นำมาบวกกัน${qzCarry(x, y) ? ' (อย่าลืมทด)' : ''}`; },
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF6E6"/><path d="M80 262 H520" stroke="#C98A4B" stroke-width="7" stroke-linecap="round"/>`;
        const cur = st.done ? -1 : 3 + st.step, sup = cur >= 3 ? [[0, 1], [1, 2], [3, 4]][cur - 3] : [];
        B.forEach(([x, y, v, f], j) => { const known = j < 3 || j < 3 + st.step || st.done, on = j === cur, hl = st.help && sup.includes(j);
          s += `<rect x="${x}" y="${y}" width="120" height="70" rx="10" fill="${known ? (j >= 3 ? '#F7D7A6' : '#F2C48D') : '#fff'}" stroke="${on ? '#E5487A' : hl ? '#1E9C70' : '#C98A4B'}" stroke-width="${on || hl ? 4 : 3}"/>`;
          s += known ? p1Art(f, x + 28, y + 60, 34) + ad1T(x + 78, y + 46, v, { s: 30, c: '#6B3E12' }) : ad1T(x + 60, y + 48, '?', { s: 34, c: '#E5487A' });
          if (on) s += bqGlow(x - 5, y - 5, 130, 80); });
        if (st.help && cur >= 3) { const [x, y] = S[cur - 3]; s += qzTag(470, 60, `${x} + ${y} = ?`, { s: 20, ...QZ_GRN, w: 170 }); }
        s += p1Move('p1-bob', p1Art('pig', 548, 324, 70), -.4) + ad1T(300, 300, 'ลังบน = ลังซ้าย + ลังขวา ที่รองอยู่', { s: 16, c: '#7C5CE0', th: 1 });
        if (st.done) s += `<g class="tx-pop">${p1Art('star', 380, 64, 40)}</g>`; return s; },
      steps: S.map(x => ({ ans: x[2], opts: opt(x) })), dots: () => [], doneMsg: () => `ถูกต้อง! ${m1} + ${m2} = ${top} ลังยอดสุดมี ${top} ผล` }; },

  /* 333 จับคู่ 1 ต่อ 1 → การลบแบบเปรียบเทียบ */
  c14Pair(_i, _b, _m, r) { const lv = r.lv || 0, T = QZ_PAIR[(r.a + qzOff) % 3]; let A, B, t = 0;
    do { A = rnd(4, 11); B = rnd(3, 11); t++; } while (t < 300 && (Math.abs(A - B) < 2 || (lv === 0 && B > A) || (lv === 1 && B < A)));
    const N = Math.max(A, B), sp = Math.min(52, 520 / (N - 1)), X = j => 300 - (N - 1) * sp / 2 + j * sp, mx = N, mn = Math.min(A, B), d = mx - mn, TY = 140, FY = 268;
    const more = A > B, art = (j, y, s) => p1Art(T.t === 'kid' ? 'kid' + (j % 12) : T.t, X(j), y, s);
    const q0 = more ? `${T.tn}ที่ไม่ได้${T.fn}มีกี่${T.tu}` : `${T.fn}ที่เหลือ ไม่มี${T.tn}ได้ มีกี่${T.fu}`, right = `${mx} − ${mn} = ${d}`;
    return { ready: false, init(st) { st.pr = []; },
      ask: st => !st.ready ? `แตะ${T.fn}ทีละ${T.fu} ส่งให้${T.tn} 1 ต่อ 1 (${st.pr.length}/${mn})` : st.done ? `${more ? T.tn : T.fn}มากกว่า ${d} ${more ? T.tu : T.fu}` : st.step === 0 ? q0 : `ประโยคใดบอกว่า${more ? T.tn + 'มากกว่า' + T.fn : T.fn + 'มากกว่า' + T.tn}เท่าไร`,
      hint: st => !st.ready ? `แตะ${T.fn}แถวล่าง` : st.step === 0 ? (st.wrong >= 2 ? `ส่วนที่ไม่มีคู่: ${mx} − ${mn} = ${d}` : 'นับตัวที่อยู่ในกรอบสีชมพู (ไม่มีคู่)') : `จับคู่ได้ ${mn} คู่ เหลือ ${d} → จำนวนมาก − จำนวนน้อย`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F1F9E9"/><rect x="0" y="292" width="600" height="48" fill="#DDEFC8"/>`;
        s += ad1T(16, 30, `${T.tn} ${A} ${T.tu}`, { s: 17, c: '#5E5883', a: 'start', th: 1 }) + ad1T(584, 30, `${T.fn} ${B} ${T.fu}`, { s: 17, c: '#5E5883', a: 'end', th: 1 });
        st.pr.forEach((fj, j) => { s += `<path d="M${X(j)} ${TY + 4} L${X(fj)} ${FY - 52}" stroke="#1B8862" stroke-width="3" stroke-dasharray="6 4"${j === st.pr.length - 1 && !st.ready ? ' class="ad1-new"' : ''}/>`; });
        for (let j = 0; j < A; j++) s += j < st.pr.length ? art(j, TY, 58) : p1Move('p1-bob', art(j, TY, 58), -j * .23);
        for (let j = 0; j < B; j++) s += `<g data-t="f${j}" class="ad1-tap"><rect x="${X(j) - sp / 2 + 2}" y="${FY - 54}" width="${sp - 4}" height="64" fill="#fff" opacity="0"/>${p1Art(T.f, X(j), FY, 54)}</g>`;
        if (st.ready) { const y0 = more ? TY - 58 : FY - 56, lft = j => more ? !(j < mn) : !st.pr.includes(j), idx = [...Array(mx).keys()].filter(lft);
          const x0 = Math.min(...idx.map(X)) - sp / 2 + 2, x1 = Math.max(...idx.map(X)) + sp / 2 - 2;
          s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="66" rx="12" fill="none" stroke="#E5487A" stroke-width="3" stroke-dasharray="7 5"/>` + qzTag((x0 + x1) / 2, more ? y0 + 92 : y0 - 18, st.done || st.step >= 1 ? d : '?', st.done || st.step >= 1 ? { s: 20, ...QZ_GRN } : { s: 20, ...QZ_RED }); }
        if (st.done) s += qzTag(300, 316, right, { s: 22, ...QZ_GRN, w: 200 }); return s; },
      dots: st => more ? [...Array(A).keys()].filter(j => j >= mn).map(j => [X(j), TY - 46]) : [...Array(B).keys()].filter(j => !st.pr.includes(j)).map(j => [X(j), FY - 44]),
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (st.pr.includes(j)) return 'ชิ้นนี้ส่งไปแล้ว'; st.pr.push(j); sfx.pop && sfx.pop(st.pr.length % 8); if (st.pr.length === mn) st.ready = true; },
      key: st => 'f' + [...Array(B).keys()].find(j => !st.pr.includes(j)), solve(st) { st.pr = [...Array(mn).keys()]; },
      steps: [{ ans: d, opts: bqOpts(d, [mx + mn <= 100 ? mx + mn : d + 2, mx, d + 1]) }, { ans: right, opts: qzSO(right, [`${mx} + ${mn} = ${mx + mn}`, `${mx} − ${mn} = ${d + 1}`]), wide: true }],
      doneMsg: () => `ถูกต้อง! ${right} ${more ? T.tn + 'มากกว่า' + T.fn : T.fn + 'มากกว่า' + T.tn} ${d} ${more ? T.tu : T.fu}` }; },

  /* 334 เขาวงกตลบ (มีการกระจาย) */
  c14Maze(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 2 ? 3 : 2; let N, T, P, t = 0;
    const split = (tot, k) => { for (let z = 0; z < 60; z++) { const p = []; let left = tot; for (let j = 0; j < k - 1; j++) { const v = rnd(4, Math.max(4, Math.min(45, left - 4 * (k - 1 - j)))); p.push(v); left -= v; } p.push(left); if (p.every(v => v >= 4 && v <= 49)) return p; } return null; };
    const run = ts => { const out = [N]; ts.forEach(v => out.push(out[out.length - 1] - v)); return out; }, hasB = ts => run(ts).slice(0, -1).some((v, j) => qzBorrow(v, ts[j]));
    do { t++; P = null; N = rnd(lv ? 52 : 45, 95); T = rnd(8, 40); const ok = split(N - T, n);
      const w1 = ok && split(N - T + pick([10, -10]), n), w2 = ok && split(N - T + pick([3, -3, 7, -7, 12]), n);
      if (!ok || !w1 || !w2 || !hasB(ok)) continue; P = shuffle([{ ts: ok, ok: 1 }, { ts: w1 }, { ts: w2 }]);
    } while (t < 600 && (!P || new Set(P.map(p => run(p.ts).at(-1))).size < 3 || P.some(p => run(p.ts).at(-1) < 1 || run(p.ts).some(v => v < 0))));
    const jOk = P.findIndex(p => p.ok), Y = [72, 172, 272], TX = j => 176 + j * (n === 3 ? 96 : 126), TW = n === 3 ? 80 : 96;
    return { ready: true, init(st) { st.seen = []; },
      ask: st => st.done ? `ไปถึงประตู ${T} แล้ว!` : st.step === 0 ? `เต่าเริ่มที่ ${N} ผ่านช่องไหนต้องลบเลขนั้น — ทางไหนไปถึงประตู ${T} พอดี` : `ตรวจ${QZ_LB[jOk]}: ${N} − ${P[jOk].ts[0]} = ?`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `คิด${QZ_LB[jOk]}ทีละช่อง: ${run(P[jOk].ts).join(' → ')}` : 'คิดทีละช่อง ถ้าหน่วยไม่พอลบ ให้กระจาย 1 สิบเป็น 10 หน่วย') : `${N} − ${P[jOk].ts[0]}: ${qzBorrow(N, P[jOk].ts[0]) ? 'หน่วยไม่พอ กระจาย 1 สิบเป็น 10 หน่วย' : 'หน่วยลบหน่วย สิบลบสิบ'}`,
      onWrong(v, st) { const j = QZ_LB.indexOf(v); if (j >= 0 && !st.seen.includes(j)) st.seen.push(j); },
      draw(st) { let s = `<rect width="600" height="340" fill="#EEF0FF"/>`;
        P.forEach((p, j) => { const y = Y[j], c = QZ_COL[j], vals = run(p.ts), open = st.seen.includes(j) || (st.done && j === jOk);
          s += `<g data-t="w${j}" class="ad1-tap"><path d="M104 172 C140 172 130 ${y} 168 ${y} H${TX(n - 1) + TW + 10} C${TX(n - 1) + TW + 40} ${y} 480 182 500 182" stroke="${c}" stroke-width="30" stroke-linecap="round" fill="none" opacity=".18"/>`;
          p.ts.forEach((v, q) => { s += `<rect x="${TX(q)}" y="${y - 24}" width="${TW}" height="48" rx="12" fill="#fff" stroke="${c}" stroke-width="3"/>` + ad1T(TX(q) + TW / 2, y + 10, '−' + v, { s: 25, c });
            if (open) s += ad1T(TX(q) + TW / 2, y + 42, '= ' + vals[q + 1], { s: 15, c: '#5E5883' }); });
          if (open) s += ad1T(TX(n - 1) + TW + 18, y + 8, p.ok ? '✓' : '✗', { s: 24, c: p.ok ? '#1E9C70' : '#E5487A' });
          s += `</g>`; });
        s += `<rect x="500" y="128" width="84" height="108" rx="14" fill="#FFE7A8" stroke="#C98A4B" stroke-width="3"/><circle cx="570" cy="184" r="5" fill="#C98A4B"/>` + ad1T(538, 194, T, { s: 32, c: '#9A5B00' }) + ad1T(542, 120, 'ประตู', { s: 14, c: '#9A5B00', th: 1 });
        s += st.done ? `<g class="tx-pop">${p1Art('turtle', 542, 300, 56)}${p1Art('star', 542, 118, 30)}</g>` : p1Move('p1-bob', p1Art('turtle', 56, 162, 62), -.3);
        s += qzTag(56, 206, N, { s: 22, f: '#fff', st: '#7C5CE0', c: '#7C5CE0', w: 66 });
        if (st.step >= 1 && !st.done) s += bqGlow(TX(0) - 5, Y[jOk] - 29, TW + 10, 58); return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: QZ_LB[+t.slice(1)] }; }, key: () => 'w' + jOk,
      steps: [{ ans: QZ_LB[jOk], opts: QZ_LB.slice(), wide: true }, { ans: N - P[jOk].ts[0], opts: bqOpts(N - P[jOk].ts[0], [qzRev(N, P[jOk].ts[0]), N - P[jOk].ts[0] + 10, N - P[jOk].ts[0] - 10]) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${run(P[jOk].ts).join(' → ')} ถึงประตูพอดี` }; },

  /* 335 ทางแยกเครื่องหมาย: + หรือ − */
  c14Fork(_i, _b, _m, r) { const lv = r.lv || 0, [n1, n2] = shuffle(QZ_NM), IT = [['orange', 'ส้ม', 'ผล'], ['cookie', 'คุกกี้', 'ชิ้น'], ['balloon', 'ลูกโป่ง', 'ลูก'], ['apple', 'แอปเปิล', 'ผล'], ['egg', 'ไข่', 'ฟอง'], ['mango', 'มะม่วง', 'ผล']][(r.a + qzOff) % 6];
    const [k, it, u] = IT, food = k !== 'balloon';
    const TP = lv === 2 ? ['less', 'more'] : ['give', food ? 'eat' : 'pop', 'buy', 'join'], ty = pick(TP), op = ['give', 'eat', 'pop', 'less'].includes(ty) ? '−' : '+';
    let a, b, t = 0; do { a = rnd(20, 90); b = rnd(5, 45); t++; } while (t < 300 && (op === '−' ? b > a - 5 : a + b > 99));
    const ans = op === '+' ? a + b : a - b;
    const L = { give: [`${n1}มี${it} ${a} ${u}`, `ให้${n2}ไป ${b} ${u}`, `${n1}เหลือ${it}กี่${u}`, 'ให้ไป'], eat: [`มี${it} ${a} ${u}`, `กินไป ${b} ${u}`, `เหลือ${it}กี่${u}`, 'กินไป'], pop: [`มีลูกโป่ง ${a} ลูก`, `แตกไป ${b} ลูก`, 'เหลือลูกโป่งกี่ลูก', 'แตกไป'],
      buy: [`มี${it} ${a} ${u}`, `ซื้อมาเพิ่ม ${b} ${u}`, `มี${it}ทั้งหมดกี่${u}`, 'ซื้อมาเพิ่ม'], join: [`${n1}เก็บ${it}ได้ ${a} ${u}`, `${n2}เก็บได้ ${b} ${u}`, `รวมกันมี${it}กี่${u}`, 'รวมกัน'],
      less: [`${n1}มี${it} ${a} ${u}`, `${n2}มีน้อยกว่า${n1} ${b} ${u}`, `${n2}มี${it}กี่${u}`, 'น้อยกว่า'], more: [`${n1}มี${it} ${a} ${u}`, `${n2}มีมากกว่า${n1} ${b} ${u}`, `${n2}มี${it}กี่${u}`, 'มากกว่า'] }[ty];
    const up = rnd(0, 1), Y = { P: up ? 158 : 300, M: up ? 300 : 158 }, other = op === '+' ? a - b : a + b;
    return { ready: false, init(st) { st.go = ''; },
      ask: st => !st.ready ? `${L[2]} — แตะทางที่ถูก ทาง + หรือ ทาง −` : st.done ? `${L[2]} → ${ans} ${u}` : `${L[2]}`,
      hint: st => !st.ready ? `ดูคำสำคัญ “${L[3]}” — ${op === '+' ? 'ได้เพิ่ม รวมกัน หรือมากกว่า → บวก' : 'ลดลง เหลือ หรือน้อยกว่า → ลบ'}` : st.wrong >= 2 ? `${a} ${op} ${b}: หน่วยก่อน แล้วสิบ${op === '+' ? (qzCarry(a, b) ? ' (มีการทด)' : '') : (qzBorrow(a, b) ? ' (หน่วยไม่พอ ต้องกระจาย)' : '')}` : `คิด ${a} ${op} ${b}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#E8F4FF"/>`;
        const road = (y, id, sym, col) => `<g data-t="${id}" class="ad1-tap"><path d="M250 236 C330 236 360 ${y} 440 ${y} H586" stroke="#B9B3D3" stroke-width="46" fill="none" stroke-linecap="round"/><path d="M250 236 C330 236 360 ${y} 440 ${y} H586" stroke="#fff" stroke-width="3" stroke-dasharray="12 10" fill="none"/>`
          + `<rect x="${y < 236 ? 514 : 514}" y="${y - 32}" width="64" height="64" rx="16" fill="${col}"/>` + ad1T(546, y + 16, sym, { s: 46, c: '#fff' }) + `</g>`;
        s += `<path d="M14 236 H260" stroke="#B9B3D3" stroke-width="46" stroke-linecap="round"/><path d="M14 236 H250" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/>` + road(Y.P, 'rP', '+', '#1B8862') + road(Y.M, 'rM', '−', '#E5487A');
        const cy = st.ready ? Y[op === '+' ? 'P' : 'M'] : 236, cx = st.ready ? (st.done ? 470 : 420) : 110;
        s += `<g class="${st.ready ? 'tx-pop' : ''}">${p1Art('car', cx, cy + 22, 60)}</g>`;
        s += bqCard(16, 12, 568, 102, '#FFFDF8', '#EC7F1E') + p1Art(k, 54, 100, 58) + ad1T(330, 52, L[0], { s: 23, th: 1 }) + ad1T(330, 92, L[1], { s: 23, c: '#5E5883', th: 1 });
        if (st.ready) s += `<path d="M${330 - L[1].length * 6} 100 H${330 + L[1].length * 6}" stroke="${op === '+' ? '#1B8862' : '#E5487A'}" stroke-width="4" stroke-linecap="round"/>`;
        if (st.done) s += qzTag(200, 312, `${a} ${op} ${b} = ${ans}`, { s: 24, ...QZ_GRN, w: 230 }); return s; },
      tap(t, st) { if (st.ready) return; const pick0 = t === 'rP' ? '+' : '−'; if (pick0 !== op) return { bad: `ดูคำสำคัญ “${L[3]}” อีกครั้ง — ${op === '+' ? 'จำนวนมากขึ้นหรือไม่' : 'จำนวนลดลงหรือน้อยกว่าหรือไม่'}` }; st.ready = true; sfx.pop && sfx.pop(3); },
      key: () => op === '+' ? 'rP' : 'rM', solve(st) { st.ready = true; },
      steps: [{ ans, opts: bqOpts(ans, [other >= 0 && other <= 100 ? other : ans + 2, ans + 10, ans - 10]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} ${op} ${b} = ${ans} ${L[2].replace(/กี่.*$/, '')} ${ans} ${u}` }; },

  /* 336 ร้านค้าพอดีเงิน */
  c14Shop(_i, _b, _m, r) { const lv = r.lv || 0; let M, c = 0, S, pr, it, pair, t = 0;
    do { t++; M = lv === 0 ? pick([20, 30, 40, 50]) : pick([50, 60, 70, 80, 90, 100]); c = lv === 2 ? rnd(2, 15) : 0; S = M - c;
      const p1 = rnd(5, S - 5), p2 = S - p1; if (p1 === p2 || p2 < 5) continue; pr = [p1, p2];
      for (let z = 0; z < 80 && pr.length < 6; z++) { const q = rnd(4, Math.min(99, M + 9)); if (pr.includes(q) || pr.includes(S - q)) continue; pr.push(q); }
    } while (t < 400 && (!pr || pr.length < 6));
    it = shuffle(QZ_SHOP).slice(0, 6); const order = shuffle([0, 1, 2, 3, 4, 5]), P = order.map(j => pr[j]); pair = [order.indexOf(0), order.indexOf(1)];
    const XY = j => [80 + (j % 3) * 125, j < 3 ? 150 : 290];
    return { ready: false, init(st) { st.sel = []; },
      ask: st => st.win ? 'ซื้อได้พอดี!' : lv < 2 ? `มีเงิน ${M} บาท ซื้อของ 2 ชิ้นให้ใช้เงินหมดพอดี — แตะของ 2 ชิ้น` : `มีเงิน ${M} บาท ซื้อของ 2 ชิ้น ได้เงินทอน ${c} บาท — แตะของ 2 ชิ้นที่ซื้อ`,
      hint: () => lv < 2 ? 'ลองเลือก 1 ชิ้น แล้วดูว่าเหลือเงินเท่าไร หาของที่ราคาเท่ากับเงินที่เหลือ' : `ใช้เงินไป ${M} − ${c} = ${S} บาท`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF0F5"/>` + [170, 310].map(y => `<rect x="14" y="${y}" width="400" height="12" rx="5" fill="#C98A4B"/>`).join('');
        P.forEach((p, j) => { const [x, y] = XY(j), on = st.sel.includes(j);
          s += `<g data-t="i${j}" class="ad1-tap">${on ? `<rect x="${x - 54}" y="${y - 118}" width="108" height="122" rx="14" fill="#FFF7D1" stroke="#F2AE2E" stroke-width="3"/>` : ''}<rect x="${x - 50}" y="${y - 116}" width="100" height="118" fill="#fff" opacity="0"/>`
            + (on ? p1Art(it[j][0], x, y - 4, 84) : p1Move('p1-sway', p1Art(it[j][0], x, y - 4, 84), -j * .4))
            + `<path d="M${x + 10} ${y - 116} h40 l10 14 l-10 14 h-40 z" fill="#FFE7A8" stroke="#C98A4B" stroke-width="2"/>` + ad1T(x + 32, y - 96, p, { s: 17, c: '#6B3E12' }) + `</g>`; });
        const used = st.sel.reduce((z, j) => z + P[j], 0);
        s += bqCard(430, 18, 156, lv === 2 ? 210 : 170, '#fff', '#1B8862') + ad1T(508, 48, 'กระเป๋าเงิน', { s: 15, c: '#1B8862', th: 1 }) + `<circle cx="470" cy="84" r="20" fill="#F5C443" stroke="#C99A2E" stroke-width="3"/>` + ad1T(470, 91, '฿', { s: 18, c: '#8A6410', th: 1 }) + ad1T(540, 94, M, { s: 30, c: '#1B8862' });
        s += ad1T(508, 136, st.sel.length ? `ใช้ไป ${used}` : 'ยังไม่ได้ซื้อ', { s: 17, c: '#5E5883', th: 1 }) + ad1T(508, 168, st.sel.length ? `เหลือ ${M - used} บาท` : '', { s: 19, c: st.sel.length ? '#E5487A' : '#5E5883', th: 1 });
        if (lv === 2) s += qzTag(508, 204, `ทอน ${c} บาท`, { s: 17, th: 1, f: '#FFF7D1', st: '#F2AE2E', c: '#9A5B00', w: 132 });
        if (st.help && lv === 2) s += qzTag(508, 258, `ใช้ได้ ${S} บาท`, { s: 17, th: 1, ...QZ_GRN, w: 140 });
        if (st.win) s += qzTag(508, 306, `${P[pair[0]]} + ${P[pair[1]]} = ${S}`, { s: 19, ...QZ_GRN, w: 150 }); return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1), p = P[j], nm = it[j][1];
        if (st.sel.includes(j)) { st.sel = st.sel.filter(x => x !== j); return; }
        if (!pair.includes(j)) return { bad: p >= S ? `${nm}ราคา ${p} บาท ซื้อแล้วเงินไม่พอซื้ออีกชิ้น` : `ถ้าซื้อ${nm} ${p} บาท ต้องหาของราคา ${S} − ${p} = ${S - p} บาท แต่ในร้านไม่มี` };
        st.sel.push(j); sfx.pop && sfx.pop(st.sel.length); if (st.sel.length === 2) st.win = true; },
      key: st => 'i' + pair.find(j => !st.sel.includes(j)), solve(st) { st.sel = pair.slice(); st.win = true; },
      steps: [], dots: () => [], doneMs: 2000, revealMsg: () => `ซื้อ${it[pair[0]][1]}กับ${it[pair[1]][1]}: ${P[pair[0]]} + ${P[pair[1]]} = ${S}`,
      doneMsg: () => lv < 2 ? `ถูกต้อง! ${P[pair[0]]} + ${P[pair[1]]} = ${M} ใช้เงินหมดพอดี` : `ถูกต้อง! ${P[pair[0]]} + ${P[pair[1]]} = ${S} ทอน ${M} − ${S} = ${c} บาท` }; },

  /* 337 ตาชั่งสมดุล: หาส่วนที่ขาด */
  c14Scale(_i, _b, _m, r) { const lv = r.lv || 0; let L, k, a = 0, b = 0, x, t = 0;
    if (lv === 2) { do { a = rnd(12, 55); b = rnd(8, 40); t++; } while (t < 300 && (a + b > 99 || !qzCarry(a, b) || a === b)); L = a + b; k = 0; x = L; }
    else do { L = rnd(30, 95); k = rnd(10, L - 8); x = L - k; t++; } while (t < 300 && (qzBorrow(L, k) !== (lv === 1) || x < 5 || x === k));
    const bad = lv === 2 ? [qzNoCarry(a, b), x + 10 <= 99 ? x + 10 : x - 20, x - 10] : [lv === 1 ? qzRev(L, k) : x + 10, x + 10 <= 99 ? x + 10 : x - 2, x - 10 >= 1 ? x - 10 : x + 1, x + 1];
    const tray = shuffle([x, ...[...new Set(bad.filter(v => v !== x && v >= 1 && v <= 99))].slice(0, 3)]);
    const ang = st => { const R = k + (st.try || 0); return R === L ? 0 : Math.max(-11, Math.min(11, (R - L) * .7)); }, dy = g => 180 * Math.sin(g * Math.PI / 180);
    const right = lv === 2 ? `${a} + ${b} = ☐` : `${L} − ${k} = ☐`, sopts = lv === 2 ? qzSO(right, [`${Math.max(a, b)} − ${Math.min(a, b)} = ☐`, `${a} + ${a} = ☐`]) : qzSO(right, [`${L} + ${k} = ☐`, `☐ − ${k} = ${L}`]);
    return { ready: false, init(st) { st.try = 0; st.a0 = null; },
      ask: st => !st.ready ? `ตาชั่งยังเอียง — แตะกล่องในถาดวางทางขวา ให้ตาชั่งสมดุลพอดี` : st.done ? `กล่องหนัก ${x}` : st.step === 0 ? 'ประโยคสัญลักษณ์ใดใช้หาน้ำหนักกล่องที่ขาด' : `${right} — ☐ คือเท่าไร`,
      hint: st => !st.ready ? 'ดูว่าตาชั่งเอียงไปทางไหน ทางที่ต่ำกว่าคือทางที่หนักกว่า' : st.step === 0 ? (lv === 2 ? 'ทางขวาต้องหนักเท่ากับกล่องทางซ้ายสองกล่องรวมกัน' : `ซ้าย ${L} = ขวา ${k} + ☐ → ☐ = ${L} − ${k}`) : `คิด ${right.replace(' = ☐', '')}`,
      draw(st) { const g = st.ready ? 0 : ang(st), box = (bx, by, w, hh, v, o) => `<rect x="${bx - w / 2}" y="${by - hh}" width="${w}" height="${hh}" rx="8" fill="${o.f}" stroke="${o.st}" stroke-width="2.5"${o.d ? ' stroke-dasharray="5 4"' : ''}/>` + ad1T(bx, by - hh / 2 + 8, v, { s: hh > 44 ? 24 : 19, c: o.c });
        let s = `<rect width="600" height="340" fill="#EAF6FF"/><path d="M300 236 V124" stroke="#7C74A6" stroke-width="10" stroke-linecap="round"/><path d="M236 240 H364" stroke="#7C74A6" stroke-width="12" stroke-linecap="round"/>`;
        s += `<g class="qz-beam" style="transform-origin:300px 120px;transform:rotate(${g}deg)"><path d="M120 120 H480" stroke="#5E5883" stroke-width="8" stroke-linecap="round"/></g>`;
        const pan = (cx, cls, d, inner) => `<g class="${cls}" style="transform:translateY(${d.toFixed(1)}px)"><path d="M${cx} 120 L${cx - 46} 196 M${cx} 120 L${cx + 46} 196" stroke="#9C97B6" stroke-width="2.4"/><path d="M${cx - 58} 196 H${cx + 58}" stroke="#5E5883" stroke-width="7" stroke-linecap="round"/>${inner}</g>`;
        const left = lv === 2 ? box(96, 193, 46, 40, a, { f: '#E5487A', st: '#B83262', c: '#fff' }) + box(146, 193, 46, 40, b, { f: '#EC7F1E', st: '#B8610F', c: '#fff' }) : box(120, 193, 68, 52, L, { f: '#E5487A', st: '#B83262', c: '#fff' });
        const rk = k ? box(450, 193, 48, 40, k, { f: '#2F7BC0', st: '#1F5F94', c: '#fff' }) : '', rx = k ? 506 : 480;
        const rv = st.ready ? box(rx, 193, 52, 50, x, { f: '#D9F2E7', st: '#1E9C70', c: '#1E9C70' }) : st.try ? box(rx, 193, 52, 50, st.try, { f: '#FFF7D1', st: '#F2AE2E', c: '#9A5B00' }) : box(rx, 193, 46, 46, '?', { f: '#fff', st: '#E5487A', c: '#E5487A', d: 1 });
        s += pan(120, 'qz-panL', -dy(g), left) + pan(480, 'qz-panR', dy(g), rk + rv) + `<circle cx="300" cy="120" r="10" fill="#5E5883"/>`;
        if (!st.ready) { s += ad1T(300, 268, 'ถาดกล่อง', { s: 14, c: '#5E5883', th: 1 }); tray.forEach((v, j) => { const bx = 156 + j * 96, used = st.try === v;
          s += `<g data-t="t${j}" class="ad1-tap"${used ? ' opacity=".35"' : ''}><rect x="${bx - 34}" y="278" width="68" height="50" rx="10" fill="#FFF7D1" stroke="#F2AE2E" stroke-width="2.5"/>${ad1T(bx, 312, v, { s: 24, c: '#9A5B00' })}</g>`; }); }
        else s += ad1T(300, 290, g === 0 ? 'สมดุลแล้ว!' : '', { s: 22, c: '#1E9C70', th: 1 }) + (st.step >= 1 || st.done ? qzTag(300, 318, right.replace('☐', st.done ? x : '☐'), { s: 20, ...QZ_GRN, w: 190 }) : '');
        if (st.ready) s += `<g class="tx-pop">${p1Art('star', 300, 92, 34)}</g>`; return s; },
      after(svg, st) { if (st.a0 == null) return; const a0 = st.a0, a1 = st.ready ? 0 : ang(st); st.a0 = null; if (a0 === a1) return;
        const ease = { duration: 800, easing: 'cubic-bezier(.3,1.5,.5,1)' }, el = c => svg.querySelector('.' + c);
        try { el('qz-beam').animate([{ transform: `rotate(${a0}deg)` }, { transform: `rotate(${a1}deg)` }], ease);
          el('qz-panL').animate([{ transform: `translateY(${-dy(a0)}px)` }, { transform: `translateY(${-dy(a1)}px)` }], ease);
          el('qz-panR').animate([{ transform: `translateY(${dy(a0)}px)` }, { transform: `translateY(${dy(a1)}px)` }], ease); } catch (e) { /* ไม่มี Web Animations */ } },
      tap(t, st) { if (st.ready) return; const v = tray[+t.slice(1)]; st.a0 = ang(st); st.try = v; sfx.pop && sfx.pop(2);
        if (v !== x) return { bad: v > x ? `กล่อง ${v} หนักไป ตาชั่งเอียงลงทางขวา ลองกล่องที่เบากว่า` : `กล่อง ${v} เบาไป ตาชั่งยังเอียงลงทางซ้าย ลองกล่องที่หนักกว่า` }; st.ready = true; },
      key: () => 't' + tray.indexOf(x), solve(st) { st.try = x; },
      steps: [{ ans: right, opts: sopts, wide: true }, { ans: x, opts: bqOpts(x, bad) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${right.replace('☐', x)} กล่องที่ขาดหนัก ${x}` }; },

  /* 338 รถไฟส่วนย่อย ส่วนรวม */
  c14Train(_i, _b, _m, r) { const lv = r.lv || 0; let W, p = [], x, mi, t = 0;
    if (lv === 2) { do { W = rnd(40, 99); p = [rnd(10, 35), 0, rnd(10, 35)]; x = W - p[0] - p[2]; t++; } while (t < 300 && (x < 6 || x === p[0] || x === p[2])); p[1] = x; mi = 1; }
    else do { W = rnd(30, 96); const q = rnd(10, W - 8); x = W - q; mi = lv === 0 ? 1 : 0; p = lv === 0 ? [q, x] : [x, q]; t++; } while (t < 300 && (qzBorrow(W, W - x) !== (lv === 1) || x < 5 || x === W - x));
    const n = p.length, CW = n === 3 ? 118 : 172, CX = j => 22 + j * (CW + 12), known = p.filter((_, j) => j !== mi), nm = n === 3 ? 'ตู้กลาง' : mi === 0 ? 'ตู้แรก' : 'ตู้ที่สอง';
    const s0 = n === 3 ? `${W} − ${known[0]} − ${known[1]}` : 'ส่วนรวม − ส่วนย่อย', o0 = n === 3 ? [s0, `${W} + ${known[0]} + ${known[1]}`, `${known[0]} + ${known[1]}`] : [s0, 'ส่วนรวม + ส่วนย่อย', 'ส่วนย่อย + ส่วนย่อย'];
    const kids = shuffle([...Array(12).keys()]);
    return { ready: true, init() { },
      ask: st => st.done ? `${nm}มีผู้โดยสาร ${x} คน` : st.step === 0 ? `รถไฟมีผู้โดยสารทั้งขบวน ${W} คน — หา${nm} ต้องคิดแบบไหน` : `${nm}มีผู้โดยสารกี่คน`,
      hint: st => st.step === 0 ? (n === 3 ? `ทั้งขบวน ${W} คน เอาตู้ที่รู้ออกทีละตู้` : 'ดูแถบ: รู้ส่วนรวม (ทั้งขบวน) และส่วนย่อยหนึ่งส่วน → อีกส่วน = ส่วนรวม − ส่วนย่อย') : (n === 3 ? `${W} − ${known[0]} = ${W - known[0]} แล้ว − ${known[1]}` : `${W} − ${W - x}${qzBorrow(W, W - x) ? ' (หน่วยไม่พอ ต้องกระจาย)' : ''}`),
      draw(st) { let s = `<rect width="600" height="340" fill="#F3EEFF"/><path d="M0 236 H600" stroke="#9C97B6" stroke-width="5"/>` + [...Array(16).keys()].map(i => `<path d="M${10 + i * 38} 238 v9" stroke="#9C97B6" stroke-width="5"/>`).join('');
        s += `<g class="ad1-train">`;
        p.forEach((v, j) => { const cx = CX(j), q = j === mi && !st.done, col = ['#2F7BC0', '#1B8862', '#EC7F1E'][j];
          s += `<rect x="${cx}" y="118" width="${CW}" height="100" rx="16" fill="${q ? '#fff' : col}" stroke="${q ? '#E5487A' : col}" stroke-width="3"${q ? ' stroke-dasharray="8 5"' : ''}/>`;
          const nw = n === 3 ? 3 : 4; for (let w = 0; w < nw; w++) { const wx = cx + 12 + w * ((CW - 24) / nw); s += `<rect x="${wx}" y="132" width="${(CW - 24) / nw - 6}" height="34" rx="6" fill="${q ? '#F7F3FF' : '#fff'}"/>`; if (!q && w % 2 === 0) s += p1Art('kid' + kids[(j * 4 + w) % 12], wx + ((CW - 24) / nw - 6) / 2, 166, 28); }
          s += ad1T(cx + CW / 2, 204, q ? '? คน' : `${v} คน`, { s: 22, c: q ? '#E5487A' : '#fff', th: 1 }); });
        const ex = CX(n - 1) + CW + 12; s += `<rect x="${ex}" y="98" width="${578 - ex}" height="120" rx="18" fill="#E5487A"/><rect x="${ex + 16}" y="114" width="44" height="40" rx="8" fill="#FDE7EF"/><path d="M${ex + 92} 98 v-30 h24 v30" fill="#E5487A"/>` + ad1T((ex + 578) / 2, 194, `รวม ${W}`, { s: 21, c: '#fff', th: 1 });
        for (let j = 0; j <= n; j++) { const wx = j < n ? CX(j) : ex; s += `<circle cx="${wx + 30}" cy="226" r="12" fill="#3A3366"/><circle cx="${(j < n ? wx + CW : 578) - 30}" cy="226" r="12" fill="#3A3366"/>`; }
        s += `</g>`;
        const BW = 520, B0 = 40, k = BW / W; let bx = B0; s += ad1T(B0, 268, 'ส่วนย่อย', { s: 13, c: '#5E5883', a: 'start', th: 1 });
        p.forEach((v, j) => { const w = v * k, q = j === mi && !st.done; s += `<rect x="${bx}" y="276" width="${w}" height="28" rx="6" fill="${q ? '#FFF1C9' : ['#2F7BC0', '#1B8862', '#EC7F1E'][j]}" stroke="${q ? '#F2AE2E' : '#fff'}" stroke-width="2"${q ? ' stroke-dasharray="6 4"' : ''}/>` + ad1T(bx + w / 2, 296, q ? '?' : v, { s: 17, c: q ? '#B07A00' : '#fff' }); bx += w; });
        s += `<path d="M${B0} 314 v8 H${B0 + BW} v-8" fill="none" stroke="#E5487A" stroke-width="2.5"/>` + ad1T(B0 + BW / 2, 336, `ส่วนรวม ${W}`, { s: 14, c: '#E5487A', th: 1 });
        if (st.step >= 1 && !st.done) s += qzTag(300, 50, `${n === 3 ? s0 : `${W} − ${W - x}`} = ?`, { s: 22, ...QZ_GRN, w: 260 });
        if (st.done) s += qzTag(300, 50, `${n === 3 ? s0 : `${W} − ${W - x}`} = ${x}`, { s: 22, ...QZ_GRN, w: 260 }); return s; },
      steps: [{ ans: s0, opts: shuffle(o0), wide: true }, { ans: x, opts: bqOpts(x, [n === 3 ? W - known[0] : qzRev(W, W - x), x + 10, x - 10]) }], dots: () => [], doneMs: 2000,
      doneMsg: () => `ถูกต้อง! ${n === 3 ? s0 : `${W} − ${W - x}`} = ${x} ${nm}มี ${x} คน` }; },

  /* 339 รถเมล์ปริศนา (โจทย์ระคน) · ด่านยาก: สร้างโจทย์จากประโยค */
  c14Bus(_i, _b, _m, r) { const lv = r.lv || 0, kids = shuffle([...Array(12).keys()]);
    if (lv === 2) { const op = pick(['+', '−']); let s0, v, t = 0; do { s0 = rnd(20, 90); v = rnd(10, 40); t++; } while (t < 300 && (op === '+' ? s0 + v > 99 : v > s0 - 5));
      const res = op === '+' ? s0 + v : s0 - v, sent = `${s0} ${op} ${v} = ☐`;
      const SC = shuffle([{ st: s0, up: op === '+', v, ok: 1 }, { st: s0, up: op !== '+', v }, { st: res, up: op !== '+', v }]), jOk = SC.findIndex(z => z.ok);
      return { ready: true, init() { },
        ask: st => st.done ? `${s0} ${op} ${v} = ${res}` : st.step === 0 ? `ประโยค ${sent} ตรงกับภาพไหน (แตะภาพ)` : `${sent} — ☐ คือเท่าไร`,
        hint: st => st.step === 0 ? `ประโยคเริ่มจาก ${s0} แล้ว${op === '+' ? 'เพิ่มขึ้น (คนขึ้นรถ)' : 'ลดลง (คนลงรถ)'} ${v}` : `คิด ${s0} ${op} ${v}`,
        draw(st) { let s = `<rect width="600" height="340" fill="#FFF6E0"/>` + qzTag(300, 42, st.done ? `${s0} ${op} ${v} = ${res}` : sent, { s: 28, ...QZ_BLU, w: 250, h: 52 });
          SC.forEach((z, j) => { const x = 16 + j * 194, on = st.done && j === jOk;
            s += `<g data-t="s${j}" class="ad1-tap"><rect x="${x}" y="84" width="180" height="236" rx="16" fill="#fff" stroke="${on ? '#1E9C70' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}"/>` + ad1T(x + 90, 112, QZ_SC[j], { s: 18, c: '#7C5CE0', th: 1 })
              + `<path d="M${x + 8} 236 H${x + 172}" stroke="#B9B3D3" stroke-width="4"/>` + qzBus(x + 80, 226, .44, null) + qzTag(x + 72, 142, `มี ${z.st} คน`, { s: 17, th: 1, f: '#FFF7D1', st: '#F2AE2E', c: '#8A6410', w: 110 })
              + p1Art('kid' + kids[j], x + 154, 284, 40) + (z.up ? `<path d="M${x + 146} 252 L${x + 124} 232" stroke="#1B8862" stroke-width="3.5"/><path d="M${x + 122} 242 l1 -11 l11 0" fill="none" stroke="#1B8862" stroke-width="3.5"/>` : `<path d="M${x + 122} 232 L${x + 144} 252" stroke="#E5487A" stroke-width="3.5"/><path d="M${x + 133} 253 l11 0 l0 -11" fill="none" stroke="#E5487A" stroke-width="3.5"/>`)
              + ad1T(x + 90, 306, `${z.up ? 'ขึ้น' : 'ลง'} ${z.v} คน`, { s: 19, c: z.up ? '#1B8862' : '#E5487A', th: 1 }) + `</g>`; });
          return s; },
        tap(t, st) { if (st.step !== 0) return; return { pick: QZ_SC[+t.slice(1)] }; }, key: () => 's' + jOk,
        steps: [{ ans: QZ_SC[jOk], opts: QZ_SC.slice(), wide: true }, { ans: res, opts: bqOpts(res, [op === '+' ? (s0 - v >= 0 ? s0 - v : res + 2) : s0 + v <= 100 ? s0 + v : res + 2, res + 10, res - 10]) }], dots: () => [],
        doneMsg: () => `ถูกต้อง! ${s0} ${op} ${v} = ${res}` }; }
    let s0, E, t = 0, res;
    do { t++; s0 = rnd(lv ? 25 : 10, lv ? 70 : 45); const u = rnd(3, 9), d = rnd(2, 9), first = lv ? pick(['up', 'down']) : 'both';
      E = first === 'both' ? [{ up: u, down: d }] : first === 'up' ? [{ up: u, down: 0 }, { up: 0, down: d }] : [{ up: 0, down: d }, { up: u, down: 0 }];
      res = s0 + u - d; } while (t < 300 && (res > 99 || s0 - 9 < 0 || res === s0 || (lv === 1 && !(qzCarry(s0, E[0].up || 0) || qzBorrow(s0, E[0].down || 0)))));
    const u = E.reduce((z, e) => z + e.up, 0), d = E.reduce((z, e) => z + e.down, 0), firstUp = E[0].up > 0;
    const right = firstUp ? `${s0} + ${u} − ${d}` : `${s0} − ${d} + ${u}`, bad = firstUp ? [`${s0} − ${u} + ${d}`, `${s0} + ${u} + ${d}`] : [`${s0} + ${d} − ${u}`, `${s0} − ${d} − ${u}`];
    const lab = e => [e.up ? `ขึ้น ${e.up}` : '', e.down ? `ลง ${e.down}` : ''].filter(Boolean).join(' · ');
    return { ready: false, init(st) { st.k = 0; st.anim = false; },
      ask: st => !st.ready ? (st.k === 0 ? `รถเมล์ออกจากต้นทางมีคน ${s0} คน — แตะรถเมล์ให้ไปป้ายถัดไป ดูให้ทันว่าใครขึ้นใครลง` : 'ดูให้ดี แล้วแตะรถเมล์ไปป้ายถัดไป') : st.done ? `บนรถมี ${res} คน` : st.step === 0 ? 'ประโยคสัญลักษณ์ใดตรงกับเรื่องนี้' : `${right} = ? ตอนนี้บนรถมีกี่คน`,
      hint: st => !st.ready ? 'แตะที่รถเมล์' : st.step === 0 ? 'คนขึ้นรถ → บวก · คนลงรถ → ลบ เรียงตามลำดับที่เกิดขึ้น' : (firstUp ? `${s0} + ${u} = ${s0 + u} แล้ว − ${d}` : `${s0} − ${d} = ${s0 - d} แล้ว + ${u}`),
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF6E0"/><rect x="0" y="262" width="600" height="78" fill="#E9E3F5"/><path d="M0 262 H600" stroke="#B9B3D3" stroke-width="5"/>`;
        s += `<rect x="520" y="120" width="8" height="142" fill="#9C97B6"/>` + qzTag(524, 112, st.k === 0 ? 'ต้นทาง' : `ป้ายที่ ${st.k}`, { s: 15, th: 1, f: '#2F7BC0', st: '#1F5F94', c: '#fff', w: 92 });
        const log = [`ออกรถ ${s0} คน`, ...E.slice(0, st.k).map((e, j) => `ป้าย ${j + 1}: ${lab(e)}`)]; s += bqCard(14, 12, 200, 30 + log.length * 26, '#fff', '#E8DDB5') + log.map((z, j) => ad1T(26, 36 + j * 26, z, { s: 16, c: j ? '#5E5883' : '#8A6410', a: 'start', th: 1 })).join('');
        s += `<g data-t="go" class="ad1-tap${st.anim ? ' qz-drive' : ''}">${qzBus(330, 246, .82, st.k === 0 ? `${s0} คน` : st.done ? `${res} คน` : '? คน')}</g>`;
        if (st.k > 0) { const e = E[st.k - 1];
          for (let j = 0; j < e.up; j++) { const x0 = 560, dx = 400 - x0; if (st.anim) s += `<g class="qz-in" style="--dl:${(.6 + j * .32).toFixed(2)}s;--dx:${dx}px">${p1Art('kid' + kids[j % 12], x0, 300, 42)}</g>`; }
          for (let j = 0; j < e.down; j++) { const xe = 30 + j * 26; s += st.anim ? `<g class="qz-out" style="--dl:${(.6 + j * .32).toFixed(2)}s;--dx:${(xe - 400)}px">${p1Art('kid' + kids[(j + 5) % 12], 400, 300, 42)}</g>` : p1Art('kid' + kids[(j + 5) % 12], xe, 300, 42); }
          s += qzTag(410, 40, `ป้ายที่ ${st.k}: ${lab(e)}`, { s: 20, th: 1, f: '#fff', st: '#7C5CE0', c: '#5E5883', w: 220 }); }
        if (st.done) s += qzTag(330, 318, `${right} = ${res}`, { s: 22, ...QZ_GRN, w: 260 }); return s; },
      after(svg, st) { st.anim = false; },
      tap(t, st) { if (st.ready || t !== 'go') return; st.k++; st.anim = true; sfx.pop && sfx.pop(st.k); if (st.k >= E.length) st.ready = true; },
      key: () => 'go', solve(st) { st.k = E.length; },
      steps: [{ ans: right, opts: qzSO(right, bad), wide: true }, { ans: res, opts: bqOpts(res, [s0 + u + d <= 100 ? s0 + u + d : res + 2, res + 10, res - 10]) }], dots: () => [], doneMs: 2000,
      doneMsg: () => `ถูกต้อง! ${right} = ${res} บนรถมี ${res} คน` }; }
});
