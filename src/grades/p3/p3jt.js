/* =========================================================
   v391 แบบฝึกหัดเสริม (เกมเชาวน์) ป.3 บทที่ 3 เวลา (ด่าน 1201–1211) · ธีมป่าดิบชื้น · Q.addPlay · คำนำหน้า j3t · ชนิดเกม c3t*
   1201 c3tSet    นาฬิกาดอกไม้: หมุนเข็มยาวทีละ 1 / 5 นาทีให้ตรงเวลา · เลือกการ์ดเวลาที่ตรงกับนาฬิกา (หลอกเข็มสั้นใกล้เลขถัดไป) · เดินต่ออีกกี่นาทีข้ามชั่วโมง
   1202 c3tDot    ป้ายรถไฟป่า: 8.45 ตรงกับนาฬิกาเรือนไหน · 14.30 / 20.45 ต้องดูฟ้ากลางวันกลางคืน · ป้ายไหนเขียนถูก (8.05 ไม่ใช่ 8.5)
   1203–1205 c3tDur1/2/3  ลิงไต่เถาวัลย์: กระโดด +1 ชม. / +10 / +5 / +1 นาที จากเวลาเริ่มถึงเวลาเสร็จ → ระยะเวลา (ไม่ข้ามชั่วโมง · ข้ามชั่วโมง · ข้ามเที่ยง)
   1206 c3tUnit   เครื่องแลกหน่วยเวลา: แตะก้อนชั่วโมง/วัน/สัปดาห์ให้แตกเป็นนาที/ชั่วโมง/วัน
   1207 c3tRace   แข่งวิ่งในป่า: ใครใช้เวลาน้อย/มากที่สุด เมื่อหน่วยไม่เหมือนกัน (90 นาที กับ 1 ชั่วโมง 20 นาที)
   1208 c3tLog    สมุดบันทึกกิจกรรม: ตอนนี้ทำอะไร · กิจกรรมไหนนานที่สุด · ช่วงเวลานี้มีกี่กิจกรรม
   1209–1211 c3tFwd/c3tBack/c3tTwo  โจทย์เวลา: เสร็จกี่โมง · ต้องเริ่มกี่โมง (กระโดดถอยหลัง) · สองกิจกรรมรวม/ต่างกัน
   ใช้ btmClock tkTxt ของ ป.2 และตัวช่วย j3* · ไฟล์นี้อยู่หลัง p3tmd.js
   ========================================================= */
const j3tT = t => { t = ((t % 1440) + 1440) % 1440; return `${Math.floor(t / 60)}.${String(t % 60).padStart(2, '0')}`; };
const j3tW = t => tkTxt(Math.floor(((t % 1440) + 1440) % 1440 / 60), ((t % 60) + 60) % 60);
const j3tD = d => d >= 60 ? `${Math.floor(d / 60)} ชั่วโมง${d % 60 ? ` ${d % 60} นาที` : ''}` : `${d} นาที`;
const j3tOpt = (ans, cand, f) => { const o = [ans]; [...cand, ans + 10, ans - 10, ans + 60, ans - 60].forEach(v => { if (o.length < 4 && v > 0 && v < 1440 && !o.includes(v)) o.push(v); }); return { ans: f(ans), opts: o.sort((a, b) => a - b).map(f), wide: true }; };
const j3tSky = t => { const h = Math.floor(t / 60) % 24; return h >= 6 && h < 18 ? (h < 16 ? '#BFE7F7' : '#FFD9A8') : '#2B2E5C'; };
/* ลิงไต่เถาวัลย์: เส้นเวลา t0 → t1 · jumps = [[จาก, ถึง]] */
function j3tLine(t0, t1, cur, jumps, o = {}) { const lo = Math.min(t0, t1), hi = Math.max(t0, t1), a = lo - (lo % 60 ? lo % 60 : 0), b = hi + (hi % 60 ? 60 - hi % 60 : 0), X = t => 40 + (t - a) / Math.max(60, b - a) * 520;
  let s = `<path d="M30 190 H570" stroke="#5C3D25" stroke-width="7" stroke-linecap="round"/>`;
  for (let t = a; t <= b; t += 60) s += `<path d="M${X(t)} 180 V200" stroke="#5C3D25" stroke-width="3"/>` + ad1T(X(t), 226, j3tT(t), { s: 14, c: '#3E2A16' });
  s += `<circle cx="${X(t0)}" cy="190" r="10" fill="#2F7BC0"/>` + qzTag(X(t0), 250, `${o.back ? 'เสร็จ' : 'เริ่ม'} ${j3tT(t0)}`, { s: 14, ...QZ_BLU, w: 110 }) + (o.hideEnd ? '' : `<circle cx="${X(t1)}" cy="190" r="10" fill="#E5487A"/>` + qzTag(X(t1), 270, `${o.back ? 'เริ่ม' : 'เสร็จ'} ${j3tT(t1)}`, { s: 14, ...QZ_RED, w: 110 }));
  jumps.forEach(([p, q], i) => { const d = Math.abs(q - p), c = d >= 60 ? '#2F7BC0' : d >= 10 ? '#1E9C70' : d >= 5 ? '#E5A92E' : '#E5487A'; s += `<path d="M${X(p)} 184 Q${(X(p) + X(q)) / 2} ${150 - (i % 2) * 14} ${X(q)} 184" fill="none" stroke="${c}" stroke-width="3"/>`; });
  return s + `<g class="tx-pop">${p1Art('banana', X(cur), 186, 30)}</g>`; }
