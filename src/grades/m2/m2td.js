/* =========================================================
   ม.2 บทที่ 4 การแปลงทางเรขาคณิต — หน้าสอน (v336 · ผู้ใช้ขอ) · prefix txd · วางท้าย order.txt
   ลำดับตามที่ผู้ใช้ขอ: เห็นภาพ → ลงมือลาก/หมุน/สะท้อนเอง → สังเกตความสัมพันธ์ของจุด → สรุปเป็นกฎ → ฝึกหาพิกัด → โจทย์ผสม
   ลงมือเองที่ผู้ใช้ขอ: txdSlide (Translation Playground ลากรูป เห็นพิกัดทุกจุดทันที) · txdMirror (ลากเส้นกระจก เห็นระยะจากเส้น) ·
   txdSpin (Rotation Machine ลากจุดหมุน เลือกมุม/ทิศ เห็นเส้นทางการหมุน) · txdPuzzle (Transformation Challenge พารูปไปทับเงาเป้าหมาย)
   ใช้ h6dB r4dShow f6dEq q5dChip g5dTry tgScene tgMission tgDrag และ pgdTry pgdWrap pgdHandle pgdGrab pgdAt rjdPick
   ========================================================= */
const txdT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const txdIn = s => String(s).replace(/^<svg[^>]*>|<\/svg>$/g, '');
const txdAt = (x, y, svg, k = 1) => pgdAt(x, y, txdIn(svg), k);
const txdPl = (r = 5, W = 260, H = 260) => k1Plane({ W, H, xr: [-r, r], yr: [-r, r], xl: 2, yl: 2 }); /* ตัวเลขแกนทุก 2 หน่วย — ไม่เบียดป้ายจุด */
const txdLabs = (pts, k = 1) => pts.map((_, i) => txLab('ABCD'[i], k));
const txdPts = (pts, k = 1) => pts.map((p, i) => `${txLab('ABCD'[i], k)}${txPq(p)}`).join(' ');
const txdBig = w => (w.classList.add('tx-sim'), w); /* ระนาบในหน้าลงมือเองใหญ่ขึ้น */
const txdEq = (a, b) => a.length === b.length && a.every((p, i) => p[0] === b[i][0] && p[1] === b[i][1]);
const txdSvgPt = (fig, e) => { const s = fig.querySelector('svg'), m = s.getScreenCTM().inverse(), q = s.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; const r = q.matrixTransform(m); return [r.x, r.y]; };

/* ---------- ลงมือเอง ①: Translation Playground — ลากจุดสีส้ม (A′) พาสามเหลี่ยมไป เห็นเวกเตอร์และพิกัดทุกจุดทันที ---------- */
function txdSlide(missions, cap) { return txdBig(txdSlide0(missions, cap)); }
function txdSlide0(missions, cap) { const T0 = [[-4, -3], [-1, -3], [-3, 0]], r = 6;
  const P = k1Plane({ W: 400, H: 400, xr: [-r, r], yr: [-r, r], xl: 2, yl: 2 }), img = v => T0.map(TX.tr(...v)), fits = v => txIn(img(v), r);
  return tgScene({ W: 400, H: 400, st: { v: [0, 0] }, cap: cap || 'ลาก<b>จุดสีส้ม</b> (จุด A′) พาสามเหลี่ยมไปที่ใดก็ได้ ดูพิกัดของทุกจุดที่เปลี่ยนไป',
    svg: st => { const I = img(st.v); let s = P.s + txPoly(P, T0, TXC.a, TXC.af, ['A', 'B', 'C'], { op: .35 });
      if (st.v[0] || st.v[1]) s += T0.map((p, i) => txArrow(P, p, I[i], TXC.c)).join('');
      if (st.v[0] || st.v[1]) s += txPoly(P, I, TXC.b, TXC.bf, ['A′', 'B′', 'C′']); return s + pgdHandle(P.X(I[0][0]), P.Y(I[0][1])); },
    drag: (p, st) => { const q = P.snap(...p), v = [q[0] - T0[0][0], q[1] - T0[0][1]]; return fits(v) ? { ...st, ...pgdGrab(st, p, { a: [0, 0] }), v } : null; },
    info: st => { const I = img(st.v); return `เลื่อนด้วย (${txN(st.v[0])}, ${txN(st.v[1])})${st.v[0] || st.v[1] ? ' = ' + TX_DIR(...st.v) : ''}&emsp;${txdPts(I)}`; }, missions }); }

/* ---------- ลงมือเอง ②: Reflection Mirror — ลากเส้นกระจก (ทีละครึ่งหน่วย) เห็นภาพและระยะของแต่ละจุดจากเส้น ---------- */
function txdMirror(...a) { return txdBig(txdMirror0(...a)); }
function txdMirror0(dir = 'v', missions, T0 = [[-5, 1], [-2, 1], [-4, 4]]) { const r = 6, P = k1Plane({ W: 400, H: 400, xr: [-r, r], yr: [-r, r], xl: 2, yl: 2 }), f = k => dir === 'v' ? TX.vx(k) : TX.hy(k);
  const hpos = k => dir === 'v' ? [P.X(k), P.Y(r - .5)] : [P.X(r - .5), P.Y(k)];
  return tgScene({ W: 400, H: 400, st: { k: dir === 'v' ? -.5 : -1 }, cap: `ลาก<b>จุดสีส้ม</b> เลื่อน<b>เส้นกระจก</b> (เส้นสีม่วง ${dir === 'v' ? 'แนวตั้ง' : 'แนวนอน'}) ดูภาพที่ได้ และระยะของแต่ละจุดจากเส้นกระจก`,
    svg: st => { const I = T0.map(f(st.k)); let s = P.s + txLine(P, dir === 'v' ? 'x' : 'y', st.k);
      T0.forEach((p, i) => { const q = I[i], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = Math.abs(dir === 'v' ? p[0] - st.k : p[1] - st.k);
        if (d) { s += `<path d="M${a4n(P.X(p[0]))} ${a4n(P.Y(p[1]))} L${a4n(P.X(q[0]))} ${a4n(P.Y(q[1]))}" stroke="${TXC.c}" stroke-width="1.8" stroke-dasharray="4 4"/>`;
          if (i < 2 && d >= 1) s += txT(P.X((p[0] + m[0]) / 2), P.Y((p[1] + m[1]) / 2) - 6, txN(d), TXC.c, 'tx-lb') + txT(P.X((q[0] + m[0]) / 2), P.Y((q[1] + m[1]) / 2) - 6, txN(d), TXC.c, 'tx-lb'); } });
      s += txPoly(P, T0, TXC.a, TXC.af, ['A', 'B', 'C']) + txPoly(P, I, TXC.b, TXC.bf, ['A′', 'B′', 'C′']); const h0 = hpos(st.k); return s + pgdHandle(h0[0], h0[1]); },
    drag: (p, st) => { const k = Math.max(-r + 1, Math.min(r - 1, Math.round(((dir === 'v' ? (p[0] - P.X(0)) / P.ux : (P.Y(0) - p[1]) / P.uy)) * 2) / 2)); return txIn(T0.map(f(k)), r) ? { ...st, ...pgdGrab(st, p, { k: hpos(st.k) }), k } : null; },
    info: st => `เส้นกระจก ${dir === 'v' ? 'x' : 'y'} = ${txN(st.k)}&emsp;${txdPts(T0.map(f(st.k)))}&emsp;จุดคู่กันห่างจากเส้นเท่ากันเสมอ`, missions }); }

