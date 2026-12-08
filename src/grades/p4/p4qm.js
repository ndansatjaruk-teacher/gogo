/* =========================================================
   v408 (ผู้ใช้ขอ: เกมเสริม ป.4 โจทย์เชาวน์ เน้นภาพ) แบบฝึกหัดเสริม ป.4 บทที่ 3 การคูณและการหารจำนวนนับ (ด่าน 441–460) · Q.addPlay · คำนำหน้า q4m · ชนิดเกม c4m*
   441 / 442 / 444 c4mArea1 / c4mArea2 / c4mArea3  แปลงสี่เหลี่ยมพื้นที่: แยกตัวคูณตามหลัก แตะผลคูณย่อยของแต่ละช่องทีละช่อง → รวมเป็นผลคูณ
   443 c4mZero    เติมศูนย์: คูณเลขที่ไม่ใช่ 0 ก่อน แล้วแตะเติม 0 ให้ครบจำนวน (เกิน = ผิด) → ผลคูณ
   445 c4mCheck   อูฐคิดผลคูณ: ปัดตัวคูณทั้งสอง → ผลคูณโดยประมาณ → คำตอบสมเหตุสมผลไหม
   446 / 450 / 452 c4mLeaf1 / c4mLeaf2 / c4mLeaf3  ใบปาล์มบังเลขในหารยาว (ตัวหาร 1 / 2 / 3 หลัก): เติมช่องที่บังทีละช่องด้วยแป้นเลข
   447 c4mShort   หารสั้นตัวตั้ง 5–6 หลัก: เติมผลหารทีละหลัก เห็นเศษตัวเล็กไปหน้าหลักถัดไป
   448 / 449 / 451 c4mGuess10 / c4mGuess2 / c4mGuess3  เดาผลหารทีละหลัก (ตัวหารเป็นพหุคูณของ 10 / 2 หลัก / 3 หลัก): ปัดตัวหารช่วยเดา กระดานคูณ-ลบบอกว่ามากไป/น้อยไป
   453 c4mFamily  บ้านตระกูลคูณหาร: แตะประโยคทุกประโยคที่เป็นครอบครัวเดียวกัน → ตรวจการหารด้วยการคูณ
   454 c4mUnkMul  แปลงผักรูปสี่เหลี่ยม: □ × b = c — แตะด้านที่ไม่รู้ → ประโยคที่ใช้หา □ → □
   455 c4mUnkDiv  แบ่งอินทผลัมใส่กล่อง: □ ÷ b = c / a ÷ □ = c — แตะส่วนที่ไม่รู้ → ประโยค → □
   456 c4mHop     จิงโจ้ทะเลทรายกระโดดทีละเท่า ๆ กัน: กระโดดให้ใกล้เป้าที่สุดแต่ไม่เกิน → □ มากที่สุดเท่าไร
   457 c4mPat     แบบรูป: แตะลูกศรกฎ (× หรือ ÷ เท่าไร) → จำนวนที่หายไป
   458 c4mAsk     อ่านโจทย์คูณหาร: ถาม/บอก (มีข้อมูลเกิน) → ประโยค → คำตอบ
   459 c4mShow    แสดงวิธีทำโจทย์คูณหาร: เรียงการ์ด → คำตอบ
   460 c4mMake    สร้างโจทย์จากประโยค × / ÷ : แตะการ์ดโจทย์ที่ตรง → คำตอบ
   ใช้ j3dLD / j3dSteps ของ p3jd.js และตัวช่วยกลาง q4* · ไฟล์นี้อยู่หลัง p4qb.js
   ========================================================= */
/* แปลงสี่เหลี่ยมพื้นที่ A × B: แยก A, B ตามหลัก (ส่วนที่ไม่ใช่ 0) */
function q4mArea(A, B, r) { const parts = n => q4Dig(n).map((d, i) => d * 10 ** i).filter(v => v).reverse(), PA = parts(A), PB = parts(B), cells = []; PB.forEach((b, i) => PA.forEach((a, j) => cells.push([i, j, a, b])));
  const P = A * B, W = 440, Hh = PB.length > 1 ? 150 : 90, x0 = 120, y0 = 92, sw0 = PA.map(a => Math.max(64, W * Math.sqrt(a) / PA.reduce((s, x) => s + Math.sqrt(x), 0))), sw = sw0.map(v => v * W / sw0.reduce((s, x) => s + x, 0)), sh0 = PB.map(b => PB.length > 1 ? Math.max(46, Hh * Math.sqrt(b) / PB.reduce((s, x) => s + Math.sqrt(x), 0)) : Hh), sh = sh0.map(v => v * Hh / sh0.reduce((s, x) => s + x, 0)), cx = j => x0 + sw.slice(0, j).reduce((s, x) => s + x, 0), cy = i => y0 + sh.slice(0, i).reduce((s, x) => s + x, 0);
  const optsFor = ([, , a, b]) => shuffle([a * b, a * b * 10, Math.max(1, a * b / 10)].filter((v, k, arr) => Number.isInteger(v) && arr.indexOf(v) === k));
  return { ready: false, init(st) { st.k = 0; st.op = optsFor(cells[0]); },
    ask: st => !st.ready ? `${fmt(A)} × ${fmt(B)} — แยกเป็นช่อง ๆ แตะผลคูณของช่องสีเหลือง (${st.k + 1} / ${cells.length})` : st.done ? `${fmt(A)} × ${fmt(B)} = ${fmt(P)}` : 'รวมผลคูณทุกช่องได้เท่าใด',
    hint: st => !st.ready ? (() => { const [, , a, b] = cells[st.k]; return `${fmt(a)} × ${fmt(b)}: คูณเลขที่ไม่ใช่ 0 (${String(a).replace(/0+$/, '')} × ${String(b).replace(/0+$/, '')}) แล้วเติม 0 รวม ${(String(a).match(/0+$/) || [''])[0].length + (String(b).match(/0+$/) || [''])[0].length} ตัว`; })() : cells.map(([, , a, b]) => fmt(a * b)).join(' + '),
    draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 36, `${fmt(A)} × ${fmt(B)}`, { s: 22, ...QZ_BLU, w: 300 });
      PA.forEach((a, j) => { s += ad1T(cx(j) + sw[j] / 2, y0 - 10, fmt(a), { s: 15, c: '#B85A0A' }); }); PB.forEach((b, i) => { s += ad1T(x0 - 10, cy(i) + sh[i] / 2 + 6, fmt(b), { s: 15, c: '#1F5F94', a: 'end' }); });
      cells.forEach(([i, j, a, b], k) => { const done = k < st.k, cur = k === st.k && !st.ready; s += `<rect x="${cx(j)}" y="${cy(i)}" width="${sw[j]}" height="${sh[i]}" fill="${done ? '#D9F2E7' : cur ? '#FFE08A' : '#FFFDF6'}" stroke="#8A6A3A" stroke-width="2"/>` + ad1T(cx(j) + sw[j] / 2, cy(i) + sh[i] / 2 + 6, done ? fmt(a * b) : cur ? `${fmt(a)}×${fmt(b)}` : '', { s: sw[j] < 80 ? 11 : 13, c: done ? '#1E7A58' : '#6B3E12' }); });
      if (!st.ready) st.op.forEach((v, j) => { s += `<g data-t="v${v}" class="ad1-tap"><rect x="${70 + j * 160}" y="276" width="140" height="48" rx="12" fill="#2F7BC0"/>${ad1T(140 + j * 160, 307, fmt(v), { s: 17, c: '#fff' })}</g>`; });
      else s += qzTag(300, 296, cells.map(([, , a, b]) => fmt(a * b)).join(' + ').slice(0, 64), { s: 14, ...QZ_GRN, w: 520 });
      return s; },
    tap(id, st) { if (st.ready) return; const v = +id.slice(1), [, , a, b] = cells[st.k]; if (v !== a * b) return { bad: `${fmt(a)} × ${fmt(b)} ไม่ใช่ ${fmt(v)} — นับจำนวน 0 ให้ดี` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === cells.length) st.ready = true; else st.op = optsFor(cells[st.k]); },
    key: st => 'v' + cells[st.k][2] * cells[st.k][3], solve(st) { st.k = cells.length; st.ready = true; },
    steps: [{ ans: fmt(P), opts: q4Opts(P, [P + 10 ** (String(B).length), P - A, A * (B + 1)].filter(v => v > 0 && v !== P)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(A)} × ${fmt(B)} = ${fmt(P)}` }; }
/* หารยาว — ใบปาล์มบังเลข */
function q4mLeaf(N, d, lv) { const base = j3dLD(N, d), pool = base.cells.filter(c => lv === 0 ? c.k[0] === 'q' : c.k[0] !== 'n'), K = shuffle(pool).slice(0, Math.min(lv === 0 ? 3 : 4, pool.length)).sort((a, b) => a.y - b.y || a.x - b.x).map(c => c.k), V = Object.fromEntries(base.cells.map(c => [c.k, c.v])), S = j3dSteps(N, d), q = Math.floor(N / d), rem = N % d, rh = S.length > 4 ? 20 : 24;
  return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? `${fmt(N)} ÷ ${d} — ใบปาล์มบังเลขไว้ เติมช่องสีเหลืองทีละช่อง` : st.done ? `${fmt(N)} ÷ ${d} = ${fmt(q)}${rem ? ` เศษ ${rem}` : ''}` : 'ผลหารคือเท่าใด',
    hint: st => { const k = K[Math.min(st.k, K.length - 1)]; return k[0] === 'q' ? `ผลหารหลักนี้: ${d} × ? ต้องใกล้แต่ไม่เกินจำนวนที่กำลังหาร` : k[0] === 'p' ? 'ผลคูณ = ผลหารหลักนั้น × ตัวหาร' : 'ผลลบ = จำนวนข้างบน − ผลคูณ แล้วดึงหลักถัดไปลงมา'; },
    draw(st) { const hide = Object.fromEntries(K.slice(st.k).map(k => [k, 1])); let s = q4Bg({ cactus: false }) + `<rect x="120" y="4" width="360" height="282" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>`;
      s += j3dLD(N, d, { hide, cur: st.ready ? '' : K[st.k], leaf: false, x0: 250 - (String(N).length - 4) * 14, y0: 70, rh, cw: 30, fs: rh < 22 ? 17 : 20 }).s; if (!st.ready) s += q4Pad(294); else s += qzTag(540, 140, `= ${fmt(q)}`, { s: 17, ...QZ_GRN, w: 110 }) + (rem ? qzTag(540, 186, `เศษ ${rem}`, { s: 16, ...QZ_RED, w: 100 }) : '');
      return s; },
    tap(id, st) { if (st.ready) return; const v = +id.slice(1), k = K[st.k]; if (v !== V[k]) return { bad: k[0] === 'q' ? `${d} × ${v} = ${fmt(d * v)} — ลองใหม่` : k[0] === 'p' ? 'ลองคูณผลหารหลักนั้นกับตัวหารอีกครั้ง' : 'ลองลบอีกครั้ง' }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k >= K.length) st.ready = true; },
    key: st => 'k' + V[K[st.k]], solve(st) { st.k = K.length; st.ready = true; },
    steps: [{ ans: fmt(q), opts: q4Opts(q, [q * 10, Math.floor(q / 10), q + 1].filter(v => v > 0 && v !== q)), wide: q >= 1000 }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(N)} ÷ ${d} = ${fmt(q)}${rem ? ` เศษ ${rem}` : ''}` }; }
