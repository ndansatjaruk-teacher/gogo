/* =========================================================
   v421 แบบฝึกหัดเสริม ป.5 บทที่ 7 รูปสี่เหลี่ยม (ด่าน 631–650) · Q.addPlay · คำนำหน้า k5q · ชนิดเกม c5q* · ใช้ตัวช่วย k5* ของ p5qf.js
   กระดานจุด 13 × 9 (k5qX/k5qY) · k5qMake() สุ่มรูปแต่ละชนิดบนจุด · k5qDraw() วาดรูป + เครื่องหมายด้านเท่า ด้านขนาน มุมฉาก
   631 c5qKind   รูปมาทีละรูป แตะชื่อชนิด → เห็นเครื่องหมายสมบัติ
   632 c5qDiag   แตะจุดยอดตรงข้ามลากเส้นทแยงมุมทั้งสอง → เห็นยาวเท่ากัน / แบ่งครึ่ง / ตั้งฉาก
   633 c5qProps  แตะทุกรูปที่มีสมบัติที่กำหนด (ด้านขนาน 2 คู่ มุมฉากทุกมุม …)
   634–639 c5qBuildPar / c5qBuildKite / c5qBuildTrap / c5qDiagEq / c5qDiagBis / c5qDiagPerp  สร้างรูปบนกระดานจุด: แตะจุดยอดที่ขาดให้ได้รูปตามเงื่อนไข
   640 c5qBaseH  แตะความสูงที่คู่กับฐานที่กำหนด (มีเส้นหลอก: ด้านเอียง / ความสูงของฐานอีกด้าน)
   641–650 ดูหัวข้อถัดไปในไฟล์
   ไฟล์นี้อยู่หลัง p5qk.js
   ========================================================= */
const K5Q_G = 28, k5qX = i => 44 + i * K5Q_G, k5qY = j => 300 - j * K5Q_G, k5qP = p => [k5qX(p[0]), k5qY(p[1])];
const K5Q_SH = { sq: 'จัตุรัส', re: 'ผืนผ้า', rh: 'ขนมเปียกปูน', pa: 'ด้านขนาน', tr: 'คางหมู', ki: 'รูปว่าว' }, K5Q_T = Object.keys(K5Q_SH);
const K5Q_DG = { sq: 'ยาวเท่ากัน แบ่งครึ่งซึ่งกันและกัน และตั้งฉากกัน', re: 'ยาวเท่ากัน และแบ่งครึ่งซึ่งกันและกัน', rh: 'แบ่งครึ่งซึ่งกันและกัน และตั้งฉากกัน', pa: 'แบ่งครึ่งซึ่งกันและกัน', ki: 'ตั้งฉากกัน (เส้นหนึ่งแบ่งครึ่งอีกเส้น)', tr: 'ไม่ได้ยาวเท่ากัน ไม่แบ่งครึ่ง และไม่ตั้งฉาก' };
const k5qD2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, k5qSub = (a, b) => [a[0] - b[0], a[1] - b[1]], k5qCr = (u, v) => u[0] * v[1] - u[1] * v[0], k5qDot = (u, v) => u[0] * v[0] + u[1] * v[1];
/* สุ่มรูปบนกระดานจุด (จุดยอดทวนเข็ม A B C D) */
function k5qMake(t, o = {}) { for (let tries = 0; tries < 400; tries++) { let P;
    if (t === 'sq') { const a = rnd(3, 5), b = o.axis ? 0 : rnd(0, 1); P = [[0, 0], [a, b], [a - b, a + b], [-b, a]]; }
    else if (t === 're') { if (o.axis || rnd(0, 1)) { const w = rnd(3, 7), h = rnd(2, 5); if (w === h) continue; P = [[0, 0], [w, 0], [w, h], [0, h]]; } else P = [[0, 0], [4, 2], [3, 4], [-1, 2]]; }
    else if (t === 'rh') { const h = rnd(2, 5), k = rnd(2, 4); if (h === k) continue; P = [[0, -k], [h, 0], [0, k], [-h, 0]]; }
    else if (t === 'pa') { const w = rnd(3, 6), s = pick([-2, -1, 1, 2, 3]), h = rnd(2, 4); if (w * w === s * s + h * h) continue; P = [[0, 0], [w, 0], [w + s, h], [s, h]]; }
    else if (t === 'tr') { const w = rnd(4, 7), s = rnd(0, 2), tt = rnd(1, w - 1), h = rnd(2, 4); if (tt === w) continue; P = [[0, 0], [w, 0], [s + tt, h], [s, h]]; }
    else if (t === 'ki') { const w = rnd(2, 3), h1 = rnd(1, 3), h2 = rnd(3, 5); if (h1 === h2) continue; P = [[0, -h2], [w, 0], [0, h1], [-w, 0]]; }
    else { P = [[0, 0], [rnd(4, 6), rnd(-1, 1)], [rnd(4, 7), rnd(3, 5)], [rnd(-1, 1), rnd(2, 4)]]; if (k5qType(P) !== 'gen') continue; }
    if (o.rot !== false && !o.axis && rnd(0, 1)) P = P.map(([x, y]) => [-y, x]);
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), W = o.W || 12, H = o.H || 8; if (w > W - 1 || h > H - 1) continue;
    const dx = Math.floor((W - w) / 2) - Math.min(...xs) + (o.dx || 0), dy = Math.floor((H - h) / 2) - Math.min(...ys); return P.map(([x, y]) => [x + dx, y + dy]); }
  return [[3, 2], [8, 2], [8, 6], [3, 6]]; }
/* ชนิดของรูปจากจุดยอด */
function k5qType(P) { const S = [0, 1, 2, 3].map(i => k5qSub(P[(i + 1) % 4], P[i])), L = S.map(v => k5qDot(v, v)), par = i => k5qCr(S[i], S[(i + 2) % 4]) === 0, rt = i => k5qDot(S[i], S[(i + 1) % 4]) === 0, p0 = par(0), p1 = par(1), eqAll = L.every(l => l === L[0]);
  if (p0 && p1) return eqAll ? (rt(0) ? 'sq' : 'rh') : rt(0) ? 're' : 'pa'; if (p0 || p1) return 'tr'; if ((L[0] === L[1] && L[2] === L[3]) || (L[1] === L[2] && L[3] === L[0])) return 'ki'; return 'gen'; }
/* วาดรูป + เครื่องหมายสมบัติ */
function k5qDraw(P, o = {}) { const Q = P.map(k5qP), lab = o.lab || ['A', 'B', 'C', 'D'], cx = Q.reduce((a, q) => a + q[0], 0) / 4, cy = Q.reduce((a, q) => a + q[1], 0) / 4;
  let s = `<path class="${o.cls || ''}" d="M${Q.map(q => q.join(' ')).join(' L')}Z" fill="${o.fill || '#EDE6FB'}" stroke="${o.st || '#6A55D6'}" stroke-width="3"${o.dash ? ' stroke-dasharray="7 5"' : ''}/>`;
  if (o.marks) { const S = [0, 1, 2, 3].map(i => k5qSub(P[(i + 1) % 4], P[i])), L = S.map(v => k5qDot(v, v)), grp = {}; L.forEach((l, i) => { (grp[l] = grp[l] || []).push(i); }); let g = 0;
    Object.values(grp).filter(a => a.length > 1).forEach(a => { g++; a.forEach(i => { const m = [(Q[i][0] + Q[(i + 1) % 4][0]) / 2, (Q[i][1] + Q[(i + 1) % 4][1]) / 2], d = k5qSub(Q[(i + 1) % 4], Q[i]), n = Math.hypot(...d), nx = -d[1] / n, ny = d[0] / n, tx = d[0] / n, ty = d[1] / n; for (let k = 0; k < g; k++) { const off = (k - (g - 1) / 2) * 5; s += `<path d="M${(m[0] + off * tx - 7 * nx).toFixed(1)} ${(m[1] + off * ty - 7 * ny).toFixed(1)} l${(14 * nx).toFixed(1)} ${(14 * ny).toFixed(1)}" stroke="#E5487A" stroke-width="2.5"/>`; } }); });
    let pc = 0; [0, 1].forEach(i => { if (k5qCr(S[i], S[i + 2]) === 0) { pc++; [i, i + 2].forEach(j => { const m = [(Q[j][0] + Q[(j + 1) % 4][0]) / 2, (Q[j][1] + Q[(j + 1) % 4][1]) / 2], d = k5qSub(Q[(j + 1) % 4], Q[j]), n = Math.hypot(...d), tx = d[0] / n, ty = d[1] / n, nx = -ty, ny = tx, sg = j === i ? 1 : -1; for (let k = 0; k < pc; k++) { const c = [m[0] + sg * (k * 7 + 10) * tx, m[1] + sg * (k * 7 + 10) * ty]; s += `<path d="M${(c[0] - sg * 6 * tx - 5 * nx).toFixed(1)} ${(c[1] - sg * 6 * ty - 5 * ny).toFixed(1)} L${c[0].toFixed(1)} ${c[1].toFixed(1)} L${(c[0] - sg * 6 * tx + 5 * nx).toFixed(1)} ${(c[1] - sg * 6 * ty + 5 * ny).toFixed(1)}" fill="none" stroke="#2F7BD0" stroke-width="2.5"/>`; } }); } });
    [0, 1, 2, 3].forEach(i => { if (k5qDot(S[(i + 3) % 4], S[i]) === 0) { const a = k5qSub(Q[(i + 1) % 4], Q[i]), b = k5qSub(Q[(i + 3) % 4], Q[i]), na = Math.hypot(...a), nb = Math.hypot(...b), u = [a[0] / na * 12, a[1] / na * 12], v = [b[0] / nb * 12, b[1] / nb * 12]; s += `<path d="M${(Q[i][0] + u[0]).toFixed(1)} ${(Q[i][1] + u[1]).toFixed(1)} l${v[0].toFixed(1)} ${v[1].toFixed(1)} l${(-u[0]).toFixed(1)} ${(-u[1]).toFixed(1)}" fill="none" stroke="#1E9C70" stroke-width="2.2"/>`; } }); }
  if (o.labels !== false) Q.forEach((q, i) => { const d = Math.hypot(q[0] - cx, q[1] - cy) || 1; s += ad1T((q[0] + (q[0] - cx) / d * 16).toFixed(1), (q[1] + (q[1] - cy) / d * 16 + 6).toFixed(1), lab[i], { s: 16, c: '#4A3F7A' }); });
  return s; }
/* กระดานจุด (แตะได้เมื่อ tap) */
const k5qGrid = (tap, o = {}) => { let s = ''; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 8; j++) { const dot = `<circle cx="${k5qX(i)}" cy="${k5qY(j)}" r="${o.big ? 3.4 : 2.6}" fill="#B5A8D8"/>`; s += tap ? `<g data-t="g${i}_${j}" class="ad1-tap"><circle cx="${k5qX(i)}" cy="${k5qY(j)}" r="13" fill="transparent"/>${dot}</g>` : dot; } return s; };
const k5qOpt = (ans, wr) => k5eO(String(ans), wr.map(String));

Object.assign(AD1_GEN, Object.fromEntries(['c5qKind', 'c5qDiag', 'c5qProps', 'c5qBuildPar', 'c5qBuildKite', 'c5qBuildTrap', 'c5qDiagEq', 'c5qDiagBis', 'c5qDiagPerp', 'c5qBaseH', 'c5qCut', 'c5qArea', 'c5qRhom', 'c5qTrap', 'c5qPoly', 'c5qPerim', 'c5qTile', 'c5qFill', 'c5qPA', 'c5qComp'].map(k => [k, i => [i, 0, i % 3]])));

