/* =========================================================
   v422 แบบฝึกหัดเสริม ป.6 ภาคเรียนที่ 1 — ตัวช่วยกลาง ป.6 (คำนำหน้า k6) + บทที่ 1 ห.ร.ม. และ ค.ร.น. (ด่าน 701–714 · คำนำหน้า k6h · ชนิดเกม c6h*)
   ธีมยอดเขาหิมะ: เขียนเกมด้วยตัวช่วย k5* ของ ป.5 ได้ตามเดิม แล้ว k6Wrap() เปลี่ยนฉาก k5Bg เป็น k6Bg และเปลี่ยนโทนม่วงเป็นฟ้าน้ำแข็ง (K6_COL)
   ตัวช่วย: k6Bg ฉากภูเขา · k6Yeti เยติ · k6Pf แยกตัวประกอบเฉพาะ · k6Bead ลูกปัดจำนวนเฉพาะ · k6O ตัวเลือก · k6Gen/k6Attach ลงทะเบียน
   701 c6hRect   จัดก้อนหิมะ N ก้อนเป็นแถวเท่า ๆ กัน (แตะจำนวนแถว 1–8) → หาคู่ตัวประกอบครบ
   702 c6hSieve  ตะแกรงเอราทอสเทนีส: แตะจำนวนเฉพาะตัวถัดไป พหุคูณถูกขีดฆ่า
   703 c6hTree   ต้นไม้แยกตัวประกอบ: แตะตัวหารจำนวนเฉพาะ (2 3 5 7) จนใบเป็นจำนวนเฉพาะทั้งหมด
   704 c6hVenn   แผนภาพเวนน์ตัวประกอบ: แตะตัวประกอบร่วมให้ลงตรงกลาง → ห.ร.ม.
   705 c6hBeads  ลูกปัดจำนวนเฉพาะ: จับคู่ลูกปัดที่เหมือนกันของสองจำนวน → ห.ร.ม. = ผลคูณคู่ที่ร่วม
   706 c6hLadH   ตั้งหารสั้นหา ห.ร.ม.: แตะตัวหารร่วม หรือ “หยุด”
   707 c6hFrog   เยติสองตัวกระโดดบนเส้นจำนวน (ตัวที่อยู่ข้างหลังกระโดดก่อน) จนลงจุดเดียวกัน → ค.ร.น.
   708 c6hBag    ถุงลูกปัด: ใส่จำนวนเฉพาะให้พอสร้างได้ทั้งสองจำนวน → ค.ร.น.
   709 c6hLadL   ตั้งหารสั้นหา ค.ร.น. (2–3 จำนวน หารได้อย่างน้อย 2 จำนวน)
   710 c6hScale  ตาชั่ง ห.ร.ม. × ค.ร.น. = ผลคูณสองจำนวน: วางตุ้ม “?” ที่ทำให้สมดุล
   711 c6hCut    ตัดริบบิ้นยาวเท่ากันให้ยาวที่สุดไม่เหลือเศษ
   712 c6hBlink  ไฟกะพริบ/ระฆัง/รถออก: แตะเวลาที่เกิดพร้อมกันครั้งแรก
   713 c6hWhich  แยกโจทย์ “ใช้ ห.ร.ม.” หรือ “ใช้ ค.ร.น.” แล้วตอบข้อสุดท้าย
   714 c6hShow   เรียงการ์ดแสดงวิธีทำ (k5fShow)
   ไฟล์ ป.6 ทั้งหมดอยู่หลัง p5qv.js
   ========================================================= */
