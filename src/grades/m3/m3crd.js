/* =========================================================
   ม.3 บทที่ 8 วงกลม — หน้าสอน (v370 · ผู้ใช้ขอ · prefix crcd) · วางหลัง m3pcsd.js · รูปจาก crcFig ใน m3cr.js
   กระดาน: ใช้วงกลมรูปเดียว แล้ววาดเส้น/มุม/ป้ายเพิ่มทีละขั้นบนรูปเดิม (ดินสอไปที่สิ่งที่กำลังพูดถึง)
   ลงมือเอง (ลากบนรูป · pcsdLab):
     ① ลากจุดบนวงกลม: รัศมียาวเท่ากันเสมอ · AB ผ่าน O = เส้นผ่านศูนย์กลาง   ② ลากปลายคอร์ด ดูความยาวและระยะจาก O
     ③ จำแนกเส้นในรูปซับซ้อน   ④ ลาก A B ดูมุมที่จุดศูนย์กลาง มุมกลับ   ⑤ ลาก P เข้า/ออก/บนวงกลม: เป็นมุมในส่วนโค้งเมื่อใด
     ⑥ ลาก C ตามวงกลม: ∠AOB = 2∠ACB   ⑦ ลาก C D บนส่วนโค้งเดียวกัน/คนละฝั่ง   ⑧ ลาก C บนครึ่งวงกลม: 90° เสมอ
     ⑨ ลากจุดยอดสี่เหลี่ยมแนบในวงกลม: มุมตรงข้ามรวม 180°   ⑪ ลากจุดกึ่งกลาง M: OM ⟂ AB แบ่งครึ่งคอร์ด
     ⑫⑬ ลากคอร์ดสองเส้น: ห่างเท่ากันยาวเท่ากัน · ใกล้กว่ายาวกว่า   ⑯ ลากเส้นตรง: ตัด 2 จุด / สัมผัส / ไม่ตัด
     ⑰ ลากจุดสัมผัสและจุด T: รัศมี ⟂ เส้นสัมผัส + พีทาโกรัส   ⑱ ลากจุดภายนอก P: PA = PB   ⑲ มุมระหว่างเส้นสัมผัสกับคอร์ด
     ⑩⑮⑳ เติมเหตุผลในบทพิสูจน์ทีละบรรทัด (crcdProof)
   ========================================================= */
const crcdN = d => ((Math.round(d) % 360) + 360) % 360;
const crcdArc = (a, b) => crcdN(b - a); /* ส่วนโค้งทวนเข็มจาก a ไป b (องศา) */
const crcdOnArc = (c, a, b) => crcdArc(a, c) > 0 && crcdArc(a, c) < crcdArc(a, b);
const crcdSub = (c, a, b) => crcdOnArc(c, a, b) ? 360 - crcdArc(a, b) : crcdArc(a, b); /* ส่วนโค้ง AB ที่ไม่มีจุด C */
const crcdFar = (d, ...o) => o.every(x => Math.min(crcdArc(x, d), crcdArc(d, x)) >= 8);
const crcdG = (R = 118, cx = 165, cy = 155) => ({ R, cx, cy, P: d => [cx + R * Math.cos(crcD(d)), cy - R * Math.sin(crcD(d))], U: p => [(p[0] - cx) / R, -(p[1] - cy) / R], S: u => [cx + R * u[0], cy - R * u[1]],
  deg: p => crcdN(Math.round(Math.atan2(-(p[1] - cy), p[0] - cx) * 90 / Math.PI) * 2), fig: o => pcsdIn(crcFig({ W: 470, H: 310, R, cx, cy, O: true, ...o })) });
