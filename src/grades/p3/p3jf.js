/* =========================================================
   v394 แบบฝึกหัดเสริม (เกมเชาวน์) ป.3 บทที่ 6 เศษส่วน (ด่าน 1361–1370) · ธีมป่าดิบชื้น · Q.addPlay · คำนำหน้า j3f · ชนิดเกม c3f*
   1361 c3fShade  ระบายทุเรียน/แถบให้ได้เศษส่วน · ด่านยาก ให้ส่วนที่ “ไม่ระบาย” เป็นเศษส่วนที่บอก
   1362 c3fSet    ตะกร้าผลไม้: แตะผลไม้ชนิดหนึ่ง → เป็นเศษเท่าไรของทั้งหมด · ระบายลูกโป่ง 3/5 · รูปไหนแบ่งเท่ากันจริง (หลอกแบ่งไม่เท่า)
   1363 c3fCmp    ไหน้ำผึ้งตัวส่วนเท่ากัน: อันไหนมากกว่า → เครื่องหมาย · มากที่สุดในสามอัน · ใบไม้บังตัวเศษ แตะทุกเลขที่เป็นไปได้
   1364 c3fLine   กบบนใบบัวเส้น 0–1: แตะใบบัวของเศษส่วน · เรียงน้อยไปมาก/มากไปน้อย (ตัวส่วนเท่ากัน)
   1365 c3fNum    เค้กแบ่งชิ้น ตัวเศษเท่ากัน: 1/3 กับ 1/5 ชิ้นไหนใหญ่กว่า (หลอก 5 มากกว่า 3) · น้อยที่สุดในสามอัน
   1366 c3fNumOrd เรียงเศษส่วนที่ตัวเศษเท่ากัน
   1367 c3fAdd    เทน้ำมะม่วงเพิ่มทีละส่วน → ผลบวก (หลอกบวกตัวส่วน) · หาส่วนที่ต้องเติม
   1368 c3fSub    กินเค้กทีละชิ้น → ผลลบ · 1 − เศษส่วน · หาส่วนที่กินไป
   1369 c3fWord1 / 1370 c3fWord2  โจทย์: แต่ละคนระบายส่วนของตัวเองบนพิซซ่าป่า แล้วหารวม / เหลือ
   ไฟล์นี้อยู่หลัง p3fd.js
   ========================================================= */
const J3F_C = ['#FFD25A', '#7BC67E', '#FF9EC4', '#6EC6F0', '#B79CF2'];
const j3fR = (n, d) => `เศษ${thaiWords(n)}ส่วน${thaiWords(d)}`;
const j3fS = (n, d) => `${n}/${d}`;
const j3fFr = (x, y, n, d, s = 30, c = '#2B2550') => ad1T(x, y - s * .2, n, { s, c }) + `<path d="M${x - s * .55} ${y} H${x + s * .55}" stroke="${c}" stroke-width="${s * .1}" stroke-linecap="round"/>` + ad1T(x, y + s * .95, d, { s, c });
const j3fOpts = (ans, wr) => ({ ans, opts: shuffle([ans, ...[...new Set(wr)].filter(w => w !== ans)].slice(0, 3)), wide: true });
/* วงกลมแบ่ง d ส่วน · F = {i: สี} · o.tap = แตะชิ้นได้ */
function j3fPie(cx, cy, R, d, F, o = {}) { let s = `<circle cx="${cx}" cy="${cy}" r="${R + 4}" fill="#8A6D1E"/>`;
  for (let i = 0; i < d; i++) { const a = (i * 360 / d - 90) * Math.PI / 180, b = ((i + 1) * 360 / d - 90) * Math.PI / 180, p = d === 1 ? `<circle cx="${cx}" cy="${cy}" r="${R}"` : `<path d="M${cx} ${cy} L${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)} A${R} ${R} 0 ${360 / d > 180 ? 1 : 0} 1 ${(cx + R * Math.cos(b)).toFixed(1)} ${(cy + R * Math.sin(b)).toFixed(1)}Z"`;
    s += `<g${o.tap ? ` data-t="${o.tap}${i}" class="ad1-tap"` : ''}>${p} fill="${F[i] || o.bg || '#FFFBEA'}" stroke="#8A6D1E" stroke-width="2.5"/></g>`; } return s; }
/* แถบแบ่ง d ส่วน */
function j3fBar(x, y, w, h, d, F, o = {}) { let s = ''; for (let i = 0; i < d; i++) s += `<g${o.tap ? ` data-t="${o.tap}${i}" class="ad1-tap"` : ''}><rect x="${x + i * w / d}" y="${y}" width="${w / d}" height="${h}" fill="${F[i] || o.bg || '#FFFBEA'}" stroke="${o.st || '#8A6D1E'}" stroke-width="2.5"/></g>`; return s; }
const j3fSet = (k, c) => Object.fromEntries([...Array(k).keys()].map(i => [i, c]));
const j3fPair = (dlo = 4, dhi = 9) => { const d = rnd(dlo, dhi); let a = rnd(1, d - 1), b = rnd(1, d - 1); while (b === a) b = rnd(1, d - 1); return [a, b, d]; };