const K6_COL = [['#B59CF5', '#8DB9E6'], ['#C9B4F2', '#A8CAEB'], ['#FBF8FF', '#F6FAFF'], ['#F4EEFF', '#EAF3FC'], ['#7B5CD6', '#3D7CC9'], ['#5B3FB8', '#245A9C'], ['#DCD2EE', '#CADDEE'], ['#B5A8D8', '#9DB6D2'], ['#8E86B5', '#7890AC'], ['#6A55D6', '#2F6DB8'], ['#EDE6FB', '#E3EFFA'], ['#8E7CF0', '#5B93D6']];
const k6Flake = (x, y, r, c = '#9CC3E6') => `<g stroke="${c}" stroke-width="2" stroke-linecap="round">${[0, 60, 120].map(a => { const dx = r * Math.cos(a * Math.PI / 180), dy = r * Math.sin(a * Math.PI / 180); return `<path d="M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)} L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}"/>`; }).join('')}</g>`;
const k6Bg = (gem = true) => `<rect width="600" height="340" fill="#EAF3FB"/><path d="M0 340 V300 L46 262 L78 288 L128 232 L176 290 L230 270 L268 300 L320 252 L372 296 L420 268 L470 230 L520 284 L560 258 L600 292 V340Z" fill="#CFE1F2"/><path d="M128 232 L112 250 L124 246 L132 254 L144 246ZM470 230 L454 248 L466 244 L474 252 L486 244ZM320 252 L306 268 L316 264 L324 270 L334 264Z" fill="#fff"/><path d="M0 0 H600 V16 Q586 30 566 18 Q544 34 520 18 Q500 30 476 16 Q450 32 424 18 Q404 28 380 16 Q356 32 330 18 Q306 30 284 16 Q260 32 236 18 Q214 30 190 16 Q166 32 142 18 Q120 30 98 16 Q74 32 50 18 Q28 30 0 16Z" fill="#D6E6F5"/><path d="M0 330 Q150 320 300 328 T600 324 V340 H0Z" fill="#fff"/>` + (gem ? k6Flake(18, 318, 9) + k6Flake(582, 316, 11, '#7FB3E0') : '');
const K6_B1 = k5Bg(), K6_B0 = k5Bg({ gem: false });
const k6Sw = s => { s = String(s).split(K6_B1).join(k6Bg(true)).split(K6_B0).join(k6Bg(false)); K6_COL.forEach(([a, b]) => { s = s.split(a).join(b); }); return s; };
const k6Wrap = kinds => kinds.forEach(k => { const f = AD1_GAMES[k]; AD1_GAMES[k] = (...a) => { const g = f(...a), d = g.draw; g.draw = st => k6Sw(d.call(g, st)); return g; }; });
const k6Gen = kinds => kinds.forEach(k => { AD1_GEN[k] = i => [i, 0, i % 3]; });
const k6Attach = (rows, LL) => rows.forEach(([id, kind, title]) => { const L = LL.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
const k6O = (ans, c) => k5vO(ans, c);
const k6Pf = n => { const a = []; let m = n; for (let p = 2; m > 1 && p <= m; p++) while (m % p === 0) { a.push(p); m /= p; } return a; };
const k6Pr = n => n > 1 && k6Pf(n).length === 1;
const K6_PC = { 2: '#5B9BE0', 3: '#4FBF8A', 5: '#F29A4A', 7: '#A57BE0', 11: '#E5638E', 13: '#C9A227' };
const k6Bead = (x, y, p, r = 15, o = '') => `<g${o}><circle cx="${x}" cy="${y}" r="${r}" fill="${K6_PC[p] || '#8A9BB0'}" stroke="#fff" stroke-width="2.5"/><ellipse cx="${x - r * .35}" cy="${y - r * .4}" rx="${r * .3}" ry="${r * .18}" fill="#fff" opacity=".45"/>${ad1T(x, y + r * .4, p, { s: r * 1.1, c: '#fff' })}</g>`;
const k6Yeti = (x, y, s = 1, c = '#FFFFFF', o = '') => `<g${o}><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="18" ry="22" fill="${c}" stroke="#7FA6CC" stroke-width="2.5"/><ellipse cx="0" cy="-4" rx="11" ry="9" fill="#BFD8EE"/><circle cx="-4" cy="-6" r="2" fill="#1C2D48"/><circle cx="4" cy="-6" r="2" fill="#1C2D48"/><path d="M-4 0 Q0 4 4 0" stroke="#1C2D48" stroke-width="1.8" fill="none"/><path d="M-17 2 Q-26 8 -22 16 M17 2 Q26 8 22 16" stroke="#7FA6CC" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-8" cy="22" rx="7" ry="4" fill="${c}" stroke="#7FA6CC" stroke-width="2"/><ellipse cx="8" cy="22" rx="7" ry="4" fill="${c}" stroke="#7FA6CC" stroke-width="2"/></g></g>`;
const k6Left = (w = 364) => `<rect x="30" y="62" width="${w}" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>`;
const k6Panel = (L, o = {}) => k5Card(o.x || 404, 62, o.w || 186, 252, '#C9B4F2', '#FBF8FF') + L.map((t, i) => t ? k5Line((o.x || 404) + (o.w || 186) / 2, (o.y || 94) + i * (o.gap || 30), t, o.s && o.s[i] || (i ? 14.5 : 15), Array.isArray(o.c) && o.c[i] ? o.c[i] : i ? '#2B2550' : '#5B3FB8') : '').join('');
const k6Mul = A => A.join(' × ');

const K6H_KINDS = ['c6hRect', 'c6hSieve', 'c6hTree', 'c6hVenn', 'c6hBeads', 'c6hLadH', 'c6hFrog', 'c6hBag', 'c6hLadL', 'c6hScale', 'c6hCut', 'c6hBlink', 'c6hWhich', 'c6hShow'];
k6Gen(K6H_KINDS);
const k6hDiv = n => range(1, n).filter(d => n % d === 0);
/* ตั้งหารสั้น: rows = [[...จำนวน], ...], dv = ตัวหาร */
const k6hLadder = (rows, dv, x0, y0, o = {}) => { const cw = o.cw || 62, rh = o.rh || 38; let s = '';
  rows.forEach((R, i) => { const y = y0 + i * rh; R.forEach((v, j) => { s += ad1T(x0 + 30 + j * cw, y, v, { s: 22, c: i === rows.length - 1 && o.last ? o.last : '#2B2550' }); });
    if (i < dv.length) { s += ad1T(x0 - 6, y, dv[i], { s: 22, c: '#C2185B', a: 'end' }) + `<path d="M${x0} ${y - 24} V${y + 10} H${x0 + 30 + (R.length - 1) * cw + 30}" fill="none" stroke="#2B2550" stroke-width="2.5"/>`; } });
  return s; };

Object.assign(AD1_GAMES, {
  /* 701 จัดก้อนหิมะเป็นแถว */
  c6hRect: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[12, 18, 20, 16], [24, 30, 36, 28], [40, 48, 60, 42]][lv]), F = k6hDiv(N), nf = rnd(2, 9) ;
    const non = range(2, 12).find(x => N % x !== 0 && x !== nf) || 7, pr = F.filter(f => f * f <= N);
    return { ready: false, init(st) { st.f = []; st.w = 0; st.rm = 0; },
      ask: st => !st.ready ? `จัดก้อนหิมะ ${N} ก้อนเป็นแถว แถวละเท่า ๆ กัน — แตะจำนวนแถว (พบ ${st.f.length}/${F.length} ตัวประกอบ)` : st.done ? `ตัวประกอบของ ${N} มี ${F.length} ตัว` : st.step === 0 ? `ตัวประกอบของ ${N} มีทั้งหมดกี่ตัว` : `จำนวนใดไม่ใช่ตัวประกอบของ ${N}`,
      hint: st => !st.ready ? `ลองจำนวนแถวที่ยังไม่ได้ลอง — ${N} ÷ แถว ต้องลงตัว` : st.step === 0 ? `นับ ${F.join(', ')}` : `${N} ÷ ${non} ไม่ลงตัว`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), w = st.w || 1, rows = w, cols = Math.ceil(N / w), cs = Math.min(300 / cols, 196 / rows, 30), x0 = 212 - cols * cs / 2, y0 = 190 - rows * cs / 2;
        if (st.w) for (let q = 0; q < N; q++) { const rr = Math.floor(q / cols), cc = q % cols, left = st.rm && rr === rows - 1; s += `<circle class="${J ? 'k5-pop' : ''}" cx="${(x0 + cc * cs + cs / 2).toFixed(1)}" cy="${(y0 + rr * cs + cs / 2).toFixed(1)}" r="${(cs * .42).toFixed(1)}" fill="${left ? '#FFE3EC' : '#fff'}" stroke="${left ? '#E5487A' : '#7FA6CC'}" stroke-width="2"/>`; }
        else s += k6Yeti(212, 170, 1.6) + ad1T(212, 250, `ก้อนหิมะ ${N} ก้อน`, { s: 16, c: '#5B3FB8', th: 1 });
        if (st.w) s += ad1T(212, 300, st.rm ? `${w} แถว ไม่ลงตัว เหลือ ${st.rm}` : `${w} แถว แถวละ ${N / w} ก้อน`, { s: 15, c: st.rm ? '#E5487A' : '#1E9C70', th: 1 });
        const fs = F.filter(f => st.f.includes(f)), prs = pr.filter(f => st.f.includes(f));
        s += k6Panel([`ตัวประกอบของ ${N}`], {}); prs.forEach((f, q) => { s += k5Line(450 + (q % 2) * 94, 118 + Math.floor(q / 2) * 22, `${f} × ${N / f}`, 13.5, '#1E9C70'); });
        s += k5Line(497, 192, fs.length ? fs.join(' ') : '…', 13, '#2B2550');
        range(1, 8).forEach(v => { const x = 414 + ((v - 1) % 4) * 44, y = 208 + Math.floor((v - 1) / 4) * 48, on = st.f.includes(v); s += on ? `<g${st.ready ? '' : ` data-t="w${v}" class="ad1-tap"`}><rect x="${x}" y="${y}" width="40" height="42" rx="10" fill="#D9F2E7" stroke="#1E9C70" stroke-width="2"/>${ad1T(x + 20, y + 28, v, { s: 18, c: '#1E9C70' })}</g>` : st.ready ? `<rect x="${x}" y="${y}" width="40" height="42" rx="10" fill="#EEF2F7"/>${ad1T(x + 20, y + 28, v, { s: 18, c: '#A9B6C6' })}` : bvlBtn('w' + v, x, y, 40, 42, v, '#3D7CC9', 18); });
        return s; },
      tap(id, st) { if (st.ready) return; const w = +id.slice(1); if (st.f.includes(w)) return; st.w = w; st.rm = N % w; k5Mk(st); if (st.rm) return { bad: `${N} ÷ ${w} = ${Math.floor(N / w)} เศษ ${st.rm} — จัด ${w} แถวให้เท่ากันไม่ได้ ${w} จึงไม่ใช่ตัวประกอบของ ${N}` }; [w, N / w].forEach(f => { if (!st.f.includes(f)) st.f.push(f); }); sfx.pop && sfx.pop(Math.min(12, st.f.length + 2)); if (st.f.length === F.length) st.ready = true; },
      key: st => 'w' + pr.find(f => !st.f.includes(f)), solve(st) { st.f = [...F]; st.w = pr[pr.length - 1]; st.rm = 0; st.ready = true; },
      steps: [k6O(F.length, [F.length - 1, F.length + 1, F.length - 2, N / 2]), k6O(non, F.filter(f => f > 1 && f < N).concat([1, N]))], dots: () => [], doneMsg: () => `ถูกต้อง! ตัวประกอบของ ${N}: ${F.join(', ')}` }; },

  /* 702 ตะแกรงจำนวนเฉพาะ */
  c6hSieve: (_i, _b, _m, r) => { const lv = r.lv || 0, N = lv === 0 ? 30 : 50, P = lv === 0 ? [2, 3, 5] : [2, 3, 5, 7], PR = range(2, N).filter(k6Pr);
    let X = 42; for (let t = 0; t < 50; t++) { X = rnd(12, 50); if (new Set(k6Pf(X)).size >= 2 && !k6Pr(X)) break; } const XP = [...new Set(k6Pf(X))];
    const ST = lv === 0 ? [`จำนวนเฉพาะที่ไม่เกิน ${N} มีกี่จำนวน`, PR.length, [PR.length + 1, PR.length - 1, 15, 12], 'นับช่องสีทองทั้งหมด'] : lv === 1 ? ['จำนวนเฉพาะที่อยู่ระหว่าง 30 กับ 50 มีกี่จำนวน', PR.filter(p => p > 30).length, [4, 6, 3, 7], '31 37 41 43 47'] : [`ตัวประกอบเฉพาะของ ${X} คือข้อใด`, XP.join(' และ '), [k6hDiv(X).filter(d => d > 1 && d < X && !k6Pr(d)).slice(0, 1).concat(XP.slice(0, 1)).join(' และ '), XP.concat([XP.includes(7) ? 5 : 7]).join(' และ '), XP.slice(0, 1).join('') || '1'], `${X} = ${k6Mul(k6Pf(X))}`];
    const crossed = (k, one = true) => { const S = new Set(one ? [1] : []); P.slice(0, k).forEach(p => { for (let m = 2 * p; m <= N; m += p) S.add(m); }); return S; };
    return { ready: false, init(st) { st.k = 0; st.one = false; },
      ask: st => !st.one ? 'ก่อนเริ่ม: 1 เป็นจำนวนเฉพาะหรือไม่ — แตะคำตอบ' : !st.ready ? (st.k === 0 ? `ตะแกรงหาจำนวนเฉพาะ 1–${N}: แตะ 2 จำนวนเฉพาะตัวแรก แล้วพหุคูณจะถูกขีดฆ่า` : `แตะจำนวนเฉพาะตัวถัดไปที่ยังไม่ถูกขีดฆ่า (${st.k}/${P.length})`) : st.done ? `ช่องสีทองคือจำนวนเฉพาะ` : ST[0],
      hint: st => !st.one ? 'จำนวนเฉพาะต้องมีตัวประกอบ 2 ตัวพอดี คือ 1 กับตัวมันเอง — 1 มีตัวประกอบกี่ตัว?' : !st.ready ? `จำนวนที่น้อยที่สุดที่ยังไม่ถูกขีดฆ่า คือ ${P[st.k]}` : ST[3],
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), C = crossed(st.k, st.one), rows = N / 10, ch = Math.min(40, 220 / rows), cw = 33;
        for (let v = 1; v <= N; v++) { const c = (v - 1) % 10, rr = Math.floor((v - 1) / 10), x = 47 + c * cw, y = 78 + rr * ch, x2 = C.has(v), pd = P.slice(0, st.k).includes(v), gold = st.ready && !x2, nw = J && st.k > 0 && !crossed(st.k - 1).has(v) && x2;
          s += `<g${st.ready || !st.one ? '' : ` data-t="n${v}" class="ad1-tap"`}><rect x="${x}" y="${y}" width="${cw - 3}" height="${ch - 4}" rx="7" fill="${gold || pd ? '#FFE8A3' : x2 ? '#EEF2F7' : '#F6FAFF'}" stroke="${gold || pd ? '#D9A21E' : '#C7D6E6'}" stroke-width="${pd ? 2.5 : 1.4}"/>${ad1T(x + (cw - 3) / 2, y + ch / 2 + 3, v, { s: 14, c: x2 ? '#A9B6C6' : '#1C2D48' })}${x2 ? `<path class="${nw ? 'k5-growx' : ''}" d="M${x + 4} ${y + ch - 9} L${x + cw - 7} ${y + 5}" stroke="#E5487A" stroke-width="2"/>` : ''}</g>`; }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 86, 'จำนวนเฉพาะ คือ', 13.5, '#5B3FB8') + k5Line(497, 108, 'จำนวนที่มีตัวประกอบ', 12.5, '#2B2550') + k5Line(497, 128, '2 ตัวพอดี: 1 กับตัวมันเอง', 12.5, '#C2185B');
        if (!st.one) s += k5Line(497, 166, '1 มีตัวประกอบ: 1', 13, '#245A9C') + bvlBtn('o1', 414, 184, 166, 52, '1 เป็นจำนวนเฉพาะ', '#8A7FC4', 14) + bvlBtn('o0', 414, 246, 166, 52, '1 ไม่ใช่จำนวนเฉพาะ', '#3D7CC9', 14);
        else s += k5Line(497, 160, '1 มีตัวประกอบตัวเดียว', 12.5, '#7890AC') + k5Line(497, 178, '→ ไม่ใช่จำนวนเฉพาะ ✗', 12.5, '#7890AC') + P.map((p, i) => i < st.k ? k5Line(497, 206 + i * 22, `ขีดพหุคูณของ ${p} ✓`, 13, '#1E9C70') : '').join('') + (st.ready ? k5Line(497, 300, 'ที่เหลือเป็นจำนวนเฉพาะ', 12.5, '#B5850F') : '');
        return s; },
      tap(id, st) { if (st.ready) return; if (!st.one) { if (id === 'o1') return { bad: '1 มีตัวประกอบแค่ตัวเดียว คือ 1 ไม่ครบ 2 ตัว จึงไม่ใช่จำนวนเฉพาะ' }; if (id !== 'o0') return; st.one = true; k5Mk(st); sfx.pop && sfx.pop(4); return; } const v = +id.slice(1), C = crossed(st.k), p = P[st.k]; if (v === p) { st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === P.length) st.ready = true; return; } if (v === 1) return { bad: '1 ไม่ใช่จำนวนเฉพาะ (มีตัวประกอบตัวเดียว)' }; if (C.has(v)) return { bad: `${v} ถูกขีดฆ่าแล้ว เพราะเป็นพหุคูณของ ${P.find(q => v % q === 0)}` }; if (P.slice(0, st.k).includes(v)) return; return { bad: `เลือกจำนวนที่น้อยที่สุดที่ยังไม่ถูกขีดฆ่าก่อน คือ ${p}` }; },
      key: st => !st.one ? 'o0' : 'n' + P[st.k], solve(st) { st.one = true; st.k = P.length; st.ready = true; },
      steps: [k6O(ST[1], ST[2])], dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ${X} = ${k6Mul(k6Pf(X))}` : `ถูกต้อง! จำนวนเฉพาะ: ${PR.filter(p => lv === 0 || p > 30).join(' ')}` }; },

  /* 703 ต้นไม้แยกตัวประกอบ */
  c6hTree: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[12, 18, 20, 28, 30, 45], [36, 48, 60, 72, 84, 90], [96, 120, 126, 150, 180, 210]][lv]), PF = k6Pf(N), PS = [...new Set(PF)];
    const ans = k6Mul(PF), wr = [k6Mul([PF[0] * PF[1], ...PF.slice(2)]), k6Mul(PF.slice(1)), k6Mul([2, ...PF]), k6Mul(PF.map((p, i) => i === PF.length - 1 ? (p === 3 ? 5 : 3) : p))];
    return { ready: false, init(st) { st.d = []; },
      ask: st => !st.ready ? `แยกตัวประกอบของ ${N}: แตะจำนวนเฉพาะที่หาร ${st.d.length ? N / st.d.reduce((a, b) => a * b, 1) : N} ลงตัว` : st.done ? `${N} = ${ans}` : st.step === 0 ? `เขียน ${N} ในรูปการแยกตัวประกอบได้อย่างไร` : `ตัวประกอบเฉพาะของ ${N} มีกี่จำนวน (ไม่นับซ้ำ)`,
      hint: st => !st.ready ? 'ลองหารด้วยจำนวนเฉพาะที่น้อยที่สุดก่อน 2 → 3 → 5 → 7' : st.step === 0 ? 'นำใบที่วงกลมทั้งหมดมาคูณกัน' : PS.join(', '),
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), dx = 46, dy = 44; let cur = N;
        const node = (x, y, v, pr, cls) => `<g class="${cls}"><circle cx="${x}" cy="${y}" r="19" fill="${pr ? '#FFE8A3' : '#fff'}" stroke="${pr ? '#D9A21E' : '#7FA6CC'}" stroke-width="${pr ? 3 : 2}"/>${ad1T(x, y + 6, v, { s: v > 99 ? 14 : 16, c: '#1C2D48' })}</g>`;
        let x = 112, y = 86; st.d.forEach((p, i) => { const nx = x + dx, ny = y + dy, lx = x - dx * .7, nw = J && i === st.d.length - 1 ? 'k5-in' : ''; s += `<path d="M${x} ${y + 16} L${lx} ${ny - 16} M${x} ${y + 16} L${nx} ${ny - 16}" stroke="#7FA6CC" stroke-width="2.5"/>` + node(x, y, cur, false, '') + node(lx, ny, p, true, nw); cur /= p; x = nx; y = ny; });
        s += node(x, y, cur, st.ready, J && st.d.length ? 'k5-in' : '');
        s += k6Panel([`${N} = ${st.d.length ? k6Mul(st.d) + (st.ready ? '' : ' × ' + cur) : '?'}`.replace(/× (\d+)$/, '× $1'), st.ready ? 'ใบเป็นจำนวนเฉพาะทั้งหมด' : 'แตะตัวหาร', ''], { s: [st.d.length > 4 ? 12.5 : 14, 13], c: [0, st.ready ? '#1E9C70' : '#7890AC'] });
        if (!st.ready) [2, 3, 5, 7].forEach((p, q) => { s += `<g data-t="p${p}" class="ad1-tap"><rect x="${416 + (q % 2) * 84}" y="${168 + Math.floor(q / 2) * 66}" width="78" height="58" rx="14" fill="#F6FAFF" stroke="#C9B4F2" stroke-width="2"/>${k6Bead(455 + (q % 2) * 84, 197 + Math.floor(q / 2) * 66, p, 20)}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const p = +id.slice(1), cur = N / st.d.reduce((a, b) => a * b, 1); if (cur % p) return { bad: `${cur} ÷ ${p} ไม่ลงตัว ลองจำนวนเฉพาะอื่น` }; st.d.push(p); k5Mk(st); sfx.pop && sfx.pop(st.d.length + 3); if (k6Pr(cur / p)) st.ready = true; },
      key: st => 'p' + k6Pf(N / st.d.reduce((a, b) => a * b, 1))[0], solve(st) { st.d = PF.slice(0, -1); st.ready = true; },
      steps: [k6O(ans, wr), k6O(PS.length, [PF.length, PS.length + 1, PS.length + 2, 1])], dots: () => [], doneMsg: () => `ถูกต้อง! ${N} = ${ans}` }; },

  /* 704 แผนภาพเวนน์ตัวประกอบ */
  c6hVenn: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[12, 18], [16, 24], [15, 20], [20, 30]], [[24, 36], [30, 45], [28, 42], [18, 27]], [[36, 48], [40, 60], [42, 56], [36, 54]]][lv]), Da = k6hDiv(a), Db = k6hDiv(b), U = [...new Set([...Da, ...Db])].sort((x, y) => x - y), Cm = U.filter(v => Da.includes(v) && Db.includes(v)), H = k5G(a, b);
    const tw = Math.min(38, 540 / U.length - 3);
    return { ready: false, init(st) { st.c = []; },
      ask: st => !st.ready ? `แตะตัวประกอบร่วมของ ${a} และ ${b} ให้ลงตรงกลาง (${st.c.length}/${Cm.length})` : st.done ? `ห.ร.ม. ของ ${a} และ ${b} คือ ${H}` : `ห.ร.ม. ของ ${a} และ ${b} คือเท่าใด`,
      hint: st => !st.ready ? `ตัวประกอบร่วมต้องหารทั้ง ${a} และ ${b} ลงตัว` : 'ตัวประกอบร่วมที่มากที่สุด',
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), last = st.c[st.c.length - 1];
        s += `<ellipse cx="225" cy="232" rx="140" ry="76" fill="#DCEBFA" fill-opacity=".7" stroke="#3D7CC9" stroke-width="2.5"/><ellipse cx="375" cy="232" rx="140" ry="76" fill="#FFE8D6" fill-opacity=".6" stroke="#E07B39" stroke-width="2.5"/>` + ad1T(150, 150, `ตัวประกอบของ ${a}`, { s: 14, c: '#245A9C', th: 1 }) + ad1T(450, 150, `ตัวประกอบของ ${b}`, { s: 14, c: '#B85A1E', th: 1 });
        const place = (list, cx, cols, cls) => list.forEach((v, q) => { const x = cx + ((q % cols) - (Math.min(cols, list.length) - 1) / 2) * 34, y = 206 + Math.floor(q / cols) * 30; s += `<g class="${cls(v)}"><rect x="${x - 15}" y="${y - 12}" width="30" height="24" rx="7" fill="#fff" stroke="#7890AC" stroke-width="1.5"/>${ad1T(x, y + 6, v, { s: 14 })}</g>`; });
        place(Cm.filter(v => st.c.includes(v)), 300, 2, v => J && v === last ? 'k5-in' : '');
        if (st.ready) { place(Da.filter(v => !Cm.includes(v)), 160, 3, () => J ? 'k5-in' : ''); place(Db.filter(v => !Cm.includes(v)), 440, 3, () => J ? 'k5-in' : ''); }
        U.forEach((v, q) => { if (st.c.includes(v) || st.ready) return; const x = 300 + (q - (U.length - 1) / 2) * (tw + 3); s += `<g data-t="u${v}" class="ad1-tap"><rect x="${(x - tw / 2).toFixed(1)}" y="56" width="${tw.toFixed(1)}" height="36" rx="9" fill="#F6FAFF" stroke="#3D7CC9" stroke-width="2"/>${ad1T(x.toFixed(1), 81, v, { s: 16 })}</g>`; });
        if (st.ready) s += qzTag(300, 104, `ห.ร.ม. = ตัวที่มากที่สุดตรงกลาง`, { s: 13, ...QZ_GRN, w: 240, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (!Cm.includes(v)) return { bad: `${v} เป็นตัวประกอบของ ${Da.includes(v) ? a : b} เท่านั้น (${Da.includes(v) ? b : a} ÷ ${v} ไม่ลงตัว)` }; st.c.push(v); k5Mk(st); sfx.pop && sfx.pop(st.c.length + 3); if (st.c.length === Cm.length) st.ready = true; },
      key: st => 'u' + Cm.find(v => !st.c.includes(v)), solve(st) { st.c = [...Cm]; st.ready = true; },
      steps: [k6O(H, [Cm[Cm.length - 2] || 1, a * b / H, Math.min(a, b), H * 2])], dots: () => [], doneMsg: () => `ถูกต้อง! ตัวประกอบร่วม ${Cm.join(', ')} → ห.ร.ม. = ${H}` }; },

  /* 705 ลูกปัดจำนวนเฉพาะ จับคู่ */
  c6hBeads: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[12, 18], [20, 30], [18, 24], [12, 30]], [[36, 60], [42, 70], [45, 75], [60, 84]], [[72, 108], [84, 126], [90, 150], [120, 180]]][lv]), A = k6Pf(a), B = k6Pf(b), H = k5G(a, b), Cm = k6Pf(H);
    const need = (() => { const used = [], out = []; A.forEach((p, i) => { const j = B.findIndex((q, k) => q === p && !used.includes(k)); if (j >= 0) { used.push(j); out.push([i, j]); } }); return out; })();
    return { ready: false, init(st) { st.m = []; },
      ask: st => !st.ready ? `แตะลูกปัดของ ${a} ที่มีคู่เหมือนกันใน ${b} (${st.m.length}/${need.length} คู่)` : st.done ? `ห.ร.ม. = ${k6Mul(Cm)} = ${H}` : 'ห.ร.ม. คือเท่าใด',
      hint: st => !st.ready ? 'ลูกปัดสีเดียวกัน เลขเดียวกัน จับเป็นคู่ได้' : `คูณลูกปัดที่จับคู่ได้ ${k6Mul(Cm)}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), mi = st.m.map(k => need[k][0]), mj = st.m.map(k => need[k][1]), last = st.m[st.m.length - 1];
        const row = (L, y, lab, used, pre, tap) => { s += ad1T(64, y + 6, `${lab} =`, { s: 20, c: '#245A9C', a: 'start' }); L.forEach((p, i) => { const x = 170 + i * 52; if (used.includes(i)) { s += `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#C7D6E6" stroke-width="2" stroke-dasharray="4 3"/>`; return; } s += tap ? `<g data-t="${pre}${i}" class="ad1-tap">${k6Bead(x, y, p, 18)}</g>` : k6Bead(x, y, p, 18); if (i < L.length - 1) s += ad1T(x + 26, y + 6, '×', { s: 16, c: '#7890AC' }); }); };
        row(A, 78, a, mi, 'a', !st.ready); row(B, 282, b, mj, 'b', false);
        s += `<rect x="150" y="128" width="300" height="104" rx="18" fill="#FFF6D6" stroke="#E5A92E" stroke-width="2.5" stroke-dasharray="7 5"/>` + ad1T(300, 150, 'คู่ที่ร่วมกัน', { s: 14, c: '#A87A0C', th: 1 });
        st.m.forEach((k, q) => { const p = A[need[k][0]], x = 300 + (q - (st.m.length - 1) / 2) * 58; s += `<g class="${J && k === last ? 'k5-in' : ''}">${k6Bead(x - 11, 190, p, 15)}${k6Bead(x + 11, 190, p, 15)}</g>`; });
        if (st.ready) s += ad1T(300, 226, `ห.ร.ม. = ${k6Mul(Cm)}${st.done ? ' = ' + H : ''}`, { s: 15, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), k = need.findIndex(([x]) => x === i); if (k < 0) return { bad: `${A[i]} ตัวนี้ไม่มีคู่ใน ${b} แล้ว` }; if (st.m.includes(k)) return; st.m.push(k); k5Mk(st); sfx.pop && sfx.pop(st.m.length + 4); if (st.m.length === need.length) st.ready = true; },
      key: st => 'a' + need[need.findIndex((_, k) => !st.m.includes(k))][0], solve(st) { st.m = need.map((_, k) => k); st.ready = true; },
      steps: [k6O(H, [a * b / H, H * Cm[0], Cm.length, H / Cm[0] || 1])], dots: () => [], doneMsg: () => `ถูกต้อง! ห.ร.ม. ของ ${a} และ ${b} = ${k6Mul(Cm)} = ${H}` }; },

  /* 706 ตั้งหารสั้นหา ห.ร.ม. */
  c6hLadH: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[18, 24], [20, 28], [16, 40], [27, 45]], [[48, 72], [60, 90], [42, 105], [54, 90]], [[84, 126], [96, 144], [120, 168], [90, 135]]][lv]), H = k5G(a, b), D = k6Pf(H);
    return { ready: false, init(st) { st.d = []; st.stop = false; },
      ask: st => !st.ready ? 'ตั้งหารสั้น: แตะจำนวนเฉพาะที่หารได้ลงตัวทั้งสองจำนวน หรือแตะ “หยุด”' : st.done ? `ห.ร.ม. = ${k6Mul(D)} = ${H}` : 'ห.ร.ม. คือเท่าใด',
      hint: st => { if (st.ready) return 'นำตัวหารด้านซ้ายมาคูณกัน'; const g = k5G(a, b) / st.d.reduce((x, y) => x * y, 1); return g > 1 ? `ลอง ${k6Pf(g)[0]}` : 'ไม่มีจำนวนใดหารทั้งสองลงตัวแล้ว'; },
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), rows = [[a, b]]; st.d.forEach(p => { const R = rows[rows.length - 1]; rows.push(R.map(v => v / p)); });
        s += `<g class="${J ? 'k5-in' : ''}">${k6hLadder(rows, st.d, 150, 100, { cw: 84, rh: Math.min(42, 196 / Math.max(1, rows.length - 1)), last: st.ready ? '#E5487A' : '' })}</g>`;
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, 'ตัวหาร', 15, '#5B3FB8');
        if (!st.ready) { [2, 3, 5, 7].forEach((p, q) => { s += `<g data-t="p${p}" class="ad1-tap"><rect x="${418 + (q % 2) * 82}" y="${102 + Math.floor(q / 2) * 62}" width="76" height="54" rx="14" fill="#F6FAFF" stroke="#C9B4F2" stroke-width="2"/>${k6Bead(456 + (q % 2) * 82, 129 + Math.floor(q / 2) * 62, p, 19)}</g>`; }); s += bvlBtn('stop', 418, 236, 158, 58, 'หยุด', '#E5487A', 18); }
        else s += k5Line(497, 140, 'ผลหารแถวล่าง', 14, '#2B2550') + k5Line(497, 166, 'ไม่มีตัวหารร่วมแล้ว', 14, '#E5487A') + k5Line(497, 220, 'ห.ร.ม. =', 15, '#1E9C70') + k5Line(497, 250, k6Mul(D), D.length > 4 ? 13 : 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const cur = st.d.reduce((x, y) => x * y, 1), x = a / cur, y = b / cur, g = k5G(x, y);
        if (id === 'stop') { if (g > 1) return { bad: `${x} และ ${y} ยังหารด้วย ${k6Pf(g)[0]} ได้ทั้งคู่` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); return; }
        const p = +id.slice(1); if (g === 1) return { bad: `${x} และ ${y} ไม่มีตัวหารร่วมแล้ว แตะ “หยุด”` }; if (x % p || y % p) return { bad: `${p} หาร ${x % p ? x : y} ไม่ลงตัว` }; st.d.push(p); k5Mk(st); sfx.pop && sfx.pop(st.d.length + 3); },
      key: st => { const cur = st.d.reduce((x, y) => x * y, 1), g = k5G(a / cur, b / cur); return g > 1 ? 'p' + k6Pf(g)[0] : 'stop'; }, solve(st) { st.d = [...D]; st.ready = true; },
      steps: [k6O(H, [a * b / H, D.reduce((x, y) => x + y, 0), H * 2, a / H * (b / H)])], dots: () => [], doneMsg: () => `ถูกต้อง! ห.ร.ม. = ${k6Mul(D)} = ${H}` }; },

  /* 707 เยติกระโดด หา ค.ร.น. */
  c6hFrog: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[4, 6], [3, 4], [6, 8], [2, 5]], [[6, 9], [8, 12], [4, 10], [6, 10]], [[9, 12], [10, 15], [12, 18], [8, 10]]][lv]), Lc = k5L(a, b), U = 500 / Lc, X = v => 60 + v * U;
    return { ready: false, init(st) { st.A = 0; st.B = 0; st.last = ''; },
      ask: st => !st.ready ? `เยติฟ้ากระโดดทีละ ${a} เยติส้มกระโดดทีละ ${b} — ให้ตัวที่อยู่ข้างหลังกระโดด จนลงจุดเดียวกัน` : st.done ? `ค.ร.น. ของ ${a} และ ${b} คือ ${Lc}` : st.step === 0 ? `ค.ร.น. ของ ${a} และ ${b} คือเท่าใด` : 'ถ้ากระโดดต่อ จะลงจุดเดียวกันอีกครั้งที่จำนวนใด',
      hint: st => !st.ready ? (st.A <= st.B ? 'เยติฟ้าอยู่ข้างหลัง' : 'เยติส้มอยู่ข้างหลัง') : st.step === 0 ? 'จุดแรกที่ลงพร้อมกัน' : `${Lc} + ${Lc}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st);
        s += `<path d="M50 178 H570" stroke="#7890AC" stroke-width="3"/>`; for (let v = 0; v <= Lc; v++) { const big = v % a === 0 || v % b === 0; s += `<path d="M${X(v).toFixed(1)} ${big ? 170 : 174} V${big ? 186 : 182}" stroke="#7890AC" stroke-width="${big ? 2 : 1}"/>`; if (v % a === 0 && v <= st.A || v % b === 0 && v <= st.B || v === 0) s += ad1T(X(v).toFixed(1), 204, v, { s: 13, c: '#1C2D48' }); }
        for (let v = a; v <= st.A; v += a) s += `<path d="M${X(v - a).toFixed(1)} 160 Q${X(v - a / 2).toFixed(1)} ${118} ${X(v).toFixed(1)} 160" fill="none" stroke="#3D7CC9" stroke-width="2.4" stroke-dasharray="5 4"/><circle cx="${X(v).toFixed(1)}" cy="164" r="4" fill="#3D7CC9"/>`;
        for (let v = b; v <= st.B; v += b) s += `<path d="M${X(v - b).toFixed(1)} 196 Q${X(v - b / 2).toFixed(1)} ${244} ${X(v).toFixed(1)} 196" fill="none" stroke="#E07B39" stroke-width="2.4" stroke-dasharray="5 4"/><circle cx="${X(v).toFixed(1)}" cy="192" r="4" fill="#E07B39"/>`;
        s += k6Yeti(X(st.A), 112, .9, '#DCEBFA', J && st.last === 'A' ? ' class="k5-pop"' : '') + k6Yeti(X(st.B), 252, .9, '#FFE3CC', J && st.last === 'B' ? ' class="k5-pop"' : '');
        if (st.ready) s += qzTag(X(Lc) - 20, 142, `พบกันที่ ${Lc}!`, { s: 13, ...QZ_GRN, w: 100, th: 1 });
        if (!st.ready) s += bvlBtn('A', 70, 280, 220, 34, `เยติฟ้ากระโดด +${a}`, '#3D7CC9', 15) + bvlBtn('B', 310, 280, 220, 34, `เยติส้มกระโดด +${b}`, '#E07B39', 15);
        return s; },
      tap(id, st) { if (st.ready) return; const behind = st.A <= st.B ? 'A' : 'B'; if (id !== behind) return { bad: `${id === 'A' ? 'เยติฟ้า' : 'เยติส้ม'}อยู่ข้างหน้าแล้ว ให้ตัวที่อยู่ข้างหลังกระโดดก่อน` }; if (id === 'A') st.A += a; else st.B += b; st.last = id; k5Mk(st); sfx.pop && sfx.pop(Math.min(12, (st.A + st.B) % 9 + 3)); if (st.A === st.B) st.ready = true; },
      key: st => st.A <= st.B ? 'A' : 'B', solve(st) { st.A = Lc; st.B = Lc; st.ready = true; },
      steps: [k6O(Lc, [a * b === Lc ? Lc + a : a * b, Lc - a, k5G(a, b), Lc + b]), k6O(2 * Lc, [Lc + a, Lc + b, 3 * Lc, a * b + Lc])], dots: () => [], doneMsg: () => `ถูกต้อง! ค.ร.น. ของ ${a} และ ${b} = ${Lc}` }; },

  /* 708 ถุงลูกปัด ค.ร.น. */
  c6hBag: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[12, 18], [8, 12], [10, 15], [6, 8]], [[18, 24], [20, 30], [12, 30], [24, 36]], [[24, 90], [36, 60], [28, 42], [45, 60]]][lv]), A = k6Pf(a), B = k6Pf(b), Lc = k5L(a, b), LF = k6Pf(Lc);
    const cnt = (L, p) => L.filter(q => q === p).length, cover = (bag, L) => { const used = {}; return L.map(p => { used[p] = (used[p] || 0) + 1; return cnt(bag, p) >= used[p]; }); };
    return { ready: false, init(st) { st.g = []; },
      ask: st => !st.ready ? `ใส่ลูกปัดลงถุงให้พอสร้างได้ทั้ง ${a} และ ${b} โดยใช้น้อยที่สุด` : st.done ? `ค.ร.น. = ${k6Mul(LF)} = ${Lc}` : st.step === 0 ? `ค.ร.น. ของ ${a} และ ${b} คือเท่าใด` : `${Lc} ÷ ${a} เท่ากับเท่าใด`,
      hint: st => !st.ready ? 'ดูลูกปัดที่ยังไม่มีเครื่องหมายถูก' : st.step === 0 ? k6Mul(LF) : `${Lc} ÷ ${a}`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st);
        [[A, a, 92, cover(st.g, A)], [B, b, 152, cover(st.g, B)]].forEach(([L, n, y, cv]) => { s += ad1T(52, y + 6, `${n} =`, { s: 18, c: '#245A9C', a: 'start' }); L.forEach((p, i) => { const x = 130 + i * 44; s += k6Bead(x, y, p, 15) + (cv[i] ? `<circle cx="${x + 12}" cy="${y - 12}" r="8" fill="#1E9C70"/><path d="M${x + 8} ${y - 12} l3 3 l5 -6" stroke="#fff" stroke-width="2" fill="none"/>` : ''); }); if (cv.every(Boolean)) s += ad1T(130 + L.length * 44, y + 6, 'ครบ ✓', { s: 13, c: '#1E9C70', a: 'start', th: 1 }); });
        s += `<path d="M120 206 Q100 300 150 304 H274 Q324 300 304 206 Q296 196 212 196 Q128 196 120 206Z" fill="#F2D9B3" stroke="#A8743A" stroke-width="2.5"/><path d="M150 200 Q212 186 274 200" stroke="#A8743A" stroke-width="2.5" fill="none"/>` + ad1T(212, 296, 'ถุง ค.ร.น.', { s: 12, c: '#7A4E1E', th: 1 });
        st.g.forEach((p, i) => { s += k6Bead(152 + (i % 6) * 24, 232 + Math.floor(i / 6) * 28, p, 11, J && i === st.g.length - 1 ? ' class="k5-in"' : ''); });
        s += k6Panel([`ในถุง: ${st.g.length ? k6Mul(st.g) : '-'}`, st.ready ? `= ${Lc}` : ''], { s: [13.5, 15], c: ['#5B3FB8', '#1E9C70'] });
        if (!st.ready) [2, 3, 5, 7].forEach((p, q) => { s += `<g data-t="p${p}" class="ad1-tap"><rect x="${416 + (q % 2) * 84}" y="${150 + Math.floor(q / 2) * 74}" width="78" height="64" rx="14" fill="#F6FAFF" stroke="#C9B4F2" stroke-width="2"/>${k6Bead(455 + (q % 2) * 84, 182 + Math.floor(q / 2) * 74, p, 20)}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const p = +id.slice(1), mx = Math.max(cnt(A, p), cnt(B, p)); if (!mx) return { bad: `ทั้ง ${a} และ ${b} ไม่มี ${p} เป็นตัวประกอบ` }; if (cnt(st.g, p) >= mx) return { bad: `ลูกปัด ${p} มีพอแล้ว (ต้องการมากที่สุด ${mx} ลูก)` }; st.g.push(p); st.g.sort((x, y) => x - y); k5Mk(st); sfx.pop && sfx.pop(st.g.length + 3); if (st.g.length === LF.length) st.ready = true; },
      key: st => 'p' + LF.find(p => cnt(st.g, p) < cnt(LF, p)), solve(st) { st.g = [...LF]; st.ready = true; },
      steps: [k6O(Lc, [a * b === Lc ? Lc * 2 : a * b, k5G(a, b), Lc + LF[0], Lc / LF[0]]), k6O(Lc / a, [Lc / b, a, Lc / a + 1, b])], dots: () => [], doneMsg: () => `ถูกต้อง! ค.ร.น. = ${k6Mul(LF)} = ${Lc}` }; },

  /* 709 ตั้งหารสั้นหา ค.ร.น. */
  c6hLadL: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[[12, 18], [8, 20], [15, 25], [16, 24]], [[4, 6, 10], [6, 8, 12], [6, 9, 15], [4, 10, 12]], [[8, 12, 18], [10, 12, 15], [6, 14, 21], [12, 16, 20]]][lv]), Lc = N.reduce((x, y) => k5L(x, y));
    const row = d => { let R = [...N]; d.forEach(p => { R = R.map(v => v % p ? v : v / p); }); return R; }, nxt = R => [2, 3, 5, 7].find(p => R.filter(v => v % p === 0).length >= 2);
    const D = []; for (let R = [...N], p = nxt(R); p; R = R.map(v => v % p ? v : v / p), p = nxt(R)) D.push(p); const FR = row(D);
    return { ready: false, init(st) { st.d = []; },
      ask: st => !st.ready ? `ตั้งหารสั้นหา ค.ร.น.: แตะจำนวนเฉพาะที่หารได้ลงตัว${N.length > 2 ? 'อย่างน้อย 2 จำนวน' : 'ทั้งสองจำนวน'} หรือ “หยุด”` : st.done ? `ค.ร.น. = ${k6Mul([...D, ...FR.filter(v => v > 1)])} = ${Lc}` : 'ค.ร.น. คือเท่าใด',
      hint: st => { if (st.ready) return 'คูณตัวหารด้านซ้ายทั้งหมด กับผลหารแถวล่างทุกตัว'; const p = nxt(row(st.d)); return p ? `ลอง ${p}${N.length > 2 ? ' (ตัวที่หารไม่ลงตัวให้ดึงลงมา)' : ''}` : 'ไม่มีจำนวนเฉพาะใดหารได้ 2 จำนวนแล้ว'; },
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), rows = [[...N]]; st.d.forEach(p => rows.push(rows[rows.length - 1].map(v => v % p ? v : v / p)));
        s += `<g class="${J ? 'k5-in' : ''}">${k6hLadder(rows, st.d, N.length > 2 ? 110 : 140, 100, { cw: N.length > 2 ? 72 : 88, rh: Math.min(40, 196 / Math.max(1, rows.length - 1)), last: st.ready ? '#E5487A' : '' })}</g>`;
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, 'ตัวหาร', 15, '#5B3FB8');
        if (!st.ready) { [2, 3, 5, 7].forEach((p, q) => { s += `<g data-t="p${p}" class="ad1-tap"><rect x="${418 + (q % 2) * 82}" y="${102 + Math.floor(q / 2) * 62}" width="76" height="54" rx="14" fill="#F6FAFF" stroke="#C9B4F2" stroke-width="2"/>${k6Bead(456 + (q % 2) * 82, 129 + Math.floor(q / 2) * 62, p, 19)}</g>`; }); s += bvlBtn('stop', 418, 236, 158, 58, 'หยุด', '#E5487A', 18); }
        else s += k5Line(497, 140, 'คูณตัวหาร', 14) + k5Line(497, 166, 'กับแถวล่างทุกตัว', 14, '#E5487A') + k5Line(497, 220, 'ค.ร.น. =', 15, '#1E9C70') + k5Line(497, 250, k6Mul([...D, ...FR.filter(v => v > 1)]), D.length + FR.length > 5 ? 12 : 14, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const R = row(st.d), p0 = nxt(R);
        if (id === 'stop') { if (p0) return { bad: `ยังมี ${p0} ที่หารได้ ${R.filter(v => v % p0 === 0).length} จำนวน` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); return; }
        const p = +id.slice(1), c = R.filter(v => v % p === 0).length; if (!p0) return { bad: 'ไม่มีจำนวนเฉพาะใดหารได้ 2 จำนวนแล้ว แตะ “หยุด”' }; if (c < 2) return { bad: `${p} หารได้ลงตัว${c ? 'แค่ 1 จำนวน' : 'ไม่ได้เลย'} ต้องหารได้อย่างน้อย 2 จำนวน` }; st.d.push(p); k5Mk(st); sfx.pop && sfx.pop(st.d.length + 3); },
      key: st => { const p = nxt(row(st.d)); return p ? 'p' + p : 'stop'; }, solve(st) { st.d = [...D]; st.ready = true; },
      steps: [k6O(Lc, [D.reduce((x, y) => x * y, 1), N.reduce((x, y) => x * y, 1), Lc * 2, Lc / FR.find(v => v > 1) || Lc + 6])], dots: () => [], doneMsg: () => `ถูกต้อง! ค.ร.น. = ${k6Mul([...D, ...FR.filter(v => v > 1)])} = ${Lc}` }; },

  /* 710 ตาชั่ง ห.ร.ม. × ค.ร.น. = ผลคูณ */
  c6hScale: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[12, 18], [8, 12], [10, 15], [16, 24], [18, 30], [20, 30], [24, 36], [14, 21]]), H = k5G(a, b), Lc = k5L(a, b), P = a * b;
    const T = lv === 0 ? { k: 'ค.ร.น.', v: Lc, L: ['ห.ร.ม.', H, 'ค.ร.น.', '?'], R: [a, b], w: [P, a + b, Lc * 2] } : lv === 1 ? { k: `จำนวนที่สอง`, v: b, L: ['ห.ร.ม.', H, 'ค.ร.น.', Lc], R: [a, '?'], w: [Lc, b + H, Lc / H] } : { k: 'ค.ร.น.', v: Lc, L: ['ห.ร.ม.', H, 'ค.ร.น.', '?'], R: [`ผลคูณ ${P}`], w: [P / 2, P - H, Lc + H] };
    const C = shuffle([T.v, ...T.w.filter(x => x !== T.v && x > 0)].filter((x, i, A) => A.indexOf(x) === i)).slice(0, 4); if (!C.includes(T.v)) C[0] = T.v;
    return { ready: false, init(st) { st.t = 0; st.p = -1; },
      ask: st => !st.ready ? `ห.ร.ม. × ค.ร.น. = ผลคูณของสองจำนวน — แตะตุ้มที่วางแทน “?” แล้วตาชั่งสมดุล` : st.done ? `${T.k} = ${T.v}` : `${H} × ${Lc} = ${lv === 1 ? `${a} × ?` : lv === 2 ? '?' : `${a} × ${b}`} มีค่าเท่าใด`,
      hint: st => !st.ready ? (lv === 1 ? `? = ${H} × ${Lc} ÷ ${a}` : `? = ${P} ÷ ${H}`) : `${H} × ${Lc}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), ang = st.ready ? 0 : st.t * 8, cx = 300, cy = 120;
        s += `<path d="M${cx} ${cy} V246 M${cx - 50} 250 H${cx + 50}" stroke="#7890AC" stroke-width="6" stroke-linecap="round"/><path d="M${cx - 20} 246 L${cx} ${cy + 6} L${cx + 20} 246Z" fill="#BFD3E8"/>`;
        s += `<g transform="rotate(${ang} ${cx} ${cy})"><path d="M${cx - 190} ${cy} H${cx + 190}" stroke="#245A9C" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="8" fill="#245A9C"/>`;
        [[-1, T.L, '#DCEBFA'], [1, T.R, '#FFE8D6']].forEach(([sd, L, f]) => { const px = cx + sd * 170, py = cy + 62; s += `<g transform="rotate(${-ang} ${px} ${cy})"><path d="M${px} ${cy} L${px - 70} ${py} M${px} ${cy} L${px + 70} ${py}" stroke="#7890AC" stroke-width="1.5"/><path d="M${px - 80} ${py} H${px + 80} Q${px + 70} ${py + 20} ${px} ${py + 20} Q${px - 70} ${py + 20} ${px - 80} ${py}Z" fill="${f}" stroke="#7890AC" stroke-width="2"/>`;
          const items = sd < 0 ? [[`ห.ร.ม.`, L[1]], ['ค.ร.น.', L[3] === '?' && st.ready ? T.v : L[3]]] : L.map(v => ['', v === '?' && st.ready ? T.v : v]);
          items.forEach(([lab, v], q) => { const bx = px + (q - (items.length - 1) / 2) * 72, isQ = v === '?'; s += `<g class="${st.ready && J && String(v) === String(T.v) ? 'k5-pop' : ''}"><path d="M${bx - 28} ${py} L${bx - 22} ${py - 42} H${bx + 22} L${bx + 28} ${py}Z" fill="${isQ ? '#FFF6D6' : '#fff'}" stroke="${isQ ? '#E5A92E' : '#245A9C'}" stroke-width="2.5" stroke-dasharray="${isQ ? '5 3' : ''}"/>${lab ? ad1T(bx, py - 28, lab, { s: 10, c: '#7890AC', th: 1 }) : ''}${ad1T(bx, py - (lab ? 8 : 14), v, { s: String(v).length > 5 ? 11 : 16, c: '#1C2D48', th: String(v).length > 5 })}</g>` + (q < items.length - 1 ? ad1T(bx + 36, py - 14, '×', { s: 16, c: '#7890AC' }) : ''); });
          s += '</g>'; });
        s += '</g>';
        if (!st.ready) C.forEach((v, q) => { s += `<g data-t="w${q}" class="ad1-tap"><path d="M${120 + q * 100} 312 L${128 + q * 100} 270 H${172 + q * 100} L${180 + q * 100} 312Z" fill="#FFF6D6" stroke="#E5A92E" stroke-width="2.5"/>${ad1T(150 + q * 100, 298, v, { s: 16, c: '#7A5A08' })}</g>`; });
        else s += ad1T(300, 296, 'สมดุล! ทั้งสองข้างหนักเท่ากัน', { s: 16, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = C[+id.slice(1)]; st.p = +id.slice(1); if (v !== T.v) { const left = lv === 1 ? H * Lc : H * v, right = lv === 1 ? a * v : P; st.t = left > right ? -1 : 1; k5Mk(st); return { bad: `ซ้าย ${fmt(left)} ขวา ${fmt(right)} ไม่เท่ากัน ตาชั่งเอียง` }; } st.t = 0; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: () => 'w' + C.indexOf(T.v), solve(st) { st.ready = true; },
      steps: [k6O(fmt(P), [fmt(P + H), fmt(H + Lc), fmt(Lc), fmt(a + b)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${H} × ${Lc} = ${a} × ${b} = ${fmt(P)}` }; },

  /* 711 ตัดริบบิ้น */
  c6hCut: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([[[12, 18], [16, 24], [20, 30], [18, 27]], [[24, 36], [30, 45], [32, 48], [36, 54]], [[24, 36, 48], [30, 45, 60], [18, 30, 42], [20, 30, 50]]][lv]), H = N.reduce((x, y) => k5G(x, y)), M = Math.max(...N), tot = N.reduce((x, y) => x + y / H, 0);
    const dv = k6hDiv(H).filter(d => d > 1 && d < H), cand = shuffle([H, ...(dv.length ? [pick(dv)] : []), H * 2 <= M && N.some(n => n % (H * 2)) ? H * 2 : H + 1, H + (H > 3 ? 2 : 3), N[0] % 4 === 0 && N[1] % 4 ? 4 : H * 3].filter((v, i, A) => A.indexOf(v) === i && v > 1)).slice(0, 4); if (!cand.includes(H)) cand[0] = H; const COL = ['#E5487A', '#3D7CC9', '#E5A92E'];
    return { ready: false, init(st) { st.c = 0; },
      ask: st => !st.ready ? `ริบบิ้นยาว ${N.join(', ')} ซม. ตัดเป็นท่อนยาวเท่ากันให้ยาวที่สุดไม่เหลือเศษ — แตะความยาวท่อน` : st.done ? `ได้ทั้งหมด ${tot} ท่อน` : 'ตัดได้ทั้งหมดกี่ท่อน',
      hint: st => !st.ready ? `ความยาวท่อนต้องหาร ${N.join(', ')} ลงตัวทุกเส้น และมากที่สุด (ห.ร.ม.)` : N.map(n => `${n} ÷ ${H}`).join(' + '),
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), u = 470 / M, c = st.c;
        N.forEach((n, i) => { const y = 74 + i * (N.length > 2 ? 54 : 70); s += ad1T(74, y + 20, `${n}`, { s: 15, c: COL[i], a: 'end' }) + `<rect x="84" y="${y}" width="${(n * u).toFixed(1)}" height="28" rx="6" fill="${COL[i]}" fill-opacity=".85"/>`;
          if (c) { const k = Math.floor(n / c), rm = n - k * c; for (let q = 1; q <= k; q++) s += `<path class="${J ? 'k5-pop' : ''}" d="M${(84 + q * c * u).toFixed(1)} ${y - 6} V${y + 34}" stroke="#1C2D48" stroke-width="2.5" stroke-dasharray="4 2"/>`; if (rm) s += `<rect x="${(84 + k * c * u).toFixed(1)}" y="${y}" width="${(rm * u).toFixed(1)}" height="28" fill="#fff" fill-opacity=".6" stroke="#E5487A" stroke-width="2" stroke-dasharray="3 2"/>` + ad1T((84 + (k * c + rm / 2) * u).toFixed(1), y - 6, `เศษ ${rm}`, { s: 11, c: '#E5487A', th: 1 }); else s += ad1T((80 + n * u).toFixed(1), y + 19, `${k} ท่อน`, { s: 12, c: '#fff', a: 'end', th: 1 }); } });
        if (!st.ready) cand.forEach((v, q) => { s += bvlBtn('c' + v, 74 + q * 116, 254, 104, 50, `ท่อนละ ${v}`, '#3D7CC9', 15); });
        else s += ad1T(300, 286, `ยาวท่อนละ ${H} ซม. = ห.ร.ม. ของ ${N.join(', ')}`, { s: 15, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); st.c = v; k5Mk(st); const bad = N.find(n => n % v); if (bad) return { bad: `${bad} ÷ ${v} ไม่ลงตัว เหลือเศษ` }; if (v !== H) return { bad: `ตัดท่อนละ ${v} ได้พอดี แต่ยังไม่ยาวที่สุด ลองให้ยาวกว่านี้` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'c' + H, solve(st) { st.c = H; st.ready = true; },
      steps: [k6O(tot, [N.length, tot + 1, N.reduce((x, y) => x + y, 0) / H + 1, H])], dots: () => [], doneMsg: () => `ถูกต้อง! ท่อนละ ${H} ซม. ได้ ${tot} ท่อน` }; },

  /* 712 เกิดพร้อมกัน */
  c6hBlink: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b] = pick([[[4, 6], [3, 5], [6, 8], [4, 10]], [[6, 9], [8, 12], [10, 15], [6, 10]], [[12, 18], [15, 20], [10, 25], [12, 20]]][lv]), Lc = k5L(a, b), R = Math.round(Lc * 1.5), U = 500 / R, X = v => 58 + v * U;
    const W = ['ไฟสีแดงกะพริบทุก', 'ระฆังวัดตีทุก', 'รถเมล์สาย 1 ออกทุก'][lv], W2 = ['ไฟสีฟ้ากะพริบทุก', 'ระฆังโรงเรียนตีทุก', 'รถเมล์สาย 2 ออกทุก'][lv], un = lv === 0 ? 'วินาที' : 'นาที', h0 = pick([7, 8, 9]), tm = m => `${h0 + Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')} น.`;
    const ev = range(1, R).filter(v => v % a === 0 || v % b === 0);
    return { ready: false, init(st) { st.t = 0; },
      ask: st => !st.ready ? `${W} ${a} ${un} ${W2} ${b} ${un} เริ่มพร้อมกัน — แตะเวลาที่เกิดพร้อมกันครั้งต่อไป` : st.done ? `พร้อมกันอีกครั้งใน ${Lc} ${un}${lv ? ` (เวลา ${tm(Lc)})` : ''}` : st.step === 0 ? `อีกกี่${un}จึงเกิดพร้อมกันอีกครั้ง` : `ถ้าเริ่มพร้อมกันเวลา ${tm(0)} จะพร้อมกันอีกครั้งเวลาใด`,
      hint: st => !st.ready ? 'หาจุดที่มีทั้งจุดสีแดงและสีฟ้า' : st.step === 0 ? `ค.ร.น. ของ ${a} และ ${b}` : `${tm(0)} + ${Lc} นาที`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st);
        s += `<path d="M48 190 H572" stroke="#7890AC" stroke-width="3"/>` + ad1T(X(0), 214, 0, { s: 12 });
        for (let v = 1; v <= R; v++) s += `<path d="M${X(v).toFixed(1)} 186 V194" stroke="#B9C7D6" stroke-width="1"/>`;
        ev.forEach(v => { const A = v % a === 0, B = v % b === 0, x = X(v).toFixed(1), on = st.t === v; s += `<g${st.ready ? '' : ` data-t="t${v}" class="ad1-tap"`}><rect x="${x - 10}" y="104" width="20" height="120" fill="transparent"/>${A ? `<circle class="${on && J ? 'k5-pop' : ''}" cx="${x}" cy="150" r="9" fill="#E5487A"/><path d="M${x} 159 V186" stroke="#E5487A" stroke-width="1.5" stroke-dasharray="2 2"/>` : ''}${B ? `<circle class="${on && J ? 'k5-pop' : ''}" cx="${x}" cy="118" r="9" fill="#3D7CC9"/><path d="M${x} 127 V186" stroke="#3D7CC9" stroke-width="1.5" stroke-dasharray="2 2"/>` : ''}${ad1T(x, 214, v, { s: 11, c: A && B ? '#1E9C70' : '#7890AC' })}</g>`; });
        s += `<circle cx="70" cy="74" r="9" fill="#E5487A"/>` + ad1T(86, 79, `ทุก ${a} ${un}`, { s: 13, c: '#E5487A', a: 'start', th: 1 }) + `<circle cx="230" cy="74" r="9" fill="#3D7CC9"/>` + ad1T(246, 79, `ทุก ${b} ${un}`, { s: 13, c: '#3D7CC9', a: 'start', th: 1 });
        if (st.ready) s += qzTag(X(Lc), 252, `พร้อมกันที่ ${Lc}`, { s: 13, ...QZ_GRN, w: 110, th: 1 }) + ad1T(300, 296, `ค.ร.น. ของ ${a} และ ${b} = ${Lc}`, { s: 15, c: '#1E9C70', th: 1 });
        else s += ad1T(300, 280, `${un}ที่`, { s: 13, c: '#7890AC', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); st.t = v; k5Mk(st); if (v % a || v % b) return { bad: `ที่ ${v} มีแค่${v % a ? 'สีฟ้า' : 'สีแดง'} ยังไม่พร้อมกัน` }; if (v !== Lc) return { bad: `${v} พร้อมกันจริง แต่ยังไม่ใช่ครั้งแรก ดูจุดที่ใกล้กว่านี้` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 't' + Lc, solve(st) { st.t = Lc; st.ready = true; },
      steps: [k6O(Lc, [a * b === Lc ? Lc + a : a * b, Lc - a, k5G(a, b), Lc + b]), ...(lv ? [k6O(tm(Lc), [tm(a * b === Lc ? Lc + 10 : a * b), tm(Lc + a), tm(k5G(a, b))])] : [])], dots: () => [], doneMsg: () => `ถูกต้อง! ค.ร.น. ของ ${a} และ ${b} = ${Lc}` }; },

  /* 713 ใช้ ห.ร.ม. หรือ ค.ร.น. */
  c6hWhich: (_i, _b, _m, r) => { const lv = r.lv || 0, PH = [[12, 18], [16, 24], [20, 30], [24, 36], [18, 27], [30, 45]], PL = [[4, 6], [6, 8], [6, 9], [8, 12], [10, 15], [3, 4]];
    const HB = [([x, y]) => `ตัดเชือก ${x} และ ${y} ม. ยาวเท่ากันยาวที่สุด`, ([x, y]) => `แบ่งดินสอ ${x} แท่ง ยางลบ ${y} ก้อน ให้มากคนที่สุด`, ([x, y]) => `จัดนักเรียนชาย ${x} หญิง ${y} คน เป็นกลุ่มใหญ่ที่สุด`, ([x, y]) => `ปูกระเบื้องจัตุรัสใหญ่สุดบนพื้น ${x} × ${y} ม.`];
    const LB = [([x, y]) => `ไฟกะพริบทุก ${x} และ ${y} วินาที พร้อมกันอีกเมื่อใด`, ([x, y]) => `จำนวนที่น้อยที่สุดที่ ${x} และ ${y} หารลงตัว`, ([x, y]) => `ซื้อขนมกล่องละ ${x} และ ${y} ชิ้น ให้ได้เท่ากันน้อยที่สุด`, ([x, y]) => `รถออกทุก ${x} และ ${y} นาที ออกพร้อมกันอีกเมื่อใด`];
    const nH = lv === 2 ? rnd(2, 4) : 3, C = shuffle([...shuffle(HB).slice(0, nH).map(f => { const p = pick(PH); return { t: f(p), k: 'h', v: k5G(...p) }; }), ...shuffle(LB).slice(0, 6 - nH).map(f => { const p = pick(PL); return { t: f(p), k: 'l', v: k5L(...p) }; })]), Z = C[5];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `โจทย์นี้ใช้ ห.ร.ม. หรือ ค.ร.น.? แตะถาด (${st.k}/6)` : st.done ? `${Z.t} → ${Z.v}` : `ข้อสุดท้าย “${Z.t}” ตอบเท่าใด`,
      hint: st => !st.ready ? 'แบ่ง/ตัดให้ “มากที่สุด ยาวที่สุด” ใช้ ห.ร.ม. · “พร้อมกันอีก น้อยที่สุด” ใช้ ค.ร.น.' : `ใช้ ${Z.k === 'h' ? 'ห.ร.ม.' : 'ค.ร.น.'}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 128, '#C9B4F2', '#fff'); const J = k5J(st), cur = C[st.k];
        if (cur) s += `<g class="${J ? 'k5-in' : ''}">${k5Line(300, 84, cur.t, 17, '#1C2D48')}</g>` + ad1T(300, 130, `โจทย์ที่ ${st.k + 1}`, { s: 13, c: '#7890AC', th: 1 }); else s += ad1T(300, 100, 'แยกครบแล้ว!', { s: 20, c: '#1E9C70', th: 1 });
        [['h', 30, 'ใช้ ห.ร.ม.', '#3D7CC9', 'มากที่สุด · ยาวที่สุด'], ['l', 306, 'ใช้ ค.ร.น.', '#E07B39', 'พร้อมกันอีก · น้อยที่สุด']].forEach(([k, x, t, c, sub]) => { const got = C.slice(0, st.k).filter(q => q.k === k);
          s += `<g${st.ready ? '' : ` data-t="${k}" class="ad1-tap"`}><rect x="${x}" y="168" width="264" height="150" rx="18" fill="#fff" stroke="${c}" stroke-width="3"/>${ad1T(x + 132, 194, t, { s: 17, c, th: 1 })}${ad1T(x + 132, 214, sub, { s: 11.5, c: '#7890AC', th: 1 })}`;
          got.forEach((q, i) => { s += `<g class="${J && q === C[st.k - 1] ? 'k5-pop' : ''}"><rect x="${x + 10}" y="${224 + i * 22}" width="244" height="19" rx="6" fill="${k === 'h' ? '#EAF3FC' : '#FFF1E6'}"/>${k5Line(x + 132, 238 + i * 22, q.t.length > 44 ? q.t.slice(0, 43) + '…' : q.t, 9.5, '#2B2550')}</g>`; }); s += '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const c = C[st.k]; if (id !== c.k) return { bad: c.k === 'h' ? 'แบ่ง/ตัดให้ได้มากที่สุดหรือยาวที่สุด ใช้ ห.ร.ม.' : 'หาเวลาที่พร้อมกันอีก หรือจำนวนน้อยที่สุดที่หารลงตัว ใช้ ค.ร.น.' }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === 6) st.ready = true; },
      key: st => C[st.k].k, solve(st) { st.k = 6; st.ready = true; },
      steps: [k6O(Z.v, Z.k === 'h' ? [Z.v * 2, Z.v / 2 === Math.floor(Z.v / 2) ? Z.v / 2 : Z.v + 1, Z.v * 3, Z.v + 2] : [Z.v / 2 === Math.floor(Z.v / 2) ? Z.v / 2 : Z.v - 1, Z.v * 2, Z.v + 6, Z.v - 2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${Z.t} → ${Z.v}` }; },

  /* 714 เรียงการ์ดแสดงวิธีทำ */
  c6hShow: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { const [a, b] = pick([[24, 36], [18, 30], [30, 45], [28, 42], [32, 48]]), H = k5G(a, b); return k5fShow({ L: [`${nm}มีริบบิ้นสีแดงยาว ${a} ซม. สีเขียวยาว ${b} ซม.`, 'ตัดเป็นท่อนยาวเท่ากันให้ยาวที่สุด ได้ท่อนละกี่เซนติเมตร'], cards: [`หา ห.ร.ม. ของ ${a} และ ${b}`, `${a} = ${k6Mul(k6Pf(a))}`, `${b} = ${k6Mul(k6Pf(b))}`, `ห.ร.ม. = ${k6Mul(k6Pf(H))} = ${H}`, 'ตอบ ? เซนติเมตร'], ans: String(H), aw: [String(k5L(a, b)), String(H / 2), String(H * 2)], why: `ห.ร.ม. ของ ${a} และ ${b} คือ ${H}` }); }
    if (lv === 1) { const [a, b] = pick([[6, 8], [8, 12], [6, 10], [9, 12], [10, 15], [12, 18]]), Lc = k5L(a, b), h0 = pick([7, 8, 9]); return k5fShow({ L: [`รถสาย ก ออกทุก ${a} นาที สาย ข ออกทุก ${b} นาที ออกพร้อมกันเวลา ${h0}.00 น.`, 'อีกกี่นาทีจึงจะออกพร้อมกันอีกครั้ง'], cards: [`หา ค.ร.น. ของ ${a} และ ${b}`, `${a} = ${k6Mul(k6Pf(a))}`, `${b} = ${k6Mul(k6Pf(b))}`, `ค.ร.น. = ${k6Mul(k6Pf(Lc))} = ${Lc}`, 'ตอบ อีก ? นาที'], ans: String(Lc), aw: [String(a * b === Lc ? Lc * 2 : a * b), String(k5G(a, b)), String(Lc + a)], why: `ค.ร.น. ของ ${a} และ ${b} คือ ${Lc}` }); }
    const [a, b] = pick([[24, 36], [36, 48], [40, 60], [42, 56]]), H = k5G(a, b); return k5fShow({ L: [`มีดินสอ ${a} แท่ง ปากกา ${b} ด้าม แบ่งให้นักเรียนคนละเท่า ๆ กัน`, 'ให้ได้จำนวนคนมากที่สุดโดยไม่เหลือ แต่ละคนได้ของรวมกี่ชิ้น'], cards: [`ห.ร.ม. ของ ${a} และ ${b} = ${H} คน`, `คนละ ดินสอ ${a / H} ปากกา ${b / H}`, `รวม ${a / H} + ${b / H} = ${(a + b) / H}`, 'ตอบ ? ชิ้น'], ans: String((a + b) / H), aw: [String(H), String((a + b) / H + 1), String(a / H)], why: `${a / H} + ${b / H} = ${(a + b) / H}` }); }
});
k6Wrap(K6H_KINDS);

/* ด่าน 701–714 */
k6Attach([[701, 'c6hRect', 'จัดก้อนหิมะเป็นแถว'], [702, 'c6hSieve', 'ตะแกรงจำนวนเฉพาะ'], [703, 'c6hTree', 'ต้นไม้แยกตัวประกอบ'], [704, 'c6hVenn', 'เวนน์ตัวประกอบร่วม'], [705, 'c6hBeads', 'จับคู่ลูกปัดเฉพาะ'], [706, 'c6hLadH', 'ตั้งหารหา ห.ร.ม.'], [707, 'c6hFrog', 'เยติกระโดดพบกัน'],
  [708, 'c6hBag', 'ถุงลูกปัด ค.ร.น.'], [709, 'c6hLadL', 'ตั้งหารหา ค.ร.น.'], [710, 'c6hScale', 'ตาชั่ง ห.ร.ม. × ค.ร.น.'], [711, 'c6hCut', 'ตัดริบบิ้นยาวที่สุด'], [712, 'c6hBlink', 'เกิดพร้อมกันเมื่อใด'], [713, 'c6hWhich', 'ห.ร.ม. หรือ ค.ร.น.'], [714, 'c6hShow', 'เรียงวิธีทำ']], LESSONS_P6C1);