const crcdCd = rows => pcsdCard(334, 26, 128, 258, '#F7F4FF') + rows.map(([t, col = H6C.ink], i) => t ? pcsdT(398, 66 + i * 50, t, col, 'crcd-c') : '').join('');
const crcdH = (G, d, c) => { const p = G.P(d); return pgdHandle(p[0], p[1], c); };
const crcdHu = (G, u, c) => { const p = G.S(u); return pgdHandle(p[0], p[1], c); };
const crcdAng = (A, V, B) => { const a = Math.atan2(A[1] - V[1], A[0] - V[0]), b = Math.atan2(B[1] - V[1], B[0] - V[0]); let d = Math.abs(a - b) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
const crcdM1 = x => (Math.round(x * 10) / 10).toLocaleString('en-US');
const crcdTrav = (a, b) => Math.min(crcdArc(a, b), crcdArc(b, a));
/* ห่อ pcsdLab: hs = จุดจับ · move(h, p, st) คืนค่าสถานะใหม่ (null = ไม่ขยับ) */
const crcdLab = o => pcsdLab({ cap: o.cap, wide: o.wide, st0: { h: null, t: 0, ...o.st0 }, rows: o.rows, acts: o.acts, missions: o.missions, info: o.info,
  drag: o.hs ? (p, st) => { const g = pgdGrab(st, p, o.hs(st)), n = o.move(g.h, p, st); return n ? { ...g, ...n } : g; } : undefined, svg: st => pcsdSv(470, 310, `<defs><clipPath id="crcdClip"><rect width="470" height="310"/></clipPath></defs><g clip-path="url(#crcdClip)">${o.svg(st)}</g>`) });

/* ---------- ① ลากจุดบนวงกลม ---------- */
function crcdRadLab() { const G = crcdG();
  return crcdLab({ cap: '<b>ลากจุด A (ส้ม)</b> และ<b>จุด B (ฟ้า)</b> ไปบนวงกลมรัศมี 5 ซม. สังเกตความยาว OA OB และ AB', st0: { a: 40, b: 160, trav: 0, dias: [] },
    hs: st => ({ a: G.P(st.a), b: G.P(st.b) }),
    move: (h, p, st) => { let d = G.deg(p); const o = h === 'a' ? st.b : st.a; if (Math.abs(crcdArc(o, d) - 180) <= 6) d = crcdN(o + 180); if (!crcdFar(d, o)) return null;
      const n = h === 'a' ? { a: d, trav: st.trav + crcdTrav(st.a, d) } : { b: d }, A = n.a ?? st.a, B = n.b ?? st.b;
      if (crcdArc(A, B) === 180) { const k = crcdN(A) % 180; if (!st.dias.some(x => Math.abs(x - k) < 20 || Math.abs(x - k) > 160)) n.dias = [...st.dias, k]; } return n; },
    svg: st => { const dia = crcdArc(st.a, st.b) === 180, ab = 10 * Math.sin(crcD(crcdTrav(st.a, st.b) / 2));
      return G.fig({ pts: { A: st.a, B: st.b }, segs: [['A', 'B', dia ? CRC.d : CRC.ch, dia ? 4.6 : 3, dia ? '' : '8 6'], ['O', 'A', CRC.r, 4], ['O', 'B', '#2F7BC0', 3]], texts: [['O-A', 'r', CRC.r, 0, -10]] })
        + crcdH(G, st.a) + crcdH(G, st.b, '#2F7BC0') + crcdCd([['OA = 5 ซม.', CRC.r], ['OB = 5 ซม.', '#2F7BC0'], [`AB ≈ ${crcdM1(ab)} ซม.`, dia ? CRC.d : CRC.ch], [dia ? 'AB = 2r' : '', CRC.d]]); },
    info: st => crcdArc(st.a, st.b) === 180 ? 'AB ผ่านจุดศูนย์กลาง O: <b>AB เป็นเส้นผ่านศูนย์กลาง</b> ยาว 5 + 5 = 10 ซม. = 2r' : 'ลาก A ไปที่ใดก็ได้ OA ยาว <b>5 ซม.</b> เท่าเดิม เพราะเป็นรัศมี — ลองลาก B ให้ AB ผ่านจุด O',
    missions: [['ลาก A ไปรอบ ๆ วงกลม', st => st.trav >= 180], ['ลาก B ให้ AB ผ่านจุด O', st => st.dias.length >= 1], ['ทำเส้นผ่านศูนย์กลางในแนวอื่นอีกเส้น', st => st.dias.length >= 2]] }); }

/* ---------- ②⑬ ลากปลายคอร์ด ---------- */
function crcdChordLab() { const G = crcdG();
  const info = st => { const th = crcdTrav(st.a, st.b); return { len: 10 * Math.sin(crcD(th / 2)), d: 5 * Math.cos(crcD(th / 2)), dia: th === 180 }; };
  return crcdLab({ cap: 'วงกลมรัศมี 5 ซม. — <b>ลากปลายคอร์ด A และ B</b> ดูความยาวคอร์ดและระยะจาก O ถึงคอร์ด', st0: { a: 230, b: 320, sh: 0, dia: 0, mid: 0 },
    hs: st => ({ a: G.P(st.a), b: G.P(st.b) }),
    move: (h, p, st) => { let d = G.deg(p); const o = h === 'a' ? st.b : st.a; if (Math.abs(crcdArc(o, d) - 180) <= 6) d = crcdN(o + 180); if (!crcdFar(d, o)) return null;
      const n = h === 'a' ? { a: d } : { b: d }, I = info({ ...st, ...n }); if (I.len < 4) n.sh = 1; if (I.dia) n.dia = 1; if (I.len >= 7.6 && I.len <= 8.4) n.mid = 1; return n; },
    svg: st => { const I = info(st), A = crcU(st.a), B = crcU(st.b), M = { x: (A[0] + B[0]) / 2, y: (A[1] + B[1]) / 2 };
      return G.fig({ pts: { A: st.a, B: st.b, M }, hide: ['M'], segs: [['A', 'B', I.dia ? CRC.d : CRC.ch, 4], ...(I.dia ? [] : [['O', 'M', CRC.fade, 2.4, '6 5']])], rights: I.dia ? [] : [['O', 'M', 'B']] })
        + crcdH(G, st.a) + crcdH(G, st.b, '#2F7BC0') + crcdCd([[`AB ≈ ${crcdM1(I.len)} ซม.`, I.dia ? CRC.d : CRC.ch], ['ห่างจาก O', CRC.fade], [`≈ ${crcdM1(I.d)} ซม.`, CRC.fade], [I.dia ? 'ยาวที่สุด!' : '', CRC.d]]); },
    info: st => { const I = info(st); return I.dia ? 'คอร์ดผ่านจุดศูนย์กลาง: <b>เส้นผ่านศูนย์กลาง</b> เป็นคอร์ดที่ยาวที่สุด (10 ซม. = 2r)' : `คอร์ด AB ยาวประมาณ ${crcdM1(I.len)} ซม. — ปลายทั้งสองอยู่บนวงกลม จึงเป็น<b>คอร์ด</b>`; },
    missions: [['ทำคอร์ดให้สั้นกว่า 4 ซม.', st => st.sh], ['ทำคอร์ดยาวประมาณ 8 ซม.', st => st.mid], ['ทำคอร์ดที่ยาวที่สุด', st => st.dia]] }); }

/* ---------- ③ จำแนกเส้น ---------- */
const CRCD_SORT = [['O', 'C', 'รัศมี'], ['C', 'D', 'คอร์ด'], ['A', 'B', 'เส้นผ่านศูนย์กลาง'], ['B', 'C', 'คอร์ด'], ['O', 'D', 'รัศมี'], ['C', 'E', 'คอร์ด'], ['O', 'B', 'รัศมี']];
function crcdSortLab() { const G = crcdG(), base = [['A', 'B'], ['O', 'C'], ['C', 'D'], ['B', 'C'], ['O', 'D'], ['C', 'E']];
  const pick = k => (st, rd) => { const it = CRCD_SORT[st.i]; if (!it) return false; if (it[2] !== k) { st.msg = `ยังไม่ใช่ — ${it[0]}${it[1]} ${it[0] === 'O' ? 'มีปลายข้างหนึ่งอยู่ที่จุดศูนย์กลาง' : it[2] === 'เส้นผ่านศูนย์กลาง' ? 'ผ่านจุดศูนย์กลาง O' : 'ปลายทั้งสองอยู่บนวงกลม แต่ไม่ผ่าน O'}`; return false; } st.msg = `${it[0]}${it[1]} เป็น<b>${k}</b> ✓`; st.i++; };
  return crcdLab({ cap: 'ส่วนของเส้นตรงที่<b>เป็นสีเข้ม</b>คืออะไร — แตะชื่อด้านขวา (OB เป็นส่วนหนึ่งของ AB)', wide: 1, st0: { i: 0, msg: '' },
    acts: [['รัศมี', pick('รัศมี')], ['คอร์ด', pick('คอร์ด')], ['เส้นผ่านศูนย์กลาง', pick('เส้นผ่านศูนย์กลาง')]],
    svg: st => { const it = CRCD_SORT[st.i]; return G.fig({ pts: { A: 200, B: 20, C: 110, D: 300, E: 160 }, segs: [...base.map(([a, b]) => [a, b, '#B9B3D3', 2.6]), ...(it ? [[it[0], it[1], CRC.r, 6]] : [])] })
      + crcdCd([[`ทำแล้ว ${Math.min(st.i, 7)}/7`, CRC.arc], ...(it ? [[`${it[0]}${it[1]} คือ?`, CRC.r]] : [['ครบแล้ว!', CRC.arc]])]); },
    info: st => st.msg || 'รัศมี: จาก O ถึงวงกลม — คอร์ด: ปลายทั้งสองบนวงกลม — เส้นผ่านศูนย์กลาง: คอร์ดที่ผ่าน O',
    missions: [['จำแนกได้ 3 เส้น', st => st.i >= 3], ['จำแนกได้ 5 เส้น', st => st.i >= 5], ['จำแนกครบทั้ง 7 เส้น', st => st.i >= 7]] }); }

/* ---------- ④ มุมที่จุดศูนย์กลาง ---------- */
function crcdCenLab() { const G = crcdG();
  return crcdLab({ cap: '<b>ลากจุด A และ B</b> บนวงกลม ดูขนาดของ ∠AOB (วัดทวนเข็มจาก A ไป B) และส่วนโค้ง AB สีเขียว', st0: { a: 200, b: 300, g90: 0, g180: 0, gr: 0 },
    hs: st => ({ a: G.P(st.a), b: G.P(st.b) }),
    move: (h, p, st) => { const d = G.deg(p), o = h === 'a' ? st.b : st.a; if (!crcdFar(d, o)) return null; const n = h === 'a' ? { a: d } : { b: d }, th = crcdArc(n.a ?? st.a, n.b ?? st.b);
      if (th === 90) n.g90 = 1; if (th === 180) n.g180 = 1; if (th > 180) n.gr = 1; return n; },
    svg: st => { const th = crcdArc(st.a, st.b);
      return G.fig({ pts: { A: st.a, B: st.b }, arcs: [['A', 'B']], segs: [['O', 'A', CRC.r, 3.4], ['O', 'B', CRC.r, 3.4]], angs: [['A', 'O', 'B', `${th}°`, CRC.ch, 30, th > 180]], rights: th === 90 ? [['A', 'O', 'B', CRC.ch]] : [] })
        + crcdH(G, st.a) + crcdH(G, st.b, '#2F7BC0') + crcdCd([[`∠AOB = ${th}°`, CRC.ch], ['ส่วนโค้ง AB', CRC.arc], [`= ${crcFr(th, 360)} ของวง`, CRC.arc], [th > 180 ? 'มุมกลับ' : th === 180 ? 'มุมตรง' : '', CRC.ch]]); },
    info: st => { const th = crcdArc(st.a, st.b); return th > 180 ? `มุมที่ใหญ่กว่า 180° เรียก<b>มุมกลับ</b> — มุมอีกด้านคือ 360° − ${th}° = ${360 - th}°` : `∠AOB = ${th}° รองรับด้วยส่วนโค้ง AB ที่ยาว ${crcFr(th, 360)} ของเส้นรอบวง`; },
    missions: [['ทำ ∠AOB = 90°', st => st.g90], ['ทำ ∠AOB = 180°', st => st.g180], ['ทำมุมกลับ (มากกว่า 180°)', st => st.gr]] }); }

/* ---------- ⑤ จุดยอดอยู่ที่ใด ---------- */
function crcdVtxLab() { const G = crcdG(), A = 210, B = 330;
  const where = u => { const r = Math.hypot(u[0], u[1]); return Math.abs(r - 1) < .001 ? 'on' : r < 1 ? 'in' : 'out'; };
  return crcdLab({ cap: '<b>ลากจุด P</b> ไปไว้ในวงกลม บนวงกลม และนอกวงกลม — ∠APB เป็นมุมในส่วนโค้งเมื่อใด', st0: { u: [-.2, .45], on: 0, in: 0, out: 0 },
    hs: st => ({ p: G.S(st.u) }),
    move: (h, p, st) => { let u = G.U(p); u = [Math.max(-1.32, Math.min(1.3, u[0])), Math.max(-1.25, Math.min(1.25, u[1]))]; const r = Math.hypot(u[0], u[1]);
      if (r < .08) return null; if (Math.abs(r - 1) < .08) { const d = G.deg(G.S(u)); if (!crcdFar(d, A, B)) return null; u = crcU(d); } const w = where(u); return { u, [w]: 1 }; },
    svg: st => { const w = where(st.u), ang = Math.round(crcdAng(crcU(A), st.u, crcU(B)));
      return G.fig({ pts: { A, B, P: { x: st.u[0], y: st.u[1] } }, circle: w === 'on' ? 'hl' : '', segs: [['P', 'A', w === 'on' ? CRC.ch : CRC.fade, 3], ['P', 'B', w === 'on' ? CRC.ch : CRC.fade, 3]], angs: [['A', 'P', 'B', '', w === 'on' ? CRC.ang : CRC.fade, 26]] })
        + crcdHu(G, st.u) + crcdCd([[`∠APB ≈ ${ang}°`, CRC.ang], ['P อยู่', CRC.ink], [{ on: 'บนวงกลม', in: 'ในวงกลม', out: 'นอกวงกลม' }[w], w === 'on' ? CRC.arc : CRC.red], [w === 'on' ? 'มุมในส่วนโค้ง ✓' : 'ไม่ใช่', w === 'on' ? CRC.arc : CRC.red]]); },
    info: st => where(st.u) === 'on' ? '<b>P อยู่บนวงกลม</b> แขน PA และ PB เป็นคอร์ด จึงเป็น<b>มุมในส่วนโค้ง</b> ที่รองรับด้วยส่วนโค้ง AB' : 'จุดยอด P ไม่อยู่บนวงกลม ∠APB <b>ไม่ใช่</b>มุมในส่วนโค้ง',
    missions: [['วาง P บนวงกลม', st => st.on], ['ลาก P เข้าไปในวงกลม', st => st.in], ['ลาก P ออกไปนอกวงกลม', st => st.out]] }); }

/* ---------- ⑥ มุมที่จุดศูนย์กลาง = 2 เท่า ---------- */
function crcdTwiceLab() { const G = crcdG();
  return crcdLab({ cap: '<b>ลากจุด C</b> ไปตามวงกลม แล้วลอง<b>ลาก A หรือ B</b> — เทียบ ∠AOB กับ ∠ACB ที่รองรับด้วยส่วนโค้ง AB เดียวกัน (สีเขียว)', st0: { a: 220, b: 320, c: 100, tc: 0, chg: 0, sides: [] },
    hs: st => ({ a: G.P(st.a), b: G.P(st.b), c: G.P(st.c) }),
    move: (h, p, st) => { const d = G.deg(p), n = { [h]: d }, S = { ...st, ...n }; if (!crcdFar(S.a, S.b, S.c) || !crcdFar(S.b, S.c)) return null;
      if (h === 'c') n.tc = st.tc + crcdTrav(st.c, d); else n.chg = st.chg + 1; const sd = crcdOnArc(S.c, S.a, S.b) ? 1 : 0; if (!st.sides.includes(sd)) n.sides = [...st.sides, sd]; return n; },
    svg: st => { const cin = crcdOnArc(st.c, st.a, st.b), arc = crcdSub(st.c, st.a, st.b), x = arc / 2;
      return G.fig({ pts: { A: st.a, B: st.b, C: st.c }, arcs: [cin ? ['B', 'A'] : ['A', 'B']], segs: [['O', 'A', CRC.r, 3], ['O', 'B', CRC.r, 3], ['C', 'A', CRC.ink, 3], ['C', 'B', CRC.ink, 3]],
        angs: [cin ? ['B', 'O', 'A', `${arc}°`, CRC.ch, 28, arc > 180] : ['A', 'O', 'B', `${arc}°`, CRC.ch, 28, arc > 180], ['A', 'C', 'B', `${x}°`, CRC.ang, 30]] })
        + crcdH(G, st.a) + crcdH(G, st.b, '#2F7BC0') + crcdH(G, st.c, CRC.ang) + crcdCd([[`∠ACB = ${x}°`, CRC.ang], [`∠AOB = ${arc}°`, CRC.ch], [`${arc} = 2 × ${x}`, CRC.ink], [arc > 180 ? '(มุมกลับ)' : '', CRC.ch]]); },
    info: st => { const arc = crcdSub(st.c, st.a, st.b); return `มุมที่จุดศูนย์กลาง ${arc}° = <b>2 เท่า</b>ของมุมในส่วนโค้ง ${arc / 2}° เมื่อรองรับด้วยส่วนโค้ง AB เดียวกัน`; },
    missions: [['ลาก C ไปตามวงกลม (มุมไม่เปลี่ยน)', st => st.tc >= 76], ['ลาก A หรือ B ให้ส่วนโค้งเปลี่ยน', st => st.chg >= 4], ['ลาก C ไปอีกฝั่งของคอร์ด AB', st => st.sides.length >= 2]] }); }

/* ---------- ⑦ มุมในส่วนโค้งเดียวกัน ---------- */
function crcdSameLab() { const G = crcdG();
  return crcdLab({ cap: '<b>ลากจุด C และ D</b> ไปบนส่วนโค้งเดียวกัน แล้วลองลาก D ไปอีกฝั่งของคอร์ด AB', st0: { a: 215, b: 325, c: 70, d: 140, tv: 0, split: 0, chg: 0 },
    hs: st => ({ b: G.P(st.b), c: G.P(st.c), d: G.P(st.d) }),
    move: (h, p, st) => { const v = G.deg(p), n = { [h]: v }, S = { ...st, ...n }; if (!crcdFar(S.a, S.b, S.c, S.d) || !crcdFar(S.b, S.c, S.d) || !crcdFar(S.c, S.d)) return null;
      const same = crcdOnArc(S.c, S.a, S.b) === crcdOnArc(S.d, S.a, S.b); if (h === 'b') n.chg = st.chg + 1; else if (same) n.tv = st.tv + crcdTrav(st[h], v); if (!same) n.split = 1; return n; },
    svg: st => { const x = crcdSub(st.c, st.a, st.b) / 2, y = crcdSub(st.d, st.a, st.b) / 2;
      return G.fig({ pts: { A: st.a, B: st.b, C: st.c, D: st.d }, segs: [['C', 'A', CRC.ink, 3], ['C', 'B', CRC.ink, 3], ['D', 'A', '#2F7BC0', 3], ['D', 'B', '#2F7BC0', 3]], angs: [['A', 'C', 'B', `${x}°`, CRC.ang, 28], ['A', 'D', 'B', `${y}°`, '#2F7BC0', 28]] })
        + crcdH(G, st.b, '#2F7BC0') + crcdH(G, st.c, CRC.ang) + crcdH(G, st.d, '#2F7BC0') + crcdCd([[`∠ACB = ${x}°`, CRC.ang], [`∠ADB = ${y}°`, '#2F7BC0'], [x === y ? 'เท่ากัน ✓' : 'ไม่เท่ากัน', x === y ? CRC.arc : CRC.red], [x === y ? '' : `${x} + ${y} = 180`, CRC.red]]); },
    info: st => { const same = crcdOnArc(st.c, st.a, st.b) === crcdOnArc(st.d, st.a, st.b); return same ? 'C และ D อยู่บนส่วนโค้งเดียวกัน: <b>∠ACB = ∠ADB</b> (รองรับด้วยส่วนโค้ง AB เดียวกัน)' : 'C และ D อยู่คนละฝั่งของ AB: รองรับด้วยส่วนโค้งคนละส่วน มุมจึง<b>ไม่เท่ากัน</b> (รวมกันได้ 180°)'; },
    missions: [['ลาก C และ D ไปที่ต่าง ๆ บนส่วนโค้งเดียวกัน', st => st.tv >= 96], ['ลาก D ไปอีกฝั่งของคอร์ด AB', st => st.split], ['ลาก B ให้ส่วนโค้ง AB เปลี่ยน', st => st.chg >= 4]] }); }

/* ---------- ⑧ มุมในครึ่งวงกลม ---------- */
function crcdSemiLab() { const G = crcdG(), A = 180;
  return crcdLab({ cap: '<b>ลากจุด C</b> ไปตามวงกลม — AB เป็นเส้นผ่านศูนย์กลาง แล้วลอง<b>ลาก B</b> ออกจากตำแหน่งเดิม', st0: { b: 0, c: 110, tc: 0, off: 0, back: 0 },
    hs: st => ({ b: G.P(st.b), c: G.P(st.c) }),
    move: (h, p, st) => { let v = G.deg(p); if (h === 'b' && Math.abs(v - 0) <= 8 || h === 'b' && v >= 352) v = 0; const n = { [h]: v }, S = { ...st, ...n }; if (!crcdFar(S.b, A, S.c) || !crcdFar(S.c, A)) return null;
      if (h === 'c' && S.b === 0) n.tc = st.tc + crcdTrav(st.c, v); if (h === 'b') { if (v !== 0) n.off = 1; else if (st.off) n.back = 1; } return n; },
    svg: st => { const x = crcdSub(st.c, A, st.b) / 2, dia = st.b === 0;
      return G.fig({ pts: { A, B: st.b, C: st.c }, segs: [['A', 'B', dia ? CRC.d : CRC.fade, dia ? 4 : 2.6, dia ? '' : '7 5'], ['C', 'A', CRC.ink, 3], ['C', 'B', CRC.ink, 3]], ...(x === 90 ? { rights: [['A', 'C', 'B', CRC.ang]] } : { angs: [['A', 'C', 'B', `${x}°`, CRC.ang, 26]] }) })
        + crcdH(G, st.b, '#2F7BC0') + crcdH(G, st.c, CRC.ang) + crcdCd([[`∠ACB = ${x}°`, CRC.ang], [dia ? 'AB ผ่าน O' : 'AB ไม่ผ่าน O', dia ? CRC.d : CRC.red], [dia ? 'มุมฉาก ✓' : '', CRC.arc]]); },
    info: st => st.b === 0 ? '∠ACB รองรับด้วยครึ่งวงกลม: มุมที่จุดศูนย์กลาง = 180° จึงได้ ∠ACB = <b>90°</b> ทุกตำแหน่งของ C' : 'AB ไม่ใช่เส้นผ่านศูนย์กลาง มุมจึง<b>ไม่เป็นมุมฉาก</b> — ลาก B กลับมาที่เดิม',
    missions: [['ลาก C ไปหลายตำแหน่ง', st => st.tc >= 120], ['ลาก B ให้ AB ไม่ผ่าน O', st => st.off], ['ลาก B กลับให้ AB เป็นเส้นผ่านศูนย์กลาง', st => st.back]] }); }

/* ---------- ⑨ รูปสี่เหลี่ยมแนบในวงกลม ---------- */
function crcdCycLab() { const G = crcdG(), K = ['a', 'b', 'c', 'd'];
  const ang = st => { const ab = crcdArc(st.a, st.b), bc = crcdArc(st.b, st.c), cd = crcdArc(st.c, st.d), da = crcdArc(st.d, st.a); return { A: (bc + cd) / 2, B: (cd + da) / 2, C: (da + ab) / 2, D: (ab + bc) / 2 }; };
  return crcdLab({ cap: '<b>ลากจุดยอด A B C D</b> ไปบนวงกลม (เรียงทวนเข็ม) สังเกตผลบวกของมุมที่อยู่ตรงข้ามกัน', st0: { a: 150, b: 230, c: 330, d: 60, mv: [], a90: 0, bo: 0 },
    hs: st => Object.fromEntries(K.map(k => [k, G.P(st[k])])),
    move: (h, p, st) => { const n = { [h]: G.deg(p) }, S = { ...st, ...n }, arcs = [crcdArc(S.a, S.b), crcdArc(S.b, S.c), crcdArc(S.c, S.d), crcdArc(S.d, S.a)];
      if (arcs.reduce((x, y) => x + y) !== 360 || arcs.some(x => x < 16)) return null; const g = ang(S); if (!st.mv.includes(h)) n.mv = [...st.mv, h]; if (g.A === 90) n.a90 = 1; if (g.B > 90) n.bo = 1; return n; },
    svg: st => { const g = ang(st);
      return G.fig({ pts: { A: st.a, B: st.b, C: st.c, D: st.d }, segs: [['A', 'B', CRC.ink, 3], ['B', 'C', CRC.ink, 3], ['C', 'D', CRC.ink, 3], ['D', 'A', CRC.ink, 3]],
        angs: [['D', 'A', 'B', '', CRC.ang, 22], ['B', 'C', 'D', '', CRC.ang, 22], ['A', 'B', 'C', '', '#2F7BC0', 22], ['C', 'D', 'A', '', '#2F7BC0', 22]] })
        + K.map((k, i) => crcdH(G, st[k], i % 2 ? '#2F7BC0' : CRC.ang)).join('') + crcdCd([[`∠A = ${g.A}°`, CRC.ang], [`∠C = ${g.C}°`, CRC.ang], [`รวม ${g.A + g.C}°`, '#9A5B00'], [`∠B + ∠D = ${g.B + g.D}°`, '#2F7BC0']]); },
    info: st => { const g = ang(st); return `∠A รองรับส่วนโค้ง BCD และ ∠C รองรับส่วนโค้ง DAB สองส่วนโค้งรวมเป็นทั้งวง 360° จึงได้ ∠A + ∠C = ½ × 360° = <b>180°</b> (ตอนนี้ ${g.A}° + ${g.C}°)`; },
    missions: [['ลากจุดยอดอย่างน้อย 3 จุด', st => st.mv.length >= 3], ['ทำให้ ∠A = 90° แล้วดู ∠C', st => st.a90], ['ทำให้ ∠B เป็นมุมป้าน แล้วดู ∠D', st => st.bo]] }); }

/* ---------- ⑪ OM ⟂ AB แบ่งครึ่งคอร์ด ---------- */
const crcdChd = (d, dir, r = 10) => { const k = d / r, h = Math.sqrt(1 - k * k), c = Math.cos(crcD(dir)), s = Math.sin(crcD(dir)), M = { x: k * c, y: k * s }; return { M, A: { x: M.x - h * s, y: M.y + h * c }, B: { x: M.x + h * s, y: M.y - h * c }, h: r * h }; };
function crcdBisLab() { const G = crcdG();
  return crcdLab({ cap: 'วงกลมรัศมี 10 ซม. — <b>ลากจุด M</b> (จุดที่ OM ตั้งฉากกับคอร์ด) ให้คอร์ด AB เปลี่ยนตำแหน่ง', st0: { d: 6, dir: 250, ds: [6] },
    hs: st => ({ m: G.S([st.d / 10 * Math.cos(crcD(st.dir)), st.d / 10 * Math.sin(crcD(st.dir))]) }),
    move: (h, p, st) => { const u = G.U(p), d = Math.min(9, Math.round(Math.hypot(u[0], u[1]) * 10)), dir = G.deg(p); return { d, dir, ds: st.ds.includes(d) ? st.ds : [...st.ds, d] }; },
    svg: st => { const c = crcdChd(st.d, st.dir), m = G.S([c.M.x, c.M.y]);
      return G.fig({ pts: { A: c.A, B: c.B, M: c.M }, hide: st.d ? [] : ['M'], segs: [['A', 'B', st.d ? CRC.ch : CRC.d, 4], ['O', 'A', CRC.r, 2.4], ['O', 'B', CRC.r, 2.4], ...(st.d ? [['O', 'M', CRC.ink, 2.6, '6 5']] : [])], rights: st.d ? [['O', 'M', 'B']] : [], ticks: [['A', 'M'], ['M', 'B']] })
        + pgdHandle(m[0], m[1], CRC.ch) + crcdCd([[`OM = ${st.d} ซม.`, CRC.ink], [`AM ≈ ${crcdM1(c.h)}`, CRC.ch], [`MB ≈ ${crcdM1(c.h)}`, CRC.ch], ['OA = 10 ซม.', CRC.r]]); },
    info: st => st.d ? `OM ⟂ AB แล้ว <b>AM = MB</b> เสมอ — AM = √(10² − ${st.d}²) ≈ ${crcdM1(crcdChd(st.d, 0).h)} ซม.` : 'M อยู่ที่ O: คอร์ดเป็นเส้นผ่านศูนย์กลาง และ O แบ่งครึ่งพอดี',
    missions: [['ลาก M ให้คอร์ดอยู่ห่างจาก O 3 ระยะที่ต่างกัน', st => st.ds.length >= 3], ['ทำให้ OM = 8 ซม. (AM = ?)', st => st.d === 8], ['ทำให้คอร์ดผ่านจุด O', st => st.d === 0]] }); }

/* ---------- ⑫⑬ คอร์ดสองเส้น ---------- */
function crcdTwoLab(mode) { const G = crcdG(), L = d => 2 * Math.sqrt(100 - d * d), Mu = (d, dir) => G.S([d / 10 * Math.cos(crcD(dir)), d / 10 * Math.sin(crcD(dir))]);
  const MS = mode === 'eq' ? [['ทำให้ OM = ON', st => st.eqs.length >= 1], ['ทำให้ OM = ON อีกระยะหนึ่ง', st => st.eqs.length >= 2], ['ให้ AB = CD โดยคอร์ดชี้คนละทิศ', st => st.eqDir]]
    : [['ให้ AB อยู่ใกล้ O มากกว่า CD', st => st.na], ['ให้ CD อยู่ใกล้ O มากกว่า AB', st => st.nc], ['ให้ AB ผ่านจุด O', st => st.da]];
  return crcdLab({ cap: `วงกลมรัศมี 10 ซม. — <b>ลากจุด M และ N</b> เพื่อย้ายคอร์ด AB และ CD ${mode === 'eq' ? 'ลองทำให้ห่างจาก O เท่ากัน' : 'เทียบว่าคอร์ดไหนอยู่ใกล้ O และยาวกว่า'}`, st0: { m: [3, 260], n: [7, 80], eqs: [], eqDir: 0, na: 0, nc: 0, da: 0 },
    hs: st => ({ m: Mu(...st.m), n: Mu(...st.n) }),
    move: (h, p, st) => { const u = G.U(p), d = Math.min(9, Math.round(Math.hypot(u[0], u[1]) * 10)), v = [d, G.deg(p)], n = { [h]: v }, S = { ...st, ...n };
      if (S.m[0] === S.n[0] && !st.eqs.includes(S.m[0])) n.eqs = [...st.eqs, S.m[0]]; if (S.m[0] === S.n[0] && crcdTrav(S.m[1], S.n[1]) > 40 && crcdTrav(S.m[1], S.n[1]) < 140) n.eqDir = 1;
      if (S.m[0] < S.n[0]) n.na = 1; if (S.n[0] < S.m[0]) n.nc = 1; if (S.m[0] === 0) n.da = 1; return n; },
    svg: st => { const a = crcdChd(...st.m), c = crcdChd(...st.n), pm = Mu(...st.m), pn = Mu(...st.n), la = L(st.m[0]), lc = L(st.n[0]);
      return G.fig({ pts: { A: a.A, B: a.B, C: c.A, D: c.B, M: a.M, N: c.M }, hide: [...(st.m[0] ? [] : ['M']), ...(st.n[0] ? [] : ['N'])], segs: [['A', 'B', CRC.ch, 4], ['C', 'D', '#2F7BC0', 4], ...(st.m[0] ? [['O', 'M', CRC.ch, 2.2, '6 5']] : []), ...(st.n[0] ? [['O', 'N', '#2F7BC0', 2.2, '6 5']] : [])],
        rights: [...(st.m[0] ? [['O', 'M', 'B']] : []), ...(st.n[0] ? [['O', 'N', 'D']] : [])] })
        + pgdHandle(pm[0], pm[1], CRC.ch) + pgdHandle(pn[0], pn[1], '#2F7BC0') + crcdCd([[`OM = ${st.m[0]}`, CRC.ch], [`AB ≈ ${crcdM1(la)}`, CRC.ch], [`ON = ${st.n[0]}`, '#2F7BC0'], [`CD ≈ ${crcdM1(lc)}`, '#2F7BC0']]); },
    info: st => st.m[0] === st.n[0] ? `OM = ON = ${st.m[0]} ซม. จึงได้ <b>AB = CD</b> (ห่างจาก O เท่ากัน ยาวเท่ากัน)` : `${st.m[0] < st.n[0] ? 'AB' : 'CD'} อยู่ใกล้จุดศูนย์กลางมากกว่า จึง<b>ยาวกว่า</b>`,
    missions: MS }); }

/* ---------- ⑯ เส้นตรงกับวงกลม ---------- */
function crcdLineLab() { const G = crcdG();
  const geo = st => { const k = st.d / 5, c = Math.cos(crcD(st.dir)), s = Math.sin(crcD(st.dir)), H = { x: k * c, y: k * s }, n = st.d < 5 ? 2 : st.d === 5 ? 1 : 0, h = n === 2 ? Math.sqrt(1 - k * k) : 0; return { H, H2: { x: H.x - s, y: H.y + c }, X: { x: H.x - h * s, y: H.y + h * c }, Y: { x: H.x + h * s, y: H.y - h * c }, n }; };
  return crcdLab({ cap: 'วงกลมรัศมี 5 ซม. — <b>ลากจุด H</b> เพื่อเลื่อนเส้นตรงสีเขียว (ตั้งฉากกับ OH เสมอ) ดูว่าเส้นตรงกับวงกลมมีจุดร่วมกันกี่จุด', st0: { d: 3, dir: 60, c0: 0, c1: 0, c2: 0 },
    hs: st => ({ h: G.S([st.d / 5 * Math.cos(crcD(st.dir)), st.d / 5 * Math.sin(crcD(st.dir))]) }),
    move: (h, p, st) => { const u = G.U(p), d = Math.min(6.5, Math.round(Math.hypot(u[0], u[1]) * 10) / 2), dir = G.deg(p), S = { d, dir }, hp = G.S([d / 5 * Math.cos(crcD(dir)), d / 5 * Math.sin(crcD(dir))]);
      if (hp[0] < 12 || hp[0] > 318 || hp[1] < 12 || hp[1] > 298) return null; const n = geo(S).n; return { ...S, ['c' + n]: 1 }; },
    svg: st => { const g = geo(st), hp = G.S([g.H.x, g.H.y]), col = [CRC.fade, CRC.arc, CRC.ch][g.n];
      return G.fig({ pts: { H: g.H, H2: g.H2, ...(g.n === 2 ? { X: g.X, Y: g.Y } : {}) }, hide: ['H2', 'H'], lines: [['H', 'H2', col, 500, 3.4]], segs: [['O', 'H', CRC.ink, 2.2, '6 5']], ...(g.n === 1 ? { rights: [['O', 'H', 'H2', CRC.arc]] } : {}), texts: [['O-H', 'd', CRC.ink, -10, -6]] })
        + pgdHandle(hp[0], hp[1], col) + crcdCd([['ระยะ d', CRC.ink], [`= ${st.d} ซม.`, CRC.ink], ['รัศมี 5 ซม.', CRC.r], [['ไม่ตัด', 'สัมผัส 1 จุด', 'ตัด 2 จุด'][g.n], col]]); },
    info: st => { const n = geo(st).n; return n === 2 ? `d = ${st.d} < 5 (รัศมี): เส้นตรงตัดวงกลม 2 จุด เรียกว่า<b>เส้นตัดวงกลม</b>` : n === 1 ? 'd = 5 = รัศมี: แตะวงกลมจุดเดียว เป็น<b>เส้นสัมผัสวงกลม</b> จุดที่แตะเรียกว่า<b>จุดสัมผัส</b>' : `d = ${st.d} > 5: เส้นตรง<b>ไม่ตัด</b>วงกลม`; },
    missions: [['ให้เส้นตรงตัดวงกลม 2 จุด', st => st.c2 && st.d < 5], ['ให้เส้นตรงสัมผัสวงกลม (1 จุด)', st => st.c1], ['ให้เส้นตรงไม่ตัดวงกลม', st => st.c0]] }); }

/* ---------- ⑰ รัศมี ⟂ เส้นสัมผัส ---------- */
function crcdTanLab() { const G = crcdG(90);
  const geo = st => { const P = crcU(st.p), t = [-P[1], P[0]], k = st.pt / 6; return { P, T: { x: P[0] + t[0] * k, y: P[1] + t[1] * k }, F: { x: P[0] - t[0] * .2 * Math.sign(st.pt), y: P[1] - t[1] * .2 * Math.sign(st.pt) } }; };
  return crcdLab({ cap: 'วงกลมรัศมี 6 ซม. — <b>ลากจุดสัมผัส P</b> ไปรอบวงกลม และ<b>ลากจุด T</b> ไปตามเส้นสัมผัส', st0: { p: 120, pt: 4, tp: 0, t8: 0, ts: [4] },
    hs: st => { const g = geo(st); return { p: G.P(st.p), t: G.S([g.T.x, g.T.y]) }; },
    move: (h, p, st) => { if (h === 'p') return { p: G.deg(p), tp: st.tp + crcdTrav(st.p, G.deg(p)) }; const P = crcU(st.p), u = G.U(p), pr = ((u[0] - P[0]) * -P[1] + (u[1] - P[1]) * P[0]) * 6; let t = Math.max(-8, Math.min(8, Math.round(pr))); if (!t) t = st.pt > 0 ? 1 : -1;
      return { pt: t, t8: st.t8 || Math.abs(t) === 8, ts: st.ts.includes(Math.abs(t)) ? st.ts : [...st.ts, Math.abs(t)] }; },
    svg: st => { const g = geo(st), at = Math.abs(st.pt), ot = Math.sqrt(36 + at * at), tp = G.S([g.T.x, g.T.y]);
      return G.fig({ pts: { P: st.p, T: g.T, F: g.F }, hide: ['F'], lines: [['F', 'T', CRC.t, 160, 3.4]], segs: [['O', 'P', CRC.r, 3.6], ['O', 'T', CRC.ink, 2.4, '6 5']], rights: [['O', 'P', 'T', CRC.ink]], texts: [['O-P', '6', CRC.r, 0, -6], ['P-T', String(at), CRC.t, 0, -8]] })
        + crcdH(G, st.p, CRC.r) + pgdHandle(tp[0], tp[1], CRC.t) + crcdCd([['∠OPT = 90°', CRC.ink], [`PT = ${at} ซม.`, CRC.t], ['OP = 6 ซม.', CRC.r], [`OT ≈ ${crcdM1(ot)}`, CRC.ink]]); },
    info: st => { const at = Math.abs(st.pt); return `รัศมี OP <b>ตั้งฉาก</b>กับเส้นสัมผัสที่จุด P เสมอ จึงใช้พีทาโกรัสได้: OT² = 6² + ${at}² = ${36 + at * at}`; },
    missions: [['ลาก P ไปรอบวงกลม (มุมฉากตามไปด้วย)', st => st.tp >= 120], ['ลาก T ให้ PT = 8 ซม. (OT = ?)', st => st.t8], ['ลอง PT อีก 2 ค่า', st => st.ts.length >= 3]] }); }

/* ---------- ⑱ เส้นสัมผัสจากจุดภายนอก ---------- */
function crcdExtLab() { const G = crcdG(90);
  const geo = st => { const a = Math.acos(1 / st.k) * 180 / Math.PI; return { A: st.dir + a, B: st.dir - a, P: [st.k, st.dir], apb: Math.round(2 * Math.asin(1 / st.k) * 180 / Math.PI) }; };
  return crcdLab({ cap: 'วงกลมรัศมี 5 ซม. — <b>ลากจุด P</b> นอกวงกลม ดูเส้นสัมผัส PA และ PB ที่ลากจาก P', st0: { k: 1.6, dir: 20, tv: 0, far: 0, near: 0 },
    hs: st => ({ p: G.S(crcU([st.k, st.dir])) }),
    move: (h, p, st) => { const u = G.U(p), k = Math.max(1.1, Math.min(1.66, Math.round(Math.hypot(u[0], u[1]) * 10) / 10)), dir = G.deg(p); return { k, dir, tv: st.tv + crcdTrav(st.dir, dir), far: st.far || k >= 1.6, near: st.near || k <= 1.2 }; },
    svg: st => { const g = geo(st), pa = 5 * Math.sqrt(st.k * st.k - 1), pp = G.S(crcU([st.k, st.dir]));
      return G.fig({ pts: { A: g.A, B: g.B, P: g.P }, segs: [['P', 'A', CRC.t, 3.4], ['P', 'B', CRC.t, 3.4], ['O', 'A', CRC.r, 2.6], ['O', 'B', CRC.r, 2.6], ['O', 'P', CRC.fade, 2, '6 5']], rights: [['O', 'A', 'P'], ['O', 'B', 'P']], ticks: [['P', 'A'], ['P', 'B']], angs: [['A', 'P', 'B', '', CRC.ang, 24], ['A', 'O', 'B', '', CRC.ch, 20, 0]] })
        + pgdHandle(pp[0], pp[1], CRC.t) + crcdCd([[`PA ≈ ${crcdM1(pa)}`, CRC.t], [`PB ≈ ${crcdM1(pa)}`, CRC.t], [`∠APB = ${g.apb}°`, '#9A5B00'], [`∠AOB = ${180 - g.apb}°`, CRC.ch]]); },
    info: st => `△OAP ≅ △OBP (ฉ.ด.ด.) จึงได้ <b>PA = PB</b> และ ∠APB + ∠AOB = 180° (มุมฉากสองมุมใน OAPB) — OP = ${crcdM1(5 * st.k)} ซม.`,
    missions: [['ลาก P ไปรอบ ๆ วงกลม', st => st.tv >= 96], ['ลาก P ออกไปไกล (OP ≥ 8 ซม.)', st => st.far], ['ลาก P เข้ามาใกล้ (OP ≤ 6 ซม.)', st => st.near]] }); }

/* ---------- ⑲ มุมระหว่างเส้นสัมผัสกับคอร์ด ---------- */
function crcdTchLab() { const G = crcdG(108, 165, 150), A = 270;
  return crcdLab({ cap: 'เส้นสีเขียวสัมผัสวงกลมที่ A — <b>ลากจุด B</b> เพื่อเปลี่ยนคอร์ด AB และ<b>ลากจุด C</b> ไปตามวงกลม', st0: { b: 20, c: 150, tc: 0, chg: 0, sides: [0] },
    hs: st => ({ b: G.P(st.b), c: G.P(st.c) }),
    move: (h, p, st) => { const v = G.deg(p), n = { [h]: v }, S = { ...st, ...n }; if (crcdArc(A, S.b) < 24 || crcdArc(A, S.b) > 336 || !crcdFar(S.c, A, S.b)) return null;
      if (h === 'b') n.chg = st.chg + 1; else n.tc = st.tc + crcdTrav(st.c, v); const sd = crcdOnArc(S.c, A, S.b) ? 1 : 0; if (!st.sides.includes(sd)) n.sides = [...st.sides, sd]; return n; },
    svg: st => { const x = crcdArc(A, st.b) / 2, cin = crcdOnArc(st.c, A, st.b), y = cin ? 180 - x : x;
      return G.fig({ pts: { A, B: st.b, C: st.c, T: { x: 1.3, y: -1 }, S: { x: -1.3, y: -1 } }, hide: [], lines: [['S', 'T', CRC.t, 20, 3.4]], segs: [['A', 'B', CRC.ink, 3], ['C', 'A', CRC.ink, 2.6], ['C', 'B', CRC.ink, 2.6]],
        angs: [cin ? ['B', 'A', 'S', `${180 - x}°`, CRC.ang, 30] : ['T', 'A', 'B', `${x}°`, CRC.ang, 30], ['A', 'C', 'B', `${y}°`, CRC.ang, 28]] })
        + crcdH(G, st.b, '#2F7BC0') + crcdH(G, st.c, CRC.ang) + crcdCd([[`∠TAB = ${x}°`, CRC.t], [`∠SAB = ${180 - x}°`, CRC.fade], [`∠ACB = ${y}°`, CRC.ang], ['เท่ากัน ✓', CRC.arc]]); },
    info: st => crcdOnArc(st.c, A, st.b) ? 'C อยู่อีกฝั่ง: ∠ACB เท่ากับมุมระหว่างคอร์ดกับเส้นสัมผัส<b>อีกข้าง</b> (∠SAB)' : 'มุมระหว่างเส้นสัมผัส TA กับคอร์ด AB <b>เท่ากับ</b>มุมในส่วนโค้งที่อยู่ตรงข้าม (∠ACB)',
    missions: [['ลาก C ไปตามส่วนโค้ง', st => st.tc >= 60], ['ลาก B ให้มุมเปลี่ยน', st => st.chg >= 4], ['ลาก C ไปอีกฝั่งของคอร์ด AB', st => st.sides.length >= 2]] }); }

/* ---------- ⑩⑮⑳ เติมเหตุผลในบทพิสูจน์ (แบบ grdProof ของ ม.2) ---------- */
/* ป้ายเหตุผลแบบสั้นสำหรับชิปบทพิสูจน์ (ชิปน้อยแถว หน้าไม่ต้องย่อ) */
const CRCD_RS = { given: 'กำหนดให้', com: 'ด้านร่วม', cpct: 'ส่วนที่สมนัยกัน (รูปเท่ากันทุกประการ)', alg: 'แทนค่า/จัดรูปสมการ', sss: 'ด.ด.ด.', rhs: 'ฉ.ด.ด.', line: 'มุมบนเส้นตรงที่เท่ากัน = 90°', half: 'ครึ่งหนึ่งของคอร์ดที่ยาวเท่ากัน',
  rad: 'รัศมียาวเท่ากัน', iso: 'มุมฐานของสามเหลี่ยมหน้าจั่ว', tri: 'มุมในสามเหลี่ยมรวม 180°', vert: 'มุมตรงข้ามจุดยอด', same: 'มุมในส่วนโค้งเดียวกัน', twice: 'มุมที่จุดศูนย์กลาง = 2 เท่า', semi: 'มุมในครึ่งวงกลม = 90°',
  bis: 'O ⟂ คอร์ด แบ่งครึ่งคอร์ด', tan: 'เส้นสัมผัส ⟂ รัศมี', ext: 'เส้นสัมผัสจากจุดภายนอกยาวเท่ากัน', tch: 'มุมระหว่างเส้นสัมผัสกับคอร์ด' };
const crcdPF = o => crcFig({ W: 300, H: 240, pad: 34, ...o });
const CRCD_PF = {
  semi: { fig: () => crcdPF({ pts: { A: 180, B: 0, C: 125 }, O: true, segs: [['A', 'B', CRC.d, 3], ['C', 'A'], ['C', 'B']], rights: [['A', 'C', 'B']] }), given: 'AB เป็นเส้นผ่านศูนย์กลาง C อยู่บนวงกลม', goal: '∠CAB + ∠CBA = 90°',
    rows: [['∠ACB = 90°', 'semi'], ['∠CAB + ∠CBA + ∠ACB = 180°', 'tri'], ['∠CAB + ∠CBA = 90°', 'alg']], rs: ['given', 'semi', 'tri', 'same', 'alg'] },
  bow: { fig: () => crcdPF({ pts: { A: 140, B: 220, C: 320, D: 50, E: crcX(140, 320, 220, 50) }, segs: [['A', 'C'], ['B', 'D'], ['A', 'B'], ['C', 'D']] }), given: 'คอร์ด AC และ BD ตัดกันที่ E', goal: '∠ABE = ∠DCE และ ∠BAE = ∠CDE',
    rows: [['∠ABD = ∠ACD (คือ ∠ABE = ∠DCE)', 'same'], ['∠BAC = ∠BDC (คือ ∠BAE = ∠CDE)', 'same'], ['∠AEB = ∠DEC', 'vert']], rs: ['same', 'vert', 'twice', 'semi', 'given'] },
  iso: { fig: () => crcdPF({ pts: { A: 210, B: 330, C: 90 }, O: true, segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r], ['A', 'B'], ['C', 'A'], ['C', 'B']] }), given: 'O เป็นจุดศูนย์กลาง C อยู่บนส่วนโค้งใหญ่ AB', goal: '∠OAB = 90° − ∠ACB',
    rows: [['OA = OB', 'rad'], ['∠OAB = ∠OBA', 'iso'], ['∠AOB = 2∠ACB', 'twice'], ['∠OAB + ∠OBA + ∠AOB = 180°', 'tri'], ['2∠OAB + 2∠ACB = 180°', 'alg'], ['∠OAB = 90° − ∠ACB', 'alg']], rs: ['rad', 'iso', 'twice', 'tri', 'alg', 'same'] },
  bis: { fig: () => crcdPF({ pts: { A: 235, B: 305, M: { x: 0, y: -.82 } }, O: true, segs: [['A', 'B', CRC.ch, 3], ['O', 'A', CRC.r], ['O', 'B', CRC.r], ['O', 'M', CRC.ink, 2.4, '6 5']], rights: [['O', 'M', 'B']] }), given: 'OM ⟂ คอร์ด AB ที่จุด M', goal: 'AM = BM',
    rows: [['OA = OB', 'rad'], ['∠OMA = ∠OMB = 90°', 'given'], ['OM = OM', 'com'], ['△OAM ≅ △OBM', 'rhs'], ['AM = BM', 'cpct']], rs: ['given', 'rad', 'com', 'rhs', 'sss', 'cpct'] },
  mid: { fig: () => crcdPF({ pts: { A: 235, B: 305, M: { x: 0, y: -.82 } }, O: true, segs: [['A', 'B', CRC.ch, 3], ['O', 'A', CRC.r], ['O', 'B', CRC.r], ['O', 'M', CRC.ink, 2.4, '6 5']], ticks: [['A', 'M'], ['M', 'B']] }), given: 'M เป็นจุดกึ่งกลางของคอร์ด AB', goal: 'OM ⟂ AB',
    rows: [['OA = OB', 'rad'], ['AM = BM', 'given'], ['OM = OM', 'com'], ['△OAM ≅ △OBM', 'sss'], ['∠OMA = ∠OMB', 'cpct'], ['∠OMA = ∠OMB = 90° จึงได้ OM ⟂ AB', 'line']], rs: ['given', 'rad', 'com', 'sss', 'rhs', 'cpct', 'line'] },
  eq: { fig: () => crcdPF({ pts: { A: 235, B: 305, C: 35, D: 145, M: { x: 0, y: -.57 }, N: { x: 0, y: .57 } }, O: true, segs: [['A', 'B', CRC.ch, 3], ['C', 'D', CRC.ch, 3], ['O', 'A', CRC.r], ['O', 'C', CRC.r], ['O', 'M', CRC.ink, 2.2, '6 5'], ['O', 'N', CRC.ink, 2.2, '6 5']], rights: [['O', 'M', 'B'], ['O', 'N', 'D']], ticks: [['A', 'B'], ['C', 'D']] }),
    given: 'AB = CD และ OM ⟂ AB ON ⟂ CD', goal: 'OM = ON', rows: [['AM = ½AB และ CN = ½CD', 'bis'], ['AM = CN', 'half'], ['OA = OC', 'rad'], ['∠OMA = ∠ONC = 90°', 'given'], ['△OAM ≅ △OCN', 'rhs'], ['OM = ON', 'cpct']], rs: ['given', 'bis', 'half', 'rad', 'rhs', 'cpct'] },
  tan2: { fig: () => crcdPF({ pts: { P: [2, 0], A: 60, B: 300 }, O: true, segs: [['P', 'A', CRC.t, 3], ['P', 'B', CRC.t, 3], ['O', 'A', CRC.r], ['O', 'B', CRC.r], ['O', 'P', CRC.ink, 2, '6 5']], rights: [['O', 'A', 'P'], ['O', 'B', 'P']] }), given: 'PA และ PB สัมผัสวงกลมที่ A และ B', goal: 'PA = PB',
    rows: [['∠OAP = ∠OBP = 90°', 'tan'], ['OA = OB', 'rad'], ['OP = OP', 'com'], ['△OAP ≅ △OBP', 'rhs'], ['PA = PB', 'cpct']], rs: ['tan', 'rad', 'com', 'rhs', 'cpct'] },
  tanIso: { fig: () => crcdPF({ pts: { P: [2, 0], A: 60, B: 300 }, O: true, segs: [['P', 'A', CRC.t, 3], ['P', 'B', CRC.t, 3], ['A', 'B', CRC.ink, 2.6]], ticks: [['P', 'A'], ['P', 'B']] }), given: 'PA และ PB สัมผัสวงกลมที่ A และ B', goal: '∠PAB = ∠PBA',
    rows: [['PA = PB', 'ext'], ['△PAB เป็นสามเหลี่ยมหน้าจั่ว จึงได้ ∠PAB = ∠PBA', 'iso']], rs: ['ext', 'iso', 'tan', 'tch'] },
  tch: { fig: () => crcdPF({ pts: { A: 270, B: 30, C: 150, T: { x: 1.4, y: -1 }, D: 90 }, O: true, segs: [['A', 'B'], ['C', 'A'], ['C', 'B'], ['A', 'D', CRC.d, 2.6, '6 5'], ['D', 'B', CRC.fade, 2.2]], lines: [['A', 'T', CRC.t, 20]] }), given: 'TA สัมผัสวงกลมที่ A และ AD เป็นเส้นผ่านศูนย์กลาง', goal: '∠TAB = ∠ACB',
    rows: [['∠TAD = 90°', 'tan'], ['∠ABD = 90°', 'semi'], ['∠TAB = 90° − ∠BAD = ∠ADB', 'tri'], ['∠ADB = ∠ACB', 'same'], ['∠TAB = ∠ACB', 'alg']], rs: ['tan', 'semi', 'tri', 'same', 'alg', 'twice'] } };
