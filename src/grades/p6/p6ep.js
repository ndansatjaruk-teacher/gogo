/* =========================================================
   v422 แบบฝึกหัดเสริม ป.6 บทที่ 4 ร้อยละและอัตราส่วน (ด่าน 771–785) · Q.addPlay · คำนำหน้า k6p · ชนิดเกม c6p* · ใช้ตัวช่วย k6* / k5* / k5rAlign / k6Analyze
   771 c6pGrid   ทำส่วนเป็น 100 (แตะ × หรือ ÷) แล้วระบายตาราง 100 ช่อง → ร้อยละ
   772 c6pRule   บัญญัติไตรยางศ์: วางตัวเลขให้สิ่งเดียวกันตรงกัน (k5rAlign)
   773 c6pFind   นักสืบโจทย์ร้อยละ (k6Analyze)
   774 c6pShow   เรียงการ์ดวิธีทำร้อยละ
   775 c6pBase   แตะแถบที่เป็น 100% (ทุน / ราคาป้าย) → กำไร ขาดทุน ส่วนลด เป็นร้อยละ
   776 c6pAnaS   นักสืบโจทย์ซื้อขาย · 777 c6pShowS เรียงการ์ดวิธีทำซื้อขาย
   778 c6pTwice  ลดราคาสองต่อ: แตะชิ้นละ 10% ทีละขั้น (ลด 20% แล้วลด 10% ≠ ลด 30%)
   779 c6pShow3  เรียงการ์ดวิธีทำร้อยละ 3 ขั้นตอน
   780 c6pRatio  แตะกลุ่มตามลำดับที่ถาม → เขียนอัตราส่วน (ลำดับสำคัญ)
   781 c6pMix    ผสมน้ำหวานตามสูตร: เติมทีละชุด รสเท่าเดิม → อัตราส่วนที่เท่ากัน
   782 c6pShare  แบ่งเงินตามอัตราส่วน: เลือกจำนวนส่วนทั้งหมด → ส่วนละเท่าไร
   783 c6pMap    แผนที่หมู่บ้าน: เดินตามทิศ / บอกทิศ / ระยะจริงจากช่องตาราง
   784 c6pScale  วางไม้บรรทัดบนแผนที่ แตะขีดที่ถึงเมือง → ระยะจริงจากมาตราส่วน
   785 c6pPlan   แผนผังห้อง: แตะด้านเพื่อแปลงเป็นความยาวจริง → พื้นที่จริง
   ========================================================= */
const K6P_KINDS = ['c6pGrid', 'c6pRule', 'c6pFind', 'c6pShow', 'c6pBase', 'c6pAnaS', 'c6pShowS', 'c6pTwice', 'c6pShow3', 'c6pRatio', 'c6pMix', 'c6pShare', 'c6pMap', 'c6pScale', 'c6pPlan'];
k6Gen(K6P_KINDS);
const k6pFish = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 Q-4 -10 10 0 Q-4 10 -14 0Z M10 0 L18 -7 L18 7Z" fill="${c}" stroke="#2C4466" stroke-width="1.4"/><circle cx="-7" cy="-2" r="1.6" fill="#1C2D48"/></g>`;
const K6P_DIR = [['เหนือ', 0, -1], ['ตะวันออกเฉียงเหนือ', 1, -1], ['ตะวันออก', 1, 0], ['ตะวันออกเฉียงใต้', 1, 1], ['ใต้', 0, 1], ['ตะวันตกเฉียงใต้', -1, 1], ['ตะวันตก', -1, 0], ['ตะวันตกเฉียงเหนือ', -1, -1]];

