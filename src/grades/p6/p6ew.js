/* =========================================================
   v426 เกมภาพใหม่ ป.6 บทที่ 4 ร้อยละและอัตราส่วน (ด่าน 771–785) · คำนำหน้า k6w · ชนิดเกม c6w*
   แบบฝึกหัดเสริมท้ายด่านแบบ ป.1: ชุดเดียว 4 รอบ สลับเกมเชาวน์เดิม (c6p*) กับเกมใหม่ (k6xPair ของ p6eb.js)
   771 c6wBatt    แบตเตอรี่: แตะโทรศัพท์แปลงเศษส่วนเป็นร้อยละ แล้วแตะเครื่องที่แบตเหลือมากที่สุด
   772 c6wSeed    ถาดเพาะเมล็ด: ตารางไตรยางศ์ (N เมล็ด → 1 เมล็ด → 100 เมล็ด) เติมทีละแถว
   773 c6wSort    แยกโจทย์ร้อยละลงตะกร้า: หาร้อยละ / หาส่วนย่อย / หาทั้งหมด แล้วตอบข้อสุดท้าย
   774 c6wFill    หิมะบังวิธีทำโจทย์ร้อยละ
   775 c6wShop    ร้านเยติ: แยกสินค้าลงชั้น “กำไร” / “ขาดทุน” แล้วหากำไรหรือขาดทุนเป็นร้อยละ
   776 c6wForm    แตะสูตรที่ใช้กับโจทย์ซื้อขาย (กำไรร้อยละ · ราคาขาย · ส่วนลด) แล้วคำนวณ
   777 c6wFill2   หิมะบังวิธีทำโจทย์ซื้อขาย
   778 c6wBar     ร้อยละ 3 ขั้นตอน: แถบเงินแบ่งสีทีละขั้นเมื่อตอบถูก
   779 c6wFill3   หิมะบังวิธีทำร้อยละ 3 ขั้นตอน (ลดราคาสองต่อ)
   780 c6wBead    ร้อยลูกปัดตามอัตราส่วน: เติมแดง/ฟ้าให้ครบ N เม็ด แล้ว “ตรวจ”
   781 c6wTable   ตารางอัตราส่วนผสมสี: เติมช่องว่างทีละช่อง
   782 c6wRecipe  สูตรขนมเยติ: ขยายสูตรตามจำนวนคน
   783 c6wZoo     แผนผังสวนสนุก: แตะสถานที่ตามทิศที่บอก
   784 c6wShrink  แผนผังห้อง: แตะรูปที่ย่อตามมาตราส่วนถูกต้อง
   785 c6wRoute   เส้นทางบนแผนที่: วัดรวม ซม. → ระยะจริงตามมาตราส่วน
   ไฟล์นี้อยู่หลัง p6ez.js
   ========================================================= */
const K6W_KINDS = ['c6wBatt', 'c6wSeed', 'c6wSort', 'c6wFill', 'c6wShop', 'c6wForm', 'c6wFill2', 'c6wBar', 'c6wFill3', 'c6wBead', 'c6wTable', 'c6wRecipe', 'c6wZoo', 'c6wShrink', 'c6wRoute'];
K6W_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));
const k6wF = (n, d) => k5S(n, d);
/* หิมะบังวิธีทำ (ใช้ร่วม 774 777 779): LN = บรรทัด [ข้อความ | ชื่อช่อง] · BL = ช่องที่บังตามลำดับ · WR = ตัวลวง */
function k6wFillG(S) { const { L1, L2, LN, VAL, BL, WR, ans, u } = S, F = v => fmt(v);
  return { ready: true,
    ask: st => st.done ? `ตอบ ${ans}` : `เติมช่องหิมะที่ ${st.step + 1} (กรอบเหลือง) ในวิธีทำ`,
    hint: st => S.hint(BL[st.step]),
    draw(st) { let s = k6Bg(false) + k5Card(30, 22, 540, 70, '#C9B4F2', '#FBF8FF') + k5Line(300, 48, L1, L1.length > 62 ? 12.5 : 13.5, '#2B2550') + k5Line(300, 72, L2, 13.5, '#C2185B');
      s += k5Card(30, 102, 540, 220, '#C9B4F2', '#fff') + ad1T(52, 128, 'วิธีทำ', { s: 15, c: '#5B3FB8', a: 'start', th: 1 });
      const cur = st.done ? null : BL[st.step], shown = b => !BL.includes(b) || st.done || BL.indexOf(b) < st.step, gap = Math.min(38, 168 / LN.length);
      LN.forEach((L, i) => { const y = 158 + i * gap, txt = L.map(t => VAL[t] != null ? (shown(t) ? F(VAL[t]) : t === cur ? '[ ? ]' : '[ ❄ ]') : String(t)).join(''), hit = L.includes(cur); if (hit) s += `<rect class="k5-glow" x="44" y="${y - 23}" width="512" height="32" rx="10" fill="#FFF6D6" stroke="#E5A92E" stroke-width="2"/>`; s += k5Line(300, y, txt, 15.5, hit ? '#7A5A08' : '#2B2550'); });
      s += k5Line(300, 312, st.done ? `ตอบ ${ans}` : 'ตอบ …', 15, st.done ? '#1E9C70' : '#7890AC');
      return s; },
    onStep(st) { k5Mk(st); },
    steps: BL.map(b => k6bO(VAL[b], WR[b])), dots: () => [], doneMsg: () => `ถูกต้อง! ${ans}` }; }

