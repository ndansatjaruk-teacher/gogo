/* =========================================================
   v383 (ผู้ใช้ขอ “จัดทำเกมเสริมของชายหาดแบ่งเท่ากัน ออกแบบเกมสนุก … ฟีลเกมเชาวน์ปัญญา … ป2 ของแต่ละด่าน”)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 6 การหาร (ด่าน 941–952) · ธีมชายหาด · Q.addPlay · คำนำหน้า bdv · ชนิดเกม c2v*
   941 c2vPack   แพ็กเปลือกหอยใส่ถุง ถุงละ k (แบ่งเป็นกลุ่ม) → ได้กี่ถุง → ประโยคการหาร
   942 c2vShare  แจกขนมให้เพื่อนทีละชิ้น ให้ทุกคนเท่ากัน (แบ่งให้) → คนละกี่ชิ้น
   943 c2vHop    กบกระโดดถอยหลังบนเส้นจำนวน ครั้งละ k จาก N ถึง 0 → กระโดดกี่ครั้ง
   944 c2vFamily ครอบครัวคูณหาร: แตะทุกประโยคที่ถูก (มีประโยคหลอกสลับตัวตั้งตัวหาร)
   945 c2vTable  แถบสูตรคูณเรืองแสง: แตะผลคูณที่เท่ากับตัวตั้ง → ผลหาร
   946 c2vEven   เปลือกหอยหารลงตัว: แตะทุกฝาที่หารลงตัว
   947 c2vScoop  ตักปลาใส่อ่างทีละ k ตัว หยุดเมื่อเหลือไม่พอ → ผลหารและเศษ
   948 c2vSame1  ตัวหารเท่ากัน: กองไหนได้ผลหารมากที่สุด (ไม่ต้องคิดทุกข้อ)
   949 c2vSame2  ตัวตั้งเท่ากัน: โต๊ะไหนได้คนละมากที่สุด (คนมาก ได้น้อย)
   950 c2vLock   แม่กุญแจหีบสมบัติ 3 ลูก: ตัวไม่ทราบค่าในประโยคการหาร
   951 c2vShop   ร้านค้าชายหาด: เลือกประโยค → คำตอบ (ด่านยาก 2 ขั้น)
   952 c2vBoat   เรือพาเพื่อนข้ามทะเล: โจทย์มีเศษ — ถามเศษ / ถามเต็มกี่ลำ / ต้องใช้อย่างน้อยกี่ลำ
   ตัวตั้งไม่เกิน 81 ตัวหารหนึ่งหลัก ผลหารหนึ่งหลัก · ใช้ตัวช่วย bh* bb* qz* bmx* · ไฟล์นี้อยู่หลัง p2dd.js
   ========================================================= */
const BDV_NM = ['ภูผา', 'น้ำฝน', 'ต้นข้าว', 'ใบเตย', 'มะปราง', 'ก้อนเมฆ'];
/* โจทย์หาร N ÷ k = q (ลงตัว) */
const bdvFact = (kLo, kHi, qLo, qHi) => { const k = rnd(kLo, kHi), q = rnd(qLo, qHi); return [k * q, k, q]; };
const bdvBag = (x, y, n, col = '#E8B877') => `<path d="M${x - 26} ${y - 30} Q${x - 34} ${y + 24} ${x} ${y + 26} Q${x + 34} ${y + 24} ${x + 26} ${y - 30}Z" fill="${col}" stroke="#A8783D" stroke-width="2.5"/><path d="M${x - 14} ${y - 30} q14 -12 28 0" fill="none" stroke="#A8783D" stroke-width="3"/>` + ad1T(x, y + 8, n, { s: 18, c: '#6B3E12' });