function crcdProof(keys) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'cgd-pf' }), tag = h('div', { class: 'tg-mis' }, ...keys.map((_, i) => h('span', { class: 'tg-mi', html: `บทพิสูจน์ ${i + 1}` }))); let r = 0;
  const play = () => { const P = CRCD_PF[keys[r]]; let n = 0; const tb = h('table', { class: 'cgd-tb' }), chips = h('div', { class: 'cgd-rs ia' });
    tb.append(h('tr', null, h('th', null, 'ข้อความ'), h('th', null, 'เหตุผล'))); const cells = P.rows.map(([s]) => { const td = h('td', { class: 'cgd-why', html: '?' }); tb.append(h('tr', null, h('td', { html: s }), td)); return td; });
    const mark = () => cells.forEach((c, i) => c.classList.toggle('cur', i === n));
    P.rs.forEach(k => chips.append(h('button', { class: 'btn pnd-tile cgd-r', 'data-k': k, html: CRCD_RS[k], onclick: e => { e.stopPropagation(); if (n >= P.rows.length) return; const [s, kk] = P.rows[n];
      if (k !== kk) { sfx.no(); out.innerHTML = kk === 'cpct' ? 'บรรทัดนี้มาหลังจากรู้ว่ารูปเท่ากันทุกประการแล้ว' : kk === 'alg' ? 'บรรทัดนี้ได้จากการนำบรรทัดก่อนหน้ามาแทนค่าแล้วจัดรูป' : ['rhs', 'sss'].includes(kk) ? 'ดูบรรทัดก่อนหน้า: มีมุมฉากหรือไม่ และด้านใดเท่ากันบ้าง' : `${s} — ได้มาจากโจทย์ หรือจากสมบัติข้อใดของวงกลม`; return; }
      cells[n].innerHTML = CRCD_RS[k]; cells[n].classList.add('ok'); n++; sfx.pop(n + 2); mark(); out.innerHTML = `บรรทัดที่ ${n} ✓`;
      if (n === P.rows.length) { tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = `พิสูจน์ได้ว่า <b>${P.goal}</b> ✓`; if (++r < keys.length) setTimeout(play, 2000); else teachDone(wrap); } } })));
    area.replaceChildren(h('div', { class: 'cgd-pl' }, h('div', { class: 'tg-board cgd-fig', html: P.fig() }), h('div', { class: 'cgd-gv', html: `<b>กำหนดให้</b> ${P.given}<br><b>ต้องการพิสูจน์</b> ${P.goal}` })), h('div', { class: 'cgd-pr' }, tb, chips)); mark(); out.innerHTML = 'แตะเหตุผลของบรรทัดที่มีกรอบสีเหลือง ทีละบรรทัด'; };
  wrap.append(h('div', { class: 'cap', html: 'เติมเหตุผลให้ทุกบรรทัด (ข้อความ | เหตุผล)' }), tag, area, out); play(); return wrap; }

