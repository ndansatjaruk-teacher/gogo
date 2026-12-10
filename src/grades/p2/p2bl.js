/* =========================================================
   v380 (ผู้ใช้ขอ “จัดทำเกมเสริมของชายหาดวัดความยาว ออกแบบเกมสนุก … ฟีลเกมเชาวน์ปัญญา … ป2 ของแต่ละด่าน ส่งรูปมาด้วย”)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 3 การวัดความยาว (ด่าน 81–88) · ธีมชายหาด · Q.addPlay · คำนำหน้า bl
   81 c3Ruler  ไม้บรรทัดหักของปู: ไม่มีเลข 0 ให้เริ่มวัด → ความยาว = ปลาย − จุดเริ่ม · ชิ้นที่ยื่นไปไกลกว่าไม่ได้ยาวกว่าเสมอ
   82 c3Shell  เปิดเปลือกหอยจับคู่ความยาวที่เท่ากัน (ม. ซม. ↔ ซม.) · ด่านยากมีคู่หลอก 3 ม. 5 ซม. กับ 3 ม. 50 ซม.
   83 c3Fog    ต้นมะพร้าวในหมอก: ดูแค่ป้าย แตะจากสูงที่สุดไปเตี้ยที่สุด หมอกจะจางทีละต้น → สูงกว่ากันกี่ ซม.
   84 c3Bridge สะพานข้ามคลอง: ไม้กระดานเขียนต่างหน่วย เลือกแผ่นที่ยาวพอ (และเกินน้อยที่สุด) → เกินกี่ ซม.
   85 c3Route  ปูเดินหาทางที่ใกล้ที่สุด: แตะจุดเดินตามถนน รวมระยะทาง (ทางที่ผ่านหลายถนนอาจใกล้กว่า)
   86 c3Rope   ต่อเชือก 2 เส้นให้ยาวพอดี (ทด 100 ซม. = 1 ม.) · มีคู่หลอกของคนที่ลืมทด
   87 c3Cut    ร้านผ้าใบ: แตะกรรไกรตัดผ้า แล้วหาความยาวที่เหลือ (กระจาย 1 ม. = 100 ซม.) ด่านยากตัด 2 ครั้ง
   88 c3Taller ปริศนาสูงกว่า เตี้ยกว่า: ใครสูงกว่า → แผนภาพ → บวกหรือลบ → คำตอบ (“เตี้ยกว่า” อาจต้องบวก)
   ความยาวไม่เกิน 10 ม. (ตัวเลขไม่เกิน 1,000) · ใช้ตัวช่วย bh* (p2bh.js) qz* (p1qz.js) · ไฟล์นี้อยู่หลัง p2ld.js
   ========================================================= */
const blT = c => { const m = Math.floor(c / 100), r = c % 100; return m && r ? `${m} ม. ${r} ซม.` : m ? `${m} ม.` : `${r} ซม.`; };
/* ตัวเลือกความยาวแบบ ม. ซม. (ข้อความ) เรียงจากสั้นไปยาว */
const blOptT = (ans, cand) => { const o = [ans]; [...cand, ans + 100, ans - 100, ans + 10, ans - 10, ans + 1].forEach(v => { if (o.length < 4 && v > 0 && v <= 1000 && !o.includes(v)) o.push(v); }); return o.sort((a, b) => a - b).map(blT); };
/* ป้ายความยาว 2 บรรทัด (… ม. / … ซม.) */
const blLab2 = (x, y, t, o = {}) => t.includes('ม. ') && t.includes('ซม.') ? ad1T(x, y - 12, t.split(' ').slice(0, 2).join(' '), { s: o.s || 20, th: 1, c: o.c || '#2B2550' }) + ad1T(x, y + 14, t.split(' ').slice(2).join(' '), { s: o.s || 20, th: 1, c: o.c || '#2B2550' }) : ad1T(x, y + 7, t, { s: (o.s || 20) + 1, th: 1, c: o.c || '#2B2550' });
const BL_COL = ['#E5487A', '#2F7BC0', '#1E9C70', '#EC7F1E'];
/* ของยาว ๆ บนไม้บรรทัด: ดินสอ สีเทียน หลอด ไม้ไอติม (x1 → x2 ที่แกน y) */
function blStick(k, x1, x2, y, col) { const w = x2 - x1, ln = p1Line(col);
  if (k === 0) return `<rect x="${x1}" y="${y - 9}" width="10" height="18" rx="3" fill="#FFB3C1" stroke="${p1Line('#FFB3C1')}" stroke-width="1.5"/><rect x="${x1 + 10}" y="${y - 9}" width="${w - 32}" height="18" fill="${col}" stroke="${ln}" stroke-width="1.5"/><path d="M${x2 - 22} ${y - 9} L${x2} ${y} L${x2 - 22} ${y + 9}Z" fill="#F6D9A8" stroke="#C9A46A" stroke-width="1.5"/><path d="M${x2 - 7} ${y - 3} L${x2} ${y} L${x2 - 7} ${y + 3}Z" fill="#4A4470"/>`;
  if (k === 1) return `<rect x="${x1}" y="${y - 9}" width="${w - 10}" height="18" rx="4" fill="${col}" stroke="${ln}" stroke-width="1.5"/><rect x="${x1 + 14}" y="${y - 9}" width="${Math.max(10, w - 44)}" height="18" fill="#fff" opacity=".55"/><path d="M${x2 - 10} ${y - 7} Q${x2 + 1} ${y} ${x2 - 10} ${y + 7}Z" fill="${col}" stroke="${ln}" stroke-width="1.5"/>`;
  if (k === 2) return `<rect x="${x1}" y="${y - 7}" width="${w}" height="14" rx="3" fill="#fff" stroke="${ln}" stroke-width="1.5"/>` + Array.from({ length: Math.floor(w / 16) }, (_, i) => `<path d="M${x1 + 4 + i * 16} ${y + 7} l9 -14" stroke="${col}" stroke-width="4"/>`).join('');
  return `<rect x="${x1}" y="${y - 8}" width="${w}" height="16" rx="8" fill="#F2D29B" stroke="#C9A46A" stroke-width="1.5"/>`; }
