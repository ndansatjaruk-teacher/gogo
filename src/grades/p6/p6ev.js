/* =========================================================
   v427 เกมภาพใหม่ ป.6 บทที่ 5 แบบรูป (ด่าน 791–795) · คำนำหน้า k6v · ชนิดเกม c6v*
   แบบฝึกหัดเสริมท้ายด่านแบบ ป.1: ชุดเดียว 4 รอบ สลับเกมเชาวน์เดิม (c6s*) กับเกมใหม่ (k6xPair ของ p6eb.js)
   791 c6vOdd    บันไดป้ายเลข: แบบรูปเพิ่ม/ลดเท่า ๆ กัน มีป้ายผิด 1 ป้าย แตะหาแล้วแก้
   792 c6vJump   เยติกระโดดไกลขึ้นทีละนิด (ผลต่างเพิ่มขึ้น): แตะธงที่ลงครั้งต่อไป
   793 c6vTree   ต้นไม้แตกกิ่ง (คูณ) / เค้กแบ่งครึ่ง (หาร): แตะให้โตทีละชั้น → ชั้นที่ไกลขึ้น
   794 c6vDots   รูปจุดเรียงเป็นแบบรูป: นับรูปที่ 4 → เลือกกฎ → รูปที่ 10
   795 c6vFence  รั้วหิมะ: ต่อรั้วทีละช่อง นับไม้ → แก้โจทย์ (ยาก: ย้อนหาจำนวนช่อง)
   ไฟล์นี้อยู่หลัง p6ew.js
   ========================================================= */
const K6V_KINDS = ['c6vOdd', 'c6vJump', 'c6vTree', 'c6vDots', 'c6vFence'];
K6V_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));