/* ---------- ลงมือเอง ③: Rotation Machine — ลากจุดหมุน เลือกมุมและทิศ ดูเส้นทางการหมุน (หมุนให้ดูทีละนิด) ---------- */
function txdSpin(missions, o = {}) { const T0 = o.T0 || [[1, 1], [4, 1], [1, 3]], r = 6, W = 400, H = 400, P = k1Plane({ W, H, xr: [-r, r], yr: [-r, r], xl: 2, yl: 2 });
  const wrap = txdBig(pgdWrap()), fig = h('div', { class: 'tg-board ia' }), out = fNote2(), _t = wrap.classList.add('tx-tabs'), mis = tgMission(missions, wrap), row = h('div', { class: 'cy-tabs ia' });
  let st = { c: o.c || [0, 0], ang: 0, dir: 1, show: 0 }, raf = 0, drag = false;
  const rot = (p, c, deg) => { const t = deg * Math.PI / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(t) - dy * Math.sin(t), c[1] + dx * Math.sin(t) + dy * Math.cos(t)]; };
  const full = () => T0.map(p => rot(p, st.c, st.dir * st.ang).map(v => Math.round(v * 1e6) / 1e6));
  const draw = () => { const deg = st.dir * st.show, I = T0.map(p => rot(p, st.c, deg)); let s = P.s + txPoly(P, T0, TXC.a, TXC.af, ['A', 'B', 'C'], { op: .35 });
    if (st.show) T0.forEach(p => { const R = Math.hypot(p[0] - st.c[0], p[1] - st.c[1]); if (R < 1e-9) return; const a0 = Math.atan2(p[1] - st.c[1], p[0] - st.c[0]), n = 24; let d = '';
      for (let i = 0; i <= n; i++) { const a = a0 + deg * Math.PI / 180 * i / n; d += (i ? 'L' : 'M') + a4n(P.X(st.c[0] + R * Math.cos(a))) + ' ' + a4n(P.Y(st.c[1] + R * Math.sin(a))); }
      s += `<path d="${d}" fill="none" stroke="${TXC.c}" stroke-width="2" stroke-dasharray="5 4"/>`; });
    s += `<path d="M${T0.map(p => a4n(P.X(st.c[0])) + ' ' + a4n(P.Y(st.c[1])) + ' L' + a4n(P.X(p[0])) + ' ' + a4n(P.Y(p[1]))).join(' M')}" stroke="${TXC.fade}" stroke-width="1.4"/>`;
    if (st.show) s += txPoly(P, I, TXC.b, TXC.bf, st.show === st.ang ? ['A′', 'B′', 'C′'] : null);
    s += pgdHandle(P.X(st.c[0]), P.Y(st.c[1]), H6C.v) + txT(P.X(st.c[0]) - 14, P.Y(st.c[1]) - 14, 'O', TXC.ink, 'tx-lb', 'end');
    fig.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="tg-scene" aria-hidden="true">${s}</svg>`;
    out.innerHTML = `จุดหมุน O${txPq(st.c)}&emsp;${st.ang ? `หมุน ${st.ang === 180 ? '180°' : `${st.ang}° ${st.dir > 0 ? 'ทวน' : 'ตาม'}เข็มนาฬิกา`}&emsp;${txdPts(full())}&emsp;OA = OA′` : 'แตะเลือกมุมและทิศด้านล่าง เพื่อหมุน'}`; };
  const go = () => { cancelAnimationFrame(raf); const t0 = performance.now(), end = st.ang; st.show = 0; const step = now => { const k = Math.min(1, (now - t0) / 700); st.show = end * k; draw(); if (k < 1) raf = requestAnimationFrame(step); else { st.show = end; draw(); mis.check({ ...st, img: full() }); } }; raf = requestAnimationFrame(step); };
  [['90° ทวนเข็ม', 90, 1], ['90° ตามเข็ม', 90, -1], ['180°', 180, 1], ['270° ทวนเข็ม', 270, 1]].forEach(([t, a, d]) => row.append(h('button', { class: 'btn cy-tab', 'data-a': a, 'data-d': d, onclick: e => { e.stopPropagation(); st.ang = a; st.dir = d; row.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === e.currentTarget)); sfx.pop(3); go(); } }, t)));
  tgDrag(fig, p => { const q = P.snap(...p), c = [Math.max(-3, Math.min(3, q[0])), Math.max(-3, Math.min(3, q[1]))]; if (c[0] === st.c[0] && c[1] === st.c[1]) return; st.c = c; st.show = st.ang; draw(); mis.check({ ...st, img: full() }); });
  wrap.append(h('div', { class: 'cap', html: o.cap || 'ลาก<b>จุดสีม่วง O</b> (จุดหมุน) ไปวางที่ใดก็ได้ แล้วแตะเลือกมุมและทิศ ดูเส้นทางที่แต่ละจุดหมุนไป' }), mis.el, row, fig, out); draw(); return wrap; }

/* ---------- ลงมือเอง ④: Transformation Challenge — พาธงไปทับเงาเป้าหมาย ด้วยการลาก (เลื่อน) ปุ่มสะท้อน และปุ่มหมุน ---------- */
const TXD_PUZ = (() => { const S = TX_FLAG.map(p => [p[0] + 1, p[1] + 1]);
  return [{ S, G: S.map(TX.ry()), hint: 'สะท้อนครั้งเดียว' }, { S, G: S.map(TX.h()), hint: 'หมุนครึ่งรอบ หรือสะท้อนสองครั้ง' }, { S, G: S.map(TX.ccw()).map(TX.tr(0, -5)), hint: 'หมุนก่อน แล้วลากเลื่อน' },
    { S, G: S.map(TX.rx()).map(TX.tr(-6, 0)), hint: 'สะท้อนแล้วเลื่อน' }]; })();
function txdPuzzle(list = TXD_PUZ.slice(0, 3)) { const r = 6, W = 400, H = 400, P = k1Plane({ W, H, xr: [-r, r], yr: [-r, r], xl: 2, yl: 2 });
  const wrap = txdBig(pgdWrap()), _t = wrap.classList.add('tx-tabs'), fig = h('div', { class: 'tg-board ia tx-puz' }), out = fNote2(), row = h('div', { class: 'cy-tabs ia' }), tag = h('div', { class: 'tg-mis' }, ...list.map((_, i) => h('span', { class: 'tg-mi', html: `ด่านย่อย ${i + 1}` })));
  let k = 0, cur, log, drag = null;
  const draw = () => { const Pz = list[k]; fig.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="tg-scene" aria-hidden="true">${P.s}${txPoly(P, Pz.G, TXC.c, TXC.cf, null, { op: .35, dash: 1 })}${txPoly(P, cur, TXC.b, TXC.bf, null, { op: .8 })}${txDot(P, cur[0], TXC.ink)}</svg>`;
    out.innerHTML = log.length ? `ทำแล้ว: ${log.join(' → ')}` : `พาธงสีชมพูไปทับ<b>เงาสีเขียว</b> (ด่านย่อย ${k + 1}/${list.length}) — ลากธงเพื่อเลื่อน หรือแตะปุ่มสะท้อน/หมุน`; };
  const start = () => { cur = list[k].S.map(p => [...p]); log = []; draw(); };
  const after = () => { if (!txdEq(cur, list[k].G)) { draw(); return; } tag.children[k].classList.add('ok'); sfx.ok(); out.innerHTML = `ทับพอดี ✓ ใช้ ${log.join(' → ')}`;
    if (++k === list.length) { teachDone(wrap); out.innerHTML += ' — ผ่านครบทุกด่านย่อยแล้ว'; return; } const sv = fig.querySelector('svg'); setTimeout(start, 1100); };
  const act = (name, f) => { cur = cur.map(f); log.push(name); sfx.pop(log.length + 2); after(); };
  [['สะท้อนข้ามแกน X', TX.rx()], ['สะท้อนข้ามแกน Y', TX.ry()], ['หมุน 90° ทวนเข็ม', TX.ccw()], ['หมุน 180°', TX.h()]].forEach(([t, f]) => row.append(h('button', { class: 'btn cy-tab', onclick: e => { e.stopPropagation(); if (k >= list.length) return; act(t, f); } }, t)));
  row.append(h('button', { class: 'btn cy-tab tx-reset', onclick: e => { e.stopPropagation(); if (k < list.length) { sfx.tap(); start(); } } }, 'เริ่มข้อนี้ใหม่'));
  fig.addEventListener('pointerdown', e => { if (drag || k >= list.length || (e.pointerType === 'mouse' && e.button !== 0)) return; e.preventDefault(); drag = { id: e.pointerId, p0: P.snap(...txdSvgPt(fig, e)), base: cur.map(p => [...p]), v: [0, 0] }; try { fig.setPointerCapture(e.pointerId); } catch (_) { } });
  fig.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; e.preventDefault(); const q = P.snap(...txdSvgPt(fig, e)), v = [q[0] - drag.p0[0], q[1] - drag.p0[1]], nx = drag.base.map(TX.tr(...v));
    if (txIn(nx, r) && (v[0] !== drag.v[0] || v[1] !== drag.v[1])) { drag.v = v; cur = nx; draw(); } });
  ['pointerup', 'pointercancel'].forEach(t => fig.addEventListener(t, e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (d.v[0] || d.v[1]) { log.push(`เลื่อน (${txN(d.v[0])}, ${txN(d.v[1])})`); sfx.pop(log.length + 2); after(); } }));
  wrap.append(h('div', { class: 'cap', html: 'พาธงสีชมพูไปทับเงาสีเขียวให้พอดี: <b>ลากธง</b> = เลื่อนขนาน · ปุ่ม = สะท้อนหรือหมุนรอบจุดกำเนิด (จุดดำบนธงช่วยดูว่าหันถูกทาง)' }), tag, row, fig, out); start(); return wrap; }

