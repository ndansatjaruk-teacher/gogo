/* =========================================================
   v403 (ผู้ใช้ขอ: เกมเสริม ป.3 ภาคเรียนที่ 2) แบบฝึกหัดเสริม ป.3 บทที่ 11 การวัดปริมาตร (ด่าน 1261–1270) · Q.addPlay · คำนำหน้า j3v · ชนิดเกม c3v*
   1261 c3vPour   เทน้ำลงถ้วยตวง/กระบอกตวงให้ถึงขีดที่สั่ง (+100 / ±50 · +10 / ±5) → ต้องเติมอีกกี่ มล. จึงเต็ม
   1262 c3vScoop   ตักน้ำในถังด้วยเหยือก 1 ลิตรทีละเหยือก ส่วนที่เหลือเทลงถ้วยตวง → ? ลิตร ? มล. = ? มล.
   1263 c3vTool    เลือกเครื่องตวง (25 · 100 · 500 มล. · 1 ลิตร): ตวงครั้งเดียวและขนาดใกล้ที่สุด → ขนาดกี่ มล.
   1264 c3vGuess   คาดคะเนเป็นลิตร (เทียบขวด 1 ลิตร) → เทขวด 1 ลิตรจริงทีละขวดจนเต็ม → คลาดเคลื่อนกี่ลิตร
   1265 c3vSpoon   ตักช้อนชาใส่ช้อนโต๊ะ / ถ้วยตวงใส่เหยือก 1 ลิตร จนเต็ม → ความสัมพันธ์ของหน่วย
   1266 c3vSign    เทียบปริมาตรคนละหน่วย 3 คู่: แตะ > < = → ข้อใดเปลี่ยนหน่วยถูก
   1267 c3vAdd     ตั้งบวก/ลบ ลิตร มิลลิลิตร (j3lColG)
   1268 c3vTank    เทขวดเท่ากันลงโอ่ง (×) · แก้วละ 250 มล. หลายแก้ว · แบ่งน้ำใส่แก้วเท่า ๆ กัน (÷)
   1269 c3vTub     โจทย์บวกลบ: เติมน้ำ / ใช้น้ำ / สองขั้น พร้อมระดับน้ำในถัง
   1270 c3vShop    โจทย์เปรียบเทียบ คูณ หาร (นมวันละ 250 มล. · น้ำ 3 ลิตร แก้วละ 250 มล.)
   ไฟล์นี้อยู่หลัง p3vd.js (ใช้ j3lColG / j3lU2 / j3lUniq ของ p3jl.js) · ตัวเลขไม่เกิน 100,000
   ========================================================= */
const j3vLM = ml => j3lU2(Math.floor(ml / 1000), ml % 1000, 'ลิตร', 'มล.');
/* ถ้วยตวง/กระบอกตวงของบทนี้ (v3JugSVG) วางที่ x, y ขนาด k (กว้าง 140 × สูง 210 หน่วย) */
const j3vJug = (cap, ml, x, y, k, o = {}) => s9dG(v3JugSVG(cap, ml, o), x - (o.kind === 'cyl' ? 20 * k : 0), y, k);
const J3V_TOOL = [['น้ำปลา', 20, 'c25'], ['น้ำมะนาว', 15, 'c25'], ['นมสด', 90, 'u100'], ['น้ำเชื่อม', 80, 'u100'], ['น้ำส้ม', 300, 'c500'], ['น้ำมันพืช', 450, 'c500'], ['น้ำมะพร้าว', 800, 'u1000'], ['น้ำซุป', 900, 'u1000']];
const J3V_EST = [['กระติกน้ำ', 'jar', 3], ['หม้อ', 'jar', 4], ['ถังน้ำ', 'tank', 8], ['กะละมัง', 'basin', 6], ['ถังน้ำใบใหญ่', 'tank', 10]];