/* 634–639 สร้างรูปบนกระดานจุด: given = จุดที่มีแล้ว, need = [{ p, nm, why }] จุดที่ต้องแตะตามลำดับ (ok(p, st) ตรวจแบบยืดหยุ่นได้) */
function k5qBuild(c) { const NM = c.names || ['A', 'B', 'C', 'D'];
  return { ready: false, init(st) { st.k = 0; st.got = []; },
    ask: st => !st.ready ? `${c.ask} — แตะจุด ${c.need[st.k].nm}` : st.done ? c.doneAsk : c.qs[st.step],
    hint: st => !st.ready ? c.need[st.k].why : c.hs[st.step],
    draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(!st.ready); const J = k5J(st), pts = c.given.map(g => g.p).concat(st.got);
      const FL = st.ready && c.full ? c.order || ['A', 'B', 'C', 'D'] : []; s += '<g pointer-events="none">'; /* v434: เส้น/จุด/ป้ายไม่บังจุดบนกระดาน; ป้ายจุดยอดของรูปเต็มมาจาก k5qDraw ชุดเดียว (เดิมใช้ names → undefined, ป้ายซ้อน) */
      (c.lines || []).forEach(([a, b, col, dsh]) => { const A = k5qP(a), B = k5qP(b); s += k5kSeg(A, B, col || '#E5487A', 3, dsh ? ' stroke-dasharray="6 4"' : ''); });
      if (st.ready && c.full) s += `<g class="${J ? 'k5-pop' : ''}">${k5qDraw(c.full(st), { marks: true, lab: FL })}</g>`;
      else { const G = c.given.map(g => g.p).concat(st.got); for (let i = 1; i < G.length && c.chain !== false; i++) s += k5kSeg(k5qP(G[i - 1]), k5qP(G[i]), '#6A55D6', 3); }
      c.given.forEach(g => { const q = k5qP(g.p); s += `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#6A55D6"/>` + (FL.includes(g.nm) ? '' : ad1T(q[0] + (g.dx || -12), q[1] + (g.dy || -10), g.nm, { s: 16, c: '#4A3F7A' })); });
      st.got.forEach((p, i) => { const q = k5qP(p); s += `<g class="${J && i === st.got.length - 1 ? 'k5-pop' : ''}"><circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#E5487A"/>${FL.includes(c.need[i].nm) ? '' : ad1T(q[0] + 12, q[1] - 10, c.need[i].nm, { s: 16, c: '#C2185B' })}</g>`; }); s += '</g>';
      s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF'); (c.panel || []).forEach((t, i) => { s += k5Line(497, 94 + i * 30, t, 14.5, i === 0 ? '#5B3FB8' : '#2B2550'); });
      return s; },
    tap(id, st) { if (st.ready) return; const p = id.slice(1).split('_').map(Number), nd = c.need[st.k], ok = nd.ok ? nd.ok(p, st) : p[0] === nd.p[0] && p[1] === nd.p[1]; if (!ok) return { bad: nd.why }; st.got.push(p); st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === c.need.length) st.ready = true; },
    key: st => { const nd = c.need[st.k], p = nd.key ? nd.key(st) : nd.p; return `g${p[0]}_${p[1]}`; }, solve(st) { const got = []; c.need.forEach(nd => got.push(nd.key ? nd.key({ ...st, got: got.slice() }) : nd.p)); st.got = got; st.k = c.need.length; st.ready = true; },
    steps: c.steps, dots: () => [], doneMsg: () => c.msg }; }

/* ความสูงหลายเส้นให้เลือก (640 642 643) */
function k5qHeights(P, base) { const A = P[base], B = P[(base + 1) % 4], d = k5qSub(B, A), L = Math.hypot(...d), n = [-d[1] / L, d[0] / L], far = [P[(base + 2) % 4], P[(base + 3) % 4]], h = Math.abs(k5qCr(d, k5qSub(far[0], A))) / L, sg = Math.sign(k5qCr(d, k5qSub(far[0], A)));
  const foot = (p) => { const t = k5qDot(k5qSub(p, A), d) / (L * L); return [A[0] + t * d[0], A[1] + t * d[1]]; }; return { h, foot, n: [n[0] * sg, n[1] * sg], far }; }

