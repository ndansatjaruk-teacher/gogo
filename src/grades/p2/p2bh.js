/* =========================================================
   v375 (ผู้ใช้ขอ “จัดทำเกมเสริมของชายหาดจำนวนนับ ออกแบบเกมสนุก เล่นเสริมความเข้าใจ … ป2 ของแต่ละด่าน ส่งรูปมาด้วย”)
   แบบฝึกหัดเสริม ป.2 บทที่ 1 จำนวนนับไม่เกิน 1,000 และ 0 (ด่าน 41–52) · ธีมชายหาด · โครง Q.addPlay (p1ax.js) · คำนำหน้า bh
   41 c2Count  นับก้ามปูทีละ 2 / แขนดาวทะเลทีละ 5 / ถังหอยถังละ 5: แตะทีละชิ้น ป้ายเลขนับต่อ → ทั้งหมดกี่
   42 c2Pack   ร้านเปลือกหอย: กล่องละ 100 ถุงละ 10 ชิ้นเดี่ยว แตะหยิบให้ครบตามที่ลูกค้าสั่ง (ตัวหนังสือ) → เขียนเป็นเลขไทย
   43 c2Sail   ใบเรือตัวเลข: อ่านตัวหนังสือ / เลขไทย แล้วแตะเรือที่ตรงกัน (ระวังศูนย์ 405 ≠ 450)
   44 c2Castle ปราสาททรายหลัก: เลขโดดอยู่หลักใด (แตะหอคอย) → ค่าเท่าใด → รูปกระจาย
   45 c2Scale  ตาชั่งตะกร้าปลา: ตะกร้าไหนมากกว่า (จำนวนหลักต่างกัน) → ตาชั่งเอียง → เครื่องหมาย > < =
   46 c2Race   แข่งเรือใบ: เทียบทีละหลักจากหลักร้อย แตะหลักที่ตัดสิน → เครื่องหมาย → เรือที่มากกว่าแล่นออก
   47 c2Asc    ร้อยสร้อยเปลือกหอยจากน้อยไปมาก · 48 c2Desc นำเรือเข้าท่าจากมากไปน้อย (แตะตามลำดับ)
   49 c2Odd    ปูเลขคู่ / เลขคี่ ลงตะกร้า (ดูเลขหลักหน่วย)
   50 c2Foot   รอยเท้าบนผืนทราย ทีละ 2 · 51 c2Fish ขบวนปลา ทีละ 5 · 52 c2Light ประภาคาร ทีละ 100 (บอกเพิ่ม/ลด → เติมช่องที่หายไป)
   ตัวเลขไม่เกิน 1,000 · ใช้ภาพ ART (p1Art) และตัวช่วย qz* ของ p1qz.js · ไฟล์นี้อยู่หลัง p2nd.js ใน order.txt
   ========================================================= */