Object.assign(AD1_GAMES, {
  /* 771 แบตเตอรี่ร้อยละ */
  c6wBatt: (_i, _b, _m, r) => { const lv = r.lv || 0, n = lv === 2 ? 3 : 2, DEN = [[2, 4, 5, 10], [20, 25, 50, 4, 5], [20, 25, 50]][lv]; let P = [];
    for (let t = 0; t < 300 && P.length < n; t++) { const d = pick(DEN), a = rnd(1, d - 1), p = a * 100 / d; if (k5G(a, d) !== 1 && d !== 10 || P.some(x => x[2] === p) || p < 10) continue; P.push([a, d, p]); }
    const best = P.reduce((m, x, i) => x[2] > P[m][2] ? i : m, 0), ps = P.map(x => x[2]), DF = Math.max(...ps) - Math.min(...ps), COL = ['#3D7CC9', '#E07B39', '#8E7CF0'];
    return { ready: false, init(st) { st.cv = []; },
      ask: st => st.cv.length < n ? `แบตเตอรี่เหลือเป็นเศษส่วน — แตะโทรศัพท์แต่ละเครื่องเพื่อเปลี่ยนเป็นร้อยละ` : !st.ready ? 'แตะเครื่องที่แบตเหลือมากที่สุด' : st.done ? `แบตต่างกัน ${DF}%` : 'เครื่องที่แบตมากที่สุดกับน้อยที่สุด ต่างกันกี่เปอร์เซ็นต์',
      hint: st => st.cv.length < n ? 'ทำส่วนให้เป็น 100 แล้วตัวเศษคือร้อยละ' : !st.ready ? `เทียบ ${ps.join('% · ')}%` : `${Math.max(...ps)} − ${Math.min(...ps)}`,
      draw(st) { let s = k6Bg(false); const J = k5J(st), W = 600 / n;
        P.forEach(([a, d, p], i) => { const cx = W * i + W / 2, cv = st.cv.includes(i), win = st.ready && i === best;
          s += `<g data-t="p${i}" class="${st.ready ? '' : 'ad1-tap'}"><rect x="${cx - 70}" y="44" width="140" height="250" rx="22" fill="${win ? '#D9F2E7' : '#2B2550'}" stroke="${win ? '#1E9C70' : '#1C2D48'}" stroke-width="4"/><rect x="${cx - 58}" y="64" width="116" height="200" rx="10" fill="#EAF3FB"/>`;
          s += `<rect x="${cx - 26}" y="92" width="52" height="140" rx="8" fill="#fff" stroke="#7890AC" stroke-width="3"/><rect x="${cx - 12}" y="84" width="24" height="9" rx="2" fill="#7890AC"/>`;
          if (cv) { const h = 132 * p / 100; s += `<rect class="${J && st.cv[st.cv.length - 1] === i ? 'k5-grow' : ''}" x="${cx - 22}" y="${(228 - h).toFixed(1)}" width="44" height="${h.toFixed(1)}" rx="5" fill="${p < 25 ? '#E5487A' : p < 50 ? '#E5B82E' : '#4FBF8A'}"/>` + ad1T(cx, 256, `${p}%`, { s: 20, c: '#1C2D48' }); }
          else s += k5Fr(cx, 152, `${a}/${d}`, 26, COL[i]) + ad1T(cx, 256, 'แตะเพื่อแปลง', { s: 12, c: '#7890AC', th: 1 });
          s += `</g>` + ad1T(cx, 316, cv ? `${a}/${d} = ${a * 100 / d}/100` : `เครื่องที่ ${i + 1}`, { s: 13, c: COL[i] }); });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (!st.cv.includes(i)) { st.cv.push(i); k5Mk(st); sfx.pop && sfx.pop(st.cv.length + 3); return; } if (st.cv.length < n) return; if (i !== best) return { bad: `${ps[i]}% น้อยกว่า ${ps[best]}%` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => 'p' + (st.cv.length < n ? range(0, n - 1).find(i => !st.cv.includes(i)) : best), solve(st) { st.cv = range(0, n - 1); st.ready = true; },
      steps: [k6bO(DF, [DF + 10, Math.max(...ps), DF > 5 ? DF - 5 : DF + 5])], dots: () => [], doneMsg: () => `ถูกต้อง! ${P.map(([a, d, p]) => `${a}/${d} = ${p}%`).join(' · ')}` }; },

  /* 772 ถาดเพาะเมล็ด (ไตรยางศ์) */
  c6wSeed: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[20, 25, 50], [40, 80, 200, 250], [20, 25, 40, 50]][lv]); let k = 1; for (let t = 0; t < 99; t++) { k = rnd(Math.ceil(N * .3), N - 1); if ((k * 100) % N === 0) break; } const p = k * 100 / N, inv = lv === 2;
    const R2 = k6wF(k, N), S = inv ? [k6bO(k, [p, N - k, k + 5])] : [k5O(R2, [`${N}/${k}`, k6wF(k + 1, N), `${k}/100`]), k6bO(p, [k, p + 10, 100 - p])];
    if (inv) S.unshift(k5O(`${p}/100`.replace(/^(\d+)\/100$/, (m, a) => k5S(+a, 100)), [k6wF(p, N), `100/${p}`, k6wF(p + 5, 100)]));
    return { ready: true,
      ask: st => st.done ? (inv ? `งอก ${k} เมล็ด` : `งอก ${p}%`) : inv ? (st.step === 0 ? `เมล็ดงอก ${p}% (ใน 100 เมล็ดงอก ${p} เมล็ด) — 1 เมล็ดงอกคิดเป็นเท่าใด` : `ปลูก ${N} เมล็ด งอกกี่เมล็ด`) : st.step === 0 ? `ปลูก ${N} เมล็ด งอก ${k} เมล็ด — ปลูก 1 เมล็ด งอกเท่าใด` : `ปลูก 100 เมล็ด งอกกี่เมล็ด (กี่เปอร์เซ็นต์)`,
      hint: st => inv ? (st.step === 0 ? `${p} ÷ 100` : `${k5S(p, 100)} × ${N}`) : st.step === 0 ? `${k} ÷ ${N} = ${R2}` : `${R2} × 100`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), cols = N > 50 ? 20 : 10, rows = Math.ceil(N / cols), cw = 330 / cols, ch = Math.min(26, 200 / rows), shown = inv ? st.done : true;
        s += `<rect x="40" y="72" width="344" height="${rows * ch + 16}" rx="10" fill="#C98A4B" stroke="#8A5A2B" stroke-width="2"/>`;
        for (let q = 0; q < N; q++) { const x = 48 + (q % cols) * cw + cw / 2, y = 80 + Math.floor(q / cols) * ch + ch / 2, up = shown && q < k; s += up ? `<path d="M${x.toFixed(1)} ${(y + ch * .35).toFixed(1)} v${(-ch * .55).toFixed(1)} M${x.toFixed(1)} ${(y - ch * .1).toFixed(1)} q-${(cw * .3).toFixed(1)} -${(ch * .25).toFixed(1)} -${(cw * .35).toFixed(1)} 0 M${x.toFixed(1)} ${(y - ch * .1).toFixed(1)} q${(cw * .3).toFixed(1)} -${(ch * .25).toFixed(1)} ${(cw * .35).toFixed(1)} 0" stroke="#3FA65B" stroke-width="2" fill="none"/>` : `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(cw * .22).toFixed(1)}" ry="${(ch * .16).toFixed(1)}" fill="#6B4423"/>`; }
        s += ad1T(212, 300, inv ? `ปลูก ${N} เมล็ด งอก ${p}%` : `ปลูก ${N} เมล็ด งอก ${k} เมล็ด`, { s: 15, c: '#245A9C', th: 1 });
        const T = inv ? [['100 เมล็ด', `งอก ${p}`], ['1 เมล็ด', st.step > 0 || st.done ? k5S(p, 100) : '?'], [`${N} เมล็ด`, st.done ? k : '?']] : [[`${N} เมล็ด`, `งอก ${k}`], ['1 เมล็ด', st.step > 0 || st.done ? R2 : '?'], ['100 เมล็ด', st.done ? p : '?']];
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, 'บัญญัติไตรยางศ์', 14, '#5B3FB8');
        T.forEach(([a, b], q) => { const y = 132 + q * 60, cur = !st.done && q === st.step + 1; s += `<rect x="414" y="${y - 24}" width="166" height="44" rx="10" fill="${cur ? '#FFF6D6' : '#fff'}" stroke="${cur ? '#E5A92E' : '#DCD2EE'}" stroke-width="2"/>` + ad1T(426, y + 4, a, { s: 13, c: '#245A9C', a: 'start', th: 1 }) + k5Line(560, y, String(b), 14, b === '?' ? '#B5850F' : '#1E9C70', 'end'); if (q < 2) s += ad1T(497, y + 34, '↓', { s: 14, c: '#7890AC' }); });
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => inv ? `ถูกต้อง! ${k5S(p, 100)} × ${N} = ${k} เมล็ด` : `ถูกต้อง! ${R2} × 100 = ${p}%` }; },

  /* 773 แยกโจทย์ร้อยละ */
  c6wSort: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(), n = lv === 0 ? 4 : 6, PB = [[20, [4, 5, 10, 12, 15]], [25, [4, 8, 12, 20]], [40, [8, 10, 20, 30]], [50, [2, 6, 10, 14]], [80, [8, 16, 20, 40, 60]], [200, [20, 40, 60, 90]]];
    const mk = typ => { const [b, ps] = pick(PB), q = pick(ps), p = q * 100 / b;
      if (typ === 'P') return pick([{ t: `สอบได้ ${q} คะแนนจาก ${b} คะแนน คิดเป็นร้อยละเท่าใด`, v: p }, { t: `ปลูกต้นไม้ ${b} ต้น รอด ${q} ต้น รอดกี่เปอร์เซ็นต์`, v: p }]);
      if (typ === 'A') return pick([{ t: `ห้องมีนักเรียน ${b} คน ใส่แว่น ${p}% ใส่แว่นกี่คน`, v: q }, { t: `ของราคา ${b} บาท ลดราคา ${p}% ลดไปกี่บาท`, v: q }]);
      return pick([{ t: `${nm}ออมเงิน ${q} บาท คิดเป็น ${p}% ของเงินที่มี มีเงินทั้งหมดกี่บาท`, v: b }, { t: `เด็กชาย ${q} คน คิดเป็น ${p}% ของเด็กทั้งหมด เด็กทั้งหมดกี่คน`, v: b }]); };
    const ty = shuffle(lv === 0 ? ['P', 'A', 'W', pick(['P', 'A'])] : ['P', 'A', 'W', 'P', 'A', 'W']), C = ty.map(t => ({ ...mk(t), k: t })), Z = C[n - 1], BN = { P: 'หาร้อยละ', A: 'หาส่วนย่อย', W: 'หาจำนวนทั้งหมด' };
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `โจทย์นี้ให้หาอะไร? แตะตะกร้า (${st.k}/${n})` : st.done ? `${Z.t} → ${Z.v}` : `ข้อสุดท้าย “${Z.t}” ตอบเท่าใด`,
      hint: st => !st.ready ? 'ถาม “คิดเป็นร้อยละ/กี่เปอร์เซ็นต์” = หาร้อยละ · รู้ % และจำนวนทั้งหมด = หาส่วนย่อย · รู้ส่วนย่อยและ % = หาทั้งหมด' : Z.k === 'P' ? 'ส่วนย่อย ÷ ทั้งหมด × 100' : Z.k === 'A' ? 'ร้อยละ ÷ 100 × ทั้งหมด' : 'ส่วนย่อย × 100 ÷ ร้อยละ',
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 120, '#C9B4F2', '#fff'); const J = k5J(st), cur = C[st.k];
        if (cur) s += `<g class="${J ? 'k5-in' : ''}">${k5Line(300, 84, cur.t, cur.t.length > 48 ? 14 : 16, '#1C2D48')}</g>` + ad1T(300, 126, `โจทย์ที่ ${st.k + 1}`, { s: 13, c: '#7890AC', th: 1 }); else s += ad1T(300, 98, 'แยกครบแล้ว!', { s: 20, c: '#1E9C70', th: 1 });
        [['P', 30, '#3D7CC9'], ['A', 214, '#1E9C70'], ['W', 398, '#E07B39']].forEach(([k, x, c]) => { const got = C.slice(0, st.k).filter(q => q.k === k).length;
          s += `<g${st.ready ? '' : ` data-t="${k}" class="ad1-tap"`}><path d="M${x + 10} 200 h152 l-14 110 h-124z" fill="#F2D9B3" stroke="#A8743A" stroke-width="2.5"/><path d="M${x + 20} 200 q66 -50 132 0" fill="none" stroke="#A8743A" stroke-width="4"/>${ad1T(x + 86, 236, BN[k], { s: 15, c, th: 1 })}`;
          for (let q = 0; q < got; q++) s += `<rect class="${J && q === got - 1 && C[st.k - 1] && C[st.k - 1].k === k ? 'k5-pop' : ''}" x="${x + 40 + q * 32}" y="258" width="26" height="34" rx="4" fill="#fff" stroke="${c}" stroke-width="2"/>`; s += '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const c = C[st.k]; if (id !== c.k) return { bad: c.k === 'P' ? 'โจทย์ถามว่า “คิดเป็นร้อยละ / กี่เปอร์เซ็นต์” จึงเป็นการหาร้อยละ' : c.k === 'A' ? 'รู้จำนวนทั้งหมดและร้อยละ ให้หาจำนวนส่วนย่อย' : 'รู้จำนวนส่วนย่อยและร้อยละ ให้หาจำนวนทั้งหมด' }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === n) st.ready = true; },
      key: st => C[st.k].k, solve(st) { st.k = n; st.ready = true; },
      steps: [k6bO(Z.v, [Z.v * 2, Z.v + 10, Z.v > 10 ? Z.v - 5 : Z.v + 5])], dots: () => [], doneMsg: () => `ถูกต้อง! ${Z.t} → ${Z.v}` }; },

  /* 774 หิมะบังวิธีทำร้อยละ */
  c6wFill: (_i, _b, _m, r) => { const lv = r.lv || 0, T = pick([[20, 40, 50], [40, 80, 200], [120, 250, 400]][lv]); let p = 25; for (let t = 0; t < 99; t++) { p = pick([10, 15, 20, 25, 30, 35, 40, 45, 60, 75]); if ((T * p) % 100 === 0) break; }
    const x = T * p / 100, y = T - x, q = 100 - p, act = pick([['ชอบดนตรี', 'ไม่ชอบดนตรี'], ['มาโรงเรียนด้วยรถจักรยาน', 'มาโรงเรียนด้วยวิธีอื่น'], ['เป็นสมาชิกชมรมเดินป่า', 'ไม่ได้เป็นสมาชิก']]);
    return k6wFillG({ L1: `นักเรียน ${T} คน ${act[0]} ${p}% ของนักเรียนทั้งหมด`, L2: `${act[1]}กี่คน และคิดเป็นร้อยละเท่าใด`,
      LN: [[`${act[0]} ${p}/100 × ${T} = `, 'x', ' คน'], [`${act[1]} ${T} − `, 'x', ' = ', 'y', ' คน'], ['คิดเป็นร้อยละ 100 − ', 'p', ' = ', 'q']], VAL: { x, y, p, q },
      BL: lv === 0 ? ['x', 'y', 'q'] : ['x', 'y', 'p', 'q'], WR: { x: [p, T - x === x ? x + 5 : T - x, x * 10], y: [x, T - x + 5, T], p: [x, q, p + 5], q: [p, y, q + 10] }, ans: `${act[1]} ${y} คน คิดเป็น ${q}%`,
      hint: b => b === 'x' ? `${p} ÷ 100 × ${T}` : b === 'y' ? `${T} − ${x}` : b === 'p' ? `ร้อยละที่${act[0]}` : `100 − ${p}` }); },

  /* 775 ร้านเยติ กำไร ขาดทุน */
  c6wShop: (_i, _b, _m, r) => { const lv = r.lv || 0, n = lv ? 4 : 3, IT = shuffle(['หมวก', 'ถุงมือ', 'ผ้าพันคอ', 'รองเท้า', 'กระติก', 'ไฟฉาย']).slice(0, n), CS = [100, 200, 250, 400, 500, 800], PC = [5, 10, 15, 20, 25, 30, 40];
    const G = IT.map((nm, i) => { let c = 100, pc = 10; for (let t = 0; t < 50; t++) { c = pick(CS); pc = pick(PC); if ((c * pc) % 100 === 0) break; } const up = i === 0 ? true : i === 1 ? false : Math.random() < .5; return { nm, c, pc, up, s: c + (up ? 1 : -1) * c * pc / 100 }; });
    const Z = G[n - 1];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${G[st.k].nm} ซื้อมา ${fmt(G[st.k].c)} บาท ขาย ${fmt(G[st.k].s)} บาท — วางชั้นกำไรหรือชั้นขาดทุน` : st.done ? `${Z.up ? 'กำไร' : 'ขาดทุน'} ${Z.pc}%` : `${Z.nm}${Z.up ? 'กำไร' : 'ขาดทุน'}กี่เปอร์เซ็นต์ (เทียบกับทุน)`,
      hint: st => !st.ready ? 'ขายได้มากกว่าทุน = กำไร · น้อยกว่าทุน = ขาดทุน' : `${fmt(Math.abs(Z.s - Z.c))} ÷ ${fmt(Z.c)} × 100`,
      draw(st) { let s = k6Bg(false); const J = k5J(st), cur = G[st.k];
        s += `<rect x="40" y="36" width="250" height="150" rx="16" fill="#fff" stroke="#C9B4F2" stroke-width="2.5"/>`;
        if (cur) s += `<g class="${J ? 'k5-in' : ''}"><rect x="70" y="56" width="70" height="60" rx="10" fill="#A8CAEB"/>${ad1T(165, 76, cur.nm, { s: 16, c: '#1C2D48', a: 'start', th: 1 })}${ad1T(165, 104, `ทุน ${fmt(cur.c)} บาท`, { s: 14, c: '#245A9C', a: 'start', th: 1 })}${ad1T(165, 130, `ขาย ${fmt(cur.s)} บาท`, { s: 14, c: '#B85A1E', a: 'start', th: 1 })}</g>` + ad1T(165, 168, `สินค้าที่ ${st.k + 1}/${n}`, { s: 12, c: '#7890AC', th: 1 });
        else s += ad1T(165, 116, 'วางครบแล้ว!', { s: 20, c: '#1E9C70', th: 1 });
        [['up', 310, 'ชั้นกำไร', '#1E9C70', '#D9F2E7'], ['dn', 310, 'ชั้นขาดทุน', '#E5487A', '#FDEFF3']].forEach(([id, x, t, c, f], q) => { const y = 36 + q * 140, got = G.slice(0, st.k).filter(g => g.up === (id === 'up'));
          s += `<g${st.ready ? '' : ` data-t="${id}" class="ad1-tap"`}><rect x="${x}" y="${y}" width="250" height="126" rx="16" fill="${f}" stroke="${c}" stroke-width="3"/>${ad1T(x + 125, y + 28, t, { s: 17, c, th: 1 })}<path d="M${x + 14} ${y + 100} h222" stroke="${c}" stroke-width="5"/>`;
          got.forEach((g, k) => { s += `<g class="${J && g === G[st.k - 1] ? 'k5-pop' : ''}"><rect x="${x + 18 + k * 58}" y="${y + 48}" width="52" height="50" rx="8" fill="#fff" stroke="${c}" stroke-width="2"/>${ad1T(x + 44 + k * 58, y + 70, g.nm, { s: 10.5, c: '#2B2550', th: 1 })}${ad1T(x + 44 + k * 58, y + 90, `${g.up ? '+' : '−'}${fmt(Math.abs(g.s - g.c))}`, { s: 11, c })}</g>`; }); s += '</g>'; });
        s += k6Yeti(165, 262, 1.1, '#FFFFFF', ' class="p1-bob"') + ad1T(165, 316, 'ทุน = 100%', { s: 13, c: '#5B3FB8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const c = G[st.k]; if ((id === 'up') !== c.up) return { bad: c.up ? `ขาย ${fmt(c.s)} มากกว่าทุน ${fmt(c.c)} จึงกำไร` : `ขาย ${fmt(c.s)} น้อยกว่าทุน ${fmt(c.c)} จึงขาดทุน` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === n) st.ready = true; },
      key: st => G[st.k].up ? 'up' : 'dn', solve(st) { st.k = n; st.ready = true; },
      steps: [k6bO(Z.pc, [Math.round(Math.abs(Z.s - Z.c) * 100 / Z.s * 10) / 10 === Z.pc ? Z.pc + 5 : Math.round(Math.abs(Z.s - Z.c) * 1000 / Z.s) / 10, Math.abs(Z.s - Z.c), Z.pc * 2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(Math.abs(Z.s - Z.c))} ÷ ${fmt(Z.c)} × 100 = ${Z.pc}%` }; },

  /* 776 แตะสูตรซื้อขาย */
  c6wForm: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(); let c = 400, pc = 20; for (let t = 0; t < 50; t++) { c = pick([200, 250, 400, 500, 600, 800]); pc = pick([5, 10, 15, 20, 25, 30]); if ((c * pc) % 100 === 0) break; }
    const typ = lv === 0 ? 'g' : lv === 1 ? pick(['d', 's']) : pick(['g', 'd', 's']), g = c * pc / 100;
    const T = typ === 'g' ? { st: `${nm}ซื้อของมา ${fmt(c)} บาท ขายไป ${fmt(c + g)} บาท ได้กำไรกี่เปอร์เซ็นต์`, F: ['กำไร ÷ ทุน × 100', 'กำไร ÷ ราคาขาย × 100', 'ทุน ÷ กำไร × 100', 'ราคาขาย − ทุน'], v: pc, u: '%' }
      : typ === 'd' ? { st: `เสื้อราคาป้าย ${fmt(c)} บาท ลดราคา ${pc}% ต้องจ่ายกี่บาท`, F: ['ราคาป้าย − (ราคาป้าย × ร้อยละที่ลด ÷ 100)', 'ราคาป้าย × ร้อยละที่ลด ÷ 100', 'ราคาป้าย − ร้อยละที่ลด', 'ราคาป้าย ÷ ร้อยละที่ลด'], v: c - g, u: 'บาท' }
      : { st: `ร้านซื้อพัดลมมา ${fmt(c)} บาท ต้องการกำไร ${pc}% ต้องขายกี่บาท`, F: ['ทุน + (ทุน × ร้อยละกำไร ÷ 100)', 'ทุน × ร้อยละกำไร ÷ 100', 'ทุน + ร้อยละกำไร', 'ทุน − (ทุน × ร้อยละกำไร ÷ 100)'], v: c + g, u: 'บาท' };
    const C = shuffle(T.F.map((f, i) => [f, i === 0]));
    return { ready: false, init(st) { st.p = -1; },
      ask: st => !st.ready ? `${T.st} — แตะสูตรที่ใช้` : st.done ? `ตอบ ${fmt(T.v)} ${T.u}` : `คำนวณตามสูตร ได้เท่าใด (${T.u})`,
      hint: st => !st.ready ? (typ === 'g' ? 'ร้อยละของกำไรเทียบกับทุน (ทุน = 100%)' : typ === 'd' ? 'หาส่วนลดก่อน แล้วเอาไปลบจากราคาป้าย' : 'หากำไรเป็นบาทก่อน แล้วบวกกับทุน') : typ === 'g' ? `${fmt(g)} ÷ ${fmt(c)} × 100` : typ === 'd' ? `${fmt(c)} − ${fmt(g)}` : `${fmt(c)} + ${fmt(g)}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 26, 540, 78, '#C9B4F2', '#FBF8FF') + k5Line(300, 58, T.st, T.st.length > 52 ? 13.5 : 15, '#2B2550') + ad1T(300, 90, 'สูตรไหนใช้กับโจทย์นี้?', { s: 13, c: '#7890AC', th: 1 }); const J = k5J(st);
        C.forEach(([f, ok], k) => { const y = 116 + k * 52, on = st.p === k, good = st.ready && ok; s += `<g${st.ready ? '' : ` data-t="f${k}" class="ad1-tap"`}><rect x="50" y="${y}" width="500" height="44" rx="12" fill="${good ? '#D9F2E7' : on ? '#FDEFF3' : '#fff'}" stroke="${good ? '#1E9C70' : on ? '#E5487A' : '#9CB4CC'}" stroke-width="2.5"/>${k5Line(300, y + 28, f, f.length > 38 ? 14 : 16, good ? '#1E9C70' : '#1C2D48')}</g>`; });
        if (st.ready) s += `<g class="${J ? 'k5-in' : ''}">${ad1T(300, 330, typ === 'g' ? `กำไร ${fmt(g)} บาท` : `ร้อยละ ${pc} ของ ${fmt(c)} = ${fmt(g)} บาท`, { s: 13, c: '#5B3FB8', th: 1 })}</g>`;
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); st.p = k; k5Mk(st); if (!C[k][1]) return { bad: typ === 'g' ? 'ร้อยละกำไรต้องเทียบกับทุน: กำไร ÷ ทุน × 100' : typ === 'd' ? 'ต้องจ่าย = ราคาป้าย − ส่วนลด' : 'ราคาขาย = ทุน + กำไร' }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'f' + C.findIndex(x => x[1]), solve(st) { st.p = C.findIndex(x => x[1]); st.ready = true; },
      steps: [k6bO(T.v, typ === 'g' ? [g, pc + 5, Math.round(g * 1000 / (c + g)) / 10] : typ === 'd' ? [g, c - pc, c + g] : [g, c + pc, c - g])], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(T.v)} ${T.u}` }; },

  /* 777 หิมะบังวิธีทำซื้อขาย */
  c6wFill2: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(); let C = 400, P = 20; for (let t = 0; t < 99; t++) { C = pick([[200, 400, 500], [250, 600, 800], [1200, 1500, 2400]][lv]); P = pick([5, 10, 15, 20, 25, 30, 40]); if ((C * P) % 100 === 0) break; }
    const G = C * P / 100, up = lv !== 2, S = up ? C + G : C - G, w = up ? 'กำไร' : 'ขาดทุน';
    return k6wFillG({ L1: `${nm}ซื้อจักรยานมา ${fmt(C)} บาท ขายไป ${fmt(S)} บาท`, L2: `${w}กี่เปอร์เซ็นต์`,
      LN: [[`${w} ${up ? fmt(S) + ' − ' + fmt(C) : fmt(C) + ' − ' + fmt(S)} = `, 'g', ' บาท'], [`ทุน ${fmt(C)} บาท ${w} `, 'g', ' บาท'], [`ทุน 100 บาท ${w} `, 'g', ` ÷ ${fmt(C)} × 100 = `, 'p', ' บาท']], VAL: { g: G, p: P },
      BL: ['g', 'p'], WR: { g: [S, C + S > 9999 ? G + 50 : C + S, G * 2], p: [G, Math.round(G * 1000 / S) / 10 === P ? P + 5 : Math.round(G * 1000 / S) / 10, P * 2] }, ans: `${w} ${P}%`,
      hint: b => b === 'g' ? (up ? `${fmt(S)} − ${fmt(C)}` : `${fmt(C)} − ${fmt(S)}`) : `${fmt(G)} ÷ ${fmt(C)} × 100` }); },

  /* 778 ร้อยละ 3 ขั้นตอน (แถบเงิน) */
  c6wBar: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(); let G = null;
    for (let t = 0; t < 400 && !G; t++) { const M = pick([[1000, 2000, 500], [1200, 2400, 3000], [1500, 2500, 3600]][lv]), a = pick([10, 20, 25, 30, 40]), b = pick([10, 20, 25, 40, 50]); const s1 = M * a / 100, r1 = M - s1, s2 = r1 * b / 100, r2 = r1 - s2; if (!Number.isInteger(s1) || !Number.isInteger(s2) || r2 <= 0) continue; G = { M, a, b, s1, r1, s2, r2 }; }
    const { M, a, b, s1, r1, s2, r2 } = G, S = [k6bO(s1, [a, M - s1, s1 * 2]), k6bO(r1, [s1, M + s1, r1 + 100]), k6bO(s2, [M * b / 100 === s2 ? s2 + 50 : M * b / 100, b, r1 - s2]), k6bO(r2, [r1 + s2, M - s2, r2 + 100])];
    const Q = [`ออมเงิน ${a}% ของ ${fmt(M)} บาท = ? บาท`, 'เหลือเงินกี่บาท', `ซื้อหนังสือ ${b}% ของเงินที่เหลือ = ? บาท`, 'สุดท้ายเหลือเงินกี่บาท'];
    return { ready: true,
      ask: st => st.done ? `เหลือ ${fmt(r2)} บาท` : `ขั้นที่ ${st.step + 1}: ${Q[st.step]}`,
      hint: st => [`${a} ÷ 100 × ${fmt(M)}`, `${fmt(M)} − ${fmt(s1)}`, `${b} ÷ 100 × ${fmt(r1)} (ร้อยละของเงินที่เหลือ ไม่ใช่ของ ${fmt(M)})`, `${fmt(r1)} − ${fmt(s2)}`][Math.min(st.step, 3)],
      draw(st) { let s = k6Bg(false) + k5Card(30, 22, 540, 64, '#C9B4F2', '#FBF8FF') + k5Line(300, 48, `${nm}ได้เงิน ${fmt(M)} บาท ออม ${a}% แล้วซื้อหนังสือ ${b}% ของเงินที่เหลือ`, 13.5, '#2B2550') + k5Line(300, 72, 'สุดท้ายเหลือเงินกี่บาท', 13.5, '#C2185B'); const J = k5J(st), k = st.done ? 4 : st.step, X = v => 50 + v / M * 500, y = 170;
        s += `<rect x="50" y="${y - 30}" width="500" height="60" rx="10" fill="#EAF3FB" stroke="#7FA6CC" stroke-width="2"/>` + ad1T(300, y - 42, `${fmt(M)} บาท = 100%`, { s: 13, c: '#245A9C', th: 1 });
        if (k >= 1) s += `<rect class="${J && k === 1 ? 'k5-growx' : ''}" x="50" y="${y - 30}" width="${(X(s1) - 50).toFixed(1)}" height="60" rx="10" fill="#4FBF8A"/>` + ad1T((50 + X(s1)) / 2, y + 6, `ออม ${fmt(s1)}`, { s: 13, c: '#fff', th: 1 });
        if (k >= 2) s += ad1T((X(s1) + 550) / 2, y + 52, `เหลือ ${fmt(r1)}`, { s: 13, c: '#245A9C', th: 1 }) + `<path d="M${X(s1).toFixed(1)} ${y + 34} H550" stroke="#245A9C" stroke-width="2" stroke-dasharray="4 3"/>`;
        if (k >= 3) s += `<rect class="${J && k === 3 ? 'k5-growx' : ''}" x="${X(s1).toFixed(1)}" y="${y - 30}" width="${(X(s1 + s2) - X(s1)).toFixed(1)}" height="60" fill="#E5B82E"/>` + ad1T((X(s1) + X(s1 + s2)) / 2, y + 6, `หนังสือ ${fmt(s2)}`, { s: 12, c: '#5A4100', th: 1 });
        if (k >= 4) s += `<g class="${J ? 'k5-in' : ''}">${ad1T((X(s1 + s2) + 550) / 2, y + 6, `เหลือ ${fmt(r2)}`, { s: 14, c: '#C2185B', th: 1 })}</g>`;
        Q.forEach((q, i) => { const yy = 238 + i * 22; s += ad1T(60, yy, `${i + 1}. ${q.replace(' = ? บาท', '')}${i < k ? ` → ${fmt([s1, r1, s2, r2][i])}` : ''}`, { s: 13, c: i < k ? '#1E9C70' : i === k ? '#B5850F' : '#A9B6C6', a: 'start', th: 1 }); });
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ออม ${fmt(s1)} เหลือ ${fmt(r1)} ซื้อหนังสือ ${fmt(s2)} เหลือ ${fmt(r2)} บาท` }; },

  /* 779 หิมะบังวิธีทำ ลดราคาสองต่อ */
  c6wFill3: (_i, _b, _m, r) => { const lv = r.lv || 0; let G = null;
    for (let t = 0; t < 400 && !G; t++) { const P = pick([[400, 500, 800], [1200, 1500, 2000], [2400, 3500, 4800]][lv]), a = pick([10, 20, 25, 30]), b = pick([5, 10, 20]); const x = P * a / 100, y = P - x, z = y * b / 100, w = y - z; if (!Number.isInteger(x) || !Number.isInteger(z)) continue; G = { P, a, b, x, y, z, w }; }
    const { P, a, b, x, y, z, w } = G;
    return k6wFillG({ L1: `ทีวีราคาป้าย ${fmt(P)} บาท ลดราคา ${a}% แล้วลดอีก ${b}% จากราคาที่ลดแล้ว`, L2: 'ต้องจ่ายเงินกี่บาท',
      LN: [[`ลดครั้งแรก ${a}/100 × ${fmt(P)} = `, 'x', ' บาท'], [`เหลือ ${fmt(P)} − `, 'x', ' = ', 'y', ' บาท'], [`ลดครั้งที่สอง ${b}/100 × `, 'y', ' = ', 'z', ' บาท'], ['จ่าย ', 'y', ' − ', 'z', ' = ', 'w', ' บาท']], VAL: { x, y, z, w },
      BL: lv === 0 ? ['x', 'y', 'w'] : ['x', 'y', 'z', 'w'], WR: { x: [a, P - x, x * 2], y: [x, P + x, y + 100], z: [P * b / 100 === z ? z + 10 : P * b / 100, b, y - z], w: [P - P * (a + b) / 100 === w ? w + 10 : P - P * (a + b) / 100, y + z, w - 10 > 0 ? w - 10 : w + 20] }, ans: `จ่าย ${fmt(w)} บาท`,
      hint: q => q === 'x' ? `${a} ÷ 100 × ${fmt(P)}` : q === 'y' ? `${fmt(P)} − ${fmt(x)}` : q === 'z' ? `${b} ÷ 100 × ${fmt(y)} (ลดจากราคาที่ลดแล้ว)` : `${fmt(y)} − ${fmt(z)}` }); },

  /* 780 ร้อยลูกปัดตามอัตราส่วน */
  c6wBead: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[1, 2], [2, 1], [1, 3], [3, 1]], [[2, 3], [3, 2], [3, 4], [2, 5]], [[3, 5], [4, 3], [5, 2], [2, 7]]][lv]), k = rnd(2, lv === 2 ? 3 : 4), R = a * k, B = b * k, N = R + B;
    const ASK = pick([['แดง', 'ทั้งหมด', R, N], ['ฟ้า', 'แดง', B, R], ['แดง', 'ฟ้า', R, B]]), ANS = `${ASK[2]} : ${ASK[3]}`;
    return { ready: false, init(st) { st.r = 0; st.b = 0; },
      ask: st => !st.ready ? `ร้อยสร้อย ${N} เม็ด อัตราส่วน ลูกปัดแดง : ลูกปัดฟ้า = ${a} : ${b} — เติมลูกปัด แล้วแตะ “ตรวจ” (แดง ${st.r} ฟ้า ${st.b})` : st.done ? `${ASK[0]} : ${ASK[1]} = ${ANS}` : `อัตราส่วน ลูกปัด${ASK[0]} ต่อ ลูกปัด${ASK[1]} เป็นเท่าใด`,
      hint: st => !st.ready ? `${a} : ${b} รวม ${a + b} ส่วน มี ${N} เม็ด → ส่วนละ ${k} เม็ด` : `ลูกปัด${ASK[0]} ${ASK[2]} เม็ด ลูกปัด${ASK[1]} ${ASK[3]} เม็ด`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), tot = st.r + st.b, cx = 212, cy = 186, RR = 100;
        s += `<circle cx="${cx}" cy="${cy}" r="${RR}" fill="none" stroke="#C7D6E6" stroke-width="2" stroke-dasharray="4 4"/>`;
        for (let q = 0; q < N; q++) { const t = -Math.PI / 2 + q * 2 * Math.PI / N, x = cx + RR * Math.cos(t), y = cy + RR * Math.sin(t), c = q < st.r ? '#E5487A' : q < tot ? '#3D7CC9' : null; s += c ? `<circle class="${J && q === tot - 1 ? 'k5-pop' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.min(13, 300 / N)}" fill="${c}" stroke="#fff" stroke-width="2"/>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#DCE5EF"/>`; }
        s += ad1T(cx, cy - 4, `${tot} จาก ${N}`, { s: 20, c: '#245A9C', th: 1 }) + ad1T(cx, cy + 20, 'เม็ด', { s: 13, c: '#7890AC', th: 1 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, `แดง : ฟ้า = ${a} : ${b}`, 14, '#5B3FB8');
        if (!st.ready) [['r', '+ แดง', '#E5487A'], ['b', '+ ฟ้า', '#3D7CC9'], ['u', 'เอาออก 1 เม็ด', '#8A7FC4'], ['ok', 'ตรวจ', '#1E9C70']].forEach(([id, t, c], q) => { s += bvlBtn(id, 418, 104 + q * 50, 158, 42, t, c, 15); });
        else s += k5Line(497, 150, `แดง ${R} : ฟ้า ${B}`, 15, '#1E9C70') + k5Line(497, 180, `= ${a} : ${b} ✓`, 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const tot = st.r + st.b;
        if (id === 'r' || id === 'b') { if (tot >= N) return { bad: `ครบ ${N} เม็ดแล้ว ถ้าผิดให้เอาออกก่อน` }; if (id === 'r') st.r++; else st.b++; }
        else if (id === 'u') { if (st.b) st.b--; else if (st.r) st.r--; }
        else if (id === 'ok') { if (st.r !== R || st.b !== B) return { bad: tot !== N ? `ยังไม่ครบ ${N} เม็ด (มี ${tot})` : `แดง ${st.r} : ฟ้า ${st.b} ไม่เท่ากับ ${a} : ${b} — ส่วนละ ${k} เม็ด แดง ${R} ฟ้า ${B}` }; st.ready = true; }
        k5Mk(st); sfx.pop && sfx.pop(Math.min(12, st.r + st.b + 2)); },
      key: st => st.r === R && st.b === B ? 'ok' : st.r > R || st.b > B ? 'u' : st.r < R ? 'r' : 'b', solve(st) { st.r = R; st.b = B; st.ready = true; },
      steps: [{ ans: ANS, opts: shuffle([...new Set([ANS, `${ASK[3]} : ${ASK[2]}`, `${a} : ${a + b}`, ASK[1] === 'ทั้งหมด' ? `${R} : ${B}` : `${ASK[2]} : ${N}`])].slice(0, 4)) }], dots: () => [], doneMsg: () => `ถูกต้อง! แดง ${R} ฟ้า ${B} · ${ASK[0]} : ${ASK[1]} = ${ANS}` }; },

  /* 781 ตารางอัตราส่วนผสมสี */
  c6wTable: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[2, 3], [1, 4], [3, 2], [2, 5], [3, 4]]), K = shuffle([2, 3, 4, 5, 6, lv ? 8 : 2, lv === 2 ? 10 : 3].filter((v, i, X) => X.indexOf(v) === i)).slice(0, 3).sort((x, y) => x - y), cols = [[a, b], ...K.map(k => [a * k, b * k])];
    const BLK = lv === 0 ? [[1, 1], [2, 0], [3, 1]] : lv === 1 ? [[1, 0], [2, 1], [3, 0], [3, 1]].slice(0, 3) : [[1, 1], [2, 0], [3, 0]], need = BLK.map(([c, w]) => cols[c][w]);
    const S = BLK.map(([c, w]) => k6bO(cols[c][w], [cols[c][1 - w], cols[c][w] + (w ? b : a), cols[0][w] + K[c - 1], cols[c][1 - w] + 1])), C2 = lv === 2 ? `ถ้ามีสีขาว ${cols[3][1]} ถ้วย ต้องใช้สีฟ้ากี่ถ้วย` : '';
    return { ready: true,
      ask: st => st.done ? `สีฟ้า : สีขาว = ${a} : ${b} = ${cols.slice(1).map(c => c.join(' : ')).join(' = ')}` : `ผสมสีฟ้า : สีขาว = ${a} : ${b} ให้ได้สีเดิม — ช่องหิมะที่ ${st.step + 1} คือเท่าใด`,
      hint: st => { const [c, w] = BLK[st.step]; const k = cols[c][0] / a; return `${a} : ${b} คูณด้วย ${k} ทั้งสองตัว → ${w ? b + ' × ' + k : a + ' × ' + k}`; },
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), cw = 108, x0 = 140, hid = (c, w) => { const k = BLK.findIndex(z => z[0] === c && z[1] === w); return k >= 0 && (st.done ? false : k >= st.step); }, cur = st.done ? null : BLK[st.step];
        s += `<rect x="44" y="88" width="90" height="62" rx="10" fill="#A8CAEB"/>` + ad1T(89, 126, 'สีฟ้า', { s: 15, c: '#1C2D48', th: 1 }) + `<rect x="44" y="160" width="90" height="62" rx="10" fill="#F6FAFF" stroke="#C7D6E6" stroke-width="2"/>` + ad1T(89, 198, 'สีขาว', { s: 15, c: '#1C2D48', th: 1 });
        cols.forEach((cc, c) => { const x = x0 + c * cw; s += ad1T(x + cw / 2 - 6, 74, c ? `× ${cc[0] / a}` : 'สูตร', { s: 13, c: '#7890AC', th: !!0 + (c ? 0 : 1) });
          cc.forEach((v, w) => { const y = 88 + w * 72, h = hid(c, w), on = cur && cur[0] === c && cur[1] === w; s += `<rect x="${x}" y="${y}" width="${cw - 12}" height="62" rx="10" fill="${on ? '#FFF6D6' : h ? '#fff' : '#F3FBF7'}" stroke="${on ? '#E5A92E' : h ? '#C7D6E6' : '#BFE3D2'}" stroke-width="${on ? 3 : 2}"/>` + (h ? ad1T(x + cw / 2 - 6, y + 40, on ? '?' : '❄', { s: on ? 26 : 18, c: on ? '#B5850F' : '#9CC3E6' }) : `<g class="${J && BLK[st.step - 1] && BLK[st.step - 1][0] === c && BLK[st.step - 1][1] === w ? 'k5-pop' : ''}">${ad1T(x + cw / 2 - 6, y + 42, v, { s: 26, c: c ? '#1E9C70' : '#1C2D48' })}</g>`); }); });
        s += ad1T(300, 272, 'อัตราส่วนที่เท่ากัน: คูณทั้งสองจำนวนด้วยจำนวนเดียวกัน', { s: 14, c: '#5B3FB8', th: 1 }) + (C2 ? ad1T(300, 300, '', { s: 1 }) : '');
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${[[a, b], ...cols.slice(1)].map(c => c.join(' : ')).join(' = ')}` }; },

  /* 782 สูตรขนมเยติ */
  c6wRecipe: (_i, _b, _m, r) => { const lv = r.lv || 0, s0 = pick([2, 4, 5]), m = s0 * rnd(2, lv === 2 ? 6 : 4), f = m / s0, ING = [['แป้ง', rnd(1, 4) * (lv ? 50 : 100), 'กรัม'], ['น้ำตาล', rnd(1, 5) * 20, 'กรัม'], ['ไข่', rnd(1, 3), 'ฟอง']].slice(0, lv ? 3 : 2);
    const S = [k6bO(f, [m - s0, s0, f + 1]), ...ING.map(([nm, q]) => k6bO(q * f, [q + m, q * f + q, q * (f + 1) === q * f + q ? q * f - q || q + 1 : q * (f + 1)]))];
    return { ready: true,
      ask: st => st.done ? `ใช้ ${ING.map(([nm, q, u]) => `${nm} ${fmt(q * f)} ${u}`).join(' ')}` : st.step === 0 ? `สูตรนี้ทำได้ ${s0} คน ถ้าทำให้ ${m} คน ต้องเพิ่มเป็นกี่เท่า` : `${ING[st.step - 1][0]}ต้องใช้กี่${ING[st.step - 1][2]}`,
      hint: st => st.step === 0 ? `${m} ÷ ${s0}` : `${ING[st.step - 1][1]} × ${f}`,
      draw(st) { let s = k6Bg(false); const J = k5J(st), on = st.step > 0 || st.done;
        s += k5Card(30, 30, 250, 280, '#C9B4F2', '#FBF8FF') + ad1T(155, 62, `สูตร ${s0} คน`, { s: 17, c: '#5B3FB8', th: 1 }) + k5Card(320, 30, 250, 280, on ? '#1E9C70' : '#C9B4F2', on ? '#F3FBF7' : '#fff') + ad1T(445, 62, `ทำให้ ${m} คน${on ? ` (× ${f})` : ''}`, { s: 17, c: on ? '#1E9C70' : '#7890AC', th: 1 });
        ING.forEach(([nm, q, u], i) => { const y = 110 + i * 62, got = st.done || st.step > i + 1; s += `<circle cx="64" cy="${y}" r="16" fill="${['#F2D9B3', '#fff', '#FFE8A3'][i]}" stroke="#A8743A" stroke-width="2"/>` + ad1T(90, y + 6, `${nm} ${fmt(q)} ${u}`, { s: 15, c: '#2B2550', a: 'start', th: 1 }) + ad1T(345, y + 6, `${nm} ${got ? fmt(q * f) : '?'} ${u}`, { s: 15, c: got ? '#1E9C70' : '#A9B6C6', a: 'start', th: 1 }); if (got && J && st.step === i + 2) s += `<circle class="k5-pop" cx="330" cy="${y}" r="7" fill="#1E9C70"/>`; });
        s += `<path d="M284 170 h30 l-8 -8 M314 170 l-8 8" stroke="#7890AC" stroke-width="3" fill="none"/>` + k6Yeti(155, 268, .8, '#FFFFFF', ' class="p1-bob"');
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! คูณทุกอย่างด้วย ${f}` }; },

  /* 783 แผนผังสวนสนุก */
  c6wZoo: (_i, _b, _m, r) => { const lv = r.lv || 0, PL = shuffle(['ม้าหมุน', 'ชิงช้าสวรรค์', 'บ้านผีสิง', 'รถไฟเหาะ', 'ร้านไอศกรีม', 'ห้องน้ำ', 'ประตูทางเข้า', 'ลานน้ำพุ']), DIR = [['เหนือ', 0, -1], ['ตะวันออกเฉียงเหนือ', 1, -1], ['ตะวันออก', 1, 0], ['ตะวันออกเฉียงใต้', 1, 1], ['ใต้', 0, 1], ['ตะวันตกเฉียงใต้', -1, 1], ['ตะวันตก', -1, 0], ['ตะวันตกเฉียงเหนือ', -1, -1]];
    const cells = DIR.map((d, i) => ({ nm: PL[i], dx: d[1], dy: d[2], dn: d[0] })), center = 'ศาลาเยติ', useD = lv === 0 ? DIR.filter(d => !d[1] || !d[2]) : DIR, Qs = shuffle(useD).slice(0, 2).map(d => cells.find(c => c.dx === d[1] && c.dy === d[2])), last = Qs[1], back = DIR.find(d => d[1] === -last.dx && d[2] === -last.dy)[0];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `แผนผังสวนสนุก: แตะสถานที่ที่อยู่ทางทิศ${Qs[st.k].dn}ของ${center}` : st.done ? `${center}อยู่ทางทิศ${back}ของ${last.nm}` : `${center}อยู่ทางทิศใดของ${last.nm}`,
      hint: st => !st.ready ? `ดูเข็มทิศ: เหนืออยู่ด้านบน ตะวันออกอยู่ด้านขวา` : `${last.nm}อยู่ทางทิศ${last.dn}ของ${center} — กลับทิศกัน`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), cx = 212, cy = 188, g = 108;
        s += `<rect x="${cx - g * 1.5}" y="${cy - g * 1.05}" width="${g * 3}" height="${g * 2.1}" rx="12" fill="#E3F2D9" stroke="#9CC98A" stroke-width="2"/>`;
        s += `<rect x="${cx - 44}" y="${cy - 26}" width="88" height="52" rx="10" fill="#FFF6D6" stroke="#E5A92E" stroke-width="2.5"/>` + ad1T(cx, cy + 6, center, { s: 14, c: '#7A5A08', th: 1 });
        cells.forEach((c, i) => { const x = cx + c.dx * g, y = cy + c.dy * g * .7, ok = Qs.slice(0, st.k).includes(c), lastOk = J && Qs[st.k - 1] === c; s += `<g${st.ready || ok ? '' : ` data-t="c${i}" class="ad1-tap"`}><rect class="${lastOk ? 'k5-pop' : ''}" x="${x - 50}" y="${y - 24}" width="100" height="48" rx="10" fill="${ok ? '#D9F2E7' : '#fff'}" stroke="${ok ? '#1E9C70' : '#9CB4CC'}" stroke-width="2"/>${ad1T(x, y + 5, c.nm, { s: c.nm.length > 9 ? 11.5 : 13, c: '#1C2D48', th: 1 })}</g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + `<g transform="translate(497 150)"><circle r="54" fill="#fff" stroke="#245A9C" stroke-width="3"/><path d="M0 -44 L8 0 L0 44 L-8 0Z" fill="#E5487A"/><path d="M0 44 L8 0 L-8 0Z" fill="#7890AC"/></g>` + ad1T(497, 92, 'น', { s: 15, c: '#E5487A', th: 1 }) + ad1T(497, 222, 'ต', { s: 15, c: '#245A9C', th: 1 }) + ad1T(436, 156, 'ตต', { s: 14, c: '#245A9C', th: 1 }) + ad1T(560, 156, 'ตอ', { s: 14, c: '#245A9C', th: 1 }) + k5Line(497, 262, 'น = เหนือ  ต = ใต้', 12, '#7890AC') + k5Line(497, 284, 'ตอ = ตะวันออก ตต = ตะวันตก', 11.5, '#7890AC');
        return s; },
      tap(id, st) { if (st.ready) return; const c = cells[+id.slice(1)], want = Qs[st.k]; if (c !== want) return { bad: `${c.nm}อยู่ทางทิศ${c.dn}ของ${center}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === 2) st.ready = true; },
      key: st => 'c' + cells.indexOf(Qs[st.k]), solve(st) { st.k = 2; st.ready = true; },
      steps: [{ ans: back, opts: shuffle([back, last.dn, ...shuffle(DIR.map(d => d[0]).filter(d => d !== back && d !== last.dn)).slice(0, 2)]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${last.nm}อยู่ทิศ${last.dn}ของ${center} จึง${center}อยู่ทิศ${back}ของ${last.nm}` }; },

  /* 784 แผนผังห้องตามมาตราส่วน */
  c6wShrink: (_i, _b, _m, r) => { const lv = r.lv || 0, k = [1, 2, 5][lv], W = rnd(3, 8) * k, H = rnd(2, 5) * k, w = W / k, h = H / k, sc = `1 : ${fmt(100 * k)}`;
    const C = shuffle([[w, h, 1], [W > 8 ? w + 1 : W, W > 8 ? h + 1 : H, 0], [h, w === h ? w + 1 : w, 0]].filter((v, i, X) => X.findIndex(z => z[0] === v[0] && z[1] === v[1]) === i).slice(0, 3)); while (C.length < 3) C.push([w + C.length, h, 0]);
    const S = [k6bO(W * H, [w * h, (W + H) * 2, W * H + k])];
    return { ready: false, init(st) { st.p = -1; },
      ask: st => !st.ready ? `ห้องจริง ${W} × ${H} ม. มาตราส่วน ${sc} (1 ซม. แทน ${k} ม.) — แตะแผนผังที่วาดถูกต้อง` : st.done ? `พื้นที่จริง ${W * H} ตารางเมตร` : `ห้องจริงมีพื้นที่กี่ตารางเมตร`,
      hint: st => !st.ready ? `${W} ÷ ${k} = ${w} ซม. · ${H} ÷ ${k} = ${h} ซม.` : `${W} × ${H}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 26, 540, 54, '#C9B4F2', '#FBF8FF') + k5Line(300, 60, `ห้องจริง ${W} ม. × ${H} ม. · มาตราส่วน ${sc} (1 ซม. แทน ${k} ม.)`, 15, '#2B2550'); const J = k5J(st), u = 16;
        C.forEach(([a, b, ok], q) => { const x0 = 40 + q * 180, on = st.p === q, good = st.ready && ok; s += `<g${st.ready ? '' : ` data-t="o${q}" class="ad1-tap"`}><rect x="${x0}" y="92" width="168" height="220" rx="12" fill="${good ? '#D9F2E7' : on ? '#FDEFF3' : '#fff'}" stroke="${good ? '#1E9C70' : on ? '#E5487A' : '#9CB4CC'}" stroke-width="2.5"/>`;
          for (let i = 0; i <= 9; i++) s += `<path d="M${x0 + 4 + i * u} 102 v${u * 9}" stroke="#E3EAF2" stroke-width="1"/><path d="M${x0 + 4} ${102 + i * u} h${u * 9}" stroke="#E3EAF2" stroke-width="1"/>`;
          const sa = Math.min(a, 9), sb = Math.min(b, 9); s += `<rect class="${good && J ? 'k5-pop' : ''}" x="${x0 + 4}" y="102" width="${sa * u}" height="${sb * u}" fill="#A8CAEB" fill-opacity=".8" stroke="#245A9C" stroke-width="2.5"/>` + ad1T(x0 + 84, 270, `${a} ซม. × ${b} ซม.`, { s: 14, c: '#1C2D48' }) + ad1T(x0 + 84, 296, `แผนผัง ${['ก', 'ข', 'ค'][q]}`, { s: 13, c: '#7890AC', th: 1 }) + '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const q = +id.slice(1); st.p = q; k5Mk(st); const [a, b, ok] = C[q]; if (!ok) return { bad: `${a} ซม. แทน ${a * k} ม. และ ${b} ซม. แทน ${b * k} ม. ไม่ใช่ ${W} × ${H} ม.` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'o' + C.findIndex(c => c[2]), solve(st) { st.p = C.findIndex(c => c[2]); st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${w} ซม. × ${h} ซม. บนแผนผัง = ${W} × ${H} ม. จริง` }; },

  /* 785 เส้นทางบนแผนที่ */
  c6wRoute: (_i, _b, _m, r) => { const lv = r.lv || 0, kk = [[1, 100000], [2, 200000], [5, 500000]][lv], segs = range(1, 3).map(() => rnd(1, lv ? 6 : 4) + (lv === 2 ? .5 * rnd(0, 1) : 0)), tot = k6zR(segs.reduce((x, y) => x + y, 0)), km = k6zR(tot * kk[0]), rt = lv === 2;
    const S = [k5eO(k6zT(tot), [k6zT(tot + 1), k6zT(segs[0] + segs[1]), k6zT(tot * 10)]), k5eO(k6zT(km), [k6zT(tot), k6zT(km * 10), k6zT(km + kk[0])])]; if (rt) S.push(k5eO(k6zT(km * 2), [k6zT(km), k6zT(km + 2), k6zT(km * 4)]));
    const P = [[70, 270], [210, 190], [330, 250], [500, 110]], NM = ['บ้าน', 'วัด', 'ตลาด', 'น้ำตก'];
    return { ready: true,
      ask: st => st.done ? `ระยะทางจริง ${k6zT(rt ? km * 2 : km)} กิโลเมตร` : st.step === 0 ? 'จากบ้านไปน้ำตก บนแผนที่ยาวรวมกี่เซนติเมตร' : st.step === 1 ? `มาตราส่วน 1 : ${fmt(kk[1])} (1 ซม. แทน ${kk[0]} กม.) ระยะทางจริงกี่กิโลเมตร` : 'ไปและกลับทางเดิม รวมกี่กิโลเมตร',
      hint: st => st.step === 0 ? segs.map(k6zT).join(' + ') : st.step === 1 ? `${k6zT(tot)} × ${kk[0]}` : `${k6zT(km)} × 2`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#F5FAF1'); const J = k5J(st);
        s += `<path d="M380 60 q60 40 30 90 q-20 40 40 70" stroke="#9CC9F2" stroke-width="14" fill="none" opacity=".7"/>`;
        for (let i = 0; i < 3; i++) { const [x1, y1] = P[i], [x2, y2] = P[i + 1]; s += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#C98A4B" stroke-width="6" stroke-dasharray="10 6"/>` + qzTag((x1 + x2) / 2, (y1 + y2) / 2 - 14, `${k6zT(segs[i])} ซม.`, { s: 13, w: 74, th: 1 }); }
        P.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="12" fill="${i === 3 ? '#3D7CC9' : '#E5487A'}" stroke="#fff" stroke-width="3"/>` + ad1T(x, y + 30, NM[i], { s: 14, c: '#1C2D48', th: 1 }); });
        s += `<rect x="404" y="252" width="150" height="56" rx="10" fill="#fff" stroke="#9CB4CC" stroke-width="2"/>` + ad1T(479, 274, `1 : ${fmt(kk[1])}`, { s: 14, c: '#245A9C' }) + ad1T(479, 296, `1 ซม. แทน ${kk[0]} กม.`, { s: 12, c: '#7890AC', th: 1 });
        if (st.step > 0 || st.done) s += `<g class="${J && st.step === 1 ? 'k5-in' : ''}">${ad1T(150, 68, `รวม ${k6zT(tot)} ซม.`, { s: 16, c: '#1E9C70', th: 1 })}</g>`; if (st.step > 1 || st.done) s += ad1T(150, 92, `= ${k6zT(km)} กม.`, { s: 16, c: '#1E9C70', th: 1 });
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${k6zT(tot)} ซม. × ${kk[0]} = ${k6zT(km)} กม.${rt ? ` ไปกลับ ${k6zT(km * 2)} กม.` : ''}` }; }
});
k6Wrap(K6W_KINDS);
k6xPair([[771, 'c6wBatt', 'แบตเตอรี่ร้อยละ'], [772, 'c6wSeed', 'ถาดเพาะเมล็ด'], [773, 'c6wSort', 'แยกโจทย์ร้อยละ'], [774, 'c6wFill', 'หิมะบังวิธีทำ'], [775, 'c6wShop', 'ร้านเยติ กำไร ขาดทุน'], [776, 'c6wForm', 'เลือกสูตรซื้อขาย'], [777, 'c6wFill2', 'หิมะบังวิธีทำซื้อขาย'], [778, 'c6wBar', 'แถบเงิน 3 ขั้น'],
  [779, 'c6wFill3', 'หิมะบังวิธีทำลดสองต่อ'], [780, 'c6wBead', 'ร้อยลูกปัดตามอัตราส่วน'], [781, 'c6wTable', 'ตารางอัตราส่วนผสมสี'], [782, 'c6wRecipe', 'สูตรขนมเยติ'], [783, 'c6wZoo', 'แผนผังสวนสนุก'], [784, 'c6wShrink', 'แผนผังห้องตามมาตราส่วน'], [785, 'c6wRoute', 'เส้นทางบนแผนที่']], LESSONS_P6C4);
