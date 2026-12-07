/* =========================================================
   v381 (ผู้ใช้ขอ “จัดทำเกมเสริมของชายหาดตาชั่ง ออกแบบเกมสนุก … ฟีลเกมเชาวน์ปัญญา … ป2 ของแต่ละด่าน ส่งรูปมาด้วย”)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 4 การวัดน้ำหนัก (ด่าน 901–910) · ธีมชายหาด · Q.addPlay · คำนำหน้า bwt · ชนิดเกม c2w*
   901 c2wMatch ตาชั่งปริศนา: อ่านหน้าปัด กก. ขีด แตะตาชั่งที่ตรงใบสั่ง (หลอก 2 กก. 3 ขีด กับ 3 กก. 2 ขีด) → อ่านอีกตาชั่ง
   902 c2wPan   เติมของให้เข็มชี้ตรงเป้า (หน้าปัดกรัม) เลือกของหลายชิ้นรวมให้พอดี
   903 c2wSet   ตั้งตาชั่งตามใบสั่ง: กดปุ่ม +1 กก. / +100 ก. / −100 ก. (ด่านยาก “ขาดอีก … จะครบ …”)
   904 c2wBal   ตาชั่งสองแขน: เลือกป้ายต่างหน่วยวางให้สมดุล (1 กก. = 10 ขีด = 1,000 ก. · 1 ขีด = 100 ก.)
   905 c2wSort  ใครหนักที่สุด: อ่านหน้าปัด 3 อัน แตะจากหนักไปเบา → หนักกว่ากันเท่าใด
   906 c2wSee   กระดานหกต่างหน่วย: ทายว่าข้างไหนหนักกว่า (หรือเท่ากัน) 3 คู่ แล้วกระดานจะเอียงให้ดู
   907 c2wLoad  ขนกล่องขึ้นเรือให้หนักพอดีป้าย (กก. ขีด · ครบ 10 ขีด ทด 1 กก.)
   908 c2wFlour ร้านขนม: เติม/ตักแป้ง แล้วหาน้ำหนักที่เหลือ (กก. กรัม · กระจาย 1 กก. = 1,000 ก.)
   909 c2wMiss  ตาชั่งสมดุล หาน้ำหนักกล่องปริศนา: เลือกประโยค → คำตอบ
   910 c2wWho   ปริศนากระเป๋าใครหนักที่สุด (หนักกว่า เบากว่า ต่อกันเป็นทอด · “ซึ่งเบากว่า” อาจต้องบวก)
   ตัวเลขในข้อความไม่เกิน 1,000 (น้ำหนักเขียนเป็น กก. กับ ขีด/กรัม) · ใช้หน้าปัด w2DialSVG (p2w.js) ตัวช่วย bh* qz* bl* · ไฟล์นี้อยู่หลัง p2bl.js
   ========================================================= */
const bwtKd = g => { const k = Math.floor(g / 1000), d = Math.round(g % 1000 / 100); return k && d ? `${k} กก. ${d} ขีด` : k ? `${k} กก.` : `${d} ขีด`; };
const bwtKg = g => { const k = Math.floor(g / 1000), r = g % 1000; return k && r ? `${k} กก. ${r} ก.` : k ? `${k} กก.` : `${r} ก.`; };
/* ตัวเลือกน้ำหนัก (ข้อความ) เรียงจากเบาไปหนัก */
const bwtOpts = (ans, cand, f, step = 100) => { const o = [ans]; [...cand, ans + step, ans - step, ans + 1000, ans - 1000, ans + 2 * step].forEach(v => { if (o.length < 4 && v > 0 && v < 10000 && !o.includes(v)) o.push(v); }); return o.sort((a, b) => a - b).map(f); };
/* หน้าปัดเครื่องชั่ง (w2DialSVG) วางที่ x, y ขนาด k · from = น้ำหนักก่อนหน้า (เข็มหมุนจาก from ไป g ด้วย SMIL เริ่มใน after) */
function bwtDial(g, kind, items, x, y, k, col, from) { const C = W2D[kind], a1 = (g % C.max) / C.max * 360; let s = w2DialSVG(g, kind, { items: items || null, room: !items ? false : true, col });
  if (from != null && from !== g) { const a0 = (from % C.max) / C.max * 360; s = s.replace(/(<g class="w2-needle" transform="rotate\([^)]*\)">)/, `$1<animateTransform attributeName="transform" type="rotate" from="${a0.toFixed(1)} 80 112" to="${a1.toFixed(1)} 80 112" dur=".55s" begin="indefinite" fill="freeze"/>`); }
  return s9dG(s, x, y, k); }
const bwtAnim = svg => svg.querySelectorAll('animateTransform').forEach(a => { try { a.beginElement(); } catch (e) { /* ไม่มี SMIL */ } });
/* ตาชั่งสองแขน: tilt องศา (บวก = ข้างขวาลง) · L, R = เนื้อหาบนจาน (วาดรอบจุด 0,0 = ผิวจาน) */
function bwtBeam(tilt, L, R, o = {}) { const cx = o.cx || 300, cy = o.cy || 92, w = o.w || 180, t = tilt * Math.PI / 180, ex = s => [cx + s * w * Math.cos(t), cy + s * w * Math.sin(t)];
  const pan = (s, inner) => { const [x, y] = ex(s), py = y + 66; return `<path d="M${x} ${y} L${x - 52} ${py} M${x} ${y} L${x + 52} ${py}" stroke="#9C97B6" stroke-width="2"/><path d="M${x - 66} ${py} Q${x} ${py + 26} ${x + 66} ${py}Z" fill="#E8C48F" stroke="#A8783D" stroke-width="2.5"/><g transform="translate(${x} ${py})">${inner}</g>`; };
  return `<path d="M${cx - 40} ${(o.base || 236)} L${cx} ${cy + 6} L${cx + 40} ${(o.base || 236)}Z" fill="#C98A4B" stroke="#8A5A34" stroke-width="2.5"/><rect x="${cx - 70}" y="${(o.base || 236)}" width="140" height="12" rx="5" fill="#A8783D"/>`
    + `<g><line x1="${ex(-1)[0]}" y1="${ex(-1)[1]}" x2="${ex(1)[0]}" y2="${ex(1)[1]}" stroke="#6B3E12" stroke-width="8" stroke-linecap="round"/></g><circle cx="${cx}" cy="${cy}" r="9" fill="#F2AE2E" stroke="#8A5A34" stroke-width="2.5"/>` + pan(-1, L) + pan(1, R); }
