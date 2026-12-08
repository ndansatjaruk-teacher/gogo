/* =========================================================
   v405 (ผู้ใช้ขอ: เกมเสริมด่านพิเศษที่ยังไม่มี) · Q.addPlay · คำนำหน้า bn1 / bt2
   ป.1 ด่าน 13 ด่านพิเศษ บอกจำนวนโดยไม่ต้องนับ — c1bFlash “ตาไว”: ภาพจุดโผล่แป๊บเดียวแล้วจางหาย (SMIL เริ่มใน after) → ตอบจำนวน
        รอบ 1 หน้าลูกเต๋า 1–6 · รอบ 2 กรอบสิบ 5–10 (แถวบนเต็ม = 5) · รอบ 3 โดมิโนสองฝั่ง รวมไม่เกิน 10 (ไม่ใช้เครื่องหมาย +)
        แตะ “ดูอีกครั้ง” ได้ (ไม่นับผิด) · ตัวเลข 1–10 เท่านั้น
   ป.2 ด่าน 938 ด่านพิเศษ ทดสอบสูตรคูณ — c2bFact “บ้านผลคูณ”: แตะการ์ดสูตรคูณทุกใบที่ได้ผลคูณเท่ากับเลขบนหลังคา (เช่น 24 = 3 × 8 = 4 × 6 = 8 × 3)
        ตัวลวงเป็นสูตรที่ผลคูณใกล้เคียง → ถามต่อ “แม่ a × ? = ผลคูณ” · แม่ 2–10
   ไฟล์นี้อยู่หลัง p3jx.js (ใช้ p1Sky ของ p1kt.js · bhSand ของ p2bh.js · LESSONS_CH1 ของ lessons.js · LESSONS_P2C5 ของ p2x.js)
   ========================================================= */
const BN1_DICE = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const bn1Die = (cx, cy, n, s, col) => `<rect x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" rx="${s * .18}" fill="#fff" stroke="#3A3366" stroke-width="3"/>` + BN1_DICE[n].map(([a, b]) => `<circle cx="${cx + a * s * .28}" cy="${cy + b * s * .28}" r="${s * .09}" fill="${col}"/>`).join('');
const bn1Ten = (cx, cy, n, c) => { let s = `<rect x="${cx - 150}" y="${cy - 60}" width="300" height="120" rx="10" fill="#fff" stroke="#3A3366" stroke-width="3"/>`; for (let i = 0; i < 10; i++) { const x = cx - 120 + (i % 5) * 60, y = cy - 30 + Math.floor(i / 5) * 60; s += `<rect x="${x - 30}" y="${y - 30}" width="60" height="60" fill="none" stroke="#C9C3E3" stroke-width="2"/>` + (i < n ? `<circle cx="${x}" cy="${y}" r="21" fill="${c}"/>` : ''); } return s; };

Object.assign(AD1_GEN, { c1bFlash: i => [i, 0, i % 3], c2bFact: i => [i, 0, i % 3] });

