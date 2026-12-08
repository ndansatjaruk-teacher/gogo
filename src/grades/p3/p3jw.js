/* =========================================================
   v402 (ผู้ใช้ขอ: เกมเสริม ป.3 ภาคเรียนที่ 2) แบบฝึกหัดเสริม ป.3 บทที่ 10 การวัดน้ำหนัก (ด่าน 1241–1252) · Q.addPlay · คำนำหน้า j3w · ชนิดเกม c3w*
   1241 c3wSet   เติมข้าวสารให้เข็มชี้ตามที่สั่ง (+1 กก. / ±1 ขีด · หน้าปัดกรัม +100 / ±50) → เปลี่ยนเป็นขีด / กรัม
   1242 c3wPick  เลือกเครื่องชั่งจากพิกัด: แตะเครื่องที่ชั่งได้และพิกัดใกล้ที่สุด (เกินพิกัด / ละเอียดน้อยไป = ผิด) → พิกัดกี่ กก.
   1243 c3wGuess คาดคะเนเทียบถุงน้ำตาล 1 กก. / เนย 1 ขีด (แตะค่าที่คาด) → ชั่งจริง → คลาดเคลื่อนเท่าไร (คิดจากค่าที่เด็กเลือกเอง)
   1244 c3wUnit  ส่งของเข้าตะกร้าหน่วย กรัม/ขีด · กิโลกรัม · ตัน ทีละชิ้น → ของชิ้นนี้หนักประมาณเท่าไร
   1245 c3wBal   ตาชั่งสองแขน: ใส่ตุ้มจนสมดุล (1 กก. = 10 ขีด · 3 กก. = ตุ้ม 500 ก. 6 ลูก · 2 ตัน = กระสอบ 500 กก. 4 กระสอบ)
   1246 c3wConv  แตกตุ้มหน่วยใหญ่เป็นหน่วยเล็ก (กก. → 10 ขีด · ตัน → 1,000 กก.) / รวม 10 ขีดเป็น 1 กก.
   1247 c3wPair  ตาชั่งเทียบทีละคู่ (ป้ายคนละหน่วย) แตะข้างที่หนักกว่า 3 คู่ → เรียงจากหนักไปเบา
   1248 c3wAdd   ตั้งบวก/ลบสองหน่วย (กก. ขีด · กก. กรัม · ตัน กก.) ใช้ j3lColG ของ p3jl.js
   1249 c3wCart  ใส่ถุงหนักเท่ากันขึ้นเกวียน → ประโยค × → คำตอบ · ระดับ 3 แบ่งข้าวสาร: เปลี่ยนเป็นขีด → ÷ → สองหน่วย
   1250 c3wBuy   โจทย์บวกลบ (รวม · เหลือ · สองขั้น) มีแผนภาพแถบหลังเลือกประโยค
   1251 c3wMore  โจทย์เปรียบเทียบ: ใครหนักกว่า (แตะในภาพ) → ประโยค (กับดัก “เบากว่า” แต่ต้องบวก) → คำตอบ
   1252 c3wBox   โจทย์คูณหาร: ลังละเท่ากัน · แบ่งถุงละ · แบ่งให้คน (เปลี่ยนเป็นขีดก่อน)
   ไฟล์นี้อยู่หลัง p3wd.js (ใช้ j3lColG / j3lU2 / j3lUniq ของ p3jl.js) · ตัวเลขไม่เกิน 100,000
   ========================================================= */
const j3wArt = (k, x, y, s) => ART[k] ? p1Art(k, x, y, s) : `<svg x="${x - s / 2}" y="${y - s}" width="${s}" height="${s}" viewBox="${p2vb(k).join(' ')}" preserveAspectRatio="xMidYMax meet">${p2art(k)}</svg>`;
const j3wKD = g => j3lU2(Math.floor(g / 1000), g % 1000 / 100, 'กก.', 'ขีด'), j3wKG = g => j3lU2(Math.floor(g / 1000), g % 1000, 'กก.', 'กรัม'), j3wTK = kg => j3lU2(Math.floor(kg / 1000), kg % 1000, 'ตัน', 'กก.');
/* ตุ้มน้ำหนัก (รูประฆัง) มีป้าย */
const j3wBell = (x, y, w, t, c = '#7E8AA6') => `<path d="M${x - w * .3} ${y - w * .9} h${w * .6} l${w * .2} ${w * .9} h${-w}z" fill="${c}" stroke="#3E4660" stroke-width="1.6"/><circle cx="${x}" cy="${y - w}" r="${w * .16}" fill="none" stroke="#3E4660" stroke-width="2"/>` + ad1T(x, y - w * .28, t, { s: Math.max(9, w * .3), c: '#fff', th: 1 });
/* ตาชั่งสองแขน: ang องศา (บวก = ข้างขวาลง) · L, R = เนื้อหาบนจาน (svg ที่จุด 0,0 คือกลางจาน) */
function j3wBeam(ang, L, R, o = {}) { const cx = o.cx || 300, cy = o.cy || 96, hw = o.hw || 170, a = ang * Math.PI / 180, ex = hw * Math.cos(a), ey = hw * Math.sin(a), pl = [cx - ex, cy - ey], pr = [cx + ex, cy + ey];
  const pan = ([x, y], inner, id) => `<g${id ? ` data-t="${id}" class="ad1-tap"` : ''}><path d="M${x} ${y} L${x - 52} ${y + 92} M${x} ${y} L${x + 52} ${y + 92}" stroke="#8A7A5A" stroke-width="2"/><path d="M${x - 70} ${y + 92} h140 q-8 22 -70 22 q-62 0 -70 -22z" fill="#E8C66A" stroke="#9A7A2A" stroke-width="2.5"/><g transform="translate(${x} ${y + 92})">${inner}</g></g>`;
  return `<path d="M${cx} ${cy} V${cy + 176} M${cx - 50} ${cy + 180} H${cx + 50}" stroke="#7A5F44" stroke-width="8" stroke-linecap="round"/><path d="M${pl[0]} ${pl[1]} L${pr[0]} ${pr[1]}" stroke="#7A5F44" stroke-width="8" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#E5A92E" stroke="#7A5F44" stroke-width="2.5"/>` + pan(pl, L, o.idL) + pan(pr, R, o.idR); }
const J3W_PICK = [['ส้ม 1 ถุง', 2, 'orange'], ['แตงโม', 4, 'watermelon'], ['สุนัข', 25, 'dog'], ['ลูกหมู', 45, 'pig'], ['แพะ', 40, 'goat'], ['คุณครู', 70, 'girl'], ['วัว', 450, 'cow'], ['ควาย', 600, 'buffalo'], ['อิฐ 300 ก้อน', 900, 'brick']];
const J3W_EST = [[['แตงโม', 'watermelon', 4], ['ฟักทอง', 'pumpkin', 3], ['ทุเรียน', 'durian', 3], ['สับปะรด', 'pineapple', 2]], [['สุนัข', 'dog', 12], ['ลูกหมู', 'pig', 20], ['แพะ', 'goat', 30], ['ไก่', 'chicken', 3]], [['มะม่วง', 'mango', 3], ['แอปเปิล', 'apple', 2], ['ส้ม 3 ผล', 'orange', 6], ['ไข่ 4 ฟอง', 'egg', 2]]];
const J3W_UN = [['ไข่ 1 ฟอง', 'egg', 0, '50 กรัม', ['50 กิโลกรัม', '50 ตัน']], ['ยางลบ', 'eraser', 0, '20 กรัม', ['20 กิโลกรัม', '20 ตัน']], ['ส้ม 1 ผล', 'orange', 0, '2 ขีด', ['2 กิโลกรัม', '2 ตัน']], ['มะม่วง 1 ผล', 'mango', 0, '3 ขีด', ['3 กิโลกรัม', '3 ตัน']],
  ['แตงโม', 'watermelon', 1, '4 กิโลกรัม', ['4 กรัม', '4 ตัน']], ['สุนัข', 'dog', 1, '15 กิโลกรัม', ['15 กรัม', '15 ตัน']], ['ข้าวสาร 1 ถุง', 'kg1', 1, '5 กิโลกรัม', ['5 กรัม', '5 ตัน']], ['ไก่', 'chicken', 1, '2 กิโลกรัม', ['2 กรัม', '2 ตัน']],
  ['ช้าง', 'elephant', 2, '3 ตัน', ['3 กรัม', '3 กิโลกรัม']], ['รถยนต์', 'car', 2, '1 ตัน', ['1 กรัม', '1 ขีด']], ['เรือประมง', 'boat', 2, '5 ตัน', ['5 กรัม', '5 ขีด']], ['ควาย 2 ตัว', 'buffalo', 2, '1 ตัน', ['1 กรัม', '1 ขีด']]];
