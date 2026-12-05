/* =========================================================
   v356 (ผู้ใช้ขอ จากเอกสารออกแบบ 8 ด่าน + “ทำให้เป็นการเคลื่อนไหว”): แบบฝึกหัดเสริม ป.1 บทที่ 3 เมืองลบเลข (ด่าน 31–38)
   ใช้โครง Q.addPlay ของ p1ax.js (ลงทะเบียนเกมใน AD1_GAMES + ตัวสุ่มเลขใน AD1_GEN) · ตัวตั้งไม่เกิน 10 · สุ่มใหม่ทุกครั้ง
   31 เก็บแอปเปิล (แตะให้แอปเปิลบินไปหากระต่าย · ระดับ 1 ลงมือ → 2 ดูภาพ → 3 ตัวเลขล้วน)
   32 ศึกชิงความต่าง (แตะจับคู่ 1 ต่อ 1 เส้นค่อย ๆ ลาก → กลุ่มไหนมากกว่า → มากกว่ากี่ตัว)
   33 โรงงานครอบครัวตัวเลข (เติม 4 ประโยค บวก 2 ลบ 2 · ผิดแล้วเห็นแถบส่วนย่อย–ส่วนรวม)
   34 หาสมบัติที่หายไป (ทั้งหมด w เห็นช่องหนึ่ง → ช่องที่ปิด · ถูกแล้วฝาเลื่อนเปิด)
   35 กบกระโดดย้อนกลับ (แตะ “กระโดด” กบกระโดดถอยทีละช่อง · ระดับ 3 คิดเอง)
   36 ซ่อมหุ่นยนต์ (a − b = ☐ · a − ☐ = c · ☐ − b = c · ถูกแล้วหุ่นยนต์เดิน)
   37 หนึ่งวันของนักผจญภัย (บอลลูนลอยหนี ปลาว่ายออก นกบินมา → เลือกบวก/ลบ → ตอบ)
   38 นักสืบ (โจทย์มีข้อมูลหลอก → เลือกตัวเลข เครื่องหมาย ตัวเลข → ตอบ → กุญแจหมุนปลดล็อก)
   ตอบผิดครั้งแรก = ภาพ/เลขนับช่วย · ครั้งที่สอง = คำใบ้วิธีคิดทีละขั้น · ไฟล์นี้อยู่หลัง p1ax.js ก่อน app/lessons.js
   ========================================================= */
const SX_K = '#3A3366';
const sxT = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 22}" font-weight="800" fill="${o.c || '#2B2550'}"${o.th ? '' : ' style="font-family:var(--font-num)"'}>${s}</text>`;
const sxApple = (x, y) => sk1C(x, y, 15, '#F25C6B', SX_K, 2) + `<path d="M${x} ${y - 15} q2 -7 6 -9" stroke="#6B4A2B" stroke-width="2.6" fill="none"/>` + sk1E(x + 7, y - 17, 6, 3.4, '#4CC48A') + sk1E(x - 5, y - 5, 4, 6, '#fff').replace('fill=', 'opacity=".45" fill=');
const sxRabbit = (x, y, k = 1) => sk1G(x, y, k, `<ellipse cx="-8" cy="-34" rx="7" ry="17" fill="${HFX.f('#FFFFFF', 'r')}" stroke="${SX_K}" stroke-width="2"/><ellipse cx="8" cy="-34" rx="7" ry="17" fill="${HFX.f('#FFFFFF', 'r')}" stroke="${SX_K}" stroke-width="2"/>` + sk1E(0, 6, 20, 16, '#FFFFFF', SX_K, 2.2) + sk1C(0, -12, 17, '#FFFFFF', SX_K, 2.2) + sk1C(-6, -14, 2.4, SX_K, 'none', 0) + sk1C(6, -14, 2.4, SX_K, 'none', 0) + sk1C(0, -7, 2.6, '#F07A9A', 'none', 0) + sk1E(-11, -6, 4, 2.5, '#FFC2D0') + sk1E(11, -6, 4, 2.5, '#FFC2D0'));
const sxTurtle = (x, y, k = 1) => sk1G(x, y, k, sk1C(22, -4, 8, '#8FD08A', SX_K, 2) + sk1C(25, -6, 1.8, SX_K, 'none', 0) + sk1E(0, 0, 21, 14, '#5DBB7A', SX_K, 2.2) + `<path d="M-10 -8 l7 8 l-7 8 M10 -8 l-7 8 l7 8 M-3 0 h6" stroke="#2E7D4F" stroke-width="1.6" fill="none"/>`);
const sxFrog = (x, y, k = 1) => sk1G(x, y, k, sk1E(0, 0, 20, 15, '#6CCB6A', SX_K, 2.2) + sk1C(-10, -13, 7.5, '#6CCB6A', SX_K, 2) + sk1C(10, -13, 7.5, '#6CCB6A', SX_K, 2) + sk1C(-10, -13, 3, SX_K, 'none', 0) + sk1C(10, -13, 3, SX_K, 'none', 0) + `<path d="M-7 3 q7 6 14 0" stroke="${SX_K}" stroke-width="1.8" fill="none"/>`);
const sxGem = (x, y, c) => sk1P([[x - 11, y - 4], [x - 5, y - 12], [x + 5, y - 12], [x + 11, y - 4], [x, y + 12]], c, SX_K, 1.6) + `<path d="M${x - 11} ${y - 4} h22" stroke="#fff" stroke-width="1.2" opacity=".7"/>`;
const sxBox = (x, y, v, o = {}) => sk1R(x - 26, y - 28, 52, 52, o.f || '#fff', o.st || '#CFC7E6', 12, 3).replace('/>', o.d ? ' stroke-dasharray="7 5"/>' : '/>') + sxT(x, y + 10, v, { s: 30, c: o.c || '#2B2550' });
const sxSent = (x, y, parts, o = {}) => parts.map((p, i) => { const cx = x + (i - (parts.length - 1) / 2) * 60; return p === '+' || p === '−' || p === '=' ? sxT(cx, y + 10, p, { s: 32, c: o.sym }) : sxBox(cx, y, p === null ? '' : p, p === '?' ? { d: 1, c: '#E5487A', st: '#E5487A' } : p === null ? { d: 1 } : (o.col || [])[i] || {}); }).join('');
const sxBtn = (x, y, w, txt, t) => `<g data-t="${t}" class="ad1-tap sx-pulse">` + sk1R(x - w / 2, y - 24, w, 48, '#6FDBA4', '#1C8A55', 16, 3) + sxT(x, y + 7, txt, { s: 19, c: '#fff', th: 1 }) + '</g>';
const SX_PAIRS = [['กระต่าย', sxRabbit, 'เต่า', sxTurtle], ['ลูกไก่', (x, y, k) => sk1G(x, y + 14, .62 * k, SK1_IT.chick.d()), 'เป็ด', (x, y, k) => sk1G(x, y + 14, .62 * k, SK1_IT.duck.d())], ['แมว', (x, y, k) => sk1G(x, y + 16, .66 * k, SK1_IT.cat.d()), 'หมา', (x, y, k) => sk1G(x, y + 16, .66 * k, SK1_IT.dog.d())]];
const sxSteps = (st, lines) => st.wrong >= 2 ? 'วิธีคิดทีละขั้น: ' + lines.join(' → ') : null;

