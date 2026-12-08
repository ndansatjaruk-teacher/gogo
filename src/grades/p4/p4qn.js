/* =========================================================
   v406 (ผู้ใช้ขอ: เกมเสริม ป.4 ที่เป็นโจทย์เชาวน์ เน้นให้เห็นภาพ) แบบฝึกหัดเสริม ป.4 บทที่ 1 จำนวนนับที่มากกว่า 100,000 (ด่าน 401–409) · Q.addPlay · คำนำหน้า q4 (กลาง ป.4) / q4n · ชนิดเกม c4n*
   ธีมทะเลทราย: q4Bg() ฉากหลังทราย · q4Pad() แป้นตัวเลข · q4Opts() ตัวเลือกจำนวน (สตริงมีจุลภาค ไม่ซ้ำ ไม่ติดลบ)
   401 c4nAbacus  ลูกคิดทะเลทราย: อ่านจำนวนจากตัวหนังสือ แตะใส่ลูกคิดทีละหลัก (เกิน = ผิด) → เขียนเป็นตัวเลข / ตัวเลขไทย
   402 c4nBank    ธนาคารทะเลทราย: มีกล่อง 1 แสน 10 กล่องขึ้นไปต้องแลกเป็นลัง 1 ล้าน (หลักละไม่เกิน 9) → อ่านจำนวน
   403 c4nTrain   รถไฟค่าประจำหลัก: แตะการ์ดค่าของเลขโดดเรียงเข้าตู้ (ตัวลวงผิดหลัก) → รูปกระจาย → ค่าของเลขโดดที่ถาม
   404 c4nCamel   อูฐถือป้าย: แตะจากน้อยไปมาก หลักที่ต่างกันครั้งแรกขึ้นสี → เติม > < =
   405–408 c4nHill10 / c4nHill100 / c4nHill1000 / c4nHillBig  เนินทรายปัดเศษ: แตะเนินที่จำนวนอยู่ระหว่าง แล้วแตะว่าลูกบอลกลิ้งไปทางไหน (ยอดเนิน = ครึ่ง ปัดขึ้น) → ค่าประมาณ
   409 c4nTruck   รถบรรทุกทะเลทราย: ปัดน้ำหนักของแต่ละกล่อง → รวมโดยประมาณ → พอดีกับรถไหม
   ไฟล์นี้อยู่ท้ายสุดของ ป.3 (หลัง p1bn.js) จึงใช้ตัวช่วยของ ป.1–ป.3 ได้ทุกตัว
   ========================================================= */
