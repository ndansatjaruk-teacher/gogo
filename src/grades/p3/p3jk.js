/* =========================================================
   v395 แบบฝึกหัดเสริม (เกมเชาวน์) ป.3 บทที่ 7 การคูณ (ด่าน 1381–1389) · ธีมป่าดิบชื้น · Q.addPlay · คำนำหน้า j3k · ชนิดเกม c3k*
   1381 c3kCrate  ขนลังกล้วยขึ้นรถ: ลังละ 100 / 1,000 ให้ได้ตามจำนวน (เกิน = ผิด) · ลังใหญ่ผสมลังเล็ก
   1382–1384 c3kMul3a/c3kMul3b/c3kMul4  ตั้งคูณ (1 หลัก × 3 หลัก / 4 หลัก): แตะแป้นเติมผลคูณจากหลักหน่วย (ตัวทดขึ้นเอง) · ด่านยาก ใบไม้บังเลขในตัวตั้ง
   1385 c3kTen    คูณด้วย 10 20 … 90: เรียงการ์ด “× 4” แล้ว “× 10” → ผลคูณทีละขั้น
   1386 c3kArea   แปลงผักป่า: แตะแปลงย่อย 4 ชิ้นเพื่อดูพื้นที่ แล้วรวม (2 หลัก × 2 หลัก)
   1387 c3kMul22  ตั้งคูณ 2 หลัก × 2 หลัก: เติมผลบวกของสองแถว · เติมแถว × หลักสิบ (มี 0 รองรับ) · เติมทั้งสองแถว
   1388 c3kLock   แม่กุญแจหีบสมบัติ: หมุนวงล้อทีละหลักให้ □ × 6 = 2,400 เป็นจริง
   1389 c3kStory  รถขนมะพร้าว: แตะบรรทุกทีละคัน → ประโยคสัญลักษณ์ → คำตอบ (ด่านยาก 2 ขั้น)
   ไฟล์นี้อยู่หลัง p3kd.js · ตัวเลขไม่เกิน 100,000
   ========================================================= */
const j3kD = (n, c) => Math.floor(n / 10 ** c) % 10;
/* ตารางเลขชิดขวา: R = [{ n: ตัวเลข, op: '×' | '+', line: true }] · B = [[แถว, หลัก]] ลำดับช่องที่ต้องเติม · zero = [[แถว, หลัก]] ช่อง 0 รองรับ (สีจาง) */
function j3kGrid(R, B, st, o = {}) { const g = Math.min(50, 236 / R.length), X = c => 450 - c * 50, Y = r => 50 + g * .3 + r * g, W = Math.max(...R.map(r => String(r.n).length)); let s = `<rect x="${X(W - 1) - 76}" y="16" width="${W * 50 + 100}" height="${R.length * g + 22}" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>`;
  R.forEach((row, r) => { const L = String(row.n).length; if (row.op) s += ad1T(X(W - 1) - 52, Y(r) + 12, row.op, { s: 30, c: '#C2185B' }); if (row.line) s += `<path d="M${X(W - 1) - 66} ${Y(r) + g * .5} H${X(0) + 26}" stroke="#2B2550" stroke-width="3.5"/>`;
    for (let c = 0; c < L; c++) { const bi = B.findIndex(b => b[0] === r && b[1] === c), d = j3kD(row.n, c), x = X(c), y = Y(r), z = (o.zero || []).some(b => b[0] === r && b[1] === c);
      if (bi >= 0 && bi >= st.k) s += `<rect x="${x - 21}" y="${y - 22}" width="42" height="42" rx="8" fill="${bi === st.k ? '#FFF0B8' : '#fff'}" stroke="${bi === st.k ? '#E5A92E' : '#C9C3E3'}" stroke-width="${bi === st.k ? 3.5 : 2}" stroke-dasharray="${bi === st.k ? '' : '5 4'}"/>` + (o.leaf && r < (o.leafRows || 1) ? p1Art('leaf', x + 12, y - 4, 20) : '');
      else s += ad1T(x, y + 11, d, { s: 30, c: z ? '#B9B3D3' : bi >= 0 ? '#1E7A55' : '#2B2550' }); } });
  if (st.k < B.length) for (let d = 0; d < 10; d++) s += `<g data-t="k${d}" class="ad1-tap"><rect x="${54 + d * 50}" y="290" width="44" height="44" rx="10" fill="#EEF6FF" stroke="#2F7BC0" stroke-width="2.5"/>${ad1T(76 + d * 50, 321, d, { s: 22, c: '#1F5F94' })}</g>`;
  return s; }
