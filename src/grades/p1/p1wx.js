/* =========================================================
   v360 (ผู้ใช้ขอ “ทำเลย” จากภาพตัวอย่าง): แบบฝึกหัดเสริม ป.1 บทที่ 7 เมืองตาชั่ง (ด่าน 241–247)
   โครง Q.addPlay (p1ax.js) + ภาพ ART + หน้าปัด scaleSVG ของเกมหลัก (เข็มหมุนด้วย needleTo ผ่าน hook g.after) · คานตาชั่งแกว่งด้วย CSS (.c7-tilt --t0 → --t1)
   241 c7Marble ลูกแก้วถ่วงสมดุล + c7Champ ชิงแชมป์หนัก/เบาที่สุด (ชั่งทีละคู่ จดผล แล้วสรุป)
   242 c7Order ร้านผลไม้ชั่งตามสั่ง (ถุงละ 1 กก. กด “ส่งของ” เมื่อเข็มชี้ตรง) · ข้อ 3 คาดคะเนหนัก/เบากว่า 1 กก.
   243 c7Truck ขนกล่องขึ้นรถตามลำดับน้ำหนัก (อ่านหน้าปัดเอง)          244 c7Fish ตกปลาแล้วอ่านน้ำหนักเป็นขีด
   245 c7Even เติมตุ้ม 1 ขีดให้ถุงที่เบากว่าจนหนักเท่ากัน = หนักกว่ากี่ขีด    246 c7Load โจทย์น้ำหนัก (1) เลือกประโยค แล้วเลือกคำตอบที่หน่วยถูก
   247 c7Mystery โจทย์น้ำหนัก (2) ย้อนกลับ (ขายไป…เหลือ… / หนักกว่า…อยู่…) มีแถบส่วนย่อย–ส่วนรวม → กล่องปริศนาเปิด
   ไฟล์นี้อยู่หลัง p1cx.js ก่อน app/lessons.js
   ========================================================= */
/* หน้าปัดเครื่องชั่งของเกมหลัก ฝังในภาพ (x, y มุมซ้ายบน · กว้าง w) — ของวางที่ y + 0.3 w · data-a0/a1 = มุมเข็มก่อน/หลัง (หมุนใน g.after) */
const c7Ang = (v, unit) => { const full = unit === 'kd' ? 40 : 8; return (v % full) / full * 360; };
const c7Dial = (x, y, w, v, unit = 'kg', col = 'sky', from) => scaleSVG(from == null ? v : from, unit, col).replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.25}" data-a0="${c7Ang(from == null ? v : from, unit)}" data-a1="${c7Ang(v, unit)}" `);
const c7Spin = svg => svg.querySelectorAll('svg[data-a0]').forEach(d => { const a0 = +d.dataset.a0, a1 = +d.dataset.a1; if (a0 !== a1) needleTo(d.querySelector('.needle'), a0, a1, 60, 92, 700); });
const c7Top = (x, w) => x + w / 2;
/* ตาชั่งสองแขน: แกนที่ (cx, py) · tilt องศา (บวก = ข้างขวาต่ำ) · คานกับจานหมุนไปด้วยกัน · t0 = มุมเดิม (แกว่งจาก t0 ไป tilt) */
function c7Bal(cx, py, tilt, t0, left, right) {
  const r = 128, pan = x => `<ellipse cx="${x}" cy="${py - 4}" rx="58" ry="8" ${txL('tan')}/>`;
  return `<path d="M${cx} ${py} L${cx + 56} ${py + 96} H${cx - 56} Z" ${txF('yellow')} stroke-linejoin="round"/><circle cx="${cx - 12}" cy="${py + 58}" r="3.4" fill="#2B2550"/><circle cx="${cx + 12}" cy="${py + 58}" r="3.4" fill="#2B2550"/><path d="M${cx - 7} ${py + 68} q7 6 14 0" stroke="#2B2550" stroke-width="2" fill="none" stroke-linecap="round"/>` +
    `<g class="c7-tilt" style="--t0:${t0}deg;--t1:${tilt}deg;transform-origin:${cx}px ${py}px"><rect x="${cx - r - 6}" y="${py - 6}" width="${2 * r + 12}" height="12" rx="6" ${txL('orange')}/>${pan(cx - r)}${pan(cx + r)}${left(cx - r, py - 10)}${right(cx + r, py - 10)}</g><circle cx="${cx}" cy="${py}" r="8" fill="#fff" stroke="${PAL.yellow[3]}" stroke-width="2.4"/>`;
}
const c7TiltOf = d => d === 0 ? 0 : Math.sign(d) * Math.min(14, 2 + Math.abs(d) * 1.4); /* v397 (ผู้ใช้เจอบั๊ก): เดิมเกิน 4 ลูกคานไม่ขยับเลย ดูเหมือนกดแล้วไม่เกิดอะไร → ทุกลูกที่ใส่คานขยับให้เห็น */
const c7Marbles = (x, y, n) => range(0, n - 1).map(i => p1Art('marble', x - 40 + (i % 5) * 20, y - Math.floor(i / 5) * 17, 22)).join('');
const c7Box = (x, y, w, hh, k, lab) => `<rect x="${x - w / 2}" y="${y - hh}" width="${w}" height="${hh}" rx="6" ${txL(k)}/><path d="M${x - w / 2} ${y - hh + 12} h${w}" stroke="${PAL[k][3]}" stroke-width="1.4" opacity=".6"/><rect x="${x - 6}" y="${y - hh}" width="12" height="${hh}" fill="#fff" opacity=".35"/>` + (lab != null ? ad1T(x, y - hh / 2 + 8, lab, { s: 18, c: '#fff' }) : '');
const c7Truck = (x, y, cargo = '') => `<g transform="translate(${x} ${y})"><rect x="0" y="-70" width="150" height="62" rx="8" ${txL('sky')}/><rect x="150" y="-52" width="54" height="44" rx="10" ${txL('coral')}/><rect x="164" y="-46" width="28" height="18" rx="4" fill="#CFE6FF"/>${cargo}` + txWheel(34, -6, 14) + txWheel(120, -6, 14) + txWheel(180, -6, 14) + '</g>';
const c7Bag = (x, y, k = 'orange', lab = '1') => `<path d="M${x - 18} ${y} q-4 -26 6 -32 h24 q10 6 6 32 z" fill="url(#l-${k})" stroke="${PAL[k][3]}" stroke-width="1.6"/><path d="M${x - 10} ${y - 30} l-2 -8 h24 l-2 8" fill="none" stroke="${PAL[k][3]}" stroke-width="1.6"/>` + ad1T(x, y - 10, lab, { s: 13, c: '#fff' });
const c7W1 = (x, y) => `<rect x="${x - 10}" y="${y - 22}" width="20" height="22" rx="4" ${txL('grey')}/>` + ad1T(x, y - 7, '1', { s: 12 });
const C7_FR = [['watermelon', 'แตงโม', 9], ['durian', 'ทุเรียน', 7], ['pumpkin', 'ฟักทอง', 6], ['pineapple', 'สับปะรด', 4], ['coconut', 'มะพร้าว', 3], ['mango', 'มะม่วง', 2], ['apple', 'แอปเปิล', 1.5], ['lemon', 'มะนาว', .6], ['strawberry', 'สตรอว์เบอร์รี', .2]];
const C7_MB = [['orange', 'ส้ม'], ['cabbage', 'กะหล่ำปลี'], ['coconut', 'มะพร้าว'], ['pineapple', 'สับปะรด'], ['mango', 'มะม่วง'], ['pumpkin', 'ฟักทอง']];
const C7_EST = [['pencil', 'ดินสอ', 0], ['egg', 'ไข่ไก่', 0], ['apple', 'แอปเปิล', 0], ['balloon', 'ลูกโป่ง', 0], ['teddy', 'ตุ๊กตา', 0], ['watermelon', 'แตงโม', 1], ['pumpkin', 'ฟักทอง', 1], ['durian', 'ทุเรียน', 1], ['coconut', 'มะพร้าว', 1]];

