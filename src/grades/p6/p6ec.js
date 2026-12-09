/* =========================================================
   v432 เกมภาพใหม่ ป.6 บทที่ 10 การนำเสนอข้อมูล (แผนภูมิรูปวงกลม ด่าน 871–876) · คำนำหน้า k6c · ชนิดเกม c6c*
   แบบฝึกหัดเสริมท้ายด่านแบบ ป.1: บทนี้ไม่มีเกมเชาวน์เดิม → เกมใหม่ชุดเดียว 4 รอบ ระดับ 0 1 1 2 (k6tAttach ของ p6et.js) · ข้อมูลสมมติทั้งหมด
   871 c6cPart   ดูขนาดส่วนของวงกลม: แตะส่วนที่เป็นครึ่ง/หนึ่งในสี่ · แตะส่วนที่รวมกันได้ครึ่งวง (50%)
   872 c6cRead   อ่านแผนภูมิ: แตะส่วนที่มากที่สุด/น้อยที่สุด → ผลต่างร้อยละ · กี่เท่า · รวมสองส่วน
   873 c6cCount  แผนภูมิแสดงจำนวน: แตะนับทุกส่วน → จำนวนทั้งหมด → เปลี่ยนเป็นร้อยละ
   874 c6cAmt    จับคู่สีกับคำอธิบาย → ร้อยละ ÷ 100 × จำนวนทั้งหมด (ยาก: ย้อนหาจำนวนทั้งหมด)
   875 c6cMiss   แตะรวมร้อยละของส่วนที่รู้ → ส่วนที่หายไป = 100 − ผลรวม → จำนวนคน
   876 c6cTwo    สองแผนภูมิ (ห้อง ก / ห้อง ข): แตะหมวดเดียวกันทั้งสองวง → เทียบจำนวนคน
   ไฟล์นี้อยู่หลัง p6en.js · ใช้ k6t* ของ p6et.js
   ========================================================= */
const K6C_KINDS = ['c6cPart', 'c6cRead', 'c6cCount', 'c6cAmt', 'c6cMiss', 'c6cTwo'];
K6C_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));

/* ---------- ตัวช่วยแผนภูมิรูปวงกลม ---------- */
const K6C_COL = ['#F7B7CC', '#A8D8F5', '#FFD98A', '#B9E6CF', '#D8C9F5', '#FFC9A8'];
const K6C_SET = [['ผลไม้ที่ชอบ', ['มะม่วง', 'กล้วย', 'ส้ม', 'องุ่น', 'แตงโม']], ['กีฬาที่ชอบ', ['ฟุตบอล', 'ว่ายน้ำ', 'แบดมินตัน', 'บาสเกตบอล', 'วิ่ง']], ['การเดินทางมาโรงเรียน', ['เดิน', 'จักรยาน', 'รถยนต์', 'รถประจำทาง', 'รถตู้']], ['สีที่ชอบ', ['สีแดง', 'สีฟ้า', 'สีเหลือง', 'สีเขียว', 'สีม่วง']], ['รายจ่ายของน้องฝน', ['อาหาร', 'ค่าเดินทาง', 'ของใช้', 'ออมเงิน', 'ขนม']]];
/* แบ่ง 100 เป็น n ส่วน (ทีละ step ≥ min) ไม่ซ้ำกัน */
const k6cGen = (n, step = 5, min = 10) => { for (let t = 0; t < 300; t++) { const P = new Array(n).fill(min); let left = (100 - n * min) / step; while (left-- > 0) P[rnd(0, n - 1)] += step; if (new Set(P).size === n) return shuffle(P); } return [40, 30, 20, 10].slice(0, n); };
const k6cPt = (cx, cy, r, deg) => [cx + r * Math.cos((deg - 90) * Math.PI / 180), cy + r * Math.sin((deg - 90) * Math.PI / 180)];
/* วาดแผนภูมิ: D = ร้อยละ, o.lab(i), o.fill(i), o.st(i), o.id (คำนำหน้า data-t), o.cls(i) */
const k6cPie = (D, cx, cy, R, o = {}) => { let s = '', a = 0; const M = [], LATE = [];
  D.forEach((p, i) => { const a0 = a, a1 = a + p * 3.6, mid = (a0 + a1) / 2, P0 = k6cPt(cx, cy, R, a0), P1 = k6cPt(cx, cy, R, a1), L = k6cPt(cx, cy, R * (p < 12 ? .72 : .6), mid); M.push(L); a = a1;
    const d = p >= 100 ? `M${cx} ${cy - R} A${R} ${R} 0 1 1 ${cx - .01} ${cy - R}Z` : `M${cx} ${cy} L${k6tF(P0[0])} ${k6tF(P0[1])} A${R} ${R} 0 ${p > 50 ? 1 : 0} 1 ${k6tF(P1[0])} ${k6tF(P1[1])}Z`;
    const body = `<path class="${o.cls ? o.cls(i) : ''}" d="${d}" fill="${o.fill ? o.fill(i) : K6C_COL[i % 6]}" stroke="${o.st ? o.st(i) : '#fff'}" stroke-width="${o.sw ? o.sw(i) : 2.5}"/>`;
    const out = o.id ? k6tDot(o.id + i, L, 9) + `<g data-t="${o.id}${i}" class="ad1-tap">${body}</g>` : body; if (o.sw && o.sw(i) > 2.5) LATE.push(out); else s += out; });
  s += LATE.join('');
  s += '<g pointer-events="none">'; D.forEach((p, i) => { const t = o.lab ? o.lab(i) : p + '%'; if (t !== '') s += k6tTx(M[i][0], M[i][1] + 5, t, { s: o.fs || (p < 12 ? 12 : 14), c: '#2B2550', th: 1 }); });
  return s + '</g>'; };
