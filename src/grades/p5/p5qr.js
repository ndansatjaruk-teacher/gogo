/* =========================================================
   v421 (ผู้ใช้ขอ: ทำ ป.5 เทอม 2 คิดเกมให้สนุก เห็นภาพ) แบบฝึกหัดเสริม ป.5 บทที่ 4 บัญญัติไตรยางศ์ (ด่าน 591–596) · Q.addPlay · คำนำหน้า k5r · ชนิดเกม c5r* · ใช้ตัวช่วย k5* ของ p5qf.js
   591 c5rRel   ปริมาณสองอย่างเปลี่ยนพร้อมกัน: แตะ +1 (เปิดก๊อก / หยิบของ / เติมน้ำมัน) ดูตารางโต → คูณ → หาร
   592 c5rThree บันได 3 ขั้น: แตะการ์ด สิ่งที่กำหนด → ค่าของ 1 → ค่าที่ถาม ตัวละครปีนทีละขั้น → ค่าของ 1 → คำตอบ
   593 c5rWhich คัดการ์ดสถานการณ์ลงตะกร้า ใช้ไตรยางศ์ได้ / ไม่ได้ (ตากผ้าพร้อมกัน ต้มไข่พร้อมกัน อายุกับส่วนสูง) → คำนวณการ์ดที่ใช้ได้
   594 c5rAlign จัดให้ตรงกัน: แตะตัวเลขลงช่อง (สิ่งเดียวกันอยู่ตรงกัน สิ่งที่ถามไว้ท้าย มีตัวเลขหลอก) → ประโยค → คำตอบ (k5rAlign ใช้ซ้ำในบทร้อยละ)
   595 c5rShop  เทียบราคาสองร้าน (แตะร้านดูราคาต่อห่อ) / จัดคนขึ้นรถตู้ ปัดเศษขึ้น
   596 c5rShow  เรียงการ์ดแสดงวิธีทำ (หลายขั้น เปลี่ยนหน่วย ทศนิยม)
   ไฟล์นี้อยู่หลัง p5qg.js
   ========================================================= */
Object.assign(AD1_GEN, Object.fromEntries(['c5rRel', 'c5rThree', 'c5rWhich', 'c5rAlign', 'c5rShop', 'c5rShow'].map(k => [k, i => [i, 0, i % 3]])));

/* จัดให้ตรงกัน: S = { L, uX, uY, x1, y1, x2, ans, dec (ตัวเลขหลอก), e, ew, aw, why } */
function k5rAlign(S) { const V = [S.x1, S.y1, S.x2].map(String), C = shuffle([...V, String(S.dec)].map((v, i) => [v, i])), lab = [S.uX, S.uY, S.uX, S.uY];
  return { ready: false, init(st) { st.k = 0; st.u = []; },
    ask: st => !st.ready ? `จัดให้สิ่งเดียวกันอยู่ตรงกัน สิ่งที่ถามไว้ท้าย — แตะตัวเลขลงช่อง “${lab[st.k]}” ${st.k < 2 ? 'ที่โจทย์บอก' : 'ที่โจทย์ถาม'}` : st.done ? `ตอบ ${fmt(+S.ans) === 'NaN' ? S.ans : S.ans} ${S.uY}` : st.step === 0 ? 'เขียนเป็นประโยคได้อย่างไร' : `คำตอบคือกี่${S.uY}`,
    hint: st => !st.ready ? (st.k === 0 ? `โจทย์บอกว่า ${S.uX} ${fmt(S.x1)} … ได้ ${S.uY} ${fmt(S.y1)}` : st.k === 1 ? `คู่กับ ${S.uX} ${fmt(S.x1)} คือ ${S.uY} ${fmt(S.y1)}` : `โจทย์ถามถึง ${S.uX} ${fmt(S.x2)}`) : st.step === 0 ? `${S.uX} 1 → ${S.uY} ${S.y1}/${S.x1} แล้วคูณ ${S.x2}` : S.why,
    draw(st) { let s = k5Bg() + k5Card(20, 28, 560, 84, '#B59CF5') + k5Line(300, 62, S.L[0], 17) + k5Line(300, 96, S.L[1], 17); const J = k5J(st);
      [0, 1].forEach(row => { const y = 128 + row * 64, cur = !st.ready && st.k === row * 2; s += k5Card(40, y, 520, 54, row ? '#E5487A' : '#7B5CD6', row ? '#FFF6F9' : '#F7F3FF') + ad1T(70, y + 34, row ? 'ถาม' : 'บอก', { s: 15, c: row ? '#C2185B' : '#6A55D6', th: 1 });
        [0, 1].forEach(c => { const k = row * 2 + c, x = 104 + c * 238, on = k < st.k, q = k === 3; s += ad1T(x, y + 33, lab[k], { s: 14, c: '#2B2550', th: 1, a: 'start' }) + `<g class="${J && on && k === st.k - 1 ? 'k5-in' : ''}"><rect x="${x + 112}" y="${y + 8}" width="90" height="38" rx="10" fill="${q ? (st.done ? '#D9F2E7' : '#FFF1C9') : on ? '#D9F2E7' : '#fff'}" stroke="${!st.ready && st.k === k ? '#E5A92E' : on || q ? '#1E9C70' : '#C9B4F2'}" stroke-width="${!st.ready && st.k === k ? 3.5 : 2}" stroke-dasharray="${on || q ? '' : '6 4'}"/>${ad1T(x + 157, y + 34, q ? (st.done ? fmt(+S.ans) === 'NaN' ? S.ans : String(S.ans) : '?') : on ? fmt(+V[k]) : '', { s: 20, c: q ? '#C2185B' : '#1E6B50' })}</g>`; });
        s += ad1T(326, y + 34, '→', { s: 22, c: '#B59CF5' }); });
      if (!st.ready) C.forEach(([v, i], q) => { const used = st.u.includes(i); s += `<g${used ? ' opacity=".3"' : ` data-t="c${i}" class="ad1-tap"`}>${k5Card(60 + q * 124, 262, 108, 56, '#7B5CD6', '#F4EEFF')}${ad1T(114 + q * 124, 299, fmt(+v), { s: 22, c: '#5B3FB8' })}</g>`; });
      else s += k5Card(60, 262, 480, 56, '#1E9C70', '#E3F6EE') + k5Line(300, 297, st.step > 0 || st.done ? `${S.uX} 1 → ${S.uY} ${S.y1}/${S.x1}   ·   ${S.uX} ${fmt(S.x2)} → ${S.y1}/${S.x1} × ${S.x2}` : 'ต่อไป หาค่าของ 1 แล้วคูณ', 16, '#1E6B50');
      return s; },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.u.includes(i)) return; const v = C.find(c => c[1] === i)[0]; if (i === 3 || v !== V[st.k]) return { bad: i === 3 ? `${fmt(+v)} ไม่เกี่ยวกับสิ่งที่โจทย์ถาม` : `ช่องนี้ต้องเป็น ${lab[st.k]} ${st.k < 2 ? 'ที่โจทย์บอก' : 'ที่โจทย์ถาม'}` }; st.u.push(i); st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.ready = true; },
    key: st => 'c' + st.k, solve(st) { st.k = 3; st.u = [0, 1, 2]; st.ready = true; },
    steps: [k5O(S.e, S.ew), k5eO(String(S.ans), S.aw)], dots: () => [], doneMsg: () => `ถูกต้อง! ${S.e} = ${S.ans} ${S.uY}` }; }