Object.assign(AD1_GAMES, {
  /* 631 ชนิดของรูปสี่เหลี่ยม */
  c5qKind: (_i, _b, _m, r) => { const lv = r.lv || 0, T = shuffle(lv === 0 ? ['sq', 're', 'pa', 'tr'] : lv === 1 ? ['rh', 'ki', 'pa', 're'] : shuffle(K5Q_T).slice(0, 4)), S = T.map(t => k5qMake(t, { W: 11, H: 7 }).map(([x, y]) => [x, y + 1])) /* v434: เว้นแถวล่างสุดไว้ ป้ายจุดยอดไม่ทับป้ายคำตอบ */, q2 = pick(['tr', 'ki', 'rh']);
    const why = (t, j) => ({ sq: 'ด้านยาวเท่ากันทุกด้าน และมุมทุกมุมเป็นมุมฉาก', re: 'มุมทุกมุมเป็นมุมฉาก แต่ด้านยาวไม่เท่ากันทุกด้าน', rh: 'ด้านยาวเท่ากันทุกด้าน แต่มุมไม่ใช่มุมฉาก', pa: 'ด้านตรงข้ามขนานกัน 2 คู่ แต่ไม่มีมุมฉาก และด้านไม่เท่ากันทุกด้าน', tr: 'มีด้านขนานกันเพียง 1 คู่', ki: 'ด้านประชิดยาวเท่ากัน 2 คู่ ไม่มีด้านขนาน' })[t];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `รูปที่ ${st.k + 1}/4 เป็นรูปสี่เหลี่ยมชนิดใด — แตะชื่อที่เจาะจงที่สุด` : st.done ? 'ถูกต้อง' : { tr: 'รูปสี่เหลี่ยมที่มีด้านขนานกันเพียง 1 คู่ เรียกว่าอะไร', ki: 'รูปสี่เหลี่ยมที่มีด้านประชิดยาวเท่ากัน 2 คู่ เรียกว่าอะไร', rh: 'รูปสี่เหลี่ยมที่ด้านยาวเท่ากันทุกด้านแต่ไม่มีมุมฉาก เรียกว่าอะไร' }[q2],
      hint: st => !st.ready ? `ดูมุมฉาก ด้านเท่ากัน และด้านขนาน — รูปนี้ ${why(T[st.k])}` : why(q2),
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="26" y="30" width="338" height="256" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false).replace(/cy="(\d+)"/g, (m, y) => `cy="${+y - 28}"`).replace(/<circle cx="(352|380)"[^>]*\/>/g, ''); const J = k5J(st), t = st.ready ? T[3] : T[st.k], P = st.ready ? S[3] : S[st.k];
        s += `<g transform="translate(0 -28)"><g class="${J ? 'k5-in' : ''}">${k5qDraw(P, { marks: st.ready || st.help || k5J(st) && false, fill: '#EDE6FB' })}</g></g>`;
        K5Q_T.forEach((x, q) => { const bx = 376 + (q % 2) * 106, by = 40 + Math.floor(q / 2) * 78; s += `<g${st.ready ? '' : ` data-t="n${x}" class="ad1-tap"`}>${k5Card(bx, by, 98, 66, '#7B5CD6', '#F4EEFF')}${ad1T(bx + 49, by + 30, 'สี่เหลี่ยม', { s: 12, c: '#8E86B5', th: 1 })}${ad1T(bx + 49, by + 52, K5Q_SH[x], { s: x === 'rh' ? 14 : 17, c: '#5B3FB8', th: 1 })}</g>`; });
        for (let q = 0; q < st.k && q < 4; q++) s += `<g class="${J && q === st.k - 1 ? 'k5-pop' : ''}">${qzTag(60 + q * 78, 296, K5Q_SH[T[q]], { s: 13, ...QZ_GRN, w: 74, th: 1 })}</g>`;
        return s; },
      tap(id, st) { if (st.ready) return; const x = id.slice(1); if (x !== T[st.k]) return { bad: `ยังไม่ใช่${K5Q_SH[x]} — รูปนี้${why(T[st.k])}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === 4) st.ready = true; },
      key: st => 'n' + T[st.k], solve(st) { st.k = 4; st.ready = true; },
      steps: [k5qOpt(`รูปสี่เหลี่ยม${K5Q_SH[q2]}`, K5Q_T.filter(x => x !== q2).slice(0, 4).map(x => `รูปสี่เหลี่ยม${K5Q_SH[x]}`))], dots: () => [], doneMsg: () => `ถูกต้อง! ${T.map(x => K5Q_SH[x]).join(' · ')}` }; },

  /* 632 เส้นทแยงมุม */
  c5qDiag: (_i, _b, _m, r) => { const lv = r.lv || 0, t = pick([['re', 'sq', 'rh'], ['pa', 'ki', 're'], ['sq', 'rh', 'ki', 'pa']][lv]), P = k5qMake(t, { W: 12 }), Q = P.map(k5qP), O = [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2];
    const eq = k5qD2(P[0], P[2]) === k5qD2(P[1], P[3]), perp = k5qDot(k5qSub(P[2], P[0]), k5qSub(P[3], P[1])) === 0, bis = P[0][0] + P[2][0] === P[1][0] + P[3][0] && P[0][1] + P[2][1] === P[1][1] + P[3][1];
    return { ready: false, init(st) { st.sel = -1; st.d = []; },
      ask: st => !st.ready ? (st.sel < 0 ? `ลากเส้นทแยงมุมของรูปสี่เหลี่ยม${K5Q_SH[t]}: แตะจุดยอดจุดแรก (${st.d.length}/2 เส้น)` : `แตะจุดยอดที่อยู่ตรงข้ามกับ ${'ABCD'[st.sel]}`) : st.done ? `เส้นทแยงมุมของรูปสี่เหลี่ยม${K5Q_SH[t]} ${K5Q_DG[t]}` : `เส้นทแยงมุมของรูปสี่เหลี่ยม${K5Q_SH[t]}มีสมบัติอย่างไร`,
      hint: st => !st.ready ? 'เส้นทแยงมุมเชื่อมจุดยอดที่ไม่อยู่ติดกัน' : 'ดูเครื่องหมายบนเส้นทแยงมุม: ขีดเท่ากัน มุมฉาก',
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false) + k5qDraw(P, { marks: true }); const J = k5J(st);
        st.d.forEach((d, q) => { const [a, b] = d; s += `<g class="${J && q === st.d.length - 1 ? 'k5-growx' : ''}">${k5kSeg(Q[a], Q[b], q ? '#2F9BB5' : '#E5487A', 3.5)}</g>`; });
        if (st.ready) { if (perp) { const u = k5qSub(Q[2], Q[0]), v = k5qSub(Q[3], Q[1]), E = k5kI(Q[0], u, Q[1], v), nu = Math.hypot(...u), nv = Math.hypot(...v); s += `<path d="M${(E[0] + u[0] / nu * 11).toFixed(1)} ${(E[1] + u[1] / nu * 11).toFixed(1)} l${(v[0] / nv * 11).toFixed(1)} ${(v[1] / nv * 11).toFixed(1)} l${(-u[0] / nu * 11).toFixed(1)} ${(-u[1] / nu * 11).toFixed(1)}" fill="none" stroke="#1E9C70" stroke-width="2.4"/>`; }
          if (bis) [0, 1, 2, 3].forEach(i => { const m = [(Q[i][0] + O[0]) / 2, (Q[i][1] + O[1]) / 2]; s += `<circle cx="${m[0].toFixed(1)}" cy="${m[1].toFixed(1)}" r="4" fill="${i % 2 ? '#2F9BB5' : '#E5487A'}" stroke="#fff" stroke-width="1.5"/>`; }); }
        Q.forEach((q, i) => { s += `<g${st.ready ? '' : ` data-t="v${i}" class="ad1-tap"`}><circle cx="${q[0]}" cy="${q[1]}" r="16" fill="${st.sel === i ? 'rgba(229,72,122,.25)' : 'transparent'}"/><circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#6A55D6"/></g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, `สี่เหลี่ยม${K5Q_SH[t]}`, 15, '#5B3FB8');
        if (st.ready) [['ยาวเท่ากัน', eq], ['แบ่งครึ่งกัน', bis], ['ตั้งฉากกัน', perp]].forEach(([w, y], i) => { s += ad1T(422, 140 + i * 44, w, { s: 16, c: '#2B2550', th: 1, a: 'start' }) + qzTag(560, 135 + i * 44, y ? '✓' : '✗', { s: 16, ...(y ? QZ_GRN : QZ_RED), w: 40 }); });
        else s += k5Line(497, 160, 'แตะจุดยอดสองจุด', 14, '#8E86B5') + k5Line(497, 188, 'ที่ไม่อยู่ติดกัน', 14, '#8E86B5');
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.sel < 0) { if (st.d.some(d => d.includes(i))) return { bad: `จุด ${'ABCD'[i]} ลากเส้นทแยงมุมไปแล้ว — เริ่มจากจุดอื่น` }; st.sel = i; return; }
        if (i === st.sel) { st.sel = -1; return; } if (Math.abs(i - st.sel) !== 2) { const a = st.sel; st.sel = -1; return { bad: `${'ABCD'[a]}${'ABCD'[i]} เป็นด้าน ไม่ใช่เส้นทแยงมุม` }; } st.d.push([st.sel, i]); st.sel = -1; k5Mk(st); sfx.pop && sfx.pop(st.d.length + 4); if (st.d.length === 2) st.ready = true; },
      key: st => st.sel >= 0 ? 'v' + ((st.sel + 2) % 4) : 'v' + [0, 1].find(i => !st.d.some(d => d.includes(i))), solve(st) { st.d = [[0, 2], [1, 3]]; st.sel = -1; st.ready = true; },
      steps: [k5qOpt(K5Q_DG[t], Object.entries(K5Q_DG).filter(([k, v]) => v !== K5Q_DG[t] && k !== 'tr').map(([, v]) => v))], dots: () => [], doneMsg: () => `ถูกต้อง! เส้นทแยงมุมของรูปสี่เหลี่ยม${K5Q_SH[t]} ${K5Q_DG[t]}` }; },

  /* 633 สมบัติ: แตะทุกรูปที่มีสมบัติ */
  c5qProps: (_i, _b, _m, r) => { const lv = r.lv || 0, PR = pick([[['มีด้านขนานกัน 2 คู่', ['sq', 're', 'rh', 'pa']], ['มีมุมฉากทุกมุม', ['sq', 're']]], [['ด้านยาวเท่ากันทุกด้าน', ['sq', 'rh']], ['เส้นทแยงมุมตั้งฉากกัน', ['sq', 'rh', 'ki']]], [['เส้นทแยงมุมยาวเท่ากัน', ['sq', 're']], ['มีด้านขนานกันอย่างน้อย 1 คู่', ['sq', 're', 'rh', 'pa', 'tr']]]][lv]), [ptxt, yes] = PR, T = shuffle(K5Q_T), S = T.map(t => k5qMake(t, { W: 6, H: 5, rot: false })), need = T.map((t, i) => yes.includes(t) ? i : -1).filter(i => i >= 0);
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `แตะทุกรูปที่ “${ptxt}” (${st.u.length}/${need.length})` : st.done ? 'รูปสี่เหลี่ยมจัตุรัสเป็นรูปสี่เหลี่ยมผืนผ้าชนิดพิเศษ' : 'รูปสี่เหลี่ยมจัตุรัสเป็นรูปสี่เหลี่ยมผืนผ้าหรือไม่',
      hint: st => !st.ready ? `ดูเครื่องหมายบนรูป — รูปที่${ptxt}: ${yes.map(t => K5Q_SH[t]).join(' ')}` : 'จัตุรัสมีมุมฉากทุกมุม และด้านตรงข้ามขนานกัน จึงเป็นผืนผ้าด้วย',
      draw(st) { let s = k5Bg({ gem: false }); const J = k5J(st);
        T.forEach((t, i) => { const ox = 20 + (i % 3) * 192, oy = 30 + Math.floor(i / 3) * 146, on = st.u.includes(i), Pp = S[i].map(([x, y]) => [ox + 18 + x * 26, oy + 130 - y * 22]);
          s += `<g${on || st.ready ? '' : ` data-t="p${i}" class="ad1-tap"`}>${k5Card(ox, oy, 182, 138, on ? '#1E9C70' : '#C9B4F2', on ? '#E3F6EE' : '#fff')}<path d="M${Pp.map(p => p.join(' ')).join(' L')}Z" fill="#EDE6FB" stroke="#6A55D6" stroke-width="2.5"/>${ad1T(ox + 91, oy + 22, K5Q_SH[t], { s: 15, c: '#5B3FB8', th: 1 })}${on ? `<g class="${J && st.u[st.u.length - 1] === i ? 'k5-pop' : ''}">${qzBadge(ox + 166, oy + 16, '✓', '#1E9C70')}</g>` : ''}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.u.includes(i)) return; if (!yes.includes(T[i])) return { bad: `รูปสี่เหลี่ยม${K5Q_SH[T[i]]}ไม่${ptxt.replace('มี', 'มี')}` }; st.u.push(i); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 3); if (st.u.length === need.length) st.ready = true; },
      key: st => 'p' + need.find(i => !st.u.includes(i)), solve(st) { st.u = [...need]; st.ready = true; },
      steps: [k5qOpt('เป็น เพราะมีมุมฉากทุกมุม', ['ไม่เป็น เพราะด้านยาวเท่ากันทุกด้าน', 'ไม่เป็น เพราะไม่มีด้านขนาน', 'เป็น เพราะมีด้านขนาน 1 คู่'])], dots: () => [], doneMsg: () => `ถูกต้อง! รูปที่${ptxt}: ${yes.map(t => K5Q_SH[t]).join(' ')}` }; },

  /* 634 สร้างรูปสี่เหลี่ยมด้านขนานชนิดต่าง ๆ */
  c5qBuildPar: (_i, _b, _m, r) => { const lv = r.lv || 0, t = ['re', 'pa', 'rh'][lv], P = k5qMake(t, { W: 12, rot: false, axis: lv === 0 }), [A, B, C, D] = P, nm = K5Q_SH[t];
    const side = (p, q) => Math.sqrt(k5qD2(p, q)), ab = side(A, B), ad = side(A, D), angA = Math.round(Math.acos(k5qDot(k5qSub(B, A), k5qSub(D, A)) / ab / ad) * 180 / Math.PI);
    return k5qBuild({ ask: `สร้างรูปสี่เหลี่ยม${nm} ABCD (มี A B D แล้ว)`, given: [{ p: A, nm: 'A' }, { p: B, nm: 'B', dx: 10 }, { p: D, nm: 'D' }], lines: [[A, B, '#6A55D6'], [A, D, '#6A55D6']], chain: false,
      need: [{ p: C, nm: 'C', why: `ด้านตรงข้ามต้องขนานและยาวเท่ากัน: DC ต้องขนานและยาวเท่ากับ AB · BC ขนานและยาวเท่ากับ AD` }], full: () => P,
      panel: [`สี่เหลี่ยม${nm}`, `ด้าน AB ยาว ${Number.isInteger(ab) ? ab : '√' + k5qD2(A, B)} หน่วย`, `ด้าน AD ยาว ${Number.isInteger(ad) ? ad : '√' + k5qD2(A, D)} หน่วย`, `มุม A ≈ ${angA}°`, 'ด้านตรงข้ามขนาน', 'และยาวเท่ากัน'],
      qs: [`มุม C ของรูปนี้มีขนาดเท่าใด`], hs: ['มุมตรงข้ามของรูปสี่เหลี่ยมด้านขนานมีขนาดเท่ากัน'], doneAsk: `มุม C ≈ ${angA}°`,
      steps: [k5qOpt(`${angA}°`, [`${180 - angA}°`.replace('90°', '45°'), `${angA + 10}°`, '360°'])], msg: `ถูกต้อง! ได้รูปสี่เหลี่ยม${nm} ด้านตรงข้ามขนานและยาวเท่ากัน` }); },

  /* 635 สร้างรูปว่าว */
  c5qBuildKite: (_i, _b, _m, r) => { const P = k5qMake('ki', { W: 12, rot: false }), [Bt, R, T, Lf] = P;
    return k5qBuild({ ask: 'สร้างรูปว่าว ABCD (ด้านประชิดยาวเท่ากัน 2 คู่)', names: ['C'], given: [{ p: T, nm: 'A' }, { p: Lf, nm: 'B' }, { p: Bt, nm: 'D', dy: 22 }], lines: [[T, Bt, '#E5487A', 1], [T, Lf, '#6A55D6'], [Lf, Bt, '#6A55D6']], chain: false,
      need: [{ p: R, nm: 'C', why: `ให้ AC = AB และ DC = DB — C อยู่ตรงข้ามกับ B เหมือนเงาในกระจกที่เส้นประ` }], full: () => [Bt, R, T, Lf], order: ['D', 'C', 'A', 'B'],
      panel: ['รูปว่าว', 'AB = AC', 'DB = DC', 'เส้นประ AD', 'เป็นแกนสมมาตร'], qs: ['เส้นทแยงมุมของรูปว่าวตัดกันเป็นมุมกี่องศา'], hs: ['เส้นทแยงมุมของรูปว่าวตั้งฉากกัน'], doneAsk: 'ตัดกันเป็นมุมฉาก 90°',
      steps: [k5qOpt('90°', ['180°', '45°', '60°'])], msg: 'ถูกต้อง! รูปว่าวมีด้านประชิดยาวเท่ากัน 2 คู่' }); },

  /* 636 สร้างรูปสี่เหลี่ยมคางหมู */
  c5qBuildTrap: (_i, _b, _m, r) => { const lv = r.lv || 0, w = rnd(6, 9), h = rnd(3, 5), s0 = lv === 2 ? rnd(1, 2) : rnd(0, 3), tt = lv === 2 ? w - 2 * s0 : rnd(2, w - 2), x0 = Math.floor((12 - w) / 2), y0 = Math.floor((8 - h) / 2), A = [x0, y0], B = [x0 + w, y0], D = [x0 + s0, y0 + h], C = [x0 + s0 + tt, y0 + h];
    return k5qBuild({ ask: lv === 2 ? 'สร้างรูปสี่เหลี่ยมคางหมูที่ขาสองข้างยาวเท่ากัน' : `สร้างรูปสี่เหลี่ยมคางหมู ให้ DC ขนานกับ AB และยาว ${tt} หน่วย`, names: ['C'], given: [{ p: A, nm: 'A', dy: 22 }, { p: B, nm: 'B', dy: 22, dx: 6 }, { p: D, nm: 'D' }], lines: [[A, B, '#6A55D6'], [A, D, '#6A55D6']], chain: false,
      need: [{ p: C, nm: 'C', why: lv === 2 ? `C ต้องอยู่สูงเท่า D และห่างจาก B เท่ากับที่ D ห่างจาก A (BC = AD)` : `DC ขนานกับ AB จึงอยู่แนวนอนระดับเดียวกับ D และยาว ${tt} หน่วย` }], full: () => [A, B, C, D],
      panel: ['สี่เหลี่ยมคางหมู', `AB ยาว ${w} หน่วย`, lv === 2 ? 'AD = BC' : `DC ยาว ${tt} หน่วย`, 'DC // AB', `สูง ${h} หน่วย`], qs: ['รูปนี้มีด้านขนานกันกี่คู่'], hs: ['มีเพียง AB กับ DC ที่ขนานกัน'], doneAsk: 'ด้านขนาน 1 คู่',
      steps: [k5qOpt('1 คู่', ['2 คู่', 'ไม่มี', '4 คู่'])], msg: 'ถูกต้อง! รูปสี่เหลี่ยมคางหมูมีด้านขนานกันเพียง 1 คู่' }); },

  /* 637 เส้นทแยงมุมยาวเท่ากันและแบ่งครึ่งกัน */
  c5qDiagEq: (_i, _b, _m, r) => { const lv = r.lv || 0, O = [6, 4], R2 = lv === 2 ? 16 : 25, va = lv === 2 ? [-4, 0] : pick([[-4, -3], [-3, -4], [-5, 0], [-4, 3]]), A = [O[0] + va[0], O[1] + va[1]], C = [O[0] - va[0], O[1] - va[1]];
    const okB = p => k5qD2(p, O) === R2 && !(p[0] === A[0] && p[1] === A[1]) && !(p[0] === C[0] && p[1] === C[1]), cands = []; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 8; j++) if (okB([i, j]) && 2 * O[0] - i >= 0 && 2 * O[0] - i <= 12 && 2 * O[1] - j >= 0 && 2 * O[1] - j <= 8) cands.push([i, j]); const kB = lv === 2 ? [O[0], O[1] + 4] : cands[0];
    const okB2 = p => okB(p) && (lv !== 2 || k5qDot(k5qSub(p, O), va) === 0);
    return k5qBuild({ ask: lv === 2 ? 'สร้างรูปจากเส้นทแยงมุมยาวเท่ากัน แบ่งครึ่งกัน และตั้งฉากกัน (ได้จัตุรัส)' : 'สร้างรูปจากเส้นทแยงมุมที่ยาวเท่ากันและแบ่งครึ่งซึ่งกันและกัน', names: ['B', 'D'], given: [{ p: A, nm: 'A' }, { p: C, nm: 'C', dx: 8 }, { p: O, nm: 'O', dy: 20 }], lines: [[A, C, '#E5487A']], chain: false,
      need: [{ nm: 'B', ok: okB2, key: () => kB, why: `OB ต้องยาวเท่ากับ OA (${Math.sqrt(R2)} หน่วย)${lv === 2 ? ' และ BD ตั้งฉากกับ AC' : ''}` }, { nm: 'D', ok: (p, st) => p[0] === 2 * O[0] - st.got[0][0] && p[1] === 2 * O[1] - st.got[0][1], key: st => [2 * O[0] - st.got[0][0], 2 * O[1] - st.got[0][1]], why: 'D อยู่ตรงข้าม B ผ่านจุด O และ OD = OB' }],
      full: st => [A, st.got[0], C, st.got[1]], panel: ['เส้นทแยงมุม', 'AC กับ BD', 'ยาวเท่ากัน', 'แบ่งครึ่งกันที่ O', ...(lv === 2 ? ['และตั้งฉากกัน'] : [])], qs: ['รูปที่ได้คือรูปสี่เหลี่ยมชนิดใด'], hs: ['เส้นทแยงมุมยาวเท่ากันและแบ่งครึ่งกัน → มุมทุกมุมเป็นมุมฉาก'], doneAsk: lv === 2 ? 'รูปสี่เหลี่ยมจัตุรัส' : 'รูปสี่เหลี่ยมผืนผ้า (หรือจัตุรัส)',
      steps: [k5qOpt(lv === 2 ? 'รูปสี่เหลี่ยมจัตุรัส' : 'รูปสี่เหลี่ยมผืนผ้า', ['รูปสี่เหลี่ยมคางหมู', 'รูปว่าว', lv === 2 ? 'รูปสี่เหลี่ยมด้านขนานที่ไม่มีมุมฉาก' : 'รูปสี่เหลี่ยมขนมเปียกปูน'])], msg: 'ถูกต้อง! เส้นทแยงมุมยาวเท่ากันและแบ่งครึ่งกันได้มุมฉากทุกมุม' }); },

  /* 638 เส้นทแยงมุมแบ่งครึ่งซึ่งกันและกัน */
  c5qDiagBis: (_i, _b, _m, r) => { const O = [6, 4], va = pick([[-4, -1], [-5, -2], [-4, 1], [-3, -2]]), vb = pick([[1, 3], [2, 3], [-1, 3], [1, 4]]), A = [O[0] + va[0], O[1] + va[1]], C = [O[0] - va[0], O[1] - va[1]], B = [O[0] + vb[0], O[1] + vb[1]], D = [O[0] - vb[0], O[1] - vb[1]];
    return k5qBuild({ ask: 'สร้างรูปจากเส้นทแยงมุมที่แบ่งครึ่งซึ่งกันและกัน', names: ['D'], given: [{ p: A, nm: 'A' }, { p: C, nm: 'C', dx: 8 }, { p: B, nm: 'B', dx: 8 }, { p: O, nm: 'O', dy: 20 }], lines: [[A, C, '#E5487A'], [B, O, '#2F9BB5']], chain: false,
      need: [{ p: D, nm: 'D', why: 'ต่อ BO ออกไปอีกเท่าตัว: OD ต้องยาวเท่ากับ OB และอยู่ในแนวเดียวกัน' }], full: () => [A, B, C, D], order: ['A', 'B', 'C', 'D'],
      panel: ['เส้นทแยงมุม', 'แบ่งครึ่งกันที่ O', 'OA = OC', 'OB = OD'], qs: ['รูปที่ได้คือรูปสี่เหลี่ยมชนิดใด'], hs: ['เส้นทแยงมุมแบ่งครึ่งซึ่งกันและกัน → ด้านตรงข้ามขนานกัน'], doneAsk: 'รูปสี่เหลี่ยมด้านขนาน',
      steps: [k5qOpt('รูปสี่เหลี่ยมด้านขนาน', ['รูปสี่เหลี่ยมคางหมู', 'รูปว่าว', 'รูปสี่เหลี่ยมใด ๆ'])], msg: 'ถูกต้อง! เส้นทแยงมุมแบ่งครึ่งซึ่งกันและกัน ได้รูปสี่เหลี่ยมด้านขนาน' }); },

  /* 639 เส้นทแยงมุมตั้งฉากกัน */
  c5qDiagPerp: (_i, _b, _m, r) => { const lv = r.lv || 0, y = 4, xa = lv === 2 ? 2 : rnd(1, 2), xc = lv === 0 ? rnd(9, 11) : 12 - xa, ex = lv === 0 ? xa + rnd(2, 3) : 6, A = [xa, y], C = [xc, y], up = lv === 2 ? 4 : rnd(2, 3), dn = lv === 0 ? up + 1 : up, B = [ex, y + up], D = [ex, y - dn], t = lv === 0 ? 'ki' : lv === 1 ? 'rh' : 'sq', E = [ex, y];
    return k5qBuild({ ask: lv === 0 ? `เส้นทแยงมุมตั้งฉากกันที่ E: ให้ ED ยาว ${dn} หน่วย` : lv === 1 ? 'เส้นทแยงมุมตั้งฉากกันและแบ่งครึ่งกัน' : 'เส้นทแยงมุมยาวเท่ากัน ตั้งฉากกัน และแบ่งครึ่งกัน', names: ['D'], given: [{ p: A, nm: 'A' }, { p: C, nm: 'C', dx: 8 }, { p: B, nm: 'B', dx: 10 }, { p: E, nm: 'E', dx: 12, dy: 18 }], lines: [[A, C, '#E5487A'], [B, E, '#2F9BB5']], chain: false,
      need: [{ p: D, nm: 'D', why: lv === 0 ? `D อยู่บนเส้นตั้งฉากผ่าน E ด้านล่าง ห่าง ${dn} หน่วย` : 'D อยู่บนเส้นตั้งฉากผ่าน E ด้านล่าง และ ED = EB' }], full: () => [D, C, B, A], order: ['D', 'C', 'B', 'A'],
      panel: ['เส้นทแยงมุม', 'ตั้งฉากกันที่ E', ...(lv ? ['แบ่งครึ่งซึ่งกันและกัน'] : []), ...(lv === 2 ? ['ยาวเท่ากัน'] : [])], qs: ['รูปที่ได้คือรูปสี่เหลี่ยมชนิดใด'], hs: [lv === 0 ? 'ตั้งฉาก แต่ไม่แบ่งครึ่งกันทั้งสองเส้น → รูปว่าว' : lv === 1 ? 'ตั้งฉากและแบ่งครึ่งกัน → ขนมเปียกปูน' : 'ยาวเท่ากัน ตั้งฉาก และแบ่งครึ่งกัน → จัตุรัส'], doneAsk: `รูปสี่เหลี่ยม${K5Q_SH[t]}`,
      steps: [k5qOpt(`รูปสี่เหลี่ยม${K5Q_SH[t]}`, ['ki', 'rh', 'sq', 'pa'].filter(x => x !== t).map(x => `รูปสี่เหลี่ยม${K5Q_SH[x]}`))], msg: `ถูกต้อง! ได้รูปสี่เหลี่ยม${K5Q_SH[t]}` }); },

  /* 640 ฐานกับความสูงที่คู่กัน */
  c5qBaseH: (_i, _b, _m, r) => { const lv = r.lv || 0, w = rnd(5, 7), h = rnd(3, 4), s0 = rnd(2, 3), x0 = 1, y0 = 1, P = [[x0, y0], [x0 + w, y0], [x0 + w + s0, y0 + h], [x0 + s0, y0 + h]], base = lv === 1 ? 1 : 0;
    const Q = P.map(k5qP), cand = []; if (base === 0) { const fx = x0 + s0 + 1; cand.push({ a: [fx, y0 + h], b: [fx, y0], ok: 1, t: .8 }); cand.push({ a: P[3], b: P[0], ok: 0, t: .5, dx: -30, why: 'AD เป็นด้านเอียง ไม่ตั้งฉากกับฐาน AB' }); const H2 = k5qHeights(P, 1); cand.push({ a: P[3], b: H2.foot(P[3]), ok: 0, t: .8, why: 'เส้นนี้ตั้งฉากกับ BC เป็นความสูงของฐาน BC' }); }
    else { const H2 = k5qHeights(P, 1), F = H2.foot(P[3]); cand.push({ a: P[3], b: F, ok: 1, lab: 'ตั้งฉากกับ BC' }); cand.push({ a: [x0 + s0 + 1, y0 + h], b: [x0 + s0 + 1, y0], ok: 0, why: 'เส้นนี้ตั้งฉากกับ AB เป็นความสูงของฐาน AB' }); cand.push({ a: P[2], b: [P[2][0], y0 + h - 3 > 0 ? y0 : y0], ok: 0, why: 'เส้นนี้ไม่ได้ตั้งฉากกับ BC' }); }
    const C = shuffle(cand.map((c, i) => ({ ...c, id: i }))), names = ['ก', 'ข', 'ค'], okI = C.findIndex(c => c.ok);
    return { ready: false, init(st) { st.p = -1; },
      ask: st => !st.ready ? `ถ้าใช้ ${base ? 'BC' : 'AB'} เป็นฐาน ความสูงที่คู่กันคือเส้นใด — แตะเส้นประ` : st.done ? `ความสูงคู่กับฐาน ${base ? 'BC' : 'AB'} คือเส้น ${names[okI]}` : 'ความสูงต้องเป็นอย่างไรกับฐาน',
      hint: st => !st.ready ? `ความสูงต้องตั้งฉากกับฐาน ${base ? 'BC' : 'AB'} (หรือแนวต่อของฐาน)` : 'ตั้งฉากกับฐาน',
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false) + k5qDraw(P); const J = k5J(st), bA = Q[base], bB = Q[base + 1];
        if (base === 1) s += k5kSeg([bA[0] - (bB[0] - bA[0]) * .3, bA[1] - (bB[1] - bA[1]) * .3], [bB[0] + (bB[0] - bA[0]) * .3, bB[1] + (bB[1] - bA[1]) * .3], '#E5A92E', 2, ' stroke-dasharray="4 4"');
        s += k5kSeg(bA, bB, '#E5A92E', 6);
        C.forEach((c, i) => { const a = k5qP(c.a), b = k5qP(c.b), tt = c.t == null ? .5 : c.t, m = [a[0] + (b[0] - a[0]) * tt + (c.dx || 0), a[1] + (b[1] - a[1]) * tt], on = st.p === i; s += `<g${st.ready ? '' : ` data-t="c${i}" class="ad1-tap"`}><path d="M${a[0]} ${a[1]} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="transparent" stroke-width="24"/><path class="${on && J ? 'k5-pop' : ''}" d="M${a[0]} ${a[1]} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${on ? '#1E9C70' : ['#E5487A', '#2F7BD0', '#8E7CF0'][i]}" stroke-width="${on ? 4.5 : 3}" stroke-dasharray="${on ? '' : '6 4'}"/>${qzBadge(m[0] + 14, m[1], names[i], ['#E5487A', '#2F7BD0', '#8E7CF0'][i])}</g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 94, 'รูปสี่เหลี่ยมด้านขนาน', 14.5, '#5B3FB8') + k5Line(497, 128, `ฐาน ${base ? 'BC' : 'AB'} (สีส้ม)`, 15, '#A87A0C') + (st.ready ? k5Line(497, 176, `ความสูง = เส้น ${names[okI]}`, 15, '#1E9C70') + k5Line(497, 206, 'ตั้งฉากกับฐาน', 15, '#1E9C70') : k5Line(497, 176, 'ความสูงต้อง', 14, '#8E86B5') + k5Line(497, 204, 'ตั้งฉากกับฐาน', 14, '#8E86B5'));
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (!C[i].ok) return { bad: C[i].why }; st.p = i; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'c' + okI, solve(st) { st.p = okI; st.ready = true; },
      steps: [k5qOpt('ตั้งฉากกับฐาน', ['ขนานกับฐาน', 'ยาวเท่ากับด้านเอียง', 'ยาวเท่ากับฐาน'])], dots: () => [], doneMsg: () => `ถูกต้อง! ความสูงต้องตั้งฉากกับฐาน ${base ? 'BC' : 'AB'}` }; }
});

