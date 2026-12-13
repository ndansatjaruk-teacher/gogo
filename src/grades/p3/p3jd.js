/* =========================================================
   v400 (ผู้ใช้ขอ: เกมเสริมแนวเชาวน์ ป.3 ภาคเรียนที่ 2 · ธีมป่าดิบชื้น) แบบฝึกหัดเสริม ป.3 บทที่ 8 การหาร (ด่าน 1301–1309) · Q.addPlay · คำนำหน้า j3d · ชนิดเกม c3d*
   1301 c3dGuess  เดาผลหาร: แตะเลข 1–9 เป็นผลหาร กระดานหารยาวคูณ-ลบให้ดู → ลบไม่ได้ = มากไป · เหลือมากกว่าตัวหาร = น้อยไป · ลงตัว = ถูก
   1302 c3dShare  ลิงแบ่งกล้วย: แตะ “แจกรอบละ 1 ผล” ทีละรอบ (ทุกตะกร้าได้เท่ากัน) · เหลือไม่พอแจกครบ → แตะ “ที่เหลือเป็นเศษ” → ผลหาร เศษ
   1303 c3dBundle มัดไม้ไผ่: แจกมัดสิบก่อน มัดที่แจกไม่ครบแตะแกะเป็นไม้ 10 อัน แล้วแจกไม้เดี่ยว (หารทีละหลัก = หารยาว)
   1304 c3dLeaf   ใบไม้บังเลขในหารยาว 3 หลัก: เติมเลขที่ถูกบัง (ผลหาร · ผลคูณ · ผลลบ) ทีละช่อง
   1305 c3dSteps  ขั้นตอนหารยาว 4 หลัก: ทุกหลักเลือกการ์ด หาร → คูณ → ลบ → ดึงลง ตามลำดับ (เลขขึ้นเอง) → ผลหาร เศษ
   1306 c3dShort  หารสั้น: เติมผลหารทีละหลัก เศษตัวเล็กไปอยู่หน้าหลักถัดไปให้เห็น (มีหลักที่ได้ 0)
   1307 c3dLock   กล่องปริศนา □: □ ÷ 7 = 35 · 84 ÷ □ = 4 · 96 ÷ 8 = □ → เลือกประโยคที่ใช้หา □ → หา □ → ฝากล่องเปิด
   1308 c3dPack   ตลาดผลไม้ป่า: แบ่งใส่ถุงละเท่า ๆ กัน (จัดกลุ่ม) / แบ่งให้คนละเท่า ๆ กัน → ประโยค → คำตอบ (หารลงตัว)
   1309 c3dBoat   เรือข้ามลำธาร: มีเศษ — ต้องใช้กี่ลำ (เศษต้องเพิ่มอีก 1 ลำ) / ใส่เต็มได้กี่ถุง (ทิ้งเศษ) · จับคู่โจทย์กับประโยค
   ไฟล์นี้อยู่หลัง p3dd.js · ตัวเลขไม่เกิน 100,000
   ========================================================= */
/* ขั้นตอนหารยาว N ÷ d: [{ col, cur, q, prod, rem }] (เริ่มเมื่อหลักแรก ≥ d) */
function j3dSteps(N, d) { const D = String(N).split('').map(Number), S = []; let cur = 0;
  D.forEach((x, i) => { cur = cur * 10 + x; if (!S.length && cur < d && i < D.length - 1) return; const q = Math.floor(cur / d); S.push({ col: i, cur, q, prod: q * d, rem: cur - q * d }); cur -= q * d; });
  return S; }
/* กระดานหารยาวแบบไทย: d ) N · ผลหารอยู่บนเส้น · ทุกขั้นมีผลคูณ เส้น และผลลบ (ดึงหลักถัดไปลงมา)
   o.upto = แสดงกี่ขั้น · o.hide = { key: true } ช่องที่บังด้วยใบไม้ · o.cur = key ช่องที่กำลังเติม · o.part = 'p' แสดงแค่ผลคูณของขั้นสุดท้าย · ตำแหน่ง x0 y0 cw rh */
function j3dLD(N, d, o = {}) { const D = String(N).split('').map(Number), L = D.length, S = j3dSteps(N, d), cw = o.cw || 36, rh = o.rh || 32, x0 = o.x0 || 210, y0 = o.y0 || 66, X = c => x0 + c * cw, n = o.upto == null ? S.length : o.upto;
  const cells = []; let s = `<g class="cf-no"></g><path d="M${X(0) - 22} ${y0 - 30} q12 22 0 44 M${X(0) - 16} ${y0 - 30} H${X(L - 1) + 20}" fill="none" stroke="#2B2550" stroke-width="3"/>` + ad1T(X(0) - 25, y0 + 1, d, { s: 28, c: '#2F7BC0', a: 'end' }); /* v408: ตัวหารหลายหลักชิดขวาก่อนวงเล็บ */
  D.forEach((x, i) => { cells.push({ k: 'n' + i, x: X(i), y: y0, v: x }); });
  S.forEach((t, k) => { if (k >= n) return; cells.push({ k: 'q' + t.col, x: X(t.col), y: y0 - 40, v: t.q, c: '#C2185B' });
    const py = y0 + rh * (2 * k + 1), ry = py + rh, ps = String(t.prod), cs = String(t.cur);
    if (o.part === 'q' && k === n - 1) return;
    ps.split('').forEach((x, j) => cells.push({ k: `p${k}_${j}`, x: X(t.col - ps.length + 1 + j), y: py, v: +x, c: '#6B3E12' }));
    s += `<path d="M${X(t.col - cs.length + 1) - 18} ${py + 9} H${X(t.col) + 18}" stroke="#2B2550" stroke-width="2.5"/>` + ad1T(X(t.col - cs.length + 1) - (o.fs ? cw * .72 : 26), py - (o.fs ? 2 : 4), '−', { s: o.fs ? o.fs * .8 : 20, c: '#7E6ED6' });
    if (o.part === 'p' && k === n - 1) return;
    const last = k === S.length - 1 || (o.part === 'r' && k === n - 1), rs = String(t.rem) + (last ? '' : String(D[t.col + 1])), start = last ? t.col - String(t.rem).length + 1 : t.col + 1 - rs.length + 1;
    rs.split('').forEach((x, j) => { const isLead = !last && rs.length > 1 && j === 0 && x === '0'; if (isLead) return; cells.push({ k: `r${k}_${j}`, x: X(start + j), y: ry, v: +x, c: !last && j === rs.length - 1 ? '#2F7BC0' : '#2B2550' }); }); });
  cells.forEach(c => { if (o.hide && o.hide[c.k]) s += `<rect x="${c.x - 15}" y="${c.y - (o.fs ? o.fs * .9 : 24)}" width="30" height="${o.fs ? o.fs * 1.2 : 32}" rx="7" fill="${o.cur === c.k ? '#FFF0B8' : '#fff'}" stroke="${o.cur === c.k ? '#E5A92E' : '#C9C3E3'}" stroke-width="${o.cur === c.k ? 3 : 2}"${o.cur === c.k ? '' : ' stroke-dasharray="4 3"'}/>` + (o.leaf && o.cur !== c.k ? p1Art('leafG', c.x, c.y + 6, 26) : '');
    else s += ad1T(c.x, c.y, c.v, { s: o.fs || 26, c: c.c || '#2B2550' }); });
  return { s, S, cells }; }