/* เดาผลหารทีละหลัก (ตัวหารหลายหลัก) */
function q4mGuess(N, d) { const S = j3dSteps(N, d), q = Math.floor(N / d), rem = N % d, rd = d >= 100 ? q4Round(d, 100) : q4Round(d, 10), rh = S.length > 3 ? 23 : 27;
  return { ready: false, init(st) { st.k = 0; st.g = null; st.tried = []; },
    ask: st => !st.ready ? `${fmt(N)} ÷ ${fmt(d)} — ผลหารหลักที่ ${st.k + 1}: ${fmt(S[st.k].cur)} ÷ ${fmt(d)} ได้เท่าใด แตะเลข (ปัด ${d} เป็น ${fmt(rd)} ช่วยเดา)` : st.done ? `${fmt(N)} ÷ ${fmt(d)} = ${fmt(q)}${rem ? ` เศษ ${fmt(rem)}` : ''}` : 'เศษคือเท่าใด',
    hint: st => !st.ready ? `${fmt(S[st.k].cur)} ÷ ${fmt(rd)} ≈ ${Math.floor(S[st.k].cur / rd)} → ลองแล้วปรับ: ลบไม่ได้ = มากไป · เหลือมากกว่าตัวหาร = น้อยไป` : 'เศษคือตัวสุดท้ายข้างล่าง',
    draw(st) { let s = q4Bg({ cactus: false }) + `<rect x="20" y="4" width="380" height="330" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>`;
      s += j3dLD(N, d, { upto: st.k, x0: 200 - (String(N).length - 4) * 12, y0: 74, rh, cw: 30, fs: rh < 24 ? 18 : 21 }).s;
      if (!st.ready && st.g != null) { const t = S[st.k], p = st.g * d, rm = t.cur - p; s += `<rect x="410" y="12" width="180" height="94" rx="12" fill="${rm < 0 ? '#FFE3E6' : rm >= d ? '#FFF0D0' : '#D9F2E7'}" stroke="#C9B07A" stroke-width="2"/>` + ad1T(500, 40, `${fmt(d)} × ${st.g} = ${fmt(p)}`, { s: 15 }) + ad1T(500, 66, rm < 0 ? 'มากไป ลบไม่ได้' : `${fmt(t.cur)} − ${fmt(p)} = ${fmt(rm)}`, { s: 14, c: rm < 0 ? '#C2185B' : '#2B2550' }) + ad1T(500, 92, rm < 0 ? '' : rm >= d ? 'เหลือมากกว่าตัวหาร น้อยไป' : 'พอดี!', { s: 13, c: rm >= d ? '#B85A0A' : '#1E7A58', th: 1 }); }
      if (!st.ready) for (let k = 0; k <= 9; k++) { const x = 432 + (k % 3) * 52, y = 122 + Math.floor(k / 3) * 50, t = st.tried.includes(k); if (k === 9) continue; s += `<g data-t="g${k}" class="ad1-tap"><ellipse cx="${x + 18}" cy="${y + 20}" rx="23" ry="19" fill="${t ? '#E8D3A6' : '#5FAE48'}" stroke="#2E7D32" stroke-width="2.5"/>${ad1T(x + 18, y + 28, k, { s: 20, c: t ? '#8A6A3A' : '#fff' })}</g>`; }
      if (!st.ready) s += `<g data-t="g9" class="ad1-tap"><ellipse cx="502" cy="312" rx="23" ry="19" fill="${st.tried.includes(9) ? '#E8D3A6' : '#5FAE48'}" stroke="#2E7D32" stroke-width="2.5"/>${ad1T(502, 320, 9, { s: 20, c: '#fff' })}</g>`;
      return s; },
    tap(id, st) { if (st.ready) return; const g = +id.slice(1), t = S[st.k], rm = t.cur - g * d; st.g = g; if (!st.tried.includes(g)) st.tried.push(g);
      if (rm < 0) return { bad: `${fmt(d)} × ${g} = ${fmt(g * d)} มากกว่า ${fmt(t.cur)} — ผลหารต้องน้อยกว่า ${g}` }; if (rm >= d) return { bad: `เหลือ ${fmt(rm)} ยังมากกว่าหรือเท่ากับ ${fmt(d)} — ผลหารต้องมากกว่า ${g}` };
      st.k++; st.g = null; st.tried = []; sfx.pop && sfx.pop(st.k + 3); if (st.k === S.length) st.ready = true; },
    key: st => 'g' + S[st.k].q, solve(st) { st.k = S.length; st.ready = true; },
    steps: [{ ans: fmt(rem), opts: q4Opts(rem, [rem + d, rem + 1, Math.abs(rem - 1)].filter(v => v >= 0 && v !== rem)) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(N)} ÷ ${fmt(d)} = ${fmt(q)}${rem ? ` เศษ ${fmt(rem)}` : ''} — ตรวจ: ${fmt(q)} × ${fmt(d)}${rem ? ` + ${fmt(rem)}` : ''} = ${fmt(N)}` }; }
const q4mDivN = (lo, hi, d, exact) => { let N; do { N = rnd(lo, hi); if (exact) N -= N % d; } while (N < lo || Math.floor(N / d) < 10); return N; };

Object.assign(AD1_GEN, Object.fromEntries(['c4mArea1', 'c4mArea2', 'c4mArea3', 'c4mZero', 'c4mCheck', 'c4mLeaf1', 'c4mLeaf2', 'c4mLeaf3', 'c4mShort', 'c4mGuess10', 'c4mGuess2', 'c4mGuess3', 'c4mFamily', 'c4mUnkMul', 'c4mUnkDiv', 'c4mHop', 'c4mPat', 'c4mAsk', 'c4mShow', 'c4mMake'].map(k => [k, i => [i, 0, i % 3]])));

/* ตัวแบบโจทย์คูณหาร (458–460) */
const q4mStory = lv => { const nm = q4bNm(); if (lv === 0) { const a = rnd(120, 480), n = rnd(12, 48); return { op: '×', a, n, ans: a * n, info: [`อูฐ 1 ตัวขนอินทผลัมได้ ${fmt(a)} ผล`, `มีอูฐ ${n} ตัว`, `เดินทาง 3 วัน`, `อูฐทั้งหมดขนอินทผลัมได้กี่ผล`], give: [0, 1], extra: 2, sent: `${fmt(a)} × ${n}`, w: [`${fmt(a)} + ${n}`, `${fmt(a)} ÷ ${n}`], u: 'ผล', story: `อูฐ 1 ตัวขนอินทผลัมได้ ${fmt(a)} ผล มีอูฐ ${n} ตัว ขนได้ทั้งหมดกี่ผล` }; }
  if (lv === 1) { const k = rnd(12, 36), q = rnd(120, 950), T = k * q; return { op: '÷', a: T, n: k, ans: q, info: [`โรงงานผลิตขวดน้ำ ${fmt(T)} ขวด`, `บรรจุลังละ ${k} ขวด`, `มีพนักงาน 8 คน`, `ได้กี่ลัง`], give: [0, 1], extra: 2, sent: `${fmt(T)} ÷ ${k}`, w: [`${fmt(T)} × ${k}`, `${fmt(T)} − ${k}`], u: 'ลัง', story: `${nm}มีขวดน้ำ ${fmt(T)} ขวด บรรจุลังละ ${k} ขวด ได้กี่ลัง` }; }
  const k = rnd(15, 45), q = rnd(150, 900), T = k * q; return { op: '÷', a: T, n: k, ans: q, info: [`เงินรางวัล ${fmt(T)} บาท`, `แบ่งให้นักกีฬา ${k} คนเท่า ๆ กัน`, `แข่งเมื่อวันเสาร์`, `ได้คนละกี่บาท`], give: [0, 1], extra: 2, sent: `${fmt(T)} ÷ ${k}`, w: [`${fmt(T)} × ${k}`, `${fmt(T)} − ${k}`], u: 'บาท', story: `เงินรางวัล ${fmt(T)} บาท แบ่งให้นักกีฬา ${k} คนเท่า ๆ กัน ได้คนละกี่บาท` }; };

Object.assign(AD1_GAMES, {
  c4mArea1: (_i, _b, _m, r) => { const lv = r.lv || 0; let A; do { A = rnd(10000, 99999); } while (q4Dig(A).filter(x => x).length < 4 || q4Dig(A).filter(x => x).length > 5); return q4mArea(A, rnd(lv === 0 ? 2 : 4, 9), r); },
  c4mArea2: (_i, _b, _m, r) => { let A, B; do { A = rnd(101, 999); B = rnd(11, 99); } while (q4Dig(A).filter(x => x).length < 3 || q4Dig(B).filter(x => x).length < 2); return q4mArea(A, B, r); },
  c4mArea3: (_i, _b, _m, r) => { const lv = r.lv || 0; let A, B; do { A = rnd(101, lv === 2 ? 9999 : 999); B = rnd(101, 999); } while (q4Dig(A).filter(x => x).length * q4Dig(B).filter(x => x).length > 6 || q4Dig(A).filter(x => x).length < 2 || q4Dig(B).filter(x => x).length < 2); return q4mArea(A, B, r); },

  /* 443 เติมศูนย์ */
  c4mZero(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(12, 99), b = rnd(2, 9), z = [2, 3, 4][lv], B = b * 10 ** z, core = a * b, P = a * B;
    return { ready: false, init(st) { st.ph = 0; st.z = 0; },
      ask: st => st.ph === 0 ? `${a} × ${fmt(B)} — ขั้นแรก คูณเลขที่ไม่ใช่ 0: ${a} × ${b} = ?` : !st.ready ? `แตะ “เติม 0” ให้ครบจำนวน 0 ใน ${fmt(B)} แล้วแตะ “เสร็จ”` : st.done ? `${a} × ${fmt(B)} = ${fmt(P)}` : 'ผลคูณเท่ากับเท่าใด',
      hint: st => st.ph === 0 ? `${a} × ${b}` : `${fmt(B)} มี 0 อยู่ ${z} ตัว`,
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 40, `${a} × ${fmt(B)}`, { s: 26, ...QZ_BLU, w: 260 }); const digits = String(st.ph ? core : '?') + '0'.repeat(st.z);
        s += `<rect x="90" y="96" width="420" height="80" rx="14" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(300, 152, st.ph ? (st.ready ? fmt(+digits) : digits) : '?', { s: 40, c: st.ready ? '#1E7A58' : '#2B2550' });
        for (let k = 0; k < z; k++) s += `<circle cx="${210 + k * 60}" cy="214" r="22" fill="${k < st.z ? '#E8D3A6' : '#FFE08A'}" stroke="#B88A3E" stroke-width="2.5"/>` + ad1T(210 + k * 60, 222, '0', { s: 22, c: k < st.z ? '#B8A07A' : '#8A5A1E' });
        if (st.ph === 0) [core, core + b, a + b].filter((v, i, arr) => arr.indexOf(v) === i).sort(() => Math.random() - .5).forEach((v, j) => { s += `<g data-t="c${v}" class="ad1-tap"><rect x="${80 + j * 150}" y="262" width="130" height="50" rx="12" fill="#2F7BC0"/>${ad1T(145 + j * 150, 295, v, { s: 22, c: '#fff' })}</g>`; });
        else if (!st.ready) s += bvlBtn('z', 140, 262, 150, 50, 'เติม 0', '#E5A92E', 18) + bvlBtn('ok', 310, 262, 150, 50, 'เสร็จ', '#7E6ED6', 18);
        return s; },
      tap(id, st) { if (st.ready) return; if (st.ph === 0) { if (id[0] !== 'c') return; if (+id.slice(1) !== core) return { bad: `${a} × ${b} ไม่ใช่ ${id.slice(1)}` }; st.ph = 1; sfx.pop && sfx.pop(4); return; }
        if (id === 'z') { if (st.z >= z) return { bad: `${fmt(B)} มี 0 แค่ ${z} ตัว` }; st.z++; sfx.pop && sfx.pop(st.z + 4); return; } if (id === 'ok') { if (st.z < z) return { bad: `ยังเติม 0 ไม่ครบ ${z} ตัว` }; st.ready = true; } },
      key: st => st.ph === 0 ? 'c' + core : st.z < z ? 'z' : 'ok', solve(st) { st.ph = 1; st.z = z; st.ready = true; },
      steps: [{ ans: fmt(P), opts: q4Opts(P, [P * 10, P / 10, core * 10 ** (z - 1) === P / 10 ? P * 100 : core]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} × ${b} = ${core} แล้วเติม 0 อีก ${z} ตัว = ${fmt(P)}` }; },

  /* 445 ตรวจผลคูณด้วยค่าประมาณ */
  c4mCheck(_i, _b, _m, r) { const lv = r.lv || 0; let A, B; do { A = rnd(lv === 2 ? 1100 : 110, lv === 2 ? 8900 : 890); B = rnd(lv === 0 ? 12 : 110, lv === 0 ? 89 : 890); } while (Math.abs(A % 100 - 50) < 15 || Math.abs((B >= 100 ? B % 100 : B % 10 * 10) - 50) < 15);
    const pa = A >= 1000 ? 1000 : 100, pb = B >= 100 ? 100 : 10, RA = q4Round(A, pa), RB = q4Round(B, pb), E = RA * RB, T = A * B, ok = rnd(0, 1) === 1, sh = ok ? T : pick([T * 10, Math.floor(T / 10)]), reasonable = sh === T;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `อูฐคิด ${fmt(A)} × ${fmt(B)} ได้ ${fmt(sh)} — ปัดตัวคูณที่ ${st.k + 1}` : st.done ? `ประมาณ ${fmt(RA)} × ${fmt(RB)} = ${fmt(E)} → ${reasonable ? 'สมเหตุสมผล' : 'ไม่สมเหตุสมผล'}` : st.step === 0 ? `${fmt(RA)} × ${fmt(RB)} ได้เท่าใด` : `คำตอบ ${fmt(sh)} สมเหตุสมผลไหม`,
      hint: st => !st.ready ? `ปัดเป็นจำนวนเต็ม${st.k === 0 ? (pa === 1000 ? 'พัน' : 'ร้อย') : (pb === 100 ? 'ร้อย' : 'สิบ')}` : st.step === 0 ? `คูณเลขหน้าแล้วเติม 0 ให้ครบ` : `${fmt(sh)} ใกล้ ${fmt(E)} ไหม (จำนวนหลักเท่ากันไหม)`,
      draw(st) { let s = q4Bg() + p1Move('p1-bob', j3wArt('camel', 520, 300, 110), -.3) + `<rect x="330" y="40" width="250" height="60" rx="14" fill="#FFF6E2" stroke="#C98A4B" stroke-width="2.5"/>` + ad1T(455, 78, `อูฐตอบ ${fmt(sh)}`, { s: 18, c: '#8A5A1E', th: 1 });
        [A, B].forEach((v, j) => { const done = j < st.k; s += `<rect x="20" y="${60 + j * 80}" width="290" height="64" rx="12" fill="${done ? '#D9F2E7' : j === st.k && !st.ready ? '#FFF6E2' : '#F6F2EA'}" stroke="${j === st.k && !st.ready ? '#E5A92E' : '#C9C3E3'}" stroke-width="2"/>` + ad1T(100, 100 + j * 80, fmt(v), { s: 20 }) + ad1T(240, 100 + j * 80, done ? `≈ ${fmt([RA, RB][j])}` : '≈ ?', { s: 18, c: done ? '#1E7A58' : '#B0A8D0' }); });
        if (!st.ready) { const v = [A, B][st.k], p = [pa, pb][st.k], c = shuffle([q4Round(v, p), q4Round(v, p) === Math.floor(v / p) * p ? q4Round(v, p) + p : Math.floor(v / p) * p, q4Round(v, p * 10) || p * 10].filter((x, i, a) => a.indexOf(x) === i)); c.forEach((x, j) => { s += `<g data-t="r${x}" class="ad1-tap"><rect x="${20 + j * 100}" y="236" width="92" height="44" rx="12" fill="#2F7BC0"/>${ad1T(66 + j * 100, 264, fmt(x), { s: 15, c: '#fff' })}</g>`; }); }
        else s += qzTag(165, 258, `≈ ${fmt(RA)} × ${fmt(RB)}`, { s: 16, ...QZ_GRN, w: 260 });
        return s; },
      tap(id, st) { if (st.ready || id[0] !== 'r') return; const x = +id.slice(1), want = [RA, RB][st.k]; if (x !== want) return { bad: `${fmt([A, B][st.k])} ≈ ${fmt(want)}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 2) st.ready = true; },
      key: st => 'r' + [RA, RB][st.k], solve(st) { st.k = 2; st.ready = true; },
      steps: [{ ans: fmt(E), opts: q4Opts(E, [E * 10, E / 10, E + RA].filter(v => Number.isInteger(v) && v !== E)), wide: true }, { ans: reasonable ? 'สมเหตุสมผล' : 'ไม่สมเหตุสมผล', opts: ['สมเหตุสมผล', 'ไม่สมเหตุสมผล'], wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ประมาณ ${fmt(E)} · ผลคูณจริง ${fmt(T)}` }; },

  c4mLeaf1: (_i, _b, _m, r) => { const d = rnd(3, 9); return q4mLeaf(q4mDivN(10000, 99999, d, (r.lv || 0) === 0), d, r.lv || 0); },
  c4mLeaf2: (_i, _b, _m, r) => { const d = rnd(12, 79); return q4mLeaf(q4mDivN(10000, 99999, d, (r.lv || 0) === 0), d, r.lv || 0); },
  c4mLeaf3: (_i, _b, _m, r) => { const d = rnd(112, 499); return q4mLeaf(q4mDivN(10000, 99999, d, (r.lv || 0) === 0), d, Math.min(1, r.lv || 0)); },

  /* 447 หารสั้น 5–6 หลัก */
  c4mShort(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(3, 9); let N, Q, C;
    for (let t = 0; t < 500; t++) { N = lv === 2 ? rnd(100000, 999999) : rnd(10000, 99999); const D = String(N).split('').map(Number); Q = []; C = []; let c = 0; D.forEach(x => { const cur = c * 10 + x; Q.push(Math.floor(cur / d)); C.push(c); c = cur % d; }); if ((lv === 1) === Q.slice(1).includes(0)) break; }
    const D = String(N).split('').map(Number), start = Q[0] === 0 ? 1 : 0, rem = N % d, q = Math.floor(N / d), cw = 50, x0 = 300 - (D.length - 1) * cw / 2, X = i => x0 + i * cw;
    return { ready: false, init(st) { st.k = start; },
      ask: st => !st.ready ? `หารสั้น ${fmt(N)} ÷ ${d} — เติมผลหารใต้เส้นทีละหลัก` : st.done ? `${fmt(N)} ÷ ${d} = ${fmt(q)}${rem ? ` เศษ ${rem}` : ''}` : 'เศษคือเท่าใด',
      hint: st => { const i = Math.min(st.k, D.length - 1), cur = C[i] * 10 + D[i]; return !st.ready ? `${C[i] ? `เศษ ${C[i]} กับ ${D[i]} เป็น ${cur}` : `หลักนี้ ${D[i]}`} ÷ ${d} ได้ ${Q[i]}${cur % d ? ` เศษ ${cur % d}` : ''}` : 'เศษตัวสุดท้าย'; },
      draw(st) { let s = q4Bg({ cactus: false }) + `<rect x="${X(0) - 110}" y="40" width="${D.length * cw + 170}" height="172" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(X(0) - 56, 112, d, { s: 34, c: '#2F7BC0' }) + `<path d="M${X(0) - 40} 76 q14 24 0 50" fill="none" stroke="#2B2550" stroke-width="3"/><path d="M${X(0) - 24} 128 H${X(D.length - 1) + 26}" stroke="#2B2550" stroke-width="3"/>`;
        D.forEach((x, i) => { s += ad1T(X(i), 114, x, { s: 34 }); if (i > start && i <= st.k && C[i]) s += ad1T(X(i) - 17, 92, C[i], { s: 15, c: '#E5487A' }); if (i < start) return; if (i < st.k) s += ad1T(X(i), 180, Q[i], { s: 34, c: '#C2185B' }); else if (i === st.k && !st.ready) s += `<rect x="${X(i) - 20}" y="146" width="40" height="44" rx="9" fill="#FFF0B8" stroke="#E5A92E" stroke-width="3"/>`; });
        if (!st.ready) s += q4Pad(286); else if (rem) s += qzTag(X(D.length - 1) + 30, 236, 'เศษ ?', { s: 15, ...QZ_RED, w: 90, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== Q[st.k]) { const cur = C[st.k] * 10 + D[st.k]; return { bad: `${cur} ÷ ${d} ไม่ได้ ${v}` }; } st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k >= D.length) st.ready = true; },
      key: st => 'k' + Q[st.k], solve(st) { st.k = D.length; st.ready = true; },
      steps: [{ ans: rem, opts: j3dRemOpts(rem, d) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(N)} ÷ ${d} = ${fmt(q)}${rem ? ` เศษ ${rem}` : ''}` }; },

  c4mGuess10: (_i, _b, _m, r) => { const d = rnd(2, 9) * 10; return q4mGuess(rnd(1000, 9999), d); },
  c4mGuess2: (_i, _b, _m, r) => { const d = rnd(12, 89); return q4mGuess(rnd(d * 10 + 1, 9999), d); },
  c4mGuess3: (_i, _b, _m, r) => { const d = rnd(112, 489); return q4mGuess(rnd(d * 10 + 1, 9999), d); },

  /* 453 บ้านตระกูลคูณหาร */
  c4mFamily(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(12, 48), b = a + rnd(3, 30), c = a * b, F = [`${b} × ${a} = ${fmt(c)}`, `${fmt(c)} ÷ ${a} = ${b}`, `${fmt(c)} ÷ ${b} = ${a}`], W = [`${a} ÷ ${b} = ${fmt(c)}`, `${fmt(c)} × ${a} = ${b}`, `${a} + ${b} = ${fmt(c)}`], C = shuffle([...F, ...W]), q = rnd(120, 480), d = rnd(12, 38), rem = lv === 2 ? rnd(1, d - 1) : 0, N = q * d + rem;
    return { ready: false, init(st) { st.got = []; },
      ask: st => !st.ready ? `${a} × ${b} = ${fmt(c)} — แตะประโยคที่อยู่ในครอบครัวเดียวกันให้ครบ 3 ประโยค (${st.got.length} / 3)` : st.done ? `${fmt(N)} ÷ ${d} = ${q}${rem ? ` เศษ ${rem}` : ''} ถูก เพราะ ${q} × ${d}${rem ? ` + ${rem}` : ''} = ${fmt(N)}` : `ตรวจ ${fmt(N)} ÷ ${d} = ${q}${rem ? ` เศษ ${rem}` : ''} ด้วยประโยคใด`,
      hint: st => !st.ready ? 'ใช้ตัวเลขชุดเดิม: ผลคูณ ÷ ตัวคูณตัวหนึ่ง = ตัวคูณอีกตัว' : 'ผลหาร × ตัวหาร + เศษ = ตัวตั้ง',
      draw(st) { let s = q4Bg({ cactus: false }) + `<path d="M300 14 L470 70 H130Z" fill="#E58A5A" stroke="#8A3A1A" stroke-width="3"/>` + ad1T(300, 58, `${a} × ${b} = ${fmt(c)}`, { s: 18, c: '#fff' });
        C.forEach((t, j) => { const x = 110 + (j % 3) * 190, y = 118 + Math.floor(j / 3) * 74, on = st.got.includes(t); s += `<g${st.ready || on ? '' : ` data-t="f${j}" class="ad1-tap"`}><rect x="${x - 86}" y="${y - 28}" width="172" height="56" rx="12" fill="${on ? '#D9F2E7' : '#FFFDF6'}" stroke="${on ? '#1E9C70' : '#C9B07A'}" stroke-width="${on ? 3 : 2}"/>${ad1T(x, y + 7, t, { s: 16 })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const t = C[+id.slice(1)]; if (!F.includes(t)) return { bad: `${t} ไม่ถูก — ใช้ ${a}, ${b}, ${fmt(c)} แบบเดียวกับประโยคบนหลังคา` }; if (!st.got.includes(t)) st.got.push(t); sfx.pop && sfx.pop(st.got.length + 3); if (st.got.length === 3) st.ready = true; },
      key: st => 'f' + C.findIndex(t => F.includes(t) && !st.got.includes(t)), solve(st) { st.got = F.slice(); st.ready = true; },
      steps: [{ ans: `${q} × ${d}${rem ? ` + ${rem}` : ''} = ${fmt(N)}`, opts: shuffle([`${q} × ${d}${rem ? ` + ${rem}` : ''} = ${fmt(N)}`, `${fmt(N)} × ${d} = ${q}`, `${q} + ${d}${rem ? ` + ${rem}` : ''} = ${fmt(N)}`]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${q} × ${d}${rem ? ` + ${rem}` : ''} = ${fmt(N)}` }; },

  /* 454 □ × b = c (แปลงผักรูปสี่เหลี่ยม) */
  c4mUnkMul(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(12, 95), b = rnd(12, 48), c = a * b, F = lv === 1 ? { e: `${a} × □ = ${fmt(c)}`, ans: b, side: 'H', right: `${fmt(c)} ÷ ${a}`, w: [`${fmt(c)} × ${a}`, `${fmt(c)} − ${a}`] } : { e: `□ × ${b} = ${fmt(c)}`, ans: a, side: 'W', right: `${fmt(c)} ÷ ${b}`, w: [`${fmt(c)} × ${b}`, `${b} ÷ ${fmt(c)}`] };
    if (lv === 2) F.e = `${fmt(c)} = □ × ${b}`;
    return { ready: false, init(st) { },
      ask: st => !st.ready ? `${F.e} — แปลงผักกว้าง × ยาว = จำนวนต้นผัก แตะด้านที่เป็น □` : st.done ? `□ = ${F.ans}` : st.step === 0 ? 'ใช้ประโยคใดหา □' : '□ เท่ากับเท่าใด',
      hint: st => !st.ready ? 'ผลคูณคือพื้นที่ทั้งแปลง ด้านที่ไม่รู้คือ □' : st.step === 0 ? 'ไม่รู้ตัวคูณตัวหนึ่ง → นำผลคูณหารด้วยตัวคูณที่รู้' : 'หารยาว',
      draw(st) { const W = 300, H = 150, x = 150, y = 92, on = k => st.ready && F.side === k; let s = q4Bg({ cactus: false }) + qzTag(300, 40, st.done ? F.e.replace('□', F.ans) : F.e, { s: 22, ...QZ_BLU, w: 320 });
        s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#9CCB5A" stroke="#4E7A2A" stroke-width="3"/>` + range(1, 9).map(k => `<path d="M${x + k * W / 10} ${y} V${y + H}" stroke="#7FAE48" stroke-width="1.5"/>`).join('') + range(1, 4).map(k => `<path d="M${x} ${y + k * H / 5} H${x + W}" stroke="#7FAE48" stroke-width="1.5"/>`).join('') + ad1T(x + W / 2, y + H / 2 + 8, `${fmt(c)} ต้น`, { s: 22, c: '#1E4A12' });
        s += `<g${st.ready ? '' : ' data-t="sW" class="ad1-tap"'}><rect x="${x}" y="${y - 44}" width="${W}" height="36" rx="8" fill="${on('W') ? '#FFE08A' : '#FFFDF6'}" stroke="#B85A0A" stroke-width="2"/>${ad1T(x + W / 2, y - 19, F.side === 'W' && !st.done ? '□ แถว' : `${a} แถว`, { s: 16, c: '#B85A0A' })}</g>`;
        s += `<g${st.ready ? '' : ' data-t="sH" class="ad1-tap"'}><rect x="${x - 112}" y="${y}" width="104" height="${H}" rx="8" fill="${on('H') ? '#FFE08A' : '#FFFDF6'}" stroke="#1F5F94" stroke-width="2"/>${ad1T(x - 60, y + H / 2 + 6, F.side === 'H' && !st.done ? '□ ต้น' : `แถวละ ${b}`, { s: 15, c: '#1F5F94' })}</g>`;
        s += `<g${st.ready ? '' : ' data-t="sA" class="ad1-tap"'}><rect x="${x + W + 8}" y="${y + H / 2 - 24}" width="100" height="48" rx="8" fill="#FFF0F5" stroke="#C2185B" stroke-width="2"/>${ad1T(x + W + 58, y + H / 2 + 7, 'ผลคูณ', { s: 15, c: '#C2185B', th: 1 })}</g>`;
        return s; },
      tap(id, st) { if (st.ready) return; const k = id.slice(1); if (k !== F.side) return { bad: k === 'A' ? `จำนวนต้นทั้งหมด (${fmt(c)}) โจทย์บอกแล้ว` : 'ด้านนี้โจทย์บอกแล้ว' }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 's' + F.side, solve(st) { st.ready = true; },
      steps: [{ ans: `□ = ${F.right}`, opts: shuffle([`□ = ${F.right}`, ...F.w.map(x => `□ = ${x}`)]), wide: true }, { ans: F.ans, opts: [...new Set([F.ans, F.ans + 1, F.ans - 1, F.ans + 10])].sort((x, y) => x - y) }], dots: () => [], doneMsg: () => `ถูกต้อง! □ = ${F.right} = ${F.ans}` }; },

  /* 455 □ ÷ b = c / a ÷ □ = c */
  c4mUnkDiv(_i, _b, _m, r) { const lv = r.lv || 0, b = rnd(12, 36), c = rnd(15, 85), a = b * c, F = lv === 1 ? { e: `${fmt(a)} ÷ □ = ${c}`, ans: b, q: 'B', right: `${fmt(a)} ÷ ${c}`, w: [`${fmt(a)} × ${c}`, `${c} ÷ ${fmt(a)}`] } : { e: `□ ÷ ${b} = ${c}`, ans: a, q: 'A', right: `${c} × ${b}`, w: [`${c} ÷ ${b}`, `${c} + ${b}`] };
    if (lv === 2) { F.e = `□ ÷ ${b} = ${c} เศษ 5`; F.ans = a + 5; F.right = `${c} × ${b} + 5`; F.w = [`${c} × ${b} − 5`, `${c} ÷ ${b} + 5`]; }
    return { ready: false, init(st) { },
      ask: st => !st.ready ? `${F.e} — แบ่งอินทผลัมใส่กล่อง แตะส่วนที่เป็น □` : st.done ? `□ = ${fmt(F.ans)}` : st.step === 0 ? 'ใช้ประโยคใดหา □' : '□ เท่ากับเท่าใด',
      hint: st => !st.ready ? 'ตัวตั้ง = อินทผลัมทั้งหมด · ตัวหาร = จำนวนกล่อง · ผลหาร = กล่องละ' : st.step === 0 ? (F.q === 'A' ? 'ไม่รู้ตัวตั้ง → ผลหาร × ตัวหาร (+ เศษ)' : 'ไม่รู้ตัวหาร → ตัวตั้ง ÷ ผลหาร') : 'คิดทีละขั้น',
      draw(st) { const on = k => st.ready && F.q === k; let s = q4Bg({ cactus: false }) + qzTag(300, 34, st.done ? F.e.replace('□', fmt(F.ans)) : F.e, { s: 22, ...QZ_BLU, w: 360 });
        s += `<g${st.ready ? '' : ' data-t="tA" class="ad1-tap"'}><rect x="30" y="80" width="170" height="170" rx="16" fill="${on('A') ? '#FFE08A' : '#F6E7C8'}" stroke="#C98A4B" stroke-width="2.5"/>${range(0, 14).map(k => p1Art('mangoG', 58 + (k % 5) * 28, 140 + Math.floor(k / 5) * 34, 26)).join('')}${ad1T(115, 236, F.q === 'A' && !st.done ? 'ทั้งหมด □' : `ทั้งหมด ${fmt(lv === 2 ? a + 5 : a)}`, { s: 14, c: '#6B3E12', th: 1 })}</g>`;
        s += `<g${st.ready ? '' : ' data-t="tB" class="ad1-tap"'}><rect x="226" y="80" width="170" height="170" rx="16" fill="${on('B') ? '#FFE08A' : '#FFFDF6'}" stroke="#2F7BC0" stroke-width="2.5"/>${range(0, 5).map(k => `<rect x="${244 + (k % 3) * 50}" y="${104 + Math.floor(k / 3) * 56}" width="40" height="40" rx="6" fill="#C98A4B" stroke="#6B3E12" stroke-width="2"/>`).join('')}${ad1T(311, 236, F.q === 'B' && !st.done ? '□ กล่อง' : `${b} กล่อง`, { s: 14, c: '#1F5F94', th: 1 })}</g>`;
        s += `<g${st.ready ? '' : ' data-t="tC" class="ad1-tap"'}><rect x="422" y="80" width="150" height="170" rx="16" fill="#FFFDF6" stroke="#1E9C70" stroke-width="2.5"/><rect x="467" y="120" width="60" height="60" rx="8" fill="#C98A4B" stroke="#6B3E12" stroke-width="2"/>${ad1T(497, 158, c, { s: 20, c: '#fff' })}${ad1T(497, 236, `กล่องละ ${c}`, { s: 14, c: '#1E7A58', th: 1 })}</g>`;
        return s + ad1T(213, 170, '÷', { s: 28, c: '#C2185B' }) + ad1T(409, 170, '=', { s: 28, c: '#C2185B' }); },
      tap(id, st) { if (st.ready) return; const k = id.slice(1); if (k !== F.q) return { bad: 'ส่วนนี้โจทย์บอกแล้ว' }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 't' + F.q, solve(st) { st.ready = true; },
      steps: [{ ans: `□ = ${F.right}`, opts: shuffle([`□ = ${F.right}`, ...F.w.map(x => `□ = ${x}`)]), wide: true }, { ans: fmt(F.ans), opts: q4Opts(F.ans, [F.ans + 10, F.ans - 1, F.ans + b].filter(v => v > 0 && v !== F.ans)) }], dots: () => [], doneMsg: () => `ถูกต้อง! □ = ${F.right} = ${fmt(F.ans)}` }; },

  /* 456 จิงโจ้กระโดด: ผลคูณใกล้เคียงแต่ไม่เกิน */
  c4mHop(_i, _b, _m, r) { const lv = r.lv || 0, k = lv === 0 ? rnd(12, 25) : rnd(23, 75), n = rnd(6, 12), T = k * n + rnd(1, k - 1), X = v => 30 + v / (T * 1.12) * 540;
    return { ready: false, init(st) { st.h = 0; },
      ask: st => !st.ready ? `${k} × □ ต้องใกล้ ${fmt(T)} มากที่สุดแต่ไม่เกิน — แตะ “กระโดด” ครั้งละ ${k} แล้วแตะ “หยุด”` : st.done ? `${k} × ${n} = ${fmt(k * n)} ใกล้ ${fmt(T)} ที่สุดโดยไม่เกิน` : '□ มากที่สุดเป็นเท่าใด',
      hint: st => !st.ready ? `กระโดดอีกครั้งจะไปถึง ${fmt((st.h + 1) * k)} — เกิน ${fmt(T)} ไหม` : `กระโดดได้ ${n} ครั้ง`,
      draw(st) { let s = q4Bg({ cactus: false }) + `<path d="M30 230 H580" stroke="#8A6A3A" stroke-width="4"/>` + `<path d="M${X(T)} 120 V240" stroke="#E5487A" stroke-width="4"/><path d="M${X(T)} 120 l26 10 l-26 10z" fill="#E5487A"/>` + ad1T(X(T), 262, fmt(T), { s: 15, c: '#C2185B' }) + ad1T(30, 262, 0, { s: 14 });
        for (let j = 1; j <= st.h; j++) s += `<path d="M${X((j - 1) * k)} 228 Q${(X((j - 1) * k) + X(j * k)) / 2} 180 ${X(j * k)} 228" fill="none" stroke="#2F7BC0" stroke-width="2.5"/>` + (j === st.h ? ad1T(X(j * k), Math.abs(X(j * k) - X(T)) < 44 ? 200 : 248, fmt(j * k), { s: 12, c: '#1F5F94' }) : '');
        s += p1Art('rabbit', X(st.h * k), 226, 44) + ad1T(300, 60, `${k} × ${st.h} = ${fmt(st.h * k)}`, { s: 22, c: '#1F5F94' });
        if (!st.ready) s += bvlBtn('hop', 140, 282, 160, 46, `กระโดด +${k}`, '#2F7BC0', 17) + bvlBtn('stop', 320, 282, 140, 46, 'หยุด', '#7E6ED6', 17);
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'hop') { if ((st.h + 1) * k > T) return { bad: `กระโดดอีกครั้งจะไปถึง ${fmt((st.h + 1) * k)} ซึ่งเกิน ${fmt(T)}` }; st.h++; sfx.pop && sfx.pop(st.h % 8 + 2); return; } if (id === 'stop') { if ((st.h + 1) * k <= T) return { bad: 'ยังกระโดดได้อีกโดยไม่เกินเป้า' }; st.ready = true; } },
      key: st => (st.h + 1) * k <= T ? 'hop' : 'stop', solve(st) { st.h = n; st.ready = true; },
      steps: [{ ans: n, opts: [n - 1, n, n + 1, n + 2] }], dots: () => [], doneMsg: () => `ถูกต้อง! ${k} × ${n} = ${fmt(k * n)} ≤ ${fmt(T)} แต่ ${k} × ${n + 1} = ${fmt(k * (n + 1))} เกิน` }; },

  /* 457 แบบรูปการคูณการหาร */
  c4mPat(_i, _b, _m, r) { const lv = r.lv || 0, m = pick([2, 3, 4, 5]), start = lv === 1 ? m ** 4 * rnd(2, 9) : rnd(2, 9), seq = lv === 1 ? range(0, 4).map(i => start / m ** i) : range(0, 4).map(i => start * m ** i), miss = lv === 2 ? 4 : rnd(1, 3), rule = lv === 1 ? `÷ ${m}` : `× ${m}`, R = shuffle([rule, lv === 1 ? `× ${m}` : `÷ ${m}`, `+ ${seq[1] - seq[0] > 0 ? seq[1] - seq[0] : m}`, `${lv === 1 ? '÷' : '×'} ${m + 1}`].filter((v, i, a) => a.indexOf(v) === i)).slice(0, 4);
    return { ready: false, init(st) { },
      ask: st => !st.ready ? 'จำนวนในแบบรูปเปลี่ยนไปอย่างไร — แตะกฎบนลูกศร' : st.done ? `กฎ ${rule} → ${fmt(seq[miss])}` : 'จำนวนที่หายไปคือเท่าใด',
      hint: st => !st.ready ? `${fmt(seq[0])} → ${fmt(seq[1])}: ${lv === 1 ? 'เล็กลงกี่เท่า' : 'ใหญ่ขึ้นกี่เท่า'}` : `${fmt(seq[miss - 1])} ${rule}`,
      draw(st) { let s = q4Bg({ cactus: false }); seq.forEach((v, i) => { const x = 66 + i * 117; s += `<rect x="${x - 50}" y="80" width="100" height="62" rx="14" fill="${i === miss ? (st.done ? '#D9F2E7' : '#FFF0B8') : '#FFFDF6'}" stroke="#C98A4B" stroke-width="2.5"/>` + ad1T(x, 120, i === miss && !st.done ? '?' : fmt(v), { s: v >= 10000 ? 17 : 22 }); if (i < 4) s += `<path d="M${x + 30} 74 Q${x + 58} 40 ${x + 88} 74" fill="none" stroke="#2F7BC0" stroke-width="2.5"/>` + ad1T(x + 58, 48, st.ready ? rule : '?', { s: 14, c: '#1F5F94' }); });
        if (!st.ready) R.forEach((t, j) => { s += `<g data-t="r${j}" class="ad1-tap"><rect x="${50 + j * 128}" y="210" width="116" height="54" rx="14" fill="#2F7BC0"/>${ad1T(108 + j * 128, 245, t, { s: 20, c: '#fff' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const t = R[+id.slice(1)]; if (t !== rule) return { bad: `ลองใช้ ${t} กับ ${fmt(seq[0])} → ได้ ${fmt(seq[1])} ไหม` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'r' + R.indexOf(rule), solve(st) { st.ready = true; },
      steps: [{ ans: fmt(seq[miss]), opts: q4Opts(seq[miss], [seq[miss] * m, Math.floor(seq[miss] / m) || seq[miss] + 1, seq[miss] + m].filter(v => v > 0 && v !== seq[miss])) }], dots: () => [], doneMsg: () => `ถูกต้อง! แบบรูปนี้ ${rule} ทุกครั้ง` }; },

  /* 458 อ่านโจทย์คูณหาร */
  c4mAsk(_i, _b, _m, r) { const T = q4mStory(r.lv || 0), P = shuffle([0, 1, 2, 3]), askI = 3;
    return { ready: false, init(st) { st.ph = 0; st.got = []; },
      ask: st => st.ph === 0 ? 'โจทย์<b>ถาม</b>อะไร — แตะข้อความที่เป็นคำถาม' : !st.ready ? `โจทย์<b>บอก</b>อะไรที่ต้องใช้ (${st.got.length} / 2)` : st.done ? `${T.sent} = ${fmt(T.ans)}` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : 'ตอบเท่าไร',
      hint: st => st.ph === 0 ? 'คำถามมักมีคำว่า กี่ / เท่าไร' : !st.ready ? 'บางข้อเป็นข้อมูลเกิน ไม่ต้องใช้' : st.step === 0 ? (T.op === '×' ? 'หลายกลุ่ม กลุ่มละเท่ากัน → คูณ' : 'แบ่งเท่า ๆ กัน → หาร') : 'คิดทีละขั้น',
      draw(st) { let s = q4Bg({ cactus: false }); P.forEach((ci, j) => { const y = 34 + j * 64, isAsk = st.ph > 0 && ci === askI, isG = st.got.includes(ci); s += `<g${st.ready || isAsk || isG ? '' : ` data-t="t${ci}" class="ad1-tap"`}><rect x="40" y="${y}" width="520" height="54" rx="14" fill="${isAsk ? '#FFE3EC' : isG ? '#D9F2E7' : '#FFFDF6'}" stroke="${isAsk ? '#E5487A' : isG ? '#1E9C70' : '#C9B07A'}" stroke-width="${isAsk || isG ? 3 : 2}"/>${ad1T(300, y + 35, T.info[ci], { s: 18, th: 1 })}${isAsk ? ad1T(70, y + 34, 'ถาม', { s: 13, c: '#C2185B', th: 1 }) : isG ? ad1T(70, y + 34, 'บอก', { s: 13, c: '#1E7A58', th: 1 }) : ''}</g>`; });
        if (st.ready) s += qzTag(300, 310, 'ข้อมูลเกิน: ' + T.info[T.extra], { s: 15, ...QZ_GRN, w: 400, th: 1 }); return s; },
      tap(id, st) { if (st.ready) return; const ci = +id.slice(1); if (st.ph === 0) { if (ci !== askI) return { bad: 'ข้อความนี้เป็นสิ่งที่โจทย์บอก ไม่ใช่คำถาม' }; st.ph = 1; return; } if (!T.give.includes(ci)) return { bad: 'ข้อมูลนี้ไม่ได้ใช้หาคำตอบ' }; if (!st.got.includes(ci)) st.got.push(ci); if (st.got.length === 2) st.ready = true; },
      key: st => 't' + (st.ph === 0 ? askI : T.give.find(g => !st.got.includes(g))), solve(st) { st.ph = 1; st.got = T.give.slice(); st.ready = true; },
      steps: [{ ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: fmt(T.ans), opts: q4Opts(T.ans, [T.ans + 10, T.ans * 10, T.ans - 1].filter(v => v > 0 && v !== T.ans)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} = ${fmt(T.ans)} ${T.u}` }; },

  /* 459 แสดงวิธีทำโจทย์คูณหาร */
  c4mShow(_i, _b, _m, r) { const T = q4mStory(r.lv || 0), C = [['ถาม', T.info[3]], ['บอก', `${T.info[0]} · ${T.info[1]}`], ['ประโยค', `${T.sent} = □`], ['วิธีทำ', `${T.sent} = ${fmt(T.ans)}`], ['ตอบ', `${fmt(T.ans)} ${T.u}`]], P = shuffle([0, 1, 2, 3, 4]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${T.story} — แตะการ์ดเรียงขั้นแสดงวิธีทำ (${st.k} / 5)` : st.done ? `ตอบ ${fmt(T.ans)} ${T.u}` : 'คำตอบคือเท่าใด',
      hint: () => 'ลำดับ: ถาม → บอก → ประโยคสัญลักษณ์ → วิธีทำ → ตอบ',
      draw(st) { let s = q4Bg({ cactus: false }); P.forEach((ci, j) => { const y = 16 + j * 62, done = ci < st.k; s += `<g${st.ready || done ? '' : ` data-t="s${ci}" class="ad1-tap"`}><rect x="30" y="${y}" width="540" height="54" rx="12" fill="${done ? '#D9F2E7' : '#FFFDF6'}" stroke="${done ? '#1E9C70' : '#C9B07A'}" stroke-width="2.5"/><rect x="40" y="${y + 10}" width="84" height="34" rx="8" fill="${done ? '#1E9C70' : '#F2C66A'}"/>${ad1T(82, y + 33, done ? `${ci + 1}. ${C[ci][0]}` : C[ci][0], { s: 14, c: done ? '#fff' : '#6B3E12', th: 1 })}${ad1T(345, y + 35, st.done || done || ci < 3 ? C[ci][1] : ci === 3 ? C[ci][1].replace(/= [\d,]+$/, '= …') : 'ตอบ …', { s: 15, th: 1 })}</g>`; }); return s; },
      tap(id, st) { if (st.ready) return; const ci = +id.slice(1); if (ci !== st.k) return { bad: `ขั้นที่ ${st.k + 1} คือ “${C[st.k][0]}”` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === 5) st.ready = true; },
      key: st => 's' + st.k, solve(st) { st.k = 5; st.ready = true; },
      steps: [{ ans: fmt(T.ans), opts: q4Opts(T.ans, [T.ans + 10, T.ans * 10, T.ans - 1].filter(v => v > 0 && v !== T.ans)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} = ${fmt(T.ans)} ตอบ ${fmt(T.ans)} ${T.u}` }; },

  /* 460 สร้างโจทย์ × ÷ จากประโยค */
  c4mMake(_i, _b, _m, r) { const lv = r.lv || 0, nm = q4bNm(); let e, ans, S, right;
    if (lv === 0) { const a = rnd(125, 480), n = rnd(12, 36); e = `${fmt(a)} × ${n} = □`; ans = a * n; S = [`ขนม 1 กล่องมี ${fmt(a)} ชิ้น มี ${n} กล่อง มีขนมทั้งหมดกี่ชิ้น`, `มีขนม ${fmt(a)} ชิ้น แบ่งใส่ ${n} กล่องเท่า ๆ กัน ได้กล่องละกี่ชิ้น`, `มีขนม ${fmt(a)} ชิ้น ซื้อเพิ่ม ${n} ชิ้น มีขนมกี่ชิ้น`]; }
    else { const k = rnd(12, 36), q = rnd(120, 650), T = k * q; e = `${fmt(T)} ÷ ${k} = □`; ans = q; S = lv === 1 ? [`${nm}มีลูกปัด ${fmt(T)} เม็ด ร้อยสร้อยเส้นละ ${k} เม็ด ได้กี่เส้น`, `${nm}มีลูกปัด ${fmt(T)} เม็ด ทำสร้อย ${k} เส้น เส้นละเท่ากัน ใช้ลูกปัดทั้งหมดกี่เม็ด`, `${nm}มีลูกปัด ${k} ถุง ถุงละ ${fmt(T)} เม็ด มีลูกปัดกี่เม็ด`] : [`เงิน ${fmt(T)} บาท แบ่งให้ ${k} คนเท่า ๆ กัน ได้คนละกี่บาท`, `เงิน ${fmt(T)} บาท ใช้ไป ${k} บาท เหลือเท่าไร`, `มีเงินคนละ ${fmt(T)} บาท ${k} คน รวมเท่าไร`]; }
    right = S[0]; const C = shuffle(S);
    return { ready: false, init(st) { st.on = null; },
      ask: st => !st.ready ? `โจทย์ใดเขียนเป็น ${e} ได้ — แตะการ์ด` : st.done ? e.replace('□', fmt(ans)) : '□ เท่ากับเท่าใด',
      hint: () => e.includes('×') ? 'คูณ = หลายกลุ่ม กลุ่มละเท่ากัน หาทั้งหมด' : 'หาร = แบ่งเท่า ๆ กัน หากลุ่มละ หรือ หาจำนวนกลุ่ม',
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 34, e, { s: 22, ...QZ_BLU, w: 320 });
        C.forEach((t, j) => { const y = 70 + j * 84, ok = st.ready && t === right, on = st.on === j, w = t.split(' '); let mid = Math.ceil(w.length / 2); while (mid < w.length - 1 && /^[\d,]+$/.test(w[mid - 1])) mid++; s += `<g${st.ready ? '' : ` data-t="c${j}" class="ad1-tap"`}><rect x="20" y="${y}" width="560" height="74" rx="14" fill="${ok ? '#D9F2E7' : '#FFFDF6'}" stroke="${ok ? '#1E9C70' : on ? '#E04D5E' : '#C9C3E3'}" stroke-width="${ok || on ? 3 : 2}"/>${ad1T(300, y + 31, w.slice(0, mid).join(' '), { s: 15, th: 1 })}${ad1T(300, y + 56, w.slice(mid).join(' '), { s: 15, th: 1 })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); st.on = j; if (C[j] !== right) return { bad: 'โจทย์นี้ใช้การคำนวณไม่ตรงกับประโยค' }; st.ready = true; },
      key: () => 'c' + C.indexOf(right), solve(st) { st.ready = true; },
      steps: [{ ans: fmt(ans), opts: q4Opts(ans, [ans * 10, ans + 10, ans - 1].filter(v => v > 0 && v !== ans)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${e.replace('□', fmt(ans))}` }; }
});

/* ด่าน 441–460 */
[[441, 'c4mArea1', 'แปลงคูณ 1 หลัก'], [442, 'c4mArea2', 'แปลงคูณ 2 หลัก'], [443, 'c4mZero', 'เติมศูนย์'], [444, 'c4mArea3', 'แปลงคูณหลายหลัก'], [445, 'c4mCheck', 'ตรวจผลคูณ'], [446, 'c4mLeaf1', 'ใบปาล์มบังเลข'], [447, 'c4mShort', 'หารสั้น'], [448, 'c4mGuess10', 'เดาผลหาร'], [449, 'c4mGuess2', 'เดาผลหาร'], [450, 'c4mLeaf2', 'ใบปาล์มบังเลข'], [451, 'c4mGuess3', 'เดาผลหาร 3 หลัก'], [452, 'c4mLeaf3', 'ใบปาล์มบังเลข'], [453, 'c4mFamily', 'บ้านตระกูลคูณหาร'], [454, 'c4mUnkMul', 'แปลงผัก □'], [455, 'c4mUnkDiv', 'แบ่งกล่อง □'], [456, 'c4mHop', 'จิงโจ้กระโดด'], [457, 'c4mPat', 'แบบรูปคูณหาร'], [458, 'c4mAsk', 'ถามอะไร บอกอะไร'], [459, 'c4mShow', 'แสดงวิธีทำ'], [460, 'c4mMake', 'สร้างโจทย์']].forEach(([id, kind, title]) => { const L = LESSONS_P4C3.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