/* ป้ายน้ำหนัก (ตุ้มน้ำหนัก) */
const bwtTag = (x, y, t, o = {}) => { const hw = Math.max(46, String(t).length * 4.6 + 14); return `<path d="M${x - hw} ${y + 16} L${x - hw + 8} ${y - 16} H${x + hw - 8} L${x + hw} ${y + 16}Z" fill="${o.f || '#FFFDF6'}" stroke="${o.st || '#7C74A6'}" stroke-width="2.5"/><path d="M${x - 10} ${y - 16} q10 -14 20 0" fill="none" stroke="${o.st || '#7C74A6'}" stroke-width="3"/>` + ad1T(x, y + 8, t, { s: o.s || 16, th: 1, c: o.c || '#2B2550' }); };
const BWT_FR = [['pineapple', 'สับปะรด'], ['watermelon', 'แตงโม'], ['durian', 'ทุเรียน'], ['pumpkin', 'ฟักทอง'], ['cabbage', 'กะหล่ำปลี'], ['coconut', 'มะพร้าว']];
const BWT_SEA = [['shell', 'เปลือกหอย'], ['starfishA', 'ดาวทะเล'], ['shrimp', 'กุ้ง'], ['crab', 'ปู'], ['squid', 'ปลาหมึก'], ['fish', 'ปลา'], ['salmon', 'ปลาแซลมอน']];
const BWT_NM = ['ภูผา', 'น้ำฝน', 'ต้นข้าว', 'ใบเตย', 'มะปราง', 'ก้อนเมฆ'];
/* เลือก n ชิ้นจาก V ที่รวมได้ T — คืนรายการชุดที่เป็นไปได้ทั้งหมด */
const bwtSubsets = (V, n, T) => { const out = [], rec = (i, pick, s) => { if (pick.length === n) { if (s === T) out.push(pick.slice()); return; } for (let j = i; j < V.length; j++) { pick.push(j); rec(j + 1, pick, s + V[j]); pick.pop(); } }; rec(0, [], 0); return out; };

