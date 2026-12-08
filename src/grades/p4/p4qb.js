/* =========================================================
   v407 (ผู้ใช้ขอ: เกมเสริม ป.4 โจทย์เชาวน์ เน้นภาพ) แบบฝึกหัดเสริม ป.4 บทที่ 2 การบวกและการลบจำนวนนับที่มากกว่า 100,000 (ด่าน 421–433) · Q.addPlay · คำนำหน้า q4b · ชนิดเกม c4b*
   421 c4bCarry   กองเหรียญประจำหลัก: เทเหรียญสองจำนวนรวมกัน หลักไหนครบ 10 แตะรวมเป็น 1 ส่งไปหลักซ้าย (การทดเห็นเป็นภาพ) → ผลบวก
   422 c4bBorrow  หยิบเหรียญออกทีละหลักจากหลักหน่วย ไม่พอ → แตะหลักซ้ายที่ใกล้ที่สุดที่มีเหรียญเพื่อแตก 1 เป็น 10 (ข้ามศูนย์ได้) → ผลลบ
   423 c4bEst     อูฐกดเครื่องคิดเลข: ปัดแต่ละจำนวน → ผลโดยประมาณ → คำตอบของอูฐสมเหตุสมผลไหม
   424 c4bCalc    เครื่องคิดเลข: กดปุ่มตามโจทย์ทีละปุ่ม (กดผิด = ช่วย) แล้วกด = → อ่านผลลัพธ์
   425 c4bTank    ถังน้ำกับประโยคการลบ □ − b = c / a − □ = c: แตะส่วนของแถบที่เป็น □ → ประโยคที่ใช้หา □ → □
   426 c4bCaravan กองคาราวานกับประโยคการบวก □ + b = c / a + □ = c: แตะส่วนที่เป็น □ → ประโยค → □
   427 c4bAsk     อ่านโจทย์: แตะชิ้นข้อความที่ “ถาม” แล้วแตะข้อมูลที่ “บอก” (มีข้อมูลเกินที่ไม่ต้องใช้) → ประโยค → คำตอบ
   428 c4bMore    “มากกว่า” อาจบวกหรือลบ: แตะส่วนที่ไม่รู้บนแผนภาพเปรียบเทียบ (จำนวนมาก / จำนวนน้อย / ผลต่าง) → ประโยค → คำตอบ
   429 c4bLess    “น้อยกว่า” แบบเดียวกัน
   430 c4bBus     รถโดยสารทะเลทราย: ผู้โดยสารขึ้นลงหลายป้าย หาจำนวนหลังผ่านแต่ละป้าย
   431 c4bShow    แสดงวิธีทำ: แตะการ์ด ถาม → บอก → ประโยคสัญลักษณ์ → วิธีทำ → ตอบ ตามลำดับ → คำตอบ
   432 c4bMakeS   สร้างโจทย์จากประโยคสัญลักษณ์: แตะการ์ดโจทย์ที่ตรง → คำตอบ
   433 c4bMakeP   สร้างโจทย์จากภาพ: แตะชิ้นตัวเลข/เครื่องหมายเติม □ ○ □ จากภาพ → คำตอบ
   ใช้ตัวช่วยกลาง q4* ของ p4qn.js · ไฟล์นี้อยู่หลัง p4qn.js
   ========================================================= */
const q4bD = (n, c) => Math.floor(n / 10 ** c) % 10;
const q4bNm = () => pick(['ฟ้าใส', 'ภูผา', 'ใบเตย', 'ต้นกล้า', 'น้ำหวาน', 'ดาวเหนือ']);
/* คอลัมน์เหรียญประจำหลัก: cnt[c] จำนวนเหรียญหลัก c (หน่วย = 0) · W คอลัมน์ · คืน svg */
function q4bCols(cnt, W, st, o = {}) { const cw = 560 / W, X = c => 20 + (W - 1 - c) * cw; let s = '';
  for (let c = 0; c < W; c++) { const x = X(c), n = cnt[c], hot = o.hot && o.hot(c), cur = o.cur === c;
    s += `<g${o.tap ? ` data-t="c${c}" class="ad1-tap"` : ''}><rect x="${x + 3}" y="60" width="${cw - 6}" height="196" rx="12" fill="${hot ? '#FFF0D0' : cur ? '#EEF6FF' : '#FFFDF6'}" stroke="${hot ? '#E5A92E' : cur ? '#2F7BC0' : '#D9CBB0'}" stroke-width="${hot || cur ? 3 : 2}"/>`;
    const per = 4; for (let k = 0; k < n; k++) { const cx = x + cw / 2 - (per - 1) * 8 + (k % per) * 16, cy = 238 - Math.floor(k / per) * 17; s += `<circle cx="${cx}" cy="${cy}" r="7" fill="${o.col ? o.col(c, k) : Q4_COL[c % Q4_COL.length]}" stroke="#4A3A2A" stroke-width="1.2"/>`; }
    s += '</g>' + ad1T(x + cw / 2, 82, Q4_PL[c], { s: 13, c: '#6B3E12', th: 1 }) + ad1T(x + cw / 2, 280, n, { s: 20, c: n >= 10 ? '#C2185B' : '#1F5F94' }) + (o.lab ? o.lab(c, x + cw / 2) : ''); }
  return s; }
/* แผนภาพแถบ ส่วนย่อย–ส่วนรวม: whole บน, parts ล่าง · q = 'W' | 'A' | 'B' ส่วนที่เป็น □ · ids สำหรับแตะ */
function q4bBar(a, b, q, st, o = {}) { const W = a + b, L = 70, R = 530, X = v => L + v / W * (R - L), y1 = o.y || 120, tap = !st.ready && o.tap, show = (k, v) => k === q && !st.done ? '□' : fmt(v), fill = k => st.ready && k === q ? '#FFE08A' : null;
  return `<g${tap ? ' data-t="pW" class="ad1-tap"' : ''}><rect x="${L}" y="${y1}" width="${R - L}" height="44" rx="8" fill="${fill('W') || o.cw || '#F2C66A'}" stroke="#8A5A1E" stroke-width="2.5"/>${ad1T((L + R) / 2, y1 + 29, show('W', W), { s: 18, c: '#4A2E10' })}</g>`
    + `<g${tap ? ' data-t="pA" class="ad1-tap"' : ''}><rect x="${L}" y="${y1 + 62}" width="${X(a) - L}" height="44" rx="8" fill="${fill('A') || o.ca || '#9CC9F2'}" stroke="#2F6FA0" stroke-width="2.5"/>${ad1T((L + X(a)) / 2, y1 + 91, show('A', a), { s: 17, c: '#1F3F64' })}</g>`
    + `<g${tap ? ' data-t="pB" class="ad1-tap"' : ''}><rect x="${X(a)}" y="${y1 + 62}" width="${R - X(a)}" height="44" rx="8" fill="${fill('B') || o.cb || '#F49AC1'}" stroke="#B5345F" stroke-width="2.5"/>${ad1T((X(a) + R) / 2, y1 + 91, show('B', b), { s: 17, c: '#6A1F3A' })}</g>`
    + (o.la ? ad1T((L + X(a)) / 2, y1 + 128, o.la, { s: 13, c: '#2F6FA0', th: 1 }) + ad1T((X(a) + R) / 2, y1 + 128, o.lb, { s: 13, c: '#B5345F', th: 1 }) + ad1T(L - 8, y1 + 28, o.lw, { s: 13, c: '#8A5A1E', a: 'end', th: 1 }) : ''); }

