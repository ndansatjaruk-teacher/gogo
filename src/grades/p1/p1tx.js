/* =========================================================
   v357 (ผู้ใช้ขอ: “ทำให้มีการขยับ ๆ ไหว ๆ นิดนึง … ลายเส้นทำให้เหมือนเกมหลัก”): แบบฝึกหัดเสริม ป.1 บทที่ 4 จำนวนนับ 11 ถึง 20 (ด่าน 201–208)
   ใช้โครง Q.addPlay ของ p1ax.js (ลงทะเบียนใน AD1_GAMES + AD1_GEN) · ภาพจากคลัง ART ของเกมหลัก (p1Art ใน p1kt.js) · สุ่มใหม่ทุกครั้ง
   201 แม่ไก่ออกไข่ (แผง 10 ฟอง + ไข่นอกแผง แตะนับต่อจาก 10)        202 ลานจอดรถ 2 ลาน (ลานละ 10 ช่อง = กรอบสิบ · ดูแล้วนับ / จอดให้ได้ตามป้าย)
   203 บุรุษไปรษณีย์ (จดหมายเขียนแบบหนึ่ง บ้านเขียนอีกแบบ แตะบ้านที่ถูก) + Q.cakeWrite เขียนอายุบนเค้กวันเกิด
   204 โรงงานมัดดินสอ (ใส่ถาดครบ 10 แท่งแล้วกด “มัด” → รูปกระจาย)     205 กระต่ายกับกบบนเส้นจำนวน (ทายก่อนว่าใครไกลกว่า แล้วดูกระโดดจริง)
   206 จระเข้หิว (> < = ปากอ้าไปทางที่มากกว่า)                         207 รถไฟโบกี้ตัวเลข (แตะต่อโบกี้ตามลำดับ ขึ้นเนิน/ลงเนิน)
   208 ปลาหลบในปะการัง (หาส่วนย่อยที่ซ่อน / หาส่วนรวม)
   ตอบผิดครั้งแรก = ภาพช่วย (กรอบสิบ เส้นจำนวน เลขนับ) · ครั้งที่สอง = บอกวิธีคิดทีละขั้น · ไฟล์นี้อยู่หลัง p1sx.js ก่อน app/lessons.js
   ========================================================= */
const TX1_PALS = ['coral', 'sky', 'mint', 'yellow', 'lilac', 'orange'];
const txF = k => `fill="url(#g-${k})" stroke="${PAL[k][3]}" stroke-width="1.6"`;
const txL = k => `fill="url(#l-${k})" stroke="${PAL[k][3]}" stroke-width="1.6"`;
const txOpts = (ans, lo = 11, hi = 20) => { const o = new Set([ans]); [ans - 1, ans + 1, ans - 2, ans + 2, ans + 3, ans - 3].forEach(v => { if (o.size < 4 && v >= lo && v <= hi) o.add(v); }); return [...o].sort((x, y) => x - y); };
const txTag = (x, y, v, c = '#8E7CF0') => `<g class="ad1-tag"><circle cx="${x}" cy="${y}" r="12" fill="${c}" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" style="font-family:var(--font-num)">${v}</text></g>`;
const txBadge = (x, y, txt, c = '#F2AE2E', w = Math.max(68, String(txt).replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g, '').length * 11 + 26)) => `<g class="ad1-tag"><rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="17" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">${txt}</text></g>`;
const txBtn = (x, y, w, txt, t, on) => `<g data-t="${t}" class="ad1-tap${on ? ' sx-pulse' : ''}"><rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="14" fill="${on ? '#2FBF8C' : '#FFFDF8'}" stroke="${on ? '#1E9C70' : '#DCD6EA'}" stroke-width="2"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="19" font-weight="800" fill="${on ? '#fff' : '#9C97B6'}">${txt}</text></g>`;
const txFmt = (v, f) => f === 'digit' ? String(v) : f === 'thai' ? thai(v) : WORD[v];
/* ดินสอแนวตั้ง (ปลายแหลมลง) ลายเส้นแบบ ART */
const txPencil = (x, yb, hh = 46, k = 'yellow') => `<rect x="${x - 5}" y="${yb - hh}" width="10" height="7" rx="2" fill="url(#l-pink)" stroke="${PAL.pink[3]}" stroke-width="1.2"/><rect x="${x - 5}" y="${yb - hh + 6}" width="10" height="${hh - 18}" ${txL(k)}/><path d="M${x - 5} ${yb - 12} L${x + 5} ${yb - 12} L${x} ${yb} Z" fill="#F8E0C2" stroke="${PAL.tan[3]}" stroke-width="1.2" stroke-linejoin="round"/><path d="M${x - 1.8} ${yb - 4.5} L${x + 1.8} ${yb - 4.5} L${x} ${yb} Z" fill="#5E5883"/><rect x="${x - 2.6}" y="${yb - hh + 9}" width="2" height="${hh - 24}" rx="1" fill="#fff" opacity=".55"/>`;
const txWheel = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g-grey)" stroke="${PAL.grey[3]}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${r * .38}" fill="${PAL.grey[3]}"/>`;
const txWagon = (x, yb, v, k) => `<rect x="${x}" y="${yb - 58}" width="80" height="46" rx="10" ${txL(k)}/><rect x="${x + 14}" y="${yb - 52}" width="52" height="34" rx="9" fill="#FFFDF8" stroke="${PAL[k][3]}" stroke-width="1.4"/>` + ad1T(x + 40, yb - 25, v, { s: 26 }) + txWheel(x + 18, yb - 9) + txWheel(x + 62, yb - 9);
const txEngine = (x, yb) => `<rect x="${x + 6}" y="${yb - 80}" width="40" height="34" rx="6" ${txL('coral')}/><rect x="${x + 14}" y="${yb - 74}" width="24" height="18" rx="4" fill="#CFE6FF" stroke="${PAL.sky[3]}" stroke-width="1.3"/><rect x="${x}" y="${yb - 50}" width="92" height="38" rx="10" ${txL('coral')}/><rect x="${x + 62}" y="${yb - 74}" width="14" height="26" rx="3" ${txL('grey')}/><rect x="${x + 58}" y="${yb - 80}" width="22" height="8" rx="3" ${txL('grey')}/>` + p1Move('p1-float', `<circle cx="${x + 72}" cy="${yb - 92}" r="7" fill="#fff" opacity=".9"/><circle cx="${x + 82}" cy="${yb - 104}" r="9" fill="#fff" opacity=".75"/>`, -1) + txWheel(x + 20, yb - 9, 10) + txWheel(x + 48, yb - 9, 10) + txWheel(x + 74, yb - 9, 10);
/* กรอบสิบเล็ก 5 × 2 ใส่ปลา (ภาพเดียวกับกรอบสิบของเกมหลัก) */
const txFrame = (x, y, n, k, cell = 21) => { let s = `<rect x="${x - 3}" y="${y - 3}" width="${cell * 5 + 6}" height="${cell * 2 + 6}" rx="8" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="1.6"/>`;
  for (let i = 0; i < 10; i++) { const cx = x + (i % 5) * cell, cy = y + Math.floor(i / 5) * cell; s += `<rect x="${cx}" y="${cy}" width="${cell}" height="${cell}" fill="none" stroke="#E9E4F2" stroke-width="1.2"/>`; if (i < n) s += p1Art('fish', cx + cell / 2, cy + cell - 1, cell + 2, { tint: ['sky', k] }); }
  return s; };