Object.assign(AD1_GAMES, {
  /* 771 ตาราง 100 ช่อง */
  c6pGrid: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[20, 25, 50, 10, 5, 4], [200, 500, 400, 1000], [300, 400, 600, 800]][lv]), up = N < 100, k = up ? 100 / N : N / 100; let x = 1; for (let t = 0; t < 99; t++) { x = rnd(1, N - 1); if ((x * 100) % N === 0 && x * 100 / N >= 5) break; }
    const p = x * 100 / N, [thing, unit, what] = pick([['นักเรียน', 'คน', 'ชอบเล่นฟุตบอล'], ['ต้นไม้', 'ต้น', 'ออกดอกแล้ว'], ['ลูกโป่ง', 'ลูก', 'เป็นสีแดง'], ['ไข่', 'ฟอง', 'ฟักเป็นตัว']]);
    const C = shuffle([[up ? '×' : '÷', k], [up ? '÷' : '×', k], [up ? '×' : '÷', k === 2 ? 4 : 2], [up ? '×' : '÷', k + (k > 3 ? -2 : 1)]].filter((v, i, A) => A.findIndex(w => w[0] === v[0] && w[1] === v[1]) === i && v[1] > 1)).slice(0, 4);
    return { ready: false, init(st) { st.x = false; },
      ask: st => !st.x ? `${thing} ${fmt(N)} ${unit} ${what} ${x} ${unit} — ทำตัวส่วนให้เป็น 100 ด้วยวิธีใด` : st.done ? `คิดเป็น ${p}%` : `${thing}ที่${what}คิดเป็นร้อยละเท่าใด`,
      hint: st => !st.x ? `${fmt(N)} ${up ? '×' : '÷'} ${k} = 100 ทำทั้งตัวเศษและตัวส่วน` : `${p}/100 = ${p}%`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), cs = 20, gx = 112, gy = 84;
        for (let i = 0; i < 100; i++) { const on = st.x && i < p; s += `<rect class="${on && J ? 'k5-pop' : ''}" x="${gx + (i % 10) * cs}" y="${gy + Math.floor(i / 10) * cs}" width="${cs - 2}" height="${cs - 2}" rx="3" fill="${on ? '#5B9BE0' : '#EEF3F9'}" stroke="#C7D6E6"/>`; }
        s += k5Line(212, 302, st.x ? `${x}/${fmt(N)} = ${p}/100 = ${st.done ? p + '%' : '?'}` : `${x}/${N}`, 17, st.x ? '#1E9C70' : '#2B2550');
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 90, `${x}/${N}`, 22, '#5B3FB8') + k5Line(497, 132, 'ทำส่วนเป็น 100', 13.5, '#7890AC');
        if (!st.x) s += C.map(([o, v], q) => bvlBtn(`${o === '×' ? 'm' : 'd'}${v}`, 414 + (q % 2) * 84, 150 + Math.floor(q / 2) * 66, 78, 58, `${o} ${v}`, o === '×' ? '#3D7CC9' : '#E07B39', 18)).join('');
        else s += k5Line(497, 186, `${x} ${up ? '×' : '÷'} ${k} = ${p}`, 16, '#1E9C70') + k5Line(497, 222, `${fmt(N)} ${up ? '×' : '÷'} ${k} = 100`, 16, '#1E9C70');
        return s; },
      tap(id, st) { if (st.x) return; const o = id[0] === 'm' ? '×' : '÷', v = +id.slice(1), res = o === '×' ? N * v : N / v; if (res !== 100) return { bad: `${fmt(N)} ${o} ${v} = ${fmt(res)} ไม่ใช่ 100` }; st.x = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => (up ? 'm' : 'd') + k, solve(st) { st.x = true; st.ready = true; },
      steps: [k6O(p, [100 - p, x, p + 10, Math.round(N / x) === p ? p + 5 : Math.round(N / x)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${x}/${fmt(N)} = ${p}/100 = ${p}%` }; },

  /* 772 บัญญัติไตรยางศ์ */
  c6pRule: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const P = pick([40, 60, 80, 120, 160, 200, 250]), pc = pick([5, 10, 15, 20, 25, 30]), dsc = P * pc / 100; if (!Number.isInteger(dsc)) return AD1_GAMES.c6pRule(0, 0, 0, { lv: 1 }); return k5rAlign({ L: [`ของเล่นราคา ${P} บาท ลดราคา ${dsc} บาท`, `ร้านเปิดมา ${rnd(3, 12)} ปี ลดราคาไปกี่เปอร์เซ็นต์`], uX: 'ราคา (บาท)', uY: 'ลด (บาท)', x1: P, y1: dsc, x2: 100, ans: pc, dec: rnd(3, 12) + 20, e: `${dsc}/${P} × 100`, ew: [`${P}/${dsc} × 100`, `${dsc} × 100`, `${dsc}/100 × ${P}`], aw: [String(dsc), String(100 - pc), String(pc + 5)], why: `${dsc}/${P} × 100 = ${pc}` }); }
    if (lv === 1) { const N = pick([120, 160, 240, 320, 360, 480]), pc = pick([5, 15, 25, 35, 45]), v = N * pc / 100; if (!Number.isInteger(v)) return AD1_GAMES.c6pRule(0, 0, 0, { lv: 2 }); return k5rAlign({ L: [`โรงเรียนมีนักเรียน ${N} คน ใส่แว่นตา ${pc}%`, `มีครู ${rnd(10, 30)} คน นักเรียนที่ใส่แว่นตามีกี่คน`], uX: 'นักเรียน (คน)', uY: 'ใส่แว่น (คน)', x1: 100, y1: pc, x2: N, ans: v, dec: rnd(10, 30) + 100, e: `${pc}/100 × ${N}`, ew: [`100/${pc} × ${N}`, `${pc} × ${N}`, `${N}/${pc}`], aw: [String(N - v), String(pc), String(v + pc)], why: `${pc}/100 × ${N} = ${v}` }); }
    const pc = pick([20, 25, 40, 30, 60]), whole = pick([20, 40, 60, 80, 120]), part = whole * pc / 100; return k5rAlign({ L: [`ห้องเรียนมีนักเรียนหญิง ${part} คน คิดเป็น ${pc}% ของทั้งห้อง`, `ห้องเรียนนี้มีนักเรียนทั้งหมดกี่คน`], uX: 'ร้อยละ', uY: 'นักเรียน (คน)', x1: pc, y1: part, x2: 100, ans: whole, dec: 100 - pc + 1, e: `${part}/${pc} × 100`, ew: [`${pc}/${part} × 100`, `${part} × ${pc}`, `${part}/100 × ${pc}`], aw: [String(whole - part), String(part * 2), String(whole + pc)], why: `${part}/${pc} × 100 = ${whole}` }); },

  /* 773 นักสืบโจทย์ร้อยละ */
  c6pFind: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const T = pick([20, 25, 40, 50]), s = rnd(Math.ceil(T * .5), T - 1), p = s * 100 / T, m = rnd(30, 90); if (!Number.isInteger(p)) return AD1_GAMES.c6pFind(0, 0, 0, { lv: 0 }); return k6Analyze({ L: [`${nm}ทำข้อสอบ ${T} ข้อ ตอบถูก ${s} ข้อ`, `ใช้เวลา ${m} นาที ตอบถูกคิดเป็นกี่เปอร์เซ็นต์`], chips: [[`${T} ข้อ`, 1], [`ถูก ${s} ข้อ`, 1], [`${m} นาที`, 0]], e: `${s}/${T} × 100`, ew: [`${T}/${s} × 100`, `${s}/${m} × 100`, `${s} × 100`], ans: String(p), aw: [String(100 - p), String(s), String(p + 5)], unit: 'เปอร์เซ็นต์', q: 'ร้อยละ', why: 'ส่วนที่ถูก ÷ ทั้งหมด × 100' }); }
    if (lv === 1) { const N = pick([40, 50, 25, 20]), a = rnd(1, Math.floor(N / 4)), p = (N - a) * 100 / N, t = rnd(2, 6); if (!Number.isInteger(p)) return AD1_GAMES.c6pFind(0, 0, 0, { lv: 1 }); return k6Analyze({ L: [`ห้องเรียนมีนักเรียน ${N} คน วันนี้ขาดเรียน ${a} คน`, `มีครูประจำวิชา ${t} คน นักเรียนมาเรียนคิดเป็นกี่เปอร์เซ็นต์`], chips: [[`${N} คน`, 1], [`ขาด ${a} คน`, 1], [`ครู ${t} คน`, 0]], e: `(${N} − ${a})/${N} × 100`, ew: [`${a}/${N} × 100`, `${N}/${N - a} × 100`, `${N - a} × 100`], ans: String(p), aw: [String(100 - p), String(N - a), String(p - 5)], unit: 'เปอร์เซ็นต์', q: 'ร้อยละ', why: `มาเรียน ${N} − ${a} = ${N - a} คน แล้วเทียบกับ ${N}` }); }
    const P = pick([40, 50, 80, 120, 200, 250]), pc = pick([10, 20, 25, 30, 40]), Q2 = P + P * pc / 100, y = rnd(2, 5); if (!Number.isInteger(Q2)) return AD1_GAMES.c6pFind(0, 0, 0, { lv: 0 });
    return k6Analyze({ L: [`ข้าวแกงเดิมจานละ ${P} บาท ตอนนี้ขึ้นเป็นจานละ ${Q2} บาท`, `ร้านเปิดมา ${y} ปี ราคาขึ้นกี่เปอร์เซ็นต์ของราคาเดิม`], chips: [[`เดิม ${P} บาท`, 1], [`ใหม่ ${Q2} บาท`, 1], [`${y} ปี`, 0]], e: `(${Q2} − ${P})/${P} × 100`, ew: [`(${Q2} − ${P})/${Q2} × 100`, `${Q2}/${P} × 100`, `${Q2} − ${P}`], ans: String(pc), aw: [String(Q2 - P), String(Math.round((Q2 - P) * 100 / Q2)), String(100 + pc)], unit: 'เปอร์เซ็นต์', q: 'ร้อยละ', why: 'ราคาที่ขึ้น เทียบกับราคาเดิม (เดิม = 100%)' }); },

  /* 774 เรียงการ์ดวิธีทำ */
  c6pShow: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const N = pick([240, 360, 480, 600, 800]), p = pick([15, 25, 35, 45, 60]), v = N * p / 100; return k5fShow({ L: [`สวนผลไม้มีต้นไม้ ${N} ต้น เป็นต้นมะม่วง ${p}%`, 'มีต้นมะม่วงกี่ต้น'], cards: [`ต้นไม้ 100 ต้น เป็นมะม่วง ${p} ต้น`, `ต้นไม้ ${N} ต้น เป็นมะม่วง ${p}/100 × ${N}`, `= ${v} ต้น`, 'ตอบ ? ต้น'], ans: String(v), aw: [String(N - v), String(p), String(v + 10)], why: `${p}/100 × ${N} = ${v}` }); }
    if (lv === 1) { const pc = pick([20, 25, 40, 75]), W = pick([40, 80, 120, 200]), part = W * pc / 100; return k5fShow({ L: [`${nm}อ่านหนังสือไปแล้ว ${part} หน้า คิดเป็น ${pc}% ของทั้งเล่ม`, 'หนังสือเล่มนี้มีกี่หน้า'], cards: [`อ่าน ${pc} หน้า จากทั้งหมด 100 หน้า`, `อ่าน ${part} หน้า จากทั้งหมด ${part}/${pc} × 100`, `= ${W} หน้า`, 'ตอบ ? หน้า'], ans: String(W), aw: [String(W - part), String(part * pc), String(W + 20)], why: `${part}/${pc} × 100 = ${W}` }); }
    const a = pick([400, 500, 800]), pc = pick([10, 15, 20, 25]), inc = a * pc / 100; return k5fShow({ L: [`ปีที่แล้วโรงเรียนมีนักเรียน ${a} คน ปีนี้เพิ่มขึ้น ${pc}%`, 'ปีนี้มีนักเรียนกี่คน'], cards: [`เพิ่มขึ้น ${pc}/100 × ${a} = ${inc} คน`, `ปีนี้ ${a} + ${inc}`, `= ${a + inc} คน`, 'ตอบ ? คน'], ans: String(a + inc), aw: [String(inc), String(a + pc), String(a - inc)], why: `${a} + ${inc} = ${a + inc}` }); },

  /* 775 แถบ 100% ของการซื้อขาย */
  c6pBase: (_i, _b, _m, r) => { const lv = r.lv || 0, C = pick([200, 250, 400, 500, 800, 1000]), p = pick([10, 15, 20, 25, 30, 40]), d = C * p / 100;
    const S = lv === 0 ? C + d : C - d, names = lv === 2 ? ['ราคาป้าย', 'ราคาขายจริง'] : ['ราคาทุน', 'ราคาขาย'], word = ['กำไร', 'ขาดทุน', 'ส่วนลด'][lv], bars = shuffle([0, 1]);
    if (!Number.isInteger(d)) return AD1_GAMES.c6pBase(0, 0, 0, r);
    return { ready: false, init(st) { st.b = false; },
      ask: st => !st.b ? `${names[0]} ${fmt(C)} บาท ${names[1]} ${fmt(S)} บาท — แตะแถบที่คิดเป็น 100%` : st.done ? `${word} ${fmt(d)} บาท = ${p}%` : st.step === 0 ? `${word}กี่บาท` : `${word}คิดเป็นกี่เปอร์เซ็นต์`,
      hint: st => !st.b ? (lv === 2 ? 'ส่วนลดคิดเทียบกับราคาป้าย' : 'กำไรขาดทุนคิดเทียบกับราคาทุนเสมอ') : st.step === 0 ? `${fmt(Math.max(C, S))} − ${fmt(Math.min(C, S))}` : `${fmt(d)}/${fmt(C)} × 100`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), mx = Math.max(C, S), W = 400 * 1, u = W / mx;
        bars.forEach((k, row) => { const v = k ? S : C, y = 80 + row * 98, col = k ? '#F29A4A' : '#5B9BE0'; s += `<g${st.b ? '' : ` data-t="b${k}" class="ad1-tap"`}><rect x="120" y="${y}" width="${(v * u).toFixed(1)}" height="40" rx="8" fill="${col}" stroke="${st.b && k === 0 ? '#1E9C70' : '#2C4466'}" stroke-width="${st.b && k === 0 ? 4 : 2}"/></g>` + k5Line(110, y + 26, names[k], 14, '#2B2550', 'end') + ad1T(130 + v * u - 20, y + 27, fmt(v), { s: 15, c: '#fff', a: 'end' });
          if (st.b && k === 0) { for (let q = 1; q < 10; q++) s += `<path class="${J ? 'k5-growx' : ''}" d="M${(120 + C * u * q / 10).toFixed(1)} ${y + 40} v8" stroke="#1E9C70" stroke-width="2"/>`; s += ad1T(120 + C * u, y + 62, '100%', { s: 13, c: '#1E9C70' }) + ad1T(120, y + 62, '0%', { s: 12, c: '#1E9C70' }); } });
        if (st.b) { const lo = Math.min(C, S) * u, hi = mx * u, yB = 80 + bars.indexOf(lv === 0 ? 1 : 0) * 98; s += `<rect class="${J ? 'k5-pop' : ''}" x="${(120 + lo).toFixed(1)}" y="${yB - 6}" width="${(hi - lo).toFixed(1)}" height="52" rx="6" fill="#FFF0F4" fill-opacity=".5" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="6 4"/>` + qzTag(120 + (lo + hi) / 2, yB - 18, `${word} ${st.step > 0 || st.done ? fmt(d) : '?'}`, { s: 13, ...QZ_RED, w: 110, th: 1 }) + k5Line(300, 296, `${word} = ${st.step > 0 || st.done ? fmt(d) : '?'}/${fmt(C)} × 100${st.done ? ` = ${p}%` : ''}`, 16, '#C2185B'); }
        else s += ad1T(300, 296, 'แถบไหนเป็นฐาน 100%?', { s: 15, c: '#9DB6D2', th: 1 });
        return s; },
      tap(id, st) { if (st.b) return; if (id !== 'b0') return { bad: lv === 2 ? 'ส่วนลดคิดเป็นร้อยละของราคาป้าย ไม่ใช่ราคาที่ลดแล้ว' : `${word}คิดเป็นร้อยละของราคาทุน ไม่ใช่ราคาขาย` }; st.b = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'b0', solve(st) { st.b = true; st.ready = true; },
      steps: [k6O(fmt(d), [fmt(S), fmt(C), fmt(d + 10)]), k6O(p, [Math.round(d * 100 / S), 100 - p, p + 5, d])], dots: () => [], doneMsg: () => `ถูกต้อง! ${word} ${fmt(d)}/${fmt(C)} × 100 = ${p}%` }; },

  /* 776 นักสืบโจทย์ซื้อขาย */
  c6pAnaS: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(), C = pick([200, 400, 500, 800]), p = pick([10, 20, 25, 30]), d = C * p / 100, n = rnd(3, 12);
    if (lv === 0) return k6Analyze({ L: [`แม่ค้าซื้อพัดลมมา ${C} บาท ขายไป ${C + d} บาท`, `ขายได้วันละ ${n} เครื่อง แม่ค้าได้กำไรกี่เปอร์เซ็นต์`], chips: [[`ทุน ${C} บาท`, 1], [`ขาย ${C + d} บาท`, 1], [`วันละ ${n} เครื่อง`, 0]], e: `(${C + d} − ${C})/${C} × 100`, ew: [`(${C + d} − ${C})/${C + d} × 100`, `${C + d}/${C} × 100`, `${C + d} − ${C}`], ans: String(p), aw: [String(d), String(Math.round(d * 100 / (C + d))), String(100 + p)], unit: 'เปอร์เซ็นต์', q: 'กำไร', why: 'กำไร = ขาย − ทุน แล้วเทียบกับทุน' });
    if (lv === 1) return k6Analyze({ L: [`${nm}ซื้อจักรยานมา ${C} บาท ใช้ไป ${n} เดือน แล้วขายต่อ`, `ได้เงิน ${C - d} บาท ${nm}ขาดทุนกี่เปอร์เซ็นต์`], chips: [[`ทุน ${C} บาท`, 1], [`ขาย ${C - d} บาท`, 1], [`${n} เดือน`, 0]], e: `(${C} − ${C - d})/${C} × 100`, ew: [`(${C} − ${C - d})/${C - d} × 100`, `${C - d}/${C} × 100`, `${C} − ${C - d}`], ans: String(p), aw: [String(d), String(100 - p), String(p + 5)], unit: 'เปอร์เซ็นต์', q: 'ขาดทุน', why: 'ขาดทุน = ทุน − ขาย แล้วเทียบกับทุน' });
    return k6Analyze({ L: [`เสื้อติดป้ายราคา ${C} บาท ร้านลดราคาให้ ขายจริง ${C - d} บาท`, `มีเสื้อ ${n} สี ร้านลดราคาไปกี่เปอร์เซ็นต์`], chips: [[`ป้าย ${C} บาท`, 1], [`ขายจริง ${C - d} บาท`, 1], [`${n} สี`, 0]], e: `(${C} − ${C - d})/${C} × 100`, ew: [`(${C} − ${C - d})/${C - d} × 100`, `${C - d}/${C} × 100`, `${C} − ${C - d}`], ans: String(p), aw: [String(d), String(100 - p), String(Math.round(d * 100 / (C - d)))], unit: 'เปอร์เซ็นต์', q: 'ส่วนลด', why: 'ส่วนลดเทียบกับราคาป้าย' }); },

  /* 777 เรียงการ์ดซื้อขาย */
  c6pShowS: (_i, _b, _m, r) => { const lv = r.lv || 0, C = pick([200, 300, 400, 500, 600, 800]), p = pick([10, 15, 20, 25, 30]), d = C * p / 100;
    if (lv === 0) return k5fShow({ L: [`ร้านค้าซื้อกระเป๋ามาใบละ ${C} บาท ต้องการกำไร ${p}%`, 'ต้องขายกระเป๋าใบละกี่บาท'], cards: [`ทุน 100 บาท ขาย ${100 + p} บาท`, `ทุน ${C} บาท ขาย ${100 + p}/100 × ${C}`, `= ${C + d} บาท`, 'ตอบ ? บาท'], ans: String(C + d), aw: [String(d), String(C - d), String(C + p)], why: `${100 + p}/100 × ${C} = ${C + d}` });
    if (lv === 1) return k5fShow({ L: [`ซื้อโทรศัพท์มา ${fmt(C * 10)} บาท ขายต่อขาดทุน ${p}%`, 'ขายไปกี่บาท'], cards: [`ทุน 100 บาท ขาย ${100 - p} บาท`, `ทุน ${fmt(C * 10)} บาท ขาย ${100 - p}/100 × ${C * 10}`, `= ${fmt(C * 10 - d * 10)} บาท`, 'ตอบ ? บาท'], ans: fmt(C * 10 - d * 10), aw: [fmt(d * 10), fmt(C * 10 + d * 10), fmt(C * 10 - p)], why: `${100 - p}/100 × ${C * 10} = ${C * 10 - d * 10}` });
    const S = C + d; return k5fShow({ L: [`ขายรองเท้าไป ${S} บาท ได้กำไร ${p}%`, 'ทุนของรองเท้าคู่นี้กี่บาท'], cards: [`ขาย ${100 + p} บาท ทุน 100 บาท`, `ขาย ${S} บาท ทุน 100/${100 + p} × ${S}`, `= ${C} บาท`, 'ตอบ ? บาท'], ans: String(C), aw: [String(S - S * p / 100 === C ? C - 10 : Math.round(S - S * p / 100)), String(S + d), String(d)], why: `100/${100 + p} × ${S} = ${C}` }); },

  /* 778 ลดสองต่อ */
  c6pTwice: (_i, _b, _m, r) => { const lv = r.lv || 0, P = pick([500, 800, 1000, 1200, 1500, 2000]), d1 = pick([10, 20, 30]), d2 = pick([10, 20]), A1 = P * (100 - d1) / 100, A2 = A1 * (100 - d2) / 100, tot = (P - A2) * 100 / P, D = [d1, d2], AM = [P, A1, A2];
    return { ready: false, init(st) { st.s = 0; st.t = []; },
      ask: st => !st.ready ? `ราคา ${fmt(P)} บาท ลด ${d1}% แล้วลดอีก ${d2}% จากราคาใหม่ — ขั้นที่ ${st.s + 1}: แตะชิ้นละ 10% ให้ครบ ${D[st.s]}%` : st.done ? (lv === 2 ? `ลดรวม ${k5eT(tot)}%` : `จ่าย ${fmt(A2)} บาท`) : lv === 2 ? 'ลดรวมกี่เปอร์เซ็นต์ของราคาเดิม' : st.step === 0 ? 'ต้องจ่ายกี่บาท' : `ลด ${d1}% แล้วลด ${d2}% เท่ากับลด ${d1 + d2}% หรือไม่`,
      hint: st => !st.ready ? `แตะ ${D[st.s] / 10} ชิ้น` : lv === 2 ? `ลดไป ${fmt(P)} − ${fmt(A2)} = ${fmt(P - A2)} บาท เทียบกับ ${fmt(P)}` : st.step === 0 ? 'ดูแถบสุดท้าย' : `ลด ${d1 + d2}% จะเหลือ ${fmt(P * (100 - d1 - d2) / 100)} บาท`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), W = 400, X0 = 130;
        [0, 1].forEach(k => { if (k > st.s) return; const y = 66 + k * 92, w = W * AM[k] / P, done = k < st.s || st.ready; s += k5Line(X0 - 10, y + 24, `${fmt(AM[k])}`, 14, '#245A9C', 'end');
          for (let i = 0; i < 10; i++) { const on = done ? i < D[k] / 10 : k === st.s && st.t.includes(i); s += `<g${!done && k === st.s && !on ? ` data-t="p${i}" class="ad1-tap"` : ''}><rect class="${J && on && k === st.s && st.t[st.t.length - 1] === i ? 'k5-pop' : ''}" x="${(X0 + i * w / 10).toFixed(1)}" y="${y}" width="${(w / 10).toFixed(1)}" height="36" fill="${on ? '#F7A8C8' : '#8DC4EE'}" stroke="#2F6DB8" stroke-width="2"/>${ad1T((X0 + (i + .5) * w / 10).toFixed(1), y + 23, '10%', { s: 9.5, c: on ? '#B4407A' : '#245A9C' })}</g>`; }
          if (done) { const uw = w * D[k] / 100; s += ad1T((X0 + uw / 2).toFixed(1), y + 56, `ลด ${fmt(AM[k] - AM[k + 1])}`, { s: 12, c: '#C2185B', th: 1 }) + ad1T((X0 + uw + (w - uw) / 2).toFixed(1), y + 56, `เหลือ ${fmt(AM[k + 1])}`, { s: 12, c: '#1E9C70', th: 1 }); } });
        if (st.ready) s += `<rect x="${X0}" y="250" width="${(W * (100 - d1 - d2) / 100).toFixed(1)}" height="22" fill="#EEF3F9" stroke="#9DB6D2" stroke-dasharray="4 3"/>` + k5Line(X0 - 10, 266, `ลด ${d1 + d2}%`, 12, '#7890AC', 'end') + ad1T(X0 + W * (100 - d1 - d2) / 100 + 8, 266, `${fmt(P * (100 - d1 - d2) / 100)} (ไม่เท่ากัน!)`, { s: 12, c: '#7890AC', a: 'start', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.t.includes(i)) return; st.t.push(i); k5Mk(st); sfx.pop && sfx.pop(st.t.length + 3); if (st.t.length === D[st.s] / 10) { st.s++; st.t = []; if (st.s === 2) { st.s = 1; st.ready = true; } } },
      key: st => 'p' + range(0, 9).find(i => !st.t.includes(i)), solve(st) { st.s = 1; st.t = []; st.ready = true; },
      steps: lv === 2 ? [k5eO(k5eT(tot), [String(d1 + d2), k5eT(tot + 2), String(d1 * d2 / 10)])] : [k6O(fmt(A2), [fmt(P * (100 - d1 - d2) / 100), fmt(A1), fmt(P - A2)]), k6O('ไม่เท่ากัน', ['เท่ากัน', 'มากกว่าเสมอ', 'บอกไม่ได้'])], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(P)} → ${fmt(A1)} → ${fmt(A2)} บาท (ลดรวม ${k5eT(tot)}%)` }; },

  /* 779 เรียงการ์ด 3 ขั้นตอน */
  c6pShow3: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const n = rnd(2, 5), p = pick([150, 200, 250, 400]), d = pick([10, 20, 25]), tot = n * p, ds = tot * d / 100; return k5fShow({ L: [`${nm}ซื้อเสื้อ ${n} ตัว ตัวละ ${p} บาท ร้านลดราคาให้ ${d}%`, `${nm}ต้องจ่ายเงินกี่บาท`], cards: [`ราคารวม ${n} × ${p} = ${fmt(tot)} บาท`, `ส่วนลด ${d}/100 × ${tot} = ${fmt(ds)} บาท`, `จ่าย ${fmt(tot)} − ${fmt(ds)}`, 'ตอบ ? บาท'], ans: fmt(tot - ds), aw: [fmt(ds), fmt(tot - p * d / 100), fmt(tot)], why: `${fmt(tot)} − ${fmt(ds)} = ${fmt(tot - ds)}` }); }
    if (lv === 1) { const N = pick([400, 500, 800]), a = pick([25, 40, 50]), b = pick([20, 25, 50]), A = N * a / 100, R1 = N - A, B = R1 * b / 100; return k5fShow({ L: [`มีเงิน ${N} บาท ใช้ซื้ออาหาร ${a}% ของเงิน แล้วใช้ ${b}% ของเงินที่เหลือซื้อหนังสือ`, 'เหลือเงินกี่บาท'], cards: [`ซื้ออาหาร ${a}/100 × ${N} = ${A}`, `เหลือ ${N} − ${A} = ${R1}`, `ซื้อหนังสือ ${b}/100 × ${R1} = ${B}`, `เหลือ ${R1} − ${B}`, 'ตอบ ? บาท'], ans: String(R1 - B), aw: [String(N - A - N * b / 100), String(R1), String(A + B)], why: `${R1} − ${B} = ${R1 - B}` }); }
    const C = pick([300, 400, 500]), n = pick([10, 20]), sp = pick([40, 50, 60]), cost = C, rev = n * sp, pr = rev - cost, pc = pr * 100 / cost; if (!Number.isInteger(pc) || pr <= 0) return AD1_GAMES.c6pShow3(0, 0, 0, { lv: 0 });
    return k5fShow({ L: [`ซื้อขนม ${n} ห่อ รวม ${C} บาท ขายห่อละ ${sp} บาท จนหมด`, 'ได้กำไรกี่เปอร์เซ็นต์'], cards: [`ขายได้ ${n} × ${sp} = ${rev} บาท`, `กำไร ${rev} − ${C} = ${pr} บาท`, `กำไร ${pr}/${C} × 100`, 'ตอบ ? เปอร์เซ็นต์'], ans: String(pc), aw: [String(pr), String(Math.round(pr * 100 / rev)), String(pc + 10)], why: `${pr}/${C} × 100 = ${pc}` }); },

  /* 780 อัตราส่วนจากภาพ */
  c6pRatio: (_i, _b, _m, r) => { const lv = r.lv || 0, a = rnd(2, 7), b = rnd(2, 7) + (a === 0 ? 1 : 0), B2 = b === a ? b + 1 : b, [nA, nB, cA, cB] = pick([['ปลาสีแดง', 'ปลาสีเหลือง', '#F06A5B', '#F6C85F'], ['ปลาสีฟ้า', 'ปลาสีเขียว', '#5B9BE0', '#4FBF8A'], ['ปลาสีส้ม', 'ปลาสีม่วง', '#F29A4A', '#A57BE0']]);
    const SEQ = [['gA', 'gB'], ['gB', 'gA'], ['gA', 'gT']][lv], LAB = { gA: nA, gB: nB, gT: 'ปลาทั้งหมด' }, VAL = { gA: a, gB: B2, gT: a + B2 }, ans = `${VAL[SEQ[0]]} : ${VAL[SEQ[1]]}`;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `อัตราส่วน ${LAB[SEQ[0]]} ต่อ ${LAB[SEQ[1]]} — แตะกลุ่มตามลำดับ (${st.k}/2)` : st.done ? `${LAB[SEQ[0]]} : ${LAB[SEQ[1]]} = ${ans}` : 'เขียนอัตราส่วนได้อย่างไร',
      hint: st => !st.ready ? `สิ่งที่ถามก่อนเขียนก่อน: ${LAB[SEQ[st.k]]}` : 'ลำดับในอัตราส่วนต้องตรงกับที่ถาม',
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), on = id => st.k > SEQ.indexOf(id) && SEQ.includes(id);
        s += `<g${!st.ready && lv === 2 ? ' data-t="gT" class="ad1-tap"' : ''}><rect x="40" y="72" width="344" height="226" rx="16" fill="#DDEFFB" stroke="${on('gT') ? '#1E9C70' : '#7FB3E0'}" stroke-width="${on('gT') ? 4 : 2}"/></g>` + ad1T(212, 92, 'ตู้ปลา', { s: 13, c: '#2F6DB8', th: 1 });
        [['gA', a, cA, 56], ['gB', B2, cB, 222]].forEach(([id, n, c, x]) => { s += `<g${st.ready ? '' : ` data-t="${id}" class="ad1-tap"`}><rect class="${J && on(id) && SEQ[st.k - 1] === id ? 'k5-pop' : ''}" x="${x}" y="104" width="150" height="180" rx="14" fill="#fff" fill-opacity=".6" stroke="${on(id) ? '#1E9C70' : '#9DB6D2'}" stroke-width="${on(id) ? 4 : 2}" stroke-dasharray="${on(id) ? '' : '6 4'}"/>`; for (let i = 0; i < n; i++) s += k6pFish(x + 40 + (i % 2) * 64, 132 + Math.floor(i / 2) * 38, c, 1.3); s += ad1T(x + 75, 280, `${n} ตัว`, { s: 13, c: '#245A9C', th: 1 }) + '</g>'; });
        s += k6Panel(['อัตราส่วน', `${LAB[SEQ[0]]}`, 'ต่อ', `${LAB[SEQ[1]]}`, ''], { s: [15, 13, 12, 13], c: [0, '#245A9C', '#7890AC', '#245A9C'] }) + `<g class="${J ? 'k5-in' : ''}">${ad1T(497, 260, `${st.k > 0 ? VAL[SEQ[0]] : '□'} : ${st.k > 1 ? VAL[SEQ[1]] : '□'}`, { s: 28, c: '#C2185B' })}</g>`;
        return s; },
      tap(id, st) { if (st.ready) return; if (id !== SEQ[st.k]) return { bad: `ต้องแตะ ${LAB[SEQ[st.k]]} ${st.k ? 'เป็นลำดับที่สอง' : 'ก่อน'} — ลำดับต้องตรงกับที่ถาม` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === 2) st.ready = true; },
      key: st => SEQ[st.k], solve(st) { st.k = 2; st.ready = true; },
      steps: [k6O(ans, [`${VAL[SEQ[1]]} : ${VAL[SEQ[0]]}`, `${a} : ${a + B2}` === ans ? `${B2} : ${a + B2}` : `${a} : ${a + B2}`, `${B2} : ${a + B2}` === ans ? `${a + B2} : ${a}` : `${B2} : ${a + B2}`, `${a + B2} : ${VAL[SEQ[0]]}`])], dots: () => [], doneMsg: () => `ถูกต้อง! ${LAB[SEQ[0]]} : ${LAB[SEQ[1]]} = ${ans}` }; },

  /* 781 ผสมน้ำหวาน */
  c6pMix: (_i, _b, _m, r) => { const lv = r.lv || 0; let a = 1, b = 3; for (let t = 0; t < 99; t++) { a = rnd(1, 3); b = rnd(2, 5); if (a !== b && k5G(a, b) === 1) break; } const k = rnd(2, 4), tgtS = a * k, tgtW = b * k, byW = lv === 2;
    return { ready: false, init(st) { st.n = 0; },
      ask: st => !st.ready ? `สูตรน้ำหวาน : น้ำเปล่า = ${a} : ${b} ทำให้ได้${byW ? `น้ำเปล่า ${tgtW}` : `น้ำหวาน ${tgtS}`} ถ้วย รสเท่าเดิม — เติมทีละชุด` : st.done ? `${tgtS} : ${tgtW}` : st.step === 0 ? (byW ? 'ต้องใช้น้ำหวานกี่ถ้วย' : 'ต้องใช้น้ำเปล่ากี่ถ้วย') : 'อัตราส่วนใดเท่ากับ ' + `${a} : ${b}`,
      hint: st => !st.ready ? `1 ชุด = น้ำหวาน ${a} น้ำเปล่า ${b}` : st.step === 0 ? `${k} ชุด × ${byW ? a : b}` : `คูณทั้งสองจำนวนด้วย ${k}`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), cup = (x, y, c, cls) => `<g class="${cls}"><path d="M${x - 11} ${y - 14} L${x - 8} ${y + 12} H${x + 8} L${x + 11} ${y - 14}Z" fill="${c}" stroke="#2C4466" stroke-width="1.6"/></g>`;
        s += ad1T(64, 98, 'น้ำหวาน', { s: 13, c: '#C2185B', a: 'start', th: 1 }) + ad1T(64, 196, 'น้ำเปล่า', { s: 13, c: '#2F6DB8', a: 'start', th: 1 });
        for (let i = 0; i < st.n * a; i++) s += cup(74 + (i % 12) * 26, 128 + Math.floor(i / 12) * 34, '#F48FB1', J && i >= (st.n - 1) * a ? 'k5-in' : '');
        for (let i = 0; i < st.n * b; i++) s += cup(74 + (i % 12) * 26, 226 + Math.floor(i / 12) * 34, '#9FD3F2', J && i >= (st.n - 1) * b ? 'k5-in' : '');
        s += ad1T(212, 300, `${st.n} ชุด → ${st.n * a} : ${st.n * b}`, { s: 15, c: '#245A9C', th: 1 });
        s += k6Panel(['สูตร (1 ชุด)', `${a} : ${b}`, `เป้าหมาย: ${byW ? `น้ำเปล่า ${tgtW}` : `น้ำหวาน ${tgtS}`}`], { s: [15, 22, 13], c: [0, '#C2185B', '#7890AC'] });
        if (!st.ready) s += bvlBtn('set', 414, 186, 166, 52, `+ 1 ชุด (${a} : ${b})`, '#3D7CC9', 15) + bvlBtn('one', 414, 248, 166, 52, '+ น้ำหวาน 1 ถ้วย', '#E5487A', 14);
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'one') return { bad: 'เติมน้ำหวานอย่างเดียว รสจะหวานขึ้น ต้องเติมทั้งชุดตามสูตร' }; st.n++; k5Mk(st); sfx.pop && sfx.pop(st.n + 4); if (st.n === k) st.ready = true; },
      key: () => 'set', solve(st) { st.n = k; st.ready = true; },
      steps: [k6O(byW ? tgtS : tgtW, byW ? [tgtW - b + a, tgtS + 1, tgtW] : [tgtS + b - a, tgtW + 1, tgtS]), k6O(`${tgtS} : ${tgtW}`, [`${tgtS} : ${b + k}`, `${a + k} : ${b + k}`, `${tgtW} : ${tgtS}`])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} : ${b} = ${tgtS} : ${tgtW}` }; },

  /* 782 แบ่งตามอัตราส่วน */
  c6pShare: (_i, _b, _m, r) => { const lv = r.lv || 0; let a = 2, b = 3; for (let t = 0; t < 99; t++) { a = rnd(1, 5); b = rnd(2, 7); if (a !== b && k5G(a, b) === 1) break; } const u = pick([20, 25, 30, 40, 50, 60, 100]), T = (a + b) * u, nm1 = k5Nm(), nm2 = pick(['ต้นข้าว', 'น้ำฝน', 'ใบบัว', 'ภูเขา'].filter(x => x !== nm1));
    const C = shuffle([a + b, a * b === a + b ? a + b + 2 : a * b, Math.max(a, b), a + b + 1].filter((v, i, A) => A.indexOf(v) === i));
    const Q = [[`${nm1}ได้เงินกี่บาท`, a * u, [b * u, u, T - u]], [`${nm2}ได้มากกว่า${nm1}กี่บาท`, Math.abs(b - a) * u, [b * u, a * u, u]], [`${nm2}ได้เงินกี่บาท`, b * u, [a * u, T - u, u * (b + 1)]]][lv];
    return { ready: false, init(st) { st.p = 0; },
      ask: st => !st.p ? `แบ่งเงิน ${fmt(T)} บาท ให้${nm1} : ${nm2} = ${a} : ${b} — แถบต้องแบ่งเป็นกี่ส่วนเท่ากัน` : st.done ? `${Q[0].replace(/กี่บาท$/, '')} ${fmt(Q[1])} บาท` : Q[0],
      hint: st => !st.p ? `${a} + ${b}` : `ส่วนละ ${fmt(T)} ÷ ${a + b} = ${u} บาท`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), n = st.p || 1, W = 460, X0 = 80;
        s += k5Line(300, 66, `เงิน ${fmt(T)} บาท`, 18, '#245A9C') + `<path d="M${X0} 92 q0 -8 8 -8 H${X0 + W / 2 - 6} l6 -7 l6 7 H${X0 + W - 8} q8 0 8 8" fill="none" stroke="#E5487A" stroke-width="2.5"/>`;
        for (let i = 0; i < n; i++) s += `<rect class="${J && st.p ? 'k5-pop' : ''}" x="${(X0 + i * W / n).toFixed(1)}" y="100" width="${(W / n).toFixed(1)}" height="46" fill="${!st.p ? '#EEF3F9' : i < a ? '#5B9BE0' : '#F29A4A'}" stroke="#2C4466" stroke-width="2"/>` + (st.p ? ad1T((X0 + (i + .5) * W / n).toFixed(1), 129, st.step > 0 || st.done || true ? u : '?', { s: 14, c: '#fff' }) : '');
        if (st.p) s += `<path d="M${X0} 154 q0 8 8 8 H${X0 + a * W / n - 8} q8 0 8 -8" fill="none" stroke="#3D7CC9" stroke-width="2.5"/>` + k5Line(X0 + a * W / n / 2, 184, `${nm1} ${a} ส่วน`, 14, '#245A9C') + `<path d="M${X0 + a * W / n} 154 q0 8 8 8 H${X0 + W - 8} q8 0 8 -8" fill="none" stroke="#E07B39" stroke-width="2.5"/>` + k5Line(X0 + a * W / n + b * W / n / 2, 184, `${nm2} ${b} ส่วน`, 14, '#B85A1E') + k5Line(300, 222, `ส่วนละ ${fmt(T)} ÷ ${a + b} = ${u} บาท`, 16, '#1E9C70');
        if (!st.p) s += C.map((v, q) => bvlBtn('n' + v, 90 + q * 110, 210, 96, 56, `${v} ส่วน`, '#3D7CC9', 17)).join('');
        return s; },
      tap(id, st) { if (st.p) return; const v = +id.slice(1); if (v !== a + b) return { bad: `อัตราส่วน ${a} : ${b} รวมทั้งหมด ${a} + ${b} = ${a + b} ส่วน` }; st.p = v; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'n' + (a + b), solve(st) { st.p = a + b; st.ready = true; },
      steps: [k6O(fmt(Q[1]), Q[2].map(fmt))], dots: () => [], doneMsg: () => `ถูกต้อง! ส่วนละ ${u} บาท → ${fmt(Q[1])} บาท` }; },

  /* 783 แผนที่หมู่บ้าน */
  c6pMap: (_i, _b, _m, r) => { const lv = r.lv || 0, cs = 34, ox = 58, oy = 82, NC = 9, NR = 6, P = (c, rr) => [ox + c * cs, oy + rr * cs];
    const NAMES = [['บ้าน', '#E07B39'], ['โรงเรียน', '#3D7CC9'], ['วัด', '#D9A21E'], ['ตลาด', '#4FBF8A'], ['สวน', '#2E9A5E'], ['โรงพยาบาล', '#E5487A']];
    let pl = []; for (let t = 0; t < 500; t++) { pl = []; const used = new Set(); NAMES.forEach(([n, c]) => { let q; do { q = [rnd(0, NC), rnd(0, NR)]; } while (used.has(q.join()) || [...used].some(u => { const [x, y] = u.split(',').map(Number); return Math.abs(x - q[0]) + Math.abs(y - q[1]) < 2; })); used.add(q.join()); pl.push({ n, c, p: q }); }); if (pl.length === 6) break; }
    const home = pl[0]; let tgt = pl[1], dx = 0, dy = 0; for (let t = 0; t < 200; t++) { tgt = pick(pl.slice(1)); dx = tgt.p[0] - home.p[0]; dy = tgt.p[1] - home.p[1]; if (dx && dy || lv === 1) break; }
    const dirI = K6P_DIR.findIndex(([, x, y]) => x === Math.sign(dx) && y === Math.sign(dy)), dist = Math.abs(dx) + Math.abs(dy), sc = 50;
    const route = `จากบ้าน ไปทางทิศ${dy < 0 ? 'เหนือ' : 'ใต้'} ${Math.abs(dy)} ช่อง แล้วไปทางทิศ${dx > 0 ? 'ตะวันออก' : 'ตะวันตก'} ${Math.abs(dx)} ช่อง`;
    return { ready: false, init(st) { st.p = -1; },
      ask: st => !st.ready ? (lv === 1 ? `${tgt.n}อยู่ทางทิศใดของบ้าน — แตะทิศบนเข็มทิศ` : `${route} ถึงที่ใด — แตะสถานที่`) : st.done ? (lv === 2 ? `เดิน ${fmt(dist * sc)} เมตร` : `${tgt.n} · เดิน ${dist} ช่อง`) : lv === 2 ? `แผนที่ 1 ช่อง = ${sc} เมตร เดินจริงกี่เมตร` : 'เดินตามเส้นตารางรวมกี่ช่อง',
      hint: st => !st.ready ? (lv === 1 ? 'ดูทิศเหนือด้านบนของแผนที่' : 'นับช่องจากบ้านทีละทิศ') : lv === 2 ? `${dist} × ${sc}` : `${Math.abs(dx)} + ${Math.abs(dy)}`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st);
        for (let c = 0; c <= NC; c++) s += `<path d="M${ox + c * cs} ${oy} V${oy + NR * cs}" stroke="#D6E4F2" stroke-width="1.5"/>`; for (let rr = 0; rr <= NR; rr++) s += `<path d="M${ox} ${oy + rr * cs} H${ox + NC * cs}" stroke="#D6E4F2" stroke-width="1.5"/>`;
        if (st.ready && lv !== 1) { const [hx, hy] = P(...home.p), [tx, ty] = P(...tgt.p); s += `<path class="${J ? 'k5-growx' : ''}" d="M${hx} ${hy} V${ty} H${tx}" fill="none" stroke="#E5487A" stroke-width="4" stroke-dasharray="8 5"/>`; }
        pl.forEach((q, i) => { const [x, y] = P(...q.p), tap = lv !== 1 && i > 0 && !st.ready; s += `<g${tap ? ` data-t="l${i}" class="ad1-tap"` : ''}><circle cx="${x}" cy="${y}" r="16" fill="transparent"/><path d="M${x - 10} ${y + 8} V${y - 2} L${x} ${y - 11} L${x + 10} ${y - 2} V${y + 8}Z" fill="${q.c}" stroke="#2C4466" stroke-width="1.6"/>${ad1T(x, y + 24, q.n, { s: 11, c: '#1C2D48', th: 1 })}</g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 86, lv === 2 ? `1 ช่อง = ${sc} ม.` : 'เข็มทิศ', 13.5, '#5B3FB8');
        const cx = 497, cy = 196; s += `<circle cx="${cx}" cy="${cy}" r="56" fill="#fff" stroke="#9DB6D2" stroke-width="2"/><path d="M${cx} ${cy - 50} L${cx + 8} ${cy} L${cx} ${cy + 50} L${cx - 8} ${cy}Z" fill="#E5487A" opacity=".8"/><path d="M${cx - 50} ${cy} L${cx} ${cy - 8} L${cx + 50} ${cy} L${cx} ${cy + 8}Z" fill="#3D7CC9" opacity=".6"/>`;
        K6P_DIR.forEach(([n, x, y], i) => { const d = Math.hypot(x, y), px = cx + x / d * 74, py = cy + y / d * 74, lab = { 'เหนือ': 'N', 'ใต้': 'S', 'ตะวันออก': 'E', 'ตะวันตก': 'W' }[n] || ''; const show = lv === 1 && !st.ready; s += `<g${show ? ` data-t="d${i}" class="ad1-tap"` : ''}><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${lab ? 13 : 9}" fill="${st.ready && lv === 1 && i === dirI ? '#1E9C70' : show ? '#3D7CC9' : '#EEF3F9'}"/>${ad1T(px.toFixed(1), (py + 5).toFixed(1), lab || '', { s: 13, c: show || (st.ready && i === dirI) ? '#fff' : '#7890AC' })}</g>`; });
        if (lv === 1 && st.ready) s += k5Line(497, 300, `ทิศ${K6P_DIR[dirI][0]}`, 12.5, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; if (lv === 1) { const i = +id.slice(1); if (i !== dirI) return { bad: `ทิศ${K6P_DIR[i][0]} ยังไม่ใช่ — ${tgt.n}อยู่${dy < 0 ? 'สูงกว่า' : dy > 0 ? 'ต่ำกว่า' : 'ระดับเดียวกับ'}บ้าน และ${dx > 0 ? 'ทางขวา' : dx < 0 ? 'ทางซ้าย' : 'แนวเดียวกัน'}` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); return; } const i = +id.slice(1); if (pl[i] !== tgt) return { bad: `${pl[i].n}ไม่ใช่ — ลองนับช่องตามทิศอีกครั้ง` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => lv === 1 ? 'd' + dirI : 'l' + pl.indexOf(tgt), solve(st) { st.ready = true; },
      steps: [lv === 2 ? k6O(fmt(dist * sc), [fmt(dist * 10), fmt((dist + 1) * sc), fmt(Math.abs(dx) * Math.abs(dy || 1) * sc)]) : k6O(dist, [dist + 1, Math.max(1, dist - 1), Math.abs(dx) * Math.abs(dy) || dist + 2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${tgt.n} · ${dist} ช่อง${lv === 2 ? ` = ${fmt(dist * sc)} เมตร` : ''}` }; },

  /* 784 ไม้บรรทัดบนแผนที่ */
  c6pScale: (_i, _b, _m, r) => { const lv = r.lv || 0, d = rnd(2, 8), [scT, per, unit, real] = [[`1 ซม. : ${pick([5, 10, 20])} กม.`, 0, 'กม.', 0], ['1 : 100,000', 1, 'กม.', 0], ['1 : 50,000', .5, 'กม.', 0]][lv];
    const k = lv === 0 ? +scT.match(/: (\d+)/)[1] : per, R = k5eT(d * k), towns = shuffle([['บ้านดอย', 'บ้านน้ำใส'], ['บ้านหิมะ', 'บ้านภูผา'], ['เมืองเหนือ', 'เมืองใต้']])[0], X = i => 76 + i * 40;
    return { ready: false, init(st) { st.t = 0; },
      ask: st => !st.t ? `วางไม้บรรทัดจาก${towns[0]} แตะขีดที่ถึง${towns[1]}` : st.done ? `ระยะจริง ${R} กม.` : `มาตราส่วน ${scT} ระยะทางจริงกี่กิโลเมตร`,
      hint: st => !st.t ? 'ดูขีดที่ตรงกับจุดของเมือง' : lv === 0 ? `${d} × ${k}` : lv === 1 ? `1 ซม. แทน 100,000 ซม. = 1 กม. → ${d} × 1` : `1 ซม. แทน 50,000 ซม. = 0.5 กม. → ${d} × 0.5`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st);
        s += `<path d="M60 180 Q200 60 360 120 T560 90 V190 Q400 230 260 210 T60 220Z" fill="#E6F2E0" opacity=".8"/><path d="M${X(0)} 136 C${X(d / 3)} 100 ${X(d * 2 / 3)} 170 ${X(d)} 136" fill="none" stroke="#C99A5A" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round"/>`;
        [[0, towns[0]], [d, towns[1]]].forEach(([i, n]) => { s += `<circle cx="${X(i)}" cy="136" r="9" fill="#E5487A" stroke="#fff" stroke-width="3"/>` + ad1T(X(i), 116, n, { s: 13, c: '#C2185B', th: 1 }); });
        s += `<rect x="${X(0) - 16}" y="150" width="${40 * 10 + 32}" height="58" rx="6" fill="#FFE9A8" stroke="#C99A2E" stroke-width="2"/>`;
        for (let i = 0; i <= 10; i++) s += `<g${!st.t && i > 0 ? ` data-t="t${i}" class="ad1-tap"` : ''}><rect x="${X(i) - 14}" y="150" width="28" height="58" fill="transparent"/><path d="M${X(i)} 150 V${i % 5 ? 168 : 176}" stroke="#7A5A08" stroke-width="2"/>${ad1T(X(i), 196, i, { s: 13, c: '#7A5A08' })}</g>`; for (let i = 0; i < 10; i++) s += `<path d="M${X(i) + 20} 150 V160" stroke="#7A5A08" stroke-width="1"/>`;
        if (st.t) s += `<path class="${J ? 'k5-pop' : ''}" d="M${X(st.t)} 136 V214" stroke="#1E9C70" stroke-width="3"/>` + qzTag(X(st.t), 234, `${st.t} ซม.`, { s: 13, ...QZ_GRN, w: 60, th: 1 });
        s += qzTag(300, 276, `มาตราส่วน ${scT}`, { s: 15, f: '#EAF3FC', st: '#3D7CC9', c: '#245A9C', w: 230, th: 1 }) + ad1T(560, 300, 'ซม.', { s: 11, c: '#7A5A08', a: 'end', th: 1 });
        return s; },
      tap(id, st) { if (st.t) return; const i = +id.slice(1); if (i !== d) return { bad: `ขีด ${i} ซม. ${i < d ? 'ยังไม่ถึง' : 'เลย'}${towns[1]}` }; st.t = i; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 't' + d, solve(st) { st.t = d; st.ready = true; },
      steps: [k5eO(R, [k5eT(d * k * 10), k5eT(d + k), lv === 2 ? String(d) : k5eT(d * k / 10)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${d} ซม. บนแผนที่ = ${R} กม.` }; },

  /* 785 แผนผังห้อง */
  c6pPlan: (_i, _b, _m, r) => { const lv = r.lv || 0, [scT, m] = [['1 : 100', 1], ['1 : 200', 2], ['1 : 50', .5]][lv], a = rnd(4, 8), b = rnd(3, 5), A = a * m, B = b * m, nm = pick(['ห้องนอน', 'ห้องเรียน', 'ห้องครัว', 'ห้องสมุด']);
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `แผนผัง${nm} มาตราส่วน ${scT} — แตะด้านกว้างและด้านยาวเพื่อหาความยาวจริง (${st.u.length}/2)` : st.done ? `พื้นที่จริง ${k5eT(A * B)} ตร.ม.` : `${nm}มีพื้นที่จริงกี่ตารางเมตร`,
      hint: st => !st.ready ? `${scT}: บนแผนผัง 1 ซม. = ของจริง ${k5eT(m * 100)} ซม. = ${k5eT(m)} ม.` : `${k5eT(A)} × ${k5eT(B)}`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), u = Math.min(36, 280 / a, 180 / b), x0 = 212 - a * u / 2, y0 = 186 - b * u / 2;
        for (let i = 0; i <= a; i++) s += `<path d="M${x0 + i * u} ${y0} V${y0 + b * u}" stroke="#E3EDF7"/>`; for (let j = 0; j <= b; j++) s += `<path d="M${x0} ${y0 + j * u} H${x0 + a * u}" stroke="#E3EDF7"/>`;
        s += `<rect x="${x0}" y="${y0}" width="${a * u}" height="${b * u}" fill="#FFF8EC" fill-opacity=".6" stroke="#5A3E1E" stroke-width="5"/><rect x="${x0 + a * u * .4}" y="${y0 + b * u - 3}" width="${u}" height="6" fill="#fff"/>` + ad1T(212, 190, nm, { s: 14, c: '#8A5A1E', th: 1 });
        [['L', x0 + a * u / 2, y0 + b * u + 22, `${a} ซม.`, `${k5eT(A)} ม.`, [x0, y0 + b * u, x0 + a * u, y0 + b * u]], ['W', x0 + a * u + 34, y0 + b * u / 2, `${b} ซม.`, `${k5eT(B)} ม.`, [x0 + a * u, y0, x0 + a * u, y0 + b * u]]].forEach(([id, x, y, t1, t2, ln]) => { const on = st.u.includes(id); s += `<g${on || st.ready ? '' : ` data-t="${id}" class="ad1-tap"`}><path d="M${ln[0]} ${ln[1]} L${ln[2]} ${ln[3]}" stroke="transparent" stroke-width="26"/><path d="M${ln[0]} ${ln[1]} L${ln[2]} ${ln[3]}" stroke="${on ? '#1E9C70' : '#E5487A'}" stroke-width="5"/>${on ? `<g class="${J && st.u[st.u.length - 1] === id ? 'k5-pop' : ''}">${qzTag(x, y, t2, { s: 13, ...QZ_GRN, w: 70, th: 1 })}</g>` : qzTag(x, y, t1, { s: 13, ...QZ_RED, w: 66, th: 1 })}</g>`; });
        s += k6Panel(['แผนผัง', `มาตราส่วน ${scT}`, `1 ซม. → ${k5eT(m)} ม.`, ...st.u.map(id => id === 'L' ? `ยาว ${a} × ${k5eT(m)} = ${k5eT(A)} ม.` : `กว้าง ${b} × ${k5eT(m)} = ${k5eT(B)} ม.`)], { s: [15, 14, 14, 12.5, 12.5], c: [0, '#245A9C', '#7890AC', '#1E9C70', '#1E9C70'] });
        return s; },
      tap(id, st) { if (st.ready || st.u.includes(id)) return; st.u.push(id); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 4); if (st.u.length === 2) st.ready = true; },
      key: st => ['L', 'W'].find(k => !st.u.includes(k)), solve(st) { st.u = ['L', 'W']; st.ready = true; },
      steps: [k5eO(k5eT(A * B), [String(a * b), k5eT(2 * (A + B)), k5eT(A * B * 2)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${k5eT(A)} × ${k5eT(B)} = ${k5eT(A * B)} ตร.ม.` }; }
});
k6Wrap(K6P_KINDS);

/* ด่าน 771–785 */
k6Attach([[771, 'c6pGrid', 'ตาราง 100 ช่อง'], [772, 'c6pRule', 'ไตรยางศ์ร้อยละ'], [773, 'c6pFind', 'นักสืบโจทย์ร้อยละ'], [774, 'c6pShow', 'เรียงวิธีทำร้อยละ'], [775, 'c6pBase', 'แถบไหนคือ 100%'], [776, 'c6pAnaS', 'นักสืบซื้อขาย'], [777, 'c6pShowS', 'เรียงวิธีทำซื้อขาย'], [778, 'c6pTwice', 'ลดราคาสองต่อ'],
  [779, 'c6pShow3', 'เรียงวิธีทำ 3 ขั้น'], [780, 'c6pRatio', 'อัตราส่วนตู้ปลา'], [781, 'c6pMix', 'ผสมน้ำหวานตามสูตร'], [782, 'c6pShare', 'แบ่งเงินตามส่วน'], [783, 'c6pMap', 'แผนที่หมู่บ้าน'], [784, 'c6pScale', 'ไม้บรรทัดบนแผนที่'], [785, 'c6pPlan', 'แผนผังห้อง']], LESSONS_P6C4);