const k5rYes = [() => { const a = rnd(2, 5), p = rnd(3, 9), b = rnd(6, 12); return [`ดินสอ ${a} แท่ง ราคา ${a * p} บาท`, `${b} แท่ง ราคากี่บาท`, p * b, 'บาท']; },
  () => { const h = rnd(2, 4), v = rnd(3, 5), b = rnd(5, 8); return [`เดิน ${h} ชั่วโมง ได้ ${h * v} กิโลเมตร`, `เดิน ${b} ชั่วโมง ได้กี่กิโลเมตร`, v * b, 'กิโลเมตร']; },
  () => { const a = rnd(2, 6), l = pick([2, 3]), b = rnd(7, 12); return [`น้ำ ${a} ขวด รวม ${a * l} ลิตร`, `${b} ขวด รวมกี่ลิตร`, l * b, 'ลิตร']; },
  () => { const d = rnd(2, 4), w = rnd(3, 5) * 100, b = rnd(5, 9); return [`ทำงาน ${d} วัน ได้ค่าจ้าง ${fmt(d * w)} บาท`, `ทำงาน ${b} วัน ได้กี่บาท`, w * b, 'บาท']; },
  () => { const a = rnd(2, 5), k = rnd(10, 14), b = rnd(6, 10); return [`รถใช้น้ำมัน ${a} ลิตร วิ่งได้ ${a * k} กิโลเมตร`, `ใช้ ${b} ลิตร วิ่งได้กี่กิโลเมตร`, k * b, 'กิโลเมตร']; }];
const k5rNo = [() => [`อายุ 5 ปี สูง ${rnd(105, 115)} เซนติเมตร`, 'อายุ 10 ปี สูงกี่เซนติเมตร', 'อายุกับความสูงไม่ได้เพิ่มเป็นจำนวนเท่ากัน'], () => [`ตากผ้า 1 ผืน แห้งใน ${rnd(2, 3)} ชั่วโมง`, 'ตาก 5 ผืนพร้อมกัน แห้งในกี่ชั่วโมง', 'ตากพร้อมกัน เวลาไม่ได้เพิ่มตามจำนวนผ้า'],
  () => [`ต้มไข่ 1 ฟอง ใช้เวลา ${rnd(8, 12)} นาที`, 'ต้ม 6 ฟองพร้อมกัน ใช้กี่นาที', 'ต้มพร้อมกัน เวลาไม่ได้เพิ่มตามจำนวนไข่'], () => [`เพลง 1 เพลง ยาว ${rnd(3, 5)} นาที`, '4 คนร้องเพลงนี้พร้อมกัน ยาวกี่นาที', 'ร้องพร้อมกัน เพลงยาวเท่าเดิม'],
  () => [`ตอนเช้าอุณหภูมิ ${rnd(22, 26)} องศา`, 'ตอนเที่ยงอุณหภูมิกี่องศา', 'ไม่มีความสัมพันธ์เป็นจำนวนเท่า'], () => [`เด็กอายุ 8 ปี หนัก ${rnd(24, 28)} กิโลกรัม`, 'อายุ 16 ปี หนักกี่กิโลกรัม', 'อายุกับน้ำหนักไม่ได้เพิ่มเป็นจำนวนเท่ากัน']];