/* จระเข้: ปากเป็นรูปเครื่องหมาย — '>' ปากอ้าไปทางซ้าย · '<' ทางขวา · '=' หุบเป็นสองแท่ง · 'sleep' หลับ */
function txCroc(m, cx = 300, cy = 196) {
  const G = 'green', ln = PAL[G][3], flip = m === '<', open = m === '>' || m === '<';
  let s = `<ellipse cx="${cx + 92}" cy="${cy + 20}" rx="66" ry="24" ${txF(G)}/><path d="M${cx + 150} ${cy + 16} Q${cx + 200} ${cy + 10} ${cx + 224} ${cy + 34} Q${cx + 190} ${cy + 36} ${cx + 150} ${cy + 34} Z" ${txF(G)} stroke-linejoin="round"/>` +
    [70, 112].map(dx => `<rect x="${cx + dx}" y="${cy + 34}" width="14" height="18" rx="6" ${txF(G)}/>`).join('') + [80, 100, 120, 140].map(dx => `<circle cx="${cx + dx}" cy="${cy + 6}" r="4" fill="${PAL[G][2]}" opacity=".6"/>`).join('');
  s += `<ellipse cx="${cx + 40}" cy="${cy + 2}" rx="34" ry="28" ${txF(G)}/>`;
  if (open) {
    const teeth = (y0, d) => [0, 1, 2, 3].map(i => { const t = (i + .6) / 4.6, x = cx + 30 - t * 82, y = y0 + d * t * 40; return `<path d="M${x - 5} ${y} l5 ${d * -8} l5 ${d * 8} z" fill="#fff" stroke="${PAL.white[3]}" stroke-width=".8"/>`; }).join('');
    s += `<path d="M${cx + 34} ${cy - 8} L${cx - 52} ${cy - 50} Q${cx - 60} ${cy - 44} ${cx - 54} ${cy - 36} L${cx + 26} ${cy + 2} Z" ${txF(G)} stroke-linejoin="round"/>` + teeth(cy - 4, -1) +
      `<path d="M${cx + 34} ${cy + 10} L${cx - 52} ${cy + 52} Q${cx - 60} ${cy + 46} ${cx - 54} ${cy + 38} L${cx + 26} ${cy + 2} Z" ${txF(G)} stroke-linejoin="round"/>` + teeth(cy + 8, 1) +
      `<path d="M${cx + 26} ${cy + 2} L${cx - 46} ${cy - 30} L${cx - 46} ${cy + 34} Z" fill="#E5505E" opacity=".55"/>`;
  } else if (m === '=') s += `<rect x="${cx - 52}" y="${cy - 22}" width="94" height="18" rx="8" ${txL(G)}/><rect x="${cx - 52}" y="${cy + 6}" width="94" height="18" rx="8" ${txL(G)}/>`;
  else s += `<path d="M${cx - 54} ${cy - 12} Q${cx - 10} ${cy - 22} ${cx + 30} ${cy - 10} L${cx + 30} ${cy + 14} Q${cx - 10} ${cy + 24} ${cx - 54} ${cy + 12} Z" ${txF(G)}/><path d="M${cx - 50} ${cy + 1} Q${cx - 10} ${cy + 6} ${cx + 26} ${cy + 1}" stroke="${ln}" stroke-width="1.6" fill="none"/>`;
  const eye = (x, y) => m === 'sleep' ? `<circle cx="${x}" cy="${y}" r="10" ${txF(G)}/><path d="M${x - 6} ${y + 1} q6 5 12 0" stroke="#2B2550" stroke-width="2" fill="none" stroke-linecap="round"/>`
    : `<circle cx="${x}" cy="${y}" r="10" ${txF(G)}/><circle cx="${x}" cy="${y}" r="6" fill="#fff"/><g class="p1-blink" style="--dl:-.4s"><circle cx="${x - 1.5}" cy="${y}" r="3.4" fill="#2B2550"/></g>`;
  s += eye(cx + 30, cy - 28) + eye(cx + 52, cy - 24) + `<ellipse cx="${cx + 56}" cy="${cy + 10}" rx="6" ry="3.4" fill="#FF8FA3" opacity=".5"/>`;
  if (m === 'sleep') s += p1Move('p1-float', ad1T(cx + 84, cy - 46, 'z', { s: 20, c: '#9F8FF0', th: 1 }) + ad1T(cx + 100, cy - 66, 'Z', { s: 26, c: '#9F8FF0', th: 1 }), -.8);
  return `<g class="tx-croc">${flip ? `<g transform="translate(${cx * 2} 0) scale(-1 1)">${s}</g>` : s}</g>`;
}

Object.assign(AD1_GEN, {
  c4Hen: (() => { let bag = []; return () => { if (!bag.length) bag = shuffle(range(11, 20)); return [bag.pop(), 0, 0]; }; })(),
  c4Park: i => [i % 2 ? rnd(11, 15) : rnd(11, 20), 0, i % 2],
  c4Mail: i => [rnd(11, 20), 0, i],
  c4Pencil: i => [i < 2 ? rnd(11, 19) : rnd(11, 20), 0, 0],
  c4Race: i => { if (i === 3) { const v = rnd(12, 19); return [v, v, 0]; } let a, b; do { a = rnd(11, 20); b = rnd(11, 20); } while (a === b); return [a, b, 0]; },
  c4Croc: i => { if (i === 3) { const v = rnd(12, 19); return [v, v, 0]; } let a, b; do { a = rnd(11, 20); b = rnd(11, 20); } while (a === b); return [a, b, 0]; },
  c4Train: i => [i < 2 ? 4 : 5, i % 2, 0],
  c4Coral: i => { const w = rnd(11, 20); return [w, rnd(w - 10, 10), i % 2]; }
});

