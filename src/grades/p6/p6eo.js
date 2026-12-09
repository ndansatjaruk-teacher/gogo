/* =========================================================
   v430 เกมภาพใหม่ ป.6 บทที่ 8 วงกลม (ด่าน 841–852) · คำนำหน้า k6o · ชนิดเกม c6o*
   แบบฝึกหัดเสริมท้ายด่านแบบ ป.1: บทนี้ไม่มีเกมเชาวน์เดิม → เกมใหม่ชุดเดียว 4 รอบ ระดับ 0 1 1 2 (k6tAttach ของ p6et.js)
   π = 22/7 เมื่อรัศมี (หรือเส้นผ่านศูนย์กลาง) หารด้วย 7 ลงตัว ไม่เช่นนั้น π = 3.14 (k6oPi)
   841 c6oPart   ทะเลสาบวงกลม: แตะจุดศูนย์กลาง / รัศมี / เส้นผ่านศูนย์กลาง (มีจุดและเส้นหลอก)
   842 c6oName   ป้ายชื่อ: แตะเส้นตามชื่อ (OA, CD …) → ชื่อวงกลม / ชนิดของเส้น
   843 c6oCon    สร้างวงกลมด้วยวงเวียน: แตะขั้นตอนตามลำดับ (กางเท่ารัศมี ไม่ใช่เส้นผ่านศูนย์กลาง)
   844 c6oRoll   ล้อ 3 ขนาด: แตะล้อที่กลิ้ง 1 รอบได้ระยะที่บอก → เส้นรอบวง ≈ 3.14 เท่าของเส้นผ่านศูนย์กลาง
   845 c6oCirc   แตะรัศมี/เส้นผ่านศูนย์กลาง + ขอบสระ → คลี่เส้นรอบวง → 2πr / πd / ย้อนหารัศมี
   846 c6oPizza  ตัดพิซซ่าให้ชิ้นเล็กแล้วเรียงสลับ → ใกล้สี่เหลี่ยมผืนผ้า πr × r
   847 c6oArea   แตะรัศมี (ไม่ใช่เส้นผ่านศูนย์กลาง) → π × r × r (ยาก: ย้อนหารัศมีจากพื้นที่)
   848 c6oShade  พื้นที่ส่วนที่แรเงา: แตะส่วนที่ต้องลบออก (ครึ่งวง วงแหวน สี่เหลี่ยมลบวงกลม)
   849 c6oWheel  ล้อจักรยานหมุนหลายรอบ → ระยะทาง (ยาก: ย้อนหาจำนวนรอบ)
   850 c6oLawn   เลือกสูตร: ปูหญ้า (π × r × r) หรือล้อมรั้ว (2 × π × r, π × d) → ค่าใช้จ่าย
   851 c6oTrack  ลู่วิ่ง = สี่เหลี่ยมผืนผ้า + ครึ่งวงกลม 2 ข้าง (รวมเป็น 1 วง) → พื้นที่ / ความยาวรอบรูป
   852 c6oSemi   สวนครึ่งวงกลม / เสี้ยววงกลม: แตะขอบทุกส่วน (ลืมเส้นผ่านศูนย์กลางไม่ได้) → ความยาวรอบรูป พื้นที่
   ไฟล์นี้อยู่หลัง p6ek.js · ใช้ตัวช่วยวาด k6t* ของ p6et.js
   ========================================================= */
const K6O_KINDS = ['c6oPart', 'c6oName', 'c6oCon', 'c6oRoll', 'c6oCirc', 'c6oPizza', 'c6oArea', 'c6oShade', 'c6oWheel', 'c6oLawn', 'c6oTrack', 'c6oSemi'];
K6O_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));

/* ---------- ตัวช่วยวงกลม ---------- */
const k6oPi = r => r % 7 === 0 ? { v: 22 / 7, t: '22/7' } : { v: 3.14, t: '3.14' };
const k6oR = v => Math.round(v * 100) / 100, k6oN = v => fmt(k6oR(v));
const k6oO = (a, wr) => { a = k6oR(a); if (Number.isInteger(a)) return k6tOI(a, wr.map(k6oR).filter(w => Number.isInteger(w))); return k5eO(k5eT(a), wr.map(k6oR).filter(w => w > 0 && w !== a).map(k5eT), 3); };
const k6oP = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
const k6oCirc = (cx, cy, r, f = '#DCEBFA', s = '#245A9C', w = 3, o = '') => `<circle cx="${k6tF(cx)}" cy="${k6tF(cy)}" r="${k6tF(r)}" fill="${f}" stroke="${s}" stroke-width="${w}"${o}/>`;
const k6oArc = (cx, cy, r, a0, a1, lead = 'M') => { const p = k6oP(cx, cy, r, a0), q = k6oP(cx, cy, r, a1); return `${lead}${k6tF(p[0])} ${k6tF(p[1])} A${k6tF(r)} ${k6tF(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 0 ${k6tF(q[0])} ${k6tF(q[1])}`; }; /* a0 < a1: ทวนเข็ม (y ขึ้น) */
const k6oDot = (p, c = '#5B3FB8', r = 5) => `<circle cx="${k6tF(p[0])}" cy="${k6tF(p[1])}" r="${r}" fill="${c}"/>`;
const k6oWheel = (cx, cy, r, rot = 0, c = '#3D7CC9', o = '') => { let s = `<g${o}><g transform="rotate(${k6tF(rot)} ${k6tF(cx)} ${k6tF(cy)})">` + k6oCirc(cx, cy, r, '#fff', '#2B2550', Math.max(3, r / 8)) + k6oCirc(cx, cy, r * .78, 'none', c, 2);
  for (let i = 0; i < 6; i++) { const p = k6oP(cx, cy, r * .78, i * 60); s += k6tSeg([cx, cy], p, c, 1.6); } return s + k6oDot([cx, cy], '#E5487A', Math.max(3, r / 9)) + `<circle cx="${k6tF(k6oP(cx, cy, r, 90)[0])}" cy="${k6tF(k6oP(cx, cy, r, 90)[1])}" r="${Math.max(3, r / 10)}" fill="#E5487A"/></g></g>`; };

