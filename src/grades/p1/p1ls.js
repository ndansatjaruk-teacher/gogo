/* =========================================================
   v369 (ผู้ใช้ขอ “จัดทำเกมเสริมของเมืองลบร้อย ออกแบบเกมสนุก เล่นเสริมความเข้าใจ”): แบบฝึกหัดเสริม ป.1 บทที่ 13 การลบจำนวนที่ตัวตั้งไม่เกิน 100 (ด่าน 311–319)
   โครง Q.addPlay (p1ax.js) + ภาพ ART ของเกมหลัก · ใช้ตัวช่วยวาดของ p1bq.js (bqOpts bqCard bqLine bqArc bqVert bqRods bqCubes …) · ชื่อบนสุดใช้คำนำหน้า ls
   311 c13Cookie  ร้านคุกกี้: กล่องละ 10 + บนจาน แตะคุกกี้บนจานให้ลูกค้า (กล่องเท่าเดิม) → เหลือกี่ชิ้น · c13Hop กบกระโดดถอยหลังบนเส้นจำนวน
   312 c13Flower  ร้านดอกไม้ช่อละ 10: ช่อที่เหลือ → ดอกเดี่ยวที่เหลือ → ทั้งหมด · c13Chart ตารางร้อย: ลบสิบ = ขึ้นแถว ลบหน่วย = ไปซ้าย
   313 c13Open    นมแพ็คละ 10: นมเดี่ยวไม่พอ → แตะแกะแพ็ค (กระจาย) → แตะให้ลูกค้า → เหลือกี่กล่อง · c13Ten ถอยให้ถึงสิบก่อน → ถอยอีกกี่ก้าว → ผลลบ
   314 c13Break   บล็อก: แตะแท่งสิบกระจายเป็น 10 หน่วย → ลบหน่วย → ลบสิบ · c13Chart2 ตารางร้อยที่ถอยเลยต้นแถว (กระจาย)
   315 c13Align   ตั้งหลักให้ตรง (ตั้งลบ) · c13Robot หุ่นยนต์ลบหลัก ลบหลักหน่วยก่อน แล้วหลักสิบ
   316 c13Borrow  ตั้งลบมีการกระจาย: ขีดฆ่าหลักสิบ → หลักหน่วย → หลักสิบ · c13Fix ตรวจการบ้าน: ถูก / ลบกลับข้าง / ลืมลดหลักสิบ
   317 c13Family  บ้านครอบครัวจำนวน: จากประโยคบวกเขียนประโยคลบ 2 ประโยค · c13Check ตรวจผลลบด้วยการบวก
   318 c13Box     แถบส่วนย่อย–ส่วนรวม หาตัวไม่ทราบค่า (ไม่มีทด/กระจาย) · c13Machine เครื่องบวก/ลบ เดินย้อนหาตัวที่ใส่
   319 c13Box2 c13Machine2  แบบเดียวกัน มีการทดหรือการกระจาย
   ตัวเลขไม่เกิน 100 · ไฟล์นี้อยู่หลัง p1bq.js ก่อน app/lessons.js
   ========================================================= */
const lsCookie = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E9B35E" stroke="#B07A2E" stroke-width="1.6"/><circle cx="${x - r * .35}" cy="${y - r * .2}" r="${r * .17}" fill="#6B4423"/><circle cx="${x + r * .3}" cy="${y - r * .35}" r="${r * .15}" fill="#6B4423"/><circle cx="${x + r * .1}" cy="${y + r * .4}" r="${r * .15}" fill="#6B4423"/>`;
const lsBox = (x, y) => { let s = `<rect x="${x}" y="${y}" width="78" height="44" rx="7" fill="#F7D9E6" stroke="#C9739A" stroke-width="2"/>`; for (let i = 0; i < 10; i++) s += lsCookie(x + 11 + (i % 5) * 14, y + 13 + Math.floor(i / 5) * 18, 6); return s; };
const lsMilk = (x, y, k = 'sky') => `<rect x="${x - 7}" y="${y - 9}" width="14" height="20" rx="2" ${txF(k)}/><path d="M${x - 7} ${y - 9} l7 -6 l7 6" fill="#fff" stroke="${PAL[k][3]}" stroke-width="1.2"/>`;
const lsPack = (x, y) => { let s = `<rect x="${x}" y="${y}" width="88" height="54" rx="10" fill="#E8F3FF" fill-opacity=".9" stroke="#8FB7DE" stroke-width="2"/>`; for (let i = 0; i < 10; i++) s += lsMilk(x + 12 + (i % 5) * 16, y + 18 + Math.floor(i / 5) * 24); return s; };
const lsBunch = (x, y) => { let s = `<path d="M${x + 24} ${y + 40} L${x + 30} ${y + 78} L${x + 36} ${y + 40}" fill="#7CC36C" stroke="#3C8D3A" stroke-width="1.4"/>`;
  [[30, 14], [18, 20], [42, 20], [10, 32], [24, 30], [36, 30], [50, 32], [18, 42], [30, 44], [42, 42]].forEach(([dx, dy], i) => { s += `<circle cx="${x + dx}" cy="${y + dy}" r="7" fill="${['#F48FB1', '#FFD54F', '#CE93D8', '#FF8A65'][i % 4]}" stroke="#fff" stroke-width="1.2"/>`; });
  return s + `<rect x="${x + 22}" y="${y + 56}" width="16" height="8" rx="3" fill="#E5505E"/>`; };
const lsFlower = (x, y, c = '#F48FB1') => `<path d="M${x} ${y} v40" stroke="#3C8D3A" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="8" fill="${c}" stroke="#fff" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="3" fill="#FFD54F"/>`;
const lsX = (x, y, r = 9) => `<path d="M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}" stroke="#E5505E" stroke-width="3" stroke-linecap="round"/>`;
/* ตาราง 1–100 (ใช้ทั้ง c13Chart และ c13Chart2) */
function lsChart(st, a, R, S, M, N, wrap) { const C = 28, X0 = 16, Y0 = 24, cx = n => X0 + ((n - 1) % 10) * C + C / 2, cy = n => Y0 + Math.floor((n - 1) / 10) * C + C / 2;
  let s = `<rect width="600" height="340" fill="#F2F6FF"/><rect x="${X0 - 6}" y="${Y0 - 6}" width="${10 * C + 12}" height="${10 * C + 12}" rx="10" fill="#FFF6DC" stroke="#D9B26A" stroke-width="2"/>`;
  const trail = [a, ...range(1, st.step >= 1 ? R : 0).map(k => a - k * 10), ...range(1, st.step >= 2 ? S : 0).map(k => M - k)];
  for (let n = 1; n <= 100; n++) { const x = X0 + ((n - 1) % 10) * C, y = Y0 + Math.floor((n - 1) / 10) * C, on = trail.includes(n), end = st.done && n === N;
    s += `<g data-t="n${n}" class="ad1-tap"><rect x="${x + 1}" y="${y + 1}" width="${C - 2}" height="${C - 2}" rx="4" fill="${end ? '#FFE08A' : on ? '#E4F0FF' : '#fff'}" stroke="${on ? '#2F7BD0' : '#EFE6CF'}" stroke-width="${on ? 1.8 : 1}"/>${ad1T(x + C / 2, y + C / 2 + 5, n, { s: 12, c: on ? '#1F5F94' : '#6B6390' })}</g>`; }
  if (st.step >= 1) s += `<path pointer-events="none" d="M${cx(a) + 9} ${cy(a)} V${cy(M)}" stroke="#2F7BD0" stroke-width="3" stroke-dasharray="5 4"/><path pointer-events="none" d="M${cx(a) + 3} ${cy(M) + 7} l6 -7 l6 7" fill="none" stroke="#2F7BD0" stroke-width="3"/>`;
  if (st.step >= 2) { if (wrap) { const L0 = M - (M - 1) % 10; s += `<path pointer-events="none" d="M${cx(M)} ${cy(M) + 9} H${cx(L0) - 10}" stroke="#F08A24" stroke-width="3" stroke-dasharray="5 4"/><path pointer-events="none" d="M${cx(L0) - 10} ${cy(L0) + 9} C${X0 - 14} ${cy(L0) + 9}, ${X0 - 14} ${cy(L0 - 1) + 9}, ${X0} ${cy(L0 - 1) + 9} M${X0 + 10 * C} ${cy(L0 - 1) + 9} H${cx(N)}" fill="none" stroke="#F08A24" stroke-width="3" stroke-dasharray="5 4"/>`; }
    else s += `<path pointer-events="none" d="M${cx(M)} ${cy(M) + 9} H${cx(N)}" stroke="#F08A24" stroke-width="3" stroke-dasharray="5 4"/>`; }
  s += `<circle cx="${cx(a)}" cy="${cy(a)}" r="12" fill="none" stroke="#E5505E" stroke-width="3"/>`;
  if (st.done) s += `<g class="tx-pop" pointer-events="none">${p1Art('star', cx(N), cy(N) + 12, 30)}</g>`;
  return s; }
/* ตั้งหลัก 3 แบบ (ตั้งลบ) */
function lsLay(cx, kind, B, s1) { const C = [cx - 44, cx, cx + 44], put = (n, row, shift) => { const d = String(n).split(''), y0 = 120 + row * 44; return d.map((c, i) => ad1T(C[3 - d.length + i - shift], y0, c, { s: 30 })).join(''); };
  return C.slice(1).map((c, i) => `<rect x="${c - 19}" y="84" width="38" height="100" rx="8" fill="${i ? '#FFF1C9' : '#E8F3FF'}" opacity=".7"/>`).join('') + ad1T(C[1], 78, 'สิบ', { s: 12, c: '#6A55D6', th: 1 }) + ad1T(C[2], 78, 'หน่วย', { s: 12, c: '#6A55D6', th: 1 })
    + put(B, 0, kind === 'bigLeft' ? 1 : 0) + put(s1, 1, kind === 'smallTens' ? 1 : 0) + ad1T(cx - 74, 164, '−', { s: 30, c: '#2F7BD0' }) + `<path d="M${cx - 80} 178 H${cx + 66}" stroke="#2B2550" stroke-width="2.6"/>`; }
