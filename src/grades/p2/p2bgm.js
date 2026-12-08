/* =========================================================
   v386 (ผู้ใช้ขอ: ทำเกมเสริมแนวเชาวน์ของบทที่เหลือใน ป.2 ทีละบท)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.2 บทที่ 9 รูปเรขาคณิต (ด่าน 1001–1005) · ธีมชายหาด · Q.addPlay · คำนำหน้า bgm · ชนิดเกม c2g*
   1001 c2gStamp  กดของลงบนทราย ได้รอยเป็นรูปอะไร (ทรง ↔ รูป) · แตะทุกทรง/ทุกรูป · รอยนี้เกิดจากของชิ้นไหนได้บ้าง
   1002 c2gPoly   แตะนับด้านรอบรูปที่บิดเบี้ยว → ชื่อรูป · แตะทุกรูปที่ไม่ใช่รูปหลายเหลี่ยม · รูปไหนมีด้านมากที่สุด
   1003 c2gOval   แตะทุกวงกลม (วงรีที่เกือบกลมหลอก) · หาวงรี/วงกลมในภาพปู เต่า · หมุด 1 ตัว กับ 2 ตัว วาดบนทรายได้รูปอะไร
   1004 c2gDots   แตะจุดบนกระดานต่อเป็นรูปปิดตามชื่อ (3 จุดเรียงเส้นตรง / ด้านตัดกัน = ผิด) · ต่อหมุดที่ปักไว้ไม่ให้เส้นตัดกัน
   1005 c2gPat    แบบรูปซ้ำบนทางเดินชายหาด: รูปใดหายไป · แตะรูปสุดท้ายของชุดที่ซ้ำ · ต่อแบบรูปอีก 3 รูป
   ใช้ K7N ของ p6k.js · ไฟล์นี้อยู่หลัง p2gd.js
   ========================================================= */
