/* =========================================================
   v410 (ผู้ใช้ขอ: เกมเสริม ป.4 โจทย์เชาวน์ เน้นภาพ) แบบฝึกหัดเสริม ป.4 บทที่ 5 เวลา (ด่าน 491–498) · Q.addPlay · คำนำหน้า q4t · ชนิดเกม c4t*
   491 c4tSand   นาฬิกาทราย: 1 ใบ = 1 นาที = 60 วินาที — แตะปุ่มที่ถูก (60 ไม่ใช่ 100 / 10) เททรายทีละใบ: วินาที → นาที วินาที / นาที วินาที → วินาที
   492 c4tJump   คาราวานกระโดดบนเส้นเวลา +1 ชม. / +10 / +5 นาที จากเวลาเริ่มถึงเวลาถึง (ระดับ 3 ข้ามเที่ยงคืน) → ระยะเวลา → คิดเป็นนาที
   493 c4tCal    ปฏิทิน: แตะแถวที่ครบ 7 วัน (1 สัปดาห์) / 12 เดือน (1 ปี) → กี่สัปดาห์กี่วัน / กี่ปีกี่เดือน
   494 c4tRace   แข่งอูฐ: เวลาคนละหน่วย — แตะป้ายเปลี่ยนเป็นหน่วยเดียวกัน แล้วแตะอูฐจากเร็วไปช้า → เร็วกว่ากันเท่าไร
   495 c4tTable  ตารางเรียน: แตะทุกช่องของวิชาที่ถาม → สัปดาห์ละกี่คาบ → รวมเวลาเรียน
   496 c4tBus    ตารางเวลารถ: แตะป้ายขึ้นแล้วป้ายลง → ถึงกี่โมง → ใช้เวลาเท่าไร (ระดับ 3 รถไฟกลางคืนข้ามเที่ยงคืน)
   497 c4tPlan   วางกิจกรรมบนเส้นเวลาตามลำดับในโจทย์ → เสร็จกี่โมง
   498 c4tShow   แสดงวิธีทำโจทย์เวลา: เรียงการ์ด ถาม → บอก → ขั้นที่ 1 → ขั้นที่ 2 → ตอบ
   ใช้ j3tJump j3tD j3tOpt (p3jt.js) และ t3dotM (p3t.js) · ไฟล์นี้อยู่หลัง p4qo.js
   ========================================================= */