const k6cLeg = (names, D, o = {}) => { let s = k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, o.title || 'คำอธิบาย', 13, '#5B3FB8');
  names.forEach((n, i) => { const y = 104 + i * (o.gap || 34); s += `<rect x="416" y="${y}" width="22" height="22" rx="5" fill="${K6C_COL[i % 6]}" stroke="${o.hl === i ? '#E5487A' : '#9CB4CC'}" stroke-width="${o.hl === i ? 3 : 1.5}"/>` + ad1T(446, y + 17, n, { s: 13, c: '#2B2550', a: 'start', th: 1 }) + (o.val ? ad1T(582, y + 17, o.val(i), { s: 13, c: '#245A9C', a: 'end', th: 1 }) : ''); });
  return s + (o.foot ? k5Line(497, 300, o.foot, 11, '#7890AC') : ''); };
const k6cHead = (t, x = 212) => k6tTx(x, 84, t, { s: 15, c: '#5B3FB8', th: 1 }) + k6tTx(x, 302, '(ข้อมูลสมมติ)', { s: 10, c: '#9CB4CC', th: 1 });

Object.assign(AD1_GAMES, {
  /* 871 ดูขนาดส่วนของวงกลม */
  c6cPart: (_i, _b, _m, r) => { const lv = r.lv || 0, [ttl, NM0] = pick(K6C_SET), N = pick([40, 60, 80, 120, 200]);
    let D, NM, want, SUB = [], S; if (lv === 0) { D = shuffle([50, 25, 15, 10]); want = pick([50, 25]); }
    else { for (let t = 0; t < 200; t++) { D = k6cGen(lv === 1 ? 4 : 5); const n = D.length; SUB = []; for (let m = 1; m < 1 << n; m++) { const idx = range(0, n - 1).filter(k => m >> k & 1); if (idx.length >= 2 && idx.length <= (lv === 1 ? 2 : 3) && idx.reduce((x, k) => x + D[k], 0) === 50) { SUB = idx; break; } } if (SUB.length) break; } }
    NM = NM0.slice(0, D.length); const wi = lv === 0 ? D.indexOf(want) : -1, tk = lv === 2 ? pick(range(0, D.length - 1)) : -1;
    S = lv === 0 ? k6tOI(100, [360, 50, 25]) : lv === 1 ? k6tOI(N / 2, [N, N / 4, 50]) : k6tOI(D[tk] * N / 100, [D[tk], N - D[tk] * N / 100 > 0 ? N - D[tk] * N / 100 : D[tk] * N / 50, D[tk] * N / 100 + 10]);
    const sum = st => st.on.reduce((x, k) => x + D[k], 0);
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? (lv === 0 ? `ส่วนที่เป็น${want === 50 ? 'ครึ่งวงกลม' : 'หนึ่งในสี่ของวงกลม'} = ${want}% · ทั้งวง = 100%` : `ส่วนที่เลือกรวมกัน 50% = ครึ่งหนึ่ง`) : !st.ready ? (lv === 0 ? `แผนภูมิ${ttl} — แตะส่วนที่คิดเป็น ${want}% (${want === 50 ? 'ครึ่งวงกลม' : 'หนึ่งในสี่ของวงกลม'})` : 'แตะส่วนที่รวมกันได้ครึ่งวงกลมพอดี (50%)') : lv === 0 ? 'วงกลมทั้งวงในแผนภูมิรูปวงกลมคิดเป็นร้อยละเท่าใด' : lv === 1 ? `ถ้าสำรวจนักเรียน ${N} คน ส่วนที่เลือกรวมกันมีกี่คน` : `ถ้าสำรวจ ${N} คน ${NM[tk]} มีกี่คน`,
      hint: st => !st.ready ? (lv === 0 ? (want === 50 ? 'ครึ่งวงกลม = เส้นแบ่งผ่านจุดศูนย์กลางเป็นเส้นตรง' : 'หนึ่งในสี่ = มุมตรงกลางเป็นมุมฉาก') : `บวกร้อยละให้ได้ 50 · ตอนนี้รวม ${sum(st)}%`) : lv === 0 ? 'วงกลมทั้งวงแทนข้อมูลทั้งหมด' : lv === 1 ? `ครึ่งหนึ่งของ ${N}` : `${D[tk]} ÷ 100 × ${N}`,
      draw(st) { let s = k6Bg(false) + k6Left() + k6cHead(`แผนภูมิ${ttl}`), J = k5J(st);
        s += k6cPie(D, 212, 192, 96, { id: st.ready ? '' : 's', lab: i => lv === 0 && !st.ready ? NM[i] : `${D[i]}%`, fs: 13, st: i => st.on.includes(i) || (st.ready && (i === wi || SUB.includes(i))) ? '#1E9C70' : st.t === i ? '#E5487A' : '#fff', sw: i => st.on.includes(i) || st.t === i || (st.ready && (i === wi || SUB.includes(i))) ? 5 : 2.5, cls: i => J && st.on.slice(-1)[0] === i ? 'k5-pop' : '' });
        s += k6cLeg(NM, D, { val: i => lv === 0 && !st.done ? '' : `${D[i]}%`, foot: lv ? `เลือกแล้วรวม ${st.ready ? 50 : sum(st)}%` : 'ทั้งวง = 100%' });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); st.t = i; k5Mk(st);
        if (lv === 0) { if (i !== wi) return { bad: `ส่วนนี้คิดเป็น ${D[i]}% — ${want === 50 ? 'ครึ่งวงกลมมีขนาดครึ่งหนึ่งของวง' : 'หนึ่งในสี่มีขนาดเท่ากับมุมฉาก'}` }; st.ready = true; sfx.pop && sfx.pop(7); return; }
        if (st.on.includes(i)) { st.on = st.on.filter(k => k !== i); return; } if (sum(st) + D[i] > 50) return { bad: `${sum(st) ? `${sum(st)} + ` : ''}${D[i]} = ${sum(st) + D[i]}% เกินครึ่งวงกลมแล้ว` };
        st.on.push(i); st.t = -1; sfx.pop && sfx.pop(4 + st.on.length); if (sum(st) === 50) st.ready = true; },
      key: st => 's' + (lv === 0 ? wi : SUB.find(k => !st.on.includes(k))), solve(st) { st.on = lv ? SUB.slice() : []; st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => lv === 0 ? 'ถูกต้อง! วงกลมทั้งวง = 100%' : `ถูกต้อง! ${SUB.map(k => D[k]).join(' + ')} = 50%` }; },

  /* 872 อ่านแผนภูมิ */
  c6cRead: (_i, _b, _m, r) => { const lv = r.lv || 0, [ttl, NM0] = pick(K6C_SET); let D; for (let t = 0; t < 300; t++) { D = k6cGen(lv === 2 ? 5 : 4); const mx = Math.max(...D), mn = Math.min(...D); if (lv !== 1 || (mx % mn === 0 && mx / mn >= 2)) break; }
    const NM = NM0.slice(0, D.length), mx = Math.max(...D), mn = Math.min(...D), iM = D.indexOf(mx), im = D.indexOf(mn), PR = lv === 2 ? shuffle(range(0, D.length - 1)).slice(0, 2) : [], want = lv === 0 ? [iM] : lv === 1 ? [im] : PR;
    const S = lv === 0 ? k6tOI(mx - mn, [mx + mn, mx, mn]) : lv === 1 ? k6tOI(mx / mn, [mx - mn, mx / mn + 1, mn]) : k6tOI(D[PR[0]] + D[PR[1]], [Math.abs(D[PR[0]] - D[PR[1]]), D[PR[0]] + D[PR[1]] + 5, 100 - D[PR[0]] - D[PR[1]]]);
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `${NM[iM]} มากที่สุด ${mx}% · ${NM[im]} น้อยที่สุด ${mn}%` : !st.ready ? (lv === 0 ? `แผนภูมิ${ttl} — แตะส่วนที่มากที่สุด` : lv === 1 ? 'แตะส่วนที่น้อยที่สุด' : `แตะส่วนของ${NM[PR[0]]} และ${NM[PR[1]]}`) : lv === 0 ? `${NM[iM]} มากกว่า${NM[im]} อยู่ร้อยละเท่าใด` : lv === 1 ? `${NM[iM]} เป็นกี่เท่าของ${NM[im]}` : `${NM[PR[0]]} และ${NM[PR[1]]} รวมกันคิดเป็นร้อยละเท่าใด`,
      hint: st => !st.ready ? (lv === 2 ? 'ดูสีในคำอธิบาย' : 'เทียบร้อยละหรือขนาดของส่วน') : lv === 0 ? `${mx} − ${mn}` : lv === 1 ? `${mx} ÷ ${mn}` : `${D[PR[0]]} + ${D[PR[1]]}`,
      draw(st) { let s = k6Bg(false) + k6Left() + k6cHead(`แผนภูมิ${ttl}`), J = k5J(st);
        s += k6cPie(D, 212, 192, 96, { id: st.ready ? '' : 's', lab: i => lv === 2 ? `${D[i]}%` : `${D[i]}%`, st: i => st.on.includes(i) || (st.ready && want.includes(i)) ? '#1E9C70' : st.t === i ? '#E5487A' : '#fff', sw: i => st.on.includes(i) || st.t === i || (st.ready && want.includes(i)) ? 5 : 2.5, cls: i => J && st.on.slice(-1)[0] === i ? 'k5-pop' : '' });
        s += k6cLeg(NM, D, { hl: lv === 2 && !st.ready ? PR[st.on.length] : -1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; k5Mk(st); if (!want.includes(i)) return { bad: lv === 2 ? `ส่วนนี้คือ${NM[i]} — ดูสีในคำอธิบาย` : `ส่วนนี้ ${D[i]}% ยังไม่ใช่${lv === 0 ? 'มาก' : 'น้อย'}ที่สุด` };
        st.on.push(i); st.t = -1; sfx.pop && sfx.pop(5 + st.on.length); if (want.every(k => st.on.includes(k))) st.ready = true; },
      key: st => 's' + want.find(k => !st.on.includes(k)), solve(st) { st.on = want.slice(); st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => lv === 0 ? `ถูกต้อง! ${mx} − ${mn} = ${mx - mn}%` : lv === 1 ? `ถูกต้อง! ${mx} ÷ ${mn} = ${mx / mn} เท่า` : `ถูกต้อง! ${D[PR[0]]} + ${D[PR[1]]} = ${D[PR[0]] + D[PR[1]]}%` }; },

  /* 873 แผนภูมิแสดงจำนวน */
  c6cCount: (_i, _b, _m, r) => { const lv = r.lv || 0, T = lv === 0 ? pick([20, 40, 50]) : lv === 1 ? 200 : pick([40, 200]), [ttl, NM0] = pick(K6C_SET); let D; for (let t = 0; t < 200; t++) { D = k6cGen(lv === 2 ? 5 : 4); if (D.every(p => Number.isInteger(p * T / 100))) break; }
    const C = D.map(p => p * T / 100), NM = NM0.slice(0, D.length), k = rnd(0, D.length - 1), k2 = (k + 1) % D.length;
    const S = lv < 2 ? [k6tOI(T, [T - C[0], T + 10, C[k] * 2]), k6tOI(D[k], [C[k], 100 - D[k], D[k] + 5])] : [k6tOI(T, [T - C[0], T + 10, C[k] * 2]), k6tOI(D[k] + D[k2], [C[k] + C[k2], Math.abs(D[k] - D[k2]) || 5, D[k] + D[k2] + 10])];
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.done ? `ทั้งหมด ${T} คน · ${NM[k]} ${C[k]} คน = ${D[k]}%` : !st.ready ? `แผนภูมิ${ttl} (จำนวนคน) — แตะทุกส่วนเพื่อนับรวม` : st.step === 0 ? 'สำรวจนักเรียนทั้งหมดกี่คน' : lv < 2 ? `${NM[k]} คิดเป็นร้อยละเท่าใดของทั้งหมด` : `${NM[k]} และ${NM[k2]} รวมกันคิดเป็นร้อยละเท่าใด`,
      hint: st => !st.ready ? 'แตะส่วนที่ยังไม่ได้นับ' : st.step === 0 ? C.join(' + ') : lv < 2 ? `${C[k]} ÷ ${T} × 100` : `(${C[k]} + ${C[k2]}) ÷ ${T} × 100`,
      draw(st) { let s = k6Bg(false) + k6Left() + k6cHead(`แผนภูมิ${ttl}`), J = k5J(st), tot = st.on.reduce((x, i) => x + C[i], 0);
        s += k6cPie(D, 212, 192, 96, { id: st.ready ? '' : 's', lab: i => st.done ? `${C[i]} (${D[i]}%)` : `${C[i]} คน`, fs: 13, fill: i => st.on.includes(i) || st.ready ? K6C_COL[i % 6] : k5vSh(K6C_COL[i % 6], .45), st: i => st.on.includes(i) ? '#1E9C70' : '#fff', sw: i => st.on.includes(i) ? 4 : 2.5, cls: i => J && st.on.slice(-1)[0] === i ? 'k5-pop' : '' });
        s += k6cLeg(NM, D, { val: i => `${C[i]} คน`, foot: `นับรวมแล้ว ${st.ready && (st.step > 0 || st.done) ? T : st.ready ? '?' : tot} คน` });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.on.push(i); k5Mk(st); sfx.pop && sfx.pop(3 + st.on.length); if (st.on.length === D.length) st.ready = true; },
      key: st => 's' + D.findIndex((_, i) => !st.on.includes(i)), solve(st) { st.on = D.map((_, i) => i); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv < 2 ? `ถูกต้อง! ${C[k]} ÷ ${T} × 100 = ${D[k]}%` : `ถูกต้อง! (${C[k]} + ${C[k2]}) ÷ ${T} × 100 = ${D[k] + D[k2]}%` }; },

  /* 874 ร้อยละ → จำนวนจริง */
  c6cAmt: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([200, 400, 500, 600, 800, 1000]), [ttl, NM0] = pick(K6C_SET), D = k6cGen(lv === 0 ? 4 : 5), NM = NM0.slice(0, D.length), a = rnd(0, D.length - 1); let b = rnd(0, D.length - 1); if (b === a) b = (a + 1) % D.length;
    const A = D[a] * N / 100, B = D[b] * N / 100, S = lv === 0 ? [k6tOI(A, [D[a], N - A, A * 2])] : lv === 1 ? [k6tOI(A, [D[a], N - A, A + 10]), k6tOI(Math.abs(A - B), [A + B, Math.abs(D[a] - D[b]) || 5, Math.abs(A - B) + 10])] : [k6tOI(N, [A * 10 <= 10000 && A * 10 !== N ? A * 10 : N + 200, N / 2, N + 100]), k6tOI(B, [D[b], A, B + 10])];
    return { ready: false, init(st) { st.t = -1; },
      ask: st => st.done ? `${NM[a]} ${D[a]}% ของ ${fmt(N)} คน = ${fmt(A)} คน` : !st.ready ? `แผนภูมิ${ttl} — ดูสีในคำอธิบาย แล้วแตะส่วนของ${NM[a]}` : lv === 0 ? `สำรวจ ${fmt(N)} คน ${NM[a]} มีกี่คน` : lv === 1 ? (st.step === 0 ? `สำรวจ ${fmt(N)} คน ${NM[a]} มีกี่คน` : `${NM[a]} กับ${NM[b]} ต่างกันกี่คน`) : (st.step === 0 ? `${NM[a]} มี ${fmt(A)} คน สำรวจทั้งหมดกี่คน` : `${NM[b]} มีกี่คน`),
      hint: st => !st.ready ? 'จับคู่สีของส่วนกับสีในคำอธิบาย' : lv === 2 ? (st.step === 0 ? `${D[a]}% = ${A} คน → 1% = ${A} ÷ ${D[a]} → 100% = ?` : `${D[b]} ÷ 100 × ${fmt(N)}`) : st.step === 0 ? `${D[a]} ÷ 100 × ${fmt(N)}` : `${D[a]} ÷ 100 × ${fmt(N)} กับ ${D[b]} ÷ 100 × ${fmt(N)}`,
      draw(st) { let s = k6Bg(false) + k6Left() + k6cHead(`แผนภูมิ${ttl}`), J = k5J(st);
        s += k6cPie(D, 212, 192, 96, { id: st.ready ? '' : 's', lab: i => `${D[i]}%`, st: i => (st.ready && i === a) ? '#1E9C70' : st.t === i ? '#E5487A' : '#fff', sw: i => (st.ready && i === a) || st.t === i ? 5 : 2.5, cls: i => J && st.ready && i === a ? 'k5-pop' : '' });
        s += k6cLeg(NM, D, { hl: a, foot: lv === 2 ? `${NM[a]} ${fmt(A)} คน` : `ทั้งหมด ${fmt(N)} คน` });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); st.t = i; k5Mk(st); if (i !== a) return { bad: `ส่วนนี้คือ${NM[i]} (สีไม่ตรงกับ${NM[a]})` }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 's' + a, solve(st) { st.t = a; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ทั้งหมด ${fmt(N)} คน · ${NM[b]} ${fmt(B)} คน` : `ถูกต้อง! ${D[a]} ÷ 100 × ${fmt(N)} = ${fmt(A)} คน` }; },

  /* 875 ส่วนที่หายไป */
  c6cMiss: (_i, _b, _m, r) => { const lv = r.lv || 0, N = pick([200, 400, 500, 1000]), [ttl, NM0] = pick(K6C_SET), D = k6cGen(lv === 0 ? 4 : 5), NM = NM0.slice(0, D.length), h = rnd(0, D.length - 1), KN = D.map((_, i) => i).filter(i => i !== h), ks = 100 - D[h], iM = D.indexOf(Math.max(...KN.map(i => D[i])));
    const H = D[h] * N / 100, S = [k6tOI(D[h], [ks, D[h] + 10, 100 - D[h] - 10 > 0 ? 100 - D[h] - 10 : D[h] + 5])]; if (lv >= 1) S.push(k6tOI(H, [D[h], N - H, H + 10])); if (lv === 2) S.push(k6tOI(Math.abs(D[iM] * N / 100 - H), [D[iM] * N / 100, Math.abs(D[iM] - D[h]) || 5, D[iM] * N / 100 + H]));
    const sum = st => st.on.reduce((x, i) => x + D[i], 0);
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `${NM[h]} = 100 − ${ks} = ${D[h]}%` : !st.ready ? `แผนภูมิ${ttl} — ${NM[h]}ไม่ได้บอกร้อยละ แตะทุกส่วนที่รู้ร้อยละเพื่อรวมกัน` : st.step === 0 ? `${NM[h]} คิดเป็นร้อยละเท่าใด` : st.step === 1 ? `สำรวจ ${fmt(N)} คน ${NM[h]} มีกี่คน` : `${NM[iM]} มากกว่า${NM[h]} กี่คน`,
      hint: st => !st.ready ? `รวมได้ ${sum(st)}% แล้ว` : st.step === 0 ? `100 − ${ks}` : st.step === 1 ? `${D[h]} ÷ 100 × ${fmt(N)}` : `${D[iM]} ÷ 100 × ${fmt(N)} − ${fmt(H)}`,
      draw(st) { let s = k6Bg(false) + k6Left() + k6cHead(`แผนภูมิ${ttl}`), J = k5J(st);
        s += k6cPie(D, 212, 192, 96, { id: st.ready ? '' : 's', lab: i => i === h && !(st.step > 0 || st.done) ? '?' : `${D[i]}%`, fs: 14, st: i => st.on.includes(i) ? '#1E9C70' : st.t === i ? '#E5487A' : '#fff', sw: i => st.on.includes(i) || st.t === i ? 4.5 : 2.5, cls: i => J && st.on.slice(-1)[0] === i ? 'k5-pop' : '' });
        s += k6cLeg(NM, D, { val: i => i === h && !(st.step > 0 || st.done) ? '?' : `${D[i]}%`, foot: `รวมส่วนที่รู้ ${sum(st)}%` });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; if (i === h) return { bad: `ยังไม่รู้ร้อยละของ${NM[h]} — รวมส่วนที่รู้ก่อน แล้วเอา 100 ลบ` };
        st.on.push(i); st.t = -1; k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (st.on.length === KN.length) st.ready = true; },
      key: st => 's' + KN.find(i => !st.on.includes(i)), solve(st) { st.on = KN.slice(); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${NM[h]} = ${D[h]}%${lv ? ` = ${fmt(H)} คน` : ''}` }; },

  /* 876 สองแผนภูมิ */
  c6cTwo: (_i, _b, _m, r) => { const lv = r.lv || 0, NM = pick([['ฟุตบอล', 'ว่ายน้ำ', 'แบดมินตัน', 'วิ่ง'], ['มะม่วง', 'กล้วย', 'ส้ม', 'องุ่น'], ['สีแดง', 'สีฟ้า', 'สีเหลือง', 'สีเขียว']]), N1 = lv === 0 ? 40 : pick([40, 60, 80]), N2 = lv === 0 ? 40 : pick([20, 40, 60, 80, 100].filter(x => x !== N1));
    let DA, DB; for (let t = 0; t < 300; t++) { DA = k6cGen(4); DB = k6cGen(4); if (DA.every(p => Number.isInteger(p * N1 / 100)) && DB.every(p => Number.isInteger(p * N2 / 100)) && DA.some((p, i) => p !== DB[i])) break; }
    let c = rnd(0, 3); for (let t = 0; t < 8 && (DA[c] === DB[c] || DA[c] * N1 === DB[c] * N2); t++) c = (c + 1) % 4; const A = DA[c] * N1 / 100, B = DB[c] * N2 / 100, Dif = Math.abs(A - B), more = A > B ? 'ห้อง ก' : 'ห้อง ข';
    const S = lv === 0 ? [k6tOI(Dif || A, [A + B, Math.abs(DA[c] - DB[c]) || A + 1, (Dif || A) + 2])] : lv === 1 ? [k6tOI(A, [DA[c], B, A + 2]), k6tOI(B, [DB[c], A, B + 2])] : [k6tOI(A, [DA[c], B, A + 2]), k6tOI(B, [DB[c], A, B + 2]), k6tOI(A + B, [Dif || A + B + 2, DA[c] + DB[c], A + B + 4])];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `${NM[c]}: ห้อง ก ${A} คน ห้อง ข ${B} คน` : !st.ready ? `แตะส่วนของ${NM[c]} ในแผนภูมิทั้งสองห้อง` : lv === 0 ? (Dif ? `ทั้งสองห้องมี ${N1} คนเท่ากัน ${NM[c]} ${more}มากกว่ากี่คน` : `${NM[c]} ห้อง ก มีกี่คน`) : st.step === 0 ? `ห้อง ก (${N1} คน) ชอบ${NM[c]} กี่คน` : st.step === 1 ? `ห้อง ข (${N2} คน) ชอบ${NM[c]} กี่คน` : `สองห้องรวมกันชอบ${NM[c]} กี่คน`,
      hint: st => !st.ready ? 'ดูสีของหมวดในคำอธิบาย แล้วหาในทั้งสองวง' : lv === 0 ? `${DA[c]} ÷ 100 × ${N1} เทียบกับ ${DB[c]} ÷ 100 × ${N2}` : st.step === 0 ? `${DA[c]} ÷ 100 × ${N1}` : st.step === 1 ? `${DB[c]} ÷ 100 × ${N2}` : `${A} + ${B}`,
      draw(st) { let s = k6Bg(false) + k6Left(), J = k5J(st); const has = id => st.on.includes(id) || st.ready;
        [['a', DA, 120, 'ห้อง ก', N1], ['b', DB, 306, 'ห้อง ข', N2]].forEach(([p, D, cx, nm, n]) => { s += k6tTx(cx, 84, `${nm} (${n} คน)`, { s: 14, c: '#5B3FB8', th: 1 });
          s += k6cPie(D, cx, 196, 76, { id: st.ready ? '' : p, lab: i => `${D[i]}%`, fs: 12, st: i => has(p + i) && i === c ? '#1E9C70' : st.t === p + i ? '#E5487A' : '#fff', sw: i => (has(p + i) && i === c) || st.t === p + i ? 5 : 2.5, cls: i => J && st.on.slice(-1)[0] === p + i ? 'k5-pop' : '' }); });
        s += k6tTx(212, 302, '(ข้อมูลสมมติ)', { s: 10, c: '#9CB4CC', th: 1 }) + k6cLeg(NM, DA, { hl: c });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; k5Mk(st); const i = +id.slice(1); if (i !== c) return { bad: `ส่วนนี้คือ${NM[i]} — หาสีของ${NM[c]}` }; if (st.on.some(x => x[0] === id[0])) return;
        st.on.push(id); st.t = ''; sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === 2) st.ready = true; },
      key: st => ['a' + c, 'b' + c].find(x => !st.on.includes(x)), solve(st) { st.on = ['a' + c, 'b' + c]; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ห้อง ก ${A} คน · ห้อง ข ${B} คน` }; }
});
k6Wrap(K6C_KINDS);
k6tAttach([[871, 'c6cPart', 'ขนาดส่วนของวงกลม'], [872, 'c6cRead', 'อ่านแผนภูมิรูปวงกลม'], [873, 'c6cCount', 'นับรวมแผนภูมิจำนวน'], [874, 'c6cAmt', 'ร้อยละเป็นจำนวนคน'], [875, 'c6cMiss', 'หาส่วนที่หายไป'], [876, 'c6cTwo', 'เทียบสองแผนภูมิ']], LESSONS_P6C10);
