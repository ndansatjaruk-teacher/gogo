/* =========================================================
   v376 (ผู้ใช้ขอ “จัดทำเกมเสริมของชายหาดบวกลบ ออกแบบเกมสนุก … ฟีลเกมเชาวน์ปัญญา … ป2 ของแต่ละด่าน ส่งรูปมาด้วย”)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 2 การบวกและการลบจำนวนนับไม่เกิน 1,000 (ด่าน 61–73) · ธีมชายหาด · Q.addPlay · คำนำหน้า bb
   61 c2bBlocks บล็อกกระจัดกระจายบนผ้าปูหาด อ่านจำนวนจากกองที่วางมั่ว ๆ → ผลบวก
   62 c2bHideA / 66 c2bHideS ปูซ่อนเลขในการตั้งบวก/ตั้งลบ (ไม่มีทด/ไม่มีกระจาย) หาเลขใต้ปูทีละตัว
   63 c2bBuoy  ทุ่นคู่ผลบวกตรงเป้า (ทด 1 ครั้ง) · 64 c2bPyr ปิรามิดถังทราย (ทด 2 ครั้ง)
   65 c2bTrade ร้านแลกแผ่นตาราง: ตัดสินใจว่าต้องแลกสิบ → หน่วย (หรือร้อย → สิบ) ไหม แล้วเอาออก
   67 c2bSpot  ปูสามตัวคิดเลข ตัวไหนคิดถูก แล้วตัวที่ผิด ผิดเพราะอะไร (มีการกระจาย)
   68 c2bBoat  เรือส่งของแวะเกาะ ลบต่อเนื่อง กระจายผ่านศูนย์
   69 c2bFamily ครอบครัวตัวเลขบนเกาะ แตะประโยคที่ถูกทุกประโยค
   70 c2bMachine เครื่องย้อนกลับหาตัวไม่ทราบค่า (ด่านยาก 2 เครื่อง)
   71 c2bNeed  โจทย์มีข้อมูลเกิน แตะเฉพาะจำนวนที่ใช้ → ประโยค → คำตอบ
   72 c2bWho   ปริศนาใครมีมากที่สุด (มากกว่า น้อยกว่า ต่อกันเป็นทอด)
   73 c2bStory ประโยคสัญลักษณ์ → เลือกภาพเรื่องที่ตรง → หาคำตอบ
   ตัวเลขไม่เกิน 1,000 · ใช้ตัวช่วย bh* (p2bh.js) qz* (p1qz.js) · ไฟล์นี้อยู่หลัง p2bh.js
   ========================================================= */
/* ปูคิดผิด 2 แบบต้องได้ผลไม่ซ้ำกันและไม่ซ้ำคำตอบ */
const bbSpotBad = (a, b) => { const R = a - b, rev = [0, 1, 2].reduce((z, p) => z + Math.abs(Math.floor(a / 10 ** p) % 10 - Math.floor(b / 10 ** p) % 10) * 10 ** p, 0), fg = R + 10 ** (bbBorrow(a, b).first + 1); return new Set([R, rev, fg]).size < 3 || fg > 999; };
const BB_NM = ['ภูผา', 'น้ำฝน', 'ต้นข้าว', 'ใบเตย', 'มะปราง', 'ก้อนเมฆ', 'ดาวเหนือ', 'ข้าวหอม'];
const bbDig = n => String(n).padStart(3, ' ').split('');
const bbCarry = (a, b) => { let c = 0, n = 0; for (let p = 0; p < 3; p++) { const s = Math.floor(a / 10 ** p) % 10 + Math.floor(b / 10 ** p) % 10 + c; c = s >= 10 ? 1 : 0; n += c; } return n; };
const bbBorrow = (a, b) => { let c = 0, n = 0, first = -1; for (let p = 0; p < 3; p++) { const d = Math.floor(a / 10 ** p) % 10 - c - Math.floor(b / 10 ** p) % 10; c = d < 0 ? 1 : 0; if (c) { n++; if (first < 0) first = p; } } return { n, first }; };
const bbFlat = (x, y, z = 40) => `<rect x="${x}" y="${y}" width="${z}" height="${z}" rx="3" fill="#F7B267" stroke="#C47A2C" stroke-width="1.6"/>` + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${x + i * z / 10} ${y} V${y + z} M${x} ${y + i * z / 10} H${x + z}" stroke="#C47A2C" stroke-width=".5" opacity=".7"/>`).join('');
const bbRod = (x, y, z = 40) => `<rect x="${x}" y="${y}" width="${z / 10 + 2}" height="${z}" rx="2" fill="#6FB7E9" stroke="#2F7BC0" stroke-width="1.4"/>` + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${x} ${y + i * z / 10} h${z / 10 + 2}" stroke="#2F7BC0" stroke-width=".6"/>`).join('');
const bbCube = (x, y, z = 40) => `<rect x="${x}" y="${y}" width="${z / 10 + 2}" height="${z / 10 + 2}" rx="1.5" fill="#FFD54F" stroke="#C99A2E" stroke-width="1.3"/>`;
/* ตั้งบวก/ตั้งลบ: rows = [a, b, ผล] เป็นสตริงเลขโดด · hide = Set ของ 'r,c' ที่ปิดด้วยปู */
function bbColumn(x0, y0, rows, op, o = {}) { const C = [x0, x0 + 52, x0 + 104], H = o.h || 58; let s = ad1T(x0 - 52, y0 + H + 12, op, { s: 40, c: '#2F7BC0' }) + `<path d="M${x0 - 70} ${y0 + H * 2 - 14} H${x0 + 130}" stroke="#2B2550" stroke-width="3"/>`;
  rows.forEach((r, ri) => bbDig(r).forEach((d, ci) => { if (d === ' ') return; const k = ri + ',' + ci, y = y0 + ri * H + (ri === 2 ? 8 : 0) + 20;
    if (o.hide && o.hide.has(k)) { const n = o.order.indexOf(k), cur = o.cur === n, shown = o.shown && o.shown.has(k);
      s += shown ? ad1T(C[ci], y, d, { s: 40, c: '#1E9C70' }) : `<g class="${cur ? 'tx-pop' : ''}">${p1Art('crab', C[ci], y + 14, 54)}</g>` + bhTag(C[ci] + 22, y - 32, n + 1, cur ? '#E5487A' : '#9C97B6', 12); }
    else s += ad1T(C[ci], y, d, { s: 40, c: ri === 2 ? '#C2185B' : '#2B2550' }); }));
  return s; }

