/* =========================================================
   v366 (ผู้ใช้ขอ “จัดทำเลย” จากภาพตัวอย่าง): แบบฝึกหัดเสริม ป.1 บทที่ 11 เมืองไม้บรรทัด การวัดความยาว (ด่าน 291–298)
   โครง Q.addPlay (p1ax.js) + ภาพ ART ของเกมหลัก · สุ่มใหม่ทุกครั้ง · ขยับเบา ๆ · ชื่อบนสุดใช้คำนำหน้า ms
   291 c11Ride   ด่านวัดส่วนสูงรถไฟเหาะ: แตะทุกตัวที่สูงถึงเส้น (ยืนบนเส้นเริ่มเดียวกัน) · c11Ribbon ริบบิ้นปลายไม่ตรง → จัดปลายให้ตรง → ยาว/สั้นที่สุด
   292 c11Clips   วางคลิปต่อกันจนสุดปลาย (เกิน = ผิด) → ยาวกี่คลิป  ·  c11Check แบบไหนวัดถูก (เว้นช่อง / ซ้อนกัน / ไม่เริ่มที่ปลาย)
   293 c11Frogs   กบกระโดดไกลนับใบบัว → ตัวไหนไกลกว่า → กี่ใบ · ข้อ 3 ใบบัวคนละขนาด (เทียบจำนวนไม่ได้)
   294 c11Ruler   ไม้บรรทัด: เริ่มที่ 0 / ไม่เริ่มที่ 0 (นับช่อง) / แตะเลื่อนไปที่ 0
   295 c11Metre   คัดของใส่ตะกร้า สั้นกว่า/ยาวกว่า 1 เมตร · ข้อ 2 เลือกหน่วย เซนติเมตร/เมตร
   296 c11Grow    ต้นกล้า/ตึก สองอย่าง: อันไหนสูงกว่า → สูงกว่ากันเท่าไร (ซม. หรือ ม.)
   297 c11Rope    โจทย์ปัญหา: แตะการ์ดสร้างประโยคสัญลักษณ์ → คำตอบ
   298 c11Track   โจทย์ปัญหา (2): หาส่วนที่ขาด / ค่าเดิม / เปรียบเทียบ ด้วยแถบส่วนย่อย–ส่วนรวม
   ตัวเลขไม่เกิน 20 ตามเกมหลักของบทนี้ · ไฟล์นี้อยู่หลัง p1rh.js ก่อน app/lessons.js
   ========================================================= */