/* โจทย์หาตัวไม่ทราบค่า: f = 'add1' ☐ + b = c · 'add2' a + ☐ = c · 'sub1' ☐ − b = c · 'sub2' a − ☐ = c · rg = มีทด/กระจาย */
function lsUnk(rg) { const f = pick(['add1', 'add2', 'sub1', 'sub2']); let x, k, t = 0;
  do { x = rnd(12, 79); k = rnd(rg ? 6 : 2, rg ? 39 : 29); t++; } while (t < 300 && (x + k > 99 || x === k || ((x % 10 + k % 10 >= 10) !== !!rg)));
  /* x, k คือส่วนย่อย · ส่วนรวม w = x + k */
  const w = x + k;
  if (f === 'add1') return { f, sent: `☐ + ${k} = ${w}`, ans: x, expr: `${w} − ${k}`, bad: [`${w} + ${k}`, `${k} − ${w}`], whole: w, parts: [null, k] };
  if (f === 'add2') return { f, sent: `${x} + ☐ = ${w}`, ans: k, expr: `${w} − ${x}`, bad: [`${w} + ${x}`, `${x} − ${w}`], whole: w, parts: [x, null] };
  if (f === 'sub1') return { f, sent: `☐ − ${k} = ${x}`, ans: w, expr: `${x} + ${k}`, bad: [`${x} − ${k}`, `${k} − ${x}`], whole: null, parts: [x, k] };
  return { f, sent: `${w} − ☐ = ${x}`, ans: k, expr: `${w} − ${x}`, bad: [`${w} + ${x}`, `${x} − ${w}`], whole: w, parts: [x, null] }; }