const bhTh = n => String(n).replace(/\d/g, d => TH_DIG[d]);
const bhF = n => n >= 1000 ? n.toLocaleString('en-US') : String(n);
const bhSea = (sand = 210) => `<rect width="600" height="340" fill="#E3F4FF"/><rect y="70" width="600" height="${Math.max(0, sand - 70)}" fill="#8FD3F4"/><path d="M0 ${sand} Q75 ${sand - 14} 150 ${sand} T300 ${sand} T450 ${sand} T600 ${sand} V340 H0Z" fill="#F6E3B4"/><path d="M0 ${sand - 3} Q75 ${sand - 17} 150 ${sand - 3} T300 ${sand - 3} T450 ${sand - 3} T600 ${sand - 3}" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>`;
const bhSand = () => `<rect width="600" height="340" fill="#F6E3B4"/><path d="M0 0 H600 V46 Q450 64 300 46 T0 46Z" fill="#8FD3F4"/><path d="M0 44 Q150 26 300 44 T600 44" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>`;
const bhTag = (x, y, t, col = '#2F7BC0', r = 15) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="#fff" stroke-width="2.5"/>` + ad1T(x, y + r * .38, t, { s: r * .95, c: '#fff' });
const bhSign = (x, y, w, t, o = {}) => `<rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="12" fill="${o.f || '#FFFDF6'}" stroke="${o.st || '#C98A4B'}" stroke-width="3"/>` + ad1T(x, y + 9, t, { s: o.s || 24, c: o.c || '#6B3E12', th: o.th });
const bhOpts = (ans, cand) => bqOpts(ans, cand.filter(v => v !== ans), 0, 1000);
const bhNum3 = (lo = 100, hi = 999) => rnd(lo, hi);

Object.assign(AD1_GEN, Object.fromEntries(['c2Count', 'c2Pack', 'c2Sail', 'c2Castle', 'c2Scale', 'c2Race', 'c2Asc', 'c2Desc', 'c2Odd', 'c2Foot', 'c2Fish', 'c2Light'].map(k => [k, i => [i, 0, i % 3]])));

/* เรียงลำดับ (47 จากน้อยไปมาก · 48 จากมากไปน้อย) */
function bhOrder(r, desc) { const lv = r.lv || 0, n = lv === 2 ? 5 : 4; let A, t = 0;
  do { t++; if (lv === 0) A = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n).map(hh => hh * 100 + rnd(0, 99));
    else if (lv === 1) { const hh = rnd(1, 9) * 100; A = Array.from({ length: n }, () => hh + rnd(0, 99)); }
    else { const a = rnd(1, 9), b = rnd(0, 9), c = rnd(1, 9); A = shuffle([a * 100 + b * 10 + c, a * 100 + c * 10 + b, c * 100 + b * 10 + a, a * 10 + c, rnd(100, 999)]).slice(0, n); }
  } while (t < 200 && (new Set(A).size < n || A.some(v => v < 10 || v > 1000)));
  const goal = A.slice().sort((x, y) => desc ? y - x : x - y), X = j => 70 + j * (460 / (n - 1)), slot = j => 300 - (n - 1) * 56 + j * 112;
  return { ready: false, init(st) { st.done0 = []; },
    ask: st => st.win ? (desc ? 'เรือเข้าท่าครบแล้ว!' : 'ร้อยสร้อยเสร็จแล้ว!') : desc ? `แตะเรือจากจำนวนมากไปน้อย ให้เข้าท่าทีละลำ (${st.done0.length}/${n})` : `แตะเปลือกหอยจากจำนวนน้อยไปมาก ร้อยเข้าสร้อยทีละชิ้น (${st.done0.length}/${n})`,
    hint: () => desc ? 'หาจำนวนที่มากที่สุดก่อน: ดูหลักร้อย ถ้าเท่ากันดูหลักสิบ แล้วหลักหน่วย' : 'หาจำนวนที่น้อยที่สุดก่อน: ดูจำนวนหลัก แล้วดูหลักร้อย หลักสิบ หลักหน่วย',
    draw(st) { let s = desc ? bhSea(250) : bhSand();
      if (desc) { s += `<rect x="30" y="18" width="540" height="64" rx="10" fill="#C98A4B"/>` + [0, 1, 2, 3, 4].slice(0, n).map(j => `<rect x="${slot(j) - 50}" y="24" width="100" height="52" rx="8" fill="#E8C48F" stroke="#A8783D" stroke-width="2"/>` + ad1T(slot(j), 92, `ท่า ${j + 1}`, { s: 12, c: '#6B3E12', th: 1 })).join(''); }
      else s += `<path d="M${slot(0) - 70} 92 Q300 150 ${slot(n - 1) + 70} 92" fill="none" stroke="#9C6B3E" stroke-width="3"/>` + ad1T(300, 136, 'สร้อยเปลือกหอย', { s: 13, c: '#9C6B3E', th: 1 });
      st.done0.forEach((v, j) => { const x = slot(j); s += desc ? `<g class="tx-pop">${p1Art('boat', x, 74, 56)}</g>` + ad1T(x, 40, bhF(v), { s: 18, c: '#1F5F94' }) : `<g class="tx-pop">${p1Art('shell', x, 116 + Math.sin(j / (n - 1) * Math.PI) * 18, 46)}</g>` + bhTag(x, 64 + Math.sin(j / (n - 1) * Math.PI) * 18, bhF(v), '#E5487A', 20); });
      A.forEach((v, j) => { if (st.done0.includes(v)) return; const x = X(j), y = desc ? 300 : 270;
        s += `<g data-t="o${j}" class="ad1-tap"><rect x="${x - 52}" y="${y - 96}" width="104" height="116" fill="#fff" opacity="0"/>${p1Move(desc ? 'p1-sway' : 'p1-bob', p1Art(desc ? 'boat' : 'shell', x, y, desc ? 80 : 66), -j * .35)}${bhSign(x, y - (desc ? 100 : 88), 86, bhF(v), { s: 22, f: desc ? '#fff' : '#FFF0F4', st: desc ? '#2F7BC0' : '#E5487A', c: desc ? '#1F5F94' : '#C2185B' })}</g>`; });
      return s; },
    tap(t, st) { if (st.win) return; const v = A[+t.slice(1)]; if (st.done0.includes(v)) return;
      if (v !== goal[st.done0.length]) return { bad: desc ? `${bhF(v)} ยังไม่ใช่จำนวนที่มากที่สุดที่เหลือ` : `${bhF(v)} ยังไม่ใช่จำนวนที่น้อยที่สุดที่เหลือ` };
      st.done0.push(v); sfx.pop && sfx.pop(st.done0.length); if (st.done0.length === n) st.win = true; },
    key: st => 'o' + A.indexOf(goal[st.done0.length]), solve(st) { st.done0 = goal.slice(); },
    steps: [], dots: () => [], doneMs: 1900, revealMsg: () => goal.map(bhF).join(desc ? ' > ' : ' < '), doneMsg: () => `ถูกต้อง! ${goal.map(bhF).join(desc ? ' > ' : ' < ')}` }; }

/* แบบรูปเพิ่ม/ลด (50 ทีละ 2 · 51 ทีละ 5 · 52 ทีละ 100) */
function bhPattern(r, k, theme) { const lv = r.lv || 0, n = 7, up = lv === 1 ? false : lv === 0 ? true : !!rnd(0, 1), d = up ? k : -k;
  let s0, t = 0;
  do { t++; if (k === 2) s0 = lv === 0 ? 2 * rnd(5, 30) : rnd(100, 980); else if (k === 5) s0 = lv === 0 ? 5 * rnd(1, 20) : lv === 1 ? 5 * rnd(40, 199) : rnd(100, 990);
    else s0 = lv === 0 ? 100 * rnd(0, 3) : lv === 1 ? 100 * rnd(6, 9) + rnd(1, 99) : 100 * rnd(0, 9) + rnd(1, 99); }
  while (t < 300 && (Math.min(s0, s0 + d * (n - 1)) < 0 || Math.max(s0, s0 + d * (n - 1)) > 1000));
  const V = Array.from({ length: n }, (_, j) => s0 + d * j); let H; do H = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 2).sort((a, b) => a - b); while (H[1] - H[0] < 2 && lv === 0);
  const desc = up ? `เพิ่มขึ้นทีละ ${k}` : `ลดลงทีละ ${k}`, other = up ? `ลดลงทีละ ${k}` : `เพิ่มขึ้นทีละ ${k}`, third = `${up ? 'เพิ่มขึ้น' : 'ลดลง'}ทีละ ${k === 100 ? 10 : k === 5 ? 10 : 1}`;
  const P = theme === 'foot' ? j => [56 + j * 81, 262 - (j % 2) * 62] : theme === 'fish' ? j => [52 + j * 83, 150 + Math.sin(j * 1.1) * 40] : j => [300, 322 - j * 43];
  const j0 = [...Array(n - 1).keys()].find(j => !H.includes(j) && !H.includes(j + 1));
  const known = (j, st) => !H.includes(j) || H.indexOf(j) < st.step - 1 || st.done;
  const optsFor = v => bhOpts(v, [v + (k === 100 ? 10 : 1), v - d, v + (k === 100 ? -10 : 10), v + d].filter(x => x >= 0 && x <= 1000));
  return { ready: true, init() { },
    ask: st => st.done ? `แบบรูป${desc}` : st.step === 0 ? 'แบบรูปนี้เพิ่มขึ้นหรือลดลงทีละเท่าใด' : `จำนวนในช่องที่กะพริบคือเท่าใด`,
    hint: st => st.step === 0 ? `ดูจำนวนสองช่องที่อยู่ติดกัน ${bhF(V[j0])} กับ ${bhF(V[j0 + 1])} ต่างกันเท่าไร` : `${desc}: จำนวนก่อนหน้า ${d > 0 ? '+' : '−'} ${k}`,
    draw(st) { let s = theme === 'light' ? `<rect width="600" height="340" fill="#EAF4FF"/><rect y="290" width="600" height="50" fill="#8FD3F4"/>` : theme === 'fish' ? `<rect width="600" height="340" fill="#7CC8EE"/><path d="M0 300 Q150 286 300 300 T600 300 V340 H0Z" fill="#F6E3B4"/>` + [80, 240, 420, 540].map((x, j) => `<circle cx="${x}" cy="${40 + j * 13}" r="${5 + j % 3 * 2}" fill="#fff" opacity=".5"/>`).join('') : bhSand();
      if (theme === 'light') { s += `<path d="M236 336 L252 30 H348 L364 336Z" fill="#fff" stroke="#C83246" stroke-width="3"/>` + [1, 3, 5].map(j => `<path d="M${242 + j} ${322 - j * 43 - 14} H${358 - j}" stroke="#E5487A" stroke-width="40" opacity=".16"/>`).join('') + `<path d="M262 30 h76 l-10 -22 h-56z" fill="#FFD54F" stroke="#C99A2E" stroke-width="2"/>` + p1Move('p1-bob', p1Art('duck', 480, 330, 60), -.5) + ad1T(470, 190, 'อ่านจากล่าง', { s: 17, c: '#2F7BC0', th: 1 }) + ad1T(470, 214, 'ขึ้นไปบน ↑', { s: 17, c: '#2F7BC0', th: 1 }); }
      if (theme === 'foot') s += p1Move('p1-bob', p1Art('crab', 40, 140, 56), -.2);
      V.forEach((v, j) => { const [x, y] = P(j), kn = known(j, st), cur = !st.done && st.step >= 1 && H[st.step - 1] === j;
        const body = theme === 'foot' ? `<ellipse cx="${x}" cy="${y}" rx="30" ry="40" fill="${kn ? '#E7C98F' : '#fff'}" stroke="${cur ? '#E5487A' : '#C9A46A'}" stroke-width="${cur ? 4 : 2.5}"${kn ? '' : ' stroke-dasharray="6 4"'}/>` + [-16, -6, 6, 16].map(dx => `<circle cx="${x + dx}" cy="${y - 48}" r="5" fill="#E7C98F"/>`).join('')
          : theme === 'fish' ? p1Art('fish', x, y + 30, 74, { flip: !up }) : `<rect x="${x - 44}" y="${y - 32}" width="88" height="36" rx="8" fill="${kn ? '#FFF7D1' : '#fff'}" stroke="${cur ? '#E5487A' : '#C98A4B'}" stroke-width="${cur ? 4 : 2.5}"${kn ? '' : ' stroke-dasharray="6 4"'}/>`;
        s += body + (theme === 'fish' ? `<circle cx="${x}" cy="${y - 34}" r="26" fill="${kn ? '#fff' : '#FFF0F4'}" stroke="${cur ? '#E5487A' : '#2F7BC0'}" stroke-width="${cur ? 4 : 2.5}"${kn ? '' : ' stroke-dasharray="6 4"'}/>` : '')
          + ad1T(x, theme === 'fish' ? y - 27 : theme === 'light' ? y - 6 : y + 8, kn ? bhF(v) : '?', { s: v >= 100 ? 18 : 22, c: kn ? '#2B2550' : '#E5487A' });
        if (cur) s += theme === 'light' ? bqGlow(x - 50, y - 38, 100, 48) : `<circle cx="${x}" cy="${theme === 'fish' ? y - 34 : y}" r="${theme === 'fish' ? 32 : 44}" fill="none" stroke="#F2AE2E" stroke-width="4" stroke-dasharray="9 6" class="gx-pulse"/>`; });
      if (st.step >= 1) s += qzTag(theme === 'light' ? 130 : 300, theme === 'light' ? 60 : theme === 'fish' ? 30 : 300, desc, { s: 18, th: 1, ...QZ_GRN, w: 170 });
      return s; },
    steps: [{ ans: desc, opts: shuffle([desc, other, third]), wide: true }, ...H.map(j => ({ ans: V[j], opts: optsFor(V[j]) }))], dots: () => [],
    doneMsg: () => `ถูกต้อง! ${V.map(bhF).join(', ')}` }; }

Object.assign(AD1_GAMES, {
  /* 41 นับทีละ 2 ทีละ 5 */
  c2Count(_i, _b, _m, r) { const lv = r.lv || 0, K = lv === 0 ? 2 : 5, n = lv === 0 ? rnd(6, 10) : lv === 1 ? rnd(5, 9) : rnd(7, 10), tot = K * n;
    const T = [{ k: 'crab', w: 'ก้ามปู', u: 'ก้าม', each: 'ปูตัวละ 2 ก้าม' }, { k: 'starfishA', w: 'แขนดาวทะเล', u: 'แขน', each: 'ดาวทะเลตัวละ 5 แขน' }, { k: 'shell', w: 'เปลือกหอยในถัง', u: 'ชิ้น', each: 'ถังละ 5 ชิ้น' }][lv];
    const XY = j => [70 + (j % 5) * 115, n > 5 ? (j < 5 ? 150 : 290) : 230];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `${T.each} — แตะทีละ${lv === 2 ? 'ถัง' : 'ตัว'} นับเพิ่มทีละ ${K} (${st.on.length}/${n})` : st.done ? `มี${T.w} ${tot} ${T.u}` : `มี${T.w}ทั้งหมดกี่${T.u}`,
      hint: st => !st.ready ? `แตะทีละ${lv === 2 ? 'ถัง' : 'ตัว'}` : st.wrong >= 2 ? `นับทีละ ${K}: ${Array.from({ length: n }, (_, j) => K * (j + 1)).join(', ')}` : `ดูเลขบนป้ายชิ้นสุดท้าย (นับทีละ ${K})`,
      draw(st) { let s = bhSea(lv === 2 ? 95 : 100);
        for (let j = 0; j < n; j++) { const [x, y] = XY(j), k = st.on.indexOf(j);
          const art = lv === 2 ? `<path d="M${x - 34} ${y - 50} h68 l-8 54 h-52z" fill="#7EC8F0" stroke="#2F7BC0" stroke-width="3"/><path d="M${x - 30} ${y - 54} q30 -26 60 0" fill="none" stroke="#2F7BC0" stroke-width="3"/>` + [-18, 0, 18, -9, 9].map((dx, q) => p1Art('shell', x + dx, y - 40 - (q > 2 ? 14 : 0), 22)).join('') : p1Art(T.k, x, y, 82);
          s += `<g data-t="i${j}" class="ad1-tap"><rect x="${x - 50}" y="${y - 90}" width="100" height="100" fill="#fff" opacity="0"/>${k >= 0 ? art : p1Move('p1-bob', art, -j * .3)}</g>`;
          if (k >= 0) s += `<g class="ad1-new">${bhTag(x + 36, y - 74, K * (k + 1), '#E5487A', 18)}</g>`; }
        s += bhSign(300, 36, 220, `นับทีละ ${K}`, { th: 1, s: 22, f: '#fff', st: '#2F7BC0', c: '#2F7BC0' });
        if (st.done) s += qzTag(300, 314, `${T.w} ${tot} ${T.u}`, { s: 20, th: 1, ...QZ_GRN, w: 210 }); return s; },
      tap(t, st) { if (st.ready) return; const j = +t.slice(1); if (st.on.includes(j)) return 'ชิ้นนี้นับแล้ว'; st.on.push(j); sfx.pop && sfx.pop(st.on.length % 8); if (st.on.length === n) st.ready = true; },
      key: st => 'i' + [...Array(n).keys()].find(j => !st.on.includes(j)), solve(st) { st.on = [...Array(n).keys()]; },
      steps: [{ ans: tot, opts: bhOpts(tot, [tot + K, tot - K, n]) }], dots: () => [], doneMsg: () => `ถูกต้อง! นับทีละ ${K} ได้ ${tot} ${T.u}` }; },

  /* 42 ร้านเปลือกหอย กล่อง 100 ถุง 10 ชิ้นเดี่ยว */
  c2Pack(_i, _b, _m, r) { const lv = r.lv || 0; let N; do N = lv === 0 ? rnd(23, 99) : rnd(101, 200); while ((lv === 2 && Math.floor(N / 10) % 10 !== 0 && N !== 200) || (lv === 1 && (N % 10 === 0 || Math.floor(N / 10) % 10 === 0)) || N % 10 === 0 && lv === 0);
    const need = [Math.floor(N / 100), Math.floor(N / 10) % 10, N % 10], VAL = [100, 10, 1], NM = ['กล่องละ 100', 'ถุงละ 10', 'ชิ้นเดี่ยว'];
    const right = bhTh(N), bad = [bhTh(N + (N % 10 === 0 ? 1 : 10) > 200 ? N - 10 : N + 10), bhTh(+String(N).split('').reverse().join('') || N + 1), bhTh(N + 1)];
    return { ready: false, init(st) { st.c = [0, 0, 0]; },
      ask: st => !st.ready ? `ลูกค้าสั่งเปลือกหอย “${thaiWords(N)}” ชิ้น — แตะหยิบกล่อง ถุง หรือชิ้นเดี่ยว ให้ครบพอดี` : st.done ? `ครบ ${N} ชิ้น` : `${thaiWords(N)} เขียนเป็นตัวเลขไทยได้ข้อใด`,
      hint: st => !st.ready ? `${thaiWords(N)} = ${[[need[0], 'ร้อย'], [need[1], 'สิบ'], [need[2], 'หน่วย']].filter(([v]) => v).map(([v, u]) => v + ' ' + u).join(' ')}` : `${N} เขียนเป็นเลขไทยทีละตัว`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF4E2"/><rect y="0" width="600" height="40" fill="#8FD3F4"/>` + [0, 1, 2, 3, 4, 5, 6].map(j => `<path d="M${j * 90} 40 h45 l-22 22z" fill="${j % 2 ? '#E5487A' : '#fff'}"/>`).join('');
        const have = st.c[0] * 100 + st.c[1] * 10 + st.c[2];
        [0, 1, 2].forEach(k => { const x = 70 + k * 110, y = 140;
          const art = k === 0 ? `<rect x="${x - 40}" y="${y - 50}" width="80" height="56" rx="6" fill="#E8C48F" stroke="#A8783D" stroke-width="2.5"/>` + p1Art('shell', x, y - 4, 34) + ad1T(x, y - 30, '100', { s: 15, c: '#6B3E12' }) : k === 1 ? `<path d="M${x - 26} ${y - 46} q26 -16 52 0 l6 52 h-64z" fill="#9AD0F5" stroke="#2F7BC0" stroke-width="2.5"/>` + p1Art('shell', x, y - 4, 28) + ad1T(x, y - 26, '10', { s: 14, c: '#1F5F94' }) : p1Art('shell', x, y, 46);
          s += `<g data-t="a${k}" class="ad1-tap"><rect x="${x - 52}" y="${y - 76}" width="104" height="110" rx="14" fill="#fff" stroke="#E8DDB5" stroke-width="2.5"/>${art}${ad1T(x, y + 28, NM[k], { s: 13, c: '#6B3E12', th: 1 })}</g>`; });
        s += `<rect x="370" y="60" width="216" height="150" rx="16" fill="#fff" stroke="#E5487A" stroke-width="3"/>` + ad1T(478, 86, 'ถาดของลูกค้า', { s: 14, c: '#C2185B', th: 1 });
        let px = 384, py = 104; [0, 1, 2].forEach(k => { for (let q = 0; q < st.c[k]; q++) { const w = [40, 22, 14][k];
          s += `<g data-t="b${k}" class="ad1-tap">${k === 0 ? `<rect x="${px}" y="${py}" width="38" height="28" rx="4" fill="#E8C48F" stroke="#A8783D" stroke-width="2"/>` + ad1T(px + 19, py + 19, '100', { s: 11, c: '#6B3E12' }) : k === 1 ? `<rect x="${px}" y="${py}" width="20" height="28" rx="5" fill="#9AD0F5" stroke="#2F7BC0" stroke-width="2"/>` + ad1T(px + 10, py + 18, '10', { s: 9, c: '#1F5F94' }) : p1Art('shell', px + 6, py + 24, 18)}</g>`;
          px += w + 4; if (px > 560) { px = 384; py += 34; } } });
        s += bhSign(478, 238, 180, `มีแล้ว ${have} ชิ้น`, { th: 1, s: 20, f: have === N ? '#D9F2E7' : '#fff', st: have === N ? '#1E9C70' : '#C98A4B', c: have === N ? '#1E9C70' : '#6B3E12' });
        s += bhSign(170, 238, 300, thaiWords(N), { th: 1, s: 20, f: '#FFF0F4', st: '#E5487A', c: '#C2185B' }) + p1Move('p1-bob', p1Art('kid' + (N % 12), 70, 330, 70), -.3) + ad1T(240, 300, 'ลูกค้าสั่ง', { s: 14, c: '#9C6B3E', th: 1 });
        if (st.ready) s += qzTag(478, 300, `${N} = ${bhTh(N)}`, st.done ? { s: 20, ...QZ_GRN, w: 180 } : { s: 20, ...QZ_BLU, w: 180 }).replace(bhTh(N), st.done ? bhTh(N) : '?');
        return s; },
      tap(t, st) { if (st.ready) return; const k = +t.slice(1); if (t[0] === 'b') { if (st.c[k] > 0) st.c[k]--; return; }
        const have = st.c[0] * 100 + st.c[1] * 10 + st.c[2]; if (have + VAL[k] > N) return `เกิน ${N} แล้ว — แตะของในถาดเพื่อเอาออก`; if (st.c[k] >= 9 && k) return 'ถ้าครบ 10 ให้ใช้แบบที่ใหญ่กว่า';
        st.c[k]++; sfx.pop && sfx.pop(k + 2); if (st.c[0] * 100 + st.c[1] * 10 + st.c[2] === N) st.ready = true; },
      key: st => 'a' + [0, 1, 2].find(k => st.c[k] < need[k]), solve(st) { st.c = need.slice(); },
      steps: [{ ans: right, opts: qzSO(right, bad), wide: true }], dots: () => [], doneMsg: () => `ถูกต้อง! ${thaiWords(N)} = ${N} = ${bhTh(N)}` }; },

  /* 43 ใบเรือตัวเลข 201–1,000 */
  c2Sail(_i, _b, _m, r) { const lv = r.lv || 0; let N, O, t = 0;
    do { t++; const a = rnd(2, 9), b = lv === 2 ? 0 : rnd(0, 9), c = rnd(lv === 2 ? 1 : 0, 9); N = lv === 1 && !rnd(0, 3) ? 1000 : a * 100 + b * 10 + c;
      O = N === 1000 ? [1000, 100, 900, 10000 / 10 - 1] : [N, a * 100 + c * 10 + b, c * 100 + b * 10 + a, a * 10 + c, a * 100 + (b + 1) % 10 * 10 + c].filter(v => v >= 10 && v <= 1000);
      O = [N, ...shuffle([...new Set(O.slice(1))].filter(v => v !== N)).slice(0, 3)]; } while (t < 200 && O.length < 4);
    O = shuffle(O); const clue = lv === 1 ? bhTh(N) : thaiWords(N), j0 = O.indexOf(N);
    return { ready: false, init() { },
      ask: st => st.win ? 'เจอเรือแล้ว!' : `แตะเรือที่ใบเรือเป็นจำนวน “${clue}”`,
      hint: () => N === 1000 ? 'หนึ่งพัน = 1,000' : `${thaiWords(N)} = ${Math.floor(N / 100)} ร้อย ${Math.floor(N / 10) % 10} สิบ ${N % 10} หน่วย (หลักที่ไม่มีให้เขียน 0)`,
      draw(st) { let s = bhSea(276) + bhSign(300, 36, 330, clue, { th: lv !== 1, s: 26, f: '#fff', st: '#E5487A', c: '#C2185B' });
        O.forEach((v, j) => { const x = 80 + j * 147, on = st.win && j === j0;
          s += `<g data-t="s${j}" class="ad1-tap${on ? ' tx-pop' : ''}"><path d="M${x} 90 V250" stroke="#8A5A34" stroke-width="5"/><path d="M${x + 4} 96 Q${x + 66} 160 ${x + 4} 232 Z" fill="${on ? '#D9F2E7' : '#fff'}" stroke="${on ? '#1E9C70' : '#9AA8C8'}" stroke-width="3"/>${ad1T(x + 26, 172, bhF(v), { s: v >= 1000 ? 17 : 22, c: '#2B2550' })}<path d="M${x - 56} 246 H${x + 56} l-16 28 H${x - 40}Z" fill="#E5885A" stroke="#B5582E" stroke-width="3"/></g>`; });
        return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (j !== j0) return { bad: `${bhF(O[j])} อ่านว่า “${thaiWords(O[j])}” — ไม่ใช่ “${clue}”` }; st.win = true; sfx.pop && sfx.pop(4); },
      key: () => 's' + j0, solve(st) { st.win = true; }, steps: [], dots: () => [], doneMs: 1800, revealMsg: () => `${clue} = ${bhF(N)}`, doneMsg: () => `ถูกต้อง! ${clue} = ${bhF(N)}` }; },

  /* 44 ปราสาททรายหลัก */
  c2Castle(_i, _b, _m, r) { const lv = r.lv || 0; let D, pos, t = 0;
    do { t++; D = [rnd(1, 9), lv === 2 ? 0 : rnd(1, 9), rnd(lv ? 0 : 1, 9)]; pos = lv === 0 ? rnd(0, 2) : lv === 1 ? 2 - rnd(0, 1) : pick([0, 2]); } while (t < 200 && (D[pos] === 0 || D.filter(x => x === D[pos]).length > 1));
    const N = D[0] * 100 + D[1] * 10 + D[2], d = D[pos], PL = ['หลักร้อย', 'หลักสิบ', 'หลักหน่วย'], val = d * [100, 10, 1][pos];
    const parts = D.map((x, k) => x * [100, 10, 1][k]).filter(Boolean), exp = parts.join(' + '), ebad = [...new Set([D.join(' + '), parts.map(v => v >= 100 ? v / 10 : v).join(' + '), parts.map(v => v < 10 ? v * 10 : v).join(' + '), parts.map(v => v >= 10 && v < 100 ? v / 10 : v).join(' + ')])].filter(v => v !== exp);
    return { ready: true, init() { },
      ask: st => st.done ? `${N} = ${exp}` : st.step === 0 ? `ใน ${N} เลข ${d} อยู่หลักใด (แตะหอคอย)` : st.step === 1 ? `เลข ${d} ใน ${N} มีค่าเท่าใด` : `เขียน ${N} ในรูปกระจายได้ข้อใด`,
      hint: st => st.step === 0 ? 'จากขวาไปซ้าย: หลักหน่วย หลักสิบ หลักร้อย' : st.step === 1 ? `${PL[pos]}: ${d} × ${[100, 10, 1][pos]}` : 'นำค่าของเลขโดดแต่ละหลักมาบวกกัน (หลักที่เป็น 0 ไม่ต้องเขียน)',
      draw(st) { let s = bhSea(120) + `<path d="M60 310 H540" stroke="#D9B26A" stroke-width="10" stroke-linecap="round"/>`;
        [0, 1, 2].forEach(k => { const x = 150 + k * 150, hh = [170, 140, 110][k], on = st.step >= 1 && k === pos;
          s += `<g data-t="c${k}" class="ad1-tap"><rect x="${x - 50}" y="${306 - hh}" width="100" height="${hh}" fill="${on ? '#F2D492' : '#E7C98F'}" stroke="#B98A52" stroke-width="3"/>` + [0, 1, 2].map(q => `<rect x="${x - 50 + q * 38}" y="${292 - hh}" width="24" height="16" fill="#E7C98F" stroke="#B98A52" stroke-width="3"/>`).join('')
            + `<path d="M${x} ${292 - hh} V${250 - hh}" stroke="#8A5A34" stroke-width="3"/><path d="M${x} ${250 - hh} l40 12 l-40 12z" fill="${['#E5487A', '#2F7BC0', '#1E9C70'][k]}"/>`
            + ad1T(x, 300 - hh / 2, D[k], { s: 46, c: k === pos ? '#C2185B' : '#6B3E12' }) + ad1T(x, 330, PL[k], { s: 14, c: '#6B3E12', th: 1 }) + `</g>`;
          if (on) s += `<circle cx="${x}" cy="${290 - hh / 2}" r="34" fill="none" stroke="#E5487A" stroke-width="4"/>`;
          if (st.step >= 2 || st.done) s += bhTag(x + 44, 286 - hh, D[k] * [100, 10, 1][k], ['#E5487A', '#2F7BC0', '#1E9C70'][k], 22); });
        s += bhSign(300, 36, 140, N, { s: 30, f: '#fff', st: '#C98A4B' }); return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: PL[+t.slice(1)] }; }, key: () => 'c' + pos,
      steps: [{ ans: PL[pos], opts: PL.slice(), wide: true }, { ans: val, opts: [d, d * 10, d * 100].sort((a, b) => a - b) }, { ans: exp, opts: qzSO(exp, ebad.length >= 2 ? ebad : [...ebad, `${N}`]), wide: true }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${N} = ${exp}` }; },

  /* 45 ตาชั่งตะกร้าปลา — จำนวนหลักต่างกัน */
  c2Scale(_i, _b, _m, r) { const lv = r.lv || 0; let a, b;
    if (lv === 0) { a = rnd(40, 99); b = rnd(100, 199); } else if (lv === 1) { a = rnd(100, 999); b = pick([1000, rnd(10, 99)]); } else if (!rnd(0, 2)) { a = rnd(100, 999); b = a; } else { a = rnd(90, 99); b = rnd(100, 109); }
    if (rnd(0, 1)) [a, b] = [b, a];
    const pickA = a === b ? 'เท่ากัน' : a > b ? 'ตะกร้าซ้าย' : 'ตะกร้าขวา', sign = a === b ? '=' : a > b ? '>' : '<', ang = st => st.step >= 1 || st.done ? (a === b ? 0 : a > b ? -10 : 10) : 0, dy = g => 170 * Math.sin(g * Math.PI / 180);
    return { ready: true, init(st) { st.a0 = null; },
      ask: st => st.done ? `${bhF(a)} ${sign} ${bhF(b)}` : st.step === 0 ? 'ตะกร้าไหนมีปลามากกว่า (แตะตะกร้า)' : `${bhF(a)} ☐ ${bhF(b)} ใส่เครื่องหมายใด`,
      hint: st => st.step === 0 ? 'นับจำนวนหลักก่อน จำนวนที่มีหลักมากกว่าจะมากกว่า' : 'ปากของเครื่องหมายอ้าไปทางจำนวนที่มากกว่า',
      onStep(st) { if (st.step === 1) st.a0 = 0; },
      after(svg, st) { if (st.a0 == null) return; const a1 = ang(st); st.a0 = null; const e = { duration: 800, easing: 'cubic-bezier(.3,1.5,.5,1)' }, q = c => svg.querySelector('.' + c);
        try { q('bh-beam').animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${a1}deg)` }], e); q('bh-pl').animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-dy(a1)}px)` }], e); q('bh-pr').animate([{ transform: 'translateY(0)' }, { transform: `translateY(${dy(a1)}px)` }], e); } catch (er) { /* ไม่มี Web Animations */ } },
      draw(st) { const g = ang(st); let s = bhSea(240) + `<path d="M300 300 V110" stroke="#7C74A6" stroke-width="10" stroke-linecap="round"/><path d="M240 304 H360" stroke="#7C74A6" stroke-width="12" stroke-linecap="round"/>`;
        s += `<g class="bh-beam" style="transform-origin:300px 110px;transform:rotate(${g}deg)"><path d="M130 110 H470" stroke="#5E5883" stroke-width="8" stroke-linecap="round"/></g>`;
        const pan = (cx, cls, d, v, id) => `<g class="${cls}" style="transform:translateY(${d.toFixed(1)}px)"><g data-t="${id}" class="ad1-tap"><path d="M${cx} 110 L${cx - 50} 190 M${cx} 110 L${cx + 50} 190" stroke="#9C97B6" stroke-width="2.4"/><path d="M${cx - 62} 190 h124 l-12 50 h-100z" fill="#E8C48F" stroke="#A8783D" stroke-width="3"/>${p1Art('fish', cx - 18, 196, 40)}${p1Art('fish', cx + 20, 192, 36, { flip: true })}${bhSign(cx, 220, 96, bhF(v), { s: 22, f: '#fff', st: '#2F7BC0', c: '#1F5F94' })}</g></g>`;
        s += pan(130, 'bh-pl', -dy(g), a, 'pL') + pan(470, 'bh-pr', dy(g), b, 'pR') + `<circle cx="300" cy="110" r="10" fill="#5E5883"/>`;
        if (st.done) s += qzTag(300, 50, `${bhF(a)} ${sign} ${bhF(b)}`, { s: 26, ...QZ_GRN, w: 220 }); return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: t === 'pL' ? 'ตะกร้าซ้าย' : 'ตะกร้าขวา' }; }, key: () => a === b ? null : a > b ? 'pL' : 'pR',
      steps: [{ ans: pickA, opts: ['ตะกร้าซ้าย', 'ตะกร้าขวา', 'เท่ากัน'], wide: true }, { ans: sign, opts: ['>', '<', '='] }], dots: () => [], doneMsg: () => `ถูกต้อง! ${bhF(a)} ${sign} ${bhF(b)}` }; },

  /* 46 แข่งเรือใบ เทียบทีละหลัก */
  c2Race(_i, _b, _m, r) { const lv = r.lv || 0; let A, B, t = 0;
    do { t++; const h1 = rnd(1, 9), t1 = rnd(0, 9), u1 = rnd(0, 9); A = [h1, t1, u1]; B = lv === 0 ? [rnd(1, 9), rnd(0, 9), rnd(0, 9)] : lv === 1 ? [h1, rnd(0, 9), rnd(0, 9)] : [h1, t1, rnd(0, 9)]; }
    while (t < 300 && (A.join() === B.join() || A.findIndex((x, k) => x !== B[k]) !== lv || (lv === 0 && A[1] === B[1])));
    const a = +A.join(''), b = +B.join(''), col = A.findIndex((x, k) => x !== B[k]), PL = ['หลักร้อย', 'หลักสิบ', 'หลักหน่วย'], sign = a > b ? '>' : '<';
    return { ready: true, init() { },
      ask: st => st.done ? `${a} ${sign} ${b}` : st.step === 0 ? 'เทียบทีละหลักจากหลักร้อย หลักไหนตัดสินว่าเรือลำใดมากกว่า (แตะคอลัมน์)' : `${a} ☐ ${b} ใส่เครื่องหมายใด`,
      hint: st => st.step === 0 ? 'เริ่มที่หลักร้อย ถ้าเลขเท่ากันให้เลื่อนไปหลักถัดไป หลักแรกที่ต่างกันคือหลักที่ตัดสิน' : `${PL[col]}: ${A[col]} กับ ${B[col]}`,
      draw(st) { let s = bhSea(150); const win = st.done ? (a > b ? 0 : 1) : -1;
        [[a, '#E5487A', 64], [b, '#2F7BC0', 128]].forEach(([v, c, y], k) => { const x = win === k ? 410 : 120; s += `<g style="transform:translateX(${win === k ? 0 : 0}px)" class="${win === k ? 'tx-pop' : ''}">${p1Art('boat', x, y + 18, 62, { flip: false })}</g>` + bhSign(x + 92, y, 80, v, { s: 22, f: '#fff', st: c, c }); });
        const X0 = 180, CW = 110, Y0 = 172; s += `<rect x="${X0 - 70}" y="${Y0 - 20}" width="${70 + CW * 3}" height="166" rx="12" fill="#fff" stroke="#C98A4B" stroke-width="2.5"/>`;
        PL.forEach((p, k) => { const x = X0 + k * CW + CW / 2, on = st.step >= 1 && k === col;
          s += `<g data-t="k${k}" class="ad1-tap"><rect x="${x - CW / 2 + 4}" y="${Y0 - 16}" width="${CW - 8}" height="158" rx="10" fill="${on ? '#FFF0C2' : k < col && st.step >= 1 ? '#EEF7EE' : '#FDFBF4'}" stroke="${on ? '#F2AE2E' : 'none'}" stroke-width="3"/>${ad1T(x, Y0 + 8, p, { s: 15, c: '#6B3E12', th: 1 })}${ad1T(x, Y0 + 50, A[k], { s: 32, c: '#E5487A' })}${ad1T(x, Y0 + 134, B[k], { s: 32, c: '#2F7BC0' })}</g>`;
          if (st.step >= 1 && k < col) s += ad1T(x, Y0 + 90, '=', { s: 20, c: '#1E9C70' }); if (on) s += ad1T(x, Y0 + 90, a > b ? 'บนมากกว่า' : 'ล่างมากกว่า', { s: 13, c: '#C2185B', th: 1 }); });
        s += p1Art('boat', X0 - 36, Y0 + 58, 34) + `<circle cx="${X0 - 36}" cy="${Y0 + 34}" r="6" fill="#E5487A"/>` + p1Art('boat', X0 - 36, Y0 + 142, 34) + `<circle cx="${X0 - 36}" cy="${Y0 + 118}" r="6" fill="#2F7BC0"/>`;
        return s; },
      tap(t, st) { if (st.step !== 0) return; return { pick: PL[+t.slice(1)] }; }, key: () => 'k' + col,
      steps: [{ ans: PL[col], opts: PL.slice(), wide: true }, { ans: sign, opts: ['>', '<', '='] }], dots: () => [], doneMs: 1900, doneMsg: () => `ถูกต้อง! ${a} ${sign} ${b} เรือ ${Math.max(a, b)} ชนะ` }; },

  c2Asc(_i, _b, _m, r) { return bhOrder(r, false); },
  c2Desc(_i, _b, _m, r) { return bhOrder(r, true); },

  /* 49 ปูเลขคู่ เลขคี่ */
  c2Odd(_i, _b, _m, r) { const lv = r.lv || 0, want = lv === 1 ? 'คี่' : lv === 0 ? 'คู่' : pick(['คู่', 'คี่']), n = 8; let A, t = 0;
    do { t++; A = Array.from({ length: n }, () => lv === 0 ? rnd(10, 99) : rnd(100, 999)); } while (t < 200 && (new Set(A).size < n || ![3, 4, 5].includes(A.filter(v => (v % 2 === 0) === (want === 'คู่')).length)));
    const isT = v => (v % 2 === 0) === (want === 'คู่'), tg = A.map((v, j) => isT(v) ? j : -1).filter(j => j >= 0), XY = j => [70 + (j % 4) * 130, j < 4 ? 160 : 290];
    return { ready: false, init(st) { st.in = []; },
      ask: st => st.win ? `ปูเลข${want}ลงตะกร้าครบแล้ว!` : `แตะปูที่เป็นจำนวน${want}ให้ลงตะกร้า (${st.in.length}/${tg.length})`,
      hint: () => 'ดูเลขโดดในหลักหน่วย: 0 2 4 6 8 เป็นจำนวนคู่ · 1 3 5 7 9 เป็นจำนวนคี่',
      draw(st) { let s = bhSea(90) + `<path d="M470 20 h110 l-12 58 h-86z" fill="#C98A4B" stroke="#8A5A34" stroke-width="3"/>` + ad1T(525, 54, `ตะกร้า${want}`, { s: 16, c: '#fff', th: 1 }) + bhSign(230, 40, 300, `หาจำนวน${want}`, { th: 1, s: 22, f: '#fff', st: '#E5487A', c: '#C2185B' });
        st.in.forEach((j, q) => { s += `<g class="tx-pop">${p1Art('crab', 486 + (q % 4) * 26, 34 + Math.floor(q / 4) * 22, 26)}</g>`; });
        A.forEach((v, j) => { if (st.in.includes(j)) return; const [x, y] = XY(j); s += `<g data-t="c${j}" class="ad1-tap"><rect x="${x - 54}" y="${y - 92}" width="108" height="100" fill="#fff" opacity="0"/>${p1Move('p1-sway', p1Art('crab', x, y, 74), -j * .27)}${bhSign(x, y - 80, 70, v, { s: 22, f: '#fff', st: '#E5885A', c: '#B5582E' })}</g>`; });
        if (st.help) A.forEach((v, j) => { if (st.in.includes(j)) return; const [x, y] = XY(j); s += `<circle cx="${x + 18}" cy="${y - 80}" r="13" fill="none" stroke="#7C5CE0" stroke-width="3"/>`; });
        return s; },
      tap(t, st) { if (st.win) return; const j = +t.slice(1); if (st.in.includes(j)) return; const v = A[j];
        if (!isT(v)) return { bad: `${v} หลักหน่วยเป็น ${v % 10} จึงเป็นจำนวน${v % 2 ? 'คี่' : 'คู่'}` }; st.in.push(j); sfx.pop && sfx.pop(st.in.length + 1); if (st.in.length === tg.length) st.win = true; },
      key: st => 'c' + tg.find(j => !st.in.includes(j)), solve(st) { st.in = tg.slice(); }, steps: [], dots: () => [], doneMs: 1800,
      revealMsg: () => `จำนวน${want}: ${tg.map(j => A[j]).join(', ')}`, doneMsg: () => `ถูกต้อง! จำนวน${want}: ${tg.map(j => A[j]).join(', ')}` }; },

  c2Foot(_i, _b, _m, r) { return bhPattern(r, 2, 'foot'); },
  c2Fish(_i, _b, _m, r) { return bhPattern(r, 5, 'fish'); },
  c2Light(_i, _b, _m, r) { return bhPattern(r, 100, 'light'); }
});

/* แนบท้ายเกมของแต่ละด่าน (บทเรียนจัดใหม่ใน p2nd.js) */
[[41, 'c2Count', 'นับก้ามปู แขนดาวทะเล ทีละ 2 ทีละ 5'], [42, 'c2Pack', 'ร้านเปลือกหอย กล่องละร้อย ถุงละสิบ'], [43, 'c2Sail', 'ใบเรือตัวเลข'], [44, 'c2Castle', 'ปราสาททรายหลัก'], [45, 'c2Scale', 'ตาชั่งตะกร้าปลา'], [46, 'c2Race', 'แข่งเรือใบ เทียบทีละหลัก'],
  [47, 'c2Asc', 'ร้อยสร้อยเปลือกหอยจากน้อยไปมาก'], [48, 'c2Desc', 'นำเรือเข้าท่าจากมากไปน้อย'], [49, 'c2Odd', 'ปูเลขคู่ ปูเลขคี่'], [50, 'c2Foot', 'รอยเท้าบนผืนทราย ทีละ 2'], [51, 'c2Fish', 'ขบวนปลา ทีละ 5'], [52, 'c2Light', 'ประภาคาร ทีละ 100']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C1.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title })]; });