Object.assign(AD1_GAMES, {
  /* 791 บันไดป้ายเลข หาป้ายผิด */
  c6vOdd: (_i, _b, _m, r) => { const lv = r.lv || 0, d = lv === 0 ? pick([2, 3, 5, 10]) : lv === 1 ? pick([4, 6, 7, 9, 12, 15]) : pick([11, 13, 25, 0.5]), down = Math.random() < (lv ? .5 : .3), n = 7;
    const a0 = down ? (d < 1 ? 9 : d * n + rnd(2, 20)) : (d < 1 ? .5 : rnd(1, 30)), V = range(0, n - 1).map(k => Math.round((a0 + (down ? -1 : 1) * d * k) * 10) / 10), wi = rnd(2, n - 2), right = V[wi];
    const wrong = pick([right + (d < 1 ? 1 : 1), right - (d < 1 ? .2 : 1), right + d * (down ? -1 : 1) / (d >= 2 ? 1 : 1) + (d >= 2 ? 1 : .1)].map(v => Math.round(v * 10) / 10).filter(v => v !== right && v > 0 && !V.includes(v))) || right + 1;
    const W = V.map((v, k) => k === wi ? wrong : v), nx = Math.round((V[n - 1] + (down ? -1 : 1) * d) * 10) / 10, F = v => k5eT(v);
    return { ready: false, init(st) { st.t = -1; },
      ask: st => !st.ready ? `ป้ายบนบันไดเป็นแบบรูป${down ? 'ลดลง' : 'เพิ่มขึ้น'}เท่า ๆ กัน แต่มีป้ายผิด 1 ป้าย — แตะป้ายที่ผิด` : st.done ? `แบบรูป${down ? 'ลด' : 'เพิ่ม'}ทีละ ${F(d)} · ถัดไปคือ ${F(nx)}` : st.step === 0 ? 'ป้ายนี้ที่ถูกต้องคือจำนวนใด' : 'จำนวนถัดไปของแบบรูปคือจำนวนใด',
      hint: st => !st.ready ? `ดูผลต่างของป้ายที่ติดกัน ส่วนใหญ่${down ? 'ลด' : 'เพิ่ม'}ทีละ ${F(d)}` : st.step === 0 ? `${F(V[wi - 1])} ${down ? '−' : '+'} ${F(d)}` : `${F(V[n - 1])} ${down ? '−' : '+'} ${F(d)}`,
      draw(st) { let s = k6Bg(false); const J = k5J(st), w = 76, h = 34;
        for (let k = 0; k < n; k++) { const x = 34 + k * w, y = 290 - k * h - (down ? 0 : 0), yy = down ? 290 - (n - 1 - k) * h : y, isW = k === wi, show = isW && st.ready ? F(right) : F(W[k]), bad = st.t === k && !(isW && st.ready);
          s += `<rect x="${x}" y="${yy}" width="${w}" height="${330 - yy}" fill="#DCE8F5" stroke="#9CB4CC" stroke-width="1.5"/>`;
          s += `<g${st.ready ? '' : ` data-t="s${k}" class="ad1-tap"`}><path d="M${x + w / 2} ${yy} v-16" stroke="#8A5A2B" stroke-width="3"/><rect class="${isW && st.ready && J ? 'k5-pop' : ''}" x="${x + 6}" y="${yy - 54}" width="${w - 12}" height="40" rx="9" fill="${isW && st.ready ? '#D9F2E7' : bad ? '#FDEFF3' : '#fff'}" stroke="${isW && st.ready ? '#1E9C70' : bad ? '#E5487A' : '#C98A4B'}" stroke-width="2.5"/>${ad1T(x + w / 2, yy - 27, show, { s: 18, c: '#1C2D48' })}${isW && st.ready ? ad1T(x + w / 2, yy - 60, `ไม่ใช่ ${F(wrong)}`, { s: 11, c: '#C2185B', th: 1 }) : ''}</g>`; }
        const yk = down ? 290 : 290 - (n - 1) * h, xk = down ? 34 : 34 + (n - 1) * w; s += k6Yeti(xk + w / 2 + (down ? 0 : 0), yk - 80, .6, '#FFFFFF', ' class="p1-bob"');
        if (st.ready) for (let k = 1; k < n; k++) s += ad1T(34 + k * w, (down ? 290 - (n - 1 - k) * h : 290 - k * h) + 24, `${down ? '−' : '+'}${F(d)}`, { s: 12, c: '#1E9C70' });
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); st.t = k; k5Mk(st); if (k !== wi) { const p = k ? W[k] - W[k - 1] : W[1] - W[0]; return { bad: `ป้าย ${F(W[k])} ถูกแล้ว${k ? ` (${F(W[k - 1])} → ${F(W[k])} ${p >= 0 ? 'เพิ่ม' : 'ลด'} ${F(Math.abs(Math.round(p * 10) / 10))})` : ''} — ดูป้ายที่ผลต่างไม่เท่าตัวอื่น` }; } st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 's' + wi, solve(st) { st.t = wi; st.ready = true; },
      steps: [k5eO(F(right), [F(wrong), F(right + d), F(Math.abs(right - d)) || F(right + 2 * d)]), k5eO(F(nx), [F(nx + d), F(V[n - 1]), F(Math.abs(nx - d)) || F(nx + 2 * d)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${V.map(F).join(', ')}, ${F(nx)}` }; },

  /* 792 เยติกระโดดไกลขึ้น */
  c6vJump: (_i, _b, _m, r) => { const lv = r.lv || 0, a0 = rnd(0, 5), d0 = rnd(1, 3), dd = lv === 2 ? 2 : 1, n = lv ? 5 : 4, V = [a0]; for (let k = 0; k < n; k++) V.push(V[k] + d0 + dd * k);
    const nx = V[n] + d0 + dd * n, nx2 = nx + d0 + dd * (n + 1), MX = nx + 6, X = v => 40 + v / MX * 520, C = shuffle([nx, nx - dd, nx + dd, V[n] + (V[n] - V[n - 1])].filter((v, i, A) => A.indexOf(v) === i && v > V[n]));
    return { ready: false, init(st) { st.t = -1; },
      ask: st => !st.ready ? `เยติกระโดดลงที่ ${V.join(', ')} — แต่ละครั้งกระโดดไกลขึ้นทีละ ${dd} ครั้งต่อไปจะลงที่ไหน แตะธง` : st.done ? `ถัดไปคือ ${nx} และ ${nx2}` : 'ถ้ากระโดดต่ออีกครั้ง จะลงที่จำนวนใด',
      hint: st => !st.ready ? `ระยะกระโดด ${V.slice(1).map((v, k) => v - V[k]).join(', ')} → ครั้งต่อไป ${d0 + dd * n}` : `${nx} + ${d0 + dd * (n + 1)}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), y = 220;
        s += `<path d="M36 ${y} H564" stroke="#7890AC" stroke-width="3"/>`; for (let v = 0; v <= MX; v++) s += `<path d="M${X(v).toFixed(1)} ${y - (v % 5 ? 4 : 8)} v${v % 5 ? 8 : 16}" stroke="#9CB4CC" stroke-width="1.5"/>` + (v % 5 === 0 ? ad1T(X(v).toFixed(1), y + 26, v, { s: 11, c: '#7890AC' }) : '');
        V.forEach((v, k) => { if (k) { const a = X(V[k - 1]), b = X(v), h = 20 + (b - a) * .5; s += `<path d="M${a.toFixed(1)} ${y - 6} Q${((a + b) / 2).toFixed(1)} ${(y - h).toFixed(1)} ${b.toFixed(1)} ${y - 6}" fill="none" stroke="#3D7CC9" stroke-width="2.5" stroke-dasharray="5 4"/>` + ad1T(((a + b) / 2).toFixed(1), (y - h / 2 - 6).toFixed(1), `+${v - V[k - 1]}`, { s: 12, c: '#245A9C' }); } s += `<circle cx="${X(v).toFixed(1)}" cy="${y}" r="6" fill="#3D7CC9"/>` + ad1T(X(v).toFixed(1), y + 44, v, { s: 14, c: '#245A9C' }); });
        if (st.ready) { const a = X(V[n]), b = X(nx), h = 20 + (b - a) * .5; s += `<path class="${J ? 'k5-in' : ''}" d="M${a.toFixed(1)} ${y - 6} Q${((a + b) / 2).toFixed(1)} ${(y - h).toFixed(1)} ${b.toFixed(1)} ${y - 6}" fill="none" stroke="#1E9C70" stroke-width="3"/>`; }
        else C.forEach(v => { const x = X(v), hw = Math.min(16, (X(1) - X(0)) * .48); s += k6tDot(`f${v}`, [x, y - 30], Math.min(10, hw)) + `<g data-t="f${v}" class="ad1-tap"><rect x="${(x - hw).toFixed(1)}" y="${y - 74}" width="${(2 * hw).toFixed(1)}" height="74" fill="#fff" fill-opacity=".01"/><path d="M${x.toFixed(1)} ${y} V${y - 58}" stroke="#7890AC" stroke-width="2.5"/><path d="M${x.toFixed(1)} ${y - 58} l22 8 l-22 8z" fill="${st.t === v ? '#E5487A' : '#FFD84D'}"/>${ad1T(x.toFixed(1), y - 64, v, { s: 13, c: '#1C2D48' })}</g>`; });
        s += k6Yeti(X(st.ready ? nx : V[n]), y - 30, .55, '#FFFFFF', st.ready && J ? ' class="k5-in"' : ' class="p1-bob"');
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); st.t = v; k5Mk(st); if (v !== nx) return { bad: `${V[n]} → ${v} กระโดด ${v - V[n]} แต่ครั้งต่อไปต้องกระโดด ${d0 + dd * n}` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'f' + nx, solve(st) { st.t = nx; st.ready = true; },
      steps: [k6bO(nx2, [nx2 - dd, nx + (nx - V[n]), nx2 + dd])], dots: () => [], doneMsg: () => `ถูกต้อง! ${[...V, nx, nx2].join(', ')}` }; },

  /* 793 ต้นไม้แตกกิ่ง / เค้กแบ่งครึ่ง */
  c6vTree: (_i, _b, _m, r) => { const lv = r.lv || 0, div = lv === 2, R = lv === 0 ? 2 : 3, S0 = div ? pick([256, 243, 625]) : 1, RR = div ? (S0 === 256 ? 4 : S0 === 243 ? 3 : 5) : R, val = k => div ? S0 / RR ** k : RR ** k, LV = 4, ask = div ? 4 : 6;
    return { ready: false, init(st) { st.g = 1; },
      ask: st => !st.ready ? (div ? `ลูกบอลหิมะ ${S0} ลูก แบ่งเป็น ${RR} กองเท่า ๆ กันทุกครั้ง — แตะ “แบ่ง” จนถึงครั้งที่ ${LV - 1}` : `ต้นไม้วิเศษ ทุกกิ่งแตกเป็น ${RR} กิ่ง — แตะ “แตกกิ่ง” จนถึงชั้นที่ ${LV}`) : st.done ? (div ? `แบ่งครั้งที่ ${ask} เหลือกองละ ${val(ask)} ลูก` : `ชั้นที่ ${ask} มี ${val(ask - 1)} กิ่ง`) : div ? `ถ้าแบ่งต่อเป็นครั้งที่ ${ask} จะเหลือกองละกี่ลูก` : `ชั้นที่ ${ask} จะมีกี่กิ่ง`,
      hint: st => !st.ready ? `แตะปุ่ม — แต่ละครั้ง${div ? ` ÷ ${RR}` : ` × ${RR}`}` : div ? `${val(LV - 1)} ÷ ${RR}` : `${val(LV - 1)} × ${RR} × ${RR}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        if (!div) { let prev = [[212, 296]]; for (let k = 0; k < st.g; k++) { const y = 296 - (k + 1) * 52, cnt = RR ** k, pts = range(0, cnt - 1).map(i => [52 + (i + .5) * 320 / cnt, y]); if (k) pts.forEach(([x, yy], i) => { const [px, py] = prev[Math.floor(i / RR)]; s += `<path class="${J && k === st.g - 1 ? 'k5-growx' : ''}" d="M${px.toFixed(1)} ${py} L${x.toFixed(1)} ${yy}" stroke="#8A5A2B" stroke-width="${Math.max(1.5, 6 - k * 1.3)}"/>`; }); else s += `<path d="M212 312 L212 ${y}" stroke="#8A5A2B" stroke-width="8"/>`;
            pts.forEach(([x, yy]) => { s += `<circle class="${J && k === st.g - 1 ? 'k5-pop' : ''}" cx="${x.toFixed(1)}" cy="${yy}" r="${Math.max(4, 11 - k * 2.4)}" fill="#4FBF8A"/>`; }); s += ad1T(386, y + 5, cnt, { s: 13, c: '#1E9C70', a: 'end' }); prev = pts; } }
        else { for (let k = 0; k < st.g; k++) { const y = 92 + k * 54, piles = RR ** k, per = val(k); s += ad1T(44, y + 5, k ? `ครั้งที่ ${k}` : 'เริ่ม', { s: 12, c: '#7890AC', a: 'start', th: 1 }); const show = Math.min(piles, 25); for (let i = 0; i < show; i++) s += `<circle class="${J && k === st.g - 1 ? 'k5-pop' : ''}" cx="${(110 + (i + .5) * 260 / show).toFixed(1)}" cy="${y}" r="${Math.max(4, 14 - k * 3)}" fill="#fff" stroke="#7FA6CC" stroke-width="2"/>`; s += ad1T(386, y + 5, `กองละ ${per}`, { s: 12, c: '#245A9C', a: 'end', th: 1 }); } }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, div ? `แบ่ง ÷ ${RR} ทุกครั้ง` : `กิ่ง × ${RR} ทุกชั้น`, 14, '#5B3FB8');
        range(0, st.g - 1).forEach(k => { s += k5Line(497, 116 + k * 24, div ? `${k ? 'ครั้งที่ ' + k : 'เริ่ม'}: ${val(k)}` : `ชั้น ${k + 1}: ${val(k)}`, 13, '#1E9C70'); });
        if (!st.ready) s += bvlBtn('g', 418, 238, 158, 56, div ? 'แบ่ง' : 'แตกกิ่ง', '#3D7CC9', 18); else s += k5Line(497, 270, `ครบ ${LV} ${div ? 'แถว' : 'ชั้น'}แล้ว`, 13, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready || id !== 'g') return; st.g++; k5Mk(st); sfx.pop && sfx.pop(st.g + 3); if (st.g >= LV) st.ready = true; },
      key: () => 'g', solve(st) { st.g = LV; st.ready = true; },
      steps: [div ? k6bO(val(ask), [val(ask - 1), val(ask) * 2, Math.max(1, val(LV - 1) - RR)]) : k6bO(val(ask - 1), [val(ask - 2), val(LV - 1) + RR * 2, (ask) * RR])], dots: () => [], doneMsg: () => div ? `ถูกต้อง! ${range(0, ask).map(val).join(', ')}` : `ถูกต้อง! ${range(0, ask - 1).map(val).join(', ')}` }; },

  /* 794 รูปจุดแบบรูป */
  c6vDots: (_i, _b, _m, r) => { const lv = r.lv || 0, T = pick(lv === 0 ? [['L', 2, 1], ['row2', 2, 0]] : lv === 1 ? [['L', 2, 1], ['T', 3, 1], ['sq', 4, 0]] : [['T', 3, 1], ['sq', 4, 0], ['frame', 4, 4]]), [shape, m, c] = T, f = n => m * n + c, nn = lv === 2 ? 15 : 10;
    const pts = n => { const P = []; if (shape === 'L') { for (let i = 0; i <= n; i++) P.push([0, i]); for (let i = 1; i <= n; i++) P.push([i, n]); } else if (shape === 'row2') { for (let i = 0; i < n; i++) { P.push([i, 0]); P.push([i, 1]); } } else if (shape === 'T') { for (let i = -n; i <= n; i++) P.push([i + n, 0]); for (let i = 1; i <= n; i++) P.push([n, i]); } else if (shape === 'sq') { for (let i = 1; i <= n; i++) { P.push([n, n - i]); P.push([n + i, n]); P.push([n, n + i]); P.push([n - i, n]); } } else { const s2 = n + 1; for (let i = 0; i <= s2; i++) { P.push([i, 0]); P.push([i, s2]); } for (let i = 1; i < s2; i++) { P.push([0, i]); P.push([s2, i]); } } return P; };
    const rule = c ? `${m} × รูปที่ + ${c}` : `${m} × รูปที่`, RW = shuffle([rule, `${m + 1} × รูปที่${c ? ' + ' + (c - 1 || 2) : ''}`, `รูปที่ + ${m + c}`, `${m} × รูปที่ + ${c + 1}`].filter((v, i, A) => A.indexOf(v) === i)).slice(0, 4); if (!RW.includes(rule)) RW[0] = rule;
    return { ready: true,
      ask: st => st.done ? `รูปที่ ${nn} มี ${f(nn)} จุด` : st.step === 0 ? 'รูปที่ 4 มีกี่จุด' : st.step === 1 ? 'จำนวนจุดหาได้จากกฎใด' : `รูปที่ ${nn} มีกี่จุด`,
      hint: st => st.step === 0 ? `รูปละ +${m} จุด: ${f(1)}, ${f(2)}, ${f(3)}, …` : st.step === 1 ? `ลองกับรูปที่ 2: ${f(2)} จุด` : `${m} × ${nn}${c ? ' + ' + c : ''}`,
      draw(st) { let s = k6Bg(false) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), shown = st.step > 0 || st.done ? 4 : 3;
        range(1, shown).forEach(n => { const P = pts(n), mx = Math.max(...P.map(p => p[0])), my = Math.max(...P.map(p => p[1])), g = Math.min(24, 116 / (Math.max(mx, my) + 1)), cx = 30 + n * 130 - 60, x0 = cx - mx * g / 2, y0 = 186 - my * g / 2;
          s += `<g class="${n === 4 && J && st.step === 1 ? 'k5-in' : ''}">${P.map(([x, y]) => `<circle cx="${(x0 + x * g).toFixed(1)}" cy="${(y0 + y * g).toFixed(1)}" r="${(g * .36).toFixed(1)}" fill="${n === 4 ? '#E5A92E' : '#3D7CC9'}"/>`).join('')}</g>` + ad1T(cx, 272, `รูปที่ ${n}`, { s: 14, c: '#245A9C', th: 1 }) + ad1T(cx, 296, `${f(n)} จุด`, { s: 13, c: '#1E9C70', th: 1 }); });
        if (shown < 4) s += ad1T(30 + 4 * 130 - 60, 190, '?', { s: 40, c: '#C9B4F2' }) + ad1T(30 + 4 * 130 - 60, 272, 'รูปที่ 4', { s: 14, c: '#7890AC', th: 1 });
        if (st.step > 1 || st.done) s += ad1T(300, 62, `กฎ: จำนวนจุด = ${rule}`, { s: 15, c: '#5B3FB8', th: 1 });
        return s; },
      onStep(st) { k5Mk(st); },
      steps: [k6bO(f(4), [f(4) + 1, f(3) + 1, f(4) + m]), { ans: rule, opts: RW }, k6bO(f(nn), [m * nn, f(nn) + m, (nn) + m + c])], dots: () => [], doneMsg: () => `ถูกต้อง! จำนวนจุด = ${rule} → รูปที่ ${nn} มี ${f(nn)} จุด` }; },

  /* 795 รั้วหิมะ */
  c6vFence: (_i, _b, _m, r) => { const lv = r.lv || 0, rails = lv === 0 ? 2 : 3, f = n => (n + 1) + rails * n, Q = lv === 2 ? rnd(8, 15) : rnd(10, 20), sticks = f(Q);
    return { ready: false, init(st) { st.n = 1; },
      ask: st => !st.ready ? `รั้วหิมะ: เสา 1 ต้นกับคาน ${rails} อัน ต่อเป็น 1 ช่อง — แตะ “ต่อรั้ว” ทีละช่องจนครบ 4 ช่อง แล้วดูจำนวนไม้` : st.done ? (lv === 2 ? `ได้รั้ว ${Q} ช่อง` : `รั้ว ${Q} ช่อง ใช้ไม้ ${sticks} อัน`) : lv === 2 ? `มีไม้ ${sticks} อัน ทำรั้วได้กี่ช่อง` : `รั้ว ${Q} ช่อง ใช้ไม้ทั้งหมดกี่อัน`,
      hint: st => !st.ready ? 'แตะปุ่มต่อรั้ว' : lv === 2 ? `แต่ละช่องเพิ่ม ${rails + 1} อัน: (${sticks} − 1) ÷ ${rails + 1}` : `ช่องละ ${rails + 1} อัน + เสาแรก 1 ต้น: ${rails + 1} × ${Q} + 1`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), n = st.n, w = Math.min(70, 320 / n), x0 = 212 - n * w / 2;
        for (let k = 0; k <= n; k++) s += `<rect class="${J && k === n ? 'k5-in' : ''}" x="${(x0 + k * w - 4).toFixed(1)}" y="120" width="8" height="130" rx="3" fill="#C98A4B"/>`;
        for (let k = 0; k < n; k++) for (let q = 0; q < rails; q++) s += `<rect class="${J && k === n - 1 ? 'k5-growx' : ''}" x="${(x0 + k * w + 4).toFixed(1)}" y="${142 + q * (90 / rails)}" width="${(w - 8).toFixed(1)}" height="7" rx="3" fill="#E0B07A"/>`;
        s += `<path d="M40 252 H384" stroke="#fff" stroke-width="6"/>` + ad1T(212, 290, `${n} ช่อง ใช้ไม้ ${f(n)} อัน`, { s: 16, c: '#245A9C', th: 1 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, 'ตารางแบบรูป', 14, '#5B3FB8');
        range(1, n).forEach(k => { s += k5Line(497, 114 + k * 22 - 22, `${k} ช่อง → ${f(k)} อัน`, 13, k === n ? '#1E9C70' : '#2B2550'); });
        if (!st.ready) s += bvlBtn('a', 418, 238, 158, 56, 'ต่อรั้ว', '#3D7CC9', 18); else s += k5Line(497, 230, `เพิ่มช่องละ ${rails + 1} อัน`, 13, '#C2185B');
        return s; },
      tap(id, st) { if (st.ready || id !== 'a') return; st.n++; k5Mk(st); sfx.pop && sfx.pop(st.n + 3); if (st.n >= 4) st.ready = true; },
      key: () => 'a', solve(st) { st.n = 4; st.ready = true; },
      steps: [lv === 2 ? k6bO(Q, [Math.floor(sticks / (rails + 1)) === Q ? Q + 1 : Math.floor(sticks / (rails + 1)), Math.round(sticks / rails), Q - 1]) : k6bO(sticks, [(rails + 1) * Q, sticks + 1, (rails + 2) * Q])], dots: () => [], doneMsg: () => `ถูกต้อง! ไม้ = ${rails + 1} × ช่อง + 1 → ${Q} ช่อง ใช้ ${sticks} อัน` }; }
});
k6Wrap(K6V_KINDS);
k6xPair([[791, 'c6vOdd', 'บันไดหาป้ายผิด'], [792, 'c6vJump', 'เยติกระโดดไกลขึ้น'], [793, 'c6vTree', 'ต้นไม้แตกกิ่ง'], [794, 'c6vDots', 'รูปจุดแบบรูป'], [795, 'c6vFence', 'รั้วหิมะ']], LESSONS_P6C5);
