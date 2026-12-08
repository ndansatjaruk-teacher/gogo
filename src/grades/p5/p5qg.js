/* =========================================================
   v420 แบบฝึกหัดเสริม ป.5 บทที่ 3 การนำเสนอข้อมูล (ด่าน 571–582) · Q.addPlay · คำนำหน้า k5g · ชนิดเกม c5g* · ข้อมูลสมมติทั้งหมด
   k5gChart() แผนภูมิแท่ง (ชุดเดียว / เปรียบเทียบ 2–3 ชุด / ย่นระยะ ⌇) · k5gLine() กราฟเส้น · แตะแท่ง/จุด/ช่วงได้
   571 c5gBreak     แท่งสูงพอ ๆ กัน → เลือกจุดเริ่มแกนเพื่อย่นระยะ (0 ดูยาก · สูงเกินแท่งหาย) → ความหมาย ⌇ → อ่านค่า
   572 c5gReadBreak แตะแท่งที่ถาม เส้นประวิ่งไปแกน → อ่านค่า → มากสุดกับน้อยสุดต่างกัน
   573 c5gDouble    ใช้คำอธิบายสัญลักษณ์ แตะแท่งของกลุ่มที่ถาม → ค่า → กลุ่มไหนมากกว่า
   574 c5gReadDouble แตะสองแท่งที่ต้องใช้ (ผลต่าง / ผลรวม) → คำตอบ (ระดับยาก 3 ชุด)
   575 c5gReadDblBreak แผนภูมิเปรียบเทียบย่นระยะ: แตะทุกกลุ่มที่สีหนึ่งสูงกว่าอีกสี → ผลต่าง
   576 c5gDrawBreak / 577 c5gDrawDouble  สร้างแผนภูมิจากตาราง: เลือกจุดเริ่มแกน / แตะระดับความสูงของแต่ละแท่ง
   578 c5gLine      แตะจุดของเดือนที่ถาม → ค่า → เพิ่ม/ลดกี่
   579 c5gDrawLine  แตะจุดตัดบนตารางทีละเดือน เส้นต่อให้เอง → ช่วงที่เพิ่มมากสุด
   580 c5gLineWord  แตะช่วงที่ลดลง (เพิ่มขึ้น) มากที่สุด → เท่าใด → โจทย์ต่อ
   581 c5gBreakWord / 582 c5gMulti  โจทย์จากแผนภูมิย่นระยะ / เปรียบเทียบ: แตะแท่งที่ต้องใช้ทั้งหมด แล้วคิดทีละขั้น
   ไฟล์นี้อยู่หลัง p5qe.js
   ========================================================= */
