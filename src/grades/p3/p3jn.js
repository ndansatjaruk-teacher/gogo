/* =========================================================
   v389 (ผู้ใช้ขอ: เกมเสริมแนวเชาวน์ ป.3 ภาคเรียนที่ 1 · ธีมป่าดิบชื้น)
   แบบฝึกหัดเสริม (เกมเชาวน์) ป.3 บทที่ 1 จำนวนนับไม่เกิน 100,000 (ด่าน 101–106) · Q.addPlay · คำนำหน้า j3 / j3n · ชนิดเกม c3n*
   101 c3nCrate  ลังกล้วยลิง: แตะลังพัน ร้อย สิบ หน่วย ให้ได้ตามจำนวน (มีศูนย์ / บอกเป็นคำอ่าน) → อ่านว่า
   102 c3nPad    กบกระโดดบนใบบัว: เส้นจำนวนทีละ 10,000 / ทีละ 1,000 / กระโดดต่อหลายครั้ง
   103 c3nPlace  หินหลักเลข: แตะเลขโดดที่มีค่าตามที่บอก (เลขซ้ำหลอก) · รูปกระจาย · เรียงบัตรเป็นจำนวนมากที่สุด/น้อยที่สุด
   104 c3nScale  ตาชั่งเลข: ฝั่งไหนมากกว่า · ใบไม้บังเลข แตะทุกเลขที่เป็นไปได้
   105 c3nTree   เรียงจำนวนบนต้นไม้ (ความสูงต้นไม้หลอกตา)
   106 c3nTrack  รอยเท้าเสือ: แตะกฎของแบบรูป แล้วหาจำนวนที่หายไป
   ตัวช่วยกลางของเกมเสริม ป.3 (ใช้ในไฟล์ p3j*.js ทุกบท): j3Bg ฉากป่า · j3Opts ตัวเลือกจำนวนมีจุลภาค · j3Ask ป้ายคำถาม
   ไฟล์นี้อยู่หลัง p3nd.js · ตัวเลขไม่เกิน 100,000
   ========================================================= */
const j3Bg = (o = {}) => `<rect width="600" height="340" fill="#DDF3D4"/><path d="M0 0 H600 V64 Q300 36 0 64Z" fill="#BFE7F7"/>` + (o.trees === false ? '' : jgTree(26, 330, 290) + jgTree(582, 330, 270)) + `<path d="M0 302 Q300 282 600 302 V340 H0Z" fill="#8CC36A"/><path d="M0 320 Q300 304 600 320 V340 H0Z" fill="#76AE55"/>`;
/* ตัวเลือกจำนวน (สตริงมีจุลภาค) ไม่ซ้ำ ไม่ติดลบ ไม่เกิน 100,000 เรียงน้อยไปมาก */
const j3Opts = (ans, cand, n = 4) => { const o = [ans]; [...cand, ans + 1, ans - 1, ans + 10, ans - 10, ans + 100].forEach(v => { if (o.length < n && Number.isInteger(v) && v >= 0 && v <= 100000 && !o.includes(v)) o.push(v); }); return o.sort((a, b) => a - b).map(fmt); };
const j3Num = (ans, cand) => ({ ans: fmt(ans), opts: j3Opts(ans, cand), wide: ans >= 1000 });
const j3Words = (ans, cand) => ({ ans: thaiWords(ans), opts: shuffle([...new Set([ans, ...cand.filter(v => Number.isInteger(v) && v >= 0 && v <= 100000), ans + 100, ans + 1000])].slice(0, 3).map(thaiWords)), wide: true, cls: 'bl-long' });
const j3Card = (t, x, y, w, h, on, inner, o = {}) => `<g${t ? ` data-t="${t}" class="ad1-tap"` : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${on ? '#FFE08A' : o.f || '#FFFDF6'}" stroke="${on ? '#E5A92E' : o.st || '#C9B07A'}" stroke-width="${on ? 4 : 2.5}"/>${inner}</g>`;
const j3Digs = n => String(n).split('').map(Number);
const J3_PL = ['หน่วย', 'สิบ', 'ร้อย', 'พัน', 'หมื่น'];

