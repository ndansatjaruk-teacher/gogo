/* =========================================================
   v387 (ผู้ใช้ขอ: ทำเกมเสริมแนวเชาวน์ของบทที่เหลือใน ป.2 ทีละบท)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 10 การบวก ลบ คูณ หารระคน (ด่าน 1021–1025) · ธีมชายหาด · Q.addPlay · คำนำหน้า bmz · ชนิดเกม c2m*
   1021 c2mBrk   แตะเครื่องหมายที่ต้องทำก่อน (ในวงเล็บ) → ผลลัพธ์ (ตัวหลอก: คิดจากซ้ายไปขวา) · ด่านยาก วางวงเล็บให้ได้ผลลัพธ์ตามเป้า
   1022 c2mSit   ประโยคนี้ตรงกับเรื่องไหน · แตะตัวเลข/เครื่องหมายลงช่องให้ตรงสถานการณ์ + − สองขั้น
   1023 c2mBoat   เรือข้ามฟาก: ขึ้น/ลงทีละท่า → ถึงแต่ละท่ามีกี่คน · ด่านยาก ย้อนกลับหาจำนวนคนตอนแรก
   1024 c2mGrp   สร้างประโยคสัญลักษณ์ที่มี × ÷ (แผงไข่ / ถุงส้ม / ตะกร้ามะพร้าว / ซื้อน้ำ) แล้วหาคำตอบ
   1025 c2mShop  ร้านค้าชายหาด: หยิบของใส่ตะกร้า → จ่ายเท่าไร เหลือเท่าไร · แจกขนมให้เท่ากัน · ซื้อแพ็กหรือซื้อทีละชิ้นถูกกว่า
   ตัวเลขไม่เกิน 1,000 · ไฟล์นี้อยู่หลัง p2od.js
   ========================================================= */