Object.assign(AD1_GEN, Object.fromEntries(['c3vPour', 'c3vScoop', 'c3vTool', 'c3vGuess', 'c3vSpoon', 'c3vSign', 'c3vAdd', 'c3vTank', 'c3vTub', 'c3vShop'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1261 เทน้ำให้ถึงขีด */
  c3vPour(_i, _b, _m, r) { const lv = r.lv || 0, C = [{ cap: 500, kind: 'jug', big: 100, sm: 50 }, { cap: 100, kind: 'cyl', big: 10, sm: 5 }, { cap: 1000, kind: 'jug', big: 100, sm: 50 }][lv], T = rnd(2, C.cap / C.sm - 2) * C.sm, need = C.cap - T;
    const B = [['a', `+${C.big} มล.`, C.big, '#2F7BC0'], ['b', `+${C.sm} มล.`, C.sm, '#1E9C70'], ['c', `−${C.sm} มล.`, -C.sm, '#EC7F1E']];
    return { ready: false, init(st) { st.v = 0; },
      ask: st => !st.ready ? `เทน้ำลง${C.kind === 'cyl' ? 'กระบอกตวง' : 'ถ้วยตวง'}ให้ได้ ${fmt(T)} มิลลิลิตร แล้วแตะ “พอดีแล้ว”` : st.done ? `เติมอีก ${fmt(need)} มล. จึงเต็ม` : `${C.kind === 'cyl' ? 'กระบอกตวง' : 'ถ้วยตวง'}จุ ${fmt(C.cap)} มล. ต้องเติมอีกกี่มิลลิลิตรจึงเต็ม`,
      hint: st => !st.ready ? `ขีดยาวมีตัวเลข · ขีดสั้น 1 ช่อง = ${C.sm} มิลลิลิตร — อ่านที่ระดับผิวน้ำ` : `${fmt(C.cap)} − ${fmt(T)}`,
      draw(st) { let s = j3Bg({ trees: false }) + j3vJug(C.cap, st.v, 70, 20, 1.45, { kind: C.kind, col: '#7FC8F0' });
        s += qzTag(440, 52, `${fmt(T)} มล.`, { s: 22, ...QZ_BLU, w: 170 });
        if (!st.ready) { B.forEach(([id, t, , c], j) => { s += bvlBtn(id, 340, 98 + j * 58, 200, 48, t, c, 18); }); s += bvlBtn('ok', 340, 276, 200, 48, 'พอดีแล้ว', '#7E6ED6', 18); }
        else s += qzTag(440, 160, st.done ? `ว่างอีก ${fmt(need)} มล.` : `จุ ${fmt(C.cap)} มล.`, { s: 18, ...QZ_GRN, w: 210, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const b = B.find(x => x[0] === id);
        if (b) { const v = st.v + b[2]; if (v < 0) return { bad: 'ยังไม่มีน้ำให้เทออก' }; if (v > C.cap) return { bad: 'น้ำจะล้นถ้วย!' }; st.v = v; sfx.pop && sfx.pop(b[2] > 0 ? 5 : 2); return; }
        if (id === 'ok') { if (st.v !== T) return { bad: `ตอนนี้ ${fmt(st.v)} มล. ${st.v > T ? 'มากเกินไป' : 'ยังน้อยไป'} — ต้องการ ${fmt(T)} มล.` }; st.ready = true; } },
      key: st => st.v + C.big <= T ? 'a' : st.v < T ? 'b' : st.v > T ? 'c' : 'ok', solve(st) { st.v = T; st.ready = true; },
      steps: [{ ans: fmt(need), opts: j3Opts(need, [T, need + C.sm, need - C.sm].filter(x => x > 0 && x !== need)) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(C.cap)} − ${fmt(T)} = ${fmt(need)} มิลลิลิตร` }; },

  /* 1262 ตักน้ำด้วยเหยือก 1 ลิตร */
  c3vScoop(_i, _b, _m, r) { const lv = r.lv || 0, a = lv === 0 ? rnd(1, 3) : rnd(2, 5), b = lv === 2 ? rnd(1, 9) * 10 + (rnd(0, 1) ? 0 : 0) : rnd(1, 9) * 100 + (lv === 1 ? 50 * rnd(0, 1) : 0), V = a * 1000 + b;
    return { ready: false, init(st) { st.k = 0; st.rest = false; },
      ask: st => !st.ready ? `ถังมีน้ำเท่าไร — ตักด้วยเหยือก 1 ลิตรทีละเหยือก ส่วนที่เหลือไม่เต็มเหยือกให้เทลงถ้วยตวง` : st.done ? `${j3vLM(V)} = ${fmt(V)} มล.` : st.step === 0 ? 'ถังมีน้ำเท่าไร' : `${j3vLM(V)} เท่ากับกี่มิลลิลิตร`,
      hint: st => !st.ready ? (st.wrong >= 2 ? 'วิธีคิดทีละขั้น: ถ้าน้ำในถังเหลือตั้งแต่ 1 ลิตร ตักเหยือกได้อีก · ไม่ถึง 1 ลิตร แตะ “เทลงถ้วยตวง”' : '1 เหยือก = 1 ลิตร = 1,000 มิลลิลิตร') : st.step === 0 ? `ตักได้ ${a} เหยือก กับในถ้วยตวงอีก ${b} มล.` : `${a} ลิตร = ${fmt(a * 1000)} มล. แล้วบวก ${b}${b < 100 ? ` (ไม่ใช่ ${a}${b})` : ''}`,
      draw(st) { const left = V - st.k * 1000 - (st.rest ? b : 0); let s = j3Bg({ trees: false }) + bvlCont('tank', 30, 92, 2.3, left / 6000, { col: '#7FC8F0' }) + ad1T(104, 300, 'ถังน้ำ', { s: 14, th: 1 });
        for (let j = 0; j < st.k; j++) s += bvlCont('jug', 196 + (j % 3) * 76, 40 + Math.floor(j / 3) * 108, 1.05, 1, { col: '#7FC8F0' }) + ad1T(230 + (j % 3) * 76, 140 + Math.floor(j / 3) * 108, '1 ลิตร', { s: 12, c: '#1F5F94', th: 1 });
        const sm = b < 100; s += j3vJug(sm ? 100 : 1000, st.rest ? b : 0, 440, 22, 1.05, { kind: sm ? 'cyl' : 'jug', col: '#7FC8F0' });
        if (!st.ready) s += bvlBtn('jug', 196, 276, 180, 48, 'ตักเหยือก 1 ลิตร', '#2F7BC0', 15) + bvlBtn('rest', 392, 276, 190, 48, sm ? 'เทลงกระบอกตวง' : 'เทลงถ้วยตวง', '#1E9C70', 16);
        else s += qzTag(390, 300, `${st.k} เหยือก กับ ${b} มล.`, { s: 16, ...QZ_GRN, w: 240, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const left = V - st.k * 1000;
        if (id === 'jug') { if (left < 1000) return { bad: 'น้ำในถังเหลือไม่ถึง 1 ลิตร ตักเต็มเหยือกไม่ได้แล้ว' }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; }
        if (id === 'rest') { if (left >= 1000) return { bad: 'น้ำในถังยังมีตั้งแต่ 1 ลิตร ตักเหยือกได้อีก' }; st.rest = true; st.ready = true; } },
      key: st => V - st.k * 1000 >= 1000 ? 'jug' : 'rest', solve(st) { st.k = a; st.rest = true; st.ready = true; },
      steps: [{ ans: j3vLM(V), opts: j3lUniq(j3vLM(V), [j3lU2(a + 1, b, 'ลิตร', 'มล.'), j3lU2(a, b < 500 ? b + 100 : b - 100, 'ลิตร', 'มล.'), j3lU2(b % 10 ? b : b / 10 > 9 ? a + 2 : b / 10, a, 'ลิตร', 'มล.')]), wide: true }, { ans: fmt(V), opts: j3Opts(V, [+(String(a) + String(b)), a * 100 + b, a * 10000 + b].filter(x => x !== V && x <= 100000)) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${j3vLM(V)} = ${fmt(a * 1000)} + ${b} = ${fmt(V)} มิลลิลิตร` }; },

  /* 1263 เลือกเครื่องตวง */
  c3vTool(_i, _b, _m, r) { const lv = r.lv || 0, [nm, ml, best] = pick(J3V_TOOL.filter((x, i) => lv === 0 ? i < 4 : lv === 1 ? i >= 2 && i < 6 : i >= 4)), K = ['c25', 'u100', 'c500', 'u1000'], SZ = k => V3_TOOL[k][1] >= 1000 ? '1 ลิตร' : `${V3_TOOL[k][1]} มล.`;
    return { ready: false, init(st) { st.on = null; },
      ask: st => !st.ready ? `ตวง${nm} ${ml} มิลลิลิตร — แตะเครื่องตวงที่เหมาะที่สุด` : st.done ? `${V3_TOOL[best][0]}ขนาด ${SZ(best)}` : 'เครื่องตวงที่เลือกมีขนาดเท่าใด',
      hint: st => !st.ready ? 'ตวงครั้งเดียวได้ (ขนาดไม่น้อยกว่าที่ต้องการ) และขนาดใกล้ที่สุด จะอ่านขีดได้ละเอียด' : 'ดูขนาดใต้เครื่องตวง',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="16" y="70" width="140" height="200" rx="16" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2"/>` + bvlCont('bottle', 54, 96, 1, .7, { col: { 'น้ำปลา': '#C98A4B', 'น้ำมะนาว': '#E8E36A', 'นมสด': '#F4F1E6', 'น้ำเชื่อม': '#F2C66A', 'น้ำส้ม': '#FFB534', 'น้ำมันพืช': '#F2D16B', 'น้ำมะพร้าว': '#EAF2E0', 'น้ำซุป': '#E9C79A' }[nm] }) + ad1T(86, 212, nm, { s: 15, th: 1 }) + ad1T(86, 240, `${ml} มล.`, { s: 17, c: '#C2185B', th: 1 });
        K.forEach((k, j) => { const x = 232 + j * 98, ok = st.ready && k === best, on = st.on === k; s += `<g${st.ready ? '' : ` data-t="k${j}" class="ad1-tap"`}><rect x="${x - 45}" y="60" width="90" height="214" rx="14" fill="${ok ? '#D9F2E7' : '#fff'}" stroke="${ok ? '#1E9C70' : on ? '#E04D5E' : '#C9C3E3'}" stroke-width="${ok || on ? 3 : 2}"/>` + j3vJug(V3_TOOL[k][1], ok ? ml : 0, x - 40, 66, .57, { kind: V3_TOOL[k][2] }) + ad1T(x, 208, V3_TOOL[k][0], { s: 13, c: '#5E5883', th: 1 }) + `<rect x="${x - 38}" y="222" width="76" height="34" rx="9" fill="#FFF0B8" stroke="#E5A92E" stroke-width="2"/>` + ad1T(x, 245, SZ(k), { s: 14, c: '#6B3E12', th: 1 }) + '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const k = K[+id.slice(1)], c = V3_TOOL[k][1]; st.on = k;
        if (c < ml) return { bad: `${SZ(k)} น้อยกว่า ${ml} มล. ต้องตวงหลายครั้ง` }; if (k !== best) return { bad: `ตวงได้ แต่ ${SZ(k)} ใหญ่เกินไป ขีดห่าง อ่านไม่ละเอียด — มีขนาดที่ใกล้กว่านี้` }; st.ready = true; },
      key: () => 'k' + K.indexOf(best), solve(st) { st.on = best; st.ready = true; },
      steps: [{ ans: SZ(best), opts: K.map(SZ), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ตวง${nm} ${ml} มล. ใช้${V3_TOOL[best][0]}ขนาด ${SZ(best)}` }; },

  /* 1264 คาดคะเนแล้วตวงจริง */
  c3vGuess(_i, _b, _m, r) { const lv = r.lv || 0, [nm, kind, real] = pick(J3V_EST.filter((x, i) => lv === 0 ? x[2] <= 4 : lv === 1 ? x[2] >= 4 && x[2] <= 8 : x[2] >= 6)), near = [real - 1, real + 1], far = real * 10, C = shuffle([...near, far]);
    const steps = [{ ans: 1, opts: [0, 1, 2, 3] }];
    return { ready: false, init(st) { st.g = null; st.k = 0; },
      ask: st => st.g == null ? `${nm}จุน้ำประมาณกี่ลิตร — เทียบกับขวด 1 ลิตร แล้วแตะค่าที่คาดคะเน` : !st.ready ? `ตวงจริง: แตะ “เทขวด 1 ลิตร” จนเต็ม${nm} แล้วแตะ “เต็มแล้ว” (เทแล้ว ${st.k} ขวด)` : st.done ? `คาด ${st.g} · จริง ${real} → คลาดเคลื่อน 1 ลิตร` : `คาดไว้ ${st.g} ลิตร จุจริง ${real} ลิตร คลาดเคลื่อนกี่ลิตร`,
      hint: st => st.g == null ? `ขวดนี้จุ 1 ลิตร — ${nm}ใหญ่กว่าขวดประมาณกี่เท่า` : !st.ready ? 'เทจนน้ำถึงขอบบน' : `${Math.max(st.g, real)} − ${Math.min(st.g, real)}`,
      draw(st) { let s = j3Bg({ trees: false }) + bvlCont('bottle', 30, 120, 1.2, 1, { col: '#7FC8F0' }) + ad1T(68, 236, 'ขวด 1 ลิตร', { s: 13, th: 1 });
        s += bvlCont(kind, 140, kind === 'basin' ? 60 : 50, 2.6, st.k / real, { col: '#7FC8F0', marks: st.k ? st.k : 0, every: 0 }) + ad1T(223, 300, nm, { s: 15, th: 1 });
        if (st.g == null) C.forEach((v, j) => { s += `<g data-t="c${j}" class="ad1-tap"><rect x="400" y="${70 + j * 66}" width="170" height="52" rx="14" fill="#EEF6FF" stroke="#2F7BC0" stroke-width="2.5"/>${ad1T(485, 103 + j * 66, `≈ ${v} ลิตร`, { s: 18, c: '#1F5F94', th: 1 })}</g>`; });
        else { s += qzTag(485, 60, `คาดไว้ ${st.g} ลิตร`, { s: 16, f: '#FFF6E8', st: '#E5A92E', c: '#8A6400', w: 180, th: 1 }) + qzTag(485, 110, `เทแล้ว ${st.k} ขวด`, { s: 16, ...QZ_BLU, w: 180, th: 1 });
          if (!st.ready) s += bvlBtn('pour', 400, 160, 170, 50, 'เทขวด 1 ลิตร', '#2F7BC0', 16) + bvlBtn('full', 400, 226, 170, 50, 'เต็มแล้ว', '#7E6ED6', 17); }
        return s; },
      tap(id, st) { if (st.ready) return;
        if (id[0] === 'c' && st.g == null) { const v = C[+id.slice(1)]; if (v === far) return { bad: `${v} ลิตร = ขวด 1 ลิตร ${v} ขวด — มากเกินไปสำหรับ${nm}` }; st.g = v; steps[0].ans = Math.abs(v - real); sfx.pop && sfx.pop(5); return; }
        if (id === 'pour') { if (st.k >= real) return { bad: `${nm}เต็มแล้ว เทอีกจะล้น!` }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; }
        if (id === 'full') { if (st.k < real) return { bad: `ยังไม่เต็ม${nm}` }; st.ready = true; } },
      key: st => st.g == null ? 'c' + C.indexOf(near[0]) : st.k < real ? 'pour' : 'full', solve(st) { st.g = st.g == null ? near[0] : st.g; steps[0].ans = Math.abs(st.g - real); st.k = real; st.ready = true; },
      steps, dots: () => [], doneMsg: st => `ถูกต้อง! ${nm}จุ ${real} ลิตร คาดไว้ ${st.g} ลิตร คลาดเคลื่อน ${Math.abs(st.g - real)} ลิตร` }; },

  /* 1265 ช้อนชา ช้อนโต๊ะ ถ้วยตวง ลิตร */
  c3vSpoon(_i, _b, _m, r) { const lv = r.lv || 0, M = [{ from: 'ช้อนชา', to: '1 ช้อนโต๊ะ', fm: 5, cap: 15, n: 3, q: '1 ช้อนโต๊ะ เท่ากับกี่ช้อนชา', ans: 3, alt: [5, 15, 10] }, { from: 'ถ้วยตวง', to: '1 ลิตร', fm: 250, cap: 1000, n: 4, q: '1 ลิตร เท่ากับกี่ถ้วยตวง', ans: 4, alt: [10, 2, 250] }, { from: 'ช้อนชา', to: '2 ช้อนโต๊ะ', fm: 5, cap: 30, n: 6, q: '2 ช้อนโต๊ะ เท่ากับกี่ช้อนชา', ans: 6, alt: [2, 3, 30] }][lv];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ตักทีละ 1 ${M.from} เทลงจนได้ ${M.to} (ขีดแดง) แล้วแตะ “ครบแล้ว”` : st.done ? `${M.to} = ${M.n} ${M.from}` : M.q,
      hint: st => !st.ready ? `1 ${M.from} = ${M.fm} มิลลิลิตร · ${M.to} = ${M.cap} มิลลิลิตร` : `${M.cap} ÷ ${M.fm} = ${M.n}`,
      draw(st) { const v = st.k * M.fm, cyl = M.cap < 100; let s = j3Bg({ trees: false }) + j3vJug(cyl ? 50 : 1000, v, cyl ? 230 : 210, 20, 1.42, { kind: cyl ? 'cyl' : 'jug', target: M.cap, col: '#F2D16B' }) + ad1T(cyl ? 300 : 310, 330, `${M.to} = ${fmt(M.cap)} มล.`, { s: 14, c: '#C2185B', th: 1 });
        s += M.from === 'ช้อนชา' ? `<g transform="translate(46 110) scale(1.7)">${V3_SPOON.tsp[2]}</g>` : `<g transform="translate(46 100) scale(1.7)">${V3_SPOON.cup[2]}</g>`;
        s += ad1T(100, 232, `1 ${M.from} = ${M.fm} มล.`, { s: 14, th: 1 }) + ad1T(100, 262, `ตักแล้ว ${st.k} ครั้ง`, { s: 15, c: '#1F5F94', th: 1 });
        if (!st.ready) s += bvlBtn('add', 420, 110, 160, 52, `เท 1 ${M.from}`, '#2F7BC0', 16) + bvlBtn('ok', 420, 186, 160, 52, 'ครบแล้ว', '#7E6ED6', 17);
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'add') { if (st.k >= M.n) return { bad: 'ถึงขีดแดงแล้ว เทอีกจะเกิน' }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; } if (id === 'ok') { if (st.k < M.n) return { bad: 'ยังไม่ถึงขีดแดง' }; st.ready = true; } },
      key: st => st.k < M.n ? 'add' : 'ok', solve(st) { st.k = M.n; st.ready = true; },
      steps: [{ ans: M.ans, opts: [...new Set([M.ans, ...M.alt])].slice(0, 4).sort((a, b) => a - b) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${M.to} = ${fmt(M.cap)} มล. = ${M.n} ${M.from}` }; },

  /* 1266 เทียบ > < = ต่างหน่วย */
  c3vSign(_i, _b, _m, r) { const lv = r.lv || 0, mk = () => { const a = rnd(1, 4), b = lv === 0 ? rnd(1, 9) * 100 : rnd(1, 99) * (lv === 1 ? 5 : 1), L = a * 1000 + b, t = rnd(0, 2), R = t === 0 ? L : t === 1 ? L + pick([10, 50, 100, 1]) : L - pick([10, 50, 100, 1]); return { L, R, ls: j3vLM(L), rs: `${fmt(R)} มล.`, sg: L > R ? '>' : L < R ? '<' : '=' }; };
    let P; do { P = [mk(), mk(), mk()]; } while (new Set(P.map(p => p.sg)).size < 2);
    const fix = P[rnd(0, 2)], right = `${fix.ls} = ${fmt(fix.L)} มล.`;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ข้อ ${st.k + 1} / 3: เติม > < หรือ = (เปลี่ยนเป็นมิลลิลิตรก่อน)` : st.done ? right : 'ข้อใดเปลี่ยนหน่วยถูกต้อง',
      hint: st => !st.ready ? `${P[st.k].ls} = ${fmt(P[st.k].L)} มล.` : '1 ลิตร = 1,000 มิลลิลิตร',
      draw(st) { let s = j3Bg({ trees: false });
        P.forEach((p, j) => { const y = 60 + j * 74, done = j < st.k, cur = j === st.k && !st.ready; s += `<rect x="30" y="${y - 30}" width="540" height="60" rx="14" fill="${done ? '#E8F8EF' : cur ? '#FFFDF6' : '#F2F0FA'}" stroke="${done ? '#1E9C70' : cur ? '#E5A92E' : '#D9D3EC'}" stroke-width="${cur ? 3 : 2}"/>` + ad1T(160, y + 7, p.ls, { s: 19, th: 1 }) + ad1T(440, y + 7, p.rs, { s: 19, th: 1 }) + `<rect x="276" y="${y - 22}" width="48" height="44" rx="10" fill="#fff" stroke="#C9C3E3" stroke-width="2"/>` + ad1T(300, y + 9, done ? p.sg : '?', { s: 24, c: done ? '#1E9C70' : '#B0A8D0' }) + (done ? ad1T(160, y + 25, `= ${fmt(p.L)} มล.`, { s: 11, c: '#1E7A58', th: 1 }) : ''); });
        if (!st.ready) ['>', '<', '='].forEach((g, j) => { s += `<g data-t="g${j}" class="ad1-tap"><rect x="${150 + j * 110}" y="272" width="90" height="56" rx="14" fill="#2F7BC0"/>${ad1T(195 + j * 110, 310, g, { s: 30, c: '#fff' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const g = ['>', '<', '='][+id.slice(1)], p = P[st.k]; if (g !== p.sg) return { bad: `${p.ls} = ${fmt(p.L)} มล. เทียบกับ ${p.rs} — ไม่ใช่ “${g}”` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.ready = true; },
      key: st => 'g' + ['>', '<', '='].indexOf(P[st.k].sg), solve(st) { st.k = 3; st.ready = true; },
      steps: [{ ans: right, opts: j3lUniq(right, [`${fix.ls} = ${fmt(Math.floor(fix.L / 1000) * 100 + fix.L % 1000)} มล.`, `${fix.ls} = ${fmt(+(String(Math.floor(fix.L / 1000)) + String(fix.L % 1000)) === fix.L ? fix.L + 1000 : +(String(Math.floor(fix.L / 1000)) + String(fix.L % 1000)))} มล.`, `${fix.ls} = ${fmt(fix.L + 1000)} มล.`]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${right}` }; },

  /* 1267 ตั้งบวก / ลบ ลิตร มิลลิลิตร */
  c3vAdd(_i, _b, _m, r) { const lv = r.lv || 0, op = lv === 1 || (lv === 2 && rnd(0, 1)) ? '−' : '+', U = ['ลิตร', 'มล.', 1000];
    let A0, A1, B0, B1; do { A0 = rnd(5, 40); B0 = rnd(2, A0 - 2); A1 = lv === 2 ? rnd(101, 999) : rnd(1, 99) * 10; B1 = lv === 2 ? rnd(101, 999) : rnd(1, 99) * 10; } while (A1 >= 1000 || B1 >= 1000 || (op === '+' ? A1 + B1 <= 1000 : A1 >= B1));
    return j3lColG(U, A0, A1, B0, B1, op, s => s + bvlCont('tank', 500, 210, 1.1, .6, { col: '#7FC8F0' })); },

  /* 1268 เทขวดลงโอ่ง (×) / แบ่งน้ำ (÷) */
  c3vTank(_i, _b, _m, r) { const lv = r.lv || 0;
    if (lv === 2) { const n = rnd(2, 5), q = rnd(3, 9) * 100 + pick([0, 50]), T = q * n;
      return { ready: true,
        ask: st => st.done ? `แก้วละ ${fmt(q)} มล.` : st.step === 0 ? `น้ำผลไม้ ${j3vLM(T)} เทใส่ ${n} แก้วเท่า ๆ กัน — ขั้นแรก เปลี่ยนเป็นมิลลิลิตร` : `${fmt(T)} ÷ ${n} = ? มล.`,
        hint: st => st.step === 0 ? `${Math.floor(T / 1000)} ลิตร = ${fmt(Math.floor(T / 1000) * 1000)} มล.` : `${n} × ? = ${fmt(T)}`,
        draw(st) { let s = j3Bg() + qzTag(300, 44, `น้ำผลไม้ ${j3vLM(T)} แบ่ง ${n} แก้ว`, { s: 19, ...QZ_BLU, w: 330, th: 1 }) + bvlCont('jug', 60, 110, 1.8, st.done ? 0 : .8, { col: '#FFB534' });
          for (let j = 0; j < n; j++) s += bvlCont('glass', 220 + j * 76, 160, 1, st.done ? .75 : 0, { col: '#FFB534' }) + (st.done ? ad1T(252 + j * 76, 262, `${fmt(q)} มล.`, { s: 12, c: '#1E7A58', th: 1 }) : '');
          return s; },
        steps: [{ ans: fmt(T), opts: j3Opts(T, [Math.floor(T / 1000) * 100 + T % 1000, +(String(Math.floor(T / 1000)) + String(T % 1000)), Math.floor(T / 1000) + T % 1000].filter(x => x !== T)) }, { ans: fmt(q), opts: j3Opts(q, [q + 100, q - 50, Math.floor(T / n / 10)].filter(x => x > 0 && x !== q)) }],
        dots: () => [], doneMsg: () => `ถูกต้อง! ${j3vLM(T)} = ${fmt(T)} มล. ÷ ${n} = ${fmt(q)} มล.` }; }
    const n = lv === 1 ? rnd(4, 8) : rnd(3, 5), p = lv === 1 ? pick([150, 200, 250, 300]) : rnd(1, 2) * 1000 + rnd(1, 9) * 100 + pick([0, 50]), T = p * n, ct = lv === 1 ? 'แก้ว' : 'ขวด';
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${ct}ละ ${j3vLM(p)} เทลงโอ่ง ${n} ${ct} — แตะ “เท” ทีละ${ct}แล้วแตะ “ครบ”` : st.done ? `${j3vLM(p)} × ${n} = ${j3vLM(T)}` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : 'น้ำในโอ่งมีเท่าไร',
      hint: st => !st.ready ? `เท ${n} ${ct}` : st.step === 0 ? `${ct}ละเท่ากัน ${n} ${ct} → คูณ` : `มล.: ${p % 1000} × ${n} = ${fmt(p % 1000 * n)} มล. = ${j3vLM(p % 1000 * n)} → ทด`,
      draw(st) { let s = j3Bg({ trees: false }) + qzTag(300, 40, `${ct}ละ ${j3vLM(p)}`, { s: 18, ...QZ_BLU, w: 250, th: 1 }) + bvlCont('jar', 230, 90, 2.2, st.k / (n + 1.5), { col: '#7FC8F0' });
        for (let j = st.k; j < n; j++) s += bvlCont(lv === 1 ? 'glass' : 'bottle', 30 + (j - st.k) % 3 * 56, 90 + Math.floor((j - st.k) / 3) * 90, .8, lv === 1 ? .8 : .9, { col: '#7FC8F0' });
        s += ad1T(300, 284, `เทแล้ว ${st.k} ${ct}`, { s: 15, c: '#1F5F94', th: 1 });
        if (!st.ready) s += bvlBtn('add', 440, 120, 130, 50, 'เท', '#2F7BC0', 18) + bvlBtn('fin', 440, 190, 130, 50, 'ครบ', '#7E6ED6', 18);
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'add') { if (st.k >= n) return { bad: `ครบ ${n} ${ct}แล้ว` }; st.k++; sfx.pop && sfx.pop(st.k + 2); return; } if (id === 'fin') { if (st.k < n) return { bad: `ยังเทไม่ครบ ${n} ${ct}` }; st.ready = true; } },
      key: st => st.k < n ? 'add' : 'fin', solve(st) { st.k = n; st.ready = true; },
      steps: [{ ans: `${j3vLM(p)} × ${n}`, opts: shuffle([`${j3vLM(p)} × ${n}`, `${j3vLM(p)} + ${n}`, `${j3vLM(p)} ÷ ${n}`]), wide: true }, { ans: j3vLM(T), opts: j3lUniq(j3vLM(T), [j3lU2(Math.floor(p / 1000) * n, p % 1000 * n, 'ลิตร', 'มล.'), j3vLM(T + 1000), j3vLM(T > 1000 ? T - 1000 : T + 2000)]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${j3vLM(p)} × ${n} = ${j3vLM(T)}` }; },

  /* 1269 โจทย์บวกลบ: ถังน้ำ */
  c3vTub(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM), f = j3vLM; let a, b, c, story, sent, w, ans, aw, lv0, lv1;
    if (lv === 0) { a = rnd(2, 8) * 1000 + rnd(1, 9) * 100; b = rnd(1, 5) * 1000 + rnd(1, 9) * 100; while (a % 1000 + b % 1000 < 1000) b += 100; if (b === a) b += 1000; story = [`ถังมีน้ำ ${f(a)} ${nm}เติมน้ำอีก ${f(b)}`, 'ตอนนี้ถังมีน้ำเท่าไร']; sent = `${f(a)} + ${f(b)}`; w = [`${f(a)} − ${f(b)}`, `${f(b)} − ${f(a)}`]; ans = f(a + b); aw = [j3lU2(Math.floor(a / 1000) + Math.floor(b / 1000), a % 1000 + b % 1000, 'ลิตร', 'มล.'), f(a + b + 1000), f(a + b - 100)]; lv0 = a; lv1 = a + b; }
    else if (lv === 1) { a = rnd(10, 20) * 1000 + rnd(1, 4) * 100; b = rnd(3, 8) * 1000 + rnd(5, 9) * 100; story = [`ถังมีน้ำ ${f(a)} ใช้รดน้ำต้นไม้ไป ${f(b)}`, 'เหลือน้ำในถังเท่าไร']; sent = `${f(a)} − ${f(b)}`; w = [`${f(a)} + ${f(b)}`, `${f(b)} − ${f(a)}`]; ans = f(a - b); aw = [j3lU2(Math.floor(a / 1000) - Math.floor(b / 1000), b % 1000 - a % 1000, 'ลิตร', 'มล.'), f(a - b + 1000), f(a - b + 100)]; lv0 = a; lv1 = a - b; }
    else { a = rnd(8, 15) * 1000 + rnd(1, 9) * 100; b = rnd(2, 6) * 1000 + rnd(1, 9) * 100; c = rnd(3, 9) * 1000 + rnd(1, 9) * 100; story = [`ถังมีน้ำ ${f(a)} เติมอีก ${f(b)}`, `แล้วตักไปล้างจาน ${f(c)} เหลือน้ำเท่าไร`]; sent = `${f(a)} + ${f(b)} − ${f(c)}`; w = [`${f(a)} − ${f(b)} + ${f(c)}`, `${f(a)} + ${f(b)} + ${f(c)}`]; ans = f(a + b - c); aw = [f(a + b + c), f(a - b + c), f(a + b - c + 1000)]; lv0 = a; lv1 = a + b - c; }
    return { ready: true,
      ask: st => st.done ? `ตอบ ${ans}` : st.step === 0 ? `${story.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 0 ? 'เติมเพิ่ม → บวก' : lv === 1 ? 'ใช้ไป เหลือ → ลบ' : 'เติม → บวก · ตักไป → ลบ') : 'ตั้งลิตรตรงลิตร มิลลิลิตรตรงมิลลิลิตร เริ่มที่มิลลิลิตร ครบ 1,000 ทด 1 ลิตร',
      draw(st) { const mx = Math.max(a + (b || 0), a) * 1.15; let s = j3Bg() + bmzStory(story, 10) + bvlCont('tank', 130, 112, 2.2, (st.done ? lv1 : lv0) / mx, { col: '#7FC8F0' }) + ad1T(200, 316, st.done ? ans : f(lv0), { s: 15, c: '#1F5F94', th: 1 });
        s += lv === 1 ? p1Art('sprout', 420, 290, 90) : lv === 2 ? p1Art('bowl', 430, 280, 80) : p1Move('p1-bob', bvlCont('jug', 380, 140, 1.4, .8, { col: '#7FC8F0' }), -.3);
        return s; },
      steps: [{ ans: sent, opts: shuffle([sent, ...w]), wide: true, cls: 'bl-long' }, { ans, opts: j3lUniq(ans, aw), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${sent} = ${ans}` }; },

  /* 1270 โจทย์เปรียบเทียบ คูณ หาร */
  c3vShop(_i, _b, _m, r) { const lv = r.lv || 0, nm = pick(BTM_NM); let T;
    if (lv === 0) { const big = rnd(2, 3) * 1000 + pick([0, 500]), sm = pick([600, 750, 450, 900]); T = { s: [`ขวดใหญ่จุ ${j3vLM(big)} ขวดเล็กจุ ${sm} มิลลิลิตร`, 'ขวดใหญ่จุมากกว่าขวดเล็กกี่มิลลิลิตร'], sent: `${fmt(big)} − ${sm}`, w: [`${j3vLM(big).split(' ')[0]} − ${sm}`, `${fmt(big)} + ${sm}`], ans: `${fmt(big - sm)} มล.`, aw: [`${fmt(Math.abs(Math.floor(big / 1000) * 100 - sm) || 50)} มล.`, `${fmt(big + sm)} มล.`, `${fmt(big - sm + 100)} มล.`], pic: ['bottle', 2] }; }
    else if (lv === 1) { const d = pick([200, 250]), n = rnd(4, 9), Tt = d * n; T = { s: [`${nm}ดื่มนมวันละ ${d} มิลลิลิตร`, `${n} วัน ดื่มนมกี่ลิตร กี่มิลลิลิตร`], sent: `${d} × ${n}`, w: [`${d} + ${n}`, `${d} ÷ ${n}`], ans: j3vLM(Tt), aw: [`${fmt(Tt)} ลิตร`, j3vLM(Tt + 1000), j3vLM(d + n)], pic: ['milk', Math.min(n, 7)] }; }
    else { const g = pick([200, 250, 500]), L = rnd(2, 5), N = L * 1000 / g; T = { s: [`น้ำมะพร้าว ${L} ลิตร เทใส่แก้วละ ${g} มิลลิลิตร`, 'ได้กี่แก้ว'], sent: `${fmt(L * 1000)} ÷ ${g}`, w: [`${L} ÷ ${g}`, `${fmt(L * 1000)} × ${g}`], ans: `${N} แก้ว`, aw: [`${N + 1} แก้ว`, `${N * 10} แก้ว`, `${Math.max(1, N - 2)} แก้ว`], pic: ['glass', Math.min(N, 10)] }; }
    return { ready: true,
      ask: st => st.done ? `ตอบ ${T.ans}` : st.step === 0 ? `${T.s.join(' ')} — เขียนประโยคสัญลักษณ์ได้อย่างไร` : 'ตอบเท่าไร',
      hint: st => st.step === 0 ? (lv === 0 ? 'หน่วยต่างกัน เปลี่ยนเป็นมิลลิลิตรก่อน · มากกว่ากี่ → ลบ' : lv === 1 ? 'วันละเท่ากันหลายวัน → คูณ' : 'เปลี่ยนลิตรเป็นมิลลิลิตรก่อน แล้วหาร') : lv === 1 ? '1,000 มิลลิลิตร = 1 ลิตร' : 'คิดทีละขั้น',
      draw(st) { let s = j3Bg() + bmzStory(T.s, 10); const [k, n] = T.pic;
        if (k === 'milk') for (let j = 0; j < n; j++) s += p1Art('milk', 300 - (n - 1) * 34 + j * 68, 270, 60);
        else if (k === 'bottle') s += bvlCont('bottle', 170, 110, 2.2, .85, { col: '#7FC8F0' }) + bvlCont('bottle', 360, 180, 1.3, .85, { col: '#7FC8F0' });
        else { s += bvlCont('jug', 60, 120, 1.8, .8, { col: '#EAF2E0' }); for (let j = 0; j < n; j++) s += bvlCont('glass', 210 + (j % 5) * 72, 110 + Math.floor(j / 5) * 100, .85, st.step >= 1 ? .8 : 0, { col: '#EAF2E0' }); }
        return s; },
      steps: [{ ans: T.sent, opts: shuffle([T.sent, ...T.w]), wide: true }, { ans: T.ans, opts: j3lUniq(T.ans, T.aw), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.sent} → ${T.ans}` }; }
});

/* ด่าน 1261–1270 */
[[1261, 'c3vPour', 'เทน้ำให้ถึงขีด'], [1262, 'c3vScoop', 'ตักน้ำทีละลิตร'], [1263, 'c3vTool', 'เลือกเครื่องตวง'], [1264, 'c3vGuess', 'คาดคะเนแล้วตวง'], [1265, 'c3vSpoon', 'ช้อนชา ช้อนโต๊ะ ถ้วยตวง'], [1266, 'c3vSign', 'มากกว่า น้อยกว่า เท่ากัน'], [1267, 'c3vAdd', 'บวก ลบ ลิตร'], [1268, 'c3vTank', 'เทน้ำลงโอ่ง'], [1269, 'c3vTub', 'ถังน้ำ'], [1270, 'c3vShop', 'โจทย์ปริมาตร']].forEach(([id, kind, title]) => { const L = LESSONS_P3C11.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