Object.assign(AD1_GEN, Object.fromEntries(['c3fShade', 'c3fSet', 'c3fCmp', 'c3fLine', 'c3fNum', 'c3fNumOrd', 'c3fAdd', 'c3fSub', 'c3fWord1', 'c3fWord2'].map(k => [k, i => [i, 0, i % 3]])));

/* เรียงเศษส่วน: same = 'd' ตัวส่วนเท่ากัน | 'n' ตัวเศษเท่ากัน */
function j3fOrderGame(same, r) { const lv = r.lv || 0, asc = lv !== 1; let F = [];
  if (same === 'd') { const d = rnd(6, 12); while (F.length < 4) { const n = rnd(1, d); if (!F.some(f => f[0] === n)) F.push([n, d]); } }
  else { const n = rnd(1, 4); while (F.length < 4) { const d = rnd(n + 1, 12); if (!F.some(f => f[1] === d)) F.push([n, d]); } }
  const ord = [0, 1, 2, 3].sort((a, b) => asc ? F[a][0] / F[a][1] - F[b][0] / F[b][1] : F[b][0] / F[b][1] - F[a][0] / F[a][1]), col = pick(J3F_C);
  return { ready: false, init(st) { st.on = []; },
    ask: st => st.win ? 'ถูกต้อง!' : `แตะเศษส่วนเรียงจาก${asc ? 'น้อยไปมาก' : 'มากไปน้อย'} (${st.on.length}/4)`,
    hint: () => same === 'd' ? 'ตัวส่วนเท่ากัน → ตัวเศษมากกว่า มีค่ามากกว่า' : 'ตัวเศษเท่ากัน → ตัวส่วนมาก ชิ้นเล็ก มีค่าน้อยกว่า',
    draw(st) { let s = j3Bg({ trees: false }); F.forEach(([n, d], j) => { const x = 78 + j * 148, rk = st.on.indexOf(j), on = rk >= 0 || st.win;
        s += j3Card(st.win ? '' : 'c' + j, x - 66, 40, 132, 236, on, j3fFr(x, 96, n, d, 32) + (lv === 2 ? '' : j3fBar(x - 54, 190, 108, 40, d, j3fSet(n, col), { st: '#8A6D1E' })) + (on ? qzTag(x, 262, rk >= 0 ? rk + 1 : ord.indexOf(j) + 1, { s: 15, ...QZ_GRN, w: 34 }) : '')); });
      return s + (lv === 2 ? ad1T(300, 312, 'ไม่มีรูปช่วยแล้ว — คิดจากตัวเลข', { s: 15, th: 1, c: '#6B3E12' }) : ''); },
    tap(id, st) { if (st.win) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (j !== ord[st.on.length]) return { bad: `${j3fS(...F[j])} ยังไม่ใช่ลำดับนี้ — ${same === 'd' ? 'ดูตัวเศษ' : 'ตัวส่วนมาก ชิ้นยิ่งเล็ก'}` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === 4) st.win = true; },
    key: st => 'c' + ord[st.on.length], solve(st) { st.on = ord.slice(); st.win = true; }, steps: [], dots: () => [], doneMs: 1800, revealMsg: () => ord.map(j => j3fS(...F[j])).join(' '), doneMsg: () => `ถูกต้อง! ${ord.map(j => j3fS(...F[j])).join(asc ? ' < ' : ' > ')}` }; }