Object.assign(AD1_GEN, {
  sxApple: i => { const a = rnd(5, 10); return [a, rnd(1, a - 1), i < 2 ? 1 : i === 2 ? 2 : 3]; },
  sxCompare: () => { const a = rnd(4, 10); return [a, rnd(1, a - 1), rnd(0, 2)]; },
  sxFact: () => { let p, q; do { p = rnd(1, 8); q = rnd(1, 9 - p); } while (p === q); return [p, q, 0]; },
  sxTreasure: () => { const w = rnd(5, 10); return [w, rnd(1, w - 1), rnd(0, 1)]; },
  sxFrog: i => { const a = rnd(5, 10); return [a, rnd(2, Math.min(5, a)), i < 2 ? 1 : 3]; },
  sxRobot: i => { const a = rnd(4, 10); return [a, rnd(1, a - 1), (i % 3) + 1]; },
  sxSit: () => { const sc = rnd(0, 2); if (sc === 2) { const a = rnd(2, 7); return [a, rnd(1, 10 - a), sc]; } const a = rnd(5, 10); return [a, rnd(1, a - 2), sc]; },
  sxDetective: () => { const a = rnd(5, 10); return [a, rnd(1, a - 1), rnd(0, 4)]; }
});

Object.assign(AD1_GAMES, {
  /* 31 ลบโดยเอาออก */
  sxApple(a, b, _m, r) { const lv = r.lv || 1, c = a - b, A = Array.from({ length: a }, (_, i) => [86 + (i % 5) * 44, 186 - Math.floor(i / 5) * 40]);
    const plate = j => [440 + (j % 5) * 30 - Math.min(b - 1, 4) * 15, 286 - Math.floor(j / 5) * 26];
    const draw = (st, showPic) => { const tk = [...st.taken]; let s = `<path d="M56 190 L78 300 H306 L328 190 Z" fill="${HFX.f('#C98F5A', 'l')}" stroke="${SX_K}" stroke-width="3"/><path d="M66 224 H318 M72 262 H312" stroke="#A9744A" stroke-width="2.5"/>`;
      A.forEach(([x, y], i) => { if (!st.taken.has(i)) s += `<g data-t="a${i}" class="${st.ready || lv > 1 ? '' : 'ad1-tap'}">${sxApple(x, y)}</g>`; else if (lv === 2 || st.ready) s += `<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="4 4" opacity=".7"/>`; });
      s += `<g class="sx-hopper">${sxRabbit(470, 230, 1.6)}</g>` + sk1E(440, 292, 70, 14, '#E9E3F5', SX_K, 2);
      tk.forEach((i, j) => { const [px, py] = plate(j), [ox, oy] = A[i]; s += `<g class="${i === st.last ? 'sx-fly' : ''}" style="--fx:${ox - px}px;--fy:${oy - py}px">${sxApple(px, py)}</g>`; });
      return s + sxT(470, 120, `ขอ ${b} ลูก`, { s: 18, c: '#E5487A', th: 1 }) + (showPic ? '' : ''); };
    return { ready: lv > 1, init: st => { st.taken = new Set(lv > 1 ? A.map((_, i) => i).slice(a - b) : []); },
      ask: st => lv === 1 && !st.ready ? `มีแอปเปิล ${a} ลูก กระต่ายขอ ${b} ลูก แตะแอปเปิลส่งให้กระต่าย` : lv === 3 && !st.help && !st.done ? `มีแอปเปิล ${a} ลูก กระต่ายหยิบไป ${b} ลูก เหลือกี่ลูก (คิดเองก่อน)` : 'ในตะกร้าเหลือแอปเปิลกี่ลูก',
      draw: st => (lv === 3 && !st.help && !st.done ? sk1R(60, 60, 480, 200, '#FFFDF6', '#E0D9EE', 22, 3) + sxSent(300, 160, [a, '−', b, '=', '?'], { col: [{ f: '#FFE0E6', st: '#E5487A' }, 0, { f: '#FFF0CF', st: '#E09A12' }] }) + sxT(300, 236, 'ตอบผิดจะมีภาพช่วย', { s: 15, c: '#8E86B5', th: 1 })
        : draw(st) + sxSent(190, 52, [a, '−', b, '=', st.done ? c : '?'], { col: [{ f: '#FFE0E6', st: '#E5487A' }, 0, { f: '#FFF0CF', st: '#E09A12' }, 0, st.done ? AD1_GRN : 0] })),
      tap(t, st) { if (lv > 1 || st.ready || t[0] !== 'a') return; const i = +t.slice(1); if (st.taken.has(i)) return; if (st.taken.size >= b) return `กระต่ายขอแค่ ${b} ลูก`; st.taken.add(i); st.last = i; sfx.pop && sfx.pop(st.taken.size); if (st.taken.size === b) st.ready = true; },
      hint: st => sxSteps(st, [`มี ${a} ลูก`, `เอาออก ${b} ลูก`, 'นับลูกที่ยังอยู่ในตะกร้า']) || 'นับแอปเปิลที่ยังอยู่ในตะกร้า', doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${c}`,
      steps: [{ ans: c }], dots: st => A.filter((_, i) => !st.taken.has(i)) }; },
  /* 32 ลบโดยเปรียบเทียบ: จับคู่ 1 ต่อ 1 */
  sxCompare(a, b, _m, r) { const [n1, f1, n2, f2] = SX_PAIRS[r.lv || 0], top = Math.random() < .5, nT = top ? a : b, nB = top ? b : a, bigN = top ? n1 : n2, smN = top ? n2 : n1, X = i => 60 + i * 52;
    return { ready: false, init: st => { st.pairs = new Set(); },
      ask: st => !st.ready ? `${n1} ${nT} ตัว ${n2} ${nB} ตัว แตะทีละตัวให้จับคู่กัน 1 ต่อ 1` : st.step === 0 ? 'สัตว์กลุ่มไหนมีมากกว่า' : `${bigN}มากกว่า${smN}กี่ตัว`,
      draw: st => { let s = sk1R(14, 30, 572, 290, '#E2F3D7', 'none', 18, 0) + sxT(22, 52, `${n1}`, { s: 15, th: 1, a: 'start' }) + sxT(22, 312, `${n2}`, { s: 15, th: 1, a: 'start' });
        for (let i = 0; i < nT; i++) s += `<g data-t="c${i}" class="ad1-tap">${f1(X(i), 110, 1)}</g>`; for (let i = 0; i < nB; i++) s += `<g data-t="c${i}" class="ad1-tap">${f2(X(i), 250, 1)}</g>`;
        st.pairs.forEach(i => s += `<line x1="${X(i)}" y1="140" x2="${X(i)}" y2="222" stroke="#2BB673" stroke-width="4" stroke-linecap="round" class="${i === st.last ? 'sx-draw' : ''}"/>`);
        if (st.ready) for (let i = b; i < a; i++) s += `<circle cx="${X(i)}" cy="${top ? 102 : 244}" r="28" fill="none" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 5" class="ad1-new"/>`;
        return s + (st.ready && st.step > 0 ? sxT(470, 192, `${a} − ${b} = ${st.done ? a - b : '?'}`, { s: 24, c: st.done ? '#1E9C70' : '#2B2550' }) : ''); },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1); if (i >= b) return 'ตัวนี้ไม่มีคู่แล้ว'; if (st.pairs.has(i)) return; st.pairs.add(i); st.last = i; sfx.pop && sfx.pop(st.pairs.size); if (st.pairs.size === b) st.ready = true; },
      hint: st => st.step === 0 ? 'ดูว่ากลุ่มไหนมีตัวที่ไม่มีคู่เหลืออยู่' : sxSteps(st, [`${bigN} ${a} ตัว`, `${smN} ${b} ตัว`, 'นับตัวที่ไม่มีคู่']) || 'นับตัวที่ไม่มีคู่ (วงสีชมพู)',
      doneMsg: () => `ถูกต้อง! ${bigN}มากกว่า${smN} ${a - b} ตัว (${a} − ${b} = ${a - b})`,
      steps: [{ ans: bigN, opts: [n1, n2] }, { ans: a - b }], dots: st => Array.from({ length: a - b }, (_, j) => [X(b + j), top ? 116 : 256]) }; },
  /* 33 บวกกับลบสัมพันธ์กัน: ครอบครัวตัวเลข */
  sxFact(p, q) { const w = p + q, rows = shuffle([[p, '+', q, '=', w], [q, '+', p, '=', w], [w, '−', p, '=', q], [w, '−', q, '=', p]]).sort((x, y) => (x[1] === '−') - (y[1] === '−'));
    const blank = rows.map(rw => pick([0, 2, 4]));
    return { ready: true, ask: st => `ครอบครัวเลข ${p}, ${q}, ${w} เติมช่องว่างแถวที่ ${Math.min(st.step, 3) + 1}`,
      draw: st => { let s = `<g class="sx-machine">` + sk1R(16, 30, 210, 210, '#DCEBFF', SX_K, 20, 3) + sk1R(34, 50, 174, 66, '#fff', SX_K, 12, 2) + [[p, 70, '#FFB347'], [q, 121, '#5AAEF2'], [w, 172, '#A77BF3']].map(([v, x, c]) => sk1C(x, 83, 22, c, SX_K, 2.5) + sxT(x, 93, v, { s: 26, c: '#fff' })).join('') +
          `<g class="sx-gear" style="transform-origin:121px 176px">` + sk1C(121, 176, 30, '#B9A5F5', SX_K, 3) + [0, 45, 90, 135].map(d => `<rect x="115" y="140" width="12" height="72" rx="3" fill="${HFX.f('#B9A5F5', 'l')}" stroke="${SX_K}" stroke-width="2" transform="rotate(${d} 121 176)"/>`).join('') + sk1C(121, 176, 12, '#fff', SX_K, 2.5) + '</g>' +
          [0, 1, 2, 3].map(i => sk1C(50 + i * 47, 226, 7, i < st.step ? '#4CC48A' : '#E0D9EE', SX_K, 1.5)).join('') + '</g>';
        rows.forEach((rw, i) => { const y = 46 + i * 72, cur = i === st.step && !st.done, done = i < st.step; s += sk1R(250, y - 30, 334, 60, done ? '#E5F8EE' : '#fff', done ? '#2BB673' : cur ? '#F2A03D' : '#E0D9EE', 14, cur ? 3.5 : 2);
          rw.forEach((v, j) => { const x = 290 + j * 62; if (j === blank[i] && !done) s += sk1R(x - 24, y - 22, 48, 44, '#fff', cur ? '#E5487A' : '#CFC7E6', 10, 2.5).replace('/>', ' stroke-dasharray="6 4"/>') + (cur ? sxT(x, y + 10, '?', { s: 26, c: '#E5487A' }) : '');
            else s += sxT(x, y + 10, v, { s: 30, c: done && j === blank[i] ? '#1E9C70' : '#2B2550' }); }); });
        if (st.help) { const u = 190 / w; s += sk1R(26, 266, 190, 30, '#fff', SX_K, 4, 2) + Array.from({ length: w }, (_, i) => sk1R(26 + i * u + 1, 267, u - 2, 28, i < p ? '#FFB347' : '#5AAEF2', 'none', 2, 0)).join('') + sxT(26 + p * u / 2, 316, p, { s: 18 }) + sxT(26 + p * u + q * u / 2, 316, q, { s: 18 }) + sxT(121, 336, `รวม ${w}`, { s: 16, c: '#6A55D6' }); }
        return s; },
      hint: st => sxSteps(st, [`${w} แยกเป็น ${p} กับ ${q}`, `${p} กับ ${q} รวมเป็น ${w}`, `${w} เอา ${p} ออกเหลือ ${q}`]) || 'ดูแถบส่วนย่อย–ส่วนรวมด้านล่างซ้าย',
      doneMsg: () => `ครบครอบครัว! ${p} + ${q} = ${w} และ ${w} − ${p} = ${q}`,
      steps: rows.map((rw, i) => ({ ans: rw[blank[i]] })), dots: () => [] }; },
  /* 34 ส่วนย่อย–ส่วนรวมกับการลบ: หาสมบัติที่หายไป */
  sxTreasure(w, a, _m, r) { const b = w - a, L = r.lv === 1, VX = L ? 330 : 70, HX = L ? 70 : 330;
    const spots = (n, x0) => pw1Spots(n, x0 + 26, 120, 150, 120, 34), gv = spots(a, VX), gh = spots(b, HX);
    return { ready: true, ask: () => `เพชรทั้งหมด ${w} เม็ด ช่องที่ปิดมีเพชรกี่เม็ด`,
      draw: st => { let s = sk1R(40, 80, 520, 196, '#B8743E', SX_K, 16, 3) + `<line x1="300" y1="80" x2="300" y2="276" stroke="${SX_K}" stroke-width="4"/>` + sk1R(VX - 14, 96, 228, 164, '#4A2E18', SX_K, 10, 2) + gv.map(([x, y]) => sxGem(x, y, '#5AAEF2')).join('') + sk1R(HX - 14, 96, 228, 164, '#4A2E18', SX_K, 10, 2);
        if (st.done) s += gh.map(([x, y]) => `<g class="ad1-new">${sxGem(x, y, '#F25C6B')}</g>`).join('');
        s += `<g class="${st.done ? 'sx-open' : ''}">` + sk1R(HX - 14, 96, 228, 164, '#9C5F34', SX_K, 10, 3) + sk1R(HX + 86, 160, 28, 34, '#FFD23F', SX_K, 5, 2.5) + sxT(HX + 100, 148, '?', { s: 44, c: '#fff' }) + '</g>';
        if (st.help && !st.done) s += gh.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4"/>`).join('');
        return s + sk1R(210, 20, 180, 42, '#fff', '#8E7CF0', 21, 3) + sxT(300, 48, `ทั้งหมด ${w} เม็ด`, { s: 19, c: '#6A55D6', th: 1 }) + sxSent(300, 310, [w, '−', a, '=', st.done ? b : '?'], { col: [{ f: '#ECE7FF', st: '#8E7CF0' }, 0, AD1_BLU, 0, st.done ? AD1_GRN : 0] }); },
      hint: st => sxSteps(st, [`ทั้งหมด ${w}`, `เห็น ${a}`, `นับต่อจาก ${a} ไปถึง ${w}`]) || `นับต่อจาก ${a} ไปจนถึง ${w} (ดูวงเส้นประบนฝา)`,
      doneMsg: () => `เปิดหีบแล้ว! ช่องที่ปิดมี ${b} เม็ด (${w} − ${a} = ${b})`,
      steps: [{ ans: b }], dots: st => [...gv, ...(st.help ? gh : [])] }; },
  /* 35 ลบด้วยเส้นจำนวน: กบกระโดด */
  sxFrog(a, b, _m, r) { const lv = r.lv || 1, X = v => 40 + v * 52, Y = 262;
    return { ready: lv > 1, init: st => { st.pos = a; st.hops = 0; },
      ask: st => lv === 1 && !st.ready ? `กบอยู่ที่ ${a} ลบ ${b} แตะ “กระโดด” ให้กบถอยหลัง ${b} ครั้ง` : lv === 1 ? 'ตอนนี้กบอยู่ที่เลขอะไร' : `กบอยู่ที่ ${a} กระโดดถอยหลัง ${b} ครั้ง จะไปอยู่ที่เลขอะไร`,
      draw: st => { let s = sk1R(0, 200, 600, 140, '#9ED3F5', 'none', 0, 0) + `<path d="M0 204 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#fff" stroke-width="3" fill="none"/>`;
        for (let v = 0; v <= 10; v++) s += sk1E(X(v), Y, 22, 9, v === a ? '#FFD23F' : '#6CCB6A', SX_K, 1.6) + sxT(X(v), Y + 40, v, { s: 20 });
        const showArcs = lv === 1 ? st.hops : st.help || st.done ? b : 0;
        for (let i = 0; i < showArcs; i++) s += `<path d="M${X(a - i)} ${Y - 10} Q${X(a - i) - 26} ${Y - 70} ${X(a - i - 1)} ${Y - 10}" stroke="#E5487A" stroke-width="3" fill="none" class="${i === st.hops - 1 && lv === 1 ? 'sx-draw' : ''}"/>` + sxT(X(a - i) - 26, Y - 52, i + 1, { s: 15, c: '#E5487A' });
        const fp = lv === 1 ? st.pos : st.done ? a - b : a;
        s += `<g class="${lv === 1 && st.hops && st.last === st.hops ? 'sx-hop' : st.done && lv > 1 ? 'sx-hopmany' : ''}" style="--fx:${lv === 1 ? 52 : b * 52}px">${sxFrog(X(fp), Y - 16, 1.15)}</g>`;
        s += sxSent(170, 70, [a, '−', b, '=', st.done ? a - b : '?'], { col: [{ f: '#FFF0B3', st: '#C99A00' }, 0, { f: '#FFE0E6', st: '#E5487A' }, 0, st.done ? AD1_GRN : 0] });
        if (lv === 1 && !st.ready) s += sxBtn(470, 70, 180, '← กระโดดถอยหลัง', 'jump') + sxT(470, 122, `กระโดดแล้ว ${st.hops} ครั้ง`, { s: 15, c: '#8E86B5', th: 1 });
        return s; },
      tap(t, st) { if (t !== 'jump' || st.ready) return; st.pos--; st.hops++; st.last = st.hops; sfx.pop && sfx.pop(st.hops); if (st.hops === b) st.ready = true; },
      hint: st => sxSteps(st, [`เริ่มที่ ${a}`, `ถอยหลังทีละ 1 ช่อง ${b} ครั้ง`, 'ดูเลขที่กบหยุด']) || `เริ่มที่ ${a} แล้วนับถอยหลัง ${b} ช่อง (ดูเส้นโค้งสีชมพู)`,
      doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${a - b}`, steps: [{ ans: a - b }], dots: () => [] }; },
  /* 36 ตัวไม่ทราบค่า: ซ่อมหุ่นยนต์ */
  sxRobot(a, b, _m, r) { const c = a - b, lv = r.lv || 1, parts = lv === 1 ? [a, '−', b, '=', '?'] : lv === 2 ? [a, '−', '?', '=', c] : ['?', '−', b, '=', c], ans = lv === 1 ? c : lv === 2 ? b : a;
    return { ready: true, ask: () => 'หุ่นยนต์เสีย! เลือกชิ้นส่วนตัวเลขที่หายไปมาใส่',
      draw: st => { let s = `<g class="sx-robot">` + `<line x1="150" y1="44" x2="150" y2="22" stroke="${SX_K}" stroke-width="3"/>` + `<g class="sx-blink">${sk1C(150, 20, 8, st.done ? '#4CC48A' : '#F25C6B', SX_K, 2)}</g>` + sk1R(70, 44, 160, 112, '#C9D6F0', SX_K, 20, 3) + sk1C(118, 84, 15, st.done ? '#7DF0B5' : '#FFE07A', SX_K, 2) + sk1C(182, 84, 15, st.done ? '#7DF0B5' : '#FFE07A', SX_K, 2) + sk1C(118, 84, 5, SX_K, 'none', 0) + sk1C(182, 84, 5, SX_K, 'none', 0) + `<path d="M126 128 q24 ${st.done ? 14 : -6} 48 0" stroke="${SX_K}" stroke-width="3" fill="none"/>` +
          sk1R(84, 158, 132, 104, '#AFC1E6', SX_K, 16, 3) + `<g class="sx-arm">${sk1R(40, 170, 38, 70, '#C9D6F0', SX_K, 12, 2.5)}</g>` + `<g class="sx-arm2">${sk1R(222, 170, 38, 70, '#C9D6F0', SX_K, 12, 2.5)}</g>` + sk1R(96, 262, 40, 40, '#8EA2D2', SX_K, 8, 2.5) + sk1R(164, 262, 40, 40, '#8EA2D2', SX_K, 8, 2.5) + sk1C(150, 208, 18, st.done ? '#7DF0B5' : '#2B2F6B', SX_K, 2.5) + '</g>';
        s += sk1R(290, 40, 290, 110, '#2B2F6B', SX_K, 16, 3) + parts.map((p, i) => { const x = 316 + i * 60; return p === '?' ? (st.done ? `<g class="sx-fly" style="--fx:0px;--fy:120px">${sk1P([[x - 24, 78], [x + 24, 78], [x + 28, 96], [x + 24, 114], [x - 24, 114], [x - 28, 96]], '#FFB347', SX_K, 2.5)}${sxT(x, 106, ans, { s: 28, c: '#fff' })}</g>` : sk1R(x - 24, 74, 48, 44, 'none', '#7DF0B5', 8, 2.5).replace('/>', ' stroke-dasharray="6 4" class="sx-blink"/>')) : sxT(x, 108, p, { s: 32, c: '#7DF0B5' }); }).join('');
        if (st.help && !st.done) { const tot = lv === 3 ? c + b : a; for (let i = 0; i < tot; i++) { const x = 312 + (i % 10) * 26, y = 196; s += sk1C(x, y, 10, i >= tot - b ? '#FFC2CC' : '#7FB8F0', SX_K, 1.5) + (i >= tot - b ? `<path d="M${x - 8} ${y - 8} l16 16" stroke="#E5487A" stroke-width="2.5"/>` : ''); } s += sxT(440, 240, lv === 1 ? `มี ${a} เอาออก ${b}` : lv === 2 ? `มี ${a} เหลือ ${c} เอาออกไปกี่อัน` : `เหลือ ${c} เอาออกไป ${b} ตอนแรกมีกี่อัน`, { s: 16, c: '#6A55D6', th: 1 }); }
        return s + (st.done ? sxT(435, 290, 'ซ่อมเสร็จ หุ่นยนต์เดินได้แล้ว!', { s: 17, c: '#1E9C70', th: 1 }) : ''); },
      hint: st => sxSteps(st, lv === 1 ? [`มี ${a}`, `เอาออก ${b}`, 'นับที่เหลือ'] : lv === 2 ? [`มี ${a}`, `เหลือ ${c}`, `นับต่อจาก ${c} ไปถึง ${a}`] : [`เหลือ ${c}`, `เอาออกไป ${b}`, `${c} กับ ${b} รวมกันเป็นตอนแรก`]) || 'ดูภาพวงกลมด้านล่างจอ แล้วนับ',
      doneMsg: () => `ซ่อมสำเร็จ! ${parts.map(p => p === '?' ? ans : p).join(' ')}`, steps: [{ ans }], dots: () => [] }; },
  /* 37 สถานการณ์: เลือกบวก/ลบ แล้วตอบ */
  sxSit(a, b, _m, r) { const sc = r.lv || 0, add = sc === 2, res = add ? a + b : a - b, op = add ? 'บวก +' : 'ลบ −';
    const story = [`มีลูกโป่ง ${a} ลูก ปลิวไป ${b} ลูก`, `ในบ่อมีปลา ${a} ตัว ว่ายออกไป ${b} ตัว`, `มีนกเกาะสายไฟ ${a} ตัว บินมาเกาะเพิ่ม ${b} ตัว`][sc], q = ['เหลือลูกโป่งกี่ลูก', 'เหลือปลาในบ่อกี่ตัว', 'มีนกทั้งหมดกี่ตัว'][sc];
    const C = ['#F25C6B', '#FFD23F', '#5AAEF2', '#4CC48A', '#A77BF3'];
    return { ready: true, ask: st => st.step === 0 ? `${story} ต้องใช้การบวกหรือการลบ` : `${story} ${q}`,
      draw: st => { let s = '';
        if (sc === 0) { s += sk1R(0, 0, 600, 340, '#DCEBFF', 'none', 0, 0) + `<path d="M0 300 Q300 260 600 300 L600 340 L0 340Z" fill="#CBEAB9"/>` + sk1G(150, 318, 1.3, SK1_IT.chick.d());
          for (let i = 0; i < a - b; i++) { const x = 70 + (i % 5) * 40, y = 170 - Math.floor(i / 5) * 46; s += `<line x1="${x}" y1="${y + 4}" x2="150" y2="282" stroke="${SX_K}" stroke-width="1"/>` + sk1G(x, y, .5, SK1_IT.balloon.d(C[i % 5], '#fff')); }
          for (let i = 0; i < b; i++) s += `<g class="sx-up" style="animation-delay:${-i * .7}s">${sk1G(330 + (i % 4) * 56, 230 - Math.floor(i / 4) * 40, .5, SK1_IT.balloon.d(C[(i + 2) % 5], '#fff'))}</g>`; }
        else if (sc === 1) { s += sk1R(0, 0, 600, 340, '#9ED3F5', 'none', 0, 0) + sk1E(220, 220, 210, 100, '#7CC4F2') + `<path d="M440 120 L600 120 L600 340 L440 340 Z" fill="#8FD3F7"/>` + sxT(520, 110, 'ทางออก', { s: 15, c: '#2F7BD0', th: 1 });
          for (let i = 0; i < a - b; i++) s += `<g class="sx-wig" style="animation-delay:${-i * .4}s">${ad1Fish(100 + (i % 4) * 70, 170 + Math.floor(i / 4) * 54, '#FFB347')}</g>`;
          for (let i = 0; i < b; i++) s += `<g class="sx-swim" style="animation-delay:${-i * .8}s">${ad1Fish(400, 160 + i * 34, '#F25C6B')}</g>`; }
        else { s += sk1R(0, 0, 600, 340, '#DCEBFF', 'none', 0, 0) + `<path d="M0 150 Q300 190 600 150" stroke="${SX_K}" stroke-width="3" fill="none"/>`;
          const bird = (x, y, c) => sk1E(x, y, 16, 12, c, SX_K, 2) + sk1C(x + 12, y - 8, 7, c, SX_K, 2) + sk1C(x + 14, y - 9, 1.6, SX_K, 'none', 0) + sk1P([[x + 19, y - 8], [x + 25, y - 6], [x + 19, y - 4]], '#F5A23C', SX_K, 1);
          for (let i = 0; i < a; i++) { const x = 60 + i * 50; s += bird(x, 150 + 40 * Math.sin(Math.PI * x / 600) * 1 - 14, '#7FB8F0'); }
          for (let i = 0; i < b; i++) { const x = 60 + (a + i) * 50; s += `<g class="sx-in" style="--fx:${180 + i * 40}px;--fy:-160px;animation-delay:${i * .25}s">${bird(x, 150 + 40 * Math.sin(Math.PI * x / 600) - 14, '#FFB347')}</g>`; } }
        return s + (st.step > 0 ? sk1R(330, 266, 250, 60, '#fff', '#E0D9EE', 16, 2) + sxT(455, 306, `${a} ${add ? '+' : '−'} ${b} = ${st.done ? res : '?'}`, { s: 28, c: st.done ? '#1E9C70' : '#2B2550' }) : '') + (st.help ? '' : ''); },
      hint: st => st.step === 0 ? (add ? 'มีของมาเพิ่ม จำนวนมากขึ้นหรือน้อยลง' : 'มีของออกไป จำนวนมากขึ้นหรือน้อยลง') : sxSteps(st, [`ตอนแรก ${a}`, add ? `เพิ่ม ${b}` : `ออกไป ${b}`, add ? 'นับรวม' : 'นับที่เหลือ']) || 'ดูภาพแล้วนับ',
      doneMsg: () => `ถูกต้อง! ${a} ${add ? '+' : '−'} ${b} = ${res}`,
      steps: [{ ans: op, opts: ['บวก +', 'ลบ −'] }, { ans: res }], dots: () => [] }; },
  /* 38 โจทย์ปัญหา: นักสืบ */
  sxDetective(a, b, _m, r) { let d; do { d = rnd(2, 9); } while (d === a || d === b);
    const T = [[`มีลูกอม ${a} เม็ด แบ่งให้เพื่อน ${b} เม็ด`, `มีเสื้อสีแดง ${d} ตัว`, 'เหลือลูกอมกี่เม็ด'], [`ในสวนมีดอกไม้ ${a} ดอก เด็ดไป ${b} ดอก`, `มีผีเสื้อบินอยู่ ${d} ตัว`, 'เหลือดอกไม้กี่ดอก'], [`แม่ซื้อไข่ ${a} ฟอง ทำไข่เจียวไป ${b} ฟอง`, `พ่อซื้อนม ${d} กล่อง`, 'เหลือไข่กี่ฟอง'],
      [`ห้องเรียนมีเก้าอี้ ${a} ตัว ยกออกไป ${b} ตัว`, `มีโต๊ะครู ${d} ตัว`, 'เหลือเก้าอี้กี่ตัว'], [`พี่มีดินสอ ${a} แท่ง น้องมีดินสอ ${b} แท่ง`, `พี่มีสมุด ${d} เล่ม`, 'พี่มีดินสอมากกว่าน้องกี่แท่ง']][r.lv || 0];
    const nums = shuffle([a, b, d]);
    return { ready: true, ask: st => ['ตัวเลขแรกของประโยคคือเท่าไร', 'ใช้เครื่องหมายอะไร', 'ตัวเลขที่สองคือเท่าไร', 'คำตอบคือเท่าไร'][Math.min(st.step, 3)],
      draw: st => { const v = [st.step > 0 ? a : st.step === 0 ? '?' : null, st.step > 1 ? '−' : '□', st.step > 2 ? b : st.step === 2 ? '?' : null, st.done ? a - b : st.step === 3 ? '?' : null];
        let s = sk1R(20, 16, 560, 150, '#FFFDF6', '#E0D9EE', 18, 3) + sxT(40, 46, '🔍 ภารกิจนักสืบ', { s: 17, c: '#8E7CF0', th: 1, a: 'start' }) + sxT(300, 82, T[0], { s: 21, th: 1 }) + sxT(300, 114, T[1], { s: 19, c: st.help ? '#C9C2DD' : '#2B2550', th: 1 }) + (st.help ? `<line x1="${300 - T[1].length * 7.5}" y1="108" x2="${300 + T[1].length * 7.5}" y2="108" stroke="#E5487A" stroke-width="2.5"/>` + sxT(520, 136, 'ข้อมูลไม่ใช้', { s: 13, c: '#E5487A', th: 1 }) : '') + sxT(300, 148, T[2], { s: 21, c: '#2F7BD0', th: 1 });
        const xs = [150, 230, 310, 390, 470];
        s += sxBox(xs[0], 236, v[0] ?? '', v[0] === '?' ? { d: 1, c: '#E5487A', st: '#E5487A' } : v[0] === null ? { d: 1 } : AD1_BLU) + sxT(xs[1], 246, v[1] === '□' ? '' : v[1], { s: 34 }) + (v[1] === '□' ? sk1R(xs[1] - 22, 214, 44, 44, '#fff', st.step === 1 ? '#E5487A' : '#CFC7E6', 10, 2.5).replace('/>', ' stroke-dasharray="6 4"/>') + (st.step === 1 ? sxT(xs[1], 246, '?', { s: 26, c: '#E5487A' }) : '') : '') +
          sxBox(xs[2], 236, v[2] ?? '', v[2] === '?' ? { d: 1, c: '#E5487A', st: '#E5487A' } : v[2] === null ? { d: 1 } : { f: '#FFE0E6', st: '#E5487A', c: '#C83246' }) + sxT(xs[3], 246, '=', { s: 34 }) + sxBox(xs[4], 236, v[3] ?? '', v[3] === '?' ? { d: 1, c: '#E5487A', st: '#E5487A' } : v[3] === null ? { d: 1 } : AD1_GRN);
        s += `<g class="${st.done ? 'sx-key' : ''}" style="transform-origin:548px 236px">` + sk1C(530, 236, 16, '#FFD23F', '#C98A12', 3) + sk1C(530, 236, 6, '#FFFDF8', 'none', 0) + sk1R(544, 231, 40, 10, '#FFD23F', '#C98A12', 3, 2) + sk1R(572, 241, 6, 10, '#FFD23F', '#C98A12', 1, 1.5) + '</g>';
        return s + (st.done ? sxT(300, 316, 'ไขปริศนาสำเร็จ! ได้กุญแจ', { s: 18, c: '#1E9C70', th: 1 }) : ''); },
      hint: st => st.step === 1 ? 'ของลดลง หรือหาว่ามากกว่ากันเท่าไร ใช้การลบ' : st.step === 0 || st.step === 2 ? `ตัวเลข ${d} ไม่เกี่ยวกับคำถาม (ขีดฆ่าไว้ให้แล้ว)` : sxSteps(st, [`มี ${a}`, `${b} ออกไป/น้อยกว่า`, 'นับที่เหลือ']) || 'ลองนับถอยหลังจากตัวแรก',
      doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${a - b}`,
      steps: [{ ans: a, opts: nums }, { ans: '−', opts: ['+', '−'] }, { ans: b, opts: nums }, { ans: a - b }], dots: () => [] }; }
});
