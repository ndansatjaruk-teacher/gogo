/* =========================================================
   v390 แบบฝึกหัดเสริม (เกมเชาวน์) ป.3 บทที่ 2 การบวกและการลบ (ด่าน 111–118) · ธีมป่าดิบชื้น · Q.addPlay · คำนำหน้า j3b · ชนิดเกม c3b*
   111 c3bAdd    ตั้งบวกไม่ทด: แตะแป้นเลขเติมผลลัพธ์จากหลักหน่วย · ด่านยาก ใบไม้บังเลขในตัวตั้ง/ตัวบวก
   112 c3bCarry  ตั้งบวกมีทด: เมล็ดทดขึ้นไปหลักถัดไปเอง (ใส่ทั้งสองหลัก = ผิด) · ทดหลายหลัก · เลขหายแบบมีทด
   113 c3bSub    ตั้งลบไม่กระจาย · ด่านยากหาเลขที่หายไปในตัวลบ
   114 c3bBorrow ตั้งลบมีกระจาย (เห็นการขีดฆ่าและเติม 10) · กระจายหลายหลัก · ข้ามศูนย์ เช่น 50,000 − …
   115 c3bBal    ตาชั่งป่า: วางตุ้มให้สมดุล □ + 2,350 = 5,000 → □ = 5,000 − 2,350
   116 c3bBridge สะพานขาดแผ่นไม้: แตะแผ่นไม้ที่ถูก □ ในประโยคลบ แล้วเลือกประโยคที่ใช้หา □
   117 c3bBar    แถบโจทย์: แตะตำแหน่งของ “?” บนแถบ (ผลรวม / ส่วนย่อย / ผลต่าง) → ประโยค → คำตอบ
   118 c3bTwo    ช้างขนซุง: โจทย์ 2 ขั้น เรียงการ์ดขั้นตอนก่อน แล้วหาคำตอบทีละขั้น
   ใช้ตัวช่วยกลาง j3* ของ p3jn.js · ไฟล์นี้อยู่หลัง p3bd.js · ตัวเลขไม่เกิน 100,000
   ========================================================= */