/* โจทย์พิซซ่าป่า: แต่ละคนแตะระบายชิ้นของตัวเอง */
function j3fWordGame(kind, r) { const lv = r.lv || 0, [n1, n2] = shuffle(BTM_NM.slice()), d = pick([6, 8, 10, 12]); let a = rnd(1, d / 2 - 1), b = rnd(1, d / 2 - 1); if (a === b) b = a + 1 > d / 2 - 1 ? a - 1 || 1 : a + 1;
  const thing = pick(['พิซซ่าสับปะรด', 'ขนมเค้กกล้วย', 'ทุเรียนกวน']), P = [[n1, a, J3F_C[1]], [n2, b, J3F_C[2]]];
  const L = kind === 1 ? [`${thing} 1 ถาด แบ่งเป็น ${d} ชิ้นเท่า ๆ กัน ${n1}กิน ${a}/${d} ถาด ${n2}กิน ${b}/${d} ถาด`, lv === 2 ? `ใครกินมากกว่า มากกว่ากันเท่าไร` : 'สองคนกินรวมกันเท่าไร'] : [`${thing} 1 ถาด แบ่งเป็น ${d} ชิ้นเท่า ๆ กัน ${n1}กิน ${a}/${d} ถาด ${n2}กิน ${b}/${d} ถาด`, lv === 2 ? `ถ้า${n1}กินอีก 1/${d} ถาด จะเหลือเท่าไร` : 'เหลือเท่าไร'];
  const big = a > b ? 0 : 1, ans = kind === 1 ? (lv === 2 ? Math.abs(a - b) : a + b) : d - a - b - (lv === 2 ? 1 : 0);
  return { ready: false, init(st) { st.F = {}; st.p = 0; },
    ask: st => !st.ready ? `แตะชิ้น${thing}ที่${P[st.p][0]}กิน (${Object.values(st.F).filter(c => c === P[st.p][2]).length}/${P[st.p][1]})` : st.done ? `${j3fS(ans, d)}` : L[1],
    hint: st => !st.ready ? `${P[st.p][0]}กิน ${P[st.p][1]} ชิ้น` : kind === 1 ? (lv === 2 ? `${j3fS(Math.max(a, b), d)} − ${j3fS(Math.min(a, b), d)}` : `${j3fS(a, d)} + ${j3fS(b, d)}`) : `${d}/${d} − ${a + b + (lv === 2 ? 1 : 0)}/${d}`,
    draw(st) { let s = j3Bg({ trees: false }) + `<rect x="12" y="8" width="576" height="66" rx="12" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(300, 34, L[0], { s: 14, th: 1 }) + ad1T(300, 60, L[1], { s: 15, th: 1, c: '#C2185B' });
      s += j3fPie(220, 200, 112, d, st.F, { tap: st.ready ? '' : 's' });
      P.forEach(([nm, k, c], i) => { s += `<rect x="388" y="${116 + i * 58}" width="28" height="28" rx="6" fill="${c}" stroke="#4A3F75" stroke-width="2"/>` + ad1T(426, 137 + i * 58, `${nm} ${j3fS(k, d)}`, { s: 16, th: 1, a: 'start' }); });
      if (kind === 2 && st.ready) s += `<rect x="388" y="232" width="28" height="28" rx="6" fill="#FFFBEA" stroke="#4A3F75" stroke-width="2"/>` + ad1T(426, 253, 'ที่เหลือ', { s: 16, th: 1, a: 'start' });
      return s; },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1), c = P[st.p][2]; if (st.F[i]) return { bad: 'ชิ้นนี้มีคนกินไปแล้ว — เลือกชิ้นอื่น' }; st.F[i] = c; sfx.pop && sfx.pop(4);
      if (Object.values(st.F).filter(x => x === c).length === P[st.p][1]) { if (st.p === 1) st.ready = true; else st.p++; } },
    key: st => 's' + [...Array(d).keys()].find(i => !st.F[i]), solve(st) { st.F = {}; for (let i = 0; i < a; i++) st.F[i] = P[0][2]; for (let i = a; i < a + b; i++) st.F[i] = P[1][2]; st.p = 1; st.ready = true; },
    steps: lv === 2 && kind === 1 ? [{ ans: P[big][0], opts: [n1, n2], wide: true }, j3fOpts(j3fS(ans, d), [j3fS(a + b, d), j3fS(ans, 0 + d * 2), j3fS(ans + 1, d)])] : [j3fOpts(j3fS(ans, d), kind === 1 ? [j3fS(a + b, d + d), j3fS(a + b + 1, d), j3fS(d - a - b, d)] : [j3fS(a + b, d), j3fS(ans, d - a - b || d + 1), j3fS(ans + 1, d)])], dots: () => [],
    doneMsg: () => `ถูกต้อง! ${j3fS(ans, d)} ถาด` }; }

Object.assign(AD1_GAMES, {
  /* 1361 ระบายเศษส่วน */
  c3fShade(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 1 ? rnd(5, 10) : rnd(4, 8), n = rnd(1, d - 1), tgt = lv === 2 ? d - n : n, col = pick(J3F_C);
    return { ready: false, init(st) { st.F = {}; },
      ask: st => !st.ready ? (lv === 2 ? `ระบายให้ส่วนที่ “ไม่ได้ระบาย” เป็น ${j3fS(n, d)} แล้วแตะ “เสร็จ”` : `แตะระบาย${lv === 1 ? 'แถบ' : 'ทุเรียน'}ให้ได้ ${j3fS(n, d)} แล้วแตะ “เสร็จ”`) : st.done ? 'ถูกต้อง!' : lv === 0 ? 'ส่วนที่ไม่ได้ระบายเป็นเศษส่วนเท่าใด' : lv === 1 ? `${j3fS(n, d)} อ่านว่าอย่างไร` : 'ส่วนที่ระบายเป็นเศษส่วนเท่าใด',
      hint: st => !st.ready ? (lv === 2 ? `ไม่ระบาย ${n} ส่วน → ระบาย ${d} − ${n} = ${tgt} ส่วน` : `ตัวส่วน ${d} = แบ่ง ${d} ส่วน · ตัวเศษ ${n} = ระบาย ${n} ส่วน`) : 'นับส่วนที่ต้องการ เป็นตัวเศษ · ส่วนทั้งหมดเป็นตัวส่วน',
      draw(st) { let s = j3Bg({ trees: false }) + (lv === 1 ? j3fBar(70, 120, 460, 90, d, st.F, { tap: st.ready ? '' : 's' }) : j3fPie(230, 180, 122, d, st.F, { tap: st.ready ? '' : 's' })) + (lv === 1 ? '' : p1Art('durian', 230, 64, 40));
        s += (lv === 1 ? j3fFr(300, 270, n, d, 30, '#C2185B') : j3fFr(470, 120, n, d, 40, '#C2185B') + (lv === 2 ? ad1T(470, 214, '(ส่วนที่ไม่ระบาย)', { s: 14, th: 1, c: '#6B3E12' }) : '')); if (!st.ready) s += bvlBtn('ok', lv === 1 ? 470 : 410, lv === 1 ? 276 : 246, 120, 52, 'เสร็จ', '#1E9C70', 19); return s; },
      tap(id, st) { if (st.ready) return; if (id === 'ok') { const k = Object.keys(st.F).length; if (k !== tgt) return { bad: `ระบายไว้ ${k} ส่วน — ${lv === 2 ? `ต้องเหลือไม่ระบาย ${n} ส่วน` : `ต้องระบาย ${n} ส่วน`}` }; st.ready = true; sfx.pop && sfx.pop(6); return; }
        const i = +id.slice(1); if (st.F[i]) delete st.F[i]; else st.F[i] = col; sfx.pop && sfx.pop(3); },
      key: st => { const k = Object.keys(st.F).length; return k === tgt ? 'ok' : k < tgt ? 's' + [...Array(d).keys()].find(i => !st.F[i]) : 's' + Object.keys(st.F)[0]; }, solve(st) { st.F = j3fSet(tgt, col); st.ready = true; },
      steps: [lv === 0 ? j3fOpts(j3fS(d - n, d), [j3fS(n, d), j3fS(d - n, n || 1), j3fS(n, d - n)]) : lv === 1 ? { ans: j3fR(n, d), opts: shuffle([j3fR(n, d), j3fR(d, n), j3fR(d - n, d)].filter((v, i, a) => a.indexOf(v) === i)), wide: true } : j3fOpts(j3fS(tgt, d), [j3fS(n, d), j3fS(tgt, n), j3fS(d, tgt)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3fS(n, d)} อ่านว่า ${j3fR(n, d)}` }; },

  /* 1362 ตะกร้าผลไม้ / แบ่งเท่ากันจริงไหม */
  c3fSet(_i, _b, _m, r) { const lv = r.lv || 0, FR = shuffle([['mango', 'มะม่วง'], ['rambutan', 'เงาะ'], ['orange', 'ส้ม'], ['apple', 'แอปเปิล']]), d = rnd(5, 9), n = rnd(2, d - 2), items = shuffle([...Array(n).fill(0), ...Array(d - n).fill(1)]), col = pick(J3F_C);
    const SH = lv === 2 ? shuffle([['ok', 1], ['uneq', 0], ['uneq2', 0]]) : [], dd = pick([4, 3]);
    return { ready: false, init(st) { st.on = []; },
      ask: st => lv === 0 ? (!st.ready ? `แตะ${FR[0][1]}ทุกผลในตะกร้า (${st.on.length})` : st.done ? `${FR[0][1]} ${j3fS(n, d)} ของผลไม้ทั้งหมด` : `${FR[0][1]}เป็นเศษส่วนเท่าใดของผลไม้ทั้งหมด`) : lv === 1 ? (!st.ready ? `ระบายลูกโป่ง ${j3fS(n, d)} ของทั้งหมด แล้วแตะ “เสร็จ”` : st.done ? 'ถูกต้อง!' : 'ลูกโป่งที่ไม่ได้ระบายเป็นเศษส่วนเท่าใด')
        : !st.ready ? `รูปไหนระบายแสดง 1/${dd} ได้ถูกต้อง (แตะ)` : st.done ? 'ต้องแบ่งเป็นส่วนเท่า ๆ กันก่อน' : 'ทำไมรูปอื่นจึงไม่ใช่',
      hint: () => lv === 2 ? 'เศษส่วนต้องแบ่งทั้งหมดเป็นส่วนที่เท่ากัน' : 'ตัวส่วน = จำนวนทั้งหมด · ตัวเศษ = จำนวนที่สนใจ',
      draw(st) { let s = j3Bg({ trees: false });
        if (lv === 0) { s += `<path d="M90 140 H510 L470 300 H130Z" fill="#C98A4B" stroke="#6B3E12" stroke-width="3"/>`; items.forEach((k, i) => { const x = 130 + (i % 5) * 84, y = 180 + Math.floor(i / 5) * 70, on = st.on.includes(i) || st.ready && k === 0; s += `<g${st.ready ? '' : ` data-t="f${i}" class="ad1-tap"`}><circle cx="${x}" cy="${y - 20}" r="34" fill="${on ? '#FFE08A' : 'transparent'}"/>${p1Art(FR[k][0], x, y, 58)}</g>`; }); return s; }
        if (lv === 1) { for (let i = 0; i < d; i++) { const x = 90 + (i % 5) * 104, y = 110 + Math.floor(i / 5) * 120, on = st.on.includes(i); s += `<g${st.ready ? '' : ` data-t="b${i}" class="ad1-tap"`}><path d="M${x} ${y + 40} q-6 20 4 40" stroke="#8A6D1E" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="34" ry="42" fill="${on ? col : '#fff'}" stroke="#4A3F75" stroke-width="3"/></g>`; }
          s += j3fFr(560, 120, n, d, 30, '#C2185B'); if (!st.ready) s += bvlBtn('ok', 490, 276, 100, 50, 'เสร็จ', '#1E9C70', 18); return s; }
        SH.forEach(([k, ok], j) => { const x = 104 + j * 196, y = 70, on = st.ready && ok; let pic = '';
          if (k === 'ok') pic = dd === 4 ? j3fBar(x - 80, y + 60, 160, 90, 4, { 0: col }) : j3fPie(x, y + 105, 72, 3, { 0: col });
          else if (k === 'uneq') pic = `<rect x="${x - 80}" y="${y + 60}" width="160" height="90" fill="#FFFBEA" stroke="#8A6D1E" stroke-width="2.5"/><rect x="${x - 80}" y="${y + 60}" width="${dd === 4 ? 24 : 34}" height="90" fill="${col}" stroke="#8A6D1E" stroke-width="2.5"/>` + [1, 2, 3].slice(0, dd - 1).map(t => `<path d="M${x - 80 + (dd === 4 ? [24, 70, 120][t - 1] : [34, 100][t - 1])} ${y + 60} v90" stroke="#8A6D1E" stroke-width="2.5"/>`).join('');
          else pic = `<rect x="${x - 80}" y="${y + 60}" width="160" height="90" fill="#FFFBEA" stroke="#8A6D1E" stroke-width="2.5"/><path d="M${x - 80} ${y + 60} L${x + 80} ${y + 150}" stroke="#8A6D1E" stroke-width="2.5"/>` + (dd === 4 ? `<path d="M${x} ${y + 60} V${y + 150}" stroke="#8A6D1E" stroke-width="2.5"/>` : '') + `<path d="M${x - 80} ${y + 60} L${x + 80} ${y + 150} L${x - 80} ${y + 150}Z" fill="${col}" opacity=".9"/>`;
          s += j3Card(st.ready ? '' : 'k' + j, x - 92, y, 184, 230, on, pic + ad1T(x, y + 204, ['รูป ก', 'รูป ข', 'รูป ค'][j], { s: 16, th: 1 })); }); return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1);
        if (lv === 0) { if (st.on.includes(i)) return; if (items[i] !== 0) return { bad: `ผลนี้คือ${FR[1][1]}` }; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === n) st.ready = true; return; }
        if (lv === 1) { if (id === 'ok') { if (st.on.length !== n) return { bad: `ระบายไว้ ${st.on.length} ลูก ต้องระบาย ${n} ลูกจาก ${d} ลูก` }; st.ready = true; sfx.pop && sfx.pop(6); return; } st.on.includes(i) ? st.on.splice(st.on.indexOf(i), 1) : st.on.push(i); sfx.pop && sfx.pop(3); return; }
        if (!SH[i][1]) return { bad: 'รูปนี้แบ่งเป็นส่วนที่ไม่เท่ากัน จึงไม่ใช่เศษส่วนนี้' }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: st => lv === 0 ? 'f' + items.findIndex((k, i) => k === 0 && !st.on.includes(i)) : lv === 1 ? (st.on.length === n ? 'ok' : st.on.length < n ? 'b' + [...Array(d).keys()].find(i => !st.on.includes(i)) : 'b' + st.on[0]) : 'k' + SH.findIndex(x => x[1]), solve(st) { st.on = lv === 1 ? [...Array(n).keys()] : items.map((k, i) => k === 0 ? i : -1).filter(i => i >= 0); st.ready = true; },
      steps: [lv === 0 ? j3fOpts(j3fS(n, d), [j3fS(n, d - n), j3fS(d - n, d), j3fS(d, n)]) : lv === 1 ? j3fOpts(j3fS(d - n, d), [j3fS(n, d), j3fS(d - n, n), j3fS(n, d - n)]) : { ans: 'แบ่งไม่เท่ากัน', opts: ['แบ่งไม่เท่ากัน', 'ระบายสีผิด', 'รูปเล็กเกินไป'], wide: true }], dots: () => [], doneMsg: () => lv === 2 ? 'ถูกต้อง! เศษส่วนต้องแบ่งเป็นส่วนเท่า ๆ กัน' : `ถูกต้อง! ${j3fS(n, d)}` }; },

  /* 1363 ไหน้ำผึ้ง ตัวส่วนเท่ากัน */
  c3fCmp(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(5, 10); let N = []; while (N.length < (lv === 1 ? 3 : 2)) { const n = rnd(1, d - 1); if (!N.includes(n)) N.push(n); }
    const mx = N.indexOf(Math.max(...N)), h = rnd(3, d - 3), ok = [...Array(10).keys()].filter(x => x > h && x < d), col = '#E3A21C';
    return { ready: false, init(st) { st.on = []; },
      ask: st => lv < 2 ? (!st.ready ? `ไหไหนมีน้ำผึ้งมากที่สุด (แตะ)` : st.done ? 'ถูกต้อง!' : `${j3fS(N[0], d)} … ${j3fS(N[1], d)} เติมเครื่องหมาย`) : st.win ? 'ถูกต้อง!' : `ใบไม้บังตัวเศษ: □/${d} > ${j3fS(h, d)} และ □ น้อยกว่า ${d} — แตะทุกเลขที่ใช้ได้ (${st.on.length}/${ok.length})`,
      hint: () => 'ตัวส่วนเท่ากัน → ดูตัวเศษ ตัวเศษมากกว่า มีค่ามากกว่า', draw(st) { let s = j3Bg({ trees: false });
        if (lv < 2) { N.forEach((n, j) => { const x = N.length === 2 ? 180 + j * 240 : 110 + j * 190, on = st.ready && j === mx; s += j3Card(st.ready ? '' : 'j' + j, x - 80, 30, 160, 270, on, `<path d="M${x - 50} 90 Q${x - 60} 250 ${x - 40} 260 H${x + 40} Q${x + 60} 250 ${x + 50} 90Z" fill="#FFF8E6" stroke="#8A5A2E" stroke-width="3"/>` + [...Array(d).keys()].map(i => `<rect x="${x - 44}" y="${252 - (i + 1) * 156 / d}" width="88" height="${156 / d}" fill="${i < n ? col : 'none'}" stroke="#E8C48F" stroke-width="1"/>`).join('') + j3fFr(x, 58, n, d, 22)); }); return s; }
        s += j3fFr(300, 76, h, d, 30) + ad1T(230, 86, '□/' + d + '  >', { s: 26, a: 'end' }); for (let x = 0; x < 10; x++) { const on = st.on.includes(x) || st.win && ok.includes(x); s += j3Card('g' + x, 52 + x * 50, 200, 44, 44, on, ad1T(74 + x * 50, 230, x, { s: 22 })); } return s + p1Art('leaf', 180, 96, 40); },
      tap(id, st) { if (lv < 2) { if (st.ready) return; const j = +id.slice(1); if (j !== mx) return { bad: `${j3fS(N[j], d)} ยังไม่มากที่สุด — ดูตัวเศษ` }; st.ready = true; sfx.pop && sfx.pop(6); return; }
        if (st.win) return; const x = +id.slice(1); if (st.on.includes(x)) return; if (!ok.includes(x)) return { bad: x <= h ? `${j3fS(x, d)} ไม่มากกว่า ${j3fS(h, d)}` : `□ ต้องน้อยกว่า ${d}` }; st.on.push(x); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === ok.length) st.win = true; },
      key: st => lv < 2 ? 'j' + mx : 'g' + ok.find(x => !st.on.includes(x)), solve(st) { st.on = ok.slice(); lv < 2 ? st.ready = true : st.win = true; },
      steps: lv < 2 ? [{ ans: N[0] > N[1] ? '>' : '<', opts: ['>', '<', '='], wide: false }] : [], dots: () => [], doneMs: 1800, revealMsg: () => ok.join(' '), doneMsg: () => lv < 2 ? `ถูกต้อง! ${j3fS(N[0], d)} ${N[0] > N[1] ? '>' : '<'} ${j3fS(N[1], d)}` : `ถูกต้อง! □ = ${ok.join(', ')}` }; },

  /* 1364 กบบนใบบัว 0–1 */
  c3fLine(_i, _b, _m, r) { const lv = r.lv || 0; if (lv > 0) return j3fOrderGame('d', { lv: lv === 1 ? 0 : 1 }); const d = rnd(4, 10), n = rnd(1, d - 1), X = i => 60 + i * 480 / d;
    return { ready: false, init() { },
      ask: st => !st.ready ? `กบต้องไปที่ใบบัว ${j3fS(n, d)} — แตะใบบัว` : st.done ? 'ถูกต้อง!' : `${j3fS(n, d)} อยู่ห่างจาก 1 กี่ช่อง`,
      hint: () => `เส้นจาก 0 ถึง 1 แบ่ง ${d} ช่องเท่ากัน · นับจาก 0 ไป ${n} ช่อง`,
      draw(st) { let s = j3Bg({ trees: false }) + `<path d="M0 150 Q300 130 600 150 V300 H0Z" fill="#6EC6E8"/><path d="M50 220 H550" stroke="#2F7BC0" stroke-width="3"/>`;
        for (let i = 0; i <= d; i++) { const on = st.ready && i === n; s += `<g${i === 0 || i === d || st.ready ? '' : ` data-t="p${i}" class="ad1-tap"`}><ellipse cx="${X(i)}" cy="220" rx="${Math.min(22, 220 / d)}" ry="12" fill="${on ? '#FFE08A' : '#5FAE48'}" stroke="${on ? '#E5A92E' : '#2E7D32'}" stroke-width="2.5"/></g>`; }
        s += ad1T(X(0), 262, '0', { s: 20 }) + ad1T(X(d), 262, '1', { s: 20 }) + (st.ready ? j3fFr(X(n), 262, n, d, 18, '#C2185B') : '') + `<g class="tx-pop">${p1Art('frog', X(st.ready ? n : 0), 212, 38)}</g>`; return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== n) return { bad: `ใบบัวนี้คือ ${j3fS(i, d)}` }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'p' + n, solve(st) { st.ready = true; }, steps: [bvlNum(d - n, [n, d, d - n + 1], 20)], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3fS(n, d)} อีก ${d - n} ช่องถึง 1` }; },

  /* 1365 เค้กแบ่งชิ้น ตัวเศษเท่ากัน */
  c3fNum(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 0 ? 1 : rnd(2, 3); let D = []; while (D.length < (lv === 2 ? 3 : 2)) { const d = rnd(n + 1, 10); if (!D.includes(d)) D.push(d); }
    const want = lv === 2 ? 'min' : 'max', tg = D.indexOf(want === 'max' ? Math.min(...D) : Math.max(...D)), col = '#FF9EC4';
    return { ready: false, init() { },
      ask: st => !st.ready ? `เค้กก้อนเท่ากัน แบ่งชิ้นเท่า ๆ กัน — ${D.map(d => j3fS(n, d)).join(' , ')} อันไหน${want === 'max' ? 'มากกว่า' : 'น้อยที่สุด'} (แตะ)` : st.done ? 'ถูกต้อง!' : `${j3fS(n, D[0])} … ${j3fS(n, D[1])} เติมเครื่องหมาย`,
      hint: () => 'ตัวเศษเท่ากัน → ตัวส่วนน้อย แบ่งน้อยชิ้น ชิ้นใหญ่กว่า',
      draw(st) { let s = j3Bg({ trees: false }); D.forEach((d, j) => { const x = D.length === 2 ? 170 + j * 260 : 110 + j * 190, on = st.ready && j === tg;
          s += j3Card(st.ready ? '' : 'c' + j, x - 88, 40, 176, 250, on, j3fBar(x - 70, 120, 140, 70, d, j3fSet(n, col), { st: '#C2185B' }) + j3fFr(x, 236, n, d, 26)); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (j !== tg) return { bad: `${j3fS(n, D[j])} — แบ่ง ${D[j]} ชิ้น ชิ้น${want === 'max' ? 'เล็กกว่า' : 'ใหญ่กว่า'}` }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'c' + tg, solve(st) { st.ready = true; }, steps: [{ ans: D[0] < D[1] ? '>' : '<', opts: ['>', '<', '='], wide: false }], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3fS(n, D[0])} ${D[0] < D[1] ? '>' : '<'} ${j3fS(n, D[1])}` }; },

  c3fNumOrd: (_i, _b, _m, r) => j3fOrderGame('n', r),

  /* 1367 เทน้ำมะม่วง (บวก) */
  c3fAdd(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(5, 9), a = rnd(1, d - 3), b = rnd(1, d - a - 1), sum = a + b, col = '#FFB534';
    const G = (x, f, id, ttl) => `<path d="M${x - 50} 80 L${x - 40} 280 H${x + 40} L${x + 50} 80" fill="#fff" stroke="#4A3F75" stroke-width="3"/>` + [...Array(d).keys()].map(i => `<g${id ? ` data-t="${id}${i}" class="ad1-tap"` : ''}><rect x="${x - 42}" y="${278 - (i + 1) * 194 / d}" width="84" height="${194 / d}" fill="${i < f ? col : 'transparent'}"/></g><path d="M${x - 46} ${278 - (i + 1) * 194 / d} h92" stroke="#C9C3E3" stroke-width="1.5"/>`).join('') + ad1T(x, 310, ttl, { s: 18, th: 1 });
    return { ready: false, init(st) { st.k = 0; },
      ask: st => lv < 2 ? (!st.ready ? `เทน้ำจากแก้ว ข ลงแก้ว ก ทีละส่วน — แตะน้ำในแก้ว ข (${st.k}/${b})` : st.done ? `${j3fS(a, d)} + ${j3fS(b, d)} = ${j3fS(sum, d)}` : 'แก้ว ก มีน้ำมะม่วงเท่าใดของแก้ว') : !st.ready ? `แก้วมี ${j3fS(a, d)} ต้องการ ${j3fS(sum, d)} — แตะเติมทีละส่วนจนพอดี (เติมแล้ว ${st.k})` : st.done ? `${j3fS(a, d)} + ${j3fS(b, d)} = ${j3fS(sum, d)}` : 'เติมไปเท่าใด',
      hint: () => 'ตัวส่วนเท่ากัน → บวกตัวเศษ ตัวส่วนเท่าเดิม',
      draw(st) { let s = j3Bg({ trees: false });
        if (lv < 2) { s += G(170, a + st.k, '', `แก้ว ก ${j3fS(a, d)}`) + G(430, b - st.k, st.ready ? '' : 'w', `แก้ว ข ${j3fS(b, d)}`) + `<path d="M260 160 H340" stroke="#E5487A" stroke-width="5" marker-end=""/><path d="M330 148 L346 160 L330 172" fill="none" stroke="#E5487A" stroke-width="5"/>`; return s; }
        s += G(300, a + st.k, st.ready ? '' : 'w', `เป้าหมาย ${j3fS(sum, d)}`) + `<path d="M232 ${278 - sum * 194 / d} H368" stroke="#E5487A" stroke-width="3" stroke-dasharray="8 5"/>`; if (!st.ready) s += bvlBtn('ok', 430, 220, 130, 52, 'พอดีแล้ว', '#1E9C70', 17); return s; },
      tap(id, st) { if (st.ready) return; if (lv < 2) { if (+id.slice(1) >= b - st.k) return { bad: 'ช่องนี้ในแก้ว ข ว่างแล้ว — แตะส่วนที่ยังมีน้ำ' }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === b) st.ready = true; return; }
        if (id === 'ok') { if (a + st.k !== sum) return { bad: `ตอนนี้ ${j3fS(a + st.k, d)} ยังไม่ใช่ ${j3fS(sum, d)}` }; st.ready = true; sfx.pop && sfx.pop(6); return; }
        if (a + st.k >= sum) return { bad: 'เกินเส้นเป้าหมายแล้ว — แตะ “พอดีแล้ว” เมื่อถึงเส้น' }; st.k++; sfx.pop && sfx.pop(st.k + 3); },
      key: st => lv < 2 ? 'w' + (b - st.k - 1) : a + st.k < sum ? 'w' + (a + st.k) : 'ok', solve(st) { st.k = b; st.ready = true; },
      steps: [lv < 2 ? j3fOpts(j3fS(sum, d), [j3fS(sum, d + d), j3fS(sum + 1, d), j3fS(sum, d - 1)]) : j3fOpts(j3fS(b, d), [j3fS(sum, d), j3fS(b, d - b), j3fS(b + 1, d)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3fS(a, d)} + ${j3fS(b, d)} = ${j3fS(sum, d)}` }; },

  /* 1368 กินเค้ก (ลบ) */
  c3fSub(_i, _b, _m, r) { const lv = r.lv || 0, d = rnd(5, 10), a = lv === 1 ? d : rnd(3, d - 1), b = rnd(1, a - 1), col = '#FF9EC4';
    return { ready: false, init(st) { st.e = []; },
      ask: st => lv < 2 ? (!st.ready ? `มีเค้ก ${lv === 1 ? '1 ก้อน' : j3fS(a, d) + ' ก้อน'} — กินไป ${j3fS(b, d)} ก้อน แตะชิ้นที่กิน (${st.e.length}/${b})` : st.done ? `เหลือ ${j3fS(a - b, d)}` : 'เหลือเค้กเท่าใด') : !st.ready ? `มีเค้ก ${j3fS(a, d)} ก้อน ตอนนี้เหลือ ${j3fS(a - b, d)} ก้อน — แตะชิ้นที่ถูกกินไปให้ครบ` : st.done ? `กินไป ${j3fS(b, d)}` : 'กินไปเท่าใด',
      hint: () => lv === 1 ? `1 ก้อน = ${d}/${d}` : 'ตัวส่วนเท่ากัน → ลบตัวเศษ ตัวส่วนเท่าเดิม',
      draw(st) { const F = {}; for (let i = 0; i < a; i++) F[i] = st.e.includes(i) ? '#E8DDB5' : col; let s = j3Bg({ trees: false }) + j3fPie(230, 175, 125, d, F, { tap: st.ready ? '' : 'c' }) + st.e.map(i => { const m = ((i + .5) * 360 / d - 90) * Math.PI / 180; return `<path d="M${230 + 80 * Math.cos(m) - 10} ${175 + 80 * Math.sin(m) - 10} l20 20 M${230 + 80 * Math.cos(m) + 10} ${175 + 80 * Math.sin(m) - 10} l-20 20" stroke="#8A5A2E" stroke-width="3"/>`; }).join('');
        s += j3fFr(470, 110, a, d, 30) + ad1T(470, 186, lv === 1 ? '(1 ก้อน)' : 'ตอนแรก', { s: 14, th: 1, c: '#6B3E12' }) + (lv === 2 ? j3fFr(470, 236, a - b, d, 24, '#1E7A55') + ad1T(470, 300, 'เหลือ', { s: 14, th: 1, c: '#1E7A55' }) : ''); return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i >= a) return { bad: 'ชิ้นนี้ไม่มีเค้ก' }; if (st.e.includes(i)) return; st.e.push(i); sfx.pop && sfx.pop(st.e.length + 3); if (st.e.length === b) st.ready = true; },
      key: st => 'c' + [...Array(a).keys()].find(i => !st.e.includes(i)), solve(st) { st.e = [...Array(b).keys()]; st.ready = true; },
      steps: [lv < 2 ? j3fOpts(j3fS(a - b, d), [j3fS(a + b, d), j3fS(a - b, d - b), j3fS(a - b, 0 + d * 2)]) : j3fOpts(j3fS(b, d), [j3fS(a - b, d), j3fS(a + b, d), j3fS(b, a)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3fS(a, d)} − ${j3fS(b, d)} = ${j3fS(a - b, d)}` }; },

  c3fWord1: (_i, _b, _m, r) => j3fWordGame(1, r), c3fWord2: (_i, _b, _m, r) => j3fWordGame(2, r)
});

[[1361, 'c3fShade', 'ระบายทุเรียน'], [1362, 'c3fSet', 'ตะกร้าผลไม้'], [1363, 'c3fCmp', 'ไหน้ำผึ้ง'], [1364, 'c3fLine', 'กบบนใบบัว'], [1365, 'c3fNum', 'เค้กแบ่งชิ้น'], [1366, 'c3fNumOrd', 'เรียงชิ้นเค้ก'],
  [1367, 'c3fAdd', 'เทน้ำมะม่วง'], [1368, 'c3fSub', 'กินเค้ก'], [1369, 'c3fWord1', 'พิซซ่าป่า'], [1370, 'c3fWord2', 'เหลือเท่าไร']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P3C6.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
