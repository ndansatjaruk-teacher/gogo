/* =========================================================
   v359 (ผู้ใช้ขอ “ทำเลย” จากภาพตัวอย่าง): แบบฝึกหัดเสริม ป.1 บทที่ 6 เมืองแผนภูมิ (ด่าน 231–233)
   โครง Q.addPlay (p1ax.js) + ภาพ ART ของเกมหลัก · สุ่มใหม่ทุกครั้ง · ขยับเบา ๆ
   231 c6Lego  ตัวต่อ 4 สีกระจายบนพรม → แตะทีละชิ้นให้ไปต่อซ้อนบนแท่งสีเดียวกัน (สร้างแผนภูมิแนวตั้งเอง) → ถาม 3 ข้อ อ่านจำนวนแต่ละสี (v397: ไม่มีการเปรียบเทียบ)
   232 c6Spy   นักสืบแผนภูมิ: แผนภูมิรูปภาพแนวนอน/แนวตั้ง (กำหนดให้ 1 รูปแทน 1) → มากที่สุด น้อยที่สุด กี่หน่วย รวม ผลต่าง เรียงลำดับ · แตะแถวในแผนภูมิตอบได้ (tap คืน { pick })
   233 c6Tally ด่านนับรถ: รถจอดรอที่ไม้กั้นทีละคัน แตะป้ายสีเดียวกันเพื่อขีดรอยขีด → รอยขีดกลายเป็นแผนภูมิรูปภาพ → ตอบคำถาม
   ตอบผิดครั้งแรก = ภาพช่วย (เลขนับ เส้นจับคู่) · ครั้งที่สอง = วิธีคิดทีละขั้น · ไฟล์นี้อยู่หลัง p1fv.js ก่อน app/lessons.js
   ========================================================= */
const C6_COL = [['red', 'สีแดง'], ['yellow', 'สีเหลือง'], ['sky', 'สีฟ้า'], ['mint', 'สีเขียว']];
const c6Brick = (x, y, k, rot = 0) => `<g transform="rotate(${rot} ${x + 26} ${y + 11})"><rect x="${x + 7}" y="${y - 6}" width="13" height="8" rx="2.5" ${txL(k)}/><rect x="${x + 32}" y="${y - 6}" width="13" height="8" rx="2.5" ${txL(k)}/><rect x="${x}" y="${y}" width="52" height="22" rx="4" ${txL(k)}/><rect x="${x + 4}" y="${y + 3}" width="20" height="4" rx="2" fill="#fff" opacity=".45"/></g>`;
const c6Tally = (x, y, n, sc = 1) => { let s = '', xx = x; const bar = x0 => `<path d="M${x0} ${y + 4 * sc} v${26 * sc}" stroke="#2B2550" stroke-width="${3.2 * sc}" stroke-linecap="round"/>`;
  for (let g = 0; g < Math.floor(n / 5); g++) { for (let k = 0; k < 4; k++) s += bar(xx + (6 + k * 8) * sc); s += `<path d="M${xx} ${y + 26 * sc} L${xx + 38 * sc} ${y + 8 * sc}" stroke="#FF6F7D" stroke-width="${3.2 * sc}" stroke-linecap="round"/>`; xx += 52 * sc; }
  for (let k = 0; k < n % 5; k++) s += bar(xx + (6 + k * 8) * sc); return s; };