const j3bD = (n, c) => Math.floor(n / 10 ** c) % 10;
const j3bLen = n => String(n).length;
/* ตั้งบวก/ลบในแนวตั้ง: A op B = R · blanks = [[แถว 0|1|2, หลัก]] เรียงตามลำดับที่ต้องเติม · marks = แสดงตัวทด/การกระจายของหลักที่ทำเสร็จ */
function j3bCol(A, B, op, R, blanks, st, o = {}) { const W = Math.max(j3bLen(A), j3bLen(B), j3bLen(R)), X = c => 430 - c * 58, Y = [96, 150, 222], rows = [A, B, R];
  let s = `<rect x="${X(W - 1) - 70}" y="44" width="${(W + 1) * 58 + 40}" height="210" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(X(W - 1) - 44, Y[1] + 12, op, { s: 34, c: '#C2185B' }) + `<path d="M${X(W - 1) - 60} ${Y[1] + 26} H${X(0) + 30}" stroke="#2B2550" stroke-width="4"/>`;
  const filled = k => k < st.k, cur = blanks[st.k] || [];
  /* ตัวทด/กระจายของหลักที่ทำเสร็จ (เฉพาะโหมดเติมผลลัพธ์) */
  if (o.marks) { const doneCols = blanks.filter((b, k) => b[0] === 2 && filled(k)).map(b => b[1]); let cin = 0; const topEff = [];
    for (let c = 0; c < W; c++) { const t = j3bD(A, c) - (op === '−' ? cin : 0), b = j3bD(B, c); topEff[c] = t;
      if (op === '+') { const sum = j3bD(A, c) + b + cin; cin = sum >= 10 ? 1 : 0; if (cin && doneCols.includes(c) && c + 1 < W) s += `<g class="tx-pop"><circle cx="${X(c + 1)}" cy="${Y[0] - 36}" r="12" fill="#B06A2B" stroke="#6B3E12" stroke-width="2"/>${ad1T(X(c + 1), Y[0] - 31, 1, { s: 14, c: '#fff' })}</g>`; }
      else { const need = t < b; if (need && doneCols.includes(c)) { s += `<g class="tx-pop">${ad1T(X(c) - 20, Y[0] - 14, '1', { s: 15, c: '#E5487A' })}</g>`; let k = c + 1; s += `<path d="M${X(k) - 14} ${Y[0] + 6} L${X(k) + 14} ${Y[0] - 26}" stroke="#E5487A" stroke-width="3"/>` + ad1T(X(k), Y[0] - 34, (j3bD(A, k) + 9) % 10, { s: 15, c: '#E5487A' }); } cin = need ? 1 : 0; } } }
  rows.forEach((n, r) => { for (let c = 0; c < W; c++) { if (c >= j3bLen(n)) continue; const bi = blanks.findIndex(b => b[0] === r && b[1] === c), d = j3bD(n, c), x = X(c), y = Y[r];
      if (bi >= 0 && !filled(bi)) s += `<rect x="${x - 22}" y="${y - 30}" width="44" height="44" rx="8" fill="${bi === st.k ? '#FFF0B8' : '#fff'}" stroke="${bi === st.k ? '#E5A92E' : '#C9C3E3'}" stroke-width="${bi === st.k ? 3.5 : 2}" stroke-dasharray="${bi === st.k ? '' : '5 4'}"/>` + (r < 2 ? p1Art('leaf', x + 14, y - 10, 22) : '');
      else s += ad1T(x, y + 4, d, { s: 34, c: bi >= 0 ? '#1E7A55' : '#2B2550' });
      if (c % 3 === 0 && c && c < j3bLen(n)) s += ad1T(x + 30, y + 6, ',', { s: 26, c: '#2B2550' }); } });
  if (!o.noPad && st.k < blanks.length) for (let d = 0; d < 10; d++) s += `<g data-t="k${d}" class="ad1-tap"><rect x="${54 + d * 50}" y="270" width="44" height="46" rx="10" fill="#EEF6FF" stroke="#2F7BC0" stroke-width="2.5"/>${ad1T(76 + d * 50, 302, d, { s: 24, c: '#1F5F94' })}</g>`;
  return s; }
const j3bWant = (A, B, R, blanks, k) => { const [r, c] = blanks[k]; return j3bD([A, B, R][r], c); };
/* ลำดับช่องผลลัพธ์จากหลักหน่วย */
const j3bRes = R => [...Array(j3bLen(R)).keys()].map(c => [2, c]);
/* หาจำนวนที่ไม่มีทด/กระจาย หรือมีตามจำนวนที่ต้องการ */
function j3bPair(op, carries, o = {}) { for (let t = 0; t < 4000; t++) { const A = rnd(o.alo || 10000, o.ahi || 89999), B = op === '+' ? rnd(o.blo || 1000, Math.min(o.bhi || 49999, 99999 - A)) : rnd(o.blo || 1000, Math.min(o.bhi || 49999, A - 1)); if (B < 100) continue;
    let cin = 0, n = 0; for (let c = 0; c < 5; c++) { if (op === '+') { const s = j3bD(A, c) + j3bD(B, c) + cin; cin = s >= 10 ? 1 : 0; n += cin; } else { const need = j3bD(A, c) - cin < j3bD(B, c); cin = need ? 1 : 0; n += cin; } }
    if (o.zero && !(A % 10000 === 0)) continue; if (carries === n || carries === 'any' && n >= 2) return [A, B, op === '+' ? A + B : A - B]; } return op === '+' ? [21342, 13425, 34767] : [58796, 23452, 35344]; }

Object.assign(AD1_GEN, Object.fromEntries(['c3bAdd', 'c3bCarry', 'c3bSub', 'c3bBorrow', 'c3bBal', 'c3bBridge', 'c3bBar', 'c3bTwo'].map(k => [k, i => [i, 0, i % 3]])));

/* เกมตั้งบวก/ลบ ใช้ร่วมกัน 111–114 */
function j3bColGame(op, mode, r) { const lv = r.lv || 0; let A, B, R, blanks;
  if (mode === 'plain') { [A, B, R] = j3bPair(op, 0, lv === 0 ? { ahi: 59999, bhi: 30000 } : {}); blanks = lv < 2 ? j3bRes(R) : (op === '+' ? [[0, 3], [1, 1], [0, 0]] : [[1, 3], [1, 2], [1, 0]]); }
  else if (op === '+') { [A, B, R] = j3bPair('+', lv === 0 ? 1 : lv === 1 ? 'any' : 'any', { ahi: 69999 }); blanks = lv < 2 ? j3bRes(R) : [[0, 1], [1, 0], [2, 3]]; }
  else { if (lv === 2) { A = rnd(2, 9) * 10000; B = rnd(1, A / 10000 - 1) * 10000 + rnd(1000, 9999); R = A - B; } else [A, B, R] = j3bPair('−', lv === 0 ? 1 : 'any'); blanks = j3bRes(R); }
  blanks.sort((p, q) => p[1] - q[1] || p[0] - q[0]); /* v423 ถามจากหลักขวา (หน่วย) ไปซ้ายเสมอ ตามลำดับการบวก/ลบทีละหลัก (ทด/กระจาย) */
  const marks = blanks[0][0] === 2, carryCols = [], W = Math.max(j3bLen(A), j3bLen(B));
  { let cin = 0; for (let c = 0; c < W; c++) { if (op === '+') { const s = j3bD(A, c) + j3bD(B, c) + cin; cin = s >= 10 ? 1 : 0; } else { const need = j3bD(A, c) - cin < j3bD(B, c); cin = need ? 1 : 0; } if (cin) carryCols.push(c); } }
  const colHint = c => { if (op === '+') { let cin = 0; for (let k = 0; k < c; k++) cin = j3bD(A, k) + j3bD(B, k) + cin >= 10 ? 1 : 0; const s = j3bD(A, c) + j3bD(B, c) + cin; return `${j3bD(A, c)} + ${j3bD(B, c)}${cin ? ' + 1 (ทด)' : ''} = ${s}${s >= 10 ? ` เขียน ${s % 10} ทด 1` : ''}`; }
    let cin = 0; for (let k = 0; k < c; k++) cin = j3bD(A, k) - cin < j3bD(B, k) ? 1 : 0; const t = j3bD(A, c) - cin, b = j3bD(B, c); return t < b ? `${t} ลบ ${b} ไม่พอ → กระจายมา 10: ${t + 10} − ${b} = ${t + 10 - b}` : `${t} − ${b} = ${t - b}`; };
  const sentence = `${fmt(A)} ${op} ${fmt(B)} = ${fmt(R)}`;
  return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? (marks ? `ตั้ง${op === '+' ? 'บวก' : 'ลบ'} — แตะแป้นเลขเติมผลลัพธ์ทีละหลัก เริ่มจากหลักหน่วย` : 'ใบไม้บังเลขโดดไว้ — แตะแป้นเลขเติมช่องที่สว่าง') : st.done ? sentence : `${fmt(R)} อ่านว่าอย่างไร`,
    hint: st => { const b = blanks[st.k]; if (!b) return 'อ่านจากหลักซ้ายไปขวา'; return b[0] === 2 ? colHint(b[1]) : op === '+' ? `หลัก${J3_PL[b[1]]}: ผลลัพธ์ ${j3bD(R, b[1])} ลบอีกตัว (ระวังตัวทด)` : `หลัก${J3_PL[b[1]]}: ตัวตั้ง − ผลลัพธ์ (ระวังการกระจาย)`; },
    draw(st) { return j3Bg({ trees: false }) + p1Move('p1-sway', p1Art('frog', 64, 120, 60), -.3) + j3bCol(A, B, op, R, blanks, st, { marks }) + (st.ready ? qzTag(300, 300, sentence, { s: 19, ...QZ_GRN, w: 300 }) : ''); },
    tap(id, st) { if (st.ready) return; const d = +id.slice(1), want = j3bWant(A, B, R, blanks, st.k), b = blanks[st.k];
      if (d !== want) return { bad: b[0] === 2 ? colHint(b[1]) : `ลองแทน ${d} แล้วคิดหลัก${J3_PL[b[1]]}อีกครั้ง` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === blanks.length) st.ready = true; },
    key: st => 'k' + j3bWant(A, B, R, blanks, st.k), solve(st) { st.k = blanks.length; st.ready = true; },
    steps: [j3Words(R, [R + (op === '+' ? -1 : 1) * 10 ** (carryCols.length ? carryCols[0] + 1 : 1), R + 1000, R + 10])], dots: () => [], doneMsg: () => `ถูกต้อง! ${sentence}` }; }

Object.assign(AD1_GAMES, {
  c3bAdd: (_i, _b, _m, r) => j3bColGame('+', 'plain', r),
  c3bCarry: (_i, _b, _m, r) => j3bColGame('+', 'carry', r),
  c3bSub: (_i, _b, _m, r) => j3bColGame('−', 'plain', r),
  c3bBorrow: (_i, _b, _m, r) => j3bColGame('−', 'borrow', r),

  /* 115 ตาชั่งป่า */
  c3bBal(_i, _b, _m, r) { const lv = r.lv || 0, K = lv === 0 ? 100 : lv === 1 ? 10 : 50, T = rnd(30, 90) * (lv === 0 ? 100 : 100) + (lv === 1 ? rnd(1, 9) * 10 : 0), a = rnd(5, Math.floor(T / K) - 5) * K, X = T - a;
    const W = lv === 1 ? [1000, 500, 100, 50, 10] : [10000, 1000, 500, 100, 50].filter(w => w % K === 0 || w > K), Wt = W.filter(w => w >= K);
    const pre = lv === 2 ? rnd(1, 3) * 1000 : 0, R2 = T + pre;
    return { ready: false, init(st) { st.p = []; },
      ask: st => !st.ready ? `วางตุ้มในจาน □ ให้ตาชั่งสมดุล${lv === 2 ? ` (ขวามี ${fmt(T)} กับ ${fmt(pre)})` : ''}` : st.done ? `□ = ${fmt(X + pre)}` : '□ มีค่าเท่าใด',
      hint: st => !st.ready ? `ต้องการอีก ${fmt(Math.max(0, R2 - a - st.p.reduce((x, y) => x + y, 0)))}` : `□ = ${fmt(R2)} − ${fmt(a)}`,
      draw(st) { const sum = a + st.p.reduce((x, y) => x + y, 0), diff = sum - R2, t = Math.max(-8, Math.min(8, diff / 400)); let s = j3Bg() + `<path d="M300 186 L272 250 H328Z" fill="#8A5A2E"/><circle cx="300" cy="186" r="8" fill="#6B3E12"/><g transform="rotate(${-t} 300 186)"><rect x="70" y="182" width="460" height="10" rx="5" fill="#C98A4B"/>`;
        s += `<path d="M100 192 L80 230 H230 L210 192" fill="#E8C48F" stroke="#8A5A2E" stroke-width="2.5"/>` + j3Card('', 84, 118, 66, 60, false, ad1T(117, 158, '□', { s: 30, c: '#E5487A' }), { f: '#fff', st: '#E5487A' }) + j3Card('', 154, 118, 80, 60, false, ad1T(194, 156, fmt(a), { s: 16 }), { f: '#DCEBFF', st: '#2F7BC0' });
        st.p.forEach((w, i) => { s += `<g class="tx-pop"><circle cx="${96 + (i % 6) * 24}" cy="${108 - Math.floor(i / 6) * 22}" r="11" fill="#C9C3E3" stroke="#6E6290" stroke-width="1.5"/></g>`; });
        s += `<path d="M390 192 L370 230 H520 L500 192" fill="#E8C48F" stroke="#8A5A2E" stroke-width="2.5"/>` + j3Card('', 386, 118, lv === 2 ? 70 : 120, 60, false, ad1T(lv === 2 ? 421 : 446, 156, fmt(T), { s: 17 }), { f: '#DCEBFF', st: '#2F7BC0' }) + (lv === 2 ? j3Card('', 460, 118, 70, 60, false, ad1T(495, 156, fmt(pre), { s: 17 }), { f: '#DCEBFF', st: '#2F7BC0' }) : '') + '</g>';
        s += ad1T(155, 92 - 30, `ในจาน □: ${fmt(st.p.reduce((x, y) => x + y, 0))}`, { s: 14, th: 1, c: '#6B3E12' });
        if (!st.ready) { Wt.forEach((w, i) => { s += `<g data-t="w${w}" class="ad1-tap"><circle cx="${80 + i * 92}" cy="292" r="30" fill="#C9C3E3" stroke="#6E6290" stroke-width="3"/>${ad1T(80 + i * 92, 298, fmt(w), { s: w >= 10000 ? 13 : 16 })}</g>`; }); s += `<g data-t="clr" class="ad1-tap"><rect x="510" y="270" width="76" height="44" rx="12" fill="#8C84A8"/>${ad1T(548, 298, 'ล้าง', { s: 16, c: '#fff', th: 1 })}</g>`; }
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'clr') { st.p = []; return; } const w = +id.slice(1), cur = st.p.reduce((x, y) => x + y, 0);
        if (a + cur + w > R2) return { bad: `ใส่ ${fmt(w)} แล้วจะเกิน — ฝั่ง □ จะหนักกว่า` }; st.p.push(w); sfx.pop && sfx.pop(4); if (a + cur + w === R2) st.ready = true; },
      key: st => { const left = R2 - a - st.p.reduce((x, y) => x + y, 0); return 'w' + Wt.find(w => w <= left); }, solve(st) { st.p = [X + pre]; st.ready = true; },
      steps: [j3Num(X + pre, [R2 + a, X + pre + K, a])], dots: () => [], doneMsg: () => `ถูกต้อง! □ + ${fmt(a)} = ${fmt(R2)} → □ = ${fmt(R2)} − ${fmt(a)} = ${fmt(X + pre)}` }; },

  /* 116 สะพานขาดแผ่นไม้ */
  c3bBridge(_i, _b, _m, r) { const lv = r.lv || 0; let A, X, R, eq, sR, sW;
    if (lv === 0) { A = rnd(5, 9) * 1000; X = rnd(1, A / 1000 - 1) * 1000 + rnd(1, 9) * 50; R = A - X; eq = `${fmt(A)} − □ = ${fmt(R)}`; sR = `${fmt(A)} − ${fmt(R)}`; sW = `${fmt(A)} + ${fmt(R)}`; }
    else if (lv === 1) { R = rnd(20, 60) * 100 + rnd(1, 9) * 10; const b = rnd(10, 40) * 100 + rnd(0, 9) * 10; X = R + b; A = b; eq = `□ − ${fmt(b)} = ${fmt(R)}`; sR = `${fmt(R)} + ${fmt(b)}`; sW = `${fmt(R)} − ${fmt(b)}`; }
    else { const b = rnd(20, 50) * 100, c = rnd(5, 20) * 100, d = rnd(5, 15) * 100; R = c + d; X = R + b; A = b; eq = `□ − ${fmt(b)} = ${fmt(c)} + ${fmt(d)}`; sR = `(${fmt(c)} + ${fmt(d)}) + ${fmt(b)}`; sW = `(${fmt(c)} + ${fmt(d)}) − ${fmt(b)}`; }
    const P = shuffle([X, lv === 0 ? A + R : Math.abs(R - A), X + 1000].filter((v, i, a) => a.indexOf(v) === i && v > 0 && v <= 100000)); while (P.length < 3) P.push(X + 100 * P.length);
    return { ready: false, init() { },
      ask: st => !st.ready ? `${eq} — แตะแผ่นไม้ที่ใช่ กระต่ายจะข้ามสะพานได้` : st.done ? `□ = ${fmt(X)}` : 'หา □ จากประโยคใด',
      hint: st => !st.ready ? 'ลองแทนแต่ละแผ่นในประโยค ดูว่าเป็นจริงไหม' : lv === 0 ? 'ตัวตั้ง − ผลลัพธ์ = ตัวลบ' : 'ตัวตั้ง = ผลลัพธ์ + ตัวลบ',
      draw(st) { let s = j3Bg({ trees: false }) + `<path d="M0 230 Q300 200 600 230 V340 H0Z" fill="#4FA3D1"/><rect x="0" y="150" width="140" height="190" fill="#7A5233"/><rect x="460" y="150" width="140" height="190" fill="#7A5233"/>`;
        for (let i = 0; i < 6; i++) { const x = 140 + i * 54, gap = i === 2 || i === 3; s += gap && !st.ready ? '' : `<rect x="${x + 2}" y="146" width="50" height="16" rx="3" fill="${gap ? '#FFE08A' : '#C98A4B'}" stroke="#6B3E12" stroke-width="2"/>`; }
        if (st.ready) s += ad1T(302, 160, fmt(X), { s: 15, c: '#6B3E12' });
        s += `<path d="M140 140 Q300 170 460 140" fill="none" stroke="#8A5A2E" stroke-width="3"/>` + p1Move('p1-bob', p1Art('rabbit', st.ready ? 520 : 80, 146, 56), -.2) + bhSign(300, 56, 360, eq, { s: 22, f: '#fff', st: '#7C5CE0', c: '#2B2550' });
        if (!st.ready) P.forEach((v, j) => { s += `<g data-t="p${j}" class="ad1-tap"><rect x="${90 + j * 150}" y="262" width="130" height="50" rx="8" fill="#C98A4B" stroke="#6B3E12" stroke-width="3"/>${ad1T(155 + j * 150, 294, fmt(v), { s: 20, c: '#fff' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const v = P[+id.slice(1)]; if (v !== X) return { bad: `ถ้า □ = ${fmt(v)} → ${eq.replace('□', fmt(v)).replace(/=.*/, '')}ไม่เท่ากับ ${lv === 2 ? fmt(R) : fmt(R)}` }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'p' + P.indexOf(X), solve(st) { st.ready = true; },
      steps: [{ ans: sR, opts: shuffle([sR, sW]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${eq.replace('□', fmt(X))}` }; },

  /* 117 แถบโจทย์ */
  c3bBar(_i, _b, _m, r) { const lv = r.lv || 0, n = pick(BTM_NM); let a, b, L, unk, sR, sW, ans, u;
    if (lv === 0) { a = rnd(20, 60) * 100 + rnd(0, 99); b = rnd(10, 30) * 100 + rnd(0, 99); u = 'ลูก'; L = [`สวนของ${n}เก็บทุเรียนได้ ${fmt(a)} ลูก`, `สวนข้าง ๆ เก็บได้ ${fmt(b)} ลูก รวมกันกี่ลูก`]; unk = 'whole'; ans = a + b; sR = `${fmt(a)} + ${fmt(b)}`; sW = `${fmt(a)} − ${fmt(b)}`; }
    else if (lv === 1) { a = rnd(40, 90) * 100 + rnd(0, 99); b = rnd(10, 35) * 100 + rnd(0, 99); u = 'ต้น'; L = [`ป่ามีต้นไม้ ${fmt(a)} ต้น เป็นต้นยาง ${fmt(b)} ต้น`, 'ที่เหลือเป็นต้นสัก มีต้นสักกี่ต้น']; unk = 'part'; ans = a - b; sR = `${fmt(a)} − ${fmt(b)}`; sW = `${fmt(a)} + ${fmt(b)}`; }
    else { a = rnd(40, 90) * 100 + rnd(0, 99); b = rnd(10, 35) * 100 + rnd(0, 99); u = 'คน'; L = [`วันเสาร์มีคนมาเที่ยวน้ำตก ${fmt(a)} คน วันอาทิตย์ ${fmt(b)} คน`, 'วันเสาร์มีคนมามากกว่าวันอาทิตย์กี่คน']; unk = 'diff'; ans = a - b; sR = `${fmt(a)} − ${fmt(b)}`; sW = `${fmt(a)} + ${fmt(b)}`; }
    const SP = ['whole', 'part', 'diff'];
    return { ready: false, init() { },
      ask: st => !st.ready ? 'แตะส่วนของแถบที่เป็นสิ่งที่โจทย์ถาม (?)' : st.done ? `${sR} = ${fmt(ans)} ${u}` : st.step === 0 ? 'ประโยคสัญลักษณ์คือข้อใด' : 'คำตอบคือเท่าใด',
      hint: st => !st.ready ? (lv === 0 ? 'ถามรวมกัน → ทั้งแถบ' : lv === 1 ? 'ถามส่วนที่เหลือ' : 'ถามมากกว่ากี่ → ส่วนที่ยาวเกินมา') : st.step === 0 ? (unk === 'whole' ? 'หาทั้งหมด → บวก' : 'หาส่วนที่เหลือ/ผลต่าง → ลบ') : 'ตั้งแล้วคิดทีละหลัก',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="12" y="10" width="576" height="76" rx="14" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + L.map((l, i) => ad1T(300, 40 + i * 30, l, { s: 17, th: 1, c: i ? '#C2185B' : '#2B2550' })).join('');
        const X0 = 70, Wd = 460, ka = lv === 2 ? 1 : a / (unk === 'whole' ? a + b : a), on = t => st.ready && t === unk;
        if (lv < 2) { const tot = unk === 'whole' ? a + b : a, xa = X0 + Wd * (unk === 'whole' ? a / tot : b / tot);
          s += `<g data-t="whole" class="ad1-tap"><rect x="${X0}" y="108" width="${Wd}" height="44" rx="8" fill="${on('whole') ? '#FFE08A' : '#DCEBFF'}" stroke="#2F7BC0" stroke-width="2.5"/>${ad1T(X0 + Wd / 2, 138, unk === 'whole' ? (st.ready ? 'รวม ?' : 'ทั้งหมด') : fmt(a), { s: 18, th: 1 })}</g>`;
          s += `<g data-t="${unk === 'whole' ? 'pa' : 'pa'}" class="ad1-tap"><rect x="${X0}" y="170" width="${xa - X0}" height="44" rx="8" fill="#D8EFC4" stroke="#1E9C70" stroke-width="2.5"/>${ad1T((X0 + xa) / 2, 200, unk === 'whole' ? fmt(a) : fmt(b), { s: 17, th: 1 })}</g>`;
          s += `<g data-t="part" class="ad1-tap"><rect x="${xa}" y="170" width="${X0 + Wd - xa}" height="44" rx="8" fill="${on('part') ? '#FFE08A' : '#FFF6E0'}" stroke="#E5A92E" stroke-width="2.5"/>${ad1T((xa + X0 + Wd) / 2, 200, unk === 'whole' ? fmt(b) : st.ready ? '?' : 'ที่เหลือ', { s: 17, th: 1 })}</g>`; }
        else { const xb = X0 + Wd * b / a; s += `<g data-t="whole" class="ad1-tap"><rect x="${X0}" y="110" width="${Wd}" height="44" rx="8" fill="#DCEBFF" stroke="#2F7BC0" stroke-width="2.5"/>${ad1T(X0 + Wd / 2, 140, `เสาร์ ${fmt(a)}`, { s: 17, th: 1 })}</g>`
            + `<g data-t="part" class="ad1-tap"><rect x="${X0}" y="172" width="${xb - X0}" height="44" rx="8" fill="#D8EFC4" stroke="#1E9C70" stroke-width="2.5"/>${ad1T((X0 + xb) / 2, 202, `อาทิตย์ ${fmt(b)}`, { s: 16, th: 1 })}</g>`
            + `<g data-t="diff" class="ad1-tap"><rect x="${xb}" y="172" width="${X0 + Wd - xb}" height="44" rx="8" fill="${on('diff') ? '#FFE08A' : '#fff'}" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="6 4"/>${ad1T((xb + X0 + Wd) / 2, 202, st.ready ? '?' : 'ส่วนที่เกิน', { s: 16, th: 1, c: '#C2185B' })}</g>`; }
        void ka; void SP; return s + p1Art('durian', 540, 290, 50); },
      tap(id, st) { if (st.ready) return; if (id !== unk) return { bad: lv === 0 ? 'โจทย์ถามรวมกัน — คือทั้งแถบ' : lv === 1 ? 'โจทย์ถามต้นสัก — คือส่วนที่เหลือ' : 'โจทย์ถามมากกว่ากี่คน — คือส่วนที่วันเสาร์เกินวันอาทิตย์' }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => unk, solve(st) { st.ready = true; },
      steps: [{ ans: sR, opts: shuffle([sR, sW]), wide: true }, j3Num(ans, [unk === 'whole' ? a - b : a + b, ans + 100, ans - 1000])], dots: () => [], doneMsg: () => `ถูกต้อง! ${sR} = ${fmt(ans)} ${u}` }; },

  /* 118 ช้างขนซุง สองขั้น */
  c3bTwo(_i, _b, _m, r) { const lv = r.lv || 0, n = pick(BTM_NM); let a, b, c, C, s1, s2, v1, v2, L;
    if (lv === 0) { a = rnd(20, 50) * 100; b = rnd(5, 20) * 100 + rnd(1, 9) * 10; c = rnd(10, 30) * 100; v1 = a + b; v2 = v1 - c; L = [`ลานไม้มีซุง ${fmt(a)} ท่อน ช้างขนมาเพิ่ม ${fmt(b)} ท่อน`, `แล้วขนไปสร้างบ้าน ${fmt(c)} ท่อน เหลือซุงกี่ท่อน`]; C = ['ขนมาเพิ่ม → บวก', 'ขนไปสร้างบ้าน → ลบ']; s1 = `${fmt(a)} + ${fmt(b)}`; s2 = `${fmt(v1)} − ${fmt(c)}`; }
    else if (lv === 1) { a = rnd(60, 95) * 100; b = rnd(10, 25) * 100; c = rnd(10, 25) * 100 + rnd(1, 9) * 10; v1 = b + c; v2 = a - v1; L = [`${n}มีเงิน ${fmt(a)} บาท ซื้อจักรยาน ${fmt(b)} บาท`, `และซื้อหมวกกันน็อก ${fmt(c)} บาท เหลือเงินกี่บาท`]; C = ['รวมราคาของที่ซื้อ → บวก', 'เงินที่มี − ราคารวม → ลบ']; s1 = `${fmt(b)} + ${fmt(c)}`; s2 = `${fmt(a)} − ${fmt(v1)}`; }
    else { a = rnd(30, 60) * 100 + rnd(1, 9) * 10; b = rnd(5, 20) * 100; c = a + b; v1 = a + b; v2 = a + v1; L = [`วันแรกปลูกต้นไม้ได้ ${fmt(a)} ต้น วันที่สองปลูกได้มากกว่าวันแรก ${fmt(b)} ต้น`, 'สองวันปลูกต้นไม้รวมกี่ต้น']; C = ['หาวันที่สอง: วันแรก + ที่มากกว่า', 'รวมสองวัน: วันแรก + วันที่สอง']; s1 = `${fmt(a)} + ${fmt(b)}`; s2 = `${fmt(a)} + ${fmt(v1)}`; }
    const CC = shuffle([0, 1]);
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะการ์ดขั้นตอนเรียงตามลำดับที่ต้องคิด (${st.on.length}/2)` : st.done ? `คำตอบ ${fmt(v2)}` : st.step === 0 ? `ขั้นที่ 1: ${s1} = ?` : `ขั้นที่ 2: ${s2} = ?`,
      hint: st => !st.ready ? 'ต้องรู้อะไรก่อน จึงจะหาคำตอบได้' : 'ตั้งแล้วคิดทีละหลัก',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="12" y="10" width="576" height="76" rx="14" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + L.map((l, i) => ad1T(300, 40 + i * 30, l, { s: 16, th: 1 })).join('');
        CC.forEach((k, j) => { const rk = st.on.indexOf(k), on = rk >= 0 || st.ready; s += j3Card(st.ready ? '' : 'c' + k, 40 + j * 270, 108, 250, 80, on, ad1T(165 + j * 270, 156, C[k], { s: 16, th: 1 }) + (on ? qzTag(60 + j * 270, 108, `${(rk >= 0 ? rk : k) + 1}`, { s: 15, ...QZ_GRN, w: 34 }) : '')); });
        if (st.ready) s += qzTag(300, 230, `① ${s1} = ${st.step >= 1 || st.done ? fmt(v1) : '?'}`, { s: 17, ...QZ_BLU, w: 300 }) + (st.step >= 1 || st.done ? qzTag(300, 274, `② ${s2} = ${st.done ? fmt(v2) : '?'}`, { s: 17, ...QZ_BLU, w: 300 }) : '');
        return s + p1Art('tree', 540, 320, 60); },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (st.on.includes(k)) return; if (k !== st.on.length) return { bad: 'ขั้นนี้ต้องใช้คำตอบของอีกขั้นก่อน' }; st.on.push(k); sfx.pop && sfx.pop(4); if (st.on.length === 2) st.ready = true; },
      key: st => 'c' + st.on.length, solve(st) { st.on = [0, 1]; st.ready = true; },
      steps: [j3Num(v1, [lv === 1 ? b - c > 0 ? b - c : v1 + 100 : a - b, v1 + 1000]), j3Num(v2, [lv === 0 ? a - c : lv === 1 ? a - b : a + b, v2 + 1000])], dots: () => [], doneMsg: () => `ถูกต้อง! ① ${s1} = ${fmt(v1)} ② ${s2} = ${fmt(v2)}` }; }
});

[[111, 'c3bAdd', 'ตั้งบวกในป่า'], [112, 'c3bCarry', 'เมล็ดทด'], [113, 'c3bSub', 'ตั้งลบในป่า'], [114, 'c3bBorrow', 'กระจายมัดไม้'], [115, 'c3bBal', 'ตาชั่งป่า'], [116, 'c3bBridge', 'สะพานขาดแผ่นไม้'], [117, 'c3bBar', 'แถบโจทย์'], [118, 'c3bTwo', 'ช้างขนซุง']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P3C2.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