const q4tGlass = (x, y, full) => `<rect x="${x - 19}" y="${y - 36}" width="38" height="7" rx="3" fill="#8A5A1E"/><rect x="${x - 19}" y="${y + 29}" width="38" height="7" rx="3" fill="#8A5A1E"/><path d="M${x - 14} ${y - 29} L${x + 14} ${y - 29} L${x + 2} ${y} L${x + 14} ${y + 29} L${x - 14} ${y + 29} L${x - 2} ${y} Z" fill="#EEF7FC" stroke="#5C7A93" stroke-width="2"/>` + (full ? `<path d="M${x - 12} ${y + 27} L${x + 12} ${y + 27} L${x + 3} ${y + 6} L${x - 3} ${y + 6} Z" fill="#E8B866"/>` : `<path d="M${x - 11} ${y - 27} L${x + 11} ${y - 27} L${x + 2} ${y - 6} L${x - 2} ${y - 6} Z" fill="#F7E2B8" opacity=".5"/>`);
const q4tU = (v, F, big, small) => v >= F ? `${Math.floor(v / F)} ${big}${v % F ? ` ${v % F} ${small}` : ''}` : `${v} ${small}`;
const q4tUniq = (ans, L) => [ans, ...L.filter(x => x !== ans)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
const Q4T_SUB = ['คณิต', 'ไทย', 'อังกฤษ', 'วิทย์', 'สังคม', 'ศิลปะ', 'พละ', 'ดนตรี'], Q4T_DAY = ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์'];
const Q4T_STOP = ['บ่อน้ำ', 'ตลาด', 'เนินทราย', 'โอเอซิส', 'หอนาฬิกา', 'ปลายทาง'];

Object.assign(AD1_GEN, Object.fromEntries(['c4tSand', 'c4tJump', 'c4tCal', 'c4tRace', 'c4tTable', 'c4tBus', 'c4tPlan', 'c4tShow'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 491 นาฬิกาทราย */
  c4tSand(_i, _b, _m, r) { const lv = r.lv || 0, A = lv < 2, m = lv === 0 ? rnd(2, 4) : rnd(5, 8), s = rnd(5, 55), S = m * 60 + s, B = shuffle([60, 100, 10]);
    return { ready: false, init(st) { st.f = A ? 0 : m; st.c = A ? S : s; },
      ask: st => !st.ready ? (A ? `ทราย ${fmt(S)} วินาที เทใส่นาฬิกาทราย (1 ใบ = 1 นาที) ได้กี่ใบ — แตะปุ่มที่ถูกเพื่อเททีละใบ` : `${m} นาที ${s} วินาที เป็นกี่วินาที — แตะปุ่มที่ถูกเพื่อเทนาฬิกาทรายออกมานับทีละใบ`) : st.done ? (A ? `${fmt(S)} วินาที = ${m} นาที ${s} วินาที` : `${m} นาที ${s} วินาที = ${fmt(S)} วินาที`) : A ? `${fmt(S)} วินาที เท่ากับเท่าใด` : `${m} นาที ${s} วินาที เป็นกี่วินาที`,
      hint: st => !st.ready ? '1 นาที = 60 วินาที' : A ? `เทได้ ${m} ใบ เหลือ ${s} วินาที` : `${m} × 60 + ${s}`,
      draw(st) { let s2 = q4Bg({ cactus: false }); const X = i => 300 - (m - 1) * 31 + i * 62;
        for (let i = 0; i < m; i++) s2 += q4tGlass(X(i), 132, i < st.f) + (i < st.f ? ad1T(X(i), 190, '1 นาที', { s: 12, c: '#6B3E12', th: 1 }) : '');
        s2 += `<ellipse cx="300" cy="238" rx="${40 + Math.min(st.c, 400) / 8}" ry="16" fill="#E8C07A" stroke="#B5863F" stroke-width="2"/>` + qzTag(300, 230, `${A ? 'ทรายเหลือ' : 'นับได้'} ${fmt(st.c)} วินาที`, { s: 17, ...QZ_BLU, w: 240 });
        if (!st.ready) B.forEach((v, j) => { s2 += bvlBtn('b' + v, 40 + j * 180, 278, 160, 46, `1 ใบ = ${v} วินาที`, ['#2F7BC0', '#1E9C70', '#E5A92E'][j], 16); });
        return s2; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== 60) return { bad: `1 นาที = 60 วินาที (ไม่ใช่ ${v} วินาที)` };
        if (A) { st.c -= 60; st.f++; if (st.c < 60) st.ready = true; } else { st.f--; st.c += 60; if (st.f === 0) st.ready = true; } sfx.pop && sfx.pop(st.f % 8 + 2); },
      key: () => 'b60', solve(st) { st.f = A ? m : 0; st.c = A ? s : S; st.ready = true; },
      steps: [A ? { ans: `${m} นาที ${s} วินาที`, opts: shuffle(q4tUniq(`${m} นาที ${s} วินาที`, [`${Math.floor(S / 100)} นาที ${S % 100} วินาที`, `${m + 1} นาที ${s} วินาที`, `${m} นาที ${s + (s < 50 ? 10 : -10)} วินาที`])), wide: true } : { ans: fmt(S), opts: q4Opts(S, [m * 100 + s, S + 60, S - 60]), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${m} × 60 + ${s} = ${fmt(S)} วินาที` }; },

  /* 492 คาราวานบนเส้นเวลา */
  c4tJump(_i, _b, _m, r) { const lv = r.lv || 0, t0 = lv === 2 ? rnd(21, 22) * 60 + rnd(1, 11) * 5 : rnd(6, 13) * 60 + rnd(1, 11) * 5, d = lv === 0 ? rnd(14, 30) * 5 : lv === 1 ? rnd(30, 56) * 5 : rnd(20, 44) * 5, t1 = t0 + d;
    const J = j3tJump(t0, t1, { ch: [60, 10, 5] }), act = lv === 2 ? pick(['รถไฟกลางคืนข้ามทะเลทราย', 'คาราวานเดินทางตอนกลางคืน']) : pick(['คาราวานเดินทางไปตลาด', 'อบขนมปังในเตาดิน', 'ซ่อมกระโจม']);
    const naive = Math.abs((Math.floor(t1 / 60) - Math.floor(t0 / 60)) * 100 + (t1 % 60 - t0 % 60));
    return { ready: false, init: J.init,
      ask: st => !st.ready ? `${act} เริ่ม ${t3dotM(t0)} ถึง ${t3dotM(t1)} — แตะกระโดดบนเส้นเวลาให้ถึงพอดี` : st.done ? `ใช้เวลา ${j3tD(d)} = ${fmt(d)} นาที` : st.step === 0 ? 'ใช้เวลาเท่าใด' : `${j3tD(d)} คิดเป็นกี่นาที`,
      hint: st => !st.ready ? (t0 % 60 ? `กระโดดให้ถึงชั่วโมงเต็มก่อน (${t3dotM(t0 - t0 % 60 + 60)})` : 'กระโดดทีละชั่วโมงก่อน') + (lv === 2 ? ' · เลยเที่ยงคืน 24.00 น. คือ 00.00 น. ของวันใหม่' : '') : st.step === 0 ? `รวมช่วงที่กระโดด: ${st.J.map(([p, q]) => j3tD(q - p)).join(' + ')}` : `${Math.floor(d / 60)} × 60 + ${d % 60}`,
      draw: st => q4Bg({ cactus: false }) + qzTag(300, 50, `${act}  ${t3dotM(t0)} → ${t3dotM(t1)}`, { s: 16, ...QZ_BLU, w: 470, th: 1 }) + J.draw(st),
      tap: J.tap, key: J.key, solve: J.solve,
      steps: [j3tOpt(d, [d + 40, d - 40, naive].filter(v => v > 0 && v !== d), j3tD), { ans: fmt(d), opts: q4Opts(d, [Math.floor(d / 60) * 100 + d % 60, d + 60, d - 10].filter(v => v > 0 && v !== d)), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${t3dotM(t0)} ถึง ${t3dotM(t1)} ใช้เวลา ${j3tD(d)} = ${fmt(d)} นาที` }; },

  /* 493 ปฏิทิน: จัดกลุ่มแถว */
  c4tCal(_i, _b, _m, r) { const lv = r.lv || 0, G = lv === 2 ? 12 : 7, q = lv === 0 ? rnd(2, 3) : lv === 1 ? rnd(4, 6) : rnd(2, 4), rem = rnd(1, G - 1), N = q * G + rem, U = G === 7 ? 'สัปดาห์' : 'ปี', u = G === 7 ? 'วัน' : 'เดือน', rows = q + 1;
    const MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'], cw = G === 7 ? 56 : 38, ch = Math.min(38, 236 / rows), x0 = 300 - G * cw / 2 - 40, y0 = 76;
    const story = G === 7 ? `กระบองเพชรออกดอกภายใน ${N} วัน` : `คาราวานเดินทางรวม ${N} เดือน`, ans = `${q} ${U} ${rem} ${u}`;
    return { ready: false, init(st) { st.c = []; },
      ask: st => !st.ready ? `${story} — แตะแถวที่ครบ ${G} ${u} (= 1 ${U}) ให้ครบทุกแถว` : st.done ? `${N} ${u} = ${ans}` : `${N} ${u} เป็นกี่${U}กี่${u}`,
      hint: st => !st.ready ? `1 ${U} = ${G} ${u} · แถวสุดท้ายยังไม่ครบ` : `ครบ ${q} แถว เหลือ ${rem} ${u}`,
      draw(st) { let s = q4Bg({ cactus: false }) + qzTag(300, 34, story, { s: 17, ...QZ_BLU, w: 420, th: 1 });
        for (let i = 0; i < rows; i++) { const y = y0 + i * (ch + 4), full = i < q, on = st.c.includes(i), n = full ? G : rem;
          s += `<g${st.ready ? '' : ` data-t="r${i}" class="ad1-tap"`}><rect x="${x0 - 6}" y="${y - 2}" width="${G * cw + 12}" height="${ch + 4}" rx="10" fill="${on ? '#D9F2E7' : '#FFFFFF00'}" stroke="${on ? '#1E9C70' : 'none'}" stroke-width="3"/>`;
          for (let k = 0; k < n; k++) { const v = i * G + k; s += `<rect x="${x0 + k * cw + 2}" y="${y}" width="${cw - 4}" height="${ch}" rx="6" fill="${G === 7 && k >= 5 ? '#FFE0E6' : '#FFFDF6'}" stroke="#C9B07A" stroke-width="1.5"/>` + ad1T(x0 + k * cw + cw / 2, y + ch / 2 + 5, G === 7 ? v + 1 : MON[k], { s: G === 7 ? 14 : 11, c: '#4A3A20', th: 1 }); }
          s += '</g>' + (on ? qzTag(x0 + G * cw + 50, y + ch / 2, `1 ${U}`, { s: 14, ...QZ_GRN, w: 70 }) : !full && st.ready ? qzTag(x0 + G * cw + 50, y + ch / 2, `${rem} ${u}`, { s: 14, ...QZ_RED, w: 70 }) : ''); }
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i >= q) return { bad: `แถวนี้มีแค่ ${rem} ${u} ยังไม่ครบ 1 ${U} (${G} ${u})` }; if (st.c.includes(i)) return; st.c.push(i); sfx.pop && sfx.pop(st.c.length + 2); if (st.c.length === q) st.ready = true; },
      key: st => 'r' + range(0, q - 1).find(i => !st.c.includes(i)), solve(st) { st.c = range(0, q - 1); st.ready = true; },
      steps: [{ ans, opts: shuffle(q4tUniq(ans, [`${Math.floor(N / 10)} ${U} ${N % 10} ${u}`, `${q + 1} ${U} ${rem} ${u}`, `${q} ${U} ${rem === G - 1 ? rem - 1 : rem + 1} ${u}`, `${q - 1} ${U} ${rem} ${u}`])), wide: true }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${q} × ${G} + ${rem} = ${N} ${u}` }; },

  /* 494 แข่งอูฐ */
  c4tRace(_i, _b, _m, r) { const lv = r.lv || 0, [F, big, small, lo, hi] = [[60, 'นาที', 'วินาที', 100, 220], [60, 'ชั่วโมง', 'นาที', 70, 170], [24, 'วัน', 'ชั่วโมง', 30, 70]][lv];
    let V; do { const a = rnd(lo, hi); V = [a, a + rnd(3, 18), a - rnd(3, 18)]; } while (new Set(V).size < 3 || V.some(v => v <= F || v % F === 0));
    V = shuffle(V); const sm = rnd(0, 2), txt = V.map((v, i) => i === sm ? `${v} ${small}` : q4tU(v, F, big, small)), order = [0, 1, 2].sort((a, b) => V[a] - V[b]), NM = ['อูฐแดง', 'อูฐฟ้า', 'อูฐเขียว'], COL = ['#E5487A', '#2F7BC0', '#1E9C70'];
    return { ready: false, init(st) { st.cv = []; st.rk = []; },
      ask: st => !st.ready ? (st.cv.length < 3 ? `อูฐแข่งวิ่ง ใครใช้เวลาน้อยที่สุด — แตะป้ายเวลาเปลี่ยนเป็น${small}ให้ครบ` : 'แตะอูฐจากเร็วที่สุด (ใช้เวลาน้อย) ไปช้าที่สุด') : st.done ? `${NM[order[0]]}เร็วกว่า${NM[order[2]]} ${V[order[2]] - V[order[0]]} ${small}` : `${NM[order[0]]}เร็วกว่า${NM[order[2]]}กี่${small}`,
      hint: st => !st.ready ? (st.cv.length < 3 ? `1 ${big} = ${F} ${small}` : 'ใช้เวลาน้อยกว่า = ถึงก่อน = เร็วกว่า') : `${V[order[2]]} − ${V[order[0]]}`,
      draw(st) { let s = q4Bg({ cactus: false }) + `<path d="M584 20 V320" stroke="#2B2550" stroke-width="4" stroke-dasharray="10 8"/>`;
        [0, 1, 2].forEach(i => { const y = 70 + i * 96, rk = st.rk.indexOf(i);
          s += `<path d="M20 ${y + 40} H580" stroke="#E0C690" stroke-width="2"/><g${st.ready ? '' : ` data-t="c${i}" class="ad1-tap"`}><rect x="30" y="${y - 32}" width="130" height="80" fill="#FFFFFF00"/>${j3wArt('camel', 95, y + 34, 70)}<circle cx="44" cy="${y - 18}" r="11" fill="${COL[i]}"/></g>` + ad1T(100, y + 54, NM[i], { s: 13, c: COL[i], th: 1 });
          s += `<g${st.ready || st.cv.includes(i) ? '' : ` data-t="v${i}" class="ad1-tap"`}>${qzTag(300, y + 4, txt[i], { s: 17, ...(st.cv.includes(i) ? QZ_GRN : QZ_BLU), w: 220, th: 1 })}</g>`;
          if (st.cv.includes(i)) s += ad1T(420, y + 10, `= ${V[i]} ${small}`, { s: 17, c: '#1E9C70', th: 1, a: 'start' });
          if (rk >= 0) s += `<circle cx="540" cy="${y + 4}" r="22" fill="${['#FFC94A', '#C9D3E0', '#E0A26A'][rk]}" stroke="#8A5A1E" stroke-width="2"/>` + ad1T(540, y + 12, rk + 1, { s: 22 }); });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1);
        if (id[0] === 'v') { if (!st.cv.includes(i)) { st.cv.push(i); sfx.pop && sfx.pop(st.cv.length + 2); } return; }
        if (st.cv.length < 3) return { bad: `เปลี่ยนเวลาทุกตัวเป็น${small}ก่อน แล้วจึงเทียบ` }; if (st.rk.includes(i)) return;
        if (i !== order[st.rk.length]) return { bad: `ยังไม่ใช่ตัวที่ใช้เวลาน้อยที่สุดที่เหลือ — ใช้เวลาน้อย = เร็ว` }; st.rk.push(i); sfx.pop && sfx.pop(st.rk.length + 4); if (st.rk.length === 3) st.ready = true; },
      key: st => st.cv.length < 3 ? 'v' + [0, 1, 2].find(i => !st.cv.includes(i)) : 'c' + order[st.rk.length], solve(st) { st.cv = [0, 1, 2]; st.rk = order.slice(); st.ready = true; },
      steps: [{ ans: fmt(V[order[2]] - V[order[0]]), opts: q4Opts(V[order[2]] - V[order[0]], [V[order[1]] - V[order[0]], V[order[2]] - V[order[1]], V[order[2]] - V[order[0]] + F].filter(v => v > 0 && v !== V[order[2]] - V[order[0]])) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${txt[order[0]]} น้อยที่สุด จึงเร็วที่สุด` }; },

  /* 495 ตารางเรียน */
  c4tTable(_i, _b, _m, r) { const lv = r.lv || 0, X = pick(Q4T_SUB), k = rnd(3, 5), L = lv === 2 ? 60 : 50, P = lv === 2 ? [480, 540, 600, 660, 780] : [510, 560, 610, 660, 780], rest = Q4T_SUB.filter(s => s !== X);
    const D = shuffle(range(0, 4)).slice(0, k), G = range(0, 4).map(d => range(0, 4).map(() => pick(rest))); D.forEach(d => { G[d][rnd(0, 4)] = X; });
    const tgt = []; G.forEach((row, d) => row.forEach((v, p) => { if (v === X) tgt.push(d + '_' + p); })); const n = tgt.length, tot = n * L;
    return { ready: false, init(st) { st.f = []; },
      ask: st => !st.ready ? `ตารางเรียน (คาบละ ${L} นาที) — แตะทุกช่องที่เรียนวิชา${X}` : st.done ? `วิชา${X} ${n} คาบ รวม ${j3tD(tot)}` : st.step === 0 ? `เรียนวิชา${X}สัปดาห์ละกี่คาบ` : `เรียนวิชา${X}รวมสัปดาห์ละกี่ชั่วโมงกี่นาที`,
      hint: st => !st.ready ? `มองหาคำว่า “${X}” ทีละแถว (ทีละวัน)` : st.step === 0 ? 'นับช่องสีเขียว' : `${n} × ${L} = ${tot} นาที แล้วเปลี่ยนเป็นชั่วโมง`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>`; const x0 = 96, cw = 98, y0 = 58, rh = 54;
        s += `<rect x="8" y="8" width="584" height="44" rx="8" fill="#F2C66A"/>` + ad1T(52, 36, 'วัน', { s: 14, c: '#4A2E10', th: 1 });
        P.forEach((t, p) => { s += ad1T(x0 + p * cw + cw / 2, 26, `คาบ ${p + 1}`, { s: 13, c: '#4A2E10', th: 1 }) + ad1T(x0 + p * cw + cw / 2, 45, t3dotM(t).replace(' น.', ''), { s: 12, c: '#6B3E12' }); });
        G.forEach((row, d) => { const y = y0 + d * rh; s += ad1T(52, y + rh / 2 + 5, Q4T_DAY[d], { s: 13, c: '#4A2E10', th: 1 });
          row.forEach((v, p) => { const id = d + '_' + p, on = st.f.includes(id) || (st.ready && v === X); s += `<g${st.ready ? '' : ` data-t="g${id}" class="ad1-tap"`}><rect x="${x0 + p * cw + 2}" y="${y + 3}" width="${cw - 4}" height="${rh - 6}" rx="8" fill="${on ? '#D9F2E7' : '#FFFDF6'}" stroke="${on ? '#1E9C70' : '#D8C9A0'}" stroke-width="${on ? 3 : 1.5}"/>${ad1T(x0 + p * cw + cw / 2, y + rh / 2 + 6, v, { s: 16, c: on ? '#146B4C' : '#2B2550', th: 1 })}</g>`; }); });
        return s; },
      tap(id, st) { if (st.ready) return; const c = id.slice(1), [d, p] = c.split('_').map(Number); if (G[d][p] !== X) return { bad: `ช่องนี้เป็นวิชา${G[d][p]} — หาวิชา${X}` }; if (st.f.includes(c)) return; st.f.push(c); sfx.pop && sfx.pop(st.f.length + 2); if (st.f.length === n) st.ready = true; },
      key: st => 'g' + tgt.find(c => !st.f.includes(c)), solve(st) { st.f = tgt.slice(); st.ready = true; },
      steps: [{ ans: n, opts: [n - 1, n, n + 1, n + 2] }, ...(lv ? [j3tOpt(tot, [tot + L, tot - L, n * 100].filter(v => v > 0 && v !== tot), j3tD)] : [])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${n} คาบ × ${L} นาที = ${j3tD(tot)}` }; },

  /* 496 ตารางเวลารถ */
  c4tBus(_i, _b, _m, r) { const lv = r.lv || 0; let T, a, b; do { const t0 = lv === 2 ? rnd(21, 22) * 60 + rnd(0, 11) * 5 : rnd(6, 14) * 60 + rnd(0, 11) * 5; T = [t0]; for (let i = 1; i < 5; i++) T.push(T[i - 1] + (lv === 2 ? rnd(7, 13) * 5 : rnd(3, 10) * 5));
      a = rnd(0, 3); b = rnd(a + 1, 4); } while (b - a < (lv ? 2 : 1) || (lv === 2 && (T[b] < 1440 || T[a] >= 1440)));
    const S = Q4T_STOP.slice(0, 5), veh = lv === 2 ? 'รถไฟกลางคืน' : 'รถบัสทะเลทราย', d = T[b] - T[a];
    return { ready: false, init(st) { st.k = 0; st.at = 0; },
      ask: st => !st.ready ? `${veh} — ขึ้นที่ป้าย${S[a]} ลงที่ป้าย${S[b]}: แตะป้ายขึ้นแล้วแตะป้ายลง` : st.done ? `ถึง${S[b]} ${t3dotM(T[b])} ใช้เวลา ${j3tD(d)}` : st.step === 0 ? `ถึงป้าย${S[b]}เวลาใด` : `จาก${S[a]}ถึง${S[b]}ใช้เวลาเท่าใด`,
      hint: st => !st.ready ? 'อ่านชื่อป้ายในโจทย์ แล้วหาบนเส้นทาง' : st.step === 0 ? 'ดูช่องเวลาใต้ป้ายนั้นในตาราง' : `${t3dotM(T[a])} → ${t3dotM(T[b])}${lv === 2 ? ' (ข้ามเที่ยงคืน)' : ''}`,
      draw(st) { let s = q4Bg({ cactus: false, sun: lv === 2 ? 700 : 540 }) + (lv === 2 ? `<rect width="600" height="160" fill="#2B2E5C" opacity=".85"/><circle cx="540" cy="40" r="16" fill="#FFF3C4"/>` : ''); const X = i => 70 + i * 115;
        s += `<path d="M${X(0)} 92 H${X(4)}" stroke="#8A6A3F" stroke-width="8" stroke-linecap="round"/>`; if (st.k >= 1) s += `<path d="M${X(a)} 92 H${X(st.k >= 2 ? b : a)}" stroke="#E5A92E" stroke-width="8" stroke-linecap="round"/>`;
        S.forEach((n, i) => { const on = (st.k >= 1 && i === a) || (st.k >= 2 && i === b); s += `<g${st.ready ? '' : ` data-t="s${i}" class="ad1-tap"`}><rect x="${X(i) - 52}" y="60" width="104" height="80" fill="#FFFFFF00"/><circle cx="${X(i)}" cy="92" r="16" fill="${on ? '#E5A92E' : '#fff'}" stroke="#5C3D25" stroke-width="3"/>${ad1T(X(i), 130, n, { s: 15, c: lv === 2 ? '#FFF3C4' : '#3E2A16', th: 1 })}</g>`; });
        if (st.k >= 1) s += `<g transform="translate(${X(st.k >= 2 ? b : a) - 22} 52)"><rect width="44" height="24" rx="6" fill="${lv === 2 ? '#7C5CE0' : '#E5487A'}"/><rect x="5" y="5" width="10" height="8" fill="#DCEBFF"/><rect x="18" y="5" width="10" height="8" fill="#DCEBFF"/><circle cx="10" cy="25" r="4" fill="#2B2550"/><circle cx="34" cy="25" r="4" fill="#2B2550"/></g>`;
        s += `<rect x="12" y="170" width="576" height="130" rx="12" fill="#fff" stroke="#C9B07A" stroke-width="2"/>` + ad1T(300, 194, `ตารางเวลา${veh}`, { s: 15, c: '#6B3E12', th: 1 });
        S.forEach((n, i) => { const x = 70 + i * 115, hi = st.ready && (i === a || i === b); s += `<rect x="${x - 54}" y="206" width="108" height="40" rx="6" fill="#F2C66A"/>` + ad1T(x, 232, n, { s: 14, c: '#4A2E10', th: 1 }) + `<rect x="${x - 54}" y="250" width="108" height="40" rx="6" fill="${hi ? '#FFE08A' : '#FFFDF6'}" stroke="${hi ? '#E5A92E' : '#D8C9A0'}" stroke-width="${hi ? 3 : 1.5}"/>` + ad1T(x, 276, t3dotM(T[i]), { s: 15 }); });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), want = st.k === 0 ? a : b; if (i !== want) return { bad: st.k === 0 ? `ขึ้นรถที่ป้าย${S[a]}` : `ลงรถที่ป้าย${S[b]}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 2) st.ready = true; },
      key: st => 's' + (st.k === 0 ? a : b), solve(st) { st.k = 2; st.ready = true; },
      steps: [{ ans: t3dotM(T[b]), opts: shuffle(q4tUniq(t3dotM(T[b]), [T[b - 1], T[Math.min(4, b + 1)], T[b] + 10, T[b] - 10].map(m => t3dotM(m)))), wide: true }, j3tOpt(d, [d + 10, d - 10, T[b] - T[0]].filter(v => v > 0 && v !== d), j3tD)],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${t3dotM(T[a])} ถึง ${t3dotM(T[b])} ใช้เวลา ${j3tD(d)}` }; },

  /* 497 วางกิจกรรมบนเส้นเวลา */
  c4tPlan(_i, _b, _m, r) { const lv = r.lv || 0, nm = q4bNm(), n = lv === 0 ? 2 : 3, ACT = shuffle(['ทำการบ้าน', 'ป้อนอาหารอูฐ', 'รดน้ำต้นไม้', 'อาบน้ำ', 'อ่านหนังสือ', 'เก็บกระโจม']).slice(0, n), DUR = ACT.map(() => rnd(lv === 2 ? 5 : 3, lv === 2 ? 11 : 9) * 5);
    const t0 = lv === 2 ? rnd(10, 11) * 60 + rnd(4, 11) * 5 : rnd(8, 16) * 60 + rnd(0, 11) * 5, sum = DUR.reduce((x, y) => x + y, 0), t1 = t0 + sum, P = shuffle(range(0, n - 1)), COL = ['#9CC9F2', '#F49AC1', '#A8E0B0'];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${nm}เริ่ม ${t3dotM(t0)} ${ACT.map((a, i) => `${i ? 'ต่อด้วย' : ''}${a} ${DUR[i]} นาที`).join(' ')} — แตะกิจกรรมตามลำดับวางบนเส้นเวลา` : st.done ? `เสร็จเวลา ${t3dotM(t1)}` : 'ทำทุกอย่างเสร็จเวลาใด',
      hint: st => !st.ready ? `เริ่มจาก${ACT[st.k]}` : `รวม ${DUR.join(' + ')} = ${sum} นาที แล้วนับต่อจาก ${t3dotM(t0)}`,
      draw(st) { let s = q4Bg({ cactus: false }) + bmzStory([`${nm}เริ่มเวลา ${t3dotM(t0)} ทำกิจกรรมตามลำดับนี้`, ACT.map((a, i) => `${a} ${DUR[i]} นาที`).join(' → ')], 4); const L = 50, W = 500, X = t => L + (t - t0) / sum * W;
        s += `<path d="M${L} 140 H${L + W}" stroke="#5C3D25" stroke-width="5" stroke-linecap="round"/>` + qzTag(L, 182, t3dotM(t0), { s: 14, ...QZ_BLU, w: 96 }) + qzTag(L + W, 182, st.done ? t3dotM(t1) : '?', { s: 14, ...(st.done ? QZ_GRN : QZ_RED), w: 96 });
        let t = t0; for (let i = 0; i < st.k; i++) { s += `<rect x="${X(t) + 1}" y="96" width="${DUR[i] / sum * W - 2}" height="40" rx="6" fill="${COL[i]}" stroke="#2B2550" stroke-width="1.5"/>` + ad1T(X(t) + DUR[i] / sum * W / 2, 122, DUR[i] / sum * W > 70 ? `${DUR[i]} นาที` : DUR[i], { s: 13, th: 1 }); t += DUR[i]; s += `<path d="M${X(t)} 132 V150" stroke="#5C3D25" stroke-width="2"/>`; }
        P.forEach((i, j) => { if (i < st.k) return; const x = 300 - n * 90 + j * 180 + 5; s += `<g${st.ready ? '' : ` data-t="a${i}" class="ad1-tap"`}><rect x="${x}" y="222" width="170" height="64" rx="12" fill="${COL[i]}" stroke="#2B2550" stroke-width="2"/>${ad1T(x + 85, 248, ACT[i], { s: 15, th: 1 })}${ad1T(x + 85, 274, `${DUR[i]} นาที`, { s: 14, c: '#3E2A16' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== st.k) return { bad: `ทำตามลำดับในโจทย์ — ตอนนี้ต้อง${ACT[st.k]}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === n) st.ready = true; },
      key: st => 'a' + st.k, solve(st) { st.k = n; st.ready = true; },
      steps: [j3tOpt(t1, [t1 + 10, t1 - 10, t0 + Math.floor(sum / 100) * 60 + sum % 100 === t1 ? t1 + 60 : t0 + Math.floor(sum / 100) * 60 + sum % 100].filter(v => v !== t1), m => t3dotM(m))],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${t3dotM(t0)} + ${j3tD(sum)} = ${t3dotM(t1)}` }; },

  /* 498 แสดงวิธีทำโจทย์เวลา */
  c4tShow(_i, _b, _m, r) { const lv = r.lv || 0, nm = q4bNm(); let C, ans, opts;
    if (lv === 0) { const t0 = rnd(7, 15) * 60 + rnd(0, 11) * 5, d1 = rnd(4, 9) * 5, d2 = rnd(4, 9) * 5, t1 = t0 + d1 + d2; ans = t3dotM(t1); opts = j3tOpt(t1, [t1 + 10, t1 - 10], m => t3dotM(m)).opts;
      C = [['ถาม', 'ทำทั้งสองอย่างเสร็จเวลาใด'], ['บอก', `เริ่ม ${t3dotM(t0)} ทาสีกระโจม ${d1} นาที แล้วล้างแปรง ${d2} นาที`], ['ขั้นที่ 1', `เวลารวม ${d1} + ${d2} = ${d1 + d2} นาที`], ['ขั้นที่ 2', `${t3dotM(t0)} ผ่านไป ${j3tD(d1 + d2)} = ${ans}`], ['ตอบ', `เสร็จเวลา ${ans}`]]; }
    else if (lv === 1) { const t0 = rnd(6, 9) * 60 + rnd(7, 11) * 5, t1 = (Math.floor(t0 / 60) + rnd(2, 3)) * 60 + rnd(1, 8) * 5, a = 60 - t0 % 60, h = Math.floor(t1 / 60) - Math.floor(t0 / 60) - 1, d = t1 - t0; ans = j3tD(d); opts = j3tOpt(d, [d + 40, d - 40, d + 10], j3tD).opts;
      C = [['ถาม', 'ใช้เวลาเดินทางนานเท่าใด'], ['บอก', `${nm}ออกเดินทาง ${t3dotM(t0)} ถึงโอเอซิส ${t3dotM(t1)}`], ['ขั้นที่ 1', `${t3dotM(t0)} → ${t3dotM(t0 + a)} = ${a} นาที`], ['ขั้นที่ 2', `${t3dotM(t0 + a)} → ${t3dotM(t1)} = ${j3tD(t1 - t0 - a)}`], ['ตอบ', `${a} นาที + ${j3tD(t1 - t0 - a)} = ${ans}`]]; void h; }
    else { const x = rnd(70, 110), y = x + rnd(15, 40), w = rnd(0, 1); ans = j3tD(y - x); opts = j3tOpt(y - x, [y - x + 10, y - x + 60, y + x], j3tD).opts;
      C = [['ถาม', 'ใครใช้เวลามากกว่า และมากกว่ากี่นาที'], ['บอก', `${nm}วาดรูป ${j3tD(x)} พี่วาด ${y} นาที`], ['ขั้นที่ 1', `${j3tD(x)} = ${x} นาที`], ['ขั้นที่ 2', `${y} − ${x} = ${y - x} นาที`], ['ตอบ', `พี่ใช้เวลามากกว่า ${ans}`]]; void w; }
    const P = shuffle([0, 1, 2, 3, 4]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `แตะการ์ดเรียงขั้นแสดงวิธีทำ (${st.k} / 5)` : st.done ? C[4][1] : 'คำตอบคือเท่าใด',
      hint: () => 'ถาม → บอก → ขั้นที่ 1 → ขั้นที่ 2 → ตอบ',
      draw(st) { let s = q4Bg({ cactus: false }); P.forEach((ci, j) => { const y = 12 + j * 62, done = ci < st.k; s += `<g${st.ready || done ? '' : ` data-t="s${ci}" class="ad1-tap"`}><rect x="20" y="${y}" width="560" height="54" rx="12" fill="${done ? '#D9F2E7' : '#FFFDF6'}" stroke="${done ? '#1E9C70' : '#C9B07A'}" stroke-width="2.5"/><rect x="28" y="${y + 10}" width="92" height="34" rx="8" fill="${done ? '#1E9C70' : '#F2C66A'}"/>${ad1T(74, y + 33, done ? `${ci + 1}. ${C[ci][0]}` : C[ci][0], { s: 13, c: done ? '#fff' : '#6B3E12', th: 1 })}${ad1T(348, y + 34, st.done || done || ci < 3 ? C[ci][1] : ci === 3 ? C[ci][1].replace(/= [^=]+$/, '= …') : 'ตอบ …', { s: 15, th: 1 })}</g>`; }); return s; },
      tap(id, st) { if (st.ready) return; const ci = +id.slice(1); if (ci !== st.k) return { bad: `ขั้นที่ ${st.k + 1} คือ “${C[st.k][0]}”` }; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === 5) st.ready = true; },
      key: st => 's' + st.k, solve(st) { st.k = 5; st.ready = true; },
      steps: [{ ans, opts, wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${C[4][1]}` }; }
});

/* ด่าน 491–498 */
[[491, 'c4tSand', 'นาฬิกาทราย'], [492, 'c4tJump', 'คาราวานเส้นเวลา'], [493, 'c4tCal', 'ปฏิทินจัดกลุ่ม'], [494, 'c4tRace', 'แข่งอูฐ'], [495, 'c4tTable', 'ตารางเรียน'], [496, 'c4tBus', 'ตารางเวลารถ'], [497, 'c4tPlan', 'วางกิจกรรม'], [498, 'c4tShow', 'แสดงวิธีทำ']].forEach(([id, kind, title]) => { const L = LESSONS_P4C5.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