Object.assign(AD1_GEN, Object.fromEntries(['c2vPack', 'c2vShare', 'c2vHop', 'c2vFamily', 'c2vTable', 'c2vEven', 'c2vScoop', 'c2vSame1', 'c2vSame2', 'c2vLock', 'c2vShop', 'c2vBoat'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 941 แพ็กเปลือกหอยใส่ถุง ถุงละ k */
  c2vPack(_i, _b, _m, r) { const lv = r.lv || 0, [N, k, q] = lv === 0 ? bdvFact(2, 3, 2, 4) : lv === 1 ? bdvFact(3, 5, 3, 5) : bdvFact(4, 6, 3, 6);
    return { ready: false, init(st) { st.b = 0; },
      ask: st => !st.ready ? `มีเปลือกหอย ${N} ชิ้น แตะกองหอยเพื่อใส่ถุง ถุงละ ${k} ชิ้น (ได้ ${st.b} ถุง)` : st.done ? `${N} ÷ ${k} = ${q}` : st.step === 0 ? 'ได้ทั้งหมดกี่ถุง' : 'เขียนเป็นประโยคการหารได้อย่างไร',
      hint: st => !st.ready ? 'แตะกองหอยจนหมด' : st.step === 0 ? 'นับถุง' : `แบ่ง ${N} ออกเป็นกลุ่ม กลุ่มละ ${k} → ${N} ÷ ${k}`,
      draw(st) { const left = N - st.b * k; let s = bhSand() + qzTag(300, 26, `ถุงละ ${k} ชิ้น`, { s: 18, ...QZ_BLU, th: 1, w: 160 });
        s += `<g data-t="pile" class="ad1-tap"><ellipse cx="140" cy="250" rx="120" ry="50" fill="#EAD29C"/>${Array.from({ length: left }, (_, j) => p1Art('shell', 60 + (j % 7) * 27, 236 + Math.floor(j / 7) * 24 - (j % 2) * 6, 28)).join('')}${left ? '' : ad1T(140, 258, 'หมดแล้ว', { s: 16, c: '#9C6B3E', th: 1 })}</g>` + ad1T(140, 318, `เหลือ ${left} ชิ้น`, { s: 15, c: '#6B3E12', th: 1 });
        for (let j = 0; j < st.b; j++) s += `<g class="${j === st.b - 1 && !st.ready ? 'tx-pop' : ''}">${bdvBag(320 + (j % 4) * 70, 110 + Math.floor(j / 4) * 90, k)}</g>`;
        if (st.ready) s += qzTag(430, 300, st.done || st.step >= 1 ? `${N} ÷ ${k} = ${q}` : `${q} ถุง`, { s: 18, ...QZ_GRN, w: 200 });
        return s; },
      tap(t, st) { if (st.ready || t !== 'pile') return; st.b++; sfx.pop && sfx.pop(Math.min(7, st.b + 2)); if (st.b === q) st.ready = true; },
      key: () => 'pile', solve(st) { st.b = q; st.ready = true; },
      steps: [{ ans: q, opts: bqOpts(q, [k, q + 1, q - 1], 1, 20) }, { ans: `${N} ÷ ${k} = ${q}`, opts: shuffle([`${N} ÷ ${k} = ${q}`, `${N} − ${k} = ${q}`, `${k} ÷ ${N} = ${q}`]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${N} แบ่งเป็นกลุ่ม กลุ่มละ ${k} ได้ ${q} กลุ่ม → ${N} ÷ ${k} = ${q}` }; },

  /* 942 แจกขนมให้เพื่อนเท่ากัน */
  c2vShare(_i, _b, _m, r) { const lv = r.lv || 0, [N, n, q] = lv === 0 ? bdvFact(2, 3, 2, 3) : lv === 1 ? bdvFact(3, 4, 2, 4) : bdvFact(4, 5, 3, 4), SP = Math.min(132, 470 / Math.max(1, n - 1)), XS = j => 300 - (n - 1) * SP / 2 + j * SP, /* v399: เพื่อน 5 คนเดิมล้นขอบขวา */ it = pick(['cookie', 'donut', 'cupcake']);
    return { ready: false, init(st) { st.c = Array(n).fill(0); },
      ask: st => !st.ready ? `แจกขนม ${N} ชิ้นให้เพื่อน ${n} คนเท่า ๆ กัน — แตะเพื่อนทีละคนเพื่อให้ขนม 1 ชิ้น` : st.done ? `${N} ÷ ${n} = ${q}` : st.step === 0 ? 'ได้คนละกี่ชิ้น' : 'เขียนเป็นประโยคการหารได้อย่างไร',
      hint: st => !st.ready ? 'แจกวนให้ทุกคนคนละชิ้นก่อน แล้วค่อยวนรอบใหม่' : st.step === 0 ? 'นับขนมของเพื่อน 1 คน' : `แบ่ง ${N} ให้ ${n} คนเท่า ๆ กัน → ${N} ÷ ${n}`,
      draw(st) { const left = N - st.c.reduce((a, b) => a + b, 0); let s = bhSand() + `<rect x="150" y="50" width="300" height="70" rx="16" fill="#FFF6E6" stroke="#E8C48F" stroke-width="3"/>` + Array.from({ length: left }, (_, j) => p1Art(it, 300 - (Math.min(left, 10) - 1) * 13 + (j % 10) * 26, 100 - Math.floor(j / 10) * 18, 30)).join('') + ad1T(300, 140, `เหลือ ${left} ชิ้น`, { s: 15, c: '#6B3E12', th: 1 });
        st.c.forEach((c, j) => { const x = XS(j); s += `<g data-t="k${j}" class="ad1-tap"><rect x="${x - 60}" y="150" width="120" height="186" fill="#fff" opacity=".01"/>${p1Move('p1-bob', p1Art('kid' + [1, 4, 7, 10, 2][j], x, 316, 96), -j * .3)}<ellipse cx="${x}" cy="208" rx="44" ry="12" fill="#fff" stroke="#C9C3E3" stroke-width="2"/>${Array.from({ length: c }, (_, q2) => p1Art(it, x - 24 + (q2 % 3) * 24, 206 - Math.floor(q2 / 3) * 16, 26)).join('')}</g>` + bhTag(x + 46, 182, c, '#2F7BC0', 14); });
        if (st.ready && (st.step >= 1 || st.done)) s += qzTag(300, 26, `${N} ÷ ${n} = ${q}`, { s: 18, ...QZ_GRN, w: 200 }); return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1), mn = Math.min(...st.c); if (st.c[j] > mn) return { bad: 'เพื่อนคนนี้ได้มากกว่าคนอื่นแล้ว — แจกให้คนที่ยังได้น้อยกว่าก่อน' };
        st.c[j]++; sfx.pop && sfx.pop(3); if (st.c.every(c => c === q)) st.ready = true; },
      key: st => 'k' + st.c.indexOf(Math.min(...st.c)), solve(st) { st.c = Array(n).fill(q); st.ready = true; },
      steps: [{ ans: q, opts: bqOpts(q, [n, q + 1, q - 1], 1, 20) }, { ans: `${N} ÷ ${n} = ${q}`, opts: shuffle([`${N} ÷ ${n} = ${q}`, `${N} − ${n} = ${q}`, `${n} × ${N} = ${q}`]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! แบ่ง ${N} ให้ ${n} คนเท่า ๆ กัน ได้คนละ ${q} → ${N} ÷ ${n} = ${q}` }; },

  /* 943 กบกระโดดถอยหลังบนเส้นจำนวน */
  c2vHop(_i, _b, _m, r) { const lv = r.lv || 0, [N, k, q] = lv === 0 ? bdvFact(2, 3, 3, 5) : lv === 1 ? bdvFact(3, 4, 3, 5) : bdvFact(4, 5, 3, 5), X = v => 40 + v * (520 / N), M = Array.from({ length: q }, (_, j) => N - k * (j + 1));
    return { ready: false, init(st) { st.h = 0; },
      ask: st => !st.ready ? `กบอยู่ที่ ${N} กระโดดถอยหลังครั้งละ ${k} จนถึง 0 — แตะจุดที่กบจะลง (${st.h} ครั้ง)` : st.done ? `${N} ÷ ${k} = ${q}` : `กระโดดกี่ครั้งจึงถึง 0 → ${N} ÷ ${k} = ?`,
      hint: st => !st.ready ? `${st.h ? M[st.h - 1] : N} − ${k} = ${M[st.h]}` : `นับจำนวนครั้งที่กระโดด: ${[N, ...M].join(' → ')}`,
      draw(st) { const cur = st.h ? M[st.h - 1] : N; let s = `<rect width="600" height="340" fill="#8FD3F4"/><path d="M0 230 Q300 214 600 230 V340 H0Z" fill="#F6E3B4"/><path d="M30 210 H570" stroke="#2B2550" stroke-width="3"/>`;
        for (let v = 0; v <= N; v++) { const on = v === N || M.includes(v), x = X(v), done = v === N || M.indexOf(v) >= 0 && M.indexOf(v) < st.h, lab = N <= 30 || v % k === 0 || v === N;
          s += `<path d="M${x} 202 v16" stroke="#2B2550" stroke-width="${on ? 2.5 : 1.2}"/>` + (lab ? ad1T(x, 244, v, { s: N > 30 ? 12 : 14, c: done ? '#E5487A' : '#2B2550' }) : '');
          if (on && v !== N) s += `<g data-t="v${v}" class="ad1-tap"><circle cx="${x}" cy="210" r="${N > 30 ? 10 : 13}" fill="${done ? '#FFE08A' : '#fff'}" stroke="${done ? '#E5A92E' : '#9C97B6'}" stroke-width="2.5"/></g>`; }
        for (let v = 1; v < N; v++) if (!M.includes(v) && !(v === 0)) s += `<g data-t="v${v}" class="ad1-tap"><rect x="${X(v) - 6}" y="196" width="12" height="28" fill="#fff" opacity=".01"/></g>`;
        [N, ...M].slice(0, st.h + 1).forEach((v, j, A) => { if (!j) return; const a = X(A[j - 1]), b = X(v); s += `<path d="M${a} 200 Q${(a + b) / 2} 140 ${b} 200" fill="none" stroke="#E5487A" stroke-width="3"/>` + ad1T((a + b) / 2, 150, `−${k}`, { s: 13, c: '#E5487A' }); });
        s += `<g class="tx-pop">${p1Art('frog', X(cur), 198, 44)}</g>` + qzTag(300, 40, st.ready ? `${st.h} ครั้ง` : `ครั้งละ ${k}`, { s: 18, ...(st.ready ? QZ_GRN : QZ_BLU), th: 1, w: 140 }); return s; },
      tap(t, st) { if (st.ready) return; const v = +t.slice(1); if (v !== M[st.h]) return { bad: `ถอยหลัง ${k} จาก ${st.h ? M[st.h - 1] : N} จะลงที่ ${M[st.h]} ไม่ใช่ ${v}` }; st.h++; sfx.pop && sfx.pop(Math.min(7, st.h + 2)); if (st.h === q) st.ready = true; },
      key: st => 'v' + M[st.h], solve(st) { st.h = q; st.ready = true; },
      steps: [{ ans: q, opts: bqOpts(q, [k, q + 1, q - 1], 1, 20) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${[N, ...M].join(' → ')} กระโดด ${q} ครั้ง → ${N} ÷ ${k} = ${q}` }; },

  /* 944 ครอบครัวคูณหาร */
  c2vFamily(_i, _b, _m, r) { const lv = r.lv || 0; let a, b; do { a = rnd(2, 9); b = rnd(2, 9); } while (a === b);
    const P = a * b, good = [`${a} × ${b} = ${P}`, `${b} × ${a} = ${P}`, `${P} ÷ ${a} = ${b}`, `${P} ÷ ${b} = ${a}`], bad = shuffle([`${a} ÷ ${P} = ${b}`, `${P} ÷ ${a} = ${a}`, `${b} ÷ ${a} = ${P}`, `${P} × ${a} = ${b}`]).slice(0, lv === 2 ? 3 : 2);
    const cards = shuffle([...(lv === 0 ? good.slice(0, 1).concat(good.slice(2)) : good).map(t => ({ t, ok: 1 })), ...bad.map(t => ({ t }))]), NG = cards.filter(c => c.ok).length, CN = Math.ceil(cards.length / 2), CW = CN > 3 ? 146 : 200, XY = j => [300 - (CN - 1) * CW / 2 + (j % CN) * CW, j < CN ? 194 : 284], HW = CN > 3 ? 70 : 90;
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.win ? 'เจอครบทั้งครอบครัวแล้ว!' : `แตะทุกประโยคที่ถูกของครอบครัว ${a}, ${b}, ${P} (${st.on.length}/${NG})`,
      hint: () => `${P} เป็นผลคูณ: ${P} ÷ ${a} ได้ ${b} และ ${P} ÷ ${b} ได้ ${a} — ตัวตั้งของการหารต้องเป็น ${P}`,
      draw(st) { let s = bhSea(150) + `<path d="M300 22 L390 112 H210Z" fill="#F6E3B4" stroke="#C9A46A" stroke-width="3"/>` + bhTag(300, 30, P, '#E5487A', 24) + bhTag(226, 108, a, '#2F7BC0', 22) + bhTag(374, 108, b, '#1E9C70', 22);
        cards.forEach((c, j) => { const [x, y] = XY(j), on = st.on.includes(j);
          s += `<g data-t="c${j}" class="ad1-tap"><path d="M${x - HW} ${y + 26} Q${x - HW - 2} ${y - 30} ${x} ${y - 34} Q${x + HW + 2} ${y - 30} ${x + HW} ${y + 26} Z" fill="${on ? '#D9F2E7' : '#FFF0F4'}" stroke="${on ? '#1E9C70' : '#E5487A'}" stroke-width="3"/>${ad1T(x, y + 6, c.t, { s: CN > 3 ? 16 : 19, c: '#2B2550' })}${on ? ad1T(x, y + 24, '✓', { s: 16, c: '#1E9C70' }) : ''}</g>`; });
        return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.on.includes(j)) return; if (!cards[j].ok) return { bad: `${cards[j].t} ไม่เป็นจริง — ลองคิดดูว่าผลลัพธ์ถูกไหม` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === NG) st.win = true; },
      key: st => 'c' + cards.findIndex((c, j) => c.ok && !st.on.includes(j)), solve(st) { st.on = cards.map((c, j) => c.ok ? j : -1).filter(j => j >= 0); },
      steps: [], dots: () => [], doneMs: 1900, revealMsg: () => good.join(' · '), doneMsg: () => `ถูกต้อง! ${good.join(' · ')}` }; },

  /* 945 แถบสูตรคูณเรืองแสง */
  c2vTable(_i, _b, _m, r) { const lv = r.lv || 0, [N, k, q] = lv === 0 ? bdvFact(2, 5, 2, 9) : lv === 1 ? bdvFact(6, 7, 2, 9) : bdvFact(8, 9, 2, 9);
    return { ready: false, init() { },
      ask: st => !st.ready ? `${N} ÷ ${k} = ? — ท่องแม่ ${k} แล้วแตะผลคูณที่ได้ ${N}` : st.done ? `${N} ÷ ${k} = ${q}` : `${k} × ${q} = ${N} ดังนั้น ${N} ÷ ${k} เท่ากับเท่าใด`,
      hint: st => !st.ready ? `หา ${k} × ☐ = ${N}` : `${k} × ${q} = ${N}`,
      draw(st) { let s = bhSand() + bhSign(300, 40, 230, `${N} ÷ ${k} = ?`, { s: 26, f: '#fff', st: '#2F7BC0', c: '#1F5F94' });
        for (let i = 1; i <= 9; i++) { const x = 40 + ((i - 1) % 5) * 130 + (i > 5 ? 65 : 0), y = i <= 5 ? 140 : 236, on = st.ready && i === q;
          s += `<g data-t="t${i}" class="ad1-tap"><rect x="${x - 54}" y="${y - 38}" width="108" height="76" rx="14" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#C9C3E3'}" stroke-width="${on ? 4 : 2.5}"/>${ad1T(x, y - 8, `${k} × ${i}`, { s: 18, c: '#6E6290' })}${ad1T(x, y + 24, k * i, { s: 26, c: on ? '#C2185B' : '#2B2550' })}</g>`; }
        return s; },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1); if (i !== q) return { bad: `${k} × ${i} = ${k * i} ไม่ใช่ ${N}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 't' + q, solve(st) { st.ready = true; },
      steps: [{ ans: q, opts: bqOpts(q, [q + 1, q - 1, k], 1, 20) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${k} × ${q} = ${N} → ${N} ÷ ${k} = ${q}` }; },

  /* 946 เปลือกหอยหารลงตัว */
  c2vEven(_i, _b, _m, r) { const lv = r.lv || 0, k = lv === 0 ? pick([2, 5]) : lv === 1 ? pick([3, 4]) : pick([6, 7, 8]), C = [];
    const qs = shuffle([2, 3, 4, 5, 6, 7, 8, 9]); qs.slice(0, 3).forEach(q => C.push({ N: k * q, ok: 1 })); qs.slice(3, 6).forEach(q => C.push({ N: k * q + rnd(1, k - 1) }));
    const cards = shuffle(C), XY = j => [100 + (j % 3) * 200, j < 3 ? 170 : 272];
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.win ? 'เจอการหารที่ลงตัวครบแล้ว!' : `แตะทุกฝาที่หารด้วย ${k} ลงตัว (ไม่มีเศษ) (${st.on.length}/3)`,
      hint: () => `หารลงตัว คือ ตัวตั้งอยู่ในแม่ ${k}: ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => k * i).join(', ')}`,
      draw(st) { let s = bhSea(100) + bhSign(300, 50, 230, `หารด้วย ${k}`, { s: 24, f: '#fff', st: '#E5487A', c: '#C2185B' });
        cards.forEach((c, j) => { const [x, y] = XY(j), on = st.on.includes(j);
          s += `<g data-t="c${j}" class="ad1-tap"><path d="M${x - 84} ${y + 30} Q${x - 88} ${y - 32} ${x} ${y - 38} Q${x + 88} ${y - 32} ${x + 84} ${y + 30} Z" fill="${on ? '#D9F2E7' : '#FFF0F4'}" stroke="${on ? '#1E9C70' : '#E5487A'}" stroke-width="3"/>${ad1T(x, y + 8, `${c.N} ÷ ${k}`, { s: 26 })}${on ? ad1T(x, y + 30, `= ${c.N / k} ✓`, { s: 15, c: '#1E9C70' }) : ''}</g>`; });
        return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.on.includes(j)) return; const c = cards[j];
        if (!c.ok) return { bad: `${c.N} ÷ ${k} = ${Math.floor(c.N / k)} เศษ ${c.N % k} — หารไม่ลงตัว` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === 3) st.win = true; },
      key: st => 'c' + cards.findIndex((c, j) => c.ok && !st.on.includes(j)), solve(st) { st.on = cards.map((c, j) => c.ok ? j : -1).filter(j => j >= 0); },
      steps: [], dots: () => [], doneMs: 1800, revealMsg: () => cards.filter(c => c.ok).map(c => `${c.N} ÷ ${k} = ${c.N / k}`).join(' · '), doneMsg: () => `ถูกต้อง! ${cards.filter(c => c.ok).map(c => `${c.N} ÷ ${k} = ${c.N / k}`).join(' · ')}` }; },

  /* 947 ตักปลาใส่อ่างทีละ k ตัว */
  c2vScoop(_i, _b, _m, r) { const lv = r.lv || 0, k = lv === 0 ? rnd(2, 3) : lv === 1 ? rnd(3, 4) : rnd(4, 6), q = rnd(2, lv === 2 ? 5 : 4), rm = rnd(1, k - 1), N = k * q + rm;
    return { ready: false, init(st) { st.b = 0; },
      ask: st => !st.ready ? `ปลา ${N} ตัว ใส่อ่างละ ${k} ตัว — แตะ “ตัก” ทีละอ่าง ถ้าปลาไม่พอแล้วให้แตะ “หยุด”` : st.done ? `${N} ÷ ${k} = ${q} เศษ ${rm}` : st.step === 0 ? 'ได้ปลาเต็มกี่อ่าง (ผลหาร)' : 'เหลือปลากี่ตัว (เศษ)',
      hint: st => !st.ready ? `เหลือปลา ${N - st.b * k} ตัว ${N - st.b * k >= k ? `พอตักอีก ${k} ตัว` : `ไม่พอ ${k} ตัวแล้ว`}` : st.step === 0 ? 'นับอ่างที่เต็ม' : `${N} − ${k * q} = ${rm}`,
      draw(st) { const left = N - st.b * k; let s = bhSand() + `<ellipse cx="140" cy="230" rx="124" ry="70" fill="#8FD3F4" stroke="#2F7BC0" stroke-width="3"/>` + Array.from({ length: left }, (_, j) => p1Art('fish', 70 + (j % 5) * 34, 216 + Math.floor(j / 5) * 26 - (j % 2) * 8, 30, { flip: j % 2 })).join('') + ad1T(140, 324, `เหลือ ${left} ตัว`, { s: 15, c: '#1F5F94', th: 1 });
        for (let j = 0; j < st.b; j++) { const x = 320 + (j % 3) * 86, y = 90 + Math.floor(j / 3) * 80; s += `<g class="${j === st.b - 1 && !st.ready ? 'tx-pop' : ''}"><path d="M${x - 36} ${y - 20} H${x + 36} L${x + 28} ${y + 22} H${x - 28}Z" fill="#BFE3F7" stroke="#2F7BC0" stroke-width="2.5"/>${ad1T(x, y + 8, k, { s: 20, c: '#1F5F94' })}</g>`; }
        if (!st.ready) { s += `<g data-t="go" class="ad1-tap"><rect x="300" y="262" width="120" height="58" rx="16" fill="#2F7BC0"/>${ad1T(360, 298, `ตัก ${k}`, { s: 20, c: '#fff', th: 1 })}</g><g data-t="stop" class="ad1-tap"><rect x="440" y="262" width="120" height="58" rx="16" fill="#E5487A"/>${ad1T(500, 298, 'หยุด', { s: 20, c: '#fff', th: 1 })}</g>`; }
        else s += qzTag(450, 290, st.done ? `${N} ÷ ${k} = ${q} เศษ ${rm}` : `เต็ม ${q} อ่าง`, { s: 17, ...QZ_GRN, w: 250 }); return s; },
      tap(t, st) { if (st.ready) return; const left = N - st.b * k;
        if (t === 'go') { if (left < k) return { bad: `เหลือปลา ${left} ตัว ไม่พอ ${k} ตัว — ปลาที่เหลือคือเศษ ให้แตะ “หยุด”` }; st.b++; sfx.pop && sfx.pop(Math.min(7, st.b + 2)); return; }
        if (t === 'stop') { if (left >= k) return { bad: `ยังเหลือปลา ${left} ตัว พอตักได้อีก ${k} ตัว` }; st.ready = true; } },
      key: st => N - st.b * k >= k ? 'go' : 'stop', solve(st) { st.b = q; st.ready = true; },
      steps: [{ ans: q, opts: bqOpts(q, [q + 1, q - 1, rm], 0, 20) }, { ans: rm, opts: bqOpts(rm, [rm + 1, k, Math.max(0, rm - 1)], 0, 20) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${N} ÷ ${k} = ${q} เศษ ${rm} (เศษน้อยกว่าตัวหารเสมอ)` }; },

  /* 948 ตัวหารเท่ากัน: กองไหนได้ผลหารมากที่สุด */
  c2vSame1(_i, _b, _m, r) { const lv = r.lv || 0, k = rnd(3, 9), Q = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), V = Q.map(q => k * q), big = lv === 1 ? Q.indexOf(Math.min(...Q)) : Q.indexOf(Math.max(...Q)), ord = [0, 1, 2].sort((x, y) => Q[y] - Q[x]);
    return { ready: false, init(st) { st.rank = []; },
      ask: st => !st.ready ? (lv === 2 ? `เรียงจากผลหารมากที่สุดไปน้อยที่สุด (แตะ ${st.rank.length + 1}/3) — ไม่ต้องคิดทุกข้อ` : `ข้อไหนได้ผลหาร${lv === 1 ? 'น้อย' : 'มาก'}ที่สุด (แตะ) — ไม่ต้องคิดทุกข้อ`) : st.done ? 'ถูกต้อง!' : `${V[ord[0]]} ÷ ${k} เท่ากับเท่าใด`,
      hint: st => !st.ready ? `ตัวหารเท่ากัน (${k}) → ตัวตั้งมาก ผลหารก็มาก` : `${k} × ? = ${V[ord[0]]}`,
      draw(st) { let s = bhSea(120) + bhSign(300, 44, 220, `หารด้วย ${k} ทุกกอง`, { s: 20, f: '#fff', st: '#2F7BC0', c: '#1F5F94', th: 1 });
        V.forEach((v, j) => { const x = 110 + j * 190, on = lv === 2 ? st.rank.indexOf(j) : st.ready && j === big ? 0 : -1;
          s += `<g data-t="p${j}" class="ad1-tap"><ellipse cx="${x}" cy="246" rx="82" ry="48" fill="${on >= 0 ? '#FFE08A' : '#EAD29C'}" stroke="${on >= 0 ? '#E5A92E' : '#C9A46A'}" stroke-width="3"/>${Array.from({ length: Math.min(12, Math.round(v / 6)) }, (_, q) => p1Art('shell', x - 52 + (q % 6) * 21, 244 + Math.floor(q / 6) * 18, 24)).join('')}</g>` + bhSign(x, 172, 150, `${v} ÷ ${k}`, { s: 24, f: '#FFFDF6', st: '#C98A4B' });
          if (on >= 0) s += bhTag(x + 70, 150, lv === 2 ? on + 1 : '✓', '#E5487A', 15);
          if (st.done) s += ad1T(x, 318, `= ${Q[j]}`, { s: 18, c: '#1E9C70' }); });
        return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1);
        if (lv === 2) { if (st.rank.includes(j)) return; const want = ord[st.rank.length]; if (j !== want) return { bad: `${V[j]} น้อยกว่า ${V[want]} — ตัวหารเท่ากัน ตัวตั้งมากกว่าได้ผลหารมากกว่า` }; st.rank.push(j); sfx.pop && sfx.pop(st.rank.length + 2); if (st.rank.length === 3) st.ready = true; return; }
        if (j !== big) return { bad: `ตัวหารเท่ากัน — ดูตัวตั้ง: ตัวตั้ง${lv === 1 ? 'น้อย' : 'มาก'}ที่สุดได้ผลหาร${lv === 1 ? 'น้อย' : 'มาก'}ที่สุด` }; st.ready = true; },
      key: st => 'p' + (lv === 2 ? ord[st.rank.length] : big), solve(st) { st.rank = ord.slice(); st.ready = true; },
      steps: [{ ans: Q[ord[0]], opts: bqOpts(Q[ord[0]], [Q[ord[0]] + 1, Q[ord[0]] - 1, k], 1, 20) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${V.map((v, j) => `${v} ÷ ${k} = ${Q[j]}`).join(' · ')}` }; },

  /* 949 ตัวตั้งเท่ากัน: โต๊ะไหนได้คนละมากที่สุด */
  c2vSame2(_i, _b, _m, r) { const lv = r.lv || 0, N = pick([12, 24, 36, 18, 30]), D = shuffle([2, 3, 4, 6].filter(d => N % d === 0)).slice(0, 3).sort(() => Math.random() - .5), it = pick(['pizza', 'cookie', 'donut']);
    const Q = D.map(d => N / d), most = Q.indexOf(Math.max(...Q)), least = Q.indexOf(Math.min(...Q)), want = lv === 1 ? least : most;
    return { ready: false, init() { },
      ask: st => !st.ready ? `ทุกโต๊ะมีขนม ${N} ชิ้นแบ่งให้คนในโต๊ะเท่า ๆ กัน โต๊ะไหนได้คนละ${lv === 1 ? 'น้อย' : 'มาก'}ที่สุด (แตะโต๊ะ)` : st.done ? `${N} ÷ ${D[want]} = ${Q[want]}` : `โต๊ะนี้ได้คนละกี่ชิ้น (${N} ÷ ${D[want]})`,
      hint: st => !st.ready ? 'ขนมเท่ากัน — คนยิ่งมาก ได้คนละยิ่งน้อย' : `${D[want]} × ? = ${N}`,
      draw(st) { let s = bhSand() + bhSign(300, 36, 260, `ขนมโต๊ะละ ${N} ชิ้น`, { s: 20, f: '#fff', st: '#E5487A', c: '#C2185B', th: 1 });
        D.forEach((d, j) => { const x = 110 + j * 190, on = st.ready && j === want;
          s += `<g data-t="t${j}" class="ad1-tap"><rect x="${x - 84}" y="70" width="168" height="250" rx="16" fill="${on ? '#FFF4C7' : '#fff'}" opacity="${on ? 1 : .01}"/><ellipse cx="${x}" cy="196" rx="70" ry="30" fill="#E8B877" stroke="#A8783D" stroke-width="3"/>${p1Art(it, x, 196, 40)}${Array.from({ length: d }, (_, q) => p1Art('kid' + ((q * 3 + j) % 12), x - (d - 1) * Math.min(20, 75 / d) + q * Math.min(40, 150 / d), 300, d > 4 ? 46 : 58)).join('')}</g>` + bhTag(x + 66, 110, d, '#2F7BC0', 15) + ad1T(x + 66, 140, 'คน', { s: 13, c: '#1F5F94', th: 1 });
          if (st.done) s += qzTag(x, 96, `คนละ ${Q[j]}`, { s: 15, ...QZ_GRN, th: 1, w: 100 }); });
        return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (j !== want) return { bad: `โต๊ะนี้มี ${D[j]} คน — ${lv === 1 ? 'คนยิ่งมาก ได้คนละยิ่งน้อย' : 'คนยิ่งน้อย ได้คนละยิ่งมาก'}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 't' + want, solve(st) { st.ready = true; },
      steps: [{ ans: Q[want], opts: bqOpts(Q[want], [Q[want] + 1, D[want], Q[want] - 1], 1, 40) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${D.map((d, j) => `${N} ÷ ${d} = ${Q[j]}`).join(' · ')}` }; },

  /* 950 แม่กุญแจหีบสมบัติ (ตัวไม่ทราบค่าในการหาร) */
  c2vLock(_i, _b, _m, r) { const lv = r.lv || 0, L = [];
    for (let j = 0; j < 3; j++) { const [N, k, q] = bdvFact(2, lv === 0 ? 5 : 9, 2, 9), pos = lv === 0 ? 2 : lv === 1 ? [2, 1, 0][j] : pick([0, 1, 0]);
      L.push({ N, k, q, pos, ans: [N, k, q][pos], s: pos === 0 ? `☐ ÷ ${k} = ${q}` : pos === 1 ? `${N} ÷ ☐ = ${q}` : `${N} ÷ ${k} = ☐` }); }
    return { ready: true, init() { },
      ask: st => st.done ? 'เปิดหีบสมบัติได้แล้ว!' : `แม่กุญแจลูกที่ ${st.step + 1}: ${L[st.step].s} — ☐ คือเท่าใด`,
      hint: st => { const o = L[Math.min(st.step, 2)]; return o.pos === 0 ? `☐ ÷ ${o.k} = ${o.q} → ☐ = ${o.k} × ${o.q}` : o.pos === 1 ? `${o.N} ÷ ☐ = ${o.q} → ☐ × ${o.q} = ${o.N}` : `${o.k} × ? = ${o.N}`; },
      draw(st) { let s = bhSand() + `<rect x="200" y="244" width="200" height="86" rx="14" fill="#C98A4B" stroke="#8A5A34" stroke-width="4"/><rect x="286" y="256" width="28" height="28" rx="5" fill="#FFD54F" stroke="#C99A2E" stroke-width="2.5"/><path d="M200 ${st.done ? 222 : 244} Q300 ${st.done ? 190 : 210} 400 ${st.done ? 222 : 244}" fill="#E8B877" stroke="#8A5A34" stroke-width="4"/>` + (st.done ? `<g class="tx-pop">${p1Art('star', 300, 244, 40)}${p1Art('medal', 254, 246, 30)}${p1Art('coin', 346, 246, 30)}</g>` : '');
        L.forEach((o, j) => { const x = 110 + j * 190, y = 84, open = st.step > j || st.done, cur = st.step === j && !st.done;
          s += `<path d="M${x - 18} ${y - 6} V${y - 30} Q${x} ${y - 52} ${x + 18} ${y - 30} V${y - (open ? 44 : 6)}" fill="none" stroke="#7C74A6" stroke-width="6"/><rect x="${x - 40}" y="${y - 8}" width="80" height="60" rx="10" fill="${open ? '#A8E6C1' : '#FFD54F'}" stroke="${cur ? '#E5487A' : '#C99A2E'}" stroke-width="${cur ? 4 : 2.5}"/>${ad1T(x, y + 30, open ? `☐ = ${o.ans}` : '?', { s: 18, th: 1 })}` + ad1T(x, y + 82, o.s, { s: 17, c: cur ? '#C2185B' : '#2B2550' }); });
        s += p1Move('p1-bob', p1Art('crab', 520, 320, 60), -.3); return s; },
      steps: L.map(o => ({ ans: o.ans, opts: bqOpts(o.ans, [o.ans + 1, o.ans - 1, o.pos === 0 ? o.k + o.q : o.N - o.k > 0 ? Math.min(81, o.k + o.q) : o.k], 1, 81) })), dots: () => [],
      doneMsg: () => `ถูกต้อง! ${L.map(o => o.s.replace('☐', o.ans)).join(' · ')}` }; },

  /* 951 ร้านค้าชายหาด (หารลงตัว) */
  c2vShop(_i, _b, _m, r) { const lv = r.lv || 0, [n1] = shuffle(BDV_NM), [N, k, q] = bdvFact(2, 9, 2, 9), it = pick([['ส้ม', 'ผล', 'orange', 'ถุง'], ['ขนม', 'ชิ้น', 'cookie', 'กล่อง'], ['ปลา', 'ตัว', 'fish', 'ถัง']]), x = rnd(5, 20), mode = lv === 0 ? 'group' : lv === 1 ? 'share' : 'two';
    const story = mode === 'group' ? `${n1}มี${it[0]} ${N} ${it[1]} ใส่${it[3]}ละ ${k} ${it[1]} ได้กี่${it[3]}` : mode === 'share' ? `${n1}มี${it[0]} ${N} ${it[1]} แบ่งให้เพื่อน ${k} คนเท่า ๆ กัน ได้คนละกี่${it[1]}` : `${n1}มี${it[0]} ${N - x > 0 ? N : N} ${it[1]} ได้มาอีก ${x} ${it[1]} แล้วแบ่งให้เพื่อน ${k} คนเท่า ๆ กัน`;
    const T = mode === 'two' ? N + x : N; let k2 = k; if (mode === 'two') { /* ให้ผลรวมหารลงตัว */ }
    const tot = mode === 'two' ? Math.ceil((N + x) / k) * k : N, xx = mode === 'two' ? tot - N : x, Q = tot / k;
    const story2 = mode === 'two' ? `${n1}มี${it[0]} ${N} ${it[1]} ได้มาอีก ${xx} ${it[1]} แล้วแบ่งให้เพื่อน ${k} คนเท่า ๆ กัน ได้คนละกี่${it[1]}` : story;
    const sR = mode === 'two' ? `(${N} + ${xx}) ÷ ${k}` : `${N} ÷ ${k}`;
    return { ready: true, init() { },
      ask: st => st.done ? `ตอบ ${Q} ${mode === 'group' ? it[3] : it[1]}` : st.step === 0 ? (mode === 'two' ? `ตอนนี้${n1}มี${it[0]}ทั้งหมดกี่${it[1]}` : 'ประโยคไหนใช้หาคำตอบ') : mode === 'two' ? `แบ่งให้ ${k} คน ได้คนละกี่${it[1]}` : `ได้กี่${mode === 'group' ? it[3] : it[1]}`,
      hint: st => st.step === 0 ? (mode === 'two' ? `${N} + ${xx}` : mode === 'group' ? `แบ่งเป็นกลุ่ม กลุ่มละ ${k} → หาร` : `แบ่งให้ ${k} คนเท่า ๆ กัน → หาร`) : `${k} × ? = ${tot}`,
      draw(st) { let s = bhSand() + `<rect x="16" y="54" width="568" height="62" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(300, 92, story2, { s: story2.length > 58 ? 15 : 17, th: 1 });
        s += `<rect x="40" y="136" width="300" height="170" rx="12" fill="#FFF6E6" stroke="#E8C48F" stroke-width="3"/>`;
        for (let j = 0; j < Math.min(tot, 30); j++) s += p1Art(it[2], 64 + (j % 10) * 27, 176 + Math.floor(j / 10) * 40, 30);
        s += p1Move('p1-bob', p1Art('kid' + (N % 12), 470, 300, 110), -.3);
        if (st.step >= 1 || st.done) s += qzTag(470, 150, mode === 'two' ? `${N} + ${xx} = ${tot}` : sR + (st.done ? ` = ${Q}` : ''), { s: 17, ...QZ_GRN, w: 200 });
        if (st.done && mode === 'two') s += qzTag(470, 186, `${tot} ÷ ${k} = ${Q}`, { s: 17, ...QZ_GRN, w: 200 }); return s; },
      steps: mode === 'two' ? [{ ans: tot, opts: bhOpts(tot, [N - xx > 0 ? N - xx : tot + 1, tot + 10, tot - 1]) }, { ans: Q, opts: bqOpts(Q, [Q + 1, Q - 1, k], 1, 40) }]
        : [{ ans: sR, opts: bmxSents([sR, `${N} × ${k}`, `${N} − ${k}`], [`${N} + ${k}`]), wide: true }, { ans: Q, opts: bqOpts(Q, [Q + 1, Q - 1, k], 1, 40) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${mode === 'two' ? `${N} + ${xx} = ${tot} → ${tot} ÷ ${k} = ${Q}` : `${N} ÷ ${k} = ${Q}`}` }; },

  /* 952 เรือพาเพื่อนข้ามทะเล (โจทย์มีเศษ) */
  c2vBoat(_i, _b, _m, r) { const lv = r.lv || 0, k = rnd(3, 6), q = rnd(2, 4), rm = rnd(1, k - 1), N = k * q + rm, A = lv === 0 ? rm : lv === 1 ? q : q + 1;
    const Qs = lv === 0 ? `นักเรียน ${N} คน นั่งเรือลำละ ${k} คนให้เต็มลำ จะเหลือนักเรียนที่ยังไม่ได้ขึ้นเรือกี่คน` : lv === 1 ? `นักเรียน ${N} คน นั่งเรือลำละ ${k} คน จะได้เรือที่นั่งเต็มลำกี่ลำ` : `นักเรียน ${N} คน เรือนั่งได้ลำละ ${k} คน ต้องใช้เรืออย่างน้อยกี่ลำ จึงพาทุกคนข้ามไปได้`;
    return { ready: true, init() { },
      ask: st => st.done ? `ตอบ ${A} ${lv === 0 ? 'คน' : 'ลำ'}` : st.step === 0 ? `${N} ÷ ${k} = ? เศษ ?` : lv === 0 ? 'เหลือกี่คน' : lv === 1 ? 'ได้เรือเต็มลำกี่ลำ' : 'ต้องใช้เรืออย่างน้อยกี่ลำ',
      hint: st => st.step === 0 ? `${k} × ${q} = ${k * q} ใกล้ ${N} ที่สุดโดยไม่เกิน → เศษ ${N} − ${k * q}` : lv === 2 ? `เต็ม ${q} ลำ ยังเหลือ ${rm} คน ต้องใช้อีก 1 ลำ → ${q} + 1` : lv === 1 ? 'เรือเต็มลำ = ผลหาร' : 'คนที่เหลือ = เศษ',
      draw(st) { const sh = st.step >= 1 || st.done; let s = bhSea(230) + `<rect x="16" y="10" width="568" height="64" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(300, 48, Qs, { s: Qs.length > 62 ? 14 : 16, th: 1 });
        const nb = sh ? (lv === 2 && st.done ? q + 1 : q) : 0;
        for (let j = 0; j < Math.max(nb, 0); j++) { const x = 70 + j * 104, extra = j === q; s += `<g class="tx-pop">${p1Art('boat', x, 190, 80, { tint: extra ? ['coral', 'mint'] : null })}${Array.from({ length: extra ? rm : k }, (_, z) => `<circle cx="${x - 24 + z * 10}" cy="140" r="5" fill="${['#FFB3C1', '#9AD0F5', '#FFE08A', '#A8E6C1'][z % 4]}" stroke="#7C74A6"/>`).join('')}</g>`; }
        const onShore = sh ? (lv === 2 && st.done ? 0 : rm) : N; s += Array.from({ length: onShore }, (_, z) => p1Art('kid' + (z % 12), 50 + (z % 13) * 42, 334 - Math.floor(z / 13) * 40, 38)).join('');
        if (sh) s += qzTag(470, 110, `${N} ÷ ${k} = ${q} เศษ ${rm}`, { s: 17, ...QZ_GRN, w: 230 }); return s; },
      steps: [{ ans: `${q} เศษ ${rm}`, opts: shuffle([`${q} เศษ ${rm}`, `${q + 1} เศษ ${rm}`, `${q} เศษ ${rm + k}`, `${rm} เศษ ${q}`].filter((v, i, a) => a.indexOf(v) === i)).slice(0, 4), wide: true }, { ans: A, opts: bqOpts(A, [q, q + 1, rm, k], 0, 20) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${N} ÷ ${k} = ${q} เศษ ${rm}${lv === 2 ? ` → ใช้เรือ ${q} + 1 = ${q + 1} ลำ` : lv === 1 ? ` → เรือเต็ม ${q} ลำ` : ` → เหลือ ${rm} คน`}` }; }
});

[[941, 'c2vPack', 'แพ็กเปลือกหอยใส่ถุง'], [942, 'c2vShare', 'แจกขนมให้เพื่อนเท่ากัน'], [943, 'c2vHop', 'กบกระโดดถอยหลัง'], [944, 'c2vFamily', 'ครอบครัวคูณหาร'], [945, 'c2vTable', 'แถบสูตรคูณเรืองแสง'], [946, 'c2vEven', 'เปลือกหอยหารลงตัว'],
  [947, 'c2vScoop', 'ตักปลาใส่อ่าง'], [948, 'c2vSame1', 'กองไหนได้ผลหารมากสุด'], [949, 'c2vSame2', 'โต๊ะไหนได้คนละมากสุด'], [950, 'c2vLock', 'แม่กุญแจหีบสมบัติ'], [951, 'c2vShop', 'ร้านค้าชายหาด'], [952, 'c2vBoat', 'เรือพาเพื่อนข้ามทะเล']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C6.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
