/* =========================================================
   v422 แบบฝึกหัดเสริม ป.6 บทที่ 2 เศษส่วน (ด่าน 731–742) · Q.addPlay · คำนำหน้า k6f · ชนิดเกม c6f* · ใช้ตัวช่วย k6* (p6eh.js) และ k5* (p5qf.js)
   731 c6fClimb  นักปีนเขาสองคน (แท่งเศษส่วน): เลือก ค.ร.น. เป็นตัวส่วนร่วม แล้วแตะคนที่สูงกว่า
   732 c6fLine   เส้นจำนวน w ถึง w+1 แบ่ง ค.ร.น. ส่วน: ปักธงจำนวนคละสองจำนวน แล้วเทียบ
   733 c6fPack   จัดชิ้นพายของเศษเกินเป็นวงเต็ม → จำนวนคละ แล้วแตะจำนวนที่มากกว่า
   734 c6fOrder  ทำส่วนให้เท่ากัน แล้วแตะการ์ดเรียงจากน้อยไปมาก (ระดับยาก: มากไปน้อย)
   735 c6fAdd    เลือก ค.ร.น. ตัดแถบเป็นชิ้นเท่ากัน แล้วรวม/เอาออก → ผลลัพธ์และอย่างต่ำ
   736 c6fMixOp  บวกลบจำนวนคละ: แตะขั้นตอนตามลำดับ (ทำส่วนเท่ากัน · ทด · กระจาย · เศษส่วน · จำนวนเต็ม)
   737–739 c6fBrk / c6fNoBrk / c6fBoth  ระคน 4 จำนวน: แตะเครื่องหมายที่ต้องทำก่อนทีละขั้น (k6fOrd)
   740 c6fTwo    นักสืบโจทย์ 2 ขั้นตอน (k5fAnalyze)
   741 c6fStage  แถบหลายขั้น: แตะชิ้นที่ใช้ไปของแต่ละขั้น (เศษส่วนของที่เหลือ) 2–3 ขั้น
   742 c6fShow   เรียงการ์ดแสดงวิธีทำ 3 ขั้นตอน (k5fShow)
   ========================================================= */
const K6F_KINDS = ['c6fClimb', 'c6fLine', 'c6fPack', 'c6fOrder', 'c6fAdd', 'c6fMixOp', 'c6fBrk', 'c6fNoBrk', 'c6fBoth', 'c6fTwo', 'c6fStage', 'c6fShow'];
k6Gen(K6F_KINDS);
const k6fFr = (lo, hi) => { for (let t = 0; t < 200; t++) { const d = rnd(lo, hi), n = rnd(1, d - 1); if (k5G(n, d) === 1) return [n, d]; } return [1, 2]; };
/* สองเศษส่วนที่ส่วนต่างกัน ค.ร.น. ไม่เกิน mx */
const k6fPair = (mx, o = {}) => { for (let t = 0; t < 3000; t++) { const [a, b] = k6fFr(2, o.hi || 10), [c, d] = k6fFr(2, o.hi || 10), L = k5L(b, d); if (b === d || L > mx || a * d === b * c) continue; if (o.cop && (L === b || L === d)) continue; if (o.close && Math.abs(a / b - c / d) > .2) continue; return [a, b, c, d, L]; } return [1, 3, 1, 4, 12]; };
const k6fCand = (L, b, d) => { const C = [L]; [b * d, L * 2, b + d, Math.max(b, d), L + Math.min(b, d)].forEach(v => { if (v > 1 && !C.includes(v) && C.length < 4) C.push(v); }); return shuffle(C); };
const k6fChk = (v, L, b, d) => v % b ? `${v} หารด้วย ${b} ไม่ลงตัว ใช้เป็นตัวส่วนร่วมไม่ได้` : v % d ? `${v} หารด้วย ${d} ไม่ลงตัว ใช้เป็นตัวส่วนร่วมไม่ได้` : v !== L ? `${v} ใช้ได้ แต่ยังไม่ใช่ ค.ร.น. — มีจำนวนที่น้อยกว่านี้` : '';
const k6fCandBtns = (C, x, y) => C.map((v, q) => bvlBtn('L' + v, x + (q % 2) * 84, y + Math.floor(q / 2) * 62, 78, 54, v, '#3D7CC9', 20)).join('');
const k6fSign = (x, y) => x > y ? '>' : x < y ? '<' : '=';

/* ---------- ระคน: เครื่องยนต์ลำดับการคำนวณ ---------- */
const k6fNext = T => { let s = 0, e = T.length - 1; for (let i = 0; i < T.length; i++) if (T[i] === '(') { const j = T.indexOf(')', i); if (j > 0 && !T.slice(i + 1, j).includes('(')) { s = i + 1; e = j - 1; } }
  for (let i = s; i <= e; i++) if (T[i] === '×' || T[i] === '÷') return i; for (let i = s; i <= e; i++) if (T[i] === '+' || T[i] === '−') return i; return -1; };