Object.assign(AD1_GAMES, {
  /* ป.1 ด่าน 13 ตาไว */
  c1bFlash(_i, _b, _m, r) { const lv = r.lv || 0; let n, a = 0, b = 0;
    if (lv === 0) n = rnd(1, 6); else if (lv === 1) n = rnd(5, 10); else { a = rnd(1, 6); b = rnd(1, Math.min(6, 10 - a)); n = a + b; }
    const col = pick(['#F25C6B', '#2F7BC0', '#1E9C70', '#8E7CF0']);
    return { ready: true, init(st) { st.fl = true; st.seen = false; st.peek = 0; },
      ask: st => st.done ? `มี ${n} จุด` : `จุดโผล่มาแป๊บเดียว — มีกี่จุด${st.seen ? ' (แตะ “ดูอีกครั้ง” ได้)' : ''}`,
      hint: () => lv === 0 ? 'จำรูปแบบหน้าลูกเต๋า' : lv === 1 ? 'แถวบนเต็ม = 5 แล้วดูแถวล่างอีกกี่จุด' : 'ดูทีละฝั่ง แล้วนับต่อจากฝั่งที่มากกว่า',
      draw(st) { const show = st.fl || st.done; let g = '';
        if (lv === 0) g = bn1Die(300, 150, n, 150, col); else if (lv === 1) g = bn1Ten(300, 150, n, col);
        else g = `<rect x="140" y="70" width="320" height="160" rx="20" fill="#fff" stroke="#3A3366" stroke-width="3"/><path d="M300 80 V220" stroke="#3A3366" stroke-width="3"/>` + bn1Die(220, 150, a, 120, col).replace(/<rect[^>]*>/, '') + bn1Die(380, 150, b, 120, col).replace(/<rect[^>]*>/, '');
        let s = p1Sky({ ground: 290 }) + (st.done ? '' : `<rect x="150" y="70" width="300" height="160" rx="20" fill="#EEF6FF" stroke="#9CC9F2" stroke-width="3" stroke-dasharray="10 7"/>` + ad1T(300, 162, '?', { s: 60, c: '#9CC9F2' })) + `<g class="bn1-dots" opacity="${show ? 1 : 0}">${g}${st.fl && !st.done ? '<animate attributeName="opacity" from="1" to="0" begin="indefinite" dur=".35s" fill="freeze"/>' : ''}</g>`;
        if (!st.done) s += `<g data-t="peek" class="ad1-tap"><rect x="210" y="262" width="180" height="50" rx="14" fill="#FFB347"/>${ad1T(300, 295, 'ดูอีกครั้ง', { s: 19, c: '#fff', th: 1 })}</g>`;
        return s; },
      after(svg, st) { if (!st.fl || st.done) return; st.fl = false; const an = svg.querySelector('.bn1-dots animate'); clearTimeout(st.tm); st.tm = setTimeout(() => { try { an && an.beginElement(); } catch (e) { /* ไม่มี SMIL */ } st.seen = true; }, lv === 0 ? 1100 : 1500); },
      tap(id, st) { if (id === 'peek' && !st.done) { st.fl = true; st.peek++; } },
      steps: [{ ans: n, opts: [...new Set([n - 1, n, n + 1, n + 2].filter(v => v >= 1 && v <= 10)), ...(n + 2 > 10 ? [n - 2] : [])].slice(0, 4).sort((x, y) => x - y) }], dots: () => [],
      doneMsg: () => lv === 1 && n > 5 ? `ถูกต้อง! แถวบน 5 กับอีก ${n - 5} เป็น ${n}` : lv === 2 ? `ถูกต้อง! ${a} กับ ${b} เป็น ${n}` : `ถูกต้อง! มี ${n} จุด` }; },

  /* ป.2 ด่าน 938 บ้านผลคูณ */
  c2bFact(_i, _b, _m, r) { const lv = r.lv || 0, P = [[12, 18, 20, 24], [24, 30, 36, 40], [36, 48, 60, 72]][lv], T = pick(P), facts = []; for (let a = 2; a <= 10; a++) if (T % a === 0 && T / a >= 2 && T / a <= 10) facts.push([a, T / a]);
    const right = shuffle(facts).slice(0, Math.min(4, facts.length)), wrong = []; for (let t = 0; wrong.length < 6 - right.length && t < 200; t++) { const a = rnd(2, 10), b = rnd(2, 10), p = a * b; if (p !== T && Math.abs(p - T) <= 8 && !wrong.some(w => w[0] === a && w[1] === b)) wrong.push([a, b]); }
    const C = shuffle([...right.map(x => [...x, 1]), ...wrong.map(x => [...x, 0])]), ask = right[0];
    return { ready: false, init(st) { st.got = []; },
      ask: st => !st.ready ? `แตะการ์ดสูตรคูณทุกใบที่ได้ผลคูณ ${T} (เจอแล้ว ${st.got.length} / ${right.length})` : st.done ? `${ask[0]} × ${ask[1]} = ${T}` : `${ask[0]} × ? = ${T}`,
      hint: st => !st.ready ? `ท่องสูตรคูณ: แม่ไหนมี ${T} บ้าง` : `แม่ ${ask[0]}: ${ask[0]} × ${ask[1] - 1} = ${ask[0] * (ask[1] - 1)}, ${ask[0]} × ${ask[1]} = ?`,
      draw(st) { let s = bhSand(); s += `<path d="M300 14 L420 70 H180Z" fill="#E5487A" stroke="#B5345F" stroke-width="3"/>` + ad1T(300, 60, T, { s: 30, c: '#fff' }) + `<rect x="190" y="70" width="220" height="36" fill="#FFF6E8" stroke="#B5345F" stroke-width="2"/>` + ad1T(300, 96, st.got.length ? st.got.map(j => `${C[j][0]}×${C[j][1]}`).join('  ') : 'บ้านของผลคูณ', { s: 14, c: '#8A3A5A', th: 1 });
        C.forEach(([a, b, ok], j) => { const x = 110 + (j % 3) * 190, y = 150 + Math.floor(j / 3) * 86, got = st.got.includes(j); s += `<g${st.ready || got ? '' : ` data-t="f${j}" class="ad1-tap"`}><rect x="${x - 76}" y="${y - 32}" width="152" height="64" rx="14" fill="${got ? '#D9F2E7' : '#FFFDF6'}" stroke="${got ? '#1E9C70' : '#C9C3E3'}" stroke-width="${got ? 3.5 : 2.5}"/>${ad1T(x, y + 11, `${a} × ${b}`, { s: 26, c: got ? '#1E7A58' : '#2B2550' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.got.includes(j)) return; const [a, b, ok] = C[j]; if (!ok) return { bad: `${a} × ${b} = ${a * b} ไม่ใช่ ${T}` }; st.got.push(j); sfx.pop && sfx.pop(st.got.length + 3); if (st.got.length === right.length) st.ready = true; },
      key: st => 'f' + C.findIndex((c, j) => c[2] && !st.got.includes(j)), solve(st) { st.got = C.map((c, j) => c[2] ? j : -1).filter(j => j >= 0); st.ready = true; },
      steps: [{ ans: ask[1], opts: [...new Set([ask[1], ask[1] + 1, ask[1] - 1, ask[0]])].filter(v => v >= 1).slice(0, 4).sort((x, y) => x - y) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${T} = ${right.map(([a, b]) => `${a} × ${b}`).join(' = ')}` }; }
});

{ const L13 = LESSONS_CH1.find(L => L.id === 13); if (L13) L13.extra = () => [Q.addPlay({ kinds: ['c1bFlash'], rounds: 3, title: 'ตาไว บอกจำนวนไม่ต้องนับ' })];
  const L938 = LESSONS_P2C5.find(L => L.id === 938); if (L938) L938.extra = () => [Q.addPlay({ kinds: ['c2bFact'], rounds: 3, title: 'เกมเชาวน์ บ้านผลคูณ' })]; }
