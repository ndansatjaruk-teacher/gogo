/* =========================================================
   v365 (ผู้ใช้ขอ “ทำเลย” จากภาพตัวอย่าง): แบบฝึกหัดเสริม ป.1 บทที่ 10 เมืองร้อย จำนวนนับ 21–100 (ด่าน 271–280)
   โครง Q.addPlay (p1ax.js) + ภาพ ART ของเกมหลัก · สุ่มใหม่ทุกครั้ง · ขยับเบา ๆ · ชื่อบนสุดใช้คำนำหน้า rh
   271 c10Egg    ฟาร์มไข่: แตะแผงละ 10 นับทีละ 10 (ข้อหลังมีไข่เศษในตะกร้า) → มีไข่กี่ฟอง (ตัวลวง: จำนวนแผง, สลับหลัก)
   272 c10Post   บุรุษไปรษณีย์ 21–30: พัสดุ 3 ชิ้นเขียนเป็นตัวหนังสือ/เลขไทย → แตะบ้านเลขอารบิก
   273 c10Cinema โรงภาพยนตร์ 31–50: ตั๋ว 3 ใบ (เลขไทย/ตัวหนังสือ) → แตะที่นั่ง
   274 c10Bus    ป้ายรถเมล์ 51–100: ประกาศเป็นคำอ่าน → แตะรถ (ตัวลวง: สลับหลัก หลักสิบเดียวกัน)
   275 c10Blocks โรงงานบล็อก: สร้างจำนวนด้วยแท่งสิบ/ก้อนหน่วย (ใส่เกินไม่ได้) → ค่าของเลขโดด → กี่สิบกี่หน่วย
   276 c10Split  เครื่องแยกร่าง: ดึงคันโยก → แยก/รวม รูปกระจาย
   277 c10Cards  ไพ่ประลอง: 3 ตา เลือก > < = (คู่สลับหลัก หลักสิบเท่ากัน …) มีคะแนน
   278 c10Shelf  จัดชั้นหนังสือ: แตะเรียงจากน้อยไปมาก/มากไปน้อย
   279 c10Stones กบข้ามลำธาร: เพิ่ม/ลดทีละ 1 ข้ามหลักสิบ เติมก้อนที่จม
   280 c10Chart  ลิฟต์ตารางร้อย: ขึ้น/ลงทีละ 10 ในคอลัมน์เดียวกัน
   ไฟล์นี้อยู่หลัง p1gx.js ก่อน app/lessons.js
   ========================================================= */