const J3W_BIN = ['กรัม / ขีด', 'กิโลกรัม', 'ตัน'];

Object.assign(AD1_GEN, Object.fromEntries(['c3wSet', 'c3wPick', 'c3wGuess', 'c3wUnit', 'c3wBal', 'c3wConv', 'c3wPair', 'c3wAdd', 'c3wCart', 'c3wBuy', 'c3wMore', 'c3wBox'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1241 เติมข้าวสารให้เข็มชี้ */
  c3wSet(_i, _b, _m, r) { const lv = r.lv || 0, gd = lv === 2, kind = gd ? 'g' : 'kd'; let T; do { T = gd ? rnd(3, 19) * 50 : rnd(1, 7) * 1000 + rnd(1, 9) * 100; } while (gd && T % 100 === 0 && rnd(0, 1));
    const B = gd ? [['a', '+100 ก.', 100, '#2F7BC0'], ['b', '+50 ก.', 50, '#1E9C70'], ['c', '−50 ก.', -50, '#EC7F1E']] : [['a', '+1 กก.', 1000, '#2F7BC0'], ['b', '+1 ขีด', 100, '#1E9C70'], ['c', '−1 ขีด', -100, '#EC7F1E']], tg = gd ? `${T} กรัม` : j3wKD(T).replace('กก.', 'กิโลกรัม');
    return { ready: false, init(st) { st.v = 0; st.v0 = 0; },
      ask: st => !st.ready ? `เติมข้าวสารให้เข็มชี้ ${tg} แล้วแตะ “พอดีแล้ว”` : st.done ? `${tg} = ${lv === 0 ? `${T / 100} ขีด` : lv === 1 ? `${fmt(T)} กรัม` : j3wKG(T).replace(/^0 กก\. /, '')}` : lv === 0 ? `${tg} เท่ากับกี่ขีด` : lv === 1 ? `${tg} เท่ากับกี่กรัม` : `${T} กรัม เท่ากับกี่ขีด กี่กรัม`,
      hint: st => !st.ready ? (gd ? 'หน้าปัดนี้ 1 รอบ = 1,000 กรัม · ขีดเล็ก 1 ช่อง = 50 กรัม · เลขบนหน้าปัดบอกกรัม' : 'ตัวเลขบนหน้าปัด = กิโลกรัม · ขีดเล็ก 1 ช่อง = 1 ขีด') : lv === 0 ? `1 กก. = 10 ขีด → ${Math.floor(T / 1000)} × 10 + ${T % 1000 / 100}` : lv === 1 ? '1 กก. = 1,000 กรัม · 1 ขีด = 100 กรัม' : '100 กรัม = 1 ขีด',
      draw(st) { let s = j3Bg({ trees: false }) + bwtDial(st.v, kind, null, 34, 22, 1.55, 'mint', st.v0) + p1Art('kg1', 158, 92, 46);
        s += qzTag(450, 60, tg, { s: 20, ...QZ_BLU, w: 230, th: 1 });
        if (!st.ready) { B.forEach(([id, t, , c], j) => { s += bvlBtn(id, 340, 100 + j * 58, 220, 48, t, c, 18); }); s += bvlBtn('ok', 340, 280, 220, 48, 'พอดีแล้ว', '#7E6ED6', 18); }
        else s += qzTag(450, 170, gd ? `${T} กรัม` : j3wKD(T), { s: 20, ...QZ_GRN, w: 200 });
        return s; },
      after(svg, st) { bwtAnim(svg); st.v0 = st.v; },
      tap(id, st) { if (st.ready) return; const b = B.find(x => x[0] === id);
        if (b) { const v = st.v + b[2]; if (v < 0) return { bad: 'ยังไม่มีข้าวสารให้ตักออก' }; if (v >= W2D[kind].max) return { bad: 'เต็มหน้าปัดแล้ว' }; st.v = v; sfx.pop && sfx.pop(b[2] > 0 ? 5 : 2); return; }
        if (id === 'ok') { if (st.v !== T) return { bad: `เข็มชี้ ${gd ? `${st.v} กรัม` : j3wKD(st.v) || '0'} ${st.v > T ? 'หนักเกินไป' : 'ยังเบาไป'} — ต้องการ ${tg}` }; st.ready = true; } },
      key: st => { const big = B[0][2], sm = B[1][2]; return st.v + big <= T ? 'a' : st.v < T ? 'b' : st.v > T ? 'c' : 'ok'; }, solve(st) { st.v = T; st.ready = true; },
      steps: lv === 0 ? [{ ans: T / 100, opts: [...new Set([T / 100, Math.floor(T / 1000) + T % 1000 / 100, T / 100 + 10, Math.floor(T / 1000) * 100 + T % 1000 / 100])].slice(0, 4).sort((a, b) => a - b) }] : lv === 1 ? [{ ans: fmt(T), opts: j3Opts(T, [Math.floor(T / 1000) * 1000 + T % 1000 / 100, Math.floor(T / 1000) * 100 + T % 1000 / 100, T / 10]) }] : [{ ans: `${Math.floor(T / 100)} ขีด ${T % 100} กรัม`.replace(' 0 กรัม', ''), opts: j3lUniq(`${Math.floor(T / 100)} ขีด ${T % 100} กรัม`.replace(' 0 กรัม', ''), [`${T % 100 || 5} ขีด ${Math.floor(T / 100)} กรัม`, `${Math.floor(T / 10)} ขีด`, `${Math.floor(T / 100) + 1} ขีด ${T % 100} กรัม`.replace(' 0 กรัม', '')]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${tg}${lv === 0 ? ` = ${T / 100} ขีด` : lv === 1 ? ` = ${fmt(T)} กรัม` : ` = ${Math.floor(T / 100)} ขีด${T % 100 ? ` ${T % 100} กรัม` : ''}`}` }; },

  /* 1242 เลือกเครื่องชั่งตามพิกัด */
  c3wPick(_i, _b, _m, r) { const lv = r.lv || 0, P = J3W_PICK.filter(x => lv === 0 ? x[1] <= 5 || x[1] === 25 : lv === 1 ? x[1] > 5 && x[1] <= 100 : x[1] > 100 || x[1] === 4), [nm, kg, e] = pick(P), K = ['digital', 'spring', 'body', 'hang'], best = w3bestTool(kg);
    return { ready: false, init(st) { st.on = null; },
      ask: st => !st.ready ? `${nm} หนักประมาณ ${fmt(kg)} กิโลกรัม — แตะเครื่องชั่งที่เหมาะที่สุด (ดูพิกัด)` : st.done ? `${W3_TOOL[best][0]} พิกัด ${fmt(W3_TOOL[best][1])} กก.` : `เครื่องชั่งที่เลือกมีพิกัดกี่กิโลกรัม`,
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ตัดเครื่องที่พิกัดน้อยกว่า ${fmt(kg)} กก. ออก แล้วเลือกเครื่องที่พิกัดใกล้ ${fmt(kg)} ที่สุด` : 'พิกัด = น้ำหนักมากที่สุดที่ชั่งได้ · ของต้องไม่หนักเกินพิกัด') : 'ดูตัวเลขพิกัดใต้เครื่องชั่ง',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="18" y="60" width="150" height="210" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2.5"/>` + j3wArt(e, 93, 200, 104) + ad1T(93, 232, nm, { s: 15, th: 1 }) + ad1T(93, 256, `≈ ${fmt(kg)} กก.`, { s: 16, c: '#C2185B', th: 1 });
        K.forEach((k, j) => { const x = 236 + j * 98, on = st.on === k, ok = st.ready && k === best; s += `<g${st.ready ? '' : ` data-t="k${j}" class="ad1-tap"`}><rect x="${x - 45}" y="78" width="90" height="190" rx="14" fill="${ok ? '#D9F2E7' : '#fff'}" stroke="${ok ? '#1E9C70' : on ? '#E04D5E' : '#C9C3E3'}" stroke-width="${ok || on ? 3 : 2}"/><svg x="${x - 32}" y="88" width="64" height="64" viewBox="0 0 64 64">${W3_TOOL[k][2]}</svg>`;
          s += ad1T(x, 176, 'เครื่องชั่ง', { s: 12, c: '#5E5883', th: 1 }) + ad1T(x, 196, { digital: 'ตัวเลข', spring: 'สปริง', body: 'น้ำหนักตัว', hang: 'แบบแขวน' }[k], { s: 14, c: '#2B2550', th: 1 });
          s += `<rect x="${x - 40}" y="218" width="80" height="38" rx="9" fill="#FFF0B8" stroke="#E5A92E" stroke-width="2"/>` + ad1T(x, 233, 'พิกัด', { s: 11, c: '#8A6400', th: 1 }) + ad1T(x, 251, `${fmt(W3_TOOL[k][1])} กก.`, { s: 14, c: '#6B3E12', th: 1 }) + '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const k = K[+id.slice(1)]; st.on = k;
        if (W3_TOOL[k][1] < kg) return { bad: `เกินพิกัด! ${nm} ${fmt(kg)} กก. แต่เครื่องนี้ชั่งได้ไม่เกิน ${fmt(W3_TOOL[k][1])} กก.` };
        if (k !== best) return { bad: `ชั่งได้ แต่พิกัด ${fmt(W3_TOOL[k][1])} กก. มากเกินไป อ่านค่าได้ไม่ละเอียด — มีเครื่องที่พิกัดใกล้กว่านี้` }; st.ready = true; },
      key: () => 'k' + K.indexOf(best), solve(st) { st.on = best; st.ready = true; },
      steps: [{ ans: fmt(W3_TOOL[best][1]), opts: K.map(k => fmt(W3_TOOL[k][1])), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${nm} ${fmt(kg)} กก. ใช้${W3_TOOL[best][0]} (พิกัด ${fmt(W3_TOOL[best][1])} กก.)` }; },

  /* 1243 คาดคะเนแล้วชั่งจริง */
  c3wGuess(_i, _b, _m, r) { const lv = r.lv || 0, [nm, e, real] = pick(J3W_EST[lv]), kd = lv === 2, U = kd ? 'ขีด' : 'กิโลกรัม', near = [Math.max(1, real - 1), real + 2], far = kd ? real * 10 : real * 10, C = shuffle([...near, far]), ref = kd ? ['เนย 1 ก้อน', 'carton', '1 ขีด'] : ['ถุงน้ำตาล', 'kg1', '1 กิโลกรัม'];
    const steps = [{ ans: real, opts: [...new Set([real, real + 1, Math.max(1, real - 1), real + 2, real + 3])].slice(0, 4).sort((a, b) => a - b) }, { ans: 1, opts: [0, 1, 2, 3] }];
    return { ready: false, init(st) { st.g = null; },
      ask: st => !st.ready ? `${nm}หนักประมาณกี่${U} — เทียบกับ${ref[0]} ${ref[2]} แล้วแตะค่าที่คาดคะเน` : st.done ? `คาด ${st.g} · จริง ${real} → คลาดเคลื่อน ${Math.abs(st.g - real)} ${U}` : st.step === 0 ? `ชั่งจริงได้กี่${U}` : `คาดคะเน ${st.g} ${U} คลาดเคลื่อนกี่${U}`,
      hint: st => !st.ready ? `${ref[0]} หนัก ${ref[2]} — ${nm}หนักกว่ากี่เท่า` : st.step === 0 ? `อ่านตัวเลขบนเครื่องชั่ง` : `ความคลาดเคลื่อน = จำนวนมาก − จำนวนน้อย = ${Math.max(st.g, real)} − ${Math.min(st.g, real)}`,
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="24" y="70" width="150" height="190" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2"/>` + p1Art(ref[1], 99, 190, 80) + ad1T(99, 222, ref[0], { s: 14, th: 1 }) + ad1T(99, 244, ref[2], { s: 15, c: '#1F5F94', th: 1 });
        s += j3wArt(e, 300, st.ready ? 150 : 210, 120) + ad1T(300, st.ready ? 172 : 232, nm, { s: 16, th: 1 });
        if (st.ready) s += `<rect x="240" y="186" width="120" height="70" rx="12" fill="#C9B4F2" stroke="#6E5AB8" stroke-width="2.5"/><rect x="258" y="196" width="84" height="32" rx="6" fill="#EAF7EE" stroke="#2B2550" stroke-width="1.6"/>` + ad1T(300, 220, st.step >= 1 || st.done ? real : real, { s: 22, c: '#1E5A2A' }) + ad1T(300, 248, kd ? 'ขีด' : 'kg', { s: 12, c: '#3E2E80', th: 1 });
        C.forEach((v, j) => { const y = 92 + j * 66, on = st.g === v; s += `<g${st.ready ? '' : ` data-t="c${j}" class="ad1-tap"`}><rect x="420" y="${y - 26}" width="150" height="52" rx="14" fill="${on ? '#FFF0B8' : '#EEF6FF'}" stroke="${on ? '#E5A92E' : '#2F7BC0'}" stroke-width="${on ? 3.5 : 2.5}"/>${ad1T(495, y + 7, `≈ ${v} ${U}`, { s: 17, c: '#1F5F94', th: 1 })}</g>`; });
        if (st.g != null) s += ad1T(495, 300, `คาดไว้ ${st.g} ${U}`, { s: 15, c: '#8A6400', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = C[+id.slice(1)]; if (v === far) return { bad: `${v} ${U} หนักเท่า${ref[0]} ${v} ${kd ? 'ก้อน' : 'ถุง'} — มากเกินไปสำหรับ${nm}` }; st.g = v; steps[1].ans = Math.abs(v - real); st.ready = true; },
      key: () => 'c' + C.indexOf(near[0]), solve(st) { st.g = near[0]; steps[1].ans = Math.abs(near[0] - real); st.ready = true; },
      steps, dots: () => [], doneMsg: st => `ถูกต้อง! ${nm}หนัก ${real} ${U} คาดไว้ ${st.g} → คลาดเคลื่อน ${Math.abs(st.g - real)} ${U}` }; },

  /* 1244 ส่งของเข้าตะกร้าหน่วย */
  c3wUnit(_i, _b, _m, r) { const lv = r.lv || 0, I = shuffle([0, 1, 2]).map(b => pick(J3W_UN.filter(x => x[2] === b))), last = I[2];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${I[st.k][0]} — ควรบอกน้ำหนักเป็นหน่วยใด แตะตะกร้า (${st.k + 1} / 3)` : st.done ? `${last[0]}หนักประมาณ ${last[3]}` : `${last[0]}หนักประมาณเท่าใด`,
      hint: st => !st.ready ? 'ของเบามาก → กรัม/ขีด · ของที่ยกได้ → กิโลกรัม · ของหนักมาก เช่น รถ ช้าง → ตัน' : `${last[0]}อยู่ในตะกร้า “${J3W_BIN[last[2]]}”`,
      draw(st) { let s = j3Bg({ trees: false });
        if (!st.ready) s += `<g class="tx-pop">${j3wArt(I[st.k][1], 300, 150, 110)}</g>` + ad1T(300, 176, I[st.k][0], { s: 18, th: 1 });
        else s += j3wArt(last[1], 300, 140, 96) + ad1T(300, 166, last[0], { s: 17, th: 1 });
        J3W_BIN.forEach((t, j) => { const x = 110 + j * 190; s += `<g${st.ready ? '' : ` data-t="b${j}" class="ad1-tap"`}><path d="M${x - 78} 214 H${x + 78} L${x + 64} 298 H${x - 64}Z" fill="${['#FFE6EE', '#E3F4FF', '#E8F5D8'][j]}" stroke="${['#E5487A', '#2F7BC0', '#4E9A3A'][j]}" stroke-width="3"/>${ad1T(x, 266, t, { s: 17, c: ['#B5345F', '#1F5F94', '#2E6B22'][j], th: 1 })}</g>`;
          I.slice(0, st.ready ? 3 : st.k).forEach((it, n) => { if (it[2] === j) s += j3wArt(it[1], x - 40 + n * 40, 226, 40); }); });
        return s; },
      tap(id, st) { if (st.ready) return; const b = +id.slice(1), it = I[st.k]; if (b !== it[2]) return { bad: `${it[0]}หนักประมาณ ${it[3]} — ไม่ใช่หน่วย${J3W_BIN[b]}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.ready = true; },
      key: st => 'b' + I[st.k][2], solve(st) { st.k = 3; st.ready = true; },
      steps: [{ ans: last[3], opts: shuffle([last[3], ...last[4]]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${last[0]}หนักประมาณ ${last[3]}` }; },

  /* 1245 ตาชั่งสองแขน */
  c3wBal(_i, _b, _m, r) { const lv = r.lv || 0, M = [{ L: 1000, w: 100, lt: '1 กก.', wt: '1 ขีด', q: '1 กิโลกรัม เท่ากับกี่ขีด', ans: 10, u: 'ขีด', why: '1 กก. = 10 ขีด' }, { L: 3000, w: 500, lt: '3 กก.', wt: '500 ก.', q: '3 กิโลกรัม เท่ากับกี่กรัม', ans: 3000, u: 'กรัม', why: '1 กก. = 1,000 กรัม → 3 กก. = 3,000 กรัม' }, { L: 2000, w: 500, lt: '2 ตัน', wt: '500 กก.', q: '2 ตัน เท่ากับกี่กิโลกรัม', ans: 2000, u: 'กิโลกรัม', why: '1 ตัน = 1,000 กก. → 2 ตัน = 2,000 กก.' }][lv], N = M.L / M.w;
    return { ready: false, init(st) { st.n = 0; },
      ask: st => !st.ready ? `ใส่${lv === 2 ? 'กระสอบ' : 'ตุ้ม'} ${M.wt} ทางขวาจนตาชั่งสมดุลกับ ${M.lt}` : st.done ? M.why : `${M.lt} = ตุ้ม ${M.wt} ${N} ลูก — ${M.q}`,
      hint: st => !st.ready ? 'ตาชั่งเอียงลงข้างที่หนักกว่า · คานตรงพอดี = หนักเท่ากัน' : M.why,
      draw(st) { const R = st.n * M.w, ang = Math.max(-14, Math.min(14, (R - M.L) / M.L * 18)), big = lv === 2 ? `<rect x="-34" y="-46" width="68" height="44" rx="8" fill="#B07A44" stroke="#6B3E12" stroke-width="2"/>` + ad1T(0, -18, M.lt, { s: 15, c: '#fff', th: 1 }) : j3wBell(0, -2, 52, M.lt, '#5B6170');
        const sm = range(0, st.n - 1).map(j => { const c = j % 5, rr = Math.floor(j / 5); return lv === 2 ? `<rect x="${-56 + c * 23}" y="${-24 - rr * 22}" width="21" height="20" rx="4" fill="#D9B07A" stroke="#6B3E12" stroke-width="1.2"/>` : j3wBell(-48 + c * 24, -2 - rr * 26, 22, '', '#9AA3BC'); }).join('');
        let s = j3Bg({ trees: false }) + j3wBeam(ang, big, sm) + (st.ready ? qzTag(300, 316, `${M.lt} = ${M.wt} × ${N}`, { s: 16, ...QZ_GRN, w: 220, th: 1 }) : bvlBtn('add', 40, 292, 160, 42, `ใส่ ${M.wt}`, '#2F7BC0', 16) + bvlBtn('ok', 400, 292, 160, 42, 'สมดุลแล้ว', '#7E6ED6', 16));
        s += ad1T(300, 36, ang === 0 ? 'สมดุล!' : ang < 0 ? 'ข้างซ้ายหนักกว่า' : 'ข้างขวาหนักกว่า', { s: 15, c: ang === 0 ? '#1E9C70' : '#8A6400', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'add') { if (st.n >= N) return { bad: `ถ้าใส่อีกข้างขวาจะหนักกว่า ${M.lt}` }; st.n++; sfx.pop && sfx.pop(st.n % 8 + 2); return; } if (id === 'ok') { if (st.n !== N) return { bad: 'ตาชั่งยังเอียงอยู่ ยังไม่สมดุล' }; st.ready = true; } },
      key: st => st.n < N ? 'add' : 'ok', solve(st) { st.n = N; st.ready = true; },
      steps: [{ ans: fmt(M.ans), opts: j3Opts(M.ans, lv === 0 ? [100, 1000] : [M.ans / 10, M.ans * 10, M.ans / 1000 * 100]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${M.why}` }; },

  /* 1246 แตก / รวมตุ้มน้ำหนัก */
  c3wConv(_i, _b, _m, r) { const lv = r.lv || 0;
    if (lv === 2) { const k = rnd(1, 3), d = rnd(1, 9), h = rnd(0, 1) * 50, G = k * 1000 + d * 100 + h, n0 = k * 10 + d, ans = j3wKG(G);
      return { ready: false, init(st) { st.k = 0; },
        ask: st => !st.ready ? `${fmt(G)} กรัม = ? กก. ? กรัม — ตุ้ม 1 ขีด (100 กรัม) ครบ 10 ลูก แตะ “รวมเป็น 1 กก.”` : st.done ? `${fmt(G)} กรัม = ${ans}` : `${fmt(G)} กรัม เท่ากับเท่าใด`,
        hint: st => !st.ready ? '10 ขีด = 1,000 กรัม = 1 กิโลกรัม' : `${st.k} กก. กับ ${G - st.k * 1000} กรัม`,
        draw(st) { const left = n0 - st.k * 10; let s = j3Bg({ trees: false }) + `<rect x="20" y="20" width="560" height="184" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2"/>`;
          for (let j = 0; j < st.k; j++) s += j3wBell(70 + j * 74, 190, 60, '1 กก.', '#5B6170');
          for (let j = 0; j < left; j++) s += j3wBell(70 + st.k * 74 + (j % 12) * 34, 92 + Math.floor(j / 12) * 40, 28, '', '#9AA3BC');
          if (h) s += j3wBell(540, 190, 30, '50', '#B5BCD0');
          s += ad1T(300, 40, `ตุ้ม 1 ขีด เหลือ ${left} ลูก${h ? ' · ตุ้ม 50 กรัม 1 ลูก' : ''}`, { s: 14, c: '#5E5883', th: 1 });
          if (!st.ready) s += bvlBtn('grp', 120, 226, 200, 50, 'รวมเป็น 1 กก.', '#2F7BC0', 17) + bvlBtn('ok', 340, 226, 140, 50, 'เสร็จ', '#7E6ED6', 17); else s += qzTag(300, 250, `${st.k} กก. กับ ${G - st.k * 1000} กรัม`, { s: 17, ...QZ_GRN, w: 240, th: 1 });
          return s; },
        tap(id, st) { if (st.ready) return; const left = n0 - st.k * 10; if (id === 'grp') { if (left < 10) return { bad: `เหลือ ${left} ขีด ไม่ครบ 10 ขีด` }; st.k++; sfx.pop && sfx.pop(st.k + 3); return; } if (id === 'ok') { if (left >= 10) return { bad: 'ยังรวมได้อีก' }; st.ready = true; } },
        key: st => n0 - st.k * 10 >= 10 ? 'grp' : 'ok', solve(st) { st.k = k; st.ready = true; },
        steps: [{ ans, opts: j3lUniq(ans, [j3wKG(G - 1000 + 100 * 0 + (k * 100 > 0 ? 0 : 0)).replace(/^/, '') === ans ? '' : `${n0} กก. ${h} กรัม`, `${k} กก. ${d} กรัม`, `${k * 10} กก. ${d * 100 + h} กรัม`, j3wKG(G + 1000)]), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(G)} กรัม = ${ans}` }; }
    const tk = lv === 1, k = tk ? rnd(2, 6) : rnd(2, 5), d = tk ? rnd(1, 9) * (rnd(0, 1) ? 10 : 1) + (rnd(0, 1) ? 0 : 100) : rnd(1, 9), tot = tk ? k * 1000 + d : k * 10 + d, U = tk ? ['ตัน', 'กก.', 'กิโลกรัม'] : ['กก.', 'ขีด', 'ขีด'];
    return { ready: false, init(st) { st.b = 0; },
      ask: st => !st.ready ? `${k} ${U[0]} ${fmt(d)} ${U[1]} = ? ${U[2]} — แตะตุ้ม${U[0]}ทีละลูก เพื่อแตกเป็น${tk ? ' 1,000 กก.' : ' 10 ขีด'}` : st.done ? `${k} ${U[0]} ${fmt(d)} ${U[1]} = ${fmt(tot)} ${U[2]}` : `รวมทั้งหมดกี่${U[2]}`,
      hint: st => !st.ready ? (tk ? '1 ตัน = 1,000 กิโลกรัม' : '1 กิโลกรัม = 10 ขีด') : `${st.b} × ${tk ? '1,000' : '10'} + ${fmt(d)}`,
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="20" y="20" width="560" height="214" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2"/>`;
        for (let j = st.b; j < k; j++) s += `<g${st.ready ? '' : ` data-t="w${j}" class="ad1-tap"`}>${tk ? `<rect x="${42 + (j - st.b) * 72}" y="140" width="64" height="58" rx="8" fill="#5B6170" stroke="#2B2550" stroke-width="2"/>` + ad1T(74 + (j - st.b) * 72, 176, '1 ตัน', { s: 15, c: '#fff', th: 1 }) : j3wBell(74 + (j - st.b) * 72, 200, 62, '1 กก.', '#5B6170')}</g>`;
        const x0 = 42 + (k - st.b) * 72 + 10;
        for (let j = 0; j < st.b; j++) s += tk ? `<rect x="${x0 + j * 70}" y="150" width="64" height="48" rx="6" fill="#D9B07A" stroke="#6B3E12" stroke-width="1.6"/>` + ad1T(x0 + 32 + j * 70, 180, '1,000 กก.', { s: 11, c: '#4A2E10', th: 1 }) : range(0, 9).map(t => j3wBell(x0 + j * 92 + (t % 5) * 17, 160 + Math.floor(t / 5) * 30, 16, '', '#9AA3BC')).join('');
        s += tk ? `<rect x="460" y="60" width="96" height="40" rx="6" fill="#E8C66A" stroke="#9A7A2A" stroke-width="1.6"/>` + ad1T(508, 86, `${fmt(d)} กก.`, { s: 14, c: '#6B3E12', th: 1 }) : range(0, d - 1).map(t => j3wBell(440 + (t % 5) * 26, 78 + Math.floor(t / 5) * 32, 20, '', '#C7CCDB')).join('') + ad1T(500, 46, `${d} ขีด`, { s: 13, c: '#5E5883', th: 1 });
        if (!st.ready) s += bvlBtn('ok', 230, 262, 140, 48, 'เสร็จ', '#7E6ED6', 17); else s += qzTag(300, 286, `${st.b} ${U[0]} = ${fmt(st.b * (tk ? 1000 : 10))} ${U[2]}`, { s: 16, ...QZ_GRN, w: 230, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id[0] === 'w') { st.b++; sfx.pop && sfx.pop(st.b + 3); return; } if (id === 'ok') { if (st.b < k) return { bad: `ยังมีตุ้ม${U[0]}ที่ยังไม่ได้แตกอีก ${k - st.b} ลูก` }; st.ready = true; } },
      key: st => st.b < k ? 'w' + st.b : 'ok', solve(st) { st.b = k; st.ready = true; },
      steps: [{ ans: fmt(tot), opts: j3Opts(tot, tk ? [k * 100 + d, k * 1000 + d * 10, k + d].filter(x => x !== tot) : [k + d, k * 100 + d, k * 10]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${k} ${U[0]} = ${fmt(k * (tk ? 1000 : 10))} ${U[2]} รวมกับ ${fmt(d)} = ${fmt(tot)} ${U[2]}` }; },

  /* 1247 ตาชั่งเทียบทีละคู่ */
  c3wPair(_i, _b, _m, r) { const lv = r.lv || 0; let V;
    do { const k = rnd(2, 5); V = [k * 1000 + rnd(1, 9) * 100, k * 1000 + rnd(1, 9) * 100 + rnd(1, 9) * 10, k * 1000 + rnd(1, 9) * 100]; if (lv === 2) { const t = rnd(1, 4); V = [t * 1000 + rnd(1, 9) * 100, t * 1000 + rnd(1, 9) * 10, t * 1000 + rnd(1, 9) * 100 + rnd(1, 9)]; } } while (new Set(V).size < 3 || Math.min(Math.abs(V[0] - V[1]), Math.abs(V[1] - V[2]), Math.abs(V[0] - V[2])) < 20);
    const NM = ['ถุง ก', 'ถุง ข', 'ถุง ค'], LB = lv === 2 ? [j3wTK(V[0]), `${fmt(V[1])} กก.`, j3wTK(V[2])] : lv === 1 ? [j3wKD(V[0]), `${fmt(V[1])} กรัม`, j3wKG(V[2])] : [j3wKG(V[0]), j3wKG(V[1]), `${fmt(V[2])} กรัม`], PR = [[0, 1], [1, 2], [0, 2]], ORD = [0, 1, 2].sort((a, b) => V[b] - V[a]), U = lv === 2 ? 'กก.' : 'กรัม', ordS = o => o.map(i => NM[i]).join(' > ');
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(ordS), right = ordS(ORD);
    return { ready: false, init(st) { st.p = 0; st.res = []; },
      ask: st => !st.ready ? `เทียบ ${NM[PR[st.p][0]]} กับ ${NM[PR[st.p][1]]} — แตะจานข้างที่หนักกว่า (คู่ที่ ${st.p + 1} / 3)` : st.done ? right : 'เรียงจากหนักไปเบาได้อย่างไร',
      hint: st => !st.ready ? `เปลี่ยนเป็น${U}: ${PR[st.p].map(i => `${LB[i]} = ${fmt(V[i])} ${U}`).join(' · ')}` : st.res.join(' · '),
      draw(st) { const p = st.ready ? null : PR[st.p], last = st.ready ? PR[2] : st.p ? PR[st.p - 1] : null; let s = j3Bg({ trees: false });
        const bag = (i, sz) => `<path d="M${-sz * .5} 0 q-4 ${-sz * .8} ${sz * .2} ${-sz} h${sz * .6} q${sz * .24} ${sz * .2} ${sz * .2} ${sz}z" fill="#E8D3A6" stroke="#9A7A4A" stroke-width="2"/>` + ad1T(0, -sz * .45, NM[i].slice(-1), { s: sz * .32, c: '#6B3E12' });
        if (p) s += j3wBeam(0, bag(p[0], 56), bag(p[1], 56), { idL: 'L', idR: 'R', cx: 250, hw: 150 }) + ad1T(100, 230, LB[p[0]], { s: 15, th: 1 }) + ad1T(400, 230, LB[p[1]], { s: 15, th: 1 });
        else s += j3wBeam(V[last[0]] > V[last[1]] ? -10 : 10, bag(last[0], 56), bag(last[1], 56), { cx: 250, hw: 150 });
        s += `<rect x="440" y="30" width="146" height="${st.res.length * 34 + 40}" rx="12" fill="#FFFDF6" stroke="#C9C3E3" stroke-width="2"/>` + ad1T(513, 52, 'ผลการชั่ง', { s: 13, c: '#5E5883', th: 1 }) + st.res.map((t, j) => ad1T(513, 82 + j * 34, t, { s: 15, c: '#1E7A58', th: 1 })).join('');
        return s; },
      tap(id, st) { if (st.ready) return; const p = PR[st.p], hv = V[p[0]] > V[p[1]] ? 'L' : 'R'; if (id !== hv) return { bad: `${LB[p[0]]} = ${fmt(V[p[0]])} ${U} · ${LB[p[1]]} = ${fmt(V[p[1]])} ${U}` }; st.res.push(V[p[0]] > V[p[1]] ? `${NM[p[0]].slice(-1)} > ${NM[p[1]].slice(-1)}` : `${NM[p[1]].slice(-1)} > ${NM[p[0]].slice(-1)}`); st.p++; sfx.pop && sfx.pop(st.p + 3); if (st.p === 3) st.ready = true; },
      key: st => V[PR[st.p][0]] > V[PR[st.p][1]] ? 'L' : 'R', solve(st) { st.res = PR.map(p => V[p[0]] > V[p[1]] ? `${NM[p[0]].slice(-1)} > ${NM[p[1]].slice(-1)}` : `${NM[p[1]].slice(-1)} > ${NM[p[0]].slice(-1)}`); st.p = 3; st.ready = true; },
      steps: [{ ans: right, opts: j3lUniq(right, shuffle(perms.filter(x => x !== right))), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${ORD.map(i => `${NM[i]} ${fmt(V[i])} ${U}`).join(' > ')}` }; },

  /* 1248 ตั้งบวก / ลบสองหน่วย */
  c3wAdd(_i, _b, _m, r) { const lv = r.lv || 0, op = lv === 1 || (lv === 2 && rnd(0, 1)) ? '−' : '+', U = lv === 0 ? ['กก.', 'ขีด', 10] : lv === 1 ? ['กก.', 'กรัม', 1000] : ['ตัน', 'กก.', 1000], R = U[2];
    let A0, A1, B0, B1; do { A0 = lv === 0 ? rnd(12, 58) : rnd(5, 40); B0 = rnd(2, A0 - 2); A1 = rnd(1, R - 1); B1 = rnd(1, R - 1); } while (op === '+' ? A1 + B1 <= R : A1 >= B1);
    return j3lColG(U, A0, A1, B0, B1, op, s => s + (lv === 2 ? j3wArt('elephant', 535, 290, 80) : p1Art('kg1', 535, 290, 56))); },

  /* 1249 เกวียนขนถุง (คูณ) / แบ่งข้าวสาร (หาร) */
  c3wCart(_i, _b, _m, r) { const lv = r.lv || 0;
    if (lv === 2) { const n = rnd(2, 4), q = rnd(11, 29), T = q * n, f = x => j3lU2(Math.floor(x / 10), x % 10, 'กก.', 'ขีด');
      return { ready: true,
        ask: st => st.done ? `คนละ ${f(q)}` : st.step === 0 ? `ข้าวสาร ${f(T)} แบ่งให้ ${n} บ้านเท่า ๆ กัน — ขั้นแรก เปลี่ยนเป็นขีด` : st.step === 1 ? `${T} ÷ ${n} = ? ขีด` : `${q} ขีด เท่ากับเท่าใด`,
        hint: st => st.step === 0 ? `${Math.floor(T / 10)} กก. = ${Math.floor(T / 10) * 10} ขีด บวกอีก ${T % 10} ขีด` : st.step === 1 ? `${n} × ? = ${T}` : '10 ขีด = 1 กก.',
        draw(st) { let s = j3Bg() + qzTag(300, 48, `ข้าวสาร ${f(T)} แบ่ง ${n} บ้าน`, { s: 19, ...QZ_BLU, w: 330, th: 1 }) + p1Art('kg1', 300, 170, 90);
          for (let j = 0; j < n; j++) { const x = 300 - (n - 1) * 70 + j * 140; s += p1Art('house', x, 290, 70) + (st.done ? ad1T(x, 220, f(q), { s: 14, c: '#1E7A58', th: 1 }) : ''); }
          return s; },
        steps: [{ ans: T, opts: [...new Set([T, Math.floor(T / 10) + T % 10, Math.floor(T / 10) * 100 + T % 10, T + 10])].slice(0, 4).sort((a, b) => a - b) }, { ans: q, opts: [...new Set([q, q + 1, q - 1, q + 10])].sort((a, b) => a - b) }, { ans: f(q), opts: j3lUniq(f(q), [j3lU2(q % 10, Math.floor(q / 10), 'กก.', 'ขีด'), `${q} กก.`, f(q + 10)]), wide: true }],
        dots: () => [], doneMsg: () => `ถูกต้อง! ${f(T)} = ${T} ขีด ÷ ${n} = ${q} ขีด = ${f(q)}` }; }
    const n = rnd(3, 5), kg = lv === 1, U = kg ? ['กก.', 'กรัม', 1000] : ['กก.', 'ขีด', 10]; let a, b; do { a = rnd(1, 4); b = kg ? rnd(2, 9) * 100 + rnd(0, 1) * 50 : rnd(3, 9); } while (b * n < U[2]);
    const p = a * U[2] + b, T = p * n, f = v => j3lU2(Math.floor(v / U[2]), v % U[2], U[0], U[1]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ถุงละ ${f(p)} ยกขึ้นเกวียน ${n} ถุง — แตะ “ยกขึ้น” ทีละถุงแล้วแตะ “ครบ”` : st.done ? `${f(p)} × ${n} = ${f(T)}` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : 'หนักรวมเท่าไร',
      hint: st => !st.ready ? `ยก ${n} ถุง` : st.step === 0 ? `หนักเท่ากัน ${n} ถุง → คูณ` : `${U[1]}: ${b} × ${n} = ${fmt(b * n)} = ${f(b * n)} → ทด · ${U[0]}: ${a} × ${n} + ${Math.floor(b * n / U[2])}`,
      draw(st) { let s = j3Bg({ trees: false }) + qzTag(300, 42, `ถุงละ ${f(p)}`, { s: 18, ...QZ_BLU, w: 230, th: 1 }) + `<rect x="150" y="170" width="300" height="56" rx="8" fill="#B07A44" stroke="#6B3E12" stroke-width="3"/><circle cx="200" cy="240" r="26" fill="#7A5F44" stroke="#3E2E20" stroke-width="3"/><circle cx="400" cy="240" r="26" fill="#7A5F44" stroke="#3E2E20" stroke-width="3"/>`;
        for (let j = 0; j < st.k; j++) s += `<path d="M${180 + j * 58} 170 q-6 -40 6 -50 h34 q12 10 6 50z" fill="#E8D3A6" stroke="#9A7A4A" stroke-width="2"/>` + ad1T(200 + j * 58 + 3, 152, j + 1, { s: 14, c: '#6B3E12' });
        for (let j = st.k; j < n; j++) s += `<path d="M${40 + (j - st.k) * 26} 300 q-4 -26 4 -32 h20 q8 6 4 32z" fill="#E8D3A6" stroke="#9A7A4A" stroke-width="1.6"/>`;
        if (!st.ready) s += bvlBtn('add', 250, 276, 150, 48, 'ยกขึ้น', '#2F7BC0', 18) + bvlBtn('fin', 420, 276, 130, 48, 'ครบ', '#7E6ED6', 18); else s += qzTag(300, 296, st.done ? f(T) : `${n} ถุง = ?`, { s: 17, ...QZ_GRN, w: 200 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'add') { if (st.k >= n) return { bad: `ครบ ${n} ถุงแล้ว` }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; } if (id === 'fin') { if (st.k < n) return { bad: `ยังยกไม่ครบ ${n} ถุง` }; st.ready = true; } },
      key: st => st.k < n ? 'add' : 'fin', solve(st) { st.k = n; st.ready = true; },
      steps: [{ ans: `${f(p)} × ${n}`, opts: shuffle([`${f(p)} × ${n}`, `${f(p)} + ${n}`, `${f(p)} ÷ ${n}`]), wide: true }, { ans: f(T), opts: j3lUniq(f(T), [j3lU2(a * n, b * n, U[0], U[1]), f(T + U[2]), f(T - U[2])]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${f(p)} × ${n} = ${f(T)}` }; },

  /* 1250 โจทย์บวกลบ */
  c3wBuy(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM), f = j3wKD; let a, b, c, story, sent, w, ans, aw, bars;
    if (lv === 0) { a = rnd(1, 4) * 1000 + rnd(1, 9) * 100; b = rnd(1, 4) * 1000 + rnd(1, 9) * 100; while ((a % 1000) + (b % 1000) < 1000) b += 100; story = [`${nm}ซื้อหมู ${f(a)} และไก่ ${f(b)}`, 'ซื้อเนื้อสัตว์รวมกันหนักเท่าไร']; sent = `${f(a)} + ${f(b)}`; w = [`${f(a)} − ${f(b)}`, `${f(a)} × ${f(b)}`]; ans = f(a + b); aw = [j3lU2(Math.floor(a / 1000) + Math.floor(b / 1000), (a % 1000 + b % 1000) / 100, 'กก.', 'ขีด'), f(a + b + 1000), f(a + b - 100)]; bars = [a, b, 'รวม ?']; }
    else if (lv === 1) { a = rnd(6, 15) * 1000 + rnd(1, 4) * 100; b = rnd(2, 5) * 1000 + rnd(5, 9) * 100; story = [`ร้านมีข้าวสาร ${f(a)} ขายไป ${f(b)}`, 'เหลือข้าวสารเท่าไร']; sent = `${f(a)} − ${f(b)}`; w = [`${f(a)} + ${f(b)}`, `${f(b)} − ${f(a)}`]; ans = f(a - b); aw = [j3lU2(Math.floor(a / 1000) - Math.floor(b / 1000), (b % 1000 - a % 1000) / 100, 'กก.', 'ขีด'), f(a - b + 1000), f(a - b + 100)]; bars = [a, b, 'เหลือ ?']; }
    else { a = rnd(5, 9) * 1000 + rnd(1, 9) * 100; b = rnd(1, 4) * 1000 + rnd(1, 9) * 100; c = rnd(2, 6) * 1000 + rnd(1, 9) * 100; while (c >= a + b) c -= 1000; story = [`แม่มีน้ำตาล ${f(a)} ซื้อเพิ่ม ${f(b)}`, `ใช้ทำขนมไป ${f(c)} เหลือน้ำตาลเท่าไร`]; sent = `${f(a)} + ${f(b)} − ${f(c)}`; w = [`${f(a)} − ${f(b)} + ${f(c)}`, `${f(a)} + ${f(b)} + ${f(c)}`]; ans = f(a + b - c); aw = [f(a + b + c), f(a - b + c), f(a + b - c + 1000)]; bars = [a, b, c]; }
    return { ready: true,
      ask: st => st.done ? `ตอบ ${ans}` : st.step === 0 ? `${story.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 0 ? 'รวมกัน → บวก' : lv === 1 ? 'ขายไป เหลือ → ลบ' : 'ซื้อเพิ่ม → บวก · ใช้ไป → ลบ') : 'ตั้งหน่วยให้ตรงกัน เริ่มที่ขีด ครบ 10 ขีดทด 1 กก.',
      draw(st) { let s = j3Bg() + bmzStory(story, 10); if (st.step >= 1 || st.done) { const tot = lv === 2 ? a + b : lv === 1 ? a : a + b, W = 440, x0 = 80, X = v => v / tot * W;
          if (lv === 0) s += `<rect x="${x0}" y="150" width="${X(a)}" height="40" rx="6" fill="#F49AC1"/><rect x="${x0 + X(a)}" y="150" width="${X(b)}" height="40" rx="6" fill="#9CC9F2"/>` + ad1T(x0 + X(a) / 2, 176, f(a), { s: 13, th: 1 }) + ad1T(x0 + X(a) + X(b) / 2, 176, f(b), { s: 13, th: 1 });
          else if (lv === 1) s += `<rect x="${x0}" y="150" width="${X(a - b)}" height="40" rx="6" fill="#B9E6C9"/><rect x="${x0 + X(a - b)}" y="150" width="${X(b)}" height="40" rx="6" fill="#F7C6C6"/>` + ad1T(x0 + X(a - b) / 2, 176, 'เหลือ ?', { s: 13, th: 1 }) + ad1T(x0 + X(a - b) + X(b) / 2, 176, `ขาย ${f(b)}`, { s: 12, th: 1 });
          else s += `<rect x="${x0}" y="140" width="${X(a)}" height="34" rx="6" fill="#F49AC1"/><rect x="${x0 + X(a)}" y="140" width="${X(b)}" height="34" rx="6" fill="#9CC9F2"/><rect x="${x0 + W - X(c)}" y="186" width="${X(c)}" height="30" rx="6" fill="#F7C6C6"/>` + ad1T(x0 + X(a) / 2, 163, f(a), { s: 12, th: 1 }) + ad1T(x0 + X(a) + X(b) / 2, 163, f(b), { s: 12, th: 1 }) + ad1T(x0 + W - X(c) / 2, 207, `ใช้ ${f(c)}`, { s: 12, th: 1 });
          s += `<path d="M${x0} 232 H${x0 + W}" stroke="#5E5883" stroke-width="2"/>` + ad1T(300, 254, lv === 0 ? 'รวม ?' : `ทั้งหมด ${f(tot)}`, { s: 14, c: '#5E5883', th: 1 }); }
        else s += p1Art('kg1', 300, 240, 90);
        return s; },
      steps: [{ ans: sent, opts: shuffle([sent, ...w]), wide: true, cls: 'bl-long' }, { ans, opts: j3lUniq(ans, aw), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${sent} = ${ans}` }; },

  /* 1251 โจทย์เปรียบเทียบ */
  c3wMore(_i, _b, _m, r) { const lv = r.lv || 0, tk = lv !== 1, A = tk ? ['ช้างพลาย', 'elephant'] : ['พี่ภูผา', 'kid1'], B = tk ? ['ช้างพัง', 'elephant'] : ['น้องน้ำฝน', 'girl'], f = tk ? j3wTK : j3wKD; let x, d;
    if (tk) { x = rnd(2, 4) * 1000 + rnd(1, 9) * 10 + rnd(1, 9) * 100; d = rnd(2, 8) * 100 + rnd(1, 9) * 10; } else { x = rnd(25, 40) * 1000 + rnd(1, 9) * 100; d = rnd(3, 9) * 1000 + rnd(1, 9) * 100; }
    const T = [{ s: [`${A[0]}หนัก ${f(x + d)} ${B[0]}หนัก ${f(x)}`, `${A[0]}หนักกว่า${B[0]}เท่าไร`], heavy: 0, sent: `${f(x + d)} − ${f(x)}`, w: [`${f(x + d)} + ${f(x)}`, `${f(x)} − ${f(x + d)}`], ans: f(d) },
      { s: [`${B[0]}หนัก ${f(x)} ${A[0]}หนักกว่า${B[0]} ${f(d)}`, `${A[0]}หนักเท่าไร`], heavy: 0, sent: `${f(x)} + ${f(d)}`, w: [`${f(x)} − ${f(d)}`, `${f(d)} − ${f(x)}`], ans: f(x + d) },
      { s: [`${B[0]}หนัก ${f(x)} เบากว่า${A[0]} ${f(d)}`, `${A[0]}หนักเท่าไร`], heavy: 0, sent: `${f(x)} + ${f(d)}`, w: [`${f(x)} − ${f(d)}`, `${f(d)} − ${f(x)}`], ans: f(x + d) }][lv];
    const aw = [f(x + d === d ? x : x), f(d), f(x + d), f(x - d > 0 ? x - d : x + 2 * d), f(x + d + (tk ? 1000 : 1000))].filter(v => v !== T.ans);
    return { ready: true,
      ask: st => st.done ? `ตอบ ${T.ans}` : st.step === 0 ? `${T.s.join(' ')} — ใครหนักกว่า (แตะในภาพได้)` : st.step === 1 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 2 ? `${B[0]}เบากว่า แปลว่า${A[0]}หนักกว่า` : `อ่านโจทย์ว่าใครหนักกว่า`) : st.step === 1 ? (lv === 0 ? 'หนักกว่าเท่าไร → มาก − น้อย' : 'หาตัวที่หนักกว่า → เอาน้ำหนักที่เบากว่ามาบวกส่วนที่หนักกว่า') : 'ตั้งหน่วยให้ตรงกัน เริ่มที่หน่วยเล็ก',
      draw(st) { let s = j3Bg() + bmzStory(T.s, 10); const big = st.step >= 1 || st.done;
        s += `<g${st.step === 0 ? ' data-t="pA" class="ad1-tap"' : ''}>${j3wArt(A[1], 180, 270, tk ? 120 : 96)}${ad1T(180, 296, A[0], { s: 15, th: 1 })}</g><g${st.step === 0 ? ' data-t="pB" class="ad1-tap"' : ''}>${j3wArt(B[1], 420, 270, tk ? 96 : 80)}${ad1T(420, 296, B[0], { s: 15, th: 1 })}</g>`;
        if (big) s += `<rect x="250" y="120" width="${100 + 0}" height="22" rx="5" fill="#F49AC1"/><rect x="250" y="148" width="70" height="22" rx="5" fill="#9CC9F2"/><path d="M320 148 h30 v22 h-30" fill="none" stroke="#C2185B" stroke-width="2" stroke-dasharray="4 3"/>` + ad1T(236, 136, tk ? 'พลาย' : 'ภูผา', { s: 12, a: 'end', th: 1 }) + ad1T(236, 164, tk ? 'พัง' : 'น้ำฝน', { s: 12, a: 'end', th: 1 }) + ad1T(380, 164, lv === 0 ? '?' : f(d), { s: 12, c: '#C2185B', a: 'start', th: 1 });
        return s; },
      tap(id, st) { if (st.step !== 0) return; return { pick: id === 'pA' ? A[0] : B[0] }; },
      steps: [{ ans: A[0], opts: [A[0], B[0]], wide: true }, { ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: T.ans, opts: j3lUniq(T.ans, aw), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} = ${T.ans}` }; },

  /* 1252 โจทย์คูณหาร */
  c3wBox(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM); let T;
    if (lv === 0) { const k = rnd(11, 25), n = rnd(3, 8); T = { s: [`มังคุดบรรจุลังละ ${k} กิโลกรัม`, `${n} ลัง หนักรวมกี่กิโลกรัม`], sent: `${k} × ${n}`, w: [`${k} + ${n}`, `${k} ÷ ${n}`], ans: `${k * n} กิโลกรัม`, aw: [`${k + n} กิโลกรัม`, `${k * n + 10} กิโลกรัม`, `${k * (n - 1)} กิโลกรัม`], pic: ['mangosteen', n] }; }
    else if (lv === 1) { const k = pick([2, 3, 4, 5]), n = rnd(6, 15), Tt = k * n; T = { s: [`${nm}มีข้าวสาร ${Tt} กิโลกรัม`, `แบ่งใส่ถุงละ ${k} กิโลกรัม ได้กี่ถุง`], sent: `${Tt} ÷ ${k}`, w: [`${Tt} × ${k}`, `${Tt} − ${k}`], ans: `${n} ถุง`, aw: [`${n + 1} ถุง`, `${Tt - k} ถุง`, `${n - 1} ถุง`], pic: ['kg1', Math.min(n, 10)] }; }
    else { const n = rnd(2, 4), q = rnd(3, 9), Tt = q * n; T = { s: [`เนื้อหมู ${j3lU2(Math.floor(Tt / 10), Tt % 10, 'กิโลกรัม', 'ขีด')} แบ่งให้ ${n} บ้านเท่า ๆ กัน`, 'ได้บ้านละกี่ขีด'], sent: `${Tt} ÷ ${n}`, w: [`${Math.floor(Tt / 10)} ÷ ${n}`, `${Tt} × ${n}`], ans: `${q} ขีด`, aw: [`${q + 1} ขีด`, `${q * 10} ขีด`, `${q + 10} ขีด`], pic: ['house', n] }; }
    return { ready: true,
      ask: st => st.done ? `ตอบ ${T.ans}` : st.step === 0 ? `${T.s.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 0 ? 'หนักเท่ากันหลายลัง → คูณ' : lv === 1 ? 'แบ่งเป็นถุงละเท่า ๆ กัน → หาร' : 'เปลี่ยนเป็นขีดก่อน แล้วหาร') : lv === 2 ? '1 กิโลกรัม = 10 ขีด' : 'คิดทีละขั้น',
      draw(st) { let s = j3Bg() + bmzStory(T.s, 10); const [e, n] = T.pic; const gap = e === 'house' ? 120 : 60; for (let j = 0; j < n; j++) { const x = 300 - (n - 1) * gap / 2 + j * gap; s += e === 'mangosteen' ? `<rect x="${x - 26}" y="196" width="52" height="40" rx="5" fill="#C98A4B" stroke="#6B3E12" stroke-width="2"/>` + p1Art(e, x, 196, 30) : p1Art(e, x, 260, e === 'house' ? 80 : 50); }
        return s; },
      steps: [{ ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: T.ans, opts: j3lUniq(T.ans, T.aw), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} → ${T.ans}` }; }
});

/* ด่าน 1241–1252 */
[[1241, 'c3wSet', 'เติมข้าวสาร'], [1242, 'c3wPick', 'เลือกเครื่องชั่ง'], [1243, 'c3wGuess', 'คาดคะเนแล้วชั่ง'], [1244, 'c3wUnit', 'ตะกร้าหน่วยน้ำหนัก'], [1245, 'c3wBal', 'ตาชั่งสองแขน'], [1246, 'c3wConv', 'แตกตุ้มน้ำหนัก'], [1247, 'c3wPair', 'ชั่งทีละคู่'], [1248, 'c3wAdd', 'บวก ลบ น้ำหนัก'], [1249, 'c3wCart', 'เกวียนขนข้าว'], [1250, 'c3wBuy', 'โจทย์ซื้อขาย'], [1251, 'c3wMore', 'ใครหนักกว่า'], [1252, 'c3wBox', 'โจทย์คูณหารน้ำหนัก']].forEach(([id, kind, title]) => { const L = LESSONS_P3C10.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