/* ภาพเรื่องของด่าน 73: give ให้ไป · get ได้เพิ่ม · less/more เทียบของสองคน · wrongNum เหมือน get */
const bbScene = (k, x, art, j) => { const K1 = p1Art('kid' + (j * 3 + 1), x + 40, 262, 54), K2 = p1Art('kid' + ((j * 3 + 6) % 12), x + 140, 262, 54), pile = (cx, y, n, sz = 34) => Array.from({ length: n }, (_, q) => p1Art(art, cx + (q % 3 - 1) * 22, y - Math.floor(q / 3) * 20, sz)).join('');
  if (k === 'give') return K1 + K2 + pile(x + 50, 196, 3) + `<path d="M${x + 76} 150 Q${x + 104} 124 ${x + 128} 150" fill="none" stroke="#E5487A" stroke-width="3.5"/><path d="M${x + 120} 142 l8 8 l-10 4" fill="none" stroke="#E5487A" stroke-width="3.5"/>` + p1Art(art, x + 140, 196, 30);
  if (k === 'get' || k === 'wrongNum') return K1 + pile(x + 60, 196, 3) + `<path d="M${x + 160} 138 L${x + 110} 170" stroke="#1B8862" stroke-width="3.5"/><path d="M${x + 112} 160 l-4 11 l11 -1" fill="none" stroke="#1B8862" stroke-width="3.5"/>` + p1Art(art, x + 150, 140, 30) + p1Art(art, x + 150, 172, 26) + ad1T(x + 150, 210, '+', { s: 30, c: '#1B8862' });
  const big = k === 'more'; return K1 + K2 + pile(x + 40, 196, big ? 2 : 5, 28) + pile(x + 140, 196, big ? 5 : 2, 28) + ad1T(x + 90, 150, big ? '<' : '>', { s: 30, c: big ? '#1B8862' : '#C2185B' }); };
Object.assign(AD1_GEN, Object.fromEntries(['c2bBlocks', 'c2bHideA', 'c2bBuoy', 'c2bPyr', 'c2bTrade', 'c2bHideS', 'c2bSpot', 'c2bBoat', 'c2bFamily', 'c2bMachine', 'c2bNeed', 'c2bWho', 'c2bStory'].map(k => [k, i => [i, 0, i % 3]])));

/* 62 / 66 ปูซ่อนเลข */
function bbHide(r, op) { const lv = r.lv || 0; let a, b, t = 0;
  do { t++; a = rnd(op === '+' ? 100 : 300, op === '+' ? 700 : 999); b = rnd(100, op === '+' ? 899 - a + 100 : a - 100); }
  while (t < 400 && (op === '+' ? (a + b > 999 || bbCarry(a, b) > 0 || b < 100) : (bbBorrow(a, b).n > 0 || b < 100 || a - b < 100)));
  const R = op === '+' ? a + b : a - b, rows = [String(a), String(b), String(R)];
  const pickRow = ci => lv === 0 ? (ci === 1 ? 2 : pick([0, 1])) : lv === 1 ? pick([0, 1, 2]) : [2, 0, 1][(ci + rnd(0, 2)) % 3];
  const order = [2, 1, 0].map(ci => pickRow(ci) + ',' + ci), digit = k => +rows[+k[0]][+k[2]];
  const PL = ['หลักร้อย', 'หลักสิบ', 'หลักหน่วย'];
  const colTxt = k => { const ci = +k[2], v = [0, 1, 2].map(ri => ri + ',' + ci === k ? '☐' : rows[ri][ci]); return op === '+' ? `${v[0]} + ${v[1]} = ${v[2]}` : `${v[0]} − ${v[1]} = ${v[2]}`; };
  return { ready: true, init(st) { st.shown = new Set(); },
    ask: st => st.done ? `${a} ${op} ${b} = ${R}` : `ปูตัวที่ ${st.step + 1} ซ่อนเลขอะไรไว้ (${PL[+order[st.step][2]]})`,
    hint: st => { const k = order[Math.min(st.step, 2)]; return `ดู${PL[+k[2]]}: ${colTxt(k)}${op === '+' ? ' (ไม่มีการทด)' : ' (ไม่มีการกระจาย)'}`; },
    onStep(st) { st.shown = new Set(order.slice(0, st.step)); },
    draw(st) { let s = bhSand() + `<rect x="150" y="62" width="300" height="250" rx="18" fill="#FFFDF6" stroke="#E8DDB5" stroke-width="3"/>` + ['ร้อย', 'สิบ', 'หน่วย'].map((p, i) => ad1T(248 + i * 52, 80, p, { s: 13, c: '#9C6B3E', th: 1 })).join('');
      s += bbColumn(248, 100, rows, op, { hide: new Set(order), order, cur: st.done ? -1 : st.step, shown: st.done ? new Set(order) : st.shown });
      s += p1Move('p1-bob', p1Art('starfishA', 520, 300, 64), -.4) + p1Move('p1-sway', p1Art('shell', 80, 300, 56), -1.1);
      if (st.help && !st.done) s += qzTag(300, 30, colTxt(order[st.step]), { s: 22, ...QZ_GRN, w: 220 }); return s; },
    steps: order.map(k => ({ ans: digit(k), opts: bqOpts(digit(k), [digit(k) + 1, digit(k) - 1, (digit(k) + 5) % 10], 0, 9) })), dots: () => [],
    doneMsg: () => `ถูกต้อง! ${a} ${op} ${b} = ${R}` }; }