const k6fApply = (T, i, V) => { const r = k5Op(V(T[i - 1]), T[i], V(T[i + 1])), R = [...T.slice(0, i - 1), r, ...T.slice(i + 2)], j = i - 1; if (R[j - 1] === '(' && R[j + 1] === ')') R.splice(j - 1, 3, r); return R; };
function k6fOrd(type, r) { const lv = r.lv || 0, F = () => k6fFr(2, 6), MX = () => { const [k, rr, d] = k5Mix(1, 2, 5); return [k * d + rr, d]; }, WH = () => [rnd(2, 5), 1], NUM = () => [F, MX, WH, F][rnd(0, 3)](), OP = () => pick(['+', '−', '×', '÷']);
  const V = x => x, str = x => k5S(x[0], x[1]); let P = null;
  for (let t = 0; t < 6000 && !P; t++) { const A = NUM(), B = NUM(), C = NUM(), D = NUM(), o = [OP(), OP(), OP()]; let T;
    if (type === 'b') T = [['(', A, o[0], B, ')', o[1], C, o[2], D], [A, o[0], '(', B, o[1], C, ')', o[2], D], ['(', A, o[0], B, ')', o[1], '(', C, o[2], D, ')']][lv];
    else if (type === 'n') T = [A, o[0], B, o[1], C, o[2], D];
    else T = [[A, o[0], '(', B, o[1], C, ')', o[2], D], [A, o[0], '(', B, o[1], C, o[2], D, ')'], ['(', A, o[0], B, o[1], C, ')', o[2], D]][lv];
    if (type === 'n') { const md = o.filter(x => x === '×' || x === '÷').length; if (!md || md === 3 || (o[0] === '×' || o[0] === '÷') && lv === 0) continue; }
    if (type === 'm' && lv > 0) { const inner = lv === 1 ? [o[1], o[2]] : [o[0], o[1]]; if (!inner.some(x => x === '×' || x === '÷') || inner.every(x => x === '×' || x === '÷')) continue; }
    if ([A, B, C, D].filter(x => x[1] === 1).length > 2) continue;
    const H = [T]; let ok = true, cur = T; while (cur.length > 1) { const i = k6fNext(cur); if (i < 0) { ok = false; break; } const R = k5Op(cur[i - 1], cur[i], cur[i + 1]); if (!(R[0] > 0) || R[1] > 36 || R[0] > 300) { ok = false; break; } cur = k6fApply(cur, i, V); H.push(cur); }
    if (!ok || cur[0][1] > 24) continue;
    let w = null; try { const flat = T.filter(x => x !== '(' && x !== ')'); let acc = flat[0]; for (let i = 1; i < flat.length; i += 2) acc = k5Op(acc, flat[i], flat[i + 1]); if (acc[0] > 0 && (acc[0] * cur[0][1] !== cur[0][0] * acc[1])) w = str(acc); } catch (e) { w = null; }
    if (type !== 'b' && !w) continue; P = { H, fin: cur[0], w }; }
  P = P || { H: [[[1, 2], '+', [1, 4], '×', [2, 1], '−', [1, 2]]], fin: [1, 2], w: '1' };
  if (P.H.length === 1) { let cur = P.H[0]; while (cur.length > 1) { const i = k6fNext(cur); cur = k6fApply(cur, i, V); P.H.push(cur); } P.fin = cur[0]; }
  const toks = T => T.map(x => Array.isArray(x) ? str(x) : x), FN = str(P.fin), H = P.H, n = H.length - 1, rule = type === 'n' ? 'ไม่มีวงเล็บ: ทำ × ÷ ก่อน + − (จากซ้ายไปขวา)' : 'ทำในวงเล็บก่อน แล้วทำ × ÷ ก่อน + −';
  return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? `แตะเครื่องหมายที่ต้องคำนวณ${st.k ? 'ต่อไป' : 'ก่อน'} (${st.k}/${n})` : st.done ? `= ${FN}` : 'ผลลัพธ์สุดท้ายเท่ากับเท่าใด',
    hint: st => !st.ready ? rule : `แถวสุดท้ายคือคำตอบ`,
    draw(st) { let s = k5Bg() + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st), rows = Math.min(st.k, n);
      for (let k = 0; k <= rows; k++) { const T = toks(H[k]), y = 86 + k * 66, live = k === st.k && !st.ready, tap = {}; if (live) H[k].forEach((x, i) => { if (/^[+−×÷]$/.test(x)) tap[i] = 'o' + i; });
        const hl = {};
        s += `<g class="${J && k === st.k && k > 0 ? 'k5-in' : ''}">${k > 0 ? ad1T(78, y + 8, '=', { s: 26, c: '#C2185B' }) : ''}${k5Expr(310, y, T, k === rows ? 24 : 20, k === rows ? '#2B2550' : '#8E86B5', { tap, hl, col: Object.fromEntries(Object.keys(hl).map(q => [q, '#1E9C70'])) })}</g>`; }
      if (st.ready) s += qzTag(500, 86 + n * 66, 'คำตอบ', { s: 13, ...QZ_GRN, w: 60, th: 1 });
      return s; },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1), want = k6fNext(H[st.k]); if (i !== want) return { bad: `ยังทำ ${H[st.k][i]} ไม่ได้ — ${rule}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === n) st.ready = true; },
    key: st => 'o' + k6fNext(H[st.k]), solve(st) { st.k = n; st.ready = true; },
    steps: [k5O(FN, [P.w, str(k5Op(P.fin, '+', [1, 1])), str(k5Op(P.fin, '×', [2, 1])), str(k5Op(P.fin, '+', [1, P.fin[1] > 1 ? P.fin[1] : 2]))].filter(Boolean))], dots: () => [], doneMsg: () => `ถูกต้อง! ${toks(H[0]).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')')} = ${FN}` }; }

Object.assign(AD1_GAMES, {
  /* 731 นักปีนเขาเศษส่วน */
  c6fClimb: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b, c, d, L] = k6fPair([12, 24, 30][lv], { cop: lv > 0, close: lv === 2 }), C = k6fCand(L, b, d), big = a * d > c * b ? 0 : 1, A = `${a}/${b}`, B = `${c}/${d}`;
    return { ready: false, init(st) { st.L = 0; },
      ask: st => !st.L ? `เทียบ ${A} กับ ${B}: เลือกตัวส่วนร่วมที่เป็น ค.ร.น. ของ ${b} และ ${d}` : !st.ready ? 'ตัดแท่งเป็นชิ้นเท่ากันแล้ว — แตะนักปีนเขาที่ขึ้นไปสูงกว่า' : st.done ? `${A} ${k6fSign(a / b, c / d)} ${B}` : `${A} ☐ ${B} — เติมเครื่องหมายใด`,
      hint: st => !st.L ? `จำนวนที่น้อยที่สุดที่ ${b} และ ${d} หารลงตัว` : !st.ready ? `${a * L / b}/${L} กับ ${c * L / d}/${L}` : `${a * L / b}/${L} ${k6fSign(a / b, c / d)} ${c * L / d}/${L}`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), H = 196, y0 = 300;
        [[a, b, 112, '#5B9BE0', '#DCEBFA', A], [c, d, 290, '#F29A4A', '#FFE8D6', B]].forEach(([n, dd, x, col, bg, lab], q) => { const w = 64, sh = st.L ? (st.L === L ? L : dd) : dd, fillH = H * n / dd;
          s += `<g${st.L && !st.ready ? ` data-t="b${q}" class="ad1-tap"` : ''}><rect x="${x - w / 2}" y="${y0 - H}" width="${w}" height="${H}" rx="6" fill="${bg}" stroke="${col}" stroke-width="2.5"/><rect class="${J && !st.L ? '' : ''}" x="${x - w / 2}" y="${(y0 - fillH).toFixed(1)}" width="${w}" height="${fillH.toFixed(1)}" rx="4" fill="${col}" fill-opacity=".85"/>`;
          for (let i = 1; i < sh; i++) s += `<path class="${J && st.L && !st.ready ? 'k5-growx' : ''}" d="M${x - w / 2} ${(y0 - H * i / sh).toFixed(1)} h${w}" stroke="#fff" stroke-width="${sh > 16 ? 1 : 1.6}"/>`;
          s += k6Yeti(x, y0 - fillH - 22, .55, '#fff') + `</g>` + k5Line(x, 84, st.L ? `${lab} = ${n * L / dd}/${L}` : lab, 20, col === '#5B9BE0' ? '#245A9C' : '#B85A1E'); });
        if (st.ready) s += ad1T(201, 200, k6fSign(a / b, c / d), { s: 40, c: '#C2185B' });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF');
        if (!st.L) s += k5Line(497, 92, 'ตัวส่วนร่วม', 15, '#5B3FB8') + k5Line(497, 120, `(ค.ร.น. ของ ${b}, ${d})`, 13, '#7890AC') + k6fCandBtns(C, 414, 160);
        else s += k5Line(497, 96, `ค.ร.น. = ${L}`, 16, '#1E9C70') + k5Line(497, 140, `${A} = ${a * L / b}/${L}`, 15) + k5Line(497, 186, `${B} = ${c * L / d}/${L}`, 15) + (st.ready ? k5Line(497, 240, `${a * L / b}/${L} ${k6fSign(a / b, c / d)} ${c * L / d}/${L}`, 16, '#C2185B') : k5Line(497, 240, 'ใครสูงกว่า?', 14, '#7890AC'));
        return s; },
      tap(id, st) { if (st.ready) return; if (!st.L) { if (id[0] !== 'L') return; const v = +id.slice(1), m = k6fChk(v, L, b, d); if (m) return { bad: m }; st.L = L; k5Mk(st); sfx.pop && sfx.pop(5); return; } const q = +id.slice(1); if (q !== big) return { bad: `${q ? `${c * L / d}/${L}` : `${a * L / b}/${L}`} น้อยกว่า — ตัวส่วนเท่ากัน ดูตัวเศษ` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => st.L ? 'b' + big : 'L' + L, solve(st) { st.L = L; st.ready = true; },
      steps: [k6O(k6fSign(a / b, c / d), ['>', '<', '='])], dots: () => [], doneMsg: () => `ถูกต้อง! ${A} = ${a * L / b}/${L} และ ${B} = ${c * L / d}/${L}` }; },

  /* 732 เส้นจำนวน จำนวนคละ */
  c6fLine: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b, c, d, L] = k6fPair([8, 12, 12][lv], { hi: 8, close: lv === 2 }), w = rnd(1, 6), A = `${w} ${a}/${b}`, B = `${w} ${c}/${d}`, P = [a * L / b, c * L / d], X = i => 70 + i * 460 / L;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => st.k < 2 ? `เส้นจำนวน ${w} ถึง ${w + 1} แบ่งเป็น ${L} ส่วน (ค.ร.น. ของ ${b}, ${d}) — แตะขีดของ ${st.k ? B : A}` : st.done ? `${A} ${k6fSign(a / b, c / d)} ${B}` : `${A} ☐ ${B}`,
      hint: st => st.k < 2 ? `${st.k ? `${c}/${d} = ${P[1]}/${L}` : `${a}/${b} = ${P[0]}/${L}`} นับขีดจาก ${w}` : 'จำนวนที่อยู่ทางขวามากกว่า',
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st);
        s += `<path d="M${X(0)} 210 H${X(L)}" stroke="#2C4466" stroke-width="4" stroke-linecap="round"/>` + ad1T(X(0), 246, w, { s: 18 }) + ad1T(X(L), 246, w + 1, { s: 18 });
        for (let i = 0; i <= L; i++) { const big = i === 0 || i === L; s += `<g${st.k < 2 && !big ? ` data-t="k${i}" class="ad1-tap"` : ''}><rect x="${X(i) - 14}" y="176" width="28" height="56" fill="transparent"/><path d="M${X(i)} ${big ? 192 : 198} V${big ? 228 : 222}" stroke="#2C4466" stroke-width="${big ? 3 : 2}"/></g>`; }
        [[A, P[0], '#3D7CC9', 0], [B, P[1], '#E07B39', 1]].forEach(([lab, p, col, q]) => { if (st.k <= q) return; const up = q === 0; s += `<g pointer-events="none" class="${J && st.k === q + 1 ? 'k5-in' : ''}"><path d="M${X(p)} 210 V${up ? 150 : 268}" stroke="${col}" stroke-width="2.5"/><path d="M${X(p)} ${up ? 150 : 268} l${up ? 34 : 34} ${up ? 9 : -9} l-34 ${up ? 9 : -9}" fill="${col}"/>${k5Line(X(p) + (up ? 0 : 0), up ? 128 : 298, `${lab} = ${w} ${p}/${L}`, 14, col)}</g>`; });
        s += k5Line(300, 66, `${A}  กับ  ${B}`, 20, '#2B2550');
        return s; },
      tap(id, st) { if (st.k >= 2) return; const i = +id.slice(1), want = P[st.k]; if (i !== want) return { bad: `ขีดนี้คือ ${w} ${i}/${L} — ${st.k ? `${c}/${d}` : `${a}/${b}`} = ${want}/${L}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === 2) st.ready = true; },
      key: st => 'k' + P[st.k], solve(st) { st.k = 2; st.ready = true; },
      steps: [k6O(k6fSign(a / b, c / d), ['>', '<', '='])], dots: () => [], doneMsg: () => `ถูกต้อง! ${A} ${k6fSign(a / b, c / d)} ${B}` }; },

  /* 733 จัดพายเป็นวงเต็ม */
  c6fPack: (_i, _b, _m, r) => { const lv = r.lv || 0; let d = 4, q = 2, rr = 1, M = '2 1/3', Mv = 7 / 3;
    for (let t = 0; t < 900; t++) { d = rnd(3, 8); q = rnd(1, 3); rr = rnd(1, d - 1); if (k5G(rr, d) > 1) continue; const [e, f] = k6fFr(2, 9), w = lv === 0 ? q + pick([-1, 1]) : q; if (w < 1 || f === d || (lv > 0 && (k5L(d, f) > 24 || e * d === rr * f))) continue; if (lv === 2 && Math.abs(e / f - rr / d) > .25) continue; M = `${w} ${e}/${f}`; Mv = w + e / f; break; }
    const n = q * d + rr, big = n / d > Mv ? 0 : 1, CV = `${q} ${rr}/${d}`;
    return { ready: false, init(st) { st.p = 0; },
      ask: st => st.p < q ? `เทียบ ${n}/${d} กับ ${M}: มีชิ้นพาย ${n} ชิ้น ชิ้นละ 1/${d} — จัดให้เป็นวงเต็ม` : !st.ready ? `${n}/${d} = ${CV} — แตะจำนวนที่มากกว่า` : st.done ? `${n}/${d} ${k6fSign(n / d, Mv)} ${M}` : `${n}/${d} ☐ ${M}`,
      hint: st => st.p < q ? `${d} ชิ้น = 1 วง` : !st.ready ? (q !== Math.floor(Mv) ? 'ดูจำนวนเต็มก่อน' : `จำนวนเต็มเท่ากัน เทียบ ${rr}/${d} กับเศษส่วนของ ${M}`) : 'ดูการ์ดที่มากกว่า',
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), left = n - st.p * d;
        for (let i = 0; i < st.p; i++) s += `<g class="${J && i === st.p - 1 ? 'k5-in' : ''}">${k5Pie(76 + i * 70, 112, 30, d, d, '#F6C85F')}</g>` + ad1T(76 + i * 70, 160, '1 วง', { s: 12, c: '#7890AC', th: 1 });
        for (let i = 0; i < left; i++) { const x = 64 + (i % 9) * 36, y = 200 + Math.floor(i / 9) * 44, a0 = -Math.PI / 2, a1 = a0 + 2 * Math.PI / d, R = 22; s += `<path d="M${x} ${y + 12} L${(x + R * Math.cos(a0)).toFixed(1)} ${(y + 12 + R * Math.sin(a0)).toFixed(1)} A${R} ${R} 0 0 1 ${(x + R * Math.cos(a1)).toFixed(1)} ${(y + 12 + R * Math.sin(a1)).toFixed(1)}Z" fill="#F6C85F" stroke="#A87A0C" stroke-width="1.6"/>`; }
        s += ad1T(212, 300, st.p < q ? `เหลือ ${left} ชิ้น` : `${st.p} วง กับอีก ${left}/${d}`, { s: 14, c: st.p < q ? '#7890AC' : '#1E9C70', th: 1 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, `${n}/${d}`, 22, '#5B3FB8');
        if (st.p < q) s += bvlBtn('pk', 414, 210, 166, 66, `จัด ${d} ชิ้นเป็น 1 วง`, '#3D7CC9', 15);
        else [[CV, `${n}/${d} =`], [M, 'เทียบกับ']].forEach(([t, lab], k) => { const y = 130 + k * 88; s += k5Line(497, y, lab, 12.5, '#7890AC') + `<g${st.ready ? '' : ` data-t="c${k}" class="ad1-tap"`}><rect x="420" y="${y + 8}" width="154" height="58" rx="14" fill="${st.ready && k === big ? '#D9F2E7' : '#F6FAFF'}" stroke="${st.ready && k === big ? '#1E9C70' : '#3D7CC9'}" stroke-width="2.5"/>${k5Line(497, y + 45, t, 20, '#1C2D48')}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; if (st.p < q) { if (id !== 'pk') return; st.p++; k5Mk(st); sfx.pop && sfx.pop(st.p + 4); return; } const k = +id.slice(1); if (k !== big) return { bad: `${k ? M : CV} น้อยกว่า` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => st.p < q ? 'pk' : 'c' + big, solve(st) { st.p = q; st.ready = true; },
      steps: [k6O(k6fSign(n / d, Mv), ['>', '<', '='])], dots: () => [], doneMsg: () => `ถูกต้อง! ${n}/${d} = ${CV} ${k6fSign(n / d, Mv)} ${M}` }; },

  /* 734 เรียงลำดับ */
  c6fOrder: (_i, _b, _m, r) => { const lv = r.lv || 0; let V = [], L = 12;
    for (let t = 0; t < 3000; t++) { L = pick([12, 18, 20, 24]); const dv = range(2, L).filter(x => L % x === 0 && x < L + 1), w = rnd(1, 3), S = new Set(), out = [];
      for (let k = 0; k < 4; k++) { const dd = pick(dv), nn = rnd(1, dd - 1); if (k5G(nn, dd) > 1) continue; const wh = lv === 0 ? 0 : lv === 1 ? (k < 2 ? 0 : rnd(1, 2)) : w; const v = (wh * dd + nn) * L / dd; if (S.has(v)) continue; S.add(v); out.push({ t: wh ? `${wh} ${nn}/${dd}` : `${nn}/${dd}`, v, wh, e: `${wh ? wh + ' ' : ''}${nn * L / dd}/${L}` }); }
      if (out.length === 4 && new Set(out.map(o => o.t.split('/')[1])).size >= 3) { V = shuffle(out); break; } }
    if (V.length < 4) V = [{ t: '1/2', v: 6, e: '6/12' }, { t: '1/3', v: 4, e: '4/12' }, { t: '3/4', v: 9, e: '9/12' }, { t: '5/6', v: 10, e: '10/12' }];
    const desc = lv === 2, ord = V.map((o, i) => i).sort((x, y) => desc ? V[y].v - V[x].v : V[x].v - V[y].v), mx = V[ord[3]];
    return { ready: false, init(st) { st.eq = false; st.o = []; },
      ask: st => !st.eq ? `เรียงจาก${desc ? 'มากไปน้อย' : 'น้อยไปมาก'} — แตะ “ทำส่วนให้เท่ากัน” ก่อน` : !st.ready ? `แตะการ์ดเรียงจาก${desc ? 'มากไปน้อย' : 'น้อยไปมาก'} (${st.o.length}/4)` : st.done ? ord.map(i => V[i].t).join(desc ? ' > ' : ' < ') : `จำนวนที่${desc ? 'น้อย' : 'มาก'}ที่สุดคือข้อใด`,
      hint: st => !st.eq ? `ค.ร.น. ของตัวส่วนคือ ${L}` : !st.ready ? `ดูตัวเศษเมื่อส่วนเป็น ${L} — ต่อไปคือ ${V[ord[st.o.length]].t}` : 'ดูการ์ดใบสุดท้ายที่เรียง',
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(30, 30, 540, 290, '#C9B4F2', '#fff'); const J = k5J(st);
        V.forEach((o, i) => { const x = 60 + i * 124, on = st.o.includes(i); s += `<g${st.eq && !on && !st.ready ? ` data-t="c${i}" class="ad1-tap"` : ''}><rect x="${x}" y="52" width="110" height="${st.eq ? 104 : 74}" rx="14" fill="${on ? '#EEF2F7' : '#F6FAFF'}" stroke="${on ? '#C7D6E6' : '#3D7CC9'}" stroke-width="2.5"/>${k5Line(x + 55, 98, o.t, 20, on ? '#A9B6C6' : '#1C2D48')}${st.eq ? `<g class="${J && !st.o.length ? 'k5-in' : ''}">${k5Line(x + 55, 142, '= ' + o.e, 14, on ? '#A9B6C6' : '#1E9C70')}</g>` : ''}</g>`; });
        for (let k = 0; k < 4; k++) { const x = 60 + k * 124, o = V[st.o[k]]; s += `<rect x="${x}" y="200" width="110" height="70" rx="14" fill="${o ? '#D9F2E7' : '#fff'}" stroke="${o ? '#1E9C70' : '#C7D6E6'}" stroke-width="2" stroke-dasharray="${o ? '' : '6 4'}"/>` + (o ? `<g class="${J && k === st.o.length - 1 ? 'k5-in' : ''}">${k5Line(x + 55, 244, o.t, 20, '#1C2D48')}</g>` : '') + (k < 3 ? ad1T(x + 117, 244, desc ? '>' : '<', { s: 20, c: '#C2185B' }) : ''); }
        s += ad1T(300, 296, desc ? 'มาก → น้อย' : 'น้อย → มาก', { s: 13, c: '#7890AC', th: 1 });
        if (!st.eq) s += bvlBtn('eq', 190, 168, 220, 28, `ทำส่วนให้เท่ากัน (ค.ร.น. = ${L})`, '#3D7CC9', 13);
        return s; },
      tap(id, st) { if (st.ready) return; if (!st.eq) { if (id !== 'eq') return { bad: 'ทำส่วนให้เท่ากันก่อน จึงเทียบง่าย' }; st.eq = true; k5Mk(st); sfx.pop && sfx.pop(4); return; } const i = +id.slice(1), want = ord[st.o.length]; if (i !== want) return { bad: `${V[i].t} = ${V[i].e} ยังไม่ใช่ตัวที่${desc ? 'มาก' : 'น้อย'}ที่สุดที่เหลือ` }; st.o.push(i); k5Mk(st); sfx.pop && sfx.pop(st.o.length + 4); if (st.o.length === 4) st.ready = true; },
      key: st => st.eq ? 'c' + ord[st.o.length] : 'eq', solve(st) { st.eq = true; st.o = [...ord]; st.ready = true; },
      steps: [k5O(desc ? V[ord[3]].t : mx.t, V.map(o => o.t))], dots: () => [], doneMsg: () => `ถูกต้อง! ${ord.map(i => V[i].t).join(desc ? ' > ' : ' < ')}` }; },

  /* 735 บวกลบเศษส่วนด้วย ค.ร.น. */
  c6fAdd: (_i, _b, _m, r) => { const lv = r.lv || 0; let P; for (let t = 0; t < 2000 && !P; t++) { const p = k6fPair(24, { cop: lv > 0 }); const [a, b, c, d] = p; if (lv === 1 && a * d <= c * b) continue; if (lv === 2 && a * d + c * b <= b * d) continue; if (lv === 0 && a * d + c * b >= b * d) continue; P = p; } P = P || [1, 3, 1, 4, 12];
    const [a, b, c, d, L] = P, op = lv === 1 ? '−' : '+', A2 = a * L / b, C2 = c * L / d, R = op === '+' ? A2 + C2 : A2 - C2, RS = `${R}/${L}`, SS = k5S(R, L), Cd = k6fCand(L, b, d), Wd = lv === 2 ? 150 : 300;
    return { ready: false, init(st) { st.L = 0; },
      ask: st => !st.L ? `${a}/${b} ${op} ${c}/${d}: ตัดแถบเป็นชิ้นเท่ากัน — เลือก ค.ร.น. ของ ${b} และ ${d}` : st.done ? `${a}/${b} ${op} ${c}/${d} = ${SS}` : st.step === 0 ? `${A2}/${L} ${op} ${C2}/${L} = ?` : `${RS} เขียนเป็น${R > L ? 'จำนวนคละ' : 'เศษส่วนอย่างต่ำ'}ได้เท่าใด`,
      hint: st => !st.L ? `จำนวนน้อยที่สุดที่ ${b} และ ${d} หารลงตัว` : st.step === 0 ? `${A2} ${op} ${C2} = ${R} ตัวส่วนคงเดิม` : `หารด้วย ห.ร.ม. ของ ${R} และ ${L} / แยกจำนวนเต็ม`,
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st), X0 = 56;
        const bar = (n, dd, y, col, lab, cls = '') => { let o = `<g class="${cls}">`; const parts = st.L ? L : dd, per = st.L ? L / dd : 1; for (let i = 0; i < Math.ceil(n * per / parts) * parts || i < parts; i++) { if (i >= Math.max(parts, Math.ceil(n * per / parts) * parts)) break; const x = X0 + (i % parts) * Wd / parts + Math.floor(i / parts) * (Wd + 10); o += `<rect x="${x.toFixed(1)}" y="${y}" width="${(Wd / parts).toFixed(1)}" height="32" fill="${i < n * per ? col : '#fff'}" stroke="#7890AC" stroke-width="${parts > 16 ? .8 : 1.4}"/>`; } return o + `</g>` + k5Line(X0 - 8, y + 24, lab, 14, '#2B2550', 'end'); };
        s += bar(a, b, 84, '#5B9BE0', `${a}/${b}`) + bar(c, d, 144, op === '−' ? '#F7A8C8' : '#F29A4A', `${c}/${d}`);
        if (st.L) { s += ad1T(212, 206, op === '+' ? 'รวมกัน' : 'นำแถบล่างออกจากแถบบน', { s: 13, c: '#7890AC', th: 1 }); const parts = L; let o = `<g class="${J ? 'k5-growx' : ''}">`; const tot = Math.max(1, Math.ceil(R / L)); for (let i = 0; i < tot * parts; i++) { const x = X0 + (i % parts) * Wd / parts + Math.floor(i / parts) * (Wd + 10); o += `<rect x="${x.toFixed(1)}" y="222" width="${(Wd / parts).toFixed(1)}" height="32" fill="${i < R ? (op === '+' && i >= A2 ? '#F29A4A' : '#5B9BE0') : '#fff'}" stroke="#7890AC" stroke-width="${parts > 16 ? .8 : 1.4}"/>`; } s += o + '</g>' + k5Line(X0 - 8, 246, '=', 18, '#C2185B', 'end') + (st.step > 0 || st.done ? k5Line(212, 290, `${RS}${SS !== RS ? ' = ' + SS : ''}`, 16, '#1E9C70') : ''); }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF');
        if (!st.L) s += k5Line(497, 92, 'ตัดเป็นชิ้นละ 1/?', 15, '#5B3FB8') + k5Line(497, 120, `(ค.ร.น. ของ ${b}, ${d})`, 13, '#7890AC') + k6fCandBtns(Cd, 414, 160);
        else s += k5Line(497, 96, `ชิ้นละ 1/${L}`, 16, '#1E9C70') + k5Line(497, 140, `${a}/${b} = ${A2}/${L}`, 15) + k5Line(497, 184, `${c}/${d} = ${C2}/${L}`, 15) + k5Line(497, 236, `${A2}/${L} ${op} ${C2}/${L}`, 15, '#C2185B');
        return s; },
      tap(id, st) { if (st.L) return; const v = +id.slice(1), m = k6fChk(v, L, b, d); if (m) return { bad: m }; st.L = L; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'L' + L, solve(st) { st.L = L; st.ready = true; },
      steps: [k5O(RS, [`${op === '+' ? a + c : Math.abs(a - c)}/${op === '+' ? b + d : Math.abs(b - d) || L}`, `${R + 1}/${L}`, `${R}/${L * 2}`, `${op === '+' ? A2 + C2 + 1 : A2 + C2}/${L}`]), ...(SS !== RS ? [k5O(SS, [k5S(R + 1, L), R > L ? `1 ${R}/${L}` : `${R}/${L * 2}`, k5S(R, L + 1), `${Math.floor(R / L) + 1} ${R % L || 1}/${L}`])] : [])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a}/${b} ${op} ${c}/${d} = ${A2}/${L} ${op} ${C2}/${L} = ${SS}` }; },

  /* 736 บวกลบจำนวนคละ: ขั้นตอน */
  c6fMixOp: (_i, _b, _m, r) => { const lv = r.lv || 0; let P; for (let t = 0; t < 4000 && !P; t++) { const [a, b, c, d, L] = k6fPair(24, { hi: 8 }), A2 = a * L / b, C2 = c * L / d, w1 = rnd(2, 5), w2 = rnd(1, w1 - 1); if (lv === 0 && A2 + C2 >= L) continue; if (lv === 1 && A2 + C2 <= L) continue; if (lv === 2 && A2 >= C2) continue; P = { a, b, c, d, L, A2, C2, w1, w2 }; } P = P || { a: 1, b: 3, c: 1, d: 4, L: 12, A2: 4, C2: 3, w1: 3, w2: 1 };
    const { a, b, c, d, L, A2, C2, w1, w2 } = P, op = lv === 2 ? '−' : '+', A = `${w1} ${a}/${b}`, B = `${w2} ${c}/${d}`, tot = op === '+' ? (w1 + w2) * L + A2 + C2 : (w1 - w2) * L + A2 - C2, FN = k5S(tot, L);
    const SEQ = lv === 0 ? ['eq', 'fr', 'wh'] : lv === 1 ? ['eq', 'fr', 'cy', 'wh'] : ['eq', 'br', 'fr', 'wh'];
    const LAB = { eq: 'ทำส่วนให้เท่ากัน', fr: op === '+' ? 'บวกเศษส่วน' : 'ลบเศษส่วน', wh: op === '+' ? 'บวกจำนวนเต็ม' : 'ลบจำนวนเต็ม', cy: 'เศษเกิน ทด 1', br: 'กระจาย 1 เป็นเศษส่วน', xx: 'นำตัวส่วนมาบวกกัน' };
    const LINE = { eq: `= ${w1} ${A2}/${L} ${op} ${w2} ${C2}/${L}`, br: `${w1} ${A2}/${L} = ${w1 - 1} ${A2 + L}/${L}`, fr: op === '+' ? `เศษส่วน ${A2}/${L} + ${C2}/${L} = ${A2 + C2}/${L}` : `เศษส่วน ${A2 + L}/${L} − ${C2}/${L} = ${A2 + L - C2}/${L}`, cy: `${A2 + C2}/${L} = 1 ${A2 + C2 - L}/${L}`, wh: lv === 0 ? `จำนวนเต็ม ${w1} + ${w2} = ${w1 + w2}` : lv === 1 ? `จำนวนเต็ม ${w1} + ${w2} + 1 = ${w1 + w2 + 1}` : `จำนวนเต็ม ${w1 - 1} − ${w2} = ${w1 - 1 - w2}` };
    const BT = shuffle([...SEQ, 'xx']);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `${A} ${op} ${B} — แตะขั้นตอนถัดไป (${st.k}/${SEQ.length})` : st.done ? `${A} ${op} ${B} = ${FN}` : 'ผลลัพธ์เท่ากับเท่าใด',
      hint: st => !st.ready ? `ขั้นต่อไป: ${LAB[SEQ[st.k]]}` : 'รวมจำนวนเต็มกับเศษส่วนที่ได้',
      draw(st) { let s = k5Bg({ gem: false }) + k6Left(); const J = k5J(st);
        s += k5Line(212, 96, `${A} ${op} ${B}`, 22, '#2B2550');
        SEQ.slice(0, st.k).forEach((k, i) => { s += `<g class="${J && i === st.k - 1 ? 'k5-in' : ''}">${k5Line(212, 140 + i * 40, LINE[k], 15.5, k === 'eq' ? '#245A9C' : k === 'cy' || k === 'br' ? '#C2185B' : '#1E9C70')}</g>`; });
        if (st.ready) s += k5Line(212, 300, st.done ? `= ${FN}` : '= ?', 18, '#1E9C70');
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF');
        BT.forEach((k, q) => { const done = SEQ.indexOf(k) >= 0 && SEQ.indexOf(k) < st.k, y = 72 + q * 47; s += done || st.ready ? `<rect x="414" y="${y}" width="166" height="40" rx="12" fill="${done ? '#D9F2E7' : '#EEF2F7'}"/>${k5Line(497, y + 26, LAB[k], 13.5, done ? '#1E9C70' : '#A9B6C6')}` : bvlBtn(k, 414, y, 166, 40, LAB[k], k === 'xx' ? '#8A7FC4' : '#3D7CC9', 13.5); });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'xx') return { bad: 'ห้ามบวกตัวส่วน — ต้องทำส่วนให้เท่ากันก่อน แล้วบวกลบเฉพาะตัวเศษ' }; if (id !== SEQ[st.k]) return { bad: `ยังไม่ถึงขั้น “${LAB[id]}” — ต้อง${LAB[SEQ[st.k]]}ก่อน` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === SEQ.length) st.ready = true; },
      key: st => SEQ[st.k], solve(st) { st.k = SEQ.length; st.ready = true; },
      steps: [k5O(FN, [op === '+' ? k5S(tot - L, L) : k5S(tot + L, L), `${op === '+' ? w1 + w2 : w1 - w2} ${op === '+' ? a + c : Math.abs(a - c) || 1}/${op === '+' ? b + d : Math.abs(b - d) || 2}`, k5S(tot + 1, L), k5S(tot, L * 2)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${A} ${op} ${B} = ${FN}` }; },

  /* 737–739 ระคน */
  c6fBrk: (_i, _b, _m, r) => k6fOrd('b', r), c6fNoBrk: (_i, _b, _m, r) => k6fOrd('n', r), c6fBoth: (_i, _b, _m, r) => k6fOrd('m', r),

  /* 740 นักสืบโจทย์ 2 ขั้นตอน */
  c6fTwo: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { let N = 600, a = 1, b = 3; for (let t = 0; t < 300; t++) { b = rnd(3, 8); a = rnd(2, b - 1); if (k5G(a, b) === 1) { N = b * rnd(4, 30) * 5; if (N <= 1500) break; } } const u = N * a / b, R = N - u, dd = rnd(3, 12);
      return k5fAnalyze({ L: [`${nm}มีเงิน ${fmt(N)} บาท ใช้ ${a}/${b} ของเงินซื้อหนังสือ`, `อีก ${dd} วันจะถึงวันเกิด ${nm}เหลือเงินกี่บาท`], chips: [[`${fmt(N)} บาท`, 1], [`ใช้ ${a}/${b}`, 1], [`${dd} วัน`, 0]], e: `${N} − ${a}/${b} × ${N}`, ew: [`${a}/${b} × ${N}`, `${N} − ${a}/${b}`, `${N} ÷ ${a}/${b} − ${dd}`], ans: String(R), aw: [String(u), String(R - dd), String(N - N / b)], unit: 'บาท', model: 'of', mp: { a: b - a, b, top: `${fmt(N)} บาท` }, why: `ใช้ไป ${a}/${b} × ${N} = ${u} แล้วนำไปลบจาก ${N}` }); }
    if (lv === 1) { let A, B, Ai, Bi, R; for (let t = 0; t < 900; t++) { const X = k5Mix(4, 7, 6), Y = k5Mix(1, 3, 6); Ai = [X[0] * X[2] + X[1], X[2]]; Bi = [Y[0] * Y[2] + Y[1], Y[2]]; if (X[2] === Y[2] || k5L(X[2], Y[2]) > 24) continue; const D = k5Op(Ai, '−', Bi); if (!(D[0] > 0)) continue; R = k5Op(D, '÷', [2, 1]); if (R[1] <= 24) { A = k5M(...X); B = k5M(...Y); break; } } const p = rnd(4, 9) * 10;
      return k5fAnalyze({ L: [`แม่ซื้อส้ม ${A} กก. ให้ป้า ${B} กก. ที่เหลือแบ่งให้ลูก 2 คน`, `คนละเท่า ๆ กัน ส้มราคา กก. ละ ${p} บาท ลูกได้ส้มคนละกี่กิโลกรัม`], chips: [[`${A} กก.`, 1], [`ให้ป้า ${B} กก.`, 1], [`${p} บาท`, 0]], e: `(${A} − ${B}) ÷ 2`, ew: [`${A} − ${B} ÷ 2`, `(${A} + ${B}) ÷ 2`, `(${A} − ${B}) × 2`], ans: k5S(...R), aw: [k5S(...k5Op(Ai, '−', Bi)), k5S(...k5Op(Ai, '−', k5Op(Bi, '÷', [2, 1]))), k5S(...k5Op(R, '+', [1, 1]))], unit: 'กิโลกรัม', model: 'rem', mp: { va: Ai[0] / Ai[1], vb: Bi[0] / Bi[1], a: A, b: B }, why: 'หาส่วนที่เหลือก่อน (ในวงเล็บ) แล้วหารด้วย 2' }); }
    let X, a = 2, b = 3, Ai, R; for (let t = 0; t < 900; t++) { X = k5Mix(2, 6, 4); b = rnd(2, 5); a = rnd(1, b - 1); if (k5G(a, b) > 1) continue; Ai = [X[0] * X[2] + X[1], X[2]]; R = k5Op(Ai, '−', k5Op([a, b], '×', Ai)); if (R[1] <= 30 && R[0] > 0) break; } const A = k5M(...X), mi = rnd(5, 20);
    return k5fAnalyze({ L: [`ถังใบหนึ่งจุน้ำ ${A} ลิตร ตอนนี้มีน้ำอยู่ ${a}/${b} ของถัง`, `เปิดน้ำมา ${mi} นาทีแล้ว ต้องเติมน้ำอีกกี่ลิตรจึงจะเต็มถัง`], chips: [[`จุ ${A} ลิตร`, 1], [`มีน้ำ ${a}/${b} ถัง`, 1], [`${mi} นาที`, 0]], e: `${A} − ${a}/${b} × ${A}`, ew: [`${a}/${b} × ${A}`, `${A} − ${a}/${b}`, `${A} ÷ ${a}/${b}`], ans: k5S(...R), aw: [k5S(...k5Op([a, b], '×', Ai)), k5S(...k5Op(Ai, '−', [a, b])), k5S(...k5Op(R, '+', [1, 1]))], unit: 'ลิตร', model: 'of', mp: { a, b, top: `${A} ลิตร` }, why: `มีน้ำ ${a}/${b} × ${A} ลิตร ที่ต้องเติม = ความจุ − น้ำที่มี` }); },

  /* 741 แถบหลายขั้น */
  c6fStage: (_i, _b, _m, r) => { const lv = r.lv || 0, nS = lv === 2 ? 3 : 2; let F, N;
    for (let t = 0; t < 900; t++) { F = range(1, nS).map(() => k6fFr(2, nS === 3 ? 4 : 5)); const den = F.reduce((x, f) => x * f[1], 1); N = den * rnd(1, Math.max(1, Math.floor((nS === 3 ? 240 : 600) / den))) * (nS === 3 ? 1 : 5); if (N >= 60 && N <= 1200) break; }
    const AMT = [N]; F.forEach(([a, b]) => { const cur = AMT[AMT.length - 1]; AMT.push(cur - cur * a / b); }); const used = N - AMT[nS], U = lv === 0 ? 'บาท' : lv === 1 ? 'บาท' : 'กิโลกรัม';
    const TX = lv === 2 ? [`ข้าวสาร ${fmt(N)} กก. ขายไป ${F[0][0]}/${F[0][1]}`, `แบ่งให้เพื่อน ${F[1][0]}/${F[1][1]} ของที่เหลือ แล้วหุง ${F[2][0]}/${F[2][1]} ของที่เหลือ เหลือข้าวกี่กิโลกรัม`] : [`มีเงิน ${fmt(N)} บาท ใช้ ${F[0][0]}/${F[0][1]} ซื้อเสื้อ แล้วใช้ ${F[1][0]}/${F[1][1]} ของเงินที่เหลือซื้อรองเท้า`, lv === 1 ? 'ใช้เงินไปทั้งหมดกี่บาท' : 'เหลือเงินกี่บาท'], ANS = lv === 1 ? used : AMT[nS];
    return { ready: false, init(st) { st.s = 0; st.t = []; },
      ask: st => !st.ready ? `ขั้นที่ ${st.s + 1}: แถบแบ่ง ${F[st.s][1]} ส่วน แตะส่วนที่${lv === 2 ? ['ขาย', 'ให้เพื่อน', 'หุง'][st.s] : ['ซื้อเสื้อ', 'ซื้อรองเท้า'][st.s]}ให้ครบ ${F[st.s][0]} ส่วน` : st.done ? `ตอบ ${fmt(ANS)} ${U}` : (lv === 1 ? 'ใช้เงินไปทั้งหมดกี่บาท' : lv === 2 ? 'เหลือข้าวกี่กิโลกรัม' : 'เหลือเงินกี่บาท'),
      hint: st => !st.ready ? `${F[st.s][0]}/${F[st.s][1]} ของ ${fmt(AMT[st.s])}` : lv === 1 ? `${fmt(N)} − ${fmt(AMT[nS])}` : 'ดูแถบสุดท้ายที่เหลือ',
      draw(st) { let s = k5Bg({ gem: false }) + k5Card(20, 30, 560, 82, '#C9B4F2', '#fff') + k5Line(300, 62, TX[0], 15.5) + k5Line(300, 94, TX[1], 15.5); const J = k5J(st), W = 380, X0 = 110;
        F.forEach(([a, b], k) => { if (k > st.s) return; const y = 128 + k * (nS === 3 ? 62 : 82), w = W * AMT[k] / N, done = k < st.s || st.ready; s += k5Line(X0 - 10, y + 22, fmt(AMT[k]), 13.5, '#245A9C', 'end');
          for (let i = 0; i < b; i++) { const on = done ? i < a : k === st.s && st.t.includes(i); s += `<g${!done && k === st.s && !on ? ` data-t="p${i}" class="ad1-tap"` : ''}><rect class="${J && on && k === st.s && st.t[st.t.length - 1] === i ? 'k5-pop' : ''}" x="${(X0 + i * w / b).toFixed(1)}" y="${y}" width="${(w / b).toFixed(1)}" height="32" fill="${on ? '#F7A8C8' : '#8DC4EE'}" stroke="#2F6DB8" stroke-width="2"/>${on ? `<path d="M${(X0 + i * w / b + 3).toFixed(1)} ${y + 29} L${(X0 + (i + 1) * w / b - 3).toFixed(1)} ${y + 3}" stroke="#E5487A" stroke-width="2"/>` : ''}</g>`; }
          if (done) { const uw = w * a / b; let c1 = X0 + uw / 2, c2 = X0 + uw + (w - uw) / 2; if (c2 - c1 < 60) { const m = (c1 + c2) / 2; c1 = m - 30; c2 = m + 30; } s += `<path d="M${X0} ${y + 38} q0 6 6 6 H${(X0 + uw - 6).toFixed(1)} q6 0 6 -6" fill="none" stroke="#E5487A" stroke-width="2"/>` + ad1T(c1.toFixed(1), y + 58, `ใช้ ${fmt(AMT[k] - AMT[k + 1])}`, { s: 12, c: '#C2185B', th: 1 }) + ad1T(c2.toFixed(1), y + 58, `เหลือ ${fmt(AMT[k + 1])}`, { s: 12, c: '#1E9C70', th: 1 }); } });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.t.includes(i)) return; st.t.push(i); k5Mk(st); sfx.pop && sfx.pop(st.t.length + 3); if (st.t.length === F[st.s][0]) { st.s++; st.t = []; if (st.s === nS) { st.s = nS - 1; st.ready = true; } } },
      key: st => 'p' + range(0, F[st.s][1] - 1).find(i => !st.t.includes(i)), solve(st) { st.s = nS - 1; st.t = []; st.ready = true; },
      steps: [k6O(fmt(ANS), [fmt(lv === 1 ? AMT[nS] : used), fmt(N - N * F[0][0] / F[0][1] - N * F[1][0] / F[1][1]).replace(/^-.*/, fmt(ANS + 10)), fmt(ANS + AMT[nS - 1] / F[nS - 1][1]), fmt(AMT[1])])], dots: () => [], doneMsg: () => `ถูกต้อง! ${lv === 1 ? `ใช้ไป ${fmt(N)} − ${fmt(AMT[nS])}` : 'เหลือ'} = ${fmt(ANS)} ${U}` }; },

  /* 742 เรียงการ์ดแสดงวิธีทำ */
  c6fShow: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { let a = 1, b = 4, c = 1, d = 3, N = 120; for (let t = 0; t < 500; t++) { b = rnd(2, 5); a = rnd(1, b - 1); d = rnd(2, 5); c = rnd(1, d - 1); if (k5G(a, b) > 1 || k5G(c, d) > 1) continue; N = b * d * rnd(2, 10); break; } const u1 = N * a / b, R1 = N - u1, u2 = R1 * c / d, R2 = R1 - u2;
      return k5fShow({ L: [`${nm}มีขนม ${N} ชิ้น แจกเพื่อน ${a}/${b} ของทั้งหมด แล้วแจกน้อง ${c}/${d} ของที่เหลือ`, 'เหลือขนมกี่ชิ้น'], cards: [`แจกเพื่อน ${a}/${b} × ${N} = ${u1} ชิ้น`, `เหลือ ${N} − ${u1} = ${R1} ชิ้น`, `แจกน้อง ${c}/${d} × ${R1} = ${u2} ชิ้น`, `เหลือ ${R1} − ${u2} = ${R2} ชิ้น`, 'ตอบ ? ชิ้น'], ans: String(R2), aw: [String(R1), String(u1 + u2), String(N - u1 - N * c / d === R2 ? R2 + 1 : N - u1 - Math.round(N * c / d))], why: `${R1} − ${u2} = ${R2}` }); }
    if (lv === 1) { let X, Y; for (let t = 0; t < 500; t++) { X = k5Mix(2, 4, 6); Y = k5Mix(1, 1, 6); if (X[2] !== Y[2] && k5L(X[2], Y[2]) <= 24) break; } const A = k5M(...X), B = k5M(...Y), Ai = [X[0] * X[2] + X[1], X[2]], Bi = [Y[0] * Y[2] + Y[1], Y[2]], S1 = k5Op(Ai, '+', Bi), p = rnd(2, 4), R = k5Op(S1, '×', [p, 1]);
      return k5fShow({ L: [`ผสมน้ำหวาน ${A} ลิตร กับน้ำเปล่า ${B} ลิตร ได้น้ำหวาน 1 เหยือก`, `ทำแบบนี้ ${p} เหยือก ได้น้ำหวานกี่ลิตร`], cards: [`1 เหยือก ${A} + ${B} = ${k5S(...S1)} ลิตร`, `${p} เหยือก ${k5S(...S1)} × ${p}`, `= ${k5S(...R)} ลิตร`, 'ตอบ ? ลิตร'], ans: k5S(...R), aw: [k5S(...S1), k5S(...k5Op(R, '+', [1, 1])), k5S(...k5Op(Ai, '×', [p, 1]))], why: `${k5S(...S1)} × ${p} = ${k5S(...R)}` }); }
    let L = 24, k = 3, a = 3, b = 4; for (let t = 0; t < 500; t++) { b = rnd(2, 5); a = rnd(1, b - 1); if (k5G(a, b) > 1) continue; k = rnd(4, 9); L = k * a; if ((L * 2) % b === 0 || true) break; } const Lm = `${L}`, piece = `${a}/${b}`, n = L * b / a, pr = rnd(2, 5) * 5;
    return k5fShow({ L: [`ผ้ายาว ${Lm} เมตร ตัดเป็นผืนละ ${piece} เมตร`, `ขายผืนละ ${pr} บาท ได้เงินกี่บาท`], cards: [`จำนวนผืน ${Lm} ÷ ${piece}`, `= ${Lm} × ${b}/${a} = ${n} ผืน`, `เงิน ${n} × ${pr} = ${n * pr} บาท`, 'ตอบ ? บาท'], ans: String(n * pr), aw: [String(L * pr), String(n * pr + pr), String(n + pr)], why: `${n} × ${pr} = ${n * pr}` }); }
});
k6Wrap(K6F_KINDS);

/* ด่าน 731–742 */
k6Attach([[731, 'c6fClimb', 'นักปีนเขาเศษส่วน'], [732, 'c6fLine', 'ปักธงจำนวนคละ'], [733, 'c6fPack', 'จัดพายเป็นวงเต็ม'], [734, 'c6fOrder', 'เรียงเศษส่วน'], [735, 'c6fAdd', 'ตัดแถบบวกลบ'], [736, 'c6fMixOp', 'ขั้นตอนจำนวนคละ'],
  [737, 'c6fBrk', 'ระคนมีวงเล็บ'], [738, 'c6fNoBrk', 'ระคนไม่มีวงเล็บ'], [739, 'c6fBoth', 'ระคนผสม'], [740, 'c6fTwo', 'นักสืบโจทย์ 2 ขั้น'], [741, 'c6fStage', 'แถบโจทย์หลายขั้น'], [742, 'c6fShow', 'เรียงวิธีทำ']], LESSONS_P6C2);