const msOpts = (ans, cand, hi = 20) => { const o = [ans]; [...cand, ans + 1, ans - 1, ans + 2, ans - 2].forEach(v => { if (o.length < 4 && v >= 0 && v <= hi && !o.includes(v)) o.push(v); }); return o.sort((a, b) => a - b); };
const msCard = (x, y, w, hh, f = '#FFFDF8', s = '#DCD6EA') => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14" fill="${f}" stroke="${s}" stroke-width="2"/>`;
const msGlow = (x, y, w, hh) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="none" stroke="#F2AE2E" stroke-width="4" stroke-dasharray="9 6" class="gx-pulse"/>`;
/* ตัวการ์ตูนแท่งกลม สูงพอดี H (ใช้เทียบส่วนสูงได้แม่น) */
const msKid = (x, base, H, k) => { const w = 46, c = PAL[k]; return `<rect x="${x - w / 2}" y="${base - H}" width="${w}" height="${H - 6}" rx="22" fill="url(#l-${k})" stroke="${c[3]}" stroke-width="2"/><circle cx="${x - 9}" cy="${base - H + 22}" r="3.4" fill="#2B2550"/><circle cx="${x + 9}" cy="${base - H + 22}" r="3.4" fill="#2B2550"/><path d="M${x - 7} ${base - H + 32} q7 6 14 0" fill="none" stroke="#2B2550" stroke-width="2" stroke-linecap="round"/><ellipse cx="${x - 10}" cy="${base - 4}" rx="10" ry="5" fill="${c[3]}"/><ellipse cx="${x + 10}" cy="${base - 4}" rx="10" ry="5" fill="${c[3]}"/>`; };
const msClip = (x, y, w = 40, k = '#6F86B8') => `<path d="M${x + 3} ${y} h${w - 9} a6 6 0 0 1 0 12 h-${w - 13} a4 4 0 0 1 0 -8 h${w - 17}" fill="none" stroke="${k}" stroke-width="2.6" stroke-linecap="round"/>`;
const msRuler = (x0, y, u, n, hot = -1) => { let s = `<rect x="${x0 - 14}" y="${y}" width="${n * u + 28}" height="46" rx="6" fill="#FFE9A8" stroke="#D9A93A" stroke-width="2"/>`;
  for (let i = 0; i <= n; i++) { const x = x0 + i * u; s += `<path d="M${x} ${y} v${i % 5 === 0 ? 18 : 12}" stroke="#7A5A1A" stroke-width="1.8"/>` + ad1T(x, y + 37, i, { s: 14, c: i === hot ? '#E5505E' : '#7A5A1A' }); } return s; };
const msPencil = (x0, x1, y, k = 'yellow') => `<path d="M${x0} ${y} l16 -10 h${x1 - x0 - 34} v20 h-${x1 - x0 - 34} z" ${txF(k)}/><path d="M${x0} ${y} l16 -10 v20 z" fill="#F3D9B1" stroke="${PAL.tan[3]}" stroke-width="1.4"/><path d="M${x0} ${y} l5 -3 v6 z" fill="#2B2550"/><rect x="${x1 - 18}" y="${y - 10}" width="18" height="20" rx="3" ${txF('pink')}/>`;
const msCroc = (x0, x1, y) => { const L = x1 - x0; return `<path d="M${x0} ${y} q${L * .05} -34 ${L * .16} -34 h${L * .54} q${L * .12} 0 ${L * .16} 22 l${L * .14} 8 l-${L * .14} 8 q-${L * .04} 22 -${L * .16} 22 h-${L * .54} q-${L * .11} 0 -${L * .16} -26 z" ${txF('green')}/><circle cx="${x0 + L * .8}" cy="${y - 14}" r="5" fill="#fff" stroke="#2B2550" stroke-width="1.4"/><circle cx="${x0 + L * .8}" cy="${y - 14}" r="2.4" fill="#2B2550"/>` + [.2, .32, .44, .56, .68].map(f => `<path d="M${x0 + L * f} ${y - 34} l8 -10 l8 10" ${txF('green')}/>`).join(''); };

Object.assign(AD1_GEN, { c11Ride: i => [i, 0, i], c11Ribbon: i => [i, 0, i], c11Clips: i => [i, 0, i], c11Check: i => [i, 0, i], c11Frogs: i => [i, 0, i % 3], c11Ruler: i => [i, 0, i % 3], c11Metre: i => [i, 0, i % 3], c11Grow: i => [i, 0, i % 3], c11Rope: i => [i, 0, i % 3], c11Track: i => [i, 0, i % 3] });
const MS_KIDS = [['red', 'แดง'], ['sky', 'ฟ้า'], ['mint', 'เขียว'], ['lilac', 'ม่วง'], ['orange', 'ส้ม']];

Object.assign(AD1_GAMES, {
  /* 291 ด่านวัดส่วนสูงรถไฟเหาะ */
  c11Ride() { const base = 286, LINE = 150, K = shuffle(MS_KIDS).slice(0, 4); let H; do { H = K.map(() => pick([92, 104, 112, 124, 166, 174, 184])); } while (H.filter(h => h >= LINE).length < 1 || H.filter(h => h < LINE).length < 1 || new Set(H).size < 4);
    const OK = H.map((h, i) => h >= LINE ? i : -1).filter(i => i >= 0), X = i => 96 + i * 76;
    return { ready: false, init(st) { st.on = []; st.last = -1; st.bad = -1; },
      ask: st => `รถไฟเหาะ: ต้องสูงถึงเส้นสีแดงจึงจะเล่นได้ แตะเพื่อนทุกตัวที่เล่นได้ (เลือกแล้ว ${st.on.length} ตัว)`,
      hint: st => st.wrong >= 2 ? 'วิธีคิดทีละขั้น: ทุกตัวยืนบนเส้นเริ่มเดียวกัน → ดูหัวของแต่ละตัว ตัวที่หัวสูงถึงหรือเลยเส้นสีแดงเล่นได้ (มีแสงกะพริบ)' : 'ยืนบนพื้นเดียวกันแล้ว ดูว่าหัวของใครสูงถึงเส้นสีแดง',
      draw(st) { let s = p1Sky({ ground: base }) + `<path d="M400 140 q50 -110 110 -30 t80 -60" fill="none" stroke="#E5505E" stroke-width="6"/><path d="M410 150 v136 M460 70 v216 M520 110 v176 M578 60 v226" stroke="#C9C3DD" stroke-width="4"/>` + ad1T(500, 34, 'รถไฟเหาะ', { s: 16, c: '#E5505E', th: 1 });
        s += `<rect x="16" y="${base - 200}" width="30" height="200" rx="6" ${txF('lilac')}/><path d="M12 ${base - LINE} H384" stroke="#E5505E" stroke-width="3.4" stroke-dasharray="10 6"/>` + msCard(388, base - LINE - 16, 136, 32, '#FFF1C9', '#E5505E') + ad1T(456, base - LINE + 6, 'ต้องสูงถึงเส้นนี้', { s: 13, c: '#E5505E', th: 1 });
        K.forEach(([k], i) => { const x = X(i), on = st.on.includes(i), hot = st.help && st.wrong >= 2 && OK.includes(i) && !on;
          s += `<g data-t="k${i}" class="ad1-tap">${i === st.bad ? `<rect x="${x - 32}" y="${base - H[i] - 8}" width="64" height="${H[i] + 10}" rx="14" fill="#FDE4E7"/>` : ''}${p1Move('p1-bob', msKid(x, base, H[i], k), -i * .4)}${hot ? msGlow(x - 30, base - H[i] - 6, 60, H[i] + 8) : ''}</g>`;
          if (on) s += i === st.last ? gxOK(x, base - H[i] - 16, 11) : `<circle cx="${x}" cy="${base - H[i] - 16}" r="11" fill="#2FBF8C" stroke="#fff" stroke-width="2.5"/><path d="M${x - 5} ${base - H[i] - 16} l4 4 l6 -7" stroke="#fff" stroke-width="2.6" fill="none"/>`; });
        s += `<path d="M60 ${base} H380" stroke="#7E6ED6" stroke-width="3"/>` + ad1T(220, base + 26, 'ยืนบนเส้นเริ่มต้นเดียวกัน', { s: 13, c: '#7E6ED6', th: 1 });
        if (st.done) s += `<g class="tx-pop">${ad1Bubble(490, 200, 170, 'ไปเล่นกัน!')}</g>`;
        st.last = -1; st.bad = -1; return s; },
      tap(t, st) { const i = +t.slice(1); if (st.on.includes(i)) return 'ตัวนี้เลือกแล้ว'; if (!OK.includes(i)) { st.bad = i; return { bad: `เพื่อนสี${K[i][1]}ยังเตี้ยกว่าเส้นสีแดง เล่นไม่ได้` }; }
        st.on.push(i); st.last = i; sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === OK.length) st.win = true; },
      solve(st) { st.on = OK.slice(); }, key: st => 'k' + OK.find(i => !st.on.includes(i)), steps: [], dots: () => [], doneMs: 1800,
      revealMsg: () => 'เล่นได้: ' + OK.map(i => 'สี' + K[i][1]).join(' '), doneMsg: () => `ถูกต้อง! สี${OK.map(i => K[i][1]).join(' สี')} สูงกว่าเส้น` }; },

  /* 291 ริบบิ้นปลายไม่ตรง */
  c11Ribbon(_i, _b, _m, r) { const K = shuffle(MS_KIDS).slice(0, 4), want = (r.lv || 0) % 4 === 1 ? 'short' : pick(['long', 'short']); let Lp, S;
    do { Lp = K.map(() => rnd(6, 16) * 22); S = K.map(() => rnd(0, 6) * 18); } while (new Set(Lp).size < 4 || (() => { const e = Lp.map((l, i) => l + S[i]), a = want === 'long' ? Lp.indexOf(Math.max(...Lp)) : Lp.indexOf(Math.min(...Lp)); return e.indexOf(want === 'long' ? Math.max(...e) : Math.min(...e)) === a || S[a] === 0; })());
    const ans = want === 'long' ? Lp.indexOf(Math.max(...Lp)) : Lp.indexOf(Math.min(...Lp)), W = want === 'long' ? 'ยาวที่สุด' : 'สั้นที่สุด';
    return { ready: false, init(st) { st.al = false; st.mv = false; },
      ask: st => !st.al ? `ริบบิ้นวางปลายไม่ตรงกัน! แตะปุ่ม “จัดปลายให้ตรง” ก่อนเทียบความยาว` : `ริบบิ้นสีไหน${W}`,
      hint: st => !st.al ? 'จะเทียบความยาว ต้องจัดปลายด้านหนึ่งให้ตรงกันก่อน' : st.wrong >= 2 ? `วิธีคิดทีละขั้น: ปลายซ้ายตรงกันแล้ว → ดูปลายขวา เส้นที่ปลายขวาไป${want === 'long' ? 'ไกล' : 'ใกล้'}ที่สุด${W}` : 'ปลายซ้ายตรงกันแล้ว ดูปลายขวา',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/>` + (st.al ? `<path d="M60 40 V300" stroke="#7E6ED6" stroke-width="3" stroke-dasharray="7 5"/>` : '');
        K.forEach(([k, n], i) => { const y = 62 + i * 58, x0 = st.al ? 60 : 60 + S[i], rib = `<rect x="${x0}" y="${y - 12}" width="${Lp[i]}" height="24" rx="5" fill="url(#l-${k})" stroke="${PAL[k][3]}" stroke-width="2"/><path d="M${x0 + Lp[i]} ${y - 12} l12 12 l-12 12" ${txF(k)}/>`;
          s += `<g data-t="r${i}" class="ad1-tap"><rect x="40" y="${y - 24}" width="540" height="48" fill="transparent"/>${st.mv ? `<g class="sx-in" style="--fx:${S[i]}px;--fy:0px">${rib}</g>` : rib}</g>` + ad1T(30, y + 6, n, { s: 13, c: PAL[k][3], th: 1 });
          if (st.done && i === ans) s += gxOK(x0 + Lp[i] + 28, y, 11); });
        if (!st.al) s += `<g data-t="al" class="ad1-tap"><rect x="190" y="284" width="220" height="46" rx="23" fill="#2FBF8C" stroke="#1E9C70" stroke-width="3" class="gx-pulse"/>` + ad1T(300, 314, 'จัดปลายให้ตรง', { s: 18, c: '#fff', th: 1 }) + '</g>';
        else s += ad1T(300, 318, 'ปลายซ้ายตรงกันแล้ว', { s: 15, c: '#7E6ED6', th: 1 });
        st.mv = false; return s; },
      tap(t, st) { if (t === 'al') { if (st.al) return; st.al = true; st.mv = true; sfx.pop && sfx.pop(4); return; } if (!st.al) return 'แตะปุ่ม “จัดปลายให้ตรง” ก่อนนะ'; const i = +t.slice(1);
        if (i !== ans) return { bad: `ริบบิ้นสี${K[i][1]}ยังไม่${W} ดูปลายขวาอีกครั้ง` }; st.win = true; },
      solve(st) { st.al = true; }, key: st => st.al ? 'r' + ans : 'al', steps: [], dots: () => [], doneMs: 1700,
      revealMsg: () => `สี${K[ans][1]}${W}`, doneMsg: () => `ถูกต้อง! จัดปลายให้ตรงแล้ว สี${K[ans][1]}${W}` }; },

  /* 292 วางคลิปต่อกันวัดความยาว */
  c11Clips(_i, _b, _m, r) { const n = rnd(5, 11), cw = 40, x0 = 300 - n * cw / 2, x1 = x0 + n * cw, what = pick([['จระเข้', 'croc'], ['ดินสอยักษ์', 'pencil']]);
    return { ready: false, init(st) { st.k = 0; st.nw = false; },
      ask: st => !st.ready ? `วัดความยาว${what[0]}ด้วยคลิป: แตะกล่องคลิปทีละครั้ง วางต่อกันจนถึงปลาย (วางแล้ว ${st.k} ตัว)` : `${what[0]}ยาวกี่คลิป`,
      hint: st => !st.ready ? 'วางต่อไปจนคลิปตัวสุดท้ายถึงเส้นประด้านขวา แล้วหยุด' : 'นับคลิปที่วางต่อกันทีละตัว',
      draw(st) { let s = `<rect width="600" height="340" fill="#EAF6EF"/><rect y="252" width="600" height="88" fill="#CFE8D6"/>`;
        s += what[1] === 'croc' ? p1Move('p1-breathe', msCroc(x0, x1, 150), -.3) : msPencil(x0, x1, 150, pick(['yellow', 'sky', 'mint']));
        s += `<path d="M${x0} 112 v120 M${x1} 112 v120" stroke="#7E6ED6" stroke-width="2.4" stroke-dasharray="5 4"/>`;
        for (let i = 0; i < st.k; i++) { const c = msClip(x0 + i * cw, 202, cw); s += i === st.k - 1 && st.nw ? `<g class="sx-in" style="--fx:${110 - x0 - i * cw}px;--fy:90px">${c}</g>` : c; if (st.help || st.ready) s += txTag(x0 + i * cw + cw / 2, 236, i + 1); }
        if (st.k < n) s += `<rect x="${x0 + st.k * cw + 2}" y="198" width="${cw - 4}" height="20" rx="5" fill="none" stroke="#F2AE2E" stroke-width="3" stroke-dasharray="6 5" class="gx-pulse"/>`;
        s += `<g data-t="box" class="${st.ready ? '' : 'ad1-tap'}"><rect x="34" y="268" width="160" height="58" rx="12" ${txL('sky')}/>${msClip(50, 290, 30)}${msClip(86, 294, 30)}${ad1T(150, 304, 'กล่องคลิป', { s: 15, c: '#fff', th: 1 })}</g>`;
        s += msCard(380, 270, 200, 56) + ad1T(480, 304, `วางแล้ว ${st.k} ตัว`, { s: 18, c: '#5E5883', th: 1 });
        if (st.done) s += `<g class="tx-pop">${ad1Bubble(300, 50, 200, `ยาว ${n} คลิป`)}</g>`;
        st.nw = false; return s; },
      tap(t, st) { if (t !== 'box' || st.ready) return; if (st.k >= n) return { bad: 'คลิปถึงปลายแล้ว ถ้าวางเพิ่มจะเกิน' }; st.k++; st.nw = true; sfx.pop && sfx.pop(Math.min(9, st.k)); if (st.k === n) st.ready = true; },
      solve(st) { st.k = n; }, key: () => 'box', steps: [{ ans: n, opts: msOpts(n, [n + 1, n - 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${what[0]}ยาว ${n} คลิป` }; },

  /* 292 แบบไหนวัดถูก */
  c11Check() { const K = shuffle(['ok', 'gap', 'over', 'start']), L = ['ก', 'ข', 'ค', 'ง'], ok = K.indexOf('ok'), n = 6, cw = 44, x0 = 110;
    const WHY = { gap: 'คลิปเว้นช่อง ทำให้นับได้น้อยไป', over: 'คลิปซ้อนกัน ทำให้นับได้มากไป', start: 'ไม่เริ่มวางที่ปลายของสิ่งที่วัด' };
    return { ready: true, ask: () => 'ใครวัดความยาวดินสอด้วยคลิปได้ถูกต้อง', hint: st => st.wrong >= 2 ? 'วิธีคิดทีละขั้น: ดูทีละแบบ ① เริ่มที่ปลายดินสอไหม ② คลิปชิดกันไม่เว้นช่องไหม ③ ไม่ซ้อนกันไหม' : 'คลิปต้องเริ่มที่ปลาย วางชิดกัน ไม่เว้นช่อง ไม่ซ้อนกัน',
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/>`;
        K.forEach((k, i) => { const y = 20 + i * 80; s += msCard(14, y, 572, 72, st.done && i === ok ? '#DDF5EA' : '#FFFDF8') + ad1T(44, y + 46, L[i], { s: 22, c: '#7E6ED6', th: 1 }) + msPencil(x0, x0 + n * cw, y + 22, 'yellow');
          for (let j = 0; j < (k === 'over' ? 8 : k === 'gap' ? 5 : 6); j++) { const x = k === 'over' ? x0 + j * (n * cw / 8) : k === 'gap' ? x0 + j * (cw + 12) : k === 'start' ? x0 + 30 + j * cw : x0 + j * cw; s += msClip(x, y + 44 - (k === 'over' && j % 2 ? 6 : 0), cw, k === 'ok' && st.done ? '#1E9C70' : '#6F86B8'); }
          if (st.help && k !== 'ok') s += ad1T(560, y + 44, '✗', { s: 20, c: '#E04D5E' }); if (st.done && k === 'ok') s += gxOK(560, y + 36, 12); });
        return s; },
      steps: [{ ans: L[ok], opts: L }], dots: () => [], revealMsg: () => `แบบ ${L[ok]} ถูกต้อง`, doneMsg: () => `ถูกต้อง! แบบ ${L[ok]} เริ่มที่ปลาย วางชิดกัน — แบบอื่น: ${K.filter(k => k !== 'ok').map(k => WHY[k]).join(' · ')}` }; },

  /* 293 กบแข่งกระโดดไกล */
  c11Frogs(_i, _b, _m, r) { const lv = r.lv || 0, odd = lv === 2; let a, b; do { a = rnd(3, 8); b = rnd(3, 8); } while (a === b || (odd && false));
    const pw = 56, pwB = odd ? 34 : 56; if (odd) { do { a = rnd(3, 5); b = rnd(a + 1, 8); } while (b * pwB >= a * pw); }
    const far = odd ? 'กบเขียว' : a > b ? 'กบเขียว' : 'กบเหลือง', d = Math.abs(a - b);
    return { ready: true, init(st) { st.hop = true; }, onStep(st) { st.hop = false; },
      ask: st => st.step === 0 ? `กบเขียวกระโดดได้ ${a} ใบบัว กบเหลืองได้ ${b} ใบบัว${odd ? ' (ใบบัวคนละขนาด!)' : ''} ตัวไหนกระโดดไกลกว่า` : odd ? 'ทำไมนับจำนวนใบบัวมาเทียบกันไม่ได้' : `${far}กระโดดไกลกว่ากี่ใบบัว`,
      hint: st => st.step === 0 ? (odd ? 'ดูว่ากบตัวไหนไปไกลจากเส้นเริ่มมากกว่า ใบบัวของกบเหลืองเล็กกว่า' : 'จำนวนใบบัวมากกว่า = กระโดดไกลกว่า (ใบบัวขนาดเท่ากัน)') : odd ? 'จะเทียบจำนวนหน่วยได้ หน่วยต้องมีขนาดเท่ากัน' : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: จับคู่ใบบัวทีละคู่ เหลือใบที่ไม่มีคู่ ${d} ใบ (${Math.max(a, b)} − ${Math.min(a, b)} = ${d})` : 'ดูใบบัวที่เกินออกมา (กรอบเหลือง)'),
      draw(st) { let s = `<rect width="600" height="340" fill="#9FD3F2"/><path d="M0 0 H80 V340 H0 Z" fill="#DFF2D6"/><path d="M80 0 V340" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>` + ad1T(40, 30, 'เส้นเริ่ม', { s: 13, c: '#1E9C70', th: 1 });
        const pad = (x, y, w, k) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2 - 2}" ry="${w / 4}" fill="${k}" stroke="#1E9C70" stroke-width="1.6"/><path d="M${x} ${y} l${w / 3} -${w / 6}" stroke="#1E9C70" stroke-width="1.6"/>`;
        for (let i = 0; i < a; i++) s += pad(84 + pw / 2 + i * pw, 110, pw, '#5CC28A') + (st.help || st.step > 0 ? txTag(84 + pw / 2 + i * pw, 86, i + 1, '#2FBF8C') : '');
        for (let i = 0; i < b; i++) s += pad(84 + pwB / 2 + i * pwB, 240, pwB, '#A6DDB6') + (st.help || st.step > 0 ? txTag(84 + pwB / 2 + i * pwB, 216, i + 1, '#E0962B') : '');
        if (!odd && st.step > 0) { const lo = Math.min(a, b), y = a > b ? 110 : 240; for (let i = lo; i < Math.max(a, b); i++) s += `<ellipse cx="${84 + pw / 2 + i * pw}" cy="${y}" rx="${pw / 2}" ry="${pw / 4 + 3}" fill="none" stroke="#F2AE2E" stroke-width="3" stroke-dasharray="6 5"/>`; }
        const fa = p1Art('frog', 84 + a * pw - pw / 2, 112, 54), fb = p1Art('frog', 84 + b * pwB - pwB / 2, 242, 54, { tint: ['green', 'yellow'] });
        s += st.hop && st.pc === 0 ? `<g class="sx-in" style="--fx:${-a * pw}px;--fy:-30px">${fa}</g><g class="sx-in" style="--fx:${-b * pwB}px;--fy:-30px">${fb}</g>` : p1Move('p1-bob', fa) + p1Move('p1-bob', fb, -1);
        s += txBadge(40, 150, 'เขียว', '#2FBF8C') + txBadge(40, 280, 'เหลือง', '#E0962B');
        if (st.done) s += `<g class="tx-pop">${ad1Bubble(330, 40, 230, odd ? 'หน่วยต้องเท่ากัน' : `ไกลกว่า ${d} ใบบัว`)}</g>`;
        return s; },
      steps: [{ ans: far, opts: ['กบเขียว', 'กบเหลือง', 'ไกลเท่ากัน'] }, odd ? { ans: 'ใบบัวขนาดไม่เท่ากัน', opts: ['ใบบัวขนาดไม่เท่ากัน', 'กบเหลืองนับได้มากกว่า', 'กบเขียวตัวใหญ่กว่า'] } : { ans: d, opts: msOpts(d, [a + b, Math.max(a, b), Math.min(a, b)]) }], dots: () => [],
      doneMsg: () => odd ? 'ถูกต้อง! ใบบัวคนละขนาด จึงเทียบจำนวนกันไม่ได้ ต้องใช้หน่วยขนาดเท่ากัน' : `ถูกต้อง! ${far}ไกลกว่า ${d} ใบบัว` }; },

  /* 294 ร้านดินสอ วัดด้วยไม้บรรทัด */
  c11Ruler(_i, _b, _m, r) { const lv = r.lv || 0, N = 12, u = 40, X0 = 60, L = rnd(4, 9), S = lv === 0 ? 0 : rnd(1, N - L), E = S + L, it = pick([['ดินสอ', 'yellow'], ['ดินสอสี', 'sky'], ['ดินสอสี', 'pink'], ['ดินสอสี', 'mint']]);
    return { ready: lv !== 2, init(st) { st.s = S; st.mv = false; },
      ask: st => !st.ready ? `${it[0]}ไม่ได้วางที่ 0 แตะ${it[0]}เพื่อเลื่อนไปวางที่ 0 ก่อน` : st.step === 0 && lv === 1 ? `${it[0]}วางเริ่มที่เลขอะไรบนไม้บรรทัด` : `${it[0]}แท่งนี้ยาวกี่เซนติเมตร`,
      hint: st => !st.ready ? 'วัดให้ง่าย: วางปลายหนึ่งตรงกับเลข 0' : lv === 1 && st.step === 0 ? 'ดูเลขบนไม้บรรทัดที่ตรงกับปลายแหลมของดินสอ' : st.s ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: นับช่องจาก ${S} ไป ${E}: ${range(1, L).join(', ')} ช่อง = ${L} ซม. (หรือ ${E} − ${S} = ${L})` : `ไม่ได้เริ่มที่ 0 อย่าอ่านเลขที่ปลายเลย ให้นับช่องจาก ${S} ถึง ${E}`) : `ปลายหนึ่งอยู่ที่ 0 อ่านเลขที่ปลายอีกด้าน`,
      draw(st) { const s0 = st.s, xa = X0 + s0 * u, xb = X0 + (s0 + L) * u; let s = `<rect width="600" height="340" fill="#FFF7EC"/>` + msCard(14, 14, 230, 64) + ad1T(129, 38, 'ร้านดินสอ', { s: 15, c: '#E0962B', th: 1 }) + ad1T(129, 64, 'วัดก่อนติดราคา', { s: 13, c: '#9C97B6', th: 1 });
        s += msRuler(X0, 204, u, N, st.ready && lv === 1 && st.step === 0 && st.help ? S : -1);
        const pen = `<g data-t="pen" class="${st.ready ? '' : 'ad1-tap'}"><rect x="${xa - 6}" y="160" width="${xb - xa + 12}" height="40" fill="transparent"/>${msPencil(xa, xb, 182, it[1])}</g>`;
        s += st.mv ? `<g class="sx-in" style="--fx:${S * u}px;--fy:0px">${pen}</g>` : !st.ready ? p1Move('p1-float', pen, -.3) : pen;
        if (st.ready) s += `<path d="M${xa} 160 v124 M${xb} 160 v124" stroke="#E5505E" stroke-width="2" stroke-dasharray="5 4"/>`;
        if (st.ready && (st.help && (lv !== 1 || st.step === 1) || st.done)) for (let i = 0; i < L; i++) s += `<path d="M${xa + i * u + 4} 262 q${u / 2 - 4} 18 ${u - 8} 0" fill="none" stroke="#2FBF8C" stroke-width="2.6"/>` + ad1T(xa + (i + .5) * u, 296, i + 1, { s: 14, c: '#1E9C70' });
        if (!st.ready) s += ad1T(X0 + S * u, 150, '← เลื่อนไปที่ 0', { s: 14, c: '#7E6ED6', a: 'start', th: 1 });
        s += p1Move('p1-bob', p1Art('cat', 520, 100, 74), -.4);
        if (st.done) s += `<g class="tx-pop">${ad1Bubble(400, 46, 150, `${L} ซม.`)}</g>`;
        st.mv = false; return s; },
      tap(t, st) { if (t !== 'pen' || st.ready) return; st.s = 0; st.mv = true; st.ready = true; sfx.pop && sfx.pop(4); },
      solve(st) { st.s = 0; st.ready = true; }, key: () => 'pen',
      steps: [...(lv === 1 ? [{ ans: S, opts: msOpts(S, [E, 0, S + 1], N) }] : []), { ans: `${L} ซม.`, opts: [...new Set([L, E, L + 1, L - 1, E + 1].filter(v => v > 0 && v <= N + 1))].slice(0, 4).sort((x, y) => x - y).map(v => `${v} ซม.`) }], dots: () => [],
      doneMsg: () => S && lv === 1 ? `ถูกต้อง! จาก ${S} ถึง ${E} มี ${L} ช่อง = ${L} เซนติเมตร` : `ถูกต้อง! ${it[0]}ยาว ${L} เซนติเมตร` }; },

  /* 295 ไม้เมตร: คัดของ / เลือกหน่วย */
  c11Metre(_i, _b, _m, r) { const unit = (r.lv || 0) === 1, SH = [['eraser', 'ยางลบ'], ['pencil', 'ดินสอ'], ['cardbook', 'หนังสือ'], ['mug', 'แก้วน้ำ'], ['carrot', 'แครอท'], ['ball', 'ลูกบอล']], LO = [['door', 'ประตู'], ['bed', 'เตียง'], ['car', 'รถยนต์'], ['tree', 'ต้นไม้'], ['house', 'บ้าน']];
    const IT = shuffle([...shuffle(SH).slice(0, 2).map(x => [...x, 0]), ...shuffle(LO).slice(0, 2).map(x => [...x, 1])]), N = 4;
    const BIN = unit ? [['ใช้หน่วย', 'เซนติเมตร', 'mint'], ['ใช้หน่วย', 'เมตร', 'coral']] : [['สั้นกว่า', '1 เมตร', 'mint'], ['ยาวกว่า', '1 เมตร', 'coral']];
    return { ready: false, init(st) { st.k = 0; st.mv = false; },
      ask: st => st.k < N ? (unit ? `วัดความยาวของ${IT[st.k][1]} ควรใช้หน่วยอะไร แตะตะกร้า` : `${IT[st.k][1]}สั้นกว่าหรือยาวกว่า 1 เมตร แตะตะกร้า`) : 'คัดครบแล้ว!',
      hint: st => unit ? 'ของชิ้นเล็ก สั้นกว่าไม้เมตร ใช้เซนติเมตร · ของใหญ่ ยาวกว่าไม้เมตร ใช้เมตร' : 'นึกถึงไม้เมตร (ยาวเท่ากับ 100 ช่องเซนติเมตร) วางเทียบกับของชิ้นนั้น',
      draw(st) { let s = p1Sky({ ground: 252 }) + `<rect x="30" y="132" width="300" height="20" rx="4" fill="#FFE9A8" stroke="#D9A93A" stroke-width="2"/>` + range(0, 10).map(i => `<path d="M${30 + i * 30} 132 v${i % 5 ? 8 : 14}" stroke="#7A5A1A" stroke-width="1.6"/>`).join('') + ad1T(180, 124, 'ไม้เมตร: 1 เมตร = 100 เซนติเมตร', { s: 14, c: '#A87140', th: 1 });
        s += p1Move('p1-bob', p1Art('rabbit', 360, 252, 70), -.4);
        if (st.k < N) { const [e, n] = IT[st.k], a = `<g>${p1Art(e, 180, 248, ['house', 'tree', 'door'].includes(e) ? 110 : ['bed', 'car'].includes(e) ? 100 : 64)}${ad1T(180, 290, n, { s: 18, th: 1 })}</g>`; s += st.mv || st.pc === 0 ? `<g class="tx-pop">${a}</g>` : a; }
        for (let i = st.k + 1; i < N; i++) s += `<g opacity=".5">${p1Art(IT[i][0], 30 + (i - st.k) * 0 + 40 * (i - st.k - 1) + 20, 330, 34)}</g>`;
        BIN.forEach(([a, b, k], i) => { const y = i ? 160 : 252, hot = st.help && st.wrong >= 2 && st.k < N && IT[st.k][2] === i;
          s += `<g data-t="b${i}" class="ad1-tap"><path d="M420 ${y} h160 l-12 74 h-136 z" ${txL(k)}/>${hot ? `<path d="M420 ${y} h160 l-12 74 h-136 z" fill="none" stroke="#F2AE2E" stroke-width="4" class="gx-pulse"/>` : ''}` + ad1T(500, y + 32, a, { s: 15, c: '#fff', th: 1 }) + ad1T(500, y + 56, b, { s: 16, c: '#fff', th: 1 }) + '</g>';
          IT.slice(0, st.k).forEach((it, j) => { if (it[2] === i) s += p1Art(it[0], 438 + j * 34, y + 6, 30); }); });
        s += txBadge(500, 30, `${st.k} / ${N}`, '#8E7CF0');
        st.mv = false; return s; },
      tap(t, st) { if (st.k >= N) return; const i = +t.slice(1), it = IT[st.k]; if (i !== it[2]) return { bad: unit ? `${it[1]}${it[2] ? 'ยาวกว่าไม้เมตร ใช้หน่วยเมตร' : 'สั้นกว่าไม้เมตร ใช้หน่วยเซนติเมตร'}` : `${it[1]}${it[2] ? 'ยาวกว่า' : 'สั้นกว่า'}ไม้เมตรนะ ลองนึกภาพวางเทียบดู` };
        st.k++; st.mv = true; sfx.pop && sfx.pop(st.k + 2); if (st.k === N) st.win = true; },
      solve(st) { st.k = N; }, key: st => 'b' + IT[st.k][2], steps: [], dots: () => [], doneMs: 1800,
      revealMsg: () => IT.map(it => `${it[1]}: ${BIN[it[2]].slice(0, 2).join(' ')}`).join(' · '), doneMsg: () => unit ? 'เก่งมาก! ของเล็กใช้เซนติเมตร ของใหญ่ใช้เมตร' : 'เก่งมาก! เทียบกับไม้เมตรได้ถูกทุกชิ้น' }; },

  /* 296 ต้นกล้า/ตึก แข่งความสูง */
  c11Grow(_i, _b, _m, r) { const m = (r.lv || 0) === 2, U = m ? 'เมตร' : 'เซนติเมตร', u = m ? 'ม.' : 'ซม.'; let a, b; do { a = rnd(5, 20); b = rnd(3, 19); } while (a === b || Math.abs(a - b) < 2);
    const NM = m ? shuffle([['ตึกสีฟ้า', 'sky'], ['ตึกสีส้ม', 'orange'], ['ตึกสีม่วง', 'lilac']]).slice(0, 2) : shuffle([['ต้นของฟ้า', 'sky'], ['ต้นของข้าว', 'orange'], ['ต้นของใบเตย', 'mint']]).slice(0, 2), hi = a > b ? 0 : 1, d = Math.abs(a - b), k = 11.5, base = 296;
    return { ready: true,
      ask: st => st.step === 0 ? `${NM[0][0]}สูง ${a} ${U} ${NM[1][0]}สูง ${b} ${U} อันไหนสูงกว่า` : `${NM[hi][0]}สูงกว่ากันกี่${U}`,
      hint: st => st.step === 0 ? 'ตัวเลขมากกว่า = สูงกว่า (หน่วยเดียวกัน)' : st.wrong >= 2 ? `วิธีคิดทีละขั้น: สูงกว่ากันเท่าไร ใช้การลบ ${Math.max(a, b)} − ${Math.min(a, b)} = ${d}` : 'ดูส่วนที่สูงเกินออกมา (เส้นสีแดง) ใช้การลบ',
      draw(st) { let s = p1Sky({ ground: base });
        s += `<rect x="286" y="${base - 21 * k}" width="24" height="${21 * k}" rx="4" fill="#FFE9A8" stroke="#D9A93A" stroke-width="2"/>` + [0, 5, 10, 15, 20].map(v => `<path d="M286 ${base - v * k} h12" stroke="#7A5A1A" stroke-width="1.8"/>` + ad1T(318, base - v * k + 5, v, { s: 12, c: '#7A5A1A', a: 'start' })).join('');
        const plant = (x, v, kk) => m ? `<rect x="${x - 40}" y="${base - v * k}" width="80" height="${v * k}" rx="4" ${txL(kk)}/>` + range(0, Math.floor(v / 2) - 1).map(j => `<rect x="${x - 26}" y="${base - v * k + 10 + j * 22}" width="18" height="12" rx="2" fill="#fff" opacity=".8"/><rect x="${x + 8}" y="${base - v * k + 10 + j * 22}" width="18" height="12" rx="2" fill="#fff" opacity=".8"/>`).join('')
          : `<path d="M${x} ${base} V${base - v * k + 16}" stroke="#3BA55C" stroke-width="6"/><path d="M${x} ${base - v * k * .5} q-26 -12 -30 6 q20 8 30 -6 M${x} ${base - v * k * .7} q26 -12 30 6 q-20 8 -30 -6" ${txF('green')}/>` + `<circle cx="${x}" cy="${base - v * k + 10}" r="13" ${txF('yellow')}/>` + `<path d="M${x - 30} ${base} h60 l-8 -24 h-44 z" ${txL(kk)}/>`;
        s += p1Move('p1-sway', plant(170, a, NM[0][1]), -.2) + p1Move('p1-sway', plant(440, b, NM[1][1]), -1.3);
        if (st.step >= 1 || st.done) { s += `<path d="M120 ${base - a * k} H560 M390 ${base - b * k} H560" stroke="#8E7CF0" stroke-width="2" stroke-dasharray="6 5"/><path d="M548 ${base - a * k} V${base - b * k}" stroke="#E5505E" stroke-width="4"/>` + ad1T(540, base - (a + b) / 2 * k + 6, st.done ? d : '?', { s: 20, c: '#E5505E', a: 'end' }); }
        s += txBadge(170, 316, `${a} ${u}`, '#3F8BDB') + txBadge(440, 316, `${b} ${u}`, '#E0962B');
        return s; },
      steps: [{ ans: NM[hi][0], opts: [NM[0][0], NM[1][0], 'สูงเท่ากัน'] }, { ans: d, opts: msOpts(d, [a + b > 20 ? Math.max(a, b) : a + b, Math.max(a, b), d + 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${NM[hi][0]}สูงกว่า ${d} ${U} (${Math.max(a, b)} − ${Math.min(a, b)} = ${d})` }; },

  /* 297 ร้านตัดเชือก: สร้างประโยคสัญลักษณ์ */
  c11Rope(_i, _b, _m, r) { const lv = r.lv || 0, ty = ['cut', 'join', 'short'][lv]; let a, b; if (ty === 'join') { a = rnd(3, 12); b = rnd(2, 20 - a); } else { a = rnd(9, 20); b = rnd(2, a - 2); }
    const op = ty === 'join' ? '+' : '−', res = ty === 'join' ? a + b : a - b, U = pick(['เซนติเมตร', 'เมตร']), uu = U === 'เมตร' ? 'ม.' : 'ซม.';
    const story = ty === 'cut' ? `เชือกยาว ${a} ${U} ตัดไปใช้ ${b} ${U} เหลือกี่${U}` : ty === 'join' ? `ริบบิ้นสีแดงยาว ${a} ${U} ต่อกับสีฟ้ายาว ${b} ${U} รวมยาวกี่${U}` : `ไม้ไผ่ยาว ${a} ${U} ไม้กวาดสั้นกว่าไม้ไผ่ ${b} ${U} ไม้กวาดยาวกี่${U}`;
    const CARDS = shuffle([String(a), String(b), String(a + b <= 20 && ty !== 'join' ? a + b : Math.max(1, a - b - 1)), '+', '−']).filter((v, i, A) => A.indexOf(v) === i);
    const want = [String(a), op, String(b)];
    return { ready: false, init(st) { st.f = []; st.bad = -1; },
      ask: st => !st.ready ? `${story} — แตะการ์ดสร้างประโยคสัญลักษณ์ (ช่องที่ ${st.f.length + 1})` : `${a} ${op} ${b} = ?`,
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${ty === 'join' ? 'นำมาต่อกัน = รวมกัน ใช้ +' : ty === 'cut' ? 'ตัดไป = เอาออก ใช้ −' : 'สั้นกว่า = น้อยกว่า ใช้ −'} → ${a} ${op} ${b}` : st.f.length === 1 ? (ty === 'join' ? 'ต่อกัน = รวม' : 'ตัดไป/สั้นกว่า = เอาออก') : 'เริ่มจากจำนวนแรกในโจทย์') : `${a} ${op} ${b} นับ${op === '+' ? 'ต่อ' : 'ถอยหลัง'}ทีละ 1`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/>` + msCard(14, 8, 572, 68) + ad1T(300, 34, story.replace(/ (เหลือ|รวม|ไม้กวาดยาว)[^ ]*$/, ''), { s: 16, th: 1 }) + ad1T(300, 62, story.match(/ ((เหลือ|รวม|ไม้กวาดยาว)[^ ]*)$/)[1], { s: 16, c: '#6A55D6', th: 1 });
        const L1 = 40 + a * 24 > 560 ? 520 / a : 24;
        if (ty === 'join') s += `<path d="M40 128 h${a * L1}" stroke="#E5505E" stroke-width="12" stroke-linecap="round"/><path d="M${44 + a * L1} 128 h${b * L1}" stroke="#3F8BDB" stroke-width="12" stroke-linecap="round"/>` + ad1T(40 + a * L1 / 2, 160, `${a} ${uu}`, { s: 14, c: '#E5505E', th: 1 }) + ad1T(44 + a * L1 + b * L1 / 2, 160, `${b} ${uu}`, { s: 14, c: '#3F8BDB', th: 1 });
        else { const W = Math.min(520, a * 26), uw = W / a; s += `<path d="M40 128 h${(a - b) * uw}" stroke="#C98E55" stroke-width="12" stroke-linecap="round"/><path d="M${44 + (a - b) * uw} 128 h${b * uw - 4}" stroke="#C98E55" stroke-width="12" stroke-linecap="round" opacity=".4" stroke-dasharray="14 8"/>` + ad1T(40 + (a - b) * uw / 2, 160, ty === 'cut' ? `เหลือ ? ${uu}` : `ไม้กวาด ? ${uu}`, { s: 14, c: '#E5505E', th: 1 }) + ad1T(44 + (a - b + b / 2) * uw, 160, ty === 'cut' ? `ตัดไป ${b} ${uu}` : `สั้นกว่า ${b} ${uu}`, { s: 14, c: '#A87140', th: 1 }) + ad1T(300, 100, ty === 'cut' ? `ทั้งเส้น ${a} ${uu}` : `ไม้ไผ่ ${a} ${uu}`, { s: 13, c: '#5E5883', th: 1 });
          if (ty === 'cut') s += `<g transform="translate(${44 + (a - b) * uw} 110) rotate(20)"><circle cx="-8" cy="20" r="8" fill="none" stroke="#E5505E" stroke-width="3"/><circle cx="8" cy="20" r="8" fill="none" stroke="#E5505E" stroke-width="3"/><path d="M-4 12 L10 -18 M4 12 L-10 -18" stroke="#9C97B6" stroke-width="4" stroke-linecap="round"/></g>`; }
        const slot = (x, t, on, cur) => `<rect x="${x}" y="186" width="80" height="58" rx="12" fill="${on ? '#DDF5EA' : cur ? '#FFF1C9' : '#FFFDF8'}" stroke="${on ? '#2FBF8C' : cur ? '#F2AE2E' : '#C9C3DD'}" stroke-width="2.4"${on ? '' : ' stroke-dasharray="7 5"'}${cur ? ' class="gx-pulse"' : ''}/>` + ad1T(x + 40, 225, t, { s: 26, c: on ? '#1E9C70' : '#B7AFCD' });
        [0, 1, 2].forEach(i => { s += slot(60 + i * 96, st.f[i] || '', i < st.f.length, i === st.f.length && !st.ready); }); s += slot(348, '=', 1, 0) + slot(444, st.done ? String(res) : '?', st.done, 0);
        if (!st.ready) CARDS.forEach((c, i) => { s += `<g data-t="c${i}" class="ad1-tap"><rect x="${60 + i * 98}" y="266" width="84" height="54" rx="12" ${txF(i === st.bad ? 'red' : ['sky', 'pink', 'yellow', 'mint', 'lilac'][i % 5])}/>${ad1T(102 + i * 98, 302, c, { s: 26 })}</g>`; });
        st.bad = -1; return s; },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1), c = CARDS[i], k = st.f.length, exp = ty === 'join' && k === 2 && st.f[0] === String(b) ? String(a) : want[k], okv = c === exp || (ty === 'join' && k === 0 && c === String(b));
        if (!okv) { st.bad = i; return { bad: k === 1 ? `เครื่องหมายไม่ถูก ${ty === 'join' ? 'ต่อกัน = รวม ใช้ +' : 'ตัดไป / สั้นกว่า = เอาออก ใช้ −'}` : k === 0 ? `เริ่มจาก${ty === 'join' ? 'ความยาวที่นำมาต่อกัน' : 'ความยาวทั้งหมด'}ก่อน` : `จำนวนนี้ไม่มีในโจทย์ / ใช้ไปแล้ว` }; }
        st.f.push(c); sfx.pop && sfx.pop(k + 3); if (st.f.length === 3) st.ready = true; },
      solve(st) { st.f = want.slice(); }, key: st => 'c' + CARDS.indexOf(ty === 'join' && st.f.length === 2 && st.f[0] === String(b) ? String(a) : want[st.f.length]),
      steps: [{ ans: res, opts: msOpts(res, [ty === 'join' ? a - b : a + b, res + 1, res - 1]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} ${op} ${b} = ${res} ${U}` }; },

  /* 298 ต่อรางรถไฟ: หาส่วนที่ขาด / ค่าเดิม / เปรียบเทียบ */
  c11Track(_i, _b, _m, r) { const lv = r.lv || 0, ty = ['need', 'orig', 'cmp'][lv], U = 'เซนติเมตร'; let T, a, b;
    if (ty === 'need') { T = rnd(11, 20); a = rnd(4, T - 3); b = T - a; } else if (ty === 'orig') { a = rnd(3, 10); b = rnd(3, 20 - a); T = a + b; } else { T = rnd(11, 20); a = rnd(3, T - 3); b = T - a; }
    const story = ty === 'need' ? `ต้องต่อรางรถไฟให้ยาว ${T} ${U} ตอนนี้ต่อได้ ${a} ${U} ต้องต่ออีกกี่${U}` : ty === 'orig' ? `ตัดรางไปใช้ ${a} ${U} เหลือราง ${b} ${U} เดิมมีรางยาวกี่${U}` : `รางสีฟ้ายาว ${T} ${U} รางสีส้มยาว ${a} ${U} รางสีฟ้ายาวกว่ารางสีส้มกี่${U}`;
    const ans = ty === 'orig' ? T : b, EQ = ty === 'need' ? [`${a} + ? = ${T}`, `${T} + ${a} = ?`, `${a} − ? = ${T}`] : ty === 'orig' ? [`${a} + ${b} = ?`, `${b} − ${a} = ?`, `? − ${b} = ${T}`] : [`${T} − ${a} = ?`, `${T} + ${a} = ?`, `${a} − ${T} = ?`], eq0 = EQ[0], k = 22;
    return { ready: true, init(st) { st.eqs = shuffle(EQ); },
      ask: st => st.step === 0 ? `${story} เลือกประโยคสัญลักษณ์` : `${eq0} — ? คือเท่าไร`,
      hint: st => st.step === 0 ? (ty === 'need' ? 'ดูแถบ: ส่วนที่มี + ส่วนที่ขาด = ทั้งหมด' : ty === 'orig' ? 'ของเดิม = ส่วนที่ใช้ไป + ส่วนที่เหลือ' : 'ยาวกว่ากันเท่าไร = ยาวมาก − ยาวน้อย') : st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${ty === 'need' ? `นับต่อจาก ${a} ไปจนถึง ${T}` : ty === 'orig' ? `${a} + ${b}` : `${T} − ${a}`} = ${ans}` : `ส่วนที่เป็น ? ในแถบ`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F2FAF0"/>` + msCard(14, 6, 572, 70) + ad1T(300, 32, story.replace(/ (ต้องต่ออีก|เดิมมี|รางสีฟ้ายาวกว่า)[^ ]*$/, ''), { s: 16, th: 1 }) + ad1T(300, 60, story.match(/ ((ต้องต่ออีก|เดิมมี|รางสีฟ้ายาวกว่า)[^ ]*)$/)[1], { s: 16, c: '#6A55D6', th: 1 });
        const X = 40, W = (ty === 'cmp' ? T : ty === 'orig' ? T : T) * k, solved = st.done || st.step > 0 && false;
        const rail = (x, len, dash) => `<rect x="${x}" y="104" width="${len}" height="16" fill="${dash ? '#FFF1C9' : '#C9A57A'}" stroke="${dash ? '#F2AE2E' : 'none'}" stroke-width="2.4"${dash ? ' stroke-dasharray="7 5"' : ''}/>` + (dash ? '' : range(0, Math.floor(len / 18) - 1).map(i => `<rect x="${x + 4 + i * 18}" y="98" width="7" height="28" fill="#8C6A45"/>`).join('') + `<path d="M${x} 108 H${x + len} M${x} 116 H${x + len}" stroke="#6F6A8A" stroke-width="2.4"/>`);
        if (ty === 'cmp') { s += rail(X, T * k) + `<rect x="${X}" y="140" width="${a * k}" height="16" fill="#F4B26B"/>`; }
        else s += rail(X, a * k) + rail(X + a * k, b * k, ty === 'need' && !st.done) + (ty === 'orig' ? `<rect x="${X}" y="96" width="${a * k}" height="32" fill="#fff" opacity="${st.done ? 0 : .55}"/>` : '');
        if (ty === 'need') s += `<g transform="translate(${X + T * k + 30} 120)">${p1Art('house', 0, 4, 60)}</g>`;
        const train = `<g transform="translate(${X + (st.done && ty === 'need' ? T * k - 30 : 0)} 104)"><rect x="0" y="-26" width="44" height="22" rx="5" ${txF('coral')}/><rect x="28" y="-40" width="18" height="16" rx="3" ${txF('red')}/>${txWheel(10, -2, 6)}${txWheel(34, -2, 6)}</g>`;
        s += st.done && ty === 'need' ? `<g class="sx-in" style="--fx:${-(T * k - 30)}px;--fy:0px">${train}</g>` : p1Move('p1-bob', train, -.3);
        /* แถบส่วนย่อย–ส่วนรวม */
        const Y = 186, q = v => st.done ? String(v) : '?';
        if (ty === 'cmp') s += `<rect x="${X}" y="${Y}" width="${T * k}" height="32" rx="8" ${txF('sky')}/>` + ad1T(X + T * k / 2, Y + 22, `ฟ้า ${T}`, { s: 15, c: '#fff', th: 1 }) + `<rect x="${X}" y="${Y + 40}" width="${a * k}" height="32" rx="8" ${txF('orange')}/>` + ad1T(X + a * k / 2, Y + 62, `ส้ม ${a}`, { s: 15, c: '#fff', th: 1 }) + `<rect x="${X + a * k}" y="${Y + 40}" width="${b * k}" height="32" rx="8" fill="#FFF1C9" stroke="#F2AE2E" stroke-width="2.4" stroke-dasharray="7 5"/>` + ad1T(X + a * k + b * k / 2, Y + 62, q(b), { s: 16, c: '#E0962B' });
        else { const whole = ty === 'need' ? `ทั้งหมด ${T}` : `เดิม ${q(T)}`; s += `<rect x="${X}" y="${Y}" width="${T * k}" height="32" rx="8" fill="#FFFDF8" stroke="#8E7CF0" stroke-width="2"/>` + ad1T(X + T * k / 2, Y + 22, whole, { s: 15, c: '#6A55D6', th: 1 });
          s += `<rect x="${X}" y="${Y + 40}" width="${a * k}" height="32" rx="8" ${txF('sky')}/>` + ad1T(X + a * k / 2, Y + 62, ty === 'need' ? `มี ${a}` : `ใช้ ${a}`, { s: 15, c: '#fff', th: 1 }) + (ty === 'need' ? `<rect x="${X + a * k}" y="${Y + 40}" width="${b * k}" height="32" rx="8" fill="#FFF1C9" stroke="#F2AE2E" stroke-width="2.4" stroke-dasharray="7 5"/>` + ad1T(X + a * k + b * k / 2, Y + 62, q(b), { s: 16, c: '#E0962B' }) : `<rect x="${X + a * k}" y="${Y + 40}" width="${b * k}" height="32" rx="8" ${txF('mint')}/>` + ad1T(X + a * k + b * k / 2, Y + 62, `เหลือ ${b}`, { s: 15, c: '#fff', th: 1 })); }
        if (st.step >= 1) s += msCard(150, 274, 300, 50) + ad1T(300, 307, st.done ? eq0.replace('?', ans) : eq0, { s: 22 });
        void solved; return s; },
      steps: [{ ans: eq0, opts: EQ.slice().sort() }, { ans, opts: msOpts(ans, ty === 'need' ? [T + a > 20 ? T : T + a, a, T] : ty === 'orig' ? [b - a, a, b] : [T + a > 20 ? T : T + a, a, T]) }], dots: () => [],
      doneMs: 1900, doneMsg: () => `ถูกต้อง! ${eq0.replace('?', ans)} ${U}` }; }
});
