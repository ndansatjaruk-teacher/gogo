/* =========================================================
   v368 (ผู้ใช้ขอ “จัดทำเกมเสริมของเมืองบวกร้อย ออกแบบเกมสนุก เล่นเสริมความเข้าใจ”): แบบฝึกหัดเสริม ป.1 บทที่ 12 การบวกที่ผลบวกไม่เกิน 100 (ด่าน 301–305)
   โครง Q.addPlay (p1ax.js) + ภาพ ART ของเกมหลัก · สุ่มใหม่ทุกครั้ง · ขยับเบา ๆ · ชื่อบนสุดใช้คำนำหน้า bq
   301 c12Bead   ร้านลูกปัด: พวงละ 10 + เม็ดเดี่ยว แตะโหลหยิบเพิ่มทีละเม็ด (หน่วยรวมกับหน่วย สิบเท่าเดิม) → ทั้งหมดกี่เม็ด
       c12Hop    กระต่ายกระโดดนับต่อบนเส้นจำนวน (ในสิบเดียวกัน) → แตะเลขที่หยุด
   302 c12Pack   ร้านดินสอมัดละ 10: รวมมัด (สิบ + สิบ) → รวมแท่งเดี่ยว (หน่วย + หน่วย) → ทั้งหมด
       c12Chart  ล่าสมบัติบนตารางร้อย: บวกสิบ = ลงทีละแถว → บวกหน่วย = ไปทางขวา → แตะช่องที่หยุด
   303 c12Crate  ส้มลังละ 10: ส้มนอกลังเกิน 10 → แตะใส่ลังใหม่ให้ครบ 10 (การทด) → ทั้งหมดกี่ผล
       c12Ten    กระโดดให้ถึงสิบถัดไปก่อน (ทำสิบ) → เหลืออีกกี่ก้าว → ผลบวก
   304 c12Align  ตั้งหลักให้ตรง: แตะแบบที่ตั้งบวกถูก (ตัวลวง: เลขหนึ่งหลักอยู่หลักสิบ / เลื่อนหลัก) → ผลบวก
       c12Robot  หุ่นยนต์บวกหลัก: บล็อกแยกถังหลักหน่วย/หลักสิบ บวกหลักหน่วยก่อน แล้วหลักสิบ
   305 c12Carry  ตั้งบวกมีทด: หลักหน่วยเกิน 9 → เขียนหน่วย ทด 1 (10 ก้อนรวมเป็น 1 แท่งย้ายไปหลักสิบ) → หลักสิบ + ตัวทด
       c12Fix    ตรวจการบ้านของมะลิ: ถูก / ลืมบวกตัวทด / เขียนผลหลักหน่วยสองหลัก → ผลบวกที่ถูก
   ตัวเลขไม่เกิน 100 · ไฟล์นี้อยู่หลัง p1ms.js ก่อน app/lessons.js
   ========================================================= */
const bqOpts = (ans, cand, lo = 0, hi = 100) => { const o = [ans]; [...cand, ans + 1, ans - 1, ans + 10, ans - 10, ans + 2, ans - 2].forEach(v => { if (o.length < 4 && v >= lo && v <= hi && !o.includes(v)) o.push(v); }); return o.sort((a, b) => a - b); };
const bqCard = (x, y, w, hh, f = '#FFFDF8', s = '#DCD6EA') => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14" fill="${f}" stroke="${s}" stroke-width="2"/>`;
const bqGlow = (x, y, w, hh) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="none" stroke="#F2AE2E" stroke-width="4" stroke-dasharray="9 6" class="gx-pulse"/>`;
const bqDone = (x, y, w, t) => `<g class="tx-pop">${ad1Bubble(x, y, w, t)}</g>`;
const bqBead = (x, y, k, r = 7.5) => `<circle cx="${x}" cy="${y}" r="${r}" ${txF(k)}/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .28}" fill="#fff" opacity=".7"/>`;
const bqPencil = (x, y, k, hh = 46) => `<rect x="${x}" y="${y + 8}" width="5" height="${hh - 8}" rx="1.5" ${txF(k)}/><path d="M${x} ${y + 8} l2.5 -8 l2.5 8 z" fill="#F3D9B1" stroke="${PAL.tan[3]}" stroke-width="1"/>`;
const bqPack = (x, y) => { let s = ''; for (let i = 0; i < 10; i++) s += bqPencil(x + i * 3.4, y, ['coral', 'sky', 'mint', 'yellow', 'lilac'][i % 5]); return s + `<rect x="${x - 2}" y="${y + 26}" width="40" height="8" rx="3" fill="#E5505E" stroke="#B83242" stroke-width="1.2"/>`; };
const bqOrange = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g-orange)" stroke="${PAL.orange[3]}" stroke-width="1.4"/><path d="M${x} ${y - r} q3 -6 8 -6" stroke="#3C8D3A" stroke-width="2" fill="none"/>`;
const bqCrate = (x, y, n = 10, done = false) => { let s = `<rect x="${x}" y="${y}" width="74" height="40" rx="5" fill="#E8C48F" stroke="#A8783D" stroke-width="2"/><path d="M${x} ${y + 20} h74" stroke="#A8783D" stroke-width="1.2" opacity=".5"/>`;
  for (let i = 0; i < n; i++) s += bqOrange(x + 9 + (i % 5) * 14, y + 11 + Math.floor(i / 5) * 18, 6.5); return s + (done ? gxOK(x + 70, y + 2, 9) : ''); };
/* เส้นจำนวน: ค่า v0..v1 ที่ x(v) · แตะเลขได้ (data-t="n{v}") */
const bqLine = (v0, v1, X, y, o = {}) => { let s = `<path d="M${X(v0) - 18} ${y} H${X(v1) + 18}" stroke="#5E5883" stroke-width="3" stroke-linecap="round"/>`;
  for (let v = v0; v <= v1; v++) { const x = X(v), big = v % 10 === 0, hot = o.hot === v;
    s += `<g data-t="n${v}" class="ad1-tap"><rect x="${x - 13}" y="${y - 22}" width="26" height="56" fill="#fff" opacity="0"/><path d="M${x} ${y - (big ? 12 : 8)} V${y + (big ? 12 : 8)}" stroke="#5E5883" stroke-width="${big ? 3 : 2}"/>`
      + (hot ? `<circle cx="${x}" cy="${y + 26}" r="15" fill="#FFF1C9" stroke="#F2AE2E" stroke-width="2.4"/>` : '') + ad1T(x, y + 32, v, { s: big ? 15 : 13, c: big ? '#2B2550' : '#5E5883' }) + '</g>'; } return s; };