Object.assign(AD1_GEN, Object.fromEntries(['c3nCrate', 'c3nPad', 'c3nPlace', 'c3nScale', 'c3nTree', 'c3nTrack'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 101 ลังกล้วยลิง */
  c3nCrate(_i, _b, _m, r) { const lv = r.lv || 0; let D;
    if (lv === 0) D = [rnd(1, 9), rnd(1, 9), rnd(1, 9), rnd(1, 9)]; else if (lv === 1) { D = [rnd(1, 9), rnd(1, 9), rnd(1, 9), rnd(1, 9)]; D[rnd(1, 2)] = 0; } else D = [rnd(1, 9), rnd(0, 9), rnd(1, 9), rnd(0, 9)];
    const N = D[0] * 1000 + D[1] * 100 + D[2] * 10 + D[3], COL = ['#C98A4B', '#E0A35A', '#F2C46D', '#FFE08A'], Z = [46, 36, 28, 20], NM = ['พัน', 'ร้อย', 'สิบ', 'หน่วย'];
    const sw = [D[0] * 1000 + D[2] * 100 + D[1] * 10 + D[3], D[0] * 100 + D[1] * 10 + D[2] + D[3] * 1000, N + 1000].filter(v => v !== N);
    return { ready: false, init(st) { st.c = [0, 0, 0, 0]; },
      ask: st => !st.ready ? (lv === 2 ? `ลิงต้องการกล้วย “${thaiWords(N)}” ลูก — แตะลังให้ได้ตามนี้ แล้วแตะ “ตรวจ”` : `ลิงต้องการกล้วย ${fmt(N)} ลูก — แตะลังพัน ร้อย สิบ หน่วย แล้วแตะ “ตรวจ”`) : st.done ? `${fmt(N)} อ่านว่า ${thaiWords(N)}` : lv === 2 ? 'เขียนเป็นตัวเลขได้อย่างไร' : `${fmt(N)} อ่านว่าอย่างไร`,
      hint: st => !st.ready ? `${fmt(N)} = ${D.map((d, i) => `${d} ${NM[i]}`).join(' ')}` : lv === 2 ? 'ดูจำนวนลังแต่ละหลัก หลักที่ไม่มีลังเขียน 0' : 'อ่านจากหลักซ้ายไปขวา หลักที่เป็น 0 ไม่ต้องอ่าน',
      draw(st) { let s = j3Bg() + (lv === 2 ? bhSign(300, 34, 360, `“${thaiWords(N)}”`, { s: 17, th: 1, f: '#fff', st: '#2F7BC0', c: '#1F5F94' }) : qzTag(300, 34, `ต้องการ ${fmt(N)} ลูก`, { s: 19, ...QZ_BLU, w: 230 }));
        NM.forEach((n, j) => { const x = 96 + j * 112, k = st.c[j];
          s += j3Card(st.ready ? '' : 'c' + j, x - 50, 64, 100, 206, false, ad1T(x, 90, n, { s: 16, th: 1, c: '#6B3E12' }) + [...Array(k).keys()].map(i => `<rect class="tx-pop" x="${x - Z[j] / 2 - 8}" y="${226 - i * 15}" width="${Z[j] + 16}" height="14" rx="4" fill="${COL[j]}" stroke="#8A5A2E" stroke-width="2"/>`).join('') + ad1T(x, 262, k, { s: 20, c: '#1F5F94' }));
          if (!st.ready) s += `<g data-t="m${j}" class="ad1-tap"><circle cx="${x}" cy="292" r="16" fill="#8C84A8"/>${ad1T(x, 299, '−', { s: 22, c: '#fff' })}</g>`; });
        if (!st.ready) s += bvlBtn('ok', 486, 200, 94, 52, 'ตรวจ', '#1E9C70', 19);
        return s + p1Art('banana', 532, 140, 56); },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1);
        if (id[0] === 'c') { if (st.c[j] >= 9) return; st.c[j]++; sfx.pop && sfx.pop(j + 2); return; } if (id[0] === 'm') { if (st.c[j] > 0) st.c[j]--; return; }
        if (id === 'ok') { const v = st.c[0] * 1000 + st.c[1] * 100 + st.c[2] * 10 + st.c[3]; if (v !== N) return { bad: `ตอนนี้มี ${fmt(v)} ลูก ยังไม่ใช่ ${fmt(N)}` }; st.ready = true; sfx.pop && sfx.pop(7); } },
      key: st => { const j = st.c.findIndex((v, i) => v !== D[i]); return j < 0 ? 'ok' : st.c[j] < D[j] ? 'c' + j : 'm' + j; }, solve(st) { st.c = D.slice(); st.ready = true; },
      steps: [lv === 2 ? j3Num(N, sw) : j3Words(N, sw)], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(N)} อ่านว่า ${thaiWords(N)}` }; },

  /* 102 กบกระโดดบนใบบัว */
  c3nPad(_i, _b, _m, r) { const lv = r.lv || 0, lo = lv === 1 ? rnd(1, 8) * 10000 : 0, st0 = lv === 1 ? 1000 : 10000, hi = lo + st0 * 10;
    const k = lv === 2 ? rnd(2, 4) : 0, T = lv === 0 ? rnd(1, 9) * 10000 : lv === 1 ? lo + rnd(1, 9) * 1000 : 0;
    const a0 = lv === 2 ? rnd(0, 9 - k) : 0, tgt = lv === 2 ? (a0 + k) * 10000 : T, X = v => 50 + (v - lo) / (hi - lo) * 500;
    return { ready: false, init(st) { st.at = lv === 2 ? a0 * 10000 : lo; },
      ask: st => !st.ready ? (lv === 2 ? `กบอยู่ที่ ${fmt(a0 * 10000)} กระโดดไปข้างหน้าครั้งละ 10,000 จำนวน ${k} ครั้ง — แตะใบบัวที่กบจะไปถึง` : `แตะใบบัว ${fmt(tgt)}`) : st.done ? `${fmt(tgt)} อ่านว่า ${thaiWords(tgt)}` : lv === 0 ? `${fmt(tgt)} อ่านว่าอย่างไร` : lv === 1 ? `จำนวนที่มากกว่า ${fmt(tgt)} อยู่ 1,000 คือ` : 'กบไปถึงจำนวนใด',
      hint: st => !st.ready ? (lv === 1 ? `เส้นนี้เพิ่มทีละ 1,000 เริ่มที่ ${fmt(lo)}` : 'นับทีละ 10,000 จากใบบัวแรก') : 'ดูหลักหมื่นและหลักพัน',
      draw(st) { let s = j3Bg({ trees: false }) + `<path d="M0 160 Q300 140 600 160 V300 H0Z" fill="#6EC6E8"/><path d="M30 230 H570" stroke="#2F7BC0" stroke-width="3"/>`;
        for (let i = 0; i <= 10; i++) { const v = lo + i * st0, x = X(v), on = st.ready && v === tgt, lab = lv === 0 || lv === 2 ? i % 5 === 0 || v === st.at && lv === 2 : i % 5 === 0;
          s += `<g data-t="p${i}" class="ad1-tap"><ellipse cx="${x}" cy="230" rx="23" ry="13" fill="${on ? '#FFE08A' : '#5FAE48'}" stroke="${on ? '#E5A92E' : '#2E7D32'}" stroke-width="2.5"/></g>` + (lab || on ? ad1T(x, 266, fmt(v), { s: 13, c: on ? '#C2185B' : '#1F4E79' }) : ''); }
        const fx = X(st.ready ? tgt : st.at); s += `<g class="tx-pop">${p1Art('frog', fx, 222, 40)}</g>`;
        if (lv === 2 && st.ready) for (let i = 0; i < k; i++) s += `<path d="M${X((a0 + i) * 10000)} 208 Q${X((a0 + i + .5) * 10000)} 168 ${X((a0 + i + 1) * 10000)} 208" fill="none" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/>`;
        return s + qzTag(300, 100, lv === 1 ? `ทีละ 1,000` : 'ทีละ 10,000', { s: 16, ...QZ_BLU, w: 130 }); },
      tap(id, st) { if (st.ready) return; const v = lo + +id.slice(1) * st0; if (v !== tgt) return { bad: `ใบบัวนี้คือ ${fmt(v)} — ${lv === 2 ? 'นับการกระโดดอีกครั้ง' : 'นับทีละช่องจากใบบัวที่มีตัวเลข'}` }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'p' + (tgt - lo) / st0, solve(st) { st.ready = true; },
      steps: [lv === 0 ? j3Words(tgt, [tgt + 10000, tgt / 10]) : lv === 1 ? j3Num(tgt + 1000, [tgt + 100, tgt + 10000, tgt]) : j3Num(tgt, [tgt - 10000, (a0 + k + 1) * 10000, a0 * 10000 + k * 1000])], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(tgt)}` }; },

  /* 103 หินหลักเลข */
  c3nPlace(_i, _b, _m, r) { const lv = r.lv || 0; let D;
    for (;;) { D = [rnd(1, 9), rnd(0, 9), rnd(1, 9), rnd(0, 9), rnd(1, 9)]; if (lv === 2 || D.some((d, i) => D.indexOf(d) !== i && d > 0)) { if (lv !== 2 || new Set(D).size === 5) break; } }
    const N = +D.join(''), rep = D.find((d, i) => D.indexOf(d) !== i && d > 0), want = lv === 2 ? pick(['max', 'min']) : 0;
    const occ = lv < 2 ? D.map((d, i) => d === rep ? i : -1).filter(i => i >= 0) : [0], pIdx = pick(occ), oIdx = occ.find(i => i !== pIdx), val = rep * 10 ** (4 - pIdx), exp = D.map((d, i) => d * 10 ** (4 - i)).filter(Boolean).map(fmt).join(' + ');
    const S = D.slice().sort((a, b) => want === 'max' ? b - a : a - b); if (want === 'min' && S[0] === 0) { const k = S.findIndex(x => x > 0); [S[0], S[k]] = [S[k], S[0]]; } const best = +S.join('');
    return { ready: false, init(st) { st.pick = []; },
      ask: st => lv < 2 ? (!st.ready ? `แตะเลขโดดที่มีค่า ${fmt(val)}` : st.done ? `${fmt(N)} = ${exp}` : lv === 0 ? `เลขโดด ${rep} อีกตัวมีค่าเท่าใด` : 'เขียนในรูปกระจายได้อย่างไร')
        : !st.ready ? `แตะบัตรทีละใบ เรียงเป็นจำนวน${want === 'max' ? 'มากที่สุด' : 'น้อยที่สุด'} (5 หลัก)` : st.done ? `${fmt(best)}` : `จำนวนที่ได้อ่านว่าอย่างไร`,
      hint: st => lv < 2 ? (!st.ready ? `${fmt(val)} → ดูว่าเลข ${rep} อยู่หลักอะไร` : 'ค่า = เลขโดด × ค่าประจำหลัก') : want === 'max' ? 'เลขที่มากที่สุดไว้หลักหมื่น' : 'เลขที่น้อยที่สุด (ที่ไม่ใช่ 0) ไว้หลักหมื่น',
      draw(st) { let s = j3Bg() + `<path d="M60 200 Q300 170 540 200 V250 Q300 228 60 250Z" fill="#6EC6E8"/>`;
        if (lv < 2) { D.forEach((d, i) => { const x = 120 + i * 90, on = st.ready && i === pIdx; s += `<g data-t="d${i}" class="ad1-tap"><ellipse cx="${x}" cy="186" rx="38" ry="30" fill="${on ? '#FFE08A' : '#B8B0A0'}" stroke="${on ? '#E5A92E' : '#6B6257'}" stroke-width="3"/>${ad1T(x, 198, d, { s: 32 })}</g>` + ad1T(x, 132, J3_PL[4 - i], { s: 14, th: 1, c: '#6B3E12' }); });
          if (st.ready) s += qzTag(120 + pIdx * 90, 260, fmt(val), { s: 16, ...QZ_GRN, w: 90 }); return s; }
        D.forEach((d, i) => { const used = st.pick.includes(i); s += `<g data-t="d${i}" class="ad1-tap" opacity="${used ? .3 : 1}"><rect x="${80 + i * 92}" y="80" width="70" height="84" rx="12" fill="#FFF6E0" stroke="#C98A4B" stroke-width="3"/>${ad1T(115 + i * 92, 136, d, { s: 36 })}</g>`; });
        for (let k = 0; k < 5; k++) { const v = st.pick[k]; s += `<rect x="${80 + k * 92}" y="196" width="70" height="84" rx="12" fill="${v != null ? '#DCEBFF' : '#fff'}" stroke="#2F7BC0" stroke-width="2.5" stroke-dasharray="${v != null ? '' : '6 4'}"/>` + (v != null ? ad1T(115 + k * 92, 252, D[v], { s: 36, c: '#1F5F94' }) : '') + ad1T(115 + k * 92, 300, J3_PL[4 - k], { s: 13, th: 1, c: '#6B3E12' }); }
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1);
        if (lv < 2) { if (i === pIdx) { st.ready = true; sfx.pop && sfx.pop(6); return; } return { bad: `เลข ${D[i]} ตัวนี้อยู่หลัก${J3_PL[4 - i]} มีค่า ${fmt(D[i] * 10 ** (4 - i))}` }; }
        if (st.pick.includes(i)) return; const k = st.pick.length, need = S[k], cand = D[i];
        if (cand !== need) { st.pick = []; return { bad: k === 0 && cand === 0 ? 'หลักหมื่นเป็น 0 ไม่ได้ — จะไม่ใช่จำนวน 5 หลัก' : `หลัก${J3_PL[4 - k]}ควรใช้เลขที่${want === 'max' ? 'มาก' : 'น้อย'}ที่สุดที่เหลือ — เริ่มใหม่` }; }
        st.pick.push(i); sfx.pop && sfx.pop(k + 3); if (st.pick.length === 5) st.ready = true; },
      key: st => lv < 2 ? 'd' + pIdx : 'd' + D.findIndex((d, i) => d === S[st.pick.length] && !st.pick.includes(i)), solve(st) { st.pick = S.map(v => D.indexOf(v)); st.ready = true; },
      steps: lv === 0 ? [(() => { const v2 = rep * 10 ** (4 - oIdx); return j3Num(v2, [val, rep, v2 * 10 <= 100000 ? v2 * 10 : v2 / 10]); })()] : lv === 1 ? [{ ans: exp, opts: shuffle([exp, D.map((d, i) => i === 4 ? d : d * 10 ** (3 - i)).filter(Boolean).map(fmt).join(' + '), D.join(' + ')]), wide: true, cls: 'bl-long' }] : [j3Words(best, [+S.slice().reverse().join('') || best + 1, best + 1000])],
      dots: () => [], doneMsg: () => lv < 2 ? `ถูกต้อง! ${fmt(N)} = ${exp}` : `ถูกต้อง! ${fmt(best)} อ่านว่า ${thaiWords(best)}` }; },

  /* 104 ตาชั่งเลข */
  c3nScale(_i, _b, _m, r) { const lv = r.lv || 0; let A, B, hid = -1, ok = [], tilt;
    if (lv === 0) { A = rnd(10, 99) * 1000 + rnd(0, 999); B = A + pick([-1, 1]) * pick([10, 100, 1000, 9]); }
    else { for (;;) { A = rnd(10, 98) * 1000 + rnd(100, 999); const dA = j3Digs(A); hid = 1 + (lv === 2 ? 1 : 0); B = A + pick([-1, 1]) * rnd(200, 2500); if (B < 10000 || B > 99999) continue; const dB = j3Digs(B);
        ok = [...Array(10).keys()].filter(d => { const t = dA.slice(); t[hid] = d; const v = +t.join(''); return v > B; }); if (ok.length >= 2 && ok.length <= 8 && dA[0] === dB[0] && (hid < 2 || dA[1] === dB[1])) break; } }
    const L = j3Digs(A), big = A > B ? 'L' : 'R', sign = A > B ? '>' : '<';
    return { ready: false, init(st) { st.on = []; },
      ask: st => lv === 0 ? (!st.ready ? 'ฝั่งไหนเป็นจำนวนที่มากกว่า (แตะจาน)' : st.done ? `${fmt(A)} ${sign} ${fmt(B)}` : 'เติมเครื่องหมาย') : st.win ? 'ถูกต้อง!' : `ใบไม้บังเลขโดด — แตะทุกเลขที่ทำให้ซ้ายมากกว่าขวา (${st.on.length}/${ok.length})`,
      hint: () => 'เทียบจากหลักซ้ายสุด หลักไหนต่างกัน หลักนั้นตัดสิน',
      draw(st) { const t = lv === 0 ? (st.ready ? (big === 'L' ? -7 : 7) : 0) : -7; let s = j3Bg() + `<g transform="translate(0 ${lv ? -44 : 0})"><path d="M300 200 L270 292 H330Z" fill="#8A5A2E"/><circle cx="300" cy="200" r="9" fill="#6B3E12"/><g transform="rotate(${t} 300 200)"><rect x="60" y="196" width="480" height="10" rx="5" fill="#C98A4B"/>`;
        const pan = (x, txt, id) => `<g${id ? ` data-t="${id}" class="ad1-tap"` : ''}><path d="M${x - 90} 206 L${x - 70} 236 H${x + 70} L${x + 90} 206" fill="#E8C48F" stroke="#8A5A2E" stroke-width="2.5"/><rect x="${x - 92}" y="140" width="184" height="56" rx="12" fill="#fff" stroke="#C98A4B" stroke-width="3"/>${ad1T(x, 178, txt, { s: 28 })}</g>`;
        const lt = lv === 0 ? fmt(A) : fmt(A).replace(/\d/g, (d, k) => { const di = fmt(A).slice(0, k).replace(/,/g, '').length; return di === hid ? '□' : d; });
        s += pan(160, lt, lv === 0 && !st.ready ? 'L' : '') + pan(440, fmt(B), lv === 0 && !st.ready ? 'R' : '') + '</g></g>';
        if (lv > 0) {
          for (let d = 0; d < 10; d++) { const on = st.on.includes(d) || st.win && ok.includes(d); s += j3Card('g' + d, 52 + d * 50, 258, 44, 42, on, ad1T(74 + d * 50, 287, d, { s: 22 })); } }
        return s; },
      tap(id, st) { if (lv === 0) { if (st.ready) return; if (id !== big) return { bad: 'เทียบหลักซ้ายสุดที่ไม่เท่ากันอีกครั้ง' }; st.ready = true; sfx.pop && sfx.pop(5); return; }
        if (st.win) return; const d = +id.slice(1); if (st.on.includes(d)) return; if (!ok.includes(d)) { const t = L.slice(); t[hid] = d; return { bad: `ถ้าเป็น ${d} จะได้ ${fmt(+t.join(''))} ซึ่ง${+t.join('') === B ? 'เท่ากับ' : 'น้อยกว่า'} ${fmt(B)}` }; }
        st.on.push(d); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === ok.length) st.win = true; },
      key: st => lv === 0 ? big : 'g' + ok.find(d => !st.on.includes(d)), solve(st) { st.on = ok.slice(); lv === 0 ? st.ready = true : st.win = true; },
      steps: lv === 0 ? [{ ans: sign, opts: ['>', '<', '='], wide: false }] : [], dots: () => [], doneMs: 1800, revealMsg: () => ok.join(' '), doneMsg: () => lv === 0 ? `ถูกต้อง! ${fmt(A)} ${sign} ${fmt(B)}` : `ถูกต้อง! เลขที่ใช้ได้: ${ok.join(' ')}` }; },

  /* 105 เรียงจำนวนบนต้นไม้ */
  c3nTree(_i, _b, _m, r) { const lv = r.lv || 0, base = rnd(11, 89) * 1000; let V = [];
    while (V.length < 4) { const v = lv === 2 ? base + rnd(0, 999) : rnd(10, 99) * 1000 + rnd(0, 999); if (!V.includes(v)) V.push(v); }
    const asc = lv !== 1, ord = [0, 1, 2, 3].sort((a, b) => asc ? V[a] - V[b] : V[b] - V[a]), H = shuffle([150, 190, 230, 260]);
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.win ? 'ถูกต้อง!' : `แตะจำนวนเรียงจาก${asc ? 'น้อยไปมาก' : 'มากไปน้อย'} (${st.on.length}/4) — ความสูงต้นไม้ไม่เกี่ยว!`,
      hint: () => 'เทียบหลักหมื่น ถ้าเท่ากันเทียบหลักพัน ร้อย สิบ หน่วย',
      draw(st) { let s = j3Bg({ trees: false }); V.forEach((v, j) => { const x = 90 + j * 140, h = H[j], rk = st.on.indexOf(j), on = rk >= 0 || st.win;
          s += jgTree(x, 300, h) + `<g data-t="t${j}" class="ad1-tap"><rect x="${x - 58}" y="${300 - h * .55}" width="116" height="40" rx="10" fill="${on ? '#FFE08A' : '#FFFDF6'}" stroke="${on ? '#E5A92E' : '#8A5A2E'}" stroke-width="3"/>${ad1T(x, 300 - h * .55 + 28, fmt(v), { s: 20 })}</g>` + (on ? qzTag(x, 322, `${(rk >= 0 ? rk : ord.indexOf(j)) + 1}`, { s: 15, ...QZ_GRN, w: 34 }) : ''); });
        return s; },
      tap(id, st) { if (st.win) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (j !== ord[st.on.length]) return { bad: `${fmt(V[j])} ยังไม่ใช่ตัวถัดไป — ยังมีจำนวนที่${asc ? 'น้อย' : 'มาก'}กว่านี้` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === 4) st.win = true; },
      key: st => 't' + ord[st.on.length], solve(st) { st.on = ord.slice(); st.win = true; }, steps: [], dots: () => [], doneMs: 1800, revealMsg: () => ord.map(j => fmt(V[j])).join(', '), doneMsg: () => `ถูกต้อง! ${ord.map(j => fmt(V[j])).join(asc ? ' < ' : ' > ')}` }; },

  /* 106 รอยเท้าเสือ */
  c3nTrack(_i, _b, _m, r) { const lv = r.lv || 0, d = lv === 0 ? pick([100, 1000]) : lv === 1 ? -pick([50, 500, 5000]) : pick([250, 2500, 5000]), n = 6;
    let a0 = lv === 1 ? rnd(40, 90) * 1000 : rnd(1, 40) * 1000 + (Math.abs(d) < 1000 ? rnd(0, 9) * 100 : 0); if (lv === 1 && a0 + d * 5 < 0) a0 = 90000;
    const S = [...Array(n).keys()].map(i => a0 + d * i), miss = lv === 2 ? [3, 5] : [rnd(2, 5)], R = shuffle([d, d / 10, d * 10].filter(v => Math.abs(v) >= 10).concat([-d])).slice(0, 3); if (!R.includes(d)) R[0] = d;
    const lab = v => (v > 0 ? '+' : '−') + fmt(Math.abs(v));
    return { ready: false, init(st) { },
      ask: st => !st.ready ? 'รอยเท้าเสือเปลี่ยนไปเท่า ๆ กัน — แตะกฎของแบบรูป' : st.done ? `กฎ ${lab(d)}` : `จำนวนในรอยเท้าที่ ${miss[st.step] + 1} คืออะไร`,
      hint: st => !st.ready ? `ดู ${fmt(S[0])} → ${fmt(S[1])}` : `${fmt(S[miss[st.step] - 1])} ${lab(d)}`,
      draw(st) { let s = j3Bg(); S.forEach((v, i) => { const x = 66 + i * 88, y = 170 - (i % 2) * 40, hid = miss.includes(i) && !(st.done || miss.indexOf(i) < st.step);
          s += `<ellipse cx="${x}" cy="${y}" rx="40" ry="28" fill="${hid ? '#fff' : '#E9D3A8'}" stroke="#8A5A2E" stroke-width="2.5" ${hid ? 'stroke-dasharray="6 4"' : ''}/>` + ad1T(x, y + 6, hid ? '?' : fmt(v), { s: 16, c: hid ? '#E5487A' : '#2B2550' }) + [-14, 0, 14].map(dx => `<circle cx="${x + dx}" cy="${y - 34}" r="5" fill="#C9A97A"/>`).join('');
          if (i && st.ready) s += ad1T(x - 44, 228, lab(d), { s: 14, th: 1, c: '#1E7A55' }) + `<path d="M${x - 80} 210 Q${x - 44} 196 ${x - 8} 210" fill="none" stroke="#1E9C70" stroke-width="2"/>`; });
        if (!st.ready) R.forEach((v, j) => { s += j3Card('r' + j, 120 + j * 130, 250, 110, 46, false, ad1T(175 + j * 130, 281, lab(v), { s: 20, c: '#1F5F94' })); });
        return s; },
      tap(id, st) { if (st.ready) return; const v = R[+id.slice(1)]; if (v !== d) return { bad: `${fmt(S[0])} ${lab(v)} = ${fmt(S[0] + v)} ไม่ใช่ ${fmt(S[1])}` }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'r' + R.indexOf(d), solve(st) { st.ready = true; },
      steps: miss.map(i => j3Num(S[i], [S[i] + d, S[i] - d, S[i] + d * 10].filter(v => v !== S[i]))), dots: () => [], doneMsg: () => `ถูกต้อง! ${S.map(fmt).join(', ')}` }; }
});

[[101, 'c3nCrate', 'ลังกล้วยลิง'], [102, 'c3nPad', 'กบกระโดดบนใบบัว'], [103, 'c3nPlace', 'หินหลักเลข'], [104, 'c3nScale', 'ตาชั่งเลข'], [105, 'c3nTree', 'เรียงจำนวนบนต้นไม้'], [106, 'c3nTrack', 'รอยเท้าเสือ']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P3C1.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
