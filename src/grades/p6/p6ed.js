/* =========================================================
   v422 แบบฝึกหัดเสริม ป.6 บทที่ 3 ทศนิยม (ด่าน 751–760) · Q.addPlay · คำนำหน้า k6d · ชนิดเกม c6d* · ใช้ตัวช่วย k6* / k5* / j3dLD
   751 c6dTen    ทำตัวส่วนเป็น 10 100 1,000 (แตะตัวคูณ) → ตารางหลัก → ทศนิยม
   752 c6dShift1 / 753 c6dShift2  ตัวหารเป็นทศนิยม: กด “× 10 ทั้งตัวตั้งและตัวหาร” จนตัวหารเป็นจำนวนนับ (จุดทศนิยมกระโดด)
   754–756 c6dLong1/2/3  เลื่อนจุดทศนิยม แล้วหารยาวบนกระดาน แตะผลหารทีละหลัก
   757 c6dFx     ร้านแลกเงิน: เลือก × หรือ ÷ อัตราแลกเปลี่ยน (อัตราสมมติ ธนบัตรเป็นภาพย่อ ไม่ใช่ภาพจริง)
   758 c6dTwo    นักสืบโจทย์ทศนิยม 2 ขั้นตอน (k6Analyze: การ์ดข้อมูล 4 ใบ มีเกิน 1 ใบ)
   759 c6dCart   ตะกร้าซื้อของ: แตะของตามรายการ ใบเสร็จคิดทีละบรรทัด → รวม → เงินทอน
   760 c6dShow   เรียงการ์ดแสดงวิธีทำ (k5fShow ทศนิยม)
   ========================================================= */
const K6D_KINDS = ['c6dTen', 'c6dShift1', 'c6dShift2', 'c6dLong1', 'c6dLong2', 'c6dLong3', 'c6dFx', 'c6dTwo', 'c6dCart', 'c6dShow'];
k6Gen(K6D_KINDS);
const k6dS = (n, dp) => k5eT(n / 10 ** dp), k6M = v => (Math.round(v * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/* นักสืบโจทย์: การ์ด 4 ใบ (เกิน 1 ใบ) */
function k6Analyze(S) { const ch = shuffle(S.chips.map(c => [...c])), need = ch.filter(c => c[1]).length;
  return { ready: false, init(st) { st.u = []; },
    ask: st => !st.ready ? `อ่านโจทย์ แล้วแตะข้อมูลที่ต้องใช้ (${st.u.length}/${need})` : st.done ? `${S.e} = ${S.ans} ${S.unit}` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : `คำตอบคือกี่${S.unit}`,
    hint: st => !st.ready ? `โจทย์ถามอะไร ใช้ข้อมูลเรื่องนั้น — มีข้อมูลที่ไม่ต้องใช้ ${ch.length - need} ใบ` : st.step === 0 ? S.why : `${S.e} = ${S.ans}`,
    draw(st) { let s = k5Bg() + k5Card(20, 30, 560, 88, '#B59CF5') + k5Line(300, 66, S.L[0], 16.5) + k5Line(300, 102, S.L[1], 16.5); const J = k5J(st), cw = 560 / ch.length;
      ch.forEach(([t, use], j) => { const on = st.u.includes(j), x = 20 + j * cw; s += `<g${on || st.ready ? '' : ` data-t="d${j}" class="ad1-tap"`}><g class="${J && on && st.u[st.u.length - 1] === j ? 'k5-pop' : ''}">${k5Card(x + 3, 130, cw - 6, 54, on ? '#1E9C70' : '#7B5CD6', on ? '#E3F6EE' : '#F4EEFF')}${k5Line(x + cw / 2, 164, t, 14.5, on ? '#1E9C70' : '#5B3FB8')}${on ? qzBadge(x + cw - 14, 134, '✓', '#1E9C70') : ''}</g></g>`; });
      if (st.ready) s += k5Card(30, 198, 540, 120, '#C9B4F2', '#FBF8FF') + (S.pic ? S.pic(st) : '') + k5Line(300, 300, st.step > 0 || st.done ? `${S.e} = ${S.ans}` : `${S.q || 'คำตอบ'} = ?`, 16, '#1E9C70');
      else s += ad1T(300, 262, 'ข้อมูลไหนใช้ตอบคำถาม?', { s: 18, c: '#B5A8D8', th: 1 });
      return s; },
    tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.u.includes(j)) return; if (!ch[j][1]) return { bad: `“${ch[j][0]}” ไม่ต้องใช้ตอบคำถามนี้` }; st.u.push(j); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 3); if (st.u.length === need) st.ready = true; },
    key: st => 'd' + ch.findIndex((c, j) => c[1] && !st.u.includes(j)), solve(st) { st.u = ch.map((c, j) => c[1] ? j : -1).filter(j => j >= 0); st.ready = true; },
    steps: [k5O(S.e, S.ew), k5eO(S.ans, S.aw || [])], dots: () => [], doneMsg: () => `ถูกต้อง! ${S.e} = ${S.ans} ${S.unit}` }; }