/* ---------- กระดาน + ตัวอย่าง: รูปเดียว วาดเพิ่มทีละขั้น ---------- */
/* crcdK(base)(more, full): full = 1 วาดวงกลมและจุดของ base · ไม่ใส่ = วาดเฉพาะส่วนที่เพิ่ม (bare) บนรูปเดิม */
const crcdK = base => (more = {}, full) => pcsdIn(crcFig({ W: 290, H: 278, pad: 40, O: true, ...base, ...more, ...(full ? {} : { bare: 1 }) }));
const crcdR = (y, t, col = H6C.ink) => pcsdT(368, y, t, col, 'crcd-r');
const crcdB = (title, beats, fin) => h6dB(title, beats, fin, { W: 440, H: 278 });
const crcdSK = base => (more = {}, full) => pcsdIn(crcFig({ W: 300, H: 230, pad: 34, O: true, ...base, ...more, ...(full ? {} : { bare: 1 }) }));
const crcdS = (title, base, first, q, steps, fin, say) => { const F = crcdSK(base); return pgdShow(title, { W: 300, H: 230, fig: pgdAt(0, 0, F(first, 1)), q, steps: steps.map(s => ({ ...s, ink: s.ink ? F(s.ink) : undefined })), fin, say }); };
/* จุดยอดสามเหลี่ยมล้อมรอบวงกลม จากมุมของจุดสัมผัส t1 < t2 */
const crcdVx = (t1, t2) => [1 / Math.cos(crcD((t2 - t1) / 2)), (t1 + t2) / 2];