const j3dPad = (y = 292, x0 = 54) => Array.from({ length: 10 }, (_, k) => `<g data-t="k${k}" class="ad1-tap"><rect x="${x0 + k * 50}" y="${y}" width="44" height="44" rx="10" fill="#EEF6FF" stroke="#2F7BC0" stroke-width="2.5"/>${ad1T(x0 + 22 + k * 50, y + 31, k, { s: 22, c: '#1F5F94' })}</g>`).join('');
const j3dRemOpts = (rem, d) => [...new Set([rem, rem + 1, Math.max(0, rem - 1), d, (rem + 2) % d])].filter(v => v >= 0).slice(0, 4).sort((a, b) => a - b);
const j3dMk = (qd, d, rem = 0) => qd * d + rem;
const J3D_FR = [['banana', 'กล้วย', 'ผล'], ['mango', 'มะม่วง', 'ผล'], ['rambutan', 'เงาะ', 'ผล'], ['mangosteen', 'มังคุด', 'ผล'], ['coconut', 'มะพร้าว', 'ผล']];

Object.assign(AD1_GEN, Object.fromEntries(['c3dGuess', 'c3dShare', 'c3dBundle', 'c3dLeaf', 'c3dSteps', 'c3dShort', 'c3dLock', 'c3dPack', 'c3dBoat'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1301 เดาผลหาร */
  c3dGuess(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 0 ? rnd(2, 5) : rnd(6, 9), q = lv === 2 ? rnd(6, 9) : rnd(Math.max(3, Math.ceil(10 / d)), 9), N = d * q;
    return { ready: false, init(st) { st.g = 0; st.tried = []; },
      ask: st => !st.ready ? `${N} ÷ ${d} — เดาผลหาร: แตะเลขบนใบบัว แล้วดูการคูณและลบบนกระดาน` : st.done ? `${N} ÷ ${d} = ${q}` : `${N} ÷ ${d} เท่ากับเท่าใด`,
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ท่องแม่ ${d} — ${d} × ${q - 1} = ${d * (q - 1)}, ${d} × ${q} = ${d * q}` : 'ลบไม่ได้ = ผลหารมากไป · เหลือมากกว่าหรือเท่ากับตัวหาร = ผลหารน้อยไป') : 'ผลหารคือเลขบนเส้น',
      draw(st) { const g = st.g; let s = j3Bg({ trees: false }) + `<rect x="120" y="14" width="250" height="236" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>`;
        s += ad1T(165, 80, d, { s: 30, c: '#2F7BC0' }) + `<path d="M180 50 q12 22 0 44 M186 50 H300" fill="none" stroke="#2B2550" stroke-width="3"/>` + ad1T(222, 82, Math.floor(N / 10), { s: 30 }) + ad1T(258, 82, N % 10, { s: 30 });
        if (g) { const p = g * d, rem = N - p, X = v => 258 - (String(v).length - 1) * 36 / 2; s += ad1T(258, 40, g, { s: 30, c: rem < 0 ? '#E04D5E' : rem >= d ? '#EC7F1E' : '#C2185B' }) + ad1T(240, 130, p, { s: 30, c: '#6B3E12' }) + ad1T(196, 126, '−', { s: 22, c: '#7E6ED6' }) + `<path d="M200 142 H290" stroke="#2B2550" stroke-width="2.5"/>`;
          s += rem < 0 ? ad1T(245, 186, 'ลบไม่ได้!', { s: 19, c: '#E04D5E', th: 1 }) + ad1T(245, 216, `${p} มากกว่า ${N}`, { s: 15, c: '#E04D5E', th: 1 }) : ad1T(258, 184, rem, { s: 30, c: rem >= d ? '#EC7F1E' : '#1E9C70' }) + (rem >= d ? ad1T(245, 222, `เหลือ ${rem} ยังแบ่ง ${d} ได้อีก`, { s: 14, c: '#EC7F1E', th: 1 }) : ad1T(245, 222, 'ลงตัวพอดี!', { s: 16, c: '#1E9C70', th: 1 })); }
        for (let k = 1; k <= 9; k++) { const x = 400 + ((k - 1) % 3) * 62, y = 54 + Math.floor((k - 1) / 3) * 62, t = st.tried.includes(k); s += `<g${st.ready ? '' : ` data-t="g${k}" class="ad1-tap"`}><ellipse cx="${x}" cy="${y + 14}" rx="27" ry="20" fill="${k === g ? '#FFE08A' : t ? '#C9DDB8' : '#5FAE48'}" stroke="#2E7D32" stroke-width="2.5"/>${ad1T(x, y + 22, k, { s: 22, c: t && k !== g ? '#6A8A5A' : '#fff' })}</g>`; }
        if (st.help && st.wrong >= 1) s += `<rect x="388" y="248" width="196" height="40" rx="12" fill="#FFFDF6" stroke="#C9C3E3" stroke-width="2"/>` + ad1T(486, 274, `แม่ ${d}: ${[q - 1, q, q + 1].filter(v => v > 0 && v < 10).map(v => d * v).join(', ')}`, { s: 14, c: '#5E5883', th: 1 });
        return s + p1Move('p1-sway', p1Art('frog', 62, 290, 58), -.4); },
      tap(id, st) { if (st.ready) return; const g = +id.slice(1); st.g = g; if (!st.tried.includes(g)) st.tried.push(g); sfx.pop && sfx.pop(g); const rem = N - g * d;
        if (rem < 0) return { bad: `${g} × ${d} = ${g * d} มากกว่า ${N} ลบไม่ได้ — ผลหารต้องน้อยกว่า ${g}` }; if (rem >= d) return { bad: `${N} − ${g * d} = ${rem} ยังมากกว่าหรือเท่ากับ ${d} แบ่งได้อีก — ผลหารต้องมากกว่า ${g}` }; st.ready = true; },
      key: () => 'g' + q, solve(st) { st.g = q; st.ready = true; },
      steps: [{ ans: q, opts: [...new Set([q, q - 1, q + 1, q + 2].filter(v => v > 0))].slice(0, 4).sort((a, b) => a - b) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${N} ÷ ${d} = ${q} เพราะ ${q} × ${d} = ${N}` }; },

  /* 1302 ลิงแบ่งกล้วย (มีเศษ) */
  c3dShare(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 0 ? rnd(2, 4) : rnd(3, 6), q = lv === 0 ? rnd(Math.max(3, Math.ceil(10 / d)), 6) : rnd(3, 7), rem = rnd(1, d - 1), N = d * q + rem, [e, fn, u] = pick(J3D_FR);
    const sp = Math.min(96, 470 / d), BX = j => 340 - (d - 1) * sp / 2 + j * sp;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `มี${fn} ${N} ${u} แบ่งใส่ตะกร้า ${d} ใบเท่า ๆ กัน — แตะ “แจก” รอบละ 1 ${u}ทุกใบ เหลือไม่พอแจกครบแล้วแตะ “ที่เหลือเป็นเศษ”` : st.done ? `${N} ÷ ${d} = ${q} เศษ ${rem}` : st.step === 0 ? `ตะกร้าละกี่${u} (ผลหาร)` : `เหลือกี่${u} (เศษ)`,
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: แจกได้เมื่อเหลือตั้งแต่ ${d} ${u}ขึ้นไป · เหลือน้อยกว่า ${d} คือเศษ` : `แจก 1 รอบใช้ ${d} ${u}`) : st.step === 0 ? `นับ${fn}ในตะกร้า 1 ใบ` : `นับ${fn}ที่เหลือบนกอง`,
      draw(st) { const left = N - st.k * d; let s = j3Bg({ trees: false }) + `<rect x="150" y="10" width="380" height="132" rx="18" fill="#F6E7C8" stroke="#C9A56A" stroke-width="2.5"/>` + ad1T(340, 30, `กองกลาง: เหลือ ${left} ${u}`, { s: 15, c: '#6B3E12', th: 1 });
        for (let j = 0; j < left; j++) s += p1Art(e, 176 + (j % 12) * 30, 66 + Math.floor(j / 12) * 24, 30);
        for (let j = 0; j < d; j++) { const x = BX(j), w = Math.min(40, sp / 2 - 4); s += `<path d="M${x - w} 206 H${x + w} L${x + w - 8} 248 H${x - w + 8}Z" fill="#E0B07A" stroke="#9A6A3A" stroke-width="2.5"/>`; for (let t = 0; t < st.k; t++) s += p1Art(e, x - w + 12 + (t % 3) * (w - 12), 200 - Math.floor(t / 3) * 20, 26); s += ad1T(x, 268, st.k, { s: 17, c: '#1F5F94' }); }
        if (!st.ready) s += bvlBtn('go', 120, 280, 160, 48, 'แจก 1 รอบ', '#1E9C70', 18) + bvlBtn('fin', 320, 280, 170, 48, 'ที่เหลือเป็นเศษ', '#7E6ED6', 17);
        else s += qzTag(300, 300, `ได้ ${st.k} ${u} เหลือ ${left} ${u}`, { s: 16, ...QZ_GRN, w: 230, th: 1 });
        return s + p1Move('p1-bob', ad1Monkey(70, 160, .9), -.6); },
      tap(id, st) { if (st.ready) return; const left = N - st.k * d;
        if (id === 'go') { if (left < d) return { bad: `เหลือ ${left} ${u} ไม่พอแจกครบ ${d} ตะกร้า` }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; }
        if (id === 'fin') { if (left >= d) return { bad: `ยังเหลือ ${left} ${u} พอแจกได้อีกรอบ` }; st.ready = true; } },
      key: st => N - st.k * d >= d ? 'go' : 'fin', solve(st) { st.k = q; st.ready = true; },
      steps: [{ ans: q, opts: [q - 1, q, q + 1, q + 2].filter(v => v > 0) }, { ans: rem, opts: j3dRemOpts(rem, d) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${N} ÷ ${d} = ${q} เศษ ${rem} (เศษน้อยกว่าตัวหารเสมอ)` }; },

  /* 1303 มัดไม้ไผ่ (หารทีละหลัก) */
  c3dBundle(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 0 ? rnd(2, 3) : rnd(3, 5); let N; do { N = rnd(d * 10 + 1, 99); } while ((lv === 0 && (Math.floor(N / 10) % d !== 0 || N % d !== 0)) || (lv === 1 && (Math.floor(N / 10) % d === 0 || N % d !== 0)) || (lv === 2 && (Math.floor(N / 10) % d === 0 || N % d === 0)) || Math.floor(N / d) < 10);
    const q = Math.floor(N / d), rem = N % d, T = Math.floor(N / 10), O = N % 10, SP = Math.min(132, 560 / d), BX = j => 300 - (d - 1) * SP / 2 + j * SP;
    return { ready: false, init(st) { st.bt = 0; st.st = 0; st.bk = 0; },
      ask: st => !st.ready ? `ไม้ไผ่ ${N} ลำ (มัดละ 10) แบ่งให้เพื่อน ${d} คนเท่า ๆ กัน — แจกมัดก่อน มัดที่เหลือแจกไม่ครบให้แตะแกะมัด แล้วแจกทีละลำ` : st.done ? `${N} ÷ ${d} = ${q}${rem ? ` เศษ ${rem}` : ''}` : st.step === 0 ? 'ได้คนละกี่ลำ' : 'เหลือกี่ลำ (เศษ)',
      hint: st => { const mt = T - st.bt * d - st.bk, ms = O + st.bk * 10 - st.st * d; return !st.ready ? (mt >= d ? 'ยังมีมัดพอแจกครบทุกคน แจกมัดก่อน' : mt > 0 ? 'มัดที่เหลือแจกไม่ครบ แตะมัดเพื่อแกะเป็น 10 ลำ' : ms >= d ? 'แจกลำเดี่ยวคนละ 1 ลำ' : 'ที่เหลือไม่พอแจกครบ แตะ “เสร็จ”') : st.step === 0 ? `คนละ ${st.bt} มัด กับ ${st.st} ลำ` : 'นับลำเดี่ยวที่เหลือ'; },
      draw(st) { const mt = T - st.bt * d - st.bk, ms = O + st.bk * 10 - st.st * d; let s = j3Bg({ trees: false }) + `<rect x="20" y="16" width="560" height="104" rx="16" fill="#F6E7C8" stroke="#C9A56A" stroke-width="2.5"/>` + ad1T(300, 36, `กองกลาง: ${mt} มัด ${ms} ลำ`, { s: 14, c: '#6B3E12', th: 1 });
        const bun = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + range(0, 6).map(i => `<rect x="${i * 5}" y="0" width="5" height="46" rx="2" fill="#9CCB5A" stroke="#5E8E2E" stroke-width="1"/>`).join('') + `<rect x="-2" y="18" width="39" height="8" rx="3" fill="#C98A4B"/></g>`, one = (x, y, k = 1) => `<rect x="${x}" y="${y}" width="${5 * k}" height="${46 * k}" rx="2" fill="#9CCB5A" stroke="#5E8E2E" stroke-width="1"/>`;
        for (let j = 0; j < mt; j++) s += `<g${st.ready ? '' : ` data-t="b${j}" class="ad1-tap"`}><rect x="${34 + j * 46}" y="50" width="42" height="56" fill="transparent"/>${bun(36 + j * 46, 56, 1)}</g>`;
        for (let j = 0; j < ms; j++) s += one(36 + mt * 46 + 8 + j * 10, 56);
        for (let j = 0; j < d; j++) { const x = BX(j), hw = SP / 2 - 5; s += `<rect x="${x - hw}" y="130" width="${hw * 2}" height="138" rx="14" fill="#FFFDF6" stroke="#C9C3E3" stroke-width="2"/>` + p1Art('kid' + [1, 4, 7, 10, 2][j], x, 266, 40);
          for (let t = 0; t < st.bt; t++) s += bun(x - (st.bt * 24 - 4) / 2 + t * 24, 138, .62); for (let t = 0; t < st.st; t++) s += one(x - (st.st * 7) / 2 + t * 7, 176, .7); }
        if (!st.ready) s += bvlBtn('gb', 70, 282, 150, 46, 'แจกมัด', '#2F7BC0', 17) + bvlBtn('gs', 230, 282, 150, 46, 'แจกทีละลำ', '#1E9C70', 17) + bvlBtn('fin', 390, 282, 140, 46, 'เสร็จ', '#7E6ED6', 17);
        else s += qzTag(300, 302, `คนละ ${st.bt} มัด ${st.st} ลำ = ${q} ลำ${rem ? ` เหลือ ${rem}` : ''}`, { s: 15, ...QZ_GRN, w: 290, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const mt = T - st.bt * d - st.bk, ms = O + st.bk * 10 - st.st * d;
        if (id === 'gb') { if (mt < d) return { bad: mt ? `เหลือ ${mt} มัด ไม่พอแจกครบ ${d} คน — แกะมัดก่อน` : 'ไม่มีมัดเหลือแล้ว' }; st.bt++; sfx.pop && sfx.pop(3); return; }
        if (id[0] === 'b') { if (mt >= d) return { bad: `มัดยังพอแจกได้ครบ ${d} คน แจกมัดก่อน` }; st.bk++; sfx.pop && sfx.pop(5); return; }
        if (id === 'gs') { if (mt > 0) return { bad: mt >= d ? 'แจกมัดก่อนจะเร็วกว่า' : 'ยังมีมัดที่เหลือ แตะแกะมัดก่อน' }; if (ms < d) return { bad: `เหลือ ${ms} ลำ ไม่พอแจกครบ ${d} คน` }; st.st++; sfx.pop && sfx.pop(4); return; }
        if (id === 'fin') { if (mt > 0 || ms >= d) return { bad: 'ยังแจกได้อีก' }; st.ready = true; } },
      key: st => { const mt = T - st.bt * d - st.bk, ms = O + st.bk * 10 - st.st * d; return mt >= d ? 'gb' : mt > 0 ? 'b0' : ms >= d ? 'gs' : 'fin'; }, solve(st) { st.bt = Math.floor(T / d); st.bk = T % d; st.st = Math.floor((O + st.bk * 10) / d); st.ready = true; },
      steps: rem ? [{ ans: q, opts: [q - 1, q, q + 1, q + 10].sort((a, b) => a - b) }, { ans: rem, opts: j3dRemOpts(rem, d) }] : [{ ans: q, opts: [q - 1, q, q + 1, q + 10].sort((a, b) => a - b) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${N} ÷ ${d} = ${q}${rem ? ` เศษ ${rem}` : ''} — หารหลักสิบก่อน แล้วหลักหน่วย` }; },

  /* 1304 ใบไม้บังเลขในหารยาว */
  c3dLeaf(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(2, 9); let N; do { N = rnd(100, 999); } while (N < d * 10 || j3dSteps(N, d).length < 2 || (lv === 0 && N % d) );
    const S = j3dSteps(N, d), base = j3dLD(N, d), pool = base.cells.filter(c => lv === 0 ? c.k[0] === 'q' : lv === 1 ? c.k[0] === 'p' || c.k[0] === 'r' : c.k[0] !== 'n'), K = shuffle(pool).slice(0, lv === 0 ? Math.min(2, pool.length) : 3).sort((a, b) => a.y - b.y || a.x - b.x).map(c => c.k), V = Object.fromEntries(base.cells.map(c => [c.k, c.v]));
    const q = Math.floor(N / d), rem = N % d;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${fmt(N)} ÷ ${d} — ใบไม้บังเลขไว้ ${K.length} ช่อง เติมช่องสีเหลืองทีละช่อง` : st.done ? `${fmt(N)} ÷ ${d} = ${q}${rem ? ` เศษ ${rem}` : ''}` : 'ผลหารคือเท่าใด',
      hint: st => { const k = K[Math.min(st.k, K.length - 1)]; return k[0] === 'q' ? 'ผลหาร: ตัวหาร × เลขนี้ ต้องได้ใกล้ ๆ แต่ไม่เกินจำนวนที่กำลังหาร' : k[0] === 'p' ? 'ผลคูณ = ผลหารหลักนั้น × ตัวหาร' : 'ผลลบ = จำนวนข้างบน − ผลคูณ แล้วดึงหลักถัดไปลงมา'; },
      draw(st) { const hide = Object.fromEntries(K.slice(st.k).map(k => [k, 1])); let s = j3Bg({ trees: false }) + `<rect x="120" y="10" width="300" height="278" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>`;
        s += j3dLD(N, d, { hide, cur: st.ready ? '' : K[st.k], leaf: true, x0: 240, y0: 80, rh: 30, cw: 34 }).s; if (!st.ready) s += j3dPad(296); else s += qzTag(510, 150, `= ${q}${rem ? ` เศษ ${rem}` : ''}`, { s: 18, ...QZ_GRN, w: 140 });
        return s + p1Move('p1-sway', p1Art('frog', 520, 260, 56), -.3); },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1), k = K[st.k]; if (v !== V[k]) return { bad: k[0] === 'q' ? `ลอง ${v} × ${d} = ${v * d} — ยังไม่ใช่` : `ยังไม่ใช่ ${k[0] === 'p' ? 'ลองคูณผลหารกับตัวหารอีกครั้ง' : 'ลองลบอีกครั้ง'}` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k >= K.length) st.ready = true; },
      key: st => 'k' + V[K[st.k]], solve(st) { st.k = K.length; st.ready = true; },
      steps: [{ ans: q, opts: j3Opts(q, [q + 10, q - 1, q + 1]).map(x => +x.replace(/,/g, '')) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(N)} ÷ ${d} = ${q}${rem ? ` เศษ ${rem}` : ''}` }; },

  /* 1305 ขั้นตอนหารยาว: หาร → คูณ → ลบ → ดึงลง */
  c3dSteps(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 0 ? rnd(2, 4) : rnd(3, 9); let N; do { N = rnd(1000, 9999); } while (lv < 2 && N % d || j3dSteps(N, d).length < 3);
    const S = j3dSteps(N, d), q = Math.floor(N / d), rem = N % d, ACT = [];
    S.forEach((t, k) => { ACT.push('div', 'mul', 'sub'); if (k < S.length - 1) ACT.push('down'); });
    const NM = { div: 'หาร', mul: 'คูณ', sub: 'ลบ', down: 'ดึงลง' }, CO = { div: '#C2185B', mul: '#6B3E12', sub: '#7E6ED6', down: '#2F7BC0' };
    const view = n => { const k = Math.floor(n / 4), m = n % 4; return { upto: k + (m > 0 ? 1 : 0), part: m === 1 ? 'q' : m === 2 ? 'p' : m === 3 ? 'r' : null }; };
    return { ready: false, init(st) { st.n = 0; },
      ask: st => !st.ready ? `${fmt(N)} ÷ ${d} — ทำทีละขั้น: แตะการ์ดขั้นต่อไป (${st.n} / ${ACT.length})` : st.done ? `${fmt(N)} ÷ ${d} = ${fmt(q)}${rem ? ` เศษ ${rem}` : ''}` : st.step === 0 ? 'ผลหารคือเท่าใด' : 'เศษคือเท่าใด',
      hint: st => !st.ready ? (st.wrong >= 2 ? 'วิธีคิดทีละขั้น: หาร (หาผลหารหลักนั้น) → คูณ (ผลหาร × ตัวหาร) → ลบ → ดึงหลักถัดไปลงมา แล้ววนใหม่' : 'หาร คูณ ลบ ดึงลง วนไปจนครบทุกหลัก') : 'ผลหารอยู่บนเส้น เศษอยู่ล่างสุด',
      draw(st) { const v = view(st.n); let s = j3Bg({ trees: false }) + `<rect x="30" y="8" width="360" height="326" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>` + j3dLD(N, d, { upto: v.upto, part: v.part, x0: 160, y0: 76, rh: 28, cw: 34 }).s;
        const nx = ACT[st.n]; if (!st.ready) { ['div', 'mul', 'sub', 'down'].forEach((a, j) => { s += `<g data-t="a${a}" class="ad1-tap"><rect x="414" y="${40 + j * 62}" width="166" height="52" rx="14" fill="${CO[a]}"/>${ad1T(497, 74 + j * 62, NM[a], { s: 22, c: '#fff', th: 1 })}</g>`; }); if (st.help) s += `<rect x="408" y="${34 + ['div', 'mul', 'sub', 'down'].indexOf(nx) * 62}" width="178" height="64" rx="16" fill="none" stroke="#F2AE2E" stroke-width="4" stroke-dasharray="9 6" class="gx-pulse"/>`; }
        if (!st.ready) s += ad1T(497, 300, st.n ? `ล่าสุด: ${NM[ACT[st.n - 1]]}` : 'เริ่มที่ “หาร”', { s: 15, c: '#5E5883', th: 1 }); return s; },
      tap(id, st) { if (st.ready) return; const a = id.slice(1); if (a !== ACT[st.n]) return { bad: `ขั้นต่อไปยังไม่ใช่ “${NM[a]}” — ${st.n ? `เพิ่ง${NM[ACT[st.n - 1]]}ไป` : 'เริ่มต้นด้วยการหาร'}` }; st.n++; sfx.pop && sfx.pop(st.n % 8 + 2); if (st.n === ACT.length) st.ready = true; },
      key: st => 'a' + ACT[st.n], solve(st) { st.n = ACT.length; st.ready = true; },
      steps: rem ? [{ ans: fmt(q), opts: j3Opts(q, [q + 10, q - 1, q * 10]) }, { ans: rem, opts: j3dRemOpts(rem, d) }] : [{ ans: fmt(q), opts: j3Opts(q, [q + 10, q - 1, q * 10]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(N)} ÷ ${d} = ${fmt(q)}${rem ? ` เศษ ${rem}` : ''}` }; },

  /* 1306 หารสั้น */
  c3dShort(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(2, 9); let N, Q, C;
    for (let t = 0; t < 500; t++) { N = lv === 0 ? rnd(100, 999) : rnd(1000, 9999); if (N < d * 10) continue; const D = String(N).split('').map(Number); Q = []; C = []; let c = 0; D.forEach(x => { const cur = c * 10 + x; Q.push(Math.floor(cur / d)); C.push(c); c = cur % d; });
      const zero = Q.slice(1).includes(0); if ((lv === 2) === zero && (lv === 0 ? N % d === 0 : true)) break; }
    const D = String(N).split('').map(Number), start = Q[0] === 0 ? 1 : 0, rem = N % d, q = Math.floor(N / d), cw = 46, x0 = 300 - (D.length - 1) * cw / 2, X = i => x0 + i * cw;
    return { ready: false, init(st) { st.k = start; },
      ask: st => !st.ready ? `หารสั้น ${fmt(N)} ÷ ${d} — เติมผลหารใต้เส้นทีละหลัก จากซ้ายไปขวา` : st.done ? `${fmt(N)} ÷ ${d} = ${fmt(q)}${rem ? ` เศษ ${rem}` : ''}` : 'เศษคือเท่าใด',
      hint: st => { const i = Math.min(st.k, D.length - 1), cur = C[i] * 10 + D[i]; return !st.ready ? `${C[i] ? `เศษ ${C[i]} กับ ${D[i]} เป็น ${cur}` : `หลักนี้ ${D[i]}`} ÷ ${d} ได้ ${Q[i]}${cur % d ? ` เศษ ${cur % d}` : ''}${cur < d ? ' (น้อยกว่าตัวหาร ได้ 0)' : ''}` : `${C[D.length - 1] * 10 + D[D.length - 1]} − ${Q[D.length - 1] * d}`; },
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="${X(0) - 110}" y="40" width="${D.length * cw + 170}" height="170" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>`;
        s += ad1T(X(0) - 64, 112, d, { s: 34, c: '#2F7BC0' }) + `<path d="M${X(0) - 46} 76 q14 24 0 50" fill="none" stroke="#2B2550" stroke-width="3"/><path d="M${X(0) - 26} 128 H${X(D.length - 1) + 26}" stroke="#2B2550" stroke-width="3"/>`;
        D.forEach((x, i) => { s += ad1T(X(i), 114, x, { s: 34 }); if (i > start && i <= st.k && C[i]) s += ad1T(X(i) - 17, 92, C[i], { s: 15, c: '#E5487A' });
          if (i < start) return; if (i < st.k) s += ad1T(X(i), 178, Q[i], { s: 34, c: '#C2185B' }); else if (i === st.k && !st.ready) s += `<rect x="${X(i) - 20}" y="144" width="40" height="44" rx="9" fill="#FFF0B8" stroke="#E5A92E" stroke-width="3"/>`; });
        if (st.ready && rem) s += qzTag(X(D.length - 1) + 40, 230, `เหลือเศษ ?`, { s: 15, ...QZ_RED, w: 110, th: 1 });
        else if (!st.ready && st.help) { const cur = C[st.k] * 10 + D[st.k]; s += qzTag(300, 242, `${cur} ÷ ${d} = ?`, { s: 18, ...QZ_BLU, w: 150 }); }
        if (!st.ready) s += j3dPad(286); return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== Q[st.k]) { const cur = C[st.k] * 10 + D[st.k]; return { bad: `${cur} ÷ ${d} ไม่ได้ ${v} — ${v * d > cur ? `${v} × ${d} = ${v * d} มากเกิน ${cur}` : `ยังแบ่งได้มากกว่านี้`}` }; } st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k >= D.length) st.ready = true; },
      key: st => 'k' + Q[st.k], solve(st) { st.k = D.length; st.ready = true; },
      steps: [{ ans: rem, opts: j3dRemOpts(rem, d) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(N)} ÷ ${d} = ${fmt(q)}${rem ? ` เศษ ${rem}` : ''}` }; },

  /* 1307 กล่องปริศนา □ */
  c3dLock(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(3, 9), q = lv === 0 ? rnd(11, 40) : rnd(4, 12), N = d * q;
    const T = lv === 0 ? { e: `□ ÷ ${d} = ${q}`, ans: N, right: `${q} × ${d}`, opts: [`${q} × ${d}`, `${q} ÷ ${d}`, `${q} + ${d}`], why: 'ไม่รู้ตัวตั้ง ใช้ผลหาร × ตัวหาร' } : lv === 1 ? { e: `${N} ÷ □ = ${q}`, ans: d, right: `${N} ÷ ${q}`, opts: [`${N} ÷ ${q}`, `${N} × ${q}`, `${N} − ${q}`], why: 'ไม่รู้ตัวหาร ใช้ตัวตั้ง ÷ ผลหาร' } : { e: `□ × ${d} = ${N}`, ans: q, right: `${N} ÷ ${d}`, opts: [`${N} ÷ ${d}`, `${N} × ${d}`, `${N} − ${d}`], why: 'คูณกันได้ผลคูณ หาตัวที่หายไปใช้การหาร' };
    return { ready: true,
      ask: st => st.done ? `□ = ${fmt(T.ans)}` : st.step === 0 ? `${T.e} — ใช้ประโยคใดหาจำนวนใน □` : `□ คือเท่าใด`,
      hint: st => st.step === 0 ? T.why : `${T.right} = ${fmt(T.ans)} — ตรวจโดยแทนค่ากลับ`,
      draw(st) { const open = st.done; let s = j3Bg() + `<rect x="150" y="30" width="300" height="76" rx="18" fill="#FFFDF6" stroke="#C9B07A" stroke-width="3"/>` + ad1T(300, 80, T.e.replace('□', open ? fmt(T.ans) : '□'), { s: 32, c: open ? '#1E9C70' : '#2B2550' });
        s += `<rect x="230" y="150" width="140" height="100" rx="12" fill="#C98A4B" stroke="#6B3E12" stroke-width="3"/>` + (open ? `<g class="tx-pop"><rect x="222" y="118" width="156" height="30" rx="8" fill="#E0A35A" stroke="#6B3E12" stroke-width="3" transform="rotate(-14 230 148)"/></g>` + ad1T(300, 210, fmt(T.ans), { s: 34, c: '#FFE08A' }) : `<rect x="222" y="136" width="156" height="30" rx="8" fill="#E0A35A" stroke="#6B3E12" stroke-width="3"/><rect x="286" y="160" width="28" height="34" rx="6" fill="#FFD23F" stroke="#6B3E12" stroke-width="2.5"/>` + ad1T(300, 230, '?', { s: 30, c: '#FFE08A' }));
        if (st.step >= 1 && !open) s += qzTag(300, 290, `${T.right} = ?`, { s: 20, ...QZ_BLU, w: 200 });
        return s + p1Move('p1-sway', p1Art('frog', 520, 290, 60), -.5); },
      steps: [{ ans: T.right, opts: shuffle(T.opts), wide: true }, { ans: fmt(T.ans), opts: j3Opts(T.ans, [T.ans + d, T.ans - 1, T.ans + 10]) }], dots: () => [], doneMsg: () => `ถูกต้อง! □ = ${fmt(T.ans)} — ตรวจ: ${T.e.replace('□', fmt(T.ans))}` }; },

  /* 1308 ตลาดผลไม้ป่า (หารลงตัว) */
  c3dPack(_i, _b, _m, r) { const lv = r.lv || 0, [e, fn, u] = pick(J3D_FR), nm = pick(BTM_NM), grp = lv !== 1, k = lv === 2 ? rnd(11, 24) : rnd(3, 9), p = lv === 2 ? rnd(3, 6) : rnd(3, 8), N = k * p;
    const story = grp ? `${nm}มี${fn} ${N} ${u} ใส่ถุงละ ${k} ${u} ได้กี่ถุง` : `${nm}มี${fn} ${N} ${u} แบ่งให้เพื่อน ${p} คนเท่า ๆ กัน ได้คนละกี่${u}`, ans = grp ? p : k, by = grp ? k : p, unit = grp ? 'ถุง' : u;
    const S = [`${N} ÷ ${by} = □`, `${N} × ${by} = □`, `${N} − ${by} = □`, `${by} ÷ ${N} = □`].filter(t => !(t.startsWith(`${by} ÷`) && by === N));
    return { ready: true,
      ask: st => st.done ? `${N} ÷ ${by} = ${ans} ตอบ ${ans} ${unit}` : st.step === 0 ? `${story} — ประโยคใดตรงกับเรื่อง` : `ตอบ: ได้กี่${unit}`,
      hint: st => st.step === 0 ? (grp ? 'แบ่งเป็นกลุ่ม กลุ่มละเท่า ๆ กัน → หาร (ทั้งหมด ÷ จำนวนต่อกลุ่ม)' : 'แบ่งให้เท่า ๆ กัน → หาร (ทั้งหมด ÷ จำนวนคน)') : `ท่องแม่ ${by}: ${by} × ${ans} = ${N}`,
      draw(st) { let s = j3Bg() + bmzStory([story], 14); const show = st.step >= 1 || st.done, n = Math.min(N, 60);
        if (show) { const G = grp ? p : p, per = grp ? k : k; for (let g = 0; g < Math.min(G, 8); g++) { const x = 300 - (Math.min(G, 8) - 1) * 66 / 2 + g * 66; s += `<rect x="${x - 28}" y="120" width="56" height="${Math.min(per, 24) <= 12 ? 108 : 150}" rx="10" fill="${grp ? '#FFF0D0' : '#EEF6FF'}" stroke="${grp ? '#C9A56A' : '#8FB8E0'}" stroke-width="2"/>`; for (let t = 0; t < Math.min(per, 24); t++) s += p1Art(e, x - 16 + (t % 3) * 16, 142 + Math.floor(t / 3) * 15, 16); s += st.done ? ad1T(x, 286, grp ? `ถุงที่ ${g + 1}` : `คนที่ ${g + 1}`, { s: 11, c: '#5E5883', th: 1 }) : ''; } }
        else { for (let t = 0; t < n; t++) s += p1Art(e, 120 + (t % 15) * 24, 140 + Math.floor(t / 15) * 26, 22); if (N > 60) s += ad1T(300, 260, `(${N} ${u})`, { s: 15, c: '#6B3E12', th: 1 }); }
        return s; },
      steps: [{ ans: S[0], opts: shuffle(S.slice(0, 3)), wide: true }, { ans, opts: [ans - 1, ans, ans + 1, ans + 2].filter(v => v > 0) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${N} ÷ ${by} = ${ans} ${grp ? `ได้ ${ans} ถุง` : `ได้คนละ ${ans} ${u}`}` }; },

  /* 1309 เรือข้ามลำธาร (มีเศษ) */
  c3dBoat(_i, _b, _m, r) { const lv = r.lv || 0, k = rnd(3, 6), q = rnd(3, 7), rem = rnd(1, k - 1), N = k * q + rem, nm = pick(BTM_NM);
    if (lv === 2) { const [e, fn, u] = pick(J3D_FR), S0 = [`มี${fn} ${N} ${u} ใส่ถุงละ ${k} ${u} ได้กี่ถุง เหลือกี่${u}`, `มี${fn} ${N} ${u} ซื้อมาอีก ${k} ${u} มีทั้งหมดกี่${u}`, `มี${fn} ${k} ${u} ถุงละ ${N} ${u} มีทั้งหมดกี่${u}`];
      return { ready: true, ask: st => st.done ? `${N} ÷ ${k} = ${q} เศษ ${rem}` : `โจทย์ใดเขียนเป็นประโยค ${N} ÷ ${k} = ${q} เศษ ${rem} ได้`, hint: () => 'การหาร = แบ่งเป็นกลุ่มละเท่า ๆ กัน มีเหลือคือเศษ',
        draw: st => j3Bg() + qzTag(300, 60, `${N} ÷ ${k} = ${q} เศษ ${rem}`, { s: 26, ...QZ_BLU, w: 330 }) + (st.done ? bmzStory([S0[0]], 150) : (() => { const x0 = 300 - (q + 1) * 32, cx = g => x0 + g * 64 + 32, box = (g, n, f, stc) => `<rect x="${cx(g) - 28}" y="128" width="56" height="${Math.ceil(k / 2) * 26 + 14}" rx="10" fill="${f}" stroke="${stc}" stroke-width="2"/>` + range(0, n - 1).map(t => p1Art(e, cx(g) - 12 + (t % 2) * 24, 158 + Math.floor(t / 2) * 26, 24)).join('');
          return range(0, q - 1).map(g => box(g, k, '#FFF0D0', '#C9A56A')).join('') + box(q, rem, '#FFF0F4', '#E5487A') + ad1T(cx(q), 122, 'เศษ', { s: 14, c: '#C2185B', th: 1 }); })()),
        steps: [{ ans: S0[0], opts: shuffle(S0), wide: true, cls: 'bl-long' }], dots: () => [], doneMsg: () => `ถูกต้อง! ได้ ${q} ถุง เหลือ ${rem} — ${N} ÷ ${k} = ${q} เศษ ${rem}` }; }
    const need = lv === 0, ans = need ? q + 1 : q, story = need ? `นักท่องเที่ยว ${N} คน นั่งเรือได้ลำละ ${k} คน ต้องใช้เรืออย่างน้อยกี่ลำ` : `${nm}มีดอกไม้ ${N} ดอก ทำช่อละ ${k} ดอก ได้ครบช่อกี่ช่อ`;
    return { ready: true,
      ask: st => st.done ? `ตอบ ${ans} ${need ? 'ลำ' : 'ช่อ'}` : st.step === 0 ? `${story} — ${N} ÷ ${k} ได้เท่าใด` : `ตอบ: ${need ? 'ต้องใช้เรือกี่ลำ' : 'ได้ครบช่อกี่ช่อ'}`,
      hint: st => st.step === 0 ? `${k} × ${q} = ${k * q} เหลือ ${rem}` : need ? `เหลือ ${rem} คน ก็ต้องมีเรืออีก 1 ลำ ให้ทุกคนได้ข้าม` : `เหลือ ${rem} ดอก ไม่พอทำอีก 1 ช่อ`,
      draw(st) { let s = j3Bg({ trees: false }) + bmzStory([story], 12) + `<path d="M0 150 Q300 130 600 150 V290 H0Z" fill="#6EC6E8"/>`;
        if (need) { const show = st.step >= 1; for (let b = 0; b < (show ? q + 1 : q); b++) { const x = 60 + b * (480 / Math.max(q, q + 1)) , full = b < q; s += `<path d="M${x - 30} 210 H${x + 30} L${x + 22} 232 H${x - 22}Z" fill="${full ? '#C98A4B' : '#FFE08A'}" stroke="#6B3E12" stroke-width="2.5"/>` + Array.from({ length: full ? k : rem }, (_, t) => `<circle cx="${x - 20 + (t % 3) * 20}" cy="${198 - Math.floor(t / 3) * 14}" r="6" fill="${['#E5487A', '#2F7BC0', '#EC7F1E'][t % 3]}"/>`).join(''); }
          if (!show) s += ad1T(540, 200, `+ เหลือ ${rem} คน`, { s: 15, c: '#C2185B', th: 1, a: 'end' }); }
        else { for (let b = 0; b < q; b++) { const x = 70 + b * 66; s += Array.from({ length: k }, (_, t) => p1Art('flower', x - 16 + (t % 3) * 16, 214 - Math.floor(t / 3) * 20, 24)).join('') + `<rect x="${x - 18}" y="216" width="36" height="12" rx="4" fill="#E5487A"/>`; } s += Array.from({ length: rem }, (_, t) => p1Art('flower', 70 + q * 66 + (t % 3) * 20, 226 - Math.floor(t / 3) * 20, 24)).join('') + ad1T(70 + q * 66 + 10, 256, 'เหลือ', { s: 12, c: '#C2185B', th: 1 }); }
        return s; },
      steps: [{ ans: `${q} เศษ ${rem}`, opts: shuffle([`${q} เศษ ${rem}`, `${q + 1} เศษ ${rem}`, `${q} เศษ ${rem + k}`]), wide: true }, { ans, opts: [q - 1, q, q + 1, q + 2].filter(v => v > 0) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${N} ÷ ${k} = ${q} เศษ ${rem} → ${need ? `ต้องใช้เรือ ${ans} ลำ (เศษก็ต้องมีเรือ)` : `ได้ ${ans} ช่อ (เศษไม่พอ 1 ช่อ)`}` }; }
});

/* ด่าน 1301–1309 */
[[1301, 'c3dGuess', 'เดาผลหาร'], [1302, 'c3dShare', 'ลิงแบ่งกล้วย'], [1303, 'c3dBundle', 'มัดไม้ไผ่'], [1304, 'c3dLeaf', 'ใบไม้บังเลข'], [1305, 'c3dSteps', 'หาร คูณ ลบ ดึงลง'], [1306, 'c3dShort', 'หารสั้น'], [1307, 'c3dLock', 'กล่องปริศนา'], [1308, 'c3dPack', 'ตลาดผลไม้ป่า'], [1309, 'c3dBoat', 'เรือข้ามลำธาร']].forEach(([id, kind, title]) => { const L = LESSONS_P3C8.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