Object.assign(AD1_GEN, Object.fromEntries(['c2wMatch', 'c2wPan', 'c2wSet', 'c2wBal', 'c2wSort', 'c2wSee', 'c2wLoad', 'c2wFlour', 'c2wMiss', 'c2wWho'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 901 ตาชั่งปริศนา */
  c2wMatch(_i, _b, _m, r) { const lv = r.lv || 0, n = lv ? 3 : 2; let T, V, t = 0;
    do { t++; const m = rnd(1, 5), d = rnd(1, 9); T = m * 1000 + d * 100; const sw = d <= 7 && d !== m ? d * 1000 + m * 100 : null;
      V = shuffle([T, ...shuffle([sw, T + 1000, T - 1000, lv === 2 ? T + 500 : T + 200, (m + 1) * 1000 + (10 - d) * 100].filter(v => v && v > 0 && v < 8000 && v !== T)).slice(0, n - 1)]); }
    while (t < 200 && (new Set(V).size < n || (lv === 2 && !V.includes(T % 1000 / 100 * 1000 + Math.floor(T / 1000) * 100))));
    const F = shuffle(BWT_FR.slice()).slice(0, n), j0 = V.indexOf(T), j1 = (j0 + 1) % n, XS = j => n === 2 ? 150 + j * 300 : 100 + j * 200, K = n === 2 ? 1.12 : 1.02;
    return { ready: false, init() { },
      ask: st => !st.ready ? `ใบสั่ง: ของหนัก ${bwtKd(T)} — แตะตาชั่งที่ชั่งได้ตรงใบสั่ง` : st.done ? `${F[j1][1]}หนัก ${bwtKd(V[j1])}` : `แล้ว${F[j1][1]}หนักเท่าใด`,
      hint: st => !st.ready ? 'อ่านเลขที่เข็มเลยมาแล้วก่อน = กิโลกรัม แล้วนับขีดเล็กต่อจากเลขนั้น ช่องละ 1 ขีด' : `เข็มเลยเลข ${Math.floor(V[j1] / 1000)} มาอีก ${V[j1] % 1000 / 100} ช่อง`,
      draw(st) { let s = bhSand() + qzTag(300, 26, `ใบสั่ง ${bwtKd(T)}`, { s: 18, ...QZ_RED, th: 1, w: 200 });
        V.forEach((v, j) => { const x = XS(j), on = st.ready && j === j0;
          s += `<g data-t="d${j}" class="ad1-tap"><rect x="${x - 88}" y="46" width="176" height="270" rx="16" fill="${on ? '#D9F2E7' : '#fff'}" opacity="${on ? .8 : .01}"/>${bwtDial(v, 'kd', [F[j][0]], x - 80 * K, 46 + 30 * K, K, ['coral', 'sky', 'mint'][j])}</g>` + bhSign(x, 306, 130, F[j][1], { s: 16, th: 1, f: '#FFFDF6', st: on ? '#1E9C70' : '#C98A4B' });
          if (st.done || st.ready && j === j0) s += qzTag(x, 58, bwtKd(v), { s: 15, ...QZ_GRN, th: 1, w: 120 }); });
        return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (j !== j0) return { bad: `ตาชั่งนี้ชี้ ${bwtKd(V[j])} — อ่านกิโลกรัมจากเลขที่เข็มเลยมา แล้วนับขีดต่อ` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'd' + j0, solve(st) { st.ready = true; },
      steps: [{ ans: bwtKd(V[j1]), opts: bwtOpts(V[j1], [V[j1] % 1000 / 100 <= 7 ? V[j1] % 1000 / 100 * 1000 + Math.floor(V[j1] / 1000) * 100 : V[j1] + 300], bwtKd), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${F.map((f, j) => `${f[1]} ${bwtKd(V[j])}`).join(' · ')}` }; },

  /* 902 เติมของให้เข็มชี้ตรงเป้า (กรัม) */
  c2wPan(_i, _b, _m, r) { const lv = r.lv || 0, n = [4, 5, 6][lv], need = lv ? 3 : 2; let It, T, sol, t = 0;
    do { t++; It = shuffle(BWT_SEA.slice()).slice(0, n).map(([k, nm]) => [k, nm, (lv === 0 ? rnd(2, 7) * 100 : lv === 1 ? rnd(1, 6) * 100 : rnd(1, 9) * 50)]);
      const pk = shuffle([...Array(n).keys()]).slice(0, need); T = pk.reduce((z, j) => z + It[j][2], 0); sol = bwtSubsets(It.map(x => x[2]), need, T); }
    while (t < 3000 && (T > 950 || new Set(It.map(x => x[2])).size < n || It.some(x => x[2] === T) || (lv === 0 && sol.length !== 1)));
    const S = sol[0] || [], sum = st => st.on.reduce((z, j) => z + It[j][2], 0), C = W2D.g, mk = (T % 1000) / 1000 * Math.PI * 2 - Math.PI / 2, K = 1.25, DX = 50, DY = 48 + 30 * K;
    return { ready: false, init(st) { st.on = []; st.prev = 0; },
      ask: st => st.win ? `${st.on.map(j => It[j][2]).join(' + ')} = ${T} กรัม พอดี!` : `วางของบนตาชั่งให้เข็มชี้ ${T} กรัม พอดี (ตอนนี้ ${sum(st)} กรัม)`,
      hint: () => `ลองบวกน้ำหนักทีละคู่ — ต้องการ ${T} กรัม พอดี`,
      draw(st) { const g = sum(st); let s = bhSea(300) + bwtDial(g, 'g', st.on.map(j => It[j][0]).slice(-3), DX, DY, K, 'sky', st.prev);
        const px = DX + (80 + Math.cos(mk) * 66) * K, py = DY + (112 + Math.sin(mk) * 66) * K; s += `<circle cx="${px}" cy="${py}" r="9" fill="#E5487A" stroke="#fff" stroke-width="2.5" class="gx-pulse"/>` + qzTag(DX + 80 * K, 30, `เป้า ${T} กรัม`, { s: 17, ...QZ_RED, th: 1, w: 150 });
        It.forEach((it, j) => { const x = 360 + (j % 2) * 120, y = 70 + Math.floor(j / 2) * 88, on = st.on.includes(j);
          s += `<g data-t="i${j}" class="ad1-tap"><rect x="${x - 54}" y="${y - 36}" width="108" height="80" rx="14" fill="${on ? '#FFF4C7' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}" opacity="${on ? 1 : .96}"/>${p1Art(it[0], x, y + 12, 46)}${ad1T(x, y + 36, it[2] + ' ก.', { s: 16, th: 1, c: '#1F5F94' })}</g>`; });
        if (st.win) s += qzTag(DX + 80 * K, 322, `${st.on.map(j => It[j][2]).join(' + ')} = ${T}`, { s: 16, ...QZ_GRN, w: 230 }); return s; },
      after(svg, st) { bwtAnim(svg); st.prev = sum(st); },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); st.prev = sum(st);
        if (st.on.includes(j)) { st.on = st.on.filter(x => x !== j); return; }
        st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); const g = sum(st);
        if (g > T) { st.on.pop(); return { bad: `รวมได้ ${g} กรัม เกิน ${T} กรัม — ลองชิ้นอื่น` }; }
        if (g === T) st.win = true; },
      key: st => { const x = st.on.find(j => !S.includes(j)); return 'i' + (x != null ? x : S.find(j => !st.on.includes(j))); },
      solve(st) { st.on = S.slice(); st.win = true; },
      steps: [], dots: () => [], doneMs: 1900, revealMsg: () => `${S.map(j => `${It[j][1]} ${It[j][2]}`).join(' + ')} = ${T} กรัม`, doneMsg: st => `ถูกต้อง! ${st.on.map(j => `${It[j][1]} ${It[j][2]}`).join(' + ')} = ${T} กรัม` }; },

  /* 903 ตั้งตาชั่งตามใบสั่ง */
  c2wSet(_i, _b, _m, r) { const lv = r.lv || 0; let T, lab;
    if (lv === 0) { T = rnd(1, 4) * 1000 + rnd(1, 9) * 100; lab = bwtKg(T); }
    else if (lv === 1) { T = pick([rnd(3, 9) * 100, rnd(1, 3) * 1000 + rnd(1, 9) * 100]); lab = T < 1000 ? `${T} กรัม` : `${Math.floor(T / 1000)} กิโลกรัม ${T % 1000} กรัม`; }
    else { const M = rnd(2, 5), X = rnd(1, 9) * 100; T = M * 1000 - X; lab = `ขาดอีก ${X} ก. จะครบ ${M} กก.`; }
    const BT = [['k', '+1 กก.', '#2F7BC0'], ['h', '+100 ก.', '#1E9C70'], ['m', '−100 ก.', '#E5487A']], K = 1.28, DX = 46, DY = 40 + 30 * K;
    return { ready: false, init(st) { st.g = 0; st.prev = 0; },
      ask: st => st.win ? `ส่งของหนัก ${bwtKg(T)} แล้ว!` : `ใบสั่ง: ${lab} — กดปุ่มให้เข็มชี้ตรง แล้วกด “ส่งของ”`,
      hint: () => lv === 2 ? `ขาดอีก ${T % 1000 ? 1000 - T % 1000 : 0} ก. จะครบ ${Math.ceil(T / 1000)} กก. → ${Math.ceil(T / 1000)} กก. − ${1000 - T % 1000} ก. = ${bwtKg(T)}` : `${bwtKg(T)}: กด +1 กก. ${Math.floor(T / 1000)} ครั้ง แล้วกด +100 ก. ${T % 1000 / 100} ครั้ง`,
      draw(st) { let s = bhSand() + bwtDial(st.g, 'kg', ['carton'], DX, DY, K, 'mint', st.prev) + qzTag(DX + 80 * K, 30, `ตอนนี้ ${bwtKg(st.g) === '0 ก.' ? '0' : bwtKg(st.g)}`, { s: 16, ...QZ_BLU, th: 1, w: 190 });
        s += `<rect x="330" y="58" width="250" height="96" rx="14" fill="#fff" stroke="#E5487A" stroke-width="3"/>` + ad1T(455, 88, 'ใบสั่งของ', { s: 15, c: '#C2185B', th: 1 }) + ad1T(455, 124, lab, { s: lab.length > 16 ? 16 : 22, th: 1 });
        BT.forEach(([k, tx, col], j) => { const x = 372 + j * 84; s += `<g data-t="${k}" class="ad1-tap"><rect x="${x - 38}" y="172" width="76" height="56" rx="14" fill="#fff" stroke="${col}" stroke-width="3"/>${ad1T(x, 207, tx, { s: 16, c: col, th: 1 })}</g>`; });
        s += `<g data-t="go" class="ad1-tap"><rect x="360" y="246" width="190" height="58" rx="16" fill="${st.win ? '#1E9C70' : '#F2AE2E'}"/>${ad1T(455, 282, st.win ? 'ส่งแล้ว ✓' : 'ส่งของ', { s: 20, c: '#fff', th: 1 })}</g>`; return s; },
      after(svg, st) { bwtAnim(svg); st.prev = st.g; },
      tap(t, st) { if (st.win) return; st.prev = st.g;
        if (t === 'k') st.g = Math.min(7900, st.g + 1000); else if (t === 'h') st.g = Math.min(7900, st.g + 100); else if (t === 'm') st.g = Math.max(0, st.g - 100);
        else if (t === 'go') { if (st.g === T) { st.win = true; return; } return { bad: `ตาชั่งชี้ ${bwtKg(st.g) === '0 ก.' ? '0' : bwtKg(st.g)} แต่ใบสั่งต้องการ ${bwtKg(T)}` }; }
        sfx.pop && sfx.pop(3); },
      key: st => st.g === T ? 'go' : st.g > T ? 'm' : T - st.g >= 1000 ? 'k' : 'h', solve(st) { st.g = T; st.win = true; },
      steps: [], dots: () => [], doneMs: 1800, revealMsg: () => `ต้องตั้งเข็มที่ ${bwtKg(T)}`, doneMsg: () => `ถูกต้อง! ${lab} = ${bwtKg(T)}` }; },

  /* 904 ตาชั่งสองแขน ป้ายต่างหน่วย */
  c2wBal(_i, _b, _m, r) { const lv = r.lv || 0, need = lv ? 2 : 1; let L, C, t = 0;
    const fm = (g, u) => u === 'g' ? `${g === 1000 ? '1,000' : g} ก.` : u === 'd' ? `${g / 100} ขีด` : u === 'kd' ? bwtKd(g) : bwtKg(g);
    do { t++; if (lv === 0) { const sc = rnd(0, 2); if (sc === 0) { const d = rnd(2, 9); L = [d * 100, 'd']; C = [[d * 100, 'g'], [d * 10, 'g'], [d * 1000, 'kd'], [d, 'g'], [(d + 1) * 100, 'g']]; }
        else if (sc === 1) { L = [1000, 'kd']; C = [[1000, 'd'], [100, 'd'], [1000, 'g'], [100, 'g'], [900, 'g']]; }
        else { const d = rnd(2, 9); L = [d * 100, 'g']; C = [[d * 100, 'd'], [d * 1000, 'kd'], [(d + 1) * 100, 'd'], [d * 10, 'g'], [Math.max(1, d - 1) * 100, 'd']]; } }
      else { const tot = lv === 1 ? pick([1000, 1000, 1500, 800]) : rnd(11, 19) * 100, a = rnd(2, tot / 100 - 2) * 100, b = tot - a; L = [tot, tot >= 1000 ? (lv === 2 ? 'kd' : pick(['kd', 'kg'])) : pick(['g', 'd'])];
        const cv = v => [v, v >= 1000 ? pick(['kd', 'kg']) : pick(['g', 'd'])]; C = [cv(a), cv(b), cv(a + 100), cv(b - 100 > 0 ? b - 100 : b + 200), [a / 10 >= 10 ? a / 10 : a + 300, 'g'], cv(rnd(2, 9) * 100)]; }
      C = shuffle(C.filter(c => c[0] > 0 && (c[1] !== 'g' || c[0] <= 1000)).slice(0, lv ? 6 : 4)); }
    while (t < 400 && (bwtSubsets(C.map(c => c[0]), need, L[0]).length !== 1 || new Set(C.map(c => fm(...c))).size < C.length || (lv && C.filter(c => c[0] === L[0]).length)));
    const S = bwtSubsets(C.map(c => c[0]), need, L[0])[0], Ls = fm(...L), sum = st => st.sel.reduce((z, j) => z + C[j][0], 0);
    return { ready: false, init(st) { st.sel = []; },
      ask: st => st.win ? 'สมดุลแล้ว!' : `เลือกป้าย ${need} อันวางบนจานขวา ให้ตาชั่งสมดุลกับ ${Ls}`,
      hint: () => '1 กิโลกรัม = 10 ขีด = 1,000 กรัม · 1 ขีด = 100 กรัม — เปลี่ยนเป็นกรัมก่อนแล้วเทียบ',
      draw(st) { const R = sum(st), tl = st.win ? 0 : st.sel.length ? Math.max(-12, Math.min(12, (R - L[0]) / 60)) : -12;
        let s = bhSand() + bwtBeam(tl, bwtTag(0, -20, Ls, { s: 17, f: '#DCEBFF', st: '#2F7BC0', c: '#1F5F94' }), st.sel.map((j, q) => bwtTag(0, -20 - q * 36, fm(...C[j]), { s: 16, f: '#FFF4C7', st: '#E5A92E' })).join(''), { base: 214 });
        C.forEach((c, j) => { const cols = lv ? 3 : 4, x = (lv ? 110 : 84) + (j % cols) * (lv ? 190 : 144), y = 254 + Math.floor(j / cols) * 50 + (lv ? 0 : 24), on = st.sel.includes(j) || st.win && S.includes(j);
          s += `<g data-t="c${j}" class="ad1-tap" opacity="${on ? .35 : 1}"><rect x="${x - 62}" y="${y - 21}" width="124" height="42" rx="12" fill="#fff" stroke="#9C97B6" stroke-width="2.5"/>${ad1T(x, y + 7, fm(...c), { s: 17, th: 1 })}</g>`; });
        if (st.win) s += qzTag(300, 24, `${Ls} = ${S.map(j => fm(...C[j])).join(' + ')}`, { s: 16, ...QZ_GRN, th: 1, w: 320 }); return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.sel.includes(j)) { st.sel = st.sel.filter(x => x !== j); return; }
        st.sel.push(j); sfx.pop && sfx.pop(st.sel.length + 2); if (st.sel.length < need) return;
        const g = sum(st); if (g === L[0]) { st.win = true; return; } const w = st.sel.map(q => fm(...C[q])).join(' + '); st.sel = [];
        return { bad: `${w} = ${bwtKg(g)} ${g > L[0] ? 'หนักกว่า' : 'เบากว่า'} ${Ls} (= ${bwtKg(L[0])}) ตาชั่งไม่สมดุล` }; },
      key: st => { const x = st.sel.find(j => !S.includes(j)); return 'c' + (x != null ? x : S.find(j => !st.sel.includes(j))); },
      solve(st) { st.sel = S.slice(); st.win = true; },
      steps: [], dots: () => [], doneMs: 1900, revealMsg: () => `${Ls} = ${S.map(j => fm(...C[j])).join(' + ')}`, doneMsg: () => `ถูกต้อง! ${Ls} = ${S.map(j => fm(...C[j])).join(' + ')}` }; },

  /* 905 ใครหนักที่สุด (อ่านหน้าปัด) */
  c2wSort(_i, _b, _m, r) { const lv = r.lv || 0; let V, KD, t = 0;
    do { t++; if (lv === 0) { V = shuffle([1, 2, 3, 4]).slice(0, 3).map(m => m * 1000 + rnd(1, 9) * 100); KD = ['kd', 'kd', 'kd']; }
      else if (lv === 1) { const m = rnd(1, 5); V = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).map(d => m * 1000 + d * 100); KD = ['kd', 'kd', 'kd']; }
      else { V = [rnd(10, 18) * 100, rnd(6, 9) * 100 + 50, rnd(10, 18) * 100]; KD = ['kd', 'g', 'kd']; } }
    while (t < 300 && (new Set(V).size < 3 || (lv === 2 && Math.max(...V) - Math.min(...V) > 1000) || (lv === 2 && Math.abs(V[0] - V[2]) < 200)));
    const F = shuffle(BWT_FR.slice()).slice(0, 3), ord = [0, 1, 2].sort((a, b) => V[b] - V[a]), dif = V[ord[0]] - V[ord[2]], unit = lv === 2 ? 'กรัม' : 'ขีด', dv = lv === 2 ? dif : dif / 100, rd = g => KD[V.indexOf(g)] === 'g' || lv === 2 ? bwtKg(g) : bwtKd(g);
    return { ready: false, init(st) { st.rank = []; },
      ask: st => !st.ready ? `อ่านตาชั่ง แล้วแตะของจากหนักที่สุดไปเบาที่สุด (${st.rank.length}/3)` : st.done ? `${F[ord[0]][1]}หนักกว่า${F[ord[2]][1]} ${dv} ${unit}` : `ของที่หนักที่สุดหนักกว่าของที่เบาที่สุดกี่${unit}`,
      hint: st => !st.ready ? (lv === 2 ? 'ตาชั่งตรงกลางเป็นหน้าปัดกรัม (ไม่ถึง 1 กิโลกรัม) ส่วนอีกสองอันเป็นกิโลกรัม' : 'เทียบกิโลกรัมก่อน ถ้าเท่ากันจึงเทียบขีด') : `${rd(V[ord[0]])} − ${rd(V[ord[2]])}`,
      draw(st) { let s = bhSand();
        V.forEach((v, j) => { const x = 100 + j * 200, rk = st.rank.indexOf(j), K = 1.02;
          s += `<g data-t="d${j}" class="ad1-tap"><rect x="${x - 90}" y="40" width="180" height="276" fill="#fff" opacity=".01"/>${bwtDial(v, KD[j], [F[j][0]], x - 80 * K, 46 + 30 * K, K, ['coral', 'sky', 'mint'][j])}</g>` + bhSign(x, 304, 130, F[j][1], { s: 16, th: 1, f: '#FFFDF6', st: rk >= 0 ? '#1E9C70' : '#C98A4B' });
          if (rk >= 0 || st.ready) s += `<g class="tx-pop">${bhTag(x + 62, 64, ord.indexOf(j) + 1, ['#E5487A', '#EC7F1E', '#2F7BC0'][ord.indexOf(j)], 17)}</g>`;
          if (st.ready) s += qzTag(x, 30, rd(v), { s: 14, ...QZ_GRN, th: 1, w: 120 }); });
        return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1), want = ord[st.rank.length]; if (st.rank.includes(j)) return;
        if (j !== want) return { bad: `${F[j][1]}หนัก ${rd(V[j])} เบากว่า${F[want][1]}ที่หนัก ${rd(V[want])}` };
        st.rank.push(j); sfx.pop && sfx.pop(st.rank.length + 2); if (st.rank.length === 3) st.ready = true; },
      key: st => 'd' + ord[st.rank.length], solve(st) { st.rank = ord.slice(); st.ready = true; },
      steps: [{ ans: dv, opts: bhOpts(dv, lv === 2 ? [dv + 50, Math.max(10, dv - 50), dv + 100] : [dv + 1, Math.max(1, dv - 1), dv + 10]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${ord.map(j => F[j][1]).join(' > ')} · ต่างกัน ${dv} ${unit}` }; },

  /* 906 กระดานหกต่างหน่วย */
  c2wSee(_i, _b, _m, r) { const lv = r.lv || 0, W = ['ซ้ายหนักกว่า', 'ขวาหนักกว่า', 'หนักเท่ากัน'];
    const fmts = g => [g <= 1000 ? (g === 1000 ? '1,000 ก.' : `${g} ก.`) : null, g % 100 === 0 && g / 100 <= 99 ? `${g / 100} ขีด` : null, g >= 1000 && g % 100 === 0 ? bwtKd(g) : null, g >= 1000 ? bwtKg(g) : null].filter(Boolean);
    const suf = x => x.includes('กก.') ? 'k' + x.split(' ').pop() : x.split(' ').pop();
    const mk = kind => { for (let t = 0; t < 300; t++) { const a = lv === 0 ? rnd(3, 15) * 100 : lv === 1 ? rnd(4, 25) * 100 : rnd(8, 30) * 50, d = kind === 'eq' ? 0 : pick(lv === 2 ? [50, -50, 100, -100, 500] : [100, -100, 200, -200, 1000]), b = a + d;
        if (b <= 0) continue; const fa = fmts(a), fb = fmts(b); if (!fa.length || !fb.length) continue; const sa = pick(fa), cb = fb.filter(x => suf(x) !== suf(sa)); if (!cb.length) continue; const sb = pick(cb);
        return Math.random() < .5 ? [sa, sb, a, b] : [sb, sa, b, a]; } return ['1 กก.', '10 ขีด', 1000, 1000]; };
    const P = shuffle([mk('eq'), mk('ne'), mk('ne')]), ans = P.map(([, , a, b]) => a > b ? W[0] : a < b ? W[1] : W[2]);
    return { ready: true, init() { },
      ask: st => st.done ? 'ทายถูกครบทั้ง 3 คู่!' : `คู่ที่ ${st.step + 1}: ${P[st.step][0]} กับ ${P[st.step][1]} — กระดานจะเอียงไปทางไหน`,
      hint: st => { const [sa, sb, a, b] = P[Math.min(st.step, 2)]; return `เปลี่ยนเป็นกรัม: ${sa} = ${bwtKg(a)} · ${sb} = ${bwtKg(b)}`; },
      draw(st) { const j = Math.min(st.step, 2), shown = st.done ? 2 : st.step - 1, [sa, sb] = P[st.done ? 2 : j], cur = st.done ? 2 : j, [, , a, b] = P[cur], tl = st.done ? (a > b ? -9 : a < b ? 9 : 0) : 0;
        let s = bhSea(250);
        const cx = 300, cy = 220, w = 230, t = tl * Math.PI / 180, ex = q => [cx + q * w * Math.cos(t), cy + q * w * Math.sin(t)];
        s += `<path d="M${cx - 30} 286 L${cx} ${cy + 4} L${cx + 30} 286Z" fill="#E5487A" stroke="#B0315D" stroke-width="2.5"/><line x1="${ex(-1)[0]}" y1="${ex(-1)[1]}" x2="${ex(1)[0]}" y2="${ex(1)[1]}" stroke="#C98A4B" stroke-width="14" stroke-linecap="round"/>`;
        [[-1, sa, '#2F7BC0', 'kid3'], [1, sb, '#E5487A', 'kid8']].forEach(([q, lab, col, kid]) => { const [x, y] = ex(q * .82); s += p1Art(q < 0 ? 'giftbox' : 'carton', x, y - 6, 86) + bwtTag(x, y - 112, lab, { s: 18, st: col, c: col }); });
        if (!st.done) s += ad1T(cx, 120, '?', { s: 40, c: '#7C5CE0' });
        for (let q = 0; q <= shown && q < 3; q++) { const [xa, xb, aa, bb] = P[q]; s += qzTag(110 + q * 190, 30, `${xa} ${aa > bb ? '>' : aa < bb ? '<' : '='} ${xb}`, { s: 15, ...QZ_GRN, th: 1, w: 180 }); }
        return s; },
      steps: P.map((_, j) => ({ ans: ans[j], opts: W.slice(), wide: true })), dots: () => [],
      doneMsg: () => `ถูกต้อง! ${P.map(([x, y, a, b]) => `${x} ${a > b ? '>' : a < b ? '<' : '='} ${y}`).join(' · ')}` }; },

  /* 907 ขนกล่องขึ้นเรือให้หนักพอดี (กก. ขีด) */
  c2wLoad(_i, _b, _m, r) { const lv = r.lv || 0, need = lv === 2 ? 3 : 2; let V, T, t = 0;
    do { t++; const pk = Array.from({ length: need }, () => rnd(1, 3) * 1000 + rnd(1, 9) * 100), cs = pk.reduce((z, v) => z + v % 1000, 0); T = pk.reduce((z, v) => z + v, 0);
      if (lv === 0 ? cs >= 1000 : cs < 1000) continue; V = shuffle([...pk, ...Array.from({ length: 6 - need }, () => rnd(1, 3) * 1000 + rnd(1, 9) * 100)]); }
    while (t < 3000 && (!V || T > 9900 || T % 1000 === 0 || new Set(V).size < 6 || bwtSubsets(V, need, T).length !== 1));
    const S = bwtSubsets(V, need, T)[0], sum = st => st.sel.reduce((z, j) => z + V[j], 0);
    return { ready: false, init(st) { st.sel = []; },
      ask: st => st.win ? 'บรรทุกพอดีแล้ว เรือออกได้!' : `เลือกกล่อง ${need} ใบ ให้หนักรวม ${bwtKd(T)} พอดี (ตอนนี้ ${st.sel.length ? bwtKd(sum(st)) : '0'})`,
      hint: () => `บวกขีดก่อน ถ้าครบ 10 ขีด ให้ทดเป็น 1 กิโลกรัม แล้วจึงบวกกิโลกรัม`,
      draw(st) { const g = sum(st); let s = bhSea(150) + `<g class="${st.win ? 'qz-drive' : ''}"><path d="M60 136 H340 L310 182 H92Z" fill="#E5487A" stroke="#B0315D" stroke-width="3"/><rect x="180" y="58" width="8" height="80" fill="#8A5A34"/><path d="M188 62 L250 112 H188Z" fill="#fff" stroke="#C9C3E3" stroke-width="2"/>`
          + st.sel.map((j, q) => `<g class="tx-pop">${p1Art('carton', 118 + q * 58, 140, 50)}</g>`).join('') + `</g>`
          + `<rect x="400" y="60" width="180" height="78" rx="14" fill="#fff" stroke="#2F7BC0" stroke-width="3"/>` + ad1T(490, 88, 'เรือรับน้ำหนัก', { s: 14, c: '#1F5F94', th: 1 }) + ad1T(490, 122, bwtKd(T), { s: 21, th: 1, c: '#1F5F94' });
        V.forEach((v, j) => { const x = 100 + (j % 3) * 200, y = 222 + Math.floor(j / 3) * 70, on = st.sel.includes(j) || st.win && S.includes(j);
          s += `<g data-t="b${j}" class="ad1-tap" opacity="${on ? .4 : 1}"><rect x="${x - 84}" y="${y - 28}" width="168" height="58" rx="12" fill="#FFFDF6" stroke="#C98A4B" stroke-width="2.5"/>${p1Art('carton', x - 52, y + 22, 44)}${ad1T(x + 24, y + 8, bwtKd(v), { s: 17, th: 1 })}</g>`; });
        if (st.sel.length && !st.win) s += qzTag(200, 34, `รวม ${bwtKd(g)}`, { s: 16, ...(g > T ? QZ_RED : QZ_BLU), th: 1, w: 170 });
        if (st.win) s += qzTag(200, 34, S.map(j => bwtKd(V[j])).join(' + '), { s: 14, ...QZ_GRN, th: 1, w: 360 }); return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.sel.includes(j)) { st.sel = st.sel.filter(x => x !== j); return; }
        st.sel.push(j); sfx.pop && sfx.pop(st.sel.length + 2); if (st.sel.length < need) return;
        const g = sum(st); if (g === T) { st.win = true; return; } const w = st.sel.map(q => bwtKd(V[q])).join(' + '); st.sel = [];
        return { bad: `${w} = ${bwtKd(g)} ${g > T ? 'หนักเกิน' : 'ยังไม่ถึง'} ${bwtKd(T)} — ขีดครบ 10 ทด 1 กก.` }; },
      key: st => { const x = st.sel.find(j => !S.includes(j)); return 'b' + (x != null ? x : S.find(j => !st.sel.includes(j))); },
      solve(st) { st.sel = S.slice(); st.win = true; },
      steps: [], dots: () => [], doneMs: 1900, revealMsg: () => `${S.map(j => bwtKd(V[j])).join(' + ')} = ${bwtKd(T)}`, doneMsg: () => `ถูกต้อง! ${S.map(j => bwtKd(V[j])).join(' + ')} = ${bwtKd(T)}` }; },

  /* 908 ร้านขนม เติม/ตักแป้ง (กก. กรัม) */
  c2wFlour(_i, _b, _m, r) { const lv = r.lv || 0; let A, Ops, t = 0;
    do { t++; A = rnd(1, 4) * 1000 + rnd(1, 19) * 50;
      Ops = lv === 0 ? [['+', rnd(1, 2) * 1000 + rnd(1, 9) * 50]] : lv === 1 ? [['−', rnd(1, 2) * 1000 + rnd(1, 19) * 50]] : [['+', rnd(1, 9) * 100 + 50], ['−', rnd(1, 2) * 1000 + rnd(1, 19) * 50]]; }
    while (t < 500 && (() => { let v = A; for (const [op, x] of Ops) { const ok = op === '+' ? (lv === 0 ? v % 1000 + x % 1000 < 1000 : true) : v % 1000 < x % 1000; if (!ok) return true; v += op === '+' ? x : -x; if (v < 200 || v > 9900) return true; } return false; })());
    const Vv = [A]; Ops.forEach(([op, x]) => Vv.push(Vv[Vv.length - 1] + (op === '+' ? x : -x))); const n = Ops.length;
    const wr = (a, op, x) => op === '+' ? [a + x - 1000, a + x + 1000] : [(Math.floor(a / 1000) - Math.floor(x / 1000)) * 1000 + Math.abs(a % 1000 - x % 1000), a - x + 1000];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ถุงแป้งหนัก ${bwtKg(Vv[st.k])} — แตะ${Ops[st.k][0] === '+' ? 'ถุงเล็กเพื่อเติมแป้ง' : 'ทัพพีเพื่อตักแป้งออก'} ${bwtKg(Ops[st.k][1])}` : st.done ? `เหลือแป้ง ${bwtKg(Vv[n])}` : `ตอนนี้ถุงแป้งหนักเท่าใด`,
      hint: st => { if (!st.ready) return 'แตะที่ปุ่มในภาพ'; const a = Vv[st.step], [op, x] = Ops[st.step]; return op === '+' ? `บวกกรัมก่อน ${a % 1000} + ${x % 1000}${a % 1000 + x % 1000 >= 1000 ? ' ครบ 1,000 กรัม ทด 1 กก.' : ''} แล้วบวกกิโลกรัม` : `${a % 1000} กรัม ไม่พอลบ ${x % 1000} กรัม — กระจาย 1 กก. = 1,000 กรัม → ${a % 1000 + 1000} − ${x % 1000}`; },
      draw(st) { const cur = Vv[st.k], hh = 60 + Math.min(1, cur / 6000) * 120, known = !st.k || st.step >= st.k || st.done;
        let s = bhSand() + `<path d="M70 ${300 - hh} Q60 ${300 - hh - 20} 90 ${300 - hh - 24} H230 Q260 ${300 - hh - 20} 250 ${300 - hh} L262 298 H58Z" fill="#FFF6E6" stroke="#C9A46A" stroke-width="3"/>` + ad1T(160, 300 - hh / 2, 'แป้ง', { s: 20, c: '#9C6B3E', th: 1 }) + qzTag(160, 316 - hh - 50, known ? bwtKg(cur) : '? กก. ? ก.', { s: 16, ...(known ? QZ_BLU : QZ_RED), th: 1, w: 170 });
        if (!st.ready && st.k < n) { const [op, x] = Ops[st.k];
          s += `<g data-t="go" class="ad1-tap p1-bob"><rect x="330" y="110" width="200" height="110" rx="18" fill="#fff" stroke="${op === '+' ? '#1E9C70' : '#E5487A'}" stroke-width="3"/>` + (op === '+' ? `<path d="M370 196 L378 140 H418 L426 196Z" fill="#FFF6E6" stroke="#C9A46A" stroke-width="2.5"/>` : `<ellipse cx="390" cy="172" rx="26" ry="14" fill="#C9C3E3" stroke="#7C74A6" stroke-width="2.5"/><path d="M414 166 L452 132" stroke="#7C74A6" stroke-width="6" stroke-linecap="round"/>`)
            + ad1T(476, 160, op === '+' ? 'เติม' : 'ตักออก', { s: 17, th: 1, c: op === '+' ? '#1E9C70' : '#C2185B' }) + ad1T(476, 188, bwtKg(x), { s: 15, th: 1 }) + `</g>`; }
        for (let j = 1; j <= Math.min(st.step, n); j++) s += qzTag(440, 250 + (j - 1) * 36, `${bwtKg(Vv[j - 1])} ${Ops[j - 1][0]} ${bwtKg(Ops[j - 1][1])} = ${bwtKg(Vv[j])}`, { s: 13, ...QZ_GRN, th: 1, w: 290 });
        s += p1Move('p1-bob', p1Art('kid' + (A % 12), 552, 96, 56), -.3) + p1Art('cake', 300, 90, 44); return s; },
      tap(t, st) { if (st.ready || t !== 'go' || st.k >= n) return; st.k++; st.ready = true; sfx.pop && sfx.pop(st.k + 3); },
      onStep(st) { if (st.step < n) st.ready = false; },
      key: () => 'go', solve(st) { st.k = n; st.ready = true; },
      steps: Ops.map(([op, x], j) => ({ ans: bwtKg(Vv[j + 1]), opts: bwtOpts(Vv[j + 1], wr(Vv[j], op, x), bwtKg, 50), wide: true })), dots: () => [],
      doneMsg: () => `ถูกต้อง! ${bwtKg(A)}${Ops.map(([op, x]) => ` ${op} ${bwtKg(x)}`).join('')} = ${bwtKg(Vv[n])}` }; },

  /* 909 ตาชั่งสมดุล หาน้ำหนักกล่องปริศนา */
  c2wMiss(_i, _b, _m, r) { const lv = r.lv || 0, f = lv === 1 ? bwtKg : bwtKd; let T, K, t = 0;
    do { t++; if (lv === 0) { T = rnd(3, 7) * 1000 + rnd(5, 9) * 100; K = [rnd(1, 2) * 1000 + rnd(1, 4) * 100]; }
      else if (lv === 1) { T = rnd(3, 6) * 1000 + rnd(1, 4) * 100 + 50; K = [rnd(1, 2) * 1000 + rnd(5, 9) * 100]; }
      else { T = rnd(5, 8) * 1000 + rnd(0, 9) * 100; K = [rnd(1, 2) * 1000 + rnd(1, 9) * 100, rnd(1, 2) * 1000 + rnd(1, 9) * 100]; } }
    while (t < 300 && (T - K.reduce((a, b) => a + b, 0) < 500 || (lv === 1 && T % 1000 >= K[0] % 1000) || (lv === 2 && T % 1000 >= K.reduce((a, b) => a + b, 0) % 1000)));
    const X = T - K.reduce((a, b) => a + b, 0), It = shuffle(BWT_FR.slice()).slice(0, K.length);
    const sR = `${f(T)} − ${K.map(f).join(' − ')}`, sW = `${f(T)} + ${K.map(f).join(' + ')}`, sX = lv === 2 ? `${f(T)} − ${f(K[0])} + ${f(K[1])}` : `${f(K[0])} − ${f(T)}`;
    const story = `${It.map((x, j) => `${x[1]}หนัก ${f(K[j])}`).join(' ')} วางคู่กับกล่องปริศนา`, story2 = `ตาชั่งสมดุลกับตุ้มน้ำหนัก ${f(T)}`;
    return { ready: true, init() { },
      ask: st => st.done ? `กล่องปริศนาหนัก ${f(X)}` : st.step === 0 ? 'ตาชั่งสมดุล — ประโยคไหนใช้หาน้ำหนักกล่องปริศนา' : 'กล่องปริศนาหนักเท่าใด',
      hint: st => st.step === 0 ? `สองข้างหนักเท่ากัน: กล่อง + ${It.map(x => x[1]).join(' + ')} = ${f(T)} → เอาของที่รู้น้ำหนักออกจากทั้งหมด (ลบ)` : `${sR}${lv === 1 ? ' — กรัมไม่พอลบ กระจาย 1 กก. = 1,000 กรัม' : ' — ขีดไม่พอลบ กระจาย 1 กก. = 10 ขีด'}`,
      draw(st) { const kn = st.done;
        let s = bhSand() + `<rect x="16" y="10" width="568" height="70" rx="12" fill="#fff" stroke="#E8DDB5" stroke-width="2"/>` + ad1T(300, 38, story, { s: 16, th: 1 }) + ad1T(300, 66, story2, { s: 16, th: 1, c: '#1F5F94' });
        const L = `<rect x="${K.length > 1 ? -62 : -44}" y="-58" width="54" height="54" rx="6" fill="${kn ? '#D9F2E7' : '#FFE08A'}" stroke="#C99A2E" stroke-width="2.5"/>${ad1T(K.length > 1 ? -35 : -17, -22, kn ? '✓' : '?', { s: 26, c: '#C2185B' })}` + It.map((x, j) => p1Art(x[0], K.length > 1 ? 20 + j * 42 : 28, 2, 50)).join('');
        s += bwtBeam(0, L, bwtTag(0, -22, f(T), { s: 16, f: '#DCEBFF', st: '#2F7BC0', c: '#1F5F94' }), { cy: 136, base: 266 });
        if (kn) s += qzTag(120, 300, `กล่อง = ${f(X)}`, { s: 16, ...QZ_GRN, th: 1, w: 190 });
        if (st.step >= 1 || st.done) s += qzTag(430, 300, sR + (st.done ? ` = ${f(X)}` : ''), { s: 13, ...QZ_GRN, th: 1, w: 320 }); return s; },
      steps: [{ ans: sR, opts: shuffle([sR, sW, sX]), wide: true, cls: 'bl-long' }, { ans: f(X), opts: bwtOpts(X, [X + 1000, lv === 1 ? X - 1000 + 0 : X + 100], f, lv === 1 ? 50 : 100), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${sR} = ${f(X)}` }; },

  /* 910 ปริศนากระเป๋าใครหนักที่สุด */
  c2wWho(_i, _b, _m, r) { const lv = r.lv || 0, N = shuffle(BWT_NM.slice()).slice(0, 3); let A, d1, d2, up1, up2, t = 0;
    do { t++; A = rnd(2, 5) * 1000 + rnd(1, 9) * 100; d1 = rnd(0, 1) * 1000 + rnd(1, 9) * 100; d2 = rnd(0, 1) * 1000 + rnd(1, 9) * 100; up1 = lv === 0 ? false : Math.random() < .5; up2 = !up1; }
    while (t < 300 && (() => { const B = A + (up1 ? d1 : -d1), C = B + (up2 ? d2 : -d2); return B < 500 || C < 500 || B > 9900 || C > 9900 || new Set([A, B, C]).size < 3 || (lv && (up1 ? A % 1000 + d1 % 1000 < 1000 : A % 1000 >= d1 % 1000)); })());
    const B = A + (up1 ? d1 : -d1), Cv = B + (up2 ? d2 : -d2), vals = [A, B, Cv], top = vals.indexOf(Math.max(...vals));
    const c2 = lv < 2 ? `กระเป๋า${N[1]}${up1 ? 'หนักกว่า' : 'เบากว่า'}${N[0]} ${bwtKd(d1)}` : `ซึ่ง${up1 ? 'เบากว่า' : 'หนักกว่า'}กระเป๋า${N[1]} ${bwtKd(d1)}`;
    const clue = lv < 2 ? [`กระเป๋า${N[0]}หนัก ${bwtKd(A)}`, c2, `กระเป๋า${N[2]}${up2 ? 'หนักกว่า' : 'เบากว่า'}${N[1]} ${bwtKd(d2)}`] : [`กระเป๋า${N[0]}หนัก ${bwtKd(A)} ${c2}`, `กระเป๋า${N[2]}${up2 ? 'หนักกว่า' : 'เบากว่า'}${N[1]} ${bwtKd(d2)}`];
    return { ready: true, init() { },
      ask: st => st.done ? `กระเป๋า${N[top]}หนักที่สุด` : st.step === 0 ? `กระเป๋า${N[1]}หนักเท่าใด` : st.step === 1 ? `กระเป๋า${N[2]}หนักเท่าใด` : 'กระเป๋าของใครหนักที่สุด',
      hint: st => st.step === 0 ? (lv === 2 ? `“${N[0]} ${up1 ? 'เบากว่า' : 'หนักกว่า'} ${N[1]}” แปลว่า ${N[1]}${up1 ? 'หนักกว่า' : 'เบากว่า'} → ${up1 ? 'บวก' : 'ลบ'}` : `${up1 ? 'หนักกว่า → บวก' : 'เบากว่า → ลบ'}: ${bwtKd(A)} ${up1 ? '+' : '−'} ${bwtKd(d1)}`) : st.step === 1 ? `${up2 ? 'หนักกว่า → บวก' : 'เบากว่า → ลบ'}: ${bwtKd(B)} ${up2 ? '+' : '−'} ${bwtKd(d2)}` : `เทียบ ${vals.map(bwtKd).join(', ')}`,
      draw(st) { let s = bhSand() + `<rect x="16" y="58" width="568" height="${clue.length * 32 + 14}" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>` + clue.map((c, j) => ad1T(32, 88 + j * 32, `${j + 1}. ${c}`, { s: c.length > 50 ? 15 : 17, th: 1, a: 'start', c: ['#C2185B', '#1F5F94', '#1E9C70'][j] })).join('');
        N.forEach((nm, j) => { const x = 110 + j * 190, kn = j === 0 || st.step > j - 1 || st.done, win = st.done && j === top;
          s += `${win ? `<g class="tx-pop">${p1Art('medal', x + 70, 200, 40)}</g>` : ''}${p1Move('p1-bob', p1Art('kid' + [2, 5, 8][j], x - 14, 334, 84), -j * .4)}<rect x="${x + 22}" y="272" width="42" height="50" rx="10" fill="${['#FFB3C1', '#9AD0F5', '#A8E6C1'][j]}" stroke="#7C74A6" stroke-width="2"/><path d="M${x + 32} 272 q11 -14 22 0" fill="none" stroke="#7C74A6" stroke-width="3"/>` + bhSign(x, 186, 124, nm, { th: 1, s: 17, f: '#FFFDF6', st: ['#E5487A', '#2F7BC0', '#1E9C70'][j], c: ['#C2185B', '#1F5F94', '#1E9C70'][j] }) + qzTag(x, 228, kn ? bwtKd(vals[j]) : '?', { s: 16, th: 1, ...(kn ? QZ_BLU : QZ_RED), w: 130 }); });
        return s; },
      steps: [{ ans: bwtKd(B), opts: bwtOpts(B, [up1 ? A - d1 : A + d1, B + 1000], bwtKd), wide: true }, { ans: bwtKd(Cv), opts: bwtOpts(Cv, [up2 ? B - d2 : B + d2, Cv + 1000], bwtKd), wide: true }, { ans: N[top], opts: N.slice(), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${N.map((nm, j) => `${nm} ${bwtKd(vals[j])}`).join(' · ')}` }; }
});

[[901, 'c2wMatch', 'ตาชั่งปริศนา'], [902, 'c2wPan', 'เติมของให้เข็มตรงเป้า'], [903, 'c2wSet', 'ตั้งตาชั่งตามใบสั่ง'], [904, 'c2wBal', 'ตาชั่งสองแขนต่างหน่วย'], [905, 'c2wSort', 'ใครหนักที่สุด'], [906, 'c2wSee', 'กระดานหกต่างหน่วย'],
  [907, 'c2wLoad', 'ขนกล่องขึ้นเรือให้พอดี'], [908, 'c2wFlour', 'ร้านขนม เติมและตักแป้ง'], [909, 'c2wMiss', 'กล่องปริศนาบนตาชั่ง'], [910, 'c2wWho', 'ปริศนากระเป๋าใครหนักที่สุด']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C4.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