Object.assign(AD1_GAMES, {
  /* 201 นับ 11–20: แผงไข่ 10 ฟอง + แม่ไก่ออกไข่เพิ่ม → แตะไข่นอกแผง นับต่อจาก 10 */
  c4Hen(n) { const L = n - 10, cup = i => [64 + (i % 5) * 46, 172 + Math.floor(i / 5) * 50], out = i => [286 + (i % 5) * 36, 266 + Math.floor(i / 5) * 44];
    return { ready: false, init(st) { st.ord = []; },
      ask: st => st.ready ? 'มีไข่ทั้งหมดกี่ฟอง' : 'แผงมีไข่ 10 ฟอง แม่ไก่ออกไข่เพิ่ม แตะไข่นอกแผงทีละฟอง นับต่อจาก 10',
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: แผงมี 10 ฟอง → นับไข่นอกแผงต่อ สิบเอ็ด สิบสอง … ไปจนครบ` : 'แผงมีไข่ 10 ฟอง นับต่อจาก 10 ชี้ไข่นอกแผงทีละฟอง',
      draw(st) { let s = p1Sky({ ground: 236 }) + `<rect x="34" y="128" width="252" height="112" rx="18" ${txL('tan')}/>` + (st.help || st.done ? txBadge(160, 112, 'แผงละ 10 ฟอง') : ad1T(160, 116, 'แผงละ 10 ฟอง', { s: 17, c: '#A87140', th: 1 })); /* v439: ป้ายเน้นแทนที่ข้อความเดิม ไม่ทับกัน */
        for (let i = 0; i < 10; i++) { const [x, y] = cup(i); s += `<ellipse cx="${x}" cy="${y + 4}" rx="17" ry="8" fill="${PAL.tan[2]}" opacity=".55"/>` + p1Art('egg', x, y + 10, 44); }
        s += `<ellipse cx="520" cy="262" rx="74" ry="17" ${txF('cookie')}/>` + `<path d="M452 258 q20 -10 40 0 q20 -10 40 0 q20 -10 40 0" stroke="${PAL.cookie[3]}" stroke-width="1.6" fill="none"/>` + `<g class="tx-hen">${p1Move('p1-bob', p1Art('hen', 522, 262, 124))}</g>`;
        for (let i = 0; i < L; i++) { const [x, y] = out(i), j = st.ord.indexOf(i);
          const egg = p1Art('egg', x, y, 46), anim = st.pc === 0 ? `<g class="tx-lay" style="--fx:${510 - x}px;--fy:${200 - y}px;--d:${(i * .3).toFixed(2)}s">${egg}</g>` : egg;
          s += `<g data-t="e${i}" class="ad1-tap"><rect x="${x - 19}" y="${y - 40}" width="38" height="42" fill="transparent"/>${anim}</g>`;
          if (j >= 0) s += txTag(x, y - 46, 11 + j, '#F2AE2E'); else if (st.help) s += txTag(x, y - 46, '?', '#B6B0CC'); }
        if (st.done) s += ad1Bubble(300, 40, 230, `10 กับ ${L} เป็น ${n}`);
        return s; },
      tap(t, st) { const i = +t.slice(1); if (st.ready) return; if (st.ord.includes(i)) return 'ไข่ฟองนี้นับแล้ว'; st.ord.push(i); sfx.pop && sfx.pop(Math.min(st.ord.length, 9)); if (st.ord.length === L) st.ready = true; },
      solve(st) { st.ord = range(0, L - 1); }, steps: [{ ans: n, opts: txOpts(n) }], dots: () => [], doneMsg: () => `ถูกต้อง! 10 กับอีก ${L} ฟอง เป็น ${n} ฟอง` }; },

  /* 202 กรอบสิบ: ลานจอดรถ 2 ลาน ลานละ 10 ช่อง (2 แถว × 5) · lv 0 ดูแล้วนับ · lv 1 จอดให้ได้ตามป้าย (ลานแรกต้องเต็มก่อน) */
  c4Park(n, _b, _m, r) { const lv = r.lv || 0, bay = i => [(i < 10 ? 34 : 316) + 8 + (i % 5) * 50, 104 + Math.floor((i % 10) / 5) * 74], tint = TX1_PALS.map(k => k).sort(() => Math.random() - .5), col = i => tint[i % tint.length];
    const carAt = (i, cls, d = 0) => { const [x, y] = bay(i), c = p1Art('car', x + 23, y + 62, 50, { tint: ['coral', col(i)] }); return cls ? `<g class="${cls}" style="--d:${d.toFixed(2)}s">${c}</g>` : c; };
    return { ready: lv === 0, init(st) { st.cars = new Set(); },
      ask: st => lv === 0 ? 'ลานจอดรถมีรถจอดอยู่ทั้งหมดกี่คัน' : st.ready ? `ลานที่ 1 จอด 10 คัน ลานที่ 2 จอดกี่คัน` : `ป้ายบอกว่า “จอดรถให้ได้ ${n} คัน” แตะช่องจอดรถ (ลานที่ 1 ให้เต็มก่อน)`,
      hint: st => lv === 0 ? (st.wrong >= 2 ? 'วิธีคิดทีละขั้น: ลานที่ 1 เต็ม = 10 คัน → นับต่อในลานที่ 2 สิบเอ็ด สิบสอง …' : 'ลานที่ 1 เต็ม 10 คัน แล้วนับต่อในลานที่ 2')
        : `${n} คือ 10 กับ ${st.wrong >= 2 ? n - 10 : '…'} ลองนับรถในลานที่ 2`,
      draw(st) { const lot = (x, lab) => `<rect x="${x}" y="92" width="268" height="164" rx="16" fill="#EEEBF5" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(x + 134, 84, lab, { s: 16, c: '#7E6ED6', th: 1 });
        let s = `<rect width="600" height="340" fill="#F4F8FF"/>` + p1Move('p1-sway', p1Art('tree', 18, 262, 70), -1.3) + p1Move('p1-sway', p1Art('tree', 584, 262, 70), -2.9) + lot(34, 'ลานที่ 1 (10 ช่อง)') + lot(316, 'ลานที่ 2 (10 ช่อง)');
        s += `<rect y="270" width="600" height="70" fill="#D7D3E4"/><line x1="0" y1="305" x2="600" y2="305" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/>`;
        const parked = lv === 0 ? range(0, n - 1) : [...st.cars].sort((a, b) => a - b);
        for (let i = 0; i < 20; i++) { const [x, y] = bay(i), has = parked.includes(i);
          s += `<g${lv ? ` data-t="b${i}" class="ad1-tap"` : ''}><rect x="${x}" y="${y}" width="46" height="66" rx="7" fill="${has ? '#FFFFFF' : '#F7F5FB'}" stroke="#C9C3DD" stroke-width="1.6" stroke-dasharray="${has ? '0' : '5 4'}"/>${has ? '' : ad1T(x + 23, y + 40, 'P', { s: 18, c: '#D7D3E4' })}`;
          if (has) s += carAt(i, (lv === 0 && st.pc === 0) || (lv && st.last === i && !st.ready) ? 'tx-drive' : '', lv ? 0 : i * .07);
          s += '</g>'; }
        if (lv) s += ad1Bubble(300, 32, 260, `จอดรถให้ได้ ${n} คัน`) + ad1T(300, 330, `จอดแล้ว ${st.cars.size} คัน`, { s: 16, c: '#5E5883', th: 1 });
        if (st.help || st.done) { s += txBadge(168, 180, '10 คัน'); parked.filter(i => i >= 10).forEach((i, j) => { const [x, y] = bay(i); s += txTag(x + 23, y + 12, 11 + j); }); }
        return s; },
      tap(t, st) { if (!lv || st.ready) return; const i = +t.slice(1), C = st.cars, top = [...C].filter(j => j < 10).length;
        if (C.has(i)) { if (i < 10 && [...C].some(j => j >= 10)) return 'เอารถในลานที่ 2 ออกก่อนนะ'; C.delete(i); st.last = -1; return; }
        if (C.size >= n) return `ป้ายบอก ${n} คัน จอดครบแล้ว`; if (i >= 10 && top < 10) return 'จอดลานที่ 1 ให้เต็ม 10 คันก่อนนะ';
        C.add(i); st.last = i; sfx.pop && sfx.pop(Math.min(C.size, 9)); if (C.size === n) st.ready = true; },
      solve(st) { st.cars = new Set(range(0, n - 1)); },
      steps: lv ? [{ ans: n - 10, opts: ad1Opts(n - 10) }] : [{ ans: n, opts: txOpts(n) }], dots: () => [],
      doneMsg: () => lv ? `ถูกต้อง! ${n} คือ 10 กับ ${n - 10}` : `ถูกต้อง! ลานที่ 1 มี 10 คัน ลานที่ 2 มี ${n - 10} คัน รวม ${n} คัน` }; },

  /* 203 เขียน 11–20: จดหมายเขียนแบบหนึ่ง บ้านเขียนอีกแบบ → แตะบ้านที่เป็นจำนวนเดียวกัน */
  c4Mail(n) { const fa = pick(['digit', 'thai', 'word']), fb = pick(['digit', 'thai', 'word'].filter(f => f !== fa)), others = shuffle(near(n, 6, 11, 20).filter(v => v !== n)).slice(0, 2), H = shuffle([n, ...others]), at = H.indexOf(n), X = [104, 300, 496];
    return { ready: false, init(st) { st.to = -1; },
      ask: () => `จดหมายเขียนว่า “${txFmt(n, fa)}” ส่งให้บ้านที่ป้ายเป็น${CW1_WHAT[fb]}ของจำนวนเดียวกัน แตะบ้านหลังนั้น`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: “${txFmt(n, fa)}” อ่านว่า ${WORD[n]} → ${n === 20 ? 'ยี่สิบ คือ 2 สิบ' : `มี 1 สิบ กับ ${n - 10} หน่วย`} → หาป้ายที่อ่านว่า ${WORD[n]}` : `อ่าน “${txFmt(n, fa)}” ออกเสียง แล้วอ่านป้ายบ้านทีละหลังเทียบกัน`,
      draw(st) { let s = p1Sky({ ground: 262 });
        H.forEach((v, i) => { const x = X[i], ok = st.done && i === at;
          s += `<g data-t="h${i}" class="ad1-tap"><rect x="${x - 84}" y="90" width="182" height="178" fill="transparent"/>${p1Art('house', x, 266, 150)}` +
            `<line x1="${x}" y1="126" x2="${x}" y2="140" stroke="#B7AFCD" stroke-width="2"/><rect x="${x - 52}" y="94" width="104" height="34" rx="10" fill="#FFFDF8" stroke="${ok ? '#2FBF8C' : '#B7AFCD'}" stroke-width="${ok ? 3.5 : 2}"/>` + ad1T(x, 119, txFmt(v, fb), { s: fb === 'word' ? 19 : 23, th: fb !== 'digit' }) +
            `<rect x="${x + 80}" y="230" width="5" height="36" fill="${PAL.tan[3]}"/><rect x="${x + 70}" y="212" width="26" height="20" rx="5" ${txL('red')}/>` + '</g>'; });
        const letter = (x, y) => `<rect x="${x - 58}" y="${y - 30}" width="116" height="64" rx="8" fill="#FFFDF8" stroke="#B7AFCD" stroke-width="2"/><path d="M${x - 58} ${y - 28} L${x} ${y + 8} L${x + 58} ${y - 28}" stroke="#DCD6EA" stroke-width="2" fill="none"/>` + ad1T(x, y + 26, txFmt(n, fa), { s: fa === 'word' ? 19 : 24, c: '#E04D5E', th: fa !== 'digit' }) + `<rect x="${x + 32}" y="${y - 24}" width="18" height="20" rx="3" ${txL('sky')}/>`;
        if (st.done) { const tx = X[at] + 83, ty = 214; s += `<g class="sx-fly" style="--fx:${300 - tx}px;--fy:${50 - ty}px"><g transform="translate(${tx} ${ty}) scale(.36) translate(${-tx} ${-ty})">${letter(tx, ty)}</g></g>`; }
        else s += p1Move('p1-float', letter(300, 52));
        return s; },
      key: () => 'h' + at, tap(t, st) { const i = +t.slice(1); if (i === at) { st.to = i; st.win = true; return; } return { bad: null }; },
      solve(st) { st.to = at; }, steps: [], dots: () => [], doneMs: 1900,
      revealMsg: () => `จดหมาย “${txFmt(n, fa)}” ไปบ้านป้าย “${txFmt(n, fb)}”`,
      doneMsg: () => `ถูกต้อง! “${txFmt(n, fa)}” กับ “${txFmt(n, fb)}” เป็นจำนวนเดียวกัน คือ ${WORD[n]}` }; },

  /* 204 รูปกระจาย: ใส่ดินสอในถาดเครื่องมัดให้ครบ 10 แท่ง แล้วกด “มัด” → 1 มัด กับ … แท่ง → n = 10 + … */
  c4Pencil(n) { const B = Math.floor(n / 10), ones = n % 10, pile = i => [64 + (i % 5) * 44, 124 + Math.floor(i / 5) * 46], slot = j => [334 + j * 22, 198], K = range(0, n - 1).map(i => TX1_PALS[i % 4]);
    const sents = shuffle([`${n} = 10 + ${n - 10}`, n === 20 ? '20 = 2 + 0' : `${n} = 1 + ${ones}`, `${n} = 10 + ${n}`]);
    return { ready: false, init(st) { st.at = range(0, n - 1).map(() => 'p'); st.bund = 0; st.last = -1; st.tied = 0; },
      ask: st => !st.ready ? `มีดินสอ ${n} แท่ง แตะดินสอใส่ถาดให้ครบ 10 แท่ง แล้วแตะ “มัด”` : st.step === 0 ? `ดินสอ ${B} มัด กับอีกกี่แท่ง` : `เขียน ${n} ในรูปกระจาย`,
      hint: st => !st.ready ? '1 มัดมีดินสอ 10 แท่ง ใส่ให้ครบ 10 แท่งก่อนจึงมัดได้' : st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${n} แท่ง มัดไปแล้ว ${B * 10} แท่ง → นับดินสอที่เหลือบนโต๊ะ` : 'นับดินสอที่ยังไม่ได้มัด (ที่อยู่บนโต๊ะ)') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: 1 มัด = 10 → ${n} คือ 10 กับ ${n - 10} → ${n} = 10 + ${n - 10}` : '1 มัด คือ 10 แท่ง ไม่ใช่ 1 แท่ง'),
      draw(st) { const rack = st.at.map((a, i) => a === 'r' ? i : -1).filter(i => i >= 0);
        let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect y="262" width="600" height="78" fill="#EFE6D6"/>` + `<rect x="30" y="118" width="250" height="196" rx="16" ${txL('tan')}/>` + ad1T(155, 108, 'โต๊ะดินสอ', { s: 16, c: '#A87140', th: 1 });
        st.at.forEach((a, i) => { if (a !== 'p') return; const [x, y] = pile(i), pc = txPencil(x, y + 44, 42, K[i]);
          s += `<g data-t="p${i}" class="ad1-tap"><rect x="${x - 18}" y="${y - 2}" width="36" height="48" fill="transparent"/>${st.pc === 0 ? `<g class="tx-drive" style="--d:${(i * .04).toFixed(2)}s">${pc}</g>` : pc}</g>`; });
        s += `<rect x="304" y="78" width="270" height="172" rx="18" ${txL('lilac')}/><rect x="320" y="114" width="238" height="92" rx="10" fill="#FFFDF8" stroke="${PAL.lilac[3]}" stroke-width="1.6"/>` + ad1T(439, 102, 'เครื่องมัดดินสอ', { s: 17, c: '#5A45A6', th: 1 }) +
          p1Move('p1-blink', `<circle cx="552" cy="96" r="6" fill="${rack.length === 10 ? '#2FBF8C' : '#FFD45C'}"/>`, -.5);
        for (let j = 0; j < 10; j++) { const [x, y] = slot(j); s += `<rect x="${x - 9}" y="${y - 74}" width="18" height="78" rx="5" fill="none" stroke="#E9E4F2" stroke-width="1.4"/>`; }
        rack.forEach((i, j) => { const [x, y] = slot(j), pc = txPencil(x, y, 66, K[i]); s += st.last === i ? `<g class="sx-fly" style="--fx:${pile(i)[0] - x}px;--fy:${pile(i)[1] + 44 - y}px">${pc}</g>` : pc; });
        s += ad1T(390, 235, `ในถาด ${rack.length} / 10`, { s: 17, c: '#5A45A6', th: 1 }) + txBtn(512, 228, 84, 'มัด', 'tie', rack.length === 10 && !st.ready);
        for (let b = 0; b < st.bund; b++) { const x = 352 + b * 124, y = 332; let bd = ''; for (let j = 0; j < 10; j++) bd += txPencil(x + j * 8, y, 44, TX1_PALS[j % 4]);
          bd += `<rect x="${x - 8}" y="${y - 26}" width="88" height="9" rx="4" ${txL('red')}/>`; s += `<g class="${st.tied === b + 1 ? 'tx-pop' : ''}">${bd}</g>` + ad1T(x + 36, y - 50, '1 มัด = 10', { s: 14, c: '#C23C4B', th: 1 }); }
        if (st.done) s += ad1Bubble(155, 40, 230, `${n} = 10 + ${n - 10}`);
        return s; },
      tap(t, st) { if (st.ready) return 'มัดครบแล้ว ตอบคำถามได้เลย'; const rack = st.at.filter(a => a === 'r').length;
        if (t === 'tie') { if (rack < 10) return `ยังไม่ครบ 10 แท่ง (ตอนนี้ ${rack} แท่ง)`; st.at = st.at.map(a => a === 'r' ? 'b' : a); st.bund++; st.tied = st.bund; st.last = -1; sfx.ok && sfx.ok(); if (st.bund === B) st.ready = true; return; }
        const i = +t.slice(1); if (st.at[i] !== 'p') return; if (rack >= 10) return 'ถาดใส่ได้ 10 แท่ง ครบแล้ว แตะ “มัด”'; st.at[i] = 'r'; st.last = i; st.tied = 0; sfx.pop && sfx.pop(Math.min(rack, 9)); },
      solve(st) { st.at = st.at.map((_, i) => i < B * 10 ? 'b' : 'p'); st.bund = B; },
      steps: [{ ans: ones, opts: ad1Opts(ones) }, { ans: `${n} = 10 + ${n - 10}`, opts: sents }], dots: st => st.at.map((a, i) => a === 'p' ? [pile(i)[0], pile(i)[1] + 4] : null).filter(Boolean),
      doneMsg: () => `ถูกต้อง! ${B} มัด กับ ${ones} แท่ง · ${n} = 10 + ${n - 10}` }; },

  /* 205 เทียบบนเส้นจำนวน: ทายก่อนว่าใครไปไกลกว่า → กระต่ายกับกบกระโดดจริง → มากกว่า / น้อยกว่า / เท่ากับ */
  c4Race(a, b) { const X = v => 40 + (v - 10) * 52, cmp = a > b ? 'มากกว่า' : a < b ? 'น้อยกว่า' : 'เท่ากับ', who = a > b ? 'กระต่าย' : a < b ? 'กบ' : 'ไกลเท่ากัน';
    return { ready: true, onStep(st) { st.run = true; },
      ask: st => st.step === 0 ? `ทายก่อน! กระต่ายจะหยุดที่ ${a} กบจะหยุดที่ ${b} ใครไปได้ไกลกว่า` : `${a} ___ ${b} (กระต่าย ___ กบ)`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: หา ${a} กับ ${b} บนเส้นจำนวน → ตัวที่อยู่ทางขวาไปได้ไกลกว่า` : 'ดูธงบนเส้นจำนวน ธงที่อยู่ทางขวาไปได้ไกลกว่า') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${a} อยู่ทาง${a > b ? 'ขวา' : a < b ? 'ซ้าย' : 'ตำแหน่งเดียวกับ'}${a === b ? '' : 'ของ'} ${b}` : 'จำนวนที่อยู่ทางขวาของเส้นจำนวนมีค่ามากกว่า'),
      draw(st) { const ran = st.step >= 1 || st.done, lane = y => `<rect x="24" y="${y - 6}" width="556" height="14" rx="7" fill="#E7D7BE"/>` + range(10, 20).map(v => `<ellipse cx="${X(v)}" cy="${y + 1}" rx="9" ry="4" fill="#C98E55" opacity=".5"/>`).join('');
        let s = p1Sky({ ground: 340, clouds: true }) + `<rect y="96" width="600" height="244" fill="#E2F3D7"/>` + lane(150) + lane(232);
        const flag = (v, y, c) => `<line x1="${X(v)}" y1="${y}" x2="${X(v)}" y2="${y - 58}" stroke="#7C74A6" stroke-width="2.4"/><path d="M${X(v)} ${y - 58} h34 l-6 11 l6 11 h-34 z" fill="${c}" stroke="#fff" stroke-width="1.5"/>` + ad1T(X(v) + 15, y - 41, v, { s: 15, c: '#fff' });
        s += flag(a, 150, '#E5505E') + flag(b, 232, '#3F8BDB');
        s += `<line x1="${X(10) - 14}" y1="292" x2="${X(20) + 14}" y2="292" stroke="#5E5883" stroke-width="3" stroke-linecap="round"/>` + range(10, 20).map(v => `<line x1="${X(v)}" y1="284" x2="${X(v)}" y2="300" stroke="#5E5883" stroke-width="2.4"/>` + ad1T(X(v), 322, v, { s: 18, c: (v === a || v === b) && (st.help || ran) ? (v === a ? '#E5505E' : '#3F8BDB') : '#2B2550' })).join('');
        if (st.help || ran) s += [[a, 150, '#E5505E'], [b, 232, '#3F8BDB']].map(([v, y, c]) => `<line x1="${X(v)}" y1="${y + 8}" x2="${X(v)}" y2="282" stroke="${c}" stroke-width="2" stroke-dasharray="5 5"/>`).join('');
        const mover = (v, y, art, size, d) => { const x = ran ? X(v) : X(10), dx = X(v) - X(10), body = p1Art(art, x, y + 4, size); return st.run && ran ? `<g class="tx-run" style="--dx:${dx}px;animation-delay:${d}s">${body}</g>` : p1Move('p1-bob', body, -d * 3); };
        s += mover(a, 150, 'rabbit', 62, 0) + mover(b, 232, 'frog', 54, .15); if (st.run) st.run = false;
        return s; },
      steps: [{ ans: who, opts: ['กระต่าย', 'กบ', 'ไกลเท่ากัน'] }, { ans: cmp, opts: ['มากกว่า', 'น้อยกว่า', 'เท่ากับ'] }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${a} ${cmp} ${b}` }; },

  /* 206 > < =: จระเข้หิว ปากอ้าไปทางตะกร้าที่มีปลามากกว่า · ตะกร้าแสดงด้วยกรอบสิบ 2 กรอบ */
  c4Croc(a, b) { const sym = a > b ? '>' : a < b ? '<' : '=', word = { '>': 'มากกว่า', '<': 'น้อยกว่า', '=': 'เท่ากับ' }[sym];
    const side = (cx, v, k) => `<rect x="${cx - 70}" y="72" width="140" height="132" rx="18" fill="#FFF7EC" stroke="${PAL.tan[2]}" stroke-width="2"/>` + txFrame(cx - 54, 88, Math.min(v, 10), k) + txFrame(cx - 54, 146, v - 10, k) + `<circle cx="${cx}" cy="40" r="26" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(cx, 51, v, { s: 30 });
    return { ready: true,
      ask: () => `ตะกร้าซ้ายมีปลา ${a} ตัว ตะกร้าขวามี ${b} ตัว จระเข้หิวจะอ้าปากไปทางไหน เลือกเครื่องหมาย`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${a} คือ ${a === 20 ? '2 สิบ' : `10 กับ ${a - 10}`} · ${b} คือ ${b === 20 ? '2 สิบ' : `10 กับ ${b - 10}`} → เทียบส่วนที่เกิน 10` : 'ปากจระเข้อ้าไปทางจำนวนที่มากกว่า ถ้าเท่ากันใช้ =',
      draw(st) { let s = p1Sky({ ground: 236, gc: '#CFEAF7', gc2: '#B6DDF1' }) + p1Move('p1-sway', p1Art('palm', 300, 120, 56), -2) + side(98, a, 'orange') + side(502, b, 'sky');
        if (st.help && !st.done) s += ad1T(98, 224, `10 กับ ${a - 10}`, { s: 16, c: '#C96512', th: 1 }) + ad1T(502, 224, `10 กับ ${b - 10}`, { s: 16, c: '#2B6FBA', th: 1 });
        s += st.done ? `<g class="tx-chomp">${txCroc(sym, 300, 264)}</g>` : p1Move('p1-breathe', txCroc('sleep', 300, 264), -1);
        s += `<g transform="translate(0 0)">` + `<rect x="196" y="140" width="208" height="56" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(240, 180, a, { s: 30 }) + (st.done ? `<g class="sx-in" style="--fx:0px;--fy:40px">${ad1T(300, 182, sym, { s: 36, c: '#7E6ED6' })}</g>` : `<rect x="280" y="148" width="40" height="40" rx="9" fill="none" stroke="#E04D5E" stroke-width="2.4" stroke-dasharray="6 4"/>` + ad1T(300, 179, '?', { s: 24, c: '#E04D5E' })) + ad1T(360, 180, b, { s: 30 }) + '</g>';
        return s; },
      steps: [{ ans: sym, opts: ['>', '<', '='], wide: false, cls: 'tx-sym' }], dots: () => [], doneMs: 2000,
      doneMsg: () => `ถูกต้อง! ${a} ${sym} ${b} อ่านว่า ${a} ${word} ${b}` }; },

  /* 207 เรียงลำดับ: แตะโบกี้ต่อกับหัวรถจักรตามลำดับ → น้อยไปมาก รถไฟขึ้นเนิน · มากไปน้อย ลงเนิน */
  c4Train(cnt, dirF) { const asc = !dirF, N = shuffle(range(11, 20)).slice(0, cnt), order = [...N].sort((x, y) => asc ? x - y : y - x), yard = shuffle(range(0, cnt - 1)), K = N.map((_, i) => TX1_PALS[(i + 1) % TX1_PALS.length]);
    const yPos = v => [34 + yard[N.indexOf(v)] * (cnt === 5 ? 108 : 132), 312], tPos = j => [104 + j * 86, 162];
    return { ready: false, init(st) { st.att = []; st.last = 0; },
      ask: () => `เรียงจาก${asc ? 'น้อยไปมาก' : 'มากไปน้อย'} แตะโบกี้ที่${asc ? 'น้อย' : 'มาก'}ที่สุดก่อน แล้วต่อไปทีละคัน`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูเส้นจำนวนด้านบน → โบกี้ที่เหลือ ตัวที่${asc ? 'อยู่ซ้ายสุด (น้อยที่สุด)' : 'อยู่ขวาสุด (มากที่สุด)'} ต่อเป็นคันถัดไป` : `หาโบกี้ที่${asc ? 'น้อย' : 'มาก'}ที่สุดในโบกี้ที่ยังเหลือ`,
      draw(st) { let s = p1Sky({ ground: 340 }) + `<rect y="176" width="600" height="164" fill="#E2F3D7"/>`;
        const ramp = asc ? `M470 168 L600 108` : `M470 168 L600 214`;
        s += `<path d="M0 168 L470 168 ${ramp.slice(ramp.indexOf('L', 2))}" stroke="#A87140" stroke-width="5" fill="none"/><path d="M0 174 L470 174 ${asc ? 'L600 114' : 'L600 220'}" stroke="#C98E55" stroke-width="3" fill="none" stroke-dasharray="3 9"/>` + ad1T(560, asc ? 98 : 244, asc ? 'ขึ้นเนิน' : 'ลงเนิน', { s: 14, c: '#A87140', th: 1 });
        s += `<line x1="0" y1="318" x2="600" y2="318" stroke="#A87140" stroke-width="5"/>` + ad1T(300, 340 - 4, 'ลานโบกี้', { s: 13, c: '#A87140', th: 1 });
        let tr = txEngine(8, 168); st.att.forEach((v, j) => { const [x, y] = tPos(j), w = txWagon(x, 168, v, K[N.indexOf(v)]); tr += st.last === v && !st.done ? `<g class="sx-fly" style="--fx:${yPos(v)[0] - x}px;--fy:${yPos(v)[1] - y}px">${w}</g>` : w; });
        s += `<g class="tx-train${asc ? '' : ' down'}">${tr}</g>`;
        N.filter(v => !st.att.includes(v)).forEach(v => { const [x] = yPos(v); s += `<g data-t="w${v}" class="ad1-tap">${p1Move('p1-bob', txWagon(x, 318, v, K[N.indexOf(v)]), -Math.random() * 2)}</g>`; });
        if (st.help && !st.done) { const lx = v => 190 + (v - 10) * 24; s += `<rect x="170" y="14" width="284" height="56" rx="14" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/><line x1="${lx(10)}" y1="40" x2="${lx(20)}" y2="40" stroke="#5E5883" stroke-width="2.2"/>` +
          range(10, 20).map(v => `<line x1="${lx(v)}" y1="35" x2="${lx(v)}" y2="45" stroke="#5E5883" stroke-width="1.6"/>` + ad1T(lx(v), 62, v, { s: 11, c: N.includes(v) ? '#E04D5E' : '#9C97B6' }) + (N.includes(v) ? `<circle cx="${lx(v)}" cy="40" r="5.5" fill="${st.att.includes(v) ? '#2FBF8C' : '#E04D5E'}"/>` : '')).join(''); }
        return s; },
      key: st => 'w' + order[st.att.length], tap(t, st) { const v = +t.slice(1), want = order[st.att.length]; if (st.att.includes(v)) return; if (v !== want) return { bad: null };
        st.att.push(v); st.last = v; sfx.pop && sfx.pop(st.att.length); if (st.att.length === cnt) st.win = true; },
      solve(st) { st.att = order.slice(); st.last = 0; }, steps: [], dots: () => [], doneMs: 2100,
      revealMsg: () => 'เรียงได้ว่า ' + order.join('  '), doneMsg: () => `เยี่ยม! ${order.join('  ')} เรียงจาก${asc ? 'น้อยไปมาก' : 'มากไปน้อย'}` }; },

  /* 208 ส่วนย่อย–ส่วนรวม: lv 0 ปลาทั้งหมด w เห็น v ที่เหลือหลบในปะการัง · lv 1 ปลาสองสี หาทั้งหมด */
  c4Coral(w, v, _m, r) { const lv = r.lv || 0, hd = w - v, J = range(0, 19).map(() => [rnd(-6, 6), rnd(-5, 5), Math.random() < .5]);
    const A = i => [64 + (i % 5) * 56 + J[i][0], 132 + Math.floor(i / 5) * 76 + J[i][1]], Bp = i => [lv ? 360 + (i % 4) * 56 + J[i + 10][0] : 404 + (i % 4) * 46, lv ? 132 + Math.floor(i / 4) * 64 + J[i + 10][1] : 176 + Math.floor(i / 4) * 44];
    const fish = (x, y, k, fl, d) => p1Move('p1-swim', p1Art('fish', x, y + 18, 50, { tint: ['sky', k], flip: fl }), d);
    return { ready: true,
      ask: () => lv ? `ปลาสีส้ม ${v} ตัว ปลาสีฟ้า ${hd} ตัว มีปลาทั้งหมดกี่ตัว` : `มีปลาทั้งหมด ${w} ตัว เห็นอยู่ ${v} ตัว ที่เหลือหลบในปะการัง หลบอยู่กี่ตัว`,
      hint: st => lv ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: นับปลาสีส้ม ${v} → นับต่อปลาสีฟ้าอีก ${hd} ตัว` : 'นับปลาสีส้ม แล้วนับต่อปลาสีฟ้า') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: เริ่มที่ ${v} นับต่อไปจนถึง ${w} นับได้กี่ครั้ง = ปลาที่หลบอยู่` : `${w} แบ่งเป็น ${v} กับอีกส่วนหนึ่ง`),
      draw(st) { let s = `<rect width="600" height="340" fill="#CBEBFA"/><rect y="170" width="600" height="170" fill="#B4E0F5" opacity=".6"/><path d="M0 300 Q150 286 300 300 T600 298 V340 H0Z" fill="#F6E3B4"/>`;
        s += [[24, 300], [292, 304], [580, 300]].map(([x, y], i) => p1Move('p1-sway', `<path d="M${x} ${y} q-10 -30 4 -54 q12 -24 0 -50" stroke="#4F9E35" stroke-width="6" fill="none" stroke-linecap="round"/>`, -i * 1.3)).join('') + [[120, 250], [330, 220], [540, 120]].map(([x, y], i) => p1Move('p1-float', `<circle cx="${x}" cy="${y}" r="5" fill="#fff" opacity=".7"/><circle cx="${x + 8}" cy="${y - 14}" r="3.5" fill="#fff" opacity=".7"/>`, -i)).join('');
        if (!lv) s += `<path d="M396 300 Q384 210 420 168 Q446 120 486 150 Q520 104 552 150 Q590 176 584 300 Z" ${txF('coral')}/>` + [[440, 210], [512, 196], [470, 262], [548, 248]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="10" fill="${PAL.coral[3]}" opacity=".55"/>`).join('');
        for (let i = 0; i < v; i++) { const [x, y] = A(i); s += fish(x, y, 'orange', J[i][2], -i * .4); }
        if (lv || st.done) for (let i = 0; i < hd; i++) { const [x, y] = Bp(i), f = fish(x, y, 'sky', J[i + 10][2], -i * .3); s += !lv ? `<g class="tx-out" style="--fx:${490 - x}px;--fy:${220 - y}px;--d:${(i * .12).toFixed(2)}s">${f}</g>` : f; }
        else s += ad1T(490, 232, '?', { s: 44, c: '#fff' });
        const pw = (x, y, t, c) => `<circle cx="${x}" cy="${y}" r="20" fill="#FFFDF8" stroke="${c}" stroke-width="2.4"/>` + ad1T(x, y + 7, t, { s: 19, c });
        const cx = lv ? 300 : 300, whole = lv && !st.done ? '?' : w, pb = !lv && !st.done ? '?' : hd;
        s += `<rect x="${cx - 74}" y="8" width="148" height="92" rx="16" fill="#FFFDF8" opacity=".88"/><line x1="${cx}" y1="34" x2="${cx - 40}" y2="74" stroke="#9C97B6" stroke-width="2"/><line x1="${cx}" y1="34" x2="${cx + 40}" y2="74" stroke="#9C97B6" stroke-width="2"/>` + pw(cx, 32, whole, '#7E6ED6') + pw(cx - 42, 76, v, '#C96512') + pw(cx + 42, 76, pb, '#2B6FBA');
        return s; },
      steps: [{ ans: lv ? w : hd, opts: lv ? txOpts(w) : ad1Opts(hd) }], dots: () => [...range(0, v - 1).map(i => A(i)), ...(lv ? range(0, hd - 1).map(i => Bp(i)) : [])].map(([x, y]) => [x, y - 4]), doneMs: 1900,
      doneMsg: () => lv ? `ถูกต้อง! ${v} กับ ${hd} รวมเป็น ${w}` : `ถูกต้อง! ${w} แบ่งเป็น ${v} กับ ${hd}` }; }
});