Object.assign(AD1_GEN, {
  c7Marble: () => [rnd(3, 9), 0, 0], c7Champ: i => [i, 0, i % 4 === 1 ? 0 : 1],
  c7Order: i => i === 2 ? [rnd(0, C7_EST.length - 1), 0, 1] : [rnd(2, 7), 0, 0],
  c7Truck: i => [i, 0, i === 1 ? 1 : 0],
  c7Fish: () => { const w = rnd(2, 19); return [w, 0, 0]; },
  c7Even: () => { const b = rnd(2, 12), d = rnd(2, 6); return [b + d, b, 0]; },
  c7Load: i => [i, 0, i % 3], c7Mystery: i => [i, 0, i % 3]
});

Object.assign(AD1_GAMES, {
  /* 241 ก: ลูกแก้วถ่วงสมดุล */
  c7Marble(w) { const [e, name] = pick(C7_MB);
    return { ready: false, init(st) { st.n = 0; st.t0 = c7TiltOf(-w); },
      ask: st => st.ready ? `${name}หนักเท่ากับลูกแก้วกี่ลูก` : `${name}หนักเท่ากับลูกแก้วกี่ลูก ใส่ลูกแก้วจนเครื่องชั่งอยู่ในแนวระดับ`,
      hint: st => !st.ready ? 'ข้างที่ต่ำลงหนักกว่า ใส่หรือเอาลูกแก้วออกจนคานตรง' : st.wrong >= 2 ? 'วิธีคิดทีละขั้น: เครื่องชั่งตรงแล้ว → นับลูกแก้วบนจานทีละลูก' : 'นับลูกแก้วบนจานขวา',
      draw(st) { const t = c7TiltOf(st.n - w); let s = p1Sky({ ground: 250 }) + c7Bal(300, 132, t, st.t0, (x, y) => p1Art(e, x, y + 6, 70), (x, y) => c7Marbles(x, y + 4, st.n)); st.t0 = t;
        s += txBtn(170, 300, 150, '+ ใส่ลูกแก้ว', 'add', !st.ready) + txBtn(430, 300, 150, '− เอาออก', 'rem', false) + ad1T(300, 36, st.ready ? 'อยู่ในแนวระดับแล้ว หนักเท่ากัน!' : t < 0 ? `ข้าง${name}ต่ำกว่า = ${name}หนักกว่า` : t > 0 ? 'ข้างลูกแก้วต่ำกว่า = ลูกแก้วหนักกว่า' : '', { s: 16, c: st.ready ? '#1E9C70' : '#E04D5E', th: 1 });
        if (st.help && st.ready) for (let i = 0; i < st.n; i++) s += txTag(428 - 40 + (i % 5) * 20, 118 - Math.floor(i / 5) * 17 - 10, i + 1);
        return s; },
      tap(t, st) { if (st.ready) return 'อยู่ในแนวระดับแล้ว ตอบได้เลย'; if (t === 'add') { if (st.n >= 10) return 'ใส่ได้ไม่เกิน 10 ลูก'; st.n++; sfx.pop && sfx.pop(Math.min(st.n, 9)); } else if (t === 'rem') { if (!st.n) return 'ยังไม่มีลูกแก้ว'; st.n--; } if (st.n === w) st.ready = true; },
      solve(st) { st.n = w; }, key: st => st.n < w ? 'add' : 'rem', steps: [{ ans: w, opts: fvOpts(w, 1, 12) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${name}หนักเท่ากับลูกแก้ว ${w} ลูก` }; },

  /* 241 ข: ชิงแชมป์ ชั่งทีละคู่ จดผล แล้วสรุปหนัก/เบาที่สุด */
  c7Champ(_i, _b, _m, r) { const most = !!r.lv, F = shuffle(C7_FR).slice(0, 3), N = F.map(f => f[1]);
    const rel = (a, b) => F[a][2] > F[b][2], ansI = F.reduce((bi, f, i) => (most ? f[2] > F[bi][2] : f[2] < F[bi][2]) ? i : bi, 0);
    const known = st => { const g = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; st.log.forEach(([a, b]) => { if (rel(a, b)) g[a][b] = 1; else g[b][a] = 1; }); for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (g[i][k] && g[k][j]) g[i][j] = 1; return [0, 1, 2].some(x => [0, 1, 2].every(y => y === x || (most ? g[x][y] : g[y][x]))); };
    return { ready: false, init(st) { st.sel = []; st.log = []; st.t0 = 0; },
      ask: st => st.ready ? `ผลไม้ใด${most ? 'หนัก' : 'เบา'}ที่สุด` : `ชิงแชมป์${most ? 'หนัก' : 'เบา'}ที่สุด! แตะผลไม้ 2 อย่างเพื่อชั่งทีละคู่ จนรู้ว่าอันไหน${most ? 'หนัก' : 'เบา'}ที่สุด`,
      hint: st => !st.ready ? 'ชั่งคู่ที่ยังไม่รู้ผล' : st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูกระดานผลการชั่ง อันที่${most ? 'หนักกว่า' : 'เบากว่า'}ทุกอันคือคำตอบ` : `ข้างที่${most ? 'ต่ำลง' : 'ยกขึ้น'}คือ${most ? 'หนัก' : 'เบา'}กว่า`,
      draw(st) { const [a, b] = st.sel, t = st.sel.length === 2 ? c7TiltOf(F[b][2] > F[a][2] ? 3 : -3) : 0;
        let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect y="270" width="600" height="70" fill="#F3E6C8"/><rect x="14" y="14" width="168" height="240" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(98, 40, 'ผลการชั่ง', { s: 15, c: '#7E6ED6', th: 1 });
        st.log.forEach(([p, q], i) => { const [h1, l1] = rel(p, q) ? [p, q] : [q, p]; s += `<rect x="24" y="${56 + i * 60}" width="148" height="50" rx="10" fill="#DDF5EA"/>` + ad1T(98, 78 + i * 60, `${N[h1]}`, { s: 14, th: 1 }) + ad1T(98, 98 + i * 60, `หนักกว่า ${N[l1]}`, { s: 13, c: '#1E9C70', th: 1 }); });
        s += c7Bal(390, 124, t, st.t0, (x, y) => a != null ? p1Art(F[a][0], x, y + 6, 62) : '', (x, y) => b != null ? p1Art(F[b][0], x, y + 6, 62) : ''); st.t0 = t;
        F.forEach(([e, n], i) => { const on = st.sel.includes(i); s += `<g data-t="f${i}" class="ad1-tap"><rect x="${244 + i * 96}" y="258" width="88" height="80" rx="12" fill="${on ? '#FFF1C9' : 'transparent'}"/>${on ? '' : p1Move('p1-bob', p1Art(e, 288 + i * 96, 318, 52), -i)}` + ad1T(288 + i * 96, 334, n, { s: 12, th: 1 }) + '</g>'; });
        return s; },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1); if (st.sel.length === 2) st.sel = []; if (st.sel.includes(i)) return; st.sel.push(i); sfx.pop && sfx.pop(st.sel.length + 2);
        if (st.sel.length === 2) { const [p, q] = st.sel; if (!st.log.some(([x, y]) => (x === p && y === q) || (x === q && y === p))) st.log.push([p, q]); if (known(st)) st.ready = true; } },
      solve(st) { st.log = [[0, 1], [1, 2], [0, 2]]; st.sel = []; }, key: st => { const done = (p, q) => st.log.some(([x, y]) => (x === p && y === q) || (x === q && y === p)), pr = [[0, 1], [0, 2], [1, 2]].find(([p, q]) => !done(p, q)) || [0, 1]; return 'f' + (st.sel.length === 1 ? (st.sel[0] === pr[0] ? pr[1] : st.sel[0] === pr[1] ? pr[0] : pr[0]) : pr[0]); }, /* v397: ทดสอบเลือกคู่ที่ยังไม่ได้ชั่ง */
      steps: [{ ans: N[ansI], opts: N }], dots: () => [], doneMsg: () => `ถูกต้อง! ${N[ansI]}${most ? 'หนัก' : 'เบา'}ที่สุด` }; },

  /* 242 ชั่งเป็นกิโลกรัม: ร้านผลไม้ชั่งตามสั่ง · lv 1 คาดคะเนหนัก/เบากว่า 1 กก. */
  c7Order(v, _b, _m, r) { const lv = r.lv || 0;
    if (lv) { const [e, n, heavy] = C7_EST[v], ans = heavy ? 'หนักกว่า 1 กิโลกรัม' : 'เบากว่า 1 กิโลกรัม';
      return { ready: true, ask: () => `คาดคะเน: ${n}หนักกว่าหรือเบากว่า 1 กิโลกรัม`, hint: () => `นึกถึงลูกตุ้ม 1 กิโลกรัม ${n}ยกง่ายกว่าหรือยากกว่า`,
        draw(st) { return `<rect width="600" height="340" fill="#FFF7EC"/><rect y="250" width="600" height="90" fill="#F3E6C8"/>` + `<rect x="60" y="210" width="70" height="44" rx="10" ${txL('grey')}/>` + ad1T(95, 238, '1 กก.', { s: 16, c: '#fff' }) + ad1T(95, 196, 'ลูกตุ้ม 1 กิโลกรัม', { s: 14, c: '#5E5883', th: 1 }) +
          c7Dial(250, 40, 170, st.done ? (heavy ? 3 : 0.3) : 0, 'kg', 'coral', 0) + p1Art(e, 335, 40 + 52, 84) + (st.done ? ad1T(335, 290, heavy ? 'เข็มชี้เกิน 1 = หนักกว่า 1 กก.' : 'เข็มชี้ไม่ถึง 1 = เบากว่า 1 กก.', { s: 16, c: '#1E9C70', th: 1 }) : ad1T(335, 290, 'ทายก่อน แล้วค่อยดูเข็ม', { s: 16, c: '#7E6ED6', th: 1 })) + p1Move('p1-bob', p1Art('rabbit', 520, 250, 90), -.5); },
        after: c7Spin, steps: [{ ans, opts: ['หนักกว่า 1 กิโลกรัม', 'เบากว่า 1 กิโลกรัม', 'หนัก 0 กิโลกรัม'] }], dots: () => [], doneMsg: () => `ใช่แล้ว! ${n}${heavy ? 'หนักกว่า' : 'เบากว่า'} 1 กิโลกรัม` }; }
    return { ready: false, init(st) { st.n = 0; st.p = 0; },
      ask: () => `ลูกค้าขอส้ม ${v} กิโลกรัม แตะถุงส้ม (ถุงละ 1 กิโลกรัม) ใส่เครื่องชั่ง เข็มชี้ที่ ${v} แล้วกด “ส่งของ”`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูเลขที่ปลายเข็ม ถ้าน้อยกว่า ${v} ใส่เพิ่ม ถ้ามากกว่า ${v} เอาออก` : 'ดูเลขที่ปลายเข็มชี้ก่อนกดส่งของ',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect y="250" width="600" height="90" fill="#F3E6C8"/><rect x="20" y="170" width="250" height="84" rx="10" ${txL('tan')}/>` + ad1T(146, 160, 'ถุงละ 1 กิโลกรัม', { s: 14, c: '#A87140', th: 1 });
        for (let i = 0; i < 7 - st.n; i++) s += `<g data-t="s${i}" class="ad1-tap"><rect x="${32 + i * 34}" y="196" width="32" height="44" fill="transparent"/>${c7Bag(48 + i * 34, 236)}</g>`;
        s += c7Dial(276, 68, 160, st.n, 'kg', 'coral', st.p); for (let i = 0; i < st.n; i++) s += `<g data-t="o${i}" class="ad1-tap">${c7Bag(324 + (i % 4) * 22, 116 - Math.floor(i / 4) * 26)}</g>`; st.p = st.n;
        s += p1Move('p1-bob', p1Art('rabbit', 530, 250, 96), -.5) + ad1Bubble(530, 140, 136, `ขอ ${v} กิโลกรัม`) + txBtn(146, 296, 160, 'ส่งของ ✓', 'go', st.n > 0 && !st.done);
        if (st.help) s += ad1T(356, 300, `ตอนนี้เข็มชี้ ${st.n}`, { s: 16, c: '#E04D5E', th: 1 });
        return s; }, after: c7Spin,
      tap(t, st) { if (t === 'go') { if (st.n === v) { st.win = true; return; } return { bad: `เข็มชี้ที่ ${st.n} ยังไม่ใช่ ${v}` }; } if (t[0] === 's') { if (st.n >= 7) return; st.n++; sfx.pop && sfx.pop(st.n); return; } if (t[0] === 'o') { st.n--; } },
      solve(st) { st.n = v; }, key: st => st.n < v ? 's0' : st.n > v ? 'o0' : 'go', steps: [], dots: () => [], doneMsg: () => `ส่งของแล้ว! ส้ม ${v} กิโลกรัม` }; },

  /* 243 เปรียบเทียบกิโลกรัม: ขนกล่องขึ้นรถตามลำดับน้ำหนัก · v398 (ผู้ใช้ขอ): ชั่งเองทีละกล่องจนครบ 3 กล่อง (แตะกล่อง → ขึ้นเครื่องชั่ง เข็มหมุน · ลงจากเครื่องแล้วติดป้ายน้ำหนัก) แล้วจึงเลือกขนขึ้นรถตามลำดับ */
  c7Truck(_i, _b, _m, r) { const light = !!r.lv, V = shuffle(range(1, 7)).slice(0, 3), order = [0, 1, 2].sort((a, b) => light ? V[a] - V[b] : V[b] - V[a]), K = ['mint', 'yellow', 'lilac'];
    const FX = i => 64 + i * 96, FY = 318, DX = 176, DY = 22, DW = 180, PY = DY + DW * .3, PX = DX + DW / 2;
    return { ready: false, init(st) { st.on = []; st.last = -1; st.w = []; st.cur = -1; st.spin = -1; st.prev = -1; },
      ask: st => st.w.length < 3 ? `ชั่งกล่องทีละใบ: แตะกล่องเพื่อวางบนเครื่องชั่ง แล้วอ่านเข็ม (ชั่งแล้ว ${st.w.length} / 3)` : `ชั่งครบแล้ว! ขนกล่องขึ้นรถ เริ่มจากกล่องที่${light ? 'เบา' : 'หนัก'}ที่สุด แล้ว${light ? 'เบา' : 'หนัก'}รองลงมา`,
      hint: st => st.w.length < 3 ? 'แตะกล่องที่ยังไม่ได้ชั่ง ให้ครบทั้ง 3 กล่อง' : st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูป้ายน้ำหนักบนกล่อง → เลือกเลขที่${light ? 'น้อย' : 'มาก'}ที่สุดที่ยังเหลือ` : `เลขมากกว่า = หนักกว่า · หากล่องที่${light ? 'เบา' : 'หนัก'}ที่สุดที่ยังเหลือ`,
      draw(st) { let s = p1Sky({ ground: 268, gc: '#D7D3E4', gc2: '#CFCAE0' });
        const v = st.cur >= 0 ? V[st.cur] : 0; s += c7Dial(DX, DY, DW, v, 'kg', 'sky', st.spin >= 0 ? 0 : v) + ad1T(PX, DY + DW * 1.25 + 18, 'เครื่องชั่ง', { s: 13, c: '#8E86B5', th: 1 });
        const tag = (x, y, i) => `<rect x="${x - 26}" y="${y}" width="52" height="22" rx="8" fill="#FFFDF8" stroke="#2B2550" stroke-width="1.4"/>` + ad1T(x, y + 16, `${V[i]} กก.`, { s: 13, th: 1 });
        [0, 1, 2].forEach(i => { if (st.on.includes(i)) return; const onSc = st.cur === i, x = onSc ? PX : FX(i), y = onSc ? PY + 2 : FY, can = st.w.length < 3 ? !onSc : true;
          let b = c7Box(x, y, onSc ? 64 : 62, onSc ? 46 : 46, K[i]) + (st.w.includes(i) && !onSc ? tag(x, y - 30, i) : '');
          if (onSc && st.spin === i) b = `<g class="sx-fly" style="--fx:${FX(i) - PX}px;--fy:${FY - PY}px">${b}</g>`; else if (!onSc && st.prev === i) b = `<g class="sx-fly" style="--fx:${PX - FX(i)}px;--fy:${PY - FY}px">${b}</g>`;
          s += can ? `<g data-t="b${i}" class="ad1-tap${st.w.length < 3 && !st.w.includes(i) ? ' sx-pulse' : ''}"><rect x="${x - 44}" y="${y - 70}" width="88" height="76" fill="transparent"/>${b}</g>` : b; });
        let cargo = st.on.map((i, j) => { const b = c7Box(30 + j * 50, -70, 46, 40, K[i], V[i]); return i === st.last ? `<g class="sx-fly" style="--fx:${(st.cur === i ? PX : FX(i)) - (390 + 30 + j * 50)}px;--fy:${(st.cur === i ? PY : FY) - 230}px">${b}</g>` : b; }).join('');
        s += `<g class="c7-go">${c7Truck(390, 300, cargo)}</g>`;
        if (st.w.length >= 3) s += ad1Bubble(490, 40, 200, `${light ? 'เบา' : 'หนัก'}ที่สุดก่อน: ${st.on.map(i => V[i]).join(' → ')}${st.on.length < 3 ? (st.on.length ? ' → ' : '') + '?' : ''}`);
        st.last = -1; st.spin = -1; st.prev = -1; return s; }, after: c7Spin,
      tap(t, st) { const i = +t.slice(1); if (st.on.includes(i)) return;
        if (st.w.length < 3) { if (st.cur === i) return; st.prev = st.cur; st.cur = i; st.spin = i; if (!st.w.includes(i)) st.w.push(i); sfx.pop && sfx.pop(st.w.length + 1); return; }
        if (i !== order[st.on.length]) return { bad: null }; st.on.push(i); st.last = i; if (st.cur === i) st.cur = -1; sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === 3) st.win = true; },
      solve(st) { st.w = [0, 1, 2]; st.on = order.slice(); st.cur = -1; }, key: st => 'b' + (st.w.length < 3 ? [0, 1, 2].find(i => !st.w.includes(i)) : order[st.on.length]), steps: [], dots: () => [], doneMs: 2000,
      revealMsg: () => 'เรียงได้ว่า ' + order.map(i => V[i] + ' กก.').join(' → '), doneMsg: () => `เยี่ยม! ${order.map(i => V[i]).join(' → ')} กิโลกรัม` }; },

  /* 244 ชั่งเป็นขีด: ตกปลาแล้วอ่านน้ำหนักเป็นขีด */
  c7Fish(w) { const k = pick(['orange', 'sky', 'coral', 'mint']), wrong = w + 10 <= 39 ? w + 10 : w - 10, opts = [...new Set([w - 1, w, w + 1, wrong])].filter(v => v > 0).sort((a, b) => a - b);
    return { ready: true, ask: () => 'ปลาตัวนี้หนักกี่ขีด', hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: เข็มเลย ${w >= 10 ? 'เลข 1 (= 10 ขีด)' : 'เลข 0'} มาแล้ว → นับขีดเล็กต่อไปทีละขีด` : '1 กิโลกรัม = 10 ขีด นับขีดเล็กทีละขีด',
      draw(st) { let s = `<rect width="600" height="340" fill="#EAF4FF"/><rect y="200" width="600" height="140" fill="#9ED3F5"/>` + range(0, 6).map(i => p1Move('p1-drift', `<path d="M${i * 100 - 20} 222 q24 -8 48 0" stroke="#fff" stroke-width="3" fill="none"/>`, -i)).join('') + `<rect x="0" y="186" width="150" height="20" fill="#C98E55"/>`;
        s += p1Move('p1-bob', p1Art('cat', 70, 190, 90), -.5) + `<path d="M100 150 L190 210" stroke="#A87140" stroke-width="4"/><line x1="190" y1="210" x2="190" y2="236" stroke="#7C74A6" stroke-width="2"/>`;
        s += `<rect x="180" y="214" width="210" height="14" rx="4" fill="#C98E55"/>` + c7Dial(205, 40, 160, w, 'kd', 'mint', st.pc === 0 ? 0 : w) + `<g class="${st.pc === 0 ? 'tx-drive' : ''}">${p1Art('fish', 285, 92, 80, { tint: ['sky', k] })}</g>`;
        s += `<rect x="408" y="20" width="176" height="120" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(496, 50, 'จำไว้', { s: 15, c: '#7E6ED6', th: 1 }) + ad1T(496, 84, '1 กิโลกรัม = 10 ขีด', { s: 15, th: 1 }) + ad1T(496, 116, st.done ? `ปลาหนัก ${w} ขีด` : 'ปลาหนัก ? ขีด', { s: 16, c: st.done ? '#1E9C70' : '#E04D5E', th: 1 });
        if (st.help) s += ad1T(285, 34, w >= 10 ? `เลย 1 มาแล้ว: 10 ขีด + ${w - 10}` : 'ยังไม่ถึงเลข 1', { s: 14, c: '#E04D5E', th: 1 });
        return s; }, after: c7Spin, steps: [{ ans: w, opts }], dots: () => [], doneMsg: () => `ถูกต้อง! ปลาหนัก ${w} ขีด` }; },

  /* 245 เปรียบเทียบขีด: เติมตุ้ม 1 ขีดให้ถุงที่เบากว่าจนหนักเท่ากัน */
  c7Even(a, b) { const d = a - b;
    return { ready: false, init(st) { st.k = 0; st.p = b; },
      ask: st => !st.ready ? `ถุงแดงหนัก ${a} ขีด ถุงฟ้าหนัก ${b} ขีด แตะตุ้ม 1 ขีดใส่ถุงฟ้าจนหนักเท่ากัน` : st.step === 0 ? 'ถุงแดงหนักกว่าถุงฟ้ากี่ขีด' : 'ประโยคสัญลักษณ์ข้อไหนถูก',
      hint: st => !st.ready ? 'ดูเข็มสองเครื่องให้ชี้ตรงกัน' : st.step === 0 ? (st.wrong >= 2 ? 'วิธีคิดทีละขั้น: นับตุ้มที่เติมลงถุงฟ้า' : 'เติมไปกี่ตุ้ม = หนักกว่ากี่ขีด') : 'หนักกว่ากี่ขีด ใช้การลบ: มาก − น้อย',
      draw(st) { const v = b + st.k; let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect y="270" width="600" height="70" fill="#EFE6D6"/>`;
        s += c7Dial(30, 84, 150, a, 'kd', 'coral', st.pc === 0 ? 0 : a) + `<path d="M84 128 q-6 -40 10 -50 h42 q16 10 10 50 z" ${txL('red')}/>` + ad1T(105, 296, `ถุงแดง ${a} ขีด`, { s: 16, th: 1 });
        s += c7Dial(230, 84, 150, v, 'kd', 'sky', st.pc === 0 ? 0 : st.p) + `<path d="M268 128 q-6 -40 10 -50 h42 q16 10 10 50 z" ${txL('sky')}/>`; st.p = v;
        for (let i = 0; i < st.k; i++) s += `<g data-t="r${i}" class="ad1-tap${i === st.k - 1 && st.mv ? ' tx-pop' : ''}">${c7W1(336 + (i % 3) * 22, 128 - Math.floor(i / 3) * 24)}</g>`;
        s += ad1T(305, 296, `ถุงฟ้า ${b} ขีด${st.k ? ` + ตุ้ม ${st.help || st.done ? st.k : '…'}` : ''}`, { s: 16, th: 1 });
        s += `<rect x="430" y="60" width="150" height="160" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(505, 84, 'ตุ้ม 1 ขีด', { s: 14, c: '#9C97B6', th: 1 });
        for (let i = 0; i < 9 - st.k; i++) s += `<g data-t="w${i}" class="ad1-tap"><rect x="${444 + (i % 3) * 42}" y="${96 + Math.floor(i / 3) * 38}" width="38" height="36" fill="transparent"/>${c7W1(463 + (i % 3) * 42, 126 + Math.floor(i / 3) * 38)}</g>`;
        s += ad1T(505, 248, v === a ? 'หนักเท่ากันแล้ว!' : v < a ? 'ถุงฟ้ายังเบากว่า' : 'ถุงฟ้าหนักเกินแล้ว', { s: 16, c: v === a ? '#1E9C70' : '#E04D5E', th: 1 }); st.mv = false;
        return s; }, after: c7Spin,
      tap(t, st) { if (st.ready) return; if (t[0] === 'w') { if (st.k >= 9) return; st.k++; st.mv = true; sfx.pop && sfx.pop(Math.min(st.k, 9)); } else st.k--; if (b + st.k === a) st.ready = true; },
      solve(st) { st.k = d; }, key: st => b + st.k < a ? 'w0' : 'r0', steps: [{ ans: d, opts: fvOpts(d, 1, 10) }, { ans: `${a} − ${b} = ${d}`, opts: shuffle([`${a} − ${b} = ${d}`, a + b <= 20 ? `${a} + ${b} = ${a + b}` : `${b} − ${d} = ${b - d}`, `${a} − ${b} = ${d + 1}`]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${d} ถุงแดงหนักกว่า ${d} ขีด` }; },

  /* 246 โจทย์น้ำหนัก (1): เลือกประโยค แล้วเลือกคำตอบที่หน่วยถูก */
  c7Load(_i, _b, _m, r) { const lv = r.lv || 0, kg = lv !== 1, u = kg ? 'กิโลกรัม' : 'ขีด', uo = kg ? 'ขีด' : 'กิโลกรัม';
    let a, b, story, Q, op, scene;
    if (lv === 0) { const [[e1, n1], [e2, n2]] = shuffle([['watermelon', 'แตงโม'], ['pineapple', 'สับปะรด'], ['pumpkin', 'ฟักทอง'], ['coconut', 'มะพร้าว'], ['durian', 'ทุเรียน']]).slice(0, 2); a = rnd(5, 12); b = rnd(2, 20 - a); if (b === a) b--; op = '+';
      story = `รถบรรทุกมี${n1}หนัก ${a} กิโลกรัม ขน${n2}ขึ้นไปอีก ${b} กิโลกรัม`; Q = 'รถบรรทุกมีของหนักรวมกี่กิโลกรัม';
      scene = st => `<rect x="80" y="296" width="300" height="14" rx="4" ${txL('grey')}/><rect x="420" y="190" width="130" height="70" rx="12" fill="#2B2550"/>` + ad1T(485, 236, st.done ? `${a + b} กก.` : '? กก.', { s: 26, c: '#7DF0B5' }) + `<line x1="485" y1="260" x2="485" y2="300" stroke="#9790B0" stroke-width="4"/><line x1="380" y1="300" x2="485" y2="300" stroke="#9790B0" stroke-width="4"/>` +
        c7Truck(96, 296, range(0, 2).map(i => p1Art(e1, 24 + i * 34, -68, 34)).join('') + (st.step > 0 || st.done ? `<g class="sx-in" style="--fx:0px;--fy:-40px">${range(0, 1).map(i => p1Art(e2, 112 + i * 26, -68, 36)).join('')}</g>` : ''));
    } else if (lv === 1) { const [e, n] = pick([['mushroom', 'เห็ด'], ['chili', 'พริก'], ['shrimp', 'กุ้ง'], ['grape', 'องุ่น']]), who = pick(['แม่', 'ยาย', 'ป้า']); a = rnd(11, 20); b = rnd(3, a - 3); op = '−';
      story = `${who}ซื้อ${n}มา ${a} ขีด ใช้ทำอาหารไป ${b} ขีด`; Q = `${who}เหลือ${n}กี่ขีด`;
      scene = st => c7Dial(170, 120, 140, st.done ? a - b : a, 'kd', 'mint', st.done && st.pc ? a : a) + range(0, 2).map(i => p1Art(e, 214 + i * 26, 120 + 46, 34)).join('') + p1Move('p1-bob', p1Art('girl', 440, 300, 100), -.4) + p1Art('pot', 520, 300, 70);
    } else { const [x, y] = shuffle([['dog', 'สุนัข'], ['cat', 'แมว'], ['goat', 'แพะ'], ['pig', 'หมู']]).slice(0, 2); a = rnd(8, 20); b = rnd(2, a - 3); op = '−';
      story = `${x[1]}หนัก ${a} กิโลกรัม ${y[1]}หนัก ${b} กิโลกรัม`; Q = `${x[1]}หนักกว่า${y[1]}กี่กิโลกรัม`;
      scene = st => c7Bal(300, 210, 8, st.pc ? 8 : 0, (cx, cy) => p1Art(y[0], cx, cy + 6, 60), (cx, cy) => p1Art(x[0], cx, cy + 6, 74)) + ad1T(172, 300, `${y[1]} ${b} กก.`, { s: 15, th: 1 }) + ad1T(428, 300, `${x[1]} ${a} กก.`, { s: 15, th: 1 }); }
    const ans = op === '+' ? a + b : a - b, right = `${a} ${op} ${b} = ☐`, wrongS = op === '+' ? `${a} − ${b} = ☐` : (a + b <= 20 ? `${a} + ${b} = ☐` : `${b} + ${b} = ☐`);
    return { ready: true, ask: st => st.step === 0 ? `${story} ${Q} — เลือกประโยคสัญลักษณ์` : `${Q} (ตอบพร้อมหน่วย)`,
      hint: st => st.step === 0 ? (op === '+' ? 'ขนขึ้นไปอีก = เพิ่ม ใช้การบวก' : 'ใช้ไป/หนักกว่ากี่ = ใช้การลบ') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${right.replace('☐', '?')} แล้วดูหน่วยในโจทย์ (${u})` : `โจทย์ใช้หน่วย${u}`),
      draw(st) { return p1Sky({ ground: 250, gc: lv === 0 ? '#D7D3E4' : '#F3E6C8', gc2: lv === 0 ? '#CFCAE0' : '#EBDDB9' }) + `<rect x="16" y="10" width="568" height="96" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(36, 44, story, { s: 18, a: 'start', th: 1 }) + ad1T(36, 82, Q, { s: 18, a: 'start', c: '#7E6ED6', th: 1 }) + scene(st) +
        (st.step > 0 || st.done ? fvSent(lv === 1 ? 450 : 230, lv === 1 ? 150 : 146, [a, op, b, '=', st.done ? ans : '?']) : ''); }, after: c7Spin,
      steps: [{ ans: right, opts: shuffle([right, wrongS, `${b} ${op} ${b} = ☐`].filter((x, i, A) => A.indexOf(x) === i)).concat(op === '+' ? [] : []) }, { ans: `${ans} ${u}`, opts: shuffle([`${ans} ${u}`, `${ans} ${uo}`, `${op === '+' ? Math.abs(a - b) : Math.min(20, a + b)} ${u}`]) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${a} ${op} ${b} = ${ans} ตอบ ${ans} ${u}` }; },

  /* 247 โจทย์น้ำหนัก (2): ย้อนกลับ + แถบส่วนย่อย–ส่วนรวม → กล่องปริศนาเปิด */
  c7Mystery(_i, _b, _m, r) { const lv = r.lv || 0; let a, b, story, Q, op, bars;
    if (lv === 0) { const [e, n] = pick([['eggplant', 'มะเขือ'], ['mangosteen', 'มังคุด'], ['rambutan', 'เงาะ'], ['orange', 'ส้ม']]), who = pick(['ป้า', 'ลุง', 'ยาย']); a = rnd(5, 12); b = rnd(2, 20 - a); if (b === a) b--; op = '+';
      story = `${who}ขาย${n}ไป ${a} กิโลกรัม เหลืออยู่ ${b} กิโลกรัม`; Q = `ตอนแรก${who}มี${n}กี่กิโลกรัม`;
      bars = st => { const W = 400, wa = W * a / (a + b); return `<rect x="30" y="140" width="${W}" height="40" rx="10" fill="#FFFDF8" stroke="#7E6ED6" stroke-width="2.4" stroke-dasharray="7 5"/>` + ad1T(30 + W / 2, 167, `ตอนแรก ${st.done ? a + b : '?'} กิโลกรัม`, { s: 17, c: '#7E6ED6', th: 1 }) +
        `<rect x="30" y="190" width="${wa}" height="40" rx="10" fill="#FFE6E8" stroke="#E04D5E" stroke-width="2"/>` + ad1T(30 + wa / 2, 217, `ขายไป ${a}`, { s: 15, c: '#C23C4B', th: 1 }) + `<rect x="${30 + wa}" y="190" width="${W - wa}" height="40" rx="10" fill="#DDF5EA" stroke="#2FBF8C" stroke-width="2"/>` + ad1T(30 + wa + (W - wa) / 2, 217, `เหลือ ${b}`, { s: 15, c: '#1E9C70', th: 1 }) + p1Art(e, 80, 300, 50) + p1Art(e, 120, 300, 44); };
    } else { const [x, y] = shuffle([['goat', 'แพะ'], ['dog', 'สุนัข'], ['pig', 'หมู'], ['cat', 'แมว']]).slice(0, 2), up = lv === 1; a = up ? rnd(3, 10) : rnd(9, 18); b = up ? rnd(2, 20 - a) : rnd(2, a - 3); if (b === a) b--; op = up ? '+' : '−';
      story = `${x[1]}หนัก ${a} กิโลกรัม ${y[1]}${up ? 'หนักกว่า' : 'เบากว่า'}${x[1]}อยู่ ${b} กิโลกรัม`; Q = `${y[1]}หนักกี่กิโลกรัม`;
      bars = st => { const sc = 350 / Math.max(a, up ? a + b : a), /* v399: แท่งสั้นลง รูปสัตว์ไม่ชนกล่องปริศนา */ wa = a * sc, wy = (up ? a + b : a - b) * sc; return `<rect x="30" y="140" width="${wa}" height="38" rx="10" fill="#FFF1C9" stroke="#F2AE2E" stroke-width="2"/>` + (up ? ad1T(30 + wa / 2, 166, `${x[1]} ${a}`, { s: 15, th: 1 }) : '') + p1Art(x[0], 30 + wa + 30, 182, 44) +
        `<rect x="30" y="190" width="${wy}" height="38" rx="10" fill="#FFFDF8" stroke="#7E6ED6" stroke-width="2.4" stroke-dasharray="7 5"/>` + ad1T(30 + Math.min(wy, wa) / 2, 216, `${y[1]} ${st.done ? (up ? a + b : a - b) : '?'}`, { s: 15, c: '#7E6ED6', th: 1 }) + p1Art(y[0], 30 + wy + 30, 232, 44) +
        (up ? `<rect x="${30 + wa}" y="192" width="${wy - wa}" height="34" rx="8" fill="#DDF5EA"/>` + ad1T(30 + wa + (wy - wa) / 2, 215, `+${b}`, { s: 14, c: '#1E9C70' }) : `<rect x="${30 + wy}" y="142" width="${wa - wy}" height="34" rx="8" fill="#FFE6E8"/>` + ad1T(30 + wy + (wa - wy) / 2, 165, `−${b}`, { s: 14, c: '#C23C4B' }) + ad1T(30 + Math.max(wy, 64) / 2, 166, `${x[1]} ${a}`, { s: 15, th: 1 })); }; } /* v399: ชื่อ+น้ำหนักวาดทับแถบสีชมพู อ่านได้เสมอ */
    const ans = op === '+' ? a + b : a - b, right = `${a} ${op} ${b} = ☐`, wrongS = op === '+' ? `${a} − ${b} = ☐` : (a + b <= 20 ? `${a} + ${b} = ☐` : `${b} + ${b} = ☐`);
    return { ready: true, ask: st => st.step === 0 ? `${story} ${Q} — เลือกประโยคสัญลักษณ์` : `${Q} (ตอบพร้อมหน่วย)`,
      hint: st => st.step === 0 ? (lv === 0 ? 'ขายไป + เหลือ = ตอนแรก ใช้การบวก' : lv === 1 ? 'หนักกว่า…อยู่ = มากกว่า ใช้การบวก' : 'เบากว่า…อยู่ = น้อยกว่า ใช้การลบ') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${right.replace('☐', '?')} ตอบเป็นกิโลกรัม` : 'ดูแถบด้านบน แล้วคิดตามประโยคที่เลือก'),
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect y="270" width="600" height="70" fill="#F3E6C8"/><rect x="16" y="10" width="568" height="104" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(36, 46, story, { s: 18, a: 'start', th: 1 }) + ad1T(36, 88, Q, { s: 18, a: 'start', c: '#7E6ED6', th: 1 }) + bars(st);
        s += st.done ? `<g class="sx-open">${c7Box(522, 232, 100, 20, 'lilac')}</g>${c7Box(522, 262, 100, 70, 'lilac')}<g class="tx-pop">` + ad1T(522, 214, `${ans} กก.`, { s: 22, c: '#1E9C70' }) + '</g>' : `<g class="p1-float">${c7Box(522, 262, 100, 90, 'lilac', '?')}</g>`;
        return s + ad1T(522, 300, 'กล่องปริศนา', { s: 14, c: '#7E6ED6', th: 1 }); },
      steps: [{ ans: right, opts: shuffle([right, wrongS, `${b} ${op} ${b} = ☐`].filter((x, i, A) => A.indexOf(x) === i)) }, { ans: `${ans} กิโลกรัม`, opts: shuffle([`${ans} กิโลกรัม`, `${ans} ขีด`, `${op === '+' ? Math.abs(a - b) : Math.min(20, a + b)} กิโลกรัม`]) }], dots: () => [], doneMs: 1900,
      doneMsg: () => `ถูกต้อง! ${a} ${op} ${b} = ${ans} ${Q.replace('กี่กิโลกรัม', '')} ${ans} กิโลกรัม` }; }
});