/* =========================================================
   641 c5qCut   ตัดสามเหลี่ยมด้านซ้ายของรูปด้านขนานไปต่อด้านขวา ได้ผืนผ้า → พื้นที่ → สูตร
   642 c5qArea  แตะความสูง (ไม่ใช่ด้านเอียง) → พื้นที่ (ระดับกลาง: ความสูงอยู่นอกรูป · ยาก: รู้พื้นที่หาความสูง)
   643 c5qRhom  ขนมเปียกปูน: แตะความสูงที่คู่กับฐาน → พื้นที่
   644 c5qTrap  คางหมู: หมุนรูปจำลองกลับหัวมาต่อ ได้ด้านขนานฐาน a + b → ครึ่งหนึ่ง
   645 c5qPoly  รูปหลายเหลี่ยม: แตะเส้นตัดที่แบ่งเป็นผืนผ้ากับด้านขนาน → พื้นที่แต่ละส่วน → รวม
   646 c5qPerim เดินรอบรั้ว A → B → C → D → A แตะด้านตามลำดับ → รอบรูป → ค่ารั้ว
   647 c5qTile  ปูพื้นรูปด้านขนาน: แตะฐานกับความสูง (ไม่ใช่ด้านเอียง) → พื้นที่ → ค่ากระเบื้อง
   648 c5qFill  เติมมุมที่หายไปให้เป็นผืนผ้า → พื้นที่ใหญ่ → ลบส่วนที่เติม
   649 c5qPA    เชือกล้อมรูป: แบ่งเชือกตามลำดับ (จัตุรัส 4 ส่วน / ผืนผ้า ตัดด้านกว้างก่อน) → ด้าน → พื้นที่
   650 c5qComp  รูปตัว L: แตะด้านที่ยังไม่รู้ความยาว (หาจากด้านตรงข้าม) → ความยาวรอบรูป → พื้นที่
   ========================================================= */