Object.assign(AD1_GAMES, {
  /* 61 บล็อกกระจัดกระจาย */
  c2bBlocks(_i, _b, _m, r) { const lv = r.lv || 0; let A, B, t = 0;
    do { t++; A = [rnd(lv ? 1 : 0, 3), rnd(1, 4), rnd(1, 5)]; B = [rnd(lv === 2 ? 1 : 0, 3), rnd(0, 4), rnd(0, 4)]; } while (t < 100 && (A[0] + B[0] === 0 && lv));
    const a = A[0] * 100 + A[1] * 10 + A[2], b = B[0] * 100 + B[1] * 10 + B[2], S = a + b;
    const lay = (G, x0) => { const slots = shuffle([...Array(15).keys()]), out = []; let k = 0; [[G[0], 'f'], [G[1], 'r'], [G[2], 'c']].forEach(([n, kind]) => { for (let i = 0; i < n; i++) { const q = slots[k++]; out.push([kind, x0 + 14 + (q % 5) * 52 + rnd(-4, 4), 88 + Math.floor(q / 5) * 62 + rnd(-4, 4)]); } }); return out; };
    const LA = lay(A, 10), LB = lay(B, 310), right = `${a} + ${b} = ☐`;
    return { ready: true, init() { },
      ask: st => st.done ? `${a} + ${b} = ${S}` : st.step === 0 ? 'บล็อกบนผ้าสีส้มแทนจำนวนใด' : st.step === 1 ? 'บล็อกบนผ้าสีฟ้าแทนจำนวนใด' : 'รวมบล็อกทั้งสองผืนเป็นจำนวนเท่าใด',
      hint: st => st.step <= 1 ? 'แผ่นสี่เหลี่ยมใหญ่ = 100 · แท่งยาว = 10 · ก้อนเล็ก = 1 ลองแยกนับทีละแบบ' : `รวมทีละหลัก: ร้อย ${A[0]} + ${B[0]} · สิบ ${A[1]} + ${B[1]} · หน่วย ${A[2]} + ${B[2]}`,
      draw(st) { let s = bhSea(52) + `<rect x="10" y="74" width="280" height="200" rx="16" fill="#FFE0C2" stroke="#EC7F1E" stroke-width="3"/><rect x="310" y="74" width="280" height="200" rx="16" fill="#D7ECFB" stroke="#2F7BC0" stroke-width="3"/>`;
        [...LA, ...LB].forEach(([k, x, y]) => { s += k === 'f' ? bbFlat(x, y) : k === 'r' ? bbRod(x + 18, y) : bbCube(x + 14, y + 26, 90); });
        s += ad1T(150, 300, st.step >= 1 || st.done ? `= ${a}` : 'ผ้าสีส้ม', { s: 22, c: '#C46A12', th: !(st.step >= 1 || st.done) }) + ad1T(450, 300, st.step >= 2 || st.done ? `= ${b}` : 'ผ้าสีฟ้า', { s: 22, c: '#1F5F94', th: !(st.step >= 2 || st.done) });
        s += `<g transform="translate(380 6)">${bbFlat(0, 4, 24)}${ad1T(40, 22, '100', { s: 13, a: 'start' })}${bbRod(76, 4, 24)}${ad1T(88, 22, '10', { s: 13, a: 'start' })}${bbCube(116, 14, 24)}${ad1T(126, 22, '1', { s: 13, a: 'start' })}</g>`;
        if (st.done) s += qzTag(300, 326, `${a} + ${b} = ${S}`, { s: 20, ...QZ_GRN, w: 200 }); return s; },
      steps: [{ ans: a, opts: bhOpts(a, [A[2] * 100 + A[1] * 10 + A[0], a + 10, a - 1]) }, { ans: b, opts: bhOpts(b, [b + 10, b + 1, Math.max(0, b - 10)]) }, { ans: S, opts: bhOpts(S, [S + 10, S - 1, S + 100]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${a} + ${b} = ${S}` }; },

  c2bHideA(_i, _b, _m, r) { return bbHide(r, '+'); },
  c2bHideS(_i, _b, _m, r) { return bbHide(r, '−'); },

  /* 63 ทุ่นคู่ผลบวกตรงเป้า (ทด 1 ครั้ง) */
  c2bBuoy(_i, _b, _m, r) { const lv = r.lv || 0; let T, P, pair, t = 0;
    do { t++; const p1 = lv === 0 ? rnd(15, 89) : rnd(110, 690), p2 = lv === 0 ? rnd(15, 89) : rnd(110, 890 - p1); T = p1 + p2; if (p1 === p2 || T > 999 || bbCarry(p1, p2) !== 1) continue;
      P = [p1, p2]; for (let z = 0; z < 120 && P.length < 6; z++) { const q = lv === 0 ? rnd(12, 95) : rnd(105, 880); if (P.includes(q) || P.includes(T - q) || q >= T) continue; P.push(q); } }
    while (t < 300 && (!P || P.length < 6));
    const o = shuffle([0, 1, 2, 3, 4, 5]), V = o.map(j => P[j]); pair = [o.indexOf(0), o.indexOf(1)];
    const XY = j => [80 + (j % 3) * 150, j < 3 ? 150 : 270];
    return { ready: false, init(st) { st.sel = []; },
      ask: st => st.win ? 'ทุ่นคู่นี้แหละ!' : `เลือกทุ่น 2 ลูกที่รวมกันได้ ${T} พอดี (แตะ 2 ลูก)`,
      hint: () => `เคล็ดลับ: หลักหน่วยของทุ่นสองลูกรวมกันต้องลงท้ายด้วย ${T % 10}`,
      draw(st) { let s = bhSea(310) + `<rect x="470" y="30" width="116" height="92" rx="16" fill="#fff" stroke="#E5487A" stroke-width="3"/>` + ad1T(528, 58, 'เป้าหมาย', { s: 14, c: '#C2185B', th: 1 }) + ad1T(528, 104, T, { s: 36, c: '#C2185B' });
        V.forEach((v, j) => { const [x, y] = XY(j), on = st.sel.includes(j);
          s += `<g data-t="b${j}" class="ad1-tap"><g class="${on ? '' : 'p1-bob'}" style="--dl:${(-j * .4).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="44" fill="${on ? '#FFE08A' : '#fff'}" stroke="#E5487A" stroke-width="12" stroke-dasharray="17 17"/><circle cx="${x}" cy="${y}" r="26" fill="#7CC8EE"/>${ad1T(x, y + 9, v, { s: 24, c: '#2B2550' })}</g></g>`; });
        if (st.sel.length === 1) s += qzTag(300, 40, `${V[st.sel[0]]} + ? = ${T}`, { s: 22, ...QZ_BLU, w: 220 });
        if (st.win) s += qzTag(300, 40, `${V[pair[0]]} + ${V[pair[1]]} = ${T}`, { s: 22, ...QZ_GRN, w: 240 }); return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.sel.includes(j)) { st.sel = st.sel.filter(x => x !== j); return; }
        if (!pair.includes(j)) return { bad: `${V[j]} บวกกับทุ่นลูกไหนก็ไม่ได้ ${T} — ดูหลักหน่วยให้ลงท้ายด้วย ${T % 10}` };
        st.sel.push(j); sfx.pop && sfx.pop(st.sel.length + 2); if (st.sel.length === 2) st.win = true; },
      key: st => 'b' + pair.find(j => !st.sel.includes(j)), solve(st) { st.sel = pair.slice(); st.win = true; },
      steps: [], dots: () => [], doneMs: 1900, revealMsg: () => `${V[pair[0]]} + ${V[pair[1]]} = ${T}`, doneMsg: () => `ถูกต้อง! ${V[pair[0]]} + ${V[pair[1]]} = ${T}` }; },

  /* 64 ปิรามิดถังทราย (ทด 2 ครั้ง) */
  c2bPyr(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, c, t = 0;
    do { t++; [a, b, c] = lv === 0 ? [rnd(25, 99), rnd(25, 99), rnd(25, 99)] : [rnd(105, 280), rnd(105, 230), rnd(105, 280)]; }
    while (t < 800 && (a + 2 * b + c > 999 || Math.max(bbCarry(a, b), bbCarry(b, c), bbCarry(a + b, b + c)) < 2 || new Set([a, b, c]).size < 3));
    const S = [[a, b, a + b], [b, c, b + c], [a + b, b + c, a + 2 * b + c]], B = [[90, 200, a], [240, 200, b], [390, 200, c], [165, 120, a + b], [315, 120, b + c], [240, 40, a + 2 * b + c]];
    return { ready: true, init() { },
      ask: st => st.done ? `ถังยอดสุดมี ${a + 2 * b + c}` : 'ถังบน = ถังสองใบที่รองอยู่รวมกัน — ถังที่กะพริบเป็นเท่าใด',
      hint: st => { const [x, y, z] = S[Math.min(st.step, 2)]; return st.wrong >= 2 ? `${x} + ${y} = ${z} (ทด ${bbCarry(x, y)} ครั้ง)` : `ตั้งบวก ${x} + ${y} หลักไหนครบสิบให้ทดไปหลักทางซ้าย`; },
      draw(st) { let s = bhSand() + `<path d="M70 278 H530" stroke="#C9A46A" stroke-width="6" stroke-linecap="round"/>`; const cur = st.done ? -1 : 3 + st.step;
        B.forEach(([x, y, v], j) => { const kn = j < 3 || j < 3 + st.step || st.done;
          s += `<path d="M${x} ${y} h120 l-10 70 h-100z" fill="${kn ? ['#FFB3C1', '#9AD0F5', '#FFE08A'][j % 3] : '#fff'}" stroke="${j === cur ? '#E5487A' : '#9C6B3E'}" stroke-width="${j === cur ? 4 : 2.5}"/><path d="M${x + 20} ${y} q40 -24 80 0" fill="none" stroke="#9C6B3E" stroke-width="2.5"/>` + ad1T(x + 60, y + 46, kn ? v : '?', { s: 28, c: kn ? '#2B2550' : '#E5487A' });
          if (j === cur) s += bqGlow(x - 6, y - 8, 132, 84); });
        if (st.done) s += `<g class="tx-pop">${p1Art('star', 400, 76, 40)}</g>`;
        s += p1Move('p1-bob', p1Art('crab', 548, 330, 60), -.6); return s; },
      steps: S.map(([x, y, z]) => ({ ans: z, opts: bhOpts(z, [z - 10, z - 100 >= 0 ? z - 100 : z + 1, z + 10]) })), dots: () => [], doneMsg: () => `ถูกต้อง! ${a + b} + ${b + c} = ${a + 2 * b + c}` }; },

  /* 65 ร้านแลกแผ่นตาราง */
  c2bTrade(_i, _b, _m, r) { const lv = r.lv || 0; let A, Bv, t = 0;
    do { t++; A = [rnd(1, 3), rnd(lv === 2 ? 0 : 1, lv === 2 ? 2 : 4), rnd(0, 6)]; Bv = [rnd(0, A[0] - (lv === 2 ? 1 : 0)), lv === 2 ? rnd(A[1] + 1, 6) : rnd(0, A[1] - (lv === 1 ? 1 : 0)), lv === 1 ? rnd(A[2] + 1, 9) : rnd(0, A[2])]; }
    while (t < 300 && (Bv.some(v => v < 0) || Bv[1] > 9 || Bv[2] > 9 || (lv !== 1 && Bv[2] > A[2]) || (lv === 1 && (Bv[2] <= A[2] || A[1] < 1)) || (lv === 2 && (Bv[1] <= A[1] || A[0] < 1)) || Bv[0] * 100 + Bv[1] * 10 + Bv[2] < 11));
    const a = A[0] * 100 + A[1] * 10 + A[2], b = Bv[0] * 100 + Bv[1] * 10 + Bv[2], R = a - b, needU = Bv[2] > A[2], needT = Bv[1] > A[1] - (needU ? 1 : 0);
    return { ready: false, init(st) { st.c = A.slice(); st.exU = 0; st.exT = 0; },
      ask: st => !st.ready ? `มีแผ่นตาราง ${a} ต้องเอาออก ${b} — ถ้าไม่พอให้แตะแผ่นใหญ่เพื่อแลกก่อน แล้วแตะป้าย “เอาออก”` : st.done ? `${a} − ${b} = ${R}` : `เอาออกแล้วเหลือเท่าใด`,
      hint: st => !st.ready ? `ต้องเอาออก ร้อย ${Bv[0]} สิบ ${Bv[1]} หน่วย ${Bv[2]} — ดูว่าแต่ละหลักมีพอไหม` : `${a} − ${b}: นับแผ่นที่เหลือ`,
      draw(st) { let s = bhSand() + `<rect x="14" y="60" width="440" height="270" rx="16" fill="#FFF6E6" stroke="#E8C48F" stroke-width="3"/>` + ['ร้อย', 'สิบ', 'หน่วย'].map((p, i) => ad1T(84 + i * 150, 84, `${p} (${st.c[i]})`, { s: 15, c: '#9C6B3E', th: 1 })).join('');
        const rm = st.ready ? Bv : [0, 0, 0];
        for (let i = 0; i < st.c[0]; i++) { const x = 40 + (i % 2) * 52, y = 100 + Math.floor(i / 2) * 52, out = i >= st.c[0] - rm[0]; s += `<g data-t="f${i}" class="ad1-tap" opacity="${out ? .25 : 1}">${bbFlat(x, y, 46)}</g>`; }
        for (let i = 0; i < st.c[1]; i++) { const x = 170 + (i % 8) * 16, y = 100 + Math.floor(i / 8) * 60, out = i >= st.c[1] - rm[1]; s += `<g data-t="r${i}" class="ad1-tap${i >= A[1] - st.exU ? ' ad1-new' : ''}" opacity="${out ? .25 : 1}">${bbRod(x, y, 52)}</g>`; }
        for (let i = 0; i < st.c[2]; i++) { const x = 330 + (i % 6) * 18, y = 104 + Math.floor(i / 6) * 18, out = i >= st.c[2] - rm[2]; s += `<g class="${i >= A[2] ? 'ad1-new' : ''}" opacity="${out ? .25 : 1}">${bbCube(x, y, 130)}</g>`; }
        s += `<g data-t="go" class="ad1-tap"><rect x="470" y="200" width="116" height="64" rx="16" fill="${st.ready ? '#D9F2E7' : '#E5487A'}"/>${ad1T(528, 228, 'เอาออก', { s: 18, c: st.ready ? '#1E9C70' : '#fff', th: 1 })}${ad1T(528, 252, b, { s: 20, c: st.ready ? '#1E9C70' : '#fff' })}</g>`;
        s += bhSign(528, 92, 112, a, { s: 24, f: '#fff', st: '#2F7BC0', c: '#1F5F94' }) + ad1T(528, 130, 'ที่มี', { s: 13, c: '#1F5F94', th: 1 }) + p1Move('p1-bob', p1Art('kid' + (a % 12), 528, 330, 56), -.3);
        if (st.done) s += qzTag(234, 312, `${a} − ${b} = ${R}`, { s: 20, ...QZ_GRN, w: 200 }); return s; },
      tap(t, st) { if (st.ready) return;
        if (t === 'go') { if (st.c[2] < Bv[2]) return { bad: `หน่วยมี ${st.c[2]} ไม่พอเอาออก ${Bv[2]} — แตะแท่งสิบเพื่อแลกเป็น 10 หน่วยก่อน` }; if (st.c[1] < Bv[1]) return { bad: `สิบมี ${st.c[1]} ไม่พอเอาออก ${Bv[1]} — แตะแผ่นร้อยเพื่อแลกเป็น 10 แท่งก่อน` }; st.ready = true; sfx.pop && sfx.pop(5); return; }
        if (t[0] === 'r') { if (st.c[2] >= Bv[2]) return { bad: `หน่วยมี ${st.c[2]} พอเอาออก ${Bv[2]} แล้ว ไม่ต้องแลก` }; st.c[1]--; st.c[2] += 10; st.exU++; sfx.pop && sfx.pop(3); return; }
        if (t[0] === 'f') { if (st.c[1] >= Bv[1]) return { bad: `สิบมี ${st.c[1]} พอเอาออก ${Bv[1]} แล้ว ไม่ต้องแลก` }; st.c[0]--; st.c[1] += 10; st.exT++; sfx.pop && sfx.pop(4); } },
      key: st => st.c[2] < Bv[2] ? 'r0' : st.c[1] < Bv[1] ? 'f0' : 'go', solve(st) { st.c = [A[0] - (needT ? 1 : 0), A[1] - (needU ? 1 : 0) + (needT ? 10 : 0), A[2] + (needU ? 10 : 0)]; },
      steps: [{ ans: R, opts: bhOpts(R, [Math.abs(A[2] - Bv[2]) + Math.abs(A[1] - Bv[1]) * 10 + (A[0] - Bv[0]) * 100, R + 10, R - 1]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${R}${needU || needT ? ' (แลกแล้วจึงเอาออกได้)' : ' (ไม่ต้องแลก)'}` }; },

  /* 67 ปูตัวไหนคิดถูก */
  c2bSpot(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, t = 0, br;
    do { t++; a = rnd(300, 999); b = rnd(110, a - 60); br = bbBorrow(a, b); } while (t < 800 && (br.n !== (lv === 2 ? 2 : 1) || (lv < 2 && br.first !== lv) || bbSpotBad(a, b)));
    const R = a - b, rev = [0, 1, 2].reduce((z, p) => z + Math.abs(Math.floor(a / 10 ** p) % 10 - Math.floor(b / 10 ** p) % 10) * 10 ** p, 0), fg = R + 10 ** (br.first + 1);
    const W = [{ v: R, ok: 1 }, { v: rev, m: 'ลบกลับข้าง' }, { v: fg, m: 'ลืมลดหลักที่ให้กระจาย' }];
    if (new Set(W.map(w => w.v)).size < 3) W[2].v = R + 100;
    const C = shuffle(W), jOk = C.findIndex(w => w.ok), jBad = C.findIndex(w => !w.ok && w.m === W[1].m), M = ['ลบกลับข้าง', 'ลืมลดหลักที่ให้กระจาย', 'ตั้งหลักไม่ตรงกัน'];
    return { ready: true, init() { },
      ask: st => st.done ? `${a} − ${b} = ${R}` : st.step === 0 ? `ปู 3 ตัวคิด ${a} − ${b} ตัวไหนคิดถูก (แตะปู)` : `ปูตัวที่ ${jBad + 1} ได้ ${C[jBad].v} ผิดเพราะอะไร`,
      hint: st => st.step === 0 ? 'ลองตั้งลบเอง เริ่มจากหลักหน่วย ถ้าตัวตั้งน้อยกว่าให้กระจายจากหลักทางซ้าย' : `${a} − ${b} = ${R} — ลบกลับข้าง คือเอาตัวมากลบตัวน้อยในหลักเดียวกันโดยไม่กระจาย`,
      draw(st) { let s = bhSand() + bhSign(300, 30, 200, `${a} − ${b}`, { s: 26, f: '#fff', st: '#2F7BC0', c: '#1F5F94' });
        C.forEach((w, j) => { const x = 105 + j * 195, on = st.step >= 1 && j === jOk, bad = st.step >= 1 && j === jBad;
          s += `<g data-t="k${j}" class="ad1-tap"><rect x="${x - 82}" y="62" width="164" height="150" rx="14" fill="${on ? '#D9F2E7' : bad ? '#FFF0F4' : '#FFFDF6'}" stroke="${on ? '#1E9C70' : bad ? '#E5487A' : '#C98A4B'}" stroke-width="3"/>`
            + ad1T(x + 46, 98, a, { s: 22, a: 'end' }) + ad1T(x - 54, 128, '−', { s: 22, c: '#2F7BC0' }) + ad1T(x + 46, 128, b, { s: 22, a: 'end' }) + `<path d="M${x - 60} 140 H${x + 52}" stroke="#2B2550" stroke-width="2.4"/>` + ad1T(x + 46, 170, w.v, { s: 24, c: '#C2185B', a: 'end' })
            + (on ? ad1T(x, 200, '✓ ถูก', { s: 16, c: '#1E9C70', th: 1 }) : bad ? ad1T(x, 200, '✗ ผิด', { s: 16, c: '#E5487A', th: 1 }) : '') + p1Move('p1-sway', p1Art('crab', x, 300, 76, { tint: j === 1 ? ['coral', 'orange'] : j === 2 ? ['coral', 'lilac'] : null }), -j * .5) + bhTag(x + 34, 238, j + 1, '#9C6B3E', 13) + `</g>`; });
        return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: `ปูตัวที่ ${+t.slice(1) + 1}` }; }, key: () => 'k' + jOk,
      steps: [{ ans: `ปูตัวที่ ${jOk + 1}`, opts: ['ปูตัวที่ 1', 'ปูตัวที่ 2', 'ปูตัวที่ 3'], wide: true }, { ans: C[jBad].m, opts: shuffle(M), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${R}` }; },

  /* 68 เรือส่งของแวะเกาะ (กระจายผ่านศูนย์) */
  c2bBoat(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 0 ? 1 : 2; let A, D, t = 0;
    do { t++; A = lv === 2 ? pick([500, 600, 700, 800, 1000]) : pick([300, 400, 500, 600, 700, 800, 900]) + (lv === 1 ? rnd(0, 9) : 0); D = Array.from({ length: n }, () => rnd(105, 389)); }
    while (t < 300 && (A - D.reduce((x, y) => x + y, 0) < 20 || D[0] % 10 === 0 || bbBorrow(A, D[0]).n < 1));
    const V = [A]; D.forEach(d => V.push(V[V.length - 1] - d)); const IX = [80, 300, 520].slice(0, n + 1);
    return { ready: false, init(st) { st.k = 0; st.anim = 0; },
      ask: st => !st.ready ? (st.k === 0 ? `เรือออกจากท่ามีกล่องของ ${A} กล่อง — แตะเรือให้แล่นไปเกาะที่ 1` : `ถูกต้อง! แตะเรือให้แล่นต่อไปเกาะที่ ${st.k + 1}`) : st.done ? `เหลือกล่อง ${V[n]} กล่อง` : `หลังส่งที่เกาะ ${st.step + 1} เรือเหลือกล่องกี่กล่อง`,
      hint: st => !st.ready ? 'แตะที่เรือ' : `${V[st.step]} − ${D[st.step]}: หลักหน่วยไม่พอ ต้องกระจายจากหลักสิบ ถ้าหลักสิบเป็น 0 ให้กระจายจากหลักร้อยก่อน`,
      draw(st) { let s = bhSea(330) + `<rect y="0" width="600" height="70" fill="#E3F4FF"/>`;
        IX.forEach((x, j) => { if (!j) { s += `<rect x="${x - 60}" y="140" width="70" height="20" fill="#C98A4B"/>` + ad1T(x - 26, 132, 'ท่าเรือ', { s: 13, c: '#6B3E12', th: 1 }); return; }
          s += `<ellipse cx="${x}" cy="300" rx="70" ry="26" fill="#F6E3B4"/>` + p1Art('palm', x + 26, 300, 80) + bhSign(x, 120, 120, `ส่ง ${D[j - 1]}`, { s: 18, th: 1, f: '#fff', st: '#E5487A', c: '#C2185B' }) + ad1T(x, 92, `เกาะ ${j}`, { s: 14, c: '#1F5F94', th: 1 }); });
        const bx = IX[st.k]; s += `<g data-t="go" class="ad1-tap${st.anim ? ' qz-drive' : ''}"><rect x="${bx - 60}" y="180" width="120" height="110" fill="#fff" opacity="0"/>${p1Art('boat', bx, 280, 96)}${[0, 1, 2].map(q => `<rect x="${bx - 24 + q * 16}" y="226" width="14" height="12" fill="#C98A4B" stroke="#8A5A34"/>`).join('')}</g>`;
        s += bhTag(bx + 52, 200, st.k === 0 ? A : st.done || st.step > st.k - 1 ? V[st.k] : '?', '#2F7BC0', 24);
        for (let j = 1; j <= Math.min(st.step, n); j++) s += qzTag(IX[j], 50, `${V[j - 1]} − ${D[j - 1]} = ${V[j]}`, { s: 15, ...QZ_GRN, w: 180 });
        return s; },
      after(svg, st) { st.anim = 0; },
      tap(t, st) { if (st.ready || t !== 'go' || st.k >= n) return; st.k++; st.anim = 1; sfx.pop && sfx.pop(st.k + 2); st.ready = true; }, /* หยุดถามทีละเกาะ */
      onStep(st) { if (st.step < n) st.ready = false; },
      key: () => 'go', solve(st) { st.k = n; st.ready = true; },
      steps: D.map((d, j) => ({ ans: V[j + 1], opts: bhOpts(V[j + 1], [V[j + 1] + 100, V[j + 1] + 10, V[j + 1] - 10].filter(x => x >= 0)) })), dots: () => [], doneMsg: () => `ถูกต้อง! ${A}${D.map(d => ' − ' + d).join('')} = ${V[n]}` }; },

  /* 69 ครอบครัวตัวเลข */
  c2bFamily(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, t = 0;
    do { t++; a = rnd(lv ? 120 : 20, lv ? 560 : 89); b = rnd(lv ? 110 : 11, lv ? 430 : 89); } while (t < 200 && (a === b || a + b > 999));
    const s0 = a + b, good = [`${a} + ${b} = ${s0}`, `${b} + ${a} = ${s0}`, `${s0} − ${a} = ${b}`, `${s0} − ${b} = ${a}`], bad = shuffle([`${s0} + ${a} = ${b}`, `${a} − ${b} = ${s0}`, `${b} − ${s0} = ${a}`, `${s0} − ${a} = ${a}`]).slice(0, 2);
    const cards = shuffle([...good.map(t => ({ t, ok: 1 })), ...bad.map(t => ({ t }))]), N = cards.length, XY = j => [100 + (j % 3) * 200, j < 3 ? 200 : 290];
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.win ? 'เจอครบทั้งครอบครัวแล้ว!' : `แตะเปลือกหอยที่เป็นประโยคถูกต้องของครอบครัว ${a}, ${b}, ${s0} ให้ครบ (${st.on.length}/4)`,
      hint: () => `จำนวนมากสุด ${s0} คือผลรวม: ${s0} − ส่วนหนึ่ง = อีกส่วน`,
      draw(st) { let s = bhSea(150) + `<path d="M300 22 L390 112 H210Z" fill="#F6E3B4" stroke="#C9A46A" stroke-width="3"/>` + bhTag(300, 30, s0, '#E5487A', 24) + bhTag(226, 108, a, '#2F7BC0', 22) + bhTag(374, 108, b, '#1E9C70', 22);
        cards.forEach((c, j) => { const [x, y] = XY(j), on = st.on.includes(j);
          s += `<g data-t="c${j}" class="ad1-tap"><path d="M${x - 90} ${y + 26} Q${x - 92} ${y - 30} ${x} ${y - 34} Q${x + 92} ${y - 30} ${x + 90} ${y + 26} Z" fill="${on ? '#D9F2E7' : '#FFF0F4'}" stroke="${on ? '#1E9C70' : '#E5487A'}" stroke-width="3"/>${ad1T(x, y + 6, c.t, { s: 18, c: '#2B2550' })}${on ? ad1T(x, y + 24, '✓', { s: 16, c: '#1E9C70' }) : ''}</g>`; });
        return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.on.includes(j)) return; if (!cards[j].ok) return { bad: `${cards[j].t} ไม่เป็นจริง — ลองคิดดูว่าผลลัพธ์ถูกไหม` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === 4) st.win = true; },
      key: st => 'c' + cards.findIndex((c, j) => c.ok && !st.on.includes(j)), solve(st) { st.on = cards.map((c, j) => c.ok ? j : -1).filter(j => j >= 0); },
      steps: [], dots: () => [], doneMs: 1900, revealMsg: () => good.join(' · '), doneMsg: () => `ถูกต้อง! บวก 2 ประโยค ลบ 2 ประโยค` }; },

  /* 70 เครื่องย้อนกลับ */
  c2bMachine(_i, _b, _m, r) { const lv = r.lv || 0; let x, a, b = 0, R, t = 0;
    do { t++; x = rnd(110, 600); a = rnd(105, 390); b = lv === 2 ? rnd(105, 300) : 0; R = lv === 1 ? x - a : x + a - b; } while (t < 300 && (R < 20 || R > 999 || x + a > 999 || a === b || R === a || R === b));
    const ops = lv === 1 ? [['−', a]] : lv === 0 ? [['+', a]] : [['+', a], ['−', b]], inv = o => o === '+' ? '−' : '+', mid = lv === 2 ? R + b : null;
    const sent = `☐ ${ops.map(([o, v]) => o + ' ' + v).join(' ')} = ${R}`, back = lv === 2 ? `${R} + ${b} − ${a}` : `${R} ${inv(ops[0][0])} ${a}`, badB = lv === 2 ? [`${R} − ${b} + ${a}`, `${R} + ${a} − ${b}`] : [`${R} ${ops[0][0]} ${a}`, `${a} − ${R}`];
    return { ready: true, init() { },
      ask: st => st.done ? `☐ = ${x}` : st.step === 0 ? `${sent} — เดินย้อนเครื่องต้องคิดอย่างไร` : lv === 2 && st.step === 1 ? `ย้อนเครื่องที่ 2: ${R} + ${b} = ?` : `☐ เท่ากับเท่าใด`,
      hint: st => st.step === 0 ? 'เดินย้อน = เริ่มจากผลลัพธ์ แล้วทำตรงข้ามจากเครื่องสุดท้ายย้อนไปเครื่องแรก (บวก ↔ ลบ)' : lv === 2 && st.step === 1 ? `${R} + ${b}` : `${lv === 2 ? mid : R} ${inv(ops[0][0])} ${a}`,
      draw(st) { let s = bhSand() + `<path d="M40 190 H560" stroke="#9C97B6" stroke-width="10" stroke-linecap="round"/>`; const M = ops.length, xs = M === 1 ? [300] : [230, 390];
        ops.forEach(([o, v], j) => { s += `<rect x="${xs[j] - 70}" y="110" width="140" height="120" rx="20" fill="${o === '+' ? '#1B8862' : '#2F7BC0'}"/><rect x="${xs[j] - 50}" y="130" width="100" height="54" rx="10" fill="#fff"/>` + ad1T(xs[j], 168, `${o} ${v}`, { s: 26, c: o === '+' ? '#1B8862' : '#2F7BC0' }) + ad1T(xs[j], 216, `เครื่องที่ ${j + 1}`, { s: 13, c: '#fff', th: 1 }); });
        s += `<g>${p1Art('giftbox', 70, 215, 70)}</g>` + bhTag(70, 112, st.done ? x : '?', st.done ? '#1E9C70' : '#E5487A', 26) + ad1T(70, 250, 'ใส่เข้า', { s: 14, c: '#5E5883', th: 1 });
        s += bhTag(530, 160, R, '#7C5CE0', 28) + ad1T(530, 214, 'ออกมา', { s: 14, c: '#5E5883', th: 1 });
        if (mid != null && (st.step >= 2 || st.done)) s += bhTag(310, 70, mid, '#EC7F1E', 22);
        if (st.step >= 1) s += `<path d="M520 250 C420 320 180 320 80 262" fill="none" stroke="#E5487A" stroke-width="3" stroke-dasharray="7 5"/>` + qzTag(300, 312, `ย้อน: ${back}`, { s: 18, ...QZ_RED, w: 240, d: 0 });
        return s; },
      steps: [{ ans: back, opts: qzSO(back, badB), wide: true }, ...(lv === 2 ? [{ ans: mid, opts: bhOpts(mid, [R - b, mid + 10, mid - 10]) }] : []), { ans: x, opts: bhOpts(x, [lv === 1 ? R - a : R + a, x + 10, x - 10].filter(v => v >= 0)) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${x}${ops.map(([o, v]) => ` ${o} ${v}`).join('')} = ${R}` }; },

  /* 71 โจทย์มีข้อมูลเกิน */
  c2bNeed(_i, _b, _m, r) { const lv = r.lv || 0, [n1] = shuffle(BB_NM), IT = [['ball', 'ลูกบอล', 'ลูก'], ['icecream', 'ไอศกรีม', 'แท่ง'], ['coconut', 'มะพร้าว', 'ลูก']], [ia, ib] = shuffle([0, 1, 2]);
    const op = lv === 1 ? '+' : lv === 0 ? '−' : pick(['+', '−']); let a, b, x, t = 0;
    do { t++; a = rnd(150, 700); b = rnd(105, op === '+' ? 999 - a : a - 30); x = rnd(40, 400); } while (t < 200 && ((op === '+' ? a + b > 999 : b >= a) || x === a || x === b));
    const A = IT[ia], X = IT[ib], ans = op === '+' ? a + b : a - b;
    const story = op === '+' ? [`ร้าน${n1}มี${A[1]} ${a} ${A[2]}`, `มี${X[1]} ${x} ${X[2]}`, `ซื้อ${A[1]}มาเพิ่ม ${b} ${A[2]}`, `ตอนนี้มี${A[1]}กี่${A[2]}`] : [`ร้าน${n1}มี${A[1]} ${a} ${A[2]}`, `มี${X[1]} ${x} ${X[2]}`, `ขาย${A[1]}ไป ${b} ${A[2]}`, `เหลือ${A[1]}กี่${A[2]}`];
    const tags = shuffle([{ v: a, need: 1, k: A[0] }, { v: b, need: 1, k: A[0], d: 1 }, { v: x, k: X[0] }]), right = `${a} ${op} ${b} = ☐`;
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `${story.join(' ')} — แตะเฉพาะจำนวนที่ต้องใช้ตอบ (${st.on.length}/2)` : st.done ? `${story[3].replace(/กี่.*/, '')} ${ans} ${A[2]}` : st.step === 0 ? `${story[3]} เขียนประโยคสัญลักษณ์ได้ข้อใด` : `${right} — ☐ เท่ากับเท่าใด`,
      hint: st => !st.ready ? `คำถามถามเรื่อง${A[1]} จำนวนของ${X[1]}ไม่ได้ใช้` : st.step === 0 ? (op === '+' ? 'ซื้อมาเพิ่ม → มากขึ้น → บวก' : 'ขายไป → เหลือ → ลบ') : `คิด ${a} ${op} ${b}`,
      draw(st) { let s = bhSea(120) + `<rect x="20" y="12" width="560" height="96" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(300, 44, `${story[0]} ${story[1]}`, { s: 19, th: 1 }) + ad1T(300, 76, `${story[2]} ${story[3]}`, { s: 19, th: 1, c: '#5E5883' });
        tags.forEach((g, j) => { const x0 = 110 + j * 190, on = st.on.includes(j);
          s += `<g data-t="n${j}" class="ad1-tap"><rect x="${x0 - 80}" y="140" width="160" height="170" rx="16" fill="${on ? '#D9F2E7' : '#FFFDF6'}" stroke="${on ? '#1E9C70' : '#C98A4B'}" stroke-width="3"/>${p1Art(g.k, x0, 250, 86)}${bhSign(x0, 280, 110, (g.d ? (op === '+' ? '+' : '−') : '') + g.v, { s: 22, f: '#fff', st: on ? '#1E9C70' : '#2F7BC0', c: on ? '#1E9C70' : '#1F5F94' })}${ad1T(x0, 168, g.d ? (op === '+' ? 'ซื้อเพิ่ม' : 'ขายไป') : 'มีอยู่', { s: 14, c: '#9C6B3E', th: 1 })}</g>`; });
        if (st.done) s += qzTag(300, 128, `${a} ${op} ${b} = ${ans}`, { s: 20, ...QZ_GRN, w: 200 }); return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (st.on.includes(j)) return; if (!tags[j].need) return { bad: `${tags[j].v} เป็นจำนวน${X[1]} ไม่เกี่ยวกับคำถามเรื่อง${A[1]}` }; st.on.push(j); sfx.pop && sfx.pop(3); if (st.on.length === 2) st.ready = true; },
      key: st => 'n' + tags.findIndex((g, j) => g.need && !st.on.includes(j)), solve(st) { st.on = tags.map((g, j) => g.need ? j : -1).filter(j => j >= 0); },
      steps: [{ ans: right, opts: qzSO(right, [`${a} ${op === '+' ? '−' : '+'} ${b} = ☐`, `${a} ${op} ${x} = ☐`]), wide: true }, { ans, opts: bhOpts(ans, [op === '+' ? a - b : a + b, ans + 10, ans - 10].filter(v => v >= 0 && v <= 1000)) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${a} ${op} ${b} = ${ans} (จำนวน${X[1]}ไม่ได้ใช้)` }; },

  /* 72 ปริศนาใครมีมากที่สุด */
  c2bWho(_i, _b, _m, r) { const lv = r.lv || 0, N = shuffle(BB_NM).slice(0, 3); let A, d1, d2, t = 0;
    const cTop = lv === 0 ? false : lv === 1 ? true : !!rnd(0, 1); /* ใครมากสุดไม่ซ้ำแบบเดิมทุกข้อ */
    do { t++; A = rnd(250, 800); d1 = rnd(105, 240); d2 = cTop ? rnd(d1 + 5, d1 + 120) : rnd(60, d1 - 5); } while (t < 200 && (A - d1 + d2 > 999 || A - d1 < 20 || d2 === d1));
    const B = A - d1, Cv = B + d2, vals = [A, B, Cv], top = vals.indexOf(Math.max(...vals));
    const clue = [`${N[0]}เก็บเปลือกหอยได้ ${A} ชิ้น`, `${N[1]}เก็บได้น้อยกว่า${N[0]} ${d1} ชิ้น`, `${N[2]}เก็บได้มากกว่า${N[1]} ${d2} ชิ้น`];
    return { ready: true, init() { },
      ask: st => st.done ? `${N[top]}มีมากที่สุด` : st.step === 0 ? `${N[1]}เก็บเปลือกหอยได้กี่ชิ้น` : st.step === 1 ? `${N[2]}เก็บเปลือกหอยได้กี่ชิ้น` : 'ใครเก็บเปลือกหอยได้มากที่สุด',
      hint: st => st.step === 0 ? `น้อยกว่า → ลบ: ${A} − ${d1}` : st.step === 1 ? `มากกว่า → บวก: ${B} + ${d2}` : `เทียบ ${A}, ${B}, ${Cv}`,
      draw(st) { let s = bhSand() + `<rect x="16" y="60" width="568" height="104" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + clue.map((c, j) => ad1T(34, 90 + j * 30, `${j + 1}. ${c}`, { s: 18, th: 1, a: 'start', c: ['#C2185B', '#1F5F94', '#1E9C70'][j] })).join('');
        N.forEach((nm, j) => { const x = 110 + j * 190, kn = j === 0 || st.step > j - 1 || st.done, win = st.done && j === top;
          s += `${win ? `<g class="tx-pop">${p1Art('medal', x + 46, 220, 40)}</g>` : ''}${p1Move('p1-bob', p1Art('kid' + [2, 5, 8][j], x, 318, 100), -j * .4)}` + bhSign(x, 196, 120, nm, { th: 1, s: 18, f: '#fff', st: ['#E5487A', '#2F7BC0', '#1E9C70'][j], c: ['#C2185B', '#1F5F94', '#1E9C70'][j] }) + bhTag(x - 54, 250, kn ? vals[j] : '?', ['#E5487A', '#2F7BC0', '#1E9C70'][j], 26); });
        return s; },
      steps: [{ ans: B, opts: bhOpts(B, [A + d1, B + 10, B - 10]) }, { ans: Cv, opts: bhOpts(Cv, [B - d2 >= 0 ? B - d2 : Cv + 1, A + d2, Cv + 10]) }, { ans: N[top], opts: N.slice(), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${N[0]} ${A} · ${N[1]} ${B} · ${N[2]} ${Cv} → ${N[top]}มากที่สุด` }; },

  /* 73 ประโยค → ภาพเรื่อง */
  c2bStory(_i, _b, _m, r) { const lv = r.lv || 0, [n1, n2] = shuffle(BB_NM), op = lv === 0 ? '−' : lv === 1 ? '+' : pick(['+', '−']); let a, b, t = 0;
    do { t++; a = rnd(200, 800); b = rnd(105, op === '+' ? 999 - a : a - 50); } while (t < 200 && (op === '+' ? a + b > 999 : b >= a));
    const ans = op === '+' ? a + b : a - b, sent = `${a} ${op} ${b} = ☐`, it = pick([['shell', 'เปลือกหอย', 'ชิ้น'], ['fish', 'ปลา', 'ตัว'], ['starfishA', 'ดาวทะเล', 'ตัว']]);
    const S = { give: [`${n1}มี${it[1]} ${a} ${it[2]}`, `ให้${n2}ไป ${b} ${it[2]}`, '−'], get: [`${n1}มี${it[1]} ${a} ${it[2]}`, `เก็บได้เพิ่ม ${b} ${it[2]}`, '+'], less: [`${n1}มี${it[1]} ${a} ${it[2]}`, `${n2}มีน้อยกว่า ${b} ${it[2]}`, '−'], more: [`${n1}มี${it[1]} ${a} ${it[2]}`, `${n2}มีมากกว่า ${b} ${it[2]}`, '+'], wrongNum: [`${n1}มี${it[1]} ${b} ${it[2]}`, `เก็บได้เพิ่ม ${a} ${it[2]}`, '+'] };
    const okKey = op === '−' ? pick(['give', 'less']) : pick(['get', 'more']), badKeys = op === '−' ? ['get', 'more'] : ['give', 'less'], C = shuffle([{ k: okKey, ok: 1 }, ...shuffle(badKeys).slice(0, 2).map(k => ({ k }))]), jOk = C.findIndex(c => c.ok);
    return { ready: true, init() { },
      ask: st => st.done ? `${a} ${op} ${b} = ${ans}` : st.step === 0 ? `ภาพเรื่องไหนตรงกับประโยค ${sent} (แตะภาพ)` : `${sent} — ☐ เท่ากับเท่าใด`,
      hint: st => st.step === 0 ? (op === '+' ? 'ประโยคบวก: เรื่องที่ได้เพิ่ม หรือมากกว่า' : 'ประโยคลบ: เรื่องที่ให้ไป เอาออก หรือน้อยกว่า') : `คิด ${a} ${op} ${b}`,
      draw(st) { let s = bhSea(70) + qzTag(300, 34, st.done ? `${a} ${op} ${b} = ${ans}` : sent, { s: 26, ...QZ_BLU, w: 260, h: 48 });
        C.forEach((c, j) => { const x = 16 + j * 194, on = st.done && j === jOk, L = S[c.k];
          s += `<g data-t="s${j}" class="ad1-tap"><rect x="${x}" y="74" width="180" height="252" rx="16" fill="${on ? '#D9F2E7' : '#fff'}" stroke="${on ? '#1E9C70' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}"/>${ad1T(x + 90, 102, QZ_SC[j], { s: 18, c: '#7C5CE0', th: 1 })}${bbScene(c.k, x, it[0], j)}${ad1T(x + 90, 286, L[0], { s: 13, th: 1 })}${ad1T(x + 90, 310, L[1], { s: 13, th: 1, c: L[2] === '+' ? '#1B8862' : '#C2185B' })}</g>`; });
        return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: QZ_SC[+t.slice(1)] }; }, key: () => 's' + jOk,
      steps: [{ ans: QZ_SC[jOk], opts: QZ_SC.slice(), wide: true }, { ans, opts: bhOpts(ans, [op === '+' ? a - b : a + b <= 1000 ? a + b : ans + 1, ans + 10, ans - 10].filter(v => v >= 0)) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${S[okKey][0]} ${S[okKey][1]} → ${a} ${op} ${b} = ${ans}` }; }
});

[[61, 'c2bBlocks', 'บล็อกกระจัดกระจายบนผ้าปูหาด'], [62, 'c2bHideA', 'ปูซ่อนเลขในการตั้งบวก'], [63, 'c2bBuoy', 'ทุ่นคู่ผลบวกตรงเป้า'], [64, 'c2bPyr', 'ปิรามิดถังทราย'], [65, 'c2bTrade', 'ร้านแลกแผ่นตาราง'], [66, 'c2bHideS', 'ปูซ่อนเลขในการตั้งลบ'], [67, 'c2bSpot', 'ปูตัวไหนคิดถูก'],
  [68, 'c2bBoat', 'เรือส่งของแวะเกาะ'], [69, 'c2bFamily', 'ครอบครัวตัวเลขบนเกาะ'], [70, 'c2bMachine', 'เครื่องย้อนกลับ'], [71, 'c2bNeed', 'โจทย์มีข้อมูลเกิน'], [72, 'c2bWho', 'ปริศนาใครมีมากที่สุด'], [73, 'c2bStory', 'ประโยคนี้คือเรื่องไหน']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C2.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