const K5G_C = ['#7B5CD6', '#F2994A', '#2FB7A4'];
const K5G_M = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.'];
const K5G_D = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสฯ', 'ศุกร์'];
const k5gNames = n => shuffle(['ฟ้าใส', 'ภูผา', 'ใบเตย', 'ต้นกล้า', 'น้ำหวาน', 'ดาวเหนือ', 'ข้าวหอม', 'ทะเล']).slice(0, n);
/* แผนภูมิแท่ง: o = { cats, ser: [{ name, c, vals }], base, top, step, title, unit, x0, y0, W, H, tap, hl(i, j), grow: [i, j], guide: [i, j], cur, slots: [i, j] } */
function k5gChart(o) { const C = o.cats, S = o.ser, n = C.length, m = S.length, x0 = o.x0 || 74, y0 = o.y0 || 62, W = o.W || 320, H = o.H || 178, base = o.base || 0, top = o.top, step = o.step, brk = base > 0, Z = brk ? 22 : 0, yA = y0 + H + Z;
  const Y = v => y0 + H - (Math.max(base, Math.min(top, v)) - base) / (top - base) * H, gw = W / n, bw = Math.min(m > 1 ? 24 : 34, gw * .74 / m), bx = (i, j) => x0 + gw * i + gw / 2 + (j - (m - 1) / 2) * bw;
  let s = `<rect x="${x0 - 62}" y="${y0 - 40}" width="${W + 76}" height="${yA - y0 + (m > 1 ? 90 : 68)}" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + ad1T(x0 + W / 2 - 14, y0 - 22, o.title || '', { s: 13, c: '#5B3FB8', th: 1 }) + ad1T(x0 - 56, y0 - 22, o.unit || '', { s: 11, c: '#8E86B5', th: 1, a: 'start' });
  for (let v = base; v <= top + 1e-9; v += step) s += `<path d="M${x0} ${Y(v).toFixed(1)} H${x0 + W}" stroke="#EEE8F7" stroke-width="1.5"/>` + ad1T(x0 - 7, (Y(v) + 4).toFixed(1), fmt(v), { s: 11, c: '#6A55D6', a: 'end' });
  if (brk) s += ad1T(x0 - 7, yA + 4, '0', { s: 11, c: '#6A55D6', a: 'end' });
  for (let i = 0; i < n; i++) { for (let j = 0; j < m; j++) { const v = o.cur ? o.cur[j][i] : S[j].vals[i], x = bx(i, j) - bw / 2, hl = o.hl && o.hl(i, j), gr = o.grow && o.grow[0] === i && o.grow[1] === j;
      const bar = v == null ? '' : `<g class="${gr ? 'k5-grow' : ''}"><rect x="${x.toFixed(1)}" y="${Y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(yA - Y(v)).toFixed(1)}" fill="${S[j].c}" stroke="${hl ? '#E5A92E' : '#4A3F7A'}" stroke-width="${hl ? 3.5 : 1.4}"/>${brk ? `<path d="M${x.toFixed(1)} ${y0 + H + 9} l${bw.toFixed(1)} -4 M${x.toFixed(1)} ${y0 + H + 15} l${bw.toFixed(1)} -4" stroke="#fff" stroke-width="2.4"/>` : ''}</g>` + (o.vals ? ad1T((x + bw / 2).toFixed(1), (Y(v) - 5).toFixed(1), fmt(v), { s: 10, c: '#4A3F7A' }) : '');
      s += o.tap && !o.grpTap ? `<g data-t="${o.tap}${i}_${j}" class="ad1-tap"><rect x="${(x - 3).toFixed(1)}" y="${y0 - 4}" width="${(bw + 6).toFixed(1)}" height="${yA - y0 + 4}" fill="transparent"/>${bar}</g>` : bar;
      if (o.slots && o.slots[0] === i && o.slots[1] === j) for (let v2 = base + step, k = 1; v2 <= top + 1e-9; v2 += step, k++) s += `<g data-t="L${k}" class="ad1-tap"><rect x="${(x - 6).toFixed(1)}" y="${(Y(v2) - 7).toFixed(1)}" width="${(bw + 12).toFixed(1)}" height="14" rx="5" fill="#FFF1C9" stroke="#E5A92E" stroke-width="1.6" stroke-dasharray="3 2"/></g>`; }
    if (o.tap && o.grpTap) s += `<g data-t="${o.tap}${i}_0" class="ad1-tap"><rect x="${(x0 + gw * i + 4).toFixed(1)}" y="${y0 - 4}" width="${(gw - 8).toFixed(1)}" height="${yA - y0 + 26}" rx="8" fill="${o.hl && o.hl(i, 0) ? 'rgba(255,224,138,.35)' : 'transparent'}"/></g>`;
    s += ad1T((x0 + gw * i + gw / 2).toFixed(1), yA + 18, C[i], { s: n > 5 ? 11 : 12, c: '#2B2550', th: 1 }); }
  s += `<path d="M${x0} ${y0 - 8} V${brk ? y0 + H + 3 : yA}${brk ? ` l-7 4 l14 5 l-7 4 V${yA}` : ''} H${x0 + W + 6}" fill="none" stroke="#4A3F7A" stroke-width="2.4"/>`;
  if (o.guide) { const [i, j] = o.guide, v = S[j].vals[i]; s += `<path d="M${x0} ${Y(v).toFixed(1)} H${bx(i, j).toFixed(1)}" stroke="#E5487A" stroke-width="2.2" stroke-dasharray="5 4"/><circle cx="${x0}" cy="${Y(v).toFixed(1)}" r="4" fill="#E5487A"/>`; }
  if (m > 1) { const lw = 92, lx0 = x0 + W / 2 - 14 - (m * lw) / 2; S.forEach((sr, j) => { s += `<rect x="${lx0 + j * lw}" y="${yA + 30}" width="14" height="14" rx="3" fill="${sr.c}" stroke="#4A3F7A" stroke-width="1.2"/>` + ad1T(lx0 + j * lw + 19, yA + 42, sr.name, { s: 12, c: '#2B2550', th: 1, a: 'start' }); }); }
  return s; }
/* กราฟเส้น: o = { cats, vals, base, top, step, title, unit, n (จุดที่วาดแล้ว), tapP, tapS, hlP, hlS, guide, col (คอลัมน์ที่กำลังลงจุด) } */
function k5gLine(o) { const C = o.cats, V = o.vals, n = C.length, x0 = o.x0 || 74, y0 = o.y0 || 62, W = o.W || 330, H = o.H || 196, base = o.base || 0, top = o.top, step = o.step, brk = base > 0, Z = brk ? 22 : 0, yA = y0 + H + Z, gw = W / n, X = i => x0 + gw * i + gw / 2, Y = v => y0 + H - (Math.max(base, Math.min(top, v)) - base) / (top - base) * H, N = o.n == null ? n : o.n;
  let s = `<rect x="${x0 - 62}" y="${y0 - 40}" width="${W + 76}" height="${yA - y0 + 64}" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + ad1T(x0 + W / 2 - 14, y0 - 22, o.title || '', { s: 13, c: '#5B3FB8', th: 1 }) + ad1T(x0 - 56, y0 - 22, o.unit || '', { s: 11, c: '#8E86B5', th: 1, a: 'start' });
  for (let v = base; v <= top + 1e-9; v += step) s += `<path d="M${x0} ${Y(v).toFixed(1)} H${x0 + W}" stroke="#EEE8F7" stroke-width="1.5"/>` + ad1T(x0 - 7, (Y(v) + 4).toFixed(1), fmt(v), { s: 11, c: '#6A55D6', a: 'end' });
  for (let i = 0; i < n; i++) s += `<path d="M${X(i).toFixed(1)} ${y0} V${yA}" stroke="#F3EEFA" stroke-width="1.5"/>` + ad1T(X(i).toFixed(1), yA + 18, C[i], { s: 12, c: '#2B2550', th: 1 });
  if (brk) s += ad1T(x0 - 7, yA + 4, '0', { s: 11, c: '#6A55D6', a: 'end' });
  s += `<path d="M${x0} ${y0 - 8} V${brk ? y0 + H + 3 : yA}${brk ? ` l-7 4 l14 5 l-7 4 V${yA}` : ''} H${x0 + W + 6}" fill="none" stroke="#4A3F7A" stroke-width="2.4"/>`;
  for (let i = 0; i < N - 1; i++) { const hl = o.hlS && o.hlS(i); s += (o.tapS ? `<g data-t="s${i}" class="ad1-tap"><path d="M${X(i).toFixed(1)} ${Y(V[i]).toFixed(1)} L${X(i + 1).toFixed(1)} ${Y(V[i + 1]).toFixed(1)}" stroke="transparent" stroke-width="26" stroke-linecap="round"/>` : '') + `<path class="${o.grow === i + 1 ? 'k5-fade' : ''}" d="M${X(i).toFixed(1)} ${Y(V[i]).toFixed(1)} L${X(i + 1).toFixed(1)} ${Y(V[i + 1]).toFixed(1)}" stroke="${hl ? '#E5A92E' : '#E5487A'}" stroke-width="${hl ? 6 : 3.2}" stroke-linecap="round" style="${o.grow === i + 1 ? 'animation-direction:reverse' : ''}"/>` + (o.tapS ? '</g>' : ''); }
  for (let i = 0; i < N; i++) { const hl = o.hlP && o.hlP(i), dot = `<circle class="${o.grow === i ? 'k5-pop' : ''}" cx="${X(i).toFixed(1)}" cy="${Y(V[i]).toFixed(1)}" r="${hl ? 8 : 6}" fill="${hl ? '#FFE08A' : '#fff'}" stroke="${hl ? '#E5A92E' : '#E5487A'}" stroke-width="3"/>`; s += o.tapP ? `<g data-t="p${i}" class="ad1-tap"><circle cx="${X(i).toFixed(1)}" cy="${Y(V[i]).toFixed(1)}" r="18" fill="transparent"/>${dot}</g>` : dot; }
  if (o.guide != null) { const i = o.guide; s += `<path d="M${x0} ${Y(V[i]).toFixed(1)} H${X(i).toFixed(1)} M${X(i).toFixed(1)} ${Y(V[i]).toFixed(1)} V${yA}" stroke="#2F7BD0" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${x0}" cy="${Y(V[i]).toFixed(1)}" r="4" fill="#2F7BD0"/>`; }
  if (o.col != null) for (let v = base + step, k = 1; v <= top + 1e-9; v += step, k++) s += `<g data-t="d${k}" class="ad1-tap"><circle cx="${X(o.col).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="9" fill="#FFF1C9" stroke="#E5A92E" stroke-width="1.8"/></g>`;
  return s; }
/* ชุดข้อมูลสมมติ */
const k5gSingle = lv => { const T = pick([['ส่วนสูงของนักเรียน 5 คน (ข้อมูลสมมติ)', 'เซนติเมตร', 'h'], ['นักท่องเที่ยวถ้ำในแต่ละวัน (ข้อมูลสมมติ)', 'คน', 'v'], ['คริสตัลที่ขุดได้ในแต่ละเดือน (ข้อมูลสมมติ)', 'ก้อน', 'c']]), step = lv === 2 ? 10 : 5;
  const B = T[2] === 'h' ? rnd(12, 13) * 10 : T[2] === 'v' ? rnd(20, 40) * 10 : rnd(30, 60) * 10, base = step === 10 ? Math.floor(B / 50) * 50 : B, cats = T[2] === 'h' ? k5gNames(5) : T[2] === 'v' ? K5G_D : K5G_M.slice(0, 5);
  let vals; for (let t = 0; t < 99; t++) { vals = cats.map(() => base + step * rnd(1, 6)); if (new Set(vals).size >= 4) break; } return { title: T[0], unit: T[1], cats, ser: [{ name: '', c: K5G_C[0], vals }], base, top: base + step * 7, step, U: T[2] === 'h' ? 'เซนติเมตร' : T[1] }; };