/* =========================================================
   หน้าสอนของแต่ละด่าน
   ========================================================= */
const txdPair = (kind, x, y, k, o) => txdAt(x, y, txPair(kind, { la: '', lb: '', ...o }).svg, k);
const txdPlane = (r, W, H, f) => { const P = txdPl(r, W, H); return { P, s: P.s + (f ? f(P) : '') }; };
const TXD_TEACH = {
  8401: L => { const T = [[2, 1], [4, 2], [3, 4]], Pq = txdPl(5, 250, 250);
    return [
      h6dB('รูปต้นแบบกับภาพ', [[txdPair('tr', 0, 0, .6, { dx: 7, dy: 0 }), 'เลื่อนรูปสีฟ้าไปทางขวา ได้รูปสีชมพู'], [txdT(60, 196, 'รูปต้นแบบ', TXC.a) + txdT(200, 196, 'ภาพ', TXC.b), 'รูปก่อนแปลงเรียก<b>รูปต้นแบบ</b> รูปหลังแปลงเรียก<b>ภาพ</b>'],
        [txdT(360, 60, 'จุด A คู่กับ A′', H6C.p) + txdT(360, 100, 'ด้าน AB คู่กับ A′B′', H6C.p), 'จุดคู่กันเรียกว่า<b>จุดที่สมนัยกัน</b> ด้านคู่กันเรียกว่าด้านที่สมนัยกัน'], [txdT(220, 236, 'ความยาวด้านและขนาดมุมเท่าเดิม', H6C.g, 'r4d-big'), 'การแปลงในบทนี้ไม่เปลี่ยนขนาดและรูปร่าง']], 'รูปต้นแบบ → ภาพ (ขนาดเท่าเดิม)', { W: 440, H: 250 }),
      h6dB('การแปลง 3 แบบ', [[txdPair('tr', 0, 10, .31, { dx: 7, dy: 0 }) + txdT(70, 120, 'เลื่อนขนาน', TXC.a), '<b>เลื่อนขนาน</b>: ทุกจุดไปทางเดียวกัน ระยะเท่ากัน รูปหันทางเดิม'], [txdPair('ref', 148, 10, .31, { m: 6.5, line: 1 }) + txdT(218, 120, 'สะท้อน', H6C.v), '<b>สะท้อน</b>: กลับด้านเหมือนกระจกเงา'],
        [txdPair('rot', 296, 10, .31) + txdT(366, 120, 'หมุน', TXC.b), '<b>หมุน</b>: หันไปรอบจุดหนึ่ง'], [txdT(220, 170, 'ทั้งสามแบบ: ภาพเท่ากันทุกประการกับรูปต้นแบบ', H6C.g), 'เปลี่ยนแค่ตำแหน่งหรือทิศทาง']], 'เลื่อนขนาน สะท้อน หมุน', { W: 440, H: 190 }),
      h6dOld('แตะเลือกชนิดของการแปลง', el => el.append(rjdPick('สิ่งที่เห็นในชีวิตจริงเป็นการแปลงแบบใด', [['ลิ้นชักที่ดึงออกมา', 0], ['เงาของภูเขาในทะเลสาบ', 1], ['ใบพัดลมที่หมุน', 2], ['ลิฟต์ที่ขึ้นลง', 0], ['ภาพในกระจกเงา', 1], ['เข็มนาฬิกาที่เดิน', 2]], ['เลื่อน', 'สะท้อน', 'หมุน'],
        i => ['ลิ้นชักเลื่อนตรงไปทางเดียว', 'เงาในน้ำกลับหัว เหมือนกระจก', 'ใบพัดหมุนรอบแกนกลาง', 'ลิฟต์เลื่อนขึ้นลงตรง ๆ', 'กระจกกลับซ้าย–ขวา', 'เข็มหมุนรอบจุดกลางหน้าปัด'][i]))),
      pgdShow('สิ่งที่คงเดิมหลังการแปลง', { W: 280, H: 260, fig: Pq.s + txPoly(Pq, T, TXC.a, TXC.af, ['A', 'B', 'C']) + txPoly(Pq, T.map(TX.ry()), TXC.b, TXC.bf, ['A′', 'B′', 'C′']), q: 'สะท้อนสามเหลี่ยม ABC ได้ A′B′C′ ถ้า AB = 3 หน่วย และมุม B = 34° แล้ว A′B′ และมุม B′ เป็นเท่าใด',
        steps: [{ w: 'การสะท้อนไม่เปลี่ยนความยาวด้าน', n: '' }, { w: 'A′B′ = AB = 3 หน่วย', n: '', ans: 1 }, { w: 'มุม B′ = มุม B = 34°', n: 'ขนาดมุมเท่าเดิม', ans: 1 }], fin: 'ภาพเท่ากันทุกประการกับรูปต้นแบบ', say: 'เอบีไพรม์ยาวสามหน่วย มุมบีไพรม์สามสิบสี่องศา' }),
      pgdTry(L, 'การแปลงทางเรขาคณิต', 3)]; },

  8402: L => { const Pq = txdPl(5, 260, 260), T = [[-3, 1], [2, 3], [1, -2]];
    return [
      h6dB('ระนาบพิกัดฉาก', [[Pq.s, 'แกน X แนวนอน แกน Y แนวตั้ง ตัดกันที่จุดกำเนิด (0, 0)'], [txT(Pq.X(2.5), Pq.Y(4), 'จตุภาค 1', H6C.g, 'r4d-sm') + txT(Pq.X(-2.5), Pq.Y(4), 'จตุภาค 2', H6C.b, 'r4d-sm') + txT(Pq.X(-2.5), Pq.Y(-4), 'จตุภาค 3', H6C.v, 'r4d-sm') + txT(Pq.X(2.5), Pq.Y(-4), 'จตุภาค 4', H6C.o, 'r4d-sm'), 'จตุภาคนับทวนเข็มนาฬิกา เริ่มที่มุมขวาบน'],
        [txDot(Pq, [3, 2], TXC.b, 'P(3, 2)') + k1Proj(Pq, 3, 2, TXC.b) + txdT(360, 80, '(x, y)', H6C.ink, 'r4d-big'), 'พิกัด (x, y): x บอกซ้าย–ขวา y บอกขึ้น–ลง'], [txdT(360, 150, 'จตุภาค 1: (+, +)', H6C.g, 'r4d-sm') + txdT(360, 180, 'จตุภาค 2: (−, +)', H6C.b, 'r4d-sm') + txdT(360, 210, 'จตุภาค 3: (−, −)', H6C.v, 'r4d-sm') + txdT(360, 240, 'จตุภาค 4: (+, −)', H6C.o, 'r4d-sm'), 'เครื่องหมายบอกจตุภาค']], 'อ่าน x ก่อน แล้วจึง y', { W: 460, H: 260 }),
      q5dChip('วางจุดบนระนาบ', 'แตะเลือกจุด ดูตำแหน่งบนระนาบ (ลองให้ครบ 3 จุด)', [[3, 2], [-4, 1], [-2, -3], [4, -4], [0, 3]], p => txPq(p), p => { const P2 = txdPl(5, 200, 200); if (p == null) return { s: txdAt(0, 0, `<svg viewBox="0 0 200 200">${P2.s}</svg>`), H: 200 };
        const q = p[0] && p[1] ? K1_Q[k1Quad(...p)] : p[0] ? 'บนแกน X' : 'บนแกน Y'; return { s: txdAt(0, 0, `<svg viewBox="0 0 200 200">${P2.s}${k1Proj(P2, p[0], p[1], TXC.b)}${txDot(P2, p, TXC.b)}</svg>`) + txdT(300, 80, txPq(p), TXC.b, 'r4d-big') + txdT(300, 130, q, H6C.g), H: 200, note: `${txPq(p)}: ${p[0] > 0 ? 'ขวา' : p[0] < 0 ? 'ซ้าย' : 'ไม่ไปซ้ายขวา'} ${Math.abs(p[0]) || ''} ${p[1] > 0 ? 'ขึ้น' : p[1] < 0 ? 'ลง' : 'ไม่ขึ้นลง'} ${Math.abs(p[1]) || ''} → ${q}` }; }),
      pgdShow('อ่านพิกัดจุดยอดของรูป', { W: 280, H: 260, fig: Pq.s + txPoly(Pq, T, TXC.a, TXC.af, ['A', 'B', 'C']), q: 'อ่านพิกัดของจุดยอดทั้งสามของสามเหลี่ยม ABC',
        steps: [{ w: 'A: ซ้าย 3 ขึ้น 1 → A(−3, 1)', n: '' }, { w: 'B: ขวา 2 ขึ้น 3 → B(2, 3)', n: '' }, { w: 'C: ขวา 1 ลง 2 → C(1, −2)', n: '', ans: 1 }], fin: 'เดินตามแกน X ก่อน แล้วขึ้นหรือลง', say: 'เอ ลบสาม หนึ่ง บี สอง สาม ซี หนึ่ง ลบสอง' }),
      pgdTry(L, 'ระนาบพิกัด', 4)]; },

  8403: L => [
    h6dB('การเลื่อนขนาน', [[txdPair('tr', 0, 0, .62, { dx: 6, dy: 2 }), 'เลื่อนรูป F ไปทางขวา 6 ขึ้น 2'], [(() => { const G = txGrid(15, 9); const k = .62, A = [[2, 2], [5, 6], [2, 6]]; return A.map(p => `<path d="M${a4n(G.X(p[0]) * k)} ${a4n(G.Y(p[1]) * k)} L${a4n(G.X(p[0] + 6) * k)} ${a4n(G.Y(p[1] + 2) * k)}" stroke="${TXC.c}" stroke-width="2.6" stroke-dasharray="6 4"/>`).join(''); })(), 'ลากเส้นเชื่อมจุดที่สมนัยกัน: <b>ขนานกันทุกเส้น และยาวเท่ากัน</b>'],
      [txdT(360, 80, 'ทิศเดียวกัน', TXC.c) + txdT(360, 115, 'ระยะเท่ากัน', TXC.c), 'ทุกจุดเลื่อนไปทิศเดียวกัน ระยะเท่ากัน'], [txdT(220, 230, 'ภาพหันทางเดิม ขนาดเท่าเดิม', H6C.p, 'r4d-big'), 'การเลื่อนขนานไม่หมุนและไม่กลับด้าน']], 'ทุกจุดเลื่อนไปทางเดียวกัน ระยะเท่ากัน', { W: 440, H: 250 }),
    h6dOld('ลากเลื่อนสามเหลี่ยม', el => el.append(txdSlide([['เลื่อนไปทางขวา 5 หน่วย', st => st.v[0] === 5 && st.v[1] === 0], ['ไปทางซ้าย 1 ขึ้น 4 หน่วย', st => st.v[0] === -1 && st.v[1] === 4], ['ไปทางขวา 6 ลง 3 หน่วย', st => st.v[0] === 6 && st.v[1] === -3]]))),
    pgdShow('เลื่อนสองครั้ง', { W: 300, H: 120, fig: txdT(150, 40, 'ขวา 4 แล้ว ซ้าย 7', H6C.ink, 'r4d-big') + txdT(150, 90, '+4 + (−7) = −3', H6C.b), q: 'เลื่อนรูปไปทางขวา 4 หน่วย แล้วไปทางซ้าย 7 หน่วย ได้ผลเหมือนเลื่อนครั้งเดียวอย่างไร',
      steps: [{ w: 'ให้ขวาเป็นบวก ซ้ายเป็นลบ', n: '' }, { w: '4 + (−7) = −3', n: '' }, { w: 'เลื่อนไปทางซ้าย 3 หน่วย', n: '', ans: 1 }], fin: 'รวมการเลื่อนได้ด้วยการบวกจำนวน', say: 'เลื่อนไปทางซ้ายสามหน่วย' }),
    pgdTry(L, 'หลักการเลื่อนขนาน', 4)],

  8404: L => { const Pq = txdPl(5, 260, 260), A = [-3, -2], v = [5, 3], T = [[-4, -1], [-1, -1], [-3, 2]];
    return [
      h6dB('เลื่อนบนระนาบพิกัด', [[Pq.s + txDot(Pq, A, TXC.a, 'A', [-1, 1]), 'จุด A(−3, −2)'], [txArrow(Pq, A, [A[0] + 5, A[1]], TXC.c) + txdT(370, 70, 'ขวา 5: x + 5', TXC.c), 'ไปทางขวา 5: บวกค่า x'], [txArrow(Pq, [A[0] + 5, A[1]], [2, 1], TXC.o) + txDot(Pq, [2, 1], TXC.b, 'A′(2, 1)') + txdT(370, 110, 'ขึ้น 3: y + 3', H6C.o), 'ขึ้น 3: บวกค่า y'],
        [txdT(370, 170, '(x + a, y + b)', H6C.p, 'r4d-big'), 'เลื่อนด้วยเวกเตอร์ (a, b): (x, y) → (x + a, y + b)'], [txdT(370, 215, '(−3 + 5, −2 + 3) = (2, 1)', H6C.ink, 'r4d-sm'), 'ซ้าย/ลง ใช้ค่าลบ']], '(x, y) → (x + a, y + b)', { W: 470, H: 260 }),
      h6dOld('Translation Playground', el => el.append(txdSlide([['ทำให้ A′ อยู่ที่ (2, 1)', st => st.v[0] === 6 && st.v[1] === 4], ['เลื่อนด้วย (−1, 5)', st => st.v[0] === -1 && st.v[1] === 5], ['ทำให้ C′ อยู่ที่ (4, −2)', st => st.v[0] === 7 && st.v[1] === -2]]))),
      f6dEq('เลื่อนสามเหลี่ยมทั้งรูป', [{ e: 'A(−4, −1) → (−4 + 5, −1 + 3) = (1, 2)' }, { e: 'B(−1, −1) → (−1 + 5, −1 + 3) = (4, 2)', w: 'ทุกจุดใช้เวกเตอร์เดียวกัน', n: '' }, { e: 'C(−3, 2) → (−3 + 5, 2 + 3) = *(2, 5)', w: '', n: '', ans: 1 }], { q: 'เลื่อนสามเหลี่ยม A(−4, −1) B(−1, −1) C(−3, 2) ด้วย (5, 3)', fin: 'บวกเวกเตอร์ทีละจุด', say: 'ได้ หนึ่งสอง สี่สอง และ สองห้า' }),
      pgdTry(L, 'เลื่อนบนระนาบพิกัด', 5)]; },

  8405: L => [
    f6dEq('หาเวกเตอร์ของการเลื่อน', [{ e: 'A(4, −1) → A′(1, 3)' }, { e: 'a = 1 − 4 = −3', w: 'ผลต่างของ x', n: '' }, { e: 'b = 3 − (−1) = 4', w: 'ผลต่างของ y', n: '' }, { e: 'เวกเตอร์ = *(−3, 4)', w: 'ซ้าย 3 ขึ้น 4', n: '', ans: 1 }], { q: 'จุด A(4, −1) เลื่อนไปที่ A′(1, 3) เลื่อนด้วยเวกเตอร์ใด', fin: 'เวกเตอร์ = (x′ − x, y′ − y)', say: 'เลื่อนด้วย ลบสาม สี่' }),
    f6dEq('ย้อนหาจุดต้นแบบ', [{ e: 'A + (2, −5) = A′(−1, 3)' }, { e: 'A = (−1 − 2, 3 − (−5))', w: 'ลบเวกเตอร์ออก', n: '' }, { e: 'A = *(−3, 8)', w: '', n: '', ans: 1 }], { q: 'A′(−1, 3) ได้จากการเลื่อนจุด A ด้วย (2, −5) จุด A คือจุดใด', fin: 'ย้อนกลับ = เลื่อนด้วยเวกเตอร์ตรงข้าม', say: 'จุด เอ คือ ลบสาม แปด' }),
    q5dChip('รวมการเลื่อนหลายครั้ง', 'แตะเลือกคู่การเลื่อน ดูผลรวม (ลองให้ครบ 3 คู่)', [[[3, 1], [-5, 2]], [[2, -4], [1, 3]], [[-2, -2], [-3, 4]], [[4, 0], [0, -3]]], v => `(${txN(v[0][0])}, ${txN(v[0][1])}) + (${txN(v[1][0])}, ${txN(v[1][1])})`, v => { const P2 = txdPl(6, 200, 200); if (v == null) return { s: txdT(200, 100, 'แตะคู่การเลื่อนด้านล่าง', '#8E86B0'), H: 200 };
      const m = [v[0][0], v[0][1]], e = [m[0] + v[1][0], m[1] + v[1][1]]; return { s: txdAt(0, 0, `<svg viewBox="0 0 200 200">${P2.s}${txArrow(P2, [0, 0], m, TXC.c)}${txArrow(P2, m, e, H6C.o)}${txArrow(P2, [0, 0], e, H6C.p)}</svg>`) + txdT(300, 90, `= (${txN(e[0])}, ${txN(e[1])})`, H6C.p, 'r4d-big'), H: 200, note: `เลื่อนสองครั้ง = เลื่อนครั้งเดียวด้วย <b>(${txN(e[0])}, ${txN(e[1])})</b> (ลูกศรสีชมพู)` }; }),
    pgdShow('หาค่าตัวแปร', { W: 300, H: 110, fig: txdT(150, 60, '(x, 3) + (−2, 1) = (4, 4)', H6C.ink, 'r4d-big'), q: 'เลื่อนจุด (x, 3) ด้วย (−2, 1) ได้จุด (4, 4) หาค่า x',
      steps: [{ w: 'พิกัด x: x + (−2) = 4', n: '' }, { w: 'x = 4 + 2 = 6', n: '', ans: 1 }], fin: 'เขียนสมการทีละพิกัด', say: 'เอ็กซ์เท่ากับหก' }),
    pgdTry(L, 'ย้อนหาการเลื่อน', 6)],

  8406: L => { const G = txPair('ref', { m: 6.5, line: 1, la: '', lb: '' });
    return [
      h6dB('การสะท้อน', [[txdAt(0, 0, G.svg, .62), 'สะท้อนรูป F ข้ามเส้นสีม่วง (เส้นสะท้อน)'], [(() => { const k = .62, p = [3, 5], q = [10, 5]; return `<path d="M${a4n(G.G.X(p[0]) * k)} ${a4n(G.G.Y(p[1]) * k)} L${a4n(G.G.X(q[0]) * k)} ${a4n(G.G.Y(q[1]) * k)}" stroke="${TXC.c}" stroke-width="2.6" stroke-dasharray="6 4"/>` + txdT(G.G.X(4.75) * k, G.G.Y(5) * k - 8, '3.5', TXC.c, 'r4d-sm') + txdT(G.G.X(8.25) * k, G.G.Y(5) * k - 8, '3.5', TXC.c, 'r4d-sm'); })(), 'จุดต้นแบบกับจุดภาพ<b>ห่างจากเส้นสะท้อนเท่ากัน</b>'],
        [txdT(360, 80, 'AA′ ⊥ เส้นสะท้อน', TXC.line), 'เส้นเชื่อมจุดคู่กัน<b>ตั้งฉาก</b>กับเส้นสะท้อน และถูกแบ่งครึ่งพอดี'], [txdT(220, 232, 'ภาพกลับด้าน เหมือนกระจกเงา', H6C.p, 'r4d-big'), 'ตัว F ในภาพหันไปทางซ้าย']], 'ห่างจากเส้นเท่ากัน และตั้งฉากกับเส้น', { W: 440, H: 250 }),
      h6dOld('เลื่อนเส้นกระจก', el => el.append(txdMirror('v', [['ให้แกน Y เป็นเส้นกระจก', st => st.k === 0], ['ให้จุด B อยู่บนเส้นกระจก (B′ = B)', st => st.k === -2], ['ทำให้ A′ อยู่ที่ (3, 1)', st => st.k === -1]]))),
      pgdShow('หาเส้นสะท้อน', { W: 300, H: 130, fig: txdT(150, 40, 'A(−2, 4)  A′(6, 4)', H6C.ink, 'r4d-big') + txdT(150, 95, 'กึ่งกลาง x = (−2 + 6) ÷ 2', H6C.b), q: 'สะท้อนจุด A(−2, 4) ได้ A′(6, 4) เส้นสะท้อนคือเส้นใด',
        steps: [{ w: 'ค่า y เท่ากัน → เส้นสะท้อนเป็นแนวตั้ง', n: '' }, { w: 'กึ่งกลาง x = (−2 + 6) ÷ 2 = 2', n: '' }, { w: 'เส้นสะท้อนคือ x = 2', n: '', ans: 1 }], fin: 'เส้นสะท้อนผ่านจุดกึ่งกลางของ AA′', say: 'เส้นสะท้อนคือ เอ็กซ์เท่ากับสอง' }),
      pgdTry(L, 'หลักการสะท้อน', 4)]; },

  8407: L => { const Pq = txdPl(5, 260, 260), A = [3, 2];
    return [
      h6dB('สะท้อนข้ามแกนบนระนาบ', [[Pq.s + txDot(Pq, A, TXC.a, 'A', [1, -1]), 'จุด A(3, 2)'], [txDot(Pq, [3, -2], TXC.b, 'P', [1, 1]) + `<path d="M${Pq.X(3)} ${Pq.Y(2)} V${Pq.Y(-2)}" stroke="${TXC.c}" stroke-dasharray="5 4" stroke-width="2"/>` + txdT(370, 60, 'ข้ามแกน X: P(3, −2)', H6C.b), 'ข้ามแกน X: x เท่าเดิม y เปลี่ยนเครื่องหมาย'],
        [txDot(Pq, [-3, 2], H6C.v, 'Q', [-1, -1]) + `<path d="M${Pq.X(3)} ${Pq.Y(2)} H${Pq.X(-3)}" stroke="${TXC.c}" stroke-dasharray="5 4" stroke-width="2"/>` + txdT(370, 100, 'ข้ามแกน Y: Q(−3, 2)', H6C.v), 'ข้ามแกน Y: y เท่าเดิม x เปลี่ยนเครื่องหมาย'],
        [txLine(Pq, 'd') + txDot(Pq, [2, 3], H6C.g, 'R', [-1, -1]) + txdT(370, 140, 'ข้าม y = x: R(2, 3)', H6C.g), 'ข้ามเส้น y = x: สลับ x กับ y'], [txdT(370, 180, 'ข้าม y = −x: (−y, −x)', H6C.o), 'ข้ามเส้น y = −x: สลับแล้วเปลี่ยนเครื่องหมายทั้งคู่']], 'ดูว่าพิกัดใดคงเดิม พิกัดใดเปลี่ยน', { W: 470, H: 260 }),
      q5dChip('เลือกเส้นสะท้อน', 'แตะเลือกเส้นสะท้อน ดูภาพของสามเหลี่ยม (ลองให้ครบ 3 เส้น)', ['x', 'y', 'd', 'n'], k => ({ x: 'แกน X', y: 'แกน Y', d: 'y = x', n: 'y = −x' })[k], k => { const P2 = txdPl(5, 200, 200), T = [[1, 2], [4, 1], [3, 4]]; if (k == null) return { s: txdAt(0, 0, `<svg viewBox="0 0 200 200">${P2.s}${txPoly(P2, T, TXC.a, TXC.af)}</svg>`), H: 200 };
        const f = TX_RL[k][1](), I = T.map(f), ln = { x: txLine(P2, 'y', 0), y: txLine(P2, 'x', 0), d: txLine(P2, 'd'), n: txLine(P2, 'n') }[k], rule = { x: '(x, −y)', y: '(−x, y)', d: '(y, x)', n: '(−y, −x)' }[k];
        return { s: txdAt(0, 0, `<svg viewBox="0 0 200 200">${P2.s}${ln}${txPoly(P2, T, TXC.a, TXC.af)}${txPoly(P2, I, TXC.b, TXC.bf)}</svg>`) + txdT(300, 70, `(x, y) → ${rule}`, H6C.p) + txdT(300, 115, `(1, 2) → ${txPq(f([1, 2]))}`, H6C.ink, 'r4d-sm'), H: 200, note: `สะท้อนข้าม${TX_RL[k][0]}: (x, y) → <b>${rule}</b>` }; }),
      h6dOld('สะท้อนข้ามเส้นแนวนอน', el => el.append(txdMirror('h', [['ให้แกน X เป็นเส้นกระจก', st => st.k === 0], ['ทำให้ C′ อยู่ที่ (−4, −1)', st => st.k === 1], ['ให้เส้นกระจกเป็น y = 2.5', st => st.k === 2.5]], [[-5, 1], [-2, 1], [-4, 3]]))),
      f6dEq('สะท้อนรูปข้ามแกน Y', [{ e: 'P(−6, 2) → (6, 2)' }, { e: 'Q(4, 2) → (−4, 2)', w: 'x เปลี่ยนเครื่องหมาย', n: '' }, { e: 'R(1, 5) → *(−1, 5)', w: 'y เท่าเดิม', n: '', ans: 1 }], { q: 'สะท้อนสามเหลี่ยม P(−6, 2) Q(4, 2) R(1, 5) ข้ามแกน Y', fin: 'ข้ามแกน Y: (x, y) → (−x, y)', say: 'ได้ หกสอง ลบสี่สอง และ ลบหนึ่งห้า' }),
      pgdTry(L, 'สะท้อนบนระนาบพิกัด', 5)]; },

  8408: L => [
    pgdShow('หาเส้นสะท้อนจากจุดคู่', { W: 300, H: 120, fig: txdT(150, 45, 'P(3, −5) → P′(3, 1)', H6C.ink, 'r4d-big') + txdT(150, 95, 'y = (−5 + 1) ÷ 2', H6C.b), q: 'สะท้อนจุด P(3, −5) ได้ P′(3, 1) เส้นสะท้อนคือเส้นใด',
      steps: [{ w: 'x เท่ากัน → เส้นสะท้อนเป็นแนวนอน', n: '' }, { w: 'y = (−5 + 1) ÷ 2 = −2', n: 'กึ่งกลาง' }, { w: 'เส้นสะท้อนคือ y = −2', n: '', ans: 1 }], fin: 'หาจุดกึ่งกลางของจุดคู่กัน', say: 'เส้นสะท้อนคือ วายเท่ากับลบสอง' }),
    f6dEq('สะท้อนข้ามเส้น x = k', [{ e: 'K(−4, 6) ข้ามเส้น x = 4' }, { e: 'ระยะจาก K ถึงเส้น = 4 − (−4) = 8', w: '', n: '' }, { e: 'x′ = 4 + 8 = 12', w: 'ข้ามไปอีก 8', n: '' }, { e: 'K′ = *(12, 6)', w: 'หรือ x′ = 2k − x', n: '', ans: 1 }], { q: 'สะท้อนจุด K(−4, 6) ข้ามเส้นตรง x = 4', fin: 'ข้ามเส้น x = k: x′ = 2k − x', say: 'ได้ สิบสอง หก' }),
    pgdShow('สะท้อนสองครั้งข้ามเส้นขนาน', { W: 300, H: 230, fig: (() => { const P2 = txdPl(5, 300, 230); return P2.s + txLine(P2, 'x', 1) + txLine(P2, 'x', 3) + txDot(P2, [-2, 2], TXC.a, 'A', [-1, -1]) + txDot(P2, [4, 2], H6C.o, 'A′') + txDot(P2, [2, 2], TXC.b, 'A″', [-1, 1]); })(), q: 'สะท้อนจุด A(−2, 2) ข้ามเส้น x = 1 แล้วสะท้อนภาพข้ามเส้น x = 3 ได้จุดใด',
      steps: [{ w: 'ข้าม x = 1: x′ = 2 − (−2) = 4 → A′(4, 2)', n: '' }, { w: 'ข้าม x = 3: x″ = 6 − 4 = 2 → A″(2, 2)', n: '' }, { w: 'A″ = A เลื่อนไปทางขวา 4', n: 'สองเท่าของระยะระหว่างเส้น', ans: 1 }], fin: 'สะท้อนข้ามเส้นขนานสองครั้ง = เลื่อนขนาน', say: 'ได้จุด สอง สอง' }),
    pgdTry(L, 'ย้อนหาการสะท้อน', 6)],

  8409: L => { const G = txPair('rot', { la: '', lb: '' });
    return [
      h6dB('การหมุน', [[txdAt(0, 0, G.svg, .62), 'หมุนรูป F รอบจุดสีดำ 90° ทวนเข็มนาฬิกา'], [txdT(360, 60, 'จุดหมุน O อยู่กับที่', TXC.ink), '<b>จุดศูนย์กลางการหมุน</b> ไม่เคลื่อนที่'], [txdT(360, 100, 'OA = OA′', TXC.c), 'แต่ละจุดเคลื่อนไปบนวงกลมรอบ O ระยะจาก O เท่าเดิม'],
        [txdT(355, 140, 'ทวนเข็ม ↺ ตามเข็ม ↻', H6C.p, 'r4d-sm'), 'บอกทิศและขนาดของมุมเสมอ'], [txdT(220, 232, '90° · 180° · 270°', H6C.v, 'r4d-big'), 'มุมที่ใช้บ่อย: หนึ่งในสี่รอบ ครึ่งรอบ สามในสี่รอบ']], 'จุดหมุน + มุม + ทิศ', { W: 440, H: 250 }),
      h6dOld('Rotation Machine', el => el.append(txdSpin([['หมุน 90° ทวนเข็มนาฬิกา', st => st.ang === 90 && st.dir === 1], ['หมุน 180°', st => st.ang === 180], ['ย้ายจุดหมุนไปที่จุด A(1, 1) แล้วหมุน', st => st.c[0] === 1 && st.c[1] === 1 && st.ang > 0]]))),
      h6dOld('แตะเลือก ตามเข็ม หรือ ทวนเข็ม', el => el.append(rjdPick('การหมุนแต่ละแบบไปทางใด', [['เข็มนาฬิกาเดิน', 0], ['เปิดฝาขวดน้ำ', 1], ['ขันน็อตให้แน่น', 0], ['นักวิ่งวิ่งรอบสนาม', 1]], ['ตามเข็ม', 'ทวนเข็ม'],
        i => ['เข็มนาฬิกาเดินตามเข็มนาฬิกาเสมอ', 'เปิดฝาขวดหมุนทวนเข็มนาฬิกา', 'ขันน็อตให้แน่นหมุนตามเข็มนาฬิกา', 'ลู่วิ่งกรีฑาวิ่งทวนเข็มนาฬิกา'][i]))),
      pgdTry(L, 'หลักการหมุน', 4)]; },

  8410: L => { const Pq = txdPl(5, 260, 260), A = [3, 1];
    return [
      h6dB('หมุนรอบจุดกำเนิด', [[Pq.s + txDot(Pq, A, TXC.a, 'A(3, 1)') + txDot(Pq, [0, 0], TXC.ink), 'จุด A(3, 1)'], [txDot(Pq, [-1, 3], TXC.b, '(−1, 3)', [-1, -1]) + txdT(375, 60, '90° ทวน: (−y, x)', TXC.b), '90° ทวนเข็มนาฬิกา: (x, y) → (−y, x)'],
        [txDot(Pq, [1, -3], H6C.v, '(1, −3)') + txdT(375, 100, '90° ตาม: (y, −x)', H6C.v), '90° ตามเข็มนาฬิกา: (x, y) → (y, −x)'], [txDot(Pq, [-3, -1], H6C.g, '(−3, −1)', [0, 1]) + txdT(375, 140, '180°: (−x, −y)', H6C.g), '180°: (x, y) → (−x, −y)'],
        [txdT(375, 190, '270° ทวน = 90° ตาม', H6C.o, 'r4d-sm'), 'หมุนครบรอบ 360° กลับที่เดิม']], 'ใช้กฎเมื่อหมุนรอบ (0, 0) เท่านั้น', { W: 480, H: 260 }),
      q5dChip('เลือกการหมุน', 'แตะเลือกการหมุน ดูภาพของสามเหลี่ยม (ลองให้ครบ 3 แบบ)', ['ccw', 'cw', 'h'], k => TX_RO[k][0], k => { const P2 = txdPl(5, 200, 200), T = [[1, 1], [4, 1], [1, 3]]; if (k == null) return { s: txdAt(0, 0, `<svg viewBox="0 0 200 200">${P2.s}${txPoly(P2, T, TXC.a, TXC.af)}</svg>`), H: 200 };
        const I = T.map(TX_RO[k][1]()), rule = { ccw: '(−y, x)', cw: '(y, −x)', h: '(−x, −y)' }[k]; return { s: txdAt(0, 0, `<svg viewBox="0 0 200 200">${P2.s}${txPoly(P2, T, TXC.a, TXC.af)}${txPoly(P2, I, TXC.b, TXC.bf)}${txDot(P2, [0, 0], TXC.ink)}</svg>`) + txdT(300, 70, `(x, y) → ${rule}`, H6C.p) + txdT(300, 115, `(4, 1) → ${txPq(TX_RO[k][1]()([4, 1]))}`, H6C.ink, 'r4d-sm'), H: 200, note: `หมุน ${TX_RO[k][0]} รอบจุดกำเนิด: (x, y) → <b>${rule}</b>` }; }),
      f6dEq('หมุนจุดรอบจุดกำเนิด', [{ e: 'A(−2, 3) หมุน 90° ตามเข็ม' }, { e: '(x, y) → (y, −x)', w: 'กฎ 90° ตามเข็มนาฬิกา', n: '' }, { e: '(−2, 3) → (3, −(−2))', w: '', n: '' }, { e: 'A′ = *(3, 2)', w: '', n: '', ans: 1 }], { q: 'หมุนจุด A(−2, 3) รอบจุดกำเนิด 90° ตามเข็มนาฬิกา', fin: 'แทนค่าในกฎอย่างระวังเครื่องหมาย', say: 'ได้ สาม สอง' }),
      pgdTry(L, 'หมุนรอบจุดกำเนิด', 5)]; },

  8411: L => { const Pq = txdPl(5, 260, 260), C = [1, 1], A = [4, 2];
    return [
      h6dB('หมุนรอบจุดอื่น', [[Pq.s + txDot(Pq, C, TXC.ink, 'O(1, 1)', [-1, 1]) + txDot(Pq, A, TXC.a, 'A(4, 2)'), 'หมุน A รอบ O(1, 1) 90° ทวนเข็มนาฬิกา'], [txArrow(Pq, C, [4, 1], TXC.c) + txArrow(Pq, [4, 1], A, TXC.c) + txdT(375, 60, 'จาก O: ขวา 3 ขึ้น 1', TXC.c), 'ขั้นที่ 1: ดูการเดินจาก O ไป A'],
        [txArrow(Pq, C, [1, 4], H6C.o) + txArrow(Pq, [1, 4], [0, 4], H6C.o) + txdT(375, 100, 'หมุน: ขึ้น 3 ซ้าย 1', H6C.o), 'ขั้นที่ 2: หมุนการเดินไป 90° (ขวา → ขึ้น, ขึ้น → ซ้าย)'], [txDot(Pq, [0, 4], TXC.b, 'A′(0, 4)', [-1, -1]) + txdT(375, 150, 'A′ = (0, 4)', TXC.b, 'r4d-big'), 'ขั้นที่ 3: เดินจาก O ตามการเดินใหม่']], 'ดูการเดินจากจุดหมุน แล้วหมุนการเดินนั้น', { W: 480, H: 260 }),
      h6dOld('หมุนรอบจุดที่เลือกเอง', el => el.append(txdSpin([['หมุนรอบจุด (2, 0) 90° ตามเข็มนาฬิกา', st => st.c[0] === 2 && st.c[1] === 0 && st.ang === 90 && st.dir === -1], ['หมุนรอบจุด (−1, 1) 180°', st => st.c[0] === -1 && st.c[1] === 1 && st.ang === 180], ['ทำให้ A′ อยู่ที่ (5, 1)', st => st.ang > 0 && st.img && st.img[0][0] === 5 && st.img[0][1] === 1]], { c: [0, 0] }))),
      pgdShow('หมุน 180° รอบจุดอื่น', { W: 300, H: 120, fig: txdT(150, 45, 'A(5, 3) รอบ O(2, 1) 180°', H6C.ink, 'r4d-big') + txdT(150, 95, 'O เป็นจุดกึ่งกลางของ AA′', H6C.b), q: 'หมุนจุด A(5, 3) รอบจุด O(2, 1) 180°',
        steps: [{ w: 'จาก A ไป O: ซ้าย 3 ลง 2', n: '' }, { w: 'เดินจาก O ต่อไปทางเดิม: ซ้าย 3 ลง 2', n: 'ครึ่งรอบ = ไปต่อตรง ๆ' }, { w: 'A′ = (2 − 3, 1 − 2) = (−1, −1)', n: '', ans: 1 }], fin: 'หมุน 180°: จุดหมุนอยู่กึ่งกลางของ A กับ A′', say: 'ได้ ลบหนึ่ง ลบหนึ่ง' }),
      pgdTry(L, 'หมุนรอบจุดอื่น', 6)]; },

  8412: L => [
    pgdShow('หามุมและทิศของการหมุน', { W: 300, H: 120, fig: txdT(150, 45, '(4, 1) → (−1, 4)', H6C.ink, 'r4d-big') + txdT(150, 95, '(x, y) → (−y, x) ?', H6C.b), q: 'หมุนจุด (4, 1) รอบจุดกำเนิดได้ (−1, 4) หมุนอย่างไร',
      steps: [{ w: 'ลองกฎ 90° ทวน: (−y, x) = (−1, 4)', n: 'ตรงกัน' }, { w: 'หมุน 90° ทวนเข็มนาฬิกา', n: '', ans: 1 }], fin: 'ลองเทียบกับกฎทีละแบบ', say: 'หมุนเก้าสิบองศาทวนเข็มนาฬิกา' }),
    pgdShow('หาจุดหมุน (หมุน 180°)', { W: 300, H: 120, fig: txdT(150, 45, 'A(−3, 2) → A′(5, −4)', H6C.ink, 'r4d-big') + txdT(150, 95, 'จุดหมุน = จุดกึ่งกลาง', H6C.b), q: 'หมุนจุด A(−3, 2) 180° ได้ A′(5, −4) จุดหมุนอยู่ที่ใด',
      steps: [{ w: 'x = (−3 + 5) ÷ 2 = 1', n: '' }, { w: 'y = (2 + (−4)) ÷ 2 = −1', n: '' }, { w: 'จุดหมุน (1, −1)', n: '', ans: 1 }], fin: 'หมุน 180°: จุดหมุนคือจุดกึ่งกลาง', say: 'จุดหมุนคือ หนึ่ง ลบหนึ่ง' }),
    f6dEq('รวมการหมุน', [{ e: '90° ทวน + 90° ทวน + 90° ทวน' }, { e: '= 270° ทวนเข็มนาฬิกา', w: 'รอบจุดเดิม บวกมุมกัน', n: '' }, { e: '= 360° − 270° = *90° ตามเข็มนาฬิกา', w: 'ไปอีกทางสั้นกว่า', n: '', ans: 1 }], { q: 'หมุนรูป 90° ทวนเข็มนาฬิกา 3 ครั้ง (รอบจุดเดิม) ได้ผลเหมือนหมุนครั้งเดียวอย่างไร', fin: 'ทวน 270° = ตาม 90°', say: 'เหมือนหมุนเก้าสิบองศาตามเข็มนาฬิกา' }),
    pgdTry(L, 'ย้อนหาการหมุน', 6)],

  8413: L => [
    h6dB('แยกการแปลงสามแบบ', [[txdPair('tr', 0, 0, .3, { dx: 7, dy: 0 }) + txdT(70, 112, 'เลื่อนขนาน', TXC.a), 'หันทางเดิม'], [txdPair('ref', 148, 0, .3, { m: 6.5, line: 1 }) + txdT(218, 112, 'สะท้อน', H6C.v), 'กลับด้าน'], [txdPair('rot', 296, 0, .3) + txdT(366, 112, 'หมุน', TXC.b), 'หันไปคนละทิศ ไม่กลับด้าน'],
      [txdT(70, 150, '(x + a, y + b)', TXC.a, 'r4d-sm') + txdT(218, 150, '(−x, y) (x, −y) (y, x)', H6C.v, 'r4d-sm') + txdT(366, 150, '(−y, x) (y, −x) (−x, −y)', TXC.b, 'r4d-sm'), 'กฎของพิกัดในแต่ละแบบ'],
      [txdT(220, 196, 'ถามตัวเอง: หันทางเดิมไหม? กลับด้านไหม?', H6C.p), 'ใช้ทิศทางของรูปช่วยตัดสิน']], 'ดูทิศทางของรูปก่อน แล้วจึงดูพิกัด', { W: 440, H: 210 }),
    h6dOld('แตะเลือกชนิดจากกฎของพิกัด', el => el.append(rjdPick('กฎแต่ละข้อเป็นการแปลงแบบใด', [['(x, y) → (x + 3, y − 1)', 0], ['(x, y) → (−x, y)', 1], ['(x, y) → (−y, x)', 2], ['(x, y) → (y, x)', 1], ['(x, y) → (−x, −y)', 2], ['(x, y) → (x − 5, y)', 0]], ['เลื่อน', 'สะท้อน', 'หมุน'],
      i => ['บวกค่าคงที่ = เลื่อน 3 ไปทางขวา ลง 1', 'สะท้อนข้ามแกน Y', 'หมุน 90° ทวนเข็มนาฬิกา', 'สะท้อนข้ามเส้น y = x', 'หมุน 180° รอบจุดกำเนิด', 'เลื่อนไปทางซ้าย 5'][i]))),
    pgdTry(L, 'แยกการแปลง', 5)],

  8414: L => [
    h6dB('แปลงหลายขั้น', [[(() => { const P2 = txdPl(5, 260, 260); return P2.s + txDot(P2, [1, 2], TXC.a, 'A(1, 2)'); })(), 'จุด A(1, 2)'], [(() => { const P2 = txdPl(5, 260, 260); return txArrow(P2, [1, 2], [3, -1], TXC.c) + txDot(P2, [3, -1], TXC.c, 'A′(3, −1)', [1, 1]); })() + txdT(375, 70, 'ขั้น 1: เลื่อน (2, −3)', TXC.c), 'ขั้นที่ 1: เลื่อนด้วย (2, −3)'],
      [(() => { const P2 = txdPl(5, 260, 260); return txDot(P2, [-3, -1], TXC.b, 'A″(−3, −1)', [0, 1]); })() + txdT(375, 120, 'ขั้น 2: สะท้อนข้ามแกน Y', TXC.b), 'ขั้นที่ 2: สะท้อน A′ ข้ามแกน Y'], [txdT(375, 180, 'ทำตามลำดับ ทีละขั้น', H6C.p), 'ลำดับต่างกัน ผลอาจต่างกัน']], 'ทำทีละขั้นตามลำดับ', { W: 480, H: 260 }),
    h6dOld('Transformation Challenge', el => el.append(txdPuzzle())),
    pgdShow('ย้อนกลับไปหารูปต้นแบบ', { W: 300, H: 120, fig: txdT(150, 40, 'P → เลื่อน (3, 1) → สะท้อนแกน X', H6C.ink) + txdT(150, 90, '→ (5, −4)', H6C.b, 'r4d-big'), q: 'เลื่อนจุด P ด้วย (3, 1) แล้วสะท้อนข้ามแกน X ได้ (5, −4) จุด P คือจุดใด',
      steps: [{ w: 'สะท้อนกลับข้ามแกน X → (5, 4)', n: 'ย้อนขั้นสุดท้ายก่อน' }, { w: 'ย้อนการเลื่อน: (5 − 3, 4 − 1) = (2, 3)', n: '' }, { w: 'P = (2, 3)', n: '', ans: 1 }], fin: 'ย้อนกลับจากขั้นสุดท้าย', say: 'จุดพี คือ สอง สาม' }),
    pgdTry(L, 'แปลงหลายขั้น', 6)],

  8415: L => [
    h6dB('ลวดลายกับสมมาตร', [[`<rect x="30" y="40" width="90" height="90" fill="${H6C.sky}" stroke="${H6C.ink}" stroke-width="2.4"/>` + [[75, 30, 75, 140], [20, 85, 130, 85], [25, 35, 125, 135], [125, 35, 25, 135]].map(l => `<path d="M${l[0]} ${l[1]} L${l[2]} ${l[3]}" stroke="${TXC.line}" stroke-width="2" stroke-dasharray="6 4"/>`).join('') + txdT(75, 168, 'สี่เหลี่ยมจัตุรัส 4 แกน', TXC.line, 'r4d-sm'), '<b>แกนสมมาตร</b> คือเส้นสะท้อนที่สะท้อนแล้วได้รูปเดิม'],
      [(() => { let s = ''; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; s += `<path d="M220 90 L${a4n(220 + 50 * Math.cos(a))} ${a4n(90 - 50 * Math.sin(a))} L${a4n(220 + 40 * Math.cos(a + .6))} ${a4n(90 - 40 * Math.sin(a + .6))} Z" fill="${TXC.bf}" stroke="${TXC.b}" stroke-width="2"/>`; } return s + txdT(220, 168, 'กังหัน: หมุนทีละ 90°', TXC.b, 'r4d-sm'); })(), 'ลายกังหันเกิดจากการ<b>หมุน</b>'],
      [[0, 1, 2].map(i => `<path d="M${320 + i * 36} 70 l14 0 l0 14 l14 0 l0 14 l-28 0 Z" fill="${TXC.cf}" stroke="${TXC.c}" stroke-width="2"/>`).join('') + txdT(370, 168, 'ลายเรียงซ้ำ: เลื่อน', TXC.c, 'r4d-sm'), 'ลายเรียงเป็นแถวหันทางเดียวกันเกิดจากการ<b>เลื่อนขนาน</b>']], 'ลวดลายเกิดจากการแปลง', { W: 440, H: 190 }),
    h6dOld('Challenge รอบใหญ่', el => el.append(txdPuzzle([TXD_PUZ[1], TXD_PUZ[2], TXD_PUZ[3]]))),
    pgdTry(L, 'พิชิตการแปลง', 6)]
};
LESSONS_M2C4.forEach(L => { const f = TXD_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
