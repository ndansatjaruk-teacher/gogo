/* =========================================================
   v396 (ผู้ใช้ขอ): แบบฝึกหัดเสริม ป.1 ที่เพิ่มใหม่ — prefix rv · ใช้โครง Q.addPlay ของ p1ax.js (ลงทะเบียนใน AD1_GAMES / AD1_GEN)
   ด่าน 10 เรียงลำดับ 0–10   rvStair  “บันไดกระต่าย”: แตะการ์ดเลขเรียงทีละใบ แต่ละใบกลายเป็นหอคอยลูกบาศก์สูงเท่าเลขนั้น เรียงครบได้บันไดให้กระต่ายปีน
                              รอบ 1 น้อยไปมาก 4 ใบ (การ์ดมีจุดช่วยนับ) · รอบ 2 มากไปน้อย 4 ใบ · รอบ 3 เลข 5 ใบ มี 0 ได้ การ์ดมีแต่ตัวเลข
   ด่าน 21 การรวม (บทที่ 2) rvGather “เทรวมแล้วนับ”: แตะภาชนะเล็กทีละใบ ของบินลงภาชนะใหญ่ แล้วนับรวมทั้งหมด
                              รอบ 1 ของชนิดเดียวกัน ต้องแตะนับทีละชิ้นจนครบ (ขึ้นเลข 1, 2, 3 …) · รอบ 2 นับเอง · รอบ 3 ของต่างชนิด (แอปเปิลกับส้ม → ผลไม้ทั้งหมด)
   ตอบ / แตะผิด = ctx.check(false) + ติดเลขนับช่วย · สุ่มใหม่ทุกครั้ง · ไฟล์นี้อยู่หลัง p1sx.js ก่อน app/lessons.js
   ========================================================= */
const RV_K = '#3A3366';
const RV_CUBE = ['#F25C6B', '#FFB347', '#FFD23F', '#6FCF7F', '#5AAEF2', '#8E7CF0', '#F28DC0', '#4CC4B4', '#E8875A', '#7FB8F0'];
/* หอคอยลูกบาศก์ n ชิ้น ฐานกลาง (cx, by) */
const rvTower = (cx, by, n, s = 14, col = '#5AAEF2') => Array.from({ length: n }, (_, i) => `<rect x="${cx - s / 2}" y="${by - (i + 1) * s}" width="${s}" height="${s - 1}" rx="2.5" fill="${col}" stroke="${RV_K}" stroke-width="1.4"/>`).join('');
/* จุดช่วยนับบนการ์ด: 2 แถว แถวละ 5 */
const rvDots = (cx, cy, n, col) => Array.from({ length: n }, (_, i) => `<circle cx="${cx - 24 + (i % 5) * 12}" cy="${cy + Math.floor(i / 5) * 12}" r="4.4" fill="${col}"/>`).join('');

Object.assign(AD1_GEN, {
  rvStair: i => [i, 0, i % 3],
  rvGather: i => { const lv = i % 3; let a, b; do { a = rnd(2, 5); b = rnd(2, Math.min(5, 10 - a)); } while (lv < 2 && a === b); return [a, b, lv]; }
});

