/* =========================================================
   v424 เกมภาพใหม่ ป.6 บทที่ 1 ห.ร.ม. และ ค.ร.น. · คำนำหน้า k6b · ชนิดเกม c6x* · v425: ต่อท้ายเกมของด่าน 701–714 คู่กับเกมเชาวน์เดิม (k6xPair) แบบ ป.1
   เกมภาพบนโครง Q.addPlay (p1ax.js) + ตัวช่วย ป.5/ป.6 (k5* · k6*) · k6Wrap เปลี่ยนโทนม่วงเป็นฟ้าน้ำแข็ง
   ทุกเกมมี 3 ระดับ: ชนิด c6xXxx0 / 1 / 2 (= ง่าย / กลาง / ยาก) → k6bGame สร้างข้อ 3 ข้อ ข้อละ 2 รอบ
   7201 c6xRain   สายรุ้งคู่ตัวประกอบ: แตะจำนวนที่หารลงตัว สายรุ้งเชื่อมคู่ (จำนวนกำลังสองมีตัวที่คู่กับตัวเอง)
   7202 c6xPop    ปาหิมะจำนวนเฉพาะ: แตะก้อนที่เป็นจำนวนเฉพาะ (กับดัก: 1 · จำนวนคี่ที่ไม่ใช่จำนวนเฉพาะ เช่น 51 91)
   7203 c6xLock   ประตูรหัสลูกปัด: ใส่ลูกปัดจำนวนเฉพาะจนผลคูณเท่าเลขบนประตู (ลูกปัด 4 6 9 = กับดัก ไม่ใช่จำนวนเฉพาะ)
   7204 c6xLadder บันไดสองข้าง: ขั้นบันไดซ้าย = ตัวประกอบของ a ขวา = ของ b วางแผ่นไม้เฉพาะขั้นที่มีทั้งสองข้าง
   7205 c6xVennB  เวนน์ลูกปัด: ลูกปัดเฉพาะของ a และ b ลงช่อง เฉพาะ a / ทั้งสอง / เฉพาะ b → ห.ร.ม. = ตรงกลาง
   7206 c6xFix    นักสืบตั้งหาร: การตั้งหารสั้นหา ห.ร.ม. มีช่องผิด 1 ช่อง แตะหาแล้วแก้
   7207 c6xGear   เฟืองหิมะ: เฟือง a ฟัน กับ b ฟัน หมุนกี่ฟันเครื่องหมายจึงกลับมาพร้อมกันครั้งแรก (หมุนให้ดูจริง)
   7208 c6xTower  หอคอยลูกปัด: จำนวนเฉพาะแต่ละตัวเลือกกองที่สูงกว่า → ค.ร.น. (กองที่เตี้ยกว่า → ห.ร.ม.)
   7209 c6xSnowL  หิมะบังตั้งหาร ค.ร.น.: เติมช่องที่หิมะบังทีละช่อง บนลงล่าง (หารไม่ลงตัวให้ดึงลงมา)
   7210 c6xArea   ทุ่งหิมะ: แปลง a × b กับแปลง ห.ร.ม. × ? เลือกความยาวให้พื้นที่เท่ากัน → ค.ร.น.
   7211 c6xTile   ปูกระเบื้องจัตุรัสใหญ่ที่สุดบนลาน a × b (เห็นเศษที่ต้องตัด)
   7212 c6xCal    ปฏิทินเข้าเวรทุก a วัน กับทุก b วัน: แตะวันที่เข้าเวรพร้อมกันอีกครั้ง
   7213 c6xGate   ประตูสองบาน: โจทย์เรื่องนี้ใช้ ห.ร.ม. หรือ ค.ร.น. — พาเยติเดินผ่านประตูคำตอบ
   7214 c6xClimb  โจทย์หลายขั้นตอน: ตอบถูกทีละขั้น เยติปีนขึ้นยอดเขา
   ไฟล์นี้อยู่หลัง p6es.js
   ========================================================= */
const K6B_KINDS = ['c6xRain', 'c6xPop', 'c6xLock', 'c6xLadder', 'c6xVennB', 'c6xFix', 'c6xGear', 'c6xTower', 'c6xSnowL', 'c6xArea', 'c6xTile', 'c6xCal', 'c6xGate', 'c6xClimb'];
const K6B_LV = ['ง่าย', 'กลาง', 'ยาก'];
const K6B_RB = ['#E5487A', '#F29A4A', '#E5B82E', '#4FBF8A', '#3D7CC9', '#8E7CF0'];
/* ตัวเลือกคำตอบ: คำตอบ + ตัวลวง 3 ตัว (ตัวเลขไม่ติดลบ ไม่ใช่ 0 ไม่ซ้ำ) */
const k6bO = (ans, wr) => { const A = String(ans), o = []; [...wr.map(String), ...(typeof ans === 'number' ? [ans + 1, ans - 1, ans + 2, ans * 2, ans + 3, ans + 4] : []).map(String)].forEach(w => { if (w && w !== A && !/NaN|undefined|Infinity|^-|^0$|\.\d*\d{3}/.test(w) && !o.includes(w)) o.push(w); }); return { ans: A, opts: shuffle([A, ...o.slice(0, 3)]) }; };
const k6bG3 = A => A.reduce((x, y) => k5G(x, y)), k6bL3 = A => A.reduce((x, y) => k5L(x, y));
const k6bSign = (x, y, w, t, c = '#245A9C', s = 16) => `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="34" rx="12" fill="#fff" stroke="${c}" stroke-width="2.5"/>` + ad1T(x, y + 5, t, { s, c, th: 1 });
const k6bBtn = (t, x, y, w, h, txt, col, s = 16, on = false) => on ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#D9F2E7" stroke="#1E9C70" stroke-width="2"/>${ad1T(x + w / 2, y + h / 2 + s * .36, txt, { s, c: '#1E9C70', th: 1 })}` : bvlBtn(t, x, y, w, h, txt, col, s);
const k6bTap = (t, x, y, w, h) => `<rect data-t="${t}" class="ad1-tap" x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>`;
const K6B_TM = (h0, m) => `${h0 + Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')} น.`;

/* ระดับ 0/1/2 เป็นชนิดเกมแยกกัน (Q.addPlay สุ่มระดับจากลำดับรอบ) */
K6B_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));
/* v425 (ผู้ใช้ขอ: ทำแบบ ป.1 ป.2) — ไม่แยกเป็นด่านพิเศษแล้ว: เกมใหม่ต่อท้ายเกมของด่านเป็น “แบบฝึกหัดเสริม” ชุดเดียวกับเกมเชาวน์เดิม
   (แบบ ป.1 ที่รวม 2 เกม: 4 รอบ สลับ เกมเดิม–เกมใหม่) · เกมใหม่รอบที่ 2 ของมันเป็นระดับยาก */
function k6xPair(rows, LL) { rows.forEach(([id, kind, title]) => { const L = LL.find(x => x.id === id); if (!L || !L.extra) return; AD1_GEN[kind] = i => [i, 0, i < 2 ? 0 : i < 3 ? 1 : 2];
  const q0 = L.extra()[0], oldK = q0 && q0.__ad && q0.__ad[0] && q0.__ad[0].kind, oldT = String(q0 && q0.prompt || '').replace(/^แบบฝึกหัดเสริม: (เกมเชาวน์ )?/, ''); if (!oldK) return;
  L.extra = () => [Q.addPlay({ kinds: [oldK, kind], rounds: 4, title: `เกมเชาวน์ ${oldT} และ${title}` })]; }); }
function k6bGame(kind, title) { return [0, 1, 2].map(lv => { const q = Q.addPlay({ kinds: [kind + lv], rounds: 2, title: `${title} · ระดับ${K6B_LV[lv]}` }); q.prompt = `ด่านพิเศษ: ${title} · ระดับ${K6B_LV[lv]}`; q.say = `${title} ระดับ${K6B_LV[lv]}`; return q; }); }