const J3T_CH = { 60: '+1 ชม.', 10: '+10 นาที', 5: '+5 นาที', 1: '+1 นาที' };

Object.assign(AD1_GEN, Object.fromEntries(['c3tSet', 'c3tDot', 'c3tDur1', 'c3tDur2', 'c3tDur3', 'c3tUnit', 'c3tRace', 'c3tLog', 'c3tFwd', 'c3tBack', 'c3tTwo'].map(k => [k, i => [i, 0, i % 3]])));

/* กระโดดบนเส้นเวลา ใช้ร่วม: เดินหน้าหรือถอยหลังจาก t0 ไป t1 */
function j3tJump(t0, t1, o) { const dir = t1 >= t0 ? 1 : -1, D = Math.abs(t1 - t0), CH = o.ch || [60, 10, 5, 1];
  return { init(st) { st.cur = t0; st.J = []; },
    draw: st => j3tLine(t0, t1, st.cur, st.J, { back: dir < 0, hideEnd: o.hideEnd && !st.ready }) + (!st.ready ? CH.map((c, i) => bvlBtn('j' + c, 40 + i * 118, 296, 108, 40, (dir < 0 ? '−' : '+') + J3T_CH[c].slice(1), c >= 60 ? '#2F7BC0' : c >= 10 ? '#1E9C70' : c >= 5 ? '#E5A92E' : '#E5487A', 15)).join('') + bvlBtn('u', 520, 296, 70, 40, 'ถอย', '#8C84A8', 15) : ''),
    tap(id, st) { if (st.ready) return; if (id === 'u') { const j = st.J.pop(); if (j) st.cur = j[0]; return; } const c = +id.slice(1), nx = st.cur + dir * c;
      if (dir > 0 ? nx > t1 : nx < t1) return { bad: `กระโดดอีก ${j3tD(c)} จะเลย ${j3tT(t1)} — ใช้ช่วงที่สั้นกว่า` }; st.J.push([st.cur, nx]); st.cur = nx; sfx.pop && sfx.pop(st.J.length % 8 + 2); if (st.cur === t1) st.ready = true; },
    key: st => 'j' + CH.find(c => Math.abs(t1 - st.cur) >= c), solve(st) { st.cur = t1; st.ready = true; }, D }; }