const BL_STK = ['ดินสอ', 'สีเทียน', 'หลอด', 'ไม้ไอติม'];
/* ไม้กระดาน (ทับป้ายความยาว) */
const blPlank = (x, y, w, lab, o = {}) => `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="6" fill="${o.f || '#E8B877'}" stroke="#A8783D" stroke-width="2.5"/><path d="M${x - w / 2 + 12} ${y - 6} h${w * .3} M${x + w / 2 - 14} ${y + 8} h-${w * .25}" stroke="#C99A5B" stroke-width="2" stroke-linecap="round"/>` + (lab ? `<rect x="${x - 62}" y="${y - 13}" width="124" height="26" rx="8" fill="#FFFDF6" opacity=".92"/>` + ad1T(x, y + 7, lab, { s: 17, c: o.c || '#6B3E12', th: 1 }) : '');
/* ขดเชือก */
const blCoil = (x, y, col) => [18, 12, 6].map((r, i) => `<ellipse cx="${x}" cy="${y}" rx="${r + 8}" ry="${r}" fill="${i ? 'none' : '#FFF6E6'}" stroke="${col}" stroke-width="5"/>`).join('') + `<path d="M${x + 24} ${y + 4} q12 8 4 20" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
/* ต้นมะพร้าวสูง h พิกเซล */
const blPalm = (x, gy, h) => `<path d="M${x - 7} ${gy} Q${x - 2} ${gy - h / 2} ${x + 4} ${gy - h} L${x + 12} ${gy - h} Q${x + 8} ${gy - h / 2} ${x + 9} ${gy}Z" fill="#B7834A" stroke="#8A5A34" stroke-width="2"/>` + [-150, -110, -60, -20, 20, 65].map((a, i) => { const r = 44 + (i % 2) * 8, t = a * Math.PI / 180, ex = x + 8 + Math.cos(t) * r, ey = gy - h + Math.sin(t) * r * .6 + 10; return `<path d="M${x + 8} ${gy - h} Q${(x + 8 + ex) / 2} ${gy - h - 26} ${ex} ${ey}" fill="none" stroke="#3FA45B" stroke-width="9" stroke-linecap="round"/>`; }).join('') + `<circle cx="${x + 2}" cy="${gy - h + 8}" r="7" fill="#8A5A34"/><circle cx="${x + 15}" cy="${gy - h + 9}" r="7" fill="#8A5A34"/>`;
const blFog = (x, y0, y1, d) => p1Move('p1-drift', Array.from({ length: Math.ceil((y1 - y0) / 46) + 1 }, (_, i) => `<ellipse cx="${x + (i % 2 ? 14 : -12)}" cy="${y0 + i * 46}" rx="66" ry="32" fill="#fff" opacity=".93"/>`).join(''), d);
const blScissors = (x, y) => `<circle cx="${x - 12}" cy="${y + 22}" r="9" fill="none" stroke="#E5487A" stroke-width="4"/><circle cx="${x + 12}" cy="${y + 22}" r="9" fill="none" stroke="#E5487A" stroke-width="4"/><path d="M${x - 6} ${y + 15} L${x + 5} ${y - 22} M${x + 6} ${y + 15} L${x - 5} ${y - 22}" stroke="#7C74A6" stroke-width="5" stroke-linecap="round"/>`;

Object.assign(AD1_GEN, Object.fromEntries(['c3Ruler', 'c3Shell', 'c3Fog', 'c3Bridge', 'c3Route', 'c3Rope', 'c3Cut', 'c3Taller'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 81 ไม้บรรทัดหัก */
  c3Ruler(_i, _b, _m, r) { const lv = r.lv || 0, n = lv + 1, b0 = rnd(2, 6), K = shuffle([0, 1, 2, 3]).slice(0, n), C = shuffle(BL_COL.slice()); let S, t = 0;
    do { t++; S = Array.from({ length: n }, () => { const L = rnd(lv ? 4 : 5, lv ? 11 : 12), a = rnd(b0 + 1, b0 + 16 - L); return [a, a + L]; }); }
    while (t < 500 && n > 1 && (new Set(S.map(([a, b]) => b - a)).size < n || (() => { const L = S.map(([a, b]) => b - a), j = L.indexOf(Math.max(...L)), e = S.map(x => x[1]); return e[j] >= Math.max(...e) || S[j][0] <= Math.min(...S.map(x => x[0])) && lv === 2; })()));
    const L = S.map(([a, b]) => b - a), big = L.indexOf(Math.max(...L)), sm = L.indexOf(Math.min(...L)), X = c => 45 + (c - b0) * 30, Y = j => 214 - j * 50, nm = j => BL_STK[K[j]];
    return { ready: true, init() { },
      ask: st => st.done ? (lv ? `${nm(big)}ยาว ${L[big]} ซม. ยาวที่สุด` : `${nm(0)}ยาว ${L[0]} ซม.`) : lv === 0 ? `ไม้บรรทัดหักไม่มีเลข 0 — ${nm(0)}ยาวกี่เซนติเมตร` : st.step === 0 ? `ชิ้นไหนยาว${lv === 1 ? 'กว่า' : 'ที่สุด'} (แตะในภาพ)` : lv === 1 ? `${nm(big)}ยาวกว่า${nm(sm)}กี่เซนติเมตร` : `${nm(big)}ยาวกี่เซนติเมตร`,
      hint: st => lv && st.step === 0 ? 'ชิ้นที่ยื่นไปทางขวาไกลกว่าไม่ได้ยาวกว่าเสมอ — หาความยาว = ปลาย − จุดเริ่ม ของทุกชิ้น' : lv === 1 && st.step === 1 ? `${nm(big)} ${S[big][1]} − ${S[big][0]} = ${L[big]} · ${nm(sm)} ${S[sm][1]} − ${S[sm][0]} = ${L[sm]}` : `อ่านเลขที่ปลายทั้งสองข้าง แล้วลบกัน: ${S[lv ? big : 0][1]} − ${S[lv ? big : 0][0]}`,
      draw(st) { let s = bhSand() + `<path d="M30 248 l10 8 -8 8 8 8 -8 8 8 8 -8 8 8 6 H572 V248Z" fill="#FFE9A8" stroke="#D9A93D" stroke-width="2.5"/>`;
        for (let c = b0; c <= b0 + 17; c++) { s += `<path d="M${X(c)} 248 v18" stroke="#8A6A1E" stroke-width="2"/>` + ad1T(X(c), 290, c, { s: 15, c: '#6B4E12' }); if (c < b0 + 17) s += `<path d="M${X(c) + 15} 248 v10" stroke="#8A6A1E" stroke-width="1.4"/>`; }
        s += ad1T(300, 326, 'เซนติเมตร (ไม้บรรทัดหัก เลข 0 หายไป)', { s: 13, c: '#9C6B3E', th: 1 });
        S.forEach(([a, b], j) => { const y = Y(j), on = (st.done || st.step > 0) && lv && j === big;
          s += `<g data-t="i${j}" class="ad1-tap"><rect x="${X(a) - 6}" y="${y - 22}" width="${X(b) - X(a) + 12}" height="44" rx="10" fill="${on ? '#D9F2E7' : '#fff'}" opacity="${on ? .9 : .01}"/>${blStick(K[j], X(a), X(b), y, C[j])}</g>` + ad1T(X(a) - 8, y + 6, nm(j), { s: 15, c: C[j], th: 1, a: 'end' });
          if (st.help || st.done || st.wrong) s += `<path pointer-events="none" d="M${X(a)} ${y + 10} V248 M${X(b)} ${y + 10} V248" stroke="${C[j]}" stroke-width="2" stroke-dasharray="4 4"/>`;
          if (st.done) s += bhTag(X(b) + 22, y, L[j], C[j], 15); });
        s += p1Move('p1-sway', p1Art('crab', 548, 80, 60), -.6); return s; },
      tap(t, st) { if (!lv || st.step !== 0) return; return { pick: nm(+t.slice(1)) }; }, key: () => 'i' + big,
      steps: lv === 0 ? [{ ans: L[0], opts: bqOpts(L[0], [S[0][1], L[0] + 1, L[0] - 1], 1, 30) }]
        : [{ ans: nm(big), opts: S.map((_, j) => nm(j)), wide: true }, lv === 1 ? { ans: L[big] - L[sm], opts: bqOpts(L[big] - L[sm], [Math.abs(S[big][1] - S[sm][1]), L[big] - L[sm] + 1, L[big]], 0, 30) } : { ans: L[big], opts: bqOpts(L[big], [S[big][1], L[big] + 1, L[big] - 1], 1, 30) }],
      dots: () => [], doneMsg: () => lv ? `ถูกต้อง! ${S.map((x, j) => `${nm(j)} ${L[j]} ซม.`).join(' · ')}` : `ถูกต้อง! ${S[0][1]} − ${S[0][0]} = ${L[0]} ซม.` }; },

  /* 82 เปิดเปลือกหอยจับคู่ */
  c3Shell(_i, _b, _m, r) { const lv = r.lv || 0, np = lv ? 4 : 3; let V, t = 0;
    do { t++; if (lv === 0) V = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, np).map(m => m * 100);
      else if (lv === 1) V = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, np).map(m => m * 100 + rnd(11, 99));
      else { const m = rnd(1, 9), d = rnd(1, 9), m2 = rnd(1, 9); V = shuffle([m * 100 + d, m * 100 + d * 10, m2 * 100 + rnd(1, 9), rnd(1, 9) * 100]); } }
    while (t < 200 && new Set(V).size < np);
    const cards = shuffle(V.flatMap((v, p) => [{ p, t: blT(v) }, { p, t: `${v} ซม.` }])), N = cards.length, cols = N / 2, XY = j => [300 - (cols - 1) * 70 + (j % cols) * 140, j < cols ? 120 : 238];
    const qv = lv === 2 ? V.find(v => v % 100 < 10 && v % 100 > 0) || V[0] : pick(V), qc = qv % 100;
    return { ready: false, init(st) { st.open = []; st.got = []; },
      ask: st => !st.ready ? `เปิดเปลือกหอยทีละ 2 ฝา หาคู่ที่ยาวเท่ากัน (ได้ ${st.got.length / 2}/${np} คู่)` : st.done ? `${blT(qv)} = ${qv} ซม.` : `${blT(qv)} เท่ากับกี่เซนติเมตร`,
      hint: st => !st.ready ? '1 เมตร = 100 เซนติเมตร · จำตำแหน่งฝาที่เปิดแล้วไว้' : `${Math.floor(qv / 100)} ม. = ${Math.floor(qv / 100) * 100} ซม.${qc ? ` แล้วบวกอีก ${qc} ซม.` : ''}`,
      draw(st) { let s = bhSea(300);
        cards.forEach((c, j) => { const [x, y] = XY(j), op = st.open.includes(j) || st.got.includes(j) || st.ready, got = st.got.includes(j);
          s += `<g data-t="c${j}" class="ad1-tap">` + (op ? `<g class="${st.open.includes(j) ? 'tx-pop' : ''}"><rect x="${x - 62}" y="${y - 44}" width="124" height="88" rx="16" fill="${got ? '#D9F2E7' : '#FFFDF6'}" stroke="${got ? '#1E9C70' : '#E5487A'}" stroke-width="3"/>${blLab2(x, y + 2, c.t)}</g>`
            : `<g class="p1-bob" style="--dl:${(-j * .3).toFixed(1)}s"><path d="M${x - 58} ${y + 34} Q${x - 64} ${y - 40} ${x} ${y - 46} Q${x + 64} ${y - 40} ${x + 58} ${y + 34} Q${x} ${y + 48} ${x - 58} ${y + 34}Z" fill="#FFC9D6" stroke="#E5487A" stroke-width="3"/>${[-36, -18, 0, 18, 36].map(d => `<path d="M${x} ${y + 36} L${x + d} ${y - 36}" stroke="#E5487A" stroke-width="2" opacity=".55"/>`).join('')}</g>`) + `</g>`; });
        s += p1Move('p1-sway', p1Art('crab', 60, 334, 56), -.4) + p1Move('p1-bob', p1Art('starfishA', 546, 334, 56), -1.2);
        if (st.ready) s += qzTag(300, 316, st.done ? `${blT(qv)} = ${qv} ซม.` : `${blT(qv)} = ? ซม.`, { s: 20, ...(st.done ? QZ_GRN : QZ_BLU), w: 250 }); return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (st.open.length === 2) st.open = []; if (st.got.includes(j) || st.open.includes(j)) return;
        st.open.push(j);
        if (st.open.length === 2) { const [x, y] = st.open; if (cards[x].p === cards[y].p) { st.got.push(x, y); st.open = []; sfx.pop && sfx.pop(st.got.length / 2 + 2); if (st.got.length === N) st.ready = true; } else st.note = `${cards[x].t} กับ ${cards[y].t} ยาวไม่เท่ากัน — จำตำแหน่งไว้ แล้วเปิดใหม่`; } },
      key: st => { if (st.open.length === 1) return 'c' + cards.findIndex((c, j) => j !== st.open[0] && c.p === cards[st.open[0]].p); return 'c' + cards.findIndex((c, j) => !st.got.includes(j)); },
      solve(st) { st.got = cards.map((_, j) => j); st.open = []; st.ready = true; },
      steps: [{ ans: qv, opts: bhOpts(qv, [Math.floor(qv / 100) * 100 + qc * 10 <= 1000 && qc < 10 ? Math.floor(qv / 100) * 100 + qc * 10 : qv + 10, Math.floor(qv / 100) * 10 + qc, qv + 100]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${blT(qv)} = ${qv} ซม.` }; },

  /* 83 ต้นมะพร้าวในหมอก */
  c3Fog(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 2 ? 4 : 3; let H, t = 0;
    do { t++; if (lv === 0) { const M = shuffle([2, 3, 4]); H = M.map(m => m * 100 + rnd(5, 95)); }
      else if (lv === 1) { const m = rnd(2, 4); H = shuffle([m * 100 + rnd(1, 9), m * 100 + rnd(20, 59), m * 100 + rnd(60, 98)]); }
      else { const m = rnd(3, 4), d = rnd(1, 9); H = shuffle([m * 100 + d, m * 100 + d * 10, (m + 1) * 100 + rnd(1, 9), (m - 1) * 100 + rnd(80, 98)]); } }
    while (t < 300 && (new Set(H).size < n || (lv === 0 && (() => { const lo = H.indexOf(Math.min(...H)); return H[lo] % 100 < Math.max(...H.map(v => v % 100)) - 1; })())));
    const ord = H.map((_, j) => j).sort((x, y) => H[y] - H[x]), dif = H[ord[0]] - H[ord[n - 1]], XS = j => n === 3 ? 120 + j * 180 : 84 + j * 144, TH = ['ก', 'ข', 'ค', 'ง'];
    return { ready: false, init(st) { st.rank = []; },
      ask: st => !st.ready ? `หมอกบังต้นมะพร้าว! ดูป้ายแล้วแตะต้นจากสูงที่สุดไปเตี้ยที่สุด (${st.rank.length}/${n})` : st.done ? `ต้น ${TH[ord[0]]} สูงกว่าต้น ${TH[ord[n - 1]]} ${dif} ซม.` : `ต้นที่สูงที่สุดสูงกว่าต้นที่เตี้ยที่สุดกี่เซนติเมตร`,
      hint: st => !st.ready ? 'เทียบเมตรก่อน เมตรมากกว่าสูงกว่า · ถ้าเมตรเท่ากันจึงเทียบเซนติเมตร' : `เปลี่ยนเป็นเซนติเมตร ${H[ord[0]]} − ${H[ord[n - 1]]}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#E3F4FF"/><path d="M0 268 Q150 254 300 268 T600 268 V340 H0Z" fill="#F6E3B4"/>`;
        H.forEach((h, j) => { const x = XS(j), rk = st.rank.indexOf(j), shown = rk >= 0 || st.ready;
          s += `<g data-t="p${j}" class="ad1-tap"><rect x="${x - 64}" y="40" width="128" height="296" fill="#fff" opacity=".01"/>${shown ? blPalm(x, 270, h * .42) : blFog(x, 70, 250, -j * .8)}` + bhSign(x, 296, n === 3 ? 140 : 132, blT(h), { s: 17, th: 1, f: '#FFFDF6', st: shown ? '#1E9C70' : '#C98A4B', c: '#6B3E12' }) + bhTag(x - (n === 3 ? 58 : 54), 268, TH[j], '#7C5CE0', 14) + `</g>`;
          if (rk >= 0 || st.ready) s += `<g class="tx-pop">${bhTag(x + 34, 270 - h * .42 - 10, ord.indexOf(j) + 1, ['#E5487A', '#EC7F1E', '#2F7BC0', '#1E9C70'][ord.indexOf(j)], 15)}</g>`; });
        s += ad1T(300, 26, 'ป้าย = ความสูงของแต่ละต้น', { s: 14, c: '#1F5F94', th: 1 }); return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1), want = ord[st.rank.length]; if (st.rank.includes(j)) return;
        if (j !== want) return { bad: `ต้น ${TH[j]} ${blT(H[j])} เตี้ยกว่าต้น ${TH[want]} ${blT(H[want])} — เทียบเมตรก่อน แล้วจึงเทียบเซนติเมตร` };
        st.rank.push(j); sfx.pop && sfx.pop(st.rank.length + 2); if (st.rank.length === n) st.ready = true; },
      key: st => 'p' + ord[st.rank.length], solve(st) { st.rank = ord.slice(); st.ready = true; },
      steps: [{ ans: dif, opts: bhOpts(dif, [dif + 100 <= 1000 ? Math.abs(H[ord[0]] % 100 - H[ord[n - 1]] % 100) : dif + 1, dif + 10, Math.max(1, dif - 10)]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${ord.map(j => 'ต้น ' + TH[j]).join(' > ')} · ${H[ord[0]]} − ${H[ord[n - 1]]} = ${dif} ซม.` }; },

  /* 84 สะพานข้ามคลอง */
  c3Bridge(_i, _b, _m, r) { const lv = r.lv || 0; let G, P, t = 0;
    do { t++; G = rnd(2, 4) * 100 + rnd(1, 9) * 10;
      const over = Array.from({ length: lv === 0 ? 1 : lv === 1 ? 2 : 3 }, () => G + rnd(1, 9) * 5), short = [Math.floor(G / 100) * 100 + G % 100 / 10, G - rnd(1, 6) * 5, Math.floor(G / 100) * 100 - rnd(1, 2) * 5, G - 100 + rnd(1, 9)];
      P = shuffle([...over, ...shuffle(short).slice(0, 4 - over.length)]); }
    while (t < 300 && (new Set(P).size < 4 || P.some(v => v < 100) || (G % 100) % 10 !== 0 || new Set(P.filter(v => v >= G)).size !== (lv === 0 ? 1 : lv === 1 ? 2 : 3)));
    const ok = P.filter(v => v >= G), best = P.indexOf(Math.min(...ok)), fm = P.map((v, j) => v % 100 === 0 ? `${v / 100} ม.` : (j + lv) % 2 ? `${v} ซม.` : blT(v)), gl = lv === 2 ? `${G} ซม.` : blT(G), XY = j => [150 + (j % 2) * 300, j < 2 ? 228 : 290];
    return { ready: false, init(st) { st.ch = -1; },
      ask: st => !st.ready ? (lv === 0 ? `คลองกว้าง ${gl} ไม้แผ่นไหนยาวพอให้ปูเดินข้ามได้ (แตะไม้)` : `คลองกว้าง ${gl} เลือกไม้ที่ยาวพอข้าม และยาวเกินน้อยที่สุด (แตะไม้)`) : st.done ? `ไม้ยาวเกินคลอง ${P[best] - G} ซม.` : `ไม้แผ่นนี้ยาวเกินความกว้างคลองกี่เซนติเมตร`,
      hint: st => !st.ready ? `เปลี่ยนทุกแผ่นเป็นเซนติเมตรก่อน: คลองกว้าง ${G} ซม. ไม้ต้องยาวอย่างน้อย ${G} ซม.` : `${P[best]} − ${G}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F6E3B4"/><rect x="120" y="40" width="360" height="130" fill="#8FD3F4"/><path d="M120 40 v130 M480 40 v130" stroke="#C9A46A" stroke-width="6"/>` + [70, 110, 150].map(y => `<path d="M140 ${y} q30 -10 60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`).join('');
        s += `<path d="M126 24 H474 M126 16 v16 M474 16 v16" stroke="#E5487A" stroke-width="3"/>` + qzTag(300, 24, `กว้าง ${gl}`, { s: 18, ...QZ_RED, th: 1, w: 190 });
        if (st.ready) s += `<g class="tx-pop">${blPlank(300 + (P[best] - G) * .45, 104, 360 + (P[best] - G) * .9, '')}</g>` + `<g class="tx-pop">${p1Art('crab', 530, 126, 56)}</g>`; else s += p1Move('p1-bob', p1Art('crab', 60, 110, 62), -.3);
        s += p1Art('palm', 548, 150, 84) + p1Art('shell', 60, 160, 26);
        P.forEach((v, j) => { const [x, y] = XY(j), used = st.ready && j === best;
          s += `<g data-t="k${j}" class="ad1-tap" opacity="${used ? .3 : 1}">${blPlank(x, y, 264, fm[j], { f: ['#E8B877', '#DDA968', '#EBC48C', '#D99F5C'][j] })}</g>`;
          if (st.ready) s += ad1T(x + 128, y - 22, `= ${v} ซม.`, { s: 13, c: v >= G ? '#1E9C70' : '#C2185B', a: 'end', th: 1 }); });
        return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1);
        if (P[j] < G) return { bad: `${fm[j]} = ${P[j]} ซม. สั้นกว่าคลอง (${G} ซม.) ข้ามไม่ได้` };
        if (j !== best) return { bad: `${fm[j]} = ${P[j]} ซม. ข้ามได้ แต่ยังมีไม้ที่ยาวพอและเกินน้อยกว่านี้` };
        st.ch = j; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'k' + best, solve(st) { st.ch = best; st.ready = true; },
      steps: [{ ans: P[best] - G, opts: bhOpts(P[best] - G, [P[best] - G + 10, Math.max(1, P[best] - G - 5), P[best] - G + 100]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${fm[best]} = ${P[best]} ซม. ยาวเกินคลอง ${P[best]} − ${G} = ${P[best] - G} ซม.` }; },

  /* 85 ปูเดินหาทางที่ใกล้ที่สุด */
  c3Route(_i, _b, _m, r) { const lv = r.lv || 0, NP = [[64, 180], [300, 82], [300, 262], [536, 180]], LB = { '0,1': [-18, -16], '1,3': [18, -16], '0,2': [-18, 20], '2,3': [18, 20], '1,2': [46, 0] }, NM = ['บ้านปู', 'ต้นมะพร้าว', 'ร่มชายหาด', 'ปราสาททราย'];
    let E, R, t = 0; const rt = (path, E) => path.slice(1).reduce((z, k, i) => z + E[[path[i], k].sort().join()], 0);
    const PATHS = lv === 0 ? [[0, 1, 3], [0, 2, 3]] : [[0, 1, 3], [0, 2, 3], [0, 1, 2, 3], [0, 2, 1, 3]];
    do { t++; E = { '0,1': rnd(12, 45) * 10, '1,3': rnd(12, 45) * 10, '0,2': rnd(12, 45) * 10, '2,3': rnd(12, 45) * 10 }; if (lv) E['1,2'] = rnd(lv === 2 ? 8 : 12, lv === 2 ? 14 : 30) * 10;
      R = PATHS.map(p => rt(p, E)); }
    while (t < 2000 && (() => { const mn = Math.min(...R), w = R.indexOf(mn); if (R.filter(v => v === mn).length > 1 || R.some(v => v > 1000) || R.some((v, i) => i !== w && v - mn < 20)) return true;
      if (lv === 2 && PATHS[w].length < 4) return true; if (lv < 2 && PATHS[w].length > 3) return true;
      const f = PATHS[w][1], other = f === 1 ? 2 : 1; return lv < 2 && E['0,' + f] < E['0,' + other]; /* ทางที่ใกล้ที่สุดไม่ได้ขึ้นต้นด้วยถนนที่สั้นที่สุด */ })());
    const mn = Math.min(...R), W = PATHS[R.indexOf(mn)], cmp = lv === 0 ? R.find(v => v !== mn) : R[W[1] === 1 ? 1 : 0], cmpNm = lv === 0 ? NM[W[1] === 1 ? 2 : 1] : NM[W[1] === 1 ? 2 : 1] + 'ตรง ๆ';
    const adj = (a, b) => (a + ',' + b) in E || (b + ',' + a) in E, ek = (a, b) => [a, b].sort().join();
    return { ready: false, init(st) { st.path = [0]; },
      ask: st => !st.ready ? `พาปูไปปราสาททรายทางที่ใกล้ที่สุด — แตะจุดถัดไปตามถนน` : st.done ? `ทางที่ใกล้ที่สุดยาว ${mn} ม.` : st.step === 0 ? `ทางที่ใกล้ที่สุดยาวกี่เมตร` : `ใกล้กว่าทางผ่าน${cmpNm}กี่เมตร`,
      hint: st => !st.ready ? `ลองรวมระยะทางของทุกเส้นทางก่อนเดิน${lv === 2 ? ' — ทางที่ผ่านถนนหลายเส้นก็อาจใกล้กว่า' : ''}` : st.step === 0 ? W.slice(1).map((k, i) => E[ek(W[i], k)]).join(' + ') : `${cmp} − ${mn}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F6E3B4"/>` + [[150, 300], [470, 60], [60, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#E0C48F"/>`).join('');
        Object.keys(E).forEach(k => { const [a, b] = k.split(',').map(Number), on = st.path.some((p, i) => i && ek(st.path[i - 1], p) === k), [x1, y1] = NP[a], [x2, y2] = NP[b];
          s += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${on ? '#E5487A' : '#C9A46A'}" stroke-width="${on ? 12 : 10}" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="#fff" stroke-width="2" stroke-dasharray="8 8" opacity=".8"/>`;
          const mx = (x1 + x2) / 2 + LB[k][0], my = (y1 + y2) / 2 + LB[k][1];
          s += qzTag(mx, my, `${E[k]} ม.`, { s: 15, w: 70, ...(on ? QZ_RED : QZ_BLU) }); });
        NP.forEach(([x, y], k) => { const cur = st.path[st.path.length - 1] === k, can = !st.ready && adj(st.path[st.path.length - 1], k) && !st.path.includes(k);
          s += `<g data-t="n${k}" class="ad1-tap"><circle cx="${x}" cy="${y}" r="34" fill="${cur ? '#FFE08A' : can ? '#FFFDF6' : '#F3EAD2'}" stroke="${can ? '#E5487A' : '#C98A4B'}" stroke-width="${can ? 4 : 2.5}"${can ? ' class="gx-pulse"' : ''}/>${k === 0 ? p1Art('house', x, y + 22, 44) : k === 1 ? p1Art('palm', x, y + 24, 48) : k === 2 ? `<path d="M${x} ${y - 14} L${x + 3} ${y + 22}" stroke="#B58256" stroke-width="3" stroke-linecap="round"/><path d="M${x - 24} ${y - 8} Q${x} ${y - 36} ${x + 24} ${y - 8} Q${x + 16} ${y - 13} ${x + 8} ${y - 8} Q${x} ${y - 14} ${x - 8} ${y - 8} Q${x - 16} ${y - 13} ${x - 24} ${y - 8}Z" fill="#FF8A80" stroke="#D9534F" stroke-width="2"/><path d="M${x} ${y - 30} Q${x - 6} ${y - 18} ${x - 8} ${y - 8} M${x} ${y - 30} Q${x + 6} ${y - 18} ${x + 8} ${y - 8}" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>` : `<path d="M${x - 22} ${y + 18} h44 l-6 -22 h-6 v-10 h-6 v10 h-8 v-10 h-6 v10 h-6z" fill="#E8C48F" stroke="#A8783D" stroke-width="2"/>`}</g>` + ad1T(x, y + (k === 1 ? -42 : 52), NM[k], { s: 13, c: '#6B3E12', th: 1 }); });
        const cn = st.path[st.path.length - 1]; s += `<g class="tx-pop">${p1Art('crab', NP[cn][0] + 30, NP[cn][1] + 6, 36)}</g>`;
        if (st.path.length > 1) s += qzTag(130, 312, st.path.slice(1).map((k, i) => E[ek(st.path[i], k)]).join(' + ') + (st.ready && st.step > 0 || st.done ? ` = ${mn}` : ''), { s: 16, ...QZ_GRN, w: 200 });
        return s; },
      tap(t, st) { if (st.ready) return; const k = +t.slice(1), c = st.path[st.path.length - 1];
        if (k === 0) { st.path = [0]; return; }
        if (st.path.includes(k)) return 'ปูเดินผ่านจุดนี้แล้ว — แตะจุดที่ยังไม่ได้ไป หรือแตะบ้านปูเพื่อเริ่มใหม่';
        if (!adj(c, k)) return 'ไม่มีถนนตรงไปจุดนั้น — แตะจุดที่มีถนนต่อจากตำแหน่งของปู';
        st.path.push(k); sfx.pop && sfx.pop(st.path.length + 1);
        if (k === 3) { const tot = rt(st.path, E); if (tot === mn) { st.ready = true; return; } const sh = st.path.slice(1).map((q, i) => E[ek(st.path[i], q)]).join(' + '); st.path = [0]; return { bad: `ทางนี้ ${sh} = ${tot} ม. ยังมีทางที่ใกล้กว่า ลองใหม่` }; } },
      key: st => { const p = st.path; for (let i = 1; i < p.length; i++) if (p[i] !== W[i]) return 'n0'; return 'n' + W[p.length]; }, solve(st) { st.path = W.slice(); st.ready = true; },
      steps: [{ ans: mn, opts: bhOpts(mn, [mn + 10, mn - 10, cmp]) }, { ans: cmp - mn, opts: bhOpts(cmp - mn, [cmp - mn + 10, Math.max(1, cmp - mn - 10), cmp]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ทางที่ใกล้ที่สุด ${mn} ม. ใกล้กว่าทางผ่าน${cmpNm} ${cmp - mn} ม.` }; },

  /* 86 ต่อเชือกให้ยาวพอดี */
  c3Rope(_i, _b, _m, r) { const lv = r.lv || 0; let T, V, t = 0;
    const pairs = A => { const o = []; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) o.push([i, j, A[i] + A[j]]); return o; };
    do { t++; const a = rnd(1, 4) * 100 + rnd(lv ? 30 : 10, lv ? 90 : 50), b = rnd(1, 4) * 100 + rnd(lv ? 30 : 10, lv ? 90 : 49); T = a + b;
      if (lv === 0 ? a % 100 + b % 100 >= 100 : a % 100 + b % 100 < 110) continue;
      const tr = lv ? (() => { const c = rnd(1, 3) * 100 + rnd(40, 90), d = T + 100 - c; return [c, d]; })() : [rnd(1, 4) * 100 + rnd(10, 90), rnd(1, 4) * 100 + rnd(10, 90)];
      V = shuffle([a, b, ...tr, rnd(1, 4) * 100 + rnd(10, 90), rnd(1, 4) * 100 + rnd(10, 90)]); }
    while (t < 3000 && (!V || T > 900 || T % 100 === 0 || new Set(V).size < 6 || V.some(v => v < 100 || v > 700 || v % 100 === 0) || pairs(V).filter(p => p[2] === T).length !== 1 || (lv && pairs(V).filter(p => p[2] === T + 100 && V[p[0]] % 100 + V[p[1]] % 100 >= 100).length < 1)));
    const pr = pairs(V).find(p => p[2] === T), fm = V.map((v, j) => lv === 2 && j % 2 ? `${v} ซม.` : blT(v)), XY = j => [100 + (j % 3) * 200, j < 3 ? 184 : 286], RC = ['#E5487A', '#2F7BC0', '#1E9C70', '#EC7F1E', '#7C5CE0', '#C98A4B'];
    return { ready: false, init(st) { st.sel = []; },
      ask: st => st.win ? 'ต่อเชือกได้พอดีแล้ว!' : `เลือกเชือก 2 เส้นต่อกันให้ยาว ${blT(T)} พอดี (แตะ 2 ขด)`,
      hint: () => `บวกเซนติเมตรก่อน ถ้าครบ 100 ซม. ให้ทดเป็น 1 ม.${lv === 2 ? ' · เชือกที่เขียนเป็น ซม. เปลี่ยนเป็น ม. ซม. ก่อน' : ''}`,
      draw(st) { let s = bhSand() + `<rect x="60" y="56" width="16" height="64" rx="4" fill="#A8783D"/><rect x="524" y="56" width="16" height="64" rx="4" fill="#A8783D"/><path d="M76 90 H524" stroke="#E5487A" stroke-width="3" stroke-dasharray="${st.win ? '0' : '8 6'}"/>` + qzTag(300, 70, `เสาห่างกัน ${blT(T)}`, { s: 18, ...QZ_RED, th: 1, w: 210 });
        if (st.win) { const [i, j] = pr, k = 448 * V[i] / T; s += `<path d="M76 90 H${76 + k}" stroke="${RC[i]}" stroke-width="7" class="tx-pop"/><path d="M${76 + k} 90 H524" stroke="${RC[j]}" stroke-width="7" class="tx-pop"/><circle cx="${76 + k}" cy="90" r="7" fill="#fff" stroke="#6B3E12" stroke-width="3"/>`; }
        V.forEach((v, j) => { const [x, y] = XY(j), on = st.sel.includes(j) || st.win && pr.slice(0, 2).includes(j);
          s += `<g data-t="r${j}" class="ad1-tap" opacity="${st.win && !on ? .35 : 1}"><rect x="${x - 86}" y="${y - 44}" width="172" height="92" rx="16" fill="${on ? '#FFF4C7' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}"/>${blCoil(x - 52, y - 2, RC[j])}${blLab2(x + 30, y + 2, fm[j])}</g>`; });
        if (st.sel.length === 1 && !st.win) s += qzTag(300, 120, `${fm[st.sel[0]]} + ? = ${blT(T)}`, { s: 16, ...QZ_BLU, th: 1, w: 300 });
        if (st.win) s += qzTag(300, 122, `${blT(V[pr[0]])} + ${blT(V[pr[1]])} = ${blT(T)}`, { s: 16, ...QZ_GRN, th: 1, w: 340 }); return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.sel.includes(j)) { st.sel = st.sel.filter(x => x !== j); return; }
        st.sel.push(j); sfx.pop && sfx.pop(st.sel.length + 2); if (st.sel.length < 2) return;
        const [x, y] = st.sel, s0 = V[x] + V[y]; if (s0 === T) { st.win = true; return; } st.sel = [];
        return { bad: `${fm[x]} + ${fm[y]} = ${blT(s0)} ${s0 > T ? 'ยาวเกิน' : 'สั้นไป'} — ต้องการ ${blT(T)}${V[x] % 100 + V[y] % 100 >= 100 ? ' (เซนติเมตรรวมกันครบ 100 ทด 1 ม.)' : ''}` }; },
      key: st => { const s0 = st.sel; if (s0.length === 1 && !pr.slice(0, 2).includes(s0[0])) return 'r' + s0[0]; return 'r' + pr.slice(0, 2).find(j => !s0.includes(j)); },
      solve(st) { st.sel = pr.slice(0, 2); st.win = true; },
      steps: [], dots: () => [], doneMs: 2000, revealMsg: () => `${fm[pr[0]]} + ${fm[pr[1]]} = ${blT(T)}`, doneMsg: () => `ถูกต้อง! ${fm[pr[0]]} + ${fm[pr[1]]} = ${blT(T)}` }; },

  /* 87 ร้านผ้าใบ ตัดผ้า */
  c3Cut(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 2 ? 2 : 1; let L, Cs, t = 0;
    do { t++; L = rnd(5, 9) * 100 + rnd(lv ? 5 : 40, lv ? 45 : 95); Cs = Array.from({ length: n }, (_, k) => rnd(1, lv === 2 ? 2 : 3) * 100 + (lv === 0 ? rnd(5, L % 100 - 5) : k === 0 ? rnd(L % 100 + 6, 95) : rnd(5, 90))); }
    while (t < 500 && (L - Cs.reduce((x, y) => x + y, 0) < 60 || Cs.some(c => c % 100 < 1 || c % 100 === 0) || (lv === 0 && Cs[0] % 100 >= L % 100)));
    const Vv = [L]; Cs.forEach(c => Vv.push(Vv[Vv.length - 1] - c)); const k = 520 / L, X0 = 40;
    const wrongs = (a, c) => [Math.floor(a / 100) * 100 - Math.floor(c / 100) * 100 + Math.abs(a % 100 - c % 100), a - c + 100, a - c - 10].filter(v => v > 0 && v !== a - c);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? (st.k === 0 ? `ผ้าใบยาว ${blT(L)} แตะกรรไกรตัดผ้าออก ${blT(Cs[0])}` : `แตะกรรไกรตัดออกอีก ${blT(Cs[st.k])}`) : st.done ? `เหลือผ้า ${blT(Vv[n])}` : `ตัดแล้วเหลือผ้ายาวเท่าใด`,
      hint: st => !st.ready ? 'แตะที่กรรไกร' : (() => { const a = Vv[st.step], c = Cs[st.step]; return a % 100 < c % 100 ? `${a % 100} ซม. ไม่พอลบ ${c % 100} ซม. — กระจาย 1 ม. = 100 ซม. → ${a % 100 + 100} − ${c % 100}` : `ลบเซนติเมตร ${a % 100} − ${c % 100} แล้วลบเมตร ${Math.floor(a / 100)} − ${Math.floor(c / 100)}`; })(),
      draw(st) { let s = bhSand() + qzTag(300, 76, `ผ้าใบยาว ${blT(L)}`, { s: 18, ...QZ_BLU, th: 1, w: 210 }); let x = X0 + L * k, rest = L;
        const cut = st.k, rw = (L - Cs.slice(0, cut).reduce((a, b) => a + b, 0)) * k, known = !cut || st.step >= cut || st.done;
        s += `<rect x="${X0}" y="106" width="${rw}" height="64" rx="6" fill="#7CC8EE" stroke="#2F7BC0" stroke-width="2.5"/><path d="M${X0 + 6} 118 H${X0 + rw - 6} M${X0 + 6} 158 H${X0 + rw - 6}" stroke="#fff" stroke-width="2" stroke-dasharray="7 6" opacity=".8"/>` + ad1T(X0 + rw / 2, 146, known ? blT(Vv[cut]) : 'เหลือ ?', { s: 20, th: 1, c: known ? '#1F5F94' : '#C2185B' });
        Cs.forEach((c, j) => { x -= c * k; rest -= c; if (j < cut) s += `<g class="${j === cut - 1 && st.step < cut ? 'tx-pop' : ''}"><rect x="${x + 8}" y="${222 + j * 0}" width="${c * k - 8}" height="40" rx="6" fill="#FFB3C1" stroke="#E5487A" stroke-width="2.5"/>${ad1T(x + 4 + c * k / 2, c * k < 120 ? 212 - j * 18 : 248, blT(c), { s: 15, th: 1, c: '#C2185B' })}</g>`;
          else if (j === cut && !st.ready) s += `<path d="M${x} 98 V178" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 5"/><g data-t="go" class="ad1-tap p1-bob"><rect x="${x - 34}" y="172" width="68" height="70" fill="#fff" opacity=".01"/>${blScissors(x, 200)}</g>` + ad1T(x - 26, 236, `ตัด ${blT(c)}`, { s: 15, th: 1, c: '#C2185B', a: 'end' }); });
        for (let j = 1; j <= Math.min(st.step, n); j++) s += qzTag(300, 290 + (j - 1) * 34, `${blT(Vv[j - 1])} − ${blT(Cs[j - 1])} = ${blT(Vv[j])}`, { s: 15, ...QZ_GRN, th: 1, w: 380 });
        s += p1Move('p1-bob', p1Art('kid' + (L % 12), 556, 104, 56), -.4); return s; },
      tap(t, st) { if (st.ready || t !== 'go' || st.k >= n) return; st.k++; st.ready = true; sfx.pop && sfx.pop(st.k + 3); },
      onStep(st) { if (st.step < n) st.ready = false; },
      key: () => 'go', solve(st) { st.k = n; st.ready = true; },
      steps: Cs.map((c, j) => ({ ans: blT(Vv[j + 1]), opts: blOptT(Vv[j + 1], wrongs(Vv[j], c)), wide: true })), dots: () => [],
      doneMsg: () => `ถูกต้อง! ${blT(L)}${Cs.map(c => ' − ' + blT(c)).join('')} = ${blT(Vv[n])}` }; },

  /* 88 ปริศนาสูงกว่า เตี้ยกว่า */
  c3Taller(_i, _b, _m, r) { const lv = r.lv || 0;
    const OB = pick([[['เสาธง', 'flag'], ['ต้นมะพร้าว', 'palm'], 'สูง', 'เตี้ย'], [['กระท่อม', 'house'], ['เสาธง', 'flag'], 'สูง', 'เตี้ย'], [['เรือพาย', 'boat'], ['เรือประมง', 'boat'], 'ยาว', 'สั้น'], [['บ้านไม้', 'house'], ['ต้นมะพร้าว', 'palm'], 'สูง', 'เตี้ย']]);
    const W = [OB[2] + 'กว่า', OB[3] + 'กว่า'], A = OB[0][0], B = OB[1][0];
    let K, d, add, t = 0;
    do { t++; K = rnd(2, 6) * 100 + rnd(5, 95); d = rnd(0, 1) * 100 + rnd(15, 95); add = lv === 0 ? true : lv === 1 ? false : Math.random() < .5; }
    while (t < 400 && ((add ? K + d > 900 : K - d < 80) || (lv && (add ? K % 100 + d % 100 < 100 : K % 100 >= d % 100)) || d % 100 === 0));
    const U = add ? K + d : K - d, bigN = add ? B : A;
    /* lv0/1: บอกความยาวของ A แล้ว B สูงกว่า/เตี้ยกว่า A · lv2: “A … ซึ่ง(เตี้ยกว่า|สูงกว่า) B …” — คำว่าเตี้ยกว่าอาจต้องบวก */
    const S1 = `${A}${OB[2]} ${blT(K)}`, S2 = lv < 2 ? `${B}${add ? W[0] : W[1]}${A} ${blT(d)}` : `ซึ่ง${add ? W[1] : W[0]}${B} ${blT(d)}`, Qs = `${B}${OB[2]}เท่าใด`;
    const sentR = `${blT(K)} ${add ? '+' : '−'} ${blT(d)}`, sentW = `${blT(K)} ${add ? '−' : '+'} ${blT(d)}`, sentX = `${blT(d)} − ${blT(K)}`;
    return { ready: true, init() { },
      ask: st => st.done ? `${B}${OB[2]} ${blT(U)}` : st.step === 0 ? `อ่านปริศนา แล้วแตะสิ่งที่${W[0]} (${A} หรือ ${B})` : st.step === 1 ? 'ดูแผนภาพ แล้วเลือกประโยคที่ใช้หาคำตอบ' : Qs,
      hint: st => st.step === 0 ? (lv === 2 ? `“${A}${add ? W[1] : W[0]}${B}” แปลว่า ${add ? B : A}${W[0]}` : `${B}${add ? W[0] : W[1]}${A}`) : st.step === 1 ? (add ? `ไม่รู้ความยาวของสิ่งที่${W[0]} → เอาสองส่วนมารวมกัน (บวก)` : `ไม่รู้ความยาวของสิ่งที่${W[1]} → เอาส่วนที่ต่างออก (ลบ)`) : `${sentR}${add ? ' — เซนติเมตรครบ 100 ทด 1 ม.' : ' — เซนติเมตรไม่พอ กระจาย 1 ม. = 100 ซม.'}`,
      draw(st) { let s = bhSand() + `<rect x="16" y="52" width="568" height="78" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(32, 82, `${S1} ${S2}`, { s: 18, th: 1, a: 'start', c: '#2B2550' }) + ad1T(32, 114, Qs, { s: 18, th: 1, a: 'start', c: '#C2185B' });
        const shown = st.step > 0 || st.done, gy = 300, sc = 100 / Math.max(K, U), hA = K * sc, hB = U * sc;
        [[A, OB[0][1], 86, hA, '#2F7BC0'], [B, OB[1][1], 216, hB, '#E5487A']].forEach(([nm, art, x, hh, col], j) => {
          const sz = shown ? Math.max(44, hh + 14) : 96;
          s += `<g data-t="o${j}" class="ad1-tap"><rect x="${x - 62}" y="146" width="124" height="192" fill="#fff" opacity=".01"/>${p1Art(art, x, gy - 4, sz, { tint: j && art === 'boat' ? ['coral', 'orange'] : null })}</g>` + bhSign(x, 318, 118, nm, { s: 15, th: 1, f: '#FFFDF6', st: col, c: col });
          if (!shown) s += ad1T(x, 176, '?', { s: 28, c: col }); });
        if (shown) { const bx = 370, by = gy - 4, bw = 44;
          s += `<rect x="${bx}" y="${by - hA}" width="${bw}" height="${hA}" fill="#BFDDF7" stroke="#2F7BC0" stroke-width="2.5"/><rect x="${bx + 64}" y="${by - hB}" width="${bw}" height="${hB}" fill="#FFD3DE" stroke="#E5487A" stroke-width="2.5"/>`;
          const lo = Math.min(hA, hB), hi = Math.max(hA, hB), xb = bx + 64 + bw + 20;
          s += `<path d="M${bx} ${by - lo} H${xb}" stroke="#EC7F1E" stroke-width="2" stroke-dasharray="5 4"/><path d="M${xb} ${by - hi} h8 V${by - lo} h-8" fill="none" stroke="#EC7F1E" stroke-width="3"/>` + ad1T(xb + 14, by - (hi + lo) / 2 + 5, blT(d), { s: 13, th: 1, c: '#C46A12', a: 'start' })
            + ad1T(bx - 6, by - hA / 2 + 6, blT(K), { s: 13, th: 1, c: '#1F5F94', a: 'end' }) + ad1T(bx + 64 + bw / 2, by - hB - 8, st.done ? blT(U) : '?', { s: 15, th: 1, c: '#C2185B' });
          if (st.step >= 2 || st.done) s += qzTag(300, 150, sentR + (st.done ? ` = ${blT(U)}` : ' = ?'), { s: 15, ...QZ_GRN, th: 1, w: 380 }); }
        return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: [A, B][+t.slice(1)] }; }, key: () => 'o' + (bigN === A ? 0 : 1),
      steps: [{ ans: bigN, opts: [A, B], wide: true }, { ans: sentR, opts: shuffle([sentR, sentW, sentX]), wide: true, cls: 'bl-long' }, { ans: blT(U), opts: blOptT(U, [add ? U - 100 : U + 100, add ? K - d : K + d]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${sentR} = ${blT(U)}` }; }
});

[[81, 'c3Ruler', 'ไม้บรรทัดหักของปู'], [82, 'c3Shell', 'เปิดเปลือกหอยจับคู่ความยาว'], [83, 'c3Fog', 'ต้นมะพร้าวในหมอก'], [84, 'c3Bridge', 'สะพานข้ามคลอง'], [85, 'c3Route', 'ปูหาทางที่ใกล้ที่สุด'], [86, 'c3Rope', 'ต่อเชือกให้ยาวพอดี'], [87, 'c3Cut', 'ร้านผ้าใบ ตัดแล้วเหลือเท่าไร'], [88, 'c3Taller', 'ปริศนาสูงกว่า เตี้ยกว่า']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C3.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