const bqArc = (x0, x1, y, lab, col = '#F08A24', dash = false, hh = 34) => `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y - hh - Math.abs(x1 - x0) * .18} ${x1} ${y}" fill="none" stroke="${col}" stroke-width="3" ${dash ? 'stroke-dasharray="6 5"' : ''}/><path d="M${x1 - 7 * Math.sign(x1 - x0 || 1)} ${y - 8} L${x1} ${y} L${x1 - 9 * Math.sign(x1 - x0 || 1)} ${y + 2}" fill="none" stroke="${col}" stroke-width="3"/>` + (lab ? ad1T((x0 + x1) / 2, y - hh - Math.abs(x1 - x0) * .09 - 8, lab, { s: 14, c: col }) : '');
/* ตั้งบวก: ตัวเลขเรียงตามหลัก (x ของหลักสิบ หลักหน่วย) */
const bqDig = (x, y, d, o = {}) => d === '' || d == null ? '' : ad1T(x, y, d, { s: o.s || 40, c: o.c || '#2B2550' });
function bqVert(x0, y0, a, b, o = {}) { const XT = x0 + 70, XU = x0 + 120, dg = n => [n >= 10 ? Math.floor(n / 10) % 10 : '', n % 10];
  let s = '';
  if (o.col != null) s += `<rect x="${(o.col ? XU : XT) - 24}" y="${y0 - 38}" width="48" height="${o.res ? 166 : 120}" rx="10" fill="#FFF1C9" stroke="#F2AE2E" stroke-width="2.4"/>`;
  const hy = 'carry' in o ? y0 - 86 : y0 - 46; /* v377 มีช่องตัวทด: ยกป้ายหลักขึ้น ไม่ให้ทับตัวทด */
  s += ad1T(XT, hy, 'สิบ', { s: 13, c: '#7E6ED6', th: 1 }) + ad1T(XU, hy, 'หน่วย', { s: 13, c: '#7E6ED6', th: 1 });
  const [at, au] = dg(a), [bt, bu] = dg(b); s += bqDig(XT, y0, at) + bqDig(XU, y0, au) + bqDig(XT, y0 + 52, bt) + bqDig(XU, y0 + 52, bu) + ad1T(x0 + 22, y0 + 52, o.op || '+', { s: 36, c: '#5E5883' });
  if (o.carry) s += `<g class="${o.carryNew ? 'tx-pop' : ''}"><rect x="${XT - 13}" y="${y0 - 76}" width="26" height="26" rx="6" fill="#FDE4E7" stroke="#E5505E" stroke-width="2"/>${ad1T(XT, y0 - 56, '1', { s: 20, c: '#E5505E' })}</g>`;
  s += `<path d="M${x0 + 6} ${y0 + 70} H${XU + 32}" stroke="#2B2550" stroke-width="3"/>`;
  if (o.boxes) { [XT, XU].forEach((x, i) => { const v = i ? o.ru : o.rt; s += `<rect x="${x - 22}" y="${y0 + 82}" width="44" height="48" rx="8" fill="${v != null ? '#DDF5EA' : '#fff'}" stroke="${v != null ? '#2FBF8C' : '#C9C3DD'}" stroke-width="2" stroke-dasharray="${v != null ? '' : '5 4'}"/>` + (v != null ? bqDig(x, y0 + 121, v, { s: 34, c: '#1E9C70' }) : ad1T(x, y0 + 116, '?', { s: 24, c: '#C9C3DD' })); }); }
  return s; }
/* ถังบล็อก: แท่งสิบ (แนวตั้ง 10 ก้อน) + ก้อนหน่วย */
const bqRods = (x, y, n, k, z = 11) => { let s = ''; for (let i = 0; i < n; i++) s += rhRod(x + i * (z + 3), y, k, z); return s; };
const bqCubes = (x, y, n, k, z = 13, per = 5) => { let s = ''; for (let i = 0; i < n; i++) s += rhCube(x + (i % per) * (z + 3), y + Math.floor(i / per) * (z + 3), k, z); return s; };

Object.assign(AD1_GEN, { c12Bead: i => [i, 0, i % 3], c12Hop: i => [i, 0, i % 3], c12Pack: i => [i, 0, i % 3], c12Chart: i => [i, 0, i % 3], c12Crate: i => [i, 0, i % 3], c12Ten: i => [i, 0, i % 3], c12Align: i => [i, 0, i % 3], c12Robot: i => [i, 0, i % 3], c12Carry: i => [i, 0, i % 3], c12Fix: i => [i, 0, i % 3] });

