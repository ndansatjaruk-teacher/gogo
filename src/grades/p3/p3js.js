/* =========================================================
   v392 แบบฝึกหัดเสริม (เกมเชาวน์) ป.3 บทที่ 4 รูปเรขาคณิต · แกนสมมาตร (ด่าน 1221–1224) · ธีมป่าดิบชื้น · Q.addPlay · คำนำหน้า j3s · ชนิดเกม c3s*
   1221 c3sMirror  วางกระจก: แตะเส้นที่เป็นแกนสมมาตร · แตะทุกรูปที่มีแกนสมมาตร · พับดูว่าเส้นประเป็นแกนสมมาตรไหม
   1222 c3sMulti   แตะแกนสมมาตรให้ครบทุกเส้น (มีเส้นหลอก) — สี่เหลี่ยมผืนผ้า สี่เหลี่ยมจัตุรัส สามเหลี่ยมด้านเท่า → มีกี่แกน
   1223 c3sHalf    ระบายอีกครึ่งบนตารางให้สมมาตรกับเส้นสีแดง (แนวตั้ง / แนวนอน / ตารางใหญ่)
   1224 c3sFold    พับกระดาษแล้วตัด คลี่ออกมาได้รูปไหน (รอยตัดที่ขอบพับ / รูกลาง / พับสองทบ)
   ไฟล์นี้อยู่หลัง p3sd.js
   ========================================================= */
const J3S_SH = { /* รูปในกรอบ −50..50 · ax: V แกนตั้ง H แกนนอน · '' ไม่มี */
  house: [[[0, -46], [42, -8], [42, 44], [-42, 44], [-42, -8]], 'V', 'บ้าน'], tree: [[[0, -48], [32, 0], [14, 0], [40, 42], [-40, 42], [-14, 0], [-32, 0]], 'V', 'ต้นสน'],
  cup: [[[-40, -40], [40, -40], [24, 40], [-24, 40]], 'V', 'ถ้วย'], arrow: [[[-46, -12], [10, -12], [10, -34], [46, 0], [10, 34], [10, 12], [-46, 12]], 'H', 'ลูกศร'],
  fish: [[[-46, -26], [-22, 0], [-46, 26], [-30, 0]], 'H', 'หาง'], boat: [[[-44, -20], [44, -20], [30, 20], [-30, 20]], 'V', 'เรือ'],
  L: [[[-40, -46], [-14, -46], [-14, 20], [40, 20], [40, 46], [-40, 46]], '', 'ตัวแอล'], flag: [[[-34, -46], [-24, -46], [40, -26], [-24, -6], [-24, 46], [-34, 46]], '', 'ธง'],
  bolt: [[[-8, -48], [30, -48], [6, -6], [30, -6], [-22, 48], [-4, 6], [-30, 6]], '', 'สายฟ้า'], quad: [[[-40, -28], [34, -44], [46, 34], [-28, 40]], '', 'สี่เหลี่ยมเบี้ยว'] };
J3S_SH.fish[0] = [[-46, -30], [-6, -6], [20, -24], [46, 0], [20, 24], [-6, 6], [-46, 30], [-30, 0]];
const j3sPoly = (k, cx, cy, sc, o = {}) => `<polygon points="${J3S_SH[k][0].map(([x, y]) => `${(cx + x * sc * (o.mx ? -1 : 1)).toFixed(1)} ${(cy + y * sc).toFixed(1)}`).join(' ')}" fill="${o.f || '#7BC67E'}" stroke="${o.st || '#2E7D32'}" stroke-width="${o.w || 3}" stroke-linejoin="round" ${o.ex || ''}/>`;
/* เส้นแกน: แตะที่ปุ่มกลมปลายเส้น (เส้นตัดกันกลางรูป แตะตรงกลางจะกำกวม) */
const j3sLine = (id, x1, y1, x2, y2, st) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${st === 'ok' ? '#1E9C70' : st === 'on' ? '#E5487A' : '#7C74A6'}" stroke-width="${st === 'ok' ? 6 : 4}" stroke-dasharray="${st === 'ok' ? '' : '10 7'}" stroke-linecap="round"/>` + (id ? `<g data-t="${id}" class="ad1-tap"><circle cx="${x1}" cy="${y1}" r="17" fill="#fff" stroke="#7C74A6" stroke-width="3"/><circle cx="${x1}" cy="${y1}" r="6" fill="#7C74A6"/></g>` : st === 'ok' ? `<circle cx="${x1}" cy="${y1}" r="12" fill="#1E9C70"/>` : '');

