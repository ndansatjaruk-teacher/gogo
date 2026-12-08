/* =========================================================
   v419 (ผู้ใช้ขอ: ทำเกมเสริม ป.4 ที่เหลือ) แบบฝึกหัดเสริม ป.4 บทที่ 10 การนำเสนอข้อมูล (ด่าน 1501–1505) · Q.addPlay · คำนำหน้า q4g · ชนิดเกม c4g*
   1501 c4gTally  สำรวจผลไม้ที่ชอบ: เด็กมาทีละคน แตะช่องของตาราง 2 ทาง (เพศ × ผลไม้) ให้ถูก → อ่านตาราง
   1502 c4gTable  ตาราง 2 ทาง: แตะทุกช่องที่ต้องใช้ตอบคำถาม (หลอกช่องแถวอื่น) → คำตอบ
   1503 c4gRead   แผนภูมิแท่ง (แนวตั้ง/แนวนอน): แตะแท่งที่ถาม → อ่านค่าจากมาตราส่วน
   1504 c4gWord   แผนภูมิแท่ง: แตะแท่งที่ต้องใช้ทั้งหมด → รวม / ต่างกัน
   1505 c4gDraw   เขียนแผนภูมิแท่งจากตาราง: แตะเพิ่มความสูงทีละช่องตามมาตราส่วน → มาตราส่วน
   ไฟล์นี้อยู่หลัง p4qr.js
   ========================================================= */
const q4gO = (ans, wr) => ({ ans: String(ans), opts: [...new Set([ans, ...wr, ans + 2, ans + 3])].filter(v => Number.isInteger(v) && v >= 0).slice(0, 4).sort((a, b) => a - b).map(String) });
const Q4G_F = [['apple', 'แอปเปิล'], ['orange', 'ส้ม'], ['mango', 'มะม่วง'], ['watermelon', 'แตงโม'], ['banana', 'กล้วย']];
/* แผนภูมิแท่ง: V ค่า, N ชื่อ, sc มาตราส่วน, o.h = แนวนอน, o.tap = คำนำหน้า id, o.on = แท่งที่เลือก */
function q4gChart(V, N, sc, top, o = {}) { const n = V.length, x0 = 90, y0 = 40, W = o.W || 470, H = 220, M = top; let s = `<rect x="${x0 - 60}" y="${y0 - 26}" width="${W + 90}" height="${H + 70}" rx="14" fill="#fff" stroke="#E0D6B8" stroke-width="2"/>` + ad1T(x0 + W / 2, y0 - 6, o.title || '', { s: 14, c: '#6B3E12', th: 1 });
  if (!o.h) { const Y = v => y0 + H - v / M * H, bw = Math.min(60, W / n * .6);
    for (let v = 0; v <= M; v += sc) s += `<path d="M${x0} ${Y(v)} H${x0 + W}" stroke="#EEE4CC" stroke-width="1.2"/>` + ad1T(x0 - 8, Y(v) + 5, v, { s: 12, c: '#6B3E12', a: 'end' });
    V.forEach((v, j) => { const cx = x0 + (j + .5) * W / n, on = o.on && o.on.includes(j); s += `<g${o.tap ? ` data-t="${o.tap}${j}" class="ad1-tap"` : ''}><rect x="${cx - bw / 2 - 6}" y="${y0}" width="${bw + 12}" height="${H}" fill="#FFFFFF01"/><rect x="${cx - bw / 2}" y="${Y(v)}" width="${bw}" height="${H - (Y(v) - y0)}" rx="4" fill="${on ? '#E5A92E' : Q4_COL[j % Q4_COL.length]}" stroke="${on ? '#8A5A1E' : 'none'}" stroke-width="3"/></g>` + ad1T(cx, y0 + H + 20, N[j], { s: 13, c: '#2B2550', th: 1 }) + (o.val ? ad1T(cx, Y(v) - 6, v, { s: 13, c: '#1F5F94' }) : ''); });
    s += `<path d="M${x0} ${y0 - 6} V${y0 + H} H${x0 + W + 6}" fill="none" stroke="#2B2550" stroke-width="2.5"/>`; }
  else { const X = v => x0 + v / M * W, bh = Math.min(36, H / n * .6);
    for (let v = 0; v <= M; v += sc) s += `<path d="M${X(v)} ${y0} V${y0 + H}" stroke="#EEE4CC" stroke-width="1.2"/>` + ad1T(X(v), y0 + H + 18, v, { s: 12, c: '#6B3E12' });
    V.forEach((v, j) => { const cy = y0 + (j + .5) * H / n, on = o.on && o.on.includes(j); s += `<g${o.tap ? ` data-t="${o.tap}${j}" class="ad1-tap"` : ''}><rect x="${x0}" y="${cy - bh / 2 - 6}" width="${W}" height="${bh + 12}" fill="#FFFFFF01"/><rect x="${x0}" y="${cy - bh / 2}" width="${X(v) - x0}" height="${bh}" rx="4" fill="${on ? '#E5A92E' : Q4_COL[j % Q4_COL.length]}" stroke="${on ? '#8A5A1E' : 'none'}" stroke-width="3"/></g>` + ad1T(x0 - 8, cy + 5, N[j], { s: 13, c: '#2B2550', th: 1, a: 'end' }); });
    s += `<path d="M${x0} ${y0} V${y0 + H} H${x0 + W + 6}" fill="none" stroke="#2B2550" stroke-width="2.5"/>`; }
  return s; }