const k5qLab = (P, i, t, o = {}) => { const Q = P.map(k5qP), a = Q[i], b = Q[(i + 1) % P.length], cx = Q.reduce((s, q) => s + q[0], 0) / Q.length, cy = Q.reduce((s, q) => s + q[1], 0) / Q.length, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = Math.hypot(m[0] - cx, m[1] - cy) || 1; return '<g pointer-events="none">' + qzTag(m[0] + (m[0] - cx) / d * (o.off || 18), m[1] + (m[1] - cy) / d * (o.off || 18), t, { s: 13, f: '#fff', st: o.c || '#C9B4F2', c: o.c || '#4A3F7A', w: o.w || Math.max(40, String(t).length * 8 + 16), th: 1 }) + '</g>'; }; /* v434: ป้ายความยาวไม่บังการแตะด้าน */
function k5qHPick(c) { /* แตะความสูงที่ถูก: c = { P, fig (svg ต่อท้าย), cand: [{ a, b, ok, why, lab }], ask, panel(st), qs, hs, doneAsk, steps, msg } */
  const C = shuffle(c.cand.map((x, i) => ({ ...x, i }))), okI = C.findIndex(x => x.ok), NM = ['ก', 'ข', 'ค'];
  return { ready: false, init(st) { st.p = -1; },
    ask: st => !st.ready ? c.ask : st.done ? c.doneAsk : c.qs[st.step], hint: st => !st.ready ? 'ความสูงต้องตั้งฉากกับฐาน (หรือแนวต่อของฐาน)' : c.hs[st.step],
    draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false) + (c.pre || '') + k5qDraw(c.P, { labels: c.labels }) + (c.fig || ''); const J = k5J(st);
      C.forEach((x, i) => { const a = k5qP(x.a), b = k5qP(x.b), tt = x.t == null ? .5 : x.t, m = [a[0] + (b[0] - a[0]) * tt, a[1] + (b[1] - a[1]) * tt], on = st.p === i, col = ['#E5487A', '#2F7BD0', '#8E7CF0'][i]; s += `<g${st.ready ? '' : ` data-t="c${i}" class="ad1-tap"`}><path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="transparent" stroke-width="24"/><path class="${on && J ? 'k5-pop' : ''}" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${on ? '#1E9C70' : col}" stroke-width="${on ? 4.5 : 3}" stroke-dasharray="${on || x.solid ? '' : '6 4'}"/>${qzTag(m[0] + (x.dx || 26), m[1] + (x.dy || 0), x.lab || NM[i], { s: 12, f: '#fff', st: on ? '#1E9C70' : col, c: on ? '#1E9C70' : col, w: x.lab ? String(x.lab).length * 7.5 + 16 : 26, th: 1 })}</g>`; });
      s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF'); c.panel(st).forEach((t, i) => { s += k5Line(497, 94 + i * 30, t, 14.5, i === 0 ? '#5B3FB8' : '#2B2550'); });
      return s; },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (!C[i].ok) return { bad: C[i].why }; st.p = i; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
    key: () => 'c' + okI, solve(st) { st.p = okI; st.ready = true; }, steps: c.steps, dots: () => [], doneMsg: () => c.msg }; }

