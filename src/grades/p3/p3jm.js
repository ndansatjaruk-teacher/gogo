/* =========================================================
   v404 (ผู้ใช้ขอ: เกมเสริม ป.3 ภาคเรียนที่ 2) แบบฝึกหัดเสริม ป.3 บทที่ 12 เงินและบันทึกรายรับรายจ่าย (ด่าน 1281–1291) · Q.addPlay · คำนำหน้า j3m · ชนิดเกม c3m*
   เงินใช้ภาพแบบย่อของ p3m.js (`mnSVG`: สี + ค่า + ลาย ไม่มีภาพบุคคล ไม่ใช่ภาพธนบัตรจริง) · เงินเก็บเป็นสตางค์
   1281 c3mKind   ถาดเงิน: แตะเงินตามที่สั่งทีละชิ้น (ธนบัตร 50 บาท · เหรียญ 50 สตางค์ …) → ในถาดมีธนบัตรกี่ใบ
   1282 c3mCount  นับเงิน: แตะจากค่ามากไปค่าน้อย (แตะค่าน้อยก่อน = ผิด) ยอดนับขึ้นทีละชิ้น → ? บาท ? สตางค์
   1283 c3mDot    เขียนราคาแบบใช้จุด: เติมเลขลงช่อง □□.□□ (กับดัก 5 สตางค์ = .05 ไม่มีในเหรียญไทย ใช้ 25/50/75) · ระดับ 3 อ่านจุดเป็นบาทสตางค์
   1284 c3mCmp    กระเป๋าสองใบ: แตะใบที่มีเงินมากกว่า (ต้องนับเอง) → มากกว่ากี่บาท
   1285 c3mExch   แลกเงิน: ใส่เหรียญ/ธนบัตรค่าน้อยจนเท่ากับเงินที่แลก (เกิน = ผิด) → ได้กี่เหรียญ
   1286 c3mPay    จ่ายพอดี: เลือกเงินจากลิ้นชักจนได้ราคาพอดี (วิธีไหนก็ได้) → ถ้าแลกเป็นเงินชนิดเดียว ได้กี่ชิ้น
   1287 c3mAdd    ตั้งบวก/ลบ บาท สตางค์ (j3lColG ของ p3jl.js)
   1288 c3mBasket  หยิบขนมราคาเท่ากันใส่ตะกร้า (×) · ระดับ 3 แบ่งเงินเท่า ๆ กัน (เปลี่ยนเป็นสตางค์ → ÷ → บาทสตางค์)
   1289 c3mShop   ร้านค้า: แตะของ 2 อย่างตามโจทย์ (ดูราคาเอง) → รวมกี่บาท → ทอนเท่าไร
   1290 c3mWord   โจทย์คูณหาร (ราคาต่อชิ้น · ซื้อได้กี่ชิ้น · แบ่งเงิน)
   1291 c3mBook   สมุดบัญชี: เติมช่องว่างในตารางรายรับรายจ่ายทีละช่อง (คงเหลือ = คงเหลือเดิม + รายรับ − รายจ่าย)
   ไฟล์นี้อยู่หลัง p3md.js · ตัวเลขไม่เกิน 100,000
   ========================================================= */
/* เงิน 1 ชิ้นที่ x, y (มุมซ้ายบน) กว้าง w */
const j3mM = (v, x, y, w) => mnSVG(v).replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${MN_NOTE[v] ? w * 62 / 120 : w}" `);
const j3mW = v => MN_NOTE[v] ? 116 : 58;
const j3mBS = s => j3lU2(Math.floor(s / 100), s % 100, 'บาท', 'สตางค์');
/* วางเงินหลายชิ้นเป็นแถว คืน [{v, x, y, w}] */
const j3mLay = (L, x0, y0, W, gap = 8, k = 1) => { const out = []; let x = x0, y = y0, rowH = 0; L.forEach(v => { const w = j3mW(v) * k, h = MN_NOTE[v] ? w * 62 / 120 : w; if (x + w > x0 + W) { x = x0; y += rowH + gap; rowH = 0; } out.push({ v, x, y, w }); x += w + gap; rowH = Math.max(rowH, h); }); return out; };
const j3mItems = t => t > 60 ? [['ตุ๊กตาหมี', 'teddy'], ['รถของเล่น', 'car'], ['ลูกบอล', 'ball'], ['หนังสือนิทาน', 'book']] : J3M_ITEM;
const J3M_ITEM = [['ดินสอ', 'pencil'], ['สมุด', 'book'], ['ขนมปัง', 'croissant'], ['คัพเค้ก', 'cupcake'], ['นม', 'milk'], ['ลูกบอล', 'ball'], ['ไอศกรีม', 'icecream'], ['แอปเปิล', 'apple']];

