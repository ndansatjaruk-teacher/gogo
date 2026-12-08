/* =========================================================
   v393 แบบฝึกหัดเสริม (เกมเชาวน์) ป.3 บทที่ 5 แผนภูมิรูปภาพและตารางทางเดียว (ด่าน 1341–1345) · ธีมป่าดิบชื้น · Q.addPlay · คำนำหน้า j3c · ชนิดเกม c3c*
   1341 c3cTally  นักสำรวจป่า: แตะสัตว์ทีละชนิดตามแถวที่สว่าง ขีดรอยนับ (กลุ่มละ 5) → มีกี่ตัว / มากที่สุด / มากกว่ากี่ตัว
   1342 c3cRead   อ่านแผนภูมิรูปภาพ (1 รูปแทน 5 / 10 มีครึ่งรูป / 4 มีครึ่งรูป): แตะนับทีละรูป · มากสุดต่างจากน้อยสุดเท่าไร
   1343 c3cBuild  เขียนแผนภูมิรูปภาพจากตาราง: วางรูปในแถวที่ว่างทีละแถว (+1 รูป / +ครึ่ง)
   1344 c3cTable  อ่านตารางทางเดียว: แตะแถวมากที่สุด · สองแถวรวมกัน · แตะทุกแถวที่มากกว่าค่าที่บอก
   1345 c3cFill   เติมตารางทางเดียวจากรอยขีดนับ ทีละแถว แล้วหาผลรวม
   ใช้ bpcChart ของ ป.2 (แผนภูมิ) และตัวช่วย j3* · ไฟล์นี้อยู่หลัง p3cd.js
   ========================================================= */