Object.assign(AD1_GAMES, {
  /* 841 ทะเลสาบวงกลม: แตะจุดศูนย์กลาง รัศมี เส้นผ่านศูนย์กลาง */
  c6oPart: (_i, _b, _m, r) => { const lv = r.lv || 0, cx = 210, cy = 190, R = 104, rot = rnd(0, 359), A = d => rot + d;
    const rc = lv === 1 ? rnd(5, 19) / 2 : lv === 2 ? rnd(3, 9) + .5 : rnd(3, 9), O = [cx, cy], P1 = k6oP(cx, cy, 34, A(200)), Q1 = k6oP(cx, cy, 52, A(320));
    const SEG = { r1: [O, k6oP(cx, cy, R, A(20))], r2: [O, k6oP(cx, cy, R, A(140))], dm: [k6oP(cx, cy, R, A(80)), k6oP(cx, cy, R, A(260))], ch: [k6oP(cx, cy, R, A(165)), k6oP(cx, cy, R, A(235))], fr: [P1, k6oP(cx, cy, R, A(300))] };
    const TASK = lv === 0 ? ['center', 'radius'] : lv === 1 ? ['radius', 'diameter'] : ['center', 'diameter', 'radius'], REQ = { center: ['o'], radius: ['r1', 'r2'], diameter: ['dm'] }, ASK = { center: 'แตะจุดศูนย์กลาง', radius: 'แตะรัศมีทุกเส้น', diameter: 'แตะเส้นผ่านศูนย์กลาง' };
    const WHY = { p: 'จุดนี้ไม่ได้อยู่ตรงกลาง — จุดศูนย์กลางอยู่ห่างจากทุกจุดบนวงกลมเท่ากัน', q: 'จุดนี้ไม่ได้อยู่ตรงกลาง — จุดศูนย์กลางอยู่ห่างจากทุกจุดบนวงกลมเท่ากัน', ch: 'เส้นนี้ไม่ผ่านจุดศูนย์กลาง จึงไม่ใช่รัศมีหรือเส้นผ่านศูนย์กลาง', fr: 'เส้นนี้ไม่ได้เริ่มที่จุดศูนย์กลาง จึงไม่ใช่รัศมี', dm: 'นี่คือเส้นผ่านศูนย์กลาง (ผ่านจุดศูนย์กลาง ปลายทั้งสองอยู่บนวงกลม)', r1: 'นี่คือรัศมี — เส้นผ่านศูนย์กลางต้องผ่านจุดศูนย์กลางไปถึงอีกฝั่ง', r2: 'นี่คือรัศมี — เส้นผ่านศูนย์กลางต้องผ่านจุดศูนย์กลางไปถึงอีกฝั่ง', o: 'นี่คือจุดศูนย์กลาง — แตะที่เส้น' };
    const giveR = lv !== 1, val = giveR ? rc * 2 : rc, S = k6oO(val, giveR ? [rc, rc + 2, rc * 4] : [rc * 4, rc * 2, rc + 1]);
    return { ready: false, init(st) { st.ph = 0; st.on = []; st.got = []; st.t = ''; },
      ask: st => st.done ? (giveR ? `รัศมี ${k6oN(rc)} ซม. → เส้นผ่านศูนย์กลาง ${k6oN(rc * 2)} ซม.` : `เส้นผ่านศูนย์กลาง ${k6oN(rc * 2)} ซม. → รัศมี ${k6oN(rc)} ซม.`) : !st.ready ? ASK[TASK[st.ph]] : giveR ? `รัศมียาว ${k6oN(rc)} ซม. เส้นผ่านศูนย์กลางยาวกี่เซนติเมตร` : `เส้นผ่านศูนย์กลางยาว ${k6oN(rc * 2)} ซม. รัศมียาวกี่เซนติเมตร`,
      hint: st => !st.ready ? { center: 'จุดตรงกลางที่ห่างจากขอบวงกลมเท่ากันทุกทิศ', radius: 'รัศมี = เส้นจากจุดศูนย์กลางไปถึงวงกลม', diameter: 'เส้นผ่านศูนย์กลาง = เส้นที่ผ่านจุดศูนย์กลาง ปลายทั้งสองอยู่บนวงกลม' }[TASK[st.ph]] : giveR ? `เส้นผ่านศูนย์กลาง = 2 × รัศมี = 2 × ${k6oN(rc)}` : `รัศมี = เส้นผ่านศูนย์กลาง ÷ 2 = ${k6oN(rc * 2)} ÷ 2`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.got.includes(id) || st.on.includes(id);
        s += k6oCirc(cx, cy, R, '#BFE3F7', '#245A9C', 3.5);
        Object.entries(SEG).forEach(([id, [a, b]]) => { const on = has(id), bad = st.t === id; s += k6tSeg(a, b, on ? '#F08A24' : bad ? '#E5487A' : id === 'ch' || id === 'fr' ? '#7B61C9' : '#2B2550', on ? 5 : 2.6, on && J && [...st.on, ...st.got].slice(-1)[0] === id ? ' class="k5-in"' : ''); });
        if (giveR) s += k6kMid(SEG.r1[0], SEG.r1[1], `${k6oN(rc)} ซม.`, '#C2410C', 0, -6); else s += k6kMid(SEG.dm[0], SEG.dm[1], `${k6oN(rc * 2)} ซม.`, '#C2410C', 22, 0);
        [['o', O], ['p', P1], ['q', Q1]].forEach(([id, p]) => { s += k6oDot(p, has(id) ? '#1E9C70' : st.t === id ? '#E5487A' : '#2B2550', 6); });
        if (!st.ready) { Object.entries(SEG).forEach(([id, [a, b]]) => { if (id === 'dm') s += k6tHit(id, a, O, 20, 18) + k6tHit(id, O, b, 20, 18); else s += k6tHit(id, a, b, id[0] === 'r' ? 24 : 16, 18); }); [['o', O], ['p', P1], ['q', Q1]].forEach(([id, p]) => { s += k6tDot(id, p, 14); }); }
        s += k6Panel(['ส่วนของวงกลม', has('o') ? '✓ จุดศูนย์กลาง' : '', has('r1') && has('r2') ? '✓ รัศมี' : '', has('dm') ? '✓ เส้นผ่านศูนย์กลาง' : '', 'รัศมีทุกเส้นยาวเท่ากัน'], { c: ['', '#1E9C70', '#1E9C70', '#1E9C70', '#7890AC'], gap: 36, s: [15, 14, 14, 14, 12] });
        return s; },
      tap(id, st) { if (st.ready) return; const need = REQ[TASK[st.ph]]; if (st.on.includes(id)) return; st.t = id; if (!need.includes(id)) return { bad: TASK[st.ph] === 'center' && id !== 'p' && id !== 'q' ? 'แตะที่จุด ไม่ใช่เส้น' : WHY[id] };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === need.length) { st.got.push(...st.on); st.on = []; st.ph++; if (st.ph === TASK.length) st.ready = true; } },
      key: st => REQ[TASK[st.ph]].find(x => !st.on.includes(x)), solve(st) { st.got = TASK.flatMap(t => REQ[t]); st.on = []; st.ph = TASK.length; st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => giveR ? `ถูกต้อง! 2 × ${k6oN(rc)} = ${k6oN(rc * 2)} ซม.` : `ถูกต้อง! ${k6oN(rc * 2)} ÷ 2 = ${k6oN(rc)} ซม.` }; },

  /* 842 ป้ายชื่อ: แตะเส้นตามชื่อ */
  c6oName: (_i, _b, _m, r) => { const lv = r.lv || 0, cL = pick(['O', 'P', 'M', 'K']), L = shuffle(['A', 'B', 'C', 'D', 'E', 'F']), cx = 210, cy = 188, R = 104, rot = rnd(0, 359), A = d => rot + d;
    const PT = { [L[0]]: k6oP(cx, cy, R, A(30)), [L[1]]: k6oP(cx, cy, R, A(150)), [L[2]]: k6oP(cx, cy, R, A(95)), [L[3]]: k6oP(cx, cy, R, A(275)), [L[4]]: k6oP(cx, cy, R, A(200)), [L[5]]: k6oP(cx, cy, R, A(250)), [cL]: [cx, cy] };
    const SG = { ra: cL + L[0], rb: cL + L[1], dm: L[2] + L[3], ch: L[4] + L[5] }, TASK = lv === 0 ? ['ra', 'dm'] : lv === 1 ? ['dm', 'ch'] : ['rb', 'ch', 'ra'], seg = id => [PT[SG[id][0]], PT[SG[id][1]]];
    const S = lv === 0 ? k6tOT(`วงกลม ${cL}`, [`วงกลม ${L[0]}`, `วงกลม ${SG.dm}`]) : lv === 1 ? k6tOT('เส้นผ่านศูนย์กลาง', ['รัศมี', 'เส้นรอบวง']) : k6tOT(SG.ch, [SG.ra, SG.rb]);
    return { ready: false, init(st) { st.ph = 0; st.got = []; st.t = ''; },
      ask: st => st.done ? `วงกลม ${cL}: รัศมี ${SG.ra} ${SG.rb} · เส้นผ่านศูนย์กลาง ${SG.dm}` : !st.ready ? `แตะเส้น ${SG[TASK[st.ph]]}` : lv === 0 ? 'วงกลมนี้เรียกชื่อว่าอะไร' : lv === 1 ? `${SG.dm} เป็นส่วนใดของวงกลม ${cL}` : `ข้อใด “ไม่ใช่” รัศมีของวงกลม ${cL}`,
      hint: st => !st.ready ? `หาเส้นที่ปลายทั้งสองเป็นจุด ${SG[TASK[st.ph]][0]} และจุด ${SG[TASK[st.ph]][1]}` : lv === 0 ? 'เรียกชื่อวงกลมตามจุดศูนย์กลาง' : lv === 1 ? `${SG.dm} ผ่านจุด ${cL} และปลายทั้งสองอยู่บนวงกลม` : `รัศมีต้องมีปลายข้างหนึ่งที่จุด ${cL}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        s += k6oCirc(cx, cy, R, '#F3F8FD', '#245A9C', 3);
        Object.keys(SG).forEach(id => { const [a, b] = seg(id), on = st.got.includes(id), bad = st.t === id; s += k6tSeg(a, b, on ? '#F08A24' : bad ? '#E5487A' : '#2B2550', on ? 5 : 2.6, on && J && st.got.slice(-1)[0] === id ? ' class="k5-in"' : ''); });
        Object.entries(PT).forEach(([t, p]) => { const u = t === cL ? [.7, .7] : k6tU([cx, cy], p); s += k6oDot(p, t === cL ? '#E5487A' : '#2B2550', 5) + k6tTx(p[0] + u[0] * 18, p[1] + u[1] * 18 + 5, t, { s: 16, c: t === cL ? '#E5487A' : '#5B3FB8' }); });
        if (!st.ready) Object.keys(SG).forEach(id => { const [a, b] = seg(id); if (id === 'dm') s += k6tHit(id, a, [cx, cy], 22, 18) + k6tHit(id, [cx, cy], b, 22, 18); else s += k6tHit(id, a, b, 22, 18); });
        s += k6Panel(['ชื่อเส้นตามจุดปลาย', ...TASK.map((t, i) => st.got.includes(t) || st.ready ? `✓ ${SG[t]}` : i === st.ph ? `→ ${SG[t]}` : SG[t])], { c: ['', '#1E9C70', '#1E9C70', '#1E9C70'], gap: 40, s: [14, 18, 18, 18] });
        return s; },
      tap(id, st) { if (st.ready || st.got.includes(id)) return; st.t = id; const want = TASK[st.ph]; if (id !== want) return { bad: `นั่นคือ ${SG[id]} — หาเส้นที่ปลายเป็นจุด ${SG[want][0]} และจุด ${SG[want][1]}` };
        st.got.push(id); st.t = ''; st.ph++; k5Mk(st); sfx.pop && sfx.pop(5 + st.ph); if (st.ph === TASK.length) st.ready = true; },
      key: st => TASK[st.ph], solve(st) { st.got = TASK.slice(); st.ph = TASK.length; st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => lv === 0 ? `ถูกต้อง! วงกลมที่มีจุด ${cL} เป็นจุดศูนย์กลาง เรียกว่า วงกลม ${cL}` : lv === 1 ? `ถูกต้อง! ${SG.dm} ผ่านจุด ${cL} จึงเป็นเส้นผ่านศูนย์กลาง` : `ถูกต้อง! ${SG.ch} ไม่ได้เริ่มที่จุด ${cL} จึงไม่ใช่รัศมี` }; },

  /* 843 สร้างวงกลมด้วยวงเวียน */
  c6oCon: (_i, _b, _m, r) => { const lv = r.lv || 0, cx = 210, cy = 170; let ORD, TXT, DX = {}, rr, r2 = 0, S;
    if (lv < 2) { rr = lv === 0 ? pick([2, 2.5, 3, 3.5, 4]) : pick([5, 6, 7, 8]) / 2; ORD = ['pt', 'open', 'spin']; TXT = { pt: 'กำหนดจุดศูนย์กลาง O', open: `กางวงเวียน ${k6oN(rr)} ซม.`, spin: 'หมุนวงเวียนรอบจุด O' };
      DX.dx = [`กางวงเวียน ${k6oN(rr * 2)} ซม.`, lv === 0 ? `รัศมี ${k6oN(rr)} ซม. ต้องกางวงเวียน ${k6oN(rr)} ซม. (เท่ารัศมี)` : `เส้นผ่านศูนย์กลาง ${k6oN(rr * 2)} ซม. ต้องกางเท่ารัศมี = ${k6oN(rr * 2)} ÷ 2`];
      S = lv === 0 ? k6oO(rr * 2, [rr, rr + 2, rr * 3]) : k6oO(rr, [rr * 2, rr + 1, rr * 4]); }
    else { rr = pick([1.5, 2, 2.5]); r2 = rr + pick([1, 1.5]); ORD = ['pt', 'open', 'spin', 'open2', 'spin2']; TXT = { pt: 'กำหนดจุดศูนย์กลาง O', open: `กางวงเวียน ${k6oN(rr)} ซม.`, spin: 'หมุนวงเวียน (วงที่ 1)', open2: `กางวงเวียน ${k6oN(r2)} ซม.`, spin2: 'หมุนวงเวียน (วงที่ 2)' }; S = k6oO(r2 - rr, [r2 + rr, r2, rr]); }
    const IDS = shuffle([...ORD, ...Object.keys(DX)]), k = Math.min(30, 100 / Math.max(rr, r2)), MISS = { pt: 'ต้องกำหนดจุดศูนย์กลางก่อน', open: 'ต้องกางวงเวียนให้ได้ระยะเท่ารัศมีก่อน', spin: 'หมุนวงเวียนวงแรกให้เสร็จก่อน', open2: 'กางวงเวียนสำหรับวงที่ 2 ก่อน', spin2: '' };
    return { ready: false, init(st) { st.d = {}; st.t = ''; },
      ask: st => st.done ? (lv < 2 ? `วงกลมรัศมี ${k6oN(rr)} ซม. เส้นผ่านศูนย์กลาง ${k6oN(rr * 2)} ซม.` : `วงกลม 2 วงมีจุดศูนย์กลางร่วมกัน รัศมีต่างกัน ${k6oN(r2 - rr)} ซม.`) : !st.ready ? (lv === 0 ? `สร้างวงกลม O รัศมี ${k6oN(rr)} ซม.` : lv === 1 ? `สร้างวงกลม O เส้นผ่านศูนย์กลาง ${k6oN(rr * 2)} ซม.` : `สร้างวงกลม 2 วง จุดศูนย์กลาง O ร่วมกัน รัศมี ${k6oN(rr)} ซม. และ ${k6oN(r2)} ซม.`) + ' — แตะปุ่มตามลำดับ' : lv === 0 ? 'วงกลมนี้มีเส้นผ่านศูนย์กลางยาวกี่เซนติเมตร' : lv === 1 ? 'กางวงเวียนกว้างกี่เซนติเมตร (รัศมี)' : 'รัศมีของวงกลมสองวงต่างกันกี่เซนติเมตร',
      hint: st => !st.ready ? 'จุดศูนย์กลาง → กางวงเวียนเท่ารัศมี → หมุนวงเวียน' : lv === 0 ? `2 × ${k6oN(rr)}` : lv === 1 ? `${k6oN(rr * 2)} ÷ 2` : `${k6oN(r2)} − ${k6oN(rr)}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), d = st.d, an = id => J && st.last === id ? ' class="k5-in"' : '';
        s += `<rect x="60" y="292" width="300" height="16" rx="3" fill="#FFF6D6" stroke="#C98612" stroke-width="1.5"/>`; for (let t = 0; t <= 10; t++) s += `<path d="M${60 + t * 30} 292 v${t % 2 ? 5 : 9}" stroke="#C98612"/>` + (t % 2 ? '' : ad1T(60 + t * 30, 306, t / 2, { s: 9, c: '#C98612' }));
        if (d.pt) s += k6oDot([cx, cy], '#E5487A', 6) + k6tTx(cx + 12, cy - 8, 'O', { s: 15, c: '#E5487A', a: 'start' });
        const legs = (rad, cl) => `<g${an(cl)}><path d="M${cx} ${cy} L${k6tF(cx + rad * k / 2)} ${cy - 46} L${k6tF(cx + rad * k)} ${cy}" fill="none" stroke="#7890AC" stroke-width="3"/>${k6tSeg([cx, cy + 12], [cx + rad * k, cy + 12], '#C2410C', 2)}${k6tTx(cx + rad * k / 2, cy + 30, `${k6oN(rad)} ซม.`, { s: 12, c: '#C2410C', th: 1 })}</g>`;
        if (d.spin) s += `<g${an('spin')}>${k6oCirc(cx, cy, rr * k, 'none', '#3D7CC9', 3)}</g>`; if (d.spin2) s += `<g${an('spin2')}>${k6oCirc(cx, cy, r2 * k, 'none', '#1E9C70', 3)}</g>`;
        if (d.open && !d.spin) s += legs(rr, 'open'); if (d.open2 && !d.spin2) s += legs(r2, 'open2');
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF'); const hb = lv === 2 ? 44 : 52, gp = lv === 2 ? 49 : 60;
        IDS.forEach((id, i) => { s += k6tBtn(id, 410, 70 + i * gp, 174, hb, DX[id] ? DX[id][0] : TXT[id], !!d[id], st.t === id ? '#E5487A' : '#2F7BC0', 13); });
        return s; },
      tap(id, st) { if (st.ready || st.d[id]) return; st.t = id; if (DX[id]) return { bad: DX[id][1] }; const miss = ORD.slice(0, ORD.indexOf(id)).find(x => !st.d[x]); if (miss) return { bad: MISS[miss] };
        st.d[id] = true; st.last = id; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(4 + ORD.indexOf(id)); if (ORD.every(x => st.d[x])) st.ready = true; },
      key: st => ORD.find(x => !st.d[x]), solve(st) { ORD.forEach(x => { st.d[x] = true; }); st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => lv === 0 ? `ถูกต้อง! 2 × ${k6oN(rr)} = ${k6oN(rr * 2)} ซม.` : lv === 1 ? `ถูกต้อง! ${k6oN(rr * 2)} ÷ 2 = ${k6oN(rr)} ซม.` : `ถูกต้อง! ${k6oN(r2)} − ${k6oN(rr)} = ${k6oN(r2 - rr)} ซม.` }; },

  /* 844 ล้อ 3 ขนาด: กลิ้ง 1 รอบได้ระยะเท่าไร */
  c6oRoll: (_i, _b, _m, r) => { const lv = r.lv || 0, D = lv === 1 ? [10, 20, 30] : [7, 14, 21], P = k6oPi(D[0]), dist = d => k6oR(P.v * d), wi = rnd(0, 2), X = dist(D[wi]), d3 = lv === 2 ? pick([28, 35, 42]) : 0, k = 52 / 30 * (lv === 1 ? 1 : 30 / 21);
    const S = lv === 0 ? k6tOT('3.14', ['2', '6.28']) : lv === 1 ? k6oO(X * 3, [X * 2, X + 3, D[wi] * 3]) : k6oO(dist(d3), [d3 * 2, d3 * 3, dist(d3) + 7]);
    const XS = [82, 186, 316].map((x, i) => x + (i ? 0 : 0));
    return { ready: false, init(st) { st.t = -1; },
      ask: st => st.done ? `ล้อ ${D[wi]} ซม. กลิ้ง 1 รอบได้ ${k6oN(X)} ซม. ≈ 3.14 เท่าของเส้นผ่านศูนย์กลาง` : !st.ready ? `ล้อไหนกลิ้ง 1 รอบได้ระยะทางประมาณ ${k6oN(X)} ซม. — แตะล้อนั้น` : lv === 0 ? 'ระยะทาง 1 รอบ ÷ เส้นผ่านศูนย์กลาง ได้ประมาณเท่าใด' : lv === 1 ? 'ล้อนี้กลิ้ง 3 รอบได้ระยะทางกี่เซนติเมตร' : `ล้อเส้นผ่านศูนย์กลาง ${d3} ซม. กลิ้ง 1 รอบได้กี่เซนติเมตร (π = ${P.t})`,
      hint: st => !st.ready ? 'ล้อกลิ้ง 1 รอบได้ระยะทางเท่ากับเส้นรอบวง ≈ 3 เท่าของเส้นผ่านศูนย์กลาง' : lv === 0 ? `${k6oN(X)} ÷ ${D[wi]}` : lv === 1 ? `${k6oN(X)} × 3` : `${P.t} × ${d3}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), y = 250;
        s += `<path d="M36 ${y} H388" stroke="#7890AC" stroke-width="3"/>`;
        D.forEach((d, i) => { const rr = d * k / 2 * 1.3, x = XS[i], on = st.ready && i === wi, bad = st.t === i;
          s += `<g data-t="w${i}" class="ad1-tap">${k6oWheel(x, y - rr, rr, on ? 360 : 0, on ? '#1E9C70' : bad ? '#E5487A' : '#3D7CC9', on && J ? ' class="k5-pop"' : '')}<rect x="${k6tF(x - rr)}" y="${k6tF(y - 2 * rr)}" width="${k6tF(2 * rr)}" height="${k6tF(2 * rr)}" fill="#fff" fill-opacity=".01"/></g>` + k6tTx(x, y + 22, `${d} ซม.`, { s: 13, c: on ? '#1E9C70' : '#245A9C', th: 1 }); });
        if (st.ready) { const w = Math.min(330, X * 330 / dist(D[2])); s += `<g class="${J ? 'k5-growx' : ''}"><path d="M44 ${y + 38} h${k6tF(w)}" stroke="#E5487A" stroke-width="5" stroke-linecap="round"/></g>` + k6tTx(44 + w / 2, y + 58, `1 รอบ = ${k6oN(X)} ซม.`, { s: 13, c: '#E5487A', th: 1 }); }
        s += k6Panel(['เส้นผ่านศูนย์กลาง', `${D.join(', ')} ซม.`, `1 รอบ ≈ ${k6oN(X)} ซม.`, st.done ? `${k6oN(X)} ÷ ${D[wi]} ≈ 3.14` : '', 'ค่านี้เรียกว่า π'], { c: ['', '#245A9C', '#E5487A', '#1E9C70', '#7890AC'], gap: 36, s: [14, 14, 15, 14, 13] });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); st.t = i; k5Mk(st); if (i !== wi) return { bad: `ล้อ ${D[i]} ซม. กลิ้ง 1 รอบได้ประมาณ ${k6oN(dist(D[i]))} ซม. (≈ 3 เท่าของ ${D[i]})` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'w' + wi, solve(st) { st.t = wi; st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => lv === 1 ? `ถูกต้อง! ${k6oN(X)} × 3 = ${k6oN(X * 3)} ซม.` : lv === 2 ? `ถูกต้อง! ${P.t} × ${d3} = ${k6oN(dist(d3))} ซม.` : `ถูกต้อง! เส้นรอบวง ÷ เส้นผ่านศูนย์กลาง ≈ 3.14 = π` }; },

  /* 845 สระน้ำ: แตะรัศมี/เส้นผ่านศูนย์กลาง และขอบสระ → เส้นรอบวง */
  c6oCirc: (_i, _b, _m, r) => { const lv = r.lv || 0, rr = pick([7, 14, 21, 5, 10, 15, 20]), P = k6oPi(rr), C = k6oR(2 * P.v * rr), cx = 210, cy = 182, R = 100, useD = lv === 1, MS = useD ? [k6oP(cx, cy, R, 200), k6oP(cx, cy, R, 20)] : [[cx, cy], k6oP(cx, cy, R, 30)], CH = [k6oP(cx, cy, R, 225), k6oP(cx, cy, R, 300)], knob = k6oP(cx, cy, R, 120);
    const S = lv === 0 ? [k6oO(2 * rr, [rr, rr * 3, rr + 2]), k6oO(C, [k6oR(P.v * rr), k6oR(P.v * rr * rr), C + 10])] : lv === 1 ? [k6oO(C, [k6oR(P.v * rr), k6oR(4 * P.v * rr), C + 10]), k6oO(C * 2, [C + 2, C * 3, C + rr * 2])] : [k6oO(2 * rr, [k6oR(C / 2), rr, rr * 4]), k6oO(rr, [rr * 2, rr + 1, k6oR(C / 4)])];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `เส้นรอบวง = 2 × ${P.t} × ${rr} = ${k6oN(C)} ม.` : !st.ready ? (lv === 2 ? `สระน้ำวงกลมมีเส้นรอบวง ${k6oN(C)} ม. — แตะรัศมีที่ยังไม่รู้ และแตะขอบสระ` : `แตะ${useD ? 'เส้นผ่านศูนย์กลาง' : 'รัศมี'}ที่บอกความยาว และแตะขอบสระ (เส้นรอบวง)`) : lv === 0 ? (st.step === 0 ? 'เส้นผ่านศูนย์กลางยาวกี่เมตร' : `ทางเดินรอบสระ (เส้นรอบวง) ยาวกี่เมตร (π = ${P.t})`) : lv === 1 ? (st.step === 0 ? `เส้นรอบวงยาวกี่เมตร (π = ${P.t})` : 'เดินรอบสระ 2 รอบ ได้ระยะทางกี่เมตร') : (st.step === 0 ? `เส้นผ่านศูนย์กลางยาวกี่เมตร (π = ${P.t})` : 'รัศมียาวกี่เมตร'),
      hint: st => !st.ready ? 'รัศมี/เส้นผ่านศูนย์กลางคือเส้นที่ผ่านจุดศูนย์กลาง · ขอบสระคือเส้นรอบวง' : lv === 0 ? (st.step === 0 ? `2 × ${rr}` : `${P.t} × ${2 * rr}`) : lv === 1 ? (st.step === 0 ? `π × เส้นผ่านศูนย์กลาง = ${P.t} × ${2 * rr}` : `${k6oN(C)} × 2`) : (st.step === 0 ? `${k6oN(C)} ÷ ${P.t}` : `${2 * rr} ÷ 2`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.on.includes(id) || st.ready;
        s += k6oCirc(cx, cy, R, '#9CD3F5', has('rim') ? '#F08A24' : st.t === 'rim' ? '#E5487A' : '#245A9C', has('rim') ? 7 : 4, has('rim') && J ? ' class="k5-pop"' : '') + k6oDot([cx, cy], '#2B2550', 4);
        s += k6tSeg(MS[0], MS[1], has('m') ? '#F08A24' : st.t === 'm' ? '#E5487A' : '#2B2550', has('m') ? 5 : 2.8) + k6kMid(MS[0], MS[1], lv === 2 && !st.done ? '? ม.' : `${useD ? 2 * rr : rr} ม.`, '#C2410C', 0, -8, 14);
        s += k6tSeg(CH[0], CH[1], st.t === 'ch' ? '#E5487A' : '#7B61C9', 2.5);
        if (!st.ready) { s += k6tDot('rim', knob, 16) + `<g data-t="rim" class="ad1-tap"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#fff" stroke-opacity=".01" stroke-width="22"/></g>`; s += useD ? k6tHit('m', MS[0], [cx, cy], 24, 18) + k6tHit('m', [cx, cy], MS[1], 24, 18) : k6tHit('m', MS[0], MS[1], 14, 18); s += k6tHit('ch', CH[0], CH[1], 18, 18); }
        if (st.ready) { const W = Math.min(330, C / (2 * P.v * 21) * 330); s += `<g class="${J ? 'k5-growx' : ''}"><path d="M44 300 h${k6tF(W)}" stroke="#F08A24" stroke-width="6" stroke-linecap="round"/></g>`; }
        s += k6Panel(['เส้นรอบวง', '= 2 × π × รัศมี', '= π × เส้นผ่านศูนย์กลาง', `π = ${P.t}`, st.done ? `= ${k6oN(C)} ม.` : lv === 2 ? `รอบวง ${k6oN(C)} ม.` : ''], { c: ['', '#5B3FB8', '#5B3FB8', '#C2410C', '#1E9C70'], gap: 34, s: [15, 13.5, 13, 15, 15] });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 'ch') return { bad: 'เส้นนี้ไม่ผ่านจุดศูนย์กลาง จึงไม่ใช่รัศมีหรือเส้นผ่านศูนย์กลาง' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === 2) st.ready = true; },
      key: st => ['m', 'rim'].find(x => !st.on.includes(x)), solve(st) { st.on = ['m', 'rim']; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ${k6oN(C)} ÷ ${P.t} = ${2 * rr} → รัศมี ${rr} ม.` : `ถูกต้อง! 2 × ${P.t} × ${rr} = ${k6oN(C)} ม.` }; },

  /* 846 ตัดพิซซ่าแล้วเรียงสลับ */
  c6oPizza: (_i, _b, _m, r) => { const lv = r.lv || 0, need = lv === 0 ? 8 : 16, rr = pick([7, 10]), P = k6oPi(rr), half = k6oR(P.v * rr), A = k6oR(P.v * rr * rr), cx = 130, cy = 170, R = 74;
    const S = lv === 0 ? [k6tOT('รูปสี่เหลี่ยมผืนผ้า', ['รูปสามเหลี่ยม', 'รูปวงกลม'])] : lv === 1 ? [k6tOT('ครึ่งหนึ่งของเส้นรอบวง', ['เส้นรอบวงทั้งวง', 'รัศมี']), k6tOT('รัศมี', ['เส้นผ่านศูนย์กลาง', 'เส้นรอบวง'])] : [k6oO(half, [k6oR(2 * P.v * rr), rr, half + 1]), k6oO(A, [k6oR(2 * P.v * rr), k6oR(half * 2 * rr), A + rr])];
    return { ready: false, init(st) { st.n = 4; st.arr = 0; st.t = ''; },
      ask: st => st.done ? `พื้นที่วงกลม ≈ (π × r) × r = π × r × r` : !st.ready ? `ตัดพิซซ่าให้ได้อย่างน้อย ${need} ชิ้น แล้วแตะ “เรียงสลับ”` : lv === 0 ? 'ชิ้นที่เรียงสลับกันได้รูปคล้ายรูปอะไร' : lv === 1 ? (st.step === 0 ? 'ด้านยาวของรูปที่เรียงได้ ยาวประมาณเท่าใด' : 'ด้านกว้างของรูปที่เรียงได้ ยาวประมาณเท่าใด') : (st.step === 0 ? `พิซซ่ารัศมี ${rr} ซม. ด้านยาวของรูปที่เรียงได้ (π × r) ยาวกี่เซนติเมตร (π = ${P.t})` : 'พิซซ่ามีพื้นที่กี่ตารางเซนติเมตร (ด้านยาว × ด้านกว้าง)'),
      hint: st => !st.ready ? 'ยิ่งตัดชิ้นเล็ก เรียงแล้วยิ่งใกล้รูปสี่เหลี่ยมผืนผ้า' : lv === 0 ? 'ด้านบนและล่างเกือบตรง ด้านข้างตั้งตรง' : lv === 1 ? (st.step === 0 ? 'ครึ่งหนึ่งของชิ้นหันขึ้น อีกครึ่งหันลง' : 'ความสูงของชิ้นคือรัศมี') : (st.step === 0 ? `${P.t} × ${rr}` : `${k6oN(half)} × ${rr}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), n = st.n, C = ['#FFD98A', '#F7B7CC'];
        if (!st.arr) { for (let i = 0; i < n; i++) { const a0 = i * 360 / n, a1 = (i + 1) * 360 / n; s += `<path d="M${cx} ${cy} L${k6oArc(cx, cy, R, a0, a1, '')}Z" fill="${C[i % 2]}" stroke="#C98612" stroke-width="1.5"${J && st.last === 'cut' ? ' class="k5-pop"' : ''}/>`; } }
        else { const w = Math.PI * R * 1.15 / (n / 2), x0 = 50, yT = 120, H = R * 1.15; for (let i = 0; i < n; i++) { const up = i % 2 === 0, xL = x0 + i * w / 2; s += `<path class="${J ? 'k5-in' : ''}" d="${up ? `M${k6tF(xL + w / 2)} ${yT} L${k6tF(xL + w)} ${yT + H} L${k6tF(xL)} ${yT + H}Z` : `M${k6tF(xL)} ${yT} L${k6tF(xL + w)} ${yT} L${k6tF(xL + w / 2)} ${yT + H}Z`}" fill="${C[i % 2]}" stroke="#C98612" stroke-width="1.2"/>`; }
          const W = (n / 2 + .5) * w; s += k6tTx(x0 + W / 2, yT + H + 26, lv === 2 && !(st.step > 0 || st.done) ? 'ยาว ≈ π × r' : `ยาว ≈ ${lv === 2 ? k6oN(half) + ' ซม.' : 'ครึ่งหนึ่งของเส้นรอบวง'}`, { s: 13, c: '#C2410C', th: 1 }) + k6tTx(x0 - 6, yT + H / 2, 'r', { s: 15, c: '#1E9C70', a: 'end' }); }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 94, `ตัดแล้ว ${n} ชิ้น`, 16, n >= need ? '#1E9C70' : '#5B3FB8') + k5Line(497, 122, `ต้องการอย่างน้อย ${need} ชิ้น`, 12, '#7890AC');
        if (!st.ready) s += k6tBtn('cut', 414, 150, 166, 56, 'ตัดให้เล็กลงอีก', false, st.t === 'cut' ? '#E5487A' : '#C98612', 15) + k6tBtn('arr', 414, 222, 166, 56, 'เรียงสลับ', false, st.t === 'arr' ? '#E5487A' : '#1E9C70', 16);
        else if (st.done) s += k5Line(497, 200, 'พื้นที่ ≈ πr × r', 15, '#1E9C70') + (lv === 2 ? k5Line(497, 232, `= ${k6oN(A)} ตร.ซม.`, 15, '#1E9C70') : '');
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; if (id === 'cut') { if (st.n >= 32) return { bad: 'ชิ้นเล็กพอแล้ว — แตะ “เรียงสลับ”' }; st.n *= 2; st.last = 'cut'; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(3 + Math.log2(st.n)); return; }
        if (st.n < need) return { bad: `ชิ้นยังใหญ่ เรียงแล้วไม่ใกล้รูปสี่เหลี่ยม — ตัดให้ได้อย่างน้อย ${need} ชิ้นก่อน` }; st.arr = 1; st.last = 'arr'; st.t = ''; k5Mk(st); st.ready = true; },
      key: st => st.n < need ? 'cut' : 'arr', solve(st) { st.n = need; st.arr = 1; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ${k6oN(half)} × ${rr} = ${k6oN(A)} ตร.ซม.` : 'ถูกต้อง! ยาว πr กว้าง r → พื้นที่ = π × r × r' }; },

  /* 847 พื้นที่วงกลม: แตะรัศมี */
  c6oArea: (_i, _b, _m, r) => { const lv = r.lv || 0, rr = pick([7, 14, 21, 5, 10, 20, 15]), P = k6oPi(rr), A = k6oR(P.v * rr * rr), cx = 210, cy = 184, R = 100, RS = [[cx, cy], k6oP(cx, cy, R, 50)], DM = [k6oP(cx, cy, R, 160), k6oP(cx, cy, R, 340)], CH = [k6oP(cx, cy, R, 215), k6oP(cx, cy, R, 290)];
    const S = lv === 0 ? [k6oO(rr * rr, [rr * 2, rr * 4, rr * rr * 2]), k6oO(A, [k6oR(2 * P.v * rr), k6oR(P.v * 4 * rr * rr), A + rr])] : lv === 1 ? [k6oO(rr, [rr * 2, rr * 4, rr + 1]), k6oO(A, [k6oR(P.v * 4 * rr * rr), k6oR(2 * P.v * rr), A + rr])] : [k6oO(rr * rr, [k6oR(A / 2), rr * 2, rr * rr + rr]), k6oO(rr, [rr * 2, rr + 2, rr * rr])];
    return { ready: false, init(st) { st.t = ''; },
      ask: st => st.done ? `พื้นที่ = ${P.t} × ${rr} × ${rr} = ${k6oN(A)} ตร.ม.` : !st.ready ? (lv === 2 ? `ลานวงกลมมีพื้นที่ ${k6oN(A)} ตร.ม. — แตะรัศมี` : 'สูตรพื้นที่วงกลมใช้รัศมี — แตะรัศมี') : lv === 0 ? (st.step === 0 ? 'รัศมี × รัศมี เท่ากับเท่าใด' : `ลานวงกลมมีพื้นที่กี่ตารางเมตร (π = ${P.t})`) : lv === 1 ? (st.step === 0 ? 'รัศมียาวกี่เมตร' : `ลานวงกลมมีพื้นที่กี่ตารางเมตร (π = ${P.t})`) : (st.step === 0 ? `รัศมี × รัศมี เท่ากับเท่าใด (π = ${P.t})` : 'รัศมียาวกี่เมตร'),
      hint: st => !st.ready ? 'รัศมี = เส้นจากจุดศูนย์กลางไปถึงวงกลม (ไม่ใช่เส้นผ่านศูนย์กลาง)' : lv === 0 ? (st.step === 0 ? `${rr} × ${rr}` : `${P.t} × ${rr * rr}`) : lv === 1 ? (st.step === 0 ? `${2 * rr} ÷ 2` : `${P.t} × ${rr} × ${rr}`) : (st.step === 0 ? `${k6oN(A)} ÷ ${P.t}` : `จำนวนใดคูณตัวเองได้ ${rr * rr}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        if (st.ready) s += `<rect class="${J ? 'k5-pop' : ''}" x="${cx}" y="${cy - R}" width="${R}" height="${R}" fill="#FFE7A8" stroke="#C98612" stroke-width="2" stroke-dasharray="5 4"/>`;
        s += k6oCirc(cx, cy, R, st.ready ? '#C9EBD6' : '#DCEBFA', '#245A9C', 3, st.ready ? ' fill-opacity=".8"' : '') + k6oDot([cx, cy], '#2B2550', 4);
        s += k6tSeg(RS[0], RS[1], st.ready ? '#F08A24' : st.t === 'r' ? '#E5487A' : '#2B2550', st.ready ? 5 : 2.8) + k6tSeg(DM[0], DM[1], st.t === 'd' ? '#E5487A' : '#3D7CC9', 2.6) + k6tSeg(CH[0], CH[1], st.t === 'c' ? '#E5487A' : '#7B61C9', 2.4);
        if (lv === 1) s += k6kMid(DM[0], DM[1], `${2 * rr} ม.`, '#3D7CC9', -34, 22, 14); else s += k6kMid(RS[0], RS[1], lv === 2 && !st.done ? '? ม.' : `${rr} ม.`, '#C2410C', -16, -2, 14);
        if (st.ready) s += k6tTx(cx + R / 2, cy - R / 2 + 5, 'r × r', { s: 13, c: '#C98612' });
        if (!st.ready) s += k6tHit('r', RS[0], RS[1], 24, 18) + k6tHit('d', DM[0], [cx, cy], 24, 18) + k6tHit('d', [cx, cy], DM[1], 24, 18) + k6tHit('c', CH[0], CH[1], 16, 18);
        s += k6Panel(['พื้นที่วงกลม', '= π × r × r', `π = ${P.t}`, st.ready ? 'วงกลม ≈ 3.14 เท่า' : '', st.ready ? 'ของจัตุรัส r × r' : ''], { c: ['', '#5B3FB8', '#C2410C', '#C98612', '#C98612'], gap: 34, s: [15, 15, 15, 13, 13] });
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; k5Mk(st); if (id === 'd') return { bad: 'นี่คือเส้นผ่านศูนย์กลาง — สูตรพื้นที่ใช้รัศมี (ครึ่งหนึ่งของเส้นผ่านศูนย์กลาง)' }; if (id === 'c') return { bad: 'เส้นนี้ไม่ผ่านจุดศูนย์กลาง จึงไม่ใช่รัศมี' }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'r', solve(st) { st.t = 'r'; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ${k6oN(A)} ÷ ${P.t} = ${rr * rr} = ${rr} × ${rr} → รัศมี ${rr} ม.` : `ถูกต้อง! ${P.t} × ${rr} × ${rr} = ${k6oN(A)} ตร.ม.` }; },

  /* 848 พื้นที่ส่วนที่แรเงา */
  c6oShade: (_i, _b, _m, r) => { const lv = r.lv || 0, cx = 200, cy = 188; let S, ask0, big, out, sh, rr, R2, P, cA;
    if (lv === 0) { rr = pick([7, 14, 10]); P = k6oPi(rr); big = k6oR(P.v * rr * rr); out = k6oR(big / 2); sh = 'ครึ่งวงกลม'; ask0 = `วงกลมรัศมี ${rr} ซม. แรเงาครึ่งหนึ่ง`; S = [k6oO(big, [k6oR(2 * P.v * rr), out, big + rr]), k6oO(out, [big, k6oR(P.v * rr), out + rr])]; }
    else if (lv === 1) { [R2, rr] = pick([[14, 7], [21, 14], [10, 5], [21, 7]]); P = k6oPi(rr); big = k6oR(P.v * R2 * R2); cA = k6oR(P.v * rr * rr); out = k6oR(big - cA); sh = 'วงแหวน'; ask0 = `วงกลมรัศมี ${R2} ซม. มีวงกลมรัศมี ${rr} ซม. อยู่ตรงกลาง`; S = [k6oO(big, [cA, k6oR(P.v * (R2 - rr) * (R2 - rr)), big + R2]), k6oO(out, [k6oR(P.v * (R2 - rr) * (R2 - rr)), big + cA, out + rr])]; }
    else { rr = pick([7, 10, 14]); P = k6oPi(rr); big = 4 * rr * rr; cA = k6oR(P.v * rr * rr); out = k6oR(big - cA); sh = 'มุมสี่มุม'; ask0 = `รูปสี่เหลี่ยมจัตุรัสยาวด้านละ ${2 * rr} ซม. มีวงกลมแนบในพอดี`; S = [k6oO(big, [4 * rr, 2 * rr * 2 * rr * 2, big + rr]), k6oO(out, [cA, big + cA, out + rr])]; }
    const R = 104, ri = lv === 1 ? R * rr / R2 : R;
    return { ready: false, init(st) { st.t = ''; },
      ask: st => st.done ? `ส่วนที่แรเงามีพื้นที่ ${k6oN(out)} ตร.ซม.` : !st.ready ? `${ask0} — แตะส่วนที่ “ไม่แรเงา” (ส่วนที่ต้องลบออก)` : st.step === 0 ? (lv === 2 ? 'รูปสี่เหลี่ยมจัตุรัสมีพื้นที่กี่ตารางเซนติเมตร' : `วงกลม${lv === 1 ? 'วงใหญ่' : 'ทั้งวง'}มีพื้นที่กี่ตารางเซนติเมตร (π = ${P.t})`) : `ส่วนที่แรเงามีพื้นที่กี่ตารางเซนติเมตร${lv === 2 ? ` (π = ${P.t})` : ''}`,
      hint: st => !st.ready ? 'ส่วนที่ไม่แรเงาคือส่วนสีขาว' : st.step === 0 ? (lv === 2 ? `${2 * rr} × ${2 * rr}` : `${P.t} × ${lv === 1 ? R2 : rr} × ${lv === 1 ? R2 : rr}`) : lv === 0 ? `${k6oN(big)} ÷ 2` : `${k6oN(big)} − ${P.t} × ${rr} × ${rr}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), on = st.ready, wc = on ? '#FFF6D6' : st.t === 'w' ? '#FDEFF3' : '#fff', sc = st.t === 's' ? '#F7B7CC' : '#7FB5E6';
        if (lv === 0) { s += k6tDot('s', [cx, cy - R / 2], 12) + `<g data-t="s" class="ad1-tap"><path d="${k6oArc(cx, cy, R, 0, 180)} Z" fill="${sc}" stroke="#245A9C" stroke-width="3"/></g>`;
          s += `<g data-t="w" class="ad1-tap"><path class="${on && J ? 'k5-pop' : ''}" d="M${cx + R} ${cy} A${R} ${R} 0 0 1 ${cx - R} ${cy}Z" fill="${wc}" stroke="#245A9C" stroke-width="3"${on ? ' stroke-dasharray="6 4"' : ''}/></g>` + k6tSeg([cx - R, cy], [cx + R, cy], '#245A9C', 2, ' pointer-events="none"') + k6tSeg([cx, cy], [cx + R, cy], '#C2410C', 3, ' pointer-events="none"') + k6tTx(cx + R / 2, cy - 8, `${rr} ซม.`, { s: 13, c: '#C2410C', th: 1 }); }
        else if (lv === 1) { s += k6tDot('s', [cx, cy - (R + ri) / 2], 10) + `<g data-t="s" class="ad1-tap">${k6oCirc(cx, cy, R, sc, '#245A9C', 3)}</g><g data-t="w" class="ad1-tap">${k6oCirc(cx, cy, ri, wc, '#245A9C', 3, on ? ` stroke-dasharray="6 4"${J ? ' class="k5-pop"' : ''}` : '')}</g>` + k6tSeg([cx, cy], k6oP(cx, cy, R, 210), '#C2410C', 3, ' pointer-events="none"') + k6tSeg([cx, cy], [cx + ri, cy], '#1E9C70', 3, ' pointer-events="none"') + k6kMid([cx, cy], k6oP(cx, cy, R, 210), `${R2}`, '#C2410C', -10, 18, 14) + k6tTx(cx + ri / 2, cy - 7, rr, { s: 14, c: '#1E9C70' }); }
        else { s += k6tDot('s', [cx - R + 12, cy - R + 12], 10) + `<g data-t="s" class="ad1-tap"><rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="${sc}" stroke="#245A9C" stroke-width="3"/></g><g data-t="w" class="ad1-tap">${k6oCirc(cx, cy, R, wc, '#245A9C', 3, on ? ` stroke-dasharray="6 4"${J ? ' class="k5-pop"' : ''}` : '')}</g>` + k6tTx(cx, cy + R + 20, `${2 * rr} ซม.`, { s: 13, c: '#C2410C', th: 1 }) + k6tSeg([cx - R, cy + R + 6], [cx + R, cy + R + 6], '#C2410C', 2, ' pointer-events="none"'); }
        s += k6Panel(['ส่วนที่แรเงา', `= ${lv === 0 ? 'วงกลม ÷ 2' : lv === 1 ? 'วงใหญ่ − วงเล็ก' : 'จัตุรัส − วงกลม'}`, `π = ${P.t}`, st.ready && (st.step > 0 || st.done) ? `${lv === 2 ? 'จัตุรัส' : 'วงกลม'} ${k6oN(big)}` : '', st.done ? `แรเงา ${k6oN(out)}` : ''], { c: ['', '#5B3FB8', '#C2410C', '#245A9C', '#1E9C70'], gap: 34, s: [15, 13, 15, 14, 15] });
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; k5Mk(st); if (id === 's') return { bad: `ส่วนนี้คือส่วนที่แรเงา (${sh}) — แตะส่วนสีขาวที่ไม่แรเงา` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'w', solve(st) { st.t = 'w'; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ส่วนที่แรเงา = ${k6oN(out)} ตร.ซม.` }; },

  /* 849 ล้อจักรยานหมุนหลายรอบ */
  c6oWheel: (_i, _b, _m, r) => { const lv = r.lv || 0, d = lv === 0 ? pick([70, 56, 42]) : pick([28, 35, 42, 56, 63, 50]), P = k6oPi(d), one = k6oR(P.v * d), k = lv === 0 ? rnd(3, 6) : lv === 1 ? pick([10, 20, 30]) : rnd(3, 8), tot = k6oR(one * k), big = lv === 1;
    const S = lv < 2 ? [k6oO(one, [d * 2, k6oR(P.v * d / 2), d * 3]), k6oO(tot, [k6oR(one + k), k6oR(d * k), k6oR(tot + one)])] : [k6oO(one, [d * 2, k6oR(P.v * d / 2), d * 3]), k6oO(k, [k + 1, k - 1, k * 2])];
    return { ready: false, init(st) { st.n = 0; st.t = ''; },
      ask: st => st.done ? `ล้อหมุน ${k} รอบ ได้ระยะทาง ${k6oN(tot)} ซม.` : !st.ready ? (lv === 2 ? `ปั่นจักรยานให้ได้ระยะทาง ${k6oN(tot)} ซม. แล้วแตะ “หยุด”` : `ปั่นให้ล้อหมุน ${k} รอบพอดี แล้วแตะ “หยุด”`) : st.step === 0 ? `ล้อเส้นผ่านศูนย์กลาง ${d} ซม. หมุน 1 รอบได้กี่เซนติเมตร (π = ${P.t})` : lv < 2 ? `ล้อหมุน ${k} รอบ ได้ระยะทางกี่เซนติเมตร` : `ได้ระยะทาง ${k6oN(tot)} ซม. ล้อหมุนกี่รอบ`,
      hint: st => !st.ready ? (lv === 2 ? 'ดูมาตรวัดระยะทาง' : `นับรอบให้ได้ ${k} รอบ`) : st.step === 0 ? `π × เส้นผ่านศูนย์กลาง = ${P.t} × ${d}` : lv < 2 ? `${k6oN(one)} × ${k}` : `${k6oN(tot)} ÷ ${k6oN(one)}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), y = 266, wr = 40, x = 110 + Math.min(1, st.n / (lv === 1 ? 30 : 8)) * 190;
        s += `<path d="M36 ${y} H388" stroke="#7890AC" stroke-width="3"/>`; for (let t = 0; t <= 8; t++) s += `<path d="M${50 + t * 40} ${y} v8" stroke="#9CB4CC" stroke-width="1.5"/>`;
        s += `<g class="${J && st.last === 'r' ? 'k5-in' : ''}">${k6oWheel(x - 48, y - wr, wr, st.n * 90, '#3D7CC9')}${k6oWheel(x + 48, y - wr, wr, st.n * 90, '#3D7CC9')}<path d="M${x - 48} ${y - wr} L${x - 10} ${y - wr - 46} L${x + 30} ${y - wr - 46} L${x + 48} ${y - wr} M${x - 10} ${y - wr - 46} L${x} ${y - wr}" fill="none" stroke="#E5487A" stroke-width="4" stroke-linejoin="round"/></g>`;
        s += k6tTx(x - 48, y + 22, `${d} ซม.`, { s: 12, c: '#245A9C', th: 1 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + (lv === 2 ? k5Line(497, 92, `ระยะทาง ${k6oN(one * st.n)} ซม.`, 14, '#245A9C') + k5Line(497, 116, `เป้าหมาย ${k6oN(tot)} ซม.`, 12, '#7890AC') : k5Line(497, 92, `หมุนแล้ว ${st.n} รอบ`, 16, st.n === k ? '#1E9C70' : '#5B3FB8') + k5Line(497, 116, `ต้องการ ${k} รอบ`, 12, '#7890AC'));
        if (!st.ready) s += (big ? k6tBtn('r10', 414, 132, 166, 46, '+10 รอบ', false, st.t === 'r10' ? '#E5487A' : '#C98612', 15) + k6tBtn('r1', 414, 186, 166, 46, '+1 รอบ', false, st.t === 'r1' ? '#E5487A' : '#C98612', 15) : k6tBtn('r1', 414, 146, 166, 56, 'ปั่น 1 รอบ', false, st.t === 'r1' ? '#E5487A' : '#C98612', 16)) + k6tBtn('ok', 414, 244, 166, 50, 'หยุด', false, st.t === 'ok' ? '#E5487A' : '#1E9C70', 16);
        else s += k5Line(497, 180, '1 รอบ = เส้นรอบวง', 13, '#C2410C') + (st.step > 0 || st.done ? k5Line(497, 208, `= ${k6oN(one)} ซม.`, 15, '#C2410C') : '');
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; if (id === 'ok') { if (st.n !== k) return { bad: st.n < k ? (lv === 2 ? 'ยังไม่ถึงระยะทางที่ต้องการ' : `ยังหมุนไม่ครบ ${k} รอบ (หมุนแล้ว ${st.n} รอบ)`) : 'เกินแล้ว' }; st.ready = true; st.t = ''; k5Mk(st); return; }
        const add = id === 'r10' ? 10 : 1; if (st.n + add > k) return { bad: lv === 2 ? `เกินระยะทาง ${k6oN(tot)} ซม. แล้ว — ถ้าถึงแล้วแตะ “หยุด”` : `ถ้าหมุนอีก ${add} รอบจะเกิน ${k} รอบ` }; st.n += add; st.last = 'r'; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(4 + Math.min(6, st.n)); },
      key: st => st.n === k ? 'ok' : k - st.n >= 10 ? 'r10' : 'r1', solve(st) { st.n = k; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv < 2 ? `ถูกต้อง! ${k6oN(one)} × ${k} = ${k6oN(tot)} ซม.` : `ถูกต้อง! ${k6oN(tot)} ÷ ${k6oN(one)} = ${k} รอบ` }; },

  /* 850 เลือกสูตร: ปูหญ้าหรือล้อมรั้ว */
  c6oLawn: (_i, _b, _m, r) => { const lv = r.lv || 0, fence = lv === 2, rr = pick([7, 14, 5, 10]), useD = lv === 1, P = k6oPi(rr), A = k6oR(P.v * rr * rr), C = k6oR(2 * P.v * rr), V = fence ? C : A, q = pick([5, 10, 15, 20, 25].filter(x => V * x <= 9000)), cost = k6oR(V * q);
    const FM = { a: 'π × r × r', c: '2 × π × r', d: 'π × d', s: 'r × r' }, OK = fence ? ['c', 'd'] : ['a'], ORD = shuffle(Object.keys(FM)), cx = 200, cy = 184, R = 100;
    const S = [fence ? k6oO(C, [A, k6oR(P.v * rr), C + 2 * rr]) : k6oO(A, [C, k6oR(P.v * 2 * rr * 2 * rr), A + rr]), k6oO(cost, [k6oR(V + q), k6oR(cost + q), k6oR(cost - q)])];
    return { ready: false, init(st) { st.t = ''; },
      ask: st => st.done ? `${fence ? 'รั้ว' : 'หญ้า'} ${k6oN(V)} ${fence ? 'ม.' : 'ตร.ม.'} × ${q} = ${fmt(cost)} บาท` : !st.ready ? `สนามวงกลม${useD ? `เส้นผ่านศูนย์กลาง ${2 * rr}` : `รัศมี ${rr}`} ม. ต้องการ${fence ? 'ล้อมรั้วรอบสนาม' : 'ปูหญ้าเต็มสนาม'} — แตะสูตรที่ใช้` : st.step === 0 ? (fence ? `ต้องใช้รั้วยาวกี่เมตร (π = ${P.t})` : `สนามมีพื้นที่กี่ตารางเมตร (π = ${P.t})`) : `${fence ? 'รั้วเมตรละ' : 'หญ้าตารางเมตรละ'} ${q} บาท ต้องจ่ายกี่บาท`,
      hint: st => !st.ready ? (fence ? 'ล้อมรั้ว = ความยาวรอบวง (เส้นรอบวง)' : 'ปูหญ้า = พื้นที่') : st.step === 0 ? (fence ? `2 × ${P.t} × ${rr}` : `${P.t} × ${rr} × ${rr}`) : `${k6oN(V)} × ${q}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        s += k6oCirc(cx, cy, R, '#BDEBC9', fence && st.ready ? '#8A5A2B' : '#2E8B57', fence && st.ready ? 6 : 3, fence && st.ready ? ' stroke-dasharray="10 4"' : '') + k6oDot([cx, cy], '#2B2550', 4);
        for (let i = 0; i < 9; i++) { const p = k6oP(cx, cy, 30 + (i % 3) * 22, i * 40 + 10); s += `<path d="M${k6tF(p[0])} ${k6tF(p[1])} l-4 -8 M${k6tF(p[0])} ${k6tF(p[1])} l4 -8" stroke="#4FBF8A" stroke-width="2"/>`; }
        if (useD) s += k6tSeg(k6oP(cx, cy, R, 180), k6oP(cx, cy, R, 0), '#C2410C', 3) + k6tTx(cx + R / 2, cy - 8, `${2 * rr} ม.`, { s: 13, c: '#C2410C', th: 1 }); else s += k6tSeg([cx, cy], k6oP(cx, cy, R, 30), '#C2410C', 3) + k6kMid([cx, cy], k6oP(cx, cy, R, 30), `${rr} ม.`, '#C2410C', -6, -6, 14);
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 86, 'สูตร', 14, '#5B3FB8');
        ORD.forEach((f, i) => { const on = st.ready && OK.includes(f); s += k6tBtn('f' + f, 414, 100 + i * 52, 166, 46, FM[f], false, on ? '#1E9C70' : st.t === 'f' + f ? '#E5487A' : st.ready ? '#B8C6D6' : '#2F7BC0', 16); });
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; k5Mk(st); const f = id.slice(1); if (!OK.includes(f)) return { bad: { a: 'π × r × r ใช้หาพื้นที่ (ปูหญ้า)', c: '2 × π × r ใช้หาความยาวเส้นรอบวง (ล้อมรั้ว)', d: 'π × d ใช้หาความยาวเส้นรอบวง (ล้อมรั้ว)', s: 'r × r เป็นพื้นที่จัตุรัส ยังไม่ใช่พื้นที่วงกลม' }[f] + (fence ? ' — ล้อมรั้วใช้ความยาวรอบวง' : ' — ปูหญ้าใช้พื้นที่') };
        st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'f' + OK[0], solve(st) { st.t = 'f' + OK[0]; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${k6oN(V)} × ${q} = ${fmt(cost)} บาท` }; },

  /* 851 ลู่วิ่ง = สี่เหลี่ยมผืนผ้า + ครึ่งวงกลม 2 ข้าง */
  c6oTrack: (_i, _b, _m, r) => { const lv = r.lv || 0, d = pick([14, 20, 28]), rr = d / 2, P = k6oPi(rr), L = pick([20, 25, 30, 35, 40]), cA = k6oR(P.v * rr * rr), rA = L * d, arc = k6oR(P.v * d), tot = k6oR(rA + cA), per = k6oR(2 * L + arc);
    const S = lv === 0 ? [k6oO(cA, [k6oR(cA / 2), arc, cA + rr]), k6oO(tot, [k6oR(rA + cA / 2), k6oR(rA + 2 * cA), tot + d])] : lv === 1 ? [k6oO(rA, [L + d, 2 * (L + d), rA + d]), k6oO(tot, [k6oR(rA + cA / 2), k6oR(rA + 2 * cA), tot + L])] : [k6oO(arc, [k6oR(arc / 2), cA, k6oR(arc * 2)]), k6oO(per, [k6oR(L + arc), k6oR(2 * L + 2 * d + arc), k6oR(per + d)])];
    const k = Math.min(300 / (L + d), 150 / d), W = L * k, H = d * k, x0 = 210 - W / 2, y0 = 180 - H / 2, rp = H / 2;
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? (lv === 2 ? `ความยาวรอบลู่ ${k6oN(per)} ม.` : `พื้นที่ลู่วิ่ง ${k6oN(tot)} ตร.ม.`) : !st.ready ? `ลู่วิ่งยาวตรง ${L} ม. กว้าง ${d} ม. ปลายทั้งสองเป็นครึ่งวงกลม — แตะครึ่งวงกลมทั้งสองข้าง` : lv === 0 ? (st.step === 0 ? `ครึ่งวงกลม 2 ข้างรวมเป็นวงกลม 1 วง มีพื้นที่กี่ตารางเมตร (π = ${P.t})` : 'ลู่วิ่งทั้งหมดมีพื้นที่กี่ตารางเมตร') : lv === 1 ? (st.step === 0 ? 'ส่วนสี่เหลี่ยมผืนผ้ามีพื้นที่กี่ตารางเมตร' : `ลู่วิ่งทั้งหมดมีพื้นที่กี่ตารางเมตร (π = ${P.t})`) : (st.step === 0 ? `ขอบโค้งทั้งสองข้างรวมกันยาวกี่เมตร (π = ${P.t})` : 'วิ่งรอบลู่ 1 รอบ ได้ระยะทางกี่เมตร'),
      hint: st => !st.ready ? 'ครึ่งวงกลมอยู่ที่ปลายซ้ายและขวา' : lv === 0 ? (st.step === 0 ? `${P.t} × ${rr} × ${rr}` : `${L} × ${d} + ${k6oN(cA)}`) : lv === 1 ? (st.step === 0 ? `${L} × ${d}` : `${rA} + ${P.t} × ${rr} × ${rr}`) : (st.step === 0 ? `ครึ่งวง 2 ข้าง = เส้นรอบวง 1 วง = ${P.t} × ${d}` : `${L} + ${L} + ${k6oN(arc)}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.on.includes(id) || st.ready, col = id => has(id) ? '#FFD98A' : st.t === id ? '#FDEFF3' : '#F7B7CC';
        s += `<g data-t="rc" class="ad1-tap"><rect x="${k6tF(x0)}" y="${k6tF(y0)}" width="${k6tF(W)}" height="${k6tF(H)}" fill="${st.t === 'rc' ? '#FDEFF3' : '#BDEBC9'}" stroke="#2E8B57" stroke-width="2.5"/></g>`;
        s += `<g data-t="e1" class="ad1-tap"><path class="${has('e1') && J && st.on.slice(-1)[0] === 'e1' ? 'k5-pop' : ''}" d="M${k6tF(x0)} ${k6tF(y0)} A${k6tF(rp)} ${k6tF(rp)} 0 0 0 ${k6tF(x0)} ${k6tF(y0 + H)}Z" fill="${col('e1')}" stroke="#C2416C" stroke-width="2.5"/></g>`;
        s += `<g data-t="e2" class="ad1-tap"><path class="${has('e2') && J && st.on.slice(-1)[0] === 'e2' ? 'k5-pop' : ''}" d="M${k6tF(x0 + W)} ${k6tF(y0)} A${k6tF(rp)} ${k6tF(rp)} 0 0 1 ${k6tF(x0 + W)} ${k6tF(y0 + H)}Z" fill="${col('e2')}" stroke="#C2416C" stroke-width="2.5"/></g>`;
        s += k6tTx(x0 + W / 2, y0 - 10, `${L} ม.`, { s: 13, c: '#245A9C', th: 1 }) + k6tTx(x0 + 10, y0 + H / 2 + 5, `${d} ม.`, { s: 13, c: '#245A9C', th: 1, a: 'start' });
        if (st.ready) { const c0 = [210, y0 + H + 52], rc = Math.min(34, rp * .7); s += `<g class="${J ? 'k5-in' : ''}">${k6oCirc(c0[0], c0[1], rc, '#FFD98A', '#C2416C', 2.5)}</g>` + k6tTx(c0[0] + rc + 8, c0[1] + 5, '= ครึ่งวง 2 ข้าง', { s: 12, c: '#C2416C', th: 1, a: 'start' }); }
        s += k6Panel(['ลู่วิ่ง =', 'สี่เหลี่ยมผืนผ้า', '+ วงกลม 1 วง', `π = ${P.t}`, st.done ? (lv === 2 ? `รอบลู่ ${k6oN(per)} ม.` : `รวม ${k6oN(tot)} ตร.ม.`) : ''], { c: ['', '#2E8B57', '#C2416C', '#C2410C', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 'rc') return { bad: 'นี่คือส่วนสี่เหลี่ยมผืนผ้า — แตะครึ่งวงกลมทั้งสองข้าง' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === 2) st.ready = true; },
      key: st => ['e1', 'e2'].find(x => !st.on.includes(x)), solve(st) { st.on = ['e1', 'e2']; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ${L} + ${L} + ${k6oN(arc)} = ${k6oN(per)} ม.` : `ถูกต้อง! ${rA} + ${k6oN(cA)} = ${k6oN(tot)} ตร.ม.` }; },

  /* 852 สวนครึ่งวงกลม / เสี้ยววงกลม: แตะขอบทุกส่วน */
  c6oSemi: (_i, _b, _m, r) => { const lv = r.lv || 0, q4 = lv === 2, rr = q4 ? pick([7, 14, 28, 10, 20]) : pick([7, 14, 21, 5, 10]), P = k6oPi(rr), arc = k6oR(P.v * rr * (q4 ? .5 : 1)), per = k6oR(arc + 2 * rr), A = k6oR(P.v * rr * rr / 2);
    const cx = q4 ? 120 : 210, cy = q4 ? 280 : 250, R = q4 ? 200 : 150, NEED = q4 ? ['arc', 'r1', 'r2'] : ['arc', 'dia'];
    const S = lv === 0 ? [k6oO(arc, [k6oR(2 * arc), A, arc + rr]), k6oO(per, [arc, k6oR(arc + rr), k6oR(2 * arc + 2 * rr)])] : lv === 1 ? [k6oO(per, [arc, k6oR(arc + rr), k6oR(2 * arc)]), k6oO(A, [k6oR(2 * A), per, k6oR(A + rr)])] : [k6oO(arc, [k6oR(2 * arc), k6oR(4 * arc), arc + rr]), k6oO(per, [arc, k6oR(arc + rr), k6oR(arc + 4 * rr)])];
    const AM = q4 ? k6oP(cx, cy, R, 45) : k6oP(cx, cy, R, 90), IN = q4 ? [k6oP(cx, cy, R, 0), k6oP(cx, cy, R, 90)] : [[cx, cy], k6oP(cx, cy, R, 60)];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `ความยาวรอบรูป ${k6oN(per)} ม.${lv === 1 ? ` พื้นที่ ${k6oN(A)} ตร.ม.` : ''}` : !st.ready ? `สวน${q4 ? 'เสี้ยววงกลม (¼ วง)' : 'ครึ่งวงกลม'} รัศมี ${rr} ม. — แตะขอบสวนทุกส่วนที่ต้องล้อมรั้ว` : lv === 0 ? (st.step === 0 ? `ขอบโค้งยาวกี่เมตร (π = ${P.t})` : 'ล้อมรั้วรอบสวน ต้องใช้รั้วกี่เมตร') : lv === 1 ? (st.step === 0 ? `ล้อมรั้วรอบสวน ต้องใช้รั้วกี่เมตร (π = ${P.t})` : 'สวนมีพื้นที่กี่ตารางเมตร') : (st.step === 0 ? `ขอบโค้ง (¼ ของเส้นรอบวง) ยาวกี่เมตร (π = ${P.t})` : 'ล้อมรั้วรอบสวน ต้องใช้รั้วกี่เมตร'),
      hint: st => !st.ready ? (q4 ? 'ขอบสวนมีเส้นโค้ง 1 เส้น และรัศมี 2 เส้น' : 'ขอบสวนมีเส้นโค้ง และเส้นผ่านศูนย์กลาง (อย่าลืมด้านตรง!)') : lv === 0 ? (st.step === 0 ? `ครึ่งหนึ่งของเส้นรอบวง = ${P.t} × ${rr}` : `${k6oN(arc)} + ${2 * rr}`) : lv === 1 ? (st.step === 0 ? `${P.t} × ${rr} + ${2 * rr}` : `${P.t} × ${rr} × ${rr} ÷ 2`) : (st.step === 0 ? `2 × ${P.t} × ${rr} ÷ 4` : `${k6oN(arc)} + ${rr} + ${rr}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.on.includes(id) || st.ready, cl = id => has(id) ? '#8A5A2B' : st.t === id ? '#E5487A' : '#2E8B57', an = id => has(id) && J && st.on.slice(-1)[0] === id ? ' class="k5-in"' : '';
        const a0 = 0, a1 = q4 ? 90 : 180; s += `<path d="M${cx} ${cy} L${k6oArc(cx, cy, R, a0, a1, '')}Z" fill="#BDEBC9" stroke="none"/>`;
        s += `<path d="${k6oArc(cx, cy, R, a0, a1)}" fill="none" stroke="${cl('arc')}" stroke-width="${has('arc') ? 6 : 3.5}"${has('arc') ? ' stroke-dasharray="10 4"' : ''}${an('arc')}/>`;
        if (q4) { s += k6tSeg([cx, cy], k6oP(cx, cy, R, 0), cl('r1'), has('r1') ? 6 : 3.5, an('r1')) + k6tSeg([cx, cy], k6oP(cx, cy, R, 90), cl('r2'), has('r2') ? 6 : 3.5, an('r2')) + k6tTx(cx + R / 2, cy + 20, `${rr} ม.`, { s: 13, c: '#245A9C', th: 1 }) + k6tTx(cx - 8, cy - R / 2, `${rr} ม.`, { s: 13, c: '#245A9C', th: 1, a: 'end' }) + k6kSq([cx, cy], k6oP(cx, cy, R, 0), k6oP(cx, cy, R, 90), '#2B2550', 12); }
        else s += k6tSeg(k6oP(cx, cy, R, 180), k6oP(cx, cy, R, 0), cl('dia'), has('dia') ? 6 : 3.5, an('dia')) + k6tTx(cx + R / 2, cy + 20, `${rr} ม.`, { s: 13, c: '#245A9C', th: 1 }) + k6oDot([cx, cy], '#2B2550', 4);
        s += k6tSeg(IN[0], IN[1], st.t === 'in' ? '#E5487A' : '#7B61C9', 2.4, ' stroke-dasharray="6 4"');
        if (!st.ready) { s += k6tDot('arc', AM, 16) + `<g data-t="arc" class="ad1-tap"><path d="${k6oArc(cx, cy, R, a0, a1)}" fill="none" stroke="#fff" stroke-opacity=".01" stroke-width="22"/></g>`; s += k6tHit('in', IN[0], IN[1], q4 ? 30 : 24, 14);
          if (q4) s += k6tHit('r1', [cx, cy], k6oP(cx, cy, R, 0), 20, 20) + k6tHit('r2', [cx, cy], k6oP(cx, cy, R, 90), 20, 20); else s += k6tHit('dia', k6oP(cx, cy, R, 180), [cx - 20, cy], 10, 20) + k6tHit('dia', [cx + 20, cy], k6oP(cx, cy, R, 0), 10, 20); }
        s += k6Panel(['รั้วรอบสวน', q4 ? '= ¼ เส้นรอบวง' : '= ½ เส้นรอบวง', q4 ? '+ รัศมี 2 เส้น' : '+ เส้นผ่านศูนย์กลาง', `π = ${P.t}`, st.done ? `= ${k6oN(per)} ม.` : ''], { c: ['', '#8A5A2B', '#8A5A2B', '#C2410C', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 'in') return { bad: q4 ? 'เส้นนี้อยู่ข้างในสวน ไม่ใช่ขอบสวน' : 'รัศมีเส้นนี้อยู่ข้างในสวน ไม่ใช่ขอบสวน' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (NEED.every(x => st.on.includes(x))) st.ready = true; },
      key: st => NEED.find(x => !st.on.includes(x)), solve(st) { st.on = NEED.slice(); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${k6oN(arc)} + ${2 * rr} = ${k6oN(per)} ม.${lv === 1 ? ` · พื้นที่ ${k6oN(A)} ตร.ม.` : ''}` }; }
});
k6Wrap(K6O_KINDS);
k6tAttach([[841, 'c6oPart', 'ทะเลสาบวงกลม'], [842, 'c6oName', 'ป้ายชื่อวงกลม'], [843, 'c6oCon', 'สร้างวงกลมด้วยวงเวียน'], [844, 'c6oRoll', 'ล้อกลิ้งหาค่าพาย'], [845, 'c6oCirc', 'ทางเดินรอบสระ'], [846, 'c6oPizza', 'พิซซ่าเรียงสลับ'],
  [847, 'c6oArea', 'พื้นที่ลานวงกลม'], [848, 'c6oShade', 'พื้นที่ส่วนที่แรเงา'], [849, 'c6oWheel', 'ล้อจักรยานหมุนหลายรอบ'], [850, 'c6oLawn', 'ปูหญ้าหรือล้อมรั้ว'], [851, 'c6oTrack', 'ลู่วิ่งรูปแคปซูล'], [852, 'c6oSemi', 'สวนครึ่งวงกลม']], LESSONS_P6C8);