Object.assign(AD1_GAMES, {
  /* 591 ปริมาณสองอย่างเปลี่ยนพร้อมกัน */
  c5rRel: (_i, _b, _m, r) => { const lv = r.lv || 0, K = 4, T = [{ R: rnd(2, 6), a: 'นาที', b: 'ลิตร', btn: '+ เปิดน้ำ 1 นาที', t: 'ก๊อกน้ำในถ้ำไหลสม่ำเสมอ' }, { R: rnd(5, 25), a: 'ชิ้น', b: 'บาท', btn: '+ หยิบ 1 ชิ้น', t: `${pick(['ขนมปัง', 'คุกกี้', 'ดินสอ'])}ราคาเท่ากันทุกชิ้น`, art: pick(['croissant', 'cookie', 'pencil']) }, { R: rnd(8, 15), a: 'ลิตร', b: 'กิโลเมตร', btn: '+ เติมน้ำมัน 1 ลิตร', t: 'รถวิ่งได้ระยะทางเท่ากันทุกลิตร' }][lv];
    const R = T.R, nA = rnd(6, 12), nB = rnd(6, 15), vB = R * nB;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${T.t} — แตะปุ่มทีละครั้ง ดูว่า${T.b}เพิ่มขึ้นอย่างไร (${st.k}/${K})` : st.done ? `${fmt(vB)} ${T.b} ↔ ${nB} ${T.a}` : st.step === 0 ? `${nA} ${T.a} ได้กี่${T.b}` : `${fmt(vB)} ${T.b} ต้องใช้กี่${T.a}`,
      hint: st => !st.ready ? 'แตะปุ่มด้านขวา' : st.step === 0 ? `1 ${T.a} → ${R} ${T.b} ดังนั้น ${nA} ${T.a} → ${R} × ${nA}` : `แต่ละ ${T.a} ได้ ${R} ${T.b} → ${fmt(vB)} ÷ ${R}`,
      draw(st) { let s = k5Bg(); const J = k5J(st), k = st.k;
        s += k5Card(20, 30, 300, 210, '#C9B4F2', '#FBF8FF');
        if (lv === 0) { const h = k / K * 150; s += `<path d="M60 42 h70 v18 h-20 v12 h-10 v-12 h-40z" fill="#9AA3B5" stroke="#4A3F7A" stroke-width="2"/>` + (J && k ? `<path class="k5-in" d="M115 78 q-6 10 0 16 q6 -6 0 -16z" fill="#7FC8F0"/>` : '') + `<rect x="70" y="80" width="170" height="150" rx="10" fill="#FBFDFF" stroke="#2F7BC0" stroke-width="3"/>` + (h ? `<rect class="${J ? 'k5-grow' : ''}" x="73" y="${(228 - h).toFixed(1)}" width="164" height="${h.toFixed(1)}" rx="7" fill="#7FC8F0" opacity=".85"/>` : '') + ad1T(155, 222, `${R * k} ลิตร`, { s: 18, c: '#1F5F94', th: 1 }); }
        else if (lv === 1) { for (let i = 0; i < k; i++) s += `<g class="${J && i === k - 1 ? 'k5-in' : ''}">${p1Art(T.art, 70 + i * 64, 130, 56)}${qzTag(70 + i * 64, 152, `${R} บาท`, { s: 12, ...QZ_BLU, w: 60, th: 1 })}</g>`; s += `<path d="M44 186 H296 L280 230 H60Z" fill="#F4E6C8" stroke="#B5850F" stroke-width="2.5"/>` + ad1T(170, 214, `รวม ${R * k} บาท`, { s: 18, c: '#6B3E12', th: 1 }); }
        else { s += `<path d="M36 196 H304" stroke="#8E86B5" stroke-width="22" stroke-linecap="round"/><path d="M36 196 H304" stroke="#fff" stroke-width="2" stroke-dasharray="12 8"/>`; for (let i = 0; i <= K; i++) s += `<path d="M${46 + i * 62} 210 v12" stroke="#6A55D6" stroke-width="2"/>` + ad1T(46 + i * 62, 236, R * i, { s: 12, c: '#6A55D6' }); s += `<g class="${J ? 'k5-fly' : ''}" style="--fx:-62px;--fy:0px">${p1Art('car', 46 + k * 62, 194, 52)}</g>` + `<rect x="230" y="60" width="40" height="70" rx="6" fill="#F6C85F" stroke="#B5850F" stroke-width="2"/><rect x="236" y="${(124 - k / K * 56).toFixed(1)}" width="28" height="${(k / K * 56).toFixed(1)}" fill="#E5487A"/>` + ad1T(250, 150, `${k} ลิตร`, { s: 14, c: '#6B3E12', th: 1 }); }
        s += st.ready ? qzTag(450, 96, `เพิ่มทีละ ${R} ${T.b}`, { s: 17, ...QZ_GRN, w: 230, th: 1 }) : bvlBtn('go', 340, 60, 230, 70, T.btn, '#7B5CD6', 18);
        const cw = 96, x0 = 60; s += k5Card(30, 252, 540, 72, '#7B5CD6');
        s += ad1T(40, 280, T.a, { s: 13, c: '#5B3FB8', th: 1, a: 'start' }) + ad1T(40, 310, T.b, { s: 13, c: '#1F7C94', th: 1, a: 'start' }) + `<path d="M100 288 H560" stroke="#E6DDF8" stroke-width="2"/>`;
        for (let i = 1; i <= K; i++) s += ad1T(x0 + 40 + i * cw - cw / 2, 280, i <= k ? i : '', { s: 18, c: '#5B3FB8' }) + `<g class="${J && i === k ? 'k5-in' : ''}">${ad1T(x0 + 40 + i * cw - cw / 2, 312, i <= k ? fmt(R * i) : '', { s: 18, c: '#1F7C94' })}</g>`;
        return s; },
      tap(id, st) { if (st.ready) return; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === K) st.ready = true; },
      key: () => 'go', solve(st) { st.k = K; st.ready = true; },
      steps: [k5eO(fmt(R * nA), [fmt(R + nA), fmt(R * (nA + 1)), fmt(R * nA - R)].filter(v => v !== '0')), k5eO(String(nB), [String(vB - R), String(nB + 1), String(Math.max(1, nB - 1))])],
      dots: () => [], doneMsg: () => `ถูกต้อง! 1 ${T.a} → ${R} ${T.b} : ${nA} ${T.a} → ${fmt(R * nA)} ${T.b} · ${fmt(vB)} ${T.b} → ${nB} ${T.a}` }; },

  /* 592 บันได 3 ขั้น */
  c5rThree: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(), x1 = rnd(2, 6); let x2 = rnd(3, 12); if (x2 === x1) x2 = x1 + 3; const u = [rnd(6, 25), rnd(3, 6), rnd(20, 60) * 5][lv], y1 = u * x1, y2 = u * x2;
    const T = [{ uA: 'เล่ม', uB: 'บาท', L: [`${nm}ซื้อสมุด ${x1} เล่ม ราคา ${y1} บาท`, `ถ้าซื้อ ${x2} เล่ม ต้องจ่ายกี่บาท`] }, { uA: 'ชั่วโมง', uB: 'กิโลเมตร', L: [`${nm}เดิน ${x1} ชั่วโมง ได้ระยะทาง ${y1} กิโลเมตร`, `ถ้าเดิน ${x2} ชั่วโมง จะได้กี่กิโลเมตร`] }, { uA: 'ชิ้น', uB: 'กรัม', L: [`ทำขนม ${x1} ชิ้น ใช้แป้ง ${fmt(y1)} กรัม`, `ถ้าทำ ${x2} ชิ้น ต้องใช้แป้งกี่กรัม`] }][lv];
    const CD = [`${x1} ${T.uA} → ${fmt(y1)} ${T.uB}`, `1 ${T.uA} → ${fmt(y1)} ÷ ${x1} ${T.uB}`, `${x2} ${T.uA} → (${fmt(y1)} ÷ ${x1}) × ${x2}`], pos = shuffle([0, 1, 2]), NAME = ['สิ่งที่โจทย์บอก', 'หาค่าของ 1', 'หาค่าที่ถาม'];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${T.L.join(' ')} — แตะการ์ดตามลำดับ ปีนบันไดทีละขั้น (${st.k}/3)` : st.done ? `${x2} ${T.uA} → ${fmt(y2)} ${T.uB}` : st.step === 0 ? `1 ${T.uA} → กี่${T.uB}` : `${x2} ${T.uA} → กี่${T.uB}`,
      hint: st => !st.ready ? `ขั้นที่ ${st.k + 1}: ${NAME[st.k]}` : st.step === 0 ? `${fmt(y1)} ÷ ${x1} = ${u}` : `${u} × ${x2} = ${fmt(y2)}`,
      draw(st) { let s = k5Bg() + k5Card(20, 28, 560, 72, '#B59CF5') + k5Line(300, 58, T.L[0], 16) + k5Line(300, 88, T.L[1], 16); const J = k5J(st);
        for (let i = 0; i < 3; i++) { const x = 30 + i * 84, y = 280 - i * 56; s += `<rect x="${x}" y="${y}" width="${270 - i * 84}" height="${56 + i * 56 > 170 ? 170 : 324 - y}" fill="${i < st.k ? '#E3F6EE' : '#EDE6FB'}" stroke="#6A55D6" stroke-width="2.5"/>` + qzBadge(x + 18, y + 18, i + 1, i < st.k ? '#1E9C70' : '#B5A8D8'); }
        const kx = st.k ? 30 + (st.k - 1) * 84 + 50 : 20, ky = st.k ? 280 - (st.k - 1) * 56 : 324; s += `<g class="${J ? 'k5-climb' : ''}" style="--dy:56px">${p1Art('kid4', kx, ky, 56)}</g>` + (st.k === 3 ? `<g class="${J ? 'k5-pop' : ''}">${k5Gem(236, 160, 34, '#F6C85F')}</g>` : k5Gem(236, 160, 34, '#E6DDF8'));
        pos.forEach((i, row) => { const y = 112 + row * 70, on = i < st.k; s += `<g${on || st.ready ? '' : ` data-t="s${i}" class="ad1-tap"`}><g class="${J && on && i === st.k - 1 ? 'k5-pop' : ''}">${k5Card(304, y, 280, 62, on ? '#1E9C70' : '#7B5CD6', on ? '#E3F6EE' : '#fff')}${k5Line(444, y + 38, CD[i], 15, on ? '#1E6B50' : '#2B2550')}${on ? qzBadge(318, y + 14, i + 1, '#1E9C70') : ''}</g></g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i < st.k) return; if (i !== st.k) return { bad: `ขั้นที่ ${st.k + 1} ต้อง${NAME[st.k]}ก่อน` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.ready = true; },
      key: st => 's' + st.k, solve(st) { st.k = 3; st.ready = true; },
      steps: [k5eO(fmt(u), [fmt(y1 * x1), fmt(u + 1), fmt(y1 - x1)]), k5eO(fmt(y2), [fmt(y1 * x2), fmt(y2 + u), fmt(y1 + x2)])], dots: () => [], doneMsg: () => `ถูกต้อง! 1 ${T.uA} → ${u} ${T.uB} · ${x2} ${T.uA} → ${u} × ${x2} = ${fmt(y2)} ${T.uB}` }; },

  /* 593 ใช้ไตรยางศ์ได้ไหม */
  c5rWhich: (_i, _b, _m, r) => { const lv = r.lv || 0, nY = lv === 2 ? 1 : 2, Y = shuffle(k5rYes).slice(0, nY).map(f => [...f(), 1]), N = shuffle(k5rNo).slice(0, 4 - nY).map(f => [...f(), 0]), C = [...shuffle([...Y.slice(1), ...N]), Y[0]].slice(0, 4), last = Y[0];
    const BL = ['ใช้ไตรยางศ์ได้', 'ใช้ไม่ได้'], BC = [['#D9F2E7', '#1E9C70'], ['#FFE0EC', '#E5487A']], ok = c => c[c.length - 1] ? 0 : 1;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `การ์ดที่ ${st.k + 1}/4: ใช้บัญญัติไตรยางศ์หาคำตอบได้ไหม (ปริมาณสองอย่างเพิ่ม/ลดเป็นจำนวนเท่าเดียวกันหรือไม่)` : st.done ? `${last[1]} ${fmt(last[2])} ${last[3]}` : `${last[0]} ${last[1]}`,
      hint: st => !st.ready ? (C[st.k][4] ? 'เพิ่มเป็น 2 เท่า อีกอย่างก็เพิ่ม 2 เท่า → ใช้ได้' : C[st.k][2]) : 'หาค่าของ 1 ก่อน แล้วคูณ',
      draw(st) { let s = k5Bg(); const J = k5J(st), c = st.ready ? last : C[st.k];
        s += `<g class="${J && !st.ready ? 'k5-in' : ''}">${k5Card(60, 34, 480, 126, '#B59CF5')}${k5Line(300, 86, c[0], 20)}${k5Line(300, 128, c[1], 20, '#C2185B')}</g>`;
        BL.forEach((t, j) => { const cx = 160 + j * 280, got = C.slice(0, st.k).map((x, q) => [x, q]).filter(([x]) => ok(x) === j); s += `<g data-t="b${j}" class="ad1-tap"><path d="M${cx - 124} 184 H${cx + 124} L${cx + 104} 316 H${cx - 104}Z" fill="${BC[j][0]}" stroke="${BC[j][1]}" stroke-width="3"/>${ad1T(cx, 214, t, { s: 19, c: BC[j][1], th: 1 })}`;
          got.forEach(([x, q], u) => { s += `<g class="${J && q === st.k - 1 ? 'k5-in' : ''}">${k5Card(cx - 96 + u * 66, 236, 58, 64, BC[j][1])}${ad1T(cx - 67 + u * 66, 276, q + 1, { s: 24, c: BC[j][1] })}</g>`; }); s += '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (ok(C[st.k]) !== j) return { bad: C[st.k][4] ? 'ปริมาณสองอย่างเพิ่มเป็นจำนวนเท่าเดียวกัน — ใช้ไตรยางศ์ได้' : C[st.k][2] }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === 4) st.ready = true; },
      key: st => 'b' + ok(C[st.k]), solve(st) { st.k = 4; st.ready = true; },
      steps: [k5eO(fmt(last[2]), [fmt(last[2] + 10), fmt(Math.round(last[2] / 2)), fmt(last[2] * 2)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${last[1]} ${fmt(last[2])} ${last[3]}` }; },

  /* 594 จัดให้ตรงกัน */
  c5rAlign: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const y1 = rnd(3, 6), u = rnd(8, 25), x1 = y1 * u, y2 = rnd(7, 12), x2 = y2 * u, pg = pick([40, 60, 80]); return k5rAlign({ L: [`ซื้อสมุด ${y1} เล่ม (เล่มละ ${pg} หน้า) จ่ายเงิน ${x1} บาท`, `ถ้ามีเงิน ${x2} บาท จะซื้อสมุดได้กี่เล่ม`], uX: 'เงิน (บาท)', uY: 'สมุด (เล่ม)', x1, y1, x2, ans: y2, dec: pg, e: `${y1}/${x1} × ${x2}`, ew: [`${x1}/${y1} × ${x2}`, `${y1} × ${x2}`, `${x2}/${y1} × ${x1}`], aw: [String(y2 + 1), String(x2 / y1), String(y1 * x2)].filter(v => !v.includes('.')).concat([String(y2 * 2)]), why: `${y1}/${x1} × ${x2} = ${y2}` }); }
    if (lv === 1) { const x1 = rnd(2, 4), u = rnd(9, 16), y1 = x1 * u, x2 = rnd(5, 8), t = rnd(6, 9); return k5rAlign({ L: [`${nm}ปั่นจักรยาน ${x1} ชั่วโมง ได้ระยะทาง ${y1} กิโลเมตร`, `ออกเดินทางตอน ${t} โมงเช้า ถ้าปั่น ${x2} ชั่วโมง จะได้กี่กิโลเมตร`], uX: 'เวลา (ชม.)', uY: 'ระยะ (กม.)', x1, y1, x2, ans: u * x2, dec: t, e: `${y1}/${x1} × ${x2}`, ew: [`${x1}/${y1} × ${x2}`, `${y1} × ${x2}`, `${y1}/${x2} × ${x1}`], aw: [String(u * x2 + u), String(y1 * x2), String(y1 + x2)], why: `${y1}/${x1} × ${x2} = ${u * x2}` }); }
    const y1 = rnd(2, 5), u = rnd(10, 20), x1 = y1 * u, y2 = rnd(6, 12), x2 = y2 * u, pr = rnd(2, 5); return k5rAlign({ L: [`เครื่องพิมพ์พิมพ์ได้ ${x1} แผ่น ใน ${y1} นาที`, `กระดาษราคาแผ่นละ ${pr} บาท ถ้าพิมพ์ ${x2} แผ่น ใช้เวลากี่นาที`], uX: 'กระดาษ (แผ่น)', uY: 'เวลา (นาที)', x1, y1, x2, ans: y2, dec: pr, e: `${y1}/${x1} × ${x2}`, ew: [`${x1}/${y1} × ${x2}`, `${y1} × ${x2}`, `${pr} × ${x2}`], aw: [String(y2 + 2), String(y1 * x2), String(pr * x2)], why: `${y1}/${x1} × ${x2} = ${y2}` }); },

  /* 595 เทียบราคาสองร้าน / จัดคนขึ้นรถตู้ */
  c5rShop: (_i, _b, _m, r) => { const lv = r.lv || 0;
    if (lv === 2) { const c = rnd(8, 14), k = rnd(2, 4), rem = rnd(1, c - 1), N = c * k + rem, V = k + 1, sp = Math.min(128, 560 / V), vw = Math.min(112, sp - 10), vx = i => 300 + (i - (V - 1) / 2) * sp;
      return { ready: false, init(st) { st.v = 0; },
        ask: st => !st.ready ? `นักเรียน ${N} คน ไปทัศนศึกษา รถตู้ 1 คันนั่งได้ ${c} คน — แตะ “ขึ้นรถ” ทีละคัน จนครบทุกคน` : st.done ? `ต้องใช้รถตู้ ${V} คัน` : st.step === 0 ? 'ต้องใช้รถตู้อย่างน้อยกี่คัน' : 'รถคันสุดท้ายมีนักเรียนกี่คน',
        hint: st => !st.ready ? 'แตะปุ่ม ขึ้นรถ' : st.step === 0 ? `${N} ÷ ${c} = ${k} เศษ ${rem} — คนที่เหลือก็ต้องมีรถ จึงปัดขึ้นเป็น ${V}` : `เศษ ${rem} คน`,
        draw(st) { let s = k5Bg(); const J = k5J(st), left = Math.max(0, N - st.v * c);
          s += k5Card(24, 34, 552, 92, '#C9B4F2', '#FBF8FF') + ad1T(50, 60, `รอขึ้นรถ ${left} คน`, { s: 15, c: '#6A55D6', th: 1, a: 'start' }); for (let i = 0; i < left; i++) s += `<circle cx="${48 + (i % 26) * 20}" cy="${84 + Math.floor(i / 26) * 22}" r="8" fill="${['#F7A8C8', '#6FD0E0', '#F6C85F', '#8FD19E'][i % 4]}" stroke="#4A3F7A" stroke-width="1.4"/>`;
          for (let i = 0; i < V; i++) { const n = i < st.v ? Math.min(c, N - i * c) : 0, x = vx(i); s += `<g class="${J && i === st.v - 1 ? 'k5-fly' : ''}" style="--fx:-60px;--fy:0px"><rect x="${x - vw / 2}" y="168" width="${vw}" height="70" rx="16" fill="${i < st.v ? '#F6C85F' : '#F3EEFA'}" stroke="#B5850F" stroke-width="2.5"${i < st.v ? '' : ' stroke-dasharray="6 4"'}/><rect x="${x + vw / 2 - 34}" y="176" width="26" height="22" rx="4" fill="#DDF2F6"/><circle cx="${x - vw / 2 + 24}" cy="242" r="10" fill="#4A3F7A"/><circle cx="${x + vw / 2 - 24}" cy="242" r="10" fill="#4A3F7A"/>${ad1T(x - 12, 214, i < st.v ? `${n}/${c}` : '', { s: 17, c: '#6B3E12' })}</g>`; }
          if (!st.ready) s += bvlBtn('go', 200, 268, 200, 52, 'ขึ้นรถ 1 คัน', '#7B5CD6', 19); else s += qzTag(300, 290, st.step > 0 || st.done ? `${V} คัน (คันสุดท้าย ${rem} คน)` : '? คัน', { s: 17, ...QZ_GRN, w: 280, th: 1 });
          return s; },
        tap(id, st) { if (st.ready) return; st.v++; k5Mk(st); sfx.pop && sfx.pop(st.v + 3); if (st.v * c >= N) st.ready = true; },
        key: () => 'go', solve(st) { st.v = V; st.ready = true; },
        steps: [k5eO(String(V), [String(k), String(N - c), k5eT((N / c).toFixed(2))]), k5eO(String(rem), [String(c - rem), String(c), String(k)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${N} ÷ ${c} = ${k} เศษ ${rem} → ใช้รถ ${V} คัน` }; }
    let nA = rnd(2, 5), nB = rnd(3, 6); if (nA === nB) nB++; const uA = rnd(8, 20); let uB = uA + pick([-3, -2, -1, 1, 2, 3]); if (uB < 5) uB = uA + 2; const PA = nA * uA, PB = nB * uB, ch = uA < uB ? 'ร้าน ก' : 'ร้าน ข', N = rnd(6, 12), cost = N * Math.min(uA, uB), art = pick(['cookie', 'candle', 'cupcake', 'donut']), SH = [['ร้าน ก', nA, PA, uA, '#7B5CD6'], ['ร้าน ข', nB, PB, uB, '#2F9BB5']];
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `ร้าน ก ขาย ${nA} ห่อ ${PA} บาท · ร้าน ข ขาย ${nB} ห่อ ${PB} บาท — แตะร้านเพื่อดูราคาห่อละเท่าไร (${st.u.length}/2)` : st.done ? `${ch}ถูกกว่า · ซื้อ ${N} ห่อ จ่าย ${cost} บาท` : st.step === 0 ? 'ร้านใดขายถูกกว่า (ต่อห่อ)' : `ซื้อ ${N} ห่อจากร้านที่ถูกกว่า ต้องจ่ายกี่บาท`,
      hint: st => !st.ready ? 'แตะทั้งสองร้าน' : st.step === 0 ? `ร้าน ก ห่อละ ${uA} · ร้าน ข ห่อละ ${uB}` : `${N} × ${Math.min(uA, uB)}`,
      draw(st) { let s = k5Bg(); const J = k5J(st);
        SH.forEach(([n, k, P, u, c], j) => { const x = 30 + j * 280, on = st.u.includes(j); s += `<g${on || st.ready ? '' : ` data-t="s${j}" class="ad1-tap"`}><rect x="${x}" y="70" width="260" height="190" rx="14" fill="#FFFDF6" stroke="${c}" stroke-width="3"/>${range(0, 6).map(q => `<path d="M${x + q * 260 / 7} 40 h${260 / 7} l-6 34 h${-260 / 7 + 12}z" fill="${q % 2 ? '#fff' : c}" stroke="${c}" stroke-width="1.5"/>`).join('')}${ad1T(x + 130, 104, n, { s: 22, c, th: 1 })}`;
          for (let q = 0; q < k; q++) s += p1Art(art, x + 40 + (q % 3) * 60 + (k > 3 && q >= 3 ? 30 : 0), 172 + Math.floor(q / 3) * 50, 46);
          s += qzTag(x + 130, 242, `${k} ห่อ ${P} บาท`, { s: 16, f: '#fff', st: c, c, w: 170, th: 1 }) + (on ? `<g class="${J && st.u[st.u.length - 1] === j ? 'k5-in' : ''}">${qzTag(x + 130, 288, `ห่อละ ${u} บาท`, { s: 17, ...QZ_GRN, w: 170, th: 1 })}</g>` : '') + '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.u.includes(j)) return; st.u.push(j); k5Mk(st); sfx.pop && sfx.pop(4 + st.u.length); if (st.u.length === 2) st.ready = true; },
      key: st => 's' + [0, 1].find(j => !st.u.includes(j)), solve(st) { st.u = [0, 1]; st.ready = true; },
      steps: [k5eO(ch, [ch === 'ร้าน ก' ? 'ร้าน ข' : 'ร้าน ก', 'ราคาเท่ากัน']), k5eO(String(cost), [String(N * Math.max(uA, uB)), String(cost + N), String(Math.min(PA, PB) * N)])], dots: () => [], doneMsg: () => `ถูกต้อง! ร้าน ก ห่อละ ${uA} ร้าน ข ห่อละ ${uB} → ${ch}ถูกกว่า` }; },

  /* 596 เรียงการ์ดแสดงวิธีทำ */
  c5rShow: (_i, _b, _m, r) => { const lv = r.lv || 0;
    if (lv === 0) { const n = pick([4, 5, 8]), g = pick([60, 75, 80, 90, 120]), w = n * g, m = rnd(6, 15), T = g * m; return k5fShow({ dec: 1, L: [`ทำขนม ${n} ชิ้น ใช้แป้ง ${fmt(w)} กรัม`, `ถ้าทำ ${m} ชิ้น ต้องใช้แป้งกี่กิโลกรัม`], cards: [`${n} ชิ้น ใช้แป้ง ${fmt(w)} กรัม`, `1 ชิ้น ใช้แป้ง ${fmt(w)} ÷ ${n} = ${g} กรัม`, `${m} ชิ้น ใช้แป้ง ${g} × ${m} = ${fmt(T)} กรัม`, 'ตอบ ? กิโลกรัม'], ans: k5eT(T / 1000), aw: [fmt(T), k5eT(T / 100), k5eT(T / 10000)], why: `${fmt(T)} กรัม = ${k5eT(T / 1000)} กิโลกรัม` }); }
    if (lv === 1) { const h = rnd(2, 4), v = pick([80, 100, 120]), mi = pick([15, 30, 45]), D = h * v, ans = v * mi / 60; return k5fShow({ L: [`รถวิ่ง ${h} ชั่วโมง ได้ระยะทาง ${D} กิโลเมตร`, `ถ้าวิ่ง ${mi} นาที จะได้กี่กิโลเมตร`], cards: [`${h} ชั่วโมง = ${h * 60} นาที`, `${h * 60} นาที วิ่งได้ ${D} กิโลเมตร`, `1 นาที วิ่งได้ ${D}/${h * 60} กิโลเมตร`, `${mi} นาที วิ่งได้ ${D}/${h * 60} × ${mi}`, 'ตอบ ? กิโลเมตร'], ans: String(ans), aw: [String(D * mi), String(ans * 2), String(v)], why: `${D}/${h * 60} × ${mi} = ${ans}` }); }
    const L = rnd(3, 6), p = pick([3450, 3550, 3650, 3850, 4050]), up = p / 100, Lt = rnd(8, 15), T = up * Lt, P = up * L; return k5fShow({ dec: 1, L: [`น้ำมัน ${L} ลิตร ราคา ${k5eF(P * 100, 2)} บาท`, `ถ้าเติม ${Lt} ลิตร ต้องจ่ายกี่บาท`], cards: [`${L} ลิตร ราคา ${k5eF(P * 100, 2)} บาท`, `1 ลิตร ราคา ${k5eF(P * 100, 2)} ÷ ${L} = ${k5eF(p, 2)} บาท`, `${Lt} ลิตร ราคา ${k5eF(p, 2)} × ${Lt}`, 'ตอบ ? บาท'], ans: k5eF(Math.round(T * 100), 2), aw: [k5eF(Math.round(T * 100) + 100 * up, 2), k5eF(Math.round(P * Lt * 100), 2), k5eF(Math.round(T * 10), 2)], why: `${k5eF(p, 2)} × ${Lt} = ${k5eF(Math.round(T * 100), 2)}` }); }
});

/* ด่าน 591–596 */
[[591, 'c5rRel', 'เปลี่ยนไปพร้อมกัน'], [592, 'c5rThree', 'บันไดสามขั้น'], [593, 'c5rWhich', 'ใช้ไตรยางศ์ได้ไหม'], [594, 'c5rAlign', 'จัดให้ตรงกัน'], [595, 'c5rShop', 'เทียบราคา ปัดเศษ'], [596, 'c5rShow', 'เรียงวิธีทำไตรยางศ์']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P5C4.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