const J3C_AN = [['frog', 'กบ'], ['ladybug', 'เต่าทอง'], ['turtle', 'เต่า'], ['rabbit', 'กระต่าย'], ['fish', 'ปลา']];
/* รอยขีด: กลุ่มละ 5 (ขีดตั้ง 4 + ขีดทับ) */
const j3cTally = (x, y, n, h = 26) => { let s = ''; for (let g = 0; g * 5 < n; g++) { const k = Math.min(5, n - g * 5), gx = x + g * 44; for (let i = 0; i < Math.min(4, k); i++) s += `<path d="M${gx + i * 8} ${y - h / 2} V${y + h / 2}" stroke="#C2185B" stroke-width="3" stroke-linecap="round"/>`; if (k === 5) s += `<path d="M${gx - 5} ${y + h / 2 - 2} L${gx + 29} ${y - h / 2 + 2}" stroke="#C2185B" stroke-width="3" stroke-linecap="round"/>`; } return s; };
const J3C_TB = [{ t: 'ผลไม้ที่ขายได้ในตลาดป่า', u: 'ผล', a: 'mango', L: ['มะม่วง', 'ทุเรียน', 'เงาะ', 'มังคุด', 'สับปะรด'] }, { t: 'นักท่องเที่ยวแต่ละจุดชมวิว', u: 'คน', a: 'kid1', L: ['น้ำตก', 'ถ้ำ', 'ยอดเขา', 'ลำธาร', 'สะพานแขวน'] }, { t: 'ต้นไม้ที่ปลูกแต่ละวัน', u: 'ต้น', a: 'tree', L: ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์'] }];
/* ตารางทางเดียว: rows = [[ชื่อ, ค่า]] · o.hl แถวสว่าง · o.on แถวที่เลือก · o.tap แตะแถวได้ · o.hide แถวที่ซ่อนค่า */
function j3cTable(T, rows, o = {}) { const n = rows.length, rh = Math.min(46, 230 / (n + 1)), x0 = o.x0 || 130, w = o.w || 340; let s = (o.nobg ? '' : `<rect width="600" height="340" fill="#F2E6C9"/>`) + (T.t ? ad1T(x0 + w / 2, 30, T.t, { s: 17, th: 1, c: '#6B3E12' }) : '') + `<rect x="${x0}" y="46" width="${w}" height="${rh * (n + 1)}" rx="10" fill="#FFFDF6" stroke="#8A5A2E" stroke-width="3"/>`;
  s += `<rect x="${x0}" y="46" width="${w}" height="${rh}" rx="10" fill="#E8C48F"/>` + ad1T(x0 + w * .3, 46 + rh * .66, T.h || 'รายการ', { s: 16, th: 1 }) + ad1T(x0 + w * .8, 46 + rh * .66, `จำนวน (${T.u})`, { s: 16, th: 1 });
  rows.forEach(([lab, v], i) => { const y = 46 + rh * (i + 1), on = (o.on || []).includes(i), hl = o.hl === i;
    s += `<g${o.tap ? ` data-t="r${i}" class="ad1-tap"` : ''}><rect x="${x0 + 3}" y="${y + 2}" width="${w - 6}" height="${rh - 4}" rx="6" fill="${on ? '#FFE08A' : hl ? '#FFF0B8' : i % 2 ? '#FBF6EA' : '#fff'}" stroke="${on ? '#E5A92E' : hl ? '#E5A92E' : 'none'}" stroke-width="3"/>${ad1T(x0 + w * .3, y + rh * .66, lab, { s: 16, th: 1 })}${ad1T(x0 + w * .8, y + rh * .66, (o.hide || []).includes(i) ? '?' : fmt(v), { s: 18, c: (o.hide || []).includes(i) ? '#E5487A' : '#1F5F94' })}</g>`; });
  return s + `<path d="M${x0 + w * .6} 46 V${46 + rh * (n + 1)}" stroke="#C9B07A" stroke-width="2"/>`; }

Object.assign(AD1_GEN, Object.fromEntries(['c3cTally', 'c3cRead', 'c3cBuild', 'c3cTable', 'c3cFill'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1341 นักสำรวจป่า */
  c3cTally(_i, _b, _m, r) { const lv = r.lv || 0, K = shuffle(J3C_AN.slice()).slice(0, 3); let N; for (;;) { N = K.map(() => rnd(2, lv === 2 ? 8 : 7)); if (new Set(N).size === 3) break; }
    const items = shuffle(N.flatMap((n, k) => Array(n).fill(k))), pos = items.map((_, i) => [40 + (i % 8) * 46 + (Math.floor(i / 8) % 2) * 20, 70 + Math.floor(i / 8) * 64 + (i % 3) * 8]);
    const big = N.indexOf(Math.max(...N)), sm = N.indexOf(Math.min(...N)), q0 = rnd(0, 2);
    return { ready: false, init(st) { st.done2 = []; },
      ask: st => { if (!st.ready) { const cur = K.findIndex((_, k) => st.done2.filter(i => items[i] === k).length < N[k]); return `แตะ${K[cur][1]}ทุกตัว แล้วรอยขีดจะขึ้นในตาราง`; } return st.done ? 'ถูกต้อง!' : lv === 0 ? `มี${K[q0][1]}กี่ตัว` : lv === 1 ? 'สัตว์ชนิดใดมีมากที่สุด' : `${K[big][1]}มากกว่า${K[sm][1]}กี่ตัว`; },
      hint: st => !st.ready ? 'แตะเฉพาะสัตว์ชนิดในแถวที่สว่าง ทีละตัว' : 'นับรอยขีด กลุ่มละ 5',
      draw(st) { const cur = K.findIndex((_, k) => st.done2.filter(i => items[i] === k).length < N[k]); let s = j3Bg({ trees: false }) + `<rect x="18" y="40" width="386" height="250" rx="16" fill="#E7F5DD" stroke="#8CC36A" stroke-width="2.5"/>`;
        items.forEach((k, i) => { const d = st.done2.includes(i); s += `<g${d || st.ready ? '' : ` data-t="a${i}" class="ad1-tap"`} opacity="${d ? .3 : 1}"><circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="22" fill="transparent"/>${p1Art(K[k][0], pos[i][0], pos[i][1] + 16, 40)}</g>`; });
        s += `<rect x="414" y="40" width="172" height="250" rx="14" fill="#fff" stroke="#C98A4B" stroke-width="2.5"/>`;
        K.forEach(([a, n], k) => { const y = 84 + k * 74, c = st.done2.filter(i => items[i] === k).length; s += `<rect x="420" y="${y - 30}" width="160" height="64" rx="10" fill="${k === cur && !st.ready ? '#FFF0B8' : '#fff'}" stroke="${k === cur && !st.ready ? '#E5A92E' : '#E8DDB5'}" stroke-width="2.5"/>` + p1Art(a, 444, y + 14, 30) + ad1T(444, y + 30, n, { s: 11, th: 1 }) + j3cTally(474, y, c); });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), cur = K.findIndex((_, k) => st.done2.filter(j => items[j] === k).length < N[k]); if (items[i] !== cur) return { bad: `ตัวนี้คือ${K[items[i]][1]} — ตอนนี้นับ${K[cur][1]}ก่อน` }; st.done2.push(i); sfx.pop && sfx.pop(st.done2.length % 8 + 2); if (st.done2.length === items.length) st.ready = true; },
      key: st => { const cur = K.findIndex((_, k) => st.done2.filter(i => items[i] === k).length < N[k]); return 'a' + items.findIndex((k, i) => k === cur && !st.done2.includes(i)); }, solve(st) { st.done2 = items.map((_, i) => i); st.ready = true; },
      steps: [lv === 0 ? bvlNum(N[q0], [N[q0] + 1, N[q0] - 1, N[(q0 + 1) % 3]], 50) : lv === 1 ? { ans: K[big][1], opts: K.map(x => x[1]), wide: true } : bvlNum(N[big] - N[sm], [N[big], N[big] + N[sm], N[big] - N[sm] + 1], 50)], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${K.map((x, k) => `${x[1]} ${N[k]}`).join(' · ')}` }; },

  /* 1342 อ่านแผนภูมิรูปภาพ */
  c3cRead(_i, _b, _m, r) { const lv = r.lv || 0, K = lv === 0 ? 5 : lv === 1 ? 10 : 4, T = pick(BPC_TH), labs = T.L(); let V = [];
    while (V.length < 4) { const v = (lv === 0 ? rnd(3, 9) * 5 : lv === 1 ? rnd(4, 18) * 5 : rnd(3, 18) * 2); if (!V.includes(v)) V.push(v); }
    const rows = labs.map((l, j) => [l, V[j]]), i = rnd(0, 3), n = Math.ceil(V[i] / K), mx = V.indexOf(Math.max(...V)), mn = V.indexOf(Math.min(...V));
    return { ready: false, init(st) { st.cnt = 0; st.on = []; },
      ask: st => lv < 2 ? (!st.ready ? `แตะรูปของแถว “${labs[i]}” ทีละรูป นับเพิ่มทีละ ${K}${V[i] % K ? ` (ครึ่งรูป = ${K / 2})` : ''}` : st.done ? `${labs[i]} ${V[i]} ${T.u}` : `${labs[i]} มีกี่${T.u}`)
        : !st.ready ? `แตะแถวที่มากที่สุด และแถวที่น้อยที่สุด (${st.on.length}/2)` : st.done ? `ต่างกัน ${V[mx] - V[mn]} ${T.u}` : `แถวที่มากที่สุดมากกว่าแถวที่น้อยที่สุดกี่${T.u} (1 รูปแทน 4)`,
      hint: st => lv < 2 ? `1 รูปแทน ${K}` : !st.ready ? 'แถวที่รูปยาวที่สุดและสั้นที่สุด' : `ต่างกัน ${(V[mx] - V[mn]) / K} รูป × ${K}`,
      draw: st => bpcChart(T, rows, K, lv < 2 ? { tapIco: st.ready ? -1 : i, cnt: st.cnt, hl: i, vals: st.done } : { tapRow: !st.ready, hl: st.ready ? mx : -1, vals: st.done }) + (lv === 2 && st.on.length && !st.done ? st.on.map(j => qzTag(560, 66 + j * 54.5 + 27, j === mx ? 'มาก' : 'น้อย', { s: 12, ...QZ_GRN, w: 44 })).join('') : ''),
      tap(id, st) { if (st.ready) return; const j = +id.slice(1);
        if (lv < 2) { if (j !== st.cnt) return { bad: 'นับจากรูปแรกทางซ้ายไปทีละรูป' }; st.cnt++; sfx.pop && sfx.pop(st.cnt + 1); if (st.cnt === n) st.ready = true; return; }
        if (st.on.includes(j)) return; if (j !== mx && j !== mn) return { bad: `${labs[j]} ไม่ใช่แถวที่มากที่สุดหรือน้อยที่สุด` }; st.on.push(j); sfx.pop && sfx.pop(4); if (st.on.length === 2) st.ready = true; },
      key: st => lv < 2 ? 'i' + st.cnt : 'r' + [mx, mn].find(j => !st.on.includes(j)), solve(st) { st.cnt = n; st.on = [mx, mn]; st.ready = true; },
      steps: [lv < 2 ? bvlNum(V[i], [n, V[i] + K, Math.floor(V[i] / K) * K], 1000) : bvlNum(V[mx] - V[mn], [(V[mx] - V[mn]) / K, V[mx], V[mx] + V[mn]], 1000)], dots: () => [], doneMsg: () => lv < 2 ? `ถูกต้อง! ${labs[i]} ${V[i]} ${T.u}` : `ถูกต้อง! ${V[mx]} − ${V[mn]} = ${V[mx] - V[mn]} ${T.u}` }; },

  /* 1343 เขียนแผนภูมิรูปภาพ */
  c3cBuild(_i, _b, _m, r) { const lv = r.lv || 0, K = lv === 0 ? 5 : lv === 1 ? 10 : 4, H = lv > 0, T = pick(BPC_TH), labs = T.L(); let V = [];
    while (V.length < 4) { const v = lv === 0 ? rnd(2, 9) * 5 : lv === 1 ? rnd(3, 17) * 5 : rnd(3, 17) * 2; if (!V.includes(v)) V.push(v); } if (H && !V.slice(2).some(v => v % K)) V[3] = Math.floor(V[3] / K) * K + K / 2 || K / 2 * 3;
    return { ready: false, init(st) { st.row = 2; st.n = 0; st.h = 0; st.fix = [V[0], V[1]]; },
      ask: st => !st.ready ? `ตาราง: ${labs[2]} ${V[2]} · ${labs[3]} ${V[3]} ${T.u} — วางรูปในแถว “${labs[st.row]}” แล้วแตะ “เสร็จ”` : st.done ? 'ถูกต้อง!' : `${labs[2]}และ${labs[3]}รวมกันกี่${T.u}`,
      hint: st => !st.ready ? `${V[st.row]} ÷ ${K} = ${Math.floor(V[st.row] / K)} รูป${V[st.row] % K ? ` กับครึ่งรูป (${K / 2})` : ''}` : `${V[2]} + ${V[3]}`,
      draw(st) { const rows = labs.map((l, j) => [l, j < 2 ? V[j] : j < st.row ? V[j] : j === st.row && !st.ready ? st.n * K + st.h * K / 2 : st.ready ? V[j] : 0]); let s = bpcChart(T, rows, K, { hl: st.ready ? -1 : st.row, key: `แทน ${K} ${T.u}` }); if (!st.ready) s += bpcBtns(H); return s; },
      tap(id, st) { if (st.ready) return; const need = V[st.row], f = Math.floor(need / K), hf = need % K ? 1 : 0;
        if (id === 'p') { if (st.h) return { bad: 'ครึ่งรูปต้องอยู่ท้ายสุด — แตะ “−1 รูป” เอาครึ่งรูปออกก่อน' }; if (st.n < 10) st.n++; sfx.pop && sfx.pop(3); return; }
        if (id === 'm') { if (st.h) st.h = 0; else if (st.n) st.n--; return; } if (id === 'h') { if (st.h) return { bad: 'ครึ่งรูปมีได้แค่รูปเดียว' }; st.h = 1; return; }
        if (id === 'ok') { const v = st.n * K + st.h * K / 2; if (v !== need) { st.n = 0; st.h = 0; return { bad: `วางไว้ ${v} ${T.u} ไม่ใช่ ${need} — ลองใหม่` }; } sfx.pop && sfx.pop(6); if (st.row === 3) { st.ready = true; return; } st.row++; st.n = 0; st.h = 0; void f; void hf; } },
      key: st => { const need = V[st.row], f = Math.floor(need / K), hf = need % K ? 1 : 0; return st.h && (!hf || st.n !== f) ? 'm' : st.n < f ? 'p' : st.n > f ? 'm' : hf && !st.h ? 'h' : 'ok'; }, solve(st) { st.row = 3; st.ready = true; },
      steps: [bvlNum(V[2] + V[3], [V[2] + V[3] + K, Math.abs(V[2] - V[3]), V[2] + V[3] - K], 1000)], dots: () => [], doneMsg: () => `ถูกต้อง! ${V[2]} + ${V[3]} = ${V[2] + V[3]} ${T.u}` }; },

  /* 1344 อ่านตารางทางเดียว */
  c3cTable(_i, _b, _m, r) { const lv = r.lv || 0, T = pick(J3C_TB); let V = []; while (V.length < 5) { const v = rnd(12, 98) * (T.u === 'คน' ? 10 : 1); if (!V.includes(v)) V.push(v); }
    const rows = T.L.map((l, j) => [l, V[j]]), mx = V.indexOf(Math.max(...V)), [a, b] = shuffle([0, 1, 2, 3, 4]).slice(0, 2), lim = [...V].sort((x, y) => x - y)[2], R = V.map((v, j) => v > lim ? j : -1).filter(j => j >= 0);
    return { ready: false, init(st) { st.on = []; },
      ask: st => lv === 0 ? (!st.ready ? `${T.L[0] === 'จันทร์' ? 'วัน' : ''}ใดมีจำนวนมากที่สุด (แตะแถว)` : st.done ? `${T.L[mx]} ${fmt(V[mx])}` : `มากที่สุดกี่${T.u}`) : lv === 1 ? (!st.ready ? `แตะแถว “${T.L[a]}” และ “${T.L[b]}” (${st.on.length}/2)` : st.done ? 'ถูกต้อง!' : 'สองแถวนี้รวมกันกี่' + T.u) : st.win ? 'ถูกต้อง!' : `แตะทุกแถวที่มากกว่า ${fmt(lim)} ${T.u} (${st.on.length}/${R.length})`,
      hint: () => 'ดูตัวเลขในช่องจำนวน', draw: st => j3cTable(T, rows, { tap: !st.ready && !st.win, on: lv === 0 ? (st.ready ? [mx] : []) : lv === 1 ? st.on : st.win ? R : st.on }),
      tap(id, st) { if (st.ready || st.win) return; const j = +id.slice(1);
        if (lv === 0) { if (j !== mx) return { bad: `${T.L[j]} ${fmt(V[j])} — ยังมีแถวที่มากกว่านี้` }; st.ready = true; sfx.pop && sfx.pop(5); return; }
        if (st.on.includes(j)) return; const ok = lv === 1 ? [a, b].includes(j) : R.includes(j); if (!ok) return { bad: lv === 1 ? `แถวนี้คือ “${T.L[j]}”` : `${fmt(V[j])} ไม่มากกว่า ${fmt(lim)}` };
        st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (lv === 1 && st.on.length === 2) st.ready = true; if (lv === 2 && st.on.length === R.length) st.win = true; },
      key: st => 'r' + (lv === 0 ? mx : lv === 1 ? [a, b].find(j => !st.on.includes(j)) : R.find(j => !st.on.includes(j))), solve(st) { st.on = lv === 1 ? [a, b] : R.slice(); lv === 2 ? st.win = true : st.ready = true; },
      steps: lv === 0 ? [j3Num(V[mx], [V[mx] - 10, [...V].sort((x, y) => y - x)[1]])] : lv === 1 ? [j3Num(V[a] + V[b], [Math.abs(V[a] - V[b]), V[a] + V[b] + 10, V[a] + V[b] - 100])] : [], dots: () => [], doneMs: 1800,
      revealMsg: () => R.map(j => T.L[j]).join(' '), doneMsg: () => lv === 1 ? `ถูกต้อง! ${fmt(V[a])} + ${fmt(V[b])} = ${fmt(V[a] + V[b])}` : 'ถูกต้อง!' }; },

  /* 1345 เติมตารางจากรอยขีด */
  c3cFill(_i, _b, _m, r) { const lv = r.lv || 0, K = shuffle(J3C_AN.slice()).slice(0, lv === 2 ? 4 : 3); let N; for (;;) { N = K.map(() => rnd(lv === 0 ? 3 : 6, lv === 0 ? 9 : 17)); if (new Set(N).size === N.length) break; }
    const tot = N.reduce((x, y) => x + y, 0), C = N.map(n => shuffle([...new Set([n, n + 1, n - 1, n + 5, n - 5].filter(v => v > 0))].slice(0, 3)));
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `นับรอยขีดของ${K[st.k][1]} แล้วแตะจำนวนที่ถูก` : st.done ? `รวม ${tot} ตัว` : 'สัตว์ทั้งหมดรวมกันกี่ตัว',
      hint: st => !st.ready ? 'กลุ่มที่มีขีดทับนับเป็น 5' : N.join(' + '),
      draw(st) { let s = `<rect width="600" height="340" fill="#F2E6C9"/><rect x="14" y="14" width="312" height="${K.length * 62 + 42}" rx="14" fill="#fff" stroke="#C98A4B" stroke-width="2.5"/>` + ad1T(170, 40, 'รอยขีดนับ', { s: 16, th: 1, c: '#6B3E12' });
        K.forEach(([a, n], i) => { const y = 82 + i * 62; s += `<rect x="22" y="${y - 28}" width="296" height="56" rx="10" fill="${i === st.k && !st.ready ? '#FFF0B8' : '#fff'}" stroke="${i === st.k && !st.ready ? '#E5A92E' : 'none'}" stroke-width="2.5"/>` + p1Art(a, 52, y + 6, 30) + ad1T(52, y + 24, n, { s: 11, th: 1 }) + j3cTally(108, y, N[i], 28); });
        s += j3cTable({ t: '', u: 'ตัว', h: 'สัตว์' }, K.map((x, i) => [x[1], N[i]]), { hide: K.map((_, i) => i).filter(i => i >= st.k && !st.ready), hl: st.ready ? -1 : st.k, x0: 338, w: 252, nobg: 1 });
        if (!st.ready) C[st.k].forEach((v, j) => { s += `<g data-t="c${j}" class="ad1-tap"><rect x="${366 + j * 72}" y="286" width="62" height="46" rx="12" fill="#EEF6FF" stroke="#2F7BC0" stroke-width="2.5"/>${ad1T(397 + j * 72, 317, v, { s: 20, c: '#1F5F94' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const v = C[st.k][+id.slice(1)]; if (v !== N[st.k]) return { bad: `นับใหม่: กลุ่มละ 5 แล้วนับต่อทีละ 1` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === K.length) st.ready = true; },
      key: st => 'c' + C[st.k].indexOf(N[st.k]), solve(st) { st.k = K.length; st.ready = true; },
      steps: [bvlNum(tot, [tot + 1, tot - 5, tot + 10], 1000)], dots: () => [], doneMsg: () => `ถูกต้อง! ${N.join(' + ')} = ${tot}` }; }
});

[[1341, 'c3cTally', 'นักสำรวจป่า'], [1342, 'c3cRead', 'อ่านแผนภูมิในป่า'], [1343, 'c3cBuild', 'เขียนแผนภูมิในป่า'], [1344, 'c3cTable', 'ตารางในป่า'], [1345, 'c3cFill', 'เติมตารางจากรอยขีด']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P3C5.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