Object.assign(AD1_GEN, Object.fromEntries(['c4bCarry', 'c4bBorrow', 'c4bEst', 'c4bCalc', 'c4bTank', 'c4bCaravan', 'c4bAsk', 'c4bMore', 'c4bLess', 'c4bBus', 'c4bShow', 'c4bMakeS', 'c4bMakeP'].map(k => [k, i => [i, 0, i % 3]])));

/* 425 / 426: ประโยคที่มีตัวไม่ทราบค่า */
function q4bUnk(op, r) { const lv = r.lv || 0; let a, b; do { a = rnd(12, 89) * 1000 + rnd(1, 999); b = rnd(5, 60) * 1000 + rnd(1, 999); } while (a === b);
  const F = op === '−' ? [{ e: `□ − ${fmt(b)} = ${fmt(a)}`, q: 'W', ans: a + b, right: `${fmt(a)} + ${fmt(b)}`, w: [`${fmt(a)} − ${fmt(b)}`, `${fmt(b)} − ${fmt(a)}`] }, { e: `${fmt(a + b)} − □ = ${fmt(a)}`, q: 'B', ans: b, right: `${fmt(a + b)} − ${fmt(a)}`, w: [`${fmt(a + b)} + ${fmt(a)}`, `${fmt(a)} − ${fmt(b)}`] }, { e: `${fmt(a + b)} − ${fmt(b)} = □`, q: 'A', ans: a, right: `${fmt(a + b)} − ${fmt(b)}`, w: [`${fmt(a + b)} + ${fmt(b)}`, `${fmt(b)} + ${fmt(a)}`] }][lv === 2 ? rnd(0, 1) : lv]
    : [{ e: `□ + ${fmt(b)} = ${fmt(a + b)}`, q: 'A', ans: a, right: `${fmt(a + b)} − ${fmt(b)}`, w: [`${fmt(a + b)} + ${fmt(b)}`, `${fmt(b)} − ${fmt(a)}`] }, { e: `${fmt(a)} + □ = ${fmt(a + b)}`, q: 'B', ans: b, right: `${fmt(a + b)} − ${fmt(a)}`, w: [`${fmt(a + b)} + ${fmt(a)}`, `${fmt(a)} + ${fmt(b)}`] }, { e: `${fmt(a + b)} = ${fmt(a)} + □`, q: 'B', ans: b, right: `${fmt(a + b)} − ${fmt(a)}`, w: [`${fmt(a + b)} + ${fmt(a)}`, `${fmt(a)} − ${fmt(b)}`] }][lv];
  const tank = op === '−', LB = tank ? { lw: 'มีน้ำ', la: 'เหลือ', lb: 'ใช้ไป' } : { lw: 'รวม', la: 'กลุ่มแรก', lb: 'มาเพิ่ม' }, NM = { W: tank ? 'น้ำทั้งหมด (ส่วนรวม)' : 'ทั้งหมด (ส่วนรวม)', A: 'ส่วนย่อยข้างซ้าย', B: 'ส่วนย่อยข้างขวา' };
  return { ready: false, init(st) { },
    ask: st => !st.ready ? `${F.e} — □ คือส่วนไหนของแถบ แตะแถบนั้น` : st.done ? `□ = ${fmt(F.ans)}` : st.step === 0 ? 'ใช้ประโยคใดหา □' : '□ เท่ากับเท่าใด',
    hint: st => !st.ready ? `ตัวตั้งของการลบคือส่วนรวม · ในการบวก ผลบวกคือส่วนรวม` : st.step === 0 ? (F.q === 'W' ? 'หาส่วนรวม → นำส่วนย่อยมาบวกกัน' : 'หาส่วนย่อย → นำส่วนรวมลบส่วนย่อยที่รู้') : 'ตั้งแล้วคิดทีละหลัก',
    draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 50, st.done ? F.e.replace('□', fmt(F.ans)) : F.e, { s: 24, ...QZ_BLU, w: 380 });
      s += tank ? `<rect x="548" y="118" width="40" height="150" rx="8" fill="#BFE7F7" stroke="#2F6FA0" stroke-width="2.5"/><rect x="548" y="186" width="40" height="82" rx="6" fill="#5AAEF2"/>` : j3wArt('camel', 548, 280, 80);
      return s + q4bBar(a, b, F.q, st, { tap: true, y: 118, ...LB, cw: tank ? '#BFE7F7' : '#F2C66A' }); },
    tap(id, st) { if (st.ready) return; const k = id.slice(1); if (k !== F.q) return { bad: `ไม่ใช่ — □ ในประโยคนี้คือ${NM[F.q] === NM[k] ? '' : NM[F.q]}` }; st.ready = true; sfx.pop && sfx.pop(5); },
    key: () => 'p' + F.q, solve(st) { st.ready = true; },
    steps: [{ ans: `□ = ${F.right}`, opts: shuffle([`□ = ${F.right}`, ...F.w.map(x => `□ = ${x}`)]), wide: true }, { ans: fmt(F.ans), opts: q4Opts(F.ans, [F.ans + 1000, F.ans - 10, a + b + (F.q === 'W' ? 1000 : 0)].filter(v => v > 0 && v !== F.ans)), wide: true }], dots: () => [],
    doneMsg: () => `ถูกต้อง! □ = ${F.right} = ${fmt(F.ans)} — ตรวจ: ${F.e.replace('□', fmt(F.ans))}` }; }