const q4Bg = (o = {}) => `<rect width="600" height="340" fill="#FFF4DC"/><path d="M0 0 H600 V70 Q300 44 0 70Z" fill="#FFE3B0"/><circle cx="${o.sun || 540}" cy="44" r="24" fill="#FFC94A" opacity=".85"/>` + (o.cactus === false ? '' : p1Art('cactus', 28, 300, 64) + p1Art('cactus', 574, 296, 52)) + `<path d="M0 300 Q150 276 300 296 T600 292 V340 H0Z" fill="#F2C97E"/><path d="M0 322 Q200 306 400 322 T600 318 V340 H0Z" fill="#E3B262"/>`;
const q4Opts = (ans, cand, n = 4) => { const o = [ans]; [...cand, ans + 10, ans - 10, ans + 100, ans + 1000].forEach(v => { if (o.length < n && Number.isInteger(v) && v >= 0 && !o.includes(v)) o.push(v); }); return o.sort((a, b) => a - b).map(fmt); };
const q4Pad = (y = 292, x0 = 54) => Array.from({ length: 10 }, (_, k) => `<g data-t="k${k}" class="ad1-tap"><rect x="${x0 + k * 50}" y="${y}" width="44" height="44" rx="10" fill="#FFF6E2" stroke="#C98A4B" stroke-width="2.5"/>${ad1T(x0 + 22 + k * 50, y + 31, k, { s: 22, c: '#8A5A1E' })}</g>`).join('');
const Q4_PL = ['หน่วย', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน', 'ล้าน', 'สิบล้าน'];
const Q4_COL = ['#7FC8F0', '#9CCB5A', '#F2C66A', '#F49AC1', '#C9B4F2', '#E58A5A', '#5FB8A8', '#8E7CF0'];
const q4Dig = n => String(n).split('').reverse().map(Number); /* หลักหน่วยก่อน */
/* ค่าประมาณ: place = 10, 100, … (ปัดขึ้นเมื่อหลักถัดลงมา ≥ 5) */
const q4Round = (n, p) => Math.floor(n / p + .5) * p;

Object.assign(AD1_GEN, Object.fromEntries(['c4nAbacus', 'c4nBank', 'c4nTrain', 'c4nCamel', 'c4nHill10', 'c4nHill100', 'c4nHill1000', 'c4nHillBig', 'c4nTruck'].map(k => [k, i => [i, 0, i % 3]])));

/* เนินทรายปัดเศษ: n อยู่ระหว่าง lo กับ lo + p · ยอดเนินอยู่ที่ครึ่ง (lo + p/2) — ตรงยอดพอดี “ปัดขึ้น” */
function q4Hill(p, r) { const lv = r.lv || 0; let n;
  for (let t = 0; t < 99; t++) { const big = p >= 10000 ? rnd(p * 3, p * 40) : p === 1000 ? rnd(20, 999) * 1000 : rnd(100, 9999) * p; n = big + rnd(1, p - 1); if (lv === 2) n = Math.floor(n / p) * p + p / 2; if (lv === 0 && n % p === p / 2) continue; if (n <= 99999999) break; }
  const lo = Math.floor(n / p) * p, hi = lo + p, ans = q4Round(n, p), nm = { 10: 'สิบ', 100: 'ร้อย', 1000: 'พัน', 10000: 'หมื่น', 100000: 'แสน', 1000000: 'ล้าน' }[p], look = Q4_PL[Math.log10(p) - 1];
  const C = shuffle([[lo, hi], [lo - p, lo], [hi, hi + p]].filter(([a]) => a >= 0)), X = v => 80 + (v - lo) / p * 440, cy = 222, H = 104;
  return { ready: false, init(st) { st.br = null; st.dir = null; },
    ask: st => st.br == null ? `${fmt(n)} อยู่ระหว่างจำนวนเต็ม${nm}คู่ไหน — แตะป้าย` : !st.ready ? `ลูกบอลอยู่ที่ ${fmt(n)} จะกลิ้งไปทางไหน (ยอดเนิน = ${fmt(lo + p / 2)})` : st.done ? `ค่าประมาณเป็นจำนวนเต็ม${nm}ของ ${fmt(n)} คือ ${fmt(ans)}` : `ค่าประมาณเป็นจำนวนเต็ม${nm}ของ ${fmt(n)} คือเท่าใด`,
    hint: st => st.br == null ? `ตัดหลักที่ต่ำกว่าหลัก${look}ออก: ${fmt(lo)} แล้วอีกจำนวนคือ ${fmt(lo)} + ${fmt(p)}` : !st.ready ? `ดูเลขในหลัก${Q4_PL[Math.log10(p) - 1 - 1] || 'หน่วย'}: น้อยกว่า 5 กลิ้งไปทางซ้าย (ปัดลง) · ตั้งแต่ 5 กลิ้งไปทางขวา (ปัดขึ้น)` : 'ดูว่าลูกบอลกลิ้งไปตกที่จำนวนไหน',
    draw(st) { let s = q4Bg({ cactus: false });
      if (st.br == null) { s += qzTag(300, 96, fmt(n), { s: 30, ...QZ_BLU, w: 220 });
        C.forEach(([a, b], j) => { s += `<g data-t="b${j}" class="ad1-tap"><rect x="${48 + j * 182}" y="160" width="166" height="70" rx="14" fill="#FFFDF6" stroke="#C98A4B" stroke-width="2.5"/>${ad1T(131 + j * 182, 190, `${fmt(a)}`, { s: 16, c: '#6B3E12' })}${ad1T(131 + j * 182, 216, `ถึง ${fmt(b)}`, { s: 16, c: '#6B3E12' })}</g>`; });
        return s; }
      s += `<path d="M${X(lo) - 20} ${cy} ${range(0, 40).map(k => `L${X(lo + k * p / 40).toFixed(1)} ${(cy - H * Math.sin(k / 40 * Math.PI)).toFixed(1)}`).join(' ')} L${X(hi) + 20} ${cy} V300 H${X(lo) - 20}Z" fill="#E8C07A" stroke="#B88A3E" stroke-width="3"/>`;
      for (let k = 1; k < 10; k++) s += `<circle cx="${X(lo + k * p / 10)}" cy="${cy - H * Math.sin(k / 10 * Math.PI) + 8}" r="3" fill="#8A6A3A"/>`;
      s += `<path d="M${X(lo)} ${cy} v14 M${X(hi)} ${cy} v14 M${X(lo + p / 2)} ${cy - H} v-12" stroke="#6B3E12" stroke-width="3"/>` + qzTag(X(lo), cy + 34, fmt(lo), { s: 17, ...(st.ready && ans === lo ? QZ_GRN : QZ_BLU), w: 130 }) + qzTag(X(hi), cy + 34, fmt(hi), { s: 17, ...(st.ready && ans === hi ? QZ_GRN : QZ_BLU), w: 130 }) + ad1T(X(lo + p / 2), cy - H - 18, `ยอด ${fmt(lo + p / 2)}`, { s: 13, c: '#8A5A1E', th: 1 });
      const t = (n - lo) / p, bx = st.ready ? X(ans) : X(n), by = st.ready ? cy - 14 : cy - H * Math.sin(t * Math.PI) - 14;
      s += `<circle cx="${bx}" cy="${by}" r="14" fill="#E5487A" stroke="#fff" stroke-width="3"/>` + (st.ready ? '' : ad1T(bx, by - 22, fmt(n), { s: 15, c: '#C2185B' }));
      if (!st.ready) s += bvlBtn('L', 30, 26, 170, 48, '← กลิ้งซ้าย', '#2F7BC0', 17) + bvlBtn('R', 400, 26, 170, 48, 'กลิ้งขวา →', '#2F7BC0', 17);
      return s; },
    tap(id, st) { if (st.ready) return;
      if (st.br == null) { const [a] = C[+id.slice(1)]; if (a !== lo) return { bad: `${fmt(n)} ไม่ได้อยู่ระหว่าง ${fmt(a)} กับ ${fmt(a + p)}` }; st.br = 1; sfx.pop && sfx.pop(4); return; }
      if (id !== 'L' && id !== 'R') return; const want = ans === hi ? 'R' : 'L'; if (id !== want) { const dg = Math.floor(n % p / (p / 10)); return { bad: `หลัก${Q4_PL[Math.log10(p) - 1] === 'สิบ' ? 'หน่วย' : Q4_PL[Math.log10(p) - 2]}เป็น ${dg} ${dg >= 5 ? '(ตั้งแต่ 5) ลูกบอลข้ามยอดไปทางขวา' : '(น้อยกว่า 5) ยังไม่ถึงยอด กลิ้งกลับทางซ้าย'}` }; } st.ready = true; sfx.pop && sfx.pop(6); },
    key: st => st.br == null ? 'b' + C.findIndex(([a]) => a === lo) : ans === hi ? 'R' : 'L', solve(st) { st.br = 1; st.ready = true; },
    steps: [{ ans: fmt(ans), opts: q4Opts(ans, [ans === hi ? lo : hi, q4Round(n, p * 10) === ans ? ans + p * 10 : q4Round(n, p * 10), q4Round(n, p / 10 >= 1 ? p / 10 : 1)].filter(v => v !== ans)), wide: ans >= 100000 }], dots: () => [],
    doneMsg: () => `ถูกต้อง! ${fmt(n)} ≈ ${fmt(ans)} (เลขหลัก${Q4_PL[Math.log10(p) - 2] || 'หน่วย'}เป็น ${Math.floor(n % p / (p / 10))} → ปัด${ans === hi ? 'ขึ้น' : 'ลง'})` }; }

Object.assign(AD1_GAMES, {
  /* 401 ลูกคิดทะเลทราย */
  c4nAbacus(_i, _b, _m, r) { const lv = r.lv || 0; let N; do { N = rnd(100001, 999999); } while (lv === 2 ? !/0/.test(String(N).slice(1, 5)) : /0/.test(String(N)) && lv === 0);
    const D = q4Dig(N), K = 6, X = c => 70 + (K - 1 - c) * 92;
    return { ready: false, init(st) { st.v = [0, 0, 0, 0, 0, 0]; },
      ask: st => !st.ready ? `“${thaiWords(N)}” — แตะเสาลูกคิดเพื่อใส่ลูกปัดทีละหลักให้ครบ` : st.done ? `${thaiWords(N)} = ${fmt(N)}` : lv === 1 ? 'เขียนเป็นตัวเลขไทยได้อย่างไร' : 'เขียนเป็นตัวเลขฮินดูอารบิกได้อย่างไร',
      hint: st => !st.ready ? `อ่านทีละหลัก: ${D.slice().reverse().map((d, j) => `${Q4_PL[K - 1 - j]} ${d}`).join(' · ')}` : 'หลักที่ไม่มีคำอ่าน ให้เขียน 0',
      draw(st) { let s = q4Bg({ cactus: false }) + `<rect x="24" y="78" width="552" height="16" rx="6" fill="#8A5A2E"/><rect x="24" y="262" width="552" height="18" rx="6" fill="#8A5A2E"/>`;
        for (let c = 0; c < K; c++) { const x = X(c), full = st.v[c] === D[c]; s += `<g${st.ready ? '' : ` data-t="c${c}" class="ad1-tap"`}><rect x="${x - 40}" y="94" width="80" height="168" fill="transparent"/><path d="M${x} 94 V262" stroke="#6B3E12" stroke-width="5"/>`;
          for (let b = 0; b < st.v[c]; b++) s += `<ellipse cx="${x}" cy="${250 - b * 17}" rx="26" ry="8" fill="${Q4_COL[c]}" stroke="#4A3A2A" stroke-width="1.5"/>`;
          s += '</g>' + ad1T(x, 304, Q4_PL[c], { s: 15, c: '#6B3E12', th: 1 }) + ad1T(x, 70, st.v[c], { s: 20, c: full ? '#1E9C70' : '#8A5A1E' }); }
        return s + `<rect x="0" y="0" width="600" height="44" fill="#FFF8E8" opacity=".92"/>` + ad1T(300, 30, thaiWords(N), { s: 18, c: '#6B3E12', th: 1 }); },
      tap(id, st) { if (st.ready) return; const c = +id.slice(1); if (st.v[c] >= D[c]) return { bad: `หลัก${Q4_PL[c]}ต้องมี ${D[c]} ลูก${D[c] === 0 ? ' (ไม่มีคำอ่านหลักนี้)' : ''}` }; st.v[c]++; sfx.pop && sfx.pop(st.v[c] + 1); if (st.v.every((v, i) => v === D[i])) st.ready = true; },
      key: st => 'c' + st.v.findIndex((v, i) => v < D[i]), solve(st) { st.v = D.slice(); st.ready = true; },
      steps: [lv === 1 ? { ans: thai(fmt(N)), opts: shuffle([thai(fmt(N)), thai(fmt(+String(N).split('').reverse().join('') % 1000000 || N + 1)), thai(fmt(N + 10000))]).filter((v, i, a) => a.indexOf(v) === i), wide: true } : { ans: fmt(N), opts: q4Opts(N, [N + 100000 > 999999 ? N - 100000 : N + 100000, +String(N).replace(/0/g, '') || N + 1, N + 1000].filter(v => v !== N && v > 0)), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${thaiWords(N)} เขียนเป็น ${fmt(N)} (${thai(fmt(N))})` }; },

  /* 402 ธนาคารทะเลทราย: แลก 10 อันเป็น 1 อันของหลักถัดไป */
  c4nBank(_i, _b, _m, r) { const lv = r.lv || 0, U = [[1000000, 'ล้าน', '#8E7CF0'], [100000, 'แสน', '#E58A5A'], [10000, 'หมื่น', '#C9B4F2'], [1000, 'พัน', '#F49AC1']], C0 = [rnd(1, 4), rnd(lv === 0 ? 10 : 11, lv === 2 ? 14 : 12), rnd(0, 9), rnd(lv === 2 ? 10 : 0, lv === 2 ? 12 : 9)], N = C0.reduce((a, c, i) => a + c * U[i][0], 0);
    const fix = c => { const out = c.slice(); for (let i = 3; i > 0; i--) { out[i - 1] += Math.floor(out[i] / 10); out[i] %= 10; } return out; }, F = fix(C0);
    return { ready: false, init(st) { st.c = C0.slice(); },
      ask: st => !st.ready ? 'กองไหนมีตั้งแต่ 10 ห่อ แตะกองนั้นเพื่อแลกเป็น 1 ห่อของหลักที่ใหญ่กว่า (ทุกกองต้องเหลือไม่เกิน 9) แล้วแตะ “นับแล้ว”' : st.done ? `${fmt(N)} — ${thaiWords(N)}` : 'เงินในธนาคารมีเท่าใด',
      hint: st => !st.ready ? '10 พัน = 1 หมื่น · 10 หมื่น = 1 แสน · 10 แสน = 1 ล้าน' : `${F.map((c, i) => `${c} ${U[i][1]}`).join(' ')}`,
      draw(st) { let s = q4Bg();
        U.forEach(([v, nm, col], i) => { const x = 90 + i * 140, n = st.c[i], big = n >= 10; s += `<g${st.ready ? '' : ` data-t="p${i}" class="ad1-tap"`}><rect x="${x - 62}" y="56" width="124" height="216" rx="14" fill="${big ? '#FFF0D0' : '#FFFDF6'}" stroke="${big ? '#E5A92E' : '#C9C3E3'}" stroke-width="${big ? 3.5 : 2}"/>`;
          for (let k = 0; k < Math.min(n, 15); k++) s += `<rect x="${x - 44 + (k % 3) * 30}" y="${236 - Math.floor(k / 3) * 30}" width="26" height="22" rx="4" fill="${col}" stroke="#4A3A2A" stroke-width="1.2"/>`;
          s += '</g>' + ad1T(x, 82, `ห่อละ 1 ${nm}`, { s: 13, c: '#6B3E12', th: 1 }) + ad1T(x, 296, `${n} ห่อ`, { s: 17, c: big ? '#C2185B' : '#1F5F94', th: 1 }); });
        if (!st.ready) s += bvlBtn('ok', 420, 6, 170, 42, 'นับแล้ว', '#7E6ED6', 16);
        return s; },
      tap(id, st) { if (st.ready) return;
        if (id === 'ok') { if (st.c.some(c => c >= 10)) return { bad: 'ยังมีกองที่มีตั้งแต่ 10 ห่อ ต้องแลกก่อน' }; st.ready = true; return; }
        const i = +id.slice(1); if (st.c[i] < 10) return { bad: `กอง${U[i][1]}มี ${st.c[i]} ห่อ ยังไม่ถึง 10 แลกไม่ได้` }; if (i === 0) return { bad: 'ล้านเป็นหลักใหญ่ที่สุดในเกมนี้' }; st.c[i] -= 10; st.c[i - 1]++; sfx.pop && sfx.pop(5); },
      key: st => { const i = st.c.findIndex(c => c >= 10); return i >= 0 ? 'p' + i : 'ok'; }, solve(st) { st.c = F.slice(); st.ready = true; },
      steps: [{ ans: fmt(N), opts: q4Opts(N, [C0.reduce((a, c, i) => a + +String(c).slice(-1) * U[i][0], 0), N + 1000000, N - 100000].filter(v => v > 0 && v !== N)), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${F.map((c, i) => `${c} ${U[i][1]}`).join(' ')} = ${fmt(N)}` }; },

  /* 403 รถไฟค่าประจำหลัก */
  c4nTrain(_i, _b, _m, r) { const lv = r.lv || 0; let N; do { N = lv === 0 ? rnd(100000, 999999) : rnd(1000000, 9999999); } while (String(N).split('').filter(d => d !== '0').length < 4 || String(N).split('').filter(d => d !== '0').length > 6);
    const D = q4Dig(N), parts = D.map((d, i) => d * 10 ** i).filter(v => v).reverse(), traps = shuffle(parts.map(v => v >= 100 ? v / 10 : v * 10)).slice(0, 2).filter(v => !parts.includes(v)), cards = shuffle([...parts, ...traps]);
    const qi = pick(D.map((d, i) => [d, i]).filter(([d, i]) => d && i >= 2)), [qd, qp] = qi;
    return { ready: false, init(st) { st.k = 0; st.used = []; },
      ask: st => !st.ready ? `${fmt(N)} — แตะค่าของเลขโดดเรียงเข้าตู้รถไฟ จากหลักซ้ายไปขวา` : st.done ? `${fmt(N)} = ${parts.map(fmt).join(' + ')}` : `เลขโดด ${qd} ในหลัก${Q4_PL[qp]} มีค่าเท่าใด`,
      hint: st => !st.ready ? `เลข ${String(parts[st.k] || '').charAt(0)} อยู่หลัก${Q4_PL[String(parts[st.k] || 1).length - 1]} ค่าของมันคือ ${String(parts[st.k] || '').charAt(0)} ตามด้วย 0 ${String(parts[st.k] || 1).length - 1} ตัว` : `${qd} × ${fmt(10 ** qp)}`,
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 40, fmt(N), { s: 28, ...QZ_BLU, w: 240 }); const W = Math.min(100, 520 / parts.length), x0 = 300 - parts.length * W / 2;
        s += `<path d="M20 172 H580" stroke="#8A5A2E" stroke-width="4"/><rect x="${x0 - 56}" y="108" width="52" height="56" rx="8" fill="#E5487A"/>`;
        parts.forEach((v, j) => { const x = x0 + j * W; s += `<rect x="${x + 2}" y="112" width="${W - 6}" height="52" rx="6" fill="${j < st.k ? '#D9F2E7' : '#FFFDF6'}" stroke="#8A5A2E" stroke-width="2"/><circle cx="${x + 16}" cy="170" r="7" fill="#4A3A2A"/><circle cx="${x + W - 18}" cy="170" r="7" fill="#4A3A2A"/>` + (j < st.k ? ad1T(x + W / 2, 145, fmt(v), { s: v >= 1000000 ? 13 : 15, c: '#1E7A58' }) : ad1T(x + W / 2, 145, '?', { s: 18, c: '#C9C3E3' })); });
        cards.forEach((v, j) => { const used = st.used.includes(j), x = 70 + (j % 4) * 152, y = 214 + Math.floor(j / 4) * 58; if (!used && !st.ready) s += `<g data-t="d${j}" class="ad1-tap"><rect x="${x - 66}" y="${y - 24}" width="132" height="48" rx="12" fill="#FFF0D0" stroke="#C98A4B" stroke-width="2.5"/>${ad1T(x, y + 8, fmt(v), { s: 18, c: '#6B3E12' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1), v = cards[j]; if (v !== parts[st.k]) return { bad: `${fmt(v)} ไม่ใช่ค่าของเลขโดดตัวถัดไป — ตัวถัดไปคือเลข ${String(parts[st.k]).charAt(0)} ในหลัก${Q4_PL[String(parts[st.k]).length - 1]}` }; st.used.push(j); st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === parts.length) st.ready = true; },
      key: st => 'd' + cards.findIndex((v, j) => v === parts[st.k] && !st.used.includes(j)), solve(st) { st.k = parts.length; st.ready = true; },
      steps: [{ ans: fmt(qd * 10 ** qp), opts: q4Opts(qd * 10 ** qp, [qd * 10 ** (qp - 1), qd * 10 ** (qp + 1), qd]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${qd} อยู่หลัก${Q4_PL[qp]} มีค่า ${fmt(qd * 10 ** qp)}` }; },

  /* 404 อูฐถือป้าย เรียงน้อยไปมาก */
  c4nCamel(_i, _b, _m, r) { const lv = r.lv || 0, base = lv === 0 ? rnd(100, 999) * 1000 : rnd(1000, 9999) * 1000; let V;
    do { V = [0, 1, 2, 3].map(() => base + rnd(0, lv === 2 ? 99 : 9) * (lv === 2 ? 10 : 100) + rnd(0, 9)); if (lv === 2) V[rnd(0, 3)] += 1000; } while (new Set(V).size < 4);
    const ORD = [0, 1, 2, 3].sort((a, b) => V[a] - V[b]), first = (a, b) => { const A = String(a), B = String(b); for (let i = 0; i < A.length; i++) if (A[i] !== B[i]) return i; return -1; }, [pa, pb] = shuffle([0, 1, 2, 3]).slice(0, 2), sg = V[pa] > V[pb] ? '>' : '<';
    return { ready: false, init(st) { st.o = []; },
      ask: st => !st.ready ? `แตะอูฐเรียงจากจำนวนน้อยไปมาก (${st.o.length} / 4)` : st.done ? `${fmt(V[pa])} ${sg} ${fmt(V[pb])}` : `${fmt(V[pa])} ○ ${fmt(V[pb])} — เติมเครื่องหมายใด`,
      hint: st => !st.ready ? 'จำนวนหลักเท่ากัน → เทียบทีละหลักจากซ้าย หลักแรกที่ต่างกันบอกว่าใครมากกว่า' : `หลักแรกที่ต่างกัน: ${String(V[pa])[first(V[pa], V[pb])]} กับ ${String(V[pb])[first(V[pa], V[pb])]}`,
      draw(st) { let s = q4Bg({ cactus: false });
        V.forEach((v, j) => { const x = 80 + j * 146, rk = st.o.indexOf(j), on = rk >= 0, fi = on && rk > 0 ? first(V[st.o[rk - 1]], v) : -1;
          s += `<g${st.ready || on ? '' : ` data-t="c${j}" class="ad1-tap"`}><rect x="${x - 68}" y="56" width="136" height="240" fill="transparent"/>${p1Move('p1-bob', j3wArt('camel', x, 292, 130), -j * .3)}<rect x="${x - 66}" y="58" width="132" height="48" rx="10" fill="${on ? '#D9F2E7' : '#FFFDF6'}" stroke="${on ? '#1E9C70' : '#C98A4B'}" stroke-width="2.5"/>${ad1T(x, 90, fmt(v), { s: 18, c: '#2B2550' })}`;
          if (fi >= 0) s += ad1T(x, 124, `ต่างกันที่หลัก${Q4_PL[String(v).length - 1 - fi]}`, { s: 11, c: '#C2185B', th: 1 });
          s += '</g>' + (on ? `<circle cx="${x + 56}" cy="58" r="15" fill="#1E9C70"/>` + ad1T(x + 56, 64, rk + 1, { s: 16, c: '#fff' }) : ''); });
        return s + ad1T(300, 36, 'น้อย → มาก', { s: 15, c: '#8A5A1E', th: 1 }); },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.o.includes(j)) return; if (j !== ORD[st.o.length]) { const m = ORD[st.o.length]; return { bad: `${fmt(V[j])} ยังมากกว่า ${fmt(V[m])} — ดูหลัก${Q4_PL[String(V[j]).length - 1 - first(V[j], V[m])]}` }; } st.o.push(j); sfx.pop && sfx.pop(st.o.length + 3); if (st.o.length === 4) st.ready = true; },
      key: st => 'c' + ORD[st.o.length], solve(st) { st.o = ORD.slice(); st.ready = true; },
      steps: [{ ans: sg, opts: ['>', '<', '='] }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(V[pa])} ${sg} ${fmt(V[pb])}` }; },

  c4nHill10: (_i, _b, _m, r) => q4Hill(10, r), c4nHill100: (_i, _b, _m, r) => q4Hill(100, r), c4nHill1000: (_i, _b, _m, r) => q4Hill(1000, r), c4nHillBig: (_i, _b, _m, r) => q4Hill([10000, 100000, 1000000][r.lv || 0], { lv: rnd(0, 1) }),

  /* 409 รถบรรทุกทะเลทราย */
  c4nTruck(_i, _b, _m, r) { const lv = r.lv || 0, p = lv === 2 ? 10000 : 1000, cap = lv === 2 ? pick([100000, 150000]) : pick([20000, 30000]), n = 3; let W;
    do { W = range(1, n).map(() => rnd(p * (lv === 2 ? 2 : 2), cap / 2.2 | 0)); } while (W.some(w => w % p === 0 || w % p === p / 2) || Math.abs(W.reduce((a, w) => a + q4Round(w, p), 0) - cap) < p);
    const R = W.map(w => q4Round(w, p)), est = R.reduce((a, b) => a + b, 0), fits = est <= cap, nm = p === 1000 ? 'พัน' : 'หมื่น';
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ปัดน้ำหนักกล่องที่ ${st.k + 1} เป็นจำนวนเต็ม${nm} — แตะป้ายที่ถูก` : st.done ? `รวมประมาณ ${fmt(est)} กก. → ${fits ? 'ขนได้' : 'ขนไม่ได้'}` : st.step === 0 ? 'รวมน้ำหนักโดยประมาณได้เท่าใด' : `รถรับได้ไม่เกิน ${fmt(cap)} กก. ขนครั้งเดียวได้ไหม`,
      hint: st => !st.ready ? `ดูเลขหลัก${p === 1000 ? 'ร้อย' : 'พัน'}: ตั้งแต่ 5 ปัดขึ้น` : st.step === 0 ? R.map(fmt).join(' + ') : `เทียบ ${fmt(est)} กับ ${fmt(cap)}`,
      draw(st) { let s = q4Bg({ cactus: false }) + `<rect x="330" y="160" width="240" height="96" rx="10" fill="#E5487A" stroke="#8A2A4A" stroke-width="3"/><rect x="270" y="190" width="64" height="66" rx="10" fill="#C2185B"/><rect x="282" y="200" width="40" height="26" rx="4" fill="#BFE7F7"/><circle cx="310" cy="268" r="20" fill="#3A3366"/><circle cx="520" cy="268" r="20" fill="#3A3366"/>` + ad1T(450, 246, `รับได้ไม่เกิน ${fmt(cap)} กก.`, { s: 13, c: '#fff', th: 1 });
        W.forEach((w, j) => { const x = 380 + j * 64, on = j < st.k; if (on) s += `<rect x="${x - 28}" y="${118 - (j % 2) * 4}" width="56" height="42" rx="6" fill="#C98A4B" stroke="#6B3E12" stroke-width="2"/>` + ad1T(x, 144, fmt(R[j]), { s: 10, c: '#fff' }); });
        W.forEach((w, j) => { const x = 70 + j * 0, y = 76 + j * 64, on = j < st.k; s += `<rect x="20" y="${y}" width="230" height="52" rx="10" fill="${on ? '#D9F2E7' : j === st.k ? '#FFF6E2' : '#F6F2EA'}" stroke="${j === st.k ? '#E5A92E' : '#C9C3E3'}" stroke-width="2"/>` + ad1T(80, y + 32, `กล่อง ${j + 1}`, { s: 14, th: 1, c: '#6B3E12' }) + ad1T(180, y + 33, on ? `≈ ${fmt(R[j])}` : `${fmt(w)} กก.`, { s: 16, c: on ? '#1E7A58' : '#2B2550' }); void x; });
        if (!st.ready) { const w = W[st.k], c = shuffle([q4Round(w, p), Math.floor(w / p) * p === q4Round(w, p) ? q4Round(w, p) + p : Math.floor(w / p) * p, q4Round(w, p * 10)]).filter((v, i, a) => a.indexOf(v) === i); c.forEach((v, j) => { s += `<g data-t="r${v}" class="ad1-tap"><rect x="${30 + j * 130}" y="282" width="118" height="46" rx="12" fill="#2F7BC0"/>${ad1T(89 + j * 130, 312, fmt(v), { s: 17, c: '#fff' })}</g>`; }); }
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1), w = W[st.k]; if (v !== R[st.k]) return { bad: `${fmt(w)} ≈ ${fmt(R[st.k])} ไม่ใช่ ${fmt(v)}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === n) st.ready = true; },
      key: st => 'r' + R[st.k], solve(st) { st.k = n; st.ready = true; },
      steps: [{ ans: fmt(est), opts: q4Opts(est, [est + p, est - p, W.reduce((a, b) => a + b, 0)].filter(v => v !== est)), wide: true }, { ans: fits ? 'ขนได้' : 'ขนไม่ได้', opts: ['ขนได้', 'ขนไม่ได้'], wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${R.map(fmt).join(' + ')} = ${fmt(est)} ${fits ? '≤' : '>'} ${fmt(cap)}` }; }
});

/* ด่าน 401–409 */
[[401, 'c4nAbacus', 'ลูกคิดทะเลทราย'], [402, 'c4nBank', 'ธนาคารทะเลทราย'], [403, 'c4nTrain', 'รถไฟค่าประจำหลัก'], [404, 'c4nCamel', 'อูฐเรียงจำนวน'], [405, 'c4nHill10', 'เนินทรายปัดเศษ'], [406, 'c4nHill100', 'เนินทรายปัดเศษ'], [407, 'c4nHill1000', 'เนินทรายปัดเศษ'], [408, 'c4nHillBig', 'เนินทรายปัดเศษ'], [409, 'c4nTruck', 'รถบรรทุกทะเลทราย']].forEach(([id, kind, title]) => { const L = LESSONS_P4C1.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