const k5gDoubleD = (lv, brk) => { const m = lv === 2 && !brk ? 3 : 2, T = pick([['นักเรียนที่มาเที่ยวถ้ำ แยกชาย หญิง (ข้อมูลสมมติ)', ['ป.3', 'ป.4', 'ป.5', 'ป.6'], ['ชาย', 'หญิง', 'ครู'], 'คน'], ['คริสตัลที่ขุดได้ ปี 2567 กับ 2568 (ข้อมูลสมมติ)', ['ถ้ำ ก', 'ถ้ำ ข', 'ถ้ำ ค', 'ถ้ำ ง'], ['ปี 2567', 'ปี 2568', 'ปี 2569'], 'ก้อน'], ['ค้างคาวที่นับได้ ตอนเช้า ตอนเย็น (ข้อมูลสมมติ)', ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสฯ'], ['ตอนเช้า', 'ตอนเย็น', 'ตอนดึก'], 'ตัว']]);
  const step = brk ? (lv === 2 ? 10 : 5) : 5, base = brk ? rnd(10, 30) * 10 : 0, top = brk ? base + step * 7 : 50;
  const ser = range(0, m - 1).map(j => ({ name: T[2][j], c: K5G_C[j], vals: T[1].map(() => brk ? base + step * rnd(1, 6) : 5 * rnd(1, 9)) }));
  for (let i = 0; i < 4; i++) if (ser[0].vals[i] === ser[1].vals[i]) ser[1].vals[i] += ser[1].vals[i] + step <= top - step ? step : -step;
  return { title: T[0], unit: T[3], cats: T[1], ser, base, top, step, U: T[3] }; };
const k5gLineD = lv => { if (lv === 0) { const vals = K5G_M.slice(0, 6).map(() => 5 * rnd(2, 9)); for (let i = 1; i < 6; i++) if (vals[i] === vals[i - 1]) vals[i] += vals[i] < 45 ? 5 : -5; return { title: 'หนังสือที่ห้องสมุดถ้ำได้รับบริจาค (ข้อมูลสมมติ)', unit: 'เล่ม', cats: K5G_M.slice(0, 6), vals, base: 0, top: 50, step: 5, U: 'เล่ม' }; }
  const vals = K5G_M.slice(0, 6).map(() => 20 + 2 * rnd(1, 7)); for (let i = 1; i < 6; i++) if (vals[i] === vals[i - 1]) vals[i] += vals[i] < 34 ? 2 : -2; return { title: 'อุณหภูมิในถ้ำตอนเที่ยง (ข้อมูลสมมติ)', unit: 'องศาเซลเซียส', cats: K5G_M.slice(0, 6), vals, base: 20, top: 36, step: 2, U: 'องศา' }; };
const k5gNum = (ans, cand) => k5eO(fmt(ans), cand.filter(v => Number.isInteger(v) && v >= 0 && v !== ans).map(fmt));

Object.assign(AD1_GEN, Object.fromEntries(['c5gBreak', 'c5gReadBreak', 'c5gDouble', 'c5gReadDouble', 'c5gReadDblBreak', 'c5gDrawBreak', 'c5gDrawDouble', 'c5gLine', 'c5gDrawLine', 'c5gLineWord', 'c5gBreakWord', 'c5gMulti'].map(k => [k, i => [i, 0, i % 3]])));

/* แตะแท่งให้ครบตามเงื่อนไข (ใช้ร่วม 572 573 574 575 581 582) · need = รายการ [i, j] ที่ต้องแตะ (any order) · grp = แตะทั้งกลุ่ม */
function k5gPick(D, o) { const need = o.need, key = (i, j) => o.grp ? `b${i}_0` : `b${i}_${j}`, isN = (i, j) => need.some(([a, b]) => a === i && (o.grp || b === j));
  return { ready: false, init(st) { st.u = []; },
    ask: st => !st.ready ? `${o.ask} (${st.u.length}/${need.length})` : st.done ? o.doneAsk : o.qs[st.step],
    hint: st => !st.ready ? o.hint : o.hs[st.step],
    draw(st) { let s = k5Bg({ gem: false }); const on = (i, j) => st.u.some(([a, b]) => a === i && (o.grp || b === j));
      s += k5gChart({ ...D, x0: 74, W: o.W || 330, tap: st.ready ? '' : 'b', grpTap: !!o.grp, hl: (i, j) => on(i, j), guide: st.ready && o.guide ? o.guide : null, vals: !!o.vals });
      s += k5Card(o.W ? 74 + o.W + 26 : 430, 40, o.W ? 600 - (74 + o.W + 26) - 12 : 158, 272, '#C9B4F2', '#FBF8FF');
      const px = o.W ? 74 + o.W + 26 + (600 - (74 + o.W + 26) - 12) / 2 : 509; (o.panel ? o.panel(st) : []).forEach((t, k) => { s += k5Line(px, 76 + k * 30, t, 14.5, k === 0 ? '#5B3FB8' : '#2B2550'); });
      return s; },
    tap(id, st) { if (st.ready) return; const [i, j] = id.slice(1).split('_').map(Number); if (st.u.some(([a, b]) => a === i && (o.grp || b === j))) return; if (!isN(i, j)) return { bad: o.bad(i, j) }; st.u.push([i, o.grp ? 0 : j]); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 2); if (st.u.length === need.length) st.ready = true; },
    key: st => { const n = need.find(([a, b]) => !st.u.some(([c, d]) => c === a && (o.grp || d === b))); return key(n[0], n[1]); }, solve(st) { st.u = need.map(([a, b]) => [a, o.grp ? 0 : b]); st.ready = true; },
    steps: o.steps, dots: () => [], doneMsg: () => o.msg }; }

Object.assign(AD1_GAMES, {
  /* 571 ย่นระยะ: เลือกจุดเริ่มแกน */
  c5gBreak: (_i, _b, _m, r) => { const lv = r.lv || 0, D = k5gSingle(lv), mn = Math.min(...D.ser[0].vals), B = D.base, top = D.top, step = D.step, i0 = rnd(0, 4), v0 = D.ser[0].vals[i0], hi = Math.ceil(top / 50) * 50;
    const C = shuffle([['s0', 0], ['sB', B], ['sH', mn + step]]);
    return { ready: false, init(st) { st.b = false; },
      ask: st => !st.b ? 'แท่งสูงพอ ๆ กัน ดูความต่างยาก — ถ้าจะย่นระยะ แกนตั้งควรเริ่มที่เท่าใด แตะป้าย' : st.done ? `แท่งของ${D.cats[i0]} = ${fmt(v0)} ${D.U}` : st.step === 0 ? 'สัญลักษณ์ ⌇ บนแกนตั้งหมายความว่าอย่างไร' : `แท่งของ${D.cats[i0]}มีค่าเท่าใด`,
      hint: st => !st.b ? `ค่าน้อยที่สุดคือ ${fmt(mn)} ต้องเริ่มต่ำกว่านั้นแต่ไม่ใช่ 0` : st.step === 0 ? `ช่วง 0 ถึง ${fmt(B)} ไม่มีข้อมูล จึงตัดออก` : 'ไล่ระดับจากยอดแท่งไปที่แกนตั้ง',
      draw(st) { let s = k5Bg({ gem: false }) + k5gChart(st.b ? { ...D, grow: k5J(st) ? [0, 0] : null, guide: st.ready && st.step > 0 ? [i0, 0] : null, hl: (i) => st.ready && i === i0 } : { ...D, base: 0, top: hi, step: hi / 5 }), J = k5J(st);
        s += k5Card(430, 40, 158, 272, '#C9B4F2', '#FBF8FF') + ad1T(509, 68, 'แกนเริ่มที่', { s: 15, c: '#6A55D6', th: 1 });
        if (!st.b) C.forEach(([id, v], q) => { s += `<g data-t="${id}" class="ad1-tap">${k5Card(446, 84 + q * 72, 126, 58, '#7B5CD6', '#F4EEFF')}${ad1T(509, 120 + q * 72, fmt(v), { s: 22, c: '#5B3FB8' })}</g>`; });
        else s += ad1T(509, 120, fmt(B), { s: 30, c: '#1E9C70' }) + k5Line(509, 170, 'มีรอยหยัก ⌇', 15, '#C2185B') + k5Line(509, 200, `ระหว่าง 0 ถึง ${fmt(B)}`, 14, '#6A55D6') + (st.ready && st.step > 0 ? k5Line(509, 260, `${D.cats[i0]} = ${st.done ? fmt(v0) : '?'}`, 16, '#1E9C70') : '');
        return s; },
      tap(id, st) { if (st.b) return; if (id === 's0') return { bad: 'เริ่มที่ 0 แท่งสูงพอ ๆ กัน ดูความต่างยาก — ต้องย่นระยะ' }; if (id === 'sH') return { bad: `ค่าน้อยที่สุดคือ ${fmt(mn)} ถ้าแกนเริ่มที่ ${fmt(mn + step)} แท่งนั้นจะหายไป` }; st.b = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'sB', solve(st) { st.b = true; st.ready = true; },
      steps: [k5eO(`ย่นระยะ ตัดช่วง 0 ถึง ${fmt(B)} ออก`, ['แท่งนั้นมีค่าเป็น 0', 'ข้อมูลบางส่วนหายไป', `ทุกแท่งมีค่าน้อยกว่า ${fmt(B)}`]), k5gNum(v0, [v0 + step, v0 - step, v0 - B, v0 + step / 5])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ย่นระยะ 0 ถึง ${fmt(B)} ทำให้เห็นความต่างชัดขึ้น · ${D.cats[i0]} = ${fmt(v0)}` }; },

  /* 572 อ่านแผนภูมิย่นระยะ */
  c5gReadBreak: (_i, _b, _m, r) => { const lv = r.lv || 0, D = k5gSingle(lv), V = D.ser[0].vals, i0 = rnd(0, 4), mx = Math.max(...V), mn = Math.min(...V), iM = V.indexOf(mx), im = V.indexOf(mn), q2 = lv === 2 ? 'sum' : 'diff', j2 = (i0 + rnd(1, 4)) % 5;
    return k5gPick(D, { need: [[i0, 0]], ask: `แตะแท่งของ${D.cats[i0]}`, hint: `หาชื่อ${D.cats[i0]}ใต้แกนนอน`, guide: [i0, 0],
      bad: i => `นั่นคือแท่งของ${D.cats[i]} — หา${D.cats[i0]}ใต้แกนนอน`, qs: [`${D.cats[i0]}มีค่าเท่าใด`, q2 === 'sum' ? `${D.cats[i0]}กับ${D.cats[j2]}รวมกันเท่าใด` : 'ค่าที่มากที่สุดกับน้อยที่สุดต่างกันเท่าใด'], doneAsk: q2 === 'sum' ? `รวม ${fmt(V[i0] + V[j2])} ${D.U}` : `ต่างกัน ${fmt(mx - mn)} ${D.U}`,
      hs: ['ไล่เส้นประไปที่แกนตั้ง ดูว่าตรงกับตัวเลขใด (ไม่ใช่นับจาก 0 ใหม่)', q2 === 'sum' ? `${fmt(V[i0])} + ${fmt(V[j2])}` : `มากสุด ${D.cats[iM]} ${fmt(mx)} น้อยสุด ${D.cats[im]} ${fmt(mn)}`],
      panel: st => st.ready ? [D.cats[i0], `= ${st.step > 0 || st.done ? fmt(V[i0]) : '?'} ${D.U}`] : ['แตะแท่ง', D.cats[i0]],
      steps: [k5gNum(V[i0], [V[i0] - D.base, V[i0] + D.step, V[i0] - D.step]), q2 === 'sum' ? k5gNum(V[i0] + V[j2], [V[i0] + V[j2] - 2 * D.base, V[i0] + V[j2] + D.step, Math.abs(V[i0] - V[j2])]) : k5gNum(mx - mn, [mx + mn, mx - mn + D.step, mx - D.base])],
      msg: `ถูกต้อง! ${D.cats[i0]} = ${fmt(V[i0])} ${D.U}` }); },

  /* 573 แผนภูมิแท่งเปรียบเทียบ: ใช้คำอธิบายสัญลักษณ์ */
  c5gDouble: (_i, _b, _m, r) => { const D = k5gDoubleD(0, false), i0 = rnd(0, 3), j0 = rnd(0, 1), v = D.ser[j0].vals[i0], w = D.ser[1 - j0].vals[i0], big = v > w ? D.ser[j0].name : D.ser[1 - j0].name;
    return k5gPick(D, { need: [[i0, j0]], ask: `แตะแท่งของ “${D.ser[j0].name}” ใน${D.cats[i0]}`, hint: `ดูคำอธิบายสัญลักษณ์: ${D.ser[j0].name} คือสี${j0 ? 'ส้ม' : 'ม่วง'}`, guide: [i0, j0],
      bad: (i, j) => i !== i0 ? `นั่นคือ${D.cats[i]} — หา${D.cats[i0]}ใต้แกนนอน` : `แท่งนี้คือ “${D.ser[j].name}” — ดูสีในคำอธิบายสัญลักษณ์`, qs: [`${D.ser[j0].name}ใน${D.cats[i0]}มีกี่${D.U}`, `ใน${D.cats[i0]} กลุ่มใดมากกว่า`], doneAsk: `ใน${D.cats[i0]} ${big}มากกว่า`,
      hs: ['ไล่เส้นประไปที่แกนตั้ง', `${D.ser[j0].name} ${fmt(v)} กับ ${D.ser[1 - j0].name} ${fmt(w)}`],
      panel: st => ['คำอธิบาย', `สีม่วง = ${D.ser[0].name}`, `สีส้ม = ${D.ser[1].name}`, ...(st.ready ? [`${D.ser[j0].name} ${D.cats[i0]}`, `= ${st.step > 0 || st.done ? fmt(v) : '?'}`] : [])],
      steps: [k5gNum(v, [w, v + 5, Math.abs(v - w) || v + 10]), k5eO(big, [v > w ? D.ser[1 - j0].name : D.ser[j0].name, 'เท่ากัน'])], msg: `ถูกต้อง! ${D.ser[j0].name}ใน${D.cats[i0]} = ${fmt(v)} ${D.U}` }); },

  /* 574 อ่านแผนภูมิเปรียบเทียบ: แตะสองแท่งที่ต้องใช้ */
  c5gReadDouble: (_i, _b, _m, r) => { const lv = r.lv || 0, D = k5gDoubleD(lv, false), m = D.ser.length;
    if (lv === 1) { const j = rnd(0, m - 1), [a, b] = shuffle(range(0, 3)).slice(0, 2), va = D.ser[j].vals[a], vb = D.ser[j].vals[b];
      return k5gPick(D, { need: [[a, j], [b, j]], ask: `${D.ser[j].name}ใน${D.cats[a]}และ${D.cats[b]}รวมกันเท่าใด — แตะสองแท่งที่ต้องใช้`, hint: `ใช้แท่งสีของ “${D.ser[j].name}” ใน${D.cats[a]}และ${D.cats[b]}`, bad: (i, jj) => jj !== j ? `แท่งนี้เป็นของ “${D.ser[jj].name}”` : `${D.cats[i]}ไม่ได้อยู่ในคำถาม`,
        qs: [`${D.ser[j].name}ใน${D.cats[a]}และ${D.cats[b]}รวมกันกี่${D.U}`], doneAsk: `รวม ${fmt(va + vb)} ${D.U}`, hs: [`${fmt(va)} + ${fmt(vb)}`], panel: st => ['คำอธิบาย', ...D.ser.map((s2, q) => `${['ม่วง', 'ส้ม', 'เขียว'][q]} = ${s2.name}`), ...(st.ready ? [`${fmt(va)} + ${fmt(vb)} = ?`] : [])],
        steps: [k5gNum(va + vb, [Math.abs(va - vb), va + vb + 5, va + vb - 5])], msg: `ถูกต้อง! ${fmt(va)} + ${fmt(vb)} = ${fmt(va + vb)} ${D.U}` }); }
    const i0 = rnd(0, 3), [j1, j2] = shuffle(range(0, m - 1)).slice(0, 2), v1 = D.ser[j1].vals[i0], v2 = D.ser[j2].vals[i0];
    return k5gPick(D, { need: [[i0, j1], [i0, j2]], ask: `ใน${D.cats[i0]} “${D.ser[j1].name}” กับ “${D.ser[j2].name}” ต่างกันเท่าใด — แตะสองแท่งที่ต้องใช้`, hint: `ทั้งสองแท่งอยู่ใน${D.cats[i0]}`, bad: (i, j) => i !== i0 ? `นั่นคือ${D.cats[i]}` : `แท่งนี้เป็นของ “${D.ser[j].name}” ไม่ได้อยู่ในคำถาม`,
      qs: [`ต่างกันกี่${D.U}`], doneAsk: `ต่างกัน ${fmt(Math.abs(v1 - v2))} ${D.U}`, hs: [`${fmt(Math.max(v1, v2))} − ${fmt(Math.min(v1, v2))}`], panel: st => ['คำอธิบาย', ...D.ser.map((s2, q) => `${['ม่วง', 'ส้ม', 'เขียว'][q]} = ${s2.name}`), ...(st.ready ? [`${fmt(Math.max(v1, v2))} − ${fmt(Math.min(v1, v2))} = ?`] : [])],
      steps: [k5gNum(Math.abs(v1 - v2), [v1 + v2, Math.abs(v1 - v2) + 5, Math.max(v1, v2)])], msg: `ถูกต้อง! ต่างกัน ${fmt(Math.abs(v1 - v2))} ${D.U}` }); },

  /* 575 แผนภูมิเปรียบเทียบย่นระยะ: แตะทุกกลุ่มที่สีหนึ่งสูงกว่า */
  c5gReadDblBreak: (_i, _b, _m, r) => { const lv = r.lv || 0, D = k5gDoubleD(lv, true), A = D.ser[0], B = D.ser[1]; let need = range(0, 3).filter(i => B.vals[i] > A.vals[i]);
    if (!need.length) { B.vals[0] = Math.min(D.top - D.step, A.vals[0] + D.step); need = [0]; } if (need.length === 4) { B.vals[3] = Math.max(D.base + D.step, A.vals[3] - D.step); need = [0, 1, 2]; }
    const i0 = pick(need), df = B.vals[i0] - A.vals[i0];
    return k5gPick(D, { grp: 1, need: need.map(i => [i, 0]), ask: `แตะทุกกลุ่มที่ “${B.name}” (สีส้ม) สูงกว่า “${A.name}” (สีม่วง)`, hint: 'ในแต่ละกลุ่ม เทียบยอดแท่งสีส้มกับสีม่วง', bad: i => `ใน${D.cats[i]} “${B.name}” ไม่ได้สูงกว่า`,
      qs: [`ใน${D.cats[i0]} “${B.name}” มากกว่า “${A.name}” กี่${D.U}`], doneAsk: `มากกว่า ${fmt(df)} ${D.U}`, hs: [`${fmt(B.vals[i0])} − ${fmt(A.vals[i0])} (อ่านจากแกนตั้ง ไม่นับจาก 0)`],
      panel: st => ['คำอธิบาย', `ม่วง = ${A.name}`, `ส้ม = ${B.name}`, `สีส้มสูงกว่า ${st.u.length} กลุ่ม`, ...(st.ready ? [`${D.cats[i0]}: ${fmt(B.vals[i0])} − ${fmt(A.vals[i0])}`] : [])],
      steps: [k5gNum(df, [B.vals[i0] - D.base, df + D.step, A.vals[i0] - D.base])], msg: `ถูกต้อง! ใน${D.cats[i0]} มากกว่า ${fmt(df)} ${D.U}` }); }
});

/* 576 / 577 สร้างแผนภูมิจากตาราง */
function k5gBuild(dbl, r) { const lv = r.lv || 0, D = dbl ? k5gDoubleD(lv === 2 ? 1 : 0, false) : k5gSingle(lv), m = dbl ? 2 : 1; if (dbl) D.ser = D.ser.slice(0, 2);
  const n = D.cats.length, ORD = range(0, n - 1).flatMap(i => range(0, m - 1).map(j => [i, j])), mn = Math.min(...D.ser[0].vals), C = shuffle([['s0', 0], ['sB', D.base], ['sH', mn + D.step]]), V = (i, j) => D.ser[j].vals[i];
  const maxI = range(0, n - 1).reduce((a, i) => V(i, 0) > V(a, 0) ? i : a, 0), tie = D.ser[0].vals.filter(v => v === V(maxI, 0)).length > 1, tot = dbl ? range(0, n - 1).map(i => V(i, 0) + V(i, 1)) : null, iT = dbl ? tot.indexOf(Math.max(...tot)) : 0, tieT = dbl ? tot.filter(v => v === tot[iT]).length > 1 : false;
  return { ready: false, init(st) { st.b = !!dbl; st.k = 0; },
    ask: st => !st.b ? 'สร้างแผนภูมิแท่งจากตาราง ข้อมูลอยู่ระหว่าง ' + fmt(mn) + ' ถึง ' + fmt(Math.max(...D.ser[0].vals)) + ' — แกนตั้งควรเริ่มที่เท่าใด' : !st.ready ? `แตะความสูงของแท่ง${dbl ? ` “${D.ser[ORD[st.k][1]].name}”` : ''} ${D.cats[ORD[st.k][0]]} = ${fmt(V(...ORD[st.k]))} (${st.k}/${ORD.length})` : st.done ? 'สร้างแผนภูมิเสร็จแล้ว' : dbl ? 'รวมสองกลุ่มแล้ว หมวดใดมากที่สุด' : `${D.cats[maxI]}มากกว่า${D.cats[ORD.length > 1 ? range(0, n - 1).reduce((a, i) => V(i, 0) < V(a, 0) ? i : a, 0) : 0]}กี่${D.U}`,
    hint: st => !st.b ? `ข้อมูลน้อยสุด ${fmt(mn)} — เริ่มแกนต่ำกว่านั้นและย่นระยะ` : !st.ready ? `หาเส้น ${fmt(V(...ORD[st.k]))} บนแกนตั้ง` : dbl ? `บวกสองแท่งในแต่ละหมวดแล้วเทียบ` : 'มากสุดลบน้อยสุด',
    draw(st) { let s = k5Bg({ gem: false }); const J = k5J(st);
      if (!st.b) { s += k5Card(24, 40, 396, 272, '#C9B4F2', '#FBF8FF') + ad1T(222, 84, 'แกนตั้งเริ่มที่', { s: 18, c: '#6A55D6', th: 1 }); C.forEach(([id, v], q) => { s += `<g data-t="${id}" class="ad1-tap">${k5Card(44 + q * 124, 120, 112, 80, '#7B5CD6', '#F4EEFF')}${ad1T(100 + q * 124, 170, fmt(v), { s: 26, c: '#5B3FB8' })}</g>`; }); s += k5Line(222, 252, 'ย่นระยะได้ ใช้สัญลักษณ์ ⌇', 15, '#8E86B5'); }
      else { const cur = range(0, m - 1).map(j => D.cats.map((_, i) => { const q = ORD.findIndex(([a, b]) => a === i && b === j); return q < st.k ? V(i, j) : null; })); s += k5gChart({ ...D, x0: 74, W: 330, cur, slots: st.ready ? null : ORD[st.k], grow: J && st.k ? ORD[st.k - 1] : null, hl: (i, j) => !st.ready && ORD[st.k][0] === i && ORD[st.k][1] === j }); }
      s += k5Card(430, 40, 158, 272, '#C9B4F2', '#FBF8FF') + ad1T(509, 66, 'ตาราง', { s: 15, c: '#6A55D6', th: 1 });
      if (dbl) s += `<rect x="512" y="78" width="12" height="12" fill="${K5G_C[0]}"/><rect x="556" y="78" width="12" height="12" fill="${K5G_C[1]}"/>`;
      D.cats.forEach((c, i) => { const y = (dbl ? 112 : 96) + i * (dbl ? 44 : 40); s += ad1T(442, y, c, { s: 14, c: '#2B2550', th: 1, a: 'start' }); range(0, m - 1).forEach(j => { const q = ORD.findIndex(([a, b]) => a === i && b === j), done = q < st.k && st.b; s += ad1T(dbl ? 518 + j * 44 : 560, y, fmt(V(i, j)), { s: 14, c: done ? '#1E9C70' : '#2B2550' }) + (done ? ad1T(dbl ? 534 + j * 44 : 582, y, '✓', { s: 11, c: '#1E9C70' }) : ''); }); });
      return s; },
    tap(id, st) { if (st.ready) return; if (!st.b) { if (id === 's0') return { bad: 'เริ่มที่ 0 แท่งจะสูงพอ ๆ กัน ดูความต่างยาก — ย่นระยะ' }; if (id === 'sH') return { bad: `ข้อมูลน้อยสุด ${fmt(mn)} ถ้าเริ่มที่ ${fmt(mn + D.step)} แท่งนั้นจะหายไป` }; st.b = true; k5Mk(st); sfx.pop && sfx.pop(4); return; }
      if (id[0] !== 'L') return; const lev = +id.slice(1), want = (V(...ORD[st.k]) - D.base) / D.step; if (lev !== want) return { bad: `${fmt(D.base + lev * D.step)} ยังไม่ใช่ — ต้องสูงถึง ${fmt(V(...ORD[st.k]))}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(Math.min(9, st.k + 2)); if (st.k === ORD.length) st.ready = true; },
    key: st => !st.b ? 'sB' : 'L' + (V(...ORD[st.k]) - D.base) / D.step, solve(st) { st.b = true; st.k = ORD.length; st.ready = true; },
    steps: dbl ? [k5eO(tieT ? 'มีสองหมวดเท่ากัน' : D.cats[iT], [...D.cats.filter((_, i) => i !== iT).slice(0, 3)])] : (() => { const mi = range(0, n - 1).reduce((a, i) => V(i, 0) < V(a, 0) ? i : a, 0), d = V(maxI, 0) - V(mi, 0); return [k5gNum(d, [d + D.step, V(maxI, 0) - D.base, V(maxI, 0) + V(mi, 0)])]; })(),
    dots: () => [], doneMsg: () => 'ถูกต้อง! สร้างแผนภูมิได้ครบทุกแท่ง' }; }

/* 578 / 579 / 580 กราฟเส้น */
function k5gLineG(kind, r) { const lv = r.lv || 0; let D, dif, best, up; for (let t = 0; t < 99; t++) { D = k5gLineD(lv); dif = D.vals.slice(1).map((v, i) => v - D.vals[i]); up = kind === 'read' ? true : rnd(0, 1) === 1; const S = dif.map(d => up ? d : -d), mx = Math.max(...S); if (mx > 0 && S.filter(d => d === mx).length === 1) { best = S.indexOf(mx); break; } }
  const V = D.vals, C = D.cats, i0 = rnd(0, 5), a = rnd(0, 3), b = a + rnd(1, 2), ch = V[b] - V[a], chS = ch > 0 ? `เพิ่มขึ้น ${ch}` : ch < 0 ? `ลดลง ${-ch}` : 'เท่าเดิม', seg = i => `${C[i]}–${C[i + 1]}`, mx = Math.max(...V), mn = Math.min(...V), word = up ? 'เพิ่มขึ้น' : 'ลดลง';
  if (kind === 'read') return { ready: false, init(st) {},
    ask: st => !st.ready ? `แตะจุดของเดือน${C[i0]}` : st.done ? `${C[a]} ถึง ${C[b]} ${chS} ${D.U}` : st.step === 0 ? `เดือน${C[i0]}เท่ากับเท่าใด` : `จาก${C[a]}ถึง${C[b]} เปลี่ยนแปลงอย่างไร`,
    hint: st => !st.ready ? `หาเดือน${C[i0]}ที่แกนนอน แล้วดูจุดบนเส้นตรงนั้น` : st.step === 0 ? 'ไล่เส้นประไปที่แกนตั้ง' : `${C[a]} = ${V[a]} , ${C[b]} = ${V[b]}`,
    draw(st) { return k5Bg({ gem: false }) + k5gLine({ ...D, x0: 74, W: 340, tapP: !st.ready, hlP: i => st.ready && i === i0, guide: st.ready ? i0 : null }) + k5Card(440, 40, 148, 272, '#C9B4F2', '#FBF8FF') + k5Line(514, 80, 'กราฟเส้น', 15, '#5B3FB8') + k5Line(514, 112, `หน่วย: ${D.U}`, 13, '#8E86B5') + (st.ready ? k5Line(514, 170, `${C[i0]} = ${st.step > 0 || st.done ? V[i0] : '?'}`, 17, '#2F7BD0') + (st.step > 0 ? k5Line(514, 224, `${C[a]} → ${C[b]}`, 15, '#C2185B') + k5Line(514, 252, `${V[a]} → ${V[b]}`, 15, '#C2185B') : '') : ''); },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (id[0] !== 'p' || i !== i0) return { bad: `นั่นคือจุดของเดือน${C[i]} — หาเดือน${C[i0]}` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(5); },
    key: () => 'p' + i0, solve(st) { st.ready = true; },
    steps: [k5gNum(V[i0], [V[i0] + D.step, V[i0] - D.step, V[i0] - D.base].filter(v => v > 0)), k5eO(chS, [ch > 0 ? `ลดลง ${ch}` : `เพิ่มขึ้น ${-ch || D.step}`, ch > 0 ? `เพิ่มขึ้น ${ch + D.step}` : `ลดลง ${-ch + D.step}`, `เพิ่มขึ้น ${V[b] + V[a]}`])], dots: () => [], doneMsg: () => `ถูกต้อง! ${C[a]} ${V[a]} → ${C[b]} ${V[b]} : ${chS}` };
  if (kind === 'draw') return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? `ลงจุดเดือน${C[st.k]} = ${V[st.k]} ${D.U} — แตะจุดบนเส้นของเดือน${C[st.k]}` : st.done ? `ช่วงที่${word}มากที่สุดคือ ${seg(best)}` : `ช่วงเดือนใด${word}มากที่สุด`,
    hint: st => !st.ready ? `หาเส้น ${V[st.k]} บนแกนตั้ง` : `ดูเส้นที่ชัน${up ? 'ขึ้น' : 'ลง'}มากที่สุด`,
    draw(st) { let s = k5Bg({ gem: false }) + k5gLine({ ...D, x0: 74, W: 340, n: st.k, col: st.ready ? null : st.k, grow: k5J(st) ? st.k - 1 : null, hlS: i => st.done && i === best }) + k5Card(440, 40, 148, 272, '#C9B4F2', '#FBF8FF') + ad1T(514, 66, 'ตาราง', { s: 15, c: '#6A55D6', th: 1 });
      C.forEach((c, i) => { s += ad1T(458, 100 + i * 34, c, { s: 15, c: '#2B2550', th: 1, a: 'start' }) + ad1T(560, 100 + i * 34, V[i], { s: 15, c: i < st.k ? '#1E9C70' : '#2B2550' }) + (i < st.k ? ad1T(578, 100 + i * 34, '✓', { s: 11, c: '#1E9C70' }) : ''); }); return s; },
    tap(id, st) { if (st.ready) return; const lev = +id.slice(1), want = (V[st.k] - D.base) / D.step; if (lev !== want) return { bad: `จุดนี้คือ ${D.base + lev * D.step} — ต้องลงที่ ${V[st.k]}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === C.length) st.ready = true; },
    key: st => 'd' + (V[st.k] - D.base) / D.step, solve(st) { st.k = C.length; st.ready = true; },
    steps: [k5eO(seg(best), shuffle(range(0, 4).filter(i => i !== best)).slice(0, 3).map(seg))], dots: () => [], doneMsg: () => `ถูกต้อง! ${seg(best)} ${word} ${Math.abs(dif[best])} ${D.U}` };
  return { ready: false, init(st) {},
    ask: st => !st.ready ? `แตะช่วงของเส้นที่${word}มากที่สุด` : st.done ? `มากสุดกับน้อยสุดต่างกัน ${mx - mn} ${D.U}` : st.step === 0 ? `ช่วง ${seg(best)} ${word}กี่${D.U}` : 'เดือนที่มากที่สุดกับน้อยที่สุดต่างกันเท่าใด',
    hint: st => !st.ready ? `เส้นที่ชัน${up ? 'ขึ้น' : 'ลง'}มากที่สุด` : st.step === 0 ? `${V[best]} กับ ${V[best + 1]}` : `มากสุด ${mx} น้อยสุด ${mn}`,
    draw(st) { return k5Bg({ gem: false }) + k5gLine({ ...D, x0: 74, W: 340, tapS: !st.ready, hlS: i => st.ready && i === best }) + k5Card(440, 40, 148, 272, '#C9B4F2', '#FBF8FF') + k5Line(514, 80, 'แตะเส้น', 15, '#5B3FB8') + k5Line(514, 106, `ที่${word}มากที่สุด`, 14, '#5B3FB8') + (st.ready ? k5Line(514, 170, seg(best), 16, '#C2185B') + k5Line(514, 200, `${V[best]} → ${V[best + 1]}`, 15, '#C2185B') + (st.step > 0 ? k5Line(514, 256, `มากสุด ${mx} น้อยสุด ${mn}`, 13, '#2F7BD0') : '') : ''); },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (id[0] !== 's') return; if (i !== best) return { bad: dif[i] * (up ? 1 : -1) <= 0 ? `ช่วง ${seg(i)} ไม่ได้${word}` : `ช่วง ${seg(i)} ${word} ${Math.abs(dif[i])} ยังมีช่วงที่${word}มากกว่า` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(5); },
    key: () => 's' + best, solve(st) { st.ready = true; },
    steps: [k5gNum(Math.abs(dif[best]), [Math.abs(dif[best]) + D.step, V[best], V[best + 1]]), k5gNum(mx - mn, [mx + mn, mx - mn + D.step, mx - D.base])], dots: () => [], doneMsg: () => `ถูกต้อง! ${seg(best)} ${word} ${Math.abs(dif[best])} · มากสุดกับน้อยสุดต่างกัน ${mx - mn}` }; }

Object.assign(AD1_GAMES, {
  c5gDrawBreak: (_i, _b, _m, r) => k5gBuild(false, r), c5gDrawDouble: (_i, _b, _m, r) => k5gBuild(true, r),
  c5gLine: (_i, _b, _m, r) => k5gLineG('read', r), c5gDrawLine: (_i, _b, _m, r) => k5gLineG('draw', r), c5gLineWord: (_i, _b, _m, r) => k5gLineG('word', r),

  /* 581 โจทย์จากแผนภูมิย่นระยะ */
  c5gBreakWord: (_i, _b, _m, r) => { const lv = r.lv || 0, D = k5gSingle(lv), V = D.ser[0].vals; let a = 0, b = 1; for (let t = 0; t < 50; t++) { [a, b] = shuffle(range(0, 4)).slice(0, 2); if (V[a] !== V[b]) break; } if (V[a] < V[b]) [a, b] = [b, a]; if (V[a] === V[b]) V[a] += D.step;
    const tot = V.reduce((x, y) => x + y, 0), q2 = lv === 2 ? 'tot' : 'two';
    return k5gPick(D, { need: [[a, 0], [b, 0]], ask: `${D.cats[a]}มากกว่า${D.cats[b]}กี่${D.U} — แตะสองแท่งที่ต้องใช้`, hint: `ใช้แท่งของ${D.cats[a]}และ${D.cats[b]}`, bad: i => `${D.cats[i]}ไม่ได้อยู่ในคำถาม`, vals: lv === 0,
      qs: [`${D.cats[a]}มากกว่า${D.cats[b]}กี่${D.U}`, q2 === 'tot' ? `ทั้ง 5 ${D.U === 'เซนติเมตร' ? 'คน' : 'แท่ง'}รวมกันเท่าใด` : `${D.cats[a]}กับ${D.cats[b]}รวมกันเท่าใด`], doneAsk: q2 === 'tot' ? `รวม ${fmt(tot)} ${D.U}` : `รวม ${fmt(V[a] + V[b])} ${D.U}`,
      hs: [`${fmt(V[a])} − ${fmt(V[b])} (อ่านค่าจากแกนตั้งที่ย่นระยะ)`, q2 === 'tot' ? V.map(fmt).join(' + ') : `${fmt(V[a])} + ${fmt(V[b])}`],
      panel: st => ['โจทย์', `${D.cats[a]} มากกว่า`, `${D.cats[b]} กี่${D.U}`, ...(st.ready ? [`${fmt(V[a])} − ${fmt(V[b])}`] : [])],
      steps: [k5gNum(V[a] - V[b], [V[a] - V[b] + D.step, V[a] - D.base, V[a] + V[b]]), q2 === 'tot' ? k5gNum(tot, [tot - 5 * D.base, tot + D.step, tot - D.step]) : k5gNum(V[a] + V[b], [V[a] + V[b] - 2 * D.base, V[a] - V[b], V[a] + V[b] + D.step])],
      msg: `ถูกต้อง! ${fmt(V[a])} − ${fmt(V[b])} = ${fmt(V[a] - V[b])} ${D.U}` }); },

  /* 582 โจทย์หลายขั้นจากแผนภูมิเปรียบเทียบ */
  c5gMulti: (_i, _b, _m, r) => { const lv = r.lv || 0, D = k5gDoubleD(lv === 2 ? 1 : 0, lv >= 1); D.ser = D.ser.slice(0, 2); const V = (i, j) => D.ser[j].vals[i]; let a = 0, b = 1, T = i => V(i, 0) + V(i, 1);
    for (let t = 0; t < 50; t++) { [a, b] = shuffle(range(0, 3)).slice(0, 2); if (T(a) !== T(b)) break; } if (T(a) < T(b)) [a, b] = [b, a]; if (T(a) === T(b)) D.ser[0].vals[a] += D.step;
    return k5gPick(D, { need: [[a, 0], [a, 1], [b, 0], [b, 1]], ask: `ทั้งสองกลุ่มรวมกัน ${D.cats[a]}มากกว่า${D.cats[b]}กี่${D.U} — แตะทุกแท่งที่ต้องใช้`, hint: `ใช้ทั้งสองแท่งใน${D.cats[a]}และใน${D.cats[b]}`, bad: i => `${D.cats[i]}ไม่ได้อยู่ในคำถาม`,
      qs: [`${D.cats[a]}รวมสองกลุ่มได้เท่าใด`, `${D.cats[b]}รวมสองกลุ่มได้เท่าใด`, `${D.cats[a]}มากกว่า${D.cats[b]}กี่${D.U}`], doneAsk: `มากกว่า ${fmt(T(a) - T(b))} ${D.U}`,
      hs: [`${fmt(V(a, 0))} + ${fmt(V(a, 1))}`, `${fmt(V(b, 0))} + ${fmt(V(b, 1))}`, `${fmt(T(a))} − ${fmt(T(b))}`],
      panel: st => ['คิดทีละขั้น', `① ${D.cats[a]} = ${st.ready && st.step > 0 ? fmt(T(a)) : '?'}`, `② ${D.cats[b]} = ${st.ready && st.step > 1 ? fmt(T(b)) : '?'}`, `③ ต่างกัน = ${st.done ? fmt(T(a) - T(b)) : '?'}`, '', `ม่วง = ${D.ser[0].name}`, `ส้ม = ${D.ser[1].name}`],
      steps: [k5gNum(T(a), [T(a) + D.step, Math.abs(V(a, 0) - V(a, 1)), T(a) - D.step]), k5gNum(T(b), [T(b) + D.step, Math.abs(V(b, 0) - V(b, 1)), T(b) - D.step]), k5gNum(T(a) - T(b), [T(a) + T(b), T(a) - T(b) + D.step, Math.abs(V(a, 0) - V(b, 0))])],
      msg: `ถูกต้อง! ${fmt(T(a))} − ${fmt(T(b))} = ${fmt(T(a) - T(b))} ${D.U}` }); }
});

/* ด่าน 571–582 */
[[571, 'c5gBreak', 'ย่นระยะแกนตั้ง'], [572, 'c5gReadBreak', 'อ่านแผนภูมิย่นระยะ'], [573, 'c5gDouble', 'คำอธิบายสัญลักษณ์'], [574, 'c5gReadDouble', 'แตะแท่งที่ต้องใช้'], [575, 'c5gReadDblBreak', 'สีไหนสูงกว่า'], [576, 'c5gDrawBreak', 'สร้างแผนภูมิย่นระยะ'], [577, 'c5gDrawDouble', 'สร้างแผนภูมิเปรียบเทียบ'], [578, 'c5gLine', 'อ่านกราฟเส้น'], [579, 'c5gDrawLine', 'ลงจุดกราฟเส้น'], [580, 'c5gLineWord', 'ช่วงไหนเปลี่ยนมากสุด'], [581, 'c5gBreakWord', 'โจทย์แผนภูมิย่นระยะ'], [582, 'c5gMulti', 'โจทย์หลายขั้น']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P5C3.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