/* =========================================================
   v457 (ผู้ใช้ขอ): ด่าน 240 ชนิดของเครื่องชั่ง — ทำไมต้องชั่ง · ทำไมมีหลายแบบ · แต่ละแบบใช้ทำอะไร (ภาษา ป.1)
   c7Sc(kind, cx, by, k, o) วาดเครื่องชั่ง 4 แบบ (สีตรง ไม่ใช้ gradient จึงใช้ได้ทั้งกระดานครูและเกม):
   'bal' สองแขน (o.l / o.r ของบนจาน, o.tilt) · 'dial' สปริงมีหน้าปัด (o.v กก. 0–8, o.item) · 'body' ชั่งน้ำหนักตัว (o.v, o.item = คนยืน) · 'digi' ดิจิทัล (o.v ตัวเลขบนจอ, o.item)
   ========================================================= */
const C7_SC = { bal: 'เครื่องชั่งสองแขน', dial: 'เครื่องชั่งสปริง', body: 'เครื่องชั่งน้ำหนักตัว', digi: 'เครื่องชั่งดิจิทัล' };
const C7_SCUSE = { bal: 'บอกว่าอะไรหนักกว่า เบากว่า', dial: 'เข็มชี้ตัวเลข ชั่งผลไม้ ผัก', body: 'ยืนชั่งตัวเรา', digi: 'ตัวเลขขึ้นที่จอ ชั่งของเล็ก ๆ' };
function c7Sc(kind, cx, by, k = 1, o = {}) {
  const ink = '#2B2550', T = (x, y, t, s = 12, c = ink) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${c}" font-family="var(--font-num)">${t}</text>`;
  const art = (e, x, y, sz) => e ? p1Art(e, x, y, sz) : ''; let s = '';
  if (kind === 'bal') { const t = (o.tilt || 0) * Math.PI / 180, dx = 54 * Math.cos(t), dy = 54 * Math.sin(t), y0 = by - 92, L = [cx - dx, y0 - dy], R = [cx + dx, y0 + dy];
    const pan = (p, e, n) => `<path d="M${p[0]} ${p[1]} L${p[0] - 22} ${p[1] + 34} M${p[0]} ${p[1]} L${p[0] + 22} ${p[1] + 34}" stroke="#9C8B6E" stroke-width="1.6"/><path d="M${p[0] - 28} ${p[1] + 34} q28 12 56 0 z" fill="#E9D9B4" stroke="#9C8B6E" stroke-width="1.8"/>` + (e ? Array.from({ length: n || 1 }, (_, i) => art(e, p[0] - (n > 1 ? 10 : 0) + i * 20, p[1] + 34, n > 1 ? 22 : 30)).join('') : '');
    s = `<rect x="${cx - 40}" y="${by - 10}" width="80" height="10" rx="5" fill="#9C8B6E"/><path d="M${cx - 6} ${by - 10} L${cx - 4} ${y0} H${cx + 4} L${cx + 6} ${by - 10} Z" fill="#B8A88A"/><path d="M${L[0]} ${L[1]} L${R[0]} ${R[1]}" stroke="#6E5B3E" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${y0}" r="6" fill="#FFD45C" stroke="#6E5B3E" stroke-width="2"/>` + pan(L, o.l, o.ln) + pan(R, o.r, o.rn); }
  else if (kind === 'dial') { const a = ((o.v || 0) % 8) / 8 * 2 * Math.PI, nx = cx + 20 * Math.sin(a), ny = by - 38 - 20 * Math.cos(a);
    s = `<rect x="${cx - 36}" y="${by - 72}" width="72" height="72" rx="14" fill="#FF8A8A" stroke="#C24E4E" stroke-width="2"/><rect x="${cx - 6}" y="${by - 82}" width="12" height="12" fill="#C24E4E"/><path d="M${cx - 44} ${by - 84} h88 l-6 -6 h-76 z" fill="#E0E3EA" stroke="#8A8FA0" stroke-width="1.6"/>`
      + `<circle cx="${cx}" cy="${by - 38}" r="27" fill="#fff" stroke="#C24E4E" stroke-width="2"/>` + Array.from({ length: 8 }, (_, i) => { const b = i / 8 * 2 * Math.PI; return `<path d="M${cx + 23 * Math.sin(b)} ${by - 38 - 23 * Math.cos(b)} L${cx + 27 * Math.sin(b)} ${by - 38 - 27 * Math.cos(b)}" stroke="${ink}" stroke-width="1.6"/>` + (i % 2 ? '' : T(cx + 16 * Math.sin(b), by - 34 - 16 * Math.cos(b), i, 8)); }).join('')
      + `<path d="M${cx} ${by - 38} L${nx} ${ny}" stroke="#E5487A" stroke-width="2.6" stroke-linecap="round"/><circle cx="${cx}" cy="${by - 38}" r="3" fill="#E5487A"/>` + art(o.item, cx, by - 88, o.sz || 40); }
  else if (kind === 'body') { s = (o.item ? art(o.item, cx, by - 14, o.sz || 92) : '') + `<rect x="${cx - 52}" y="${by - 18}" width="104" height="18" rx="9" fill="#7EC8E3" stroke="#3E8FB0" stroke-width="2"/><rect x="${cx - 16}" y="${by - 15}" width="32" height="12" rx="3" fill="#fff" stroke="#3E8FB0" stroke-width="1.4"/>` + (o.v != null ? T(cx, by - 5.5, o.v, 10) : ''); }
  else if (kind === 'digi') { s = `<rect x="${cx - 48}" y="${by - 30}" width="96" height="30" rx="10" fill="#B9A6F5" stroke="#7E6ED6" stroke-width="2"/><rect x="${cx - 52}" y="${by - 38}" width="104" height="8" rx="4" fill="#E0E3EA" stroke="#8A8FA0" stroke-width="1.4"/><rect x="${cx - 24}" y="${by - 25}" width="48" height="18" rx="4" fill="#DFF7E6" stroke="#1B8862" stroke-width="1.4"/>`
      + T(cx, by - 11.5, o.v != null ? o.v : '0', 12, '#1B8862') + art(o.item, cx, by - 38, o.sz || 36); }
  return k === 1 ? s : `<g transform="translate(${cx} ${by}) scale(${k}) translate(${-cx} ${-by})">${s}</g>`;
}
/* ด่าน 240 ลงมือเอง: แตะของ → ของไปอยู่บนเครื่องชั่งที่เหมาะ (เข็ม/ตัวเลข/คาน แสดงผล) พร้อมเหตุผลสั้น ๆ — ครบ 4 อย่างจึงไปต่อ */
const C7_LAB = [['girl', 'น้องฟ้า', 'body', 'น้องฟ้าตัวใหญ่ ต้องยืนบน<b>เครื่องชั่งน้ำหนักตัว</b>', 20], ['watermelon', 'แตงโม', 'dial', 'แม่ค้าชั่งแตงโมด้วย<b>เครื่องชั่งสปริง</b> เข็มชี้ 4', 4], ['egg', 'ไข่ไก่', 'digi', 'ไข่ไก่เบามาก ใช้<b>เครื่องชั่งดิจิทัล</b> ตัวเลขขึ้นที่จอ', 1], ['orange', 'ส้มกับแอปเปิล', 'bal', 'อยากรู้ว่าอะไรหนักกว่า ใช้<b>เครื่องชั่งสองแขน</b> ข้างที่ต่ำลงหนักกว่า', 0]];
function c7Lab() {
  const box = h('div', { class: 'colstack' }, h6wait()), fig = h('div', { class: 't6-board c7lab' }), out = fNote(), seen = new Set(); let cur = -1;
  const draw = () => { const it = C7_LAB[cur] || [], on = k => it[2] === k; let s = `<svg viewBox="0 0 520 250" class="c7lab-svg" aria-hidden="true"><rect width="520" height="250" rx="16" fill="#FFFDF8"/><rect y="200" width="520" height="50" fill="#F3E6C8"/>`;
    [['bal', 70], ['dial', 195], ['body', 330], ['digi', 455]].forEach(([k, x]) => { s += `<rect x="${x - 62}" y="18" width="124" height="214" rx="14" fill="${on(k) ? '#E8F8EF' : 'none'}" stroke="${on(k) ? '#1B8862' : 'none'}" stroke-width="2.4"/>`;
      s += c7Sc(k, x, 200, 1, k === 'bal' ? (on(k) ? { l: 'orange', r: 'apple', tilt: -8 } : {}) : k === 'dial' ? (on(k) ? { v: 4, item: 'watermelon', sz: 46 } : { v: 0 }) : k === 'body' ? (on(k) ? { v: 20, item: 'girl' } : { v: 0 }) : (on(k) ? { v: 1, item: 'egg', sz: 26 } : { v: 0 }));
      s += `<text x="${x}" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="#2B2550">${C7_SC[k].replace('เครื่องชั่ง', '')}</text>`; });
    fig.innerHTML = s + '</svg>'; };
  const btns = C7_LAB.map((it, i) => h('button', { class: 'btn ia c7lab-b', onclick: e => { e.stopPropagation(); cur = i; seen.add(i); btns.forEach((b, j) => b.classList.toggle('on', j === i)); draw(); sfx.pop(i + 2);
    out.innerHTML = it[3]; say(out.textContent, true); if (seen.size === C7_LAB.length) teachDone(box); } }, h('span', { html: `<svg viewBox="0 0 64 64" width="34" height="34">${ART[it[0]] || ''}</svg>` }), it[1]));
  draw(); out.innerHTML = 'แตะของข้างล่าง ดูว่าใช้เครื่องชั่งแบบไหน'; box.append(fig, h('div', { class: 'rowstack c7lab-row' }, ...btns), out); return box;
}