const c6Distinct = (n, lo, hi) => shuffle(range(lo, hi)).slice(0, n);
/* คำถามจากข้อมูล [{ n: ชื่อ, v: จำนวน }] — type: count most least diff sum ord · คืน { ask, ans, opts, hint(st), help: { tag: [แถว], cmp: [a, b], top: true } } */
function c6Q(type, D, u, what) {
  const by = [...D.map((d, i) => ({ ...d, i }))].sort((p, q) => q.v - p.v), L = D.map(d => d.n);
  if (type === 'count') { const d = pick(D), i = D.indexOf(d); return { ask: `${d.n}มีกี่${u}`, ans: d.v, opts: fvOpts(d.v, 1), help: { tag: [i] }, hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูแถว${d.n} นับรูปทีละรูป 1 รูปแทน 1 ${u}` : `นับรูปในแถว${d.n}` }; }
  if (type === 'most' || type === 'least') { const d = type === 'most' ? by[0] : by[by.length - 1]; return { ask: `${what}ใด${type === 'most' ? 'มากที่สุด' : 'น้อยที่สุด'} (แตะในแผนภูมิก็ได้)`, ans: d.n, opts: L, pickable: true, help: { top: true }, hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูเลขท้ายแต่ละแถว แล้วหาเลขที่${type === 'most' ? 'มาก' : 'น้อย'}ที่สุด` : `แถวที่${type === 'most' ? 'ยาว/สูง' : 'สั้น/เตี้ย'}ที่สุดคือ${type === 'most' ? 'มาก' : 'น้อย'}ที่สุด` }; }
  if (type === 'diff' || type === 'sum') { const i = rnd(0, D.length - 2), a = D[i].v >= D[i + 1].v ? i : i + 1, b = a === i ? i + 1 : i, A = D[a], B = D[b];
    if (type === 'diff') return { ask: `${A.n}มากกว่า${B.n}กี่${u}`, ans: A.v - B.v, opts: fvOpts(A.v - B.v, 1), help: { cmp: [a, b] }, hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: จับคู่รูปของ${A.n}กับ${B.n}ทีละคู่ → นับรูปที่ไม่มีคู่` : 'จับคู่ 1 ต่อ 1 แล้วนับรูปที่เกิน' };
    return { ask: `${A.n}กับ${B.n}รวมกันกี่${u}`, ans: A.v + B.v, opts: fvOpts(A.v + B.v, 2), help: { tag: [a, b] }, hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${A.n} ${A.v} → นับต่ออีก ${B.v} รูปของ${B.n}` : `นับรูปของ${A.n} แล้วนับต่อรูปของ${B.n}` }; }
  return null;
}
const c6Ord = (D, what) => { const by = [...D].sort((p, q) => q.v - p.v); return [0, 1, 2].map(k => ({ ask: `เรียงจากมากไปน้อย: อันดับที่ ${k + 1} คือ${what}ใด (แตะในแผนภูมิก็ได้)`, ans: by[k].n, opts: D.map(d => d.n), pickable: true, ord: k, help: { top: true }, hint: st => st.wrong >= 2 ? 'วิธีคิดทีละขั้น: ดูเลขท้ายแต่ละแถว เลือกเลขที่มากที่สุดในแถวที่ยังเหลือ' : 'แถวที่ยาว/สูงกว่า มีจำนวนมากกว่า' })); };

Object.assign(AD1_GEN, { c6Lego: i => [i, 0, i % 2], c6Spy: i => [i, 0, i % 3], c6Tally: i => [i, 0, i % 2] });

