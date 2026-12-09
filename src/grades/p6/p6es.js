/* =========================================================
   v422 แบบฝึกหัดเสริม ป.6 บทที่ 5 แบบรูป (ด่าน 791–795) · Q.addPlay · คำนำหน้า k6s · ชนิดเกม c6s* · ใช้ตัวช่วย k6* / k5*
   791 c6sTrain  รถไฟตัวเลขเพิ่ม/ลดเท่า ๆ กัน: แตะตัวเลขเติมตู้ที่ว่างตามลำดับ → ตัวที่ n
   792 c6sDiff   ผลต่างไม่เท่ากัน: แตะช่องว่างระหว่างจำนวนเพื่อดูผลต่าง → ผลต่างถัดไป → จำนวนถัดไป
   793 c6sGrow   ก้อนหิมะแตกตัว (คูณ/หาร): แตะกฎของแบบรูป → จำนวนถัดไป
   794 c6sStick  ไม้ขีดต่อรูป: เพิ่มไม้ทีละก้าน (ใช้ด้านร่วม) สร้างรูปที่ 4 → ตารางแบบรูป → รูปที่ 10
   795 c6sTable  ต่อโต๊ะ นับเก้าอี้ → แก้โจทย์ด้วยแบบรูป (ระดับยาก: ย้อนกลับหาจำนวนโต๊ะ)
   ========================================================= */
const K6S_KINDS = ['c6sTrain', 'c6sDiff', 'c6sGrow', 'c6sStick', 'c6sTable'];
k6Gen(K6S_KINDS);
const k6sTiles = (V, y, used, pre = 't') => V.map((v, i) => used.includes(i) ? '' : bvlBtn(pre + i, 300 - V.length * 47 + i * 94, y, 86, 46, fmt(v), '#3D7CC9', 18)).join('');