const BGM_C = { coral: '#FF8A7A', sky: '#6EC6F0', mint: '#5ED3A6', yellow: '#FFD25A', lilac: '#B79CF2', pink: '#FF9EC4', orange: '#FFA94D' };
const BGM_INK = '#4A3F75';
const bgmReg = (n, cx, cy, r, rot = -90) => [...Array(n).keys()].map(i => { const a = (rot + i * 360 / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const bgmPts = P => P.map(p => p.map(v => +v.toFixed(1)).join(' ')).join(' ');
/* รูปหลายเหลี่ยมบิด ๆ แต่ยังนูน (ไม่มีด้านตัดกัน) */
const bgmWob = (n, cx, cy, r) => { const s = rnd(0, 359); return [...Array(n).keys()].map(i => { const a = (s + (i + (Math.random() - .5) * .35) * 360 / n) * Math.PI / 180, rr = r * (n > 6 ? .9 + Math.random() * .1 : .8 + Math.random() * .2); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; }); };
/* ชิ้นรูปของแบบรูป: 'ci.coral' 'el.sky' 'tr.mint' 'sq.yellow' 'pe.lilac' 'hx.pink' (+ '.s' = เล็ก) */
function bgmTok(t, cx, cy, s) { const [k, c, sm] = t.split('.'), f = BGM_C[c] || '#ccc', r = s * (sm ? .3 : .44), st = `fill="${f}" stroke="${BGM_INK}" stroke-width="2.5" stroke-linejoin="round"`;
  return k === 'ci' ? `<circle cx="${cx}" cy="${cy}" r="${r}" ${st}/>` : k === 'el' ? `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .6}" ${st}/>` : k === 'sq' ? `<rect x="${cx - r * .85}" y="${cy - r * .85}" width="${r * 1.7}" height="${r * 1.7}" ${st}/>`
    : `<polygon points="${bgmPts(bgmReg(k === 'tr' ? 3 : k === 'pe' ? 5 : 6, cx, cy + (k === 'tr' ? r * .15 : 0), r * (k === 'tr' ? 1.1 : 1)))}" ${st}/>`; }
const BGM_TN = { ci: 'วงกลม', el: 'วงรี', tr: 'รูปสามเหลี่ยม', sq: 'รูปสี่เหลี่ยม', pe: 'รูปห้าเหลี่ยม', hx: 'รูปหกเหลี่ยม' };
const bgmTokName = t => { const [k, , sm] = t.split('.'); return BGM_TN[k] + (sm ? 'เล็ก' : ''); };
/* ทรงสี่เหลี่ยมมุมฉาก / ทรงกลม / รูปสี่เหลี่ยมมุมฉาก / วงกลม */
function bgmSolid(kind, cx, cy, s, col) { const d = s * .32, w = s * (kind === 'box' || kind === 'rect' ? 1 : 1), h = s * .72, st = `stroke="${BGM_INK}" stroke-width="2.5" stroke-linejoin="round"`;
  if (kind === 'box') { const x = cx - w / 2 - d / 4, y = cy - h / 2 + d / 4; return `<polygon points="${bgmPts([[x, y], [x + d, y - d], [x + w + d, y - d], [x + w, y]])}" fill="${col}" ${st}/><polygon points="${bgmPts([[x + w, y], [x + w + d, y - d], [x + w + d, y + h - d], [x + w, y + h]])}" fill="${col}" ${st}/><polygon points="${bgmPts([[x + w, y], [x + w + d, y - d], [x + w + d, y + h - d], [x + w, y + h]])}" fill="#000" opacity=".22"/><polygon points="${bgmPts([[x, y], [x + d, y - d], [x + w + d, y - d], [x + w, y]])}" fill="#fff" opacity=".35"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" ${st}/>`; }
  if (kind === 'ball') return `<circle cx="${cx}" cy="${cy}" r="${s * .46}" fill="${col}" ${st}/><path d="M${cx - s * .46} ${cy} A${s * .46} ${s * .16} 0 0 0 ${cx + s * .46} ${cy}" fill="none" stroke="${BGM_INK}" stroke-width="1.6" opacity=".55"/><ellipse cx="${cx - s * .15}" cy="${cy - s * .17}" rx="${s * .13}" ry="${s * .08}" fill="#fff" opacity=".75" transform="rotate(-30 ${cx - s * .15} ${cy - s * .17})"/><path d="M${cx + s * .1} ${cy + s * .44} A${s * .46} ${s * .46} 0 0 0 ${cx + s * .44} ${cy + s * .1}" fill="none" stroke="#000" stroke-width="${s * .07}" opacity=".15"/>`;
  if (kind === 'rect') return `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" fill="${col}" ${st}/>`;
  return `<circle cx="${cx}" cy="${cy}" r="${s * .46}" fill="${col}" ${st}/>`; }
const BGM_SN = { box: 'ทรงสี่เหลี่ยมมุมฉาก', ball: 'ทรงกลม', rect: 'รูปสี่เหลี่ยมมุมฉาก', circle: 'วงกลม' };
const bgmCard = (t, x, y, w, h, on, inner, bad) => `<g data-t="${t}" class="ad1-tap"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#E8DDB5'}" stroke-width="${on ? 4 : 2.5}"/>${inner}</g>`;
/* เส้นตรงสองเส้นตัดกัน (ไม่นับปลายที่ติดกัน) */
const bgmCross = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };

Object.assign(AD1_GEN, Object.fromEntries(['c2gStamp', 'c2gPoly', 'c2gOval', 'c2gDots', 'c2gPat'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1001 กดของลงบนทราย */
  c2gStamp(_i, _b, _m, r) { const lv = r.lv || 0, CL = shuffle(Object.values(BGM_C)), one = pick(['box', 'ball']), O4 = shuffle(Object.values(BGM_SN));
    const want = pick(['solid', 'flat']), mk = rnd(0, 1) ? 'box' : 'ball', imp = mk === 'box' ? 'rect' : 'circle';
    const C = lv === 1 ? shuffle([...shuffle(['box', 'ball', 'box', 'ball']).slice(0, 3), ...shuffle(['rect', 'circle', 'rect', 'circle']).slice(0, 3)]) : lv === 2 ? shuffle([mk, mk, mk, ...[0, 1, 2].map(() => mk === 'box' ? 'ball' : 'box')]) : [];
    const R = C.map((k, j) => (lv === 1 ? (want === 'solid') === (k === 'box' || k === 'ball') : k === mk) ? j : -1).filter(j => j >= 0);
    return { ready: false, init(st) { st.on = []; },
      ask: st => lv === 0 ? (!st.ready ? `กด${BGM_SN[one]}ลงบนทรายเปียก — แตะ “กด”` : st.done ? `รอยเป็น${BGM_SN[one === 'box' ? 'rect' : 'circle']}` : st.step === 0 ? 'รอยบนทรายเป็นรูปเรขาคณิตใด' : 'ของที่กดลงไปเป็นรูปเรขาคณิตใด')
        : st.win ? 'ถูกต้อง!' : lv === 1 ? `แตะทุก${want === 'solid' ? '<b>ทรง</b> (มีความหนา)' : '<b>รูป</b> (แบนราบ)'} (${st.on.length}/${R.length})` : `รอยบนทรายเป็น${BGM_SN[imp]} — แตะทุกชิ้นที่กดแล้วได้รอยนี้ (${st.on.length}/${R.length})`,
      hint: st => lv === 0 ? (st.step === 0 ? 'รอยแบนราบ = รูป' : 'ของจริงมีความหนา = ทรง') : lv === 1 ? 'ทรงเห็นด้านบน/ด้านข้าง หรือมีเงาโค้ง · รูปแบนเห็นแค่ขอบ' : imp === 'rect' ? 'หน้าของทรงสี่เหลี่ยมมุมฉากเป็นรูปสี่เหลี่ยมมุมฉาก' : 'ทรงกลมกดลงทรายได้รอยกลม',
      draw(st) { let s = bhSea(54) + bhSand();
        if (lv === 0) { const up = st.ready; s += `<ellipse cx="300" cy="270" rx="200" ry="40" fill="#E9CB8E"/>`;
          if (up) s += `<g class="tx-pop">${one === 'box' ? `<rect x="240" y="250" width="120" height="40" rx="4" fill="#C9A15E" stroke="#9C7A3E" stroke-width="3"/>` : `<ellipse cx="300" cy="270" rx="56" ry="20" fill="#C9A15E" stroke="#9C7A3E" stroke-width="3"/>`}</g>`;
          s += `<g class="${up ? 'tx-pop' : ''}">${bgmSolid(one, 300, up ? 120 : 200, 120, CL[0])}</g>`;
          if (!up) s += `<g data-t="go" class="ad1-tap"><rect x="440" y="80" width="130" height="58" rx="14" fill="#2F7BC0"/>${ad1T(505, 116, 'กด ↓', { s: 20, c: '#fff', th: 1 })}</g>`; return s; }
        if (lv === 2) s += `<rect x="16" y="62" width="120" height="100" rx="12" fill="#E9CB8E" stroke="#9C7A3E" stroke-width="2"/>${imp === 'rect' ? `<rect x="40" y="92" width="72" height="42" fill="#C9A15E" stroke="#9C7A3E" stroke-width="3"/>` : `<circle cx="76" cy="112" r="28" fill="#C9A15E" stroke="#9C7A3E" stroke-width="3"/>`}` + ad1T(76, 186, 'รอยบนทราย', { s: 14, th: 1, c: '#6B3E12' });
        const X0 = lv === 2 ? 156 : 24, CW = lv === 2 ? 142 : 186;
        C.forEach((k, j) => { const x = X0 + (j % 3) * CW, y = 64 + Math.floor(j / 3) * 138, on = st.on.includes(j) || st.win && R.includes(j);
          s += bgmCard('c' + j, x, y, CW - 12, 128, on, bgmSolid(k, x + (CW - 12) / 2, y + 66, lv === 2 ? 70 + (j % 3) * 8 : 84, CL[j % CL.length])); }); return s; },
      tap(t, st) { if (lv === 0) { if (st.ready || t !== 'go') return; st.ready = true; sfx.pop && sfx.pop(5); return; }
        if (st.win) return; const j = +t.slice(1); if (st.on.includes(j)) return;
        if (!R.includes(j)) return { bad: lv === 1 ? `ชิ้นนี้เป็น${BGM_SN[C[j]]} — ${want === 'solid' ? 'แบนราบ ไม่ใช่ทรง' : 'มีความหนา ไม่ใช่รูปแบน'}` : `${BGM_SN[C[j]]}กดแล้วได้รอยเป็น${BGM_SN[C[j] === 'box' ? 'rect' : 'circle']}` };
        st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === R.length) st.win = true; },
      key: st => lv === 0 ? 'go' : 'c' + R.find(j => !st.on.includes(j)), solve(st) { st.on = R.slice(); lv === 0 ? st.ready = true : st.win = true; },
      steps: lv === 0 ? [{ ans: BGM_SN[one === 'box' ? 'rect' : 'circle'], opts: O4, wide: true }, { ans: BGM_SN[one], opts: O4, wide: true }] : [], dots: () => [], doneMs: 1800,
      revealMsg: () => lv === 1 ? (want === 'solid' ? 'ทรงสี่เหลี่ยมมุมฉาก ทรงกลม' : 'รูปสี่เหลี่ยมมุมฉาก วงกลม') : BGM_SN[mk],
      doneMsg: () => lv === 0 ? `ถูกต้อง! ${BGM_SN[one]}กดลงทราย ได้รอยเป็น${BGM_SN[one === 'box' ? 'rect' : 'circle']}` : lv === 1 ? 'ถูกต้อง! ทรงมีความหนา · รูปแบนราบ' : `ถูกต้อง! ${BGM_SN[mk]}ทุกชิ้นกดแล้วได้${BGM_SN[imp]}` }; },

  /* 1002 รูปหลายเหลี่ยม */
  c2gPoly(_i, _b, _m, r) { const lv = r.lv || 0, col = pick(Object.values(BGM_C)), n = lv === 0 ? rnd(5, 8) : 0, P = lv === 0 ? bgmWob(n, 230, 180, 140) : null;
    const NS = shuffle([4, 5, 6, 7, 8, 9]).slice(0, 4), big = NS.indexOf(Math.max(...NS)), PP = NS.map((k, j) => bgmWob(k, 80 + j * 147, 176, 62));
    const NON = [['open', 'มีด้านไม่ต่อกัน ไม่ใช่รูปปิด'], ['curve', 'มีด้านเป็นเส้นโค้ง'], ['circle', 'วงกลมไม่มีด้านตรง'], ['ellipse', 'วงรีไม่มีด้านตรง']], C1 = lv === 1 ? shuffle([...shuffle(NON.slice()).slice(0, 3).map(x => ({ k: x[0], why: x[1] })), ...shuffle([3, 4, 5, 6, 7]).slice(0, 3).map(k => ({ k: 'poly', n: k }))]) : [];
    const R1 = C1.map((c, j) => c.k !== 'poly' ? j : -1).filter(j => j >= 0);
    const card1 = (c, cx, cy) => { const st = `fill="${col}" stroke="${BGM_INK}" stroke-width="3" stroke-linejoin="round"`; if (c.k === 'poly') return `<polygon points="${bgmPts(bgmReg(c.n, cx, cy, 46))}" ${st}/>`;
      if (c.k === 'circle') return `<circle cx="${cx}" cy="${cy}" r="44" ${st}/>`; if (c.k === 'ellipse') return `<ellipse cx="${cx}" cy="${cy}" rx="52" ry="34" ${st}/>`;
      if (c.k === 'curve') return `<path d="M${cx - 44} ${cy + 36} L${cx + 44} ${cy + 36} L${cx + 44} ${cy - 10} Q${cx} ${cy - 70} ${cx - 44} ${cy - 10} Z" ${st}/>`;
      const Q = bgmReg(5, cx, cy, 46); return `<polyline points="${bgmPts([Q[1], Q[2], Q[3], Q[4], Q[0], [Q[0][0] + (Q[1][0] - Q[0][0]) * .3, Q[0][1] + (Q[1][1] - Q[0][1]) * .3]])}" fill="none" stroke="${BGM_INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`; };
    return { ready: false, init(st) { st.on = []; },
      ask: st => lv === 0 ? (!st.ready ? `แตะนับด้านรอบรูปให้ครบทุกด้าน (${st.on.length})` : st.done ? `${K7N(n)} มี ${n} ด้าน ${n} มุม` : 'รูปนี้คือรูปอะไร') : lv === 1 ? (st.win ? 'ถูกต้อง!' : `แตะทุกรูปที่<b>ไม่ใช่</b>รูปหลายเหลี่ยม (${st.on.length}/${R1.length})`) : !st.ready ? 'รูปไหนมีจำนวนด้านมากที่สุด (แตะ)' : st.done ? `${K7N(NS[big])}` : 'รูปที่แตะมีกี่มุม',
      hint: st => lv === 0 ? (!st.ready ? 'แตะเส้นรอบรูปทีละเส้น เส้นที่นับแล้วจะมีเลข' : 'จำนวนด้าน = ชื่อรูป … เหลี่ยม') : lv === 1 ? 'รูปหลายเหลี่ยม = รูปปิด และทุกด้านเป็นเส้นตรง' : !st.ready ? 'นับมุม (จุดยอด) ของแต่ละรูป' : 'จำนวนมุม = จำนวนด้าน',
      draw(st) { let s = bhSand();
        if (lv === 0) { s += `<polygon points="${bgmPts(P)}" fill="${col}" opacity=".85"/>`;
          P.forEach((p, i) => { const q = P[(i + 1) % n], on = st.on.includes(i) || st.ready, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = mx + (mx - 230) * .22, ny = my + (my - 180) * .22;
            s += `<g data-t="s${i}" class="ad1-tap"><path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="transparent" stroke-width="30"/><path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="${on ? '#E5487A' : BGM_INK}" stroke-width="${on ? 7 : 4}" stroke-linecap="round"/></g>`
              + (st.on.includes(i) ? `<g class="tx-pop"><circle cx="${nx}" cy="${ny}" r="14" fill="#E5487A"/>${ad1T(nx, ny + 6, st.on.indexOf(i) + 1, { s: 15, c: '#fff' })}</g>` : ''); });
          s += P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${BGM_INK}"/>`).join('') + p1Move('p1-sway', p1Art('crab', 500, 240, 80), -.3); return s; }
        if (lv === 1) { C1.forEach((c, j) => { const x = 24 + (j % 3) * 188, y = 18 + Math.floor(j / 3) * 160, on = st.on.includes(j) || st.win && R1.includes(j); s += bgmCard('c' + j, x, y, 176, 148, on, card1(c, x + 88, y + 78)); }); return s; }
        PP.forEach((Q, j) => { const on = st.ready && j === big; s += bgmCard('c' + j, 12 + j * 147, 70, 137, 200, on, `<polygon points="${bgmPts(Q)}" fill="${col}" stroke="${BGM_INK}" stroke-width="3" stroke-linejoin="round"/>`) + (st.ready ? ad1T(80 + j * 147, 300, `${NS[j]} ด้าน`, { s: 16, th: 1 }) : ''); }); return s; },
      tap(t, st) { if (lv === 0) { if (st.ready) return; const i = +t.slice(1); if (st.on.includes(i)) return; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 1); if (st.on.length === n) st.ready = true; return; }
        if (lv === 1) { if (st.win) return; const j = +t.slice(1); if (st.on.includes(j)) return; if (!R1.includes(j)) return { bad: `รูปนี้เป็นรูปปิด ทุกด้านเป็นเส้นตรง — เป็น${K7N(C1[j].n)}` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === R1.length) st.win = true; return; }
        if (st.ready) return; const j = +t.slice(1); if (j !== big) return { bad: `รูปนี้มี ${NS[j]} ด้าน — ยังมีรูปที่มีด้านมากกว่า` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: st => lv === 0 ? 's' + [...Array(n).keys()].find(i => !st.on.includes(i)) : lv === 1 ? 'c' + R1.find(j => !st.on.includes(j)) : 'c' + big,
      solve(st) { if (lv === 0) { st.on = [...Array(n).keys()]; st.ready = true; } else if (lv === 1) { st.on = R1.slice(); st.win = true; } else st.ready = true; },
      steps: lv === 0 ? [{ ans: K7N(n), opts: [K7N(n - 1), K7N(n), K7N(n + 1)], wide: true }] : lv === 2 ? [bvlNum(NS[big], [NS[big] - 1, NS[big] + 1], 20)] : [], dots: () => [], doneMs: 1800,
      revealMsg: () => 'รูปที่มีเส้นโค้ง หรือไม่ปิด ไม่ใช่รูปหลายเหลี่ยม', doneMsg: () => lv === 0 ? `ถูกต้อง! ${n} ด้าน = ${K7N(n)}` : lv === 1 ? 'ถูกต้อง! รูปหลายเหลี่ยมต้องเป็นรูปปิด ด้านเป็นเส้นตรง' : `ถูกต้อง! ${K7N(NS[big])} มี ${NS[big]} มุม` }; },

  /* 1003 วงกลม วงรี */
  c2gOval(_i, _b, _m, r) { const lv = r.lv || 0, want = pick(['c', 'e']), col = shuffle(Object.values(BGM_C));
    const O6 = lv === 0 ? shuffle([...[0, 1, 2].map(i => ({ k: 'c', r: 30 + i * 9 })), { k: 'e', rx: 50, ry: 38, a: 0 }, { k: 'e', rx: 48, ry: 30, a: rnd(-40, 40) }, { k: 'e', rx: 34, ry: 52, a: 0 }]) : [];
    const TP = [[['e', 300, 200, 92, 54, 0], ['c', 262, 112, 14], ['c', 338, 112, 14], ['c', 176, 150, 30], ['c', 424, 150, 30], ['e', 205, 250, 32, 11, 30], ['e', 395, 250, 32, 11, -30], ['e', 222, 282, 30, 10, 15], ['e', 378, 282, 30, 10, -15]],
      [['e', 290, 190, 104, 64, 0], ['c', 420, 172, 26], ['e', 205, 250, 28, 15, 30], ['e', 375, 250, 28, 15, -30], ['e', 205, 124, 26, 14, -30], ['e', 375, 124, 26, 14, 30], ['c', 266, 180, 18], ['c', 314, 204, 15], ['c', 300, 150, 12]]], T = pick(TP), tnm = T === TP[0] ? 'ปู' : 'เต่าทะเล';
    const RT = (lv === 0 ? O6.map((o, j) => o.k === want ? j : -1) : T.map((o, j) => o[0] === want ? j : -1)).filter(j => j >= 0), nm = want === 'c' ? 'วงกลม' : 'วงรี';
    return { ready: false, init(st) { st.on = []; st.p1 = 0; st.p2 = 0; },
      ask: st => lv === 0 ? (st.win ? 'ถูกต้อง!' : `แตะทุก${nm} (${st.on.length}/${RT.length})`) : lv === 1 ? (!st.ready ? `ภาพ${tnm} — แตะทุก${nm} (${st.on.length})` : st.done ? `มี${nm} ${RT.length} รูป` : `ภาพ${tnm}มี${nm}กี่รูป`)
        : !st.ready ? 'ผูกเชือกกับหมุด แล้วลากไม้รอบ ๆ — แตะแผ่นทรายทั้งสองแผ่น' : st.done ? 'หมุด 1 ตัว → วงกลม · หมุด 2 ตัว → วงรี' : st.step === 0 ? 'ใช้หมุด 1 ตัว วาดได้รูปอะไร' : 'ใช้หมุด 2 ตัว วาดได้รูปอะไร',
      hint: st => lv < 2 ? 'วงกลม: จากจุดตรงกลางถึงขอบยาวเท่ากันทุกทิศ · วงรี: ยาวด้านหนึ่ง สั้นอีกด้านหนึ่ง' : 'ดูรอยที่วาดได้บนทราย',
      draw(st) { let s = bhSand();
        if (lv === 0) { O6.forEach((o, j) => { const x = 24 + (j % 3) * 188, y = 18 + Math.floor(j / 3) * 160, cx = x + 88, cy = y + 76, on = st.on.includes(j) || st.win && RT.includes(j);
            s += bgmCard('c' + j, x, y, 176, 148, on, o.k === 'c' ? `<circle cx="${cx}" cy="${cy}" r="${o.r}" fill="${col[j % 7]}" stroke="${BGM_INK}" stroke-width="3"/>` : `<ellipse cx="${cx}" cy="${cy}" rx="${o.rx}" ry="${o.ry}" transform="rotate(${o.a} ${cx} ${cy})" fill="${col[j % 7]}" stroke="${BGM_INK}" stroke-width="3"/>`); }); return s; }
        if (lv === 1) { T.forEach((o, j) => { const on = st.on.includes(j), f = T === TP[0] ? (j === 0 ? '#FF8A7A' : j < 3 ? '#fff' : '#FF9F8F') : (j === 0 ? '#5ED3A6' : o[0] === 'c' ? '#2E9C70' : '#8ED9A8');
            s += `<g data-t="o${j}" class="ad1-tap">${o[0] === 'c' ? `<circle cx="${o[1]}" cy="${o[2]}" r="${Math.max(o[3], 9)}" fill="${on ? '#FFE08A' : f}" stroke="${on ? '#E5A92E' : BGM_INK}" stroke-width="${on ? 4 : 2.5}"/>` : `<ellipse cx="${o[1]}" cy="${o[2]}" rx="${o[3]}" ry="${o[4]}" transform="rotate(${o[5]} ${o[1]} ${o[2]})" fill="${on ? '#FFE08A' : f}" stroke="${on ? '#E5A92E' : BGM_INK}" stroke-width="${on ? 4 : 2.5}"/>`}</g>`; });
          return s; }
        const pad = (t, x, two, done) => { const cx = x + 130, cy = 160, path = two ? `M${cx - 96} ${cy} A96 60 0 1 0 ${cx + 96} ${cy} A96 60 0 1 0 ${cx - 96} ${cy}` : `M${cx - 74} ${cy} A74 74 0 1 0 ${cx + 74} ${cy} A74 74 0 1 0 ${cx - 74} ${cy}`;
          return `<g data-t="${t}" class="ad1-tap"><rect x="${x}" y="40" width="260" height="250" rx="16" fill="#EBD3A0" stroke="${done ? '#1E9C70' : '#C99A2E'}" stroke-width="${done ? 4 : 2.5}"/>` + (done ? `<path d="${path}" fill="none" stroke="#9C6B3E" stroke-width="5" stroke-dasharray="620" stroke-dashoffset="620"><animate attributeName="stroke-dashoffset" from="620" to="0" dur="1.2s" fill="freeze"/></path>` : '')
            + (two ? `<circle cx="${cx - 52}" cy="${cy}" r="7" fill="#E5487A"/><circle cx="${cx + 52}" cy="${cy}" r="7" fill="#E5487A"/>` : `<circle cx="${cx}" cy="${cy}" r="7" fill="#E5487A"/>`) + ad1T(cx, 278, two ? 'หมุด 2 ตัว' : 'หมุด 1 ตัว', { s: 17, th: 1, c: '#6B3E12' }) + (done ? '' : ad1T(cx, 238, 'แตะเพื่อวาด', { s: 14, th: 1, c: '#7C5CE0' })) + '</g>'; };
        return s + pad('p1', 26, 0, st.p1) + pad('p2', 314, 1, st.p2); },
      tap(t, st) { if (lv === 2) { if (st.ready) return; if (t === 'p1') st.p1 = 1; if (t === 'p2') st.p2 = 1; sfx.pop && sfx.pop(4); if (st.p1 && st.p2) st.ready = true; return; }
        if (st.win || st.ready) return; const j = +t.slice(1); if (st.on.includes(j)) return;
        if (!RT.includes(j)) return { bad: want === 'c' ? 'รูปนี้ยาวไม่เท่ากันทุกทิศ = วงรี' : 'รูปนี้กลมเท่ากันทุกทิศ = วงกลม' }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2);
        if (st.on.length === RT.length) { if (lv === 0) st.win = true; else st.ready = true; } },
      key: st => lv === 2 ? (st.p1 ? 'p2' : 'p1') : (lv === 0 ? 'c' : 'o') + RT.find(j => !st.on.includes(j)), solve(st) { st.on = RT.slice(); st.p1 = st.p2 = 1; lv === 0 ? st.win = true : st.ready = true; },
      steps: lv === 0 ? [] : lv === 1 ? [bvlNum(RT.length, [T.length - RT.length, RT.length + 1], 20)] : [{ ans: 'วงกลม', opts: ['วงกลม', 'วงรี', 'รูปหกเหลี่ยม'], wide: true }, { ans: 'วงรี', opts: ['วงกลม', 'วงรี', 'รูปหกเหลี่ยม'], wide: true }], dots: () => [], doneMs: 1800,
      revealMsg: () => nm, doneMsg: () => lv === 0 ? `ถูกต้อง! ${nm}ทั้งหมด` : lv === 1 ? `ถูกต้อง! ภาพ${tnm}มี${nm} ${RT.length} รูป` : 'ถูกต้อง! หมุด 1 ตัว → วงกลม · หมุด 2 ตัว → วงรี' }; },

  /* 1004 ต่อจุดเป็นรูปหลายเหลี่ยม */
  c2gDots(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 0 ? pick([5, 6]) : lv === 1 ? pick([7, 8]) : 8, COLS = 7, X = c => 150 + c * 62, Y = rr => 56 + rr * 62;
    const SOL = { 5: [[2, 0], [4, 1], [4, 3], [0, 3], [0, 1]], 6: [[1, 0], [3, 0], [5, 1], [3, 3], [1, 3], [0, 1]], 7: [[1, 0], [4, 0], [6, 1], [5, 3], [2, 3], [0, 2], [0, 1]], 8: [[2, 0], [4, 0], [6, 1], [6, 2], [4, 3], [2, 3], [0, 2], [0, 1]], peg: [[0, 0], [2, 1], [4, 0], [6, 1], [5, 3], [3, 2], [1, 3], [0, 2]] };
    const S = (lv === 2 ? SOL.peg : SOL[n]).map(([c, rr]) => rr * COLS + c), PEG = lv === 2 ? S.slice() : null, xy = i => [X(i % COLS), Y(Math.floor(i / COLS))];
    const steps = lv === 0 ? [bvlNum(n, [n - 1, n + 1], 12)] : lv === 1 ? [{ ans: K7N(n), opts: [K7N(n - 1), K7N(n), K7N(n + 1)], wide: true }] : [{ ans: K7N(8), opts: [K7N(7), K7N(8), K7N(9)], wide: true }, bvlNum(8, [7, 9, 4], 12)];
    return { ready: false, init(st) { st.pts = []; },
      ask: st => !st.ready ? (lv === 2 ? `ต่อหมุดทั้ง 8 อันให้เป็นรูปปิด — เส้นห้ามตัดกัน (แตะหมุดแรกอีกครั้งเพื่อปิดรูป)` : `แตะจุดต่อเป็น${K7N(n)} แล้วแตะจุดแรกอีกครั้งเพื่อปิดรูป`) : st.done ? `${K7N(n)} มี ${n} ด้าน ${n} มุม` : lv === 0 ? 'รูปที่วาดมีกี่มุม' : st.step === 0 ? 'รูปที่วาดคือรูปอะไร' : 'รูปนี้มีกี่ด้าน',
      hint: st => !st.ready ? (lv === 2 ? 'ต่อหมุดที่อยู่ติดกันไปเรื่อย ๆ รอบรูป อย่าข้ามไปอีกฝั่ง' : `${K7N(n)} ต้องมี ${n} จุดยอด และ 3 จุดที่ติดกันต้องไม่อยู่บนเส้นตรงเดียวกัน`) : 'จำนวนจุดยอด = จำนวนมุม = จำนวนด้าน',
      draw(st) { let s = `<rect width="600" height="340" fill="#F6E3B4"/><rect x="120" y="26" width="434" height="248" rx="16" fill="#FFF6E0" stroke="#E8C48F" stroke-width="3"/>` + p1Move('p1-sway', p1Art('crab', 60, 270, 70), -.3) + bhSign(60, 60, 104, K7N(n).replace('รูป', ''), { s: 15, th: 1, f: '#fff', st: '#E5487A', c: '#C2185B' });
        const P = st.pts.map(xy), closed = st.ready;
        if (closed) s += `<polygon points="${bgmPts(P)}" fill="#FFB3C1" opacity=".7" class="tx-pop"/>`;
        for (let i = 1; i < P.length; i++) s += `<path d="M${P[i - 1][0]} ${P[i - 1][1]} L${P[i][0]} ${P[i][1]}" stroke="#E5487A" stroke-width="5" stroke-linecap="round"/>`;
        if (closed) s += `<path d="M${P[P.length - 1][0]} ${P[P.length - 1][1]} L${P[0][0]} ${P[0][1]}" stroke="#E5487A" stroke-width="5" stroke-linecap="round"/>`;
        for (let i = 0; i < COLS * 4; i++) { if (PEG && !PEG.includes(i)) continue; const [x, y] = xy(i), k = st.pts.indexOf(i);
          s += `<g data-t="d${i}" class="ad1-tap"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/>${PEG ? `<path d="M${x} ${y} L${x} ${y + 14}" stroke="#9C6B3E" stroke-width="4"/>` : ''}<circle cx="${x}" cy="${y}" r="${k >= 0 ? 10 : PEG ? 10 : 7}" fill="${k === 0 ? '#E5487A' : k > 0 ? '#C2185B' : PEG ? '#9C6B3E' : '#8C84A8'}"/>${k === 0 && !closed && st.pts.length > 2 ? `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#E5487A" stroke-width="3" class="gx-pulse"/>` : ''}</g>`; }
        if (!closed) s += `<g data-t="clr" class="ad1-tap"><rect x="470" y="286" width="100" height="44" rx="12" fill="#8C84A8"/>${ad1T(520, 315, 'ล้าง', { s: 17, c: '#fff', th: 1 })}</g>`;
        else s += qzTag(337, 312, `${K7N(n)} · ${n} มุม`, { s: 17, ...QZ_GRN, w: 230 });
        return s; },
      tap(t, st) { if (st.ready) return; if (t === 'clr') { st.pts = []; return; } const i = +t.slice(1), L = st.pts.length;
        if (i === st.pts[0] && L >= 3) { const P = st.pts.map(xy), bad = m => { st.pts = []; return { bad: m }; };
          if (L !== n) return bad(`ได้${K7N(L)} (${L} จุดยอด) — ต้องการ${K7N(n)}`);
          for (let k = 0; k < L; k++) { const a = P[k], b = P[(k + 1) % L], c = P[(k + 2) % L]; if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) === 0) return bad('มี 3 จุดติดกันอยู่บนเส้นตรงเดียวกัน — มุมหายไป ลองใหม่'); }
          for (let a = 0; a < L; a++) for (let b = a + 2; b < L; b++) { if (a === 0 && b === L - 1) continue; if (bgmCross(P[a], P[(a + 1) % L], P[b], P[(b + 1) % L])) return bad('มีเส้นตัดกัน — ไม่ใช่รูปหลายเหลี่ยม ลองใหม่'); }
          st.ready = true; sfx.pop && sfx.pop(7); return; }
        if (st.pts.includes(i)) return { bad: 'จุดนี้ใช้แล้ว — ถ้าจะปิดรูปให้แตะจุดแรก' };
        if (L >= n) return { bad: `ครบ ${n} จุดแล้ว — แตะจุดแรกเพื่อปิดรูป` }; st.pts.push(i); sfx.pop && sfx.pop(L + 2); },
      key: st => { const L = st.pts.length; if (st.pts.some((v, k) => v !== S[k])) return 'clr'; return L < n ? 'd' + S[L] : 'd' + S[0]; },
      solve(st) { st.pts = S.slice(); st.ready = true; }, steps, dots: () => [], doneMsg: () => `ถูกต้อง! ${K7N(n)} มี ${n} ด้าน ${n} มุม` }; },

  /* 1005 แบบรูปซ้ำบนทางเดิน */
  c2gPat(_i, _b, _m, r) { const lv = r.lv || 0, KS = shuffle(['ci', 'el', 'tr', 'sq', 'pe', 'hx']), CS = shuffle(Object.keys(BGM_C));
    const tk = i => `${KS[i]}.${CS[i]}`, U2 = [['A', 'B'], ['A', 'A', 'B'], ['A', 'B', 'B'], ['A', 'B', 'C']], U3 = [['A', 'A', 'B'], ['A', 'B', 'B'], ['A', 'B', 'C'], ['A', 'A', 'B', 'C'], ['A', 'B', 'C', 'B'], ['A', 'B', 'B', 'C']];
    const u = (lv === 0 ? pick(U2) : lv === 1 ? pick(U3) : pick(U2.slice(1, 3))).map(c => tk('ABC'.indexOf(c))), L = u.length, N = lv === 2 ? 6 : 9 + (L === 4 ? 3 : 0) - (lv === 0 && L === 2 ? 1 : 0), seq = [...Array(N + (lv === 2 ? 3 : 0)).keys()].map(i => u[i % L]);
    const blank = lv === 0 ? rnd(L, N - 1) : -1, tray = lv === 0 ? shuffle([...new Set([seq[blank], ...u, tk(3)])]).slice(0, 3) : lv === 2 ? shuffle([...new Set(u), tk(3)]) : [];
    if (lv === 0 && !tray.includes(seq[blank])) tray[0] = seq[blank];
    const W = Math.min(64, 540 / (N + (lv === 2 ? 3 : 0)));
    return { ready: false, init(st) { st.k = 0; },
      ask: st => lv === 0 ? (st.win ? 'ถูกต้อง!' : 'รูปใดหายไปจากทางเดิน (แตะรูปในถาด)') : lv === 1 ? (!st.ready ? 'แตะรูป<b>สุดท้าย</b>ของชุดที่ซ้ำชุดแรก' : st.done ? `ชุดที่ซ้ำมี ${L} รูป` : 'ชุดที่ซ้ำมีกี่รูป') : st.win ? 'ถูกต้อง!' : `ต่อแบบรูปอีก 3 รูป — แตะรูปในถาดทีละรูป (${st.k}/3)`,
      hint: () => `ชุดที่ซ้ำ: ${u.map(bgmTokName).join(' ')}`,
      draw(st) { let s = bhSea(40) + bhSand() + `<path d="M0 150 Q300 120 600 150 V214 Q300 184 0 214Z" fill="#EBD3A0"/>`;
        seq.forEach((t, i) => { const x = 34 + i * W, y = 168 - Math.sin(i / seq.length * Math.PI) * 14, hid = i === blank && !st.win, fut = lv === 2 && i >= N, shown = fut ? i - N < st.k || st.win : true;
          if (hid || fut && !shown) s += `<rect x="${x - W * .42}" y="${y - W * .42}" width="${W * .84}" height="${W * .84}" rx="10" fill="#fff" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/>` + (hid ? ad1T(x, y + 8, '?', { s: 22, c: '#E5487A' }) : '');
          else s += lv === 1 && !st.ready ? `<g data-t="q${i}" class="ad1-tap"><rect x="${x - W / 2 + 2}" y="${y - W / 2}" width="${W - 4}" height="${W}" rx="8" fill="transparent"/>${bgmTok(t, x, y, W * .9)}</g>` : `<g class="${fut ? 'tx-pop' : ''}">${bgmTok(t, x, y, W * .9)}</g>`; });
        if (lv === 1 && st.ready) s += `<path d="M${34 - W / 2} 118 V108 H${34 + (L - 1) * W + W / 2} V118" fill="none" stroke="#1E9C70" stroke-width="4"/>` + ad1T(34 + (L - 1) * W / 2, 100, `ชุดที่ซ้ำ`, { s: 15, th: 1, c: '#1E7A55' });
        if (lv !== 1) { s += `<rect x="120" y="238" width="360" height="92" rx="16" fill="#fff" stroke="#C98A4B" stroke-width="3"/>` + ad1T(100, 290, 'ถาด', { s: 14, th: 1, a: 'end', c: '#6B3E12' });
          tray.forEach((t, j) => { s += `<g data-t="o${j}" class="ad1-tap"><rect x="${140 + j * 112}" y="246" width="96" height="76" rx="12" fill="#FFF6E0" stroke="#E8DDB5" stroke-width="2"/>${bgmTok(t, 188 + j * 112, 284, 66)}</g>`; }); }
        return s; },
      tap(t, st) { if (lv === 1) { if (st.ready) return; const i = +t.slice(1); if (i !== L - 1) return { bad: i < L - 1 ? 'ยังไม่ครบชุด — ดูว่ารูปเริ่มซ้ำตรงไหน' : 'เลยชุดแรกไปแล้ว — รูปถัดไปเริ่มซ้ำตั้งแต่ตำแหน่งไหน' }; st.ready = true; sfx.pop && sfx.pop(5); return; }
        if (st.win) return; const j = +t.slice(1), need = lv === 0 ? seq[blank] : seq[N + st.k];
        if (tray[j] !== need) return { bad: `${bgmTokName(tray[j])}ไม่ใช่ — ชุดที่ซ้ำเรียงอย่างไร` }; sfx.pop && sfx.pop(4 + st.k);
        if (lv === 0) { st.win = true; return; } st.k++; if (st.k === 3) st.win = true; },
      key: st => lv === 1 ? 'q' + (L - 1) : 'o' + tray.indexOf(lv === 0 ? seq[blank] : seq[N + st.k]), solve(st) { st.k = 3; st.ready = true; st.win = true; },
      steps: lv === 1 ? [bvlNum(L, [L - 1, L + 1, 2 * L], 12)] : [], dots: () => [], doneMs: 1800,
      revealMsg: () => u.map(bgmTokName).join(' '), doneMsg: () => `ถูกต้อง! ชุดที่ซ้ำ: ${u.map(bgmTokName).join(' ')}` }; }
});

[[1001, 'c2gStamp', 'รอยบนทราย'], [1002, 'c2gPoly', 'นับด้านรอบรูป'], [1003, 'c2gOval', 'วงกลมหรือวงรี'], [1004, 'c2gDots', 'ต่อจุดเป็นรูปปิด'], [1005, 'c2gPat', 'ทางเดินแบบรูปซ้ำ']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P2C9.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