/* ระยะเวลา 3 ระดับ (ด่าน 1203 / 1204 / 1205) */
function j3tDurGame(mode, r) { const lv = r.lv || 0, M = mode * 3 + lv; let t0, d;
  const T = [() => [rnd(7, 10) * 60 + rnd(0, 3) * 5, rnd(3, 9) * 5], () => [rnd(7, 10) * 60 + rnd(0, 2) * 10, rnd(1, 3) * 60], () => [rnd(8, 15) * 60 + rnd(0, 6) * 5, rnd(1, 2) * 60 + rnd(1, 5) * 5],
    () => [rnd(7, 10) * 60 + rnd(35, 50), rnd(15, 35)], () => [rnd(7, 10) * 60 + rnd(30, 50), rnd(65, 110)], () => [rnd(7, 10) * 60 + rnd(31, 55), rnd(80, 170)],
    () => [rnd(10, 11) * 60 + rnd(20, 50), rnd(70, 150)], () => [rnd(11, 11) * 60 + rnd(10, 45), rnd(90, 200)], () => [rnd(9, 11) * 60 + rnd(5, 55), rnd(150, 300)]][M];
  [t0, d] = T(); const t1 = t0 + d, J = j3tJump(t0, t1, { ch: mode === 0 && lv < 2 ? [60, 10, 5] : [60, 10, 5, 1] }), act = pick(['ลิงหาผลไม้', 'นกเงือกสร้างรัง', 'ช้างอาบน้ำ', 'เดินป่าสำรวจ']);
  const wrongNaive = Math.abs((Math.floor(t1 / 60) - Math.floor(t0 / 60)) * 100 + (t1 % 60 - t0 % 60)), cand = [d + 40, d - 40, d + 60, d < 60 ? d + 100 : d - 60, wrongNaive].filter(v => v > 0 && v !== d);
  return { ready: false, init: J.init,
    ask: st => !st.ready ? `${act} เริ่ม ${j3tT(t0)} เสร็จ ${j3tT(t1)} — แตะกระโดดบนเถาวัลย์จากเวลาเริ่มให้ถึงเวลาเสร็จพอดี` : st.done ? `ใช้เวลา ${j3tD(d)}` : 'ใช้เวลาเท่าใด',
    hint: st => !st.ready ? (t0 % 60 ? `กระโดดไปให้ถึงชั่วโมงเต็มก่อน (${j3tT(t0 - t0 % 60 + 60)})` : 'กระโดดทีละชั่วโมงก่อน แล้วค่อยทีละนาที') : `รวมช่วงที่กระโดด: ${st.J.map(([p, q]) => j3tD(q - p)).join(' + ')}`,
    draw: st => j3Bg({ trees: false }) + bhSign(300, 60, 420, `${act}  ${j3tT(t0)} → ${j3tT(t1)}`, { s: 18, th: 1, f: '#fff', st: '#5C3D25', c: '#3E2A16' }) + J.draw(st),
    tap: J.tap, key: J.key, solve: J.solve,
    steps: [j3tOpt(d, cand, j3tD)], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3tT(t0)} ถึง ${j3tT(t1)} ใช้เวลา ${j3tD(d)}` }; }

Object.assign(AD1_GAMES, {
  /* 1201 นาฬิกาดอกไม้ */
  c3tSet(_i, _b, _m, r) { const lv = r.lv || 0, H = rnd(1, 11), M0 = lv === 0 ? 0 : 0, Mt = rnd(1, 11) * 5 + rnd(1, 4), add = rnd(12, 38);
    const t0 = H * 60 + (lv === 2 ? rnd(30, 55) : 0), tT = lv === 0 ? H * 60 + Mt : lv === 2 ? t0 + add : 0, Mr = rnd(31, 58), C3 = lv === 1 ? shuffle([[H, Mr, 1], [H + 1, Mr], [H, Math.floor(Mr / 5)]]) : [];
    return { ready: false, init(st) { st.t = lv === 0 ? H * 60 + M0 : t0; },
      ask: st => lv === 1 ? (!st.ready ? 'นาฬิกาดอกไม้บอกเวลาใด (แตะการ์ด)' : st.done ? j3tW(H * 60 + Mr) : `อีกกี่นาทีจะเป็นเวลา ${H + 1} นาฬิกา`)
        : !st.ready ? (lv === 0 ? `หมุนเข็มยาวให้เป็นเวลา ${j3tW(tT)} แล้วแตะ “ตั้งแล้ว”` : `ตอนนี้ ${j3tW(t0)} — ผ่านไปอีก ${add} นาที หมุนเข็มให้ตรง แล้วแตะ “ตั้งแล้ว”`) : st.done ? j3tW(tT) : lv === 0 ? 'เขียนเวลานี้แบบมีจุดได้อย่างไร' : 'ตอนนี้เป็นเวลาใด',
      hint: st => lv === 1 ? (!st.ready ? 'เข็มสั้นยังไม่ถึงเลขถัดไป = ยังเป็นชั่วโมงเดิม · เข็มยาวนับขีดทีละนาที' : `60 − ${Mr}`) : !st.ready ? `ต้องการเข็มยาวที่ ${tT % 60} นาที (ช่องละ 5 นาที)` : 'นาฬิกา.นาที (นาทีมี 2 หลัก)',
      draw(st) { let s = `<rect width="600" height="340" fill="#DDF3D4"/>` + jgTree(30, 330, 280) + `<path d="M0 302 Q300 282 600 302 V340 H0Z" fill="#8CC36A"/>`;
        if (lv === 1) { s += btmClock(180, 170, 128, H, Mr, { col: '#FFD6E0' }); C3.forEach((c, j) => { s += j3Card(st.ready ? '' : 'c' + j, 370, 54 + j * 82, 210, 68, st.ready && c[2], ad1T(475, 96 + j * 82, j3tW(c[0] * 60 + c[1]), { s: 17, th: 1 })); }); return s; }
        const t = st.t; s += btmClock(180, 170, 128, Math.floor(t / 60) % 12 || 12, t % 60, { col: '#FFD6E0' }) + qzTag(470, 54, lv === 0 ? j3tW(tT) : `เดิน ${add} นาที`, { s: 17, ...QZ_BLU, w: 220 });
        if (!st.ready) [['m5', '−5'], ['m1', '−1'], ['p1', '+1'], ['p5', '+5']].forEach(([id, t2], i) => { s += bvlBtn(id, 368 + (i % 2) * 110, 100 + Math.floor(i / 2) * 64, 100, 54, t2 + ' นาที', id[0] === 'p' ? '#2F7BC0' : '#8C84A8', 16); });
        if (!st.ready) s += bvlBtn('ok', 388, 236, 180, 54, 'ตั้งแล้ว', '#1E9C70', 19); return s; },
      tap(id, st) { if (st.ready) return; if (lv === 1) { const c = C3[+id.slice(1)]; if (!c[2]) return { bad: `${j3tW(c[0] * 60 + c[1])} — ดูเข็มสั้น: ยังไม่ถึงเลข ${H + 1} · เข็มยาวนับทีละนาที` }; st.ready = true; sfx.pop && sfx.pop(6); return; }
        if (id === 'ok') { if (st.t !== tT) return { bad: `ตอนนี้เป็น ${j3tW(st.t)} ยังไม่ใช่ ${lv === 0 ? j3tW(tT) : 'เวลาที่ต้องการ'}` }; st.ready = true; sfx.pop && sfx.pop(6); return; }
        st.t += (id[0] === 'p' ? 1 : -1) * +id.slice(1); sfx.pop && sfx.pop(3); },
      key: st => lv === 1 ? 'c' + C3.findIndex(c => c[2]) : st.t === tT ? 'ok' : tT - st.t >= 5 ? 'p5' : tT > st.t ? 'p1' : st.t - tT >= 5 ? 'm5' : 'm1', solve(st) { st.t = tT; st.ready = true; },
      steps: [lv === 0 ? { ans: j3tT(tT), opts: shuffle([j3tT(tT), `${H + 1}.${String(tT % 60).padStart(2, '0')}`, `${H}.${String(Math.floor((tT % 60) / 5)).padStart(2, '0')}`, `${String(tT % 60).padStart(2, '0')}.${H}`].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3)), wide: true } : lv === 1 ? bvlNum(60 - Mr, [Mr, 60 - Mr + 5, 60 - Mr - 1], 60) : j3tOpt(tT, [tT - 60, t0 + add + 10], j3tW)],
      dots: () => [], doneMsg: () => lv === 1 ? `ถูกต้อง! ${j3tW(H * 60 + Mr)} อีก ${60 - Mr} นาทีครบ ${H + 1} นาฬิกา` : `ถูกต้อง! ${j3tW(tT)} = ${j3tT(tT)}` }; },

  /* 1202 ป้ายรถไฟป่า */
  c3tDot(_i, _b, _m, r) { const lv = r.lv || 0, h = lv === 1 ? pick([13, 14, 15, 16, 19, 20, 21]) : rnd(7, 11), m = lv === 2 ? rnd(1, 9) : rnd(1, 11) * 5, t = h * 60 + m;
    const C = lv === 0 ? shuffle([[t, 1], [(h + 1) * 60 + m], [h * 60 + Math.floor(m / 5) === t ? t + 5 : h * 60 + Math.floor(m / 5)]]) : lv === 1 ? shuffle([[t, 1], [t - 720], [t + (h < 18 ? 360 : -360)]]) : [];
    const B = lv === 2 ? shuffle([[`${h}.${String(m).padStart(2, '0')}`, 1], [`${h}.${m}`], [`${h}.${m}0`]]) : [];
    return { ready: false, init() { },
      ask: st => !st.ready ? (lv === 2 ? `นาฬิกาบอก ${j3tW(t)} — ป้ายไหนเขียนถูก (แตะ)` : `ป้ายรถไฟเขียน ${j3tT(t)} — นาฬิกาเรือนไหนตรงกัน (แตะ)`) : st.done ? `${j3tT(t)} = ${j3tW(t)}` : lv === 2 ? 'เขียนแบบใช้ทวิภาค ( : ) ได้อย่างไร' : `${j3tT(t)} อ่านว่าอย่างไร`,
      hint: st => !st.ready ? (lv === 1 ? 'เลขชั่วโมงมากกว่า 12 = ตอนบ่าย/ค่ำ ดูสีท้องฟ้า' : lv === 2 ? 'นาทีต้องเขียน 2 หลักเสมอ' : 'ตัวเลขหน้าจุด = ชั่วโมง หลังจุด = นาที') : '',
      draw(st) { let s = `<rect width="600" height="340" fill="#DDF3D4"/><rect x="0" y="250" width="600" height="90" fill="#8CC36A"/><path d="M0 286 H600" stroke="#6B4A2E" stroke-width="6"/><path d="M0 300 H600" stroke="#6B4A2E" stroke-width="6"/>`;
        if (lv < 2) { s += `<rect x="220" y="10" width="160" height="54" rx="10" fill="#2B2550"/>` + ad1T(300, 48, j3tT(t), { s: 30, c: '#FFE08A' });
          C.forEach(([tt, ok], j) => { const x = 104 + j * 196, on = st.ready && ok; s += j3Card(st.ready ? '' : 'c' + j, x - 90, 76, 180, 196, on, `<rect x="${x - 82}" y="84" width="164" height="180" rx="10" fill="${j3tSky(tt)}"/>` + (j3tSky(tt) === '#2B2E5C' ? `<circle cx="${x + 60}" cy="104" r="10" fill="#FFF3B0"/>` : `<circle cx="${x + 60}" cy="104" r="12" fill="#FFD25A"/>`) + btmClock(x, 180, 66, Math.floor(tt / 60) % 12 || 12, tt % 60, { col: '#FFD6E0' })); }); return s; }
        s += btmClock(160, 160, 110, h % 12 || 12, m, { col: '#FFD6E0' }); B.forEach(([txt, ok], j) => { s += j3Card(st.ready ? '' : 'b' + j, 340, 50 + j * 76, 200, 62, st.ready && ok, ad1T(440, 92 + j * 76, txt, { s: 28, c: '#2B2550' }), { f: '#2B2550' === '' ? '' : '#FFFDF6' }); }); return s; },
      tap(id, st) { if (st.ready) return; if (lv < 2) { const c = C[+id.slice(1)]; if (!c[1]) return { bad: `นาฬิกาเรือนนี้คือ ${j3tW(((c[0] % 1440) + 1440) % 1440)}` }; } else { const b = B[+id.slice(1)]; if (!b[1]) return { bad: `${b[0]} — นาทีต้องเขียน 2 หลัก ${m} นาทีเขียน ${String(m).padStart(2, '0')}` }; } st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => lv < 2 ? 'c' + C.findIndex(c => c[1]) : 'b' + B.findIndex(b => b[1]), solve(st) { st.ready = true; },
      steps: [lv === 2 ? { ans: `${h}:${String(m).padStart(2, '0')}`, opts: shuffle([`${h}:${String(m).padStart(2, '0')}`, `${h}:${m}`, `${h}:${m}0`]), wide: true } : j3tOpt(t, [t - 60, t + 5, lv === 1 ? t - 720 : t + 60], j3tW)],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${j3tT(t)} = ${j3tW(t)}` }; },

  c3tDur1: (_i, _b, _m, r) => j3tDurGame(0, r), c3tDur2: (_i, _b, _m, r) => j3tDurGame(1, r), c3tDur3: (_i, _b, _m, r) => j3tDurGame(2, r),

  /* 1206 เครื่องแลกหน่วยเวลา */
  c3tUnit(_i, _b, _m, r) { const lv = r.lv || 0, U = lv === 0 ? ['ชั่วโมง', 'นาที', 60] : lv === 1 ? ['วัน', 'ชั่วโมง', 24] : pick([['สัปดาห์', 'วัน', 7], ['ชั่วโมง', 'นาที', 60], ['ปี', 'เดือน', 12]]), n = rnd(2, lv === 2 ? 3 : 4), extra = lv === 2 ? rnd(1, U[2] - 1) : 0, tot = n * U[2] + extra;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `แตะก้อน “1 ${U[0]}” ทีละก้อน ให้เครื่องแลกเป็น${U[1]}` : st.done ? `${n} ${U[0]}${extra ? ` ${extra} ${U[1]}` : ''} = ${tot} ${U[1]}` : `${n} ${U[0]}${extra ? ` ${extra} ${U[1]}` : ''} = กี่${U[1]}`,
      hint: st => !st.ready ? `1 ${U[0]} = ${U[2]} ${U[1]}` : `${Array(n).fill(U[2]).join(' + ')}${extra ? ` + ${extra}` : ''}`,
      draw(st) { let s = j3Bg() + `<rect x="230" y="70" width="140" height="150" rx="18" fill="#8C84A8" stroke="#4A3F75" stroke-width="3"/><circle cx="300" cy="120" r="30" fill="#FFE08A" stroke="#4A3F75" stroke-width="3"/>` + ad1T(300, 128, '⇄', { s: 28 }) + ad1T(300, 196, `1 ${U[0]} = ${U[2]} ${U[1]}`, { s: 13, th: 1, c: '#fff' });
        for (let i = 0; i < n; i++) if (i >= st.k) s += j3Card(i === st.k ? 'h' : '', 60, 70 + i * 56, 140, 46, false, ad1T(130, 100 + i * 56, `1 ${U[0]}`, { s: 17, th: 1 }), { f: '#DCEBFF', st: '#2F7BC0' });
        if (extra) s += j3Card('', 60, 70 + n * 56, 140, 46, false, ad1T(130, 100 + n * 56, `${extra} ${U[1]}`, { s: 16, th: 1 }), { f: '#FFF6E0', st: '#E5A92E' });
        for (let i = 0; i < st.k; i++) s += `<g class="tx-pop">${j3Card('', 400, 70 + i * 56, 160, 46, false, ad1T(480, 100 + i * 56, `${U[2]} ${U[1]}`, { s: 17, th: 1 }), { f: '#D8EFC4', st: '#1E9C70' })}</g>`;
        return s; },
      tap(id, st) { if (st.ready || id !== 'h') return; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === n) st.ready = true; },
      key: () => 'h', solve(st) { st.k = n; st.ready = true; },
      steps: [bvlNum(tot, [n * 10 + extra, tot + U[2], n + extra + U[2]], 1000)], dots: () => [], doneMsg: () => `ถูกต้อง! ${n} ${U[0]}${extra ? ` ${extra} ${U[1]}` : ''} = ${tot} ${U[1]}` }; },

  /* 1207 แข่งวิ่งในป่า */
  c3tRace(_i, _b, _m, r) { const lv = r.lv || 0, A = shuffle(['rabbit', 'turtle', 'frog']), NM = { rabbit: 'กระต่าย', turtle: 'เต่า', frog: 'กบ' };
    let D; for (;;) { D = [rnd(62, 110), rnd(62, 110), rnd(62, 110)]; if (new Set(D).size === 3 && Math.max(...D) - Math.min(...D) >= 6) break; }
    const F = D.map((d, i) => i === 0 ? `${d} นาที` : j3tD(d)), want = lv === 1 ? 'max' : 'min', tgt = D.indexOf(want === 'max' ? Math.max(...D) : Math.min(...D)), ord = [0, 1, 2].sort((a, b) => D[a] - D[b]);
    return { ready: false, init(st) { st.on = []; },
      ask: st => lv < 2 ? (!st.ready ? `ใครใช้เวลา${want === 'max' ? 'มากที่สุด (ช้าที่สุด)' : 'น้อยที่สุด (เร็วที่สุด)'} (แตะ)` : st.done ? `${NM[A[tgt]]} ${D[tgt]} นาที` : `${F[1]} เท่ากับกี่นาที`) : st.win ? 'ถูกต้อง!' : `แตะเรียงจากใช้เวลาน้อยไปมาก (${st.on.length}/3)`,
      hint: () => '1 ชั่วโมง = 60 นาที → เปลี่ยนเป็นนาทีทั้งหมดก่อนเทียบ',
      draw(st) { let s = j3Bg(); A.forEach((a, i) => { const x = 110 + i * 190, rk = st.on.indexOf(i), on = lv < 2 ? st.ready && i === tgt : rk >= 0 || st.win;
          s += j3Card(st.ready || st.win ? '' : 'c' + i, x - 85, 66, 170, 210, on, p1Art(a, x, 180, 92) + ad1T(x, 232, F[i], { s: 16, th: 1, c: '#1F5F94' }) + (st.done || st.win ? ad1T(x, 258, `= ${D[i]} นาที`, { s: 14, th: 1, c: '#1E7A55' }) : '')) + (lv === 2 && on ? qzTag(x, 66, rk >= 0 ? rk + 1 : ord.indexOf(i) + 1, { s: 15, ...QZ_GRN, w: 34 }) : ''); });
        return s + `<path d="M40 296 H560" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>`; },
      tap(id, st) { const i = +id.slice(1); if (lv < 2) { if (st.ready) return; if (i !== tgt) return { bad: `${F[i]} = ${D[i]} นาที — ลองเทียบกับตัวอื่นอีกครั้ง` }; st.ready = true; sfx.pop && sfx.pop(6); return; }
        if (st.win || st.on.includes(i)) return; if (i !== ord[st.on.length]) return { bad: `${F[i]} = ${D[i]} นาที ยังไม่ใช่ลำดับนี้` }; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === 3) st.win = true; },
      key: st => 'c' + (lv < 2 ? tgt : ord[st.on.length]), solve(st) { st.on = ord.slice(); lv < 2 ? st.ready = true : st.win = true; },
      steps: lv < 2 ? [bvlNum(D[1], [D[1] - 60 + 100, D[1] - 60, D[1] + 10], 1000)] : [], dots: () => [], doneMs: 1800, revealMsg: () => ord.map(i => NM[A[i]]).join(' '), doneMsg: () => lv < 2 ? `ถูกต้อง! ${NM[A[tgt]]} ${D[tgt]} นาที` : `ถูกต้อง! ${ord.map(i => `${NM[A[i]]} ${D[i]} นาที`).join(' < ')}` }; },

  /* 1208 สมุดบันทึกกิจกรรม */
  c3tLog(_i, _b, _m, r) { const lv = r.lv || 0, ACT = shuffle(['ตื่นนอน อาบน้ำ', 'เดินดูนก', 'ว่ายน้ำในลำธาร', 'กินข้าวกลางวัน', 'เก็บขยะในป่า', 'วาดรูปต้นไม้', 'ฟังนิทาน']).slice(0, 5);
    let R; for (;;) { let t = rnd(7, 8) * 60 + pick([0, 15, 30]); R = ACT.map(a => { const d = pick([30, 45, 50, 60, 75, 90, 40]), g = pick([0, 0, 15, 10]), row = [a, t, t + d]; t += d + g; return row; }); const D2 = R.map(x => x[2] - x[1]); if (D2.filter(v => v === Math.max(...D2)).length === 1) break; }
    const q = lv === 0 ? rnd(R[1][1] + 5, R[3][2] - 5) : 0, now = lv === 0 ? R.findIndex(x => q >= x[1] && q < x[2]) : -1, nowOk = now >= 0;
    const Dd = R.map(x => x[2] - x[1]), longI = Dd.indexOf(Math.max(...Dd)), uniq = Dd.filter(v => v === Dd[longI]).length === 1;
    const lo = R[1][1] - R[1][1] % 60, hi = lo + 180, IN = R.map((x, i) => x[1] >= lo && x[2] <= hi ? i : -1).filter(i => i >= 0);
    const tgtOne = lv === 0 ? (nowOk ? now : 1) : longI, qq = lv === 0 && !nowOk ? R[1][1] + 5 : q;
    return { ready: false, init(st) { st.on = []; },
      ask: st => lv === 0 ? (!st.ready ? `เวลา ${j3tT(qq)} กำลังทำกิจกรรมใด (แตะแถว)` : st.done ? `${R[tgtOne][0]}` : `${R[tgtOne][0]} ใช้เวลาเท่าใด`) : lv === 1 ? (!st.ready ? `กิจกรรมใดใช้เวลานานที่สุด${uniq ? '' : ' (มีมากกว่า 1 แตะอันแรก)'} (แตะแถว)` : st.done ? `${R[longI][0]} ${j3tD(Dd[longI])}` : 'กิจกรรมนั้นใช้เวลาเท่าใด')
        : st.win ? 'ถูกต้อง!' : `แตะทุกกิจกรรมที่ทำ<b>ทั้งหมด</b>อยู่ระหว่าง ${j3tT(lo)} ถึง ${j3tT(hi)} (${st.on.length}/${IN.length})`,
      hint: () => 'ดูเวลาเริ่มและเวลาเสร็จของแต่ละแถว',
      draw(st) { let s = `<rect width="600" height="340" fill="#F2E6C9"/><rect x="20" y="12" width="560" height="316" rx="14" fill="#FFFDF6" stroke="#C98A4B" stroke-width="3"/>` + ad1T(170, 44, 'กิจกรรม', { s: 16, th: 1, c: '#6B3E12' }) + ad1T(380, 44, 'เริ่ม', { s: 16, th: 1, c: '#6B3E12' }) + ad1T(490, 44, 'เสร็จ', { s: 16, th: 1, c: '#6B3E12' });
        R.forEach(([a, p, q2], i) => { const y = 60 + i * 52, on = lv < 2 ? st.ready && i === tgtOne : st.on.includes(i) || st.win && IN.includes(i);
          s += `<g data-t="r${i}" class="ad1-tap"><rect x="34" y="${y}" width="532" height="46" rx="10" fill="${on ? '#FFE08A' : i % 2 ? '#FBF6EA' : '#fff'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 3 : 1.5}"/>${ad1T(170, y + 30, a, { s: 16, th: 1 })}${ad1T(380, y + 30, j3tT(p), { s: 18 })}${ad1T(490, y + 30, j3tT(q2), { s: 18 })}</g>`; });
        return s; },
      tap(id, st) { const i = +id.slice(1); if (lv < 2) { if (st.ready) return; if (i !== tgtOne && !(lv === 1 && Dd[i] === Dd[longI] && false)) return { bad: lv === 0 ? `${R[i][0]} ทำตั้งแต่ ${j3tT(R[i][1])} ถึง ${j3tT(R[i][2])}` : `${R[i][0]} ใช้เวลา ${j3tD(Dd[i])}` }; st.ready = true; sfx.pop && sfx.pop(5); return; }
        if (st.win || st.on.includes(i)) return; if (!IN.includes(i)) return { bad: `${R[i][0]} ${j3tT(R[i][1])}–${j3tT(R[i][2])} ไม่อยู่ในช่วงทั้งหมด` }; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === IN.length) st.win = true; },
      key: st => 'r' + (lv < 2 ? tgtOne : IN.find(i => !st.on.includes(i))), solve(st) { st.on = IN.slice(); lv < 2 ? st.ready = true : st.win = true; },
      steps: lv < 2 ? [j3tOpt(Dd[tgtOne], [Dd[tgtOne] + 15, Dd[tgtOne] - 15], j3tD)] : [], dots: () => [], doneMs: 1800, revealMsg: () => IN.map(i => R[i][0]).join(' '), doneMsg: () => lv < 2 ? `ถูกต้อง! ${R[tgtOne][0]} ${j3tT(R[tgtOne][1])}–${j3tT(R[tgtOne][2])} ใช้เวลา ${j3tD(Dd[tgtOne])}` : `ถูกต้อง! มี ${IN.length} กิจกรรม` }; },

  /* 1209 เสร็จกี่โมง */
  c3tFwd(_i, _b, _m, r) { const lv = r.lv || 0, t0 = rnd(7, 15) * 60 + rnd(0, 11) * 5, d = lv === 0 ? rnd(2, 5) * 10 : lv === 1 ? rnd(65, 100) : rnd(100, 170), t1 = t0 + d, J = j3tJump(t0, t1, { hideEnd: true }), act = pick(['รถไฟป่าออกจากสถานี', 'ต้มข้าวหลาม', 'เดินป่าสำรวจน้ำตก']);
    return { ready: false, init: J.init, ask: st => !st.ready ? `${act} ${j3tT(t0)} ใช้เวลา ${j3tD(d)} — กระโดดบนเถาวัลย์ให้ครบ ${j3tD(d)}` : st.done ? `เสร็จ ${j3tT(t1)}` : 'เสร็จ/ถึงเวลาใด',
      hint: st => !st.ready ? `กระโดดไปแล้ว ${j3tD(st.cur - t0) || '0 นาที'} จาก ${j3tD(d)}` : `${j3tT(t0)} + ${j3tD(d)}`,
      draw: st => j3Bg({ trees: false }) + bhSign(300, 60, 480, `${act} ${j3tT(t0)} · ใช้เวลา ${j3tD(d)}`, { s: 16, th: 1, f: '#fff', st: '#5C3D25', c: '#3E2A16' }) + J.draw(st) + qzTag(470, 110, `กระโดดแล้ว ${j3tD(st.cur - t0) || '0 นาที'}`, { s: 14, ...QZ_GRN, w: 180 }),
      tap: (id, st) => { if (st.ready) return; if (id === 'u') return J.tap(id, st); const c = +id.slice(1); if (st.cur + c > t1) return { bad: `กระโดดอีก ${j3tD(c)} จะเกิน ${j3tD(d)}` }; return J.tap(id, st); }, key: J.key, solve: J.solve,
      steps: [j3tOpt(t1, [t0 + d % 60 + Math.floor(d / 60) * 100 > 1439 ? t1 + 10 : t1 + 40, t1 - 60], j3tT)], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3tT(t0)} + ${j3tD(d)} = ${j3tT(t1)}` }; },

  /* 1210 ต้องเริ่มกี่โมง (ถอยหลัง) */
  c3tBack(_i, _b, _m, r) { const lv = r.lv || 0, t1 = rnd(10, 17) * 60 + rnd(0, 11) * 5, d = lv === 0 ? rnd(2, 5) * 10 : lv === 1 ? rnd(65, 100) : rnd(100, 170), t0 = t1 - d, J = j3tJump(t1, t0, { hideEnd: true }), act = pick(['ต้องไปถึงน้ำตก', 'ต้องอบขนมให้เสร็จ', 'การแสดงหุ่นเริ่ม']);
    return { ready: false, init: J.init, ask: st => !st.ready ? `${act} ${j3tT(t1)} ต้องใช้เวลา ${j3tD(d)} — กระโดดถอยหลังให้ครบ ${j3tD(d)}` : st.done ? `ต้องเริ่ม ${j3tT(t0)}` : 'ต้องเริ่มอย่างช้าเวลาใด',
      hint: st => !st.ready ? `ถอยหลังไปแล้ว ${j3tD(t1 - st.cur) || '0 นาที'}` : `${j3tT(t1)} − ${j3tD(d)}`,
      draw: st => j3Bg({ trees: false }) + bhSign(300, 60, 480, `${act} ${j3tT(t1)} · ใช้เวลา ${j3tD(d)}`, { s: 16, th: 1, f: '#fff', st: '#5C3D25', c: '#3E2A16' }) + J.draw(st) + qzTag(470, 110, `ถอยแล้ว ${j3tD(t1 - st.cur) || '0 นาที'}`, { s: 14, ...QZ_GRN, w: 170 }),
      tap: J.tap, key: J.key, solve: J.solve,
      steps: [j3tOpt(t0, [t1 + d, t0 + 40, t0 - 60], j3tT)], dots: () => [], doneMsg: () => `ถูกต้อง! ${j3tT(t1)} − ${j3tD(d)} = ${j3tT(t0)}` }; },

  /* 1211 สองกิจกรรม */
  c3tTwo(_i, _b, _m, r) { const lv = r.lv || 0, n = pick(BTM_NM), a = rnd(3, 9) * 5 + (lv ? 30 : 0), b = rnd(3, 9) * 5 + (lv === 2 ? 40 : 10), t0 = rnd(8, 14) * 60 + rnd(0, 5) * 10;
    const A2 = lv === 2 ? a + b : 0, tot = a + b, Ls = lv === 0 ? [`${n}เดินป่า ${a} นาที แล้วพักกินข้าว ${b} นาที`, 'รวมใช้เวลาเท่าใด'] : lv === 1 ? [`${n}เริ่มเดินป่า ${j3tT(t0)} เดิน ${j3tD(a)} แล้วพัก ${b} นาที`, 'พักเสร็จเวลาใด'] : [`พี่วาดรูป ${j3tD(A2)} น้องวาดรูป ${j3tD(a)}`, 'พี่ใช้เวลามากกว่าน้องเท่าใด'];
    const CC = lv === 2 ? [[a, 'น้อง'], [A2, 'พี่']] : [[a, 'เดินป่า'], [b, 'พัก']];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? (lv === 2 ? 'แตะแถบของพี่และน้อง เพื่อวางเทียบกัน' : 'แตะแถบกิจกรรมทีละอันเพื่อต่อกันบนเส้นเวลา') : st.done ? 'ถูกต้อง!' : Ls[1],
      hint: st => lv === 0 ? `${a} + ${b} = ${tot} นาที → เปลี่ยนเป็นชั่วโมง ถ้าเกิน 60` : lv === 1 ? `${j3tT(t0)} + ${j3tD(tot)}` : `${j3tD(A2)} − ${j3tD(a)}`,
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="12" y="10" width="576" height="76" rx="14" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + ad1T(300, 42, Ls[0], { s: 16, th: 1 }) + ad1T(300, 72, Ls[1], { s: 16, th: 1, c: '#C2185B' });
        const sc = 400 / (lv === 2 ? A2 : tot), X0 = 100;
        CC.forEach(([v, nm], i) => { const placed = st.on.includes(i) || st.ready; const x = lv === 2 ? X0 : X0 + (i && placed ? CC[0][0] * sc : 0), y = lv === 2 ? 130 + i * 60 : 150;
          if (placed) s += `<g class="tx-pop"><rect x="${x}" y="${y}" width="${v * sc}" height="44" rx="8" fill="${i ? '#FFE08A' : '#D8EFC4'}" stroke="${i ? '#E5A92E' : '#1E9C70'}" stroke-width="2.5"/>${ad1T(x + v * sc / 2, y + 28, `${nm} ${j3tD(v)}`, { s: 15, th: 1 })}</g>`;
          else s += j3Card('c' + i, 120 + i * 200, 236, 170, 56, false, ad1T(205 + i * 200, 270, `${nm} ${j3tD(v)}`, { s: 16, th: 1 })); });
        if (lv === 1 && st.ready) s += qzTag(X0, 220, j3tT(t0), { s: 14, ...QZ_BLU, w: 70 }) + qzTag(X0 + tot * sc, 220, '?', { s: 14, ...QZ_RED, w: 40 });
        if (lv === 2 && st.ready) s += `<rect x="${X0 + a * sc}" y="130" width="${(A2 - a) * sc}" height="44" fill="none" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/>` + ad1T(X0 + (a + A2) / 2 * sc, 122, 'ต่างกัน ?', { s: 14, th: 1, c: '#C2185B' });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; if (lv < 2 && i !== st.on.length) return { bad: 'ต่อตามลำดับที่ทำ: ทำอะไรก่อน' }; st.on.push(i); sfx.pop && sfx.pop(4); if (st.on.length === 2) st.ready = true; },
      key: st => 'c' + (lv < 2 ? st.on.length : [0, 1].find(i => !st.on.includes(i))), solve(st) { st.on = [0, 1]; st.ready = true; },
      steps: [lv === 0 ? j3tOpt(tot, [tot + 40, tot - 10], j3tD) : lv === 1 ? j3tOpt(t0 + tot, [t0 + a, t0 + tot + 40], j3tT) : j3tOpt(b, [A2 + a, b + 10], j3tD)], dots: () => [],
      doneMsg: () => lv === 0 ? `ถูกต้อง! ${a} + ${b} = ${j3tD(tot)}` : lv === 1 ? `ถูกต้อง! ${j3tT(t0)} + ${j3tD(tot)} = ${j3tT(t0 + tot)}` : `ถูกต้อง! ${j3tD(A2)} − ${j3tD(a)} = ${j3tD(b)}` }; }
});

[[1201, 'c3tSet', 'นาฬิกาดอกไม้'], [1202, 'c3tDot', 'ป้ายรถไฟป่า'], [1203, 'c3tDur1', 'ลิงไต่เถาวัลย์'], [1204, 'c3tDur2', 'ลิงไต่ข้ามชั่วโมง'], [1205, 'c3tDur3', 'ลิงไต่ข้ามเที่ยง'], [1206, 'c3tUnit', 'เครื่องแลกหน่วยเวลา'],
  [1207, 'c3tRace', 'แข่งวิ่งในป่า'], [1208, 'c3tLog', 'สมุดบันทึกกิจกรรม'], [1209, 'c3tFwd', 'เสร็จกี่โมง'], [1210, 'c3tBack', 'ต้องเริ่มกี่โมง'], [1211, 'c3tTwo', 'สองกิจกรรม']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P3C3.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