const CRCD_TEACH = {
  3801: L => { const K = crcdK({ pts: { A: 35, B: 215, C: 120 } });
    return [
      crcdB('ส่วนประกอบของวงกลม', [[K({ hide: ['A', 'B', 'C'] }, 1), 'จุด O คือ<b>จุดศูนย์กลาง</b> ทุกจุดบนวงกลมอยู่ห่างจาก O เท่ากัน'], [K({ ring: CRC.arc }) + crcdR(60, 'เส้นรอบวง', CRC.arc), 'เส้นโค้งปิดที่เป็นขอบของวงกลม เรียกว่า<b>เส้นรอบวง</b>'],
        [K({ only: ['A'], segs: [['O', 'A', CRC.r, 4.4]], texts: [['O-A', 'r', CRC.r, 4, -10]] }) + crcdR(110, 'r = รัศมี', CRC.r), 'ส่วนของเส้นตรงจาก O ไปจุดบนวงกลม เรียกว่า<b>รัศมี</b> (r)'],
        [K({ only: ['B'], segs: [['O', 'B', CRC.d, 4.4]], texts: [['O-B', 'r', CRC.d, -4, 22]] }) + crcdR(160, 'd = 2r', CRC.d), 'ต่อจาก A ผ่าน O ไปถึง B ได้<b>เส้นผ่านศูนย์กลาง</b> AB ยาว r + r = 2r'],
        [K({ only: ['C'], arcs: [['A', 'C', CRC.arc, 8]] }) + crcdR(210, 'ส่วนโค้ง AC', CRC.arc), 'ส่วนหนึ่งของเส้นรอบวงระหว่าง A กับ C เรียกว่า<b>ส่วนโค้ง</b>']], 'วงกลมเดียวกัน รัศมีทุกเส้นยาวเท่ากัน และ d = 2r'),
      (() => { const K2 = crcdK({ pts: { A: 20, B: 140, C: 80, D: 260 } }); return crcdB('ส่วนโค้งน้อย ส่วนโค้งใหญ่', [[K2({ hide: ['C', 'D'] }, 1), 'จุด A และ B แบ่งวงกลมออกเป็นส่วนโค้ง 2 ส่วน'],
        [K2({ only: ['C'], arcs: [['A', 'B', CRC.arc, 8]] }) + crcdR(70, 'ส่วนโค้งน้อย', CRC.arc), 'ส่วนที่สั้นกว่าครึ่งวงกลมเรียกว่า<b>ส่วนโค้งน้อย</b> AB (ผ่าน C)'],
        [K2({ only: ['D'], arcs: [['B', 'A', CRC.ch, 8]] }) + crcdR(130, 'ส่วนโค้งใหญ่', CRC.ch), 'ส่วนที่ยาวกว่าครึ่งวงกลมเรียกว่า<b>ส่วนโค้งใหญ่</b> เขียนว่า ADB ใช้ 3 ตัวอักษรเพื่อบอกว่าผ่านจุด D'],
        [crcdR(190, 'ครึ่งวงกลม', CRC.d) + crcdR(218, 'ปลายเป็น d', CRC.d), 'ถ้า A และ B เป็นปลายของเส้นผ่านศูนย์กลาง ส่วนโค้งทั้งสองยาวเท่ากัน เรียกว่า<b>ครึ่งวงกลม</b>']], 'ส่วนโค้งน้อย < ครึ่งวงกลม < ส่วนโค้งใหญ่'); })(),
      h6dOld('ลากจุดบนวงกลม', el => el.append(crcdRadLab())),
      crcdS('หารัศมีจากเส้นผ่านศูนย์กลาง', { pts: { A: 200, B: 20 } }, {}, 'วงกลมมีเส้นผ่านศูนย์กลาง AB ยาว 18 ซม. รัศมียาวเท่าใด', [{ w: 'AB ผ่าน O จึงเป็นเส้นผ่านศูนย์กลาง', n: 'd = 18', ink: { segs: [['A', 'B', CRC.d, 4]], texts: [['A-B', '18', CRC.d, 0, -12]] }, tmp: 1 },
        { w: 'OA และ OB เป็นรัศมี ยาวเท่ากัน', n: 'd = r + r', ink: { segs: [['O', 'A', CRC.r, 4.4]], texts: [['O-A', 'r', CRC.r, 0, -10]] } }, { w: 'r = 18 ÷ 2 = 9 ซม.', n: '', ans: 1 }], 'รัศมี = เส้นผ่านศูนย์กลาง ÷ 2', 'รัศมียาวเก้าเซนติเมตร'),
      crcdS('จุดอยู่ที่ใดของวงกลม', { pts: { P: [1.35, 20], A: 20 } }, { segs: [] }, 'วงกลมรัศมี 7 ซม. จุด P อยู่ห่างจาก O 9 ซม. จุด P อยู่ที่ใด', [{ w: 'เทียบระยะ OP กับรัศมี', n: 'OP = 9 r = 7', ink: { segs: [['O', 'P', CRC.ink, 2.6, '6 5']], texts: [['O-P', '9', CRC.ink, 0, -10]] } },
        { w: '9 > 7 จึงอยู่นอกวงกลม', n: 'ไกลกว่ารัศมี', ink: { segs: [['O', 'A', CRC.r, 4]] }, ans: 1 }], 'น้อยกว่า r: ใน — เท่ากับ r: บน — มากกว่า r: นอก', 'จุด P อยู่นอกวงกลม'),
      pgdTry(L, 'ส่วนประกอบของวงกลม', 3)]; },

  3802: L => { const K = crcdK({ pts: { A: 150, B: 40, C: 200, D: 20, E: 250, F: 320 } });
    return [
      crcdB('คอร์ดของวงกลม', [[K({ hide: ['A', 'B', 'C', 'D', 'E', 'F'] }, 1), 'วงกลมจุดศูนย์กลาง O'], [K({ only: ['A', 'B'], segs: [['A', 'B', CRC.ch, 4.4]] }) + crcdR(60, 'คอร์ด AB', CRC.ch), 'ส่วนของเส้นตรงที่<b>ปลายทั้งสองอยู่บนวงกลม</b> เรียกว่า<b>คอร์ด</b>'],
        [K({ only: ['E', 'F'], segs: [['E', 'F', CRC.ch, 4.4]] }) + crcdR(100, 'คอร์ด EF', CRC.ch), 'วงกลมมีคอร์ดได้มากมาย ยาวไม่เท่ากัน'],
        [K({ only: ['C', 'D'], segs: [['C', 'D', CRC.d, 4.8]] }) + crcdR(150, 'คอร์ด CD', CRC.d) + crcdR(176, 'ผ่าน O', CRC.d), 'คอร์ดที่<b>ผ่านจุดศูนย์กลาง</b> คือ<b>เส้นผ่านศูนย์กลาง</b>'],
        [crcdR(226, 'ยาวที่สุด = 2r', CRC.d), 'เส้นผ่านศูนย์กลางเป็น<b>คอร์ดที่ยาวที่สุด</b> คอร์ดอื่นสั้นกว่า 2r']], 'เส้นผ่านศูนย์กลางเป็นคอร์ด แต่คอร์ดส่วนใหญ่ไม่ผ่าน O'),
      (() => { const K2 = crcdK({ pts: { A: 50, B: 160 } }); return crcdB('รัศมีไม่ใช่คอร์ด', [[K2({ hide: ['B'] }, 1), 'ดูจุด A บนวงกลม'], [K2({ segs: [['O', 'A', CRC.r, 4.4]] }) + crcdR(70, 'OA', CRC.r), 'OA มีปลายข้างหนึ่งอยู่ที่ O ซึ่ง<b>ไม่อยู่บนวงกลม</b>'],
        [crcdR(110, 'ไม่ใช่คอร์ด', CRC.red), 'รัศมีจึง<b>ไม่ใช่คอร์ด</b>'], [K2({ only: ['B'], segs: [['A', 'B', CRC.ch, 4.4]] }) + crcdR(170, 'AB เป็นคอร์ด', CRC.ch), 'ส่วน AB มีปลายทั้งสองบนวงกลม จึงเป็นคอร์ด']], 'ตรวจปลายทั้งสองข้างก่อนเรียกว่าคอร์ด'); })(),
      h6dOld('ลากปลายคอร์ด', el => el.append(crcdChordLab())),
      crcdS('คอร์ดยาวได้มากที่สุดเท่าใด', { pts: { A: 200, B: 20, C: 130, D: 40 } }, { hide: ['A', 'B'], segs: [['C', 'D', CRC.ch, 3]] }, 'วงกลมรัศมี 8 ซม. คอร์ดยาวได้มากที่สุดกี่เซนติเมตร', [{ w: 'คอร์ดที่ยาวที่สุดต้องผ่าน O', n: 'คือเส้นผ่านศูนย์กลาง', ink: { only: ['A', 'B'], segs: [['A', 'B', CRC.d, 4.4]] } },
        { w: '2 × 8 = 16 ซม.', n: 'd = 2r', ans: 1 }], 'คอร์ดใด ๆ ยาวไม่เกินเส้นผ่านศูนย์กลาง', 'สิบหกเซนติเมตร'),
      pgdTry(L, 'คอร์ดและเส้นผ่านศูนย์กลาง', 3)]; },

  3803: L => { const K = crcdK({ pts: { A: 200, B: 20, C: 110, D: 300, E: 160 } }), all = [['A', 'B'], ['O', 'C'], ['C', 'D'], ['B', 'C'], ['O', 'D'], ['C', 'E']];
    return [
      crcdB('แยกส่วนจากรูปที่มีหลายเส้น', [[K({ segs: all.map(([a, b]) => [a, b, '#8E86B0', 2.4]) }, 1), 'รูปนี้มีเส้นหลายเส้น ต้องดูปลายของแต่ละเส้น'],
        [K({ segs: [['O', 'C', CRC.r, 4.6], ['O', 'D', CRC.r, 4.6]] }) + crcdR(60, 'รัศมี', CRC.r) + crcdR(86, 'OC OD', CRC.r), 'ปลายข้างหนึ่งที่ O อีกข้างบนวงกลม: <b>รัศมี</b>'],
        [K({ segs: [['C', 'D', CRC.ch, 4.6], ['B', 'C', CRC.ch, 4.6], ['C', 'E', CRC.ch, 4.6]] }) + crcdR(136, 'คอร์ด', CRC.ch) + crcdR(162, 'CD BC CE', CRC.ch), 'ปลายทั้งสองบนวงกลม ไม่ผ่าน O: <b>คอร์ด</b>'],
        [K({ segs: [['A', 'B', CRC.d, 5]] }) + crcdR(212, 'เส้นผ่าน', CRC.d) + crcdR(238, 'ศูนย์กลาง AB', CRC.d), 'คอร์ดที่ผ่าน O: <b>เส้นผ่านศูนย์กลาง</b> (OA และ OB ก็เป็นรัศมีด้วย)']], 'ดูปลายสองข้าง แล้วดูว่าผ่าน O หรือไม่'),
      h6dOld('จำแนกเส้นในรูป', el => el.append(crcdSortLab())),
      crcdS('นับคอร์ดในรูป', { pts: { A: 200, B: 20, C: 110, D: 300, E: 160 } }, { segs: all.map(([a, b]) => [a, b, '#8E86B0', 2.4]) }, 'จากรูป มีคอร์ดทั้งหมดกี่เส้น (นับเส้นผ่านศูนย์กลางด้วย)',
        [{ w: 'ไม่นับ OC และ OD เพราะเป็นรัศมี', n: '', ink: { segs: [['O', 'C', CRC.red, 4, '4 4'], ['O', 'D', CRC.red, 4, '4 4']] }, tmp: 1 }, { w: 'คอร์ด: AB BC CD CE', n: 'ปลายทั้งสองบนวงกลม', ink: { segs: [['A', 'B', CRC.ch, 4.4], ['B', 'C', CRC.ch, 4.4], ['C', 'D', CRC.ch, 4.4], ['C', 'E', CRC.ch, 4.4]] } }, { w: 'มีคอร์ด 4 เส้น', n: '', ans: 1 }], 'เส้นผ่านศูนย์กลางนับเป็นคอร์ดด้วย', 'สี่เส้น'),
      pgdTry(L, 'จำแนกส่วนของวงกลม', 5)]; },

  3804: L => { const K = crcdK({ pts: { A: 205, B: 320 } });
    return [
      crcdB('มุมที่จุดศูนย์กลาง', [[K({}, 1), 'จุด A และ B อยู่บนวงกลม'], [K({ segs: [['O', 'A', CRC.r, 3.6], ['O', 'B', CRC.r, 3.6]] }), 'ลากรัศมี OA และ OB'],
        [K({ angs: [['A', 'O', 'B', '', CRC.ch, 30]] }) + crcdR(60, '∠AOB', CRC.ch), 'มุมที่มี<b>จุดยอดอยู่ที่จุดศูนย์กลาง</b> เรียกว่า<b>มุมที่จุดศูนย์กลาง</b>'],
        [K({ arcs: [['A', 'B', CRC.arc, 8]] }) + crcdR(110, 'รองรับด้วย', CRC.arc) + crcdR(136, 'ส่วนโค้ง AB', CRC.arc), '∠AOB <b>รองรับด้วยส่วนโค้ง AB</b> ที่อยู่ระหว่างแขนของมุม'],
        [K({ angs: [['A', 'O', 'B', '', '#2F7BC0', 18, 1]] }) + crcdR(190, 'มุมกลับ', '#2F7BC0') + crcdR(216, '= 360° − ∠AOB', '#2F7BC0'), 'มุมอีกด้านหนึ่งรอบจุด O คือ<b>มุมกลับ</b> รวมกันได้ 360°']], 'มุมรอบจุดศูนย์กลางรวมกันเป็น 360°'),
      crcdB('มุมที่จุดศูนย์กลางกับสามเหลี่ยมหน้าจั่ว', [[K({ segs: [['O', 'A', CRC.r, 3.4], ['O', 'B', CRC.r, 3.4]] }, 1), 'สามเหลี่ยม OAB'], [K({ segs: [['A', 'B', CRC.ch, 3.4]] }), 'ลากคอร์ด AB'],
        [K({ ticks: [['O', 'A', 1, CRC.r], ['O', 'B', 1, CRC.r]] }) + crcdR(70, 'OA = OB', CRC.r), 'OA = OB เพราะเป็น<b>รัศมี</b> สามเหลี่ยม OAB จึงเป็น<b>หน้าจั่ว</b>'],
        [K({ angs: [['O', 'A', 'B', '', CRC.ang, 26], ['A', 'B', 'O', '', CRC.ang, 26]] }) + crcdR(130, 'มุมฐานเท่ากัน', '#9A5B00'), '∠OAB = ∠OBA (มุมที่ฐานของสามเหลี่ยมหน้าจั่ว)'],
        [crcdR(190, '∠OAB =', '#9A5B00') + crcdR(216, '(180° − ∠AOB) ÷ 2', '#9A5B00'), 'ถ้ารู้มุมที่จุดศูนย์กลาง ก็หามุมฐานได้']], 'รัศมีสองเส้นทำให้เกิดสามเหลี่ยมหน้าจั่ว'),
      h6dOld('ลากจุดดูมุมที่จุดศูนย์กลาง', el => el.append(crcdCenLab())),
      crcdS('หามุมฐานจากมุมที่จุดศูนย์กลาง', { pts: { A: 200, B: 310 } }, { segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r], ['A', 'B']], angs: [['A', 'O', 'B', '110°', CRC.ch, 26]] }, 'O เป็นจุดศูนย์กลาง ∠AOB = 110° ∠OAB เท่ากับกี่องศา',
        [{ w: 'OA = OB (รัศมี)', n: 'สามเหลี่ยมหน้าจั่ว', ink: { ticks: [['O', 'A', 1, CRC.r], ['O', 'B', 1, CRC.r]] } }, { w: '∠OAB = ∠OBA', n: 'มุมฐานเท่ากัน', ink: { angs: [['O', 'A', 'B', 'x', CRC.ang, 24], ['A', 'B', 'O', 'x', CRC.ang, 24]] } },
          { w: '2x = 180° − 110° = 70°', n: '', ans: 0 }, { w: 'x = 35°', n: '', ans: 1 }], 'มุมฐาน = (180° − มุมที่จุดศูนย์กลาง) ÷ 2', 'สามสิบห้าองศา'),
      crcdS('ความยาวส่วนโค้งจากมุม', { pts: { A: 0, B: 90 } }, { segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r]] }, 'วงกลมเส้นรอบวงยาว 48 ซม. ∠AOB = 90° ส่วนโค้งน้อย AB ยาวเท่าใด',
        [{ w: '∠AOB = 90°', n: 'มุมฉาก', ink: { rights: [['A', 'O', 'B', CRC.ch]], arcs: [['A', 'B', CRC.arc, 8]] } }, { w: '90/360 = 1/4 ของวง', n: 'ทั้งวง 360°' }, { w: '48 × 1/4 = 12 ซม.', n: '', ans: 1 }], 'ส่วนโค้งยาวตามสัดส่วนของมุมที่จุดศูนย์กลาง', 'สิบสองเซนติเมตร'),
      pgdTry(L, 'มุมที่จุดศูนย์กลาง', 4)]; },

  3805: L => { const K = crcdK({ pts: { A: 210, B: 330, C: 95 } });
    return [
      crcdB('มุมในส่วนโค้งของวงกลม', [[K({}, 1), 'จุด A B C อยู่บนวงกลม'], [K({ segs: [['C', 'A', CRC.ink, 3.4], ['C', 'B', CRC.ink, 3.4]] }), 'ลากคอร์ด CA และ CB'],
        [K({ angs: [['A', 'C', 'B', '', CRC.ang, 30]] }) + crcdR(60, '∠ACB', '#9A5B00'), 'มุมที่<b>จุดยอดอยู่บนวงกลม</b> และแขนเป็นคอร์ด เรียกว่า<b>มุมในส่วนโค้ง</b>'],
        [K({ arcs: [['A', 'B', CRC.arc, 8]] }) + crcdR(110, 'รองรับด้วย', CRC.arc) + crcdR(136, 'ส่วนโค้ง AB', CRC.arc), 'ส่วนโค้ง AB ที่<b>ไม่มีจุด C</b> อยู่ระหว่างแขนของมุม เรียกว่าส่วนโค้งที่รองรับ ∠ACB'],
        [K({ segs: [['O', 'A', CRC.fade, 2.4, '6 5'], ['O', 'B', CRC.fade, 2.4, '6 5']] }) + crcdR(190, '∠AOB', CRC.fade) + crcdR(216, 'จุดยอดที่ O', CRC.fade), 'ต่างจาก∠AOB ซึ่งจุดยอดอยู่ที่จุดศูนย์กลาง']], 'มุมในส่วนโค้ง: จุดยอดบนวงกลม แขนเป็นคอร์ด'),
      h6dOld('จุดยอดอยู่ที่ใด', el => el.append(crcdVtxLab())),
      crcdS('รัศมีช่วยหามุมในส่วนโค้ง', { pts: { A: 205, B: 335, C: 90 } }, { segs: [['C', 'A'], ['C', 'B'], ['O', 'C', CRC.r], ['O', 'A', CRC.r], ['O', 'B', CRC.r]], angs: [['C', 'A', 'O', '25°', CRC.ang, 30], ['O', 'B', 'C', '30°', CRC.ang, 30]] }, 'O เป็นจุดศูนย์กลาง ∠OAC = 25° ∠OBC = 30° ∠ACB เท่ากับกี่องศา',
        [{ w: 'OA = OC จึงได้ ∠OCA = 25°', n: 'หน้าจั่ว OAC', ink: { angs: [['A', 'C', 'O', '', CRC.ang, 24]] } }, { w: 'OB = OC จึงได้ ∠OCB = 30°', n: 'หน้าจั่ว OBC', ink: { angs: [['O', 'C', 'B', '', '#2F7BC0', 30]] } }, { w: '∠ACB = 25° + 30° = 55°', n: '', ans: 1 }], 'มุมในส่วนโค้งแบ่งเป็นมุมฐานของสามเหลี่ยมหน้าจั่วสองรูป', 'ห้าสิบห้าองศา'),
      pgdTry(L, 'มุมในส่วนโค้ง', 3)]; },

  3806: L => { const K = crcdK({ pts: { A: 222, B: 318, C: 90, E: 270 } });
    return [
      crcdB('ทำไมมุมที่จุดศูนย์กลางเป็น 2 เท่า', [[K({ hide: ['E'], segs: [['C', 'A', CRC.ink, 3], ['C', 'B', CRC.ink, 3]], angs: [['A', 'C', 'B', '', CRC.ang, 30]] }, 1), '∠ACB เป็นมุมในส่วนโค้ง รองรับด้วยส่วนโค้ง AB'],
        [K({ segs: [['O', 'A', CRC.r, 3], ['O', 'B', CRC.r, 3]], angs: [['A', 'O', 'B', '', CRC.ch, 22]] }), '∠AOB เป็นมุมที่จุดศูนย์กลาง รองรับด้วยส่วนโค้ง AB เดียวกัน'],
        [K({ only: ['E'], segs: [['C', 'E', CRC.fade, 2.4, '6 5']] }), 'ลากเส้นผ่านศูนย์กลาง CE ผ่าน O'],
        [K({ ticks: [['O', 'A', 1, CRC.r], ['O', 'C', 1, CRC.r]], angs: [['O', 'C', 'A', 'x', CRC.ang, 44], ['C', 'A', 'O', 'x', CRC.ang, 26]] }) + crcdR(60, 'OA = OC', CRC.r), 'OA = OC (รัศมี) มุมฐานเท่ากัน ให้เป็น x'],
        [K({ angs: [['A', 'O', 'E', '2x', '#2F7BC0', 36]] }) + crcdR(110, '∠AOE = 2x', '#2F7BC0'), 'มุมภายนอก ∠AOE = x + x = 2x'],
        [K({ angs: [['B', 'C', 'O', 'y', CRC.ang, 44], ['O', 'B', 'C', 'y', CRC.ang, 26], ['E', 'O', 'B', '2y', '#2F7BC0', 36]] }) + crcdR(160, '∠EOB = 2y', '#2F7BC0'), 'อีกฝั่งทำเหมือนกัน ได้ ∠EOB = 2y'],
        [crcdR(214, '∠AOB = 2(x + y)', CRC.ch) + crcdR(240, '= 2∠ACB', CRC.ch), 'รวมกัน ∠AOB = 2x + 2y = 2(x + y) = <b>2∠ACB</b>']], 'มุมที่จุดศูนย์กลาง = 2 × มุมในส่วนโค้ง (รองรับด้วยส่วนโค้งเดียวกัน)'),
      (() => { const K2 = crcdK({ pts: { A: 220, B: 320, C: 270 } }); return crcdB('เมื่อจุด C อยู่บนส่วนโค้งน้อย', [[K2({ segs: [['C', 'A', CRC.ink, 3], ['C', 'B', CRC.ink, 3]], angs: [['B', 'C', 'A', '', CRC.ang, 26]] }, 1), 'C อยู่บนส่วนโค้งน้อย ∠ACB เป็นมุมป้าน'],
        [K2({ arcs: [['B', 'A', CRC.arc, 8]] }), '∠ACB รองรับด้วย<b>ส่วนโค้งใหญ่</b> AB (ฝั่งที่ไม่มี C)'],
        [K2({ segs: [['O', 'A', CRC.r, 3], ['O', 'B', CRC.r, 3]], angs: [['B', 'O', 'A', '', CRC.ch, 24, 1]] }) + crcdR(80, 'ใช้มุมกลับ AOB', CRC.ch), 'มุมที่จุดศูนย์กลางที่รองรับด้วยส่วนโค้งเดียวกันคือ<b>มุมกลับ</b> AOB'],
        [crcdR(150, '∠ACB =', '#9A5B00') + crcdR(176, '½ × มุมกลับ AOB', '#9A5B00'), 'จึงได้ ∠ACB = ½ × มุมกลับ AOB']], 'ดูให้ดีว่ามุมรองรับด้วยส่วนโค้งใด'); })(),
      h6dOld('ลาก C ตามวงกลม', el => el.append(crcdTwiceLab())),
      crcdS('หามุมที่จุดศูนย์กลาง', { pts: { A: 214, B: 290, C: 72 } }, { segs: [['C', 'A'], ['C', 'B']], angs: [['A', 'C', 'B', '38°', CRC.ang, 30]] }, '∠ACB = 38° ∠AOB ที่รองรับด้วยส่วนโค้ง AB เดียวกันเท่ากับกี่องศา',
        [{ w: 'ทั้งสองมุมรองรับด้วยส่วนโค้ง AB', n: '', ink: { arcs: [['A', 'B', CRC.arc, 8]] } }, { w: '∠AOB = 2∠ACB', n: 'มุมที่จุดศูนย์กลาง', ink: { segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r]], angs: [['A', 'O', 'B', '?', CRC.ch, 22]] } }, { w: '= 2 × 38° = 76°', n: '', ans: 1 }], 'คูณ 2 เมื่อไปหามุมที่จุดศูนย์กลาง', 'เจ็ดสิบหกองศา'),
      crcdS('มุมในส่วนโค้งบนส่วนโค้งน้อย', { pts: { A: 205, B: 335, C: 270 } }, { segs: [['C', 'A'], ['C', 'B'], ['O', 'A', CRC.r], ['O', 'B', CRC.r]], angs: [['A', 'O', 'B', '130°', CRC.ch, 24]] }, '∠AOB = 130° C อยู่บนส่วนโค้งน้อย AB ∠ACB เท่ากับกี่องศา',
        [{ w: '∠ACB รองรับด้วยส่วนโค้งใหญ่', n: '', ink: { arcs: [['B', 'A', CRC.arc, 8]] } }, { w: 'มุมกลับ AOB = 360° − 130° = 230°', n: '', ink: { angs: [['B', 'O', 'A', '230°', '#2F7BC0', 34, 1]] } }, { w: '∠ACB = 230° ÷ 2 = 115°', n: '', ans: 1 }], 'C อยู่บนส่วนโค้งน้อย ใช้มุมกลับ', 'หนึ่งร้อยสิบห้าองศา'),
      pgdTry(L, 'สองเท่าของมุม', 5)]; },

  3807: L => { const K = crcdK({ pts: { A: 210, B: 330, C: 60, D: 115, E: 165, F: 270 } });
    return [
      crcdB('มุมในส่วนโค้งเดียวกัน', [[K({ hide: ['D', 'E', 'F'], segs: [['C', 'A', CRC.ink, 3], ['C', 'B', CRC.ink, 3]], angs: [['A', 'C', 'B', 'x', CRC.ang, 28]] }, 1), '∠ACB รองรับด้วยส่วนโค้ง AB'],
        [K({ only: ['D'], segs: [['D', 'A', '#2F7BC0', 3], ['D', 'B', '#2F7BC0', 3]], angs: [['A', 'D', 'B', 'x', '#2F7BC0', 28]] }), '∠ADB รองรับด้วยส่วนโค้ง AB เดียวกัน'],
        [K({ only: ['E'], segs: [['E', 'A', CRC.ch, 3], ['E', 'B', CRC.ch, 3]], angs: [['A', 'E', 'B', 'x', CRC.ch, 28]] }) + crcdR(70, 'ทุกมุม = x', '#9A5B00'), 'ทุกมุมเท่ากับครึ่งหนึ่งของ ∠AOB เดียวกัน จึง<b>เท่ากันทั้งหมด</b>'],
        [K({ only: ['F'], segs: [['F', 'A', CRC.fade, 2.4, '6 5'], ['F', 'B', CRC.fade, 2.4, '6 5']] }) + crcdR(150, 'F อยู่อีกฝั่ง', CRC.fade) + crcdR(176, '∠AFB = 180° − x', CRC.fade), 'F อยู่อีกฝั่งของคอร์ด AB รองรับด้วยส่วนโค้งอีกส่วน จึง<b>ไม่เท่ากับ</b> x']], 'มุมในส่วนโค้งที่รองรับด้วยส่วนโค้งเดียวกันมีขนาดเท่ากัน'),
      (() => { const K2 = crcdK({ O: false, pts: { A: 140, B: 220, C: 330, D: 40, E: crcX(140, 330, 220, 40) } }); return crcdB('คอร์ดตัดกัน: มุมคู่ที่เท่ากัน', [[K2({ segs: [['A', 'C', CRC.ink, 3], ['B', 'D', CRC.ink, 3]] }, 1), 'คอร์ด AC และ BD ตัดกันที่ E'],
        [K2({ segs: [['A', 'B', CRC.fade, 2.4], ['C', 'D', CRC.fade, 2.4]] }), 'ลาก AB และ CD'],
        [K2({ arcs: [['B', 'C', CRC.arc, 8]], angs: [['B', 'A', 'C', '', CRC.ang, 30], ['B', 'D', 'C', '', CRC.ang, 30]] }) + crcdR(70, '∠BAC = ∠BDC', '#9A5B00'), 'ทั้งสองรองรับด้วยส่วนโค้ง BC'],
        [K2({ arcs: [['D', 'A', CRC.ch, 8]], angs: [['A', 'B', 'D', '', CRC.ch, 30], ['A', 'C', 'D', '', CRC.ch, 30]] }) + crcdR(130, '∠ABD = ∠ACD', CRC.ch), 'ทั้งสองรองรับด้วยส่วนโค้ง AD'],
        [crcdR(190, '∠AEB = ∠DEC', CRC.ink), 'และ ∠AEB = ∠DEC เพราะเป็นมุมตรงข้ามจุดยอด']], 'หาส่วนโค้งที่รองรับก่อน แล้วจับคู่มุมที่เท่ากัน'); })(),
      h6dOld('ลาก C และ D บนวงกลม', el => el.append(crcdSameLab())),
      crcdS('คอร์ดตัดกันหามุม', { O: false, pts: { A: 130, B: 225, C: 320, D: 50, E: crcX(130, 320, 225, 50) } }, { segs: [['A', 'C'], ['B', 'D'], ['A', 'B'], ['C', 'D']], angs: [['B', 'A', 'C', '35°', CRC.ang, 24], ['A', 'B', 'D', '50°', CRC.ch, 24]] }, 'คอร์ด AC กับ BD ตัดกันที่ E ∠BAC = 35° ∠ABD = 50° หา ∠BDC และ ∠DEC',
        [{ w: '∠BDC = ∠BAC = 35°', n: 'ส่วนโค้ง BC เดียวกัน', ink: { angs: [['B', 'D', 'C', '35°', CRC.ang, 24]] } }, { w: '∠ACD = ∠ABD = 50°', n: 'ส่วนโค้ง AD เดียวกัน', ink: { angs: [['A', 'C', 'D', '50°', CRC.ch, 24]] } }, { w: '∠DEC = 180° − 35° − 50° = 95°', n: 'สามเหลี่ยม DEC', ans: 1 }], 'มุมในส่วนโค้งเดียวกันเท่ากัน แล้วใช้ผลบวกมุมในสามเหลี่ยม', 'มุม BDC สามสิบห้าองศา มุม DEC เก้าสิบห้าองศา'),
      pgdTry(L, 'มุมในส่วนโค้งเดียวกัน', 5)]; },

  3808: L => { const K = crcdK({ pts: { A: 180, B: 0, C: 125, D: 40 } });
    return [
      crcdB('มุมในครึ่งวงกลม', [[K({ hide: ['C', 'D'], segs: [['A', 'B', CRC.d, 4]] }, 1), 'AB เป็นเส้นผ่านศูนย์กลาง'],
        [K({ angs: [['B', 'O', 'A', '180°', CRC.ch, 22]] }) + crcdR(60, '∠AOB = 180°', CRC.ch), 'มุมที่จุดศูนย์กลาง ∠AOB เป็นมุมตรง 180°'],
        [K({ only: ['C'], segs: [['C', 'A', CRC.ink, 3.2], ['C', 'B', CRC.ink, 3.2]], rights: [['A', 'C', 'B', CRC.ang]] }) + crcdR(110, '∠ACB = 90°', '#9A5B00'), '∠ACB รองรับด้วยครึ่งวงกลม จึงเท่ากับ ½ × 180° = <b>90°</b>'],
        [K({ only: ['D'], segs: [['D', 'A', '#2F7BC0', 3], ['D', 'B', '#2F7BC0', 3]], rights: [['A', 'D', 'B', '#2F7BC0']] }) + crcdR(160, '∠ADB = 90°', '#2F7BC0'), 'ย้ายจุดไปที่ใดบนวงกลมก็ได้มุมฉากเสมอ'],
        [crcdR(220, 'ใช้พีทาโกรัสได้', CRC.ink), 'สามเหลี่ยม ACB เป็นสามเหลี่ยมมุมฉาก มี AB เป็นด้านตรงข้ามมุมฉาก']], 'มุมในครึ่งวงกลมเป็นมุมฉาก'),
      h6dOld('ลาก C บนครึ่งวงกลม', el => el.append(crcdSemiLab())),
      crcdS('หาด้านด้วยมุมในครึ่งวงกลม', { pts: { A: 180, B: 0, C: 106 } }, { segs: [['A', 'B', CRC.d, 3.4], ['C', 'A'], ['C', 'B']], texts: [['A-C', '6', CRC.ink, -10, -6], ['C-B', '8', CRC.ink, 10, -6]] }, 'AB เป็นเส้นผ่านศูนย์กลาง AC = 6 ซม. BC = 8 ซม. วงกลมมีรัศมีเท่าใด',
        [{ w: '∠ACB = 90°', n: 'มุมในครึ่งวงกลม', ink: { rights: [['A', 'C', 'B', CRC.ang]] } }, { w: 'AB² = 6² + 8² = 100', n: 'พีทาโกรัส' }, { w: 'AB = 10 ซม.', n: '', ink: { texts: [['A-B', '10', CRC.d, 70, 24]] } }, { w: 'รัศมี = 10 ÷ 2 = 5 ซม.', n: '', ans: 1 }], 'เส้นผ่านศูนย์กลางเป็นด้านตรงข้ามมุมฉาก', 'ห้าเซนติเมตร'),
      crcdS('หามุมที่เหลือ', { pts: { A: 180, B: 0, C: 64 } }, { segs: [['A', 'B', CRC.d, 3.4], ['C', 'A'], ['C', 'B']], angs: [['B', 'A', 'C', '32°', CRC.ang, 40]] }, 'AB เป็นเส้นผ่านศูนย์กลาง ∠CAB = 32° ∠CBA เท่ากับกี่องศา',
        [{ w: '∠ACB = 90°', n: 'มุมในครึ่งวงกลม', ink: { rights: [['A', 'C', 'B', CRC.ch]] } }, { w: '∠CBA = 180° − 90° − 32°', n: 'มุมในสามเหลี่ยม', ink: { angs: [['C', 'B', 'A', '?', '#2F7BC0', 30]] } }, { w: '= 58°', n: '', ans: 1 }], 'ในครึ่งวงกลม มุมแหลมสองมุมรวมกันเป็น 90°', 'ห้าสิบแปดองศา'),
      pgdTry(L, 'มุมในครึ่งวงกลม', 4)]; },

  3809: L => { const K = crcdK({ pts: { A: 150, B: 230, C: 330, D: 60 } });
    return [
      crcdB('รูปสี่เหลี่ยมแนบในวงกลม', [[K({ segs: [['A', 'B', CRC.ink, 3], ['B', 'C', CRC.ink, 3], ['C', 'D', CRC.ink, 3], ['D', 'A', CRC.ink, 3]] }, 1), 'จุดยอดทั้งสี่อยู่บนวงกลม เรียกว่า<b>รูปสี่เหลี่ยมแนบในวงกลม</b>'],
        [K({ angs: [['D', 'A', 'B', 'x', CRC.ang, 26]], arcs: [['B', 'D', CRC.ang, 8]] }), '∠A รองรับด้วยส่วนโค้ง BCD จึงเท่ากับครึ่งหนึ่งของส่วนโค้งนั้น'],
        [K({ angs: [['B', 'C', 'D', 'y', '#2F7BC0', 26]], arcs: [['D', 'B', '#2F7BC0', 8]] }), '∠C รองรับด้วยส่วนโค้ง DAB ที่เหลืออีกส่วน'],
        [crcdR(60, 'สองส่วนโค้ง', CRC.ink) + crcdR(86, 'รวม = 360°', CRC.ink), 'สองส่วนโค้งรวมกันเป็นทั้งวง 360°'],
        [crcdR(150, 'x + y = 180°', '#9A5B00'), 'จึงได้ ∠A + ∠C = ½ × 360° = <b>180°</b> และ ∠B + ∠D = 180° เช่นกัน']], 'มุมตรงข้ามของรูปสี่เหลี่ยมแนบในวงกลมรวมกันเป็น 180°'),
      h6dOld('ลากจุดยอดของรูปสี่เหลี่ยม', el => el.append(crcdCycLab())),
      crcdS('มุมภายนอกของรูปสี่เหลี่ยมแนบในวงกลม', { O: false, pts: { A: 150, B: 230, C: 330, D: 60, E: crcExt(230, 330, .42) } }, { hide: ['E'], segs: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']], angs: [['D', 'A', 'B', '82°', CRC.ang, 28]] }, 'ABCD แนบในวงกลม ∠A = 82° ต่อ BC ออกไปถึง E มุมภายนอก ∠DCE เท่ากับกี่องศา',
        [{ w: '∠BCD = 180° − 82° = 98°', n: 'มุมตรงข้ามรวม 180°', ink: { angs: [['B', 'C', 'D', '98°', '#2F7BC0', 24]] } }, { w: '∠DCE = 180° − 98°', n: 'มุมบนเส้นตรง', ink: { only: ['E'], segs: [['C', 'E', CRC.ink, 2.6, '6 5']] } }, { w: '= 82° (เท่ากับ ∠A)', n: '', ans: 1, ink: { angs: [['E', 'C', 'D', '82°', CRC.ang, 20]] } }], 'มุมภายนอกเท่ากับมุมภายในที่อยู่ตรงข้าม', 'แปดสิบสององศา'),
      crcdS('หลายขั้นตอน: หน้าจั่ว + ครึ่งวงกลม', { pts: { A: 180, B: 0, C: 80 } }, { segs: [['A', 'B', CRC.d, 3.4], ['C', 'A'], ['C', 'B'], ['O', 'C', CRC.r]], angs: [['O', 'C', 'A', '40°', CRC.ang, 34]] }, 'AB เป็นเส้นผ่านศูนย์กลาง O เป็นจุดศูนย์กลาง ∠OCA = 40° หา ∠CBA',
        [{ w: 'OA = OC จึงได้ ∠OAC = 40°', n: 'หน้าจั่ว', ink: { angs: [['C', 'A', 'O', '40°', CRC.ang, 30]] } }, { w: '∠ACB = 90°', n: 'มุมในครึ่งวงกลม', ink: { rights: [['A', 'C', 'B', CRC.ch]] } }, { w: '∠CBA = 180° − 90° − 40° = 50°', n: '', ans: 1 }], 'ใช้หลายสมบัติต่อกันทีละขั้น', 'ห้าสิบองศา'),
      pgdTry(L, 'มุมหลายขั้นตอน', 6)]; },

  3810: L => [
    h6dB('เขียนบทพิสูจน์ทีละบรรทัด', [[pcsdT(220, 40, 'กำหนดให้ → ต้องการพิสูจน์', H6C.p), 'บอกสิ่งที่รู้ และสิ่งที่ต้องแสดงให้ได้'], [pcsdT(120, 90, 'ข้อความ', H6C.ink) + pcsdT(320, 90, 'เหตุผล', H6C.b), 'ทุกบรรทัดต้องมีเหตุผลกำกับ'],
      [pcsdT(120, 135, '∠ACB = 90°', H6C.ink) + pcsdT(320, 135, 'มุมในครึ่งวงกลม', H6C.b), 'เหตุผลมาจาก: โจทย์กำหนด สมบัติของวงกลม หรือสมบัติที่เรียนมาแล้ว'],
      [pcsdT(120, 180, '∠ACB = ∠ADB', H6C.ink) + pcsdT(320, 180, 'ส่วนโค้งเดียวกัน', H6C.b), 'อย่าใช้ “ดูจากรูป” เป็นเหตุผล'], [pcsdT(220, 236, 'บรรทัดสุดท้าย = สิ่งที่ต้องพิสูจน์', '#C2185B'), 'จบที่ข้อสรุปที่ต้องการ']], 'ข้อความ + เหตุผล ทีละบรรทัด', { W: 440, H: 260 }),
    h6dOld('เติมเหตุผลเรื่องมุม', el => el.append(crcdProof(['semi', 'bow', 'iso']))),
    pgdTry(L, 'ให้เหตุผลเรื่องมุม', 6)],

  3811: L => { const c = crcdChd(6, 270), K = crcdK({ pts: { A: c.A, B: c.B, M: c.M } });
    return [
      crcdB('เส้นตั้งฉากจากจุดศูนย์กลางถึงคอร์ด', [[K({ hide: ['M'], segs: [['A', 'B', CRC.ch, 4]] }, 1), 'คอร์ด AB'], [K({ only: ['M'], segs: [['O', 'M', CRC.ink, 2.8, '6 5']], rights: [['O', 'M', 'B']] }), 'ลาก OM ตั้งฉากกับ AB ที่ M'],
        [K({ segs: [['O', 'A', CRC.r, 3], ['O', 'B', CRC.r, 3]], ticks: [['O', 'A', 1, CRC.r], ['O', 'B', 1, CRC.r]] }) + crcdR(60, 'OA = OB', CRC.r), 'ลากรัศมี OA OB ยาวเท่ากัน'],
        [crcdR(110, 'OM ร่วม', CRC.ink) + crcdR(136, '△OAM ≅ △OBM', CRC.ink) + crcdR(162, '(ฉ.ด.ด.)', CRC.ink), 'มุมฉาก ด้านตรงข้ามมุมฉาก (รัศมี) และ OM ร่วม จึงเท่ากันทุกประการ'],
        [K({ ticks: [['A', 'M', 2, CRC.ch], ['M', 'B', 2, CRC.ch]] }) + crcdR(214, 'AM = MB', CRC.ch), 'ได้ <b>AM = MB</b> เส้นตั้งฉากจึงแบ่งครึ่งคอร์ด']], 'เส้นจากจุดศูนย์กลางที่ตั้งฉากกับคอร์ดแบ่งครึ่งคอร์ด'),
      h6dOld('ลากจุด M เลื่อนคอร์ด', el => el.append(crcdBisLab())),
      crcdS('หาระยะจากจุดศูนย์กลางถึงคอร์ด', { pts: { A: c.A, B: c.B, M: c.M } }, { segs: [['A', 'B', CRC.ch, 3.4]], texts: [['A-B', '24', CRC.ch, -56, 26]] }, 'วงกลมรัศมี 13 ซม. คอร์ด AB ยาว 24 ซม. คอร์ดอยู่ห่างจาก O กี่เซนติเมตร',
        [{ w: 'ลาก OM ⟂ AB แล้ว AM = 12', n: 'แบ่งครึ่งคอร์ด', ink: { segs: [['O', 'M', CRC.ink, 2.6, '6 5']], rights: [['O', 'M', 'B']], texts: [['A-M', '12', CRC.ch, 0, -12]] } },
          { w: 'OA = 13 (รัศมี)', n: '', ink: { segs: [['O', 'A', CRC.r, 3]], texts: [['O-A', '13', CRC.r, 22, -6]] } }, { w: 'OM = √(13² − 12²) = √25 = 5 ซม.', n: 'พีทาโกรัส', ans: 1 }], 'สามเหลี่ยม OAM: รัศมี² = OM² + AM²', 'ห้าเซนติเมตร'),
      crcdS('หาความยาวคอร์ด', { pts: { A: c.A, B: c.B, M: c.M } }, { segs: [['A', 'B', CRC.ch, 3.4], ['O', 'M', CRC.ink, 2.6, '6 5']], rights: [['O', 'M', 'B']], texts: [['O-M', '6', CRC.ink, 14, 0]] }, 'วงกลมรัศมี 10 ซม. คอร์ด AB อยู่ห่างจาก O 6 ซม. AB ยาวเท่าใด',
        [{ w: 'OA = 10', n: 'รัศมี', ink: { segs: [['O', 'A', CRC.r, 3]], texts: [['O-A', '10', CRC.r, 22, -6]] } }, { w: 'AM = √(10² − 6²) = 8', n: 'พีทาโกรัส', ink: { texts: [['A-M', '8', CRC.ch, 0, 26]] } }, { w: 'AB = 2 × 8 = 16 ซม.', n: 'OM แบ่งครึ่ง AB', ans: 1 }], 'หาครึ่งคอร์ดก่อน แล้วคูณ 2', 'สิบหกเซนติเมตร'),
      pgdTry(L, 'เส้นตั้งฉากแบ่งครึ่งคอร์ด', 4)]; },

  3812: L => { const a = crcdChd(5, 270), b = crcdChd(5, 110), K = crcdK({ pts: { A: a.A, B: a.B, C: b.A, D: b.B, M: a.M, N: b.M } });
    return [
      crcdB('คอร์ดที่ยาวเท่ากัน', [[K({ hide: ['M', 'N'], segs: [['A', 'B', CRC.ch, 4], ['C', 'D', '#2F7BC0', 4]], ticks: [['A', 'B', 1, CRC.ch], ['C', 'D', 1, '#2F7BC0']] }, 1), 'คอร์ด AB = CD'],
        [K({ only: ['M', 'N'], segs: [['O', 'M', CRC.ch, 2.6, '6 5'], ['O', 'N', '#2F7BC0', 2.6, '6 5']], rights: [['O', 'M', 'B'], ['O', 'N', 'D']] }), 'ลาก OM ⟂ AB และ ON ⟂ CD'],
        [K({ segs: [['O', 'A', CRC.r, 3], ['O', 'C', CRC.r, 3]] }) + crcdR(60, 'OA = OC', CRC.r) + crcdR(86, 'AM = CN', CRC.ch), 'OA = OC (รัศมี) และ AM = CN (ครึ่งหนึ่งของคอร์ดที่ยาวเท่ากัน)'],
        [crcdR(140, '△OAM ≅ △OCN', CRC.ink) + crcdR(166, 'OM = ON', CRC.ink), 'สามเหลี่ยมมุมฉากเท่ากันทุกประการ จึงได้ <b>OM = ON</b>'],
        [crcdR(220, 'กลับกันก็จริง', H6C.p), 'บทกลับ: ถ้า OM = ON แล้ว AB = CD']], 'คอร์ดยาวเท่ากัน ⇔ อยู่ห่างจากจุดศูนย์กลางเท่ากัน'),
      h6dOld('ลากคอร์ดสองเส้น', el => el.append(crcdTwoLab('eq'))),
      crcdS('ใช้คอร์ดที่ยาวเท่ากัน', { pts: { A: a.A, B: a.B, C: b.A, D: b.B, M: a.M, N: b.M } }, { segs: [['A', 'B', CRC.ch, 3.4], ['C', 'D', '#2F7BC0', 3.4], ['O', 'M', CRC.ch, 2.4, '6 5'], ['O', 'N', '#2F7BC0', 2.4, '6 5']], rights: [['O', 'M', 'B'], ['O', 'N', 'D']], ticks: [['O', 'M'], ['O', 'N']] }, 'วงกลมรัศมี 17 ซม. OM = ON = 8 ซม. CD ยาวเท่าใด',
        [{ w: 'OM = ON จึงได้ AB = CD', n: 'ห่างเท่ากัน ยาวเท่ากัน' }, { w: 'CN = √(17² − 8²) = 15', n: 'พีทาโกรัส', ink: { segs: [['O', 'C', CRC.r, 3]], texts: [['O-C', '17', CRC.r, 10, 0]] } }, { w: 'CD = 2 × 15 = 30 ซม.', n: '', ans: 1 }], 'หาครึ่งคอร์ดจากรัศมีและระยะห่าง', 'สามสิบเซนติเมตร'),
      pgdTry(L, 'คอร์ดที่ยาวเท่ากัน', 4)]; },

  3813: L => { const a = crcdChd(3, 270), b = crcdChd(7, 90), K = crcdK({ pts: { A: a.A, B: a.B, C: b.A, D: b.B, M: a.M, N: b.M } });
    return [
      crcdB('ใกล้จุดศูนย์กลางกว่า ยาวกว่า', [[K({ hide: ['M', 'N'], segs: [['A', 'B', CRC.ch, 4], ['C', 'D', '#2F7BC0', 4]] }, 1), 'คอร์ด AB และ CD'],
        [K({ only: ['M', 'N'], segs: [['O', 'M', CRC.ch, 2.6, '6 5'], ['O', 'N', '#2F7BC0', 2.6, '6 5']], rights: [['O', 'M', 'B'], ['O', 'N', 'D']] }) + crcdR(60, 'OM < ON', CRC.ink), 'AB อยู่ใกล้จุดศูนย์กลางมากกว่า (OM < ON)'],
        [K({ segs: [['O', 'B', CRC.r, 3], ['O', 'D', CRC.r, 3]] }) + crcdR(110, 'ครึ่งคอร์ด²', CRC.ink) + crcdR(136, '= r² − d²', CRC.ink), 'ครึ่งคอร์ด² = r² − d² รัศมีเท่ากันทุกเส้น'],
        [crcdR(190, 'd น้อย → ยาว', CRC.ch), 'd ยิ่งน้อย ครึ่งคอร์ดยิ่งยาว จึงได้ <b>AB ยาวกว่า CD</b>'], [crcdR(240, 'd = 0 ยาวที่สุด', CRC.d), 'คอร์ดที่ผ่าน O (d = 0) ยาวที่สุด คือเส้นผ่านศูนย์กลาง']], 'คอร์ดที่อยู่ใกล้จุดศูนย์กลางมากกว่าจะยาวกว่า'),
      h6dOld('เทียบคอร์ดสองเส้น', el => el.append(crcdTwoLab('near'))),
      crcdS('เรียงความยาวคอร์ด', { pts: { A: a.A, B: a.B, C: b.A, D: b.B, M: a.M, N: b.M } }, { segs: [['A', 'B', CRC.ch, 3.4], ['C', 'D', '#2F7BC0', 3.4]] }, 'วงกลมรัศมี 25 ซม. คอร์ด AB ห่างจาก O 7 ซม. คอร์ด CD ห่าง 20 ซม. คอร์ดไหนยาวกว่า และยาวต่างกันเท่าใด',
        [{ w: 'AB ใกล้กว่า จึงยาวกว่า', n: '7 < 20', ink: { segs: [['O', 'M', CRC.ch, 2.4, '6 5'], ['O', 'N', '#2F7BC0', 2.4, '6 5']] } }, { w: 'AB = 2√(25² − 7²) = 2 × 24 = 48', n: '' }, { w: 'CD = 2√(25² − 20²) = 2 × 15 = 30', n: '' }, { w: 'ยาวต่างกัน 48 − 30 = 18 ซม.', n: '', ans: 1 }], 'ตรวจด้วยการคำนวณ: ใกล้กว่ายาวกว่าจริง', 'AB ยาวกว่า ต่างกันสิบแปดเซนติเมตร'),
      pgdTry(L, 'ใกล้กว่ายาวกว่า', 4)]; },

  3814: L => { const c = crcdChd(5, 270);
    return [
      crcdB('สามเหลี่ยมมุมฉากในวงกลม', [[crcdK({ pts: { A: c.A, B: c.B, M: c.M } })({ hide: ['M'], segs: [['A', 'B', CRC.ch, 4]] }, 1), 'คอร์ด AB'],
        [crcdK({ pts: { A: c.A, B: c.B, M: c.M } })({ only: ['M'], segs: [['O', 'M', CRC.ink, 2.6, '6 5'], ['O', 'A', CRC.r, 3.4]], rights: [['O', 'M', 'A']], texts: [['O-A', 'r', CRC.r, -16, -10], ['O-M', 'd', CRC.ink, 12, 0], ['A-M', 'c/2', CRC.ch, 0, 26]] }), 'สามเหลี่ยม OAM มีมุมฉากที่ M'],
        [crcdR(70, 'r² = d² + (c/2)²', H6C.p), 'รัศมี r ระยะ d ครึ่งคอร์ด c/2 สัมพันธ์กันด้วยพีทาโกรัส'],
        [crcdR(130, 'รู้ 2 อย่าง', CRC.ink) + crcdR(156, 'หาอย่างที่ 3 ได้', CRC.ink), 'รู้สองค่า หาค่าที่สามได้เสมอ'], [crcdR(210, 'อย่าลืม × 2', CRC.red), 'ถ้าโจทย์ถามความยาวคอร์ด อย่าลืมคูณ 2']], 'รัศมี ระยะห่าง ครึ่งคอร์ด เป็นสามเหลี่ยมมุมฉาก'),
      f6dEq('สะพานโค้ง', [{ e: 'ช่วงกว้าง 24 ม. สูง 6 ม. หารัศมี r' }, { e: 'r² = (r − 6)² + 12²', w: 'ระยะจากจุดศูนย์กลางถึงคอร์ด = r − 6', n: 'ครึ่งช่วง = 12' }, { e: 'r² = r² − 12r + 36 + 144', w: 'กระจาย (r − 6)²', n: '' }, { e: '12r = 180', w: 'ตัด r² ออก', n: '' }, { e: 'r = *15 ม.', w: '', n: '', ans: 1 }],
        { q: 'สะพานโค้งเป็นส่วนโค้งของวงกลม ช่วงกว้าง 24 ม. จุดสูงสุดสูงจากคอร์ด 6 ม. วงกลมมีรัศมีเท่าใด', fin: 'ใช้ r − ความสูง เป็นระยะจากจุดศูนย์กลาง', say: 'รัศมีสิบห้าเมตร' }),
      crcdS('ความลึกของน้ำในท่อ', { pts: { A: 238, B: 302, M: { x: 0, y: -.79 }, Q: 270 } }, { hide: ['M', 'Q'], segs: [['A', 'B', '#2F7BC0', 4]], fills: [] }, 'ท่อรัศมีภายใน 13 ซม. ผิวน้ำกว้าง 24 ซม. (น้ำไม่ถึงครึ่งท่อ) น้ำลึกกี่เซนติเมตร',
        [{ w: 'ผิวน้ำเป็นคอร์ด ครึ่งหนึ่ง = 12', n: '', ink: { only: ['M'], segs: [['O', 'M', CRC.ink, 2.6, '6 5'], ['O', 'A', CRC.r, 3]], rights: [['O', 'M', 'B']] } }, { w: 'OM = √(13² − 12²) = 5', n: 'พีทาโกรัส' },
          { w: 'ความลึก = 13 − 5 = 8 ซม.', n: 'รัศมีลบระยะ OM', ink: { only: ['Q'], segs: [['M', 'Q', CRC.d, 4]] }, ans: 1 }], 'ความลึก = รัศมี − ระยะจากจุดศูนย์กลางถึงผิวน้ำ', 'แปดเซนติเมตร'),
      crcdS('คอร์ดขนานสองเส้น', { pts: { A: 247, B: 293, C: 157, D: 23, M: { x: 0, y: -.92 }, N: { x: 0, y: .39 } } }, { hide: ['M', 'N'], segs: [['A', 'B', CRC.ch, 3.4], ['C', 'D', '#2F7BC0', 3.4]] }, 'วงกลมรัศมี 13 ซม. มีคอร์ดขนานยาว 10 ซม. และ 24 ซม. อยู่คนละด้านของจุดศูนย์กลาง คอร์ดทั้งสองห่างกันเท่าใด',
        [{ w: 'คอร์ด 10: ห่าง √(13² − 5²) = 12', n: '', ink: { only: ['M'], segs: [['O', 'M', CRC.ch, 2.6, '6 5']] } }, { w: 'คอร์ด 24: ห่าง √(13² − 12²) = 5', n: '', ink: { only: ['N'], segs: [['O', 'N', '#2F7BC0', 2.6, '6 5']] } }, { w: 'คนละด้าน: 12 + 5 = 17 ซม.', n: 'ถ้าด้านเดียวกันให้ลบ', ans: 1 }], 'ด้านเดียวกันลบ คนละด้านบวก', 'สิบเจ็ดเซนติเมตร'),
      pgdTry(L, 'คำนวณเกี่ยวกับคอร์ด', 7)]; },

  3815: L => [
    h6dB('พิสูจน์เรื่องคอร์ดด้วยรูปที่เท่ากันทุกประการ', [[pcsdT(220, 40, 'หาสามเหลี่ยมสองรูปที่มีจุด O', H6C.p), 'บทพิสูจน์เรื่องคอร์ดส่วนใหญ่ ใช้สามเหลี่ยม OAM กับ OBM'], [pcsdT(220, 90, 'OA = OB (รัศมี)', CRC.r), 'รัศมีให้ด้านที่ยาวเท่ากันเสมอ'],
      [pcsdT(220, 135, 'OM ร่วม  ·  มุมฉากที่ M', H6C.ink), 'ด้านร่วมและมุมฉาก'], [pcsdT(220, 180, 'ฉ.ด.ด. หรือ ด.ด.ด.', H6C.b), 'เลือกเงื่อนไขความเท่ากันทุกประการให้ถูก'], [pcsdT(220, 230, 'แล้วสรุปส่วนที่สมนัยกัน', '#C2185B'), 'จบด้วยด้านหรือมุมที่สมนัยกัน']], 'รัศมี + ด้านร่วม + มุมฉาก', { W: 440, H: 260 }),
    h6dOld('เติมเหตุผลเรื่องคอร์ด', el => el.append(crcdProof(['bis', 'mid', 'eq']))),
    pgdTry(L, 'ให้เหตุผลเรื่องคอร์ด', 6)],

  3816: L => { const K = crcdK({ pts: { S1: { x: -1.5, y: .45 }, S2: { x: 1.5, y: .45 }, X: { x: -.893, y: .45 }, Y: { x: .893, y: .45 }, T1: { x: -1.5, y: -1 }, T2: { x: 1.5, y: -1 }, P: 270, N1: { x: -1.5, y: 1.35 }, N2: { x: 1.5, y: 1.35 } } }), HD = ['S1', 'S2', 'X', 'Y', 'T1', 'T2', 'P', 'N1', 'N2'];
    return [
      crcdB('เส้นตรงกับวงกลม', [[K({ hide: HD }, 1), 'วงกลมจุดศูนย์กลาง O'], [K({ only: ['X', 'Y'], lines: [['S1', 'S2', CRC.ch, 0, 3.4]] }) + crcdR(70, 'ตัด 2 จุด', CRC.ch), 'เส้นตรงที่ตัดวงกลม 2 จุด เรียกว่า<b>เส้นตัดวงกลม</b>'],
        [K({ only: ['P'], lines: [['T1', 'T2', CRC.arc, 0, 3.4]], lab: { P: 'P' } }) + crcdR(130, 'แตะ 1 จุด', CRC.arc), 'เส้นตรงที่แตะวงกลม<b>จุดเดียว</b> เรียกว่า<b>เส้นสัมผัสวงกลม</b> P เป็น<b>จุดสัมผัส</b>'],
        [K({ lines: [['N1', 'N2', CRC.fade, 0, 3]] }) + crcdR(190, 'ไม่มีจุดร่วม', CRC.fade), 'เส้นตรงที่อยู่ไกลกว่านั้นไม่ตัดวงกลม'],
        [crcdR(240, 'เทียบ d กับ r', H6C.p), 'ระยะจาก O ถึงเส้นตรง (d) น้อยกว่า r: ตัด เท่ากับ r: สัมผัส มากกว่า r: ไม่ตัด']], 'เส้นสัมผัสอยู่ห่างจากจุดศูนย์กลางเท่ากับรัศมี'),
      h6dOld('ลากเส้นตรงเข้าหาวงกลม', el => el.append(crcdLineLab())),
      crcdS('เส้นตรงตัดวงกลมกี่จุด', { pts: { H: { x: 0, y: -.67 }, S1: { x: -1.4, y: -.67 }, S2: { x: 1.4, y: -.67 } } }, { hide: ['H', 'S1', 'S2'], lines: [['S1', 'S2', CRC.ch, 0, 3.2]] }, 'วงกลมรัศมี 6 ซม. เส้นตรงอยู่ห่างจากจุดศูนย์กลาง 4 ซม. เส้นตรงกับวงกลมมีจุดร่วมกันกี่จุด',
        [{ w: 'ระยะ d = 4', n: '', ink: { segs: [['O', 'H', CRC.ink, 2.6, '6 5']], rights: [['O', 'H', 'S2']] } }, { w: '4 < 6 (รัศมี)', n: 'ใกล้กว่ารัศมี' }, { w: 'ตัดวงกลม 2 จุด', n: 'เป็นเส้นตัดวงกลม', ans: 1 }], 'เทียบระยะกับรัศมี', 'สองจุด'),
      pgdTry(L, 'เส้นสัมผัสวงกลม', 3)]; },

  3817: L => { const K = crcdK({ pts: { P: 90, T: { x: 1.25, y: 1 }, S: { x: -1.25, y: 1 }, Q: { x: .7, y: 1 } } });
    return [
      crcdB('รัศมีตั้งฉากกับเส้นสัมผัส', [[K({ hide: ['T', 'S', 'Q'], lines: [['S', 'T', CRC.t, 0, 3.4]] }, 1), 'เส้นตรงสัมผัสวงกลมที่จุด P'],
        [K({ segs: [['O', 'P', CRC.r, 4]] }) + crcdR(60, 'OP = r', CRC.r), 'ลากรัศมี OP ไปที่จุดสัมผัส'],
        [K({ only: ['Q'], segs: [['O', 'Q', CRC.fade, 2.4, '6 5']] }) + crcdR(110, 'OQ > r', CRC.fade), 'จุดอื่นบนเส้นสัมผัส เช่น Q อยู่นอกวงกลม จึงไกลกว่ารัศมี'],
        [crcdR(160, 'OP สั้นที่สุด', CRC.r), 'OP จึงเป็นระยะที่สั้นที่สุดจาก O ถึงเส้นตรง'],
        [K({ rights: [['O', 'P', 'T', CRC.ink]] }) + crcdR(214, 'OP ⟂ เส้นสัมผัส', CRC.ink), 'ระยะที่สั้นที่สุดคือเส้นตั้งฉาก จึงได้ <b>รัศมีตั้งฉากกับเส้นสัมผัส</b>']], 'รัศมีที่ลากไปยังจุดสัมผัสตั้งฉากกับเส้นสัมผัส'),
      h6dOld('ลากจุดสัมผัสและจุด T', el => el.append(crcdTanLab())),
      crcdS('ระยะจากจุดถึงจุดศูนย์กลาง', { pts: { P: 90, T: { x: 2.4 * .8, y: 1 }, S: { x: -.5, y: 1 } } }, { hide: ['S'], lines: [['S', 'T', CRC.t, 0, 3]] }, 'TP สัมผัสวงกลมที่ P รัศมี 8 ซม. PT = 15 ซม. OT ยาวเท่าใด',
        [{ w: '∠OPT = 90°', n: 'รัศมี ⟂ เส้นสัมผัส', ink: { segs: [['O', 'P', CRC.r, 3.4]], rights: [['O', 'P', 'T', CRC.ink]], texts: [['O-P', '8', CRC.r, -10, 0], ['P-T', '15', CRC.t, 0, -10]] } }, { w: 'OT² = 8² + 15² = 289', n: 'พีทาโกรัส', ink: { segs: [['O', 'T', CRC.ink, 2.6, '6 5']] } }, { w: 'OT = 17 ซม.', n: '', ans: 1 }], 'มีมุมฉากที่จุดสัมผัส ใช้พีทาโกรัสได้', 'สิบเจ็ดเซนติเมตร'),
      crcdS('หามุมจากมุมฉากที่จุดสัมผัส', { pts: { P: 90, T: { x: 1.73, y: 1 }, S: { x: -.6, y: 1 } } }, { hide: ['S'], lines: [['S', 'T', CRC.t, 0, 3]], segs: [['O', 'P', CRC.r, 3.4], ['O', 'T', CRC.ink, 2.6]], angs: [['P', 'O', 'T', '60°', CRC.ch, 26]] }, 'TP สัมผัสวงกลมที่ P ∠POT = 60° ∠PTO เท่ากับกี่องศา',
        [{ w: '∠OPT = 90°', n: 'รัศมี ⟂ เส้นสัมผัส', ink: { rights: [['O', 'P', 'T', CRC.ink]] } }, { w: '∠PTO = 180° − 90° − 60° = 30°', n: '', ink: { angs: [['O', 'T', 'P', '?', CRC.ang, 30]] }, ans: 1 }], 'มุมฉากที่จุดสัมผัสช่วยหามุมอื่น', 'สามสิบองศา'),
      pgdTry(L, 'รัศมีตั้งฉากกับเส้นสัมผัส', 4)]; },

  3818: L => { const [a1, a2] = crcTanPts(2, 0), K = crcdK({ pts: { P: [2, 0], A: a1, B: a2 } });
    return [
      crcdB('เส้นสัมผัสจากจุดภายนอก', [[K({ hide: ['A', 'B'] }, 1), 'จุด P อยู่นอกวงกลม'], [K({ only: ['A', 'B'], segs: [['P', 'A', CRC.t, 3.6], ['P', 'B', CRC.t, 3.6]] }), 'จาก P ลากเส้นสัมผัสได้ 2 เส้น คือ PA และ PB'],
        [K({ segs: [['O', 'A', CRC.r, 3], ['O', 'B', CRC.r, 3]], rights: [['O', 'A', 'P'], ['O', 'B', 'P']] }), 'รัศมี OA OB ตั้งฉากกับเส้นสัมผัส'],
        [K({ segs: [['O', 'P', CRC.ink, 2.4, '6 5']] }) + crcdR(36, 'OA = OB', CRC.r) + crcdR(62, 'OP ร่วม', CRC.ink), 'สามเหลี่ยม OAP กับ OBP: มุมฉาก OA = OB และ OP ร่วม'],
        [K({ ticks: [['P', 'A', 2, CRC.t], ['P', 'B', 2, CRC.t]] }) + crcdR(112, '△OAP ≅ △OBP', CRC.ink) + crcdR(138, 'PA = PB', CRC.t), 'เท่ากันทุกประการ (ฉ.ด.ด.) จึงได้ <b>PA = PB</b>'],
        [K({ angs: [['A', 'P', 'O', '', CRC.ang, 30], ['O', 'P', 'B', '', CRC.ang, 36]] }) + crcdR(180, 'OP แบ่งครึ่ง', '#9A5B00') + crcdR(204, '∠APB', '#9A5B00'), 'และ ∠APO = ∠BPO'], [crcdR(240, '∠APB + ∠AOB', CRC.ch) + crcdR(264, '= 180°', CRC.ch), 'มุมใน OAPB รวม 360° มีมุมฉาก 2 มุม']], 'เส้นสัมผัสจากจุดภายนอกเดียวกันยาวเท่ากัน'),
      h6dOld('ลากจุดภายนอก P', el => el.append(crcdExtLab())),
      crcdS('หามุมที่จุดศูนย์กลาง', { pts: { P: [1 / Math.sin(crcD(32)), 0], A: crcTanPts(1 / Math.sin(crcD(32)), 0)[0], B: crcTanPts(1 / Math.sin(crcD(32)), 0)[1] } }, { segs: [['P', 'A', CRC.t, 3], ['P', 'B', CRC.t, 3]], angs: [['A', 'P', 'B', '64°', CRC.ang, 30]] }, 'PA PB สัมผัสวงกลมที่ A B ∠APB = 64° ∠AOB เท่ากับกี่องศา',
        [{ w: '∠OAP = ∠OBP = 90°', n: 'รัศมี ⟂ เส้นสัมผัส', ink: { segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r]], rights: [['O', 'A', 'P'], ['O', 'B', 'P']] } }, { w: '∠AOB = 360° − 90° − 90° − 64°', n: 'มุมในสี่เหลี่ยมรวม 360°', ink: { angs: [['B', 'O', 'A', '?', CRC.ch, 22]] } }, { w: '= 116°', n: '', ans: 1 }], '∠APB + ∠AOB = 180°', 'หนึ่งร้อยสิบหกองศา'),
      crcdS('หาความยาวเส้นสัมผัส', { pts: { P: [17 / 8, 0], A: crcTanPts(17 / 8, 0)[0], B: crcTanPts(17 / 8, 0)[1] } }, { segs: [['P', 'A', CRC.t, 3], ['P', 'B', CRC.t, 3], ['O', 'P', CRC.ink, 2.4, '6 5']], texts: [['O-P', '17', CRC.ink, 0, 22]] }, 'วงกลมรัศมี 8 ซม. จุด P ห่างจาก O 17 ซม. PA และ PB ยาวเท่าใด',
        [{ w: 'OA ⟂ PA', n: 'มุมฉากที่ A', ink: { segs: [['O', 'A', CRC.r, 3]], rights: [['O', 'A', 'P']], texts: [['O-A', '8', CRC.r, -10, 0]] } }, { w: 'PA = √(17² − 8²) = 15', n: 'พีทาโกรัส' }, { w: 'PB = PA = 15 ซม.', n: 'เส้นสัมผัสจากจุดภายนอกยาวเท่ากัน', ans: 1 }], 'หาเส้นหนึ่งได้ อีกเส้นยาวเท่ากัน', 'สิบห้าเซนติเมตร'),
      pgdTry(L, 'เส้นสัมผัสจากจุดภายนอก', 4)]; },

  3819: L => { const t = [80, 210, 330], A = crcdVx(t[0], t[1]), B = crcdVx(t[1], t[2]), C = crcdVx(t[2], t[0] + 360), K = crcdK({ pts: { A, B, C, D: t[0], E: t[1], F: t[2] } });
    return [
      crcdB('วงกลมแนบในสามเหลี่ยม', [[K({ segs: [['A', 'B', CRC.ink, 3], ['B', 'C', CRC.ink, 3], ['C', 'A', CRC.ink, 3]] }, 1), 'ด้านทั้งสามของสามเหลี่ยมสัมผัสวงกลมที่ D E F'],
        [K({ segs: [['A', 'D', CRC.ang, 5], ['A', 'E', CRC.ang, 5]] }) + crcdR(60, 'AD = AE = x', '#9A5B00'), 'จาก A: เส้นสัมผัส AD = AE (จากจุดภายนอกเดียวกัน)'],
        [K({ segs: [['B', 'E', '#2F7BC0', 5], ['B', 'F', '#2F7BC0', 5]] }) + crcdR(110, 'BE = BF = y', '#2F7BC0'), 'จาก B: BE = BF'],
        [K({ segs: [['C', 'F', CRC.ch, 5], ['C', 'D', CRC.ch, 5]] }) + crcdR(160, 'CF = CD = z', CRC.ch), 'จาก C: CF = CD'],
        [crcdR(214, 'ความยาวรอบรูป', CRC.ink) + crcdR(240, '= 2(x + y + z)', CRC.ink), 'แต่ละด้านเป็นผลบวกของสองส่วน เช่น AB = x + y']], 'แบ่งด้านเป็นเส้นสัมผัสที่ยาวเท่ากัน'),
      (() => { const K2 = crcdK({ pts: { A: 270, B: 30, C: 150, T: { x: 1.4, y: -1 }, S: { x: -1.4, y: -1 } } }); return crcdB('มุมระหว่างเส้นสัมผัสกับคอร์ด', [[K2({ hide: ['T', 'S', 'B', 'C'], lines: [['S', 'T', CRC.t, 0, 3.4]] }, 1), 'เส้นสัมผัสที่ A'],
        [K2({ only: ['B'], segs: [['A', 'B', CRC.ink, 3.4]], angs: [['T', 'A', 'B', 'x', CRC.t, 30]] }) + crcdR(60, '∠TAB = x', CRC.t), 'ลากคอร์ด AB เกิดมุมระหว่างเส้นสัมผัสกับคอร์ด'],
        [K2({ only: ['C'], segs: [['C', 'A', CRC.ink, 2.6], ['C', 'B', CRC.ink, 2.6]], angs: [['A', 'C', 'B', 'x', CRC.ang, 28]] }) + crcdR(120, '∠ACB = x', '#9A5B00'), 'มุมในส่วนโค้งที่อยู่<b>ตรงข้าม</b> (C อยู่อีกฝั่งของ AB) เท่ากับ x'],
        [K2({ arcs: [['A', 'B', CRC.arc, 8]] }) + crcdR(180, 'รองรับส่วนโค้ง AB', CRC.arc), 'ทั้งสองมุมเท่ากับครึ่งหนึ่งของส่วนโค้ง AB']], 'มุมระหว่างเส้นสัมผัสกับคอร์ด = มุมในส่วนโค้งตรงข้าม'); })(),
      h6dOld('มุมระหว่างเส้นสัมผัสกับคอร์ด', el => el.append(crcdTchLab())),
      f6dEq('หาเส้นสัมผัสในสามเหลี่ยม', [{ e: 'AB = 11, AC = 13, BC = 14' }, { e: 'x + y = 11, x + z = 13, y + z = 14', w: 'แต่ละด้าน = ผลบวกของเส้นสัมผัสสองส่วน', n: '' }, { e: '2(x + y + z) = 38 → x + y + z = 19', w: 'บวกทั้งสามสมการ', n: '' }, { e: 'x = 19 − 14 = *5', w: 'x = 19 − (y + z)', n: '', ans: 1 }],
        { q: 'วงกลมแนบในสามเหลี่ยม ABC AB = 11 ซม. AC = 13 ซม. BC = 14 ซม. เส้นสัมผัสจาก A ยาวเท่าใด', fin: 'x = ครึ่งความยาวรอบรูป − ด้านตรงข้าม A', say: 'ห้าเซนติเมตร' }),
      crcdS('ใช้มุมระหว่างเส้นสัมผัสกับคอร์ด', { pts: { A: 270, B: 26, C: 148, T: { x: 1.4, y: -1 }, S: { x: -1, y: -1 } } }, { hide: ['S'], lines: [['S', 'T', CRC.t, 0, 3]], segs: [['A', 'B'], ['C', 'A'], ['C', 'B']], angs: [['T', 'A', 'B', '58°', CRC.t, 30]] }, 'TA สัมผัสวงกลมที่ A ∠TAB = 58° ∠ACB และ ∠AOB เท่ากับเท่าใด',
        [{ w: '∠ACB = ∠TAB = 58°', n: 'มุมในส่วนโค้งตรงข้าม', ink: { angs: [['A', 'C', 'B', '58°', CRC.ang, 28]] } }, { w: '∠AOB = 2 × 58° = 116°', n: 'มุมที่จุดศูนย์กลาง', ink: { segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r]], angs: [['B', 'O', 'A', '', CRC.ch, 20, 0]] }, ans: 1 }], 'ต่อยอดได้ด้วยสมบัติ 2 เท่า', 'มุม ACB ห้าสิบแปดองศา มุม AOB หนึ่งร้อยสิบหกองศา'),
      pgdTry(L, 'คำนวณเส้นสัมผัส', 6)]; },

  3820: L => [
    h6dB('สมบัติของวงกลมทั้งบท', [[pcsdT(220, 34, 'มุม', H6C.p, 'r4d-big'), 'สมบัติเรื่องมุม'], [pcsdT(220, 70, '2 เท่า · ส่วนโค้งเดียวกัน · ครึ่งวงกลม 90° · สี่เหลี่ยมแนบใน 180°', H6C.ink, 'r4d-sm'), 'ดูว่ามุมรองรับด้วยส่วนโค้งใด'],
      [pcsdT(220, 112, 'คอร์ด', CRC.ch, 'r4d-big'), 'สมบัติเรื่องคอร์ด'], [pcsdT(220, 148, 'ตั้งฉากแบ่งครึ่ง · ยาวเท่ากันห่างเท่ากัน · ใกล้กว่ายาวกว่า', H6C.ink, 'r4d-sm'), 'ลากเส้นตั้งฉากจาก O แล้วใช้พีทาโกรัส'],
      [pcsdT(220, 190, 'เส้นสัมผัส', CRC.arc, 'r4d-big'), 'สมบัติเรื่องเส้นสัมผัส'], [pcsdT(220, 226, 'ตั้งฉากกับรัศมี · จากจุดภายนอกยาวเท่ากัน · มุมกับคอร์ด', H6C.ink, 'r4d-sm'), 'มองหามุมฉากที่จุดสัมผัสเสมอ']], 'เลือกสมบัติให้ตรงกับรูป', { W: 440, H: 250 }),
    h6dOld('เติมเหตุผลเรื่องเส้นสัมผัส', el => el.append(crcdProof(['tan2', 'tanIso', 'tch']))),
    crcdS('สระน้ำวงกลม', { pts: { P: [13 / 5, 20], A: crcTanPts(13 / 5, 20)[0] } }, { segs: [['P', 'A', CRC.t, 3]] }, 'จาก P ที่ห่างจากจุดศูนย์กลางสระวงกลม 26 ม. ขึงเชือกแตะขอบสระพอดี สระมีรัศมี 10 ม. เชือกยาวเท่าใด',
      [{ w: 'เชือกเป็นเส้นสัมผัส ⟂ รัศมี', n: '', ink: { segs: [['O', 'A', CRC.r, 3]], rights: [['O', 'A', 'P']], texts: [['O-A', '10', CRC.r, -10, 0]] } }, { w: 'PA = √(26² − 10²) = √576', n: '', ink: { segs: [['O', 'P', CRC.ink, 2.4, '6 5']], texts: [['O-P', '26', CRC.ink, 0, 22]] } }, { w: '= 24 ม.', n: '', ans: 1 }], 'สถานการณ์จริงก็ใช้สมบัติเดิม', 'ยี่สิบสี่เมตร'),
    crcdS('ผสมสมบัติ: เส้นสัมผัส + ครึ่งวงกลม', { pts: { A: 270, B: 90, C: 20, T: { x: 1.3, y: -1 } } }, { lines: [['A', 'T', CRC.t, 60, 3]], segs: [['A', 'B', CRC.d, 3], ['A', 'C'], ['B', 'C']], angs: [['T', 'A', 'C', '35°', CRC.t, 34]] }, 'TA สัมผัสวงกลมที่ A AB เป็นเส้นผ่านศูนย์กลาง ∠TAC = 35° หา ∠CAB และ ∠ABC',
      [{ w: '∠TAB = 90°', n: 'เส้นสัมผัส ⟂ เส้นผ่านศูนย์กลาง', ink: { rights: [['T', 'A', 'B', CRC.ink]] } }, { w: '∠CAB = 90° − 35° = 55°', n: '', ink: { angs: [['C', 'A', 'B', '', CRC.ang, 26]] } }, { w: '∠ACB = 90° (ครึ่งวงกลม)', n: '', ink: { rights: [['A', 'C', 'B', CRC.ch]] } }, { w: '∠ABC = 90° − 55° = 35°', n: 'เท่ากับ ∠TAC', ans: 1 }], 'ได้ผลเดียวกับมุมระหว่างเส้นสัมผัสกับคอร์ด', 'มุม CAB ห้าสิบห้าองศา มุม ABC สามสิบห้าองศา'),
    pgdTry(L, 'ประยุกต์วงกลม', 8)]
};
LESSONS_M3C8.forEach(L => { const f = CRCD_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