Object.assign(AD1_GEN, Object.fromEntries(['c3mKind', 'c3mCount', 'c3mDot', 'c3mCmp', 'c3mExch', 'c3mPay', 'c3mAdd', 'c3mBasket', 'c3mShop', 'c3mWord', 'c3mBook'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1281 ถาดเงิน */
  c3mKind(_i, _b, _m, r) { const lv = r.lv || 0, pool = lv === 0 ? [1, 2, 5, 10, 20, 50, 100] : lv === 1 ? [0.25, 0.5, 1, 5, 10, 20, 100, 500] : [0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 500, 1000], K = shuffle(pool).slice(0, 7), ask = shuffle(K).slice(0, 3), P = j3mLay(shuffle(K), 40, 64, 520, 14), notes = K.filter(v => MN_NOTE[v]).length;
    return { ready: false, init(st) { st.k = 0; st.got = []; },
      ask: st => !st.ready ? `แตะ${mnName(ask[st.k])} (${st.k + 1} / 3)` : st.done ? `มีธนบัตร ${notes} ใบ` : 'ในถาดมีธนบัตรกี่ใบ',
      hint: st => !st.ready ? `ดูตัวเลขบนเงิน — ${ask[st.k] < 1 ? 'เหรียญสตางค์สีทองแดง มีคำว่า สต.' : MN_NOTE[ask[st.k]] ? 'ธนบัตรเป็นกระดาษสี่เหลี่ยม' : 'เหรียญบาทเป็นโลหะกลม'}` : 'ธนบัตร = เงินกระดาษ',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="24" y="44" width="552" height="236" rx="22" fill="#C98A4B" stroke="#6B3E12" stroke-width="3"/><rect x="34" y="54" width="532" height="216" rx="16" fill="#F6E7C8"/>`;
        P.forEach((p, j) => { const got = st.got.includes(j); s += `<g${st.ready ? '' : ` data-t="m${j}" class="ad1-tap"`}${got ? ' opacity=".35"' : ''}>${j3mM(p.v, p.x, p.y, p.w)}</g>` + (got ? `<path pointer-events="none" d="M${p.x + p.w / 2 - 10} ${p.y + 20} l8 8 l14 -16" fill="none" stroke="#1E9C70" stroke-width="5" stroke-linecap="round"/>` : ''); });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1), v = P[j].v; if (v !== ask[st.k]) return { bad: `นี่คือ${mnName(v)} — ยังไม่ใช่${mnName(ask[st.k])}` }; st.got.push(j); st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.ready = true; },
      key: st => 'm' + P.findIndex(p => p.v === ask[st.k]), solve(st) { st.k = 3; st.got = ask.map(v => P.findIndex(p => p.v === v)); st.ready = true; },
      steps: [{ ans: notes, opts: [...new Set([notes, notes + 1, Math.max(0, notes - 1), 7 - notes, notes + 2])].slice(0, 4).sort((a, b) => a - b) }], dots: () => [], doneMsg: () => `ถูกต้อง! ในถาดมีธนบัตร ${notes} ใบ เหรียญ ${7 - notes} เหรียญ` }; },

  /* 1282 นับเงินจากค่ามากไปค่าน้อย */
  c3mCount(_i, _b, _m, r) { const lv = r.lv || 0, kinds = lv === 0 ? [100, 50, 20, 10, 5, 1] : lv === 1 ? [50, 20, 10, 5, 2, 1, 0.5, 0.25] : [500, 100, 20, 10, 5, 1, 0.5, 0.25]; let L;
    do { L = []; shuffle(kinds).slice(0, lv === 0 ? 4 : 5).forEach(v => { for (let t = rnd(1, v < 1 ? 3 : 2); t > 0; t--) L.push(v); }); } while (L.length > 9 || (lv > 0 && !L.some(v => v < 1)));
    const S = L.slice().sort((a, b) => b - a), tot = Math.round(L.reduce((a, v) => a + v * 100, 0)), P = j3mLay(shuffle(L), 40, 60, 520, 12);
    return { ready: false, init(st) { st.got = []; st.sum = 0; },
      ask: st => !st.ready ? 'นับเงินทั้งหมด: แตะจากเงินที่มีค่ามากที่สุดไปค่าน้อยที่สุด' : st.done ? `รวม ${j3mBS(tot)}` : 'มีเงินรวมเท่าไร',
      hint: st => !st.ready ? `ยังเหลือ${mnName(Math.max(...P.filter((p, j) => !st.got.includes(j)).map(p => p.v)))} ซึ่งมีค่ามากที่สุด` : '100 สตางค์ = 1 บาท',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="24" y="40" width="552" height="200" rx="18" fill="#F6E7C8" stroke="#C9A56A" stroke-width="2.5"/>`;
        P.forEach((p, j) => { const got = st.got.includes(j); s += `<g${st.ready || got ? '' : ` data-t="m${j}" class="ad1-tap"`}${got ? ' opacity=".3"' : ''}>${j3mM(p.v, p.x, p.y, p.w)}</g>`; });
        s += `<rect x="150" y="254" width="300" height="56" rx="14" fill="#FFFDF6" stroke="#2F7BC0" stroke-width="2.5"/>` + ad1T(300, 290, st.got.length ? (st.ready ? `${j3mBS(st.sum)}` : `นับได้ ${j3mBS(st.sum)}`) : 'เริ่มนับ', { s: 19, c: '#1F5F94', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1), v = P[j].v, mx = Math.max(...P.filter((p, i) => !st.got.includes(i)).map(p => p.v)); if (v < mx) return { bad: `ยังมี${mnName(mx)}ที่มีค่ามากกว่า นับค่ามากก่อนจะง่ายกว่า` }; st.got.push(j); st.sum += Math.round(v * 100); sfx.pop && sfx.pop(st.got.length + 2); if (st.got.length === P.length) st.ready = true; },
      key: st => 'm' + P.findIndex((p, j) => !st.got.includes(j) && p.v === Math.max(...P.filter((q, i) => !st.got.includes(i)).map(q => q.v))), solve(st) { st.got = P.map((p, j) => j); st.sum = tot; st.ready = true; },
      steps: [{ ans: j3mBS(tot), opts: j3lUniq(j3mBS(tot), [j3mBS(tot + 100), j3mBS(tot % 100 ? tot - tot % 100 + (100 - tot % 100) % 100 + 50 : tot + 50), j3mBS(tot > 1000 ? tot - 1000 : tot + 1000), j3mBS(tot + 25)]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${S.map(v => v < 1 ? `${v * 100} สต.` : fmt(v)).join(' + ')} = ${j3mBS(tot)}` }; },

  /* 1283 เขียนราคาแบบใช้จุด */
  c3mDot(_i, _b, _m, r) { const lv = r.lv || 0, [nm, e] = pick(J3M_ITEM), b = lv === 0 ? rnd(5, 99) : rnd(100, 999), st0 = pick([25, 50, 75]), S = b * 100 + st0, dot = `${fmt(b)}.${st0}`;
    if (lv === 2) return { ready: true,
      ask: st => st.done ? `${dot} บาท = ${j3mBS(S)}` : `ป้ายราคา ${dot} บาท อ่านว่าอย่างไร`,
      hint: () => 'หน้าจุด = บาท · หลังจุด 2 หลัก = สตางค์',
      draw: st => j3Bg() + p1Move('p1-bob', p1Art(e, 230, 230, 120), -.4) + `<path d="M330 120 h170 l30 40 l-30 40 h-170z" fill="#FFF0B8" stroke="#E5A92E" stroke-width="3"/><circle cx="510" cy="160" r="7" fill="#fff" stroke="#E5A92E" stroke-width="2"/>` + ad1T(420, 172, `${dot}`, { s: 30, c: '#C2185B' }) + ad1T(420, 226, st.done ? j3mBS(S) : 'บาท', { s: 16, th: 1 }),
      steps: [{ ans: j3mBS(S), opts: j3lUniq(j3mBS(S), [`${fmt(b)} บาท ${st0 / 10 % 1 ? st0 : st0 / 10} สตางค์`, `${fmt(st0)} บาท ${b % 100} สตางค์`, j3mBS(S + 100), `${fmt(b * 100 + st0)} บาท`]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${dot} บาท = ${j3mBS(S)}` };
    const D = [...String(b).split('').map(Number), ...String(st0).split('').map(Number)], nb = String(b).length;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${nm}ราคา ${j3mBS(S)} — เขียนแบบใช้จุด: เติมเลขทีละช่อง` : st.done ? `${j3mBS(S)} = ${dot} บาท` : `${dot} บาท อ่านว่าอย่างไร`,
      hint: st => !st.ready ? (st.k < nb ? `หน้าจุดเป็นบาท: ${b}` : `หลังจุดเป็นสตางค์ 2 หลักเสมอ: ${st0}`) : 'หน้าจุดบาท หลังจุดสตางค์',
      draw(st) { const cw = 46, x0 = 300 - (D.length + 1) * cw / 2; let s = j3Bg({ trees: false }) + p1Art(e, 90, 140, 90) + ad1T(90, 166, nm, { s: 15, th: 1 }) + qzTag(330, 40, j3mBS(S), { s: 20, ...QZ_BLU, w: 300, th: 1 });
        D.forEach((d, i) => { const x = x0 + (i < nb ? i : i + 1) * cw + cw / 2; if (i < st.k) s += `<rect x="${x - 19}" y="100" width="38" height="56" rx="9" fill="#D9F2E7" stroke="#1E9C70" stroke-width="2.5"/>` + ad1T(x, 140, d, { s: 30, c: '#1E7A58' }); else s += `<rect x="${x - 19}" y="100" width="38" height="56" rx="9" fill="${i === st.k ? '#FFF0B8' : '#fff'}" stroke="${i === st.k ? '#E5A92E' : '#C9C3E3'}" stroke-width="${i === st.k ? 3 : 2}"/>`; });
        s += `<circle cx="${x0 + nb * cw + cw / 2}" cy="148" r="6" fill="#2B2550"/>` + ad1T(x0 + (D.length + 1) * cw + 30, 140, 'บาท', { s: 18, a: 'start', th: 1 }) + ad1T(x0 + nb * cw / 2, 184, 'บาท', { s: 13, c: '#5E5883', th: 1 }) + ad1T(x0 + (nb + 1) * cw + cw, 184, 'สตางค์', { s: 13, c: '#5E5883', th: 1 });
        if (!st.ready) s += j3dPad(282); return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== D[st.k]) return { bad: st.k < nb ? `หน้าจุดเขียนบาท ${b}` : `หลังจุดเขียนสตางค์ ${st0} (2 หลัก)` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === D.length) st.ready = true; },
      key: st => 'k' + D[st.k], solve(st) { st.k = D.length; st.ready = true; },
      steps: [{ ans: j3mBS(S), opts: j3lUniq(j3mBS(S), [`${fmt(st0)} บาท ${b < 100 ? b : b % 100 || 25} สตางค์`, j3mBS(S + 100), `${fmt(b)} บาท ${st0 / 5} สตางค์`]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3mBS(S)} เขียนเป็น ${dot} บาท` }; },

  /* 1284 กระเป๋าสองใบ */
  c3mCmp(_i, _b, _m, r) { const lv = r.lv || 0, kinds = lv === 0 ? [50, 20, 10, 5, 1] : lv === 1 ? [100, 50, 20, 10, 5, 2, 1] : [100, 20, 10, 5, 1, 0.5, 0.25]; let A, B, ta, tb;
    do { A = range(1, rnd(3, 5)).map(() => pick(kinds)); B = range(1, rnd(3, 5)).map(() => pick(kinds)); ta = Math.round(A.reduce((a, v) => a + v * 100, 0)); tb = Math.round(B.reduce((a, v) => a + v * 100, 0)); } while (ta === tb || Math.abs(ta - tb) < 100 || (A.length > B.length) === (ta > tb));
    const d = Math.abs(ta - tb), win = ta > tb ? 'A' : 'B', PA = j3mLay(A.sort((a, b) => b - a), 34, 80, 244, 6, .78), PB = j3mLay(B.sort((a, b) => b - a), 326, 80, 244, 6, .78);
    return { ready: false, init(st) { st.pick = null; },
      ask: st => !st.ready ? 'กระเป๋าใบไหนมีเงินมากกว่า — นับแล้วแตะกระเป๋า (จำนวนชิ้นมากกว่า ไม่ได้แปลว่าเงินมากกว่า)' : st.done ? `${win === 'A' ? 'กระเป๋าสีส้ม' : 'กระเป๋าสีฟ้า'}มากกว่า ${j3mBS(d)}` : 'มากกว่ากันเท่าไร',
      hint: st => !st.ready ? 'นับเงินในแต่ละกระเป๋าจากค่ามากไปค่าน้อย' : `${j3mBS(Math.max(ta, tb))} − ${j3mBS(Math.min(ta, tb))}`,
      draw(st) { let s = j3Bg({ trees: false });
        [['A', 20, '#FFE3C8', '#EC7F1E', PA, ta], ['B', 312, '#DCEBFF', '#2F7BC0', PB, tb]].forEach(([id, x, f, c, P, t]) => { s += `<g${st.ready ? '' : ` data-t="${id}" class="ad1-tap"`}><rect x="${x}" y="60" width="268" height="214" rx="22" fill="${f}" stroke="${c}" stroke-width="${st.ready && id === win ? 5 : 3}"/><path d="M${x + 100} 60 q34 -36 68 0" fill="none" stroke="${c}" stroke-width="6"/>${P.map(p => j3mM(p.v, p.x, p.y, p.w)).join('')}</g>` + (st.ready ? ad1T(x + 134, 300, j3mBS(t), { s: 16, c, th: 1 }) : ''); });
        return s; },
      tap(id, st) { if (st.ready) return; if (id !== win) return { bad: `ลองนับใหม่ — กระเป๋าสีส้ม ${j3mBS(ta)} · กระเป๋าสีฟ้า ${j3mBS(tb)}` }; st.ready = true; },
      key: () => win, solve(st) { st.ready = true; },
      steps: [{ ans: j3mBS(d), opts: j3lUniq(j3mBS(d), [j3mBS(d + 100), j3mBS(d > 100 ? d - 100 : d + 200), j3mBS(ta + tb)]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3mBS(Math.max(ta, tb))} − ${j3mBS(Math.min(ta, tb))} = ${j3mBS(d)}` }; },

  /* 1285 แลกเงิน */
  c3mExch(_i, _b, _m, r) { const lv = r.lv || 0, M = pick([[[100, 10], [50, 5], [20, 2], [10, 1]], [[1, 0.25], [1, 0.5], [5, 1], [20, 5]], [[500, 100], [1000, 100], [100, 20], [50, 10]]][lv]), [big, sm] = M, N = Math.round(big / sm), u = MN_NOTE[sm] ? 'ใบ' : 'เหรียญ';
    return { ready: false, init(st) { st.n = 0; },
      ask: st => !st.ready ? `แลก${mnName(big)} เป็น${mnName(sm)} — แตะ “ใส่” จนเท่ากันพอดี แล้วแตะ “ครบ”` : st.done ? `${mnName(big)} แลกได้${mnName(sm)} ${N} ${u}` : `แลกได้กี่${u}`,
      hint: st => !st.ready ? `ยังต้องการอีก ${j3mBS(Math.round(big * 100 - st.n * sm * 100))}` : `${j3mBS(big * 100)} ÷ ${j3mBS(sm * 100)}`,
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="24" y="60" width="160" height="200" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2"/>` + j3mM(big, 104 - j3mW(big) * .7, 120, j3mW(big) * 1.4) + ad1T(104, 236, `${j3mBS(big * 100)}`, { s: 15, th: 1 }) + ad1T(214, 166, '=', { s: 34 });
        const P = j3mLay(range(1, st.n).map(() => sm), 250, 62, 320, 6, MN_NOTE[sm] ? (N > 5 ? .5 : .7) : (N > 8 ? .7 : .9)); s += `<rect x="240" y="52" width="340" height="216" rx="16" fill="#F6E7C8" stroke="#C9A56A" stroke-width="2"/>` + P.map(p => j3mM(p.v, p.x, p.y, p.w)).join('');
        s += ad1T(410, 254, `ใส่แล้ว ${st.n} ${u} = ${j3mBS(Math.round(st.n * sm * 100))}`, { s: 15, c: '#1F5F94', th: 1 });
        if (!st.ready) s += bvlBtn('add', 40, 282, 140, 46, `ใส่ ${sm < 1 ? sm * 100 + ' สต.' : sm}`, '#2F7BC0', 16) + bvlBtn('ok', 480, 282, 100, 46, 'ครบ', '#7E6ED6', 17);
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'add') { if (st.n >= N) return { bad: `ใส่อีกจะเกิน ${j3mBS(big * 100)}` }; st.n++; sfx.pop && sfx.pop(st.n % 8 + 2); return; } if (id === 'ok') { if (st.n < N) return { bad: 'ยังไม่เท่ากัน ใส่เพิ่มอีก' }; st.ready = true; } },
      key: st => st.n < N ? 'add' : 'ok', solve(st) { st.n = N; st.ready = true; },
      steps: [{ ans: N, opts: [...new Set([N, N + 1, N - 1, N * 10 > 100 ? N + 2 : N * 10])].sort((a, b) => a - b) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${mnName(big)} = ${mnName(sm)} ${N} ${u}` }; },

  /* 1286 จ่ายพอดี */
  c3mPay(_i, _b, _m, r) { const lv = r.lv || 0, K = lv === 2 ? [100, 50, 20, 10, 5, 1] : [50, 20, 10, 5, 1], [den, k] = pick(lv === 0 ? [[10, rnd(3, 9)], [5, rnd(4, 9)], [20, rnd(2, 4)]] : lv === 1 ? [[20, rnd(3, 6)], [50, rnd(2, 3)], [5, rnd(8, 15)]] : [[100, rnd(2, 6)], [50, rnd(3, 7)], [20, rnd(6, 12)]]), T = den * k, [nm, e] = pick(j3mItems(den * k)), du = MN_NOTE[den] ? 'ใบ' : 'เหรียญ';
    return { ready: false, init(st) { st.pay = []; },
      ask: st => !st.ready ? `${nm}ราคา ${fmt(T)} บาท — แตะเงินในลิ้นชักจ่ายให้พอดี (จ่ายแล้ว ${fmt(st.pay.reduce((a, b) => a + b, 0))} บาท) แล้วแตะ “จ่าย”` : st.done ? `${fmt(T)} บาท = ${mnName(den)} ${k} ${du}` : `ถ้าจ่ายด้วย${mnName(den)}อย่างเดียว ต้องใช้กี่${du}`,
      hint: st => !st.ready ? `ยังขาดอีก ${fmt(T - st.pay.reduce((a, b) => a + b, 0))} บาท` : `${fmt(T)} ÷ ${den}`,
      draw(st) { const sum = st.pay.reduce((a, b) => a + b, 0); let s = j3Bg({ trees: false }) + p1Art(e, 72, 130, 80) + `<path d="M30 160 h100 l18 24 l-18 24 h-100z" fill="#FFF0B8" stroke="#E5A92E" stroke-width="2.5"/>` + ad1T(84, 192, `${fmt(T)} บาท`, { s: 17, c: '#C2185B', th: 1 });
        s += `<rect x="170" y="30" width="410" height="150" rx="14" fill="#E8F5D8" stroke="#4E9A3A" stroke-width="2"/>` + ad1T(375, 50, 'เงินที่จ่าย', { s: 13, c: '#2E6B22', th: 1 }) + j3mLay(st.pay, 186, 60, 380, 6).map(p => j3mM(p.v, p.x, p.y, p.w)).join('');
        if (!st.ready) { K.forEach((v, j) => { const w = j3mW(v), x = 40 + j * (lv === 2 ? 90 : 100); s += `<g data-t="d${v}" class="ad1-tap"><rect x="${x - 4}" y="222" width="${(lv === 2 ? 86 : 96)}" height="62" rx="10" fill="#FFFDF6" stroke="#C9C3E3" stroke-width="2"/>${j3mM(v, x + ((lv === 2 ? 78 : 88) - (MN_NOTE[v] ? (lv === 2 ? 76 : 86) : 46)) / 2, 230 + (MN_NOTE[v] ? 8 : 0), MN_NOTE[v] ? (lv === 2 ? 76 : 86) : 46)}</g>`; });
          s += bvlBtn('back', 40, 294, 140, 40, 'เอาคืน 1 ชิ้น', '#EC7F1E', 14) + bvlBtn('ok', 440, 294, 140, 40, 'จ่าย', '#7E6ED6', 17); }
        else s += qzTag(375, 250, `จ่ายพอดี ${fmt(sum)} บาท`, { s: 18, ...QZ_GRN, w: 240, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const sum = st.pay.reduce((a, b) => a + b, 0);
        if (id[0] === 'd') { const v = +id.slice(1); if (sum + v > T) return { bad: `จ่ายอีก ${fmt(v)} บาท จะเกินราคา (ขาดอีก ${fmt(T - sum)} บาท)` }; if (st.pay.length >= 14) return { bad: 'ใช้เงินชิ้นใหญ่ขึ้นจะนับง่ายกว่า' }; st.pay.push(v); sfx.pop && sfx.pop(st.pay.length % 8 + 2); return; }
        if (id === 'back') { if (!st.pay.length) return; st.pay.pop(); return; }
        if (id === 'ok') { if (sum !== T) return { bad: `จ่าย ${fmt(sum)} บาท ยังไม่พอดี ${fmt(T)} บาท` }; st.ready = true; } },
      key: st => { const sum = st.pay.reduce((a, b) => a + b, 0); if (sum === T) return 'ok'; const v = K.find(x => sum + x <= T); return 'd' + v; }, solve(st) { st.pay = []; let s = 0; K.forEach(v => { while (s + v <= T) { st.pay.push(v); s += v; } }); st.ready = true; },
      steps: [{ ans: k, opts: [...new Set([k, k + 1, Math.max(1, k - 1), T, k * 2])].filter(x => x <= 1000).slice(0, 4).sort((a, b) => a - b) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(T)} ÷ ${den} = ${k} → ใช้${mnName(den)} ${k} ${du}` }; },

  /* 1287 ตั้งบวก / ลบ บาท สตางค์ */
  c3mAdd(_i, _b, _m, r) { const lv = r.lv || 0, op = lv === 1 || (lv === 2 && rnd(0, 1)) ? '−' : '+', U = ['บาท', 'สตางค์', 100];
    let A0, A1, B0, B1; do { A0 = rnd(lv === 2 ? 120 : 15, lv === 2 ? 900 : 95); B0 = rnd(5, A0 - 3); A1 = lv === 2 ? rnd(1, 19) * 5 : pick([25, 50, 75]); B1 = lv === 2 ? rnd(1, 19) * 5 : pick([25, 50, 75]); } while (op === '+' ? A1 + B1 <= 100 : A1 >= B1);
    return j3lColG(U, A0, A1, B0, B1, op, s => s + j3mM(10, 500, 236, 60)); },

  /* 1288 ตะกร้าขนม (×) / แบ่งเงิน (÷) */
  c3mBasket(_i, _b, _m, r) { const lv = r.lv || 0, [nm, e] = pick(J3M_ITEM);
    if (lv === 2) { const n = rnd(2, 4), q = rnd(11, 40) * 100 + pick([25, 50, 75]), T = q * n;
      return { ready: true,
        ask: st => st.done ? `คนละ ${j3mBS(q)}` : st.step === 0 ? `มีเงิน ${j3mBS(T)} แบ่งให้ ${n} คนเท่า ๆ กัน — ขั้นแรก เปลี่ยนเป็นสตางค์` : st.step === 1 ? `${fmt(T)} ÷ ${n} = ? สตางค์` : `${fmt(q)} สตางค์ เท่ากับเท่าใด`,
        hint: st => st.step === 0 ? `${Math.floor(T / 100)} บาท = ${fmt(Math.floor(T / 100) * 100)} สตางค์` : st.step === 1 ? `หารยาว ${fmt(T)} ÷ ${n}` : '100 สตางค์ = 1 บาท',
        draw(st) { let s = j3Bg() + qzTag(300, 44, `เงิน ${j3mBS(T)} แบ่ง ${n} คน`, { s: 19, ...QZ_BLU, w: 320, th: 1 }) + j3mM(100, 250, 80, 100);
          for (let j = 0; j < n; j++) { const x = 300 - (n - 1) * 70 + j * 140; s += p1Art('kid' + [1, 4, 7, 10][j], x, 290, 60) + (st.done ? ad1T(x, 216, j3mBS(q), { s: 13, c: '#1E7A58', th: 1 }) : ''); }
          return s; },
        steps: [{ ans: fmt(T), opts: j3Opts(T, [Math.floor(T / 100) * 10 + T % 100, Math.floor(T / 100) + T % 100, Math.floor(T / 100) * 1000 + T % 100].filter(x => x !== T && x <= 100000)) }, { ans: fmt(q), opts: j3Opts(q, [q + 100, q - 25, q * 10].filter(x => x > 0 && x <= 100000 && x !== q)) }, { ans: j3mBS(q), opts: j3lUniq(j3mBS(q), [j3lU2(q % 100, Math.floor(q / 100), 'บาท', 'สตางค์'), `${fmt(q)} บาท`, j3mBS(q + 100)]), wide: true }],
        dots: () => [], doneMsg: () => `ถูกต้อง! ${j3mBS(T)} = ${fmt(T)} สตางค์ ÷ ${n} = ${fmt(q)} สตางค์ = ${j3mBS(q)}` }; }
    const n = rnd(3, 6), p = lv === 0 ? rnd(5, 25) * 100 + pick([25, 50, 75]) : rnd(10, 60) * 100 + pick([25, 50, 75]), T = p * n;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${nm}ราคา ${j3mBS(p)} หยิบใส่ตะกร้า ${n} ชิ้น — แตะ${nm}ทีละชิ้นแล้วแตะ “ครบ”` : st.done ? `${j3mBS(p)} × ${n} = ${j3mBS(T)}` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : 'ต้องจ่ายเงินเท่าไร',
      hint: st => !st.ready ? `หยิบ ${n} ชิ้น` : st.step === 0 ? `ราคาเท่ากัน ${n} ชิ้น → คูณ` : `สตางค์: ${p % 100} × ${n} = ${p % 100 * n} = ${j3mBS(p % 100 * n)} → ทด · บาท: ${Math.floor(p / 100)} × ${n} + ${Math.floor(p % 100 * n / 100)}`,
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="30" y="40" width="300" height="190" rx="14" fill="#F6E7C8" stroke="#C9A56A" stroke-width="2.5"/>` + ad1T(180, 62, `${nm} ${j3mBS(p)}`, { s: 15, c: '#6B3E12', th: 1 });
        for (let j = 0; j < 8; j++) { const x = 70 + (j % 4) * 72, y = 130 + Math.floor(j / 4) * 80, inB = j < st.k; if (!inB) s += `<g${st.ready || j >= 8 ? '' : ` data-t="i${j}" class="ad1-tap"`}>${p1Art(e, x, y, 56)}</g>`; }
        s += `<path d="M390 150 h170 l-18 110 h-134z" fill="#E0B07A" stroke="#9A6A3A" stroke-width="3"/><path d="M400 150 q75 -70 150 0" fill="none" stroke="#9A6A3A" stroke-width="5"/>`;
        for (let j = 0; j < st.k; j++) s += p1Art(e, 420 + (j % 3) * 46, 214 + Math.floor(j / 3) * 34 - 30, 40);
        s += ad1T(475, 290, `${st.k} ชิ้น`, { s: 16, c: '#1F5F94', th: 1 });
        if (!st.ready) s += bvlBtn('fin', 120, 260, 140, 46, 'ครบ', '#7E6ED6', 17);
        return s; },
      tap(id, st) { if (st.ready) return; if (id[0] === 'i') { if (st.k >= n) return { bad: `ซื้อแค่ ${n} ชิ้น` }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; } if (id === 'fin') { if (st.k < n) return { bad: `ยังหยิบไม่ครบ ${n} ชิ้น` }; st.ready = true; } },
      key: st => st.k < n ? 'i' + st.k : 'fin', solve(st) { st.k = n; st.ready = true; },
      steps: [{ ans: `${j3mBS(p)} × ${n}`, opts: shuffle([`${j3mBS(p)} × ${n}`, `${j3mBS(p)} + ${n}`, `${j3mBS(p)} ÷ ${n}`]), wide: true }, { ans: j3mBS(T), opts: j3lUniq(j3mBS(T), [j3lU2(Math.floor(p / 100) * n, p % 100 * n, 'บาท', 'สตางค์'), j3mBS(T + 100), j3mBS(T - 100)]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${j3mBS(p)} × ${n} = ${j3mBS(T)}` }; },

  /* 1289 ร้านค้า: รวมแล้วทอน */
  c3mShop(_i, _b, _m, r) { const lv = r.lv || 0, I = shuffle(J3M_ITEM).slice(0, 4).map(([n, e]) => [n, e, lv === 0 ? rnd(5, 35) * 100 : rnd(5, 40) * 100 + pick([0, 25, 50, 75])]), [x, y] = shuffle([0, 1, 2, 3]).slice(0, 2), sum = I[x][2] + I[y][2], pay = lv === 2 ? 10000 : sum <= 5000 ? pick([5000, 10000]) : 10000, ch = pay - sum, nm = pick(BTM_NM);
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `${nm}ซื้อ${I[x][0]}และ${I[y][0]} จ่ายธนบัตร ${fmt(pay / 100)} บาท — แตะของ 2 อย่างที่ซื้อ` : st.done ? `ทอน ${j3mBS(ch)}` : st.step === 0 ? 'ราคารวมเท่าไร' : `จ่าย ${fmt(pay / 100)} บาท ได้เงินทอนเท่าไร`,
      hint: st => !st.ready ? `หา${I[x][0]}และ${I[y][0]}บนชั้น` : st.step === 0 ? `${j3mBS(I[x][2])} + ${j3mBS(I[y][2])}` : `${fmt(pay / 100)} บาท − ${j3mBS(sum)}`,
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="20" y="40" width="560" height="200" rx="14" fill="#F6E7C8" stroke="#C98A4B" stroke-width="3"/><path d="M20 160 H580" stroke="#C98A4B" stroke-width="5"/>`;
        I.forEach(([n, e, p], j) => { const cx = 90 + j * 140, on = st.on.includes(j); s += `<g${st.ready ? '' : ` data-t="s${j}" class="ad1-tap"`}><rect x="${cx - 62}" y="50" width="124" height="180" rx="12" fill="${on ? '#D9F2E7' : 'transparent'}" stroke="${on ? '#1E9C70' : 'transparent'}" stroke-width="3"/>${p1Art(e, cx, 150, 76)}<path d="M${cx - 52} 172 h92 l12 16 l-12 16 h-92z" fill="#FFF0B8" stroke="#E5A92E" stroke-width="2"/>${ad1T(cx - 4, 194, mnDot(p).replace(' บาท', ''), { s: 16, c: '#C2185B', th: 1 })}${ad1T(cx, 222, n, { s: 13, th: 1 })}</g>`; });
        s += j3mM(pay / 100, 230, 256, 120) + ad1T(380, 290, `จ่าย ${fmt(pay / 100)} บาท`, { s: 15, a: 'start', th: 1 });
        if (st.step >= 1 || st.done) s += qzTag(110, 290, `รวม ${j3mBS(sum)}`, { s: 15, ...QZ_GRN, w: 180, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (j !== x && j !== y) return { bad: `${I[j][0]}ไม่ได้อยู่ในรายการที่ซื้อ` }; st.on.push(j); sfx.pop && sfx.pop(4); if (st.on.length === 2) st.ready = true; },
      key: st => 's' + [x, y].find(j => !st.on.includes(j)), solve(st) { st.on = [x, y]; st.ready = true; },
      steps: [{ ans: j3mBS(sum), opts: j3lUniq(j3mBS(sum), [j3mBS(sum + 100), j3mBS(sum - 100 > 0 ? sum - 100 : sum + 200), j3lU2(Math.floor(I[x][2] / 100) + Math.floor(I[y][2] / 100), I[x][2] % 100 + I[y][2] % 100, 'บาท', 'สตางค์')]), wide: true }, { ans: j3mBS(ch), opts: j3lUniq(j3mBS(ch), [j3mBS(ch + 100), j3mBS(ch > 100 ? ch - 100 : ch + 200), j3mBS(pay - sum + (sum % 100 ? 100 - 2 * (sum % 100) + (sum % 100 > 50 ? 0 : 0) : 50))]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${j3mBS(I[x][2])} + ${j3mBS(I[y][2])} = ${j3mBS(sum)} · ทอน ${fmt(pay / 100)} − ${mnDot(sum).replace(' บาท', '')} = ${j3mBS(ch)}` }; },

  /* 1290 โจทย์คูณหารเงิน */
  c3mWord(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM); let T;
    if (lv === 0) { const p = rnd(12, 45), n = rnd(3, 9); T = { s: [`สมุดเล่มละ ${p} บาท`, `${nm}ซื้อ ${n} เล่ม ต้องจ่ายเงินเท่าไร`], sent: `${p} × ${n}`, w: [`${p} + ${n}`, `${p} ÷ ${n}`], ans: `${fmt(p * n)} บาท`, aw: [`${p + n} บาท`, `${fmt(p * n + 10)} บาท`, `${fmt(p * (n - 1))} บาท`], pic: ['book', n] }; }
    else if (lv === 1) { const p = pick([5, 12, 15, 25]), n = rnd(3, 8), M = p * n; T = { s: [`${nm}มีเงิน ${M} บาท ซื้อปากกาด้ามละ ${p} บาท`, 'ซื้อได้กี่ด้าม'], sent: `${M} ÷ ${p}`, w: [`${M} × ${p}`, `${M} − ${p}`], ans: `${n} ด้าม`, aw: [`${n + 1} ด้าม`, `${M - p} ด้าม`, `${n - 1} ด้าม`], pic: ['pencil', n] }; }
    else { const n = rnd(2, 5), q = rnd(15, 60) * 100 + 50, Tt = q * n; T = { s: [`แม่มีเงิน ${j3mBS(Tt)} แบ่งให้ลูก ${n} คนเท่า ๆ กัน`, 'ได้คนละเท่าไร'], sent: `${fmt(Tt)} สตางค์ ÷ ${n}`, w: [`${Math.floor(Tt / 100)} บาท ÷ ${n}`, `${fmt(Tt)} สตางค์ × ${n}`], ans: j3mBS(q), aw: [j3mBS(q + 100), j3mBS(q + 50 > 0 ? q - 50 : q + 25), `${fmt(q)} บาท`], pic: ['kid', n] }; }
    return { ready: true,
      ask: st => st.done ? `ตอบ ${T.ans}` : st.step === 0 ? `${T.s.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 0 ? 'ราคาเท่ากันหลายชิ้น → คูณ' : lv === 1 ? 'ซื้อได้กี่ชิ้น → หาร' : 'เปลี่ยนเป็นสตางค์ทั้งหมดก่อน แล้วหาร') : lv === 2 ? '100 สตางค์ = 1 บาท' : 'คิดทีละขั้น',
      draw(st) { let s = j3Bg() + bmzStory(T.s, 10); const [k, n] = T.pic; for (let j = 0; j < n; j++) { const gap = k === 'kid' ? 110 : 60, x = 300 - (n - 1) * gap / 2 + j * gap; s += p1Art(k === 'kid' ? 'kid' + [2, 5, 8, 11, 3][j] : k, x, 270, k === 'kid' ? 64 : 50); }
        return s; },
      steps: [{ ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: T.ans, opts: j3lUniq(T.ans, T.aw), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} → ${T.ans}` }; },

  /* 1291 สมุดบัญชี */
  c3mBook(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM), D = ['1 มิ.ย.', '2 มิ.ย.', '3 มิ.ย.', '4 มิ.ย.'], inc0 = rnd(10, 20) * 1000, e1 = rnd(10, 45) * 100 + pick([0, 50]), i2 = rnd(5, 15) * 1000, e2 = rnd(20, 80) * 100 + pick([0, 25, 50, 75]);
    const rows = [[D[0], 'แม่ให้เงิน', inc0, 0], [D[1], 'ซื้อสมุด', 0, e1], [D[2], 'ป้าให้เงิน', i2, 0], [D[3], 'ซื้อรองเท้า', 0, e2]], bal = []; let b = 0; rows.forEach(rw => { b += rw[2] - rw[3]; bal.push(b); });
    const Q = lv === 0 ? [[1, 4], [2, 4], [3, 4]] : lv === 1 ? [[1, 4], [2, 4], [3, 3]] : [[2, 4], [3, 3], [0, 9]], m2 = v => (v / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const val = ([ri, c]) => c === 9 ? inc0 + i2 : c === 4 ? bal[ri] : c === 3 ? rows[ri][3] : rows[ri][2], qt = ([ri, c]) => c === 9 ? `${nm}ได้รับเงินทั้งหมดกี่บาท` : c === 4 ? `คงเหลือวันที่ ${rows[ri][0]} เท่าไร` : `รายจ่ายวันที่ ${rows[ri][0]} (${rows[ri][1]}) เท่าไร`;
    const steps = Q.map(q => { const v = val(q); return { ans: m2(v), opts: j3lUniq(m2(v), [m2(v + 1000), m2(Math.abs(v - 1000) || v + 500), m2(v + 50), m2(v + 100)].filter(x => x !== m2(v)), 4).sort(), wide: true }; });
    return { ready: true,
      ask: st => st.done ? `คงเหลือ ${m2(bal[3])} บาท` : `${qt(Q[st.step])} (บาท)`,
      hint: st => { const [ri, c] = Q[st.step]; return c === 4 ? `คงเหลือ = คงเหลือวันก่อน ${ri ? m2(bal[ri - 1]) : '0.00'} ${rows[ri][2] ? `+ รายรับ ${m2(rows[ri][2])}` : `− รายจ่าย ${m2(rows[ri][3])}`}` : c === 3 ? `รายจ่าย = คงเหลือวันก่อน − คงเหลือวันนี้` : 'รวมช่องรายรับทุกช่อง'; },
      draw(st) { const hid = new Set(Q.slice(st.done ? 9 : st.step).map(q => q.join(':'))), cur = st.done ? '' : Q[st.step].join(':'), X = [24, 110, 254, 352, 450, 576], cx = c => (X[c] + X[c + 1]) / 2; let s = j3Bg({ trees: false }) + `<rect x="24" y="22" width="552" height="268" rx="10" fill="#FFFDF6" stroke="#8A7A5A" stroke-width="2"/>` + ad1T(300, 44, `บันทึกรายรับรายจ่ายของ${nm}`, { s: 15, c: '#6B3E12', th: 1 });
        ['วันที่', 'รายการ', 'รายรับ (บาท)', 'รายจ่าย (บาท)', 'คงเหลือ (บาท)'].forEach((t, c) => { s += `<rect x="${X[c]}" y="56" width="${X[c + 1] - X[c]}" height="34" fill="#E8D3A6" stroke="#8A7A5A" stroke-width="1"/>` + ad1T(cx(c), 78, t, { s: 12, c: '#4A2E10', th: 1 }); });
        rows.forEach((rw, i) => { const y = 90 + i * 46; [rw[0], rw[1], rw[2] ? m2(rw[2]) : '', rw[3] ? m2(rw[3]) : '', m2(bal[i])].forEach((t, c) => { const k = `${i}:${c}`, h = hid.has(k), cu = k === cur; s += `<rect x="${X[c]}" y="${y}" width="${X[c + 1] - X[c]}" height="46" fill="${cu ? '#FFF0B8' : '#fff'}" stroke="#C9B79A" stroke-width="1"/>` + (h ? ad1T(cx(c), y + 30, '?', { s: 18, c: cu ? '#C2185B' : '#B0A8D0' }) : ad1T(cx(c), y + 29, t, { s: c > 1 ? 15 : 13, c: c === 2 ? '#1E7A58' : c === 3 ? '#C2185B' : '#2B2550', th: c < 2 ? 1 : 0 })); }); });
        if (Q.some(q => q[1] === 9)) s += ad1T(300, 284, st.done || st.step > 2 ? `รายรับรวม ${m2(inc0 + i2)} บาท` : '', { s: 14, c: '#1E7A58', th: 1 });
        return s; },
      steps, dots: () => [], doneMsg: () => `ถูกต้อง! คงเหลือ = คงเหลือเดิม + รายรับ − รายจ่าย → เหลือ ${m2(bal[3])} บาท` }; }
});

/* ด่าน 1281–1291 */
[[1281, 'c3mKind', 'ถาดเงิน'], [1282, 'c3mCount', 'นับเงิน'], [1283, 'c3mDot', 'ป้ายราคาแบบใช้จุด'], [1284, 'c3mCmp', 'กระเป๋าไหนมากกว่า'], [1285, 'c3mExch', 'แลกเงิน'], [1286, 'c3mPay', 'จ่ายพอดี'], [1287, 'c3mAdd', 'บวก ลบ เงิน'], [1288, 'c3mBasket', 'ตะกร้าขนม'], [1289, 'c3mShop', 'ร้านค้าในป่า'], [1290, 'c3mWord', 'โจทย์คูณหารเงิน'], [1291, 'c3mBook', 'สมุดบัญชี']].forEach(([id, kind, title]) => { const L = LESSONS_P3C12.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
