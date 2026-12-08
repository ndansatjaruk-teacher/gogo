/* =========================================================
   v384 (ผู้ใช้ขอ: ทำเกมเสริมแนวเชาวน์ของบทที่เหลือใน ป.2 ทีละบท)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 7 เวลา (ด่าน 961–969) · ธีมชายหาด · Q.addPlay · คำนำหน้า btm · ชนิดเกม c2t*
   961 c2tCal    ปฏิทินหาดทราย: แตะวันที่ตามคำใบ้ (วันอังคารที่ 2 ของเดือน / อีก 10 วัน) → วันอะไร
   962 c2tMonth  วงล้อ 12 เดือน: เดือนถัดไป/ก่อนหน้า (วนข้ามปี) · ด่านยากแตะทุกเดือนที่มี 30 วัน
   963 c2tWrite  โปสการ์ดเขียนวันที่: การ์ดไหนเขียนถูก → ชื่อเดือนแบบย่อ
   964 c2tHour   ตั้งเข็มสั้นตามป้าย (บ่าย 2 โมง / หนึ่งทุ่ม) → เขียนเป็น … นาฬิกา
   965 c2tFace   เข็มยาวจะชี้เลขอะไร (แตะเลขบนหน้าปัด) → อ่านเวลาจากนาฬิกา
   966 c2tHours  ผ่านไปทีละชั่วโมง: แตะปุ่มตามระยะเวลา → เวลาสิ้นสุด (ข้ามเที่ยง)
   967 c2tMins   ผ่านไปทีละ 5 / 10 นาที ให้ครบระยะเวลา → เวลาสิ้นสุด (ข้ามชั่วโมง)
   968 c2tDigit  นาฬิกาตัวเลขตัวไหนตรงกับนาฬิกาเข็ม (หลอก 8:35 กับ 7:35 · 8:07)
   969 c2tStory  เส้นเวลาบนชายหาด: ใช้เวลากี่นาที / เสร็จกี่โมง (ด่านยาก 2 ขั้น)
   ใช้ TK_MON TK_DAY tkTxt tkDig ของ p2t.js · ตัวช่วย bh* qz* · ไฟล์นี้อยู่หลัง p2td.js
   ========================================================= */
/* นาฬิกาเข็ม: o.tap = แตะเลขได้ (data-t n1…n12) · o.mh = ไม่วาดเข็มยาว */
function btmClock(cx, cy, R, h, m, o = {}) { let s = `<circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="${o.col || '#9AD0F5'}" stroke="#2F7BC0" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="#2F7BC0" stroke-width="2.5"/>`;
  for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = R - (i % 5 ? 5 : 10); s += `<path d="M${cx + Math.sin(a) * r1} ${cy - Math.cos(a) * r1} L${cx + Math.sin(a) * (R - 2)} ${cy - Math.cos(a) * (R - 2)}" stroke="#2B2550" stroke-width="${i % 5 ? 1 : 2.2}"/>`; }
  for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180, x = cx + Math.sin(a) * (R - 24), y = cy - Math.cos(a) * (R - 24);
    s += o.tap ? `<g data-t="n${i}" class="ad1-tap"><circle cx="${x}" cy="${y}" r="${R * .16}" fill="${o.on === i ? '#FFE08A' : '#fff'}" stroke="${o.on === i ? '#E5A92E' : '#E8DDB5'}" stroke-width="2"/>${ad1T(x, y + R * .07, i, { s: R * .17, c: '#2B2550' })}</g>` : ad1T(x, y + R * .07, i, { s: R * .17, c: '#2B2550' }); }
  const ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
  s += `<path d="M${cx} ${cy} L${cx + Math.sin(ha) * R * .5} ${cy - Math.cos(ha) * R * .5}" stroke="#2B2550" stroke-width="${R * .07}" stroke-linecap="round"/>`;
  if (!o.mh) s += `<path d="M${cx} ${cy} L${cx + Math.sin(ma) * R * .78} ${cy - Math.cos(ma) * R * .78}" stroke="#E5487A" stroke-width="${R * .045}" stroke-linecap="round"/>`;
  return s + `<circle cx="${cx}" cy="${cy}" r="${R * .06}" fill="#2B2550"/>`; }