const BMZ_OP = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
/* t = [a, op1, b, op2, c] · br = 'L' → (a op1 b) op2 c · 'R' → a op1 (b op2 c) */
const bmzVal = (t, br) => br === 'L' ? BMZ_OP[t[3]](BMZ_OP[t[1]](t[0], t[2]), t[4]) : BMZ_OP[t[1]](t[0], BMZ_OP[t[3]](t[2], t[4]));
const bmzTxt = (t, br) => br === 'L' ? `(${t[0]} ${t[1]} ${t[2]}) ${t[3]} ${t[4]}` : `${t[0]} ${t[1]} (${t[2]} ${t[3]} ${t[4]})`;
const bmzStory = (L, y = 22) => `<rect x="12" y="${y}" width="576" height="${L.length * 30 + 22}" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + L.map((l, i) => ad1T(300, y + 34 + i * 30, l, { s: 18, th: 1, c: i === L.length - 1 && l.startsWith('?') ? '#C2185B' : '#2B2550' })).join('');
const bmzNum = (ans, cand, hi = 1000) => ({ ans, opts: bqOpts(ans, cand.filter(v => Number.isInteger(v) && v >= 0), 0, hi) });
const bmzName = () => pick(BTM_NM);

/* ตัวสร้างประโยค: แตะชิ้นตัวเลข/เครื่องหมายลงช่อง ( □ ○ □ ) ○ □ หรือ □ ○ ( □ ○ □ ) */
function bmzBuilder(t, br, ops, extra) { const nums = [t[0], t[2], t[4]], chips = shuffle([...nums, ...(nums.includes(extra) ? [] : [extra])]).map(v => ({ v })) /* v399: เลขซ้ำกัน (เช่น 4 กับ 4) มีชิ้นครบทุกตัว — เดิมรวมเหลือชิ้นเดียว ต่อประโยคไม่ได้ */.concat(ops.map(v => ({ v, op: 1 }))), val = bmzVal(t, br);
  return { chips, val,
    tap(id, st) { const U = st.used = st.used || []; if (id === 'clr') { st.fill = []; U.length = 0; return; } const j = +id.slice(1), c = chips[j], pos = st.fill.length; if (pos >= 5) return;
      if (!!c.op !== (pos % 2 === 1)) return { bad: pos % 2 ? 'ช่องนี้ต้องเป็นเครื่องหมาย + − × ÷' : 'ช่องนี้ต้องเป็นตัวเลข' };
      if (!c.op && U.includes(j)) return { bad: 'ใช้ตัวเลขนี้ไปแล้ว' };
      st.fill.push(c.v); if (!c.op) U.push(j); sfx.pop && sfx.pop(pos + 2);
      if (st.fill.length === 5) { const f = st.fill, ok = [f[0], f[2], f[4]].sort().join() === nums.slice().sort().join() && Math.abs(bmzVal(f, br) - val) < 1e-9;
        if (!ok) { const got = bmzVal(f, br); st.fill = []; U.length = 0; return { bad: `${bmzTxt(f, br)}${Number.isInteger(got) && got >= 0 ? ` = ${got}` : ''} ไม่ตรงกับเรื่อง — อ่านอีกครั้งว่าเกิดอะไรก่อน` }; }
        st.ready = true; } },
    key: st => st.fill.some((v, k) => v !== t[k]) ? 'clr' : 'k' + chips.findIndex((c, j) => c.v === t[st.fill.length] && !!c.op === (st.fill.length % 2 === 1) && !(st.used || []).includes(j)),
    draw(st, y) { let s = ''; const X = br === 'L' ? [100, 180, 260, 370, 450] : [70, 150, 260, 340, 420], bx = br === 'L' ? [40, 318] : [205, 478];
      s += ad1T(bx[0], y + 12, '(', { s: 46, c: '#7C5CE0' }) + ad1T(bx[1], y + 12, ')', { s: 46, c: '#7C5CE0' });
      X.forEach((x, k) => { const v = st.fill[k], xx = x; s += k % 2 ? `<circle cx="${xx}" cy="${y}" r="24" fill="${v != null ? '#FFE08A' : '#fff'}" stroke="#C9C3E3" stroke-width="2.5" stroke-dasharray="${v != null ? '' : '5 4'}"/>` + (v != null ? ad1T(xx, y + 10, v, { s: 28, c: '#C2185B' }) : '')
        : `<rect x="${xx - 36}" y="${y - 28}" width="72" height="56" rx="12" fill="${v != null ? '#DCEBFF' : '#fff'}" stroke="#C9C3E3" stroke-width="2.5" stroke-dasharray="${v != null ? '' : '5 4'}"/>` + (v != null ? ad1T(xx, y + 10, v, { s: 24, c: '#1F5F94' }) : ''); });
      s += st.done ? qzTag(540, y + 4, `= ${val}`, { s: 22, ...QZ_GRN, w: 100 }) : st.ready ? '' : `<g data-t="clr" class="ad1-tap"><rect x="510" y="${y - 24}" width="74" height="48" rx="12" fill="#8C84A8"/>${ad1T(547, y + 8, 'ล้าง', { s: 16, c: '#fff', th: 1 })}</g>`;
      if (!st.ready) { const n = chips.length, W = Math.min(76, 560 / n); chips.forEach((c, j) => { const x = 300 + (j - (n - 1) / 2) * W, used = !c.op && (st.used || []).includes(j);
          s += `<g data-t="k${j}" class="ad1-tap" opacity="${used ? .35 : 1}"><rect x="${x - W / 2 + 4}" y="${y + 54}" width="${W - 8}" height="54" rx="12" fill="${c.op ? '#FFF0F5' : '#EEF6FF'}" stroke="${c.op ? '#E5487A' : '#2F7BC0'}" stroke-width="2.5"/>${ad1T(x, y + 91, c.v, { s: c.op ? 28 : 22, c: c.op ? '#C2185B' : '#1F5F94' })}</g>`; }); }
      return s; } }; }

Object.assign(AD1_GEN, Object.fromEntries(['c2mBrk', 'c2mSit', 'c2mBoat', 'c2mGrp', 'c2mShop'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1021 ทำในวงเล็บก่อน */
  c2mBrk(_i, _b, _m, r) { const lv = r.lv || 0; let t, br;
    if (lv === 0) { for (;;) { const a = rnd(6, 20) * 10, b = rnd(2, 6) * 10 + rnd(0, 9), c = rnd(1, 5) * 10 + rnd(0, 9); t = pick([[a, '−', b, '+', c], [a, '−', b, '−', c]]); br = 'R'; const v = bmzVal(t, br); if (v > 0 && t[0] - t[2] > 0) break; } }
    else if (lv === 1) { const k = rnd(2, 9); if (rnd(0, 1)) { t = [k, '×', rnd(2, 6), '+', rnd(1, 4)]; br = 'R'; } else { t = [rnd(1, 4) * k, '+', rnd(2, 5) * k, '÷', k]; br = 'L'; } }
    else { for (;;) { const a = rnd(3, 9), b = rnd(2, 9), c = rnd(2, 9); t = pick([[a * 10, '−', b * 2, '+', c], [a, '×', b, '+', c], [a * 10, '−', b * 3, '−', c]]); if (bmzVal(t, 'L') !== bmzVal(t, 'R') && bmzVal(t, 'L') >= 0 && bmzVal(t, 'R') >= 0 && bmzVal(t, 'R') <= 999 && bmzVal(t, 'L') <= 999) break; } br = pick(['L', 'R']); }
    const val = bmzVal(t, br), l2r = bmzVal(t, br === 'L' ? 'R' : 'L'), inner = br === 'L' ? BMZ_OP[t[1]](t[0], t[2]) : BMZ_OP[t[3]](t[2], t[4]), other = br === 'L' ? 'R' : 'L', oVal = bmzVal(t, other), first = br === 'L' ? 'o1' : 'o3';
    return { ready: false, init(st) { },
      ask: st => lv < 2 ? (!st.ready ? 'แตะเครื่องหมายที่ต้องคำนวณ<b>ก่อน</b>' : st.done ? `${bmzTxt(t, br)} = ${val}` : 'ผลลัพธ์เท่ากับเท่าใด') : !st.ready ? `วางวงเล็บแบบไหน ได้ผลลัพธ์ <b>${val}</b> (แตะ)` : st.done ? `${bmzTxt(t, br)} = ${val}` : 'ถ้าวางวงเล็บอีกแบบ ได้ผลลัพธ์เท่าใด',
      hint: st => lv < 2 ? (!st.ready ? 'ในวงเล็บก่อนเสมอ' : `ในวงเล็บได้ ${inner} แล้วคำนวณต่อ`) : !st.ready ? 'ลองคิดทั้งสองแบบ แบบไหนได้ตามเป้า' : `${bmzTxt(t, other)} → ทำในวงเล็บก่อน`,
      draw(st) { let s = bhSand() + p1Move('p1-sway', p1Art('crab', 70, 60, 70), -.3);
        if (lv < 2) { const tok = [...(br === 'L' ? ['('] : []), t[0], t[1], ...(br === 'R' ? ['('] : []), t[2], ...(br === 'L' ? [')'] : []), t[3], t[4], ...(br === 'R' ? [')'] : [])], W = 76, x0 = 300 - (tok.length - 1) * W / 2; let oi = 0;
          tok.forEach((v, i) => { const x = x0 + i * W, isOp = typeof v === 'string' && v.length === 1 && '+−×÷'.includes(v); if (isOp) oi++; const id = isOp ? (oi === 1 ? 'o1' : 'o3') : '', done = st.ready && id === first;
            s += isOp ? `<g data-t="${id}" class="ad1-tap"><circle cx="${x}" cy="150" r="28" fill="${done ? '#FFE08A' : '#FFF0F5'}" stroke="${done ? '#E5A92E' : '#E5487A'}" stroke-width="3"/>${ad1T(x, 162, v, { s: 32, c: '#C2185B' })}</g>` : ad1T(x, 164, v, { s: v === '(' || v === ')' ? 44 : 32, c: v === '(' || v === ')' ? '#7C5CE0' : '#2B2550' }); });
          if (st.ready) { const lo = br === 'L' ? x0 : x0 + 3 * W, hi = br === 'L' ? x0 + 4 * W : x0 + 7 * W; s += `<path d="M${lo} 196 Q${(lo + hi) / 2} 232 ${hi} 196" fill="none" stroke="#1E9C70" stroke-width="3"/>` + qzTag((lo + hi) / 2, 254, `${inner}`, { s: 22, ...QZ_GRN, w: 90 }); }
          return s; }
        ['L', 'R'].forEach((b, j) => { const on = st.ready && b === br; s += `<g data-t="b${b}" class="ad1-tap"><rect x="${40 + j * 280}" y="110" width="240" height="96" rx="16" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#C9C3E3'}" stroke-width="${on ? 4 : 2.5}"/>${ad1T(160 + j * 280, 168, bmzTxt(t, b), { s: 24, c: '#2B2550' })}</g>`
          + (st.ready && (on || st.done) ? ad1T(160 + j * 280, 240, `= ${bmzVal(t, b)}`, { s: 22, th: 1, c: on ? '#1E7A55' : '#8C84A8' }) : ''); });
        return s + bhSign(400, 54, 180, `เป้า: ${val}`, { s: 20, th: 1, f: '#fff', st: '#E5487A', c: '#C2185B' }); },
      tap(id, st) { if (st.ready) return; if (lv < 2) { if (id !== first) return { bad: 'ต้องคำนวณในวงเล็บก่อน' }; st.ready = true; sfx.pop && sfx.pop(5); return; }
        if (id !== 'b' + br) return { bad: `${bmzTxt(t, other)} = ${oVal} ไม่ใช่ ${val}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => lv < 2 ? first : 'b' + br, solve(st) { st.ready = true; },
      steps: [lv < 2 ? bmzNum(val, [l2r, inner, val + 10]) : bmzNum(oVal, [val, oVal + 10, oVal - 1])], dots: () => [],
      doneMsg: () => lv < 2 ? `ถูกต้อง! ${bmzTxt(t, br)} = ${val}` : `ถูกต้อง! ${bmzTxt(t, br)} = ${val} · ${bmzTxt(t, other)} = ${oVal}` }; },

  /* 1022 สถานการณ์ + − สองขั้น */
  c2mSit(_i, _b, _m, r) { const lv = r.lv || 0, n = bmzName(); let a, b, c;
    for (;;) { a = rnd(6, 15) * 10 + rnd(0, 9); b = rnd(1, 5) * 10 + rnd(0, 9); c = rnd(1, 5) * 10 + rnd(0, 9); if (a - b - c > 5 && b !== c) break; }
    const TP = [{ t: [a, '+', b, '−', c], br: 'L', L: [`${n}มีเปลือกหอย ${a} ชิ้น เก็บเพิ่มอีก ${b} ชิ้น`, `แล้วแบ่งให้น้อง ${c} ชิ้น`], q: 'เหลือเปลือกหอยกี่ชิ้น', u: 'ชิ้น' },
      { t: [a, '−', b, '+', c], br: 'L', L: [`ร้านมีห่วงยาง ${a} อัน ขายไป ${b} อัน`, `แล้วซื้อมาเพิ่มอีก ${c} อัน`], q: 'ร้านมีห่วงยางกี่อัน', u: 'อัน' },
      { t: [a, '−', b, '+', c], br: 'R', L: [`${n}มีเงิน ${a} บาท ซื้อหมวก ${b} บาท`, `และซื้อแว่นกันแดด ${c} บาท`], q: 'เหลือเงินกี่บาท', u: 'บาท' }];
    const P = lv === 1 ? pick(TP.slice(0, 2)) : lv === 2 ? TP[2] : TP[0], B = bmzBuilder(P.t, P.br, ['+', '−'], b + c), val = bmzVal(P.t, P.br);
    const C3 = lv === 0 ? shuffle([0, 1, 2]) : [], ok = C3.indexOf(0);
    return { ready: false, init(st) { st.fill = []; st.used = []; },
      ask: st => lv === 0 ? (!st.ready ? `ประโยค ${bmzTxt(TP[0].t, 'L')} ตรงกับเรื่องไหน (แตะ)` : st.done ? `${bmzTxt(TP[0].t, 'L')} = ${val}` : `${TP[0].q}`) : !st.ready ? 'แตะตัวเลขและเครื่องหมายลงช่องให้ตรงกับเรื่อง' : st.done ? `${bmzTxt(P.t, P.br)} = ${val} ${P.u}` : P.q,
      hint: st => !st.ready ? (lv === 0 ? 'เรื่องที่เกิดก่อน (ในวงเล็บ) คือ ได้เพิ่ม แล้วจึงให้ไป' : lv === 2 ? 'ซื้อสองอย่าง รวมราคาก่อน (ในวงเล็บ) แล้วเอาไปลบจากเงินที่มี' : 'เรื่องที่เกิดก่อนอยู่ในวงเล็บ · ได้เพิ่ม = บวก · ให้ไป/ขายไป = ลบ') : 'คำนวณในวงเล็บก่อน',
      draw(st) { let s = `<rect width="600" height="340" fill="#F6E3B4"/>`;
        if (lv === 0) { s += `<rect x="150" y="10" width="300" height="56" rx="14" fill="#fff" stroke="#7C5CE0" stroke-width="3"/>` + ad1T(300, 48, bmzTxt(TP[0].t, 'L'), { s: 26, c: '#2B2550' });
          C3.forEach((k, j) => { const y = 78 + j * 86, on = st.ready && k === 0; s += `<g data-t="c${j}" class="ad1-tap"><rect x="16" y="${y}" width="568" height="76" rx="14" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}"/>${ad1T(300, y + 32, TP[k].L[0], { s: 17, th: 1 })}${ad1T(300, y + 60, TP[k].L[1], { s: 17, th: 1 })}</g>`; }); return s; }
        return s + bmzStory([...P.L, `? ${P.q}`]) + B.draw(st, 170); },
      tap(id, st) { if (st.ready) return; if (lv === 0) { const j = +id.slice(1); if (j !== ok) return { bad: `เรื่องนี้เขียนเป็น ${bmzTxt(TP[C3[j]].t, TP[C3[j]].br)}` }; st.ready = true; sfx.pop && sfx.pop(5); return; } return B.tap(id, st); },
      key: st => lv === 0 ? 'c' + ok : B.key(st), solve(st) { st.fill = P.t.slice(); st.ready = true; },
      steps: [bmzNum(lv === 0 ? bmzVal(TP[0].t, 'L') : val, [lv === 0 ? a + b + c : P.br === 'R' ? a - b + c : bmzVal(P.t, 'R'), (lv === 0 ? bmzVal(TP[0].t, 'L') : val) + 10])], dots: () => [],
      doneMsg: () => lv === 0 ? `ถูกต้อง! ${bmzTxt(TP[0].t, 'L')} = ${bmzVal(TP[0].t, 'L')}` : `ถูกต้อง! ${bmzTxt(P.t, P.br)} = ${val} ${P.u}` }; },

  /* 1023 เรือข้ามฟาก */
  c2mBoat(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, c, e1, e2;
    if (lv === 1) { a = rnd(5, 9) * 10 + rnd(0, 9); b = rnd(2, 4) * 10 + rnd(0, 9); c = rnd(1, 3) * 10 + rnd(0, 9); e1 = '−'; e2 = '+'; } else { a = rnd(2, 5) * 10 + rnd(0, 9); b = rnd(1, 3) * 10 + rnd(0, 9); c = rnd(1, 3) * 10 + rnd(0, 9); e1 = '+'; e2 = '−'; if (a + b - c < 5) c = rnd(5, 9); }
    const s1 = BMZ_OP[e1](a, b), F = BMZ_OP[e2](s1, c), X = [90, 300, 510], inv = o => o === '+' ? '−' : '+', CH = [[shuffle([`${inv(e2)} ${c}`, `${e2} ${c}`]), `${inv(e2)} ${c}`], [shuffle([`${inv(e1)} ${b}`, `${e1} ${b}`]), `${inv(e1)} ${b}`]];
    const lab = (o, v) => `${o === '+' ? 'ขึ้น' : 'ลง'} ${v} คน`;
    return { ready: false, init(st) { st.at = lv === 2 ? 2 : 0; },
      ask: st => lv < 2 ? (!st.ready ? `เรือออกจากท่าแรกมีผู้โดยสาร ${a} คน — แตะ “แล่นเรือ” ไปทีละท่า` : st.done ? `ถึงท่าสุดท้ายมี ${F} คน` : st.step === 0 ? 'ออกจากท่าที่ 2 มีผู้โดยสารกี่คน' : 'ถึงท่าสุดท้ายมีผู้โดยสารกี่คน')
        : !st.ready ? `ถึงท่าสุดท้ายมี ${F} คน — ย้อนกลับทีละท่า แตะสิ่งที่ต้องทำ` : st.done ? `ตอนแรกมี ${a} คน` : st.step === 0 ? 'ก่อนถึงท่าสุดท้าย (ออกจากท่าที่ 2) มีกี่คน' : 'ตอนออกจากท่าแรกมีผู้โดยสารกี่คน',
      hint: st => lv < 2 ? (st.step === 0 ? `${a} ${e1} ${b}` : `${s1} ${e2} ${c}`) : !st.ready ? 'ย้อนกลับ: คนลง → บวกคืน · คนขึ้น → ลบออก' : st.step === 0 ? `${F} ${inv(e2)} ${c}` : `${s1} ${inv(e1)} ${b}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#9AD8F5"/><path d="M0 70 Q150 60 300 72 T600 70 V0 H0Z" fill="#E3F4FF"/>`;
        X.forEach((x, i) => { s += `<rect x="${x - 50}" y="210" width="100" height="22" rx="4" fill="#C98A4B" stroke="#8A5A2E" stroke-width="2"/><path d="M${x - 40} 232 V262 M${x + 40} 232 V262" stroke="#8A5A2E" stroke-width="5"/>` + ad1T(x, 290, ['ท่าแรก', 'ท่าที่ 2', 'ท่าสุดท้าย'][i], { s: 16, th: 1, c: '#1F4E79' });
          if (i > 0) s += bhSign(x, 252 - 160, 120, lab(i === 1 ? e1 : e2, i === 1 ? b : c), { s: 16, th: 1, f: '#fff', st: (i === 1 ? e1 : e2) === '+' ? '#1E9C70' : '#E5487A', c: (i === 1 ? e1 : e2) === '+' ? '#1E7A55' : '#C2185B' }); });
        const bx = X[st.at]; s += `<g class="tx-pop"><path d="M${bx - 60} 176 H${bx + 60} L${bx + 44} 206 H${bx - 44} Z" fill="#fff" stroke="#2B2550" stroke-width="3"/><rect x="${bx - 30}" y="150" width="60" height="26" rx="6" fill="#FFB534" stroke="#2B2550" stroke-width="2.5"/></g>`
          + qzTag(bx, 132, (lv < 2 ? st.at === 0 : st.at === 2) ? `${lv < 2 ? a : F} คน` : st.done ? `${lv < 2 ? F : a} คน` : '? คน', { s: 16, ...QZ_BLU, w: 80 });
        if (lv < 2 && !st.ready) s += `<g data-t="go" class="ad1-tap"><rect x="420" y="298" width="170" height="38" rx="12" fill="#2F7BC0"/>${ad1T(505, 324, 'แล่นเรือ →', { s: 17, c: '#fff', th: 1 })}</g>`;
        if (lv === 2 && !st.ready) { const k = 2 - st.at; CH[k][0].forEach((t, j) => { s += `<g data-t="r${j}" class="ad1-tap"><rect x="${170 + j * 140}" y="300" width="120" height="36" rx="12" fill="${t[0] === '+' ? '#1E9C70' : '#E5487A'}"/>${ad1T(230 + j * 140, 325, t + ' คน', { s: 17, c: '#fff', th: 1 })}</g>`; }); s += ad1T(90, 326, 'ย้อนกลับ ←', { s: 16, th: 1, c: '#1F4E79' }); }
        return s; },
      tap(id, st) { if (st.ready) return; if (lv < 2) { if (id !== 'go') return; st.at++; sfx.pop && sfx.pop(st.at + 3); if (st.at === 2) st.ready = true; return; }
        const k = 2 - st.at, pickd = CH[k][0][+id.slice(1)]; if (pickd !== CH[k][1]) return { bad: `ตอนไปมีคน${(k ? e1 : e2) === '+' ? 'ขึ้น' : 'ลง'} — ย้อนกลับต้องทำตรงข้าม` }; st.at--; sfx.pop && sfx.pop(5); if (st.at === 0) st.ready = true; },
      key: st => lv < 2 ? 'go' : 'r' + CH[2 - st.at][0].indexOf(CH[2 - st.at][1]), solve(st) { st.at = lv < 2 ? 2 : 0; st.ready = true; },
      steps: lv < 2 ? [bmzNum(s1, [BMZ_OP[inv(e1)](a, b), s1 + 10]), bmzNum(F, [BMZ_OP[inv(e2)](s1, c), F + 10])] : [bmzNum(s1, [F - c > 0 ? F - c : F + 1, s1 + 10]), bmzNum(a, [s1 + b, a + 10])], dots: () => [],
      doneMsg: () => lv < 2 ? `ถูกต้อง! (${a} ${e1} ${b}) ${e2} ${c} = ${F} คน` : `ถูกต้อง! (${F} ${inv(e2)} ${c}) ${inv(e1)} ${b} = ${a} คน` }; },

  /* 1024 สถานการณ์ + − × ÷ */
  c2mGrp(_i, _b, _m, r) { const lv = r.lv || 0; let P;
    if (lv === 0) { if (rnd(0, 1)) { const g = rnd(3, 8), k = pick([6, 10, 12]), m = rnd(3, 9); P = { t: [g, '×', k, '+', m], br: 'L', L: [`มีไข่ ${g} แผง แผงละ ${k} ฟอง`, `ซื้อมาเพิ่มอีก ${m} ฟอง`], q: 'มีไข่ทั้งหมดกี่ฟอง', u: 'ฟอง', art: 'egg', x: g + k + m }; }
      else { const g = rnd(2, 6), p = rnd(2, 9) * 5, B = g * p + rnd(1, 9) * 10; P = { t: [B, '−', g, '×', p], br: 'R', L: [`มีเงิน ${B} บาท ซื้อน้ำมะพร้าว ${g} ลูก`, `ราคาลูกละ ${p} บาท`], q: 'เหลือเงินกี่บาท', u: 'บาท', art: 'coconut', x: B + g }; } }
    else if (lv === 1) { const k = rnd(3, 9), q = rnd(5, 10), N = k * q, m = rnd(2, q - 2); P = { t: [N, '÷', k, '−', m], br: 'L', L: [`มีส้ม ${N} ลูก ใส่ถุง ถุงละ ${k} ลูก`, `ขายไป ${m} ถุง`], q: 'เหลือส้มกี่ถุง', u: 'ถุง', art: 'orange', x: N - m }; }
    else { const k = rnd(3, 6), q = rnd(3, 8), N = k * q, p = rnd(3, 9) * 10; P = { t: [N, '÷', k, '×', p], br: 'L', L: [`มีมะพร้าว ${N} ลูก แบ่งใส่ตะกร้า ตะกร้าละ ${k} ลูก`, `ขายตะกร้าละ ${p} บาท`], q: 'ขายได้เงินกี่บาท', u: 'บาท', art: 'coconut', x: N * p > 999 ? p + k : q + p }; }
    const B = bmzBuilder(P.t, P.br, ['+', '−', '×', '÷'], P.x), val = bmzVal(P.t, P.br), alt = P.br === 'L' ? bmzVal(P.t, 'R') : bmzVal(P.t, 'L');
    return { ready: false, init(st) { st.fill = []; st.used = []; },
      ask: st => !st.ready ? 'แตะตัวเลขและเครื่องหมายลงช่องให้ตรงกับเรื่อง' : st.done ? `${bmzTxt(P.t, P.br)} = ${val} ${P.u}` : P.q,
      hint: st => !st.ready ? (lv === 0 ? 'หลายกลุ่ม กลุ่มละเท่า ๆ กัน → คูณ' : 'ใส่ถุงละเท่า ๆ กัน → หาร หาจำนวนถุงก่อน') : 'คำนวณในวงเล็บก่อน',
      draw(st) { let s = `<rect width="600" height="340" fill="#F6E3B4"/>` + bmzStory([...P.L, `? ${P.q}`]);
        return s + B.draw(st, 170); },
      tap: (id, st) => st.ready ? undefined : B.tap(id, st), key: st => B.key(st), solve(st) { st.fill = P.t.slice(); st.ready = true; },
      steps: [bmzNum(val, [Number.isInteger(alt) && alt >= 0 && alt <= 999 ? alt : val + 1, val + 10, val - 10])], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${bmzTxt(P.t, P.br)} = ${val} ${P.u}` }; },

  /* 1025 ร้านค้าชายหาด */
  c2mShop(_i, _b, _m, r) { const lv = r.lv || 0, n = bmzName(); let g, p, Bm, N, m, k, sz, P, t, q, nn, A, Bc;
    if (lv === 0) { g = rnd(3, 5); p = rnd(2, 8) * 5; Bm = (Math.floor(g * p / 50) + 1) * 50; }
    else if (lv === 1) { k = rnd(3, 5); const each = rnd(4, 8); m = rnd(3, 9); N = k * each - m; }
    else { sz = rnd(2, 4); t = rnd(2, 3); nn = sz * t; q = rnd(4, 9); P = sz * q + pick([-3, -2, -1, 1, 2, 3]) ; A = t * P; Bc = nn * q; }
    const item = pick([['icecream', 'ไอศกรีม', 'แท่ง'], ['coconut', 'มะพร้าว', 'ลูก'], ['donut', 'โดนัท', 'ชิ้น']]), cheap = lv === 2 ? (A < Bc ? 'ร้าน ก' : 'ร้าน ข') : '';
    const tot = lv === 1 ? N + m : 0;
    return { ready: false, init(st) { st.k = 0; st.c = 0; },
      ask: st => lv === 0 ? (!st.ready ? `${n}มีเงิน ${Bm} บาท ซื้อ${item[1]}ราคา${item[2]}ละ ${p} บาท จำนวน ${g} ${item[2]} — แตะหยิบใส่ตะกร้า (${st.k}/${g})` : st.done ? `เหลือเงิน ${Bm - g * p} บาท` : st.step === 0 ? `ต้องจ่ายเงินกี่บาท` : `${n}เหลือเงินกี่บาท`)
        : lv === 1 ? (!st.ready ? `มีขนม ${N} ชิ้น ซื้อเพิ่มอีก ${m} ชิ้น แบ่งให้เด็ก ${k} คนเท่า ๆ กัน — แตะ “แจก” ทีละรอบ` : st.done ? `ได้คนละ ${tot / k} ชิ้น` : st.step === 0 ? 'มีขนมทั้งหมดกี่ชิ้น' : 'เด็กได้คนละกี่ชิ้น')
        : !st.ready ? `ต้องการ${item[1]} ${nn} ${item[2]} — ร้าน ก ขายแพ็กละ ${sz} ${item[2]} ราคา ${P} บาท · แตะหยิบแพ็กให้ได้ ${nn} ${item[2]}` : st.done ? `${cheap}ถูกกว่า` : st.step === 0 ? `ซื้อร้าน ก (${t} แพ็ก) จ่ายกี่บาท` : st.step === 1 ? `ซื้อร้าน ข (${item[2]}ละ ${q} บาท) จ่ายกี่บาท` : 'ร้านไหนถูกกว่า',
      hint: st => lv === 0 ? (st.step === 0 ? `${g} × ${p}` : `${Bm} − (${g} × ${p})`) : lv === 1 ? (st.step === 0 ? `${N} + ${m}` : `${tot} ÷ ${k}`) : st.step === 0 ? `${t} × ${P}` : st.step === 1 ? `${nn} × ${q}` : 'จ่ายน้อยกว่า = ถูกกว่า',
      draw(st) { let s = bhSand();
        if (lv === 0) { s += `<rect x="20" y="40" width="250" height="150" rx="14" fill="#FFF0F5" stroke="#E5487A" stroke-width="3"/>` + ad1T(145, 70, `${item[1]} ${item[2]}ละ ${p} บาท`, { s: 16, th: 1, c: '#C2185B' });
          for (let i = 0; i < 8; i++) if (i >= st.k) s += p1Art(item[0], 52 + (i % 4) * 62, 112 + Math.floor(i / 4) * 50, 44);
          s += `<path d="M340 150 H560 L540 270 H360 Z" fill="#E8C48F" stroke="#8A5A2E" stroke-width="3"/>` + ad1T(450, 296, 'ตะกร้า', { s: 15, th: 1, c: '#6B3E12' });
          for (let i = 0; i < st.k; i++) s += `<g class="tx-pop">${p1Art(item[0], 380 + (i % 4) * 46, 186 + Math.floor(i / 4) * 44, 40)}</g>`;
          if (!st.ready) s += `<g data-t="go" class="ad1-tap"><rect x="40" y="220" width="210" height="56" rx="14" fill="#2F7BC0"/>${ad1T(145, 256, 'หยิบใส่ตะกร้า', { s: 18, c: '#fff', th: 1 })}</g>`;
          s += qzTag(450, 110, `มีเงิน ${Bm} บาท`, { s: 17, ...QZ_BLU, w: 160 }); return s; }
        if (lv === 1) { const XS = k === 5 ? [70, 185, 300, 415, 530] : k === 4 ? [90, 230, 370, 510] : [120, 300, 480];
          s += qzTag(300, 30, `ขนมทั้งหมด ${st.ready ? tot : '?'} ชิ้น · แจกไปแล้ว ${st.c * k} ชิ้น`, { s: 16, ...QZ_BLU, w: 360 });
          XS.forEach((x, i) => { s += `<ellipse cx="${x}" cy="230" rx="52" ry="20" fill="#fff" stroke="#C9C3E3" stroke-width="2.5"/>` + p1Art('kid' + ((i * 3 + 1) % 12), x, 120, 58); for (let j = 0; j < st.c; j++) s += `<g class="tx-pop">${p1Art('cookie', x - 30 + (j % 4) * 20, 222 - Math.floor(j / 4) * 16, 22)}</g>`; });
          if (!st.ready) s += `<g data-t="go" class="ad1-tap"><rect x="215" y="276" width="170" height="54" rx="14" fill="#2F7BC0"/>${ad1T(300, 311, 'แจกคนละ 1', { s: 18, c: '#fff', th: 1 })}</g>`; return s; }
        s += `<rect x="16" y="40" width="280" height="250" rx="14" fill="#FFF0F5" stroke="#E5487A" stroke-width="3"/><rect x="304" y="40" width="280" height="250" rx="14" fill="#EEF6FF" stroke="#2F7BC0" stroke-width="3"/>` + ad1T(156, 70, `ร้าน ก · แพ็กละ ${sz} ${item[2]} ${P} บาท`, { s: 15, th: 1, c: '#C2185B' }) + ad1T(444, 70, `ร้าน ข · ${item[2]}ละ ${q} บาท`, { s: 15, th: 1, c: '#1F5F94' });
        if (!st.ready) s += `<g data-t="go" class="ad1-tap"><rect x="46" y="84" width="220" height="74" rx="12" fill="#fff" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="6 4"/>${[...Array(sz).keys()].map(i => p1Art(item[0], 156 + (i - (sz - 1) / 2) * 40, 112, 34)).join('')}${ad1T(156, 150, 'แตะหยิบ 1 แพ็ก', { s: 13, th: 1, c: '#C2185B' })}</g>`;
        for (let i = 0; i < st.k; i++) s += `<g class="tx-pop"><rect x="${30 + i * 86}" y="176" width="80" height="62" rx="10" fill="#FFE08A" stroke="#E5A92E" stroke-width="2"/>${[...Array(sz).keys()].map(j => p1Art(item[0], 70 + i * 86 + (j - (sz - 1) / 2) * 18, 204, 22)).join('')}${ad1T(70 + i * 86, 232, `${P} บาท`, { s: 12, th: 1 })}</g>`;
        s += ad1T(156, 270, `ได้ ${st.k * sz} / ${nn} ${item[2]}`, { s: 15, th: 1, c: st.k * sz === nn ? '#1E7A55' : '#6B3E12' });
        for (let i = 0; i < nn; i++) s += p1Art(item[0], 340 + (i % 6) * 40, 120 + Math.floor(i / 6) * 50, 34);
        s += ad1T(444, 270, `${nn} ${item[2]}`, { s: 15, th: 1, c: '#1F5F94' }); return s; },
      tap(id, st) { if (st.ready || id !== 'go') return;
        if (lv === 0) { st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === g) st.ready = true; return; }
        if (lv === 1) { st.c++; sfx.pop && sfx.pop(st.c + 2); if (st.c * k === tot) st.ready = true; return; }
        st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === t) st.ready = true; },
      key: () => 'go', solve(st) { st.k = lv === 0 ? g : t; st.c = tot / (k || 1); st.ready = true; },
      steps: lv === 0 ? [bmzNum(g * p, [g + p, g * p + p]), bmzNum(Bm - g * p, [Bm - p, Bm - g * p + 10])] : lv === 1 ? [bmzNum(tot, [N - m, tot + 1]), bmzNum(tot / k, [tot / k + 1, tot / k - 1, k])]
        : [bmzNum(A, [P * nn <= 999 ? P * nn : A + P, A + 10]), bmzNum(Bc, [Bc + q, Bc - q]), { ans: cheap, opts: ['ร้าน ก', 'ร้าน ข'], wide: true }], dots: () => [],
      doneMsg: () => lv === 0 ? `ถูกต้อง! ${Bm} − (${g} × ${p}) = ${Bm - g * p} บาท` : lv === 1 ? `ถูกต้อง! (${N} + ${m}) ÷ ${k} = ${tot / k} ชิ้น` : `ถูกต้อง! ร้าน ก ${A} บาท · ร้าน ข ${Bc} บาท → ${cheap}ถูกกว่า ${Math.abs(A - Bc)} บาท` }; }
});

[[1021, 'c2mBrk', 'ในวงเล็บก่อน'], [1022, 'c2mSit', 'ประโยคตรงเรื่อง'], [1023, 'c2mBoat', 'เรือข้ามฟาก'], [1024, 'c2mGrp', 'กลุ่มละเท่ากัน'], [1025, 'c2mShop', 'ร้านค้าชายหาด']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C10.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