/* เกมเติมตาราง: คืน tap/key/draw ที่ใช้ร่วม */
function j3kFill(R, B, hintOf, o = {}) { const want = k => j3kD(R[B[k][0]].n, B[k][1]);
  return { tap(id, st) { if (st.ready) return; const d = +id.slice(1); if (d !== want(st.k)) return { bad: hintOf(B[st.k]) }; st.k++; sfx.pop && sfx.pop(st.k % 8 + 2); if (st.k === B.length) st.ready = true; },
    key: st => 'k' + want(st.k), draw: st => j3kGrid(R, B, st, o) }; }
const j3kRes = (row, n) => [...Array(String(n).length).keys()].map(c => [row, c]);
/* คำใบ้หลักของ A × b */
const j3kHint = (A, b, c) => { let cin = 0; for (let k = 0; k < c; k++) cin = Math.floor((j3kD(A, k) * b + cin) / 10); const p = j3kD(A, c) * b + cin; return c >= String(A).length ? `ตัวทดที่เหลือ ${cin}` : `${j3kD(A, c)} × ${b}${cin ? ` + ${cin} (ทด)` : ''} = ${p}${p >= 10 ? ` เขียน ${p % 10} ทด ${Math.floor(p / 10)}` : ''}`; };

Object.assign(AD1_GEN, Object.fromEntries(['c3kCrate', 'c3kMul3a', 'c3kMul3b', 'c3kMul4', 'c3kTen', 'c3kArea', 'c3kMul22', 'c3kLock', 'c3kStory'].map(k => [k, i => [i, 0, i % 3]])));