/* 428 / 429: “มากกว่า” / “น้อยกว่า” */
function q4bCmpWord(word, r) { const lv = r.lv || 0, big = rnd(150, 800) * 1000 + rnd(1, 999), d = rnd(20, 140) * 1000 + rnd(1, 999), sm = big - d, nmB = 'คาราวานสีส้ม', nmS = 'คาราวานสีฟ้า', more = word === 'มากกว่า';
  const T = [{ q: 'BIG', L: more ? [`${nmS}ขนอินทผลัม ${fmt(sm)} ผล`, `${nmB}ขนมากกว่า ${fmt(d)} ผล ${nmB}ขนกี่ผล`] : [`${nmS}ขนอินทผลัม ${fmt(sm)} ผล`, `ซึ่งน้อยกว่า${nmB} ${fmt(d)} ผล ${nmB}ขนกี่ผล`], sent: `${fmt(sm)} + ${fmt(d)}`, w: `${fmt(sm)} − ${fmt(d)}`, ans: big },
    { q: 'SM', L: more ? [`${nmB}ขนอินทผลัม ${fmt(big)} ผล`, `ซึ่งมากกว่า${nmS} ${fmt(d)} ผล ${nmS}ขนกี่ผล`] : [`${nmB}ขนอินทผลัม ${fmt(big)} ผล`, `${nmS}ขนน้อยกว่า ${fmt(d)} ผล ${nmS}ขนกี่ผล`], sent: `${fmt(big)} − ${fmt(d)}`, w: `${fmt(big)} + ${fmt(d)}`, ans: sm },
    { q: 'D', L: more ? [`${nmB}ขน ${fmt(big)} ผล ${nmS}ขน ${fmt(sm)} ผล`, `${nmB}ขนมากกว่า${nmS}กี่ผล`] : [`${nmB}ขน ${fmt(big)} ผล ${nmS}ขน ${fmt(sm)} ผล`, `${nmS}ขนน้อยกว่า${nmB}กี่ผล`], sent: `${fmt(big)} − ${fmt(sm)}`, w: `${fmt(big)} + ${fmt(sm)}`, ans: d }][lv];
  const NM = { BIG: `แถบ${nmB} (จำนวนมาก)`, SM: `แถบ${nmS} (จำนวนน้อย)`, D: 'ส่วนที่ต่างกัน (ผลต่าง)' };
  return { ready: false, init(st) { },
    ask: st => !st.ready ? `${T.L.join(' ')} — แตะส่วนที่ไม่รู้บนแผนภาพ` : st.done ? `ตอบ ${fmt(T.ans)} ผล` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : 'ตอบกี่ผล',
    hint: st => !st.ready ? 'ดูว่าโจทย์ถามจำนวนที่มาก จำนวนที่น้อย หรือผลต่าง' : st.step === 0 ? (T.q === 'BIG' ? 'ไม่รู้จำนวนมาก → จำนวนน้อย + ผลต่าง' : T.q === 'SM' ? 'ไม่รู้จำนวนน้อย → จำนวนมาก − ผลต่าง' : 'ไม่รู้ผลต่าง → จำนวนมาก − จำนวนน้อย') + ` (คำว่า “${word}” ไม่ได้บอกว่าต้องบวกหรือลบ)` : 'ตั้งแล้วคิดทีละหลัก',
    draw(st) { const L = 140, R = 540, X = v => L + v / big * (R - L), hid = k => T.q === k && !st.done, on = k => st.ready && T.q === k; let s = q4Bg({ cactus: false }) + bmzStory(T.L, 8);
      s += ad1T(L - 10, 162, 'สีส้ม', { s: 14, a: 'end', c: '#B85A0A', th: 1 }) + ad1T(L - 10, 226, 'สีฟ้า', { s: 14, a: 'end', c: '#1F5F94', th: 1 });
      s += `<g${st.ready ? '' : ' data-t="tBIG" class="ad1-tap"'}><rect x="${L}" y="134" width="${R - L}" height="42" rx="8" fill="${on('BIG') ? '#FFE08A' : '#F7B26B'}" stroke="#B85A0A" stroke-width="2.5"/>${ad1T((L + R) / 2, 162, hid('BIG') ? '?' : fmt(big), { s: 17, c: '#4A2E10' })}</g>`;
      s += `<g${st.ready ? '' : ' data-t="tSM" class="ad1-tap"'}><rect x="${L}" y="198" width="${X(sm) - L}" height="42" rx="8" fill="${on('SM') ? '#FFE08A' : '#9CC9F2'}" stroke="#2F6FA0" stroke-width="2.5"/>${ad1T((L + X(sm)) / 2, 226, hid('SM') ? '?' : fmt(sm), { s: 17, c: '#1F3F64' })}</g>`;
      s += `<g${st.ready ? '' : ' data-t="tD" class="ad1-tap"'}><rect x="${X(sm)}" y="198" width="${R - X(sm)}" height="42" rx="8" fill="${on('D') ? '#FFE08A' : '#FFFDF6'}" stroke="#C2185B" stroke-width="2.5" stroke-dasharray="7 4"/>${ad1T((X(sm) + R) / 2, 226, hid('D') ? '?' : fmt(d), { s: 15, c: '#C2185B' })}</g>` + ad1T((X(sm) + R) / 2, 262, 'ต่างกัน', { s: 13, c: '#C2185B', th: 1 });
      return s; },
    tap(id, st) { if (st.ready) return; const k = id.slice(1); if (k !== T.q) return { bad: `ส่วนนี้โจทย์บอกแล้ว — ที่ไม่รู้คือ${NM[T.q]}` }; st.ready = true; sfx.pop && sfx.pop(5); },
    key: () => 't' + T.q, solve(st) { st.ready = true; },
    steps: [{ ans: T.sent, opts: shuffle([T.sent, T.w]), wide: true }, { ans: fmt(T.ans), opts: q4Opts(T.ans, [T.q === 'BIG' ? sm - d : big + d, T.ans + 10000, T.ans - 1000].filter(v => v > 0 && v !== T.ans)), wide: true }], dots: () => [],
    doneMsg: () => `ถูกต้อง! ${T.sent} = ${fmt(T.ans)}` }; }