const rhOpts = (ans, cand) => { const o = [ans]; [...cand, ans + 1, ans - 1, ans + 2, ans + 10, ans - 10, ans - 2].forEach(v => { if (o.length < 4 && v >= 1 && v <= 100 && !o.includes(v)) o.push(v); }); return o.sort((a, b) => a - b); };
const rhLab = (n, f) => f === 'thai' ? thai(n) : WORD[n];
const rhEgg = (x, y, r = 7) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="url(#g-white)" stroke="#C9B9A0" stroke-width="1.3"/>`;
const rhCarton = (x, y) => { let s = `<rect x="${x}" y="${y}" width="104" height="46" rx="8" ${txL('tan')}/>`; for (let i = 0; i < 10; i++) s += rhEgg(x + 12 + (i % 5) * 20, y + 13 + Math.floor(i / 5) * 21); return s; };
const rhRod = (x, y, k = 'sky', z = 14) => { let s = ''; for (let i = 0; i < 10; i++) s += `<rect x="${x}" y="${y + i * z}" width="${z}" height="${z}" rx="2" ${txF(k)}/>`; return s; };
const rhCube = (x, y, k = 'yellow', z = 14) => `<rect x="${x}" y="${y}" width="${z}" height="${z}" rx="2" ${txF(k)}/>`;
const rhCard = (x, y, w, hh, f = '#FFFDF8', s = '#DCD6EA') => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="14" fill="${f}" stroke="${s}" stroke-width="2"/>`;
const rhGlow = (x, y, w, hh) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="12" fill="none" stroke="#F2AE2E" stroke-width="4" stroke-dasharray="9 6" class="gx-pulse"/>`;
const rhReadHint = (n, f) => f === 'thai' ? `เลขไทย ${thai(Math.floor(n / 10))} = ${Math.floor(n / 10)} อยู่หลักสิบ · ${thai(n % 10)} = ${n % 10} อยู่หลักหน่วย` : n % 10 ? `“${WORD[n - n % 10]}” คือ ${n - n % 10} · “${n % 10 === 1 ? 'เอ็ด' : WORD[n % 10]}” คือ ${n % 10}` : `“${WORD[n]}” คือ ${n / 10} สิบ`;
const rhBus = (x, y, n, k) => `<g transform="translate(${x} ${y})"><rect x="0" y="-74" width="150" height="66" rx="12" ${txL(k)}/>${[0, 1, 2, 3].map(i => `<rect x="${12 + i * 32}" y="-64" width="24" height="22" rx="4" fill="#E8F3FF" stroke="${PAL[k][3]}" stroke-width="1.4"/>`).join('')}<rect x="92" y="-106" width="58" height="32" rx="6" fill="#2B2550"/>` + ad1T(121, -82, n, { s: 22, c: '#FFE07A' }) + txWheel(30, -6, 12) + txWheel(120, -6, 12) + '</g>';

Object.assign(AD1_GEN, { c10Egg: i => [i, 0, i % 3], c10Post: i => [i, 0, i], c10Cinema: i => [i, 0, i], c10Bus: i => [i, 0, i % 3], c10Blocks: i => [i, 0, i % 3], c10Split: i => [i, 0, i % 3], c10Cards: i => [i, 0, i % 3], c10Shelf: i => [i, 0, i % 3], c10Stones: i => [i, 0, i % 3], c10Chart: i => [i, 0, i % 3] });

Object.assign(AD1_GAMES, {
  /* 271 ฟาร์มไข่ แผงละ 10 */
  c10Egg(_i, _b, _m, r) { const lv = r.lv || 0, t = lv === 0 ? rnd(2, 5) : lv === 1 ? rnd(2, 6) : rnd(3, 9), e = lv === 0 ? 0 : lv === 1 ? rnd(1, 9) : rnd(0, 9), N = t * 10 + e, PX = i => 238 + (i % 3) * 116, PY = i => 92 + Math.floor(i / 3) * 62;
    return { ready: false, init(st) { st.on = []; st.last = -1; },
      ask: st => !st.ready ? `ไก่ออกไข่แล้ว! แตะแผงไข่ทีละแผง นับทีละ 10 (นับแล้ว ${st.on.length * 10} ฟอง)` : e ? 'รวมไข่ในแผงกับไข่ในตะกร้า มีไข่ทั้งหมดกี่ฟอง' : 'มีไข่ทั้งหมดกี่ฟอง',
      hint: st => !st.ready ? 'แผงละ 10 ฟอง แตะแผงที่ยังไม่มีป้ายตัวเลข' : e ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${t} แผง = ${t * 10} ฟอง → นับต่อไข่ในตะกร้า ${range(1, e).map(k => t * 10 + k).join(', ')}` : `${t} แผง = ${t * 10} ฟอง แล้วนับต่อไข่ในตะกร้าอีก`) : `นับทีละ 10: ${range(1, t).map(k => k * 10).join(', ')}`,
      draw(st) { let s = p1Sky({ ground: 260 }) + `<path d="M20 260 v-96 l66 -46 l66 46 v96 z" ${txL('coral')}/><rect x="64" y="204" width="44" height="56" rx="4" ${txF('tan')}/>` + ad1T(86, 180, 'เล้าไก่', { s: 13, c: '#fff', th: 1 });
        s += p1Move('p1-bob', p1Art('chick', 180, 266, 60), -.3);
        if (e) s += `<path d="M112 300 h96 l-10 32 h-76 z" ${txL('tan')}/>`; for (let k = 0; k < e; k++) s += rhEgg(126 + (k % 5) * 17, 300 - Math.floor(k / 5) * 14, 7);
        if (e && (st.ready || st.help)) s += txTag(160, 280, e, '#E0962B');
        s += `<rect x="224" y="58" width="362" height="${PY(t - 1) + 62 - 50}" rx="12" ${txL('sky')}/>` + ad1T(405, 78, 'รถส่งไข่', { s: 14, c: '#fff', th: 1 }) + txWheel(272, PY(t - 1) + 74, 14) + txWheel(540, PY(t - 1) + 74, 14);
        for (let i = 0; i < t; i++) { const x = PX(i), y = PY(i), k = st.on.indexOf(i);
          s += `<g data-t="c${i}" class="ad1-tap">${rhCarton(x, y)}${k < 0 && st.help && st.wrong >= 2 && !st.ready ? rhGlow(x - 4, y - 4, 112, 54) : ''}</g>`;
          if (k >= 0) s += i === st.last ? `<g class="tx-pop">${txBadge(x + 52, y + 24, String((k + 1) * 10), '#8E7CF0')}</g>` : txBadge(x + 52, y + 24, String((k + 1) * 10), '#8E7CF0'); }
        s += rhCard(14, 16, 196, 54) + ad1T(112, 40, 'แผงละ 10 ฟอง', { s: 15, c: '#7E6ED6', th: 1 }) + ad1T(112, 62, '10, 20, 30, …', { s: 14, c: '#5E5883' });
        if (st.done) s += `<g class="tx-pop">${ad1Bubble(112, 120, 150, `${N} ฟอง`)}</g>`;
        st.last = -1; return s; },
      tap(t0, st) { if (st.ready) return; const i = +t0.slice(1); if (st.on.includes(i)) return 'แผงนี้นับแล้ว'; st.on.push(i); st.last = i; sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === t) { st.ready = true; st.note = `${t} แผง = ${t * 10} ฟอง`; } },
      solve(st) { st.on = range(0, t - 1); }, key: st => 'c' + range(0, t - 1).find(i => !st.on.includes(i)),
      steps: [{ ans: N, opts: rhOpts(N, [t + e, e ? e * 10 + t : t, N + 10]) }], dots: () => [], doneMsg: () => e ? `ถูกต้อง! ${t * 10} กับอีก ${e} เป็น ${N} ฟอง` : `ถูกต้อง! ${t} แผง แผงละ 10 = ${N} ฟอง` }; },

  /* 272 บุรุษไปรษณีย์ 21–30 */
  c10Post(_i, _b, _m, r) { const s0 = rnd(21, 25), H = range(s0, s0 + 5), T = shuffle(H).slice(0, 3), F = shuffle(['word', 'thai', (r.lv || 0) % 2 ? 'thai' : 'word']), HX = i => 54 + i * 98;
    return { ready: false, init(st) { st.k = 0; st.got = []; st.bx = 300; st.mv = 0; },
      ask: st => st.k < 3 ? `พัสดุชิ้นที่ ${st.k + 1} เขียนว่า “${rhLab(T[st.k], F[st.k])}” ส่งไปบ้านเลขที่เท่าไร แตะบ้านหลังนั้น` : 'ส่งพัสดุครบแล้ว!',
      hint: st => { const k = Math.min(st.k, 2); return st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${rhReadHint(T[k], F[k])} → บ้านเลขที่ ${T[k]}` : F[k] === 'thai' ? 'อ่านเลขไทยทีละตัว ตัวหน้าคือหลักสิบ ตัวหลังคือหลักหน่วย' : 'อ่านคำทีละพยางค์ “ยี่สิบ” คือ 20 แล้วดูคำท้าย'; },
      draw(st) { let s = p1Sky({ ground: 236 }) + `<rect y="268" width="600" height="72" fill="#D9D3E6"/><path d="M0 302 H600" stroke="#fff" stroke-width="4" stroke-dasharray="26 18"/>`;
        H.forEach((n, i) => { const x = HX(i), got = st.got.includes(n), hot = st.help && st.wrong >= 2 && st.k < 3 && n === T[st.k];
          s += `<g data-t="h${i}" class="ad1-tap"><rect x="${x - 46}" y="140" width="92" height="128" fill="transparent"/>${p1Art('house', x, 236, 92)}<rect x="${x - 21}" y="240" width="42" height="24" rx="6" fill="${got ? '#DDF5EA' : hot ? '#FFF1C9' : '#fff'}" stroke="${got ? '#2FBF8C' : hot ? '#F2AE2E' : '#9C97B6'}" stroke-width="2"/>` + ad1T(x, 258, n, { s: 16 }) + '</g>';
          if (got) s += `<g class="tx-pop"><rect x="${x + 14}" y="214" width="22" height="18" rx="3" ${txL('tan')}/>${gxOK(x + 34, 208, 9)}</g>`; });
        const bike = `<g transform="translate(${st.bx} 322)">${txWheel(-30, 10, 14)}${txWheel(34, 10, 14)}<path d="M-30 10 L0 -14 L34 10 M0 -14 L-6 -30" stroke="#E04D5E" stroke-width="4" fill="none"/><rect x="18" y="-34" width="44" height="30" rx="4" ${txL('tan')}/></g>${p1Art('rabbit', st.bx - 6, 306, 52)}`;
        s += st.mv ? `<g class="sx-in" style="--fx:${st.mv}px;--fy:0px">${bike}</g>` : p1Move('p1-bob', bike, -.4);
        if (st.k < 3) s += `<g${st.pc === 0 || st.nw ? ' class="tx-pop"' : ''}>${rhCard(220, 26, 160, 82, '#FFF6E6', '#D8BC92')}${ad1T(300, 50, `พัสดุชิ้นที่ ${st.k + 1} / 3`, { s: 13, c: '#A87140', th: 1 })}${ad1T(300, 90, rhLab(T[st.k], F[st.k]), { s: F[st.k] === 'thai' ? 32 : 24, th: F[st.k] !== 'thai' })}</g>`;
        else s += ad1Bubble(300, 64, 200, 'ส่งครบแล้ว!');
        st.mv = 0; st.nw = false; return s; },
      tap(t0, st) { if (st.k >= 3) return; const i = +t0.slice(1); if (H[i] !== T[st.k]) return { bad: `บ้านหลังนั้นเลขที่ ${H[i]} อ่านว่า “${WORD[H[i]]}” — พัสดุเขียนว่า “${rhLab(T[st.k], F[st.k])}”` };
        st.got.push(H[i]); st.mv = st.bx - HX(i); st.bx = HX(i); st.k++; st.nw = true; sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.win = true; },
      solve(st) { st.k = 3; st.got = T.slice(); }, key: st => 'h' + H.indexOf(T[st.k]), steps: [], dots: () => [], doneMs: 1800,
      revealMsg: () => T.map((n, k) => `“${rhLab(n, F[k])}” = ${n}`).join(' · '), doneMsg: () => `ส่งครบ! ${T.map((n, k) => `${rhLab(n, F[k])} = ${n}`).join(' · ')}` }; },

  /* 273 โรงภาพยนตร์ 31–50 */
  c10Cinema(_i, _b, _m, r) { const A = shuffle(range(31, 50)), T = A.slice(0, 3), OC = A.slice(3, 7), AN = shuffle(['panda', 'rabbit', 'chick', 'pig', 'frog', 'cat', 'dog']), F = shuffle(['thai', 'word', (r.lv || 0) % 2 ? 'word' : 'thai']);
    const SX = n => 62 + ((n - 31) % 10) * 52, SY = n => 100 + Math.floor((n - 31) / 10) * 58;
    return { ready: false, init(st) { st.k = 0; st.last = -1; },
      ask: st => st.k < 3 ? `ตั๋วของ${['แพนด้า', 'กระต่าย', 'ลูกไก่', 'หมู', 'กบ', 'แมว', 'หมา'][['panda', 'rabbit', 'chick', 'pig', 'frog', 'cat', 'dog'].indexOf(AN[st.k])]}เขียนว่า “${rhLab(T[st.k], F[st.k])}” แตะที่นั่งเลขนั้น` : 'ทุกคนนั่งแล้ว หนังเริ่มฉาย!',
      hint: st => { const k = Math.min(st.k, 2); return st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${rhReadHint(T[k], F[k])} → แถว${T[k] <= 40 ? 'หน้า (31–40)' : 'หลัง (41–50)'} ที่นั่ง ${T[k]}` : `แถวหน้าคือ 31–40 แถวหลังคือ 41–50`; },
      draw(st) { const dark = st.k >= 3; let s = `<rect width="600" height="340" fill="#2E2A4A"/><path d="M60 18 h480 l-20 44 h-440 z" fill="${dark ? '#FFF6D8' : '#E8F3FF'}" opacity=".95"/>` + (dark ? ad1T(300, 48, '★ เริ่มฉายแล้ว ★', { s: 17, c: '#E0962B', th: 1 }) : ad1T(300, 48, 'จอภาพยนตร์', { s: 16, c: '#7E6ED6', th: 1 }));
        for (let n = 31; n <= 50; n++) { const x = SX(n), y = SY(n), ti = T.indexOf(n), who = OC.includes(n) ? AN[3 + OC.indexOf(n)] : ti >= 0 && ti < st.k ? AN[ti] : null, hot = st.help && st.wrong >= 2 && st.k < 3 && n === T[st.k];
          s += `<g data-t="s${n}" class="ad1-tap"><rect x="${x - 19}" y="${y - 22}" width="38" height="34" rx="9" fill="${hot ? '#F2AE2E' : '#C94C5E'}" stroke="#8E2A3C" stroke-width="2"/><rect x="${x - 21}" y="${y + 6}" width="42" height="12" rx="5" fill="#A93B4E"/>` + (who ? (ti >= 0 && ti === st.last ? `<g class="tx-pop">${p1Art(who, x, y + 4, 34)}</g>` : p1Art(who, x, y + 4, 34)) : ad1T(x, y + 2, n, { s: 13, c: '#fff' })) + '</g>'; }
        s += `<rect x="16" y="226" width="568" height="100" rx="14" fill="#3B365C"/>`;
        if (st.k < 3) { s += `<g class="${st.nw || st.pc === 0 ? 'sx-in' : ''}" style="--fx:-120px;--fy:0px">${p1Move('p1-bob', p1Art(AN[st.k], 86, 318, 82))}</g>` + `<g class="tx-pop">${rhCard(150, 240, 200, 72, '#FFF1C9', '#F2AE2E')}${ad1T(250, 264, 'ตั๋วชมภาพยนตร์', { s: 13, c: '#A87140', th: 1 })}${ad1T(250, 300, rhLab(T[st.k], F[st.k]), { s: F[st.k] === 'thai' ? 30 : 22, th: F[st.k] !== 'thai' })}</g>`;
          for (let k = st.k + 1; k < 3; k++) s += p1Art(AN[k], 380 + (k - st.k) * 40, 318, 46); }
        else s += ad1T(300, 284, 'ทุกคนได้นั่งตรงตั๋วแล้ว', { s: 18, c: '#FFE07A', th: 1 });
        s += ad1T(540, 262, 'แถวหน้า 31–40', { s: 12, c: '#C9C3DD', th: 1 }) + ad1T(540, 284, 'แถวหลัง 41–50', { s: 12, c: '#C9C3DD', th: 1 });
        st.last = -1; st.nw = false; return s; },
      tap(t0, st) { if (st.k >= 3) return; const n = +t0.slice(1); if (OC.includes(n) || (T.indexOf(n) >= 0 && T.indexOf(n) < st.k)) return 'ที่นั่งนี้มีคนนั่งแล้ว';
        if (n !== T[st.k]) return { bad: `ที่นั่งนั้นคือ ${n} อ่านว่า “${WORD[n]}” — ตั๋วเขียนว่า “${rhLab(T[st.k], F[st.k])}”` };
        st.last = st.k; st.k++; st.nw = true; sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.win = true; },
      solve(st) { st.k = 3; }, key: st => 's' + T[st.k], steps: [], dots: () => [], doneMs: 1900,
      revealMsg: () => T.map((n, k) => `“${rhLab(n, F[k])}” = ${n}`).join(' · '), doneMsg: () => `เก่งมาก! ${T.map((n, k) => `${rhLab(n, F[k])} = ${n}`).join(' · ')}` }; },

  /* 274 ป้ายรถเมล์ 51–100 */
  c10Bus(_i, _b, _m, r) { const lv = r.lv || 0, PX = ['คุณยาย', 'น้องหมู'], PE = ['rabbit', 'pig'];
    const call = () => { let n; do { n = rnd(51, 99); } while (n % 10 === Math.floor(n / 10) || (lv === 0 && n % 10 === 0)); const t = Math.floor(n / 10), o = n % 10;
      const cand = [o * 10 + t, t * 10 + pick(range(0, 9).filter(x => x !== o)), n + 10, n - 10].filter(v => v >= 51 && v <= 99 && v !== n); return { n, B: shuffle([n, ...[...new Set(cand)].slice(0, 2)]) }; };
    const C = [call(), call()], K = ['yellow', 'mint', 'sky'];
    return { ready: false, init(st) { st.k = 0; st.go = -1; },
      ask: st => st.k < 2 ? `ประกาศ: “รถเมล์สาย ${WORD[C[st.k].n]} มาแล้ว!” ${PX[st.k]}ต้องขึ้นคันไหน แตะรถคันนั้น` : 'ทุกคนได้ขึ้นรถแล้ว!',
      hint: st => { const n = C[Math.min(st.k, 1)].n; return st.wrong >= 2 ? `วิธีคิดทีละขั้น: “${WORD[n - n % 10]}” = ${n - n % 10} → หลักสิบคือ ${Math.floor(n / 10)}${n % 10 ? ` · “${n % 10 === 1 ? 'เอ็ด' : WORD[n % 10]}” = ${n % 10} → หลักหน่วย` : ''}` : 'คำแรก “…สิบ” บอกหลักสิบ คำท้ายบอกหลักหน่วย ระวังรถเลขสลับกัน'; },
      draw(st) { let s = p1Sky({ ground: 250 }) + `<rect y="256" width="600" height="84" fill="#D9D3E6"/>` + `<rect x="14" y="40" width="10" height="120" fill="#9C97B6"/><rect x="0" y="22" width="150" height="40" rx="10" ${txF('lilac')}/>` + ad1T(75, 48, 'ป้ายรถเมล์', { s: 15, c: '#fff', th: 1 });
        const k = Math.min(st.k, 1);
        if (st.go >= 0) { const c = C[st.go]; c.B.forEach((n, i) => { if (n === c.n) s += `<g class="rh-drive">${rhBus(14 + i * 200, 286, n, K[i])}</g>`; }); }
        if (st.k < 2) { const c = C[k], nw = st.go >= 0; c.B.forEach((n, i) => { const b = `<g data-t="b${i}" class="ad1-tap"><rect x="${14 + i * 200}" y="176" width="150" height="122" fill="transparent"/>${rhBus(14 + i * 200, 286, n, K[i])}</g>`; s += nw ? `<g class="tx-pop" style="animation-delay:.5s">${b}</g>` : b;
            if (st.help && st.wrong >= 2 && n === c.n) s += rhGlow(10 + i * 200, 174, 158, 126); });
          s += `<g class="tx-pop">${rhCard(180, 24, 300, 64, '#FFFDF8', '#8E7CF0')}${ad1T(330, 48, 'ประกาศ', { s: 13, c: '#8E7CF0', th: 1 })}${ad1T(330, 78, `สาย ${WORD[c.n]}`, { s: 22, th: 1 })}</g>` + p1Move('p1-bob', p1Art(PE[k], 548, 122, 60)) + ad1T(548, 144, PX[k], { s: 13, c: '#5E5883', th: 1 }); }
        else s += ad1Bubble(330, 56, 220, 'ขึ้นรถครบแล้ว!');
        st.go = -1; return s; },
      tap(t0, st) { if (st.k >= 2) return; const i = +t0.slice(1), c = C[st.k], n = c.B[i]; if (n !== c.n) return { bad: `คันนั้นคือสาย ${n} อ่านว่า “${WORD[n]}” — ประกาศว่า “${WORD[c.n]}”` };
        st.go = st.k; st.k++; sfx.pop && sfx.pop(st.k + 4); if (st.k === 2) st.win = true; },
      solve(st) { st.k = 2; }, key: st => 'b' + C[st.k].B.indexOf(C[st.k].n), steps: [], dots: () => [], doneMs: 1900,
      revealMsg: () => C.map(c => `“${WORD[c.n]}” = ${c.n}`).join(' · '), doneMsg: () => `ถูกต้อง! ${C.map(c => `${WORD[c.n]} = ${c.n}`).join(' · ')}` }; },

  /* 275 โรงงานบล็อก หลักสิบ หลักหน่วย */
  c10Blocks(_i, _b, _m, r) { let t, o; do { t = rnd(2, 9); o = rnd(1, 9); } while (t === o); const n = t * 10 + o, askT = (r.lv || 0) !== 1, d = askT ? t : o, val = askT ? t * 10 : o;
    return { ready: false, init(st) { st.t = 0; st.o = 0; st.add = ''; },
      ask: st => !st.ready ? `ใบสั่งสร้าง ${n}: แตะถาดเพื่อเพิ่มแท่งสิบ (10) และก้อนหน่วย (1) ให้ได้ ${n} (ตอนนี้ ${st.t * 10 + st.o})` : st.step === 0 ? `สร้าง ${n} เสร็จแล้ว! เลข ${d} ใน ${n} มีค่าเท่าไร` : `${n} มีกี่สิบ กี่หน่วย`,
      hint: st => !st.ready ? `${n}: หลักสิบคือ ${t} → แท่งสิบ ${t} แท่ง · หลักหน่วยคือ ${o} → ก้อนหน่วย ${o} ก้อน` : st.step === 0 ? (askT ? `${d} อยู่หลักสิบ = ${d} สิบ = ${val}` : `${d} อยู่หลักหน่วย = ${d} หน่วย = ${val}`) : `แท่งสิบ ${t} แท่ง ก้อนหน่วย ${o} ก้อน`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/>` + rhCard(16, 16, 150, 76) + ad1T(91, 40, 'ใบสั่งสร้าง', { s: 13, c: '#7E6ED6', th: 1 }) + ad1T(91, 80, n, { s: 36 });
        s += `<rect x="186" y="16" width="398" height="238" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/><path d="M420 24 V246" stroke="#DCD6EA" stroke-width="2" stroke-dasharray="6 5"/>` + ad1T(303, 42, 'หลักสิบ', { s: 16, c: '#3F8BDB', th: 1 }) + ad1T(502, 42, 'หลักหน่วย', { s: 16, c: '#E0962B', th: 1 });
        for (let i = 0; i < st.t; i++) { const a = rhRod(200 + i * 23, 60); s += i === st.t - 1 && st.add === 'r' ? `<g class="sx-in" style="--fx:${80 - 200 - i * 23}px;--fy:220px">${a}</g>` : a; }
        for (let i = 0; i < st.o; i++) { const a = rhCube(466 + (i % 3) * 26, 70 + Math.floor(i / 3) * 26, 'yellow', 18); s += i === st.o - 1 && st.add === 'u' ? `<g class="sx-in" style="--fx:${420 - 466 - (i % 3) * 26}px;--fy:${220 - Math.floor(i / 3) * 26}px">${a}</g>` : a; }
        const full = st.t === t && st.o === o;
        s += ad1T(303, 240, `${st.t} สิบ = ${st.t * 10}`, { s: 18, c: '#3F8BDB', th: 1 }) + ad1T(502, 240, `${st.o} หน่วย = ${st.o}`, { s: 18, c: '#E0962B', th: 1 });
        if (full) s += `<g class="tx-pop">${ad1Bubble(91, 132, 140, `${n} ✓`)}</g>`;
        s += p1Move('p1-bob', p1Art('chick', 91, 250, 64), -.3);
        s += `<rect x="16" y="264" width="568" height="66" rx="14" ${txL('grey')}/>`;
        if (!st.ready) { s += `<g data-t="r" class="ad1-tap"><rect x="24" y="268" width="270" height="58" rx="12" fill="${st.help && st.t < t ? '#FFF1C9' : 'transparent'}"/>${[0, 1, 2].map(i => `<g transform="translate(${40 + i * 22} 272) scale(.36)">${rhRod(0, 0)}</g>`).join('')}${ad1T(196, 304, '+ แท่งสิบ', { s: 17, c: '#3F8BDB', th: 1 })}</g>`;
          s += `<g data-t="u" class="ad1-tap"><rect x="306" y="268" width="270" height="58" rx="12" fill="${st.help && st.t >= t && st.o < o ? '#FFF1C9' : 'transparent'}"/>${[0, 1, 2].map(i => rhCube(330 + i * 24, 288, 'yellow', 18)).join('')}${ad1T(478, 304, '+ ก้อนหน่วย', { s: 17, c: '#E0962B', th: 1 })}</g>`; }
        else s += ad1T(300, 304, `สร้าง ${n} สำเร็จ!`, { s: 18, c: '#5E5883', th: 1 });
        st.add = ''; return s; },
      tap(t0, st) { if (st.ready) return; if (t0 === 'r') { if (st.t >= t) return { bad: `หลักสิบของ ${n} คือ ${t} ใส่แท่งสิบครบ ${t} แท่งแล้ว` }; st.t++; st.add = 'r'; }
        else { if (st.o >= o) return { bad: `หลักหน่วยของ ${n} คือ ${o} ใส่ก้อนหน่วยครบ ${o} ก้อนแล้ว` }; st.o++; st.add = 'u'; }
        sfx.pop && sfx.pop(Math.min(9, st.t + st.o)); if (st.t === t && st.o === o) st.ready = true; },
      solve(st) { st.t = t; st.o = o; }, key: st => st.t < t ? 'r' : 'u',
      steps: [{ ans: val, opts: rhOpts(val, askT ? [d, n, o] : [o * 10, n, t]) }, { ans: `${t} สิบ ${o} หน่วย`, opts: shuffle([`${t} สิบ ${o} หน่วย`, `${o} สิบ ${t} หน่วย`, `${n} สิบ`, `${t} สิบ`]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${n} มี ${t} สิบ ${o} หน่วย · ${d} มีค่า ${val}` }; },

  /* 276 เครื่องแยกร่าง รูปกระจาย */
  c10Split(_i, _b, _m, r) { const lv = r.lv || 0; let t, o; do { t = rnd(2, 9); o = rnd(1, 9); } while (t === o); const n = t * 10 + o, mode = ['ones', 'join', 'tens'][lv];
    const ans = mode === 'ones' ? o : mode === 'tens' ? t * 10 : n, eq = mode === 'ones' ? `${n} = ${t * 10} + ?` : mode === 'tens' ? `${n} = ? + ${o}` : `${t * 10} + ${o} = ?`;
    return { ready: false, init(st) { st.run = false; },
      ask: st => !st.ready ? (mode === 'join' ? `ใส่ ${t * 10} กับ ${o} เข้าเครื่องรวมร่าง แตะคันโยกให้เครื่องทำงาน` : `ใส่ ${n} เข้าเครื่องแยกร่าง แตะคันโยกให้เครื่องทำงาน`) : `เครื่องทำงานแล้ว! ${eq}`,
      hint: st => !st.ready ? 'แตะคันโยกสีแดงข้างเครื่อง' : mode === 'join' ? `${t * 10} คือ ${t} สิบ · ${o} คือ ${o} หน่วย → ${t} สิบ ${o} หน่วย` : `${n} มี ${t} สิบ ${o} หน่วย = ${t * 10} + ${o}`,
      draw(st) { const out = st.run || st.done; let s = `<rect width="600" height="340" fill="#F2FAF0"/>`;
        s += `<path d="M228 72 h144 l-30 44 h-84 z" ${txL('lilac')}/><rect x="200" y="114" width="200" height="110" rx="18" ${txL('lilac')}/>` + ad1T(300, 150, mode === 'join' ? 'เครื่องรวมร่าง' : 'เครื่องแยกร่าง', { s: 17, c: '#fff', th: 1 });
        s += `<g class="${st.run ? 'gx-roll' : ''}"><circle cx="252" cy="190" r="16" ${txF('yellow')}/><path d="M244 190 h16 M252 182 v16" stroke="${PAL.yellow[3]}" stroke-width="2"/></g><g class="${st.run ? 'gx-roll' : ''}"><circle cx="348" cy="190" r="16" ${txF('yellow')}/><path d="M340 190 h16 M348 182 v16" stroke="${PAL.yellow[3]}" stroke-width="2"/></g>`;
        s += `<g data-t="go" class="${st.run ? '' : 'ad1-tap'}"><path d="M402 170 h20" stroke="#9C97B6" stroke-width="6"/><path d="M422 170 L${st.run ? 452 : 444} ${st.run ? 196 : 128}" stroke="#6F6A8A" stroke-width="7" stroke-linecap="round"/><circle cx="${st.run ? 452 : 444}" cy="${st.run ? 196 : 128}" r="14" fill="#E5505E" stroke="#B83442" stroke-width="2"${st.run ? '' : ' class="gx-pulse"'}/></g>`;
        const ball = (x, y, v, k, cls = '') => `<g class="${cls}"><circle cx="${x}" cy="${y}" r="30" ${txF(k)}/>${ad1T(x, y + 9, v, { s: v === '?' ? 28 : 24, c: '#fff' })}</g>`, q = (x, y) => `<circle cx="${x}" cy="${y}" r="30" fill="#FFFDF8" stroke="#F2AE2E" stroke-width="3" stroke-dasharray="7 5"/>` + ad1T(x, y + 10, '?', { s: 28, c: '#F2AE2E' });
        if (mode === 'join') { s += out ? '' : p1Move('p1-float', ball(260, 40, t * 10, 'sky') + ball(340, 40, o, 'orange'), -.2); s += `<path d="M300 224 v34" stroke="#9C97B6" stroke-width="10" stroke-linecap="round"/>`; if (out) s += st.done ? ball(300, 292, n, 'coral', 'tx-pop') : `<g class="sx-in" style="--fx:0px;--fy:-90px">${q(300, 292)}</g>`; }
        else { s += out ? '' : p1Move('p1-float', ball(300, 40, n, 'coral'), -.2); s += `<path d="M260 224 l-60 44 M340 224 l60 44" stroke="#9C97B6" stroke-width="10" stroke-linecap="round"/>`;
          if (out) { const L = mode === 'tens' ? (st.done ? ball(180, 292, t * 10, 'sky', 'tx-pop') : q(180, 292)) : ball(180, 292, t * 10, 'sky'), R = mode === 'ones' ? (st.done ? ball(420, 292, o, 'orange', 'tx-pop') : q(420, 292)) : ball(420, 292, o, 'orange');
            s += `<g class="sx-in" style="--fx:120px;--fy:-90px">${L}</g><g class="sx-in" style="--fx:-120px;--fy:-90px">${R}</g>` + ad1T(180, 333, 'หลักสิบ', { s: 12, c: '#3F8BDB', th: 1 }) + ad1T(420, 333, 'หลักหน่วย', { s: 12, c: '#E0962B', th: 1 }); } }
        if (out) s += rhCard(440, 26, 150, 60) + ad1T(515, 64, st.done ? eq.replace('?', ans) : eq, { s: 19 });
        if (st.help && out) s += rhCard(10, 26, 170, 60) + ad1T(95, 50, `${n} มี`, { s: 13, c: '#9C97B6', th: 1 }) + ad1T(95, 74, `${t} สิบ ${o} หน่วย`, { s: 16, c: '#1E9C70', th: 1 });
        return s; },
      tap(t0, st) { if (t0 !== 'go' || st.run) return; st.run = true; st.ready = true; sfx.pop && sfx.pop(5); },
      solve(st) { st.run = true; }, key: () => 'go',
      steps: [{ ans, opts: rhOpts(ans, mode === 'ones' ? [t, o * 10, n] : mode === 'tens' ? [t, n, o * 10] : [t + o, o * 10 + t, n + 10]) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${eq.replace('?', ans)}` }; },

  /* 277 ไพ่ประลอง */
  c10Cards(_i, _b, _m, r) { const lv = r.lv || 0, pair = ty => { let a, b, t, o; for (let k = 0; k < 50; k++) { t = rnd(2, 9); o = rnd(2, 9); if (t === o) continue;
        if (ty === 'swap') { a = t * 10 + o; b = o * 10 + t; } else if (ty === 'tens') { a = t * 10 + o; b = t * 10 + pick(range(1, 9).filter(x => x !== o)); } else if (ty === 'ones') { a = t * 10 + o; b = pick(range(2, 9).filter(x => x !== t)) * 10 + o; }
        else if (ty === 'near') { a = t * 10 + 9; b = (t + 1) * 10 + rnd(0, 2); if (b > 99) continue; } else { a = b = t * 10 + o; } break; } return pick([0, 1]) ? [a, b] : [b, a]; };
    const TY = shuffle(lv === 2 ? ['swap', 'tens', 'eq'] : lv === 1 ? ['near', 'tens', 'ones'] : ['swap', 'ones', 'tens']), P = TY.map(pair), sg = ([a, b]) => a > b ? '>' : a < b ? '<' : '=';
    return { ready: true, init(st) { st.flip = true; }, onStep(st) { st.flip = true; },
      ask: st => st.step < 3 ? `ไพ่ประลอง ตาที่ ${st.step + 1} / 3: แมวได้ ${P[st.step][0]} หมาได้ ${P[st.step][1]} เลือกเครื่องหมาย` : 'จบเกมประลอง!',
      hint: st => { const [a, b] = P[Math.min(st.step, 2)]; return st.wrong >= 2 ? `วิธีคิดทีละขั้น: หลักสิบ ${Math.floor(a / 10)} กับ ${Math.floor(b / 10)}${Math.floor(a / 10) === Math.floor(b / 10) ? ` เท่ากัน → ดูหลักหน่วย ${a % 10} กับ ${b % 10}` : ' → ตัวที่หลักสิบมากกว่าเป็นจำนวนที่มากกว่า'} · ปากจระเข้ (>, <) อ้าหาตัวที่มากกว่า` : 'ดูหลักสิบก่อน ถ้าหลักสิบเท่ากันจึงดูหลักหน่วย'; },
      draw(st) { const k = Math.min(st.step, 2), [a, b] = P[k]; let sa = 0, sb = 0; P.slice(0, st.step).forEach(([x, y]) => { if (x >= y) sa++; if (y >= x) sb++; });
        let s = `<rect width="600" height="340" fill="#2F7A5B"/><rect x="12" y="12" width="576" height="316" rx="24" fill="none" stroke="#5FB08A" stroke-width="3"/>` + p1Move('p1-bob', p1Art('cat', 110, 66, 62)) + p1Move('p1-bob', p1Art('dog', 490, 66, 62), -1);
        const cd = (x, v, kk) => `<rect x="${x}" y="72" width="140" height="186" rx="16" fill="#fff" stroke="${PAL[kk][3]}" stroke-width="3"/>` + ad1T(x + 70, 184, v, { s: 64 }) + ad1T(x + 22, 100, v, { s: 16, c: PAL[kk][3] });
        s += st.flip ? `<g class="tx-pop">${cd(40, a, 'coral')}</g><g class="tx-pop">${cd(420, b, 'sky')}</g>` : cd(40, a, 'coral') + cd(420, b, 'sky');
        const done = st.step >= 3 || st.done, sym = done ? sg(P[k]) : '?';
        s += `<circle cx="300" cy="166" r="44" fill="#FFFDF8" stroke="${done ? '#2FBF8C' : '#F2AE2E'}" stroke-width="4"${done ? '' : ' stroke-dasharray="8 6"'}/>` + ad1T(300, 182, sym, { s: 40, c: done ? '#1E9C70' : '#F2AE2E' });
        if (st.help) { const bl = (x, v, kk) => { let q = ''; for (let i = 0; i < Math.floor(v / 10); i++) q += `<g transform="translate(${x + i * 11} 266) scale(.28)">${rhRod(0, 0, kk)}</g>`; for (let i = 0; i < v % 10; i++) q += `<rect x="${x + Math.floor(v / 10) * 11 + 4 + (i % 3) * 7}" y="${268 + Math.floor(i / 3) * 7}" width="6" height="6" fill="${PAL[kk][1]}"/>`; return q; }; s += bl(46, a, 'coral') + bl(426, b, 'sky'); }
        s += txBadge(110, 316, `แมว ${sa}`, '#E5505E') + txBadge(490, 316, `หมา ${sb}`, '#3F8BDB') + ad1T(300, 42, `ตาที่ ${k + 1} / 3`, { s: 15, c: '#DDF5EA', th: 1 });
        st.flip = false; return s; },
      steps: P.map(p => ({ ans: sg(p), opts: ['>', '<', '='] })), dots: () => [], doneMsg: () => `เก่งมาก! ${P.map(p => `${p[0]} ${sg(p)} ${p[1]}`).join(' · ')}` }; },

  /* 278 จัดชั้นหนังสือ */
  c10Shelf(_i, _b, _m, r) { const lv = r.lv || 0, K = lv === 0 ? 4 : 5, desc = lv === 1 || (lv === 2 && pick([0, 1]) === 1); let V;
    do { let t, o; do { t = rnd(2, 9); o = rnd(2, 9); } while (t === o); const a = t * 10 + o, b = o * 10 + t, c = t * 10 + pick(range(0, 9).filter(x => x !== o)); V = [a, b, c]; while (V.length < K) V.push(rnd(21, 99)); } while (new Set(V).size < K);
    V = shuffle(V); const ORD = V.map((v, i) => i).sort((p, q) => desc ? V[q] - V[p] : V[p] - V[q]), CL = ['coral', 'mint', 'sky', 'yellow', 'lilac'];
    const SX = j => 300 - (K - 1) * 39 + j * 78 - 28, PXo = i => 300 - (K - 1) * 31 + i * 62 - 25;
    const bk = (x, y, v, k, w, hh, fs) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="5" ${txL(k)}/><rect x="${x + 6}" y="${y + hh / 2 - 14}" width="${w - 12}" height="28" rx="4" fill="#fff"/>` + ad1T(x + w / 2, y + hh / 2 + 7, v, { s: fs });
    return { ready: false, init(st) { st.k = 0; st.last = -1; st.bad = -1; },
      ask: st => st.k < K ? `เรียงหนังสือจากเลข${desc ? 'มากไปน้อย' : 'น้อยไปมาก'} แตะหนังสือเล่มที่${desc ? 'มาก' : 'น้อย'}ที่สุดที่เหลืออยู่ (${st.k} / ${K})` : 'จัดชั้นหนังสือเรียบร้อย!',
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูหลักสิบของทุกเล่ม เล่มที่หลักสิบ${desc ? 'มาก' : 'น้อย'}ที่สุดมาก่อน ถ้าหลักสิบเท่ากันจึงดูหลักหน่วย (เล่มที่ควรแตะมีแสงกะพริบ)` : 'ดูหลักสิบก่อน ถ้าหลักสิบเท่ากันจึงดูหลักหน่วย',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect y="290" width="600" height="50" fill="#EFE2CC"/>` + `<rect x="${SX(0) - 28}" y="20" width="${K * 78 + 34}" height="140" rx="10" ${txL('tan')}/><rect x="${SX(0) - 18}" y="30" width="${K * 78 + 14}" height="114" rx="6" fill="#FFF6E6"/><rect x="${SX(0) - 24}" y="144" width="${K * 78 + 26}" height="12" rx="4" ${txF('tan')}/>`;
        for (let j = 0; j < K; j++) { if (j < st.k) { const i = ORD[j], b = bk(SX(j), 40, V[i], CL[i], 56, 104, 18); s += i === st.last ? `<g class="sx-in" style="--fx:${PXo(i) - SX(j)}px;--fy:172px">${b}</g>` : b; } else s += `<rect x="${SX(j)}" y="40" width="56" height="104" rx="5" fill="none" stroke="#C9B9A0" stroke-width="2" stroke-dasharray="6 5"/>` + ad1T(SX(j) + 28, 100, `${j + 1}`, { s: 18, c: '#C9B9A0' }); }
        s += `<path d="M${SX(0)} 176 H${SX(K - 1) + 56}" stroke="#8E7CF0" stroke-width="3"/>` + (desc ? `<path d="M${SX(0) + 10} 168 l-12 8 l12 8" fill="none" stroke="#8E7CF0" stroke-width="3"/>` : `<path d="M${SX(K - 1) + 46} 168 l12 8 l-12 8" fill="none" stroke="#8E7CF0" stroke-width="3"/>`) + ad1T(300, 198, desc ? 'มาก ← น้อย' : 'น้อย → มาก', { s: 15, c: '#8E7CF0', th: 1 });
        s += `<rect x="${PXo(0) - 16}" y="268" width="${K * 62 + 20}" height="18" rx="6" ${txF('tan')}/>`;
        V.forEach((v, i) => { if (ORD.indexOf(i) < st.k) return; const hot = st.help && st.wrong >= 2 && i === ORD[st.k]; s += `<g data-t="k${i}" class="ad1-tap">${i === st.bad ? `<rect x="${PXo(i) - 4}" y="208" width="58" height="62" rx="8" fill="#FDE4E7"/>` : ''}${p1Move('p1-bob', bk(PXo(i), 212, v, CL[i], 50, 56, 17), -i * .3)}${hot ? rhGlow(PXo(i) - 4, 208, 58, 62) : ''}</g>`; });
        s += p1Move('p1-bob', p1Art('panda', 548, 300, 74), -.6);
        if (st.k >= K) s += `<g class="tx-pop">${ad1Bubble(300, 240, 200, 'เรียบร้อย!')}</g>`;
        st.last = -1; st.bad = -1; return s; },
      tap(t0, st) { if (st.k >= K) return; const i = +t0.slice(1); if (ORD.indexOf(i) < st.k) return; if (i !== ORD[st.k]) { st.bad = i; return { bad: `เล่ม ${V[i]} ยังไม่ใช่เล่มที่${desc ? 'มาก' : 'น้อย'}ที่สุดที่เหลือ` }; }
        st.last = i; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === K) st.win = true; },
      solve(st) { st.k = K; }, key: st => 'k' + ORD[st.k], steps: [], dots: () => [], doneMs: 1800,
      revealMsg: () => ORD.map(i => V[i]).join(desc ? ' > ' : ' < '), doneMsg: () => `เรียงถูกต้อง! ${ORD.map(i => V[i]).join(desc ? ' > ' : ' < ')}` }; },

  /* 279 กบข้ามลำธาร ทีละ 1 */
  c10Stones(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 1 ? -1 : lv === 2 ? pick([1, -1]) : 1, t = rnd(3, 8), st0 = d > 0 ? t * 10 + rnd(5, 7) : t * 10 + rnd(2, 4), S = range(0, 6).map(i => st0 + d * i);
    const M = shuffle(range(1, 6)).slice(0, lv === 2 ? 3 : 2).sort((a, b) => a - b), X = i => 52 + i * 82, Y = i => 204 + Math.sin(i * 1.1) * 24;
    return { ready: true, init(st) { st.fr = M[0] - 1; st.hop = false; }, onStep(st) { st.fr = M[st.step - 1]; st.hop = true; },
      ask: st => st.step < M.length ? `ก้อนหิน${d > 0 ? 'เพิ่มขึ้น' : 'ลดลง'}ทีละ 1 ก้อนที่จมน้ำ (ก้อนที่ ${M[st.step] + 1}) คือเลขอะไร` : 'กบข้ามลำธารได้แล้ว!',
      hint: st => { const i = M[Math.min(st.step, M.length - 1)], p = S[i - 1]; return st.wrong >= 2 ? `วิธีคิดทีละขั้น: ก้อนก่อนหน้าคือ ${p} → ${d > 0 ? 'เพิ่ม' : 'ลด'}อีก 1 = ${p + d}${(p % 10 === 9 && d > 0) || (p % 10 === 0 && d < 0) ? ' (ข้ามหลักสิบ: หลักสิบเปลี่ยน)' : ''}` : `ดูก้อนก่อนหน้า แล้ว${d > 0 ? 'นับเพิ่ม' : 'นับถอยหลัง'}ทีละ 1`; },
      draw(st) { let s = `<rect width="600" height="340" fill="#DFF2D6"/><path d="M0 110 Q300 70 600 110 V280 Q300 316 0 280 Z" fill="#9FD3F2"/>` + [0, 1, 2].map(i => p1Move('p1-drift', `<path d="M${60 + i * 190} ${170 + (i % 2) * 50} q20 -8 40 0 q20 8 40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`, -i)).join('');
        S.forEach((v, i) => { const x = X(i), y = Y(i), mi = M.indexOf(i), hid = mi >= 0 && mi >= st.step && !st.done;
          s += hid ? `<ellipse cx="${x}" cy="${y}" rx="36" ry="17" fill="#7FC0E6" stroke="${mi === st.step ? '#F2AE2E' : '#fff'}" stroke-width="${mi === st.step ? 3 : 2}" stroke-dasharray="6 5"${mi === st.step ? ' class="gx-pulse"' : ''}/>` + ad1T(x, y + 8, '?', { s: 22, c: '#fff' })
            : `<ellipse cx="${x}" cy="${y + 6}" rx="38" ry="17" fill="#8C8A9E"/><ellipse cx="${x}" cy="${y}" rx="36" ry="17" ${txF(mi >= 0 ? 'mint' : 'grey')}/>` + (mi >= 0 && mi === st.step - 1 ? `<g class="tx-pop">${ad1T(x, y + 8, v, { s: 21 })}</g>` : ad1T(x, y + 8, v, { s: 21 })); });
        const fx = X(st.fr), fy = Y(st.fr) - 12, fr = p1Art('frog', fx, fy, 52), pv = st.step > 0 ? M[st.step - 1] - 1 : st.fr;
        s += st.hop ? `<g class="sx-in" style="--fx:${X(Math.max(0, st.step > 1 ? M[st.step - 2] : M[0] - 1)) - fx}px;--fy:-40px">${fr}</g>` : p1Move('p1-bob', fr, -.3);
        if (st.step < M.length) s += `<path d="M${fx + 14} ${fy - 30} Q${(fx + X(M[st.step])) / 2} ${fy - 80} ${X(M[st.step]) - 10} ${Y(M[st.step]) - 26}" fill="none" stroke="#2FBF8C" stroke-width="3" stroke-dasharray="6 5"/>`;
        s += p1Art('tree', 40, 96, 64) + p1Art('flower', 564, 330, 36) + rhCard(380, 18, 204, 52) + ad1T(482, 52, d > 0 ? 'เพิ่มขึ้นทีละ 1' : 'ลดลงทีละ 1', { s: 18, c: '#1E9C70', th: 1 });
        if (st.done) s += `<g class="tx-pop">${ad1Bubble(180, 44, 190, 'ข้ามได้แล้ว!')}</g>`;
        void pv; st.hop = false; return s; },
      steps: M.map(i => ({ ans: S[i], opts: rhOpts(S[i], [S[i] + 10 * d, S[i] - d, S[i] + d]) })), dots: () => [], doneMsg: () => `เก่งมาก! ${S.join(', ')}` }; },

  /* 280 ลิฟต์ตารางร้อย ทีละ 10 */
  c10Chart(_i, _b, _m, r) { const lv = r.lv || 0, dn = lv === 0 ? true : lv === 1 ? false : pick([true, false]), c = rnd(0, 9), r0 = rnd(0, 5), P = range(0, 4).map(k => (dn ? r0 + k : r0 + 4 - k) * 10 + c + 1);
    const M = shuffle([1, 2, 3, 4]).slice(0, lv === 2 ? 3 : 2).sort((a, b) => a - b), C = 30, X0 = 20, Y0 = 18;
    return { ready: true, init(st) { st.at = M[0] - 1; }, onStep(st) { st.at = M[st.step - 1]; },
      ask: st => st.step < M.length ? `ลิฟต์บนตารางร้อย${dn ? 'ลง' : 'ขึ้น'}ทีละ 1 แถว (${dn ? 'เพิ่ม' : 'ลด'}ทีละ 10) ช่องที่ ? ต่อไปคือเลขอะไร` : 'ลิฟต์ถึงแล้ว!',
      hint: st => { const i = M[Math.min(st.step, M.length - 1)], p = P[i - 1]; return st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${p} ${dn ? '+' : '−'} 10 → หลักสิบ ${Math.floor(p / 10)} ${dn ? 'เป็น' : 'เป็น'} ${Math.floor((p + (dn ? 10 : -10)) / 10)} หลักหน่วยเท่าเดิม = ${p + (dn ? 10 : -10)}` : `${dn ? 'ลง' : 'ขึ้น'}ทีละ 10: หลักสิบ${dn ? 'เพิ่ม' : 'ลด'}ทีละ 1 หลักหน่วยเท่าเดิม`; },
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect x="${X0 - 6}" y="${Y0 - 6}" width="${10 * C + 12}" height="${10 * C + 12}" rx="10" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>`;
        for (let rr = 0; rr < 10; rr++) for (let cc = 0; cc < 10; cc++) { const n = rr * 10 + cc + 1, x = X0 + cc * C, y = Y0 + rr * C, pi = P.indexOf(n), mi = M.indexOf(pi), hid = mi >= 0 && mi >= st.step && !st.done, cur = mi >= 0 && mi === st.step, onP = pi >= 0;
          s += `<rect x="${x + 1}" y="${y + 1}" width="${C - 2}" height="${C - 2}" rx="4" fill="${cur ? '#FFF1C9' : onP ? '#DDF5EA' : cc === c ? '#F2EFF8' : '#fff'}" stroke="${cur ? '#F2AE2E' : '#E9E4F2'}" stroke-width="${cur ? 2.4 : 1}"/>` + ad1T(x + C / 2, y + C / 2 + 5, hid ? '?' : n, { s: 12, c: cur ? '#F2AE2E' : hid ? '#9C97B6' : onP ? '#1E9C70' : '#2B2550' }); }
        const ax = X0 + c * C, ay = Y0 + Math.floor((P[st.at] - 1) / 10) * C; s += p1Move('p1-bob', `<rect x="${ax + 2}" y="${ay + 2}" width="${C - 4}" height="${C - 4}" rx="4" fill="none" stroke="#2FBF8C" stroke-width="3.4"/>`, -.2);
        const y1 = Y0 + Math.floor((P[0] - 1) / 10) * C + C / 2, y2 = Y0 + Math.floor((P[4] - 1) / 10) * C + C / 2; s += `<path d="M${ax + C - 3} ${y1} V${y2}" stroke="#2FBF8C" stroke-width="2.4" stroke-dasharray="4 4"/><path d="M${ax + C - 9} ${y2 - (dn ? 6 : -6)} l6 ${dn ? 7 : -7} l6 ${dn ? -7 : 7}" fill="none" stroke="#2FBF8C" stroke-width="2.4"/>`;
        s += rhCard(346, 20, 236, 160) + ad1T(464, 46, `ลิฟต์${dn ? 'ลง' : 'ขึ้น'}ทีละ 10`, { s: 16, c: '#7E6ED6', th: 1 });
        P.forEach((v, i) => { const mi = M.indexOf(i), hid = mi >= 0 && mi >= st.step && !st.done, on = !hid; s += `<rect x="${352 + i * 46}" y="66" width="40" height="40" rx="8" fill="${on ? '#DDF5EA' : '#FFF1C9'}" stroke="${on ? '#2FBF8C' : '#F2AE2E'}" stroke-width="2"/>` + ad1T(372 + i * 46, 93, hid ? '?' : v, { s: 16, c: on ? '#1E9C70' : '#F2AE2E' }) + (i < 4 ? `<path d="M${393 + i * 46} 86 h4" stroke="#9C97B6" stroke-width="2"/>` : ''); });
        s += ad1T(464, 138, `${dn ? 'เพิ่ม' : 'ลด'}ทีละ 10: หลักสิบ${dn ? 'เพิ่ม' : 'ลด'}ทีละ 1`, { s: 13, c: '#5E5883', th: 1 }) + ad1T(464, 160, 'หลักหน่วยเท่าเดิม', { s: 13, c: '#5E5883', th: 1 });
        s += p1Move('p1-bob', p1Art('chick', 470, 318, 84), -.4);
        if (st.done) s += `<g class="tx-pop">${ad1Bubble(464, 210, 170, 'ถึงแล้ว!')}</g>`;
        return s; },
      steps: M.map(i => ({ ans: P[i], opts: rhOpts(P[i], [P[i] + 1, P[i] - 1, (P[i] % 10) * 10 + Math.floor(P[i] / 10), P[i] + (dn ? 10 : -10)].filter(v => v !== P[i])) })), dots: () => [], doneMsg: () => `ถูกต้อง! ${P.join(' → ')}` }; }
});