/* ตั้งคูณ 1 หลัก × n หลัก */
function j3kColGame(nd, carry, r) { const lv = r.lv || 0; let A, b;
  for (let t = 0; t < 3000; t++) { A = rnd(10 ** (nd - 1), Math.min(10 ** nd - 1, Math.floor(99999 / 9))); b = rnd(2, 9); if (A * b > 99999) continue; let cin = 0, nc = 0; for (let c = 0; c < nd; c++) { const p = j3kD(A, c) * b + cin; cin = Math.floor(p / 10); nc += cin ? 1 : 0; }
    if (!carry && lv === 0 ? nc === 0 : carry && lv === 0 ? nc === 1 : nc >= 1) break; }
  const P = A * b, R = [{ n: A }, { n: b, op: '×', line: true }, { n: P }], hidC = rnd(0, nd - 2), B = lv < 2 ? j3kRes(2, P) : [[0, hidC + 1]];
  const F = j3kFill(R, B, ([row, c]) => row === 2 ? j3kHint(A, b, c) : `ลองแทนเลขในช่องแล้วคูณดู ผลต้องเป็น ${fmt(P)}`, { leaf: lv === 2 });
  return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? (lv < 2 ? 'ตั้งคูณ — แตะแป้นเลขเติมผลคูณทีละหลัก เริ่มจากหลักหน่วย' : `ใบไม้บังเลขโดดในตัวตั้ง — ผลคูณคือ ${fmt(P)} เลขที่ถูกบังคืออะไร`) : st.done ? `${fmt(A)} × ${b} = ${fmt(P)}` : `${fmt(P)} อ่านว่าอย่างไร`,
    hint: st => !st.ready ? (B[st.k][0] === 2 ? j3kHint(A, b, B[st.k][1]) : 'ลองแทน 0–9 แล้วคูณหลักนั้น') : 'อ่านจากหลักซ้าย',
    draw: st => j3Bg({ trees: false }) + p1Move('p1-sway', p1Art('frog', 66, 120, 60), -.3) + F.draw(st) + (st.ready ? qzTag(300, 262, `${fmt(A)} × ${b} = ${fmt(P)}`, { s: 18, ...QZ_GRN, w: 260 }) : ''),
    tap: F.tap, key: F.key, solve(st) { st.k = B.length; st.ready = true; },
    steps: [j3Words(P, [P + 10 ** (nd - 1), P - b, A * (b - 1)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(A)} × ${b} = ${fmt(P)}` }; }

Object.assign(AD1_GAMES, {
  /* 1381 ขนลังกล้วย */
  c3kCrate(_i, _b, _m, r) { const lv = r.lv || 0, big = lv === 0 ? 0 : rnd(2, 8), sm = lv === 1 ? 0 : rnd(2, 9), U = [1000, 100], T = big * 1000 + sm * 100, need = [big, sm];
    return { ready: false, init(st) { st.c = [0, 0]; },
      ask: st => !st.ready ? `ลิงต้องการกล้วย ${fmt(T)} ลูก — แตะลัง${lv === 2 ? 'ใหญ่ (1,000 ลูก) และลังเล็ก (100 ลูก)' : lv === 0 ? 'ละ 100 ลูก' : 'ละ 1,000 ลูก'} ขนขึ้นรถให้พอดี` : st.done ? (lv === 2 ? `${big} × 1,000 + ${sm} × 100 = ${fmt(T)}` : `${lv ? big : sm} × ${fmt(U[lv ? 0 : 1])} = ${fmt(T)}`) : lv === 2 ? 'ใช้ลังใหญ่และลังเล็กอย่างละกี่ลัง' : 'เขียนเป็นประโยคการคูณได้อย่างไร',
      hint: st => !st.ready ? `ขึ้นรถแล้ว ${fmt(st.c[0] * 1000 + st.c[1] * 100)} ลูก` : lv === 2 ? `${fmt(T)} = ${big} พัน ${sm} ร้อย` : 'จำนวนลัง × ลูกต่อลัง',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="300" y="160" width="250" height="100" rx="10" fill="#2F7BC0" stroke="#1F4E79" stroke-width="3"/><rect x="510" y="120" width="70" height="80" rx="8" fill="#6EC6F0" stroke="#1F4E79" stroke-width="3"/><circle cx="350" cy="268" r="20" fill="#2B2550"/><circle cx="510" cy="268" r="20" fill="#2B2550"/>`;
        let k = 0; [0, 1].forEach(t => { for (let i = 0; i < st.c[t]; i++, k++) s += `<g class="tx-pop"><rect x="${308 + (k % 8) * 28}" y="${132 - Math.floor(k / 8) * 22}" width="${t ? 22 : 26}" height="${t ? 18 : 22}" rx="3" fill="${t ? '#F2C46D' : '#C98A4B'}" stroke="#6B3E12" stroke-width="1.5"/></g>`; });
        s += qzTag(425, 210, `${fmt(st.c[0] * 1000 + st.c[1] * 100)} ลูก`, { s: 17, ...QZ_BLU, w: 150 }) + bhSign(150, 40, 260, `ต้องการ ${fmt(T)} ลูก`, { s: 18, th: 1, f: '#fff', st: '#E5487A', c: '#C2185B' });
        if (!st.ready) { if (lv !== 0) s += j3Card('b', 40, 80, 220, 90, false, `<rect x="62" y="98" width="70" height="56" rx="6" fill="#C98A4B" stroke="#6B3E12" stroke-width="2.5"/>` + p1Art('banana', 97, 124, 30) + ad1T(196, 134, 'ลัง 1,000', { s: 18, th: 1 })); if (lv !== 1) s += j3Card('s', 40, 186, 220, 90, false, `<rect x="72" y="208" width="50" height="44" rx="6" fill="#F2C46D" stroke="#6B3E12" stroke-width="2.5"/>` + p1Art('banana', 97, 228, 24) + ad1T(196, 240, 'ลัง 100', { s: 18, th: 1 })); s += bvlBtn('u', 40, 290, 100, 42, 'เอาออก', '#8C84A8', 15); }
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'u') { if (st.c[1]) st.c[1]--; else if (st.c[0]) st.c[0]--; return; } const t = id === 'b' ? 0 : 1, tot = st.c[0] * 1000 + st.c[1] * 100 + U[t];
        if (tot > T) return { bad: `ใส่ลัง${t ? 'เล็ก' : 'ใหญ่'}อีกจะเป็น ${fmt(tot)} เกิน ${fmt(T)}` }; st.c[t]++; sfx.pop && sfx.pop(st.c[0] + st.c[1] + 2); if (tot === T) st.ready = true; },
      key: st => st.c[0] < need[0] ? 'b' : 's', solve(st) { st.c = need.slice(); st.ready = true; },
      steps: lv === 2 ? [{ ans: `ใหญ่ ${big} เล็ก ${sm}`, opts: shuffle([...new Set([`ใหญ่ ${big} เล็ก ${sm}`, `ใหญ่ ${sm} เล็ก ${big}`, `ใหญ่ ${big} เล็ก ${sm * 10}`, `ใหญ่ ${big + 1} เล็ก ${sm}`])].slice(0, 3)), wide: true }]
        : [{ ans: lv ? `${big} × 1,000 = ${fmt(T)}` : `${sm} × 100 = ${fmt(T)}`, opts: shuffle(lv ? [`${big} × 1,000 = ${fmt(T)}`, `${big} × 100 = ${fmt(T)}`, `${big} × 10 = ${fmt(T)}`] : [`${sm} × 100 = ${fmt(T)}`, `${sm} × 10 = ${fmt(T)}`, `${sm} × 1,000 = ${fmt(T)}`]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(T)} ลูก` }; },

  c3kMul3a: (_i, _b, _m, r) => j3kColGame(3, false, r), c3kMul3b: (_i, _b, _m, r) => j3kColGame(3, true, r), c3kMul4: (_i, _b, _m, r) => j3kColGame(4, true, r),

  /* 1385 คูณด้วยพหุคูณของสิบ */
  c3kTen(_i, _b, _m, r) { const lv = r.lv || 0, a = lv === 0 ? rnd(11, 30) : rnd(21, 99), t = lv === 2 ? rnd(2, 9) : rnd(2, 6), m1 = a * t, P = m1 * 10, C = shuffle([0, 1]);
    const lab = [`× ${t}`, '× 10'];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `${a} × ${t * 10} — แตะการ์ดตามลำดับที่ใช้คิด (${st.on.length}/2)` : st.done ? `${a} × ${t * 10} = ${fmt(P)}` : st.step === 0 ? `${a} × ${t} = ?` : `${fmt(m1)} × 10 = ?`,
      hint: st => !st.ready ? `${t * 10} = ${t} × 10 → คูณ ${t} ก่อน แล้วคูณ 10` : st.step === 0 ? 'คูณทีละหลัก' : 'คูณด้วย 10 → เติม 0 ข้างหลัง',
      draw(st) { let s = j3Bg({ trees: false }) + bhSign(300, 50, 260, `${a} × ${t * 10}`, { s: 26, f: '#fff', st: '#7C5CE0', c: '#2B2550' });
        C.forEach((k, j) => { const rk = st.on.indexOf(k), on = rk >= 0 || st.ready; s += j3Card(st.ready ? '' : 'c' + k, 90 + j * 230, 100, 190, 90, on, ad1T(185 + j * 230, 156, lab[k], { s: 30, c: '#C2185B' }) + (on ? qzTag(110 + j * 230, 100, `${(rk >= 0 ? rk : k) + 1}`, { s: 15, ...QZ_GRN, w: 34 }) : '')); });
        if (st.ready) s += qzTag(300, 236, `① ${a} × ${t} = ${st.step >= 1 || st.done ? fmt(m1) : '?'}`, { s: 18, ...QZ_BLU, w: 260 }) + (st.step >= 1 || st.done ? qzTag(300, 282, `② ${fmt(m1)} × 10 = ${st.done ? fmt(P) : '?'}`, { s: 18, ...QZ_BLU, w: 300 }) : '');
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (st.on.includes(k)) return; if (k !== st.on.length) return { bad: `คูณ ${t} ก่อน แล้วค่อยคูณ 10 (เติม 0)` }; st.on.push(k); sfx.pop && sfx.pop(4); if (st.on.length === 2) st.ready = true; },
      key: st => 'c' + st.on.length, solve(st) { st.on = [0, 1]; st.ready = true; },
      steps: [j3Num(m1, [a + t, m1 + 10, a * (t + 1)]), j3Num(P, [m1 * 100, m1 + 10, P + 10])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} × ${t} = ${fmt(m1)} แล้วเติม 0 → ${fmt(P)}` }; },

  /* 1386 แปลงผักป่า */
  c3kArea(_i, _b, _m, r) { const lv = r.lv || 0, a = (lv === 0 ? rnd(1, 2) : rnd(2, 6)) * 10 + rnd(3, 9), b = (lv === 0 ? 1 : rnd(1, 4)) * 10 + rnd(3, 9), at = a - a % 10, ao = a % 10 || 1, bt = b - b % 10, bo = b % 10 || 1, A2 = at + ao, B2 = bt + bo;
    const P = [[at, bt], [ao, bt], [at, bo], [ao, bo]], tot = A2 * B2, X0 = 70, Y0 = 50, W = 300, H = 200, xs = W * .68, ys = H * .66, C = ['#7BC67E', '#B8E6B0', '#FFD25A', '#FFE9A8'];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แปลงผัก ${A2} × ${B2} — แตะแปลงย่อยทั้ง 4 ชิ้นเพื่อดูพื้นที่ (${st.on.length}/4)` : st.done ? `${A2} × ${B2} = ${fmt(tot)}` : lv === 2 ? 'แปลงย่อยทั้งหมดรวมกันได้เท่าใด' : `${A2} × ${B2} = ?`,
      hint: st => !st.ready ? 'แตะทีละชิ้น' : `${P.map(([x, y]) => fmt(x * y)).join(' + ')}`,
      draw(st) { let s = j3Bg({ trees: false }); const rc = [[X0, Y0, xs, ys], [X0 + xs, Y0, W - xs, ys], [X0, Y0 + ys, xs, H - ys], [X0 + xs, Y0 + ys, W - xs, H - ys]];
        rc.forEach(([x, y, w, h], i) => { const on = st.on.includes(i); s += `<g${on || st.ready ? '' : ` data-t="p${i}" class="ad1-tap"`}><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${on ? C[i] : '#F3EAD2'}" stroke="#6B3E12" stroke-width="3"/>${on ? ad1T(x + w / 2, y + h / 2 + 8, `${P[i][0]} × ${P[i][1]} = ${fmt(P[i][0] * P[i][1])}`, { s: w < 80 || h < 50 ? 11 : 16, th: 1 }) : ad1T(x + w / 2, y + h / 2 + 8, '?', { s: 22, c: '#8A5A2E' })}</g>`; });
        s += ad1T(X0 + xs / 2, Y0 - 12, at, { s: 17 }) + ad1T(X0 + xs + (W - xs) / 2, Y0 - 12, ao, { s: 17 }) + ad1T(X0 - 22, Y0 + ys / 2 + 6, bt, { s: 17 }) + ad1T(X0 - 22, Y0 + ys + (H - ys) / 2 + 6, bo, { s: 17 });
        s += `<rect x="400" y="60" width="180" height="200" rx="14" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(490, 92, `${A2} × ${B2}`, { s: 22, c: '#C2185B' }) + st.on.map((i, k) => ad1T(490, 128 + k * 30, `${k ? '+ ' : ''}${fmt(P[i][0] * P[i][1])}`, { s: 18 })).join('') + (st.done ? ad1T(490, 252, `= ${fmt(tot)}`, { s: 20, c: '#1E7A55' }) : '');
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === 4) st.ready = true; },
      key: st => 'p' + [0, 1, 2, 3].find(i => !st.on.includes(i)), solve(st) { st.on = [0, 1, 2, 3]; st.ready = true; },
      steps: [j3Num(tot, [at * bt + ao * bo, tot + 100, A2 * bt + ao])], dots: () => [], doneMsg: () => `ถูกต้อง! ${P.map(([x, y]) => fmt(x * y)).join(' + ')} = ${fmt(tot)}` }; },

  /* 1387 ตั้งคูณ 2 หลัก × 2 หลัก */
  c3kMul22(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(12, 98), b = rnd(12, 98), p1 = a * (b % 10), p2 = a * Math.floor(b / 10) * 10, P = a * b;
    const R = [{ n: a }, { n: b, op: '×', line: true }, { n: p1 }, { n: p2, op: '+', line: true }, { n: P }], B = lv === 0 ? j3kRes(4, P) : lv === 1 ? [...j3kRes(3, p2).filter(([, c]) => c > 0), ...j3kRes(4, P)] : [...j3kRes(2, p1), ...j3kRes(3, p2).filter(([, c]) => c > 0), ...j3kRes(4, P)];
    const F = j3kFill(R, B, ([row, c]) => row === 2 ? j3kHint(a, b % 10, c) : row === 3 ? `แถวนี้คือ ${a} × ${Math.floor(b / 10) * 10} — ${j3kHint(a, Math.floor(b / 10), c - 1)}` : 'บวกสองแถวทีละหลัก', { zero: [[3, 0]] });
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? (lv === 0 ? 'บวกผลคูณสองแถวทีละหลัก — แตะแป้นเติมผลลัพธ์' : lv === 1 ? `เติมแถว ${a} × ${Math.floor(b / 10) * 10} (มี 0 รองรับ) แล้วบวก` : 'เติมผลคูณทั้งสองแถว แล้วบวก') : st.done ? `${a} × ${b} = ${fmt(P)}` : `${fmt(P)} อ่านว่าอย่างไร`,
      hint: st => !st.ready ? (R[B[st.k][0]] && B[st.k][0] === 4 ? 'บวกทีละหลักจากหลักหน่วย' : 'ดูคำใบ้เมื่อแตะผิด') : '',
      draw: st => j3Bg({ trees: false }) + F.draw(st), tap: F.tap, key: F.key, solve(st) { st.k = B.length; st.ready = true; },
      steps: [j3Words(P, [p1 + p2 / 10, P + 100, P - 10])], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(p1)} + ${fmt(p2)} = ${fmt(P)}` }; },

  /* 1388 แม่กุญแจหีบสมบัติ */
  c3kLock(_i, _b, _m, r) { const lv = r.lv || 0; let X, k, eq, ND;
    if (lv === 0) { X = rnd(2, 9) * 100; k = rnd(2, 9); eq = `□ × ${k} = ${fmt(X * k)}`; } else if (lv === 1) { X = rnd(2, 9) * 1000; k = rnd(2, 9); eq = `${k} × □ = ${fmt(X * k)}`; } else { X = rnd(12, 49); k = rnd(2, 9) * 10; eq = `□ × ${k} = ${fmt(X * k)}`; }
    ND = String(X).length; const D = String(X).padStart(ND, '0').split('').map(Number);
    return { ready: false, init(st) { st.w = Array(ND).fill(0); },
      ask: st => !st.ready ? `${eq} — แตะวงล้อแต่ละหลักให้ได้ □ แล้วแตะ “เปิด”` : st.done ? `□ = ${fmt(X)}` : `ตรวจคำตอบ: ${fmt(X)} × ${k} = ?`,
      hint: st => !st.ready ? (lv === 0 ? `□ เป็นหลักร้อย: ? × ${k} = ${fmt(X * k / 100)} แล้วเติม 00` : lv === 1 ? `□ เป็นหลักพัน: ${k} × ? = ${fmt(X * k / 1000)} แล้วเติม 000` : `□ × ${k / 10} = ${fmt(X * k / 10)} แล้ว × 10`) : 'คูณแล้วต้องได้ตามแม่กุญแจ',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="110" y="120" width="380" height="180" rx="18" fill="#C98A4B" stroke="#6B3E12" stroke-width="4"/><path d="M110 176 H490" stroke="#6B3E12" stroke-width="4"/><path d="M220 120 V86 A80 70 0 0 1 380 86 V120" fill="none" stroke="#8C84A8" stroke-width="16"/>` + bhSign(300, 40, 320, eq, { s: 22, f: '#fff', st: '#7C5CE0', c: '#2B2550' });
        st.w.forEach((v, i) => { const x = 300 + (i - (ND - 1) / 2) * 76; s += `<g${st.ready ? '' : ` data-t="w${i}" class="ad1-tap"`}><rect x="${x - 32}" y="196" width="64" height="80" rx="10" fill="#FFF6E0" stroke="#6B3E12" stroke-width="3"/>${ad1T(x, 248, v, { s: 34 })}<path d="M${x - 10} 206 l10 -8 l10 8" fill="none" stroke="#C98A4B" stroke-width="3"/></g>`; });
        if (!st.ready) s += bvlBtn('ok', 500, 220, 90, 54, 'เปิด', '#1E9C70', 19); else s += `<g class="tx-pop">${p1Art('coin', 300, 120, 50)}</g>`; return s; },
      tap(id, st) { if (st.ready) return; if (id === 'ok') { const v = +st.w.join(''); if (v !== X) return { bad: `ถ้า □ = ${fmt(v)} → ${fmt(v)} × ${k} = ${fmt(v * k)} ไม่ใช่ ${fmt(X * k)}` }; st.ready = true; sfx.pop && sfx.pop(7); return; } const i = +id.slice(1); st.w[i] = (st.w[i] + 1) % 10; sfx.pop && sfx.pop(3); },
      key: st => { const i = st.w.findIndex((v, j) => v !== D[j]); return i < 0 ? 'ok' : 'w' + i; }, solve(st) { st.w = D.slice(); st.ready = true; },
      steps: [j3Num(X * k, [X * k * 10, X + k, X * (k + 1)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(X)} × ${k} = ${fmt(X * k)}` }; },

  /* 1389 รถขนมะพร้าว */
  c3kStory(_i, _b, _m, r) { const lv = r.lv || 0, n = rnd(3, 6), per = lv === 0 ? rnd(2, 9) * 100 + rnd(1, 9) * 10 : rnd(1100, 4500), P = n * per, sold = lv === 2 ? rnd(1, Math.floor(P / 1000)) * 1000 - rnd(0, 9) * 10 : 0, R2 = P - sold;
    const L = [`มีรถ ${n} คัน บรรทุกมะพร้าวคันละ ${fmt(per)} ลูก`, lv === 2 ? `ขายไป ${fmt(sold)} ลูก เหลือมะพร้าวกี่ลูก` : 'รวมมะพร้าวทั้งหมดกี่ลูก'], sR = `${n} × ${fmt(per)}`;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `แตะรถทีละคันเพื่อบรรทุกมะพร้าว (${st.k}/${n})` : st.done ? `${lv === 2 ? `เหลือ ${fmt(R2)}` : `${sR} = ${fmt(P)}`} ลูก` : st.step === 0 ? 'ประโยคสัญลักษณ์ของมะพร้าวทั้งหมดคือข้อใด' : st.step === 1 ? 'มะพร้าวทั้งหมดกี่ลูก' : `${fmt(P)} − ${fmt(sold)} = ?`,
      hint: st => !st.ready ? 'แตะรถคันที่ยังว่าง' : st.step === 0 ? 'หลายกลุ่ม กลุ่มละเท่า ๆ กัน → คูณ' : 'ตั้งคูณทีละหลัก',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="12" y="8" width="576" height="66" rx="12" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(300, 34, L[0], { s: 16, th: 1 }) + ad1T(300, 62, L[1], { s: 16, th: 1, c: '#C2185B' });
        for (let i = 0; i < n; i++) { const x = 60 + (i % 3) * 180, y = 100 + Math.floor(i / 3) * 110, on = i < st.k;
          s += `<g${on || st.ready ? '' : ` data-t="t${i}" class="ad1-tap"`}><rect x="${x}" y="${y + 20}" width="110" height="50" rx="6" fill="${on ? '#8CC36A' : '#E8DDB5'}" stroke="#4A3F75" stroke-width="2.5"/><rect x="${x + 110}" y="${y + 34}" width="36" height="36" rx="5" fill="#6EC6F0" stroke="#4A3F75" stroke-width="2.5"/><circle cx="${x + 24}" cy="${y + 74}" r="11" fill="#2B2550"/><circle cx="${x + 120}" cy="${y + 74}" r="11" fill="#2B2550"/>` + (on ? `<g class="tx-pop">${[0, 1, 2].map(j => p1Art('coconut', x + 22 + j * 32, y + 30, 28)).join('')}</g>` + ad1T(x + 55, y + 14, fmt(per), { s: 14, th: 1, c: '#1E7A55' }) : ad1T(x + 55, y + 52, 'แตะ', { s: 14, th: 1, c: '#7C5CE0' })) + '</g>'; }
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== st.k) return { bad: 'บรรทุกทีละคันตามลำดับ' }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === n) st.ready = true; },
      key: st => 't' + st.k, solve(st) { st.k = n; st.ready = true; },
      steps: [{ ans: sR, opts: shuffle([sR, `${n} + ${fmt(per)}`, `${fmt(per)} − ${n}`]), wide: true }, j3Num(P, [n + per, P + per, P - 10]), ...(lv === 2 ? [j3Num(R2, [P + sold, R2 + 100, R2 - 1000])] : [])], dots: () => [],
      doneMsg: () => lv === 2 ? `ถูกต้อง! ${sR} = ${fmt(P)} · ${fmt(P)} − ${fmt(sold)} = ${fmt(R2)}` : `ถูกต้อง! ${sR} = ${fmt(P)} ลูก` }; }
});

[[1381, 'c3kCrate', 'ขนลังกล้วย'], [1382, 'c3kMul3a', 'ตั้งคูณในป่า'], [1383, 'c3kMul3b', 'ตั้งคูณมีทด'], [1384, 'c3kMul4', 'ตั้งคูณสี่หลัก'], [1385, 'c3kTen', 'คูณสิบ'], [1386, 'c3kArea', 'แปลงผักป่า'],
  [1387, 'c3kMul22', 'ตั้งคูณสองหลัก'], [1388, 'c3kLock', 'แม่กุญแจหีบสมบัติ'], [1389, 'c3kStory', 'รถขนมะพร้าว']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P3C7.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