/* ด่าน 240 แบบฝึกหัดเสริม: ร้านช่วยเลือกเครื่องชั่ง (lv 0 ของ → เครื่องชั่ง · lv 1 เครื่องชั่ง → ของ · lv 2 ทำไมต้องชั่ง) */
const C7_PICK = [['girl', 'น้องฟ้า', 'body'], ['watermelon', 'แตงโม', 'dial'], ['durian', 'ทุเรียน', 'dial'], ['pumpkin', 'ฟักทอง', 'dial'], ['pineapple', 'สับปะรด', 'dial'], ['egg', 'ไข่ไก่ 1 ฟอง', 'digi'], ['cookie', 'คุกกี้ 1 ชิ้น', 'digi'], ['strawberry', 'สตรอว์เบอร์รี', 'digi']];
const C7_WHY = [['แม่ซื้อส้ม 2 กิโลกรัม แม่ค้าชั่งส้มทำไม', 'ให้ได้ส้มพอดีกับที่ขอ'], ['คุณหมอชั่งน้ำหนักตัวเด็กทำไม', 'ดูว่าเด็กโตขึ้นไหม'], ['ทำขนม ต้องชั่งแป้งทำไม', 'ให้ใส่แป้งพอดี ขนมจะอร่อย']];
Object.assign(AD1_GEN, { c7Pick: i => i === 3 ? [rnd(0, C7_WHY.length - 1), 0, 2] : [i === 1 ? rnd(0, 3) : rnd(0, C7_PICK.length - 1), 0, i === 1 ? 1 : 0] });
Object.assign(AD1_GAMES, {
  c7Pick(v, _b, _m, r) { const lv = r.lv || 0, KS = ['bal', 'dial', 'body', 'digi'];
    if (lv === 2) { const [q, ans] = C7_WHY[v], wrong = ['ให้ของสีสวยขึ้น', 'ให้ของยาวขึ้น', 'ให้ของเย็นขึ้น'];
      return { ready: true, ask: () => q, hint: () => 'เราชั่งเพื่อรู้ว่าของหนักเท่าไร', draw(st) { return `<rect width="600" height="340" fill="#FFF7EC"/><rect y="262" width="600" height="78" fill="#F3E6C8"/>` + (v === 1 ? c7Sc('body', 300, 262, 1.6, { v: st.done ? 20 : 0, item: 'girl' }) : c7Sc(v === 0 ? 'dial' : 'digi', 300, 262, 1.9, { v: st.done ? 2 : 0, item: v === 0 ? 'orange' : 'cupcake', sz: 40 })) + p1Move('p1-bob', p1Art('rabbit', 500, 262, 84), 0); },
        steps: [{ ans, opts: [ans, ...shuffle(wrong).slice(0, 2)] }], dots: () => [], doneMsg: () => `ใช่แล้ว! ${ans}` }; }
    if (lv === 1) { const k = KS[v], items = shuffle(C7_PICK.filter(p => p[2] === k)).slice(0, 1).concat(shuffle(C7_PICK.filter(p => p[2] !== k && !(k === 'bal'))).slice(0, 2)), ok = items.length ? items[0][1] : ''; /* v461: เครื่องชั่งสองแขนไม่มีรายการของ (ถามหน้าที่แทน) */
      return { ready: true, ask: () => k === 'bal' ? 'เครื่องชั่งสองแขนนี้ใช้ทำอะไร' : `ของใดควรชั่งด้วย${C7_SC[k]}`, hint: () => C7_SCUSE[k],
        draw() { return `<rect width="600" height="340" fill="#F2F8FF"/><rect y="262" width="600" height="78" fill="#E3EDF8"/>` + c7Sc(k, 300, 262, 1.9, k === 'bal' ? { l: 'orange', r: 'apple', tilt: -8 } : { v: 0 }) + ad1T(300, 30, C7_SC[k], { s: 20, th: 1 }); },
        steps: [k === 'bal' ? { ans: 'บอกว่าอะไรหนักกว่า', opts: ['บอกว่าอะไรหนักกว่า', 'บอกว่าอะไรยาวกว่า', 'บอกเวลา'] } : { ans: ok, opts: shuffle(items.map(p => p[1])) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${C7_SC[k]} ${C7_SCUSE[k]}` }; }
    const [e, n, k] = C7_PICK[v];
    return { ready: true, ask: () => `ชั่ง${n} ใช้เครื่องชั่งแบบไหนดี`, hint: () => k === 'body' ? 'คนต้องยืนขึ้นไปได้' : k === 'digi' ? 'ของเล็กเบามาก ดูตัวเลขที่จอ' : 'ของใหญ่ที่ตลาด วางบนจานแล้วอ่านเข็ม',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect y="262" width="600" height="78" fill="#F3E6C8"/>` + `<rect x="24" y="40" width="160" height="200" rx="18" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + p1Art(e, 104, k === 'body' ? 220 : 190, k === 'body' ? 140 : 96) + ad1T(104, 262, n, { s: 15, th: 1 });
        ['dial', 'body', 'digi'].forEach((q, i) => { const x = 270 + i * 120, on = st.done && q === k; s += c7Sc(q, x, 250, 1, on ? (q === 'body' ? { v: 20, item: e } : { v: q === 'dial' ? 4 : 1, item: e, sz: 34 }) : { v: 0 }) + ad1T(x, 282, C7_SC[q].replace('เครื่องชั่ง', ''), { s: 14, th: 1 }); });
        return s; },
      steps: [{ ans: C7_SC[k], opts: shuffle(['dial', 'body', 'digi'].map(q => C7_SC[q])) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${n} ชั่งด้วย${C7_SC[k]}` }; }
});