/* ช่วงของวันแบบพูด: 14 → บ่าย 2 โมง · 19 → หนึ่งทุ่ม */
const btmSay = h => h === 0 ? 'เที่ยงคืน' : h === 12 ? 'เที่ยงวัน' : h < 6 ? `ตี ${h}` : h < 12 ? `${h} โมงเช้า` : h < 16 ? `บ่าย ${h - 12} โมง` : h < 18 ? `${h - 12} โมงเย็น` : h === 18 ? 'หกโมงเย็น' : `${['หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า'][h - 19]}ทุ่ม`;
const btmTimeOpts = (h, m, cand) => { const o = [[h, m]]; [...cand, [h + 1, m], [h, (m + 5) % 60], [h - 1, m], [h, (m + 10) % 60]].forEach(c => { if (o.length < 4 && c[0] >= 0 && c[0] <= 23 && !o.some(x => x[0] === c[0] && x[1] === c[1])) o.push(c); }); return o.sort((a, b) => a[0] * 60 + a[1] - b[0] * 60 - b[1]).map(([x, y]) => tkTxt(x, y)); };
const BTM_NM = ['ภูผา', 'น้ำฝน', 'ต้นข้าว', 'ใบเตย', 'มะปราง', 'ก้อนเมฆ'];

Object.assign(AD1_GEN, Object.fromEntries(['c2tCal', 'c2tMonth', 'c2tWrite', 'c2tHour', 'c2tFace', 'c2tHours', 'c2tMins', 'c2tDigit', 'c2tStory'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 961 ปฏิทินหาดทราย */
  c2tCal(_i, _b, _m, r) { const lv = r.lv || 0, M = rnd(0, 11), Y = 2569, nd = tkDays(M, Y), f0 = tkFirst(M, Y), wd = d => (f0 + d - 1) % 7;
    let target, clue, ans2, ask2;
    if (lv === 0) { target = rnd(3, nd - 3); clue = `แตะวันที่ ${target}`; ask2 = `วันที่ ${target} ตรงกับวันอะไร`; ans2 = TK_DAY[wd(target)]; }
    else if (lv === 1) { const w = rnd(1, 5), n = rnd(2, 3); target = [...Array(nd).keys()].map(i => i + 1).filter(d => wd(d) === w)[n - 1]; clue = `แตะวัน${TK_DAY[w]}ที่ ${n} ของเดือน`; ask2 = `วัน${TK_DAY[w]}ที่ ${n} คือวันที่เท่าใด`; ans2 = target; }
    else { const s0 = rnd(2, nd - 14), add = pick([7, 10, 14]); target = s0 + add; clue = `วันนี้วันที่ ${s0} อีก ${add} วันคือวันไหน — แตะในปฏิทิน`; ask2 = `อีก ${add} วันจากวันที่ ${s0} ตรงกับวันอะไร`; ans2 = TK_DAY[wd(target)]; }
    const cell = d => { const i = f0 + d - 1; return [64 + (i % 7) * 76, 116 + Math.floor(i / 7) * 40]; };
    return { ready: false, init() { },
      ask: st => !st.ready ? `ปฏิทินเดือน${TK_MON[M]} — ${clue}` : st.done ? `วันที่ ${target} เป็นวัน${TK_DAY[wd(target)]}` : ask2,
      hint: st => !st.ready ? (lv === 2 ? 'อีก 7 วัน = ลงไป 1 แถวในหลักเดิม' : 'ดูชื่อวันที่หัวตาราง แล้วไล่ลงมาตามหลัก') : `ดูหัวหลักของวันที่ ${target}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F6E3B4"/><rect x="20" y="16" width="560" height="316" rx="16" fill="#fff" stroke="#E5487A" stroke-width="3"/>` + ad1T(300, 48, `เดือน${TK_MON[M]}`, { s: 20, c: '#C2185B', th: 1 });
        TK_DAY.forEach((d, i) => { s += ad1T(64 + i * 76, 80, ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'][i], { s: 15, c: TK_WC[i], th: 1 }); });
        for (let d = 1; d <= nd; d++) { const [x, y] = cell(d), on = st.ready && d === target, from = lv === 2 && d === target - (target - (clue.match(/\d+/) || [0])[0]) && false;
          s += `<g data-t="d${d}" class="ad1-tap"><rect x="${x - 34}" y="${y - 18}" width="68" height="34" rx="8" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#EEE6CF'}" stroke-width="${on ? 3 : 1.5}"/>${ad1T(x, y + 7, d, { s: 18, c: wd(d) === 0 ? '#E5487A' : '#2B2550' })}</g>`; }
        if (lv === 2) { const s0 = +clue.match(/\d+/)[0], [x, y] = cell(s0); s += `<circle cx="${x}" cy="${y - 1}" r="20" fill="none" stroke="#2F7BC0" stroke-width="3"/>`; }
        return s; },
      tap(t, st) { if (st.ready) return; const d = +t.slice(1); if (d !== target) return { bad: `วันที่ ${d} เป็นวัน${TK_DAY[wd(d)]} — ${lv === 2 ? 'นับต่อจากวันนี้ไปอีกให้ครบ' : 'ลองใหม่'}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'd' + target, solve(st) { st.ready = true; },
      steps: [typeof ans2 === 'number' ? { ans: ans2, opts: bqOpts(ans2, [ans2 + 7, ans2 - 7, ans2 + 1], 1, 31) } : { ans: ans2, opts: shuffle([ans2, ...shuffle(TK_DAY.filter(d => d !== ans2)).slice(0, 3)]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! วันที่ ${target} ${TK_MON[M]} เป็นวัน${TK_DAY[wd(target)]}` }; },

  /* 962 วงล้อ 12 เดือน */
  c2tMonth(_i, _b, _m, r) { const lv = r.lv || 0, M = rnd(0, 11), d = lv === 0 ? 1 : pick([-2, -1, 2, 3]), T = (M + d + 12) % 12, M30 = [3, 5, 8, 10];
    const XY = i => { const a = i * 30 * Math.PI / 180; return [300 + Math.sin(a) * 236, 194 - Math.cos(a) * 124]; };
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.win ? (lv === 2 ? 'เดือนที่มี 30 วัน: เมษายน มิถุนายน กันยายน พฤศจิกายน' : `คือเดือน${TK_MON[T]}`) : lv === 2 ? `แตะทุกเดือนที่มี 30 วัน (${st.on.length}/4)` : d > 0 ? `เดือนที่อยู่ถัดจากเดือน${TK_MON[M]}ไป ${d} เดือน คือเดือนใด (แตะ)` : `เดือนที่อยู่ก่อนเดือน${TK_MON[M]} ${-d} เดือน คือเดือนใด (แตะ)`,
      hint: () => lv === 2 ? 'ใช้กำปั้นนับ: เดือนที่ตกร่องกำปั้นมี 30 วัน (ยกเว้นกุมภาพันธ์)' : 'เดินตามวงล้อ ธันวาคมต่อด้วยมกราคม',
      draw(st) { let s = bhSea(60) + `<ellipse cx="300" cy="194" rx="290" ry="150" fill="#FFF6E6" stroke="#E8C48F" stroke-width="4"/>` + p1Art('crab', 300, 216, 60);
        TK_MON.forEach((mn, i) => { const [x, y] = XY(i), on = st.on.includes(i) || st.win && (lv === 2 ? M30.includes(i) : i === T), src = lv < 2 && i === M;
          s += `<g data-t="m${i}" class="ad1-tap"><rect x="${x - 50}" y="${y - 18}" width="100" height="36" rx="12" fill="${on ? '#FFE08A' : src ? '#DCEBFF' : '#fff'}" stroke="${on ? '#E5A92E' : src ? '#2F7BC0' : '#C9C3E3'}" stroke-width="${on || src ? 3 : 2}"/>${ad1T(x, y + 7, mn, { s: 15, th: 1 })}</g>`; });
        return s; },
      tap(t, st) { if (st.win) return; const i = +t.slice(1);
        if (lv === 2) { if (st.on.includes(i)) return; if (!M30.includes(i)) return { bad: `เดือน${TK_MON[i]}มี ${tkDays(i, 2569)} วัน` }; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === 4) st.win = true; return; }
        if (i !== T) return { bad: `เดือน${TK_MON[i]}ไม่ใช่ — นับ${d > 0 ? 'ถัดไป' : 'ย้อนกลับ'}ทีละเดือนจากเดือน${TK_MON[M]}` }; st.win = true; },
      key: st => 'm' + (lv === 2 ? M30.find(i => !st.on.includes(i)) : T), solve(st) { st.on = lv === 2 ? M30.slice() : [T]; st.win = true; },
      steps: [], dots: () => [], doneMs: 1800, revealMsg: () => lv === 2 ? 'เมษายน มิถุนายน กันยายน พฤศจิกายน' : `เดือน${TK_MON[T]}`, doneMsg: () => lv === 2 ? 'ถูกต้อง! เดือนที่มี 30 วันมี 4 เดือน' : `ถูกต้อง! เดือน${TK_MON[T]}` }; },

  /* 963 โปสการ์ดเขียนวันที่ */
  c2tWrite(_i, _b, _m, r) { const lv = r.lv || 0, M = rnd(0, 11), D = rnd(2, 28), wd = tkWday(D, M, 2569);
    const right = lv === 0 ? `วันที่ ${D} ${TK_MON[M]}` : `วัน${TK_DAY[wd]}ที่ ${D} ${TK_MON[M]}`;
    const wrong = lv === 0 ? [`วันที่ ${TK_MON[M]} ${D}`, `${TK_MON[M]}ที่ ${D} วัน`] : [`วัน${TK_DAY[wd]}ที่ ${TK_MON[M]} ${D}`, `วันที่ ${D} ${TK_DAY[wd]} ${TK_MON[M]}`];
    const C = shuffle([{ t: right, ok: 1 }, ...wrong.map(t => ({ t }))]), jOk = C.findIndex(c => c.ok), say = lv === 0 ? `วันที่ ${D} เดือน${TK_MON[M]}` : `วัน${TK_DAY[wd]} วันที่ ${D} เดือน${TK_MON[M]}`;
    return { ready: true, init() { },
      ask: st => st.done ? `${D} ${TK_AB[M]}` : st.step === 0 ? `ปูพูดว่า “${say}” โปสการ์ดใบไหนเขียนถูก (แตะ)` : `เดือน${TK_MON[M]}เขียนย่อว่าอย่างไร`,
      hint: st => st.step === 0 ? 'เขียนเรียง วัน → วันที่ → เดือน' : 'ชื่อเดือนย่อใช้ตัวอักษรต้นของพยางค์',
      draw(st) { let s = bhSand() + p1Move('p1-sway', p1Art('crab', 76, 90, 60), -.3) + `<path d="M120 60 h360 a14 14 0 0 1 14 14 v28 a14 14 0 0 1 -14 14 h-340 l-20 12 z" fill="#fff" stroke="#C9C3E3" stroke-width="2"/>` + ad1T(310, 96, `“${say}”`, { s: 17, th: 1 });
        C.forEach((c, j) => { const x = 110 + j * 190, on = st.step >= 1 && j === jOk;
          s += `<g data-t="c${j}" class="ad1-tap"><rect x="${x - 86}" y="150" width="172" height="150" rx="12" fill="${on ? '#D9F2E7' : '#FFFDF6'}" stroke="${on ? '#1E9C70' : '#C98A4B'}" stroke-width="3"/><rect x="${x + 44}" y="160" width="32" height="36" fill="#FFB3C1" stroke="#E5487A"/>${ad1T(x, 236, c.t.split(' ').slice(0, 2).join(' '), { s: 15, th: 1 })}${ad1T(x, 262, c.t.split(' ').slice(2).join(' '), { s: 15, th: 1 })}${ad1T(x - 60, 182, QZ_SC[j], { s: 14, c: '#7C5CE0', th: 1, a: 'start' })}</g>`; });
        if (st.done) s += qzTag(300, 322, `${D} ${TK_AB[M]}`, { s: 18, ...QZ_GRN, w: 160 }); return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: QZ_SC[+t.slice(1)] }; }, key: () => 'c' + jOk,
      steps: [{ ans: QZ_SC[jOk], opts: QZ_SC.slice(), wide: true }, { ans: TK_AB[M], opts: shuffle([TK_AB[M], ...shuffle(TK_AB.filter(a => a !== TK_AB[M])).slice(0, 3)]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${right} · ${TK_MON[M]} = ${TK_AB[M]}` }; },

  /* 964 ตั้งเข็มสั้นตามป้าย */
  c2tHour(_i, _b, _m, r) { const lv = r.lv || 0, H = lv === 0 ? rnd(7, 11) : lv === 1 ? rnd(13, 17) : pick([19, 20, 21, 1, 2, 3]), sign = lv === 0 ? `${H} โมงเช้า` : btmSay(H);
    return { ready: false, init(st) { st.h = 12; },
      ask: st => !st.ready ? `ป้ายเขียนว่า “${sign}” — กดปุ่มหมุนเข็มสั้นให้ตรง แล้วกด “ตั้งแล้ว”` : st.done ? `${sign} = ${H} นาฬิกา` : `“${sign}” เขียนเป็นแบบนาฬิกาได้ว่าอย่างไร`,
      hint: st => !st.ready ? `เข็มสั้นต้องชี้เลข ${H % 12 || 12}` : H >= 13 ? `ช่วงบ่าย/กลางคืนให้บวก 12: ${H - 12} + 12 = ${H}` : `${sign} = ${H} นาฬิกา`,
      draw(st) { let s = `<rect width="600" height="340" fill="${tkDayTime(H) ? '#E3F4FF' : '#2B2E5C'}"/><path d="M0 290 Q300 274 600 290 V340 H0Z" fill="#F6E3B4"/>` + btmClock(180, 170, 120, st.h, 0) + bhSign(460, 70, 200, sign, { s: 20, th: 1, f: '#fff', st: '#E5487A', c: '#C2185B' });
        s += `<g data-t="m" class="ad1-tap"><rect x="370" y="130" width="80" height="60" rx="14" fill="#fff" stroke="#2F7BC0" stroke-width="3"/>${ad1T(410, 168, '↺ 1', { s: 20, c: '#2F7BC0' })}</g><g data-t="p" class="ad1-tap"><rect x="470" y="130" width="80" height="60" rx="14" fill="#fff" stroke="#2F7BC0" stroke-width="3"/>${ad1T(510, 168, '↻ 1', { s: 20, c: '#2F7BC0' })}</g>`;
        s += `<g data-t="go" class="ad1-tap"><rect x="380" y="214" width="160" height="56" rx="16" fill="${st.ready ? '#1E9C70' : '#F2AE2E'}"/>${ad1T(460, 250, st.ready ? 'ตั้งแล้ว ✓' : 'ตั้งแล้ว', { s: 19, c: '#fff', th: 1 })}</g>`;
        if (st.done) s += qzTag(460, 312, `${H} นาฬิกา`, { s: 18, ...QZ_GRN, w: 160 }); return s; },
      tap(t, st) { if (st.ready) return; if (t === 'p') st.h = st.h % 12 + 1; else if (t === 'm') st.h = (st.h + 10) % 12 + 1; else if (t === 'go') { if (st.h % 12 !== H % 12) return { bad: `เข็มสั้นชี้ ${st.h} ยังไม่ใช่ ${sign}` }; st.ready = true; return; } sfx.pop && sfx.pop(3); },
      key: st => st.h % 12 === H % 12 ? 'go' : ((H % 12 || 12) - st.h + 12) % 12 <= 6 ? 'p' : 'm', solve(st) { st.h = H % 12 || 12; st.ready = true; },
      steps: [{ ans: `${H} นาฬิกา`, opts: shuffle([...new Set([`${H} นาฬิกา`, `${H % 12 || 12} นาฬิกา`, `${(H + 12) % 24} นาฬิกา`, `${(H + 1) % 24} นาฬิกา`])]).slice(0, 4), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${sign} = ${H} นาฬิกา` }; },

  /* 965 เข็มยาวจะชี้เลขอะไร */
  c2tFace(_i, _b, _m, r) { const lv = r.lv || 0, H = rnd(7, 11), Mn = rnd(1, 11) * 5, H2 = rnd(1, 11), M2 = rnd(1, 11) * 5 + (lv === 2 ? 0 : 0);
    return { ready: false, init() { },
      ask: st => !st.ready ? `ตอน ${tkTxt(H, Mn)} เข็มยาวจะชี้เลขอะไร (แตะเลขบนหน้าปัด)` : st.done ? `ถูกต้อง!` : `นาฬิกาเรือนเล็กบอกเวลาเท่าใด (ตอนเช้า)`,
      hint: st => !st.ready ? `เข็มยาวเดินช่องละ 5 นาที: ${Mn} ÷ 5 = ${Mn / 5}` : `เข็มยาวชี้ ${M2 / 5} → ${M2} นาที · เข็มสั้นเลย ${H2}`,
      draw(st) { let s = bhSand() + btmClock(190, 180, 130, H, Mn, { tap: !st.ready, mh: !st.ready, on: st.ready ? Mn / 5 : 0 });
        if (st.ready) s += `<rect x="390" y="66" width="190" height="230" rx="16" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + btmClock(485, 170, 74, H2 + (lv === 2 ? 0 : 0), M2, { col: '#FFB3C1' }) + ad1T(485, 278, 'ตอนเช้า', { s: 14, th: 1, c: '#9C6B3E' });
        else s += bhSign(480, 120, 190, tkTxt(H, Mn), { s: 17, th: 1, f: '#fff', st: '#2F7BC0', c: '#1F5F94' }) + ad1T(480, 170, 'เข็มยาวชี้เลขอะไร', { s: 15, th: 1, c: '#6B3E12' });
        return s; },
      tap(t, st) { if (st.ready) return; const n = +t.slice(1); if (n !== Mn / 5) return { bad: `เข็มยาวชี้เลข ${n} = ${n * 5 % 60} นาที ไม่ใช่ ${Mn} นาที` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'n' + Mn / 5, solve(st) { st.ready = true; },
      steps: [{ ans: tkTxt(H2, M2), opts: btmTimeOpts(H2, M2, [[H2, (M2 / 5) % 60 === 0 ? 5 : M2 / 5], [H2 + 1, M2]]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! เข็มยาวชี้เลข ${Mn / 5} = ${Mn} นาที` }; },

  /* 966 ผ่านไปทีละชั่วโมง */
  c2tHours(_i, _b, _m, r) { const lv = r.lv || 0, S = lv === 0 ? rnd(8, 10) : lv === 1 ? rnd(9, 11) : rnd(10, 11), d = lv === 0 ? rnd(2, 3) : rnd(3, 5), E = S + d, act = pick([['เล่นวอลเลย์บอลชายหาด', 'volleyball'], ['สร้างปราสาททราย', 'sand'], ['ตกปลา', 'fish']]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `เริ่ม${act[0]}ตอน ${S} นาฬิกา ใช้เวลา ${d} ชั่วโมง — แตะ “+1 ชั่วโมง” ให้ครบ` : st.done ? `เสร็จตอน ${E} นาฬิกา` : 'เสร็จตอนกี่นาฬิกา',
      hint: st => !st.ready ? `ผ่านไปแล้ว ${st.k} ชั่วโมง ต้องครบ ${d}` : `${S} + ${d} = ${E}${E > 12 ? ` (หลังเที่ยง เขียน ${E} นาฬิกา)` : ''}`,
      draw(st) { const h = S + st.k; let s = bhSand() + btmClock(170, 176, 124, h, 0) + qzTag(170, 28, `${h} นาฬิกา`, { s: 18, ...QZ_BLU, th: 1, w: 150 });
        s += `<rect x="340" y="60" width="240" height="70" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(460, 90, act[0], { s: 15, th: 1 }) + ad1T(460, 116, `${S} นาฬิกา · ${d} ชั่วโมง`, { s: 15, th: 1, c: '#1F5F94' });
        for (let j = 0; j < d; j++) s += `<rect x="${350 + j * 44}" y="150" width="36" height="24" rx="6" fill="${j < st.k ? '#FFE08A' : '#F3EAD2'}" stroke="#C99A2E" stroke-width="1.5"/>`;
        if (!st.ready) s += `<g data-t="go" class="ad1-tap"><rect x="370" y="208" width="180" height="62" rx="16" fill="#2F7BC0"/>${ad1T(460, 246, '+1 ชั่วโมง', { s: 20, c: '#fff', th: 1 })}</g>`;
        if (st.done) s += qzTag(460, 300, `${S} + ${d} = ${E} นาฬิกา`, { s: 17, ...QZ_GRN, w: 220 }); return s; },
      tap(t, st) { if (st.ready || t !== 'go') return; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === d) st.ready = true; },
      key: () => 'go', solve(st) { st.k = d; st.ready = true; },
      steps: [{ ans: `${E} นาฬิกา`, opts: shuffle([...new Set([`${E} นาฬิกา`, `${E > 12 ? E - 12 : E + 1} นาฬิกา`, `${E - 1} นาฬิกา`, `${S + d + 1} นาฬิกา`])]).slice(0, 4), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${S} นาฬิกา ผ่านไป ${d} ชั่วโมง = ${E} นาฬิกา` }; },

  /* 967 ผ่านไปทีละ 5 / 10 นาที */
  c2tMins(_i, _b, _m, r) { const lv = r.lv || 0, H = rnd(8, 10), M0 = lv === 0 ? rnd(0, 3) * 5 : rnd(6, 10) * 5, d = lv === 0 ? rnd(3, 6) * 5 : lv === 1 ? rnd(4, 7) * 5 : rnd(5, 9) * 5;
    const tot = H * 60 + M0 + d, EH = Math.floor(tot / 60), EM = tot % 60;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `เริ่มตอน ${tkTxt(H, M0)} ใช้เวลา ${d} นาที — แตะ +10 หรือ +5 นาที ให้ครบพอดี (ตอนนี้ ${st.k} นาที)` : st.done ? `เสร็จตอน ${tkTxt(EH, EM)}` : 'เสร็จตอนกี่นาฬิกากี่นาที',
      hint: st => !st.ready ? `ต้องการอีก ${d - st.k} นาที` : `${M0} + ${d} = ${M0 + d} นาที${M0 + d >= 60 ? ` = 1 ชั่วโมง ${M0 + d - 60} นาที` : ''}`,
      draw(st) { const t = H * 60 + M0 + st.k; let s = bhSand() + btmClock(170, 176, 124, Math.floor(t / 60), t % 60) + qzTag(170, 28, tkTxt(Math.floor(t / 60), t % 60), { s: 17, ...QZ_BLU, th: 1, w: 200 });
        s += `<rect x="340" y="60" width="240" height="70" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(460, 90, `เริ่ม ${tkTxt(H, M0)}`, { s: 15, th: 1 }) + ad1T(460, 116, `ใช้เวลา ${d} นาที`, { s: 15, th: 1, c: '#1F5F94' });
        if (!st.ready) { s += `<g data-t="t" class="ad1-tap"><rect x="350" y="150" width="104" height="58" rx="14" fill="#2F7BC0"/>${ad1T(402, 186, '+10 นาที', { s: 16, c: '#fff', th: 1 })}</g><g data-t="f" class="ad1-tap"><rect x="466" y="150" width="104" height="58" rx="14" fill="#1E9C70"/>${ad1T(518, 186, '+5 นาที', { s: 16, c: '#fff', th: 1 })}</g>`; }
        s += ad1T(460, 246, `ผ่านไป ${st.k} / ${d} นาที`, { s: 17, th: 1, c: st.k === d ? '#1E9C70' : '#6B3E12' });
        if (st.done) s += qzTag(460, 300, `${tkTxt(EH, EM)}`, { s: 17, ...QZ_GRN, w: 220 }); return s; },
      tap(t, st) { if (st.ready) return; const add = t === 't' ? 10 : t === 'f' ? 5 : 0; if (!add) return;
        if (st.k + add > d) return { bad: `ผ่านไป ${st.k + add} นาที เกิน ${d} นาที — ลองกด +5` }; st.k += add; sfx.pop && sfx.pop(3); if (st.k === d) st.ready = true; },
      key: st => d - st.k >= 10 ? 't' : 'f', solve(st) { st.k = d; st.ready = true; },
      steps: [{ ans: tkTxt(EH, EM), opts: btmTimeOpts(EH, EM, [[H, (M0 + d) % 60], [EH, EM + 5 < 60 ? EM + 5 : EM - 5]]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${tkTxt(H, M0)} ผ่านไป ${d} นาที = ${tkTxt(EH, EM)}` }; },

  /* 968 นาฬิกาตัวเลขตัวไหนตรงกับนาฬิกาเข็ม */
  c2tDigit(_i, _b, _m, r) { const lv = r.lv || 0, H = lv === 2 ? rnd(13, 20) : rnd(7, 11), Mn = rnd(1, 11) * 5, hh = H % 12 || 12;
    const W = [[H, Mn, 1], [H - 1, Mn], [H, Mn / 5], [lv === 2 ? hh : H + 1, Mn]].filter((v, i, A) => A.findIndex(x => x[0] === v[0] && x[1] === v[1]) === i).slice(0, 3);
    while (W.length < 3) W.push([H, (Mn + 10) % 60]); const C = shuffle(W), jOk = C.findIndex(c => c[2]);
    return { ready: false, init() { },
      ask: st => !st.ready ? `นาฬิกาเข็มบอกเวลา${lv === 2 ? 'ตอนบ่าย/ค่ำ' : 'ตอนเช้า'} — นาฬิกาตัวเลขเรือนไหนตรงกัน (แตะ)` : st.done ? `${tkTxt(H, Mn)}` : 'อ่านว่าอย่างไร',
      hint: st => !st.ready ? `เข็มสั้นเลย ${hh} · เข็มยาวชี้ ${Mn / 5} = ${Mn} นาที${lv === 2 ? ` · ตอนบ่าย/ค่ำบวก 12 → ${H}` : ''}` : `${tkDig(H, Mn)} อ่านว่า ${tkTxt(H, Mn)}`,
      draw(st) { let s = `<rect width="600" height="340" fill="${tkDayTime(H) ? '#E3F4FF' : '#2B2E5C'}"/><path d="M0 300 Q300 286 600 300 V340 H0Z" fill="#F6E3B4"/>` + btmClock(150, 170, 118, H, Mn);
        C.forEach((c, j) => { const y = 74 + j * 92, on = st.ready && j === jOk;
          s += `<g data-t="c${j}" class="ad1-tap"><rect x="330" y="${y - 34}" width="230" height="72" rx="14" fill="#2B2550" stroke="${on ? '#FFE08A' : '#7C74A6'}" stroke-width="${on ? 5 : 3}"/><rect x="346" y="${y - 22}" width="198" height="48" rx="8" fill="#0F1A2E"/>${ad1T(445, y + 14, tkDig(c[0], c[1]), { s: 34, c: '#7CFFB2' })}</g>`; });
        return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (j !== jOk) return { bad: `${tkDig(C[j][0], C[j][1])} คือ ${tkTxt(C[j][0], C[j][1])} — ดูเข็มสั้นและเข็มยาวอีกครั้ง` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'c' + jOk, solve(st) { st.ready = true; },
      steps: [{ ans: tkTxt(H, Mn), opts: btmTimeOpts(H, Mn, [[H, Mn / 5], [H - 1, Mn]]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${tkDig(H, Mn)} = ${tkTxt(H, Mn)}` }; },

  /* 969 เส้นเวลาบนชายหาด */
  c2tStory(_i, _b, _m, r) { const lv = r.lv || 0, [n1] = shuffle(BTM_NM), H = rnd(7, 10), M0 = rnd(1, 9) * 5, d = lv === 0 ? rnd(2, 5) * 5 : rnd(5, 9) * 5;
    let t1 = H * 60 + M0, t2 = t1 + d; if (lv === 0 && Math.floor(t2 / 60) !== H) { t1 = H * 60 + 5; t2 = t1 + d; } const d2 = rnd(2, 6) * 5, t3 = t2 + d2;
    const f = t => tkTxt(Math.floor(t / 60), t % 60);
    const story = lv < 2 ? `${n1}ออกจากบ้าน ${f(t1)} ถึงชายหาด ${f(t2)}` : `${n1}ออกจากบ้าน ${f(t1)} เดินถึงตลาด ${d} นาที แวะซื้อของอีก ${d2} นาที`;
    return { ready: true, init() { },
      ask: st => st.done ? (lv < 2 ? `ใช้เวลา ${d} นาที` : `ออกจากตลาด ${f(t3)}`) : lv < 2 ? 'ใช้เวลาเดินทางกี่นาที' : st.step === 0 ? `ถึงตลาดตอนกี่โมง` : 'ซื้อของเสร็จตอนกี่โมง',
      hint: st => lv < 2 ? `นับจาก ${t1 % 60} นาที ${Math.floor(t2 / 60) > Math.floor(t1 / 60) ? `ไปถึง 60 (= ${60 - t1 % 60} นาที) แล้วต่ออีก ${t2 % 60} นาที` : `ไปถึง ${t2 % 60} นาที`}` : st.step === 0 ? `${f(t1)} + ${d} นาที` : `${f(t2)} + ${d2} นาที`,
      draw(st) { let s = bhSand() + `<rect x="16" y="56" width="568" height="56" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + ad1T(300, 92, story, { s: story.length > 55 ? 15 : 17, th: 1 });
        const T0 = t1 - (t1 % 30), T1 = Math.max(t3, t2) + 30 - (Math.max(t3, t2) % 30), X = t => 50 + (t - T0) / (T1 - T0) * 500;
        s += `<path d="M40 220 H560" stroke="#2B2550" stroke-width="3"/>`;
        for (let t = T0; t <= T1; t += 5) s += `<path d="M${X(t)} ${t % 30 ? 214 : 206} V226" stroke="#2B2550" stroke-width="${t % 30 ? 1 : 2.4}"/>` + (t % 30 ? '' : ad1T(X(t), 250, tkDig(Math.floor(t / 60), t % 60), { s: 14 }));
        const pin = (t, lab, col) => `<circle cx="${X(t)}" cy="220" r="8" fill="${col}"/>` + ad1T(X(t), 192, lab, { s: 13, th: 1, c: col });
        s += pin(t1, 'ออกจากบ้าน', '#2F7BC0') + (lv < 2 ? pin(t2, 'ถึงชายหาด', '#E5487A') : (st.step >= 1 || st.done ? pin(t2, 'ถึงตลาด', '#E5487A') : ''));
        if (lv === 2 && st.done) s += pin(t3, 'ซื้อเสร็จ', '#1E9C70');
        if (st.done || lv === 2 && st.step >= 1) s += `<path d="M${X(t1)} 240 Q${(X(t1) + X(t2)) / 2} 290 ${X(t2)} 240" fill="none" stroke="#E5487A" stroke-width="3"/>` + ad1T((X(t1) + X(t2)) / 2, 300, `${d} นาที`, { s: 15, th: 1, c: '#C2185B' });
        s += p1Move('p1-bob', p1Art('kid' + (H % 12), 540, 150, 56), -.3); return s; },
      steps: lv < 2 ? [{ ans: d, opts: bqOpts(d, [d + 5, d - 5, t2 % 60 - t1 % 60 > 0 ? t2 % 60 - t1 % 60 + 40 : d + 10], 5, 120) }]
        : [{ ans: f(t2), opts: btmTimeOpts(Math.floor(t2 / 60), t2 % 60, [[Math.floor(t1 / 60), (t2 % 60)]]), wide: true }, { ans: f(t3), opts: btmTimeOpts(Math.floor(t3 / 60), t3 % 60, [[Math.floor(t1 / 60), t3 % 60]]), wide: true }], dots: () => [],
      doneMsg: () => lv < 2 ? `ถูกต้อง! ${f(t1)} ถึง ${f(t2)} ใช้เวลา ${d} นาที` : `ถูกต้อง! ${f(t1)} + ${d} นาที = ${f(t2)} · + ${d2} นาที = ${f(t3)}` }; }
});

[[961, 'c2tCal', 'ปฏิทินหาดทราย'], [962, 'c2tMonth', 'วงล้อสิบสองเดือน'], [963, 'c2tWrite', 'โปสการ์ดเขียนวันที่'], [964, 'c2tHour', 'ตั้งเข็มสั้นตามป้าย'], [965, 'c2tFace', 'เข็มยาวชี้เลขอะไร'], [966, 'c2tHours', 'ผ่านไปทีละชั่วโมง'],
  [967, 'c2tMins', 'ผ่านไปทีละห้านาที'], [968, 'c2tDigit', 'นาฬิกาตัวเลขเรือนไหน'], [969, 'c2tStory', 'เส้นเวลาบนชายหาด']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C7.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