Object.assign(AD1_GEN, Object.fromEntries(['c13Cookie', 'c13Hop', 'c13Flower', 'c13Chart', 'c13Open', 'c13Ten', 'c13Break', 'c13Chart2', 'c13Align', 'c13Robot', 'c13Borrow', 'c13Fix', 'c13Family', 'c13Check', 'c13Box', 'c13Machine', 'c13Box2', 'c13Machine2'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 311 ร้านคุกกี้: กล่องเท่าเดิม แตะคุกกี้บนจานให้ลูกค้า */
  c13Cookie(_i, _b, _m, r) { const lv = r.lv || 0, t = rnd(2, lv ? 8 : 5), u = rnd(lv ? 4 : 3, 9), b = rnd(1, Math.min(u, lv ? u : 4)), a = t * 10 + u, N = a - b, PX = k => 52 + (k % 5) * 44, PY = k => 236 + Math.floor(k / 5) * 40;
    return { ready: false, init(st) { st.g = []; st.last = -1; },
      ask: st => !st.ready ? `มีคุกกี้ ${a} ชิ้น ลูกค้าขอซื้อ ${b} ชิ้น — แตะคุกกี้บนจานใส่ถุงให้ลูกค้า (${st.g.length}/${b})` : `${a} − ${b} — เหลือคุกกี้ทั้งหมดกี่ชิ้น`,
      hint: st => !st.ready ? 'แตะคุกกี้บนจานทีละชิ้น (กล่องละ 10 ยังไม่ต้องแกะ)' : st.wrong >= 2 ? `วิธีคิดทีละขั้น: กล่อง ${t} กล่อง = ${t * 10} (เท่าเดิม) → บนจาน ${u} − ${b} = ${u - b} → ${t * 10} กับ ${u - b} = ${N}` : 'กล่องยังอยู่ครบ นับคุกกี้ที่เหลือบนจานรวมกับกล่อง',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF6F0"/><rect x="14" y="44" width="352" height="${t > 4 ? 124 : 70}" rx="10" fill="#E9D2B4" stroke="#B98A52" stroke-width="2"/>` + ad1T(190, 34, 'กล่องละ 10 ชิ้น', { s: 14, c: '#6A55D6', th: 1 });
        for (let i = 0; i < t; i++) s += `<g data-t="x${i}" class="ad1-tap">${lsBox(22 + (i % 4) * 86, 56 + Math.floor(i / 4) * 54)}</g>`;
        s += `<ellipse cx="140" cy="262" rx="132" ry="58" fill="#fff" stroke="#DCD6EA" stroke-width="3"/>` + ad1T(140, 324, 'จานคุกกี้', { s: 13, c: '#A8783D', th: 1 });
        for (let k = 0; k < u; k++) if (!st.g.includes(k)) s += `<g data-t="c${k}" class="ad1-tap">${lsCookie(PX(k), PY(k), 15)}</g>`;
        s += p1Move('p1-bob', p1Art('girl', 520, 236, 96), -.4) + `<path d="M424 252 h72 l-8 70 h-56 z" fill="#F6E2C2" stroke="#A8783D" stroke-width="2"/>` + ad1T(460, 342 - 8, 'ถุงของลูกค้า', { s: 12, c: '#A8783D', th: 1 });
        st.g.forEach((k, j) => { const x = 444 + (j % 3) * 16, y = 300 - Math.floor(j / 3) * 16, c = lsCookie(x, y, 8); s += k === st.last ? `<g class="sx-in" style="--fx:${PX(k) - x}px;--fy:${PY(k) - y}px">${c}</g>` : c; });
        s += bqCard(380, 14, 206, 112) + ad1T(483, 44, `มี ${a} ชิ้น`, { s: 20, th: 1 }) + ad1T(483, 72, `${t} กล่อง กับ ${u} ชิ้น`, { s: 15, c: '#5E5883', th: 1 }) + ad1T(483, 104, `ขาย ${b} ชิ้น`, { s: 16, c: '#C2412F', th: 1 });
        if (!st.ready && st.help) s += bqGlow(14, 200, 254, 118);
        if (st.done) s += bqDone(190, 196, 170, `${a} − ${b} = ${N}`); st.last = -1; return s; },
      tap(id, st) { if (st.ready) return; if (id[0] === 'x') return 'คุกกี้บนจานพอแล้ว ไม่ต้องแกะกล่อง'; const k = +id.slice(1); if (st.g.includes(k)) return; st.g.push(k); st.last = k; sfx.pop && sfx.pop(st.g.length + 2); if (st.g.length === b) { st.ready = true; st.note = `ให้ลูกค้าครบ ${b} ชิ้นแล้ว บนจานเหลือ ${u - b} ชิ้น`; } },
      solve(st) { st.g = range(0, b - 1); }, key: st => 'c' + range(0, u - 1).find(k => !st.g.includes(k)),
      steps: [{ ans: N, opts: bqOpts(N, [a + b <= 100 ? a + b : N + 2, N - 10 >= 0 ? N - 10 : N + 1, N + 10]) }], dots: () => [], doneMsg: () => `ถูกต้อง! กล่องเท่าเดิม บนจาน ${u} − ${b} = ${u - b} → ${a} − ${b} = ${N}` }; },

  /* 311 กบกระโดดถอยหลัง */
  c13Hop(_i, _b, _m, r) { const lv = r.lv || 0, T0 = 10 * rnd(lv ? 2 : 1, 8), u = rnd(lv ? 2 : 3, 9), b = rnd(1, Math.min(u, lv ? u : 4)), a = T0 + u, N = a - b, X = v => 50 + (v - T0) * 50, Y = 236;
    return { ready: true, init() { },
      ask: st => st.done ? 'ถึงแล้ว!' : `${a} − ${b}: กบอยู่ที่ ${a} กระโดดถอยหลัง ${b} ช่อง หยุดที่เลขอะไร (แตะบนเส้นหรือเลือกคำตอบ)`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: เริ่มที่ ${a} นับถอยหลัง ${range(1, b).map(k => a - k).join(', ')} → หยุดที่ ${N}` : `เริ่มที่ ${a} แล้วนับถอยหลัง ${b} ช่อง (อย่านับ ${a} ด้วย)`,
      draw(st) { let s = `<rect width="600" height="340" fill="#E6F6F4"/><path d="M0 290 q150 -24 300 0 t300 0 V340 H0 z" fill="#9ED9D0"/>` + bqCard(110, 12, 380, 46) + ad1T(300, 42, `เริ่มที่ ${a} กระโดดถอยหลัง ${b} ช่อง`, { s: 18, th: 1 });
        s += `<rect x="20" y="${Y - 30}" width="560" height="84" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + bqLine(T0, T0 + 10, X, Y, { hot: st.done ? N : null });
        if (st.help || st.done) for (let k = 0; k < b; k++) s += bqArc(X(a - k), X(a - k - 1), Y - 14, st.wrong >= 2 || st.done ? '−1' : '', st.done ? '#2FBF8C' : '#2F7BD0', !st.done, 26);
        s += p1Move('p1-bob', p1Art('frog', X(st.done ? N : a), Y - (st.help || st.done ? 64 : 14), 60), -.3);
        if (!st.done) s += `<circle cx="${X(a)}" cy="${Y}" r="7" fill="#2F7BD0" stroke="#fff" stroke-width="2"/>`;
        if (st.done) s += bqDone(300, 102, 190, `${a} − ${b} = ${N}`); return s; },
      tap(id, st) { if (st.done) return; return { pick: +id.slice(1) }; }, key: () => `n${N}`,
      steps: [{ ans: N, opts: bqOpts(N, [a + b <= T0 + 10 ? a + b : N + 2, N - 1 >= T0 ? N - 1 : N + 1, N + 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} นับถอยหลัง ${b} ได้ ${N}` }; },

  /* 312 ร้านดอกไม้ช่อละ 10 */
  c13Flower(_i, _b, _m, r) { const lv = r.lv || 0, p = rnd(3, lv ? 8 : 6), rr = rnd(1, p - 1), q = rnd(2, 9), s2 = rnd(1, lv ? q : Math.min(q, 4)), a = p * 10 + q, b = rr * 10 + s2, N = a - b, T = (p - rr) * 10, U = q - s2;
    return { ready: true, init(st) { st.last = -1; }, onStep(st) { st.last = st.step; },
      ask: st => st.done ? 'ครบแล้ว!' : st.step === 0 ? `ร้านมีดอกไม้ ${a} ดอก ลูกค้าซื้อ ${b} ดอก (${rr} ช่อ กับ ${s2} ดอก) — ช่อละ 10 ที่เหลือคิดเป็นกี่ดอก` : st.step === 1 ? `ดอกไม้เดี่ยวมี ${q} ดอก ขายไป ${s2} ดอก เหลือกี่ดอก` : `${T} กับ ${U} — ${a} − ${b} เหลือดอกไม้ทั้งหมดกี่ดอก`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: มี ${p} ช่อ ขายไป ${rr} ช่อ เหลือ ${p - rr} ช่อ = ${T} ดอก` : 'นับช่อที่ยังไม่ถูกขาย แล้วนับทีละ 10') : st.step === 1 ? `${q} − ${s2}` : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: สิบเหลือ ${T} หน่วยเหลือ ${U} → ${T} + ${U} = ${N}` : `สิบเหลือ ${T} หน่วยเหลือ ${U}`),
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF5FA"/><rect x="12" y="44" width="330" height="190" rx="14" ${txL('mint')}/>` + ad1T(177, 34, 'ช่อละ 10 ดอก', { s: 14, c: '#6A55D6', th: 1 });
        for (let i = 0; i < p; i++) { const sold = i >= p - rr, x = 22 + (i % 4) * 80, y = 54 + Math.floor(i / 4) * 88; s += `<g opacity="${sold && st.step >= 1 ? .22 : 1}">${lsBunch(x, y)}</g>` + (sold && st.step >= 1 ? lsX(x + 30, y + 30, 14) : '') + (sold && !st.done && st.step === 0 && st.help ? bqGlow(x - 4, y - 4, 68, 84) : ''); }
        s += `<rect x="12" y="246" width="330" height="86" rx="14" fill="#FFF1C9" stroke="#E0B45C" stroke-width="2"/>` + ad1T(24, 264, 'ดอกเดี่ยว', { s: 13, c: '#A8783D', th: 1, a: 'start' });
        for (let j = 0; j < q; j++) { const sold = j >= q - s2, x = 40 + j * 32; s += `<g opacity="${sold && st.step >= 2 ? .22 : 1}">${lsFlower(x, 278, ['#F48FB1', '#CE93D8', '#FF8A65'][j % 3])}</g>` + (sold && st.step >= 2 ? lsX(x, 292, 10) : ''); }
        s += bqCard(356, 14, 230, 120) + ad1T(471, 44, `มี ${a} ดอก`, { s: 20, th: 1 }) + ad1T(471, 72, `${p} ช่อ กับ ${q} ดอก`, { s: 15, c: '#5E5883', th: 1 }) + ad1T(471, 104, `ขาย ${rr} ช่อ กับ ${s2} ดอก`, { s: 15, c: '#C2412F', th: 1 });
        if (st.step >= 1) s += txBadge(420, 170, `${T}`, '#8E7CF0'); if (st.step >= 2) s += txBadge(520, 170, `${U}`, '#F2AE2E');
        s += p1Move('p1-bob', p1Art('girl', 470, 338, 110), -.4);
        if (st.done) s += bqDone(470, 220, 190, `${a} − ${b} = ${N}`); st.last = -1; return s; },
      steps: [{ ans: T, opts: bqOpts(T, [p - rr, T + 10, rr * 10 !== T ? rr * 10 : T - 10]) }, { ans: U, opts: bqOpts(U, [q + s2 <= 9 ? q + s2 : U + 2, U + 1, s2 !== U ? s2 : U + 3], 0, 9) }, { ans: N, opts: bqOpts(N, [a + b <= 100 ? a + b : N + 2, N + 10, N - 10 >= 0 ? N - 10 : N + 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! สิบเหลือ ${T} หน่วยเหลือ ${U} → ${a} − ${b} = ${N}` }; },

  /* 312 ตารางร้อย: ลบสิบ = ขึ้นแถว ลบหน่วย = ไปซ้าย */
  c13Chart(_i, _b, _m, r) { const lv = r.lv || 0, t = rnd(3, lv ? 9 : 7), u = rnd(3, 9), S = rnd(1, Math.min(u - 1, lv ? 8 : 4)), R = rnd(1, Math.min(t - 1, lv ? 4 : 3)), a = t * 10 + u, b = R * 10 + S, M = a - R * 10, N = M - S;
    return { ready: true, init() { },
      ask: st => st.done ? 'เจอสมบัติแล้ว!' : st.step === 0 ? `เริ่มที่ ${a} ลบ ${b} — ลบ ${R * 10} ก่อน: ขึ้นไป ${R} แถว แตะช่องที่หยุด` : `แล้วลบ ${S}: ถอยไปทางซ้าย ${S} ช่อง แตะช่องที่หยุด`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ขึ้น 1 แถว = ลบ 10 → ${range(1, R).map(k => a - k * 10).join(' → ')}` : 'ขึ้น 1 แถว = ลบ 10 หลักหน่วยเท่าเดิม') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: จาก ${M} ไปทางซ้ายทีละช่อง ${range(1, S).map(k => M - k).join(', ')}` : `ไปทางซ้าย 1 ช่อง = ลบ 1`),
      draw(st) { let s = lsChart(st, a, R, S, M, N, false) + bqCard(318, 16, 270, 190) + ad1T(453, 44, 'ตามหาสมบัติ', { s: 17, c: '#6A55D6', th: 1 }) + ad1T(453, 76, `${a} − ${b}`, { s: 26 }) + ad1T(453, 104, `${b} = ${R * 10} + ${S}`, { s: 16, c: '#5E5883' });
        const row = (y, t2, on, cur) => `<rect x="332" y="${y - 20}" width="242" height="32" rx="10" fill="${on ? '#E4F0FF' : cur ? '#FFF1C9' : '#F5F2FB'}"/>` + ad1T(453, y + 2, t2, { s: 15, c: on ? '#1F5F94' : '#2B2550', th: 1 });
        s += row(140, `① −${R * 10}: ขึ้น ${R} แถว${st.step >= 1 ? ` → ${M}` : ''}`, st.step >= 1, st.step === 0) + row(180, `② −${S}: ไปซ้าย ${S} ช่อง${st.done ? ` → ${N}` : ''}`, st.done, st.step === 1);
        s += p1Move('p1-bob', p1Art('chick', 470, 320, 80), -.3); if (st.done) s += bqDone(453, 250, 190, `${a} − ${b} = ${N}`); return s; },
      tap(id, st) { if (st.done) return; return { pick: +id.slice(1) }; }, key: st => `n${st.step ? N : M}`,
      steps: [{ ans: M, opts: bqOpts(M, [a - R, M - 1, M + 10 <= 100 ? M + 10 : M + 1]) }, { ans: N, opts: bqOpts(N, [N - 10 >= 1 ? N - 10 : N + 2, N + 1, M + S <= 100 && M + S !== N ? M + S : N - 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} − ${R * 10} = ${M} แล้ว − ${S} = ${N}` }; },

  /* 313 นมแพ็คละ 10: นมเดี่ยวไม่พอ → แกะแพ็ค (กระจาย) */
  c13Open(_i, _b, _m, r) { const lv = r.lv || 0, t = rnd(2, lv ? 7 : 5), u = rnd(0, lv ? 6 : 4), b = rnd(u + 1, 9), a = t * 10 + u, N = a - b, LX = k => 380 + (k % 7) * 28, LY = k => 228 + Math.floor(k / 7) * 34;
    return { ready: false, init(st) { st.open = -1; st.g = []; st.last = -1; },
      ask: st => st.ready ? `${a} − ${b} — เหลือนมทั้งหมดกี่กล่อง` : st.open < 0 ? `ลูกค้าขอนม ${b} กล่อง แต่นมเดี่ยวมีแค่ ${u} กล่อง — แตะแพ็คเพื่อแกะ 1 แพ็ค` : `แกะแล้ว นมเดี่ยวมี ${u + 10} กล่อง — แตะนมให้ลูกค้า ${b} กล่อง (${st.g.length}/${b})`,
      hint: st => !st.ready ? (st.open < 0 ? `นมเดี่ยว ${u} กล่อง ไม่พอ ${b} กล่อง ต้องแกะแพ็ค (กระจาย 1 สิบ เป็น 10 หน่วย)` : 'แตะนมเดี่ยวบนโต๊ะทีละกล่อง') : st.wrong >= 2 ? `วิธีคิดทีละขั้น: แพ็คเหลือ ${t - 1} แพ็ค = ${(t - 1) * 10} → นมเดี่ยว ${u + 10} − ${b} = ${u + 10 - b} → ${(t - 1) * 10} กับ ${u + 10 - b} = ${N}` : 'แพ็คลดลง 1 แพ็ค เพราะแกะไปแล้ว',
      draw(st) { let s = p1Sky({ ground: 214 }) + `<rect x="14" y="40" width="350" height="${t > 4 ? 146 : 82}" rx="12" fill="#DCEBFA" stroke="#8FB7DE" stroke-width="2"/>` + ad1T(189, 32, 'แพ็คละ 10 กล่อง', { s: 14, c: '#6A55D6', th: 1 });
        for (let i = 0; i < t; i++) { const x = 22 + (i % 4) * 86, y = 52 + Math.floor(i / 4) * 66; s += i === st.open ? `<rect x="${x}" y="${y}" width="88" height="54" rx="10" fill="none" stroke="#8FB7DE" stroke-width="2" stroke-dasharray="6 4"/>` + ad1T(x + 44, y + 32, 'แกะแล้ว', { s: 13, c: '#1F5F94', th: 1 }) : `<g data-t="p${i}" class="ad1-tap">${lsPack(x, y)}</g>`;
          if (st.open < 0 && st.help && i === 0) s += bqGlow(x - 4, y - 4, 96, 62); }
        s += `<rect x="360" y="206" width="228" height="${LY(Math.max(0, u + 9)) - 206 + 30}" rx="12" fill="#C99A62" stroke="#8A5F30" stroke-width="2"/>` + ad1T(474, 198, 'นมเดี่ยวบนโต๊ะ', { s: 13, c: '#8A5F30', th: 1 });
        const L = st.open >= 0 ? u + 10 : u; for (let k = 0; k < L; k++) if (!st.g.includes(k)) { const m = lsMilk(LX(k), LY(k), k >= u ? 'mint' : 'sky'); s += `<g data-t="l${k}" class="ad1-tap">${st.last === 'open' && k >= u ? `<g class="sx-in" style="--fx:${22 + (st.open % 4) * 86 - LX(k)}px;--fy:${52 + Math.floor(st.open / 4) * 66 - LY(k)}px">${m}</g>` : m}</g>`; }
        s += p1Move('p1-bob', p1Art('girl', 120, 330, 100), -.4) + `<path d="M188 262 h70 l-8 64 h-54 z" fill="#F6E2C2" stroke="#A8783D" stroke-width="2"/>` + ad1T(223, 254, `ให้ลูกค้า ${st.g.length}`, { s: 13, c: '#A8783D', th: 1 });
        st.g.forEach((k, j) => s += lsMilk(206 + (j % 3) * 16, 312 - Math.floor(j / 3) * 18, k >= u ? 'mint' : 'sky'));
        s += bqCard(378, 40, 208, 104) + ad1T(482, 70, `มี ${a} กล่อง`, { s: 19, th: 1 }) + ad1T(482, 98, `${t} แพ็ค กับ ${u} กล่อง`, { s: 14, c: '#5E5883', th: 1 }) + ad1T(482, 128, `ลูกค้าขอ ${b} กล่อง`, { s: 15, c: '#C2412F', th: 1 });
        if (st.done) s += bqDone(474, 166, 200, `${a} − ${b} = ${N}`); st.last = -1; return s; },
      tap(id, st) { if (st.ready) return; if (id[0] === 'p') { if (st.open >= 0) return 'แกะแพ็คเดียวก็พอแล้ว'; st.open = +id.slice(1); st.last = 'open'; sfx.pop && sfx.pop(4); st.note = `แกะ 1 แพ็ค ได้นมเดี่ยวเพิ่ม 10 กล่อง รวม ${u + 10} กล่อง`; return; }
        if (st.open < 0) return { bad: `นมเดี่ยวมีแค่ ${u} กล่อง ไม่พอให้ ${b} กล่อง — แตะแพ็คเพื่อแกะก่อน` }; const k = +id.slice(1); if (st.g.includes(k)) return; st.g.push(k); sfx.pop && sfx.pop(st.g.length + 2); if (st.g.length === b) { st.ready = true; st.note = `ให้ครบ ${b} กล่องแล้ว`; } },
      solve(st) { st.open = 0; st.g = range(0, b - 1); }, key: st => st.open < 0 ? 'p0' : 'l' + range(0, u + 9).find(k => !st.g.includes(k)),
      steps: [{ ans: N, opts: bqOpts(N, [N + 10 <= 100 ? N + 10 : N - 1, t * 10 + (b - u) !== N ? t * 10 + (b - u) : N + 2, N - 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! แกะ 1 แพ็ค (กระจาย) → ${a} − ${b} = ${N}` }; },

  /* 313 ถอยให้ถึงสิบก่อน */
  c13Ten(_i, _b, _m, r) { const lv = r.lv || 0, t = rnd(2, 9), u = rnd(1, lv ? 5 : 3), b = rnd(u + 1, 9), a = t * 10 + u, T0 = t * 10, k2 = b - u, N = a - b, V0 = T0 - 10, X = v => 44 + (v - V0) * 25.6, Y = 250;
    return { ready: true, init() { },
      ask: st => st.done ? 'ถึงแล้ว!' : st.step === 0 ? `${a} − ${b}: ถอยให้ถึง ${T0} ก่อน ต้องถอยกี่ก้าว` : st.step === 1 ? `ถอยไปแล้ว ${u} ก้าว จากทั้งหมด ${b} ก้าว ต้องถอยอีกกี่ก้าว` : `${T0} − ${k2} = ? ดังนั้น ${a} − ${b} เท่ากับเท่าไร`,
      hint: st => st.step === 0 ? `นับถอยจาก ${a} ไป ${T0}: ${range(1, u).map(k => a - k).join(', ')}` : st.step === 1 ? `${b} ก้าว ใช้ไป ${u} ก้าว → ${b} − ${u}` : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${a} → ${T0} (−${u}) → ${T0} − ${k2} = ${N}` : `ถึง ${T0} แล้วนับถอยหลังอีก ${k2}`),
      draw(st) { let s = `<rect width="600" height="340" fill="#E6F6F4"/>` + bqCard(150, 12, 300, 48) + ad1T(300, 45, `${a} − ${b} = ?`, { s: 26 }) + `<rect x="16" y="${Y - 34}" width="568" height="86" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>`;
        let line = `<path d="M${X(V0) - 14} ${Y} H${X(V0 + 20) + 14}" stroke="#5E5883" stroke-width="3"/>`;
        for (let v = V0; v <= V0 + 20; v++) { const x = X(v), big = v % 10 === 0; line += `<path d="M${x} ${Y - (big ? 12 : 7)} V${Y + (big ? 12 : 7)}" stroke="#5E5883" stroke-width="${big ? 3 : 1.8}"/>` + ad1T(x, Y + 30, v, { s: big ? 14 : 12, c: v === T0 ? '#E5505E' : big ? '#2B2550' : '#6B6390' }); }
        s += line + `<rect x="${X(T0) - 16}" y="${Y + 14}" width="32" height="24" rx="8" fill="none" stroke="#E5505E" stroke-width="2"/>`;
        if (st.step >= 1) s += bqArc(X(a), X(T0), Y - 14, `−${u}`, '#2F7BD0', false, 40); else if (st.help) s += bqArc(X(a), X(T0), Y - 14, '', '#2F7BD0', true, 40);
        if (st.step >= 2) s += bqArc(X(T0), X(N), Y - 14, `−${k2}`, '#2FBF8C', false, 40);
        const at = st.step === 0 ? a : st.done ? N : T0; s += p1Move('p1-bob', p1Art('frog', X(at), Y - 72, 56), -.3) + `<circle cx="${X(a)}" cy="${Y}" r="6" fill="#2F7BD0" stroke="#fff" stroke-width="2"/>`;
        s += bqCard(462, 74, 122, 92) + ad1T(523, 100, `${b} ก้าว`, { s: 16, c: '#5E5883', th: 1 }) + ad1T(523, 130, st.step >= 2 ? `${u} + ${k2}` : st.step === 1 ? `${u} + ?` : '? + ?', { s: 22, c: st.step >= 2 ? '#1E9C70' : '#2B2550' }) + ad1T(523, 154, 'ถึงสิบ + ที่เหลือ', { s: 12, c: '#5E5883', th: 1 });
        if (st.done) s += bqDone(300, 106, 230, `${a} − ${b} = ${N}`); return s; },
      steps: [{ ans: u, opts: bqOpts(u, [b, 10 - u !== u ? 10 - u : u + 2, u + 1], 1, 9) }, { ans: k2, opts: bqOpts(k2, [b !== k2 ? b : k2 + 2, k2 + 1, u !== k2 ? u : k2 - 1], 1, 9) }, { ans: N, opts: bqOpts(N, [N + 10 <= 100 ? N + 10 : N - 2, N + 1, T0 - b + 10 !== N ? N - 1 : N + 2]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} − ${u} = ${T0} แล้ว − ${k2} = ${N}` }; },

  /* 314 บล็อก: แตะแท่งสิบกระจายเป็น 10 หน่วย */
  c13Break(_i, _b, _m, r) { const lv = r.lv || 0, t1 = rnd(3, lv ? 9 : 6), u1 = rnd(0, 7), u2 = rnd(u1 + 1, 9), t2 = rnd(1, t1 - 2), a = t1 * 10 + u1, b = t2 * 10 + u2, N = a - b, U = u1 + 10 - u2, T = t1 - 1 - t2;
    return { ready: false, init(st) { st.br = -1; st.fresh = 0; }, onStep(st) { st.fresh = 0; },
      ask: st => !st.ready ? `${a} − ${b}: หน่วยมี ${u1} ลบ ${u2} ไม่พอ — แตะแท่งสิบ 1 แท่ง กระจายเป็น 10 หน่วย` : st.done ? 'ลบเสร็จแล้ว!' : st.step === 0 ? `หลักหน่วยตอนนี้มี ${u1 + 10} ก้อน เอาออก ${u2} ก้อน เหลือกี่ก้อน` : `แท่งสิบเหลือ ${t1 - 1} แท่ง เอาออก ${t2} แท่ง เหลือกี่แท่ง`,
      hint: st => !st.ready ? 'แตะแท่งสิบสีฟ้า 1 แท่ง' : st.step === 0 ? `${u1 + 10} − ${u2}` : `${t1 - 1} − ${t2} (แท่งที่กระจายไปแล้วไม่นับ)`,
      draw(st) { let s = `<rect width="600" height="340" fill="#EEF4FF"/>` + bqCard(14, 14, 200, 312, '#FFFDF8') + ad1T(114, 54, `${a} − ${b}`, { s: 30 }) + ad1T(114, 96, `เอาออก ${t2} แท่ง`, { s: 16, c: '#C2412F', th: 1 }) + ad1T(114, 122, `กับ ${u2} ก้อน`, { s: 16, c: '#C2412F', th: 1 });
        if (st.step >= 1) s += ad1T(114, 180, `หน่วยเหลือ ${U}`, { s: 17, c: '#1E9C70', th: 1 }); if (st.done) s += ad1T(114, 214, `สิบเหลือ ${T}`, { s: 17, c: '#1E9C70', th: 1 });
        const bin = (x, w, lab, hot) => `<rect x="${x}" y="34" width="${w}" height="290" rx="14" fill="#fff" stroke="${hot ? '#F2AE2E' : '#C9C3DD'}" stroke-width="${hot ? 3.4 : 2}"/>` + ad1T(x + w / 2, 58, lab, { s: 14, c: '#6A55D6', th: 1 });
        s += bin(228, 168, 'หลักสิบ', !st.ready || (!st.done && st.step === 1)) + bin(408, 178, 'หลักหน่วย', st.ready && !st.done && st.step === 0);
        for (let i = 0; i < t1; i++) { const x = 242 + i * 17; if (i === st.br) { s += `<rect x="${x}" y="80" width="12" height="130" rx="3" fill="none" stroke="#9C97B6" stroke-dasharray="4 3"/>`; continue; }
          const gone = st.done && range(0, t1 - 1).filter(j => j !== st.br).slice(-t2).includes(i);
          s += `<g data-t="r${i}" class="ad1-tap" opacity="${gone ? .25 : 1}">${rhRod(x, 80, 'sky', 12)}</g>` + (gone ? lsX(x + 6, 140, 10) : ''); }
        if (!st.ready && st.help) s += bqGlow(236, 72, 22, 144);
        const cubes = st.br >= 0 ? u1 + 10 : u1; for (let k = 0; k < cubes; k++) { const x = 420 + (k % 6) * 26, y = 84 + Math.floor(k / 6) * 26, nw = k >= u1, gone = st.step >= 1 && k >= cubes - u2, c = rhCube(x, y, nw ? 'mint' : 'sky', 20);
          s += `<g opacity="${gone ? .25 : 1}">${nw && st.fresh ? `<g class="sx-in" style="--fx:${242 + st.br * 17 - x}px;--fy:0px">${c}</g>` : c}</g>` + (gone ? lsX(x + 10, y + 10, 8) : ''); }
        if (st.br >= 0) s += ad1T(497, 300, `${cubes} ก้อน`, { s: 15, c: '#1E9C70', th: 1 });
        if (st.done) s += bqDone(114, 280, 180, `${a} − ${b} = ${N}`); st.fresh = 0; return s; },
      tap(id, st) { if (st.ready) return; st.br = +id.slice(1); st.fresh = 1; st.ready = true; sfx.pop && sfx.pop(4); st.note = `กระจาย 1 สิบ เป็น 10 หน่วย: หน่วยมี ${u1 + 10} ก้อน สิบเหลือ ${t1 - 1} แท่ง`; },
      solve(st) { st.br = t1 - 1; }, key: () => 'r0',
      steps: [{ ans: U, opts: bqOpts(U, [u2 - u1 !== U ? u2 - u1 : U + 2, U + 1, u1 + 10], 0, 19) }, { ans: T, opts: bqOpts(T, [t1 - t2 !== T ? t1 - t2 : T + 2, T + 2, T - 1 >= 0 ? T - 1 : T + 3], 0, 9) }], dots: () => [], doneMsg: () => `ถูกต้อง! หน่วย ${u1 + 10} − ${u2} = ${U} สิบ ${t1 - 1} − ${t2} = ${T} → ${N}` }; },

  /* 314 ตารางร้อยที่ถอยเลยต้นแถว (กระจาย) */
  c13Chart2(_i, _b, _m, r) { const lv = r.lv || 0, t = rnd(4, 9), u = rnd(1, 6), S = rnd(u + 1, 9), R = rnd(1, Math.min(t - 3, lv ? 4 : 2)), a = t * 10 + u, b = R * 10 + S, M = a - R * 10, N = M - S;
    return { ready: true, init() { },
      ask: st => st.done ? 'เจอสมบัติแล้ว!' : st.step === 0 ? `เริ่มที่ ${a} ลบ ${b} — ลบ ${R * 10} ก่อน: ขึ้นไป ${R} แถว แตะช่องที่หยุด` : `แล้วลบ ${S}: ถอยไปทางซ้าย ${S} ช่อง (สุดแถวแล้วขึ้นไปต่อท้ายแถวบน) แตะช่องที่หยุด`,
      hint: st => st.step === 0 ? 'ขึ้น 1 แถว = ลบ 10' : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: จาก ${M} ถอยทีละช่อง ${range(1, S).map(k => M - k).join(', ')}` : `ถอยถึง ${M - u} (ต้นแถว) แล้วขึ้นไปท้ายแถวบน ถอยต่ออีก ${S - u} ช่อง`),
      draw(st) { let s = lsChart(st, a, R, S, M, N, true) + bqCard(318, 16, 270, 190) + ad1T(453, 44, 'ตามหาสมบัติ', { s: 17, c: '#6A55D6', th: 1 }) + ad1T(453, 76, `${a} − ${b}`, { s: 26 }) + ad1T(453, 104, `${b} = ${R * 10} + ${S}`, { s: 16, c: '#5E5883' });
        const row = (y, t2, on, cur) => `<rect x="332" y="${y - 20}" width="242" height="32" rx="10" fill="${on ? '#E4F0FF' : cur ? '#FFF1C9' : '#F5F2FB'}"/>` + ad1T(453, y + 2, t2, { s: 15, c: on ? '#1F5F94' : '#2B2550', th: 1 });
        s += row(140, `① −${R * 10}: ขึ้น ${R} แถว${st.step >= 1 ? ` → ${M}` : ''}`, st.step >= 1, st.step === 0) + row(180, `② −${S}: ถอยซ้าย ${S} ช่อง${st.done ? ` → ${N}` : ''}`, st.done, st.step === 1);
        s += p1Move('p1-bob', p1Art('chick', 470, 320, 80), -.3); if (st.done) s += bqDone(453, 250, 190, `${a} − ${b} = ${N}`); return s; },
      tap(id, st) { if (st.done) return; return { pick: +id.slice(1) }; }, key: st => `n${st.step ? N : M}`,
      steps: [{ ans: M, opts: bqOpts(M, [a - R, M - 1, M + 10 <= 100 ? M + 10 : M + 1]) }, { ans: N, opts: bqOpts(N, [N + 10, M - (S - u) !== N ? M - (S - u) : N + 2, N + 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} − ${R * 10} = ${M} แล้ว − ${S} = ${N}` }; },

  /* 315 ตั้งหลักให้ตรง (ตั้งลบ) */
  c13Align(_i, _b, _m, r) { const B = 10 * rnd(1, 9) + rnd(1, 9), s1 = rnd(1, B % 10), N = B - s1, LAB = ['แบบ ก', 'แบบ ข', 'แบบ ค'], kinds = shuffle(['ok', 'smallTens', 'bigLeft']), ok = kinds.indexOf('ok'), wrongV = B - s1 * 10 >= 0 ? B - s1 * 10 : N + 2;
    return { ready: true, init() { },
      ask: st => st.done ? 'ถูกต้อง!' : st.step === 0 ? `ตั้งลบ ${B} − ${s1} แบบไหนถูกต้อง (แตะแบบที่ถูก)` : `ตั้งลบ${LAB[ok]}ถูกต้อง — ${B} − ${s1} ได้เท่าไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${s1} เป็นจำนวนหนึ่งหลัก ต้องอยู่หลักหน่วย ตรงกับ ${B % 10} ของ ${B}` : 'หลักหน่วยต้องตรงกับหลักหน่วย หลักสิบตรงกับหลักสิบ') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: หลักหน่วย ${B % 10} − ${s1} = ${B % 10 - s1} หลักสิบ ${Math.floor(B / 10)} → ${N}` : 'ลบหลักหน่วยก่อน แล้วเขียนหลักสิบลงมา'),
      draw(st) { let s = `<rect width="600" height="340" fill="#F2F6FF"/>`;
        kinds.forEach((kd, i) => { const cx = 112 + i * 188, on = st.step >= 1 && i === ok, fade = st.step >= 1 && i !== ok;
          s += `<g data-t="L${i}" class="ad1-tap" opacity="${fade ? .35 : 1}"><rect x="${cx - 92}" y="40" width="184" height="190" rx="16" fill="#fff" stroke="${on ? '#2FBF8C' : '#DCD6EA'}" stroke-width="${on ? 4 : 2}"/>${ad1T(cx, 30, LAB[i], { s: 16, c: '#6A55D6', th: 1 })}${lsLay(cx + 8, kd, B, s1)}</g>`;
          if (on && st.done) s += String(N).split('').map((c, j) => ad1T(cx + 8 + 44 * (j + 2 - String(N).length), 214, c, { s: 30, c: '#1E9C70' })).join('');
          if (on) s += gxOK(cx + 80, 48, 12); if (kd !== 'ok' && st.step >= 1) s += ad1T(cx, 252, kd === 'smallTens' ? `${s1} อยู่ผิดหลัก` : `${B} เลื่อนหลัก`, { s: 13, c: '#E5505E', th: 1 }); });
        s += p1Move('p1-bob', p1Art('teddy', 300, 336, 70), -.4); if (st.done) s += bqDone(470, 296, 200, `${B} − ${s1} = ${N}`); return s; },
      tap(id, st) { if (st.done || st.step > 0) return; return { pick: LAB[+id.slice(1)] }; }, key: () => `L${ok}`,
      steps: [{ ans: LAB[ok], opts: LAB.slice(), wide: true }, { ans: N, opts: bqOpts(N, [wrongV, N + 1, N - 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! หลักตรงกัน ${B} − ${s1} = ${N}` }; },

  /* 315 หุ่นยนต์ลบหลัก */
  c13Robot(_i, _b, _m, r) { const lv = r.lv || 0, t1 = rnd(2, 9), u1 = rnd(2, 9), u2 = rnd(1, u1), t2 = lv === 0 ? 0 : rnd(1, t1 - 1), a = t1 * 10 + u1, b = t2 * 10 + u2, N = a - b;
    return { ready: true, init() { },
      ask: st => st.done ? 'หุ่นยนต์ลบเสร็จแล้ว!' : st.step === 0 ? `ตั้งลบ ${a} − ${b}: ลบหลักหน่วยก่อน ${u1} − ${u2} = ?` : t2 ? `หลักสิบ ${t1} − ${t2} = ?` : `หลักสิบมีแค่ ${t1} ของ ${a} (ไม่มีอะไรมาลบ) เขียนเลขอะไร`,
      hint: st => st.step === 0 ? `ก้อนหน่วยมี ${u1} เอาออก ${u2}` : t2 ? `แท่งสิบมี ${t1} เอาออก ${t2}` : `${b} เป็นเลขหนึ่งหลัก หลักสิบจึงเป็น ${t1}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#EEF4FF"/>` + bqCard(14, 14, 250, 312, '#FFFDF8');
        s += bqVert(40, 120, a, b, { op: '−', col: st.done ? null : st.step === 0 ? 1 : 0, boxes: true, res: true, ru: st.step >= 1 ? u1 - u2 : null, rt: st.done ? t1 - t2 : null });
        s += `<rect x="280" y="40" width="300" height="280" rx="22" ${txL('grey')}/><circle cx="430" cy="34" r="14" ${txF('sky')}/>`;
        const bin = (x, lab, hot) => `<rect x="${x}" y="70" width="132" height="234" rx="12" fill="#fff" stroke="${hot ? '#F2AE2E' : '#C9C3DD'}" stroke-width="${hot ? 3.4 : 2}"/>` + ad1T(x + 66, 92, lab, { s: 14, c: '#6A55D6', th: 1 });
        s += bin(296, 'หลักสิบ', !st.done && st.step === 1) + bin(444, 'หลักหน่วย', !st.done && st.step === 0);
        for (let i = 0; i < t1; i++) { const x = 306 + i * 13, gone = st.done && i >= t1 - t2; s += `<g opacity="${gone ? .25 : 1}">${rhRod(x, 106, 'sky', 10)}</g>` + (gone ? lsX(x + 5, 156, 7) : ''); }
        for (let k = 0; k < u1; k++) { const x = 456 + (k % 5) * 22, y = 112 + Math.floor(k / 5) * 22, gone = st.step >= 1 && k >= u1 - u2; s += `<g opacity="${gone ? .25 : 1}">${rhCube(x, y, 'sky', 17)}</g>` + (gone ? lsX(x + 8, y + 8, 7) : ''); }
        s += ad1T(510, 220, `เอาออก ${u2}`, { s: 14, c: '#C2412F', th: 1 }) + (t2 ? ad1T(362, 240, `เอาออก ${t2}`, { s: 14, c: '#C2412F', th: 1 }) : '');
        if (st.step >= 1) s += txBadge(510, 286, u1 - u2, '#2FBF8C'); if (st.done) s += txBadge(362, 286, t1 - t2, '#2FBF8C');
        if (st.done) s += bqDone(140, 300, 200, `${a} − ${b} = ${N}`); return s; },
      steps: [{ ans: u1 - u2, opts: bqOpts(u1 - u2, [u1 + u2 <= 9 ? u1 + u2 : u1 - u2 + 2, u1 - u2 + 1, u2 !== u1 - u2 ? u2 : u1 - u2 + 3], 0, 9) }, { ans: t1 - t2, opts: bqOpts(t1 - t2, [t1 + t2 <= 9 && t2 ? t1 + t2 : t1 - t2 + 2, t1 - t2 + 1, t1 - t2 - 1 >= 0 ? t1 - t2 - 1 : t1 - t2 + 3], 0, 9) }], dots: () => [], doneMsg: () => `ถูกต้อง! หน่วย ${u1} − ${u2} = ${u1 - u2} สิบ ${t1}${t2 ? ` − ${t2}` : ''} = ${t1 - t2} → ${N}` }; },

  /* 316 ตั้งลบมีการกระจาย */
  c13Borrow(_i, _b, _m, r) { const lv = r.lv || 0, t1 = rnd(lv ? 3 : 2, 9), u1 = rnd(0, 7), u2 = rnd(u1 + 1, 9), t2 = lv === 0 ? 0 : rnd(1, t1 - 2), a = t1 * 10 + u1, b = t2 * 10 + u2, N = a - b, U = 10 + u1 - u2, T = t1 - 1 - t2;
    const right = `กระจาย 1 สิบ หน่วยเป็น ${10 + u1}`, O = [right, `เอา ${u2} − ${u1} แทน`, `ไม่กระจาย เขียน 0`];
    return { ready: true, init(st) { st.fresh = 0; }, onStep(st) { if (st.step === 1) st.fresh = 1; },
      ask: st => st.done ? 'ถูกต้อง!' : st.step === 0 ? `${a} − ${b}: หลักหน่วย ${u1} ลบ ${u2} ไม่พอ ต้องทำอย่างไร` : st.step === 1 ? `หลักหน่วย ${10 + u1} − ${u2} = ?` : t2 ? `หลักสิบ ${t1 - 1} − ${t2} = ?` : `หลักสิบเหลือ ${t1 - 1} (ไม่มีอะไรมาลบ) เขียนเลขอะไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: กระจาย 1 สิบจาก ${t1} สิบ → หลักสิบเหลือ ${t1 - 1} หลักหน่วยได้ 10 + ${u1} = ${10 + u1}` : 'ลบกลับข้างไม่ได้ ต้องกระจาย 1 สิบมาเป็น 10 หน่วย') : st.step === 1 ? `${10 + u1} − ${u2}` : `อย่าลืมว่าหลักสิบเหลือ ${t1 - 1}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F2F6FF"/>` + bqCard(14, 14, 250, 312, '#FFFDF8');
        s += bqVert(40, 142, a, b, { op: '−', col: st.done ? null : st.step === 1 ? 1 : st.step === 2 ? 0 : null, boxes: true, res: true, ru: st.step >= 2 ? U : null, rt: st.done ? T : null });
        if (st.step >= 1) s += `<g class="${st.fresh ? 'tx-pop' : ''}"><path d="M${110 - 14} ${142 - 12} L${110 + 14} ${142 - 30}" stroke="#E5505E" stroke-width="3"/>${ad1T(110, 70, t1 - 1, { s: 20, c: '#E5505E' })}${ad1T(160, 70, 10 + u1, { s: 20, c: '#E5505E' })}</g>`;
        const bin = (x, lab, hot) => `<rect x="${x}" y="40" width="148" height="262" rx="14" fill="#fff" stroke="${hot ? '#F2AE2E' : '#C9C3DD'}" stroke-width="${hot ? 3.4 : 2}"/>` + ad1T(x + 74, 62, lab, { s: 14, c: '#6A55D6', th: 1 });
        s += bin(280, 'หลักสิบ', !st.done && (st.step === 0 || st.step === 2)) + bin(440, 'หลักหน่วย', !st.done && (st.step === 0 || st.step === 1));
        const moved = st.step >= 1; for (let i = 0; i < t1; i++) { if (moved && i === t1 - 1) continue; const x = 292 + i * 14, gone = st.done && i >= t1 - 1 - t2 && i < t1 - 1; s += `<g opacity="${gone ? .25 : 1}">${rhRod(x, 80, 'sky', 11)}</g>` + (gone ? lsX(x + 5, 136, 7) : ''); }
        if (moved) s += `<rect x="${292 + (t1 - 1) * 14}" y="80" width="11" height="110" rx="3" fill="none" stroke="#9C97B6" stroke-dasharray="4 3"/>`;
        const C = moved ? u1 + 10 : u1; for (let k = 0; k < C; k++) { const x = 452 + (k % 5) * 26, y = 80 + Math.floor(k / 5) * 26, nw = k >= u1, gone = st.step >= 2 && k >= C - u2, c = rhCube(x, y, nw ? 'mint' : 'sky', 20);
          s += `<g opacity="${gone ? .25 : 1}">${nw && st.fresh ? `<g class="sx-in" style="--fx:${292 + (t1 - 1) * 14 - x}px;--fy:0px">${c}</g>` : c}</g>` + (gone ? lsX(x + 10, y + 10, 8) : ''); }
        if (st.step >= 2) s += txBadge(514, 280, U, '#2FBF8C'); if (st.done) s += txBadge(354, 280, T, '#2FBF8C');
        if (st.done) s += bqDone(140, 310, 200, `${a} − ${b} = ${N}`); st.fresh = 0; return s; },
      steps: [{ ans: right, opts: O, wide: true }, { ans: U, opts: bqOpts(U, [u2 - u1 !== U ? u2 - u1 : U + 2, U + 1, U - 1 >= 0 ? U - 1 : U + 3], 0, 9) }, { ans: T, opts: bqOpts(T, [t1 - t2 !== T ? t1 - t2 : T + 2, T + 1, T + 2], 0, 9) }], dots: () => [], doneMsg: () => `ถูกต้อง! หน่วย ${10 + u1} − ${u2} = ${U} สิบ ${t1 - 1}${t2 ? ` − ${t2}` : ''} = ${T} → ${N}` }; },

  /* 316 ตรวจการบ้านของมะลิ (ตั้งลบ) */
  c13Fix(_i, _b, _m, r) { const ty = pick(['ok', 'rev', 'forgot']); let u1, u2; do { u1 = rnd(0, 6); u2 = rnd(u1 + 1, 9); } while (u2 - u1 === 5);
    const t1 = rnd(3, 9), t2 = rnd(1, t1 - 2), a = t1 * 10 + u1, b = t2 * 10 + u2, N = a - b, shown = ty === 'ok' ? N : ty === 'rev' ? (t1 - t2) * 10 + (u2 - u1) : (t1 - t2) * 10 + (10 + u1 - u2);
    const LAB = { ok: 'ถูกต้อง', rev: 'ผิด: ลบกลับข้าง', forgot: 'ผิด: ลืมลดหลักสิบ' };
    return { ready: true, init() { },
      ask: st => st.done ? 'ตรวจเสร็จแล้ว!' : st.step === 0 ? `มะลิตั้งลบ ${a} − ${b} — ผลที่มะลิเขียนถูกหรือผิด ผิดเพราะอะไร` : `ผลลบที่ถูกต้องของ ${a} − ${b} คือเท่าไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${u1} ลบ ${u2} ไม่พอ → กระจาย: หน่วย ${10 + u1} − ${u2} = ${10 + u1 - u2} สิบ ${t1 - 1} − ${t2} = ${t1 - 1 - t2} → ${N} แล้วเทียบกับ ${shown}` : 'ลองตั้งลบเอง แล้วเทียบกับของมะลิ') : `กระจาย 1 สิบ: หน่วย ${10 + u1} − ${u2} สิบ ${t1 - 1} − ${t2}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect x="24" y="22" width="300" height="296" rx="10" fill="#FFFEF6" stroke="#D8D0B8" stroke-width="2"/>`;
        for (let y = 62; y < 310; y += 30) s += `<path d="M34 ${y} H314" stroke="#DCE8F6" stroke-width="1.4"/>`;
        s += `<path d="M64 22 V318" stroke="#F2B8C2" stroke-width="2"/>` + ad1T(180, 50, 'การบ้านของมะลิ', { s: 16, c: '#6A55D6', th: 1 });
        const XU = 218, put = (n, y, c = '#3A4E8C') => { const d = String(n).split(''); return d.map((ch, i) => ad1T(XU - 48 * (d.length - 1 - i), y, ch, { s: 38, c })).join(''); };
        s += put(a, 120) + put(b, 172) + ad1T(110, 172, '−', { s: 34, c: '#3A4E8C' }) + `<path d="M100 190 H250" stroke="#3A4E8C" stroke-width="3"/>` + put(shown, 240);
        if (ty === 'ok') s += `<path d="M${XU - 62} 110 L${XU - 34} 92" stroke="#3A4E8C" stroke-width="2.4"/>` + ad1T(XU - 48, 82, t1 - 1, { s: 17, c: '#3A4E8C' }) + ad1T(XU, 82, 10 + u1, { s: 17, c: '#3A4E8C' });
        if (ty === 'forgot') s += ad1T(XU, 82, 10 + u1, { s: 17, c: '#3A4E8C' });
        if (st.step >= 1) s += ty === 'ok' ? gxOK(290, 230, 20) : `<g class="tx-pop"><ellipse cx="${ty === 'rev' ? XU : XU - 48}" cy="226" rx="30" ry="30" fill="none" stroke="#E5505E" stroke-width="3.4"/></g>` + ad1T(178, 290, ty === 'rev' ? `${u1} ลบ ${u2} ไม่พอ ต้องกระจาย` : `หลักสิบต้องเหลือ ${t1 - 1}`, { s: 15, c: '#E5505E', th: 1 });
        s += p1Move('p1-bob', p1Art('girl', 470, 300, 140), -.4) + bqCard(372, 22, 200, 70) + ad1T(472, 52, 'ช่วยตรวจหน่อยนะ', { s: 16, th: 1 }) + ad1T(472, 78, 'ถูกหรือผิด?', { s: 14, c: '#5E5883', th: 1 });
        if (st.done) s += bqDone(472, 132, 190, `${a} − ${b} = ${N}`); return s; },
      steps: [{ ans: LAB[ty], opts: [LAB.ok, LAB.rev, LAB.forgot], wide: true }, { ans: N, opts: bqOpts(N, [N + 10 <= 100 ? N + 10 : N - 2, (t1 - t2) * 10 + (u2 - u1) !== N ? (t1 - t2) * 10 + (u2 - u1) : N + 1, N + 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${N}` }; },

  /* 317 บ้านครอบครัวจำนวน */
  c13Family(_i, _b, _m, r) { const lv = r.lv || 0; let x, y, t = 0; do { x = rnd(12, 69); y = rnd(4, 39); t++; } while (t < 200 && (x + y > 99 || x === y || (lv === 0 && x % 10 + y % 10 >= 10)));
    const z = x + y, s1 = `${z} − ${x} = ${y}`, s2 = `${z} − ${y} = ${x}`;
    return { ready: true, init() { },
      ask: st => st.done ? 'ครอบครัวครบแล้ว!' : st.step === 0 ? `จาก ${x} + ${y} = ${z} เขียนประโยคการลบได้อย่างไร (ข้อที่ 1)` : `ยังมีประโยคการลบอีกประโยค เลือกประโยคที่ถูกต้อง`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ส่วนรวม ${z} ลบส่วนย่อยหนึ่ง ได้อีกส่วนย่อย → ${z} − ${x} = ${y} และ ${z} − ${y} = ${x}` : 'ประโยคการลบเริ่มจากจำนวนที่มากที่สุด (ส่วนรวม)',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EE"/><path d="M60 150 L190 50 L320 150 Z" fill="#F7A1BE" stroke="#C2417A" stroke-width="3" stroke-linejoin="round"/><rect x="70" y="150" width="240" height="160" rx="10" fill="#FFF1C9" stroke="#E0B45C" stroke-width="3"/>`;
        s += `<circle cx="190" cy="112" r="30" fill="#fff" stroke="#C2417A" stroke-width="3"/>` + ad1T(190, 122, z, { s: 28, c: '#C2417A' }) + ad1T(190, 72, 'ส่วนรวม', { s: 12, c: '#fff', th: 1 });
        s += `<circle cx="130" cy="240" r="34" fill="#fff" stroke="#2F7BD0" stroke-width="3"/><circle cx="250" cy="240" r="34" fill="#fff" stroke="#2F7BD0" stroke-width="3"/>` + ad1T(130, 250, x, { s: 28, c: '#2F7BD0' }) + ad1T(250, 250, y, { s: 28, c: '#2F7BD0' }) + ad1T(190, 300, 'ส่วนย่อย ส่วนย่อย', { s: 12, c: '#A8783D', th: 1 });
        if (st.step >= 1) s += `<path d="M178 140 L142 208" stroke="#1E9C70" stroke-width="3" stroke-dasharray="6 4"/>`; if (st.done) s += `<path d="M202 140 L238 208" stroke="#1E9C70" stroke-width="3" stroke-dasharray="6 4"/>`;
        s += bqCard(350, 22, 236, 290) + ad1T(468, 52, 'ประโยคในครอบครัว', { s: 15, c: '#6A55D6', th: 1 });
        const L = [[`${x} + ${y} = ${z}`, true], [`${y} + ${x} = ${z}`, true], [s1, st.step >= 1], [s2, st.done]];
        L.forEach(([tx, on], i) => { s += `<rect x="366" y="${74 + i * 56}" width="204" height="44" rx="12" fill="${on ? (i < 2 ? '#E4F0FF' : '#DDF5EA') : '#F5F2FB'}" stroke="${on ? (i < 2 ? '#2F7BD0' : '#2FBF8C') : '#DCD6EA'}" stroke-width="2" ${on ? '' : 'stroke-dasharray="6 4"'}/>` + ad1T(468, 103 + i * 56, on ? tx : '?', { s: 20, c: on ? '#2B2550' : '#8E86B0' }); });
        if (st.done) s += bqDone(190, 24, 236, 'บวกกับลบเป็นครอบครัวเดียวกัน'); return s; },
      steps: [{ ans: s1, opts: [s1, `${x} − ${z} = ${y}`, `${z} − ${x} = ${x}`], wide: true }, { ans: s2, opts: [s2, `${y} − ${z} = ${x}`, `${z} + ${y} = ${x}`], wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${s1} และ ${s2}` }; },

  /* 317 ตรวจผลลบด้วยการบวก */
  c13Check(_i, _b, _m, r) { const a = rnd(30, 89), b = rnd(10, a - 10), c = a - b, ty = pick(['ok', 'big', 'small']), cl = ty === 'ok' ? c : ty === 'big' ? c + 10 : (c - 10 >= 0 ? c - 10 : c + 10), tt = cl > c ? 'big' : cl < c ? 'small' : 'ok', chk = cl + b;
    const LAB = { ok: 'ถูกต้อง', big: 'ผิด: ผลลบมากเกินไป', small: 'ผิด: ผลลบน้อยเกินไป' };
    return { ready: true, init() { },
      ask: st => st.done ? 'ตรวจเสร็จแล้ว!' : st.step === 0 ? `หุ่นยนต์คิด ${a} − ${b} ได้ ${cl} — ตรวจด้วยการบวก ${cl} + ${b} = ?` : `${cl} + ${b} = ${chk} เทียบกับ ${a} — ผลลบของหุ่นยนต์ถูกหรือผิด`,
      hint: st => st.step === 0 ? `บวก ${cl} กับ ${b}` : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ถ้าผลลบถูก ${cl} + ${b} ต้องได้ ${a} พอดี — ได้ ${chk}${chk > a ? ' มากกว่า แปลว่าผลลบมากไป' : chk < a ? ' น้อยกว่า แปลว่าผลลบน้อยไป' : ' เท่ากันพอดี'}` : `ผลลบ + ตัวลบ ต้องเท่ากับตัวตั้ง (${a})`),
      draw(st) { let s = `<rect width="600" height="340" fill="#EEF4FF"/><rect x="24" y="30" width="250" height="280" rx="24" ${txL('grey')}/><rect x="44" y="56" width="210" height="80" rx="12" fill="#2B3A55"/>` + ad1T(149, 108, `${a} − ${b} = ${cl}`, { s: 26, c: '#7CF0C8' });
        for (let i = 0; i < 9; i++) s += `<rect x="${52 + (i % 3) * 68}" y="${154 + Math.floor(i / 3) * 46}" width="56" height="36" rx="10" fill="#fff" stroke="#C9C3DD" stroke-width="1.6"/>` + ad1T(80 + (i % 3) * 68, 179 + Math.floor(i / 3) * 46, i + 1, { s: 16, c: '#6B6390' });
        s += bqCard(300, 30, 284, 150) + ad1T(442, 60, 'ตรวจด้วยการบวก', { s: 16, c: '#6A55D6', th: 1 }) + ad1T(442, 104, `${cl} + ${b} = ${st.step >= 1 ? chk : '?'}`, { s: 26, c: st.step >= 1 ? '#1E9C70' : '#2B2550' });
        if (st.step >= 1) s += ad1T(442, 150, `ตัวตั้ง ${a}  ${chk === a ? '= ' + chk + ' ✓' : chk > a ? '< ' + chk : '> ' + chk}`, { s: 18, c: chk === a ? '#1E9C70' : '#E5505E', th: 1 });
        s += p1Move('p1-bob', p1Art('teddy', 440, 336, 120), -.4); if (st.done) s += bqDone(442, 210, 230, tt === 'ok' ? 'หุ่นยนต์คิดถูก!' : `ที่ถูกคือ ${a} − ${b} = ${c}`); return s; },
      steps: [{ ans: chk, opts: bqOpts(chk, [a !== chk ? a : chk + 2, chk + 10 <= 100 ? chk + 10 : chk - 2, chk - 10 >= 0 ? chk - 10 : chk + 1]) }, { ans: LAB[tt], opts: [LAB.ok, LAB.big, LAB.small], wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${c} เพราะ ${c} + ${b} = ${a}` }; },

  /* 318 แถบส่วนย่อย–ส่วนรวม หาตัวไม่ทราบค่า */
  c13Box(_i, _b, _m, r) { const P = lsUnk(r.rg), opts0 = shuffle([P.expr, ...P.bad]);
    return { ready: true, init() { },
      ask: st => st.done ? 'เจอค่าของ ☐ แล้ว!' : st.step === 0 ? `${P.sent} — หาค่าของ ☐ ด้วยวิธีใด (ดูแถบ)` : `${P.expr} = ? ดังนั้น ☐ เท่ากับเท่าไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${P.whole == null ? 'ไม่รู้ส่วนรวม → ส่วนรวม = ส่วนย่อย + ส่วนย่อย' : 'ไม่รู้ส่วนย่อย → ส่วนย่อย = ส่วนรวม − ส่วนย่อยที่รู้'} → ${P.expr}` : 'ดูแถบ: ส่วนที่ไม่รู้เป็นส่วนรวม หรือส่วนย่อย') : `คิด ${P.expr}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F7F3FF"/>` + bqCard(120, 14, 360, 56) + ad1T(300, 54, P.sent, { s: 30 });
        const W = 480, X0 = 60, w = P.whole ?? P.ans, p1 = P.parts[0] ?? P.ans, p2 = P.parts[1] ?? P.ans, k = W / w, show = v => st.done || v != null;
        s += `<rect x="${X0}" y="104" width="${W}" height="52" rx="10" fill="${P.whole == null ? '#FFF1C9' : '#E4F0FF'}" stroke="${P.whole == null ? '#F2AE2E' : '#2F7BD0'}" stroke-width="2.4" ${P.whole == null ? 'stroke-dasharray="8 5"' : ''}/>` + ad1T(X0 + W / 2, 138, show(P.whole) ? `ส่วนรวม ${w}` : 'ส่วนรวม ☐', { s: 20, c: '#2B2550', th: 1 });
        const part = (x, len, v) => `<rect x="${x}" y="176" width="${len}" height="52" rx="10" fill="${v == null ? '#FFF1C9' : '#DDF5EA'}" stroke="${v == null ? '#F2AE2E' : '#2FBF8C'}" stroke-width="2.4" ${v == null ? 'stroke-dasharray="8 5"' : ''}/>` + ad1T(x + len / 2, 210, show(v) ? (v ?? P.ans) : '☐', { s: 20, c: '#2B2550' });
        s += part(X0, p1 * k, P.parts[0]) + part(X0 + p1 * k, p2 * k, P.parts[1]);
        s += `<path d="M${X0} 166 h${W}" stroke="#9C97B6" stroke-width="1.6" stroke-dasharray="4 4"/>` + ad1T(300, 258, 'ส่วนย่อย + ส่วนย่อย = ส่วนรวม', { s: 15, c: '#5E5883', th: 1 });
        if (st.step >= 1) s += bqCard(180, 270, 240, 50, '#DDF5EA', '#2FBF8C') + ad1T(300, 303, `☐ = ${P.expr}${st.done ? ` = ${P.ans}` : ''}`, { s: 22, c: '#1E9C70' });
        s += p1Move('p1-bob', p1Art('chick', 560, 330, 60), -.3); return s; },
      steps: [{ ans: P.expr, opts: opts0, wide: true }, { ans: P.ans, opts: bqOpts(P.ans, [P.ans + 10 <= 100 ? P.ans + 10 : P.ans - 2, P.ans - 10 >= 0 ? P.ans - 10 : P.ans + 1, P.ans + 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ☐ = ${P.ans} (${P.sent.replace('☐', P.ans)})` }; },

  /* 318 เครื่องบวก/ลบ เดินย้อนหาตัวที่ใส่ */
  c13Machine(_i, _b, _m, r) { const rg = r.rg, op = pick(['+', '−']); let x, k, t = 0;
    do { x = rnd(12, 79); k = rnd(rg ? 6 : 2, rg ? 39 : 29); t++; } while (t < 200 && (op === '+' ? (x + k > 99 || ((x % 10 + k % 10 >= 10) !== !!rg)) : (k >= x - 5 || x - k === k || ((x % 10 < k % 10) !== !!rg))));
    const y = op === '+' ? x + k : x - k, inv = op === '+' ? '−' : '+', right = `${y} ${inv} ${k}`, O = shuffle([right, `${y} ${op} ${k}`, op === '+' ? `${k} − ${y}` : `${k} − ${y}`]);
    return { ready: true, init() { },
      ask: st => st.done ? 'เจอแล้ว!' : st.step === 0 ? `เครื่องนี้ ${op} ${k} ใส่ ☐ เข้าไปแล้วออกมาเป็น ${y} — เดินย้อนกลับต้องคิดอย่างไร` : `${right} = ? ดังนั้นตัวที่ใส่เข้าไปคือเท่าไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: เครื่อง ${op === '+' ? 'บวก' : 'ลบ'} ${k} ถ้าเดินย้อนต้องทำตรงข้าม คือ ${op === '+' ? 'ลบ' : 'บวก'} ${k} → ${right}` : `เดินย้อน = ทำตรงข้าม (${op === '+' ? 'บวก ↔ ลบ' : 'ลบ ↔ บวก'})`) : `คิด ${right}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#EEF8F2"/><path d="M40 210 H560" stroke="#9C97B6" stroke-width="10" stroke-linecap="round"/>`;
        s += `<rect x="210" y="80" width="180" height="140" rx="22" ${txL(op === '+' ? 'mint' : 'sky')}/><rect x="236" y="104" width="128" height="60" rx="12" fill="#fff"/>` + ad1T(300, 147, `${op} ${k}`, { s: 34, c: op === '+' ? '#1E9C70' : '#2F7BD0' }) + ad1T(300, 196, 'เครื่องตัวเลข', { s: 14, c: '#fff', th: 1 });
        s += `<circle cx="110" cy="180" r="36" fill="${st.done ? '#DDF5EA' : '#FFF1C9'}" stroke="${st.done ? '#2FBF8C' : '#F2AE2E'}" stroke-width="3"/>` + ad1T(110, 192, st.done ? x : '☐', { s: 28, c: st.done ? '#1E9C70' : '#B07A00' }) + ad1T(110, 128, 'ใส่เข้า', { s: 14, c: '#5E5883', th: 1 });
        s += `<circle cx="490" cy="180" r="36" fill="#fff" stroke="#8E7CF0" stroke-width="3"/>` + ad1T(490, 192, y, { s: 28, c: '#6A55D6' }) + ad1T(490, 128, 'ออกมา', { s: 14, c: '#5E5883', th: 1 });
        s += `<path d="M150 180 H200 M390 180 H446" stroke="#5E5883" stroke-width="3"/><path d="M196 172 l8 8 l-8 8 M442 172 l8 8 l-8 8" fill="none" stroke="#5E5883" stroke-width="3"/>`;
        if (st.step >= 1) s += `<path d="M490 236 C400 300, 200 300, 112 232" fill="none" stroke="#E5505E" stroke-width="3" stroke-dasharray="7 5"/><path d="M118 244 l-8 -12 l14 -2" fill="none" stroke="#E5505E" stroke-width="3"/>` + bqCard(210, 260, 180, 46, '#FDE4E7', '#E5505E') + ad1T(300, 291, `ย้อน: ${inv} ${k}`, { s: 20, c: '#C2412F', th: 1 });
        s += bqCard(150, 14, 300, 48) + ad1T(300, 46, `☐ ${op} ${k} = ${y}`, { s: 24 });
        if (st.done) s += bqDone(300, 236, 160, `☐ = ${x}`); return s; },
      steps: [{ ans: right, opts: O, wide: true }, { ans: x, opts: bqOpts(x, [x + 10 <= 100 ? x + 10 : x - 2, x - 10 >= 0 ? x - 10 : x + 1, op === '+' ? (y + k <= 100 ? y + k : x + 2) : (y - k >= 0 ? y - k : x + 2)]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${x} ${op} ${k} = ${y}` }; },
  c13Box2(_i, _b, _m, r) { return AD1_GAMES.c13Box(_i, _b, _m, { ...r, rg: 1 }); },
  c13Machine2(_i, _b, _m, r) { return AD1_GAMES.c13Machine(_i, _b, _m, { ...r, rg: 1 }); }
});