Object.assign(AD1_GAMES, {
  /* 7201 สายรุ้งคู่ตัวประกอบ */
  c6xRain: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[12, 18, 20, 24, 28, 30], [32, 40, 42, 45, 48, 54, 56], [16, 36, 49, 64, 81, 100]][lv]), F = k6hDiv(N), sq = Math.round(Math.sqrt(N)), isSq = sq * sq === N, small = F.filter(d => d * d <= N);
    const S = [k6bO(F.length, [F.length - 1, F.length + 1, isSq ? F.length + 1 : F.length - 2, Math.floor(N / 2)])];
    if (lv === 1) S.push(k6bO(F[F.length - 2], [N, N / F[2] === F[F.length - 2] ? F[F.length - 3] : N / F[2], F[F.length - 3], N - 1].filter(v => v !== F[F.length - 2])));
    if (lv === 2) S.push(k6bO(sq, [sq * 2, N / 2 === Math.floor(N / 2) ? N / 2 : sq + 1, sq - 1, sq + 2]));
    return { ready: false, init(st) { st.f = []; st.no = []; st.last = 0; },
      ask: st => { const got = small.filter(d => st.f.includes(d)).length; return !st.ready ? `หาคู่ตัวประกอบของ ${N}: แตะจำนวนที่หาร ${N} ลงตัว สายรุ้งจะเชื่อมกับคู่ของมัน (${got}/${small.length} คู่)` : st.done ? `ตัวประกอบของ ${N} มี ${F.length} ตัว` : st.step === 0 ? `ตัวประกอบของ ${N} มีทั้งหมดกี่ตัว` : lv === 1 ? `ตัวประกอบของ ${N} ที่มากที่สุด แต่น้อยกว่า ${N} คือจำนวนใด` : `ตัวประกอบใดของ ${N} คู่กับตัวเอง`; },
      hint: st => !st.ready ? `ตัวประกอบต้องหาร ${N} ลงตัว — ลองแตะ ${small.find(d => !st.f.includes(d))}` : st.step === 0 ? `นับหินบนสะพานทุกก้อน${isSq ? ` (${sq} อยู่ตรงกลาง นับครั้งเดียว)` : ''}` : lv === 1 ? `${N} ÷ ${F[1]} = ${F[F.length - 2]}` : `${sq} × ${sq} = ${N}`,
      draw(st) { let s = k6Bg(false); const J = k5J(st), Fs = F.filter(d => st.f.includes(d)), n = Fs.length, X = i => n === 1 ? 300 : 60 + i * 480 / (n - 1), Y = 214;
        s += k6bSign(300, 34, 230, `ตัวประกอบของ ${N}`, '#245A9C', 17) + k6Yeti(70, 70, .8, '#FFFFFF', ' class="p1-bob"');
        small.filter(d => st.f.includes(d)).forEach(d => { const i = Fs.indexOf(d), j = Fs.indexOf(N / d), c = K6B_RB[small.indexOf(d) % 6], nw = J && d === st.last ? 'k5-pop' : '';
          if (i === j) { s += `<g class="${nw}"><path d="M${X(i)} ${Y - 62} l6 14 l15 2 l-11 10 l3 15 l-13 -8 l-13 8 l3 -15 l-11 -10 l15 -2Z" fill="#FFD84D" stroke="#C99A12" stroke-width="2"/>${ad1T(X(i), Y - 70, 'คู่กับตัวเอง', { s: 12, c: '#A87A0C', th: 1 })}</g>`; return; }
          const h = Math.min(200, 26 + (X(j) - X(i)) * .48); s += `<path class="${nw}" d="M${X(i).toFixed(1)} ${Y - 16} C${X(i).toFixed(1)} ${Y - h} ${X(j).toFixed(1)} ${Y - h} ${X(j).toFixed(1)} ${Y - 16}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity=".9"/>`; });
        s += `<rect x="36" y="${Y + 10}" width="528" height="14" rx="7" fill="#BFD8EE" stroke="#7FA6CC" stroke-width="2"/>`;
        Fs.forEach((d, i) => { s += `<g class="${J && (d === st.last || d === N / st.last) ? 'k5-in' : ''}"><circle cx="${X(i).toFixed(1)}" cy="${Y}" r="17" fill="#fff" stroke="#3D7CC9" stroke-width="2.5"/>${ad1T(X(i).toFixed(1), Y + 6, d, { s: d > 99 ? 13 : 16, c: '#1C2D48' })}</g>`; });
        if (!n) s += ad1T(300, Y - 30, 'แตะตัวเลขด้านล่าง', { s: 15, c: '#7890AC', th: 1 });
        range(1, 12).forEach(v => { const x = 24 + (v - 1) * 46, y = 262, on = st.f.includes(v), no = st.no.includes(v);
          s += st.ready ? `<rect x="${x}" y="${y}" width="42" height="46" rx="11" fill="${on ? '#D9F2E7' : '#EEF2F7'}"/>${ad1T(x + 21, y + 30, v, { s: 18, c: on ? '#1E9C70' : '#A9B6C6' })}` : `<g data-t="v${v}" class="ad1-tap"><rect x="${x}" y="${y}" width="42" height="46" rx="11" fill="${on ? '#D9F2E7' : no ? '#FDEFF3' : '#3D7CC9'}" stroke="${on ? '#1E9C70' : no ? '#E5487A' : 'none'}" stroke-width="2"/>${ad1T(x + 21, y + 30, v, { s: 18, c: on ? '#1E9C70' : no ? '#E5487A' : '#fff' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (st.f.includes(v)) return; if (N % v) { if (!st.no.includes(v)) st.no.push(v); return { bad: `${N} ÷ ${v} = ${Math.floor(N / v)} เศษ ${N % v} — ${v} ไม่ใช่ตัวประกอบของ ${N}` }; }
        [v, N / v].forEach(f => { if (!st.f.includes(f)) st.f.push(f); }); st.last = Math.min(v, N / v); k5Mk(st); sfx.pop && sfx.pop(Math.min(12, st.f.length + 2)); if (small.every(d => st.f.includes(d))) st.ready = true; },
      key: st => 'v' + small.find(d => !st.f.includes(d)), solve(st) { st.f = [...F]; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ตัวประกอบของ ${N}: ${F.join(', ')}${isSq ? ` (${sq} × ${sq} = ${N})` : ''}` }; },

  /* 7202 ปาหิมะจำนวนเฉพาะ */
  c6xPop: (_i, _b, _m, r) => { const lv = r.lv || 0, [lo, hi] = [[2, 30], [30, 60], [60, 100]][lv], PR = range(lo, hi).filter(k6Pr), CO = range(lo, hi).filter(v => !k6Pr(v)), TR = CO.filter(v => v % 2 && v % 5), nP = lv ? 5 : 4;
    const ps = shuffle(PR).slice(0, nP), tr = shuffle(TR).slice(0, lv ? 4 : 3), rest = shuffle(CO.filter(v => !tr.includes(v))).slice(0, 12 - nP - tr.length - (lv === 0 ? 1 : 0)), Ns = shuffle([...ps, ...tr, ...rest, ...(lv === 0 ? [1] : [])]);
    const X = pick(tr), XP = [...new Set(k6Pf(X))], nx = [2, 3, 5, 7, 11, 13].find(p => !XP.includes(p) && p * XP[0] !== X), XA = XP.join(' และ ');
    const XW = [`1 และ ${X}`, [...XP, nx].sort((x, y) => x - y).join(' และ '), XP.length > 1 ? String(XP[XP.length - 1]) : `${XP[0]} และ ${X / XP[0] === XP[0] ? XP[0] + 2 : X / XP[0]}`, `${XP[0]} และ ${XP[0] + 2}`].filter(w => w !== XA);
    return { ready: false, init(st) { st.hit = []; },
      ask: st => !st.ready ? `ปาหิมะ! แตะก้อนที่เป็นจำนวนเฉพาะให้ครบ (${st.hit.length}/${nP})` : st.done ? `${X} = ${k6Mul(k6Pf(X))}` : `ก้อน ${X} ไม่ใช่จำนวนเฉพาะ — ตัวประกอบเฉพาะของ ${X} คือข้อใด`,
      hint: st => !st.ready ? 'จำนวนเฉพาะมีตัวประกอบ 2 ตัวพอดี: ลองหารด้วย 2 3 5 7 ถ้าไม่มีตัวใดหารลงตัวเลย (และไม่ใช่ 1) คือจำนวนเฉพาะ' : `${X} = ${k6Mul(k6Pf(X))}`,
      draw(st) { let s = k6Bg(false) + k6bSign(300, 32, 420, 'จำนวนเฉพาะ = มีตัวประกอบ 2 ตัวพอดี (1 กับตัวมันเอง)', '#245A9C', 14); const J = k5J(st), last = st.hit[st.hit.length - 1];
        Ns.forEach((v, i) => { const x = 72 + (i % 6) * 91, y = 112 + Math.floor(i / 6) * 104, hit = st.hit.includes(i), isX = st.ready && v === X;
          s += `<g${st.ready || hit ? '' : ` data-t="b${i}" class="ad1-tap"`}><g class="${hit && J && i === last ? 'k5-pop' : st.ready ? '' : 'p1-bob'}" style="--dl:${(i % 5) * .35}s"><circle cx="${x}" cy="${y}" r="36" fill="${hit ? '#FFE8A3' : '#fff'}" stroke="${hit ? '#D9A21E' : isX ? '#E5487A' : '#9CC3E6'}" stroke-width="${hit || isX ? 3.5 : 2.5}"/><ellipse cx="${x - 12}" cy="${y - 14}" rx="9" ry="5" fill="#EAF3FB"/>${ad1T(x, y + 9, v, { s: 26, c: hit ? '#8A5A00' : '#1C2D48' })}${hit ? `<path d="M${x + 18} ${y - 34} l4 9 l10 1 l-7 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -7 l10 -1Z" fill="#FFD84D" stroke="#C99A12" stroke-width="1.5"/>` : ''}</g></g>`;
          if (isX && st.done) s += ad1T(x, y + 54, `${X} = ${k6Mul(k6Pf(X))}`, { s: 13, c: '#1E9C70' }); });
        s += ad1T(300, 324, st.ready ? `จำนวนเฉพาะ: ${Ns.filter(k6Pr).sort((x, y) => x - y).join(' ')}` : `พบแล้ว ${st.hit.length} จาก ${nP} ก้อน`, { s: 15, c: st.ready ? '#1E9C70' : '#245A9C', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), v = Ns[i]; if (st.hit.includes(i)) return;
        if (v === 1) return { bad: '1 มีตัวประกอบแค่ตัวเดียว จึงไม่ใช่จำนวนเฉพาะ' };
        if (!k6Pr(v)) { const p = k6Pf(v)[0]; return { bad: `${v} หารด้วย ${p} ลงตัว (${v} = ${k6Mul(k6Pf(v))}) มีตัวประกอบมากกว่า 2 ตัว จึงไม่ใช่จำนวนเฉพาะ` }; }
        st.hit.push(i); k5Mk(st); sfx.pop && sfx.pop(st.hit.length + 3); if (st.hit.length === nP) st.ready = true; },
      key: st => 'b' + Ns.findIndex((v, i) => k6Pr(v) && !st.hit.includes(i)), solve(st) { st.hit = Ns.map((v, i) => k6Pr(v) ? i : -1).filter(i => i >= 0); st.ready = true; },
      steps: [k6bO(XA, XW)], dots: () => [], doneMsg: () => `ถูกต้อง! ${X} = ${k6Mul(k6Pf(X))} ตัวประกอบเฉพาะคือ ${XA}` }; },

  /* 7203 ประตูรหัสลูกปัด */
  c6xLock: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[12, 18, 20, 28, 30, 45, 50], [60, 72, 84, 90, 96, 100], [120, 126, 150, 168, 180, 210]][lv]), PF = k6Pf(N), BD = lv ? [2, 3, 4, 5, 6, 7, 9] : [2, 3, 5, 7], ans = k6Mul(PF);
    const S = [k6bO(ans, [k6Mul([PF[0] * PF[1], ...PF.slice(2)]), k6Mul(PF.slice(1)), k6Mul([2, ...PF]), `${PF[0]} × ${N / PF[0]}`])];
    if (lv === 2) S.push(k6bO(PF[PF.length - 1], [N / 2, PF[0], 9, PF[PF.length - 1] + 2].filter(v => v !== PF[PF.length - 1])));
    return { ready: false, init(st) { st.d = []; },
      ask: st => { const rem = N / st.d.reduce((x, y) => x * y, 1); return !st.ready ? `ประตูรหัส ${N}: ใส่ลูกปัดจำนวนเฉพาะให้ผลคูณเท่ากับ ${N} (เหลือ ${rem})` : st.done ? `${N} = ${ans}` : st.step === 0 ? `เขียน ${N} เป็นผลคูณของตัวประกอบเฉพาะได้อย่างไร` : `ตัวประกอบเฉพาะที่มากที่สุดของ ${N} คือจำนวนใด`; },
      hint: st => { const rem = N / st.d.reduce((x, y) => x * y, 1); return !st.ready ? `ลูกปัดต้องเป็นจำนวนเฉพาะ และหาร ${rem} ลงตัว — ลอง ${k6Pf(rem)[0]}` : st.step === 0 ? 'ลูกปัดบนประตูคูณกันทั้งหมด' : `${N} = ${ans}`; },
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), rem = N / st.d.reduce((x, y) => x * y, 1);
        s += `<rect x="96" y="76" width="232" height="226" rx="16" fill="#3D5A80"/><rect x="104" y="84" width="216" height="210" rx="12" fill="#8DB9E6"/>`;
        if (st.ready) s += `<rect x="112" y="92" width="200" height="194" rx="10" fill="#FFF6D6"/><circle cx="212" cy="190" r="56" fill="#FFE8A3" opacity=".8"/><g class="${J ? 'k5-flip' : ''}"><path d="M112 92 L150 112 V270 L112 286Z" fill="#5C86B8" stroke="#245A9C" stroke-width="2"/></g>` + ad1T(212, 198, 'ประตูเปิด!', { s: 22, c: '#B5850F', th: 1 });
        else s += `<rect x="112" y="92" width="200" height="194" rx="10" fill="#A8CAEB" stroke="#5C86B8" stroke-width="2"/><circle cx="212" cy="232" r="40" fill="#fff" stroke="#245A9C" stroke-width="4"/>${ad1T(212, 244, rem, { s: rem > 99 ? 26 : 32, c: '#245A9C' })}<path d="M196 192 v-12 a16 16 0 0 1 32 0 v12" fill="none" stroke="#245A9C" stroke-width="5"/>`;
        s += ad1T(212, 66, `${N} = ${st.d.length ? k6Mul(st.d) + (st.ready ? '' : ' × ' + rem) : '?'}`, { s: st.d.length > 4 ? 15 : 18, c: '#1C2D48' });
        if (!st.ready) st.d.forEach((p, q) => { s += k6Bead(130 + q * 32, 112, p, 13, J && q === st.d.length - 1 ? ' class="k5-in"' : ''); });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, 'ลูกปัดรหัส', 15, '#5B3FB8') + k5Line(497, 108, lv ? 'ระวัง! บางลูกไม่ใช่จำนวนเฉพาะ' : 'แตะลูกปัดที่หารลงตัว', 11.5, lv ? '#E5487A' : '#7890AC');
        if (!st.ready) BD.forEach((p, q) => { const cols = BD.length > 4 ? 3 : 2, w = cols === 3 ? 52 : 78, x = 414 + (q % cols) * (w + 6), y = 124 + Math.floor(q / cols) * 60; s += `<g data-t="p${p}" class="ad1-tap"><rect x="${x}" y="${y}" width="${w}" height="54" rx="12" fill="#F6FAFF" stroke="#C9B4F2" stroke-width="2"/>${k6Bead(x + w / 2, y + 27, p, 19)}</g>`; });
        else s += k5Line(497, 160, 'ผลคูณของลูกปัด', 13.5) + k5Line(497, 186, `= ${N}`, 16, '#1E9C70') + k5Line(497, 240, 'ทุกลูกเป็นจำนวนเฉพาะ', 12.5, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const p = +id.slice(1), rem = N / st.d.reduce((x, y) => x * y, 1);
        if (rem % p) return { bad: `ยังเหลือ ${rem} — ${rem} ÷ ${p} ไม่ลงตัว ลูกปัดนี้ใส่ไม่ได้` };
        if (!k6Pr(p)) return { bad: `${p} ไม่ใช่จำนวนเฉพาะ (${p} = ${k6Mul(k6Pf(p))}) รหัสต้องเป็นลูกปัดจำนวนเฉพาะเท่านั้น` };
        st.d.push(p); k5Mk(st); sfx.pop && sfx.pop(st.d.length + 3); if (rem / p === 1) st.ready = true; },
      key: st => 'p' + k6Pf(N / st.d.reduce((x, y) => x * y, 1))[0], solve(st) { st.d = [...PF]; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${N} = ${ans}` }; },

  /* 7204 บันไดสองข้างพบกัน (ตัวหารร่วม) */
  c6xLadder: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[12, 18], [16, 20], [15, 25], [12, 16]], [[24, 36], [20, 30], [18, 27], [16, 24]], [[32, 48], [28, 42], [30, 45], [36, 54]]][lv]), m = Math.min(a, b);
    const U = range(1, m).filter(v => a % v === 0 || b % v === 0), C = U.filter(v => a % v === 0 && b % v === 0), H = C[C.length - 1], n = U.length;
    const S = lv === 2 ? [k6bO(C.length, [C.length + 1, C.length - 1, U.length, C.length + 2]), k6bO(H, [C[C.length - 2], m, a * b / H, H * 2])] : [k6bO(H, [C[C.length - 2], m === H ? H * 2 : m, a * b / H, U[U.length - 1] === H ? H + 1 : U[U.length - 1]])];
    return { ready: false, init(st) { st.c = []; st.last = 0; },
      ask: st => !st.ready ? `บันไดซ้ายมีขั้นเป็นตัวประกอบของ ${a} ขวาเป็นตัวประกอบของ ${b} — แตะขั้นที่มีทั้งสองข้าง (${st.c.length}/${C.length})` : st.done ? `ห.ร.ม. ของ ${a} และ ${b} คือ ${H}` : lv === 2 && st.step === 0 ? `ตัวหารร่วมของ ${a} และ ${b} มีกี่ตัว` : `ห.ร.ม. ของ ${a} และ ${b} คือเท่าใด`,
      hint: st => !st.ready ? `ขั้นที่ใช้ได้ต้องหารทั้ง ${a} และ ${b} ลงตัว — ลอง ${C.find(v => !st.c.includes(v))}` : lv === 2 && st.step === 0 ? `นับแผ่นไม้: ${C.join(', ')}` : 'แผ่นไม้ที่สูงที่สุด = ตัวหารร่วมที่มากที่สุด',
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), gap = 200 / (n - 1), Y = i => 286 - i * gap, ph = Math.min(24, gap - 2), top = st.c.length ? Math.max(...st.c) : 0;
        s += `<path d="M96 300 V78 M136 300 V78 M288 300 V78 M328 300 V78" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M44 300 H380" stroke="#7FA6CC" stroke-width="3"/>`;
        U.forEach((v, i) => { const y = Y(i), on = st.c.includes(v);
          if (a % v === 0) s += `<path d="M96 ${y} H136" stroke="#3D7CC9" stroke-width="4"/>`; if (b % v === 0) s += `<path d="M288 ${y} H328" stroke="#E07B39" stroke-width="4"/>`;
          if (on) s += `<rect class="${J && v === st.last ? 'k5-growx' : ''}" x="136" y="${y - 4}" width="152" height="8" rx="3" fill="#C98A4B" stroke="#8A5A2B" stroke-width="1.5"/>`;
          s += `<g${st.ready || on ? '' : ` data-t="u${v}" class="ad1-tap"`}><rect x="${188}" y="${y - ph / 2}" width="48" height="${ph}" rx="8" fill="${on ? '#D9F2E7' : '#fff'}" stroke="${on ? '#1E9C70' : '#9CB4CC'}" stroke-width="2"/>${ad1T(212, y + Math.min(6, ph * .26), v, { s: Math.min(16, ph * .72), c: on ? '#1E9C70' : '#1C2D48' })}</g>`; });
        s += k6Yeti(264, (top ? Y(U.indexOf(top)) : 300) - 22, .62, '#FFFFFF', J && st.last ? ' class="k5-pop"' : '');
        s += ad1T(116, 318, `ตัวประกอบของ ${a}`, { s: 12, c: '#245A9C', th: 1 }) + ad1T(308, 318, `ตัวประกอบของ ${b}`, { s: 12, c: '#B85A1E', th: 1 });
        s += k6Panel(['แผ่นไม้ (ตัวหารร่วม)', st.c.length ? [...st.c].sort((x, y) => x - y).join(', ') : '—', '', st.ready ? `สูงที่สุด = ${H}` : 'ขั้นที่มีข้างเดียว', st.ready ? `ห.ร.ม. = ${H}` : 'วางแผ่นไม้ไม่ได้'], { s: [14, 15, 13, 14.5, 15], c: [0, '#1E9C70', 0, st.ready ? '#1E9C70' : '#7890AC', st.ready ? '#1E9C70' : '#7890AC'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (st.c.includes(v)) return;
        if (a % v || b % v) return { bad: `${a % v ? a : b} ÷ ${v} ไม่ลงตัว — บันได${a % v ? 'ซ้าย' : 'ขวา'}ไม่มีขั้น ${v} วางแผ่นไม้ไม่ได้` };
        st.c.push(v); st.last = v; k5Mk(st); sfx.pop && sfx.pop(Math.min(12, st.c.length + 3)); if (st.c.length === C.length) st.ready = true; },
      key: st => 'u' + C.find(v => !st.c.includes(v)), solve(st) { st.c = [...C]; st.last = H; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ตัวหารร่วม ${C.join(', ')} → ห.ร.ม. = ${H}` }; },

  /* 7205 เวนน์ลูกปัด */
  c6xVennB: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[12, 18], [20, 30], [12, 30], [18, 24]], [[36, 60], [42, 70], [60, 84], [45, 75]], [[72, 108], [84, 126], [90, 150], [120, 180]]][lv]), A = k6Pf(a), B = k6Pf(b), H = k5G(a, b);
    const usedB = [], bOf = {}, Q0 = A.map((p, i) => { const j = B.findIndex((q, k) => q === p && !usedB.includes(k)); if (j >= 0) { usedB.push(j); bOf[j] = i; return { p, f: 'a', g: 'M' }; } return { p, f: 'a', g: 'L' }; });
    const SEQ = [...Q0, ...B.filter((_, k) => !usedB.includes(k)).map(p => ({ p, f: 'b', g: 'R' }))], MP = SEQ.filter(x => x.g === 'M').map(x => x.p), LP = SEQ.filter(x => x.g === 'L').map(x => x.p), RP = SEQ.filter(x => x.g === 'R').map(x => x.p);
    const S = [k6bO(H, [a * b / H, H * (MP[0] || 2), MP.length, MP.reduce((x, y) => x + y, 0)])];
    if (lv === 1) S.push(k6bO(a / H, [b / H, H, a / H + 1, a / H * 2]));
    if (lv === 2) S.push(k6bO(b / H, [a / H, H, b / H + 1, b / H * 2]));
    return { ready: false, init(st) { st.k = 0; },
      ask: st => { const c = SEQ[st.k]; return !st.ready ? (c.f === 'a' ? `ลูกปัด ${c.p} ของ ${a}: ${b} มีลูกปัด ${c.p} ที่ยังไม่จับคู่ไหม? แตะช่องที่ต้องวาง` : `ลูกปัด ${c.p} ของ ${b} ที่ยังเหลือ — แตะช่องที่ต้องวาง`) : st.done ? `ห.ร.ม. = ${k6Mul(MP)} = ${H}` : st.step === 0 ? `ห.ร.ม. ของ ${a} และ ${b} คือเท่าใด` : lv === 1 ? `${a} ÷ ห.ร.ม. เท่ากับเท่าใด (ลูกปัดฝั่ง “เฉพาะ ${a}” คูณกัน)` : `${b} ÷ ห.ร.ม. เท่ากับเท่าใด (ลูกปัดฝั่ง “เฉพาะ ${b}” คูณกัน)`; },
      hint: st => { const c = SEQ[st.k]; return !st.ready ? (c.f === 'a' ? (c.g === 'M' ? `${b} = ${k6Mul(B)} ยังมี ${c.p} ให้จับคู่ → วางตรงกลาง` : `${c.p} ของ ${b} ถูกจับคู่ไปหมดแล้ว → เฉพาะ ${a}`) : `ลูกปัดที่เหลือของ ${b} → เฉพาะ ${b}`) : st.step === 0 ? `คูณลูกปัดตรงกลาง ${k6Mul(MP)}` : `คูณลูกปัดฝั่งนั้น ${k6Mul(lv === 1 ? LP : RP) || '1'}`; },
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), done = SEQ.slice(0, st.k), cur = SEQ[st.k];
        s += `<ellipse cx="160" cy="166" rx="112" ry="80" fill="#DCEBFA" fill-opacity=".75" stroke="#3D7CC9" stroke-width="2.5"/><ellipse cx="264" cy="166" rx="112" ry="80" fill="#FFE8D6" fill-opacity=".6" stroke="#E07B39" stroke-width="2.5"/>` + ad1T(104, 80, `${a}`, { s: 17, c: '#245A9C' }) + ad1T(320, 80, `${b}`, { s: 17, c: '#B85A1E' });
        const put = (g, cx) => { const L = done.filter(x => x.g === g); L.forEach((x, q) => { const cols = g === 'M' ? 2 : 2, px = cx + ((q % cols) - (Math.min(cols, L.length) - 1) / 2) * 32, py = 132 + Math.floor(q / cols) * 32; s += k6Bead(px, py, x.p, 14, J && x === done[done.length - 1] ? ' class="k5-in"' : ''); }); };
        put('L', 100); put('M', 212); put('R', 324);
        [['L', 40, `เฉพาะ ${a}`, '#3D7CC9'], ['M', 158, 'มีทั้งสอง', '#1E9C70'], ['R', 276, `เฉพาะ ${b}`, '#E07B39']].forEach(([g, x, t, c]) => { s += st.ready ? `<rect x="${x}" y="258" width="108" height="46" rx="12" fill="#EEF2F7"/>${ad1T(x + 54, 287, t, { s: 15, c: '#A9B6C6', th: 1 })}` : bvlBtn(g, x, 258, 108, 46, t, c, 15); });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF');
        const strip = (L, y, lab, from) => { s += k5Line(497, y, lab, 13, from === 'a' ? '#245A9C' : '#B85A1E'); L.forEach((p, q) => { const used = from === 'a' ? q < st.k : bOf[q] != null ? bOf[q] < st.k : A.length + B.filter((_, k) => !usedB.includes(k) && k < q).length < st.k; s += `<g opacity="${used ? .3 : 1}">${k6Bead(424 + q * 26, y + 20, p, 11)}</g>`; }); };
        strip(A, 82, `${a} = ${k6Mul(A)}`, 'a'); strip(B, 132, `${b} = ${k6Mul(B)}`, 'b');
        if (!st.ready) s += k5Line(497, 200, 'ลูกปัดที่ต้องวาง', 13, '#5B3FB8') + `<g class="${J ? 'k5-in' : ''}">${k6Bead(497, 244, cur.p, 26)}</g>` + k5Line(497, 292, `มาจาก ${cur.f === 'a' ? a : b}`, 13, cur.f === 'a' ? '#245A9C' : '#B85A1E');
        else s += k5Line(497, 204, 'ห.ร.ม. = ตรงกลาง', 13.5, '#1E9C70') + k5Line(497, 232, `${k6Mul(MP)}${st.done ? ' = ' + H : ''}`, 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const c = SEQ[st.k]; if (id === c.g) { st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === SEQ.length) st.ready = true; return; }
        if (c.f === 'a' && id === 'R') return { bad: `ลูกปัดนี้มาจาก ${a} จึงไม่อยู่ในช่องเฉพาะ ${b}` }; if (c.f === 'b' && id === 'L') return { bad: `ลูกปัดนี้มาจาก ${b} จึงไม่อยู่ในช่องเฉพาะ ${a}` };
        if (c.f === 'b') return { bad: `ลูกปัด ${c.p} ของ ${a} จับคู่ไปหมดแล้ว ลูกนี้มีแค่ใน ${b}` };
        return c.g === 'M' ? { bad: `${b} = ${k6Mul(B)} ยังมีลูกปัด ${c.p} ให้จับคู่ จึงวางตรงกลาง (มีทั้งสอง)` } : { bad: `ลูกปัด ${c.p} ของ ${b} ถูกจับคู่ไปหมดแล้ว ลูกนี้จึงมีเฉพาะใน ${a}` }; },
      key: st => SEQ[st.k].g, solve(st) { st.k = SEQ.length; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ห.ร.ม. ของ ${a} และ ${b} = ${k6Mul(MP)} = ${H}` }; },

  /* 7206 นักสืบตั้งหาร ห.ร.ม. */
  c6xFix: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[[18, 24], [20, 30], [16, 40], [27, 45], [24, 36]], [[48, 72], [60, 90], [54, 90], [42, 70]], [[12, 18, 30], [24, 36, 60], [18, 27, 45], [20, 30, 50]]][lv]), H = k6bG3(N), D = k6Pf(H), R = [N];
    D.forEach(p => R.push(R[R.length - 1].map(v => v / p)));
    const ansMode = lv === 2 && Math.random() < .45, ri = ansMode ? -1 : lv === 0 ? R.length - 1 : rnd(1, R.length - 1), ci = rnd(0, N.length - 1), right = ansMode ? H : R[ri][ci];
    const swp = right > 9 && right % 10 !== Math.floor(right / 10) % 10 ? +String(right).split('').reverse().join('') : 0, wrong = pick([right + 1, right - 1, right + 2, ...(swp && swp !== right ? [swp] : []), ...(ansMode ? [H * D[0], H + D[0]] : [right * 2])].filter(v => v > 0 && v !== right));
    const S = ansMode ? [k6bO(H, [wrong, H * 2, a0(D), N.reduce((x, y) => x + y, 0) % 7 + H + 1])] : [k6bO(right, [wrong, R[ri - 1][ci], right * 2, right + 1]), k6bO(H, [D.reduce((x, y) => x + y, 0), H * 2, R[R.length - 1].reduce((x, y) => x * y, 1), k6bL3(N) > 999 ? H + D[0] : k6bL3(N)])];
    function a0(L) { return L.length > 1 ? L.slice(1).reduce((x, y) => x * y, 1) : L[0] + 1; }
    const cw = N.length > 2 ? 72 : 92, x0 = N.length > 2 ? 104 : 132, rh = Math.min(42, 190 / R.length), y0 = 104;
    return { ready: false, init(st) { st.t = ''; },
      ask: st => !st.ready ? `เพื่อนตั้งหารสั้นหา ห.ร.ม. ของ ${N.join(', ')} แต่มีช่องผิด 1 ช่อง — แตะช่องที่ผิด` : st.done ? `ห.ร.ม. = ${k6Mul(D)} = ${H}` : !ansMode && st.step === 0 ? 'ช่องนี้ที่ถูกต้องคือจำนวนใด' : `ห.ร.ม. ของ ${N.join(', ')} ที่ถูกต้องคือเท่าใด`,
      hint: st => !st.ready ? 'ตรวจทีละช่อง: จำนวนแถวบน ÷ ตัวหารทางซ้าย ต้องได้จำนวนแถวล่าง' : !ansMode && st.step === 0 ? `${R[ri - 1][ci]} ÷ ${D[ri - 1]} = ${right}` : `ห.ร.ม. = ${k6Mul(D)}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        R.forEach((row, i) => { const y = y0 + i * rh; row.forEach((v, j) => { const isW = i === ri && j === ci, show = isW ? (st.ready ? right : wrong) : v, x = x0 + 30 + j * cw;
            s += (i ? `<g${st.ready ? '' : ` data-t="c${i}_${j}" class="ad1-tap"`}>${k6bTap('', x - 30, y - 24, 60, rh - 2).replace(/ data-t="" class="ad1-tap"/, '')}` : '<g>') + (isW && st.ready ? `<rect class="${J ? 'k5-pop' : ''}" x="${x - 28}" y="${y - 24}" width="56" height="${rh - 4}" rx="8" fill="#FFF0F4" stroke="#E5487A" stroke-width="2"/>` + ad1T(x - 14, y - 8, wrong, { s: 12, c: '#E5487A' }) + `<path d="M${x - 26} ${y - 6} l24 -10" stroke="#E5487A" stroke-width="1.5"/>` + ad1T(x + 8, y, right, { s: 20, c: '#1E9C70' }) : ad1T(x, y, show, { s: 22, c: '#2B2550' })) + '</g>'; });
          if (i < D.length) s += ad1T(x0 - 6, y, D[i], { s: 22, c: '#C2185B', a: 'end' }) + `<path d="M${x0} ${y - 24} V${y + 10} H${x0 + 30 + (row.length - 1) * cw + 30}" fill="none" stroke="#2B2550" stroke-width="2.5"/>`; });
        const ay = Math.min(300, y0 + R.length * rh + 14), shownH = ansMode && !st.ready ? wrong : H;
        s += `<g${st.ready || !ansMode && false ? '' : ` data-t="ans" class="ad1-tap"`}><rect x="54" y="${ay - 22}" width="316" height="34" rx="10" fill="${ansMode && st.ready ? '#FFF0F4' : '#F6FAFF'}" stroke="${ansMode && st.ready ? '#E5487A' : '#C7D6E6'}" stroke-width="1.5"/>${ad1T(212, ay + 2, `ห.ร.ม. = ${k6Mul(D)} = ${shownH}${ansMode && st.ready ? ` ✗ → ${H}` : ''}`, { s: 16, c: ansMode && st.ready ? '#C2185B' : '#1C2D48' })}</g>`;
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + `<g transform="translate(497 118)"><circle r="26" fill="#fff" stroke="#245A9C" stroke-width="5"/><path d="M18 18 L36 36" stroke="#245A9C" stroke-width="8" stroke-linecap="round"/>${ad1T(0, 8, '?', { s: 26, c: '#E5487A' })}</g>` + k5Line(497, 186, 'นักสืบตั้งหาร', 15, '#5B3FB8');
        s += st.ready ? (ansMode ? k5Line(497, 222, `${k6Mul(D)} = ${H}`, 14, '#1E9C70') + k5Line(497, 248, `ไม่ใช่ ${wrong}`, 14, '#E5487A') : k5Line(497, 222, `${R[ri - 1][ci]} ÷ ${D[ri - 1]} = ${right}`, 14, '#1E9C70') + k5Line(497, 248, `ไม่ใช่ ${wrong}`, 14, '#E5487A')) : k5Line(497, 222, 'แถวบน ÷ ตัวหาร', 13) + k5Line(497, 246, '= แถวล่าง', 13) + k5Line(497, 280, 'ช่องผิดมี 1 ช่อง', 12.5, '#E5487A');
        return s; },
      tap(id, st) { if (st.ready) return;
        if (id === 'ans') { if (ansMode) { st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); return; } return { bad: `${k6Mul(D)} = ${H} ถูกแล้ว — ช่องที่ผิดอยู่ในการหาร` }; }
        const [i, j] = id.slice(1).split('_').map(Number); if (i === ri && j === ci) { st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); return; }
        return { bad: `${R[i - 1][j]} ÷ ${D[i - 1]} = ${R[i][j]} ช่องนี้ถูกแล้ว` }; },
      key: () => ansMode ? 'ans' : `c${ri}_${ci}`, solve(st) { st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => ansMode ? `ถูกต้อง! ${k6Mul(D)} = ${H}` : `ถูกต้อง! ${R[ri - 1][ci]} ÷ ${D[ri - 1]} = ${right} และ ห.ร.ม. = ${H}` }; },

  /* 7207 เฟืองหิมะ */
  c6xGear: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[4, 6], [6, 8], [4, 10], [6, 9]], [[8, 12], [6, 10], [9, 12], [10, 12]], [[12, 18], [10, 15], [8, 14], [12, 16]]][lv]), L = k5L(a, b);
    const cand = [L, L - a, L - b, a * b === L ? 2 * L : a * b].filter((v, i, A) => v > 0 && A.indexOf(v) === i), C = shuffle(cand).slice(0, 4);
    const rA = 4.2 * a + 8, rB = 4.2 * b + 8, cy = 172, span = 2 * (rA + rB) + 6, cxA = 212 + rA - span / 2, cxB = cxA + rA + rB + 6 - 6;
    const gear = (cx, R, n, f, st2, cls, ang) => { let d = ''; const stp = 360 / n; for (let k = 0; k < n; k++) { const t0 = (k * stp - 90 - stp * .3) * Math.PI / 180, t1 = (k * stp - 90 - stp * .15) * Math.PI / 180, t2 = (k * stp - 90 + stp * .15) * Math.PI / 180, t3 = (k * stp - 90 + stp * .3) * Math.PI / 180, P = (t, rr) => `${(cx + rr * Math.cos(t)).toFixed(1)} ${(cy + rr * Math.sin(t)).toFixed(1)}`; d += `${k ? 'L' : 'M'}${P(t0, R - 7)} L${P(t1, R + 2)} L${P(t2, R + 2)} L${P(t3, R - 7)} `; } d += 'Z';
      return `<g class="${cls}" style="transform-box:view-box;transform-origin:${cx.toFixed(1)}px ${cy}px;transform:rotate(${ang}deg)"><path d="${d}" fill="${f}" stroke="${st2}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="${R * .45}" fill="#fff" stroke="${st2}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="5" fill="${st2}"/><path d="M${cx} ${cy - R + 4} l-7 13 h14Z" fill="#E5487A"/></g>`; };
    return { ready: false, init(st) { st.t = 0; st.anim = false; st.p = 0; },
      ask: st => !st.ready ? `เฟืองฟ้ามี ${a} ฟัน เฟืองส้มมี ${b} ฟัน หมุนไปกี่ฟัน จุดสีชมพูจึงกลับมาอยู่ข้างบนพร้อมกันครั้งแรก — แตะจำนวนฟัน` : st.done ? `ค.ร.น. ของ ${a} และ ${b} คือ ${L}` : st.step === 0 ? `ค.ร.น. ของ ${a} และ ${b} คือเท่าใด` : `หมุน ${L} ฟัน เฟืองฟ้าหมุนไปกี่รอบ`,
      hint: st => !st.ready ? `จำนวนฟันต้องหารด้วย ${a} และ ${b} ลงตัวทั้งคู่ และน้อยที่สุด` : st.step === 0 ? `พหุคูณร่วมที่น้อยที่สุดของ ${a} และ ${b}` : `${L} ÷ ${a}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const t = st.t;
        s += `<path d="M${cxA} ${cy - rA - 22} l-7 -12 h14Z M${cxB} ${cy - rB - 22} l-7 -12 h14Z" fill="#7890AC"/>` + ad1T(cxA, cy - rA - 38, 'จุดเริ่ม', { s: 11, c: '#7890AC', th: 1 }) + ad1T(cxB, cy - rB - 38, 'จุดเริ่ม', { s: 11, c: '#7890AC', th: 1 });
        s += gear(cxA, rA, a, '#A8CAEB', '#245A9C', 'k6b-ga', t / a * 360) + gear(cxB, rB, b, '#FFD6B0', '#B85A1E', 'k6b-gb', -t / b * 360);
        s += ad1T(cxA, cy + rA + 24, `${a} ฟัน`, { s: 14, c: '#245A9C', th: 1 }) + ad1T(cxB, cy + rB + 24, `${b} ฟัน`, { s: 14, c: '#B85A1E', th: 1 });
        if (t) { const okA = t % a === 0, okB = t % b === 0; s += ad1T(212, 300, `หมุน ${t} ฟัน: ฟ้า ${okA ? `${t / a} รอบพอดี ✓` : `ไม่ครบรอบ ✗`} · ส้ม ${okB ? `${t / b} รอบพอดี ✓` : `ไม่ครบรอบ ✗`}`, { s: 13, c: okA && okB ? '#1E9C70' : '#C2185B', th: 1 }); }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, 'หมุนกี่ฟัน?', 15, '#5B3FB8');
        C.forEach((v, q) => { s += k6bBtn('g' + v, 418, 104 + q * 50, 158, 42, `หมุน ${v} ฟัน`, '#3D7CC9', 15, st.ready && v === L); });
        if (st.ready) s += k5Line(497, 312, 'กลับมาพร้อมกัน!', 12.5, '#1E9C70');
        return s; },
      after(svg, st) { if (!st.anim) return; st.anim = false; const go = (sel, to) => { const el = svg.querySelector(sel); if (el && el.animate) try { el.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${to}deg)` }], { duration: 1300, easing: 'ease-in-out' }); } catch (e) { /* ไม่มี Web Animations */ } }; go('.k6b-ga', st.t / a * 360); go('.k6b-gb', -st.t / b * 360); },
      tap(id, st) { if (st.ready) return; const t = +id.slice(1); st.t = t; st.anim = true; k5Mk(st);
        if (t % a || t % b) return { bad: `${t % a ? `${t} ÷ ${a} ไม่ลงตัว เฟืองฟ้ายังไม่ครบรอบ` : `${t} ÷ ${b} ไม่ลงตัว เฟืองส้มยังไม่ครบรอบ`} — ต้องหารลงตัวทั้งคู่` };
        if (t !== L) return { bad: `${t} ฟัน กลับมาพร้อมกันจริง แต่ยังไม่ใช่ครั้งแรก ลองจำนวนที่น้อยกว่านี้` };
        st.ready = true; sfx.pop && sfx.pop(8); },
      key: () => 'g' + L, solve(st) { st.t = L; st.ready = true; },
      steps: [k6bO(L, [a * b === L ? 2 * L : a * b, L - a, k5G(a, b), L + b]), k6bO(L / a, [L / b, a, b, L / a + 1])], dots: () => [], doneMsg: () => `ถูกต้อง! ค.ร.น. ของ ${a} และ ${b} = ${L} (ฟ้า ${L / a} รอบ ส้ม ${L / b} รอบ)` }; },

  /* 7208 หอคอยลูกปัด */
  c6xTower: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[12, 18], [8, 12], [20, 30], [18, 24]], [[24, 36], [40, 60], [36, 48], [30, 45]], [[72, 120], [60, 90], [84, 126], [36, 60]]][lv]), A = k6Pf(a), B = k6Pf(b), L = k5L(a, b), H = k5G(a, b);
    const P = [...new Set([...A, ...B])].sort((x, y) => x - y), ca = p => A.filter(q => q === p).length, cb = p => B.filter(q => q === p).length, LF = P.flatMap(p => Array(Math.max(ca(p), cb(p))).fill(p));
    const S = [k6bO(L, [a * b === L || a * b > 999 ? L * 2 : a * b, H, L / P[0], L + H])]; if (lv) S.push(k6bO(H, [L, H * 2, H === P[0] ? H + 1 : P[0], a * b / L === H ? H + P[0] : a * b / L]));
    const cw = 330 / P.length;
    return { ready: false, init(st) { st.ch = {}; st.last = 0; },
      ask: st => !st.ready ? `ค.ร.น. ต้องมีลูกปัดพอสร้างได้ทั้ง ${a} และ ${b} — จำนวนเฉพาะแต่ละตัว แตะกองที่สูงกว่า` : st.done ? `ค.ร.น. = ${k6Mul(LF)} = ${L}` : st.step === 0 ? `ค.ร.น. ของ ${a} และ ${b} คือเท่าใด` : 'ถ้าเลือกกองที่เตี้ยกว่าทุกกอง จะได้ ห.ร.ม. เท่าใด',
      hint: st => { const p = P.find(q => !st.ch[q]); return !st.ready ? `ลูกปัด ${p}: ${a} มี ${ca(p)} ลูก ${b} มี ${cb(p)} ลูก เลือกกองที่มากกว่า` : st.step === 0 ? k6Mul(LF) : k6Mul(k6Pf(H)) || '1'; },
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), got = P.filter(p => st.ch[p]).flatMap(p => Array(st.ch[p] === 'a' ? ca(p) : cb(p)).fill(p));
        s += ad1T(44, 88, 'ค.ร.น. =', { s: 15, c: '#1E9C70', a: 'start', th: 1 }); got.forEach((p, q) => { s += k6Bead(124 + q * 26, 82, p, 11); });
        P.forEach((p, k) => { const cx = 46 + cw * k + cw / 2; s += ad1T(cx, 120, `ลูกปัด ${p}`, { s: 13, c: '#5B3FB8', th: 1 });
          [['a', -26, ca(p), '#3D7CC9', a], ['b', 26, cb(p), '#E07B39', b]].forEach(([sd, dx, c, col, num]) => { const x = cx + dx, ch = st.ch[p], on = ch === sd, off = ch && ch !== sd;
            s += `<g${st.ready || ch ? '' : ` data-t="t${p}${sd}" class="ad1-tap"`}><rect x="${x - 21}" y="138" width="42" height="132" rx="10" fill="${on ? '#FFF6D6' : '#F6FAFF'}" fill-opacity="${off ? .4 : 1}" stroke="${on ? '#E5A92E' : '#D3DFEA'}" stroke-width="${on ? 3 : 1.5}"/>`;
            for (let q = 0; q < c; q++) s += `<g opacity="${off ? .35 : 1}" class="${on && J && p === st.last ? 'k5-pop' : ''}">${k6Bead(x, 254 - q * 28, p, 12)}</g>`;
            if (!c) s += ad1T(x, 258, '0', { s: 14, c: '#A9B6C6' });
            s += `</g>` + ad1T(x, 292, num, { s: 14, c: col }); }); });
        s += k6Panel(['เลือกกองที่สูงกว่า', `${a} = ${k6Mul(A)}`, `${b} = ${k6Mul(B)}`, '', st.ready ? `ค.ร.น. = ${k6Mul(LF)}` : 'กองเตี้ยกว่า → ห.ร.ม.', st.ready && st.done ? `= ${L}` : ''], { s: [14, 12.5, 12.5, 12, LF.length > 5 ? 11.5 : 13, 15], c: [0, '#245A9C', '#B85A1E', 0, st.ready ? '#1E9C70' : '#7890AC', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready) return; const p = +id.slice(1, -1), sd = id.slice(-1); if (st.ch[p]) return; const mine = sd === 'a' ? ca(p) : cb(p), oth = sd === 'a' ? cb(p) : ca(p);
        if (mine < oth) return { bad: `ลูกปัด ${p}: ${sd === 'a' ? b : a} มี ${oth} ลูก มากกว่า — ค.ร.น. ต้องมี ${p} พอสำหรับทั้งสองจำนวน จึงเลือกกองที่สูงกว่า` };
        st.ch[p] = sd; st.last = p; k5Mk(st); sfx.pop && sfx.pop(Object.keys(st.ch).length + 4); if (P.every(q => st.ch[q])) st.ready = true; },
      key: st => { const p = P.find(q => !st.ch[q]); return 't' + p + (ca(p) >= cb(p) ? 'a' : 'b'); }, solve(st) { P.forEach(p => { st.ch[p] = ca(p) >= cb(p) ? 'a' : 'b'; }); st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ค.ร.น. = ${k6Mul(LF)} = ${L}${lv ? ` · ห.ร.ม. = ${H}` : ''}` }; },

  /* 7209 หิมะบังตั้งหาร ค.ร.น. */
  c6xSnowL: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[[12, 18], [8, 20], [15, 25], [16, 24], [10, 14]], [[24, 36], [18, 30], [20, 32], [28, 42]], [[4, 6, 10], [6, 8, 12], [6, 9, 15], [8, 12, 18], [10, 12, 15]]][lv]), L = k6bL3(N);
    const nxt = R => [2, 3, 5, 7].find(p => R.filter(v => v % p === 0).length >= 2), D = [], R = [N]; for (let p = nxt(N); p; p = nxt(R[R.length - 1])) { D.push(p); R.push(R[R.length - 1].map(v => v % p ? v : v / p)); }
    const cells = []; R.forEach((row, i) => { if (!i) return; cells.push({ k: 'd', i: i - 1, v: D[i - 1] }); row.forEach((v, j) => cells.push({ k: 'n', i, j, v, pull: R[i - 1][j] % D[i - 1] !== 0 })); });
    const qs = cells.filter(c => c.k === 'n' && !c.pull), pl = cells.filter(c => c.pull), dv = cells.filter(c => c.k === 'd');
    let B = lv === 0 ? shuffle(qs).slice(0, 2) : lv === 1 ? [pick(dv), ...shuffle(qs).slice(0, 2)] : [...(pl.length ? [pick(pl)] : [pick(dv)]), ...shuffle(qs).slice(0, 2)];
    B = B.filter((c, k, A) => A.indexOf(c) === k).sort((x, y) => x.i - y.i || (x.k === 'd' ? -1 : y.k === 'd' ? 1 : x.j - y.j));
    const FR = R[R.length - 1].filter(v => v > 1), LS = k6Mul([...D, ...FR]);
    const S = [...B.map(c => c.k === 'd' ? k6bO(c.v, [2, 3, 5, 7].filter(p => p !== c.v)) : c.pull ? k6bO(c.v, [c.v / k5G(c.v, D[c.i - 1]) === c.v ? (c.v > 2 ? c.v - 1 : c.v + 2) : c.v / k5G(c.v, D[c.i - 1]), Math.floor(c.v / D[c.i - 1]) || c.v + 1, c.v + D[c.i - 1], 1]) : k6bO(c.v, [R[c.i - 1][c.j], c.v + 1, c.v * D[c.i - 1] * D[c.i - 1], c.v > 2 ? c.v - 1 : c.v + 2])),
      k6bO(L, [D.reduce((x, y) => x * y, 1), N.reduce((x, y) => x * y, 1) > 999 ? L * 3 : N.reduce((x, y) => x * y, 1), L * 2, k6bG3(N) === 1 ? L + D[0] : k6bG3(N)])];
    const cw = N.length > 2 ? 72 : 92, x0 = N.length > 2 ? 104 : 132, rh = Math.min(42, 196 / R.length), y0 = 102;
    return { ready: true,
      ask: st => st.done ? `ค.ร.น. = ${LS} = ${L}` : st.step < B.length ? `ตั้งหารสั้นหา ค.ร.น. ของ ${N.join(', ')} — ช่องหิมะที่ ${st.step + 1} (กรอบเหลือง) คือจำนวนใด` : `ค.ร.น. ของ ${N.join(', ')} คือเท่าใด`,
      hint: st => { const c = B[st.step]; if (!c) return 'คูณตัวหารด้านซ้ายทั้งหมด กับจำนวนแถวล่างทุกตัว'; if (c.k === 'd') return `แถวบน ${R[c.i].join(', ')} → แถวล่าง ${R[c.i + 1].join(', ')} หารด้วยจำนวนใด`; return c.pull ? `${R[c.i - 1][c.j]} หารด้วย ${D[c.i - 1]} ไม่ลงตัว จึงดึงลงมาเหมือนเดิม` : `${R[c.i - 1][c.j]} ÷ ${D[c.i - 1]} = ${c.v}`; },
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), hid = c => { const k = B.indexOf(c); return k >= 0 && st.step <= k && !st.done; }, cur = B[st.step];
        const cell = (c, x, y, sz, col) => { if (!hid(c)) return ad1T(x, y, c.v, { s: sz, c: B.includes(c) ? '#1E9C70' : col }); const on = c === cur; return `<g class="${on ? 'k5-glow' : ''}"><ellipse cx="${x}" cy="${y - 8}" rx="25" ry="17" fill="#fff" stroke="${on ? '#E5A92E' : '#C7D6E6'}" stroke-width="${on ? 3.5 : 2}"/><circle cx="${x - 12}" cy="${y - 16}" r="8" fill="#fff"/><circle cx="${x + 10}" cy="${y - 18}" r="9" fill="#fff"/>${ad1T(x, y - 2, on ? '?' : '❄', { s: on ? 18 : 14, c: on ? '#B5850F' : '#9CC3E6' })}</g>`; };
        R.forEach((row, i) => { const y = y0 + i * rh; row.forEach((v, j) => { const c = i ? cells.find(z => z.k === 'n' && z.i === i && z.j === j) : { v }; s += cell(c, x0 + 30 + j * cw, y, 22, '#2B2550'); });
          if (i < D.length) s += cell(cells.find(z => z.k === 'd' && z.i === i), x0 - 18, y, 22, '#C2185B') + `<path d="M${x0} ${y - 24} V${y + 10} H${x0 + 30 + (row.length - 1) * cw + 30}" fill="none" stroke="#2B2550" stroke-width="2.5"/>`; });
        const ay = Math.min(302, y0 + R.length * rh + 6); s += ad1T(212, ay, st.step >= B.length ? `ค.ร.น. = ${LS} = ${st.done ? L : '?'}` : 'ค.ร.น. = ตัวหาร × แถวล่างทุกตัว', { s: st.step >= B.length ? 15 : 13, c: st.step >= B.length ? '#1E9C70' : '#7890AC', th: st.step < B.length });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, 'กติกาตั้งหาร ค.ร.น.', 14, '#5B3FB8') + k5Line(497, 116, 'หารได้อย่างน้อย', 13) + k5Line(497, 136, '2 จำนวน', 13) + k5Line(497, 166, 'ตัวที่หารไม่ลงตัว', 13, '#C2185B') + k5Line(497, 186, 'ดึงลงมาเหมือนเดิม', 13, '#C2185B') + k5Line(497, 220, `เติมแล้ว ${Math.min(st.step, B.length)} จาก ${B.length} ช่อง`, 13, '#245A9C');
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ค.ร.น. = ${LS} = ${L}` }; },

  /* 7210 ทุ่งหิมะพื้นที่เท่ากัน */
  c6xArea: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[4, 6], [6, 8], [6, 9], [4, 10]], [[8, 12], [9, 12], [10, 15], [12, 16]], [[12, 18], [8, 20], [10, 25], [14, 21]]][lv]), H = k5G(a, b), L = k5L(a, b), P = a * b;
    const T = lv < 2 ? L : b, cand = shuffle([T, ...shuffle((lv < 2 ? [a + b, L + H, L - H, L + a, L * 2] : [b + H, b - H, L - a, L / 2, b + a]).filter((v, i, A) => v > 0 && v !== T && Number.isInteger(v) && A.indexOf(v) === i)).slice(0, 3)]);
    const S = lv === 0 ? [k6bO(P, [P + H, H + L, a + b, P * 2])] : lv === 1 ? [k6bO('a × b ÷ ห.ร.ม.', ['a × b × ห.ร.ม.', 'a + b − ห.ร.ม.', 'a × b ÷ 2'])] : [k6bO(L / a, [L / b, H, L / a + 1, a / H])];
    if (lv === 1) S[0] = { ans: `${a} × ${b} ÷ ${H}`, opts: shuffle([`${a} × ${b} ÷ ${H}`, `${a} × ${b} × ${H}`, `${a} + ${b} − ${H}`, `${a} × ${b} ÷ 2`]) };
    return { ready: false, init(st) { st.c = 0; },
      ask: st => !st.ready ? (lv < 2 ? `แปลงซ้าย ${a} × ${b} แปลงขวากว้าง ${H} (ห.ร.ม.) — แตะความยาวที่ทำให้พื้นที่เท่ากัน` : `ห.ร.ม. ${H} × ค.ร.น. ${L} = ${a} × ? — แตะความยาวของแปลงซ้าย`) : st.done ? (lv < 2 ? `ค.ร.น. ของ ${a} และ ${b} คือ ${L}` : `จำนวนที่สองคือ ${b}`) : lv === 0 ? `ห.ร.ม. × ค.ร.น. = ${H} × ${L} เท่ากับเท่าใด` : lv === 1 ? `ถ้ารู้ ห.ร.ม. ค.ร.น. ของ ${a} และ ${b} หาได้จากข้อใด` : `ค.ร.น. ÷ ${a} เท่ากับเท่าใด`,
      hint: st => !st.ready ? (lv < 2 ? `พื้นที่ซ้าย ${a} × ${b} = ${P} → ${P} ÷ ${H}` : `${H} × ${L} = ${H * L} → ${H * L} ÷ ${a}`) : lv === 0 ? `${a} × ${b}` : lv === 1 ? 'ห.ร.ม. × ค.ร.น. = a × b' : `${L} ÷ ${a}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), c = st.c, lw = lv < 2 ? b : (c || b), rw = lv < 2 ? (c || L) : L, maxW = Math.max(b, L, ...cand), u = Math.min(232 / maxW, 168 / Math.max(a, H));
        const rect = (x, w, h, f, stc, cls, grid, dash) => { let g = `<rect class="${cls}" x="${x}" y="76" width="${(w * u).toFixed(1)}" height="${(h * u).toFixed(1)}" fill="${f}" stroke="${stc}" stroke-width="2.5" ${dash ? 'stroke-dasharray="6 4"' : ''}/>`; if (grid && u >= 8) { for (let k = 1; k < w; k++) g += `<path d="M${(x + k * u).toFixed(1)} 76 v${(h * u).toFixed(1)}" stroke="#fff" stroke-width="1"/>`; for (let k = 1; k < h; k++) g += `<path d="M${x} ${(76 + k * u).toFixed(1)} h${(w * u).toFixed(1)}" stroke="#fff" stroke-width="1"/>`; } return g; };
        const lUnk = lv === 2 && !c, rUnk = lv < 2 && !c;
        s += ad1T(44, 60, lv < 2 ? `แปลง ${a} × ${b}` : `แปลง ${a} × ?`, { s: 15, c: '#245A9C', a: 'start', th: 1 }) + ad1T(314, 60, `แปลง ห.ร.ม. ${H} × ${lv < 2 ? '?' : 'ค.ร.น. ' + L}`, { s: 15, c: '#B85A1E', a: 'start', th: 1 });
        s += lUnk ? rect(44, Math.min(b, 10), a, '#EAF3FC', '#3D7CC9', '', false, true) + ad1T(44 + Math.min(b, 10) * u / 2, 76 + a * u / 2 + 6, '?', { s: 26, c: '#3D7CC9' }) : rect(44, lw, a, '#A8CAEB', '#245A9C', J && lv === 2 ? 'k5-growx' : '', true);
        s += rUnk ? rect(314, Math.min(L, 10), H, '#FFF1E6', '#E07B39', '', false, true) + ad1T(314 + Math.min(L, 10) * u / 2, 76 + H * u / 2 + 6, '?', { s: 22, c: '#E07B39' }) : rect(314, rw, H, '#FFD6B0', '#B85A1E', J && lv < 2 ? 'k5-growx' : '', true);
        const PL = a * lw, PR = H * rw; if (c) s += ad1T(300, 262, `ซ้าย ${a} × ${lw} = ${PL}   ${PL === PR ? '=' : '≠'}   ขวา ${H} × ${rw} = ${PR}`, { s: 15, c: PL === PR ? '#1E9C70' : '#C2185B', th: 1 });
        if (!st.ready) cand.forEach((v, q) => { s += bvlBtn('w' + v, 60 + q * 124, 274, 108, 38, `ยาว ${v}`, '#3D7CC9', 15); });
        else s += ad1T(300, 298, lv < 2 ? `พื้นที่เท่ากัน! ห.ร.ม. × ค.ร.น. = ${a} × ${b}` : `พื้นที่เท่ากัน! ${a} × ${b} = ${H} × ${L}`, { s: 15, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); st.c = v; k5Mk(st); const PL = lv < 2 ? P : a * v, PR = lv < 2 ? H * v : H * L;
        if (PL !== PR) return { bad: `ซ้าย ${fmt(PL)} ขวา ${fmt(PR)} พื้นที่ไม่เท่ากัน` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'w' + T, solve(st) { st.c = T; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${H} × ${L} = ${a} × ${b} = ${P}` }; },

  /* 7211 ปูกระเบื้องลานน้ำแข็ง */
  c6xTile: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[12, 18], [8, 12], [10, 15], [12, 16]], [[24, 36], [20, 30], [18, 24], [16, 40]], [[36, 48], [42, 56], [30, 75], [45, 60]]][lv]), H = k5G(a, b), n = (a / H) * (b / H);
    const dvs = k6hDiv(H).filter(d => d > 1 && d < H), cand = shuffle([H, dvs.length ? dvs[dvs.length - 1] : H + 1, ...shuffle([H * 2, H + 1, H + 2, b / 2 > H && b % 2 === 0 && a % (b / 2) ? b / 2 : H * 3].filter(v => v !== H && (a % v || b % v) && v < a)).slice(0, 2)].filter((v, i, A) => A.indexOf(v) === i)).slice(0, 4);
    const S = [k6bO(n, [n + a / H, (a + b) / H, a * b / H, n * 2])]; if (lv === 2) S.unshift(k6bO(b / H, [a / H, H, b / H + 1, b / H * 2]));
    return { ready: false, init(st) { st.c = 0; },
      ask: st => !st.ready ? `ลานน้ำแข็งกว้าง ${a} ยาว ${b} เดซิเมตร ปูกระเบื้องจัตุรัสใหญ่ที่สุดที่ปูได้พอดีไม่ต้องตัด — แตะขนาดกระเบื้อง` : st.done ? `กระเบื้องด้านละ ${H} ดม. ใช้ ${n} แผ่น` : lv === 2 && st.step === 0 ? `ด้านยาว ${b} ดม. ปูได้แถวละกี่แผ่น` : 'ต้องใช้กระเบื้องทั้งหมดกี่แผ่น',
      hint: st => !st.ready ? `ด้านของกระเบื้องต้องหาร ${a} และ ${b} ลงตัว และมากที่สุด (ห.ร.ม.)` : lv === 2 && st.step === 0 ? `${b} ÷ ${H}` : `${a / H} แถว แถวละ ${b / H} แผ่น`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), c = st.c, u = Math.min(326 / b, 196 / a), x0 = 212 - b * u / 2, y0 = 88;
        s += `<rect x="${x0.toFixed(1)}" y="${y0}" width="${(b * u).toFixed(1)}" height="${(a * u).toFixed(1)}" fill="#EAF3FB" stroke="#5C86B8" stroke-width="3"/>` + ad1T(212, y0 - 8, `ยาว ${b} ดม.`, { s: 13, c: '#245A9C', th: 1 }) + ad1T((x0 - 6).toFixed(1), y0 + a * u / 2 + 5, `${a}`, { s: 13, c: '#245A9C', a: 'end' });
        if (c) { const nc = Math.floor(b / c), nr = Math.floor(a / c); let tl = ''; for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) tl += `<rect x="${(x0 + j * c * u + 1).toFixed(1)}" y="${(y0 + i * c * u + 1).toFixed(1)}" width="${(c * u - 2).toFixed(1)}" height="${(c * u - 2).toFixed(1)}" rx="2" fill="${(i + j) % 2 ? '#A8CAEB' : '#CFE1F2'}" stroke="#7FA6CC" stroke-width="1"/>`; s += `<g class="${J ? 'k5-in' : ''}">${tl}</g>`;
          if (b % c) s += `<rect x="${(x0 + nc * c * u).toFixed(1)}" y="${y0}" width="${((b % c) * u).toFixed(1)}" height="${(a * u).toFixed(1)}" fill="#FDEFF3" stroke="#E5487A" stroke-width="2" stroke-dasharray="4 3"/>`;
          if (a % c) s += `<rect x="${x0.toFixed(1)}" y="${(y0 + nr * c * u).toFixed(1)}" width="${(nc * c * u).toFixed(1)}" height="${((a % c) * u).toFixed(1)}" fill="#FDEFF3" stroke="#E5487A" stroke-width="2" stroke-dasharray="4 3"/>`;
          s += ad1T(212, 304, a % c || b % c ? `ด้านละ ${c}: ต้องตัดกระเบื้อง (ส่วนสีชมพู)` : c === H ? `ด้านละ ${c}: ${a / c} แถว แถวละ ${b / c} แผ่น พอดี!` : `ด้านละ ${c}: ปูพอดี แต่ยังเล็กไป`, { s: 13.5, c: a % c || b % c ? '#C2185B' : c === H ? '#1E9C70' : '#B5850F', th: 1 }); }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, 'กระเบื้องด้านละ', 15, '#5B3FB8');
        cand.forEach((v, q) => { s += k6bBtn('s' + v, 418, 104 + q * 50, 158, 42, `${v} ดม.`, '#3D7CC9', 16, st.ready && v === H); });
        if (st.ready) s += k5Line(497, 312, `ห.ร.ม. ของ ${a} และ ${b}`, 12, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); st.c = v; k5Mk(st);
        if (a % v || b % v) return { bad: `${a % v ? a : b} ÷ ${v} ไม่ลงตัว ต้องตัดกระเบื้อง` }; if (v !== H) return { bad: `ด้านละ ${v} ปูได้พอดี แต่ยังไม่ใหญ่ที่สุด` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 's' + H, solve(st) { st.c = H; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ด้านละ ${H} ดม. ใช้ ${a / H} × ${b / H} = ${n} แผ่น` }; },

  /* 7212 ปฏิทินเข้าเวร */
  c6xCal: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[2, 3], [3, 4], [2, 5], [4, 6]], [[6, 8], [4, 10], [6, 9], [5, 6]], [[3, 5], [4, 6], [2, 7], [6, 4]]][lv]), L = k5L(a, b), mo = pick(['มกราคม', 'มีนาคม', 'พฤษภาคม', 'กรกฎาคม', 'สิงหาคม', 'ตุลาคม', 'ธันวาคม']), w0 = rnd(0, 4), nm1 = 'พี่ภูผา', nm2 = 'พี่ใบเตย';
    const S = [k6bO(L, [a * b === L ? L + a : a * b, L + 1, k5G(a, b) === 1 ? a + b : k5G(a, b), L - 1])]; if (lv === 2) S.push(k6bO(1 + 2 * L, [1 + L, 2 * L, 1 + 3 * L > 31 ? 2 * L + 2 : 1 + 3 * L, 2 * L - 1]));
    const onA = d => (d - 1) % a === 0, onB = d => (d - 1) % b === 0;
    return { ready: false, init(st) { st.t = 0; },
      ask: st => !st.ready ? `เดือน${mo} ${nm1}เข้าเวรทุก ${a} วัน ${nm2}เข้าเวรทุก ${b} วัน เข้าเวรพร้อมกันวันที่ 1 — แตะวันที่ที่เข้าเวรพร้อมกันอีกครั้ง` : st.done ? `พร้อมกันอีกครั้งวันที่ ${1 + L}${lv === 2 ? ` และวันที่ ${1 + 2 * L}` : ''}` : st.step === 0 ? `หลังวันที่ 1 อีกกี่วันจึงเข้าเวรพร้อมกันอีกครั้ง` : 'เข้าเวรพร้อมกันครั้งที่ 3 (นับวันที่ 1 เป็นครั้งที่ 1) ตรงกับวันที่เท่าใด',
      hint: st => !st.ready ? 'หาวันที่มีทั้งจุดฟ้าและจุดส้ม' : st.step === 0 ? `ค.ร.น. ของ ${a} และ ${b} (${1 + L} − 1)` : `1 + ${L} + ${L}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), cw = 49, ch = Math.ceil((31 + w0) / 7) > 5 ? 35 : 40, x0 = 41, y0 = 98;
        s += ad1T(212, 77, `เดือน${mo}`, { s: 14, c: '#245A9C', th: 1 }); ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].forEach((t, k) => { s += ad1T(x0 + k * cw + cw / 2, 92, t, { s: 11, c: k === 0 ? '#E5487A' : '#7890AC', th: 1 }); });
        for (let d = 1; d <= 31; d++) { const p = d - 1 + w0, x = x0 + (p % 7) * cw, y = y0 + Math.floor(p / 7) * ch, A2 = onA(d), B2 = onB(d), pick2 = st.t === d, both = A2 && B2 && (st.ready || d === 1);
          s += `<g${st.ready || d === 1 ? '' : ` data-t="d${d}" class="ad1-tap"`}><rect x="${x + 2}" y="${y + 2}" width="${cw - 4}" height="${ch - 4}" rx="7" fill="${both ? '#D9F2E7' : pick2 ? '#FDEFF3' : '#fff'}" stroke="${both ? '#1E9C70' : pick2 ? '#E5487A' : '#D3DFEA'}" stroke-width="${both || pick2 ? 2.5 : 1.2}"/>${ad1T(x + 14, y + 19, d, { s: 13, c: '#1C2D48' })}${A2 ? `<circle cx="${x + 32}" cy="${y + 13}" r="5.5" fill="#3D7CC9"/>` : ''}${B2 ? `<circle cx="${x + 32}" cy="${y + 27}" r="5.5" fill="#E07B39"/>` : ''}</g>`;
          if (both && d > 1 && J) s += `<circle class="k5-pop" cx="${x + cw / 2}" cy="${y + ch / 2}" r="${ch / 2}" fill="none" stroke="#1E9C70" stroke-width="2"/>`; }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + `<circle cx="424" cy="92" r="7" fill="#3D7CC9"/>` + ad1T(438, 97, `${nm1} ทุก ${a} วัน`, { s: 13, c: '#245A9C', a: 'start', th: 1 }) + ad1T(497, 120, `วันที่ ${[1, 1 + a, 1 + 2 * a].join(', ')}, …`, { s: 12, c: '#245A9C', th: 1 });
        s += `<circle cx="424" cy="150" r="7" fill="#E07B39"/>` + ad1T(438, 155, `${nm2} ทุก ${b} วัน`, { s: 13, c: '#B85A1E', a: 'start', th: 1 }) + ad1T(497, 178, `วันที่ ${[1, 1 + b, 1 + 2 * b].join(', ')}, …`, { s: 12, c: '#B85A1E', th: 1 });
        s += k5Line(497, 222, st.ready ? `พร้อมกัน: วันที่ 1, ${1 + L}${1 + 2 * L <= 31 ? ', ' + (1 + 2 * L) : ''}` : 'วันที่ 1 พร้อมกัน', 12.5, '#1E9C70') + k5Line(497, 250, st.ready ? `ห่างกัน ${L} วัน = ค.ร.น.` : 'ครั้งต่อไปวันที่เท่าไร?', 12.5, st.ready ? '#1E9C70' : '#7890AC');
        return s; },
      tap(id, st) { if (st.ready) return; const d = +id.slice(1); st.t = d; k5Mk(st);
        if (!onA(d) || !onB(d)) return { bad: !onA(d) && !onB(d) ? `วันที่ ${d} ไม่มีใครเข้าเวร` : `วันที่ ${d} มีแค่${onA(d) ? nm1 : nm2}เข้าเวร` };
        if (d !== 1 + L) return { bad: `วันที่ ${d} พร้อมกันจริง แต่ยังไม่ใช่ครั้งถัดไป ดูวันที่ก่อนหน้านี้` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'd' + (1 + L), solve(st) { st.t = 1 + L; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ค.ร.น. ของ ${a} และ ${b} = ${L} วัน → วันที่ ${1 + L}` }; },

  /* 7213 ประตู ห.ร.ม. หรือ ค.ร.น. */
  c6xGate: (_i, _b, _m, r) => { const lv = r.lv || 0, typ = ((r.a || 0) + lv) % 2 ? 'l' : 'h', nm = k5Nm();
    const HP = [[[12, 18], [16, 24], [20, 30]], [[24, 36], [18, 27], [30, 45]], [[36, 48], [42, 56], [45, 60]]][lv], LP = [[[4, 6], [6, 8], [6, 9]], [[8, 12], [10, 15], [9, 12]], [[12, 18], [15, 20], [12, 16]]][lv];
    const [a, b] = pick(typ === 'h' ? HP : LP), H = k5G(a, b), L = k5L(a, b), V = typ === 'h' ? H : L, h0 = pick([7, 8, 9]);
    const ST = typ === 'h' ? pick([
      { sc: 'rope', t: `${nm}มีเชือกยาว ${a} ม. และ ${b} ม. ตัดเป็นท่อนยาวเท่ากันให้ยาวที่สุดไม่เหลือเศษ ท่อนละกี่เมตร`, q: 'ตัดได้ทั้งหมดกี่ท่อน', ans: (a + b) / H, w: [H, a / H, (a + b) / H + 1], u: 'ม.' },
      { sc: 'bag', t: `ร้านมีดินสอ ${a} แท่ง ยางลบ ${b} ก้อน จัดใส่ถุงให้ได้มากถุงที่สุด แต่ละถุงเหมือนกันไม่เหลือ ได้กี่ถุง`, q: 'แต่ละถุงมีของรวมกี่ชิ้น', ans: (a + b) / H, w: [H, a / H, b / H], u: 'ถุง' },
      { sc: 'kids', t: `นักเรียนชาย ${a} คน หญิง ${b} คน แบ่งกลุ่มให้มากกลุ่มที่สุด ทุกกลุ่มมีชายเท่ากัน หญิงเท่ากัน ได้กี่กลุ่ม`, q: 'แต่ละกลุ่มมีนักเรียนกี่คน', ans: (a + b) / H, w: [H, a / H, (a + b) / H + 1], u: 'กลุ่ม' }])
      : pick([
      { sc: 'bell', t: `ระฆังใบแรกตีทุก ${a} นาที ใบที่สองตีทุก ${b} นาที ตีพร้อมกันเวลา ${h0}.00 น. อีกกี่นาทีจะตีพร้อมกันอีก`, q: 'จะตีพร้อมกันอีกครั้งเวลาใด', ans: K6B_TM(h0, L), w: [K6B_TM(h0, a * b === L ? L + a : a * b), K6B_TM(h0, H), K6B_TM(h0, L + 10)], u: 'นาที' },
      { sc: 'box', t: `ขนมกล่องเล็กมี ${a} ชิ้น กล่องใหญ่มี ${b} ชิ้น ${nm}ซื้อแบบเดียวกันให้ได้ขนมเท่ากันทั้งสองแบบ น้อยที่สุดได้แบบละกี่ชิ้น`, q: `ต้องซื้อกล่องเล็ก (${a} ชิ้น) กี่กล่อง`, ans: L / a, w: [L / b, a, L / a + 1], u: 'ชิ้น' },
      { sc: 'run', t: `${nm}วิ่งรอบสนามรอบละ ${a} นาที เพื่อนวิ่งรอบละ ${b} นาที ออกจากจุดเดียวกันพร้อมกัน อีกกี่นาทีจะพบกันที่จุดเริ่ม`, q: `เมื่อพบกัน ${nm}วิ่งไปกี่รอบ`, ans: L / a, w: [L / b, a, L / a + 1], u: 'นาที' }]);
    const S = [k6bO(ST.ans, ST.w)], O = shuffle([['h', H], ['l', L]]);
    const scene = sc => { const g = { rope: `<rect x="56" y="104" width="150" height="12" rx="6" fill="#E5487A"/><rect x="56" y="128" width="220" height="12" rx="6" fill="#3D7CC9"/><path d="M120 96 v52 M186 96 v52" stroke="#1C2D48" stroke-width="2" stroke-dasharray="4 3"/>`,
      bag: `<path d="M70 96 h70 l8 56 h-86z M180 96 h70 l8 56 h-86z" fill="#F2D9B3" stroke="#A8743A" stroke-width="2"/>${[0, 1, 2].map(k => `<rect x="${82 + k * 14}" y="104" width="6" height="30" fill="#E5B82E"/><rect x="${192 + k * 14}" y="118" width="12" height="9" rx="3" fill="#E5487A"/>`).join('')}`,
      kids: [0, 1, 2, 3, 4, 5].map(k => `<circle cx="${70 + k * 36}" cy="110" r="10" fill="${k % 2 ? '#E5487A' : '#3D7CC9'}"/><rect x="${62 + k * 36}" y="122" width="16" height="22" rx="6" fill="${k % 2 ? '#F7A1BD' : '#8DB9E6'}"/>`).join(''),
      bell: `<path d="M90 140 q0 -40 30 -44 q30 4 30 44z M200 140 q0 -34 26 -38 q26 4 26 38z" fill="#E5B82E" stroke="#A87A0C" stroke-width="2"/><circle cx="120" cy="146" r="5" fill="#A87A0C"/><circle cx="226" cy="146" r="5" fill="#A87A0C"/>`,
      box: `<rect x="70" y="112" width="60" height="36" rx="5" fill="#8DB9E6" stroke="#245A9C" stroke-width="2"/><rect x="170" y="96" width="100" height="52" rx="6" fill="#FFD6B0" stroke="#B85A1E" stroke-width="2"/>`,
      run: `<ellipse cx="170" cy="122" rx="120" ry="32" fill="none" stroke="#C98A4B" stroke-width="10"/><circle cx="60" cy="122" r="8" fill="#3D7CC9"/><circle cx="74" cy="128" r="8" fill="#E07B39"/>` }; return g[sc]; };
    return { ready: false, init(st) { st.g = ''; },
      ask: st => !st.ready ? `${ST.t} — พาเยติเดินผ่านประตูที่เป็นคำตอบ` : st.done ? `${typ === 'h' ? 'ห.ร.ม.' : 'ค.ร.น.'} = ${V} ${ST.u} · ${ST.q.replace(/กี่.*|เวลาใด/, '').trim()} ${ST.ans}` : ST.q,
      hint: st => !st.ready ? (typ === 'h' ? 'แบ่ง/ตัดให้ “มากที่สุด ยาวที่สุด” ไม่เหลือ ใช้ ห.ร.ม. (คำตอบไม่เกินจำนวนที่น้อยกว่า)' : '“พร้อมกันอีก ซื้อให้เท่ากันน้อยที่สุด” ใช้ ค.ร.น. (คำตอบไม่น้อยกว่าจำนวนที่มากกว่า)') : ST.sc === 'bell' ? `${h0}.00 น. + ${L} นาที` : typ === 'h' ? `${a} ÷ ${H} + ${b} ÷ ${H}` : `${L} ÷ ${a}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 136, '#C9B4F2', '#fff') + scene(ST.sc); const J = k5J(st);
        s += k5Card(300, 40, 260, 116, '#E0D9EE', '#FBF8FF'); const ws = ST.t.split(' '), lines = ['']; ws.forEach(w => { if ((lines[lines.length - 1] + ' ' + w).length > 24) lines.push(w); else lines[lines.length - 1] += (lines[lines.length - 1] ? ' ' : '') + w; }); lines.slice(0, 6).forEach((t, k) => { s += k5Line(430, 58 + k * 18, t, 12, '#2B2550'); });
        O.forEach(([k, v], q) => { const x = 130 + q * 220, on = st.g === k, ok = st.ready && k === typ; s += `<g${st.ready ? '' : ` data-t="${k}" class="ad1-tap"`}><path d="M${x} 312 V214 a50 50 0 0 1 100 0 V312Z" fill="${ok ? '#D9F2E7' : on ? '#FDEFF3' : '#A8CAEB'}" stroke="${ok ? '#1E9C70' : on ? '#E5487A' : '#245A9C'}" stroke-width="3"/>${ad1T(x + 50, 250, v, { s: 30, c: ok ? '#1E9C70' : '#1C2D48' })}${ad1T(x + 50, 280, ST.u, { s: 14, c: '#245A9C', th: 1 })}</g>`; });
        s += k6Yeti(st.ready ? (130 + O.findIndex(o => o[0] === typ) * 220 + 50) : 300, st.ready ? 196 : 292, .7, '#FFFFFF', st.ready && J ? ' class="k5-in"' : ' class="p1-bob"');
        if (st.ready) s += ad1T(300, 330, `ใช้ ${typ === 'h' ? 'ห.ร.ม.' : 'ค.ร.น.'} ของ ${a} และ ${b} = ${V}`, { s: 13, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; st.g = id; k5Mk(st); if (id !== typ) return { bad: typ === 'h' ? `เรื่องนี้แบ่ง/ตัดให้มากที่สุดหรือยาวที่สุด ใช้ ห.ร.ม. = ${H} (ค.ร.น. ${L} ใหญ่เกินจำนวนที่มี)` : `เรื่องนี้หาเมื่อพร้อมกันอีก/น้อยที่สุดที่เท่ากัน ใช้ ค.ร.น. = ${L} (ห.ร.ม. ${H} น้อยกว่า ${Math.max(a, b)} ยังไม่ครบรอบ)` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => typ, solve(st) { st.g = typ; st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! ${typ === 'h' ? 'ห.ร.ม.' : 'ค.ร.น.'} ของ ${a} และ ${b} = ${V} → ${ST.ans}` }; },

  /* 7214 ปีนยอดเขาหลายขั้นตอน */
  c6xClimb: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm(), h0 = pick([7, 8, 9]); let L1, P;
    if (lv === 0) { const [a, b] = pick([[12, 18], [16, 24], [20, 30], [18, 27]]), H = k5G(a, b); L1 = [`${nm}มีริบบิ้นยาว ${a} ซม. และ ${b} ซม. ตัดเป็นท่อนยาวเท่ากันให้ยาวที่สุดไม่เหลือเศษ`, 'ตัดได้ทั้งหมดกี่ท่อน'];
      P = [['ยาวท่อนละกี่ ซม. (ห.ร.ม.)', H, [k5L(a, b), H / 2 === Math.floor(H / 2) ? H / 2 : H + 1, H * 2]], [`เส้น ${a} ซม. ได้กี่ท่อน`, a / H, [b / H, a / H + 1, H]], [`เส้น ${b} ซม. ได้กี่ท่อน`, b / H, [a / H, b / H + 1, H]], ['รวมทั้งหมดกี่ท่อน', (a + b) / H, [(a + b) / H + 1, a / H * (b / H) === (a + b) / H ? (a + b) / H + 2 : a / H * (b / H), H]]]; }
    else if (lv === 1) { const [a, b] = pick([[6, 8], [8, 12], [6, 10], [9, 12], [10, 15], [12, 18]]), L = k5L(a, b); L1 = [`รถสาย ก ออกทุก ${a} นาที สาย ข ออกทุก ${b} นาที ออกพร้อมกันเวลา ${h0}.00 น.`, 'ออกพร้อมกันครั้งที่สองและครั้งที่สามเวลาใด'];
      P = [['อีกกี่นาทีจึงออกพร้อมกัน (ค.ร.น.)', L, [a * b === L ? L + a : a * b, k5G(a, b) === 1 ? a + b : k5G(a, b), L + 6]], ['ออกพร้อมกันครั้งที่สองเวลาใด', K6B_TM(h0, L), [K6B_TM(h0, L + a), K6B_TM(h0, a * b === L ? L + 10 : a * b), K6B_TM(h0, L - a)]], ['ครั้งที่สามเวลาใด', K6B_TM(h0, 2 * L), [K6B_TM(h0, 3 * L), K6B_TM(h0, L + 1), K6B_TM(h0, 2 * L + a)]]]; }
    else if (r.a % 2) { const [a, b, c] = pick([[24, 36, 48], [30, 45, 60], [18, 30, 42], [20, 30, 50]]), H = k6bG3([a, b, c]); L1 = [`ผ้าสามผืนยาว ${a}, ${b} และ ${c} ซม. ตัดเป็นชิ้นยาวเท่ากันให้ยาวที่สุดไม่เหลือเศษ`, 'ได้ผ้าทั้งหมดกี่ชิ้น'];
      P = [['ยาวชิ้นละกี่ ซม. (ห.ร.ม.)', H, [k5G(a, b) === H ? H * 2 : k5G(a, b), H / 2 === Math.floor(H / 2) ? H / 2 : H + 1, H + 2]], ['ผืนแรกและผืนที่สองรวมกี่ชิ้น', (a + b) / H, [(a + b) / H + 1, a / H, b / H]], ['ทั้งหมดกี่ชิ้น', (a + b + c) / H, [(a + b + c) / H + 1, (a + b) / H, c / H]]]; }
    else { const [a, b, c] = pick([[4, 6, 8], [6, 8, 12], [4, 6, 10], [6, 9, 12]]), L = k6bL3([a, b, c]); L1 = [`ไฟสามดวงกะพริบทุก ${a}, ${b} และ ${c} วินาที กะพริบพร้อมกันตอนเริ่ม`, 'ใน 3 นาทีแรก กะพริบพร้อมกันกี่ครั้ง (ไม่นับตอนเริ่ม)'];
      P = [['อีกกี่วินาทีจึงพร้อมกัน (ค.ร.น.)', L, [a * b * c > 999 ? L * 2 : a * b * c, k5L(a, b) === L ? L + a : k5L(a, b), L + c]], ['3 นาที = กี่วินาที', 180, [300, 120, 360]], ['พร้อมกันกี่ครั้ง', Math.floor(180 / L), [Math.floor(180 / L) + 1, Math.floor(180 / L) - 1 || Math.floor(180 / L) + 2, L]]]; }
    const S = P.map(([, ans, w]) => k6bO(ans, w)), n = P.length, CP = range(0, n).map(k => [k === n ? 300 : 300 + (k % 2 ? 1 : -1) * (1 - k / n) * 210, 300 - k * (182 / n)]);
    return { ready: true,
      ask: st => st.done ? `ถึงยอดเขา! คำตอบ: ${P[n - 1][1]}` : `ขั้นที่ ${st.step + 1}/${n}: ${P[st.step][0]}`,
      hint: st => { const k = Math.min(st.step, n - 1); return `ใช้คำตอบของขั้นก่อนหน้า${k ? ` (${P[k - 1][1]})` : ''} — ${P[k][0]}`; },
      draw(st) { let s = k6Bg(false); const J = k5J(st), k = st.done ? n : st.step;
        s += `<path d="M10 336 L300 100 L590 336Z" fill="#DCE8F5"/><path d="M300 100 L268 126 L284 122 L300 134 L316 122 L332 126Z" fill="#fff"/>` + `<path d="M${CP.map(p => p.join(' ')).join(' L')}" fill="none" stroke="#C98A4B" stroke-width="4" stroke-dasharray="8 6"/>`;
        CP.forEach(([x, y], q) => { const fin = q === n, ok = q < k || (fin && st.done); s += `<g><path d="M${x} ${y} V${y - 34}" stroke="#7890AC" stroke-width="2.5"/><path d="M${x} ${y - 34} l${fin ? 30 : 22} 8 l-${fin ? 30 : 22} 8Z" fill="${fin ? '#FFD84D' : ok ? '#1E9C70' : '#C7D6E6'}"/>${!fin ? ad1T(x, y + 20, ok ? P[q][1] : `ขั้น ${q + 1}`, { s: ok ? 15 : 12, c: ok ? '#1E9C70' : '#7890AC', th: !ok }) : ad1T(x, y + 20, 'ยอดเขา', { s: 13, c: '#B5850F', th: 1 })}</g>`; });
        const [yx, yy] = CP[Math.min(k, n)]; s += k6Yeti(yx, yy - 26, .7, '#FFFFFF', J ? ' class="k5-climb" style="--dy:30px"' : ' class="p1-bob"');
        s += k5Card(30, 22, 540, 66, '#C9B4F2', '#FBF8FF') + k5Line(300, 48, L1[0], L1[0].length > 70 ? 12 : 13.5, '#2B2550') + k5Line(300, 72, L1[1], 13.5, '#C2185B');
        return s; },
      onStep(st) { k5Mk(st); },
      steps: S, dots: () => [], doneMsg: () => `ถึงยอดเขาแล้ว! ${L1[1].replace(/กี่.*|เวลาใด/, '')} ${P[n - 1][1]}` }; }
});
k6Wrap(K6B_KINDS);
k6xPair([[701, 'c6xRain', 'สายรุ้งคู่ตัวประกอบ'], [702, 'c6xPop', 'ปาหิมะจำนวนเฉพาะ'], [703, 'c6xLock', 'ประตูรหัสลูกปัด'], [704, 'c6xLadder', 'บันไดสองข้าง'], [705, 'c6xVennB', 'เวนน์ลูกปัด'], [706, 'c6xFix', 'นักสืบตั้งหาร'], [707, 'c6xGear', 'เฟืองหิมะ'], [708, 'c6xTower', 'หอคอยลูกปัด'], [709, 'c6xSnowL', 'หิมะบังตั้งหาร'], [710, 'c6xArea', 'ทุ่งหิมะพื้นที่เท่ากัน'], [711, 'c6xTile', 'ปูกระเบื้อง'], [712, 'c6xCal', 'ปฏิทินเข้าเวร'], [713, 'c6xGate', 'ประตูสองบาน'], [714, 'c6xClimb', 'ปีนยอดเขา']], LESSONS_P6C1);