/* ตัวเลขในช่องหลัก พร้อมจุดทศนิยม: n (จำนวนเต็ม) dp ตำแหน่ง */
const k6dBoxes = (cx, y, n, dp, col, o = {}) => { const str = String(n).padStart(dp + 1, '0'), w = o.w || 30, digs = str.split(''), tot = digs.length, x0 = cx - tot * w / 2; let s = '';
  digs.forEach((g, i) => { s += `<rect x="${x0 + i * w + 1}" y="${y - 22}" width="${w - 2}" height="34" rx="6" fill="#fff" stroke="${col}" stroke-width="1.6"/>` + ad1T(x0 + i * w + w / 2, y + 4, g, { s: 20, c: '#1C2D48' }); });
  if (dp > 0) s += `<circle class="${o.cls || ''}" cx="${x0 + (tot - dp) * w}" cy="${y + 8}" r="4.5" fill="#E5487A"/>`;
  return s; };

Object.assign(AD1_GAMES, {
  /* 751 เศษส่วน → ทศนิยม */
  c6dTen: (_i, _b, _m, r) => { const lv = r.lv || 0, b = pick([[2, 4, 5, 20, 25, 50], [8, 40, 125, 250, 200, 500], [4, 8, 20, 25, 40, 50]][lv]); let a = 1; for (let t = 0; t < 99; t++) { a = rnd(1, b - 1); if (k5G(a, b) === 1) break; }
    const w = lv === 2 ? rnd(1, 9) : 0, T = [10, 100, 1000].find(x => x % b === 0), m = T / b, dp = String(T).length - 1, num = a * m, D = k5eT(w + num / T), F = w ? `${w} ${a}/${b}` : `${a}/${b}`;
    const C = shuffle([m, ...[m * 2 === T ? m + 5 : m * 2, b, T / 10 > 1 && T / 10 !== m ? T / 10 : m + 3, m + (m > 4 ? -2 : 2)].filter((v, i, A) => v > 1 && v !== m && A.indexOf(v) === i)].slice(0, 4));
    return { ready: false, init(st) { st.m = 0; },
      ask: st => !st.m ? `เขียน ${F} เป็นทศนิยม — คูณตัวเศษและตัวส่วนด้วยจำนวนใด ให้ตัวส่วนเป็น 10, 100 หรือ 1,000` : st.done ? `${F} = ${D}` : `${F} เขียนเป็นทศนิยมได้เท่าใด`,
      hint: st => !st.m ? `${b} × ? = ${T}` : `${num}/${T} = ${k5eT(num / T)}${w ? ` แล้วรวม ${w}` : ''}`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), mm = st.m || 0;
        s += k5Line(212, mm ? 112 : 190, mm ? `${F} = ${w ? w + ' ' : ''}${num}/${T}` : F, mm ? 22 : 34, '#2B2550');
        if (mm) { const H = ['หน่วย', 'ส่วนสิบ', 'ส่วนร้อย', 'ส่วนพัน'].slice(0, dp + 1), str = String(w * T + num).padStart(dp + 1, '0').slice(-(dp + 1)), cw = 74, x0 = 212 - H.length * cw / 2;
          s += `<g class="${J ? 'k5-in' : ''}">` + H.map((h, i) => `<rect x="${x0 + i * cw}" y="150" width="${cw}" height="30" fill="${i ? '#EAF3FC' : '#FFF6D6'}" stroke="#9DB6D2"/>${ad1T(x0 + i * cw + cw / 2, 170, h, { s: 12, c: '#245A9C', th: 1 })}<rect x="${x0 + i * cw}" y="180" width="${cw}" height="56" fill="#fff" stroke="#9DB6D2"/>${ad1T(x0 + i * cw + cw / 2, 220, str[i], { s: 28, c: '#1C2D48' })}`).join('') + `<circle cx="${x0 + cw}" cy="222" r="5" fill="#E5487A"/></g>` + (st.done ? k5Line(212, 284, `= ${D}`, 22, '#1E9C70') : ''); }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'คูณด้วย', 15, '#5B3FB8');
        if (!mm) s += C.map((v, q) => bvlBtn('m' + v, 414 + (q % 2) * 84, 118 + Math.floor(q / 2) * 66, 78, 58, `× ${v}`, '#3D7CC9', 19)).join('') + k5Line(497, 270, 'ส่วน → 10, 100, 1,000', 12.5, '#7890AC');
        else s += k5Line(497, 136, `${b} × ${mm} = ${b * mm}`, 16, '#1E9C70') + k5Line(497, 176, `${a} × ${mm} = ${a * mm}`, 16, '#1E9C70');
        return s; },
      tap(id, st) { if (st.m) return; const v = +id.slice(1), p = b * v; if (![10, 100, 1000].includes(p)) return { bad: `${b} × ${v} = ${fmt(p)} ไม่ใช่ 10, 100 หรือ 1,000` }; if (v !== m) return { bad: `ได้ แต่ใช้ × ${m} ตัวส่วนจะเป็น ${T} ง่ายกว่า` }; st.m = v; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'm' + m, solve(st) { st.m = m; st.ready = true; },
      steps: [k5eO(D, [k5eT(w + num / T / 10), k5eT(w + a / 10), k5eT(w + num / T * 10), `${w}.${a}${b}`.replace(/^0\./, '0.')])], dots: () => [], doneMsg: () => `ถูกต้อง! ${F} = ${w ? w + ' ' : ''}${num}/${T} = ${D}` }; },

  c6dShift1: (_i, _b, _m, r) => k6dShift(1, r), c6dShift2: (_i, _b, _m, r) => k6dShift(2, r),
  c6dLong1: (_i, _b, _m, r) => k6dLong(1, r), c6dLong2: (_i, _b, _m, r) => k6dLong(2, r), c6dLong3: (_i, _b, _m, r) => k6dLong(3, r),

  /* 757 แลกเงิน */
  c6dFx: (_i, _b, _m, r) => { const lv = r.lv || 0, CUR = [['ดอลลาร์สหรัฐ', 1, [3350, 3375, 3425, 3450, 3525], '#4F9D6A'], ['ยูโร', 1, [3740, 3780, 3820, 3860], '#3D6FC9'], ['หยวน', 1, [470, 480, 490, 495], '#C9443D'], ['ริงกิต', 1, [740, 760, 775, 780], '#D69A1E'], ['เยน', 100, [2280, 2340, 2380, 2420], '#8A5AC9'], ['วอน', 1000, [2560, 2620, 2680], '#3AA0B5']];
    const c = lv === 2 ? pick(CUR.slice(4)) : pick(CUR.slice(0, 4)), rate = pick(c[2]), per = c[1], toB = lv !== 1; let amt, baht;
    if (lv === 0) { amt = pick([20, 40, 50, 100, 150, 200, 300]); baht = amt * rate / 100; } else if (lv === 1) { amt = pick([4, 8, 10, 20, 40, 50, 60]); baht = amt * rate / 100; } else { amt = per * pick([5, 10, 20, 30, 50]); baht = amt / per * rate / 100; }
    const R = k6M(rate / 100), A = fmt(amt), B = k6M(baht), mul = toB;
    return { ready: false, init(st) { st.x = false; },
      ask: st => !st.x ? (toB ? `แลกเงิน ${A} ${c[0]} เป็นเงินบาท — แตะวิธีคิด` : `มีเงิน ${B} บาท แลกเป็น${c[0]}ได้เท่าไร — แตะวิธีคิด`) : st.done ? (toB ? `ได้ ${B} บาท` : `ได้ ${A} ${c[0]}`) : toB ? 'ได้เงินกี่บาท' : `ได้กี่${c[0]}`,
      hint: st => !st.x ? (toB ? 'เงินต่างประเทศ → บาท: คูณอัตรา' : 'บาท → เงินต่างประเทศ: หารด้วยอัตรา') : toB ? (per > 1 ? `${A} ÷ ${fmt(per)} × ${R}` : `${A} × ${R}`) : `${B} ÷ ${R}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st);
        s += `<rect x="170" y="44" width="260" height="70" rx="12" fill="#1C2D48"/>` + ad1T(300, 70, 'อัตราแลกเปลี่ยน (สมมติ)', { s: 12, c: '#9FD3F2', th: 1 }) + ad1T(300, 100, `${fmt(per)} ${c[0]} = ${R} บาท`, { s: 17, c: '#FFE07A', th: 1 });
        const note = (x, y, col, t, k) => `<g class="${k}"><rect x="${x}" y="${y}" width="96" height="50" rx="7" fill="${col}" stroke="#2C4466" stroke-width="2"/><rect x="${x + 8}" y="${y + 8}" width="80" height="34" rx="5" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>${t ? ad1T(x + 48, y + 31, t, { s: Math.min(12, 76 / (String(t).length * .56)), c: '#fff', th: 1 }) : ''}</g>`;
        s += note(60, 150, toB ? c[3] : '#7A8BA0', '', '') + note(66, 160, toB ? c[3] : '#7A8BA0', toB ? c[0] : 'บาท', '') + ad1T(114, 236, toB ? `${A} ${c[0]}` : `${B} บาท`, { s: 15, c: '#1C2D48', th: 1 });
        s += `<path d="M190 186 H240" stroke="#7890AC" stroke-width="4"/><path d="M234 176 L248 186 L234 196" fill="none" stroke="#7890AC" stroke-width="4"/>`;
        if (st.x) s += note(430, 150, toB ? '#7A8BA0' : c[3], '', J ? 'k5-in' : '') + note(436, 160, toB ? '#7A8BA0' : c[3], toB ? 'บาท' : c[0], J ? 'k5-in' : '') + ad1T(484, 236, st.done ? (toB ? `${B} บาท` : `${A} ${c[0]}`) : '?', { s: 15, c: '#1E9C70', th: 1 }) + qzTag(330, 186, mul ? `× ${R}${per > 1 ? ` ÷ ${fmt(per)}` : ''}` : `÷ ${R}`, { s: 15, ...QZ_GRN, w: 150, th: 1 });
        else s += bvlBtn('m', 262, 140, 150, 44, `× ${R}`, '#1E9C70', 17) + bvlBtn('d', 262, 194, 150, 44, `÷ ${R}`, '#E5487A', 17);
        s += ad1T(300, 296, 'ภาพธนบัตรเป็นภาพย่อ ไม่ใช่ภาพจริง', { s: 11, c: '#9DB6D2', th: 1 });
        return s; },
      tap(id, st) { if (st.x) return; if ((id === 'm') !== mul) return { bad: mul ? `${c[0]} ${fmt(per)} หน่วย มีค่า ${R} บาท ต้องคูณ จึงได้เงินบาทมากขึ้น` : `บาทเป็นหน่วยเล็ก แลกเป็น${c[0]}ต้องหารด้วย ${R}` }; st.x = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => mul ? 'm' : 'd', solve(st) { st.x = true; st.ready = true; },
      steps: [toB ? k5eO(B, [k6M(baht * 10), k6M(amt / (rate / 100)), k6M(baht + rate / 100), k6M(baht / 10)]) : k5eO(A, [k6M(amt * rate * rate / 10000), String(amt * 10), String(amt + 1), k6M(amt / 10)])], dots: () => [], doneMsg: () => toB ? `ถูกต้อง! ได้ ${B} บาท` : `ถูกต้อง! ${B} ÷ ${R} = ${A} ${c[0]}` }; },

  /* 758 นักสืบโจทย์ทศนิยม */
  c6dTwo: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const n = rnd(2, 6), p = pick([1250, 1575, 2450, 3625, 4875, 5550]) / 100, pay = n * p > 200 ? 500 : 200, t = rnd(2, 9), tot = n * p, ch = pay - tot;
      return k6Analyze({ L: [`${nm}ซื้อสมุด ${n} เล่ม ราคาเล่มละ ${k6M(p)} บาท จ่ายเงิน ${pay} บาท`, `ร้านอยู่ห่างบ้าน ${t} กิโลเมตร ${nm}ได้เงินทอนกี่บาท`], chips: [[`${n} เล่ม`, 1], [`${k6M(p)} บาท`, 1], [`จ่าย ${pay} บาท`, 1], [`${t} กม.`, 0]], e: `${pay} − ${n} × ${k6M(p)}`, ew: [`${pay} − ${k6M(p)}`, `${n} × ${k6M(p)}`, `${pay} + ${n} × ${k6M(p)}`], ans: k6M(ch), aw: [k6M(tot), k6M(pay - p), k6M(ch + p)], unit: 'บาท', q: 'เงินทอน', why: 'หาราคาสมุดทั้งหมดก่อน แล้วนำไปลบจากเงินที่จ่าย' }); }
    if (lv === 1) { const L = pick([125, 150, 175, 225, 250]) / 10, k = pick([5, 4, 2.5]), n = L / k, pr = rnd(3, 9) * 5, d = rnd(2, 6);
      return k6Analyze({ L: [`ผ้ายาว ${k5eT(L)} เมตร ตัดเป็นผืน ผืนละ ${k5eT(k)} เมตร ขายผืนละ ${pr} บาท`, `ใช้เวลาตัด ${d} ชั่วโมง ขายผ้าได้เงินกี่บาท`], chips: [[`${k5eT(L)} ม.`, 1], [`ผืนละ ${k5eT(k)} ม.`, 1], [`ผืนละ ${pr} บาท`, 1], [`${d} ชั่วโมง`, 0]], e: `${k5eT(L)} ÷ ${k5eT(k)} × ${pr}`, ew: [`${k5eT(L)} × ${k5eT(k)} × ${pr}`, `${k5eT(L)} ÷ ${k5eT(k)} + ${pr}`, `${k5eT(L)} × ${pr}`], ans: k5eT(n * pr), aw: [k5eT(L * pr), k5eT(n * pr + pr), k5eT(n + pr)], unit: 'บาท', q: 'เงินที่ได้', why: `จำนวนผืน ${k5eT(L)} ÷ ${k5eT(k)} = ${k5eT(n)} แล้วคูณราคา` }); }
    const kg = pick([15, 25, 35, 45]) / 10, p = pick([4850, 5250, 6475, 7825]) / 100, tot = Math.round(kg * p * 100) / 100, g = rnd(3, 9) * 100, pay = tot > 300 ? 500 : 300;
    return k6Analyze({ L: [`แม่ซื้อเนื้อหมู ${k5eT(kg)} กิโลกรัม ราคากิโลกรัมละ ${k6M(p)} บาท จ่ายเงิน ${pay} บาท`, `และซื้อผัก ${g} กรัม (แถมฟรี) แม่ได้เงินทอนกี่บาท`], chips: [[`${k5eT(kg)} กก.`, 1], [`${k6M(p)} บาท`, 1], [`จ่าย ${pay} บาท`, 1], [`ผัก ${g} กรัม`, 0]], e: `${pay} − ${k5eT(kg)} × ${k6M(p)}`, ew: [`${pay} − ${k6M(p)}`, `${k5eT(kg)} × ${k6M(p)}`, `${pay} − ${k5eT(kg)} × ${g}`], ans: k6M(pay - tot), aw: [k6M(tot), k6M(pay - p), k6M(pay - tot + 1)], unit: 'บาท', q: 'เงินทอน', why: 'ราคาหมูทั้งหมด = น้ำหนัก × ราคาต่อกิโลกรัม แล้วลบจากเงินที่จ่าย' }); },

  /* 759 ตะกร้าซื้อของ */
  c6dCart: (_i, _b, _m, r) => { const lv = r.lv || 0, IT = [['ส้ม', 'กก.', [3550, 4250, 4875]], ['ข้าวสาร', 'กก.', [2850, 3225, 3575]], ['นม', 'กล่อง', [1250, 1475, 1825]], ['ไข่', 'แผง', [10850, 11500, 12575]], ['ขนมปัง', 'ห่อ', [2875, 3450, 3825]], ['น้ำมันพืช', 'ขวด', [5250, 5875, 6425]]];
    const pickI = shuffle(IT), shelf = pickI.slice(0, 5), list = shuffle(shelf.slice(0, 5)).slice(0, 3).map(([n, u, ps]) => ({ n, u, p: pick(ps) / 100, q: u === 'กก.' ? pick(lv ? [1.5, 2.5, 0.5, 2] : [2, 3]) : rnd(lv ? 2 : 1, lv === 2 ? 5 : 3) }));
    shelf.forEach(s0 => { const L = list.find(x => x.n === s0[0]); s0.p = L ? L.p : pick(s0[2]) / 100; });
    const tot = Math.round(list.reduce((a, x) => a + x.q * x.p, 0) * 100) / 100, pay = tot <= 200 ? 200 : tot <= 500 ? 500 : 1000, ch = Math.round((pay - tot) * 100) / 100;
    return { ready: false, init(st) { st.c = []; },
      ask: st => !st.ready ? `แตะของบนชั้นตามรายการซื้อ (${st.c.length}/3)` : st.done ? `รวม ${k6M(tot)} บาท ทอน ${k6M(ch)} บาท` : st.step === 0 ? 'รวมเป็นเงินกี่บาท' : `จ่ายธนบัตร ${pay} บาท ได้เงินทอนกี่บาท`,
      hint: st => !st.ready ? `ของต่อไป: ${list.find(x => !st.c.includes(x.n)).n}` : st.step === 0 ? list.map(x => k6M(x.q * x.p)).join(' + ') : `${pay} − ${k6M(tot)}`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st);
        s += `<rect x="40" y="136" width="344" height="10" rx="3" fill="#C9A47A"/><rect x="40" y="250" width="344" height="10" rx="3" fill="#C9A47A"/>`;
        shelf.forEach((it, i) => { const x = 46 + (i % 3) * 114, y = i < 3 ? 72 : 186, on = st.c.includes(it[0]); s += `<g${on || st.ready ? '' : ` data-t="s${i}" class="ad1-tap"`}><rect x="${x}" y="${y}" width="104" height="62" rx="10" fill="${on ? '#D9F2E7' : '#FFF8EC'}" stroke="${on ? '#1E9C70' : '#D9B382'}" stroke-width="2"/>${ad1T(x + 52, y + 26, it[0], { s: 15, c: '#5A3E1E', th: 1 })}${ad1T(x + 52, y + 50, `${k6M(it.p)}/${it[1]}`, { s: 12.5, c: '#B85A1E', th: 1 })}</g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FFFEF8') + k5Line(497, 86, 'รายการ / ใบเสร็จ', 13.5, '#5B3FB8');
        list.forEach((x, i) => { const y = 104 + i * 50, on = st.c.includes(x.n); s += k5Line(414, y + 10, `${x.n} ${k5eT(x.q)} ${x.u}`, 13, on ? '#1E9C70' : '#2B2550', 'start') + (on ? `<g class="${J && st.c[st.c.length - 1] === x.n ? 'k5-in' : ''}">${k5Line(580, y + 32, `${k5eT(x.q)} × ${k6M(x.p)} = ${k6M(x.q * x.p)}`, 11.5, '#7A4E1E', 'end')}</g>` : ''); });
        s += `<path d="M414 258 H580" stroke="#9DB6D2" stroke-width="1.5" stroke-dasharray="4 3"/>` + k5Line(497, 284, st.ready && (st.step > 0 || st.done) ? `รวม ${k6M(tot)} บาท` : 'รวม ? บาท', 14.5, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const it = shelf[+id.slice(1)]; if (!list.some(x => x.n === it[0])) return { bad: `${it[0]}ไม่อยู่ในรายการซื้อ` }; if (st.c.includes(it[0])) return; st.c.push(it[0]); k5Mk(st); sfx.pop && sfx.pop(st.c.length + 4); if (st.c.length === 3) st.ready = true; },
      key: st => 's' + shelf.findIndex(it => list.some(x => x.n === it[0]) && !st.c.includes(it[0])), solve(st) { st.c = list.map(x => x.n); st.ready = true; },
      steps: [k5eO(k6M(tot), [k6M(list.reduce((a, x) => a + x.p, 0)), k6M(tot + 10), k6M(tot - list[0].q * list[0].p + list[0].p)]), k5eO(k6M(ch), [k6M(pay - tot + 1), k6M(tot), k6M(pay - list.reduce((a, x) => a + x.p, 0))])], dots: () => [], doneMsg: () => `ถูกต้อง! รวม ${k6M(tot)} บาท ทอน ${k6M(ch)} บาท` }; },

  /* 760 เรียงการ์ดแสดงวิธีทำ */
  c6dShow: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const m = pick([15, 25, 35]) / 10, p = pick([6450, 7250, 8875]) / 100, n = rnd(2, 4), q = pick([1225, 1550, 1875]) / 100, a1 = Math.round(m * p * 100) / 100, a2 = n * q, tot = Math.round((a1 + a2) * 100) / 100, pay = tot > 200 ? 500 : 200;
      return k5fShow({ dec: 1, L: [`${nm}ซื้อผ้า ${k5eT(m)} เมตร เมตรละ ${k6M(p)} บาท และด้าย ${n} หลอด หลอดละ ${k6M(q)} บาท`, `จ่ายเงิน ${pay} บาท ได้เงินทอนกี่บาท`], cards: [`ผ้า ${k5eT(m)} × ${k6M(p)} = ${k6M(a1)}`, `ด้าย ${n} × ${k6M(q)} = ${k6M(a2)}`, `รวม ${k6M(a1)} + ${k6M(a2)} = ${k6M(tot)}`, `ทอน ${pay} − ${k6M(tot)}`, 'ตอบ ? บาท'], ans: k6M(pay - tot), aw: [k6M(tot), k6M(pay - a1), k6M(pay - tot + 1)], why: `${pay} − ${k6M(tot)} = ${k6M(pay - tot)}` }); }
    if (lv === 1) { const L = pick([24, 36, 48]) / 10, k = pick([0.4, 0.6, 0.8, 1.2].filter(x => Math.abs(L / x - Math.round(L / x)) < 1e-9)), n = Math.round(L / k), pr = pick([1250, 1575, 2025]) / 100;
      return k5fShow({ dec: 1, L: [`ริบบิ้นยาว ${k5eT(L)} เมตร ตัดเป็นเส้น เส้นละ ${k5eT(k)} เมตร`, `ขายเส้นละ ${k6M(pr)} บาท จะได้เงินกี่บาท`], cards: [`จำนวนเส้น ${k5eT(L)} ÷ ${k5eT(k)}`, `= ${Math.round(L * 10)} ÷ ${Math.round(k * 10)} = ${n} เส้น`, `เงิน ${n} × ${k6M(pr)}`, 'ตอบ ? บาท'], ans: k6M(n * pr), aw: [k6M(L * pr), k6M(n * pr + pr), k6M(n + pr)], why: `${n} × ${k6M(pr)} = ${k6M(n * pr)}` }); }
    const per = 100, rt = pick([2340, 2380, 2420]) / 100, y = pick([5000, 8000, 12000]), b = Math.round(y / per * rt * 100) / 100, sp = pick([500, 800]);
    return k5fShow({ dec: 1, L: [`${nm}มีเงิน ${fmt(y)} เยน อัตราแลกเปลี่ยน (สมมติ) 100 เยน = ${k6M(rt)} บาท`, `แลกเป็นเงินบาทแล้วซื้อของ ${sp} บาท เหลือเงินกี่บาท`], cards: [`${fmt(y)} ÷ 100 = ${y / 100} ชุด`, `${y / 100} × ${k6M(rt)} = ${k6M(b)} บาท`, `เหลือ ${k6M(b)} − ${sp}`, 'ตอบ ? บาท'], ans: k6M(b - sp), aw: [k6M(b), k6M(y * rt - sp).replace(/^-.*/, '1.00'), k6M(b - sp + 10)], why: `${k6M(b)} − ${sp} = ${k6M(b - sp)}` }); }
});