Object.assign(AD1_GEN, Object.fromEntries(['c3sMirror', 'c3sMulti', 'c3sHalf', 'c3sFold'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1221 วางกระจก */
  c3sMirror(_i, _b, _m, r) { const lv = r.lv || 0, SYM = Object.keys(J3S_SH).filter(k => J3S_SH[k][1]), ASY = Object.keys(J3S_SH).filter(k => !J3S_SH[k][1]), col = pick(['#7BC67E', '#FFB534', '#B79CF2', '#6EC6F0']);
    const k0 = pick(SYM), L3 = shuffle(['V', 'H', 'D']), C6 = lv === 1 ? shuffle([...shuffle(SYM).slice(0, 3), ...shuffle(ASY).slice(0, 3)]) : [], R6 = C6.map((k, j) => J3S_SH[k][1] ? j : -1).filter(j => j >= 0);
    const k2 = pick([...SYM, ...ASY]), yes2 = J3S_SH[k2][1] === 'V';
    const LN = { V: [300, 40, 300, 300], H: [160, 170, 440, 170], D: [190, 60, 410, 280] };
    return { ready: false, init(st) { st.on = []; st.f = 0; },
      ask: st => lv === 0 ? (!st.ready ? 'วางกระจกตรงไหน รูปจึงเหมือนเดิมทั้งสองข้าง — แตะเส้นที่เป็นแกนสมมาตร' : st.done ? 'ถูกต้อง!' : 'พับตามแกนสมมาตร สองข้างเป็นอย่างไร') : lv === 1 ? (st.win ? 'ถูกต้อง!' : `แตะทุกรูปที่มีแกนสมมาตร (${st.on.length}/${R6.length})`)
        : !st.ready ? 'แตะ “พับ” เพื่อพับรูปตามเส้นประ' : st.done ? (yes2 ? 'เส้นประเป็นแกนสมมาตร' : 'เส้นประไม่ใช่แกนสมมาตร') : 'เส้นประเป็นแกนสมมาตรของรูปนี้หรือไม่',
      hint: st => lv === 2 && st.ready ? 'ถ้าพับแล้วทับกันสนิทพอดี = แกนสมมาตร' : 'พับตามเส้นแล้วสองข้างต้องทับกันพอดี',
      draw(st) { let s = j3Bg();
        if (lv === 0) { s += `<rect x="150" y="30" width="300" height="280" rx="16" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + j3sPoly(k0, 300, 170, 2.4, { f: col }); L3.forEach(a => { const [x1, y1, x2, y2] = LN[a]; s += j3sLine(st.ready ? '' : 'l' + a, x1, y1, x2, y2, st.ready && a === J3S_SH[k0][1] ? 'ok' : ''); }); return s; }
        if (lv === 1) { C6.forEach((k, j) => { const x = 24 + (j % 3) * 188, y = 18 + Math.floor(j / 3) * 160, on = st.on.includes(j) || st.win && R6.includes(j); s += j3Card('c' + j, x, y, 176, 148, on, j3sPoly(k, x + 88, y + 74, 1.2, { f: col }) + (st.win && R6.includes(j) ? (J3S_SH[k][1] === 'V' ? `<path d="M${x + 88} ${y + 10} V${y + 138}" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/>` : `<path d="M${x + 16} ${y + 74} H${x + 160}" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/>`) : '')); }); return s; }
        s += `<rect x="150" y="30" width="300" height="280" rx="16" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + j3sPoly(k2, 300, 170, 2.4, { f: col });
        if (st.f) s += `<g class="tx-pop">${j3sPoly(k2, 300, 170, 2.4, { mx: 1, f: '#E5487A', st: '#C2185B', ex: 'fill-opacity=".35" stroke-dasharray="7 5"' })}</g>`;
        s += j3sLine('', 300, 40, 300, 300, 'on') + (!st.ready ? bvlBtn('fd', 470, 140, 110, 56, 'พับ', '#2F7BC0', 20) : ''); return s; },
      tap(id, st) { if (lv === 0) { if (st.ready) return; if (id.slice(1) !== J3S_SH[k0][1]) return { bad: 'พับตามเส้นนี้ สองข้างไม่ทับกันพอดี' }; st.ready = true; sfx.pop && sfx.pop(6); return; }
        if (lv === 1) { if (st.win) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (!R6.includes(j)) return { bad: `${J3S_SH[C6[j]][2]}พับแบบไหนก็ไม่ทับกันพอดี` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === R6.length) st.win = true; return; }
        if (st.ready || id !== 'fd') return; st.f = 1; st.ready = true; sfx.pop && sfx.pop(5); },
      key: st => lv === 0 ? 'l' + J3S_SH[k0][1] : lv === 1 ? 'c' + R6.find(j => !st.on.includes(j)) : 'fd', solve(st) { st.on = R6.slice(); st.f = 1; lv === 1 ? st.win = true : st.ready = true; },
      steps: lv === 0 ? [{ ans: 'ทับกันพอดี', opts: ['ทับกันพอดี', 'ไม่ทับกัน', 'ข้างหนึ่งใหญ่กว่า'], wide: true }] : lv === 2 ? [{ ans: yes2 ? 'เป็น' : 'ไม่เป็น', opts: ['เป็น', 'ไม่เป็น'], wide: true }] : [], dots: () => [], doneMs: 1800,
      revealMsg: () => R6.map(j => J3S_SH[C6[j]][2]).join(' '), doneMsg: () => lv === 2 ? (yes2 ? 'ถูกต้อง! พับแล้วทับกันพอดี' : 'ถูกต้อง! พับแล้วไม่ทับกัน') : 'ถูกต้อง! พับตามแกนสมมาตรแล้วสองข้างทับกันพอดี' }; },

  /* 1222 แตะแกนสมมาตรให้ครบ */
  c3sMulti(_i, _b, _m, r) { const lv = r.lv || 0, cx = 300, cy = 172, col = pick(['#FFB534', '#6EC6F0', '#FF9EC4']); let shape, L;
    if (lv === 0) { const w = 120, h = 74; shape = `<rect x="${cx - w}" y="${cy - h}" width="${2 * w}" height="${2 * h}" fill="${col}" stroke="#4A3F75" stroke-width="3"/>`; L = [[cx, cy - 120, cx, cy + 120, 1], [cx - 160, cy, cx + 160, cy, 1], [cx - w - 20, cy - h - 12, cx + w + 20, cy + h + 12, 0], [cx + w + 20, cy - h - 12, cx - w - 20, cy + h + 12, 0]]; }
    else if (lv === 1) { const a = 96; shape = `<rect x="${cx - a}" y="${cy - a}" width="${2 * a}" height="${2 * a}" fill="${col}" stroke="#4A3F75" stroke-width="3"/>`; L = [[cx, cy - 130, cx, cy + 130, 1], [cx - 130, cy, cx + 130, cy, 1], [cx - 120, cy - 120, cx + 120, cy + 120, 1], [cx + 120, cy - 120, cx - 120, cy + 120, 1], [cx - 48, cy - 130, cx - 48, cy + 130, 0], [cx - 130, cy + 50, cx + 130, cy + 50, 0]]; }
    else { const R = 112, P = [0, 1, 2].map(i => [cx + R * Math.sin(i * 2.0944), cy + 14 - R * Math.cos(i * 2.0944)]); shape = `<polygon points="${P.map(p => p.join(' ')).join(' ')}" fill="${col}" stroke="#4A3F75" stroke-width="3"/>`; const G = [cx, cy + 14];
      L = P.map(p => { const dx = G[0] - p[0], dy = G[1] - p[1]; return [p[0] - dx * .25, p[1] - dy * .25, G[0] + dx * 1.25, G[1] + dy * 1.25, 1]; }).concat([[cx - 150, cy + 14, cx + 150, cy + 14, 0], [cx - 60, cy - 120, cx - 60, cy + 120, 0]]); }
    L = shuffle(L); const OK = L.map((l, i) => l[4] ? i : -1).filter(i => i >= 0), nm = ['รูปสี่เหลี่ยมผืนผ้า', 'รูปสี่เหลี่ยมจัตุรัส', 'รูปสามเหลี่ยมด้านเท่า'][lv];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะเส้นที่เป็นแกนสมมาตรของ${nm}ให้ครบทุกเส้น (พบแล้ว ${st.on.length})` : st.done ? `${nm}มีแกนสมมาตร ${OK.length} แกน` : `${nm}มีแกนสมมาตรกี่แกน`,
      hint: () => lv === 0 ? 'ลองนึกพับตามเส้นทแยง มุมจะทับกันไหม' : 'แกนสมมาตรต้องผ่านจุดกึ่งกลางของรูป',
      draw(st) { let s = j3Bg() + `<rect x="120" y="22" width="360" height="300" rx="16" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + shape;
        L.forEach((l, i) => { s += j3sLine(st.ready ? '' : 'l' + i, l[0], l[1], l[2], l[3], st.on.includes(i) || st.ready && l[4] ? 'ok' : ''); }); return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; if (!OK.includes(i)) return { bad: 'พับตามเส้นนี้แล้วสองข้างไม่ทับกันพอดี' }; st.on.push(i); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === OK.length) st.ready = true; },
      key: st => 'l' + OK.find(i => !st.on.includes(i)), solve(st) { st.on = OK.slice(); st.ready = true; },
      steps: [bvlNum(OK.length, [OK.length + 2, L.length, OK.length - 1 || 1], 12)], dots: () => [], doneMsg: () => `ถูกต้อง! ${nm}มีแกนสมมาตร ${OK.length} แกน` }; },

  /* 1223 ระบายอีกครึ่ง */
  c3sHalf(_i, _b, _m, r) { const lv = r.lv || 0, V = lv !== 1, C = lv === 2 ? 10 : V ? 8 : 6, Rw = lv === 2 ? 7 : V ? 6 : 8, S = lv === 2 ? 36 : V ? 42 : 34, X0 = 300 - C * S / 2, Y0 = 170 - Rw * S / 2, col = pick(['#7BC67E', '#FFB534', '#B79CF2']);
    const half = V ? [C / 2, Rw] : [C, Rw / 2], N = lv === 2 ? 11 : 7, cells = new Set(); let cur = [rnd(0, half[0] - 1), rnd(0, half[1] - 1)]; cells.add(cur.join());
    while (cells.size < N) { const [c, rr] = cur, nx = pick([[c + 1, rr], [c - 1, rr], [c, rr + 1], [c, rr - 1]]); if (nx[0] >= 0 && nx[1] >= 0 && nx[0] < half[0] && nx[1] < half[1]) { cur = nx; cells.add(nx.join()); } }
    const L = [...cells].map(s => s.split(',').map(Number)), T = L.map(([c, rr]) => V ? [C - 1 - c, rr] : [c, Rw - 1 - rr]), Tk = T.map(t => t.join());
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.win ? 'ถูกต้อง!' : `แตะช่องอีกฝั่งให้สมมาตรกับเส้นสีแดง (${st.on.length}/${T.length})`,
      hint: () => V ? 'ช่องที่ห่างจากเส้นแดง 1 ช่องทางซ้าย ต้องห่าง 1 ช่องทางขวาด้วย' : 'ช่องที่ห่างจากเส้นแดงด้านบนเท่าไร ด้านล่างก็ห่างเท่านั้น',
      draw(st) { let s = j3Bg() + `<rect x="${X0 - 12}" y="${Y0 - 12}" width="${C * S + 24}" height="${Rw * S + 24}" rx="12" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>`;
        for (let rr = 0; rr < Rw; rr++) for (let c = 0; c < C; c++) { const k = `${c},${rr}`, given = cells.has(k), mine = st.on.includes(k) || st.win && Tk.includes(k), other = V ? c >= C / 2 : rr >= Rw / 2;
          s += `<g${other && !mine ? ` data-t="g${c}_${rr}" class="ad1-tap"` : ''}><rect x="${X0 + c * S}" y="${Y0 + rr * S}" width="${S}" height="${S}" fill="${given ? col : mine ? col : '#fff'}" fill-opacity="${mine ? .75 : 1}" stroke="#C9C3E3"/></g>`; }
        s += V ? `<path d="M300 ${Y0 - 16} V${Y0 + Rw * S + 16}" stroke="#E5487A" stroke-width="5"/>` : `<path d="M${X0 - 16} 170 H${X0 + C * S + 16}" stroke="#E5487A" stroke-width="5"/>`;
        return s + p1Art('ladybug', 556, 300, 50); },
      tap(id, st) { if (st.win) return; const k = id.slice(1).replace('_', ','); if (st.on.includes(k)) return; if (!Tk.includes(k)) return { bad: 'ช่องนี้ไม่มีคู่ที่ระบายอยู่อีกฝั่ง — นับระยะจากเส้นแดง' }; st.on.push(k); sfx.pop && sfx.pop(st.on.length % 8 + 2); if (st.on.length === Tk.length) st.win = true; },
      key: st => 'g' + Tk.find(k => !st.on.includes(k)).replace(',', '_'), solve(st) { st.on = Tk.slice(); st.win = true; }, steps: [], dots: () => [], doneMs: 1800, revealMsg: () => 'ระบายครบแล้ว', doneMsg: () => 'ถูกต้อง! รูปสมมาตรกับเส้นสีแดง' }; },

  /* 1224 พับกระดาษแล้วตัด */
  c3sFold(_i, _b, _m, r) { const lv = r.lv || 0, col = pick(['#FFD25A', '#9AD0F5', '#FFB3C1']), PW = 150, PH = 170;
    /* รูในพิกัดกระดาษเต็มแผ่น (กว้าง 2·PW สูง PH หรือ 2·PH เมื่อพับสองทบ) ศูนย์กลางที่ (0,0) */
    const hole = (x, y, k, s = 22) => k === 'c' ? `<circle cx="${x}" cy="${y}" r="${s}" fill="#DDF3D4" stroke="#6B3E12" stroke-width="2"/>` : `<polygon points="${x} ${y - s * 1.3} ${x + s} ${y} ${x} ${y + s * 1.3} ${x - s} ${y}" fill="#DDF3D4" stroke="#6B3E12" stroke-width="2"/>`;
    const tri = (x, y, s = 22, dir = -1) => `<polygon points="${x} ${y - s * 1.3} ${x + dir * s} ${y} ${x} ${y + s * 1.3}" fill="#DDF3D4" stroke="#6B3E12" stroke-width="2"/>`;
    const sheet = (x, y, w, h, inner) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" stroke="#8A6D1E" stroke-width="2.5"/>${inner}`;
    let folded, opts, okI, ax;
    if (lv === 0) { const hy = rnd(-30, 30); folded = sheet(70, 110, PW * .7, PH * .8, tri(70 + PW * .7, 110 + PH * .4 + hy * .8, 18)) + `<path d="M${70 + PW * .7} 104 V${116 + PH * .8}" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/>`;
      const U = (inner) => sheet(-80, -55, 160, 110, inner); opts = [U(hole(0, hy * .5, 'd', 16)), U(tri(0, hy * .5, 16)), U(tri(-40, hy * .5, 14) + tri(40, hy * .5, 14, 1))]; okI = 0; ax = 1; }
    else if (lv === 1) { const hx = -rnd(26, 40), hy = rnd(-20, 20); folded = sheet(70, 110, PW * .7, PH * .8, hole(70 + PW * .7 + hx * 1.2, 110 + PH * .4 + hy, 'c', 14)) + `<path d="M${70 + PW * .7} 104 V${116 + PH * .8}" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/>`;
      const U = (inner) => sheet(-80, -55, 160, 110, inner); opts = [U(hole(hx, hy * .6, 'c', 12) + hole(-hx, hy * .6, 'c', 12)), U(hole(hx, hy * .6, 'c', 12)), U(hole(hx, -26, 'c', 12) + hole(hx, 26, 'c', 12))]; okI = 0; ax = 1; }
    else { const hx = -rnd(22, 34), hy = -rnd(18, 28); folded = sheet(70, 110, PW * .6, PH * .6, hole(70 + PW * .6 + hx * 1.1, 110 + PH * .6 + hy * 1.1, 'c', 12)) + `<path d="M${70 + PW * .6} 104 V${116 + PH * .6}" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/><path d="M64 ${110 + PH * .6} H${76 + PW * .6}" stroke="#E5487A" stroke-width="3" stroke-dasharray="6 4"/>`;
      const U = (inner) => sheet(-75, -60, 150, 120, inner); opts = [U([[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => hole(hx * a * .8, hy * b * .8, 'c', 10)).join('')), U(hole(hx * .8, hy * .8, 'c', 10) + hole(-hx * .8, hy * .8, 'c', 10)), U(hole(hx * .8, hy * .8, 'c', 10) + hole(-hx * .8, -hy * .8, 'c', 10))]; okI = 0; ax = 2; }
    const O = shuffle([0, 1, 2]), pos = O.indexOf(okI);
    return { ready: false, init() { },
      ask: st => !st.ready ? `พับกระดาษ${lv === 2 ? 'สองทบ' : 'ครึ่งหนึ่ง'}แล้วตัดตามรูป — คลี่ออกมาจะได้แบบไหน (แตะ)` : st.done ? `มีแกนสมมาตร ${ax} แกน` : 'กระดาษที่คลี่ออกมีแกนสมมาตรกี่แกน',
      hint: st => !st.ready ? 'รอยตัดจะเกิดทั้งสองข้างของรอยพับ เหมือนส่องกระจก' : 'รอยพับแต่ละรอยคือแกนสมมาตร',
      draw(st) { let s = j3Bg({ trees: false }) + `<rect x="40" y="70" width="200" height="220" rx="14" fill="#fff" stroke="#C9B07A" stroke-width="2.5"/>` + folded + ad1T(140, 92, 'กระดาษที่พับแล้ว', { s: 14, th: 1, c: '#6B3E12' }) + `<path d="M98 268 L118 250 M98 250 L118 268" stroke="#4A3F75" stroke-width="3"/>` + ad1T(150, 268, 'ตัด', { s: 14, th: 1 });
        O.forEach((oi, j) => { const y = 24 + j * 102, on = st.ready && oi === okI; s += j3Card(st.ready ? '' : 'o' + j, 270, y, 300, 94, on, `<g transform="translate(420 ${y + 47}) scale(.72)">${opts[oi]}</g>`); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (j !== pos) return { bad: 'คลี่ออกแล้ว รอยตัดต้องอยู่ทั้งสองฝั่งของรอยพับ ห่างจากรอยพับเท่ากัน' }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'o' + pos, solve(st) { st.ready = true; }, steps: [bvlNum(ax, [ax + 1, ax + 2, 4], 12)], dots: () => [], doneMsg: () => `ถูกต้อง! รอยพับ ${ax} รอย = แกนสมมาตร ${ax} แกน` }; }
});

[[1221, 'c3sMirror', 'กระจกวิเศษ'], [1222, 'c3sMulti', 'ล่าแกนสมมาตร'], [1223, 'c3sHalf', 'ระบายอีกครึ่ง'], [1224, 'c3sFold', 'พับแล้วตัด']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P3C4.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