Object.assign(AD1_GAMES, {
  /* 421 กองเหรียญประจำหลัก: การทด */
  c4bCarry(_i, _b, _m, r) { const lv = r.lv || 0; let A, B; do { A = rnd(100000, 799999); B = rnd(100000, lv === 2 ? 899999 : 199999 + lv * 300000); } while ([0, 1, 2, 3, 4, 5].filter(c => q4bD(A, c) + q4bD(B, c) >= 10).length < (lv === 0 ? 1 : 2) || A + B > 9999999);
    const S = A + B, W = String(S).length > 6 ? 7 : 6, C0 = range(0, W - 1).map(c => q4bD(A, c) + q4bD(B, c)), noCarry = +range(0, 5).map(c => (q4bD(A, c) + q4bD(B, c)) % 10).reverse().join('');
    return { ready: false, init(st) { st.c = C0.slice(); st.car = range(0, W - 1).map(() => 0); },
      ask: st => !st.ready ? `${fmt(A)} + ${fmt(B)} — เทเหรียญรวมกันแล้ว หลักไหนมีตั้งแต่ 10 เหรียญ แตะเพื่อรวม 10 เป็น 1 ส่งไปหลักซ้าย แล้วแตะ “นับ”` : st.done ? `${fmt(A)} + ${fmt(B)} = ${fmt(S)}` : 'ผลบวกเท่ากับเท่าใด',
      hint: st => !st.ready ? 'เริ่มจากหลักขวาสุด 10 เหรียญในหลักหนึ่ง = 1 เหรียญของหลักทางซ้าย (การทด)' : 'อ่านจำนวนเหรียญแต่ละหลักจากซ้ายไปขวา',
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 30, `${fmt(A)} + ${fmt(B)}`, { s: 20, ...QZ_BLU, w: 300 });
        s += q4bCols(st.c, W, st, { tap: !st.ready, hot: c => st.c[c] >= 10 && st.help, col: (c, k) => k < st.car[c] ? '#2FBF8C' : Q4_COL[c % Q4_COL.length] });
        if (!st.ready) s += bvlBtn('ok', 470, 290, 120, 44, 'นับ', '#7E6ED6', 17);
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'ok') { if (st.c.some(v => v >= 10)) return { bad: 'ยังมีหลักที่มีตั้งแต่ 10 เหรียญ ต้องรวมก่อน' }; st.ready = true; return; }
        const c = +id.slice(1); if (st.c[c] < 10) return { bad: `หลัก${Q4_PL[c]}มี ${st.c[c]} เหรียญ ยังไม่ครบ 10` }; if (c + 1 >= W) return { bad: 'หลักนี้รวมต่อไม่ได้' }; st.c[c] -= 10; st.c[c + 1]++; st.car[c + 1]++; sfx.pop && sfx.pop(c + 3); },
      key: st => { const c = st.c.findIndex(v => v >= 10); return c >= 0 ? 'c' + c : 'ok'; }, solve(st) { const d = q4Dig(S); st.c = range(0, W - 1).map(c => d[c] || 0); st.ready = true; },
      steps: [{ ans: fmt(S), opts: q4Opts(S, [noCarry, S - 10 ** ([0, 1, 2, 3, 4, 5].find(c => q4bD(A, c) + q4bD(B, c) >= 10) + 1), S + 100000].filter(v => v > 0 && v !== S)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(A)} + ${fmt(B)} = ${fmt(S)}` }; },

  /* 422 หยิบเหรียญออก: การกระจาย */
  c4bBorrow(_i, _b, _m, r) { const lv = r.lv || 0; let A, B;
    do { A = lv === 2 ? rnd(1, 9) * 100000 + rnd(0, 9) * 10 + rnd(0, 9) : rnd(200000, 999999); B = rnd(10000, A - 1000); } while ([0, 1, 2, 3, 4, 5].filter(c => { let a = A, b = B; return q4bD(a, c) < q4bD(b, c); }).length < (lv === 0 ? 1 : 2) || String(B).length < 5);
    const R = A - B, W = 6, need = range(0, W - 1).map(c => q4bD(B, c));
    return { ready: false, init(st) { st.c = range(0, W - 1).map(c => q4bD(A, c)); st.k = 0; st.brk = 0; },
      ask: st => !st.ready ? `${fmt(A)} − ${fmt(B)} — หลัก${Q4_PL[st.k]}ต้องหยิบออก ${need[st.k]} เหรียญ: แตะหลักนั้น (ไม่พอให้แตะหลักซ้ายที่มีเหรียญเพื่อแตก 1 เป็น 10)` : st.done ? `${fmt(A)} − ${fmt(B)} = ${fmt(R)}` : 'ผลลบเท่ากับเท่าใด',
      hint: st => !st.ready ? (st.c[st.k] >= need[st.k] ? `มี ${st.c[st.k]} เหรียญ พอหยิบ ${need[st.k]}` : `มี ${st.c[st.k]} ไม่พอ ${need[st.k]} → แตกเหรียญจากหลักซ้ายที่ใกล้ที่สุดที่มีเหรียญ (ถ้าหลักถัดไปเป็น 0 ต้องแตกจากหลักที่ไกลกว่าก่อน)`) : 'อ่านเหรียญที่เหลือแต่ละหลัก',
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 30, `${fmt(A)} − ${fmt(B)}`, { s: 20, ...QZ_BLU, w: 300 });
        s += q4bCols(st.c, W, st, { tap: !st.ready, cur: st.ready ? -1 : st.k, lab: (c, x) => c >= st.k && !st.ready ? ad1T(x, 104, `หยิบ ${need[c]}`, { s: 12, c: c === st.k ? '#C2185B' : '#9A93B8', th: 1 }) : c < st.k ? ad1T(x, 104, '✓', { s: 16, c: '#1E9C70' }) : '' });
        return s; },
      tap(id, st) { if (st.ready) return; const c = +id.slice(1), k = st.k;
        if (c === k) { if (st.c[k] < need[k]) return { bad: `มี ${st.c[k]} เหรียญ ไม่พอหยิบ ${need[k]} — ต้องแตกเหรียญจากหลักซ้ายก่อน` }; st.c[k] -= need[k]; st.k++; sfx.pop && sfx.pop(k + 3); if (st.k === W) st.ready = true; return; }
        if (c < k) return { bad: 'หลักนี้ทำเสร็จแล้ว' };
        if (st.c[k] >= need[k]) return { bad: `หลัก${Q4_PL[k]}พอหยิบแล้ว ไม่ต้องแตก` };
        if (!st.c[c]) return { bad: `หลัก${Q4_PL[c]}ไม่มีเหรียญให้แตก` };
        if (range(k + 1, c - 1).some(j => st.c[j] > 0)) return { bad: 'แตกจากหลักที่อยู่ใกล้ที่สุดก่อน' };
        st.c[c]--; st.c[c - 1] += 10; st.brk++; sfx.pop && sfx.pop(4); },
      key: st => { const k = st.k; if (st.c[k] >= need[k]) return 'c' + k; for (let j = k + 1; j < W; j++) if (st.c[j] > 0) return 'c' + j; return 'c' + k; }, solve(st) { st.c = q4Dig(R).concat([0, 0, 0, 0, 0, 0]).slice(0, W); st.k = W; st.ready = true; },
      steps: [{ ans: fmt(R), opts: q4Opts(R, [+range(0, 5).map(c => Math.abs(q4bD(A, c) - q4bD(B, c))).reverse().join(''), R + 10000, R - 100].filter(v => v > 0 && v !== R)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(A)} − ${fmt(B)} = ${fmt(R)}` }; },

  /* 423 ประมาณเพื่อตรวจคำตอบ */
  c4bEst(_i, _b, _m, r) { const lv = r.lv || 0, p = lv === 2 ? 100000 : 10000, op = lv === 1 ? '−' : '+'; let A, B;
    do { A = rnd(lv === 2 ? 200000 : 30000, lv === 2 ? 899999 : 89999); B = rnd(lv === 2 ? 100000 : 10000, lv === 2 ? 599999 : 49999); } while ((op === '−' && A - B < p) || A % p < p * .1 || B % p < p * .1 || Math.abs(A % p - p / 2) < p * .1 || Math.abs(B % p - p / 2) < p * .1);
    const T = op === '+' ? A + B : A - B, ok = rnd(0, 1) === 1, shown = ok ? T : T + pick([-1, 1]) * (op === '−' ? Math.min(p * 3, A - B - 1 > p * 3 ? p * 3 : p * 3) : p * 3) + rnd(1, 9) * 10, sh = shown > 0 ? shown : T + p * 3, RA = q4Round(A, p), RB = q4Round(B, p), E = op === '+' ? RA + RB : RA - RB, nm = p === 10000 ? 'หมื่น' : 'แสน', reasonable = Math.abs(sh - E) < p;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `อูฐกดเครื่องคิดเลข ${fmt(A)} ${op} ${fmt(B)} ได้ ${fmt(sh)} — ปัดจำนวนที่ ${st.k + 1} เป็นจำนวนเต็ม${nm}` : st.done ? `ประมาณ ${fmt(RA)} ${op} ${fmt(RB)} = ${fmt(E)} → ${reasonable ? 'สมเหตุสมผล' : 'ไม่สมเหตุสมผล'}` : st.step === 0 ? `${fmt(RA)} ${op} ${fmt(RB)} ได้เท่าใด` : `คำตอบของอูฐ ${fmt(sh)} สมเหตุสมผลไหม`,
      hint: st => !st.ready ? `ดูหลัก${p === 10000 ? 'พัน' : 'หมื่น'}: ตั้งแต่ 5 ปัดขึ้น` : st.step === 0 ? `${fmt(RA)} ${op} ${fmt(RB)}` : `ค่าประมาณ ${fmt(E)} ใกล้กับ ${fmt(sh)} ไหม`,
      draw(st) { let s = q4Bg() + `<rect x="330" y="60" width="200" height="230" rx="20" fill="#5B6170" stroke="#2B2550" stroke-width="3"/><rect x="348" y="78" width="164" height="50" rx="8" fill="#D9F2C8"/>` + ad1T(500, 112, fmt(sh), { s: 22, c: '#1E3A1E', a: 'end' });
        for (let k = 0; k < 12; k++) s += `<rect x="${352 + (k % 4) * 40}" y="${142 + Math.floor(k / 4) * 46}" width="32" height="36" rx="6" fill="#8A93A6"/>`;
        s += p1Move('p1-bob', j3wArt('camel', 560, 300, 70), -.3);
        [A, B].forEach((v, j) => { const done = j < st.k; s += `<rect x="20" y="${70 + j * 80}" width="290" height="64" rx="12" fill="${done ? '#D9F2E7' : j === st.k && !st.ready ? '#FFF6E2' : '#F6F2EA'}" stroke="${j === st.k && !st.ready ? '#E5A92E' : '#C9C3E3'}" stroke-width="2"/>` + ad1T(100, 110 + j * 80, fmt(v), { s: 20 }) + ad1T(240, 110 + j * 80, done ? `≈ ${fmt([RA, RB][j])}` : '≈ ?', { s: 18, c: done ? '#1E7A58' : '#B0A8D0' }); });
        if (!st.ready) { const v = [A, B][st.k], c = shuffle([q4Round(v, p), q4Round(v, p) === Math.floor(v / p) * p ? q4Round(v, p) + p : Math.floor(v / p) * p, q4Round(v, p / 10)]); c.forEach((x, j) => { s += `<g data-t="r${x}" class="ad1-tap"><rect x="${20 + j * 100}" y="240" width="92" height="44" rx="12" fill="#2F7BC0"/>${ad1T(66 + j * 100, 268, fmt(x), { s: 14, c: '#fff' })}</g>`; }); }
        else s += qzTag(165, 262, `≈ ${fmt(RA)} ${op} ${fmt(RB)}`, { s: 15, ...QZ_GRN, w: 280 });
        return s; },
      tap(id, st) { if (st.ready || id[0] !== 'r') return; const x = +id.slice(1), want = [RA, RB][st.k]; if (x !== want) return { bad: `${fmt([A, B][st.k])} ≈ ${fmt(want)} ไม่ใช่ ${fmt(x)}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 2) st.ready = true; },
      key: st => 'r' + [RA, RB][st.k], solve(st) { st.k = 2; st.ready = true; },
      steps: [{ ans: fmt(E), opts: q4Opts(E, [E + p, Math.abs(E - p), T].filter(v => v !== E)), wide: true }, { ans: reasonable ? 'สมเหตุสมผล' : 'ไม่สมเหตุสมผล', opts: ['สมเหตุสมผล', 'ไม่สมเหตุสมผล'], wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ประมาณได้ ${fmt(E)} · คำตอบจริง ${fmt(T)}${reasonable ? '' : ` (อูฐกดผิด ได้ ${fmt(sh)})`}` }; },

  /* 424 เครื่องคิดเลข */
  c4bCalc(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, op;
    if (lv === 0) { a = rnd(100000, 899999); b = rnd(10000, 99999); op = '+'; } else if (lv === 1) { a = rnd(300000, 999999); b = rnd(100000, a - 10000); op = '−'; } else { a = rnd(1200, 9800); b = rnd(12, 98); op = pick(['×', '÷']); if (op === '÷') { a = a * b; } }
    const res = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b, tgt = `${a}${op}${b}`, K = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', 'C', '0', '=', '+'];
    return { ready: false, init(st) { st.buf = ''; },
      ask: st => !st.ready ? `ใช้เครื่องคิดเลขหา ${fmt(a)} ${op} ${fmt(b)} — กดปุ่มทีละปุ่ม (ไม่ต้องกดจุลภาค) แล้วกด =` : st.done ? `${fmt(a)} ${op} ${fmt(b)} = ${fmt(res)}` : 'จอแสดงผลลัพธ์เท่าใด',
      hint: st => !st.ready ? `ปุ่มต่อไป: ${st.buf.length < tgt.length ? tgt[st.buf.length] : '='}` : 'อ่านตัวเลขบนจอ แล้วใส่จุลภาคทุก 3 หลักจากขวา',
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(150, 60, `${fmt(a)} ${op} ${fmt(b)}`, { s: 20, ...QZ_BLU, w: 260 }) + p1Move('p1-bob', j3wArt('camel', 140, 300, 120), -.3);
        s += `<rect x="300" y="14" width="280" height="316" rx="22" fill="#3E4660" stroke="#2B2550" stroke-width="3"/><rect x="318" y="30" width="244" height="54" rx="8" fill="#D9F2C8" stroke="#2B2550" stroke-width="1.5"/>` + ad1T(552, 68, st.ready ? String(res) : st.buf.replace(/[×÷+−]/g, m => ` ${m} `) || '0', { s: st.buf.length > 14 ? 16 : 22, c: '#1E3A1E', a: 'end' });
        K.forEach((k, j) => { const x = 322 + (j % 4) * 62, y = 98 + Math.floor(j / 4) * 58, op_ = '÷×−+='.includes(k); s += `<g${st.ready ? '' : ` data-t="b${j}" class="ad1-tap"`}><rect x="${x}" y="${y}" width="54" height="50" rx="10" fill="${k === '=' ? '#2FBF8C' : k === 'C' ? '#E5487A' : op_ ? '#F2C66A' : '#E8ECF4'}"/>${ad1T(x + 27, y + 34, k, { s: 22, c: '#2B2550' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const k = K[+id.slice(1)]; if (k === 'C') { st.buf = ''; return; }
        if (k === '=') { if (st.buf !== tgt) return { bad: `ยังกดไม่ครบตามโจทย์ (กดแล้ว ${st.buf || 'ไม่มี'})` }; st.ready = true; sfx.pop && sfx.pop(7); return; }
        const want = tgt[st.buf.length]; if (k !== want) return { bad: st.buf.length >= tgt.length ? 'กดครบแล้ว กด = ได้เลย' : `ปุ่มต่อไปต้องเป็น ${want}` }; st.buf += k; sfx.pop && sfx.pop(st.buf.length % 8 + 2); },
      key: st => st.buf === tgt ? 'b14' : 'b' + K.indexOf(tgt[st.buf.length]), solve(st) { st.buf = tgt; st.ready = true; },
      steps: [{ ans: fmt(res), opts: q4Opts(res, [res * 10, Math.floor(res / 10), res + 1000].filter(v => v > 0 && v !== res)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(a)} ${op} ${fmt(b)} = ${fmt(res)}` }; },

  c4bTank: (_i, _b, _m, r) => q4bUnk('−', r), c4bCaravan: (_i, _b, _m, r) => q4bUnk('+', r),

  /* 427 อ่านโจทย์: ถามอะไร บอกอะไร */
  c4bAsk(_i, _b, _m, r) { const lv = r.lv || 0, nm = q4bNm(); let a, b, T;
    if (lv === 0) { a = rnd(150, 600) * 1000 + rnd(1, 999); b = rnd(20, 140) * 1000 + rnd(1, 999); T = { C: [`ฟาร์ม${nm}มีอินทผลัม ${fmt(a)} ผล`, `เก็บเพิ่มอีก ${fmt(b)} ผล`, `ใช้รถ 3 คันขน`, `มีอินทผลัมทั้งหมดกี่ผล`], ask: 3, give: [0, 1], sent: `${fmt(a)} + ${fmt(b)}`, w: [`${fmt(a)} − ${fmt(b)}`, `${fmt(a)} + ${fmt(b)} + 3`], ans: a + b }; }
    else if (lv === 1) { a = rnd(300, 900) * 1000 + rnd(1, 999); b = rnd(50, 280) * 1000 + rnd(1, 999); T = { C: [`โอเอซิสมีน้ำ ${fmt(a)} ลิตร`, `อูฐ 25 ตัวมาดื่มน้ำ`, `ใช้น้ำไป ${fmt(b)} ลิตร`, `เหลือน้ำกี่ลิตร`], ask: 3, give: [0, 2], sent: `${fmt(a)} − ${fmt(b)}`, w: [`${fmt(a)} + ${fmt(b)}`, `${fmt(a)} − 25`], ans: a - b }; }
    else { a = rnd(200, 700) * 1000 + rnd(1, 999); b = rnd(100, a / 1000 - 30) * 1000 + rnd(1, 999); T = { C: [`ปีที่แล้วมีนักท่องเที่ยว ${fmt(a)} คน`, `ปีนี้มี ${fmt(b)} คน`, `เปิดให้เที่ยว 12 เดือน`, `ปีที่แล้วมากกว่าปีนี้กี่คน`], ask: 3, give: [0, 1], sent: `${fmt(a)} − ${fmt(b)}`, w: [`${fmt(a)} + ${fmt(b)}`, `${fmt(b)} − 12`], ans: a - b }; }
    const P = shuffle([0, 1, 2, 3]);
    return { ready: false, init(st) { st.ph = 0; st.got = []; },
      ask: st => st.ph === 0 ? 'โจทย์<b>ถาม</b>อะไร — แตะข้อความที่เป็นคำถาม' : !st.ready ? `โจทย์<b>บอก</b>อะไรที่ต้องใช้ — แตะข้อมูลที่ต้องใช้ให้ครบ (${st.got.length} / 2)` : st.done ? `${T.sent} = ${fmt(T.ans)}` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : 'ตอบเท่าไร',
      hint: st => st.ph === 0 ? 'คำถามมักลงท้ายด้วย “กี่…” หรือ “เท่าไร”' : !st.ready ? 'ข้อมูลบางข้อไม่ได้ใช้ในการหาคำตอบ' : 'ทำตามประโยคสัญลักษณ์',
      draw(st) { let s = q4Bg({ cactus: false });
        P.forEach((ci, j) => { const y = 34 + j * 64, isAsk = st.ph > 0 && ci === T.ask, isG = st.got.includes(ci); s += `<g${st.ready || isAsk || isG ? '' : ` data-t="t${ci}" class="ad1-tap"`}><rect x="40" y="${y}" width="520" height="54" rx="14" fill="${isAsk ? '#FFE3EC' : isG ? '#D9F2E7' : '#FFFDF6'}" stroke="${isAsk ? '#E5487A' : isG ? '#1E9C70' : '#C9B07A'}" stroke-width="${isAsk || isG ? 3 : 2}"/>${ad1T(300, y + 35, T.C[ci], { s: 18, th: 1 })}${isAsk ? ad1T(70, y + 34, 'ถาม', { s: 13, c: '#C2185B', th: 1 }) : isG ? ad1T(70, y + 34, 'บอก', { s: 13, c: '#1E7A58', th: 1 }) : ''}</g>`; });
        if (st.ready) s += qzTag(300, 310, st.done ? `${T.sent} = ${fmt(T.ans)}` : 'ข้อมูลที่ไม่ได้ใช้: ' + T.C.find((c, i) => i !== T.ask && !T.give.includes(i)), { s: 15, ...QZ_GRN, w: 440, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const ci = +id.slice(1);
        if (st.ph === 0) { if (ci !== T.ask) return { bad: 'ข้อความนี้เป็นสิ่งที่โจทย์บอก ไม่ใช่คำถาม' }; st.ph = 1; sfx.pop && sfx.pop(4); return; }
        if (!T.give.includes(ci)) return { bad: 'ข้อมูลนี้ไม่ได้ใช้ในการหาคำตอบ (ข้อมูลเกิน)' }; if (!st.got.includes(ci)) st.got.push(ci); sfx.pop && sfx.pop(5); if (st.got.length === 2) st.ready = true; },
      key: st => 't' + (st.ph === 0 ? T.ask : T.give.find(g => !st.got.includes(g))), solve(st) { st.ph = 1; st.got = T.give.slice(); st.ready = true; },
      steps: [{ ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: fmt(T.ans), opts: q4Opts(T.ans, [T.ans + 1000, T.ans - 100, a + b === T.ans ? a - b : a + b].filter(v => v > 0 && v !== T.ans)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} = ${fmt(T.ans)}` }; },

  c4bMore: (_i, _b, _m, r) => q4bCmpWord('มากกว่า', r), c4bLess: (_i, _b, _m, r) => q4bCmpWord('น้อยกว่า', r),

  /* 430 รถโดยสารหลายป้าย */
  c4bBus(_i, _b, _m, r) { const lv = r.lv || 0, big = lv === 2, N0 = big ? rnd(120, 400) * 1000 + rnd(1, 999) : rnd(20, 60), ops = [['+', big ? rnd(30, 90) * 1000 + rnd(1, 999) : rnd(5, 25)], ['−', big ? rnd(20, 80) * 1000 + rnd(1, 999) : rnd(5, 18)], [lv === 0 ? '+' : '−', big ? rnd(10, 60) * 1000 + rnd(1, 999) : rnd(3, 12)]], V = [N0]; ops.forEach(([o, v]) => V.push(o === '+' ? V[V.length - 1] + v : V[V.length - 1] - v));
    const unit = big ? 'ใบ' : 'คน', what = big ? 'จดหมายในรถไปรษณีย์' : 'ผู้โดยสาร', act = o => big ? (o === '+' ? 'รับเพิ่ม' : 'ส่งออก') : (o === '+' ? 'ขึ้น' : 'ลง');
    return { ready: true,
      ask: st => st.done ? `ถึงป้ายสุดท้ายมี${what} ${fmt(V[3])} ${unit}` : `เริ่มต้นมี${what} ${fmt(N0)} ${unit} — หลังผ่านป้ายที่ ${st.step + 1} (${act(ops[st.step][0])} ${fmt(ops[st.step][1])}) มีกี่${unit}`,
      hint: st => `${fmt(V[st.step])} ${ops[st.step][0]} ${fmt(ops[st.step][1])}`,
      draw(st) { const k = st.done ? 3 : st.step, X = j => 70 + j * 150; let s = q4Bg({ cactus: false }) + `<path d="M30 230 H580" stroke="#8A6A3A" stroke-width="10" stroke-linecap="round"/><path d="M30 230 H580" stroke="#F6E7C8" stroke-width="2" stroke-dasharray="12 10"/>`;
        for (let j = 0; j <= 3; j++) { s += `<rect x="${X(j) - 3}" y="140" width="6" height="90" fill="#7A5F44"/><rect x="${X(j) - 40}" y="118" width="80" height="30" rx="8" fill="#FFFDF6" stroke="#7A5F44" stroke-width="2"/>` + ad1T(X(j), 139, j ? `ป้าย ${j}` : 'เริ่ม', { s: 13, th: 1, c: '#6B3E12' });
          if (j) s += ad1T(X(j), 106, `${ops[j - 1][0] === '+' ? '▲' : '▼'} ${act(ops[j - 1][0])} ${fmt(ops[j - 1][1])}`, { s: 13, c: ops[j - 1][0] === '+' ? '#1E7A58' : '#C2185B', th: 1 });
          s += ad1T(X(j), 292, j <= k ? fmt(V[j]) : '?', { s: 17, c: j <= k ? '#1F5F94' : '#B0A8D0' }); }
        const bx = X(k); s += `<g transform="translate(${bx - 50} 176)"><rect width="100" height="48" rx="12" fill="#E5487A" stroke="#8A2A4A" stroke-width="2.5"/>${range(0, 3).map(w => `<rect x="${8 + w * 22}" y="8" width="16" height="16" rx="3" fill="#BFE7F7"/>`).join('')}<circle cx="22" cy="52" r="9" fill="#3A3366"/><circle cx="78" cy="52" r="9" fill="#3A3366"/></g>`;
        return s; },
      steps: ops.map(([o, v], j) => ({ ans: fmt(V[j + 1]), opts: q4Opts(V[j + 1], [o === '+' ? V[j] - v : V[j] + v, V[j + 1] + 10, V[j + 1] - 1].filter(x => x >= 0 && x !== V[j + 1])), wide: big })), dots: () => [],
      doneMsg: () => `ถูกต้อง! ${fmt(N0)} ${ops.map(([o, v]) => `${o} ${fmt(v)}`).join(' ')} = ${fmt(V[3])}` }; },

  /* 431 แสดงวิธีทำ: เรียงการ์ด */
  c4bShow(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(120, 680) * 1000 + rnd(1, 999), b = rnd(30, 110) * 1000 + rnd(1, 999), add = lv !== 1, ans = add ? a + b : a - b, nm = q4bNm();
    const story = add ? `ร้าน${nm}ขายอินทผลัมเดือนแรก ${fmt(a)} บาท เดือนที่สองขายได้มากกว่าเดือนแรก ${fmt(b)} บาท เดือนที่สองขายได้เท่าไร` : `ทะเลทรายมีนักท่องเที่ยว ${fmt(a)} คน กลับไปแล้ว ${fmt(b)} คน เหลือกี่คน`;
    const C = [['ถาม', add ? 'เดือนที่สองขายได้เท่าไร' : 'เหลือนักท่องเที่ยวกี่คน'], ['บอก', add ? `เดือนแรก ${fmt(a)} บาท มากกว่า ${fmt(b)} บาท` : `มี ${fmt(a)} คน กลับไป ${fmt(b)} คน`], ['ประโยค', `${fmt(a)} ${add ? '+' : '−'} ${fmt(b)} = □`], ['วิธีทำ', `${fmt(a)} ${add ? '+' : '−'} ${fmt(b)} = ${fmt(ans)}`], ['ตอบ', `${fmt(ans)} ${add ? 'บาท' : 'คน'}`]], P = shuffle([0, 1, 2, 3, 4]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${story} — แตะการ์ดเรียงขั้นแสดงวิธีทำ (${st.k} / 5)` : st.done ? `ตอบ ${fmt(ans)} ${add ? 'บาท' : 'คน'}` : 'คำตอบคือเท่าใด',
      hint: () => 'ลำดับ: ถาม → บอก → ประโยคสัญลักษณ์ → วิธีทำ → ตอบ',
      draw(st) { let s = q4Bg({ cactus: false });
        P.forEach((ci, j) => { const y = 16 + j * 62, done = ci < st.k; s += `<g${st.ready || done ? '' : ` data-t="s${ci}" class="ad1-tap"`}><rect x="30" y="${y}" width="540" height="54" rx="12" fill="${done ? '#D9F2E7' : '#FFFDF6'}" stroke="${done ? '#1E9C70' : '#C9B07A'}" stroke-width="2.5"/><rect x="40" y="${y + 10}" width="84" height="34" rx="8" fill="${done ? '#1E9C70' : '#F2C66A'}"/>${ad1T(82, y + 33, done ? `${ci + 1}. ${C[ci][0]}` : C[ci][0], { s: 14, c: done ? '#fff' : '#6B3E12', th: 1 })}${ad1T(345, y + 35, st.done || done || ci < 3 ? C[ci][1] : ci === 3 ? C[ci][1].replace(/= [\d,]+$/, '= …') : 'ตอบ …', { s: 16, th: 1 })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const ci = +id.slice(1); if (ci !== st.k) return { bad: `ขั้นที่ ${st.k + 1} คือ “${C[st.k][0]}”` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === 5) st.ready = true; },
      key: st => 's' + st.k, solve(st) { st.k = 5; st.ready = true; },
      steps: [{ ans: fmt(ans), opts: q4Opts(ans, [add ? a - b : a + b, ans + 1000, ans - 10].filter(v => v > 0 && v !== ans)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${C[3][1]} ตอบ ${C[4][1]}` }; },

  /* 432 สร้างโจทย์จากประโยค */
  c4bMakeS(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(150, 800) * 1000 + rnd(1, 999), b = rnd(20, 140) * 1000 + rnd(1, 999), nm = q4bNm(), add = lv !== 1, e = `${fmt(a)} ${add ? '+' : '−'} ${fmt(b)} = □`, ans = add ? a + b : a - b;
    const S = add ? [`มีทราย ${fmt(a)} กิโลกรัม ขนมาเพิ่ม ${fmt(b)} กิโลกรัม มีทรายทั้งหมดเท่าไร`, `มีทราย ${fmt(a)} กิโลกรัม ขนออกไป ${fmt(b)} กิโลกรัม เหลือทรายเท่าไร`, `มีทราย ${fmt(b)} กิโลกรัม น้อยกว่ากองใหญ่ ${fmt(a)} กิโลกรัม`]
      : [`สวน${nm}เก็บอินทผลัมได้ ${fmt(a)} ผล ขายไป ${fmt(b)} ผล เหลือกี่ผล`, `สวน${nm}เก็บอินทผลัมได้ ${fmt(a)} ผล เก็บเพิ่ม ${fmt(b)} ผล รวมกี่ผล`, `สวน${nm}มีอินทผลัม ${fmt(b)} ผล ซื้อเพิ่มจนมี ${fmt(a)} ผล ซื้อมากี่ผล`];
    if (lv === 2) S[2] = add ? `ปีนี้มีผู้มาเที่ยว ${fmt(a)} คน ปีหน้าคาดว่ามากกว่าปีนี้ ${fmt(b)} คน ปีหน้ามีกี่คน` : S[2];
    const right = lv === 2 ? S[2] : S[0], C = shuffle(lv === 2 ? [S[2], S[1], `ปีนี้มีผู้มาเที่ยว ${fmt(a)} คน ปีหน้าน้อยกว่าปีนี้ ${fmt(b)} คน ปีหน้ามีกี่คน`] : S);
    return { ready: false, init(st) { st.on = null; },
      ask: st => !st.ready ? `โจทย์ใดเขียนเป็น ${e} ได้ — แตะการ์ด` : st.done ? e.replace('□', fmt(ans)) : '□ เท่ากับเท่าใด',
      hint: () => add ? 'ประโยคบวก → โจทย์ที่มีการรวม เพิ่ม หรือ “มากกว่า” ที่หาจำนวนมาก' : 'ประโยคลบ → โจทย์ที่เอาออก เหลือ หรือหาผลต่าง',
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 34, e, { s: 22, ...QZ_BLU, w: 340 });
        C.forEach((t, j) => { const y = 70 + j * 84, ok = st.ready && t === right, on = st.on === j, w = t.split(' '), mid = Math.ceil(w.length / 2); s += `<g${st.ready ? '' : ` data-t="c${j}" class="ad1-tap"`}><rect x="20" y="${y}" width="560" height="74" rx="14" fill="${ok ? '#D9F2E7' : '#FFFDF6'}" stroke="${ok ? '#1E9C70' : on ? '#E04D5E' : '#C9C3E3'}" stroke-width="${ok || on ? 3 : 2}"/>${ad1T(300, y + 31, w.slice(0, mid).join(' '), { s: 15, th: 1 })}${ad1T(300, y + 56, w.slice(mid).join(' '), { s: 15, th: 1 })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); st.on = j; if (C[j] !== right) return { bad: 'โจทย์นี้ใช้การคำนวณไม่ตรงกับประโยค' }; st.ready = true; },
      key: () => 'c' + C.indexOf(right), solve(st) { st.ready = true; },
      steps: [{ ans: fmt(ans), opts: q4Opts(ans, [add ? a - b : a + b, ans + 1000, ans - 100].filter(v => v > 0 && v !== ans)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${e.replace('□', fmt(ans))}` }; },

  /* 433 สร้างโจทย์จากภาพ: เติม □ ○ □ */
  c4bMakeP(_i, _b, _m, r) { const lv = r.lv || 0, a = rnd(40, 95) * 1000 + rnd(1, 999), b = rnd(10, 35) * 1000 + rnd(1, 999), add = lv === 0, T = add ? [a, '+', b] : [a, '−', b], ans = add ? a + b : a - b, extra = lv === 2 ? rnd(2, 9) * 100 : null;
    const story = add ? `โอเอซิสมีน้ำ ${fmt(a)} ลิตร ฝนตกเติมน้ำอีก ${fmt(b)} ลิตร` : `โอเอซิสมีน้ำ ${fmt(a)} ลิตร อูฐดื่มไป ${fmt(b)} ลิตร`, chips = shuffle([a, b, ...(extra ? [extra] : [])]).map(v => ({ v })).concat([{ v: '+', op: 1 }, { v: '−', op: 1 }]);
    return { ready: false, init(st) { st.f = []; st.used = []; },
      ask: st => !st.ready ? `ดูภาพแล้วสร้างประโยคสัญลักษณ์ — แตะชิ้นเติมช่อง □ ○ □ (โจทย์ถามว่า${add ? 'ตอนนี้มีน้ำเท่าไร' : 'เหลือน้ำเท่าไร'})` : st.done ? `${fmt(a)} ${T[1]} ${fmt(b)} = ${fmt(ans)}` : 'ผลลัพธ์เท่ากับเท่าใด',
      hint: st => !st.ready ? `เริ่มจากน้ำที่มีอยู่ก่อน ${fmt(a)} แล้ว${add ? 'เติมเพิ่ม → +' : 'ดื่มไป → −'}` : 'ตั้งแล้วคิดทีละหลัก',
      draw(st) { let s = q4Bg() + `<ellipse cx="170" cy="150" rx="130" ry="46" fill="#7FC8F0" stroke="#2F6FA0" stroke-width="3"/>` + ad1T(170, 158, `${fmt(a)} ลิตร`, { s: 18, c: '#1F3F64' }) + j3wArt('palm', 52, 150, 90);
        s += add ? range(0, 6).map(k => `<path d="M${330 + k * 30} ${60 + (k % 2) * 16} q-6 14 0 20 q6 -6 0 -20z" fill="#5AAEF2"/>`).join('') + `<g fill="#E8ECF4"><ellipse cx="405" cy="52" rx="60" ry="20"/><ellipse cx="385" cy="40" rx="30" ry="20"/><ellipse cx="425" cy="38" rx="26" ry="18"/></g>` + ad1T(420, 130, `ฝน +${fmt(b)} ลิตร`, { s: 15, c: '#1F5F94', th: 1 }) : j3wArt('camel', 440, 192, 96) + ad1T(440, 70, `ดื่ม ${fmt(b)} ลิตร`, { s: 15, c: '#C2185B', th: 1 });
        if (extra) s += ad1T(548, 150, `อูฐ ${extra / 100} ตัว`, { s: 13, c: '#8A5A1E', th: 1 });
        const X = [130, 250, 370]; X.forEach((x, k) => { const v = st.f[k]; s += k === 1 ? `<circle cx="${x}" cy="226" r="24" fill="${v != null ? '#FFE08A' : '#fff'}" stroke="#C9C3E3" stroke-width="2.5"/>` + (v != null ? ad1T(x, 236, v, { s: 26, c: '#C2185B' }) : '') : `<rect x="${x - 56}" y="202" width="112" height="48" rx="10" fill="${v != null ? '#DCEBFF' : '#fff'}" stroke="#C9C3E3" stroke-width="2.5"/>` + (v != null ? ad1T(x, 234, fmt(v), { s: 18, c: '#1F5F94' }) : ''); });
        s += ad1T(450, 236, st.done ? `= ${fmt(ans)}` : '= □', { s: 22 });
        if (!st.ready) { chips.forEach((c, j) => { const x = 60 + j * 100, used = !c.op && st.used.includes(j); s += `<g data-t="k${j}" class="ad1-tap" opacity="${used ? .35 : 1}"><rect x="${x - 44}" y="270" width="88" height="48" rx="12" fill="${c.op ? '#FFF0F5' : '#EEF6FF'}" stroke="${c.op ? '#E5487A' : '#2F7BC0'}" stroke-width="2.5"/>${ad1T(x, 302, c.op ? c.v : fmt(c.v), { s: c.op ? 26 : 16, c: c.op ? '#C2185B' : '#1F5F94' })}</g>`; }); s += `<g data-t="clr" class="ad1-tap"><rect x="520" y="204" width="66" height="44" rx="12" fill="#8C84A8"/>${ad1T(553, 233, 'ล้าง', { s: 15, c: '#fff', th: 1 })}</g>`; }
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'clr') { st.f = []; st.used = []; return; } const j = +id.slice(1), c = chips[j], pos = st.f.length; if (pos >= 3) return;
        if (!!c.op !== (pos === 1)) return { bad: pos === 1 ? 'ช่องกลางต้องเป็นเครื่องหมาย' : 'ช่องนี้ต้องเป็นตัวเลข' }; if (!c.op && st.used.includes(j)) return { bad: 'ใช้ตัวเลขนี้แล้ว' };
        if (c.v !== T[pos]) { st.f = []; st.used = []; return { bad: pos === 1 ? `${add ? 'ฝนเติมน้ำเพิ่ม' : 'อูฐดื่มน้ำออกไป'} ต้องใช้เครื่องหมาย ${T[1]}` : c.v === extra ? 'จำนวนอูฐไม่เกี่ยวกับปริมาณน้ำ' : `เริ่มจากน้ำที่มีอยู่ก่อน แล้วจึง${add ? 'เติม' : 'ดื่ม'}` }; }
        st.f.push(c.v); if (!c.op) st.used.push(j); sfx.pop && sfx.pop(pos + 3); if (st.f.length === 3) st.ready = true; },
      key: st => 'k' + chips.findIndex((c, j) => c.v === T[st.f.length] && !st.used.includes(j)), solve(st) { st.f = T.slice(); st.ready = true; },
      steps: [{ ans: fmt(ans), opts: q4Opts(ans, [add ? a - b : a + b, ans + 1000, ans - 100].filter(v => v > 0 && v !== ans)), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${story} → ${fmt(a)} ${T[1]} ${fmt(b)} = ${fmt(ans)}` }; }
});

/* ด่าน 421–433 */
[[421, 'c4bCarry', 'กองเหรียญทด'], [422, 'c4bBorrow', 'แตกเหรียญกระจาย'], [423, 'c4bEst', 'อูฐกดเครื่องคิดเลข'], [424, 'c4bCalc', 'เครื่องคิดเลข'], [425, 'c4bTank', 'ถังน้ำ □'], [426, 'c4bCaravan', 'คาราวาน □'], [427, 'c4bAsk', 'ถามอะไร บอกอะไร'], [428, 'c4bMore', 'มากกว่า บวกหรือลบ'], [429, 'c4bLess', 'น้อยกว่า บวกหรือลบ'], [430, 'c4bBus', 'รถหลายป้าย'], [431, 'c4bShow', 'แสดงวิธีทำ'], [432, 'c4bMakeS', 'สร้างโจทย์จากประโยค'], [433, 'c4bMakeP', 'สร้างโจทย์จากภาพ']].forEach(([id, kind, title]) => { const L = LESSONS_P4C2.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