Object.assign(AD1_GAMES, {
  /* ด่าน 10 บันไดกระต่าย */
  rvStair(_i, _b, _m, r) { const lv = r.lv || 0, K = lv === 2 ? 5 : 4, asc = lv !== 1;
    let V; do { V = shuffle(range(lv === 2 ? 0 : 1, 10)).slice(0, K); } while (Math.max(...V) - Math.min(...V) < K + 1);
    const ORD = V.map((_, i) => i).sort((p, q) => asc ? V[p] - V[q] : V[q] - V[p]), col = i => RV_CUBE[(V[i] + 3) % RV_CUBE.length];
    const SX = j => 300 - (K - 1) * 46 + j * 92, CX = i => 300 - (K - 1) * 56 + i * 112, BY = 222, CY = 288;
    const card = (i, hot) => { const x = CX(i); return `<rect x="${x - 44}" y="${CY - 40}" width="88" height="84" rx="14" fill="#FFFDF8" stroke="${col(i)}" stroke-width="3.2"/>` + ad1T(x, lv === 2 ? CY + 14 : CY + 2, V[i], { s: lv === 2 ? 40 : 32 }) + (lv === 2 ? '' : rvDots(x, CY + 18, V[i], col(i))) + (hot ? rhGlow(x - 48, CY - 44, 96, 92) : ''); };
    return { ready: false, init(st) { st.k = 0; st.last = -1; st.bad = -1; },
      ask: st => st.k < K ? `สร้างบันไดให้กระต่าย: เรียงจาก${asc ? 'น้อยไปมาก' : 'มากไปน้อย'} แตะการ์ดที่${asc ? 'น้อย' : 'มาก'}ที่สุดที่เหลือ (${st.k} / ${K})` : 'บันไดเสร็จแล้ว กระต่ายปีนได้!',
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูเส้นจำนวนด้านบน การ์ดที่เหลือ เลขที่อยู่${asc ? 'ซ้ายสุดน้อยที่สุด' : 'ขวาสุดมากที่สุด'} วางต่อเป็นขั้นถัดไป (การ์ดที่ควรแตะมีแสงกะพริบ)` : `หาเลขที่${asc ? 'น้อย' : 'มาก'}ที่สุดในการ์ดที่ยังเหลือ${lv === 2 ? '' : ' นับจุดบนการ์ดช่วยได้'}`,
      draw(st) { let s = p1Sky({ ground: 226, gc: '#D8EFC4', gc2: '#C4E5AC' });
        s += `<rect x="${SX(0) - 50}" y="${BY}" width="${(K - 1) * 92 + 100}" height="8" rx="4" fill="#A87140"/>`;
        for (let j = 0; j < K; j++) { if (j < st.k) { const i = ORD[j], t = rvTower(SX(j), BY, V[i], 14, col(i)) + ad1T(SX(j), BY - V[i] * 14 - 8, V[i], { s: 18, c: col(i) === '#FFD23F' ? '#B08400' : col(i) });
            s += i === st.last ? `<g class="sx-fly" style="--fx:${CX(i) - SX(j)}px;--fy:${CY - BY + 10}px">${t}</g>` : t; }
          else s += `<rect x="${SX(j) - 20}" y="${BY - 38}" width="40" height="36" rx="8" fill="none" stroke="#B9B1D3" stroke-width="2" stroke-dasharray="6 5"/>` + ad1T(SX(j), BY - 13, `${j + 1}`, { s: 16, c: '#B9B1D3' }); }
        s += ad1T(SX(0) - 26, BY - 6, asc ? 'น้อย' : 'มาก', { s: 13, c: '#8E86B5', th: 1, a: 'end' }) + ad1T(SX(K - 1) + 26, BY - 6, asc ? 'มาก' : 'น้อย', { s: 13, c: '#8E86B5', th: 1, a: 'start' });
        if (st.k >= K) { const top = asc ? K - 1 : 0; s += `<g class="tx-pop">${p1Art('rabbit', SX(top), BY - V[ORD[top]] * 14 - 24, 58)}</g>`; }
        else s += p1Move('p1-breathe', p1Art('rabbit', asc ? SX(0) - 84 : SX(K - 1) + 84, BY, 58), -1);
        V.forEach((v, i) => { if (ORD.indexOf(i) < st.k) return; const hot = st.help && st.wrong >= 2 && i === ORD[st.k]; s += `<g data-t="k${i}" class="ad1-tap">${i === st.bad ? `<rect x="${CX(i) - 48}" y="${CY - 44}" width="96" height="92" rx="16" fill="#FDE4E7"/>` : ''}${p1Move('p1-bob', card(i, hot), -i * .4)}</g>`; });
        if (st.help && st.k < K) { const lx = v => 160 + v * 28; s += `<rect x="136" y="6" width="328" height="54" rx="14" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/><line x1="${lx(0)}" y1="28" x2="${lx(10)}" y2="28" stroke="#5E5883" stroke-width="2.2"/>` +
          range(0, 10).map(v => `<line x1="${lx(v)}" y1="23" x2="${lx(v)}" y2="33" stroke="#5E5883" stroke-width="1.6"/>` + ad1T(lx(v), 52, v, { s: 12, c: V.includes(v) ? '#E04D5E' : '#9C97B6' }) + (V.includes(v) ? `<circle cx="${lx(v)}" cy="28" r="5.5" fill="${ORD.indexOf(V.indexOf(v)) < st.k ? '#2FBF8C' : '#E04D5E'}"/>` : '')).join(''); }
        st.last = -1; st.bad = -1; return s; },
      tap(t, st) { if (st.k >= K) return; const i = +t.slice(1); if (ORD.indexOf(i) < st.k) return; if (i !== ORD[st.k]) { st.bad = i; return { bad: `${V[i]} ยังไม่ใช่เลขที่${asc ? 'น้อย' : 'มาก'}ที่สุดที่เหลือ` }; }
        st.last = i; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === K) st.win = true; },
      solve(st) { st.k = K; }, key: st => 'k' + ORD[st.k], steps: [], dots: () => [], doneMs: 2000,
      revealMsg: () => ORD.map(i => V[i]).join(asc ? ' < ' : ' > '), doneMsg: () => `เรียงถูกต้อง! ${ORD.map(i => V[i]).join(asc ? ' < ' : ' > ')} เรียงจาก${asc ? 'น้อยไปมาก' : 'มากไปน้อย'}` }; },

  /* ด่าน 21 เทรวมแล้วนับ */
  rvGather(a, b, _m, r) { const lv = r.lv || 0, s = a + b;
    const T = lv === 2 ? pick([{ e: ['apple', 'orange'], n: ['แอปเปิล', 'ส้ม'], tot: 'ผลไม้', u: 'ผล', c: 'basket', cn: 'ตะกร้า' }, { e: ['duck', 'hen'], n: ['เป็ด', 'ไก่'], tot: 'เป็ดและไก่', u: 'ตัว', c: 'pen', cn: 'คอก' }, { e: ['donut', 'cupcake'], n: ['โดนัท', 'คัพเค้ก'], tot: 'ขนม', u: 'ชิ้น', c: 'box', cn: 'กล่อง' }])
      : pick([{ e: ['strawberry', 'strawberry'], tot: 'สตรอว์เบอร์รี', u: 'ผล', c: 'basket', cn: 'ตะกร้า' }, { e: ['cookie', 'cookie'], tot: 'คุกกี้', u: 'ชิ้น', c: 'box', cn: 'กล่อง' }, { e: ['chick', 'chick'], tot: 'ลูกไก่', u: 'ตัว', c: 'pen', cn: 'คอก' }, { e: ['egg', 'egg'], tot: 'ไข่', u: 'ฟอง', c: 'basket', cn: 'ตะกร้า' }]);
    const XA = 130, XB = 470, SZ = 44;
    const small = (cx, n, j) => { const r1 = n <= 3 ? [n] : [3, n - 3]; return range(0, r1[0] - 1).map(k => [cx + (k - (r1[0] - 1) / 2) * 52, r1.length > 1 ? 146 : 168]).concat(r1.length > 1 ? range(0, r1[1] - 1).map(k => [cx + (k - (r1[1] - 1) / 2) * 52, 188]) : []); };
    const PA = small(XA, a), PB = small(XB, b), big = range(0, s - 1).map(i => { const rows = s <= 5 ? [s] : [Math.ceil(s / 2), Math.floor(s / 2)], r0 = i < rows[0] ? 0 : 1, k = r0 ? i - rows[0] : i, n = rows[r0]; return [300 + (k - (n - 1) / 2) * 62, rows.length > 1 ? 268 + r0 * 60 : 302]; });
    const ITEM = (i, x, y) => p1Art(T.e[i < a ? 0 : 1], x, y, T.e[i < a ? 0 : 1] === 'chick' || T.e[i < a ? 0 : 1] === 'duck' || T.e[i < a ? 0 : 1] === 'hen' ? 48 : SZ);
    const cont = (cx, by, w, hh, fade) => { const op = fade ? ' opacity=".45"' : '';
      if (T.c === 'basket') return `<g${op}><path d="M${cx - w / 2} ${by - hh} L${cx + w / 2} ${by - hh} L${cx + w / 2 - 16} ${by} L${cx - w / 2 + 16} ${by} Z" fill="#E7B676" stroke="#9A6A3A" stroke-width="3" stroke-linejoin="round"/>` + range(1, 3).map(k => `<path d="M${cx - w / 2 + 6 + k * 2} ${by - hh + k * hh / 4} H${cx + w / 2 - 6 - k * 2}" stroke="#C98F5A" stroke-width="2"/>`).join('') + `<rect x="${cx - w / 2 - 6}" y="${by - hh - 8}" width="${w + 12}" height="12" rx="6" fill="#D49A5C" stroke="#9A6A3A" stroke-width="2.5"/></g>`;
      if (T.c === 'box') return `<g${op}><rect x="${cx - w / 2}" y="${by - hh}" width="${w}" height="${hh}" rx="8" fill="#F6D7A8" stroke="#B07A3E" stroke-width="3"/><path d="M${cx - w / 2} ${by - hh + 14} H${cx + w / 2}" stroke="#E0B676" stroke-width="2.5"/></g>`;
      return `<g${op}><ellipse cx="${cx}" cy="${by - 6}" rx="${w / 2}" ry="12" fill="#E6D3A8"/>` + range(0, 6).map(k => `<rect x="${cx - w / 2 + k * (w - 8) / 6}" y="${by - hh}" width="8" height="${hh}" rx="3" fill="#C98F5A" stroke="#8A5A34" stroke-width="1.6"/>`).join('') + `<path d="M${cx - w / 2} ${by - hh + 14} H${cx + w / 2} M${cx - w / 2} ${by - 22} H${cx + w / 2}" stroke="#A87140" stroke-width="5"/></g>`; };
    return { ready: false, init(st) { st.pA = false; st.pB = false; st.cnt = []; st.fly = ''; },
      ask: st => !(st.pA && st.pB) ? (lv === 2 ? `${T.cn}ซ้ายมี${T.n[0]} ${T.cn}ขวามี${T.n[1]} แตะ${T.cn}ทีละใบ เทรวมกันใน${T.cn}ใหญ่` : `แตะ${T.cn}ทีละใบ เท${T.tot}รวมกันใน${T.cn}ใหญ่`)
        : !st.ready ? `แตะ${T.tot}ใน${T.cn}ใหญ่ทีละ 1 ${T.u} นับรวมทั้งหมด (นับแล้ว ${st.cnt.filter(Boolean).length})` : `รวมกันแล้ว มี${T.tot}ทั้งหมดกี่${T.u}`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: นับ${lv === 2 ? T.n[0] : 'กลุ่มแรก'}ได้ ${a} แล้วนับต่อ${lv === 2 ? T.n[1] : 'อีกกลุ่ม'}ทีละ 1 ไปอีก ${b} ครั้ง → ${range(a + 1, s).join(', ')}` : `นับ${T.tot}ใน${T.cn}ใหญ่ทีละ 1 ${T.u} ดูเลขที่ติดไว้ให้`,
      draw(st) { let g = p1Sky({ ground: 236 });
        g += cont(XA, 196, 210, 96, st.pA) + cont(XB, 196, 210, 96, st.pB) + cont(300, 338, 400, 118);
        if (!st.pA) g += `<g data-t="pA" class="ad1-tap${st.pB ? ' sx-pulse' : ''}"><rect x="${XA - 108}" y="90" width="216" height="110" fill="transparent"/>${PA.map(([x, y], i) => ITEM(i, x, y)).join('')}</g>`;
        if (!st.pB) g += `<g data-t="pB" class="ad1-tap${st.pA ? ' sx-pulse' : ''}"><rect x="${XB - 108}" y="90" width="216" height="110" fill="transparent"/>${PB.map(([x, y], i) => ITEM(a + i, x, y)).join('')}</g>`;
        if (lv === 0) g += ad1T(XA, 80, `${a} ${T.u}`, { s: 18, c: '#E5487A', th: 1 }) + ad1T(XB, 80, `${b} ${T.u}`, { s: 18, c: '#2F7BD0', th: 1 });
        else if (lv === 2) g += ad1T(XA, 80, T.n[0], { s: 17, c: '#E5487A', th: 1 }) + ad1T(XB, 80, T.n[1], { s: 17, c: '#2F7BD0', th: 1 });
        if (!st.pA || !st.pB) g += ad1T(300, 140, 'แตะเพื่อเท', { s: 15, c: '#8E7CF0', th: 1 }) + `<path d="M240 150 Q300 170 272 212 M360 150 Q300 170 328 212" stroke="#8E7CF0" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/>`;
        big.forEach(([x, y], i) => { const inA = i < a; if (inA ? !st.pA : !st.pB) return; const from = inA ? PA[i] : PB[i - a], it = `<g data-t="c${i}" class="${st.pA && st.pB ? 'ad1-tap' : ''}">${ITEM(i, x, y)}</g>`;
          g += st.fly === (inA ? 'A' : 'B') ? `<g class="sx-fly" style="--fx:${from[0] - x}px;--fy:${from[1] - y}px;animation-delay:${((inA ? i : i - a) * .07).toFixed(2)}s">${it}</g>` : it;
          if (st.cnt[i] && !st.help) g += `<g class="ad1-new"><circle cx="${x}" cy="${y - 50}" r="13" fill="#8E7CF0" stroke="#fff" stroke-width="2.5"/>${ad1T(x, y - 44, st.cnt[i], { s: 15, c: '#fff' })}</g>`; });
        if (st.done) g += `<g class="tx-pop">${ad1Bubble(300, 40, 250, `${a} รวมกับ ${b} เป็น ${s}`)}</g>`;
        st.fly = ''; return g; },
      tap(t, st) { if (t === 'pA' || t === 'pB') { const k = t[1]; if (st['p' + k]) return; st['p' + k] = true; st.fly = k; sfx.pop && sfx.pop(k === 'A' ? 2 : 4); if (st.pA && st.pB && lv > 0) st.ready = true; return; }
        if (t[0] !== 'c' || !(st.pA && st.pB)) return; const i = +t.slice(1); if (st.cnt[i]) return; st.cnt[i] = st.cnt.filter(Boolean).length + 1; sfx.pop && sfx.pop(st.cnt[i]); if (st.cnt.filter(Boolean).length === s) st.ready = true; },
      key: st => !st.pA ? 'pA' : !st.pB ? 'pB' : 'c' + range(0, s - 1).find(i => !st.cnt[i]),
      solve(st) { st.pA = st.pB = true; st.ready = true; },
      steps: [{ ans: s }], dots: st => st.pA && st.pB ? big.map(([x, y]) => [x, y - 32]) : [], doneMs: 1600,
      revealMsg: () => `${a} รวมกับ ${b} เป็น ${s}`, doneMsg: () => `ถูกต้อง! ${a} รวมกับ ${b} เป็น ${s} มี${T.tot}ทั้งหมด ${s} ${T.u}` }; }
});