Object.assign(AD1_GAMES, {
  /* 641 ตัดแปะเป็นผืนผ้า */
  c5qCut: (_i, _b, _m, r) => { const w = rnd(5, 7), h = rnd(3, 5), s0 = rnd(2, 3), x0 = 1, y0 = 1, A = [x0, y0], B = [x0 + w, y0], C = [x0 + w + s0, y0 + h], D = [x0 + s0, y0 + h], F = [x0 + s0, y0], A2 = [x0 + w, y0], F2 = [x0 + w + s0, y0];
    return { ready: false, init(st) { st.cut = false; },
      ask: st => !st.cut ? 'รูปสี่เหลี่ยมด้านขนาน: แตะสามเหลี่ยมด้านซ้าย ตัดไปต่อด้านขวาให้เป็นผืนผ้า' : st.done ? `พื้นที่ = ฐาน × สูง = ${w} × ${h} = ${w * h} ตารางหน่วย` : st.step === 0 ? 'พื้นที่ของรูปนี้กี่ตารางหน่วย' : 'พื้นที่รูปสี่เหลี่ยมด้านขนานหาได้จากข้อใด',
      hint: st => !st.cut ? 'สามเหลี่ยมสีชมพูที่มุมซ้าย' : st.step === 0 ? `ผืนผ้ากว้าง ${h} ยาว ${w} → ${w} × ${h}` : 'ฐานของด้านขนานกลายเป็นด้านยาว ความสูงกลายเป็นด้านกว้าง',
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false); const J = k5J(st), tri = T => `M${T.map(k5qP).map(q => q.join(' ')).join(' L')}Z`;
        s += `<g${st.cut ? '' : ' data-t="r" class="ad1-tap"'}><path d="${tri([F, B, C, D])}" fill="#EDE6FB" stroke="#6A55D6" stroke-width="3"/></g>`;
        s += st.cut ? `<g class="${J ? 'k5-fly' : ''}" style="--fx:${-w * K5Q_G}px;--fy:0px"><path d="${tri([A2, F2, C])}" fill="#F7A8C8" stroke="#E5487A" stroke-width="3"/></g>` + `<path d="${tri([A, F, D])}" fill="none" stroke="#E5487A" stroke-width="2" stroke-dasharray="5 4"/>` : `<g data-t="t" class="ad1-tap"><path d="${tri([A, F, D])}" fill="#F7A8C8" stroke="#E5487A" stroke-width="3"/></g>`;
        s += k5kSeg(k5qP(D), k5qP(F), '#E5487A', 2.5, ' stroke-dasharray="5 4"') + ad1T(...k5qP([x0 + s0 + w / 2, y0 - .7]), `ฐาน ${w}`, { s: 14, c: '#A87A0C', th: 1 }) + ad1T(k5qX(x0 + s0) + 26, k5qY(y0 + h / 2), `สูง ${h}`, { s: 14, c: '#C2185B', th: 1 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 94, st.cut ? 'กลายเป็นผืนผ้า' : 'รูปสี่เหลี่ยมด้านขนาน', 14.5, '#5B3FB8') + (st.cut ? k5Line(497, 136, `ยาว ${w} หน่วย`, 15) + k5Line(497, 166, `กว้าง ${h} หน่วย`, 15) + k5Line(497, 216, st.done ? `= ${w * h} ตารางหน่วย` : 'พื้นที่ = ?', 16, '#1E9C70') : k5Line(497, 140, 'ตัดส่วนสามเหลี่ยม', 14, '#8E86B5') + k5Line(497, 168, 'ไปต่ออีกด้าน', 14, '#8E86B5'));
        return s; },
      tap(id, st) { if (st.cut) return; if (id === 'r') return { bad: 'ตัดสามเหลี่ยมด้านซ้าย (สีชมพู) ไปต่อด้านขวา' }; st.cut = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 't', solve(st) { st.cut = true; st.ready = true; },
      steps: [k5qOpt(String(w * h), [String(2 * (w + h)), String(w * h + h), String((w + s0) * h)]), k5qOpt('ฐาน × ความสูง', ['ฐาน × ด้านเอียง', '½ × ฐาน × ความสูง', 'ฐาน + ความสูง'])], dots: () => [], doneMsg: () => `ถูกต้อง! พื้นที่ = ฐาน × สูง = ${w} × ${h} = ${w * h}` }; },

  /* 642 พื้นที่รูปสี่เหลี่ยมด้านขนาน */
  c5qArea: (_i, _b, _m, r) => { const lv = r.lv || 0, [sx, h] = pick([[3, 4], [4, 3]]), w = lv === 1 ? rnd(3, 4) : rnd(4, 7), k = pick([1, 2, 3]), x0 = lv === 1 ? 2 : 1, y0 = 1, P = [[x0, y0], [x0 + w, y0], [x0 + w + sx, y0 + h], [x0 + sx, y0 + h]], B = w * k, H = h * k, S = 5 * k, A = B * H;
    const hx = lv === 1 ? x0 + w + sx : x0 + sx, pre = lv === 1 ? k5kSeg(k5qP([x0 + w, y0]), k5qP([x0 + w + sx + .5, y0]), '#E5A92E', 2, ' stroke-dasharray="4 4"') : '';
    return k5qHPick({ P, pre, fig: k5qLab(P, 0, `${B} ซม.`, { c: '#A87A0C' }),
      cand: [{ a: [hx, y0 + h], b: [hx, y0], ok: 1, lab: lv === 2 ? '? ซม.' : `${H} ซม.` }, { a: P[3], b: P[0], ok: 0, solid: 1, why: `AD (${S} ซม.) เป็นด้านเอียง ไม่ตั้งฉากกับฐาน`, lab: `${S} ซม.`, dx: -40 }], ask: lv === 2 ? `พื้นที่ ${A} ตร.ซม. ฐาน ${B} ซม. — แตะเส้นที่เป็นความสูง` : 'แตะเส้นที่เป็นความสูงคู่กับฐาน AB',
      panel: st => ['สี่เหลี่ยมด้านขนาน', `ฐาน AB = ${B} ซม.`, `ด้านเอียง = ${S} ซม.`, lv === 2 ? `พื้นที่ = ${A} ตร.ซม.` : st.ready ? `สูง = ${H} ซม.` : 'สูง = ?', ...(lv === 1 ? ['ความสูงอยู่นอกรูป'] : [])],
      qs: [lv === 2 ? 'ความสูงกี่เซนติเมตร' : 'พื้นที่กี่ตารางเซนติเมตร'], hs: [lv === 2 ? `ฐาน × สูง = ${A} → สูง = ${A} ÷ ${B}` : `ฐาน × สูง = ${B} × ${H}`], doneAsk: lv === 2 ? `สูง ${H} ซม.` : `พื้นที่ ${A} ตร.ซม.`,
      steps: [lv === 2 ? k5qOpt(String(H), [String(A - B), String(S), String(H + k)]) : k5qOpt(String(A), [String(B * S), String(A / 2), String(2 * (B + S))])], msg: lv === 2 ? `ถูกต้อง! ${A} ÷ ${B} = ${H} ซม.` : `ถูกต้อง! ${B} × ${H} = ${A} ตร.ซม. (ไม่ใช้ด้านเอียง)` }); },

  /* 643 พื้นที่ขนมเปียกปูน */
  c5qRhom: (_i, _b, _m, r) => { const [sx, h] = pick([[3, 4], [4, 3]]), w = 5, k = pick([1, 2, 3]), x0 = 1, y0 = 1, P = [[x0, y0], [x0 + w, y0], [x0 + w + sx, y0 + h], [x0 + sx, y0 + h]], S = 5 * k, H = h * k;
    return k5qHPick({ P, fig: k5qLab(P, 0, `${S} ซม.`, { c: '#A87A0C' }) + k5qLab(P, 1, `${S} ซม.`) + k5qLab(P, 2, `${S} ซม.`) + k5qLab(P, 3, `${S} ซม.`),
      cand: [{ a: [x0 + sx, y0 + h], b: [x0 + sx, y0], ok: 1, dx: 16, t: .3 }, { a: P[0], b: P[2], ok: 0, why: 'AC เป็นเส้นทแยงมุม ไม่ได้ตั้งฉากกับฐาน', t: .72, dx: 0, dy: -16 }], ask: 'รูปสี่เหลี่ยมขนมเปียกปูน: แตะความสูงที่คู่กับฐาน AB',
      panel: st => ['ขนมเปียกปูน', `ด้านยาวเท่ากัน ${S} ซม.`, 'เป็นสี่เหลี่ยมด้านขนาน', st.ready ? `สูง = ${H} ซม.` : 'สูง = ?', 'พื้นที่ = ฐาน × สูง'],
      qs: ['พื้นที่กี่ตารางเซนติเมตร'], hs: [`${S} × ${H}`], doneAsk: `พื้นที่ ${S * H} ตร.ซม.`, steps: [k5qOpt(String(S * H), [String(S * S), String(4 * S), String(S * H / 2)])], msg: `ถูกต้อง! ${S} × ${H} = ${S * H} ตร.ซม.` }); },

  /* 644 คางหมูต่อสองรูป */
  c5qTrap: (_i, _b, _m, r) => { const a = rnd(3, 5), b = rnd(1, a - 1), h = rnd(2, 4), s0 = rnd(0, 1), k = pick([1, 2]), x0 = 1, y0 = 2, P = [[x0, y0], [x0 + a, y0], [x0 + s0 + b, y0 + h], [x0 + s0, y0 + h]], top = [x0 + s0 + b + a, y0 + h], Rq = [[x0 + a, y0], [x0 + a + b, y0], top, [x0 + s0 + b, y0 + h]], A = (a + b) * k, Bk = b * k, Ak = a * k, H = h * k;
    return { ready: false, init(st) { st.c = false; },
      ask: st => !st.c ? 'คางหมู: นำรูปที่เหมือนกันอีกรูปมาต่อให้เป็นรูปสี่เหลี่ยมด้านขนาน — แตะวิธีต่อ' : st.done ? `พื้นที่ = ½ × (${Ak} + ${Bk}) × ${H} = ${A * H / 2} ตร.ซม.` : st.step === 0 ? 'ฐานของรูปสี่เหลี่ยมด้านขนานที่ได้ยาวกี่เซนติเมตร' : 'พื้นที่ของคางหมูหนึ่งรูปกี่ตารางเซนติเมตร',
      hint: st => !st.c ? 'ต้องหมุนกลับหัวก่อนต่อ ด้านจึงพอดีกัน' : st.step === 0 ? `${Ak} + ${Bk}` : `ด้านขนานใหญ่ = ${A} × ${H} คางหมูเป็นครึ่งหนึ่ง`,
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false) + k5qDraw(P, { labels: false }) + k5qLab(P, 0, `${Ak}`, { c: '#A87A0C' }) + k5qLab(P, 2, `${Bk}`, { c: '#A87A0C' }) + ad1T(k5qX(x0 + s0) - 4, k5qY(y0 + h / 2) + 5, `สูง ${H}`, { s: 12, c: '#C2185B', th: 1, a: 'end' }); const J = k5J(st);
        if (st.c) { s += `<g class="${J ? 'k5-in' : ''}"><path d="M${Rq.map(k5qP).map(q => q.join(' ')).join(' L')}Z" fill="#DDF2F6" stroke="#2F9BB5" stroke-width="3"/></g>` + qzTag(k5qX(x0 + (a + b) / 2), k5qY(y0) + 48, `ฐานใหม่ ${st.ready && st.step > 0 ? A : '?'}`, { s: 13, ...QZ_GRN, w: 100, th: 1 }); }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'คางหมู (ซม.)', 15, '#5B3FB8');
        if (!st.c) s += bvlBtn('cp', 414, 112, 166, 64, 'หมุนกลับหัว แล้วต่อ', '#7B5CD6', 15) + bvlBtn('cn', 414, 190, 166, 64, 'ต่อเลยไม่หมุน', '#2F7BC0', 15);
        else s += k5Line(497, 140, `ด้านขนาน ${Ak} กับ ${Bk}`, 14) + k5Line(497, 170, `สูง ${H}`, 14) + k5Line(497, 220, '2 รูป = ด้านขนาน', 14, '#1E9C70') + k5Line(497, 250, '1 รูป = ครึ่งหนึ่ง', 14, '#1E9C70');
        return s; },
      tap(id, st) { if (st.c) return; if (id === 'cn') return { bad: 'ถ้าไม่หมุน ด้านเอียงจะไม่พอดีกัน ต้องหมุนกลับหัว' }; st.c = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'cp', solve(st) { st.c = true; st.ready = true; },
      steps: [k5qOpt(String(A), [String(Ak), String(Ak * 2), String(Ak - Bk)]), k5qOpt(String(A * H / 2), [String(A * H), String(Ak * H), String((Ak + Bk + H))])], dots: () => [], doneMsg: () => `ถูกต้อง! ½ × (${Ak} + ${Bk}) × ${H} = ${A * H / 2} ตร.ซม.` }; },

  /* 645 รูปหลายเหลี่ยม: แบ่งเป็นผืนผ้ากับด้านขนาน */
  c5qPoly: (_i, _b, _m, r) => { const w = rnd(4, 6), h1 = rnd(2, 3), h2 = rnd(2, 3), s0 = rnd(1, 3), x0 = 1, y0 = 1, P = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h1], [x0 + w + s0, y0 + h1 + h2], [x0 + s0, y0 + h1 + h2], [x0, y0 + h1]], k = pick([1, 2]), W = w * k, H1 = h1 * k, H2 = h2 * k, R = W * H1, Pa = W * H2;
    const Q = P.map(k5qP), cand = shuffle([{ id: 'ok', a: [x0, y0 + h1], b: [x0 + w, y0 + h1], ok: 1, t: .85 }, { id: 'v', a: [x0 + s0, y0 + h1 + h2], b: [x0 + s0, y0], ok: 0, t: .15, why: 'เส้นนี้ตัดแล้วได้รูปที่ไม่ใช่ผืนผ้าหรือด้านขนาน' }, { id: 'd', a: [x0, y0], b: [x0 + w, y0 + h1], ok: 0, t: .2, why: 'เส้นทแยงนี้แบ่งได้สามเหลี่ยม ไม่ใช่ผืนผ้ากับด้านขนาน' }]), okI = cand.findIndex(c => c.ok);
    return { ready: false, init(st) { st.p = -1; },
      ask: st => !st.ready ? 'แตะเส้นประที่แบ่งรูปเป็นผืนผ้ากับรูปสี่เหลี่ยมด้านขนาน' : st.done ? `พื้นที่รวม ${R + Pa} ตร.ม.` : st.step === 0 ? 'ส่วนรูปสี่เหลี่ยมด้านขนานมีพื้นที่กี่ตารางเมตร' : 'พื้นที่ทั้งหมดกี่ตารางเมตร',
      hint: st => !st.ready ? 'เส้นแนวนอนที่ระดับรอยต่อ' : st.step === 0 ? `ฐาน ${W} × สูง ${H2}` : `ผืนผ้า ${W} × ${H1} = ${R} บวกด้านขนาน ${Pa}`,
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false); const J = k5J(st);
        if (st.ready) s += `<g class="${J ? 'k5-pop' : ''}"><path d="M${[P[0], P[1], P[2], P[5]].map(k5qP).map(q => q.join(' ')).join(' L')}Z" fill="${K5C[3]}" opacity=".6"/><path d="M${[P[5], P[2], P[3], P[4]].map(k5qP).map(q => q.join(' ')).join(' L')}Z" fill="${K5C[1]}" opacity=".6"/></g>`;
        s += `<path d="M${Q.map(q => q.join(' ')).join(' L')}Z" fill="${st.ready ? 'none' : '#EDE6FB'}" stroke="#6A55D6" stroke-width="3"/>` + k5qLab(P, 0, `${W} ม.`, { c: '#A87A0C' }) + k5qLab(P, 5, `${H1} ม.`) + ad1T(k5qX(x0 + w + s0) + 8, k5qY(y0 + h1 + h2 / 2), `สูง ${H2} ม.`, { s: 12, c: '#C2185B', th: 1, a: 'start' });
        cand.forEach((c, i) => { const a = k5qP(c.a), b = k5qP(c.b), on = st.p === i; if (st.ready && !on) return; s += `<g${st.ready ? '' : ` data-t="c${i}" class="ad1-tap"`}><path d="M${a.join(' ')} L${b.join(' ')}" stroke="transparent" stroke-width="22"/><path d="M${a.join(' ')} L${b.join(' ')}" stroke="${on ? '#1E9C70' : ['#E5487A', '#2F7BD0', '#8E7CF0'][i]}" stroke-width="3" stroke-dasharray="${on ? '' : '6 4'}"/>${on ? '' : qzBadge(a[0] + (b[0] - a[0]) * c.t + 12, a[1] + (b[1] - a[1]) * c.t - 10, ['ก', 'ข', 'ค'][i], ['#E5487A', '#2F7BD0', '#8E7CF0'][i])}</g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'แบ่งรูป', 15, '#5B3FB8') + (st.ready ? k5Line(497, 136, `ผืนผ้า ${W} × ${H1} = ${R}`, 14, '#A87A0C') + k5Line(497, 168, `ด้านขนาน ${W} × ${H2} = ${st.step > 0 || st.done ? Pa : '?'}`, 14, '#1F7C94') + k5Line(497, 220, `รวม = ${st.done ? R + Pa : '?'} ตร.ม.`, 15, '#1E9C70') : k5Line(497, 140, 'หาเส้นที่ตัดแล้วได้', 13, '#8E86B5') + k5Line(497, 166, 'รูปที่หาพื้นที่ได้', 13, '#8E86B5'));
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (!cand[i].ok) return { bad: cand[i].why }; st.p = i; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'c' + okI, solve(st) { st.p = okI; st.ready = true; },
      steps: [k5qOpt(String(Pa), [String(W * (H2 + 1)), String(Pa / 2), String(W + H2)]), k5qOpt(String(R + Pa), [String(R), String(R + Pa + W), String(W * (H1 + H2 + 1))])], dots: () => [], doneMsg: () => `ถูกต้อง! ${R} + ${Pa} = ${R + Pa} ตร.ม.` }; },

  /* 646 เดินรอบรั้ว */
  c5qPerim: (_i, _b, _m, r) => { const lv = r.lv || 0, [sx, sh] = pick([[3, 4], [4, 3]]), w0 = lv === 0 ? rnd(4, 8) : lv === 1 ? rnd(4, 6) : rnd(6, 9), h0 = lv === 0 ? rnd(2, 5) : sh, P0 = lv === 0 ? [[0, 0], [w0, 0], [w0, h0], [0, h0]] : lv === 1 ? [[0, 0], [w0, 0], [w0 + sx, sh], [sx, sh]] : [[0, 0], [w0, 0], [w0, sh], [sx, sh]], ox = Math.floor((12 - Math.max(...P0.map(q => q[0]))) / 2), P = P0.map(([x, y]) => [x + ox, y + 1]), k = pick([2, 3, 5]), L = [0, 1, 2, 3].map(i => { const d2 = k5qD2(P[i], P[(i + 1) % 4]), d = Math.round(Math.sqrt(d2) * k); return d; }), per = L.reduce((a, b) => a + b, 0), pr = pick([15, 20, 25, 30]);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ล้อมรั้วรอบสวน: เดินจาก A แตะด้านตามลำดับ A → B → C → D → A (${st.k}/4)` : st.done ? `รั้วยาว ${per} ม. ค่ารั้ว ${fmt(per * pr)} บาท` : st.step === 0 ? 'ความยาวรอบรูปกี่เมตร' : `รั้วเมตรละ ${pr} บาท ค่ารั้วกี่บาท`,
      hint: st => !st.ready ? `ด้านต่อไปคือ ${'ABCD'[st.k]}${'BCDA'[st.k]}` : st.step === 0 ? L.join(' + ') : `${per} × ${pr}`,
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false) + k5qDraw(P, { fill: '#E8F6E0', st: '#8FD19E' }); const Q = P.map(k5qP), J = k5J(st);
        [0, 1, 2, 3].forEach(i => { const a = Q[i], b = Q[(i + 1) % 4], on = i < st.k; s += `<g${on || st.ready ? '' : ` data-t="s${i}" class="ad1-tap"`}><path d="M${a.join(' ')} L${b.join(' ')}" stroke="transparent" stroke-width="24"/><path class="${on && J && i === st.k - 1 ? 'k5-growx' : ''}" d="M${a.join(' ')} L${b.join(' ')}" stroke="${on ? '#B5850F' : 'transparent'}" stroke-width="6" stroke-dasharray="${on ? '10 4' : ''}"/></g>` + k5qLab(P, i, `${L[i]} ม.`, { c: on ? '#B5850F' : '#4A3F7A' }); });
        const kp = Q[st.k % 4]; s += p1Art('kid6', kp[0], kp[1] + 4, 40);
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'ความยาวรั้ว', 15, '#5B3FB8') + ad1T(497, 140, L.slice(0, st.k).join(' + ') || '0', { s: 16, c: '#B5850F' }) + ad1T(497, 176, `= ${st.ready && (st.step > 0 || st.done) ? per : L.slice(0, st.k).reduce((a, b) => a + b, 0)} ม.`, { s: 20, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== st.k) return { bad: `เดินต่อจาก ${'ABCD'[st.k]} — ด้านต่อไปคือ ${'ABCD'[st.k]}${'BCDA'[st.k]}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === 4) st.ready = true; },
      key: st => 's' + st.k, solve(st) { st.k = 4; st.ready = true; },
      steps: [k5qOpt(String(per), [String(per - L[0]), String(L[0] * L[1]), String(per + L[1])]), k5qOpt(fmt(per * pr), [fmt(per * pr + pr), fmt(per + pr), fmt((per - L[0]) * pr)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${L.join(' + ')} = ${per} ม. × ${pr} = ${fmt(per * pr)} บาท` }; },

  /* 647 ปูพื้นรูปด้านขนาน */
  c5qTile: (_i, _b, _m, r) => { const [sx, h] = pick([[3, 4], [4, 3]]), w = rnd(4, 6), k = pick([1, 2]), x0 = 1, y0 = 1, P = [[x0, y0], [x0 + w, y0], [x0 + w + sx, y0 + h], [x0 + sx, y0 + h]], B = w * k, H = h * k, S = 5 * k, A = B * H, pr = pick([150, 200, 250, 300]);
    const C = shuffle([{ id: 'b', a: P[0], b: P[1], ok: 1, lab: `${B} ม.` }, { id: 'h', a: [x0 + sx, y0 + h], b: [x0 + sx, y0], ok: 1, lab: `${H} ม.` }, { id: 's', a: P[3], b: P[0], ok: 0, lab: `${S} ม.` }]), need = C.map((c, i) => c.ok ? i : -1).filter(i => i >= 0), NM = ['ก', 'ข', 'ค'];
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `ห้องรูปสี่เหลี่ยมด้านขนาน จะปูกระเบื้อง — แตะความยาวสองเส้นที่ต้องใช้หาพื้นที่ (${st.u.length}/2)` : st.done ? `ค่ากระเบื้อง ${fmt(A * pr)} บาท` : st.step === 0 ? 'พื้นห้องกี่ตารางเมตร' : `กระเบื้องตารางเมตรละ ${pr} บาท ต้องจ่ายกี่บาท`,
      hint: st => !st.ready ? 'ใช้ฐานกับความสูงที่ตั้งฉาก ไม่ใช้ด้านเอียง' : st.step === 0 ? `${B} × ${H}` : `${A} × ${pr}`,
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false) + k5qDraw(P, { fill: st.ready ? '#FFF1C9' : '#EDE6FB' }); const J = k5J(st);
        if (st.ready) for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { const q = [[x0 + i + j * sx / h, y0 + j], [x0 + i + 1 + j * sx / h, y0 + j], [x0 + i + 1 + (j + 1) * sx / h, y0 + j + 1], [x0 + i + (j + 1) * sx / h, y0 + j + 1]].map(k5qP); s += `<path class="${J ? 'k5-pop' : ''}" d="M${q.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L')}Z" fill="none" stroke="#E5A92E" stroke-width="1.2"/>`; }
        C.forEach((c, i) => { const a = k5qP(c.a), b = k5qP(c.b), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], on = st.u.includes(i), col = ['#E5487A', '#2F7BD0', '#8E7CF0'][i]; s += `<g${on || st.ready ? '' : ` data-t="c${i}" class="ad1-tap"`}><path d="M${a.join(' ')} L${b.join(' ')}" stroke="transparent" stroke-width="24"/><path d="M${a.join(' ')} L${b.join(' ')}" stroke="${on ? '#1E9C70' : col}" stroke-width="${on ? 5 : 3}" stroke-dasharray="${c.id === 'h' && !on ? '6 4' : ''}"/>${qzTag(m[0] + (c.id === 'b' ? 0 : c.id === 's' ? -34 : 30), m[1] + (c.id === 'b' ? 18 : 0), `${NM[i]} ${c.lab}`, { s: 12, f: '#fff', st: on ? '#1E9C70' : col, c: on ? '#1E9C70' : col, w: 70, th: 1 })}</g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'พื้นห้อง', 15, '#5B3FB8') + (st.ready ? k5Line(497, 136, `${B} × ${H} = ${st.step > 0 || st.done ? A : '?'} ตร.ม.`, 15, '#1E9C70') + k5Line(497, 176, `ตร.ม. ละ ${pr} บาท`, 14) : k5Line(497, 140, 'ใช้เส้นไหน?', 14, '#8E86B5'));
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.u.includes(i)) return; if (!C[i].ok) return { bad: `${C[i].lab} คือด้านเอียง ไม่ใช่ความสูง — ความสูงต้องตั้งฉากกับฐาน` }; st.u.push(i); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 4); if (st.u.length === 2) st.ready = true; },
      key: st => 'c' + need.find(i => !st.u.includes(i)), solve(st) { st.u = [...need]; st.ready = true; },
      steps: [k5qOpt(String(A), [String(B * S), String(2 * (B + S)), String(A + B)]), k5qOpt(fmt(A * pr), [fmt(B * S * pr), fmt(A + pr), fmt(A * pr / 2)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${B} × ${H} = ${A} ตร.ม. × ${pr} = ${fmt(A * pr)} บาท` }; },

  /* 648 เติมแล้วลบ */
  c5qFill: (_i, _b, _m, r) => { const W = rnd(6, 9), H = rnd(4, 6), cw = rnd(2, W - 3), ch = rnd(1, H - 2), x0 = Math.floor((12 - W) / 2), y0 = 1, corner = rnd(0, 1), k = pick([1, 2]);
    const P = corner ? [[x0, y0], [x0 + W, y0], [x0 + W, y0 + H - ch], [x0 + W - cw, y0 + H - ch], [x0 + W - cw, y0 + H], [x0, y0 + H]] : [[x0, y0], [x0 + W, y0], [x0 + W, y0 + H], [x0 + cw, y0 + H], [x0 + cw, y0 + H - ch], [x0, y0 + H - ch]], M = corner ? [[x0 + W - cw, y0 + H - ch], [x0 + W, y0 + H - ch], [x0 + W, y0 + H], [x0 + W - cw, y0 + H]] : [[x0, y0 + H - ch], [x0 + cw, y0 + H - ch], [x0 + cw, y0 + H], [x0, y0 + H]];
    const Wk = W * k, Hk = H * k, CW = cw * k, CH = ch * k, big = Wk * Hk, sm = CW * CH, poly = q => `M${q.map(k5qP).map(p => p.join(' ')).join(' L')}Z`;
    return { ready: false, init(st) { st.f = false; },
      ask: st => !st.f ? 'รูปนี้แหว่งมุมหนึ่ง — แตะมุมที่หายไป เติมให้เป็นผืนผ้าเต็มรูป' : st.done ? `พื้นที่ ${big} − ${sm} = ${big - sm} ตร.ม.` : st.step === 0 ? 'ผืนผ้าเต็มรูปมีพื้นที่กี่ตารางเมตร' : 'รูปเดิม (ก่อนเติม) มีพื้นที่กี่ตารางเมตร',
      hint: st => !st.f ? 'ส่วนเส้นประที่มุม' : st.step === 0 ? `${Wk} × ${Hk}` : `${big} − ส่วนที่เติม ${CW} × ${CH} = ${sm}`,
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false); const J = k5J(st);
        s += `<path d="${poly(P)}" fill="#EDE6FB" stroke="#6A55D6" stroke-width="3"/>` + `<g${st.f ? '' : ' data-t="m" class="ad1-tap"'}><path class="${st.f && J ? 'k5-pop' : ''}" d="${poly(M)}" fill="${st.f ? '#F7A8C8' : 'rgba(255,241,201,.7)'}" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="6 4"/></g>` + `<g data-t="b" class="ad1-tap"><rect x="${k5qX(x0 + .3)}" y="${k5qY(y0 + .8)}" width="${K5Q_G * 1.2}" height="${K5Q_G * .5}" fill="transparent"/></g>`;
        s += '<g pointer-events="none">' + ad1T(k5qX(x0 + W / 2), k5qY(y0) + 20, `${Wk} ม.`, { s: 13, c: '#A87A0C', th: 1 }) + ad1T(k5qX(x0) - 6, k5qY(y0 + H / 2), `${Hk} ม.`, { s: 13, c: '#A87A0C', th: 1, a: 'end' }) + ad1T(k5qX(M[0][0] + cw / 2), k5qY(M[0][1] + ch / 2) + 5, `${CW} × ${CH}`, { s: 12, c: '#C2185B' }) + '</g>';
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'เติมแล้วลบ', 15, '#5B3FB8') + (st.f ? k5Line(497, 136, `เต็มรูป ${Wk} × ${Hk} = ${st.step > 0 || st.done ? big : '?'}`, 14) + k5Line(497, 168, `ส่วนที่เติม ${CW} × ${CH} = ${sm}`, 14, '#C2185B') + k5Line(497, 220, `รูปเดิม = ${st.done ? big - sm : '?'}`, 15, '#1E9C70') : '');
        return s; },
      tap(id, st) { if (st.f) return; if (id !== 'm') return { bad: 'แตะส่วนเส้นประที่มุมที่หายไป' }; st.f = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'm', solve(st) { st.f = true; st.ready = true; },
      steps: [k5qOpt(String(big), [String(big - sm), String(2 * (Wk + Hk)), String(big + sm)]), k5qOpt(String(big - sm), [String(big), String(big + sm), String(big - CW - CH)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${big} − ${sm} = ${big - sm} ตร.ม.` }; },

  /* 649 เชือกล้อมรูป */
  c5qPA: (_i, _b, _m, r) => { const lv = r.lv || 0, sq = lv !== 1, a = rnd(4, 12), w = rnd(3, 8), l = w + rnd(2, 6), P = sq ? 4 * a : 2 * (w + l), hh = lv === 2 ? a - rnd(1, 2) : 0;
    const SEQ = sq ? ['q'] : ['w', 'h'], TX = { q: 'แบ่งเชือก 4 ส่วนเท่ากัน', h2: 'แบ่งเชือก 2 ส่วนเท่ากัน', w: `ตัดออก ${w} + ${w} (ด้านกว้าง)`, h: 'แบ่งที่เหลือ 2 ส่วนเท่ากัน' }, BT = sq ? ['q', 'h2'] : ['h', 'w'];
    const nm = sq ? (lv === 2 ? 'ขนมเปียกปูน' : 'จัตุรัส') : 'ผืนผ้า', side = sq ? a : l, area = sq ? (lv === 2 ? a * hh : a * a) : w * l;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `เชือกยาว ${P} ซม. นำมาล้อมเป็นรูปสี่เหลี่ยม${nm}${sq ? '' : ` กว้าง ${w} ซม.`} — แตะวิธีแบ่งเชือกตามลำดับ` : st.done ? `พื้นที่ ${area} ตร.ซม.` : st.step === 0 ? `ด้าน${sq ? '' : 'ยาว'}ของรูปยาวกี่เซนติเมตร` : `พื้นที่กี่ตารางเซนติเมตร${lv === 2 ? ` (ความสูง ${hh} ซม.)` : ''}`,
      hint: st => !st.ready ? (sq ? 'รูปนี้มี 4 ด้านยาวเท่ากัน' : 'รู้ด้านกว้างแล้ว ตัดสองด้านกว้างออกก่อน ที่เหลือคือสองด้านยาว') : st.step === 0 ? (sq ? `${P} ÷ 4` : `(${P} − ${2 * w}) ÷ 2`) : lv === 2 ? `ฐาน × สูง = ${a} × ${hh}` : sq ? `${a} × ${a}` : `${w} × ${l}`,
      draw(st) { let s = k5Bg(); const J = k5J(st), x0 = 40, Wd = 520, u = Wd / P;
        let segs = sq ? (st.k ? [a, a, a, a] : [P]) : st.k === 0 ? [P] : st.k === 1 ? [w, w, P - 2 * w] : [w, w, l, l]; let x = x0; segs.forEach((v, i) => { s += `<rect class="${J ? 'k5-pop' : ''}" x="${x.toFixed(1)}" y="76" width="${(v * u - 4).toFixed(1)}" height="22" rx="8" fill="${['#F6C85F', '#F6C85F', '#7FC8F0', '#7FC8F0'][sq ? i : i] || '#C98A4B'}" stroke="#8A5A1E" stroke-width="2"/>` + ad1T((x + v * u / 2).toFixed(1), 70, v, { s: 14, c: '#6B3E12' }); x += v * u; });
        s += ad1T(300, 124, `เชือกยาว ${P} ซม.`, { s: 15, c: '#8A5A1E', th: 1 });
        if (st.ready) { const S = 26, X = 300, Y = 220, A2 = sq ? a : l, B2 = sq ? (lv === 2 ? hh : a) : w, k2 = Math.min(16, 220 / Math.max(A2, B2), 130 / B2), wpx = A2 * k2, hpx = B2 * k2, sk = lv === 2 ? 20 : 0; s += `<g class="${J ? 'k5-in' : ''}"><path d="M${X - wpx / 2} ${Y + hpx / 2} h${wpx} l${sk} ${-hpx} h${-wpx}Z" fill="#EDE6FB" stroke="#6A55D6" stroke-width="3"/></g>` + ad1T(X, Y + hpx / 2 + 20, `${A2} ซม.`, { s: 13, c: '#A87A0C', th: 1 }); }
        if (!st.ready) BT.forEach((id, q) => { s += bvlBtn(id, 70 + q * 240, 170, 220, 64, TX[id], '#7B5CD6', 16); });
        return s; },
      tap(id, st) { if (st.ready) return; if (id !== SEQ[st.k]) return { bad: sq ? `รูป${nm}มี 4 ด้าน ต้องแบ่งเป็น 4 ส่วน` : 'ตัดด้านกว้างสองด้านออกก่อน แล้วค่อยแบ่งที่เหลือ' }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === SEQ.length) st.ready = true; },
      key: st => SEQ[st.k], solve(st) { st.k = SEQ.length; st.ready = true; },
      steps: [k5qOpt(String(side), [String(sq ? P / 2 : P - 2 * w), String(side + 1), String(sq ? P - 4 : (P - w) / 2 | 0)]), k5qOpt(String(area), [String(P), String(sq ? a * 4 : 2 * (w + l)), String(area + side)])], dots: () => [], doneMsg: () => `ถูกต้อง! ด้าน${sq ? '' : 'ยาว'} ${side} ซม. พื้นที่ ${area} ตร.ซม.` }; },

  /* 650 รูปตัว L */
  c5qComp: (_i, _b, _m, r) => { const W = rnd(6, 9), H = rnd(4, 6), cw = rnd(2, W - 3), ch = rnd(1, H - 2), x0 = Math.floor((12 - W) / 2), y0 = 1, k = pick([1, 2]);
    const P = [[x0, y0], [x0 + W, y0], [x0 + W, y0 + H - ch], [x0 + W - cw, y0 + H - ch], [x0 + W - cw, y0 + H], [x0, y0 + H]], L = [W, H - ch, cw, ch, W - cw, H].map(v => v * k), unk = [2, 3], per = L.reduce((a, b) => a + b, 0), area = (W * H - cw * ch) * k * k;
    const WHY = { 2: `ด้านบนรวมกัน = ด้านล่าง ${L[0]} → ${L[0]} − ${L[4]} = ${L[2]}`, 3: `ด้านขวารวมกัน = ด้านซ้าย ${L[5]} → ${L[5]} − ${L[1]} = ${L[3]}` };
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `รูปตัว L: แตะด้านที่ยังไม่รู้ความยาว (มีเครื่องหมาย ?) เพื่อหาจากด้านตรงข้าม (${st.u.length}/2)` : st.done ? `รอบรูป ${per} ม. พื้นที่ ${area} ตร.ม.` : st.step === 0 ? 'ความยาวรอบรูปกี่เมตร' : 'พื้นที่กี่ตารางเมตร',
      hint: st => !st.ready ? 'ด้านที่มี ?' : st.step === 0 ? L.join(' + ') : `ผืนผ้าใหญ่ ${W * k} × ${H * k} ลบมุม ${L[2]} × ${L[3]}`,
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>` + k5qGrid(false); const Q = P.map(k5qP), J = k5J(st);
        s += `<path d="M${Q.map(q => q.join(' ')).join(' L')}Z" fill="#EDE6FB" stroke="#6A55D6" stroke-width="3"/>`;
        L.forEach((v, i) => { const a = Q[i], b = Q[(i + 1) % 6], u = unk.includes(i), on = st.u.includes(i); s += `<g${st.ready || (u && on) ? '' : ` data-t="s${i}" class="ad1-tap"`}><path d="M${a.join(' ')} L${b.join(' ')}" stroke="transparent" stroke-width="22"/></g>` + `<g class="${on && J && st.u[st.u.length - 1] === i ? 'k5-pop' : ''}">${k5qLab(P, i, u && !on ? '?' : `${v} ม.`, { c: u ? '#E5487A' : '#4A3F7A', w: 50 })}</g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'รูปตัว L', 15, '#5B3FB8') + (st.ready ? k5Line(497, 140, `รอบรูป = ${st.step > 0 || st.done ? per : '?'} ม.`, 15, '#1E9C70') + k5Line(497, 180, `พื้นที่ = ${st.done ? area : '?'} ตร.ม.`, 15, '#1E9C70') : k5Line(497, 140, 'หาด้าน ? จาก', 14, '#8E86B5') + k5Line(497, 166, 'ด้านตรงข้าม', 14, '#8E86B5'));
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (!unk.includes(i)) return { bad: `ด้านนี้รู้ความยาวแล้ว (${L[i]} ม.) — แตะด้านที่มี ?` }; if (st.u.includes(i)) return; st.u.push(i); st.note = WHY[i]; k5Mk(st); sfx.pop && sfx.pop(st.u.length + 4); if (st.u.length === 2) st.ready = true; },
      key: st => 's' + unk.find(i => !st.u.includes(i)), solve(st) { st.u = [...unk]; st.ready = true; },
      steps: [k5qOpt(String(per), [String(2 * (L[0] + L[5]) - 2), String(per - L[2] - L[3]), String(per + L[3])]), k5qOpt(String(area), [String(L[0] * L[5]), String(area + L[2] * L[3] * 2), String(per)])], dots: () => [], doneMsg: () => `ถูกต้อง! รอบรูป ${per} ม. · พื้นที่ ${W * k * H * k} − ${L[2] * L[3]} = ${area} ตร.ม.` }; }
});

/* ด่าน 631–650 */
[[631, 'c5qKind', 'ทายชนิดรูปสี่เหลี่ยม'], [632, 'c5qDiag', 'ลากเส้นทแยงมุม'], [633, 'c5qProps', 'ใครมีสมบัตินี้'], [634, 'c5qBuildPar', 'สร้างรูปด้านขนาน'], [635, 'c5qBuildKite', 'สร้างรูปว่าว'], [636, 'c5qBuildTrap', 'สร้างรูปคางหมู'], [637, 'c5qDiagEq', 'ทแยงมุมยาวเท่ากัน'], [638, 'c5qDiagBis', 'ทแยงมุมแบ่งครึ่งกัน'], [639, 'c5qDiagPerp', 'ทแยงมุมตั้งฉากกัน'], [640, 'c5qBaseH', 'ฐานคู่ความสูง'],
  [641, 'c5qCut', 'ตัดแปะเป็นผืนผ้า'], [642, 'c5qArea', 'พื้นที่รูปด้านขนาน'], [643, 'c5qRhom', 'พื้นที่ขนมเปียกปูน'], [644, 'c5qTrap', 'คางหมูต่อสองรูป'], [645, 'c5qPoly', 'แบ่งรูปหลายเหลี่ยม'], [646, 'c5qPerim', 'เดินรอบรั้ว'], [647, 'c5qTile', 'ปูกระเบื้องพื้น'], [648, 'c5qFill', 'เติมแล้วลบ'], [649, 'c5qPA', 'เชือกล้อมรูป'], [650, 'c5qComp', 'รูปตัว L']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P5C7.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