Object.assign(AD1_GAMES, {
  /* 301 ร้านลูกปัด: พวงละ 10 กับเม็ดเดี่ยว แตะโหลหยิบเพิ่มทีละเม็ด */
  c12Bead(_i, _b, _m, r) { const lv = r.lv || 0, t = rnd(2, lv ? 8 : 5), u = rnd(0, lv ? 6 : 3), b = rnd(2, Math.min(9 - u, lv === 2 ? 9 : 5)), a = t * 10 + u, N = a + b, BX = k => 44 + k * 32;
    return { ready: false, init(st) { st.n = 0; st.last = 0; },
      ask: st => !st.ready ? `แม่ค้ามีลูกปัด ${a} เม็ด แตะโหลเพื่อหยิบลูกปัดเพิ่มทีละเม็ด (หยิบแล้ว ${st.n}/${b})` : `${a} + ${b} — ตอนนี้มีลูกปัดทั้งหมดกี่เม็ด`,
      hint: st => !st.ready ? 'แตะโหลลูกปัดด้านขวา หยิบทีละเม็ดไปวางในถาด' : st.wrong >= 2 ? `วิธีคิดทีละขั้น: พวงละ 10 มี ${t} พวง = ${t * 10} (เท่าเดิม) → เม็ดเดี่ยว ${u} + ${b} = ${u + b} → ${t * 10} กับ ${u + b} = ${N}` : 'พวงละ 10 เท่าเดิม นับเม็ดเดี่ยวในถาดรวมกัน',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7F0"/><rect x="18" y="36" width="${Math.max(140, t * 30 + 30)}" height="12" rx="6" fill="#B98A52" stroke="#8A5F30" stroke-width="1.6"/>` + ad1T(Math.max(140, t * 30 + 30) / 2 + 18, 26, 'พวงละ 10 เม็ด', { s: 14, c: '#7E6ED6', th: 1 });
        for (let i = 0; i < t; i++) { const x = 36 + i * 30; s += `<path d="M${x} 46 V${58 + 9 * 17}" stroke="#8A5F30" stroke-width="1.4"/>`; for (let j = 0; j < 10; j++) s += bqBead(x, 60 + j * 17, i % 2 ? 'pink' : 'sky'); if (st.help && st.wrong >= 2) s += ad1T(x, 236, (i + 1) * 10, { s: 12, c: '#7E6ED6' }); }
        s += `<rect x="20" y="248" width="${Math.max(300, BX(u + b - 1) + 24)}" height="72" rx="14" fill="#FFF1C9" stroke="#E0B45C" stroke-width="2"/>` + ad1T(30, 266, 'ถาดเม็ดเดี่ยว', { s: 12, c: '#A8783D', th: 1, a: 'start' });
        for (let k = 0; k < u + st.n; k++) { const x = BX(k), nw = k >= u, bead = bqBead(x, 290, nw ? 'coral' : 'yellow', 10);
          s += nw && k === u + st.last - 1 && st.last ? `<g class="sx-in" style="--fx:${470 - x}px;--fy:-30px">${bead}</g>` : bead; s += ad1T(x, 314, k + 1, { s: 11, c: nw ? '#C2412F' : '#A8783D' }); }
        const left = b - st.n; s += `<g data-t="jar" class="ad1-tap"><path d="M432 168 h96 v14 q14 6 14 26 v80 q0 20 -20 20 h-84 q-20 0 -20 -20 v-80 q0 -20 14 -26 z" fill="#E8F3FF" fill-opacity=".85" stroke="#8FB7DE" stroke-width="2.4"/><rect x="426" y="156" width="108" height="16" rx="6" ${txF('lilac')}/>`;
        for (let k = 0; k < left; k++) s += bqBead(452 + (k % 4) * 18, 284 - Math.floor(k / 4) * 18, 'coral', 8); s += '</g>' + ad1T(480, 146, left ? `เหลือ ${left} เม็ด` : 'หยิบครบแล้ว', { s: 14, c: '#C2412F', th: 1 });
        if (!st.ready && (st.help || st.n === 0)) s += bqGlow(414, 150, 132, 160);
        s += bqCard(370, 14, 214, 112) + ad1T(477, 44, `มี ${a} เม็ด`, { s: 20, c: '#2B2550', th: 1 }) + ad1T(477, 72, `${t} พวง กับ ${u} เม็ด`, { s: 15, c: '#5E5883', th: 1 }) + ad1T(477, 104, `หยิบเพิ่ม ${b} เม็ด`, { s: 16, c: '#C2412F', th: 1 });
        s += p1Move('p1-bob', p1Art('girl', 572, 330, 70), -.5);
        if (st.done) s += bqDone(186, 150, 170, `${a} + ${b} = ${N}`); st.last = 0; return s; },
      tap(id, st) { if (st.ready || id !== 'jar') return; st.n++; st.last = st.n; sfx.pop && sfx.pop(st.n + 2); if (st.n === b) { st.ready = true; st.note = `หยิบครบ ${b} เม็ดแล้ว — เม็ดเดี่ยวในถาดมี ${u + b} เม็ด`; } },
      solve(st) { st.n = b; }, key: () => 'jar',
      steps: [{ ans: N, opts: bqOpts(N, [N + 10, (u + b) * 10 + t <= 100 && (u + b) * 10 + t !== N ? (u + b) * 10 + t : N - 1, a + b * 10 <= 100 ? a + b * 10 : N + 2]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${t} พวงเท่าเดิม เม็ดเดี่ยว ${u} + ${b} = ${u + b} → ${a} + ${b} = ${N}` }; },

  /* 301 กระต่ายกระโดดนับต่อบนเส้นจำนวน */
  c12Hop(_i, _b, _m, r) { const lv = r.lv || 0, T0 = 10 * rnd(lv ? 2 : 1, 8), u = rnd(0, 5), b = rnd(2, Math.min(9 - u, lv ? 9 - u : 4)), a = T0 + u, N = a + b, X = v => 50 + (v - T0) * 50, Y = 236;
    return { ready: true, init() { },
      ask: st => st.done ? 'ถึงแล้ว!' : `${a} + ${b}: กระต่ายอยู่ที่ ${a} กระโดดไปข้างหน้า ${b} ช่อง หยุดที่เลขอะไร (แตะบนเส้นหรือเลือกคำตอบ)`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: เริ่มที่ ${a} นับต่อ ${range(1, b).map(k => a + k).join(', ')} → หยุดที่ ${N}` : `เริ่มที่ ${a} แล้วนับต่อไปอีก ${b} ช่อง (อย่านับ ${a} ด้วย)`,
      draw(st) { let s = p1Sky({ ground: 300 }) + bqCard(110, 12, 380, 46) + ad1T(300, 42, `เริ่มที่ ${a} กระโดดไปข้างหน้า ${b} ช่อง`, { s: 18, c: '#2B2550', th: 1 });
        s += `<rect x="20" y="${Y - 30}" width="560" height="84" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + bqLine(T0, T0 + 10, X, Y, { hot: st.done ? N : null });
        s += `<g transform="translate(${X(T0 + 10) - 6} ${Y - 26})">${p1Art('carrot', 0, 0, 40)}</g>`;
        if (st.help || st.done) for (let k = 0; k < b; k++) s += bqArc(X(a + k), X(a + k + 1), Y - 14, st.wrong >= 2 || st.done ? '+1' : '', st.done ? '#2FBF8C' : '#F08A24', !st.done, 26);
        const rx = X(st.done ? N : a); s += p1Move('p1-bob', p1Art('rabbit', rx, Y - (st.help || st.done ? 64 : 14), 62), -.3);
        if (!st.done) s += `<circle cx="${X(a)}" cy="${Y}" r="7" fill="#F08A24" stroke="#fff" stroke-width="2"/>`;
        if (st.done) s += bqDone(300, 102, 190, `${a} + ${b} = ${N}`); return s; },
      tap(id, st) { if (st.done) return; return { pick: +id.slice(1) }; }, key: () => `n${N}`,
      steps: [{ ans: N, opts: bqOpts(N, [N + 1 <= T0 + 10 ? N + 1 : N - 2, N - 1, N + 10]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} นับต่อไปอีก ${b} ได้ ${N}` }; },

  /* 302 ร้านดินสอมัดละ 10: รวมมัด → รวมแท่งเดี่ยว → ทั้งหมด */
  c12Pack(_i, _b, _m, r) { const lv = r.lv || 0, p = rnd(1, 4), q = rnd(1, lv ? 5 : 4), rr = rnd(1, Math.min(4, 9 - p)), s2 = rnd(1, Math.min(lv ? 9 - q : 4, 9 - q)), a = p * 10 + q, b = rr * 10 + s2, N = a + b, T = (p + rr) * 10, U = q + s2;
    return { ready: true, init(st) { st.last = -1; }, onStep(st) { st.last = st.step; },
      ask: st => st.step === 0 ? `กล่องหนึ่งมีดินสอ ${a} แท่ง อีกกล่องมี ${b} แท่ง — รวม<b>มัดละ 10</b> ของสองกล่อง ได้ดินสอกี่แท่ง`.replace(/<[^>]+>/g, '') : st.step === 1 ? 'ดินสอแท่งเดี่ยว (ไม่ได้มัด) ของสองกล่องรวมกันได้กี่แท่ง' : st.done ? 'ครบแล้ว!' : `${T} กับ ${U} — ${a} + ${b} ได้ดินสอทั้งหมดกี่แท่ง`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: มัดในกล่องแรก ${p} มัด กล่องที่สอง ${rr} มัด รวม ${p + rr} มัด = ${T} แท่ง` : 'นับมัดของทั้งสองกล่อง แล้วนับทีละ 10') : st.step === 1 ? `แท่งเดี่ยว ${q} + ${s2}` : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: มัดรวม ${T} → แท่งเดี่ยวรวม ${U} → ${T} + ${U} = ${N}` : `สิบรวมได้ ${T} หน่วยรวมได้ ${U}`),
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/>`, packsMoved = st.step >= 1, looseMoved = st.step >= 2;
        const box = (x, n, m, lab, k) => { let g = `<rect x="${x}" y="58" width="178" height="190" rx="14" ${txL(k)}/>` + bqCard(x + 30, 22, 118, 32) + ad1T(x + 89, 45, lab, { s: 17, c: '#2B2550', th: 1 });
          for (let i = 0; i < n; i++) g += `<g opacity="${packsMoved ? .18 : 1}">${bqPack(x + 12 + i * 42, 72)}</g>`; for (let i = 0; i < m; i++) g += `<g opacity="${looseMoved ? .18 : 1}">${bqPencil(x + 16 + i * 18, 176, ['coral', 'sky', 'mint', 'yellow', 'lilac'][i % 5], 54)}</g>`;
          if (!st.done && st.step === 0) g += bqGlow(x + 6, 66, 166, 64); if (!st.done && st.step === 1) g += bqGlow(x + 6, 166, 166, 70); return g; };
        s += box(14, p, q, `${a} แท่ง`, 'sky') + box(206, rr, s2, `${b} แท่ง`, 'pink');
        s += `<rect x="398" y="58" width="190" height="262" rx="14" fill="#FFFDF8" stroke="#8E7CF0" stroke-width="2.4" stroke-dasharray="${packsMoved ? '' : '8 6'}"/>` + ad1T(493, 45, 'ตะกร้ารวม', { s: 16, c: '#7E6ED6', th: 1 });
        if (packsMoved) { for (let i = 0; i < p + rr; i++) { const pk = bqPack(410 + (i % 4) * 44, 70 + Math.floor(i / 4) * 52); s += st.last === 1 ? `<g class="sx-in" style="--fx:${(i < p ? -360 : -170)}px;--fy:0px">${pk}</g>` : pk; } s += txBadge(493, 186, `${T}`, '#8E7CF0'); }
        if (looseMoved) { for (let i = 0; i < U; i++) { const pc = bqPencil(412 + i * 18, 216, ['coral', 'sky', 'mint', 'yellow', 'lilac'][i % 5], 54); s += st.last === 2 ? `<g class="sx-in" style="--fx:-200px;--fy:0px">${pc}</g>` : pc; } s += txBadge(493, 296, `${U}`, '#F2AE2E'); }
        if (st.done) s += bqDone(300, 296, 220, `${T} + ${U} = ${N}`); st.last = -1; return s; },
      steps: [{ ans: T, opts: bqOpts(T, [p + rr, T + 10, T - 10]) }, { ans: U, opts: bqOpts(U, [U * 10 <= 100 ? U * 10 : U + 2, U + 1, U - 1], 0, 99) }, { ans: N, opts: bqOpts(N, [U * 10 + (p + rr) <= 100 && U * 10 + p + rr !== N ? U * 10 + p + rr : N + 2, N + 10, N - 10]) }], dots: () => [], doneMsg: () => `ถูกต้อง! สิบรวม ${T} หน่วยรวม ${U} → ${a} + ${b} = ${N}` }; },

  /* 302 ล่าสมบัติบนตารางร้อย: บวกสิบ = ลงแถว · บวกหน่วย = ไปทางขวา */
  c12Chart(_i, _b, _m, r) { const lv = r.lv || 0, u = rnd(1, lv ? 5 : 4), t = rnd(1, lv ? 5 : 3), a = t * 10 + u, R = rnd(1, Math.min(lv === 2 ? 4 : 3, 8 - t)), S = rnd(1, Math.min(9 - u, lv ? 5 : 3)), b = R * 10 + S, M = a + R * 10, N = a + b, C = 28, X0 = 16, Y0 = 24;
    const cx = n => X0 + ((n - 1) % 10) * C + C / 2, cy = n => Y0 + Math.floor((n - 1) / 10) * C + C / 2;
    return { ready: true, init() { },
      ask: st => st.done ? 'เจอสมบัติแล้ว!' : st.step === 0 ? `เริ่มที่ ${a} บวก ${b} — บวก ${R * 10} ก่อน: ลงไป ${R} แถว แตะช่องที่หยุด` : `แล้วบวก ${S}: ไปทางขวา ${S} ช่อง แตะช่องที่มีสมบัติ`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ลง 1 แถว = บวก 10 → ${range(1, R).map(k => a + k * 10).join(' → ')}` : 'ลง 1 แถว = บวก 10 หลักหน่วยเท่าเดิม') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: จาก ${M} ไปทางขวาทีละช่อง ${range(1, S).map(k => M + k).join(', ')}` : `ไปทางขวา 1 ช่อง = บวก 1 (ไป ${S} ช่อง)`),
      draw(st) { let s = `<rect width="600" height="340" fill="#F2FAF0"/><rect x="${X0 - 6}" y="${Y0 - 6}" width="${10 * C + 12}" height="${10 * C + 12}" rx="10" fill="#FFF6DC" stroke="#D9B26A" stroke-width="2"/>`;
        const trail = [a, ...range(1, st.step >= 1 ? R : 0).map(k => a + k * 10), ...range(1, st.step >= 2 ? S : 0).map(k => M + k)];
        for (let n = 1; n <= 100; n++) { const x = X0 + ((n - 1) % 10) * C, y = Y0 + Math.floor((n - 1) / 10) * C, on = trail.includes(n), end = st.done && n === N;
          s += `<g data-t="n${n}" class="ad1-tap"><rect x="${x + 1}" y="${y + 1}" width="${C - 2}" height="${C - 2}" rx="4" fill="${end ? '#FFE08A' : on ? '#DDF5EA' : '#fff'}" stroke="${on ? '#2FBF8C' : '#EFE6CF'}" stroke-width="${on ? 1.8 : 1}"/>${ad1T(x + C / 2, y + C / 2 + 5, n, { s: 11, c: on ? '#1E9C70' : '#6B6390' })}</g>`; }
        if (st.step >= 1) s += `<path pointer-events="none" d="M${cx(a) + 9} ${cy(a)} V${cy(M)}" stroke="#2FBF8C" stroke-width="3" stroke-dasharray="5 4"/><path pointer-events="none" d="M${cx(a) + 3} ${cy(M) - 7} l6 7 l6 -7" fill="none" stroke="#2FBF8C" stroke-width="3"/>`;
        if (st.step >= 2) s += `<path pointer-events="none" d="M${cx(M)} ${cy(M) + 9} H${cx(N)}" stroke="#F08A24" stroke-width="3" stroke-dasharray="5 4"/>`;
        s += `<circle cx="${cx(a)}" cy="${cy(a)}" r="12" fill="none" stroke="#E5505E" stroke-width="3"/>`;
        if (st.done) s += `<g class="tx-pop" pointer-events="none">${p1Art('star', cx(N), cy(N) + 12, 30)}</g>`;
        s += bqCard(318, 16, 270, 190) + ad1T(453, 44, 'แผนที่ขุมทรัพย์', { s: 17, c: '#7E6ED6', th: 1 }) + ad1T(453, 76, `${a} + ${b}`, { s: 26 }) + ad1T(453, 104, `${b} = ${R * 10} + ${S}`, { s: 16, c: '#5E5883' });
        const row = (y, t2, on, cur) => `<rect x="332" y="${y - 20}" width="242" height="32" rx="10" fill="${on ? '#DDF5EA' : cur ? '#FFF1C9' : '#F5F2FB'}"/>` + ad1T(453, y + 2, t2, { s: 15, c: on ? '#1E9C70' : '#2B2550', th: 1 });
        s += row(140, `① +${R * 10}: ลง ${R} แถว${st.step >= 1 ? ` → ${M}` : ''}`, st.step >= 1, st.step === 0) + row(180, `② +${S}: ไปขวา ${S} ช่อง${st.done ? ` → ${N}` : ''}`, st.done, st.step === 1);
        s += p1Move('p1-bob', p1Art('chick', 470, 320, 80), -.3);
        if (st.done) s += bqDone(453, 250, 190, `${a} + ${b} = ${N}`); return s; },
      tap(id, st) { if (st.done) return; return { pick: +id.slice(1) }; }, key: st => `n${st.step ? N : M}`,
      steps: [{ ans: M, opts: bqOpts(M, [a + R, M + 1, M - 10 > 0 ? M - 10 : M + 2]) }, { ans: N, opts: bqOpts(N, [N + 10 <= 100 ? N + 10 : N - 2, N - 1, M + S * 10 <= 100 && S * 10 + M !== N ? M + S * 10 : N + 2]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} + ${R * 10} = ${M} แล้ว + ${S} = ${N}` }; },

  /* 303 ส้มลังละ 10: ส้มนอกลังเกิน 10 → ใส่ลังใหม่ให้ครบ 10 (การทด) */
  c12Crate(_i, _b, _m, r) { const lv = r.lv || 0, t = rnd(1, lv ? 7 : 4), u = rnd(lv ? 3 : 5, 9), b = rnd(Math.max(2, 10 - u + (lv ? 1 : 0)), 9), a = t * 10 + u, N = a + b, L = u + b, OX = k => 372 + (k % 6) * 34, OY = k => 196 + Math.floor(k / 6) * 34;
    return { ready: false, init(st) { st.in = []; st.last = -1; },
      ask: st => !st.ready ? `มีส้ม ${a} ผล ซื้อเพิ่ม ${b} ผล — ส้มนอกลังมี ${L} ผล แตะส้มใส่ลังใหม่ให้ครบ 10 ผล (${st.in.length}/10)` : `ตอนนี้มี ${t + 1} ลัง กับอีก ${L - 10} ผล — ${a} + ${b} ได้ส้มทั้งหมดกี่ผล`,
      hint: st => !st.ready ? 'แตะส้มบนโต๊ะทีละผล ใส่ลังเปล่าจนครบ 10 ผล' : st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${u} + ${b} = ${L} → 10 ผลเป็นลังใหม่ 1 ลัง เหลือ ${L - 10} ผล → ${t + 1} ลัง กับ ${L - 10} ผล = ${N}` : `ลังเพิ่มขึ้น 1 ลัง (ทด 1 สิบ) อย่าลืมนับลังใหม่`,
      draw(st) { let s = p1Sky({ ground: 250 }) + `<rect x="352" y="172" width="236" height="${OY(L - 1) - 172 + 30}" rx="12" fill="#C99A62" stroke="#8A5F30" stroke-width="2"/>` + ad1T(470, 166, 'ส้มนอกลัง', { s: 14, c: '#8A5F30', th: 1 });
        for (let i = 0; i < t; i++) s += bqCrate(16 + (i % 2) * 82, 216 - Math.floor(i / 2) * 46);
        s += ad1T(97, 278, `${t} ลัง`, { s: 15, c: '#8A5F30', th: 1 }) + bqCard(14, 14, 186, 50) + ad1T(107, 46, `${a} + ${b} = ?`, { s: 24 });
        const full = st.in.length === 10, nx = 220, ny = 150; s += full ? (st.last === 10 ? `<g class="tx-pop">${bqCrate(nx, ny + 14, 10, true)}</g>` : bqCrate(nx, ny + 14, 10, true)) : `<rect x="${nx}" y="${ny + 14}" width="74" height="40" rx="5" fill="#F6E2C2" stroke="#A8783D" stroke-width="2" stroke-dasharray="6 4"/>`;
        if (!full) for (let i = 0; i < 10; i++) { const x = nx + 9 + (i % 5) * 14, y = ny + 25 + Math.floor(i / 5) * 18; s += i < st.in.length ? (i === st.in.length - 1 && st.last >= 0 ? `<g class="sx-in" style="--fx:${OX(st.last) - x}px;--fy:${OY(st.last) - y}px">${bqOrange(x, y, 6.5)}</g>` : bqOrange(x, y, 6.5)) : `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#C9A57A" stroke-dasharray="2 2"/>`; }
        s += ad1T(257, ny + 4, full ? 'ลังใหม่ครบ 10!' : `ลังใหม่ ${st.in.length}/10`, { s: 15, c: full ? '#1E9C70' : '#A8783D', th: 1 });
        for (let k = 0; k < L; k++) if (!st.in.includes(k)) { const hot = st.help && !st.ready && st.wrong >= 1; s += `<g data-t="o${k}" class="ad1-tap">${bqOrange(OX(k), OY(k), 13)}${k < u ? '' : `<circle cx="${OX(k) + 10}" cy="${OY(k) - 10}" r="5" fill="#2FBF8C"/>`}</g>`; void hot; }
        s += ad1T(470, OY(L - 1) + 50 > 336 ? 336 : OY(L - 1) + 50, `มีอยู่ ${u} ผล + ซื้อเพิ่ม ${b} ผล (จุดเขียว)`, { s: 12, c: '#5E5883', th: 1 });
        s += p1Move('p1-bob', p1Art('girl', 316, 252, 70), -.6);
        if (st.done) s += bqDone(300, 100, 230, `${t + 1} ลัง กับ ${L - 10} ผล = ${N}`); st.last = -1; return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (st.in.includes(k)) return; st.in.push(k); st.last = k; sfx.pop && sfx.pop(st.in.length + 2); if (st.in.length === 10) { st.ready = true; st.last = 10; st.note = `ครบ 10 ผล ได้ลังใหม่ 1 ลัง เหลือส้มนอกลัง ${L - 10} ผล`; } },
      solve(st) { st.in = range(0, 9); }, key: st => 'o' + range(0, L - 1).find(k => !st.in.includes(k)),
      steps: [{ ans: N, opts: bqOpts(N, [N - 10, N + 10 <= 100 ? N + 10 : N - 1, t * 10 + L <= 100 && t * 10 + L !== N ? N + 1 : N - 2]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${u} + ${b} = ${L} → ทด 1 ลัง → ${a} + ${b} = ${N}` }; },

  /* 303 กระโดดให้ถึงสิบถัดไปก่อน */
  c12Ten(_i, _b, _m, r) { const lv = r.lv || 0, t = rnd(1, 7), u = rnd(lv ? 5 : 7, 9), k1 = 10 - u, b = rnd(k1 + 1, 9), k2 = b - k1, a = t * 10 + u, T1 = (t + 1) * 10, N = a + b, V0 = t * 10, X = v => 44 + (v - V0) * 25.6, Y = 250;
    return { ready: true, init() { },
      ask: st => st.done ? 'ถึงแล้ว!' : st.step === 0 ? `${a} + ${b}: กระโดดให้ถึง ${T1} ก่อน ต้องกระโดดกี่ก้าว` : st.step === 1 ? `ใช้ไปแล้ว ${k1} ก้าว จากทั้งหมด ${b} ก้าว เหลืออีกกี่ก้าว` : `${T1} + ${k2} = ? ดังนั้น ${a} + ${b} เท่ากับเท่าไร`,
      hint: st => st.step === 0 ? `นับจาก ${a} ไป ${T1}: ${range(1, k1).map(k => a + k).join(', ')}` : st.step === 1 ? `${b} ก้าว ใช้ไป ${k1} ก้าว → ${b} − ${k1}` : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${a} → ${T1} (+${k1}) → ${T1} + ${k2} = ${N}` : `ถึง ${T1} แล้วนับต่ออีก ${k2}`),
      draw(st) { let s = p1Sky({ ground: 312 }) + bqCard(150, 12, 300, 48) + ad1T(300, 45, `${a} + ${b} = ?`, { s: 26 });
        s += `<rect x="16" y="${Y - 34}" width="568" height="86" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>`;
        let line = `<path d="M${X(V0) - 14} ${Y} H${X(V0 + 20) + 14}" stroke="#5E5883" stroke-width="3"/>`;
        for (let v = V0; v <= V0 + 20; v++) { const x = X(v), big = v % 10 === 0; line += `<path d="M${x} ${Y - (big ? 12 : 7)} V${Y + (big ? 12 : 7)}" stroke="#5E5883" stroke-width="${big ? 3 : 1.8}"/>` + ad1T(x, Y + 30, v, { s: big ? 14 : 11, c: v === T1 ? '#E5505E' : big ? '#2B2550' : '#6B6390' }); }
        s += line + `<rect x="${X(T1) - 16}" y="${Y + 14}" width="32" height="24" rx="8" fill="none" stroke="#E5505E" stroke-width="2"/>`;
        if (st.step >= 1) s += bqArc(X(a), X(T1), Y - 14, `+${k1}`, '#F08A24', false, 40); else if (st.help) s += bqArc(X(a), X(T1), Y - 14, '', '#F08A24', true, 40);
        if (st.step >= 2) s += bqArc(X(T1), X(N), Y - 14, `+${k2}`, '#2FBF8C', false, 40);
        const at = st.step === 0 ? a : st.step === 1 ? T1 : st.done ? N : T1; s += p1Move('p1-bob', p1Art('rabbit', X(at), Y - 72, 56), -.3) + `<circle cx="${X(a)}" cy="${Y}" r="6" fill="#F08A24" stroke="#fff" stroke-width="2"/>`;
        s += bqCard(462, 74, 122, 92) + ad1T(523, 100, `${b} ก้าว`, { s: 16, c: '#5E5883', th: 1 }) + ad1T(523, 130, st.step >= 2 ? `${k1} + ${k2}` : st.step === 1 ? `${k1} + ?` : '? + ?', { s: 22, c: st.step >= 2 ? '#1E9C70' : '#2B2550' }) + ad1T(523, 154, 'ถึงสิบ + ที่เหลือ', { s: 11, c: '#6B6390', th: 1 });
        if (st.done) s += bqDone(300, 106, 230, `${a} + ${b} = ${N}`); return s; },
      steps: [{ ans: k1, opts: bqOpts(k1, [u, k1 + 1, k1 - 1], 1, 9) }, { ans: k2, opts: bqOpts(k2, [b, k2 + 1, k1], 1, 9) }, { ans: N, opts: bqOpts(N, [N - 10, N + 1, T1 + b <= 100 && T1 + b !== N ? T1 + b : N - 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} + ${k1} = ${T1} แล้ว + ${k2} = ${N}` }; },

  /* 304 ตั้งหลักให้ตรง: แตะแบบที่ถูก แล้วหาผลบวก */
  c12Align(_i, _b, _m, r) { const lv = r.lv || 0, B = 10 * rnd(1, 8) + rnd(0, 7), s1 = rnd(1, 9 - B % 10), first = lv === 1 ? 's' : lv === 0 ? 'b' : pick(['b', 's']), x = first === 'b' ? B : s1, y = first === 'b' ? s1 : B, N = B + s1, LAB = ['แบบ ก', 'แบบ ข', 'แบบ ค'];
    const kinds = shuffle(['ok', 'smallTens', 'bigLeft']), ok = kinds.indexOf('ok'), wrongSum = B + s1 * 10;
    const lay = (cx, kind) => { const C = [cx - 44, cx, cx + 44], put = (n, row, shift) => { const d = String(n).split(''), y0 = 120 + row * 44; return d.map((c, i) => ad1T(C[3 - d.length + i - shift], y0, c, { s: 30 })).join(''); };
      const rows = first === 'b' ? [[B, kind === 'bigLeft' ? 1 : 0], [s1, kind === 'smallTens' ? 1 : 0]] : [[s1, kind === 'smallTens' ? 1 : 0], [B, kind === 'bigLeft' ? 1 : 0]];
      return C.slice(1).map((c, i) => `<rect x="${c - 19}" y="84" width="38" height="100" rx="8" fill="${i ? '#FFF1C9' : '#E8F3FF'}" opacity=".7"/>`).join('') + ad1T(C[1], 78, 'สิบ', { s: 11, c: '#7E6ED6', th: 1 }) + ad1T(C[2], 78, 'หน่วย', { s: 11, c: '#7E6ED6', th: 1 })
        + put(rows[0][0], 0, rows[0][1]) + put(rows[1][0], 1, rows[1][1]) + ad1T(cx - 74, 164, '+', { s: 28, c: '#5E5883' }) + `<path d="M${cx - 80} 178 H${cx + 66}" stroke="#2B2550" stroke-width="2.6"/>`; };
    return { ready: true, init() { },
      ask: st => st.done ? 'ถูกต้อง!' : st.step === 0 ? `ตั้งบวก ${x} + ${y} แบบไหนถูกต้อง (แตะแบบที่ถูก)` : `ตั้งบวก${LAB[ok]}ถูกต้อง — ${x} + ${y} ได้เท่าไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${s1} เป็นจำนวนหนึ่งหลัก ต้องอยู่หลักหน่วย ตรงกับ ${B % 10} ของ ${B} · ${B} ต้องอยู่หลักสิบและหลักหน่วยพอดี` : 'หลักหน่วยต้องตรงกับหลักหน่วย หลักสิบตรงกับหลักสิบ') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: หลักหน่วย ${B % 10} + ${s1} = ${B % 10 + s1} หลักสิบ ${Math.floor(B / 10)} → ${N}` : 'บวกหลักหน่วยก่อน แล้วเขียนหลักสิบลงมา'),
      draw(st) { let s = `<rect width="600" height="340" fill="#F7F3FF"/>`;
        kinds.forEach((kd, i) => { const cx = 112 + i * 188, on = st.step >= 1 && i === ok, fade = st.step >= 1 && i !== ok;
          s += `<g data-t="L${i}" class="ad1-tap" opacity="${fade ? .35 : 1}"><rect x="${cx - 92}" y="40" width="184" height="190" rx="16" fill="#fff" stroke="${on ? '#2FBF8C' : '#DCD6EA'}" stroke-width="${on ? 4 : 2}"/>${ad1T(cx, 30, LAB[i], { s: 16, c: '#7E6ED6', th: 1 })}${lay(cx + 8, kd)}</g>`;
          if (on && st.done) s += String(N).split('').map((c, j) => ad1T(cx + 8 + 44 * (j + 2 - String(N).length), 214, c, { s: 30, c: '#1E9C70' })).join('');
          if (on) s += gxOK(cx + 80, 48, 12); if (kd !== 'ok' && st.step >= 1) s += ad1T(cx, 252, kd === 'smallTens' ? `${s1} อยู่ผิดหลัก` : `${B} เลื่อนหลัก`, { s: 13, c: '#E5505E', th: 1 }); });
        s += p1Move('p1-bob', p1Art('teddy', 300, 336, 70), -.4);
        if (st.done) s += bqDone(470, 296, 200, `${x} + ${y} = ${N}`); return s; },
      tap(id, st) { if (st.done || st.step > 0) return; return { pick: LAB[+id.slice(1)] }; }, key: () => `L${ok}`,
      steps: [{ ans: LAB[ok], opts: LAB.slice(), wide: true }, { ans: N, opts: bqOpts(N, [wrongSum <= 100 ? wrongSum : N + 2, N + 1, N - 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! หลักตรงกัน ${x} + ${y} = ${N}` }; },

  /* 304 หุ่นยนต์บวกหลัก: บล็อกแยกถัง บวกหลักหน่วยก่อน แล้วหลักสิบ */
  c12Robot(_i, _b, _m, r) { const lv = r.lv || 0, t1 = rnd(1, lv ? 6 : 7), u1 = rnd(0, 6), u2 = rnd(1, 9 - u1), t2 = lv === 0 ? 0 : rnd(1, 8 - t1 > 0 ? Math.min(4, 8 - t1) : 1), a = t1 * 10 + u1, b = t2 * 10 + u2, N = a + b;
    return { ready: true, init() { },
      ask: st => st.done ? 'หุ่นยนต์บวกเสร็จแล้ว!' : st.step === 0 ? `ตั้งบวก ${a} + ${b}: บวกหลักหน่วยก่อน ${u1} + ${u2} = ?` : t2 ? `หลักสิบ ${t1} + ${t2} = ?` : `หลักสิบมีแค่ ${t1} ของ ${a} (ไม่มีอะไรมาบวก) เขียนเลขอะไร`,
      hint: st => st.step === 0 ? `นับก้อนหน่วยในถังหลักหน่วย: ${u1} + ${u2}` : t2 ? `นับแท่งสิบในถังหลักสิบ: ${t1} + ${t2}` : `${b} เป็นเลขหนึ่งหลัก หลักสิบของผลบวกจึงเป็น ${t1}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#EEF4FF"/>` + bqCard(14, 14, 250, 312, '#FFFDF8');
        s += bqVert(40, 120, a, b, { col: st.done ? null : st.step === 0 ? 1 : 0, boxes: true, res: true, ru: st.step >= 1 ? (u1 + u2) : null, rt: st.done ? t1 + t2 : null });
        s += `<rect x="280" y="40" width="300" height="280" rx="22" ${txL('grey')}/><circle cx="430" cy="34" r="14" ${txF('red')}/>` + ad1T(430, 72, 'หุ่นยนต์บวกหลัก', { s: 15, c: '#fff', th: 1 });
        const bin = (x, lab, hot) => `<rect x="${x}" y="88" width="132" height="216" rx="12" fill="#fff" stroke="${hot ? '#F2AE2E' : '#C9C3DD'}" stroke-width="${hot ? 3.4 : 2}"/>` + ad1T(x + 66, 108, lab, { s: 14, c: '#7E6ED6', th: 1 });
        s += bin(296, 'หลักสิบ', !st.done && st.step === 1) + bin(444, 'หลักหน่วย', !st.done && st.step === 0);
        s += bqRods(306, 120, t1, 'sky', 10) + bqRods(306 + t1 * 13 + 6, 120, t2, 'orange', 10);
        s += bqCubes(456, 122, u1, 'sky', 14) + bqCubes(456, 200, u2, 'orange', 14);
        if (st.step >= 1) s += txBadge(510, 286, u1 + u2, '#2FBF8C'); if (st.done) s += txBadge(362, 286, t1 + t2, '#2FBF8C');
        s += ad1T(430, 334, `สีฟ้า = ${a}   สีส้ม = ${b}`, { s: 12, c: '#5E5883', th: 1 });
        if (st.done) s += bqDone(140, 300, 200, `${a} + ${b} = ${N}`); return s; },
      steps: [{ ans: u1 + u2, opts: bqOpts(u1 + u2, [u1 + u2 + 1, u1 + u2 - 1 >= 0 ? u1 + u2 - 1 : 2, t1 + u2 <= 9 ? t1 + u2 : 3], 0, 9) }, { ans: t1 + t2, opts: bqOpts(t1 + t2, [t1 + t2 + 1, t1 + t2 - 1, t1 + u2 <= 9 && t1 + u2 !== t1 + t2 ? t1 + u2 : t1 + t2 + 2], 1, 9) }], dots: () => [], doneMsg: () => `ถูกต้อง! หน่วย ${u1} + ${u2} = ${u1 + u2} สิบ ${t1}${t2 ? ` + ${t2}` : ''} = ${t1 + t2} → ${N}` }; },

  /* 305 ตั้งบวกมีทด: หลักหน่วยเกิน 9 → เขียนหน่วย ทด 1 */
  c12Carry(_i, _b, _m, r) { const lv = r.lv || 0, u1 = rnd(3, 9), u2 = rnd(Math.max(10 - u1, 2), 9), t1 = rnd(1, lv ? 6 : 8), t2 = lv === 0 ? 0 : rnd(1, Math.max(1, 8 - t1)), a = t1 * 10 + u1, b = t2 * 10 + u2, S = u1 + u2, N = a + b;
    const right = `เขียน ${S % 10} ทด 1`, O = [...new Set([right, `เขียน ${S}`, `เขียน 1 ทด ${S % 10}`, `เขียน ${S % 10} ไม่ทด`])].slice(0, 3);
    return { ready: true, init(st) { st.fresh = 0; }, onStep(st) { if (st.step === 1) st.fresh = 1; },
      ask: st => st.done ? 'ถูกต้อง!' : st.step === 0 ? `${a} + ${b}: หลักหน่วย ${u1} + ${u2} = ${S} เกิน 9 ต้องเขียนอย่างไร` : `หลักสิบ ${t1}${t2 ? ` + ${t2}` : ''} + 1 (ตัวทด) = ?`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${S} = 1 สิบ กับ ${S % 10} หน่วย → เขียน ${S % 10} ในหลักหน่วย ทด 1 ไปหลักสิบ` : `${S} มี 10 ก้อนรวมเป็น 1 แท่งสิบได้`) : `อย่าลืมตัวทด: ${t1}${t2 ? ` + ${t2}` : ''} + 1`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EE"/>` + bqCard(14, 14, 250, 312, '#FFFDF8');
        s += bqVert(40, 128, a, b, { col: st.done ? null : st.step === 0 ? 1 : 0, boxes: true, res: true, carry: st.step >= 1, carryNew: st.fresh, ru: st.step >= 1 ? S % 10 : null, rt: st.done ? t1 + t2 + 1 : null });
        const bin = (x, lab, hot) => `<rect x="${x}" y="40" width="148" height="262" rx="14" fill="#fff" stroke="${hot ? '#F2AE2E' : '#C9C3DD'}" stroke-width="${hot ? 3.4 : 2}"/>` + ad1T(x + 74, 62, lab, { s: 14, c: '#7E6ED6', th: 1 });
        s += bin(280, 'หลักสิบ', !st.done && st.step === 1) + bin(440, 'หลักหน่วย', !st.done && st.step === 0);
        s += bqRods(292, 80, t1, 'sky', 10) + bqRods(292 + t1 * 13 + 6, 80, t2, 'orange', 10);
        const moved = st.step >= 1, RX = 298 + (t1 + t2) * 13 + 8, rod = rhRod(RX, 80, 'mint', 10);
        if (moved) s += st.fresh ? `<g class="sx-in" style="--fx:${452 - RX}px;--fy:0px">${rod}</g>` : rod; if (moved) s += ad1T(RX + 5, 200, '+1', { s: 15, c: '#1E9C70' });
        const cube = (i, k) => { const x = 452 + (i % 5) * 26, y = 80 + Math.floor(i / 5) * 26; return rhCube(x, y, k, 20); };
        for (let i = 0; i < S; i++) { if (moved && i < 10) continue; s += cube(moved ? i - 10 : i, i < u1 ? 'sky' : 'orange'); }
        if (!moved) s += `<rect x="446" y="74" width="134" height="58" rx="10" fill="none" stroke="#2FBF8C" stroke-width="2.6" stroke-dasharray="6 4"/>` + ad1T(514, 150, 'ครบ 10 ก้อน', { s: 13, c: '#1E9C70', th: 1 });
        if (moved) s += txBadge(514, 280, S % 10, '#2FBF8C'); if (st.done) s += txBadge(354, 280, t1 + t2 + 1, '#2FBF8C');
        s += ad1T(440, 330, `สีฟ้า = ${a}   สีส้ม = ${b}`, { s: 12, c: '#5E5883', th: 1 });
        if (st.done) s += bqDone(140, 300, 200, `${a} + ${b} = ${N}`); st.fresh = 0; return s; },
      steps: [{ ans: right, opts: O, wide: true }, { ans: t1 + t2 + 1, opts: bqOpts(t1 + t2 + 1, [t1 + t2, t1 + t2 + 2], 1, 9) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${right} หลักสิบ ${t1}${t2 ? ` + ${t2}` : ''} + 1 = ${t1 + t2 + 1} → ${N}` }; },

  /* 305 ตรวจการบ้านของมะลิ */
  c12Fix(_i, _b, _m, r) { const ty = pick(['forgot', 'wrote2', 'ok']), u1 = rnd(3, 9), u2 = rnd(Math.max(10 - u1, 2), 9), t1 = rnd(1, 5), t2 = rnd(1, Math.max(1, 7 - t1)), a = t1 * 10 + u1, b = t2 * 10 + u2, S = u1 + u2, N = a + b;
    const shown = ty === 'ok' ? String(N) : ty === 'forgot' ? String(N - 10) : `${t1 + t2}${S}`, LAB = { ok: 'ถูกต้อง', forgot: 'ผิด: ลืมบวกตัวทด', wrote2: 'ผิด: เขียนผลหลักหน่วยสองหลัก' };
    return { ready: true, init() { },
      ask: st => st.done ? 'ตรวจเสร็จแล้ว!' : st.step === 0 ? `มะลิตั้งบวก ${a} + ${b} — ผลที่มะลิเขียนถูกหรือผิด ผิดเพราะอะไร` : `ผลบวกที่ถูกต้องของ ${a} + ${b} คือเท่าไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: หลักหน่วย ${u1} + ${u2} = ${S} → เขียน ${S % 10} ทด 1 → หลักสิบ ${t1} + ${t2} + 1 = ${t1 + t2 + 1} → ${N} แล้วเทียบกับ ${shown}` : 'ลองตั้งบวกเอง แล้วเทียบกับของมะลิ') : `เขียน ${S % 10} ทด 1 แล้วหลักสิบ ${t1} + ${t2} + 1`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect x="24" y="22" width="300" height="296" rx="10" fill="#FFFEF6" stroke="#D8D0B8" stroke-width="2"/>`;
        for (let y = 62; y < 310; y += 30) s += `<path d="M34 ${y} H314" stroke="#DCE8F6" stroke-width="1.4"/>`;
        s += `<path d="M64 22 V318" stroke="#F2B8C2" stroke-width="2"/>` + ad1T(180, 50, 'การบ้านของมะลิ', { s: 16, c: '#7E6ED6', th: 1 });
        const XT = 170, XU = 218, put = (n, y, c = '#3A4E8C') => { const d = String(n).split(''); return d.map((ch, i) => ad1T(XU - 48 * (d.length - 1 - i), y, ch, { s: 38, c })).join(''); };
        s += put(a, 120) + put(b, 172) + ad1T(110, 172, '+', { s: 34, c: '#3A4E8C' }) + `<path d="M100 190 H250" stroke="#3A4E8C" stroke-width="3"/>` + put(shown, 240);
        if (ty === 'ok') s += ad1T(XU - 48, 84, '1', { s: 18, c: '#3A4E8C' }); void XT;
        if (st.step >= 1) { s += ty === 'ok' ? gxOK(290, 230, 20) : `<g class="tx-pop"><ellipse cx="${ty === 'wrote2' ? XU - 48 : XU - 48}" cy="226" rx="${ty === 'wrote2' ? 84 : 30}" ry="30" fill="none" stroke="#E5505E" stroke-width="3.4"/></g>` + ad1T(178, 290, ty === 'forgot' ? 'ลืมบวก 1 ที่ทดไป' : 'หลักหน่วยเขียนได้ตัวเดียว', { s: 15, c: '#E5505E', th: 1 }); }
        s += p1Move('p1-bob', p1Art('girl', 470, 300, 140), -.4) + bqCard(372, 22, 200, 70) + ad1T(472, 52, 'ช่วยตรวจหน่อยนะ', { s: 16, c: '#2B2550', th: 1 }) + ad1T(472, 78, 'ถูกหรือผิด?', { s: 14, c: '#5E5883', th: 1 });
        if (st.done) s += bqDone(472, 132, 190, `${a} + ${b} = ${N}`); return s; },
      steps: [{ ans: LAB[ty], opts: [LAB.ok, LAB.forgot, LAB.wrote2], wide: true }, { ans: N, opts: bqOpts(N, [N - 10, N + 10 <= 100 ? N + 10 : N - 1, N + 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} + ${b} = ${N}` }; }
});