Object.assign(AD1_GAMES, {
  /* 231 แผนภูมิอย่างง่าย: ตัวต่อหลากสี */
  c6Lego(_a, _b, _m, r) { const lv = r.lv || 0, V = (() => { let v; do v = c6Distinct(4, 2, lv ? 7 : 6); while (v.reduce((p, q) => p + q, 0) > 20); return v; })(), CX = [334, 404, 474, 544], D = C6_COL.map(([, n], i) => ({ n, v: V[i] })), N = V.reduce((p, q) => p + q, 0);
    const slots = shuffle(range(0, 23)).slice(0, N), B = []; let t = 0; V.forEach((v, k) => { for (let j = 0; j < v; j++) { const s = slots[t++]; B.push({ k, x: 26 + (s % 4) * 60 + rnd(-5, 5), y: 104 + Math.floor(s / 4) * 36 + rnd(-3, 3), rot: rnd(-18, 18) }); } });
    const ix = shuffle([0, 1, 2, 3]).slice(0, 3), cq = i => ({ ask: `ตัวต่อ${D[i].n}มีกี่ชิ้น`, ans: D[i].v, opts: fvOpts(D[i].v, 1), help: { tag: [i] }, hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูแท่ง${D[i].n} นับตัวต่อจากล่างขึ้นบนทีละชิ้น` : `นับตัวต่อในแท่ง${D[i].n}` }),
      wq = i => ({ ask: `สีใดมีตัวต่อ ${D[i].v} ชิ้น`, ans: D[i].n, opts: D.map(d => d.n), help: { top: true }, hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: นับตัวต่อทีละแท่ง หาแท่งที่นับได้ ${D[i].v}` : `นับตัวต่อในแต่ละแท่ง หาแท่งที่มี ${D[i].v} ชิ้น` });
    const Qs = lv ? [cq(ix[0]), wq(ix[1]), cq(ix[2])] : ix.map(cq); /* v397 (ผู้ใช้ขอ): ด่าน 1 สร้างแผนภูมิแล้วอ่านจำนวนแต่ละสีเท่านั้น — ยังไม่เปรียบเทียบ (มากที่สุด มากกว่า รวม) */
    const pos = (k, j) => [CX[k] - 26, 266 - j * 24];
    return { ready: false, init(st) { st.on = []; st.last = -1; },
      ask: st => !st.ready ? `ตัวต่อกระจายเต็มห้อง! แตะทีละชิ้น ให้ไปต่อซ้อนกันบนแท่งสีเดียวกัน (วางแล้ว ${st.on.length} / ${N})` : Qs[Math.min(st.step, 2)].ask,
      hint: st => !st.ready ? 'แตะตัวต่อที่ยังอยู่บนพรมให้ครบทุกชิ้น' : Qs[Math.min(st.step, 2)].hint(st),
      draw(st) { const q = st.ready && !st.done ? Qs[st.step] : null, hp = q && st.help ? q.help : {};
        let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect y="250" width="600" height="90" fill="#F3E6C8"/>`;
        if (!st.ready) s += `<ellipse cx="146" cy="214" rx="140" ry="118" fill="#F2E8FB" stroke="#C9BEFF" stroke-width="2.4" stroke-dasharray="8 6"/>`; else s += p1Move('p1-bob', p1Art('rabbit', 130, 268, 110), -.6) + p1Move('p1-sway', p1Art('flowers', 40, 300, 44), -1.2);
        s += `<rect x="292" y="296" width="296" height="18" rx="5" ${txL('grey')}/>` + range(0, 11).map(i => `<rect x="${300 + i * 25}" y="291" width="12" height="6" rx="2" ${txL('grey')}/>`).join('') + `<rect x="318" y="14" width="250" height="34" rx="12" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(443, 37, 'จำนวนตัวต่อแต่ละสี', { s: 16, th: 1 }) +
          C6_COL.map(([k, n], i) => `<circle cx="${CX[i] - 24}" cy="322" r="6" fill="${PAL[k][1]}" stroke="${PAL[k][3]}" stroke-width="1.4"/>` + ad1T(CX[i] + 2, 328, n.replace('สี', ''), { s: 15, th: 1 })).join('');
        const cnt = [0, 0, 0, 0]; B.forEach((b, i) => { if (!st.on.includes(i)) return; });
        st.on.forEach(i => { const b = B[i], j = cnt[b.k]++, [x, y] = pos(b.k, j), br = c6Brick(x, y, C6_COL[b.k][0]); s += i === st.last ? `<g class="sx-fly" style="--fx:${b.x - x}px;--fy:${b.y - y}px">${br}</g>` : br; });
        B.forEach((b, i) => { if (st.on.includes(i)) return; s += `<g data-t="p${i}" class="ad1-tap"><rect x="${b.x - 4}" y="${b.y - 10}" width="60" height="34" fill="transparent"/>${c6Brick(b.x, b.y, C6_COL[b.k][0], b.rot)}</g>`; });
        if (!st.ready) s += `<rect x="64" y="20" width="168" height="34" rx="12" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(148, 43, `วางแล้ว ${st.on.length} / ${N} ชิ้น`, { s: 15, c: '#5E5883', th: 1 });
        if (hp.tag) { let c = 0; hp.tag.forEach(k => { for (let j = 0; j < V[k]; j++) { const [x, y] = pos(k, j); s += txTag(x + 60, y + 11, ++c); } }); }
        if (hp.top) V.forEach((v, k) => { s += txTag(CX[k], 266 - v * 24 - 8, v, '#F2AE2E'); });
        if (hp.cmp) { const [a, b] = hp.cmp, lo = Math.min(V[a], V[b]); for (let j = 0; j < lo; j++) { const y = 266 - j * 24 + 11, xa = CX[a] + (a < b ? 26 : -26), xb = CX[b] + (a < b ? -26 : 26); s += `<line x1="${xa}" y1="${y}" x2="${xb}" y2="${y}" stroke="#7E6ED6" stroke-width="2.6" stroke-dasharray="4 3"/>`; }
          for (let j = lo; j < V[a]; j++) { const [x, y] = pos(a, j); s += `<rect x="${x - 4}" y="${y - 9}" width="60" height="34" rx="8" fill="#FFE07A" opacity=".55"/>` + c6Brick(x, y, C6_COL[a][0]) + txTag(x + (a < b ? -8 : 60), y + 6, j - lo + 1, '#F2AE2E'); } }
        st.last = -1; return s; },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1); if (st.on.includes(i)) return; st.on.push(i); st.last = i; sfx.pop && sfx.pop(Math.min(st.on.length % 10, 9)); if (st.on.length === N) st.ready = true; },
      solve(st) { st.on = range(0, N - 1); }, steps: Qs.map(q => ({ ans: q.ans, opts: q.opts })), dots: () => [], doneMsg: () => `เก่งมาก! แดง ${V[0]} · เหลือง ${V[1]} · ฟ้า ${V[2]} · เขียว ${V[3]} ชิ้น` }; },

  /* 232 อ่านแผนภูมิรูปภาพ: นักสืบแผนภูมิ */
  c6Spy(_a, _b, _m, r) { const lv = r.lv || 0, who = pick(['แดง', 'มี', 'พร', 'สม']), names = shuffle(['ต้น', 'ฝน', 'บีม', 'ภูมิ', 'แพรว', 'ก้อง']).slice(0, 4);
    const TH = [{ t: `จำนวนมะม่วงที่ร้านป้า${who}ขายได้ใน 5 วัน`, L: ['วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์'], e: 'mango', u: 'ผล', w: 'วัน', o: 'h' },
      { t: 'จำนวนคุกกี้ที่เพื่อน ๆ อบได้', L: names, e: 'cookie', u: 'ชิ้น', w: 'ใคร', o: 'v' },
      { t: 'จำนวนนักเรียนที่ชอบสัตว์เลี้ยงแต่ละชนิด', L: ['แมว', 'หมา', 'กระต่าย', 'ปลา'], e: 'girl', u: 'คน', w: 'สัตว์', o: 'v' }][lv];
    const V = c6Distinct(TH.L.length, 2, TH.o === 'h' ? 8 : 7), D = TH.L.map((n, i) => ({ n, v: V[i] })), what = TH.w === 'ใคร' ? '' : TH.w;
    const Qs = lv === 0 ? [c6Q('most', D, TH.u, what || 'คน'), c6Q('diff', D, TH.u)] : lv === 1 ? [c6Q('count', D, TH.u), c6Q('sum', D, TH.u), c6Q('least', D, TH.u, 'ใคร')] : [...c6Ord(D, TH.w)];
    if (lv === 1) Qs[2].ask = 'ใครอบได้น้อยที่สุด (แตะในแผนภูมิก็ได้)';
    if (lv === 0) { Qs[0].ask = 'วันไหนขายมะม่วงได้มากที่สุด (แตะในแผนภูมิก็ได้)'; Qs[1].ask = Qs[1].ask.replace('มากกว่า', 'ขายได้มากกว่า'); }
    const H = TH.o === 'h', n = D.length, pos = (rI, i) => H ? [144 + i * 34, 58 + rI * 48 + 38] : [120 + rI * 84, 270 - i * 28], cell = H ? 32 : 30;
    return { ready: true, init(st) { st.badge = []; }, onStep(st) { const q = Qs[st.step - 1]; if (q && q.ord != null) st.badge.push(D.findIndex(d => d.n === q.ans)); },
      ask: st => Qs[Math.min(st.step, Qs.length - 1)].ask, hint: st => Qs[Math.min(st.step, Qs.length - 1)].hint(st),
      draw(st) { const q = !st.done ? Qs[st.step] : null, hp = q && st.help ? q.help : {}; let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect x="14" y="10" width="${H ? 420 : 440}" height="320" rx="18" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(H ? 224 : 234, 38, TH.t, { s: 16, th: 1 });
        D.forEach((d, rI) => { const band = H ? `<rect x="26" y="${58 + rI * 48}" width="396" height="44" rx="10" fill="${rI % 2 ? '#F7F5FB' : '#FFFDF8'}"/>` + ad1T(110, 58 + rI * 48 + 28, d.n, { s: 15, a: 'end', th: 1 }) : `<rect x="${120 + rI * 84 - 36}" y="56" width="72" height="228" rx="10" fill="${rI % 2 ? '#F7F5FB' : '#FFFDF8'}"/>` + ad1T(120 + rI * 84, 304, d.n, { s: 15, th: 1 });
          let items = ''; for (let i = 0; i < d.v; i++) { const [x, y] = pos(rI, i); items += p1Art(TH.e, x, y, cell); }
          s += `<g data-t="r${rI}" class="ad1-tap">${band}${items}</g>`; });
        if (H) s += `<line x1="120" y1="58" x2="120" y2="${58 + n * 48 - 4}" stroke="#DCD6EA" stroke-width="1.6"/>`; else s += `<line x1="70" y1="284" x2="${120 + (n - 1) * 84 + 44}" y2="284" stroke="#DCD6EA" stroke-width="1.6"/>`;
        s += ad1T(H ? 196 : 214, H ? 318 : 326, 'กำหนดให้', { s: 13, c: '#9C97B6', a: 'end', th: 1 }) + p1Art(TH.e, H ? 214 : 232, H ? 322 : 330, 20) + ad1T(H ? 228 : 246, H ? 318 : 326, `แทน 1 ${TH.u}`, { s: 13, c: '#9C97B6', a: 'start', th: 1 });
        st.badge.forEach((rI, k) => { const [x, y] = H ? [408, 58 + rI * 48 + 22] : [120 + rI * 84 + 26, 70]; s += `<circle cx="${x}" cy="${y}" r="14" fill="#7E6ED6"/>` + ad1T(x, y + 6, k + 1, { s: 15, c: '#fff' }); });
        if (hp.tag) { let c = 0; hp.tag.forEach(rI => { for (let i = 0; i < D[rI].v; i++) { const [x, y] = pos(rI, i); s += txTag(x + (H ? 0 : 22), y - cell + (H ? 4 : 14), ++c); } }); }
        if (hp.top) D.forEach((d, rI) => { if (st.badge.includes(rI)) return; const [x, y] = H ? [408, 58 + rI * 48 + 22] : [120 + rI * 84, 270 - d.v * 28 - 6]; s += txTag(x, y, d.v, '#F2AE2E'); });
        if (hp.cmp) { const [a, b] = hp.cmp, lo = Math.min(D[a].v, D[b].v); for (let i = 0; i < lo; i++) { const [xa, ya] = pos(a, i), [xb, yb] = pos(b, i); s += H ? `<line x1="${xa}" y1="${Math.min(ya, yb) + 2}" x2="${xb}" y2="${Math.max(ya, yb) - 30}" stroke="#7E6ED6" stroke-width="2.6"/>` : `<line x1="${Math.min(xa, xb) + 16}" y1="${ya - 14}" x2="${Math.max(xa, xb) - 16}" y2="${yb - 14}" stroke="#7E6ED6" stroke-width="2.6" stroke-dasharray="4 3"/>`; }
          for (let i = lo; i < D[a].v; i++) { const [x, y] = pos(a, i); s += `<circle cx="${x}" cy="${y - cell / 2}" r="${cell / 2 + 3}" fill="#FFE07A" opacity=".6"/>` + p1Art(TH.e, x, y, cell) + txTag(x + 12, y - cell, i - lo + 1, '#F2AE2E'); } }
        s += p1Move('p1-bob', p1Art('girl', 518, 160, 92), -1) + p1Move('p1-sway', `<g transform="translate(520 250)"><circle cx="0" cy="-26" r="30" fill="#CFE6FF" opacity=".6" stroke="#7E6ED6" stroke-width="7"/><path d="M21 -4 l24 26" stroke="#A87140" stroke-width="11" stroke-linecap="round"/></g>`, -2);
        if (st.done) s += ad1Bubble(518, 50, 150, 'คดีปิดแล้ว!');
        return s; },
      tap(t, st) { const q = Qs[st.step]; if (!q || !q.pickable) return 'ข้อนี้ตอบด้วยปุ่มด้านข้างนะ'; return { pick: D[+t.slice(1)].n }; },
      steps: Qs.map(q => ({ ans: q.ans, opts: q.opts, pick: !!q.pickable })), dots: () => [], doneMsg: () => 'ถูกต้อง! นักสืบอ่านแผนภูมิได้เก่งมาก' }; },

  /* 233 รอยขีดกับแผนภูมิรูปภาพ: ด่านนับรถ */
  c6Tally(_a, _b, _m, r) { const lv = r.lv || 0, K = [['sky', 'สีฟ้า'], ['coral', 'สีแดง'], ['mint', 'สีเขียว']], V = c6Distinct(3, 2, 7), N = V.reduce((p, q) => p + q, 0), seq = shuffle(V.flatMap((v, k) => Array(v).fill(k)));
    const D = K.map(([, n], i) => ({ n: 'รถ' + n, v: V[i] })), Qs = lv ? [c6Q('least', D, 'คัน', 'รถสี'), c6Q('diff', D, 'คัน'), c6Q('count', D, 'คัน')] : [c6Q('count', D, 'คัน'), c6Q('most', D, 'คัน', 'รถสี'), { ask: 'รถผ่านด่านทั้งหมดกี่คัน', ans: N, opts: fvOpts(N, 2), help: { tag: [0, 1, 2] }, hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${V[0]} คัน นับต่ออีก ${V[1]} แล้วอีก ${V[2]}` : 'นับรถทุกแถวต่อกันไป' }];
    Qs.forEach(q => { q.opts = q.opts.map(o => typeof o === 'string' ? o.replace('รถ', '') : o); if (typeof q.ans === 'string') q.ans = q.ans.replace('รถ', ''); q.ask = q.ask.replace('รถสีใด', 'รถสีไหน').replace(' (แตะในแผนภูมิก็ได้)', ''); });
    return { ready: false, init(st) { st.k = 0; st.mv = false; },
      ask: st => !st.ready ? `รถคันที่ ${st.k + 1} จาก ${N} จอดรอที่ไม้กั้น แตะป้ายสีเดียวกับรถ เพื่อขีดรอยขีด 1 ขีด` : Qs[Math.min(st.step, 2)].ask,
      hint: st => !st.ready ? 'ดูสีรถที่จอดรอ แล้วแตะป้ายสีเดียวกัน' : Qs[Math.min(st.step, 2)].hint(st),
      draw(st) { let s = ''; const got = [0, 1, 2].map(k => seq.slice(0, st.k).filter(x => x === k).length);
        if (!st.ready) {
          s += `<rect width="600" height="340" fill="#EAF4FF"/><rect y="176" width="600" height="164" fill="#D8EFC4"/><rect y="200" width="600" height="72" fill="#D7D3E4"/><line x1="0" y1="236" x2="600" y2="236" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/>`;
          K.forEach(([k, n], i) => { const x = 16 + i * 196; s += `<g data-t="t${i}" class="ad1-tap"><rect x="${x}" y="14" width="184" height="104" rx="16" fill="#FFFDF8" stroke="${PAL[k][3]}" stroke-width="2.4"/>` + p1Art('car', x + 34, 64, 50, { tint: ['coral', k] }) + ad1T(x + 34, 92, n, { s: 14, th: 1 }) + c6Tally(x + 68, 34, got[i]) + '</g>'; });
          if (st.mv) { const pk = seq[st.k - 1]; s += `<g class="tx-pop">` + ad1T(16 + pk * 196 + 160, 34, '+1', { s: 18, c: '#E04D5E' }) + '</g>'; }
          s += `<rect x="350" y="150" width="10" height="70" rx="3" ${txL('grey')}/><g transform="rotate(-8 355 160)"><rect x="355" y="152" width="150" height="12" rx="6" fill="#FFFDF8" stroke="#E5505E" stroke-width="2"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${365 + i * 28}" y="152" width="14" height="12" fill="#E5505E"/>`).join('') + '</g>';
          if (st.mv) s += `<g class="fv-away">${p1Art('car', 300, 248, 86, { tint: ['coral', K[seq[st.k - 1]][0]] })}</g>`;
          [0, 1, 2].forEach(j => { const c = seq[st.k + j]; if (c == null) return; const x = [300, 190, 92][j], car = p1Art('car', x, 248, j ? 70 : 86, { tint: ['coral', K[c][0]] }); s += j === 0 ? (st.mv ? `<g class="tx-drive">${car}</g>` : p1Move('p1-bob', car, -.4)) : car; });
          s += `<rect x="420" y="290" width="164" height="34" rx="12" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(502, 313, `รถคันที่ ${st.k + 1} จาก ${N}`, { s: 15, c: '#5E5883', th: 1 }) + p1Move('p1-sway', p1Art('tree', 560, 190, 70), -1.6);
          st.mv = false; return s; }
        const q = !st.done ? Qs[st.step] : null, hp = q && st.help ? q.help : {};
        s += `<rect width="600" height="340" fill="#F4F8FF"/>` + ad1T(300, 30, 'จำนวนรถแต่ละสีที่ผ่านด่าน', { s: 17, th: 1 }) + `<rect x="14" y="48" width="162" height="246" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/><rect x="214" y="48" width="372" height="246" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(95, 74, 'รอยขีด', { s: 14, c: '#9C97B6', th: 1 }) + ad1T(400, 74, 'แผนภูมิรูปภาพ', { s: 14, c: '#9C97B6', th: 1 });
        const first = st.pc <= 1 && st.step === 0;
        K.forEach(([k, n], rI) => { const y = 90 + rI * 66; s += ad1T(60, y + 28, n, { s: 15, th: 1 }) + c6Tally(96, y + 6, V[rI], .62) + `<path d="M182 ${y + 22} h24" stroke="#7E6ED6" stroke-width="3"/><path d="M200 ${y + 16} l7 6 l-7 6" stroke="#7E6ED6" stroke-width="3" fill="none"/>` + ad1T(270, y + 28, n, { s: 15, th: 1, a: 'end' });
          for (let i = 0; i < V[rI]; i++) { const car = p1Art('car', 302 + i * 40, y + 40, 40, { tint: ['coral', k] }); s += first ? `<g class="sx-in" style="--fx:-40px;--fy:0px;animation-delay:${(rI * .3 + i * .08).toFixed(2)}s">${car}</g>` : car; } });
        s += ad1T(400, 318, 'กำหนดให้ 1 คัน แทนรถ 1 คัน', { s: 14, c: '#9C97B6', th: 1 });
        if (hp.tag) { let c = 0; hp.tag.forEach(rI => { for (let i = 0; i < V[rI]; i++) s += txTag(302 + i * 40, 90 + rI * 66 + 8, ++c); }); }
        if (hp.top) V.forEach((v, rI) => { s += txTag(302 + v * 40, 90 + rI * 66 + 24, v, '#F2AE2E'); });
        if (hp.cmp) { const [a, b] = hp.cmp, lo = Math.min(V[a], V[b]); for (let i = 0; i < lo; i++) s += `<line x1="${302 + i * 40}" y1="${90 + Math.min(a, b) * 66 + 44}" x2="${302 + i * 40}" y2="${90 + Math.max(a, b) * 66 + 14}" stroke="#7E6ED6" stroke-width="2.6"/>`;
          for (let i = lo; i < V[a]; i++) s += `<circle cx="${302 + i * 40}" cy="${90 + a * 66 + 28}" r="22" fill="#FFE07A" opacity=".55"/>` + p1Art('car', 302 + i * 40, 90 + a * 66 + 40, 40, { tint: ['coral', K[a][0]] }) + txTag(302 + i * 40 + 14, 90 + a * 66 + 6, i - lo + 1, '#F2AE2E'); }
        return s; },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1), c = seq[st.k]; if (i !== c) return `รถคันนี้${K[c][1]} แตะป้าย${K[c][1]}นะ`; st.k++; st.mv = true; sfx.pop && sfx.pop(Math.min(st.k % 10, 9)); if (st.k === N) st.ready = true; },
      solve(st) { st.k = N; }, key: st => 't' + seq[st.k], steps: Qs.map(q => ({ ans: q.ans, opts: q.opts })), dots: () => [],
      doneMsg: () => `เก่งมาก! ฟ้า ${V[0]} · แดง ${V[1]} · เขียว ${V[2]} คัน` }; }
});