Object.assign(AD1_GAMES, {
  /* 791 รถไฟตัวเลข */
  c6sTrain: (_i, _b, _m, r) => { const lv = r.lv || 0, d = lv === 1 ? -rnd(3, 9) : rnd(3, 12), a = lv === 1 ? rnd(80, 150) : rnd(2, 30), seq = range(0, 5).map(i => a + i * d), hole = lv === 0 ? [3, 4, 5] : lv === 1 ? [2, 4, 5] : [1, 4, 5], n = lv === 2 ? pick([12, 15, 20]) : 10, an = a + (n - 1) * d;
    const T = shuffle([...hole.map(i => ({ v: seq[i], ok: 1 })), { v: seq[5] + d, ok: 0 }, { v: seq[hole[0]] + (d > 0 ? 1 : -1), ok: 0 }]), FM = `${d > 0 ? '' : ''}${Math.abs(d)}n ${a - d >= 0 ? (d > 0 ? '+' : '+') : '−'} ${Math.abs(a - d)}`;
    const form = d > 0 ? (a === d ? `${d} × n` : `${d} × n ${a - d >= 0 ? '+' : '−'} ${Math.abs(a - d)}`) : `${a - d} − ${-d} × n`;
    return { ready: false, init(st) { st.k = 0; st.u = []; },
      ask: st => !st.ready ? `รถไฟตัวเลข${d > 0 ? 'เพิ่มขึ้น' : 'ลดลง'}เท่า ๆ กัน — แตะตัวเลขใส่ตู้ที่ว่างจากซ้ายไปขวา (${st.k}/3)` : st.done ? `ตัวที่ ${n} คือ ${an}` : lv === 2 && st.step === 0 ? 'ตัวที่ n เขียนเป็นแบบรูปได้อย่างไร' : `จำนวนตัวที่ ${n} คือเท่าใด`,
      hint: st => !st.ready ? `${d > 0 ? 'เพิ่ม' : 'ลด'}ทีละ ${Math.abs(d)}` : lv === 2 && st.step === 0 ? `ตัวที่ 1 = ${a} ลองแทน n = 1` : `${a} ${d > 0 ? '+' : '−'} ${n - 1} × ${Math.abs(d)}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), filled = i => !hole.includes(i) || hole.indexOf(i) < st.k;
        s += `<path d="M40 176 H560" stroke="#7890AC" stroke-width="4"/><path d="M40 182 H560" stroke="#B9C7D6" stroke-width="2" stroke-dasharray="10 8"/>`;
        s += `<rect x="44" y="104" width="60" height="62" rx="10" fill="#E5487A"/><rect x="58" y="88" width="26" height="22" fill="#C2185B"/>${k6Yeti(78, 128, .55)}<circle cx="58" cy="172" r="9" fill="#2C4466"/><circle cx="92" cy="172" r="9" fill="#2C4466"/>`;
        seq.forEach((v, i) => { const x = 116 + i * 74, f = filled(i), nw = J && hole.indexOf(i) === st.k - 1; s += `<rect x="${x}" y="110" width="66" height="56" rx="8" fill="${f ? (hole.includes(i) ? '#D9F2E7' : '#DCEBFA') : '#fff'}" stroke="${hole.includes(i) && !f ? '#E5A92E' : '#3D7CC9'}" stroke-width="2.5" stroke-dasharray="${f ? '' : '6 4'}"/><circle cx="${x + 16}" cy="172" r="8" fill="#2C4466"/><circle cx="${x + 50}" cy="172" r="8" fill="#2C4466"/>` + (f ? `<g class="${nw ? 'k5-in' : ''}">${ad1T(x + 33, 146, v, { s: 20 })}</g>` : ad1T(x + 33, 146, '?', { s: 20, c: '#E5A92E' })); if (i && f && filled(i - 1)) s += `<path d="M${x - 50} 104 Q${x - 4} 80 ${x + 26} 104" fill="none" stroke="#C2185B" stroke-width="1.8" stroke-dasharray="3 3"/>` + ad1T(x - 12, 88, `${d > 0 ? '+' : '−'}${Math.abs(d)}`, { s: 12, c: '#C2185B' }); });
        if (!st.ready) T.forEach((t, i) => { if (st.u.includes(i)) return; s += bvlBtn('t' + i, 60 + i * 98, 216, 88, 50, t.v, '#3D7CC9', 19); });
        else s += ad1T(300, 240, `${d > 0 ? 'เพิ่ม' : 'ลด'}ทีละ ${Math.abs(d)}  ·  ตัวที่ n = ${form}`, { s: 15, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), want = seq[hole[st.k]]; if (T[i].v !== want) return { bad: `ตู้นี้ต้องเป็น ${seq[hole[st.k] - 1] != null && filled2(hole[st.k] - 1, st) ? `${seq[hole[st.k] - 1]} ${d > 0 ? '+' : '−'} ${Math.abs(d)}` : `จำนวนที่${d > 0 ? 'เพิ่ม' : 'ลด'}ทีละ ${Math.abs(d)}`}` }; st.u.push(i); st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === 3) st.ready = true; },
      key: st => 't' + T.findIndex((t, i) => !st.u.includes(i) && t.v === seq[hole[st.k]]), solve(st) { st.k = 3; st.u = T.map((t, i) => t.ok ? i : -1).filter(i => i >= 0); st.ready = true; },
      steps: [...(lv === 2 ? [k6O(form, [`${d} × n + ${a}`, `n + ${d}`, `${a} × n + ${d}`])] : []), k6O(an, [an + d, an - d, a + n * d === an ? an + 2 * d : a + n * d, a * n])], dots: () => [], doneMsg: () => `ถูกต้อง! ตัวที่ ${n} = ${a} ${d > 0 ? '+' : '−'} ${n - 1} × ${Math.abs(d)} = ${an}` };
    function filled2(i, st) { return !hole.includes(i) || hole.indexOf(i) < st.k; } },

  /* 792 ผลต่างไม่เท่ากัน */
  c6sDiff: (_i, _b, _m, r) => { const lv = r.lv || 0, a = rnd(1, 9); let D;
    if (lv === 0) { const s0 = rnd(1, 3); D = range(0, 5).map(i => s0 + i); } else if (lv === 1) { const s0 = rnd(2, 4), st2 = 2; D = range(0, 5).map(i => s0 + i * st2); } else { const s0 = rnd(1, 3); D = range(0, 5).map(i => s0 * 2 ** i); }
    const seq = [a]; D.forEach(x => seq.push(seq[seq.length - 1] + x)); const show = seq.slice(0, 5), nd = D[4], nx = seq[5], nx2 = seq[6], rule = lv === 2 ? 'ผลต่างเพิ่มเป็น 2 เท่า' : `ผลต่างเพิ่มทีละ ${D[1] - D[0]}`;
    return { ready: false, init(st) { st.g = []; },
      ask: st => !st.ready ? `${show.join(', ')}, ?, ? — แตะช่องว่างระหว่างจำนวนเพื่อดูผลต่าง (${st.g.length}/4)` : st.done ? `${show.join(', ')}, ${nx}, ${nx2}` : st.step === 0 ? 'ผลต่างถัดไปคือเท่าใด' : st.step === 1 ? 'จำนวนถัดไปคือเท่าใด' : 'จำนวนถัดจากนั้นคือเท่าใด',
      hint: st => !st.ready ? 'แตะลูกศรระหว่างจำนวน' : st.step === 0 ? rule : st.step === 1 ? `${show[4]} + ${nd}` : `${nx} + ${D[5]}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), X = i => 80 + i * 74, sh = st.done ? 7 : st.ready && st.step > 1 ? 6 : 5;
        seq.slice(0, 7).forEach((v, i) => { const kn = i < sh; s += `<circle cx="${X(i)}" cy="120" r="27" fill="${kn ? (i < 5 ? '#DCEBFA' : '#D9F2E7') : '#fff'}" stroke="${kn ? '#3D7CC9' : '#E5A92E'}" stroke-width="2.5" stroke-dasharray="${kn ? '' : '6 4'}"/>` + ad1T(X(i), 127, kn ? v : '?', { s: v > 99 ? 16 : 20, c: kn ? '#1C2D48' : '#E5A92E' }); });
        D.slice(0, 6).forEach((x, i) => { const on = st.g.includes(i) || (st.ready && i === 4 && st.step > 0) || (st.done && i === 5), tap = i < 4 && !st.g.includes(i) && !st.ready; s += `<g${tap ? ` data-t="g${i}" class="ad1-tap"` : ''}><rect x="${X(i) + 10}" y="150" width="54" height="70" fill="transparent"/><path d="M${X(i) + 4} 152 Q${X(i) + 37} 196 ${X(i) + 70} 152" fill="none" stroke="${on ? '#C2185B' : '#9DB6D2'}" stroke-width="2.5" stroke-dasharray="${on ? '' : '5 4'}"/>${on ? `<g class="${J && st.g[st.g.length - 1] === i ? 'k5-pop' : ''}">${qzTag(X(i) + 37, 204, `+${x}`, { s: 14, ...QZ_RED, w: 50 })}</g>` : i < 4 ? qzTag(X(i) + 37, 204, '?', { s: 14, f: '#fff', st: '#9DB6D2', c: '#9DB6D2', w: 36 }) : ''}</g>`; });
        if (st.g.length >= 2) s += `<g class="${J ? 'k5-in' : ''}">${ad1T(300, 270, st.ready ? rule : 'ผลต่างเป็นแบบรูปหรือไม่?', { s: 16, c: st.ready ? '#1E9C70' : '#7890AC', th: 1 })}</g>`;
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.g.includes(i)) return; st.g.push(i); k5Mk(st); sfx.pop && sfx.pop(st.g.length + 4); if (st.g.length === 4) st.ready = true; },
      key: st => 'g' + range(0, 3).find(i => !st.g.includes(i)), solve(st) { st.g = [0, 1, 2, 3]; st.ready = true; },
      steps: [k6O(nd, [D[3], nd + 1, D[3] * 2 === nd ? nd + 2 : D[3] * 2]), k6O(nx, [show[4] + D[3], nx + 1, show[4] * 2]), k6O(nx2, [nx + nd, nx2 + 1, nx * 2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${rule}: ${seq.slice(0, 7).join(', ')}` }; },

  /* 793 ก้อนหิมะแตกตัว */
  c6sGrow: (_i, _b, _m, r) => { const lv = r.lv || 0, m = lv === 1 ? pick([2, 3]) : 2, a = lv === 2 ? 64 * rnd(1, 3) : rnd(1, 4), div = lv === 2, seq = range(0, 5).map(i => div ? a / m ** i : a * m ** i), show = seq.slice(0, 4), nx = seq[4], n7 = div ? a / m ** 6 : a * m ** 6;
    const R = shuffle([[div ? '÷' : '×', m], ['+', seq[1] - seq[0]], [div ? '÷' : '×', m + 1], ['−', Math.abs(seq[1] - seq[0])]].filter(([o, v]) => !(div && o === '+') && !(!div && o === '−') && v > 0)).concat(div ? [['+', 2]] : [['−', 1]]).slice(0, 4);
    if (!R.some(([o, v]) => o === (div ? '÷' : '×') && v === m)) R[0] = [div ? '÷' : '×', m];
    return { ready: false, init(st) { st.r = false; },
      ask: st => !st.r ? `${show.join(', ')}, ... — แตะกฎของแบบรูปนี้` : st.done ? `${show.join(', ')}, ${nx}` : st.step === 0 ? 'จำนวนถัดไปคือเท่าใด' : (div ? 'ถ้าหารต่อไปอีก 2 ครั้งหลังจากนั้น ได้เท่าใด' : 'จำนวนตัวที่ 7 คือเท่าใด'),
      hint: st => !st.r ? `ลองกฎกับทุกคู่ ${show[0]} → ${show[1]} → ${show[2]}` : st.step === 0 ? `${show[3]} ${div ? '÷' : '×'} ${m}` : `${nx} ${div ? '÷' : '×'} ${m} ${div ? '÷' : '×'} ${m}`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st);
        show.forEach((v, i) => { const x = 74 + i * 86, y = 104; s += `<circle cx="${x}" cy="${y}" r="26" fill="#fff" stroke="#7FA6CC" stroke-width="2.5"/>` + ad1T(x, y + 7, v, { s: v > 99 ? 15 : 19 }); if (i < 3) s += `<path d="M${x + 28} ${y} H${x + 56}" stroke="${st.r ? '#C2185B' : '#B9C7D6'}" stroke-width="2.5"/><path d="M${x + 50} ${y - 6} L${x + 58} ${y} L${x + 50} ${y + 6}" fill="none" stroke="${st.r ? '#C2185B' : '#B9C7D6'}" stroke-width="2.5"/>` + (st.r ? `<g class="${J ? 'k5-pop' : ''}">${ad1T(x + 43, y - 12, `${div ? '÷' : '×'}${m}`, { s: 13, c: '#C2185B' })}</g>` : ''); });
        const big = div ? show[0] : show[3], vis = Math.min(big, 81); for (let k = 0; k < Math.min(show.length, 4); k++) { const v = Math.min(show[k], 81), x0 = 46 + k * 86; for (let q = 0; q < v; q++) s += `<circle cx="${x0 + (q % 9) * 7 + 4}" cy="${150 + Math.floor(q / 9) * 7}" r="2.8" fill="#9CC3E6"/>`; if (show[k] > 81) s += ad1T(x0 + 32, 228, '…', { s: 14, c: '#7890AC' }); }
        s += ad1T(212, 290, st.r ? `${div ? 'หาร' : 'คูณ'}ด้วย ${m} ทุกครั้ง` : 'จุดแสดงจำนวนก้อนหิมะ', { s: 14, c: st.r ? '#1E9C70' : '#9DB6D2', th: 1 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'กฎของแบบรูป', 15, '#5B3FB8');
        if (!st.r) s += R.map(([o, v], q) => bvlBtn(`r${q}`, 414 + (q % 2) * 84, 118 + Math.floor(q / 2) * 74, 78, 64, `${o} ${v}`, o === '×' || o === '÷' ? '#3D7CC9' : '#E07B39', 19)).join('');
        else s += k5Line(497, 140, `${div ? '÷' : '×'} ${m}`, 28, '#1E9C70');
        return s; },
      tap(id, st) { if (st.r) return; const [o, v] = R[+id.slice(1)], ap = x => o === '×' ? x * v : o === '÷' ? x / v : o === '+' ? x + v : x - v, bad = show.findIndex((x, i) => i < 3 && ap(x) !== show[i + 1]); if (bad >= 0) return { bad: `${show[bad]} ${o} ${v} = ${k5eT(ap(show[bad]))} ไม่ใช่ ${show[bad + 1]}` }; st.r = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'r' + R.findIndex(([o, v]) => o === (div ? '÷' : '×') && v === m), solve(st) { st.r = true; st.ready = true; },
      steps: [k6O(k5eT(nx), [k5eT(div ? nx * 2 + 1 : nx + show[3] - show[2]), k5eT(div ? show[3] - m : show[3] + m), k5eT(div ? nx + m : nx * m)]), k6O(k5eT(n7), [k5eT(div ? n7 * m : n7 / m), k5eT(div ? nx - 2 * m : nx + 2 * m), k5eT(div ? n7 + 1 : n7 + m)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${div ? 'หาร' : 'คูณ'}ด้วย ${m}: ${seq.map(k5eT).join(', ')}` }; },

  /* 794 ไม้ขีดต่อรูป */
  c6sStick: (_i, _b, _m, r) => { const lv = r.lv || 0, [first, add, nm, unit] = [[4, 3, 'สี่เหลี่ยม', 4], [3, 2, 'สามเหลี่ยม', 3], [6, 5, 'บ้าน', 6]][lv], cnt = n => first + (n - 1) * add, n10 = cnt(10), F3 = cnt(3), F4 = cnt(4), formula = `${add} × n + ${first - add}`;
    const sticks = n => { const L = [], w = 30; if (lv === 0) { L.push([0, 0, 0, w]); for (let i = 0; i < n; i++) { L.push([i * w, 0, (i + 1) * w, 0]); L.push([i * w, w, (i + 1) * w, w]); L.push([(i + 1) * w, 0, (i + 1) * w, w]); } }
      else if (lv === 1) { for (let i = 0; i < n; i++) { const up = i % 2 === 0, x = i * w / 2; if (i === 0) L.push([x, w, x + w / 2, 0]); L.push(up ? [x + w / 2, 0, x + w, w] : [x + w / 2, w, x + w, 0]); L.push(up ? [x, w, x + w, w] : [x, 0, x + w, 0]); } }
      else { L.push([0, 14, 0, 14 + w]); for (let i = 0; i < n; i++) { L.push([i * w, 14 + w, (i + 1) * w, 14 + w]); L.push([i * w, 14, (i + 1) * w, 14]); L.push([(i + 1) * w, 14, (i + 1) * w, 14 + w]); L.push([i * w, 14, i * w + w / 2, -4]); L.push([i * w + w / 2, -4, (i + 1) * w, 14]); } }
      return L; };
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `รูปที่ 1–3 ใช้ไม้ ${cnt(1)}, ${cnt(2)}, ${F3} ก้าน — เพิ่มไม้สร้างรูปที่ 4 (${st.k}/${add})` : st.done ? `รูปที่ 10 ใช้ ${n10} ก้าน` : st.step === 0 ? 'รูปที่ 10 ใช้ไม้ขีดกี่ก้าน' : 'รูปที่ n ใช้ไม้ขีดกี่ก้าน',
      hint: st => !st.ready ? `รูปใหม่ใช้ด้านร่วมกับรูปเดิม จึงเพิ่มแค่ ${add} ก้าน` : st.step === 0 ? `${first} + 9 × ${add}` : `เพิ่มทีละ ${add} → ${add} × n + ${first - add}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), dr = (L, x0, y0, hl, cls) => L.map(([a, b, c, d], i) => `<g class="${i >= hl && cls ? cls : ''}"><path d="M${x0 + a} ${y0 + b} L${x0 + c} ${y0 + d}" stroke="${i >= hl ? '#E5487A' : '#C9862E'}" stroke-width="5" stroke-linecap="round"/><circle cx="${x0 + c}" cy="${y0 + d}" r="3" fill="#E04D5E"/></g>`).join('');
        [1, 2, 3].forEach((n, q) => { const x0 = [50, 130, 250][q]; s += dr(sticks(n), x0, 76, 99) + ad1T(x0 + n * 15 + (lv === 1 ? 8 : 0), 140, `รูปที่ ${n}`, { s: 12, c: '#7890AC', th: 1 }); });
        const f4 = sticks(4); s += dr(f4.slice(0, F3 + st.k), 70, 186, F3, J ? 'k5-pop' : '') + f4.slice(F3 + st.k).map(([a, b, c, d]) => `<path d="M${70 + a} ${186 + b} L${70 + c} ${186 + d}" stroke="#D6E4F2" stroke-width="4" stroke-dasharray="4 4"/>`).join('') + ad1T(140, 254, 'รูปที่ 4', { s: 12, c: '#C2185B', th: 1 });
        const tx = 330; s += `<rect x="${tx}" y="170" width="226" height="64" rx="10" fill="#F6FAFF" stroke="#9DB6D2"/>` + ad1T(tx + 34, 194, 'รูปที่', { s: 12, c: '#245A9C', th: 1 }) + ad1T(tx + 34, 222, 'ไม้', { s: 12, c: '#245A9C', th: 1 }); [1, 2, 3, 4].forEach((n, i) => { s += ad1T(tx + 80 + i * 40, 194, n, { s: 14 }) + ad1T(tx + 80 + i * 40, 222, n < 4 || st.ready ? cnt(n) : '?', { s: 14, c: n === 4 ? '#C2185B' : '#1C2D48' }); });
        if (!st.ready) s += bvlBtn('add', 330, 250, 108, 50, '+ 1 ก้าน', '#3D7CC9', 16) + bvlBtn('new', 446, 250, 110, 50, `+ ${unit} ก้าน`, '#8A7FC4', 15);
        else s += ad1T(443, 280, `เพิ่มทีละ ${add} → ${formula}`, { s: 14, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'new') return { bad: `ไม่ต้องสร้าง${nm}ใหม่ทั้งรูป (${unit} ก้าน) เพราะใช้ด้านร่วมกับรูปเดิม เพิ่มทีละก้าน` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === add) st.ready = true; },
      key: () => 'add', solve(st) { st.k = add; st.ready = true; },
      steps: [k6O(n10, [unit * 10, n10 + add, n10 - 1, 10 * add]), k6O(formula, [`${unit} × n`, `${add} × n`, `n + ${first}`])], dots: () => [], doneMsg: () => `ถูกต้อง! รูปที่ n ใช้ ${formula} ก้าน → รูปที่ 10 = ${n10}` }; },

  /* 795 ต่อโต๊ะ */
  c6sTable: (_i, _b, _m, r) => { const lv = r.lv || 0, ch = n => 2 * n + 2, N = lv === 0 ? 10 : lv === 1 ? pick([15, 20, 25]) : 0, P = lv === 2 ? pick([24, 30, 36, 40]) : 0, Tn = lv === 2 ? (P - 2) / 2 : N;
    return { ready: false, init(st) { st.n = 1; },
      ask: st => !st.ready ? `โต๊ะ 1 ตัวนั่งได้ 4 คน — ต่อโต๊ะเป็นแถวยาวทีละตัว ดูจำนวนเก้าอี้ (${st.n}/4 ตัว)` : st.done ? (lv === 2 ? `ต้องใช้โต๊ะ ${Tn} ตัว` : `โต๊ะ ${N} ตัว นั่งได้ ${ch(N)} คน`) : lv === 2 ? `ต้องการให้นั่งได้ ${P} คนพอดี ต้องต่อโต๊ะกี่ตัว` : `ต่อโต๊ะ ${N} ตัว นั่งได้กี่คน`,
      hint: st => !st.ready ? 'กด “ต่อโต๊ะ”' : lv === 2 ? `2 × n + 2 = ${P} → n = (${P} − 2) ÷ 2` : `2 × ${N} + 2`,
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), w = 62, x0 = 300 - st.n * w / 2, y0 = 110;
        for (let i = 0; i < st.n; i++) s += `<rect class="${J && i === st.n - 1 ? 'k5-in' : ''}" x="${x0 + i * w}" y="${y0}" width="${w}" height="46" fill="#E7C9A0" stroke="#8A5A1E" stroke-width="2.5"/>`;
        const chair = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#5B9BE0" stroke="#245A9C" stroke-width="2"/>`; for (let i = 0; i < st.n; i++) s += chair(x0 + i * w + w / 2, y0 - 16) + chair(x0 + i * w + w / 2, y0 + 62); s += chair(x0 - 16, y0 + 23) + chair(x0 + st.n * w + 16, y0 + 23);
        s += `<rect x="120" y="200" width="360" height="60" rx="10" fill="#F6FAFF" stroke="#9DB6D2"/>` + ad1T(170, 224, 'โต๊ะ', { s: 13, c: '#245A9C', th: 1 }) + ad1T(170, 250, 'เก้าอี้', { s: 13, c: '#245A9C', th: 1 }); [1, 2, 3, 4].forEach((n, i) => { s += ad1T(240 + i * 54, 224, n, { s: 15, c: n <= st.n ? '#1C2D48' : '#C7D6E6' }) + ad1T(240 + i * 54, 250, n <= st.n ? ch(n) : '?', { s: 15, c: n <= st.n ? '#1E9C70' : '#C7D6E6' }); });
        if (!st.ready) s += bvlBtn('add', 150, 270, 150, 42, 'ต่อโต๊ะ +1', '#3D7CC9', 15) + bvlBtn('sep', 310, 270, 150, 42, 'วางโต๊ะแยก', '#8A7FC4', 15);
        else s += ad1T(300, 296, 'เพิ่มโต๊ะ 1 ตัว เก้าอี้เพิ่ม 2 ตัว → 2 × n + 2', { s: 14, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'sep') return { bad: 'โจทย์ให้ต่อโต๊ะติดกันเป็นแถวยาว ด้านที่ติดกันจะนั่งไม่ได้' }; st.n++; k5Mk(st); sfx.pop && sfx.pop(st.n + 4); if (st.n === 4) st.ready = true; },
      key: () => 'add', solve(st) { st.n = 4; st.ready = true; },
      steps: [lv === 2 ? k6O(Tn, [P / 4, Tn + 1, P / 2]) : k6O(ch(N), [4 * N, 2 * N, ch(N) + 2])], dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! (${P} − 2) ÷ 2 = ${Tn} ตัว` : `ถูกต้อง! 2 × ${N} + 2 = ${ch(N)} คน` }; }
});
k6Wrap(K6S_KINDS);

/* ด่าน 791–795 */
k6Attach([[791, 'c6sTrain', 'รถไฟตัวเลข'], [792, 'c6sDiff', 'ผลต่างเป็นแบบรูป'], [793, 'c6sGrow', 'ก้อนหิมะแตกตัว'], [794, 'c6sStick', 'ไม้ขีดต่อรูป'], [795, 'c6sTable', 'ต่อโต๊ะนับเก้าอี้']], LESSONS_P6C5);