/* ---------- 203 ต่อ: เขียนอายุบนเค้กวันเกิด (ไม่จับเวลา) — ตรวจลายมือด้วย freeWriteCheck แบบ Q.freeWrite ---------- */
const TX1_NAMES = ['ต้น', 'ฝน', 'บีม', 'แพรว', 'ภูมิ', 'ข้าวหอม', 'ใบเตย', 'ก้อง'];
function txCake(n, lit) { const fl = x => lit ? p1Move('p1-blink', `<path d="M${x} 46 q-7 -10 0 -20 q7 10 0 20 z" fill="#FFB347" stroke="#EC7F1E" stroke-width="1.2"/>`, -Math.random()) : '';
  return `<svg viewBox="0 0 240 170" class="tx-cake${lit ? ' lit' : ''}" aria-hidden="true"><ellipse cx="120" cy="160" rx="104" ry="9" fill="#2B2550" opacity=".1"/><ellipse cx="120" cy="150" rx="108" ry="14" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` +
    `<rect x="34" y="96" width="172" height="54" rx="12" ${txL('pink')}/><rect x="56" y="56" width="128" height="44" rx="12" fill="url(#l-white)" stroke="${PAL.white[3]}" stroke-width="1.6"/><path d="M34 108 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0" stroke="#fff" stroke-width="5" fill="none"/>` +
    [92, 120, 148].map(x => `<rect x="${x - 4}" y="30" width="8" height="28" rx="3" ${txL(x === 120 ? 'sky' : 'yellow')}/>` + fl(x)).join('') + `<circle cx="72" cy="128" r="5" fill="#E5505E"/><circle cx="168" cy="128" r="5" fill="#E5505E"/></svg>`; }