const q4gData = (n, sc, lv) => { const N = shuffle(Q4G_F.map(f => f[1])).slice(0, n); let V; do { V = range(1, n).map(() => rnd(1, lv ? 9 : 8) * sc + (lv === 1 ? pick([0, sc / 2]) : 0)); } while (new Set(V).size < n); return { N, V, top: Math.ceil(Math.max(...V) / sc + 1) * sc }; };

Object.assign(AD1_GEN, Object.fromEntries(['c4gTally', 'c4gTable', 'c4gRead', 'c4gWord', 'c4gDraw'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1501 ตาราง 2 ทาง: บันทึกข้อมูล */
  c4gTally(_i, _b, _m, r) { const lv = r.lv || 0, n = lv === 0 ? 8 : lv === 1 ? 10 : 12, F = shuffle(Q4G_F.slice()).slice(0, 3), G = ['ชาย', 'หญิง'], K = range(1, n).map(() => [rnd(0, 1), rnd(0, 2)]), cnt = (g, f, k) => K.slice(0, k).filter(x => x[0] === g && x[1] === f).length;
    const qg = rnd(0, 1), qf = rnd(0, 2), A1 = cnt(qg, qf, n), A2 = K.filter(x => x[1] === qf).length;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `นักเรียนคนที่ ${st.k + 1}/${n}: ${G[K[st.k][0]]} ชอบ${F[K[st.k][1]][1]} — แตะช่องในตารางให้ถูก` : st.done ? `${G[qg]}ชอบ${F[qf][1]} ${A1} คน · ชอบ${F[qf][1]}ทั้งหมด ${A2} คน` : st.step === 0 ? `นักเรียน${G[qg]}ที่ชอบ${F[qf][1]}มีกี่คน` : `นักเรียนที่ชอบ${F[qf][1]}ทั้งหมดกี่คน`,
      hint: st => !st.ready ? `หาแถว “${G[K[st.k][0]]}” แล้วเลื่อนไปคอลัมน์ “${F[K[st.k][1]][1]}”` : st.step === 0 ? `ช่องแถว${G[qg]} คอลัมน์${F[qf][1]}` : `รวมช่องคอลัมน์${F[qf][1]}ทั้งสองแถว`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>`; const x0 = 262, y0 = 70, cw = 100, rh = 70;
        if (!st.ready) { const [g, f] = K[st.k]; s += j3Card('', 10, 70, 150, 200, false, (g ? p1Art('girl', 85, 170, 76) : `<circle cx="85" cy="128" r="34" fill="#7FC8F0" stroke="#2F6FA0" stroke-width="3"/>` + ad1T(85, 140, 'ช', { s: 30, c: '#1F5F94', th: 1 })) + p1Art(F[f][0], 85, 254, 54) + ad1T(85, 196, G[g], { s: 18, c: '#6B3E12', th: 1 })); }
        else s += ad1T(85, 170, 'ครบแล้ว!', { s: 22, c: '#1E9C70', th: 1 });
        s += `<rect x="${x0 - 90}" y="${y0 - 50}" width="90" height="50" fill="#F2C66A" stroke="#8A5A1E"/>` + ad1T(x0 - 45, y0 - 18, 'เพศ / ผลไม้', { s: 12, c: '#4A2E10', th: 1 });
        F.forEach(([k, t], c) => { s += `<rect x="${x0 + c * cw}" y="${y0 - 50}" width="${cw}" height="50" fill="#F2C66A" stroke="#8A5A1E"/>` + p1Art(k, x0 + c * cw + 22, y0 - 8, 28) + ad1T(x0 + c * cw + 64, y0 - 18, t, { s: 14, c: '#4A2E10', th: 1 }); });
        G.forEach((g, rr) => { s += `<rect x="${x0 - 90}" y="${y0 + rr * rh}" width="90" height="${rh}" fill="#FFE9B8" stroke="#8A5A1E"/>` + ad1T(x0 - 45, y0 + rr * rh + 42, g, { s: 16, c: '#4A2E10', th: 1 });
          F.forEach((_, c) => { const v = cnt(rr, c, st.k), hot = st.ready && rr === qg && c === qf; let tally = ''; for (let t = 0; t < v; t++) tally += t % 5 === 4 ? `<path d="M${x0 + c * cw + 10 + (t - 4) * 12 + Math.floor(t / 5) * 64} ${y0 + rr * rh + 46} l52 -24" stroke="#C2185B" stroke-width="2.5"/>` : `<path d="M${x0 + c * cw + 14 + (t % 5) * 12 + Math.floor(t / 5) * 64} ${y0 + rr * rh + 18} v32" stroke="#2B2550" stroke-width="2.5"/>`;
            s += `<g${st.ready ? '' : ` data-t="c${rr}_${c}" class="ad1-tap"`}><rect x="${x0 + c * cw}" y="${y0 + rr * rh}" width="${cw}" height="${rh}" fill="${hot ? '#FFE08A' : '#fff'}" stroke="#8A5A1E"/>${tally}</g>` + (st.ready ? ad1T(x0 + c * cw + cw - 14, y0 + rr * rh + 24, v, { s: 14, c: '#1E9C70' }) : ''); }); });
        return s; },
      tap(id, st) { if (st.ready) return; const [rr, c] = id.slice(1).split('_').map(Number), [g, f] = K[st.k]; if (rr !== g || c !== f) return { bad: `คนนี้เป็น${G[g]} ชอบ${F[f][1]} — ใส่แถว${G[g]} คอลัมน์${F[f][1]}` }; st.k++; sfx.pop && sfx.pop(st.k % 8 + 1); if (st.k === n) st.ready = true; },
      key: st => `c${K[st.k][0]}_${K[st.k][1]}`, solve(st) { st.k = n; st.ready = true; },
      steps: [q4gO(A1, [A1 + 1, A2, Math.max(0, A1 - 1)]), q4gO(A2, [A1, A2 + 1, n])], dots: () => [], doneMsg: () => `ถูกต้อง! ${G[qg]}ชอบ${F[qf][1]} ${A1} คน รวมชอบ${F[qf][1]} ${A2} คน` }; },

  /* 1502 ตาราง 2 ทาง: ใช้ข้อมูลตอบ */
  c4gTable(_i, _b, _m, r) { const lv = r.lv || 0, R = ['ป.4/1', 'ป.4/2', 'ป.4/3'], C = ['ว่ายน้ำ', 'ฟุตบอล', 'ดนตรี', 'วาดภาพ'], D = R.map(() => C.map(() => rnd(3, 15))); let need, ans, q;
    if (lv === 0) { const c = rnd(0, 3), a = rnd(0, 2); let b = rnd(0, 2); while (b === a) b = rnd(0, 2); need = [[a, c], [b, c]]; ans = D[a][c] + D[b][c]; q = `ห้อง ${R[a]} กับ ${R[b]} เลือก${C[c]}รวมกันกี่คน`; }
    else if (lv === 1) { const a = rnd(0, 2); need = C.map((_, c) => [a, c]); ans = D[a].reduce((x, y) => x + y, 0); q = `ห้อง ${R[a]} มีนักเรียนทั้งหมดกี่คน`; }
    else { const c = rnd(0, 3); let d = rnd(0, 3); while (d === c) d = rnd(0, 3); const sc = R.map((_, a) => D[a][c]).reduce((x, y) => x + y, 0), sd = R.map((_, a) => D[a][d]).reduce((x, y) => x + y, 0); if (sc === sd) D[0][c]++; need = R.flatMap((_, a) => [[a, c], [a, d]]); const s1 = R.map((_, a) => D[a][c]).reduce((x, y) => x + y, 0), s2 = R.map((_, a) => D[a][d]).reduce((x, y) => x + y, 0); ans = Math.abs(s1 - s2); q = `ทั้งสามห้อง เลือก${C[c]}กับ${C[d]}ต่างกันกี่คน`; }
    const key = ([a, c]) => a + '_' + c;
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `${q} — แตะทุกช่องที่ต้องใช้ (${st.on.length}/${need.length})` : st.done ? `ตอบ ${ans} คน` : q,
      hint: st => !st.ready ? 'หาแถว (ห้อง) และคอลัมน์ (กิจกรรม) ที่โจทย์ถาม' : lv === 2 ? 'รวมแต่ละคอลัมน์ก่อน แล้วลบกัน' : 'นำค่าทุกช่องที่เลือกมารวมกัน',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>`; const x0 = 140, y0 = 70, cw = 108, rh = 60;
        s += `<rect x="${x0 - 110}" y="${y0 - 46}" width="110" height="46" fill="#F2C66A" stroke="#8A5A1E"/>` + ad1T(x0 - 55, y0 - 16, 'ห้อง', { s: 14, c: '#4A2E10', th: 1 });
        C.forEach((t, c) => { s += `<rect x="${x0 + c * cw}" y="${y0 - 46}" width="${cw}" height="46" fill="#F2C66A" stroke="#8A5A1E"/>` + ad1T(x0 + c * cw + cw / 2, y0 - 16, t, { s: 15, c: '#4A2E10', th: 1 }); });
        R.forEach((t, a) => { s += `<rect x="${x0 - 110}" y="${y0 + a * rh}" width="110" height="${rh}" fill="#FFE9B8" stroke="#8A5A1E"/>` + ad1T(x0 - 55, y0 + a * rh + 37, t, { s: 16, c: '#4A2E10' });
          C.forEach((_, c) => { const on = st.on.includes(a + '_' + c); s += `<g${st.ready ? '' : ` data-t="c${a}_${c}" class="ad1-tap"`}><rect x="${x0 + c * cw}" y="${y0 + a * rh}" width="${cw}" height="${rh}" fill="${on ? '#FFE08A' : '#fff'}" stroke="${on ? '#E5A92E' : '#8A5A1E'}" stroke-width="${on ? 3 : 1}"/>${ad1T(x0 + c * cw + cw / 2, y0 + a * rh + 40, D[a][c], { s: 22 })}</g>`; }); });
        if (st.on.length) s += qzTag(300, 300, need.filter(x => st.on.includes(key(x))).map(([a, c]) => D[a][c]).join(lv === 2 ? ' , ' : ' + '), { s: 18, ...QZ_BLU, w: 380 }); return s; },
      tap(id, st) { if (st.ready) return; const k = id.slice(1); if (st.on.includes(k)) return; if (!need.some(x => key(x) === k)) { const [a, c] = k.split('_').map(Number); return { bad: `ช่องนี้คือ ${R[a]} ${C[c]} — ไม่ได้ใช้ตอบคำถามนี้` }; } st.on.push(k); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === need.length) st.ready = true; },
      key: st => 'c' + key(need.find(x => !st.on.includes(key(x)))), solve(st) { st.on = need.map(key); st.ready = true; },
      steps: [q4gO(ans, [ans + 1, ans + 10, Math.max(0, ans - 2)])], dots: () => [], doneMsg: () => `ถูกต้อง! ตอบ ${ans} คน` }; },

  /* 1503 อ่านแผนภูมิแท่ง */
  c4gRead(_i, _b, _m, r) { const lv = r.lv || 0, n = 5, sc = lv === 0 ? 5 : 10, Dd = q4gData(n, sc, lv), { N, V, top } = Dd, mode = rnd(0, 2), mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V)), sp = rnd(0, n - 1), T = mode === 0 ? mx : mode === 1 ? mn : sp;
    const Q = mode === 0 ? 'ขายได้มากที่สุด' : mode === 1 ? 'ขายได้น้อยที่สุด' : `ของ${N[sp]}`;
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `ร้านผลไม้: แตะแท่ง${mode === 2 ? `ของ${N[sp]}` : `ที่${Q}`}` : st.done ? `${N[T]} ${V[T]} กิโลกรัม` : `${N[T]}ขายได้กี่กิโลกรัม`,
      hint: st => !st.ready ? (mode === 0 ? 'แท่งที่ยาวที่สุด' : mode === 1 ? 'แท่งที่สั้นที่สุด' : `อ่านชื่อใต้แท่ง`) : `มาตราส่วนช่องละ ${sc} — ลากสายตาจากปลายแท่งไปที่แกน${lv === 2 ? 'นอน' : 'ตั้ง'}`,
      draw(st) { return `<rect width="600" height="340" fill="#FFF8EA"/>` + q4gChart(V, N, sc, top, { h: lv === 2, tap: st.ready ? '' : 'b', on: st.ready ? [T] : [], title: 'ผลไม้ที่ขายได้ในหนึ่งวัน (กิโลกรัม)', val: st.done }); },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (j !== T) return { bad: mode === 2 ? `แท่งนี้คือ${N[j]}` : `ยังไม่ใช่แท่งที่${mode === 0 ? 'ยาว' : 'สั้น'}ที่สุด` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'b' + T, solve(st) { st.ready = true; },
      steps: [q4gO(V[T], [V[T] + sc, Math.max(0, V[T] - sc), V[T] + sc / 2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${N[T]}ขายได้ ${V[T]} กิโลกรัม` }; },

  /* 1504 โจทย์จากแผนภูมิแท่ง */
  c4gWord(_i, _b, _m, r) { const lv = r.lv || 0, n = 5, sc = 10, { N, V, top } = q4gData(n, sc, lv === 2 ? 1 : 0), a = rnd(0, n - 1); let b = rnd(0, n - 1); while (b === a) b = rnd(0, n - 1);
    const need = lv === 0 ? [a, b] : lv === 1 ? [a, b] : range(0, n - 1), ans = lv === 0 ? V[a] + V[b] : lv === 1 ? Math.abs(V[a] - V[b]) : V.reduce((x, y) => x + y, 0), q = lv === 0 ? `${N[a]}กับ${N[b]}ขายได้รวมกันกี่กิโลกรัม` : lv === 1 ? `${N[a]}กับ${N[b]}ขายได้ต่างกันกี่กิโลกรัม` : 'ขายผลไม้ได้ทั้งหมดกี่กิโลกรัม';
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `${q} — แตะทุกแท่งที่ต้องใช้ (${st.on.length}/${need.length})` : st.done ? `ตอบ ${ans} กิโลกรัม` : q,
      hint: st => !st.ready ? 'อ่านชื่อผลไม้ในโจทย์' : lv === 1 ? 'ค่ามากลบค่าน้อย' : 'นำค่าทุกแท่งที่เลือกมารวมกัน',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>` + q4gChart(V, N, sc, top, { tap: st.ready ? '' : 'b', on: st.on, title: 'ผลไม้ที่ขายได้ (กิโลกรัม)', val: st.on.length > 0 });
        if (st.ready) s += qzTag(300, 320, need.map(j => V[j]).join(lv === 1 ? ' − ' : ' + ') + (st.done ? ` = ${ans}` : ''), { s: 16, ...QZ_BLU, w: 360 }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (!need.includes(j)) return { bad: `แท่งนี้คือ${N[j]} ไม่ได้ใช้` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === need.length) st.ready = true; },
      key: st => 'b' + need.find(j => !st.on.includes(j)), solve(st) { st.on = need.slice(); st.ready = true; },
      steps: [q4gO(ans, [ans + 10, ans + 5, Math.max(0, ans - 10)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${q.replace(/กี่กิโลกรัม/, '')} ${ans} กิโลกรัม` }; },

  /* 1505 เขียนแผนภูมิแท่ง */
  c4gDraw(_i, _b, _m, r) { const lv = r.lv || 0, n = 4, sc = lv === 0 ? 1 : lv === 1 ? 5 : 10, { N, V, top } = q4gData(n, sc, 0);
    return { ready: false, init(st) { st.h = V.map(() => 0); },
      ask: st => !st.ready ? `เขียนแผนภูมิจากตาราง (มาตราส่วนช่องละ ${sc}) — แตะแท่งเพื่อเพิ่มทีละช่องให้สูงตรงกับข้อมูล` : st.done ? `1 ช่อง = ${sc} คน` : `แผนภูมินี้ใช้มาตราส่วน 1 ช่องแทนกี่คน`,
      hint: st => !st.ready ? `${N.map((t, j) => `${t} ${V[j]}`).join(' · ')} — แต่ละช่อง = ${sc}` : `ดูตัวเลขบนแกนตั้งที่เพิ่มทีละช่อง`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>` + q4gChart(st.h, N, sc, top, { W: 340, tap: st.ready ? '' : 'b', title: 'จำนวนนักเรียนที่ชอบผลไม้แต่ละชนิด (คน)', val: true });
        s += `<rect x="455" y="30" width="130" height="${26 + n * 26}" rx="10" fill="#FFFDF6" stroke="#C9B07A" stroke-width="2" opacity=".95"/>`; N.forEach((t, j) => { s += ad1T(470, 52 + j * 26, t, { s: 13, a: 'start', th: 1 }) + ad1T(570, 52 + j * 26, V[j], { s: 14, a: 'end', c: st.h[j] === V[j] ? '#1E9C70' : '#2B2550' }); });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.h[j] + sc > V[j]) return { bad: `${N[j]} มี ${V[j]} คน แท่งสูงพอแล้ว` }; st.h[j] += sc; sfx.pop && sfx.pop(st.h[j] / sc % 8 + 1); if (st.h.every((h, k) => h === V[k])) st.ready = true; },
      key: st => 'b' + V.findIndex((v, k) => st.h[k] < v), solve(st) { st.h = V.slice(); st.ready = true; },
      steps: [q4gO(sc, [1, 2, 5, 10].filter(x => x !== sc))], dots: () => [], doneMsg: () => `ถูกต้อง! ${N.map((t, j) => `${t} ${V[j]}`).join(' · ')}` }; }
});

/* ด่าน 1501–1505 */
[[1501, 'c4gTally', 'สำรวจผลไม้'], [1502, 'c4gTable', 'ตาราง 2 ทาง'], [1503, 'c4gRead', 'อ่านแผนภูมิแท่ง'], [1504, 'c4gWord', 'โจทย์จากแผนภูมิ'], [1505, 'c4gDraw', 'สร้างแผนภูมิแท่ง']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P4C10.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