/* 752–753 ตัวหารเป็นทศนิยม: เลื่อนจุดทศนิยมทั้งสองตัว */
function k6dShift(kind, r) { const lv = r.lv || 0; let dvI = 4, dvP = 1, q = 12, xI = 48, xP = 1;
  for (let t = 0; t < 900; t++) { dvP = kind === 1 ? 1 : pick([2, 2, 3]); dvI = kind === 1 ? pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25]) : dvP === 2 ? pick([4, 5, 8, 12, 15, 25, 125]) : pick([8, 12, 25, 125, 250]); const qq = lv === 2 ? rnd(11, 99) / 10 : rnd(2, kind === 1 ? 60 : 40); const prod = Math.round(qq * dvI * 10); /* ×10 เผื่อผลหารทศนิยม */ xI = prod; xP = dvP + 1; while (xI % 10 === 0 && xP > 0) { xI /= 10; xP--; } if (lv === 0 && xP > dvP) continue; if (lv === 1 && xP <= dvP && kind === 1 && xP !== 2) continue; if (xI > 99999) continue; q = qq; break; }
  const DV = k6dS(dvI, dvP), X = k6dS(xI, xP), need = dvP, Q = k5eT(q);
  return { ready: false, init(st) { st.k = 0; },
    ask: st => st.k < need ? `${X} ÷ ${DV}: ทำตัวหารให้เป็นจำนวนนับ — แตะ “× 10” (คูณแล้ว ${st.k} ครั้ง)` : st.done ? `${X} ÷ ${DV} = ${Q}` : 'ผลหารเท่ากับเท่าใด',
    hint: st => st.k < need ? `${DV} มีทศนิยม ${dvP} ตำแหน่ง ต้องคูณ 10 อีก ${need - st.k} ครั้ง ทั้งตัวตั้งและตัวหาร` : `${k6dS(xI, Math.max(0, xP - need))} ÷ ${dvI}`,
    draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), k = st.k, xs = Math.max(0, xP - k), ds = dvP - k, xn = xP - k < 0 ? xI * 10 ** (k - xP) : xI;
      s += k5Line(212, 92, `${X} ÷ ${DV}`, 24, '#2B2550') + ad1T(212, 124, 'เขียนแบบเศษส่วน', { s: 12, c: '#7890AC', th: 1 });
      s += `<g class="${J ? 'k5-pop' : ''}">${k6dBoxes(212, 162, xn, xs, '#3D7CC9', { w: 28 })}</g><path d="M${212 - 110} 186 H${212 + 110}" stroke="#2C4466" stroke-width="3"/><g class="${J ? 'k5-pop' : ''}">${k6dBoxes(212, 220, dvI, Math.max(0, ds), '#E07B39', { w: 28 })}</g>`;
      if (k) s += ad1T(352, 196, `× ${fmt(10 ** k)}`, { s: 15, c: '#C2185B', th: 1 }) + ad1T(72, 196, `× ${fmt(10 ** k)}`, { s: 15, c: '#C2185B', th: 1 });
      if (k >= need) s += k5Line(212, 290, `= ${k6dS(xn, xs)} ÷ ${dvI}${st.done ? ` = ${Q}` : ''}`, 18, '#1E9C70');
      s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'ตัวหาร', 14, '#5B3FB8') + k5Line(497, 120, ds > 0 ? `${k6dS(dvI, ds)} ยังเป็นทศนิยม` : `${dvI} เป็นจำนวนนับแล้ว`, 13.5, ds > 0 ? '#E07B39' : '#1E9C70');
      if (k < need) s += bvlBtn('b', 414, 150, 166, 64, '× 10 ทั้งคู่', '#3D7CC9', 17) + bvlBtn('o', 414, 228, 166, 64, '× 10 เฉพาะตัวหาร', '#8A7FC4', 15);
      return s; },
    tap(id, st) { if (st.k >= need) return; if (id === 'o') return { bad: 'ต้องคูณทั้งตัวตั้งและตัวหารด้วยจำนวนเดียวกัน ผลหารจึงเท่าเดิม' }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === need) st.ready = true; },
    key: () => 'b', solve(st) { st.k = need; st.ready = true; },
    steps: [k5eO(Q, [k5eT(q / 10), k5eT(q * 10), k5eT(q + 1), k5eT(q / 100)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${X} ÷ ${DV} = ${Q}` }; }

/* 754–756 เลื่อนจุด แล้วหารยาว */
function k6dLong(dp, r) { const lv = r.lv || 0; let d = 4, N = 96, q = 24, xI = 96, xP = 0;
  for (let t = 0; t < 900; t++) { d = dp === 1 ? pick([3, 4, 6, 7, 8, 9, 12]) : dp === 2 ? pick([4, 6, 8, 12, 15, 25]) : pick([8, 12, 15, 25]); q = lv === 0 ? rnd(12, 99) : lv === 1 ? rnd(101, 999) : rnd(12, 99) * 10 + pick([0, 5]); N = d * q; if (N > 9999 || N < 30) continue; xI = N; xP = dp; while (xI % 10 === 0 && xP > 0) { xI /= 10; xP--; } if (lv !== 2 && xP === 0 && dp > 1) continue; break; }
  const DV = k6dS(d, dp), X = k6dS(xI, xP), S = j3dSteps(N, d), nS = S.length;
  return { ready: false, init(st) { st.sh = false; st.k = 0; },
    ask: st => !st.sh ? `${X} ÷ ${DV}: เลื่อนจุดทศนิยมให้ตัวหารเป็นจำนวนนับก่อน` : !st.ready ? `${fmt(N)} ÷ ${d}: แตะผลหารหลักถัดไป (${st.k}/${nS})` : st.done ? `${X} ÷ ${DV} = ${q}` : `${X} ÷ ${DV} เท่ากับเท่าใด`,
    hint: st => !st.sh ? `คูณ ${fmt(10 ** dp)} ทั้งตัวตั้งและตัวหาร` : !st.ready ? `${S[st.k].cur} ÷ ${d} ได้ ${S[st.k].q}` : `ผลหารบนกระดาน`,
    draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st);
      if (!st.sh) s += k5Line(212, 120, `${X} ÷ ${DV}`, 30, '#2B2550') + ad1T(212, 170, `ตัวหาร ${DV} มีทศนิยม ${dp} ตำแหน่ง`, { s: 15, c: '#E07B39', th: 1 }) + ad1T(212, 200, `ต้องเลื่อนจุดไปทางขวา ${dp} ตำแหน่ง ทั้งสองตัว`, { s: 13, c: '#7890AC', th: 1 });
      else { const L = String(N).length; s += `<g class="${J && st.k === 0 ? 'k5-in' : ''}">${j3dLD(N, d, { upto: st.k, x0: 212 - L * 14 + 30, y0: 138, cw: 28, rh: Math.min(26, 166 / (2 * nS)), fs: 20 }).s}</g>`; }
      s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + (st.sh ? k5Line(497, 250, `${X} ÷ ${DV}`, 14, '#245A9C') + k5Line(497, 278, `= ${fmt(N)} ÷ ${d}`, 14, '#245A9C') : '');
      if (!st.sh) s += k5Line(497, 92, 'เลื่อนจุดทศนิยม', 14, '#5B3FB8') + bvlBtn('sh', 414, 120, 166, 70, `× ${fmt(10 ** dp)} ทั้งคู่`, '#3D7CC9', 17) + bvlBtn('no', 414, 206, 166, 70, `× ${fmt(10 ** dp)} เฉพาะตัวหาร`, '#8A7FC4', 14);
      else if (!st.ready) { const t = S[st.k], C = shuffle([t.q, t.q + 1 <= 9 ? t.q + 1 : t.q - 2, t.q > 0 ? t.q - 1 : t.q + 2].filter((v, i, A) => v >= 0 && v <= 9 && A.indexOf(v) === i)); s += k5Line(497, 92, `${t.cur} ÷ ${d} = ?`, 16, '#5B3FB8') + C.map((v, i) => bvlBtn('q' + v, 418 + i * 54, 130, 48, 60, v, '#3D7CC9', 22)).join('') + k5Line(497, 230, `${d} × ? ≤ ${t.cur}`, 14, '#7890AC'); }
      else s += k5Line(497, 120, 'หารเสร็จแล้ว', 15, '#1E9C70') + k5Line(497, 160, `ผลหาร = ${q}`, 16, '#1E9C70');
      return s; },
    tap(id, st) { if (st.ready) return; if (!st.sh) { if (id === 'no') return { bad: 'ต้องคูณทั้งตัวตั้งและตัวหาร ผลหารจึงเท่าเดิม' }; if (id !== 'sh') return; st.sh = true; k5Mk(st); sfx.pop && sfx.pop(5); return; } const v = +id.slice(1), t = S[st.k]; if (v !== t.q) return { bad: v * d > t.cur ? `${d} × ${v} = ${v * d} มากกว่า ${t.cur}` : `${d} × ${v} = ${v * d} ยังได้อีก (เศษ ${t.cur - v * d} ไม่น้อยกว่า ${d})` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === nS) st.ready = true; },
    key: st => !st.sh ? 'sh' : 'q' + S[st.k].q, solve(st) { st.sh = true; st.k = nS; st.ready = true; },
    steps: [k5eO(String(q), [k5eT(q / 10), String(q * 10), String(q + 1), k5eT(q / 100)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${X} ÷ ${DV} = ${fmt(N)} ÷ ${d} = ${q}` }; }
k6Wrap(K6D_KINDS);

/* ด่าน 751–760 */
k6Attach([[751, 'c6dTen', 'ส่วนเป็น 10 100 1000'], [752, 'c6dShift1', 'จุดทศนิยมกระโดด'], [753, 'c6dShift2', 'จุดทศนิยมกระโดดไกล'], [754, 'c6dLong1', 'หารยาวตัวหาร 1 ตำแหน่ง'], [755, 'c6dLong2', 'หารยาวตัวหาร 2 ตำแหน่ง'], [756, 'c6dLong3', 'หารยาวตัวหาร 3 ตำแหน่ง'],
  [757, 'c6dFx', 'ร้านแลกเงิน'], [758, 'c6dTwo', 'นักสืบโจทย์ทศนิยม'], [759, 'c6dCart', 'ตะกร้าซื้อของ'], [760, 'c6dShow', 'เรียงวิธีทำ']], LESSONS_P6C3);