Object.assign(Q, {
  cakeWrite({ nums = range(11, 20), rounds = 2 } = {}) {
    const asks = shuffle(['digit', 'thai', 'word']), names = shuffle(TX1_NAMES), pool = shuffle(nums);
    const R = range(0, rounds - 1).map(i => { const ask = asks[i % 3]; return { n: pool[i % pool.length], ask, from: pick(['digit', 'thai', 'word', 'pic'].filter(f => f !== ask)), who: names[i] }; });
    const prompt = 'แบบฝึกหัดเสริม: เค้กวันเกิด เขียนอายุบนเค้กให้ถูกแบบ';
    return { prompt, say: 'เค้กวันเกิด เขียนอายุบนเค้กให้ถูกแบบนะ', __kind: 'cakeWrite', __cw: R, __sig: 'cakeWrite ' + R.map(r => r.n + r.ask).join() + Math.random().toString(36).slice(2, 7),
      mount(bd, ctx) {
        const wrap = h('div', { class: 'cw1 tx1-cake ia' }), left = h('div', { class: 'cw1-left rvl' }), right = h('div', { class: 'cw1-right' });
        const dots = h('div', { class: 'cw1-dots' }), ask = h('div', { class: 'cw1-ask' }), cue = h('div', { class: 'cw1-cue' }), pic = h('div', { class: 'tx1-pic' });
        left.append(dots, h('div', { class: 'cw1-card' }, ask, cue), pic);
        const holder = h('div', { class: 'cw1-board tx1-board' }), cv = h('canvas', { class: 'pad cw1-pad' }), ref = h('div', { class: 'cw1-ref' }), msg = h('div', { class: 'cw1-msg' }, 'เขียนบนเค้กได้เลย');
        holder.append(cv, ref);
        right.append(holder, h('div', { class: 'pad-tools' },
          h('button', { class: 'btn sm icon', 'aria-label': 'ย้อน', onclick: e => { e.stopPropagation(); pad.undo(); } }, icon('undo')),
          h('button', { class: 'btn sm', onclick: e => { e.stopPropagation(); pad.clear(); } }, icon('eraser'), 'ล้าง'),
          h('button', { class: 'btn sm primary', onclick: e => { e.stopPropagation(); tryNow(true); } }, icon('check'), 'ส่งคำตอบ')), msg);
        wrap.append(left, right); wrap.addEventListener('click', e => e.stopPropagation()); bd.append(wrap);
        let k = 0, over = false, busy = false, timer = null;
        const pad = new InkPad(cv, { width: 9, color: '#2B2550', drawBg: linesBg, onStart() { clearTimeout(timer); }, onStroke() { clearTimeout(timer); timer = setTimeout(() => tryNow(false), 700); } });
        const target = r => cw1Target(r.n, r.ask);
        function show() { const r = R[k]; dots.innerHTML = R.map((_, i) => `<i class="${i < k ? 'on' : i === k ? 'cur' : ''}"></i>`).join('');
          ask.innerHTML = `วันเกิดพี่${r.who} อายุ … ปี<br>เขียน<b>${CW1_WHAT[r.ask]}</b>บนเค้ก`; cue.innerHTML = ''; cue.className = 'cw1-cue';
          if (r.from === 'pic') cue.append(twoFrames(r.n, { w: 'clamp(110px,12vw,140px)' })); else { cue.classList.add(r.from); cue.textContent = txFmt(r.n, r.from); }
          pic.innerHTML = txCake(r.n, false); pad.clear(); ref.classList.remove('on'); msg.textContent = r.ask === 'word' ? 'เขียนตัวหนังสือให้ครบทุกตัวนะ' : 'เขียนบนเค้กได้เลย';
          say(`วันเกิดพี่${r.who} อายุ${r.from === 'pic' ? 'เท่ากับจำนวนในกรอบสิบ' : ' ' + WORD[r.n]} ปี เขียน${CW1_WHAT[r.ask]}บนเค้กนะ`); }
        function tryNow(manual) { if (over || busy) return; if (!pad.strokes.length) { if (manual) msg.textContent = 'เขียนบนเค้กก่อนนะ'; return; }
          const r = R[k], res = freeWriteCheck(pad.strokes, target(r), r.ask); if (res.ok) return win(); if (!manual) return;
          msg.textContent = r.ask === 'digit' && res.read ? `อ่านได้ว่า ${res.read} ลองเขียนใหม่นะ` : 'ยังไม่ค่อยเหมือน ลองเขียนใหม่นะ'; setTimeout(() => pad.clear(), 600);
          ctx.check(false, r.ask === 'word' ? `${r.n} เขียนเป็นตัวหนังสือว่า “${WORD[r.n]}”` : r.ask === 'thai' ? `${WORD[r.n]} เขียนเป็นตัวเลขไทยมี 2 ตัว คือ ${thai(Math.floor(r.n / 10))} กับ ${thai(r.n % 10)}` : `${WORD[r.n]} มี ${Math.floor(r.n / 10)} สิบ กับ ${r.n % 10} หน่วย เขียน ${Math.floor(r.n / 10)} ก่อนแล้วตามด้วย ${r.n % 10}`); }
        function win() { busy = true; sfx.ok && sfx.ok(); pic.innerHTML = txCake(R[k].n, true); msg.textContent = pick(['สุขสันต์วันเกิด! เทียนติดแล้ว', 'เขียนถูกต้อง! สุขสันต์วันเกิด']); k++;
          setTimeout(() => { busy = false; if (k >= R.length) { over = true; k = R.length - 1; ctx.check(true); } else show(); }, 1500); }
        left.reveal = () => { over = true; clearTimeout(timer); pad.o.disabled = true; const r = R[k]; ref.textContent = target(r); ref.classList.add('on'); pic.innerHTML = txCake(r.n, true); };
        wrap.__test = { R, pad, now: () => k, win, tryNow };
        requestAnimationFrame(() => { pad.resize(); show(); });
      } };
  } });
