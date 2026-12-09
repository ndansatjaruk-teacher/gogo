/* =========================================================
   v420 แบบฝึกหัดเสริม ป.5 บทที่ 2 ทศนิยม (ด่าน 541–562) · Q.addPlay · คำนำหน้า k5e · ชนิดเกม c5e* · ใช้ตัวช่วย k5* ของ p5qf.js (ฉากถ้ำ k5Bg, k5Fr, k5Expr, k5Line …)
   541 c5eTen    เลือกตัวคูณให้ตัวส่วนเป็น 10 แถบคริสตัลแบ่งใหม่เป็น 10 ช่อง → ทศนิยม 1 ตำแหน่ง
   542 c5eHund   เลือกตัวคูณให้ตัวส่วนเป็น 100 ตาราง 100 ช่องระบายตาม → ทศนิยม 2 ตำแหน่ง
   543 c5eThou   เครื่องจักรส่วนพัน: เลือกเฟืองตัวคูณ (8 → 125, 40 → 25 …) → ทศนิยม 3 ตำแหน่ง
   544 c5eRound0 / 545 c5eRound1 / 546 c5eRound2  ค่าประมาณ: เนินคริสตัล (เลือกคู่จำนวนเต็ม แล้วกลิ้ง) · แว่นขยาย (แตะช่องบนไม้บรรทัด แล้วกลิ้ง) · ลิฟต์ (เลือกชั้น แล้วขึ้น/ลง)
   547 c5eRepeat กบกระโดดบนเส้นจำนวน: เลือกขนาดกระโดด แล้วกระโดดซ้ำ = การคูณ
   548 c5eFrac   แตะทศนิยมให้เป็นเศษส่วน คูณตัวเศษ แล้วแตะช่องวางจุด (ส่วน 100 → 2 ตำแหน่ง)
   549 c5eColMul ตั้งคูณ (ไม่สนจุด) กดผลคูณทีละหลักจากขวา เห็นตัวทด แล้วแตะช่องวางจุด
   550 c5eShift / 556 c5eShiftD  ตารางหลัก: แตะเลื่อนตัวเลข ← (× 10, 100, 1,000) หรือ → (÷) แล้วกดเสร็จ
   551 c5eDxD    ตาราง 100 ช่อง: ระบายแนวตั้ง a ส่วนสิบ แนวนอน b ส่วนสิบ → ช่องทับ = ผลคูณ
   552 c5eColDD  นับตำแหน่งทศนิยมของตัวตั้งและตัวคูณ (แตะเลขหลังจุด) แล้วแตะช่องวางจุดในผลคูณ
   553 c5eDivFrac ทศนิยม → เศษส่วน แล้วหาร: ตาราง 100 ช่องแบ่งสีเป็นกลุ่มเท่า ๆ กัน
   554 c5eLongDiv / 555 c5eZero  แจกบล็อกหลักหน่วย ส่วนสิบ ส่วนร้อยใส่ถุง ที่เหลือแลกเป็นหลักถัดไป (เติม 0)
   557 c5eLen / 558 c5eMass / 559 c5eVol  วางไม้เมตร · วางตุ้ม · เทน้ำ แล้วเปลี่ยนหน่วยเป็นทศนิยม
   560 c5eWord1 / 561 c5eWord2 / 562 c5eShow  โจทย์ 1 ขั้น (นักสืบโจทย์) · ร้านค้าในถ้ำ (หยิบของตามรายการ) · เรียงการ์ดวิธีทำ
   ไฟล์นี้อยู่หลัง p5qf.js
   ========================================================= */
const k5eF = (n, dp) => (n / 10 ** dp).toFixed(dp);
const k5eT = v => String(+(+v).toFixed(6));
const k5eFm = s => { const [a, b] = String(s).split('.'); return fmt(+a) + (b != null ? '.' + b : ''); };
const k5eO = (ans, wr, n = 3) => { ans = String(ans); const o = [], av = +ans.replace(/,/g, ''); [...(wr || []).map(String), ...[av + .1, av * 10, av / 10, av + 1, av + .01].map(v => k5eT(v))].forEach(w => { const wv = +String(w).replace(/,/g, ''); if (w && w !== ans && !/NaN|-|e|undefined/.test(w) && !(Math.abs(wv - av) < 1e-9 && /^[\d.,]+$/.test(w)) && !o.includes(w)) o.push(w); }); return { ans, opts: shuffle([ans, ...o.slice(0, n)]), wide: true }; };
const K5E_PL = ['พัน', 'ร้อย', 'สิบ', 'หน่วย', 'ส่วนสิบ', 'ส่วนร้อย', 'ส่วนพัน'];
/* ตัวเลขเรียงในช่อง: แตะช่องว่างระหว่างหลักเพื่อวางจุด · ds = สตริงตัวเลข (เติม 0 ข้างหน้าแล้ว) · pad = จำนวน 0 ที่เติม */
const k5eGaps = (cx, y, ds, pad, st, ok, tap) => { const n = ds.length, w = 46, x0 = cx - n * w / 2; let s = '';
  for (let i = 0; i < n; i++) s += `<rect x="${x0 + i * w + 4}" y="${y - 30}" width="${w - 8}" height="54" rx="10" fill="${i < pad ? '#F3EEFA' : '#fff'}" stroke="${i < pad ? '#C9B4F2' : '#7B5CD6'}" stroke-width="2.5"${i < pad ? ' stroke-dasharray="5 4"' : ''}/>` + ad1T(x0 + i * w + w / 2, y + 10, ds[i], { s: 30, c: i < pad ? '#B5A8D8' : '#2B2550' });
  for (let i = 1; i < n; i++) { const gx = x0 + i * w, on = ok === i; s += tap && ok == null ? `<g data-t="g${i}" class="ad1-tap"><rect x="${gx - 12}" y="${y - 34}" width="24" height="62" rx="8" fill="#FFF1C9" stroke="#E5A92E" stroke-width="2" stroke-dasharray="4 3"/></g>` : on ? `<circle class="${st && k5J(st) ? 'k5-pop' : ''}" cx="${gx}" cy="${y + 16}" r="6" fill="#E5487A"/>` : ''; }
  return s; };

Object.assign(AD1_GEN, Object.fromEntries(['c5eTen', 'c5eHund', 'c5eThou', 'c5eRound0', 'c5eRound1', 'c5eRound2', 'c5eRepeat', 'c5eFrac', 'c5eColMul', 'c5eShift', 'c5eDxD', 'c5eColDD', 'c5eDivFrac', 'c5eLongDiv', 'c5eZero', 'c5eShiftD', 'c5eLen', 'c5eMass', 'c5eVol', 'c5eWord1', 'c5eWord2', 'c5eShow'].map(k => [k, i => [i, 0, i % 3]])));

/* 541 / 542 / 543 เศษส่วน → ทศนิยม (ตัวส่วน P = 10, 100, 1,000) */
function k5eToDec(P, r) { const lv = r.lv || 0, D = { 10: [2, 5], 100: [4, 20, 25, 50], 1000: [8, 40, 125, 200, 250, 500] }[P], dp = Math.log10(P); let n = 1, b = D[0], k = 0;
  for (let t = 0; t < 400; t++) { const bb = pick(D), kk = lv === 2 ? rnd(1, P === 100 ? 1 : 2) : 0, nn = rnd(1, bb - 1); if (k5G(nn, bb) !== 1) continue; if (P === 10 && lv === 1) { const n2 = rnd(bb + 1, 3 * bb - 1); if (n2 % bb === 0) continue; b = bb; n = n2; k = 0; break; } b = bb; n = nn; k = kk; break; }
  const m = P / b, N = k * b + n, NP = N * m, F = k ? k5M(k, n, b) : `${n}/${b}`, ans = k5eF(NP, dp), G = P === 10 ? [2, 5, 10] : P === 100 ? [2, 4, 5, 25] : [2, 4, 5, 8, 25, 125];
  const wr = [`${k}.${n}`, k5eF(NP, dp + 1), k5eF(NP, Math.max(1, dp - 1)), `${n}.${b}`, `${k}.${b}`, k5eF(NP * 10, dp), String(NP)];
  return { ready: false, init(st) { st.ok = false; },
    ask: st => !st.ok ? `${F} — ต้องคูณทั้งตัวเศษและตัวส่วนด้วยเท่าใด ตัวส่วนจึงเป็น ${fmt(P)}` : st.done ? `${F} = ${ans}` : `${F} = ${fmt(NP)}/${fmt(P)} เขียนเป็นทศนิยมได้เท่าใด`,
    hint: st => !st.ok ? `${b} × ${m} = ${fmt(P)}` : `ส่วน ${fmt(P)} → ทศนิยม ${dp} ตำแหน่ง: ${fmt(NP)}/${fmt(P)} = ${ans}`,
    draw(st) { let s = k5Bg(); const J = k5J(st);
      if (P === 10) { const nb = Math.ceil(N / b - 1e-9); for (let i = 0; i < nb; i++) { const fill = Math.min(b, N - i * b), y = 52 + i * 58; s += `<g class="${J && st.ok ? 'k5-pop' : ''}">${j3fBar(50, y, 380, 42, st.ok ? 10 : b, k5Set(st.ok ? fill * m : fill, K5C[i % 3]))}</g>` + ad1T(456, y + 29, i < k ? '1' : '', { s: 18, c: '#6A55D6' }); } }
      else if (P === 100) { const grids = k ? 2 : 1, cs = grids > 1 ? 17 : 21; for (let g = 0; g < grids; g++) { const x0 = 40 + g * (cs * 10 + 24), cnt = g < k ? 100 : NP - k * 100, whole = g < k;
          for (let i = 0; i < 100; i++) { const on = st.ok || whole ? i < cnt : false; s += `<rect x="${x0 + (i % 10) * cs}" y="${48 + Math.floor(i / 10) * cs}" width="${cs}" height="${cs}" fill="${on ? K5C[g ? 1 : 0] : '#FFFDF6'}" stroke="#B59CF5" stroke-width="1"/>`; }
          s += `<rect x="${x0}" y="48" width="${cs * 10}" height="${cs * 10}" fill="none" stroke="#6A55D6" stroke-width="2.5"/>`; if (!st.ok && !whole) { const cw = cs * 10; s += ad1T(x0 + cw / 2, 48 + cw / 2 + 8, '?', { s: 34, c: '#C9B4F2' }); } } }
      else { s += k5Card(34, 52, 150, 120, '#7B5CD6') + k5Fr(109, 112, F, 26, '#5B3FB8') + `<path d="M186 112 H226" stroke="#B59CF5" stroke-width="6" stroke-dasharray="8 6"/>` + k5Card(228, 40, 156, 144, '#6A55D6', '#EDE6FB');
        [[268, 84, 22], [338, 92, 28], [298, 140, 20]].forEach(([x, y, R], q) => { s += `<g class="${J && st.ok ? 'k5-pop' : ''}"><circle cx="${x}" cy="${y}" r="${R}" fill="${['#F6C85F', '#B59CF5', '#6FD0E0'][q]}" stroke="#4A3F7A" stroke-width="2.5" stroke-dasharray="5 3"/><circle cx="${x}" cy="${y}" r="${R * .35}" fill="#fff" stroke="#4A3F7A" stroke-width="2"/></g>`; });
        s += `<path d="M386 112 H426" stroke="#B59CF5" stroke-width="6" stroke-dasharray="8 6"/>` + k5Card(428, 52, 150, 120, st.ok ? '#1E9C70' : '#C9B4F2', st.ok ? '#E3F6EE' : '#fff') + (st.ok ? `<g class="${J ? 'k5-in' : ''}">${k5Fr(503, 112, `${NP}/${P}`, 22, '#1E9C70')}</g>` : ad1T(503, 124, '?', { s: 34, c: '#C9B4F2' }));
        if (st.ok && st.step > 0 || st.done) s += k5Card(150, 196, 300, 50, '#1E9C70') + ad1T(300, 230, `= ${ans}`, { s: 26, c: '#1E9C70' }); }
      if (P !== 1000) s += k5Card(P === 10 ? 470 : 432, 50, P === 10 ? 112 : 150, 150) + k5Fr(P === 10 ? 526 : 507, 96, F, 22, '#5B3FB8') + (st.ok ? ad1T(P === 10 ? 526 : 507, 146, '=', { s: 22, c: '#C2185B' }) + k5Fr(P === 10 ? 526 : 507, 176, `${NP}/${fmt(P)}`, 17, '#1E9C70') : '');
      if (!st.ok) G.forEach((g, q) => { s += bvlBtn('m' + g, (P === 1000 ? 30 : 40) + q * (P === 1000 ? 92 : 104), 262, P === 1000 ? 84 : 94, 52, '× ' + g, '#7B5CD6', 20); });
      return s; },
    tap(id, st) { if (st.ok) return; const g = +id.slice(1); if (b * g !== P) return { bad: `${b} × ${g} = ${fmt(b * g)} ไม่ใช่ ${fmt(P)}` }; st.ok = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
    key: () => 'm' + m, solve(st) { st.ok = true; st.ready = true; },
    steps: [k5eO(ans, wr)], dots: () => [], doneMsg: () => `ถูกต้อง! ${F} = ${fmt(NP)}/${fmt(P)} = ${ans}` }; }

/* 544 / 545 / 546 ค่าประมาณ (p = 1, 0.1, 0.01) */
function k5eRound(p, r) { const lv = r.lv || 0, pd = p === 1 ? 0 : Math.round(-Math.log10(p)), xd = pd + (lv === 1 && p === 1 ? 2 : 1), U = 10 ** xd, Pu = Math.round(p * U); let X;
  for (let t = 0; t < 99; t++) { const base = rnd(1, 40) * Pu + (p === 1 ? 0 : rnd(0, 9) * Pu), off = lv === 2 ? Pu / 2 : rnd(1, Pu - 1); if (lv < 2 && off === Pu / 2) continue; if (lv === 1 && p === 1 && off % 10 === 0) continue; X = base + off; break; }
  const lo = Math.floor(X / Pu) * Pu, hi = lo + Pu, mid = lo + Pu / 2, up = X >= mid, ans = up ? hi : lo, S = v => k5eF(v, xd), Sp = v => k5eF(v / 10 ** (xd - pd), pd), nm = p === 1 ? 'จำนวนเต็มหน่วย' : `ทศนิยม ${pd} ตำแหน่ง`;
  const style = p === 1 ? 'hill' : p === .1 ? 'zoom' : 'lift', C = shuffle([[lo, hi], [lo - Pu, lo], [hi, hi + Pu]].filter(([a]) => a >= 0)), seg = Math.floor((X - Math.floor(X / (Pu * 10)) * Pu * 10) / Pu), z0 = Math.floor(X / (Pu * 10)) * Pu * 10;
  const look = p === 1 ? 'ส่วนสิบ' : p === .1 ? 'ส่วนร้อย' : 'ส่วนพัน', dig = Math.floor((X - lo) / (Pu / 10)) % 10;
  return { ready: false, init(st) { st.br = null; st.dir = null; },
    ask: st => st.br == null ? (style === 'zoom' ? `${S(X)} อยู่ช่องไหนบนไม้บรรทัด — แตะช่อง` : `${S(X)} อยู่ระหว่าง${p === 1 ? 'จำนวนเต็ม' : 'ทศนิยม ' + pd + ' ตำแหน่ง'}คู่ไหน — แตะป้าย`) : !st.ready ? `${style === 'lift' ? 'ลิฟต์' : 'ลูกบอล'}อยู่ที่ ${S(X)} จะ${style === 'lift' ? 'ไปชั้นไหน' : 'กลิ้งไปทางไหน'} (กึ่งกลาง ${S(mid)})` : st.done ? `ค่าประมาณเป็น${nm}ของ ${S(X)} คือ ${Sp(ans)}` : `ค่าประมาณเป็น${nm}ของ ${S(X)} คือเท่าใด`,
    hint: st => st.br == null ? `ตัดตำแหน่งที่ต่ำกว่าหลัก${p === 1 ? 'หน่วย' : 'ทศนิยม ' + pd + ' ตำแหน่ง'}ออกได้ ${Sp(lo)} อีกจำนวนคือ ${Sp(hi)}` : !st.ready ? `ดูเลขหลัก${look}: ${dig} ${dig >= 5 ? 'ตั้งแต่ 5 ขึ้นไป ปัดขึ้น' : 'น้อยกว่า 5 ปัดลง'}` : `${up ? 'ปัดขึ้น' : 'ปัดลง'} ได้ ${Sp(ans)}`,
    draw(st) { let s = k5Bg();
      if (st.br == null) { s += qzTag(300, 74, S(X), { s: 30, ...QZ_BLU, w: 200 });
        if (style === 'zoom') { const XX = v => 50 + (v - z0) / (Pu * 10) * 500; for (let i = 0; i < 10; i++) s += `<g data-t="z${i}" class="ad1-tap"><rect x="${XX(z0 + i * Pu)}" y="150" width="50" height="70" fill="${i % 2 ? '#EDE6FB' : '#F8F4FF'}" stroke="#B59CF5" stroke-width="1.5"/></g>`;
          for (let i = 0; i <= 10; i++) s += `<path d="M${XX(z0 + i * Pu)} 220 v16" stroke="#6A55D6" stroke-width="2.5"/>` + (i % 2 === 0 || true ? ad1T(XX(z0 + i * Pu), 256 + (i % 2) * 20, Sp(z0 + i * Pu), { s: 13, c: '#6A55D6' }) : ''); s += `<path d="M50 220 H550" stroke="#6A55D6" stroke-width="3"/>` }
        else C.forEach(([a, b], j) => { s += `<g data-t="b${j}" class="ad1-tap">${k5Card(48 + j * 182, 158, 166, 76, '#7B5CD6', '#F4EEFF')}${ad1T(131 + j * 182, 190, Sp(a), { s: 20, c: '#5B3FB8' })}${ad1T(131 + j * 182, 220, 'ถึง ' + Sp(b), { s: 17, c: '#5B3FB8', th: 1 })}</g>`; });
        return s; }
      const t = (X - lo) / Pu;
      if (style !== 'lift') { const XL = v => 80 + (v - lo) / Pu * 440, cy = 226, H = 106; s += `<path d="M${XL(lo) - 20} ${cy} ${range(0, 40).map(k => `L${XL(lo + k * Pu / 40).toFixed(1)} ${(cy - H * Math.sin(k / 40 * Math.PI)).toFixed(1)}`).join(' ')} L${XL(hi) + 20} ${cy} V300 H${XL(lo) - 20}Z" fill="${style === 'zoom' ? '#CFE9F2' : '#E3D9F7'}" stroke="#6A55D6" stroke-width="3"/>`;
        for (let k = 1; k < 10; k++) s += `<circle cx="${XL(lo + k * Pu / 10)}" cy="${cy - H * Math.sin(k / 10 * Math.PI) + 8}" r="3" fill="#6A55D6"/>`;
        s += `<path d="M${XL(lo)} ${cy} v14 M${XL(hi)} ${cy} v14 M${XL(mid)} ${cy - H} v-12" stroke="#4A3F7A" stroke-width="3"/>` + qzTag(XL(lo), cy + 34, Sp(lo), { s: 17, ...(st.ready && ans === lo ? QZ_GRN : QZ_BLU), w: 110 }) + qzTag(XL(hi), cy + 34, Sp(hi), { s: 17, ...(st.ready && ans === hi ? QZ_GRN : QZ_BLU), w: 110 }) + ad1T(XL(mid), cy - H - 18, `กึ่งกลาง ${S(mid)}`, { s: 13, c: '#6A55D6', th: 1 });
        const bx = st.ready ? XL(ans) : XL(X), by = st.ready ? cy - 14 : cy - H * Math.sin(t * Math.PI) - 14; s += `<g class="${st.ready && k5J(st) ? 'k5-fly' : ''}" style="--fx:${(XL(X) - bx).toFixed(0)}px;--fy:${(cy - H * Math.sin(t * Math.PI) - 14 - by).toFixed(0)}px">${k5Gem(bx, by + 14, 30, '#E5487A')}</g>` + (st.ready ? '' : ad1T(bx, by - 22, S(X), { s: 15, c: '#C2185B' }));
        if (!st.ready) s += bvlBtn('L', 30, 30, 170, 48, '← กลิ้งซ้าย', '#7B5CD6', 17) + bvlBtn('R', 400, 30, 170, 48, 'กลิ้งขวา →', '#7B5CD6', 17); }
      else { const Y = v => 296 - (v - lo) / Pu * 240, x = 230; s += `<rect x="${x - 60}" y="40" width="120" height="270" rx="10" fill="#FBF8FF" stroke="#6A55D6" stroke-width="3"/>`;
        for (let k = 0; k <= 10; k++) s += `<path d="M${x + 60} ${Y(lo + k * Pu / 10)} h${k % 5 ? 10 : 22}" stroke="#6A55D6" stroke-width="${k % 5 ? 2 : 3}"/>`;
        s += `<path d="M${x - 60} ${Y(mid)} H${x + 82}" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="6 4"/>` + ad1T(x + 88, Y(mid) + 5, `กึ่งกลาง ${S(mid)}`, { s: 13, c: '#E5487A', th: 1, a: 'start' }) + qzTag(x + 140, Y(hi), `ชั้น ${Sp(hi)}`, { s: 15, ...(st.ready && ans === hi ? QZ_GRN : QZ_BLU), w: 120, th: 1 }) + qzTag(x + 140, Y(lo), `ชั้น ${Sp(lo)}`, { s: 15, ...(st.ready && ans === lo ? QZ_GRN : QZ_BLU), w: 120, th: 1 });
        const cy = st.ready ? Y(ans) : Y(X); s += `<g class="${st.ready && k5J(st) ? 'k5-fly' : ''}" style="--fy:${(Y(X) - cy).toFixed(0)}px"><rect x="${x - 40}" y="${cy - 22}" width="80" height="44" rx="8" fill="#F6C85F" stroke="#B5850F" stroke-width="2.5"/>${ad1T(x, cy + 6, st.ready ? Sp(ans) : S(X), { s: 15, c: '#6B3E12' })}</g>`;
        if (!st.ready) s += bvlBtn('R', 430, 70, 150, 56, 'ขึ้น ↑', '#7B5CD6', 19) + bvlBtn('L', 430, 230, 150, 56, 'ลง ↓', '#2F7BC0', 19); }
      return s; },
    tap(id, st) { if (st.ready) return; if (st.br == null) { if (style === 'zoom') { if (+id.slice(1) !== seg) return { bad: `${S(X)} อยู่ระหว่าง ${Sp(lo)} กับ ${Sp(hi)}` }; st.br = seg; } else { const [a] = C[+id.slice(1)]; if (a !== lo) return { bad: `${S(X)} ไม่ได้อยู่ระหว่าง ${Sp(a)} กับ ${Sp(a + Pu)}` }; st.br = +id.slice(1); } sfx.pop && sfx.pop(3); return; }
      if ((id === 'R') !== up) return { bad: `เลขหลัก${look}คือ ${dig} ${dig >= 5 ? 'ตั้งแต่ 5 ขึ้นไป ต้องปัดขึ้น' : 'น้อยกว่า 5 ต้องปัดลง'}` }; st.dir = id; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
    key: st => st.br == null ? (style === 'zoom' ? 'z' + seg : 'b' + C.findIndex(([a]) => a === lo)) : up ? 'R' : 'L', solve(st) { st.br = 0; st.dir = up ? 'R' : 'L'; st.ready = true; },
    steps: [k5eO(Sp(ans), [Sp(up ? lo : hi), S(X), Sp(ans + Pu), Sp(Math.max(0, ans - Pu))])], dots: () => [], doneMsg: () => `ถูกต้อง! หลัก${look}เป็น ${dig} → ${up ? 'ปัดขึ้น' : 'ปัดลง'} ${S(X)} ≈ ${Sp(ans)}` }; }

Object.assign(AD1_GAMES, {
  c5eTen: (_i, _b, _m, r) => k5eToDec(10, r), c5eHund: (_i, _b, _m, r) => k5eToDec(100, r), c5eThou: (_i, _b, _m, r) => k5eToDec(1000, r),
  c5eRound0: (_i, _b, _m, r) => k5eRound(1, r), c5eRound1: (_i, _b, _m, r) => k5eRound(.1, r), c5eRound2: (_i, _b, _m, r) => k5eRound(.01, r),

  /* 547 กบกระโดดบนเส้นจำนวน */
  c5eRepeat: (_i, _b, _m, r) => { const lv = r.lv || 0, dp = lv === 2 ? 2 : 1, n = rnd(3, lv ? 5 : 6); let A = 3;
    for (let t = 0; t < 99; t++) { A = dp === 1 ? (lv ? rnd(11, 19) : rnd(2, 9)) : pick([25, 15, 35, 45, 75]); if ((A * n) / 10 ** dp <= 9) break; }
    const a = k5eF(A, dp), P = A * n, ans = k5eT(k5eF(P, dp)), top = Math.ceil(P / 10 ** dp), X = v => 50 + v / top * 500, plus = Array(n).fill(a).join(' + '), card = shuffle([['s1', `+${a}`], ['s2', `+${n}`]]);
    return { ready: false, init(st) { st.sz = false; st.j = 0; },
      ask: st => !st.sz ? `${a} × ${n} — กบต้องกระโดดครั้งละเท่าใด แตะป้าย` : !st.ready ? `แตะกบให้กระโดดครั้งละ ${a} (${st.j}/${n} ครั้ง)` : st.done ? `${a} × ${n} = ${ans}` : st.step === 0 ? `${a} × ${n} หมายถึงข้อใด` : `${a} × ${n} = ?`,
      hint: st => !st.sz ? `${a} × ${n} คือ ${a} บวกกัน ${n} ครั้ง` : !st.ready ? 'แตะกบ' : st.step === 0 ? `${a} บวกกัน ${n} ครั้ง` : `ดูว่ากบหยุดที่จุดไหน`,
      draw(st) { let s = k5Bg(); const J = k5J(st), y = 250;
        s += `<path d="M40 ${y} H560" stroke="#6A55D6" stroke-width="4" stroke-linecap="round"/>`; for (let v = 0; v <= top; v++) s += `<path d="M${X(v)} ${y - 12} v24" stroke="#6A55D6" stroke-width="3"/>` + ad1T(X(v), y + 36, v, { s: 18, c: '#6A55D6' });
        for (let k = 1; k < top * 10; k++) if (k % 10) s += `<path d="M${X(k / 10)} ${y - 6} v12" stroke="#B59CF5" stroke-width="1.5"/>`;
        for (let k = 0; k < st.j; k++) { const x1 = X(k * A / 10 ** dp), x2 = X((k + 1) * A / 10 ** dp); s += `<path class="${J && k === st.j - 1 ? 'k5-in' : ''}" d="M${x1.toFixed(1)} ${y - 6} Q${((x1 + x2) / 2).toFixed(1)} ${y - 70} ${x2.toFixed(1)} ${y - 6}" fill="none" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="5 4"/>` + ad1T(((x1 + x2) / 2).toFixed(1), y - 44 - (k % 2) * 16, '+' + a, { s: 12, c: '#C2185B' }); }
        const fx = X(st.j * A / 10 ** dp); s += `<g${st.sz && !st.ready ? ' data-t="j" class="ad1-tap"' : ''}><rect x="${fx - 30}" y="${y - 58}" width="60" height="56" fill="transparent"/><g class="${J && st.j ? 'k5-in' : ''}">${p1Art('frog', fx, y - 4, 52)}</g></g>` + (st.j ? ad1T(fx, y - 64, k5eT(k5eF(st.j * A, dp)), { s: 15, c: '#1E9C70' }) : '');
        if (!st.sz) card.forEach(([id, t], q) => { s += `<g data-t="${id}" class="ad1-tap">${k5Card(150 + q * 160, 70, 140, 64, '#7B5CD6', '#F4EEFF')}${ad1T(220 + q * 160, 112, t, { s: 24, c: '#5B3FB8' })}</g>`; });
        else s += k5Card(130, 58, 340, 70) + ad1T(300, 104, st.ready && st.step > 0 ? `${a} × ${n} = ${st.done ? ans : '?'}` : `${a} × ${n} : กระโดด ${st.j}/${n}`, { s: 22, c: '#5B3FB8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (!st.sz) { if (id !== 's1') return { bad: `${a} × ${n} คือ ${a} บวกกัน ${n} ครั้ง กระโดดครั้งละ ${a}` }; st.sz = true; sfx.pop && sfx.pop(3); return; } st.j++; k5Mk(st); sfx.pop && sfx.pop(st.j + 2); if (st.j === n) st.ready = true; },
      key: st => !st.sz ? 's1' : 'j', solve(st) { st.sz = true; st.j = n; st.ready = true; },
      steps: [k5eO(plus, [Array(Math.min(n, 4)).fill(n).join(' + ') + (n > 4 ? ' + …' : ''), `${a} + ${n}`, Array(n).fill(k5eF(A, dp + 1)).join(' + ')]), k5eO(ans, [k5eF(P, dp + 1), String(P), k5eT(k5eF(P + A, dp)), k5eT(k5eF(A + n * 10 ** dp, dp))])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${plus} = ${a} × ${n} = ${ans}` }; },

  /* 548 ทศนิยม × จำนวนนับ ผ่านเศษส่วน: แตะวางจุด */
  c5eFrac: (_i, _b, _m, r) => { const lv = r.lv || 0, dp = lv === 0 ? 1 : 2; let A = 12, n = 3; for (let t = 0; t < 99; t++) { A = dp === 1 ? rnd(2, 49) : rnd(lv === 2 ? 101 : 11, lv === 2 ? 499 : 99); n = rnd(2, 9); if (A % 10 && (A * n) % 10) break; }
    const a = k5eF(A, dp), P = A * n, Pd = 10 ** dp, ds0 = String(P), pad = Math.max(0, dp + 1 - ds0.length), ds = '0'.repeat(pad) + ds0, gi = ds.length - dp, ans = k5eF(P, dp);
    return { ready: false, init(st) { st.f = false; st.g = null; },
      ask: st => !st.f ? `${a} × ${n} — แตะ ${a} เปลี่ยนเป็นเศษส่วนก่อน` : !st.ready ? `${fmt(P)}/${fmt(Pd)} ส่วน ${fmt(Pd)} คือทศนิยม ${dp} ตำแหน่ง — แตะช่องที่ต้องวางจุด` : st.done ? `${a} × ${n} = ${ans}` : `${a} × ${n} = ?`,
      hint: st => !st.f ? `${a} = ${A}/${Pd}` : !st.ready ? `นับจากขวาไป ${dp} หลัก แล้ววางจุด${pad ? ' (เติม 0 ข้างหน้าแล้ว)' : ''}` : `${fmt(P)}/${fmt(Pd)} = ${ans}`,
      draw(st) { let s = k5Bg() + k5Card(40, 34, 520, 110); const J = k5J(st);
        s += k5Expr(300, 88, st.f ? [`${A}/${Pd}`, '×', String(n), '=', `${P}/${Pd}`] : [a, '×', String(n)], 28, '#2B2550', { tap: st.f ? {} : { 0: 'd' }, col: { 0: '#5B3FB8', 4: '#1E9C70' }, cls: J && st.f && !st.g ? { 0: 'k5-flip', 4: 'k5-in' } : {} });
        if (st.f) s += k5Card(100, 168, 400, 110, '#1E9C70', '#F3FBF7') + ad1T(300, 196, `${fmt(P)} ÷ ${fmt(Pd)} → วางจุด`, { s: 16, c: '#1E6B50', th: 1 }) + k5eGaps(300, 240, ds, pad, st, st.g, !st.ready);
        if (st.done) s += qzTag(300, 306, `= ${ans}`, { s: 22, ...QZ_GRN, w: 160 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'd') { st.f = true; k5Mk(st); sfx.pop && sfx.pop(4); return; } if (!st.f) return; const g = +id.slice(1); if (g !== gi) return { bad: `ส่วน ${fmt(Pd)} → ทศนิยม ${dp} ตำแหน่ง: หลังจุดต้องมี ${dp} หลัก` }; st.g = g; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: st => !st.f ? 'd' : 'g' + gi, solve(st) { st.f = true; st.g = gi; st.ready = true; },
      steps: [k5eO(ans, [k5eF(P, dp + 1), k5eF(P, Math.max(0, dp - 1)), k5eT(k5eF(A + n, dp)), String(P)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} × ${n} = ${A}/${Pd} × ${n} = ${fmt(P)}/${fmt(Pd)} = ${ans}` }; },

  /* 549 ตั้งคูณทศนิยมกับจำนวนนับ */
  c5eColMul: (_i, _b, _m, r) => { const lv = r.lv || 0, dp = lv === 0 ? 1 : 2; let A = 236, n = 4; for (let t = 0; t < 199; t++) { A = lv === 0 ? rnd(12, 99) : lv === 1 ? rnd(101, 999) : rnd(1001, 4999); n = rnd(lv === 2 ? 2 : 3, lv === 2 ? 6 : 9); if (A % 10 && (A * n) % 10) break; }
    const P = A * n, dg = (x, i) => Math.floor(x / 10 ** i) % 10, NP = String(P).length, NA = String(A).length, CR = []; let c = 0; for (let i = 0; i < NP; i++) { CR.push(c); c = Math.floor((dg(A, i) * n + c) / 10); }
    const a = k5eF(A, dp), ans = k5eF(P, dp), gi = NP - dp, cw = 50, xr = 300 + (NP - 1) * cw / 2, Xc = i => xr - i * cw;
    return { ready: false, init(st) { st.k = 0; st.g = null; },
      ask: st => st.k < NP ? `${a} × ${n} — คูณแบบจำนวนนับ (ยังไม่สนจุด) กดผลคูณทีละหลักจากขวา` : !st.ready ? `${a} มีทศนิยม ${dp} ตำแหน่ง — แตะช่องวางจุดในผลคูณ` : st.done ? `${a} × ${n} = ${ans}` : `${a} × ${n} = ?`,
      hint: st => st.k < NP ? `${dg(A, st.k)} × ${n}${CR[st.k] ? ` + ${CR[st.k]} (ทด)` : ''} = ${dg(A, st.k) * n + CR[st.k]}${st.k === NP - 1 ? '' : ` เขียน ${(dg(A, st.k) * n + CR[st.k]) % 10}`}` : !st.ready ? `ผลคูณมีทศนิยม ${dp} ตำแหน่ง นับจากขวา ${dp} หลัก` : `อ่านผลคูณ`,
      draw(st) { let s = k5Bg() + k5Card(Xc(NP - 1) - 70, 28, NP * cw + 100, 222); const J = k5J(st);
        for (let i = 0; i < NA; i++) s += ad1T(Xc(i), 86, dg(A, i), { s: 30 }); s += ad1T(Xc(dp - 1) - cw / 2, 88, '.', { s: 34, c: '#E5487A' }) + ad1T(Xc(0), 136, n, { s: 30 }) + ad1T(Xc(NP - 1) - 42, 136, '×', { s: 28, c: '#C2185B' }) + `<path d="M${Xc(NP - 1) - 50} 150 H${Xc(0) + 26}" stroke="#2B2550" stroke-width="3"/>`;
        for (let i = 0; i < st.k; i++) { s += `<g class="${J && i === st.k - 1 && st.g == null ? 'k5-in' : ''}">${ad1T(Xc(i), 196, dg(P, i), { s: 30, c: '#1E9C70' })}</g>`; if (CR[i + 1] && i + 1 < NA) s += ad1T(Xc(i + 1), 48, CR[i + 1], { s: 15, c: '#E5487A' }); }
        if (st.k < NP) s += `<rect x="${Xc(st.k) - 22}" y="166" width="44" height="44" rx="10" fill="none" stroke="#E5A92E" stroke-width="3" stroke-dasharray="6 4"/>` + q4Pad(270, 54);
        else { for (let i = 1; i < NP; i++) { const gx = Xc(NP - i) + cw / 2, gix = i; s += st.g == null ? `<g data-t="g${gix}" class="ad1-tap"><rect x="${gx - 11}" y="166" width="22" height="44" rx="7" fill="#FFF1C9" stroke="#E5A92E" stroke-width="2" stroke-dasharray="4 3"/></g>` : st.g === gix ? `<circle class="${J ? 'k5-pop' : ''}" cx="${gx}" cy="204" r="6" fill="#E5487A"/>` : ''; }
          s += k5Card(90, 262, 420, 56, '#1E9C70', '#F3FBF7') + ad1T(300, 297, st.done ? `${a} × ${n} = ${ans}` : `ทศนิยม ${dp} ตำแหน่ง → นับจากขวา ${dp} หลัก`, { s: 17, c: '#1E6B50', th: 1 }); }
        return s; },
      tap(id, st) { if (st.ready) return; if (st.k < NP) { if (id[0] !== 'k') return; const v = +id.slice(1); if (v !== dg(P, st.k)) return { bad: 'ยังไม่ถูก — ' + `${dg(A, st.k)} × ${n}${CR[st.k] ? ` + ${CR[st.k]}` : ''} = ${dg(A, st.k) * n + CR[st.k]}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); return; }
        const g = +id.slice(1); if (g !== gi) return { bad: `${a} มีทศนิยม ${dp} ตำแหน่ง ผลคูณจึงมีทศนิยม ${dp} ตำแหน่ง` }; st.g = g; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => st.k < NP ? 'k' + dg(P, st.k) : 'g' + gi, solve(st) { st.k = NP; st.g = gi; st.ready = true; },
      steps: [k5eO(ans, [k5eF(P, dp + 1), k5eF(P, dp - 1 || 0), String(P), k5eF(P + 10 ** dp, dp)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${A} × ${n} = ${fmt(P)} และ ${a} มีทศนิยม ${dp} ตำแหน่ง → ${ans}` }; },

  /* 551 ตาราง 100 ช่อง: ทศนิยม × ทศนิยม */
  c5eDxD: (_i, _b, _m, r) => { const lv = r.lv || 0; let a = 3, b = 4; for (let t = 0; t < 99; t++) { a = rnd(1, 9); b = rnd(1, 9); if (lv === 2 ? (a * b) % 10 === 0 : (a * b) % 10 !== 0) break; }
    const P = a * b, ans = k5eT(k5eF(P, 2)), X0 = 84, Y0 = 70, S = 230, c = S / 10;
    return { ready: false, init(st) { st.v = []; st.h = []; },
      ask: st => st.v.length < a ? `0.${a} × 0.${b} — แตะแถบด้านบน ระบาย 0.${a} (${st.v.length}/${a} ส่วนสิบ)` : !st.ready ? `แตะแถบด้านซ้าย ระบาย 0.${b} (${st.h.length}/${b}) ช่องที่ทับกันคือผลคูณ` : st.done ? `0.${a} × 0.${b} = ${ans}` : 'ช่องที่ทับกันคิดเป็นทศนิยมเท่าใด',
      hint: st => st.v.length < a ? `ระบาย ${a} แถบจาก 10 แถบ` : !st.ready ? `ระบาย ${b} แถบจาก 10 แถบ` : `ทับกัน ${a} × ${b} = ${P} ช่อง จาก 100 ช่อง = ${k5eF(P, 2)}`,
      draw(st) { let s = k5Bg(); const J = k5J(st);
        s += `<rect x="${X0}" y="${Y0}" width="${S}" height="${S}" fill="#FFFDF6"/>`;
        st.v.forEach(i => { s += `<rect class="${J && i === st.v[st.v.length - 1] && !st.h.length ? 'k5-grow' : ''}" x="${X0 + i * c}" y="${Y0}" width="${c}" height="${S}" fill="${K5C[1]}" opacity=".55"/>`; });
        st.h.forEach(j => { s += `<rect class="${J && j === st.h[st.h.length - 1] ? 'k5-growx' : ''}" x="${X0}" y="${Y0 + j * c}" width="${S}" height="${c}" fill="${K5C[2]}" opacity=".6"/>`; });
        if (st.ready) st.v.forEach(i => st.h.forEach(j => { s += `<rect x="${X0 + i * c + 2}" y="${Y0 + j * c + 2}" width="${c - 4}" height="${c - 4}" rx="3" fill="#7B5CD6" opacity=".85"/>`; }));
        for (let i = 1; i < 10; i++) s += `<path d="M${X0 + i * c} ${Y0} v${S} M${X0} ${Y0 + i * c} h${S}" stroke="#C9B4F2" stroke-width="1.2"/>`; s += `<rect x="${X0}" y="${Y0}" width="${S}" height="${S}" fill="none" stroke="#6A55D6" stroke-width="3"/>`;
        for (let i = 0; i < 10; i++) s += `<g data-t="v${i}" class="ad1-tap"><rect x="${X0 + i * c + 1.5}" y="${Y0 - 34}" width="${c - 3}" height="28" rx="6" fill="${st.v.includes(i) ? K5C[1] : '#F4EEFF'}" stroke="#2F7BD0" stroke-width="1.8"/></g>` + `<g data-t="h${i}" class="ad1-tap"><rect x="${X0 - 36}" y="${Y0 + i * c + 1.5}" width="28" height="${c - 3}" rx="6" fill="${st.h.includes(i) ? K5C[2] : '#F4EEFF'}" stroke="#E5487A" stroke-width="1.8"/></g>`;
        s += k5Card(340, 62, 238, 246) + ad1T(459, 112, `0.${a} × 0.${b}`, { s: 28, c: '#5B3FB8' });
        s += st.ready ? ad1T(459, 172, 'ทับกัน', { s: 17, c: '#6A55D6', th: 1 }) + ad1T(459, 204, `${P} ช่อง จาก 100`, { s: 18, c: '#6A55D6', th: 1 }) + ad1T(459, 266, `= ${st.done ? ans : '?'}`, { s: 28, c: '#1E9C70' }) : ad1T(459, 196, 'ระบายให้ครบก่อน', { s: 17, c: '#B5A8D8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const t = id[0], i = +id.slice(1);
        if (st.v.length < a) { if (t === 'h') return { bad: `ระบาย 0.${a} ก่อน — แตะแถบด้านบน` }; st.v = st.v.includes(i) ? st.v.filter(x => x !== i) : [...st.v, i]; }
        else { if (t === 'v') return { bad: `ระบาย 0.${a} ครบแล้ว — แตะแถบด้านซ้าย ระบาย 0.${b}` }; st.h = st.h.includes(i) ? st.h.filter(x => x !== i) : [...st.h, i]; if (st.h.length === b) st.ready = true; }
        k5Mk(st); sfx.pop && sfx.pop(st.v.length + st.h.length + 1); },
      key: st => st.v.length < a ? 'v' + range(0, 9).find(i => !st.v.includes(i)) : 'h' + range(0, 9).find(j => !st.h.includes(j)), solve(st) { st.v = range(0, a - 1); st.h = range(0, b - 1); st.ready = true; },
      steps: [k5eO(ans, [`0.${P}`, k5eT(k5eF(P, 1)), k5eT(k5eF(a + b, 1)), k5eF(P, 3)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} × ${b} = ${P} ส่วนร้อย → 0.${a} × 0.${b} = ${ans}` }; },

  /* 552 ตั้งคูณทศนิยมกับทศนิยม: นับตำแหน่งทศนิยมแล้ววางจุด */
  c5eColDD: (_i, _b, _m, r) => { const lv = r.lv || 0, da = lv === 2 ? 2 : 1, db = 1; let A = 23, B = 14; for (let t = 0; t < 199; t++) { A = rnd(da === 2 ? 101 : 12, da === 2 ? 499 : 99); B = rnd(lv ? 12 : 2, lv ? 49 : 9); if (A % 10 && B % 10 && (A * B) % 10) break; }
    const D = da + db, P = A * B, a = k5eF(A, da), b = k5eF(B, db), ds0 = String(P), pad = Math.max(0, D + 1 - ds0.length), ds = '0'.repeat(pad) + ds0, gi = ds.length - D, ans = k5eF(P, D), aD = a.split(''), bD = b.split('');
    const cell = (t, x, y, id, on, after) => t === '.' ? ad1T(x, y + 8, '.', { s: 32, c: '#E5487A' }) : `<g${id ? ` data-t="${id}" class="ad1-tap"` : ''}><rect x="${x - 19}" y="${y - 26}" width="38" height="46" rx="8" fill="${on ? '#FFE08A' : after ? '#F4EEFF' : '#fff'}" stroke="${on ? '#E5A92E' : '#C9B4F2'}" stroke-width="2"/>${ad1T(x, y + 8, t, { s: 26, c: on ? '#8A5A1E' : '#2B2550' })}</g>`;
    return { ready: false, init(st) { st.c = []; st.g = null; },
      ask: st => st.c.length < D ? `${a} × ${b} — ${fmt(A)} × ${fmt(B)} = ${fmt(P)} · แตะตัวเลขหลังจุดของทั้งสองจำนวน นับตำแหน่งทศนิยม (${st.c.length})` : !st.ready ? `รวมทศนิยม ${D} ตำแหน่ง — แตะช่องวางจุดในผลคูณ` : st.done ? `${a} × ${b} = ${ans}` : `${a} × ${b} = ?`,
      hint: st => st.c.length < D ? 'แตะเฉพาะตัวเลขที่อยู่หลังจุดทศนิยม' : !st.ready ? `${da} + ${db} = ${D} ตำแหน่ง นับจากขวา ${D} หลัก` : 'อ่านผลคูณ',
      draw(st) { let s = k5Bg() + k5Card(30, 32, 300, 180); const J = k5J(st), row = (D2, y, key) => { let dp = false, o = '', idx = 0; D2.forEach((t, q) => { const x = 280 - (D2.length - 1 - q) * 44; if (t === '.') { dp = true; o += cell('.', x, y); return; } const id = key + q, on = st.c.includes(id); o += cell(t, x, y, dp && !on && st.c.length < D ? id : !dp && st.c.length < D ? id : '', on, dp); idx++; }); return o; };
        s += row(aD, 84, 'a') + row(bD, 148, 'b') + ad1T(70, 154, '×', { s: 28, c: '#C2185B' }) + `<path d="M60 182 H310" stroke="#2B2550" stroke-width="3"/>`;
        s += k5Card(350, 32, 222, 180, '#1E9C70', '#F3FBF7') + ad1T(461, 68, 'ทศนิยมรวม', { s: 16, c: '#1E6B50', th: 1 }) + ad1T(461, 122, `${st.c.filter(x => x[0] === 'a').length} + ${st.c.filter(x => x[0] === 'b').length}`, { s: 30, c: '#1E9C70' }) + ad1T(461, 174, `= ${st.c.length} ตำแหน่ง`, { s: 20, c: '#1E9C70', th: 1 });
        s += k5Card(70, 226, 460, 96, '#7B5CD6', '#FBF8FF') + ad1T(110, 280, 'ผลคูณ', { s: 15, c: '#6A55D6', th: 1 }) + k5eGaps(330, 270, ds, pad, st, st.g, st.c.length >= D && !st.ready);
        return s; },
      tap(id, st) { if (st.ready) return; if (st.c.length < D) { if (id[0] === 'g') return; const D2 = id[0] === 'a' ? aD : bD, q = +id.slice(1); if (q < D2.indexOf('.')) return { bad: 'ตัวเลขนี้อยู่หน้าจุด — นับเฉพาะตัวเลขหลังจุดทศนิยม' }; if (st.c.includes(id)) return; st.c.push(id); k5Mk(st); sfx.pop && sfx.pop(st.c.length + 2); return; }
        const g = +id.slice(1); if (g !== gi) return { bad: `ทศนิยมรวม ${D} ตำแหน่ง — หลังจุดต้องมี ${D} หลัก` }; st.g = g; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => { if (st.c.length < D) { for (const [D2, k] of [[aD, 'a'], [bD, 'b']]) for (let q = D2.indexOf('.') + 1; q < D2.length; q++) if (!st.c.includes(k + q)) return k + q; } return 'g' + gi; }, solve(st) { st.c = [...range(aD.indexOf('.') + 1, aD.length - 1).map(q => 'a' + q), ...range(bD.indexOf('.') + 1, bD.length - 1).map(q => 'b' + q)]; st.g = gi; st.ready = true; },
      steps: [k5eO(ans, [k5eF(P, D - 1), k5eF(P, D + 1), k5eF(P, da), String(P)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${fmt(A)} × ${fmt(B)} = ${fmt(P)} ทศนิยม ${da} + ${db} = ${D} ตำแหน่ง → ${ans}` }; },

  /* 553 ทศนิยม ÷ จำนวนนับ ผ่านเศษส่วน */
  c5eDivFrac: (_i, _b, _m, r) => { const lv = r.lv || 0, dp = lv === 0 ? 2 : 1; let n = 48, k = 4;
    for (let t = 0; t < 299; t++) { k = rnd(2, lv === 0 ? 6 : 5); const qq = lv === 0 ? rnd(2, Math.floor(99 / k)) : lv === 1 ? rnd(1, Math.floor(9 / k)) : rnd(Math.ceil(10 / k), Math.floor(19 / k)); n = qq * k; if (n % 10 && (lv !== 2 || n > 10) && n > 1) break; }
    const Pd = 10 ** dp, a = k5eF(n, dp), q = n / k, ans = k5eF(q, dp), KC = ['#F7A8C8', '#6FD0E0', '#F6C85F', '#8FD19E', '#C9B4F2', '#F4A261'];
    return { ready: false, init(st) { st.f = false; st.sp = false; },
      ask: st => !st.f ? `${a} ÷ ${k} — แตะ ${a} เปลี่ยนเป็นเศษส่วนก่อน` : !st.sp ? `${n}/${Pd} ÷ ${k} — แตะปุ่ม ÷ ${k} แบ่งช่องที่ระบายเป็น ${k} กลุ่มเท่า ๆ กัน` : st.done ? `${a} ÷ ${k} = ${ans}` : st.step === 0 ? `${n}/${Pd} ÷ ${k} = □/${Pd}` : 'เขียนเป็นทศนิยม',
      hint: st => !st.f ? `${a} = ${n}/${Pd}` : !st.sp ? `แตะปุ่ม ÷ ${k}` : st.step === 0 ? `${n} ÷ ${k} = ${q} → ${q}/${Pd}` : `${q}/${Pd} = ${ans}`,
      draw(st) { let s = k5Bg(); const J = k5J(st), grp = i => Math.floor(i / q);
        if (dp === 2) { const cs = 22, x0 = 44, y0 = 46; for (let i = 0; i < 100; i++) { const on = i < n; s += `<rect class="${J && st.sp && on ? 'k5-pop' : ''}" x="${x0 + (i % 10) * cs}" y="${y0 + Math.floor(i / 10) * cs}" width="${cs}" height="${cs}" fill="${on ? (st.sp ? KC[grp(i) % 6] : K5C[0]) : '#FFFDF6'}" stroke="#B59CF5" stroke-width="1"/>`; } s += `<rect x="${x0}" y="${y0}" width="220" height="220" fill="none" stroke="#6A55D6" stroke-width="2.5"/>`; }
        else { const nb = Math.ceil(n / 10); for (let w = 0; w < nb; w++) for (let i = 0; i < 10; i++) { const idx = w * 10 + i, on = idx < n; s += `<rect class="${J && st.sp && on ? 'k5-pop' : ''}" x="${44 + i * 24}" y="${60 + w * 60}" width="24" height="44" fill="${on ? (st.sp ? KC[grp(idx) % 6] : K5C[0]) : '#FFFDF6'}" stroke="#8A6D1E" stroke-width="1.5"/>`; } }
        s += k5Card(300, 40, 280, 120) + k5Expr(440, 100, st.f ? [`${n}/${Pd}`, '÷', String(k)] : [a, '÷', String(k)], 28, '#2B2550', { tap: st.f ? {} : { 0: 'd' }, col: { 0: '#5B3FB8' }, cls: J && st.f && !st.sp ? { 0: 'k5-flip' } : {} });
        if (st.f && !st.sp) s += bvlBtn('k', 360, 182, 160, 60, `÷ ${k}`, '#7B5CD6', 24);
        if (st.sp) s += k5Card(300, 176, 280, 140, '#1E9C70', '#F3FBF7') + ad1T(440, 210, `${k} กลุ่ม กลุ่มละ ${q} ช่อง`, { s: 17, c: '#1E6B50', th: 1 }) + k5Expr(440, 262, ['=', st.step > 0 ? `${q}/${Pd}` : '?', ...(st.done ? ['=', ans] : [])], 22, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'd') { st.f = true; k5Mk(st); sfx.pop && sfx.pop(4); return; } if (id === 'k') { if (!st.f) return { bad: 'เปลี่ยนทศนิยมเป็นเศษส่วนก่อน' }; st.sp = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); } },
      key: st => !st.f ? 'd' : 'k', solve(st) { st.f = st.sp = true; st.ready = true; },
      steps: [k5O(`${q}/${Pd}`, [`${n}/${Pd * k}`, `${q}/${Pd * 10}`, `${n - k}/${Pd}`]), k5eO(ans, [k5eF(q, dp + 1), k5eF(q, dp - 1 || 0), k5eF(n * k, dp)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${a} = ${n}/${Pd} → ${n}/${Pd} ÷ ${k} = ${q}/${Pd} = ${ans}` }; }
});

/* 554 / 555 แจกบล็อกค่าประจำหลักใส่ถุง (หารยาว) */
function k5eShare(kind, r) { const lv = r.lv || 0; let X = 75, D = 1, k = 3, Q = 25, QD = 1;
  for (let t = 0; t < 500; t++) { if (kind === 'd') { k = rnd(2, 5); if (lv === 0) { D = 1; QD = 1; Q = rnd(3, Math.floor(99 / k)); X = Q * k; if (X % 10 === 0) continue; } else if (lv === 1) { D = 2; QD = 2; Q = rnd(12, Math.floor(999 / k)); X = Q * k; if (X % 10 === 0 || X < 100) continue; } else { D = 1; QD = 2; k = pick([2, 4, 5]); X = rnd(11, 99); if (X % k === 0 || (X * 10) % k || X % 10 === 0) continue; Q = X * 10 / k; } }
    else { D = 0; k = pick([2, 4, 5]); X = lv === 2 ? rnd(11, 19) : rnd(1, 9); if (X % k === 0) continue; QD = (X * 10) % k === 0 ? 1 : 2; Q = X * 10 ** QD / k; if (lv === 0 && X < k) continue; if (lv === 1 && X > k) continue; }
    break; }
  const Xs = k5eF(X, D), Qs = k5eT(k5eF(Q, QD)), dig = [Math.floor(X / 10 ** D), D >= 1 ? Math.floor(X / 10 ** (D - 1)) % 10 : 0, D >= 2 ? X % 10 : 0];
  const pl = [...dig], per = [0, 0, 0], SEQ = []; for (let p = 0; p < 3; p++) { if (!pl.slice(p).some(v => v > 0)) break; SEQ.push(['s', p]); per[p] = Math.floor(pl[p] / k); const left = pl[p] - per[p] * k; if (left && p < 2) { SEQ.push(['x', p, left]); pl[p + 1] += left * 10; } pl[p] = 0; }
  const PN = ['หน่วย', 'ส่วนสิบ', 'ส่วนร้อย'], TXT = ([t, p, left]) => t === 's' ? `แจกบล็อกหลัก${PN[p]}ให้ ${k} ถุงเท่า ๆ กัน — แตะปุ่ม แจก${PN[p]}` : `หลัก${PN[p]}เหลือ ${left} แจกไม่พอทุกถุง — แตะกองที่เหลือ แลก 1 ${PN[p]} = 10 ${PN[p + 1]}${kind === 'z' && p === 0 ? ' (เติม 0 หลังจุด)' : ''}`;
  const state = st => { const pool = [...dig], got = [0, 0, 0]; for (let i = 0; i < st.k; i++) { const [t, p] = SEQ[i]; if (t === 's') { got[p] = Math.floor(pool[p] / k); pool[p] -= got[p] * k; } else { pool[p + 1] += pool[p] * 10; pool[p] = 0; } } return { pool, got }; };
  const ID = ([t, p]) => (t === 's' ? 'sh' : 'x') + p, BC = ['#7B5CD6', '#2F9BB5', '#E5487A'];
  const blk = (p, x, y, c) => p === 0 ? `<rect x="${x}" y="${y}" width="10" height="34" rx="2" fill="${c}" stroke="#4A3F7A" stroke-width="1.2"/>` : p === 1 ? `<rect x="${x}" y="${y}" width="12" height="12" rx="2" fill="${c}" stroke="#1F7C94" stroke-width="1.2"/>` : `<circle cx="${x + 4}" cy="${y + 4}" r="4" fill="${c}" stroke="#A0144F" stroke-width="1"/>`;
  return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? `${Xs} ÷ ${k} — ${TXT(SEQ[st.k])}` : st.done ? `${Xs} ÷ ${k} = ${Qs}` : `แต่ละถุงได้เท่าใด (${Xs} ÷ ${k})`,
    hint: st => !st.ready ? TXT(SEQ[st.k]) : `อ่านบล็อกในถุง: หน่วย ${per[0]} ส่วนสิบ ${per[1]} ส่วนร้อย ${per[2]}`,
    draw(st) { let s = k5Bg(); const { pool, got } = state(st), J = k5J(st), last = SEQ[st.k - 1], cur = SEQ[st.k];
      [[30, 196], [234, 176], [418, 160]].forEach(([x0, w], p) => { const n = pool[p], per0 = p === 0 ? 15 : p === 1 ? 11 : 15, sx = p === 0 ? 13 : p === 1 ? 15 : 10, sy = p === 0 ? 40 : p === 1 ? 15 : 10;
        s += `<g data-t="x${p}" class="ad1-tap">${k5Card(x0, 30, w, 150, BC[p], '#FBF8FF')}${ad1T(x0 + w / 2, 52, `${PN[p]} (${n})`, { s: 15, c: BC[p], th: 1 })}`;
        for (let i = 0; i < n; i++) s += `<g class="${J && last && last[0] === 'x' && last[1] === p - 1 ? 'k5-in' : ''}">${blk(p, x0 + 12 + (i % per0) * sx, 62 + Math.floor(i / per0) * sy, K5C[[0, 1, 2][p]])}</g>`; s += '</g>'; });
      if (!st.ready) PN.forEach((t, p) => { s += bvlBtn('sh' + p, 30 + p * 192, 188, 180, 44, `แจก${t}`, cur && cur[0] === 's' && cur[1] === p ? BC[p] : '#B5A8D8', 17); });
      const bw = Math.min(130, 540 / k - 10), bx = j => 300 + (j - (k - 1) / 2) * (bw + 10);
      for (let j = 0; j < k; j++) { const x = bx(j); s += `<path d="M${x - bw / 2} 244 Q${x} 232 ${x + bw / 2} 244 L${x + bw / 2 - 5} 322 H${x - bw / 2 + 5}Z" fill="#F4E6C8" stroke="#B5850F" stroke-width="2.5"/>`;
        let yy = 252; [0, 1, 2].forEach(p => { const n = got[p], sp = p === 0 ? Math.min(12, (bw - 20) / Math.max(1, n)) : Math.min(15, (bw - 20) / Math.max(1, n)); for (let i = 0; i < n; i++) s += `<g class="${J && last && last[0] === 's' && last[1] === p ? 'k5-in' : ''}">${blk(p, x - bw / 2 + 10 + i * sp, p === 0 ? yy : yy + 2, K5C[p])}</g>`; yy += p === 0 ? (n ? 38 : 0) : (n ? 16 : 0); }); }
      if (st.done) s += qzTag(300, 220, `ถุงละ ${Qs}`, { s: 18, ...QZ_GRN, w: 150, th: 1 });
      return s; },
    tap(id, st) { if (st.ready) return; if (id !== ID(SEQ[st.k])) return { bad: TXT(SEQ[st.k]) }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === SEQ.length) st.ready = true; },
    key: st => ID(SEQ[st.k]), solve(st) { st.k = SEQ.length; st.ready = true; },
    steps: [k5eO(Qs, [k5eT(k5eF(Q, QD + 1)), k5eT(k5eF(Q, Math.max(0, QD - 1))), k5eT(k5eF(Math.floor(X / k), D)), k5eT(k5eF(Q + 1, QD))])], dots: () => [], doneMsg: () => `ถูกต้อง! ${Xs} ÷ ${k} = ${Qs}` }; }

/* 550 / 556 เลื่อนตัวเลขในตารางหลัก */
function k5eShift(op, r) { const lv = r.lv || 0, K = lv + 1; let N = 35, d = 1;
  for (let t = 0; t < 900; t++) { d = rnd(op === '÷' ? 0 : 1, 3); N = rnd(2, 999); if (N % 10 === 0 || (d && N < 10 ** (d - 1)) || (op === '÷' && d === 0 && K < 2)) continue; const hi = String(N).length - 1 - d, lo = -d; if (op === '×' ? hi + K <= 3 && lo + K <= 2 : lo - K >= -3 && hi <= 2) break; }
  const sgn = op === '×' ? 1 : -1, x = k5eF(N, d), ans = k5eFm(k5eT((N * 10 ** (sgn * K)) / 10 ** d)), CX = c => 62 + c * 72 + (c >= 4 ? 16 : 0), M = 10 ** K;
  const digs = String(N).split('').reverse().map((v, j) => [+v, j - d]), col = e => 3 - e;
  return { ready: false, init(st) { st.s = 0; },
    ask: st => !st.ready ? `${x} ${op} ${fmt(M)} — ${op} ${fmt(M)} เลื่อนตัวเลขไปทาง${op === '×' ? 'ซ้าย' : 'ขวา'} ${K} หลัก แตะปุ่มเลื่อน แล้วกด “เสร็จ” (${st.s} หลัก)` : st.done ? `${x} ${op} ${fmt(M)} = ${ans}` : `${x} ${op} ${fmt(M)} = ?`,
    hint: st => !st.ready ? `${fmt(M)} มีศูนย์ ${K} ตัว → เลื่อน ${K} หลัก` : 'อ่านตัวเลขในตาราง ช่องว่างระหว่างตัวเลขกับจุดเติม 0',
    draw(st) { let s = k5Bg(); const J = k5J(st), sh = st.s * sgn, es = digs.map(([, e]) => e + sh), emin = Math.min(...es, 0), emax = Math.max(...es, 0);
      K5E_PL.forEach((t, c) => { s += `<rect x="${CX(c) - 34}" y="40" width="68" height="${c === 3 ? 40 : 40}" rx="6" fill="${c < 4 ? '#E6DDF8' : '#DDF2F6'}" stroke="#B59CF5" stroke-width="1.5"/>` + ad1T(CX(c), 66, t, { s: t.length > 4 ? 12 : 14, c: c < 4 ? '#5B3FB8' : '#1F7C94', th: 1 }) + `<rect x="${CX(c) - 34}" y="84" width="68" height="80" rx="8" fill="#fff" stroke="#C9B4F2" stroke-width="2"/>`; });
      s += `<circle cx="${(CX(3) + CX(4)) / 2}" cy="150" r="7" fill="#E5487A"/>`;
      digs.forEach(([v, e]) => { const c = col(e + sh); s += `<g class="${J && st.s ? 'k5-fly' : ''}" style="--fx:${sgn * 72 + (col(e + sh) === 3 && sgn < 0 ? 0 : 0)}px;--fy:0px">${ad1T(CX(c), 140, v, { s: 40, c: '#2B2550' })}</g>`; });
      if (st.ready) for (let e = emin; e <= emax; e++) if (!es.includes(e)) s += `<g class="${J ? 'k5-in' : ''}">${ad1T(CX(col(e)), 140, 0, { s: 40, c: '#1E9C70' })}</g>`;
      s += ad1T(300, 204, `${x} ${op} ${fmt(M)}`, { s: 24, c: '#5B3FB8' }) + ad1T(300, 232, `เลื่อนแล้ว ${st.s} หลัก`, { s: 16, c: '#8E86B5', th: 1 });
      if (!st.ready) s += bvlBtn('sh', 120, 252, 200, 60, op === '×' ? '← เลื่อน 1 หลัก' : 'เลื่อน 1 หลัก →', '#7B5CD6', 19) + bvlBtn('ok', 340, 252, 140, 60, 'เสร็จ', '#1E9C70', 20);
      else s += qzTag(300, 282, `= ${st.done ? ans : '?'}`, { s: 24, ...QZ_GRN, w: 200 });
      return s; },
    tap(id, st) { if (st.ready) return; if (id === 'sh') { if (st.s >= K) return { bad: `${op} ${fmt(M)} เลื่อนแค่ ${K} หลัก` }; st.s++; k5Mk(st); sfx.pop && sfx.pop(st.s + 3); return; } if (st.s < K) return { bad: `${fmt(M)} มีศูนย์ ${K} ตัว ต้องเลื่อน ${K} หลัก (ตอนนี้ ${st.s})` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
    key: st => st.s < K ? 'sh' : 'ok', solve(st) { st.s = K; st.ready = true; },
    steps: [k5eO(ans, [k5eFm(k5eT((N * 10 ** (sgn * (K - 1))) / 10 ** d)), k5eFm(k5eT((N * 10 ** (sgn * (K + 1))) / 10 ** d)), k5eFm(k5eT((N * 10 ** (-sgn * K)) / 10 ** d))])], dots: () => [], doneMsg: () => `ถูกต้อง! ${op} ${fmt(M)} เลื่อนตัวเลขไปทาง${op === '×' ? 'ซ้าย' : 'ขวา'} ${K} หลัก: ${x} ${op} ${fmt(M)} = ${ans}` }; }

/* 557 / 558 / 559 วัด ชั่ง ตวง แล้วเปลี่ยนหน่วย */
function k5eMeasure(kind, r) { const lv = r.lv || 0;
  if (kind === 'len') { const km = lv === 1, big = rnd(1, 3), small = km ? rnd(101, 999) : lv === 2 ? rnd(1, 9) : rnd(11, 99) , B = km ? 1000 : 100; const sm = !km && lv === 0 && small % 10 === 0 ? small + 3 : small, T = big * B + sm, dp = km ? 3 : 2, U1 = km ? 'กิโลเมตร' : 'เมตร', U2 = km ? 'เมตร' : 'เซนติเมตร', ans = k5eT(k5eF(T, dp)), len = T / B, Upx = 470 / Math.ceil(len + .01);
    return { ready: false, init(st) { st.n = 0; st.ru = false; },
      ask: st => !st.ready ? (km ? `วัดระยะทางถนนในถ้ำ — แตะ “ปักหลัก 1 กม.” จนเหลือไม่ถึง 1 กม. แล้ววัดส่วนที่เหลือ` : `วัดความยาวเชือก — แตะ “วางไม้ 1 เมตร” จนเหลือไม่ถึง 1 เมตร แล้ววัดส่วนที่เหลือ`) : st.done ? `${big} ${U1} ${fmt(sm)} ${U2} = ${ans} ${U1}` : st.step === 0 ? `${big} ${U1} ${fmt(sm)} ${U2} = ? ${U1}` : `${big} ${U1} ${fmt(sm)} ${U2} = ? ${U2}`,
      hint: st => !st.ready ? (st.n < big ? `ยังยาวพอวาง${km ? 'อีก 1 กม.' : 'ไม้อีก 1 อัน'}` : 'เหลือไม่ถึง 1 แล้ว — วัดส่วนที่เหลือ') : st.step === 0 ? `1 ${U2} = ${km ? '0.001' : '0.01'} ${U1} → ${fmt(sm)} ${U2} = ${k5eF(sm, dp)} ${U1}` : `1 ${U1} = ${fmt(B)} ${U2} → ${big} × ${fmt(B)} + ${fmt(sm)}`,
      draw(st) { let s = k5Bg(); const J = k5J(st), y = 130, X0 = 50;
        s += km ? `<path d="M${X0} ${y + 16} H${X0 + len * Upx}" stroke="#8E86B5" stroke-width="30" stroke-linecap="round"/><path d="M${X0} ${y + 16} H${X0 + len * Upx}" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>` : `<path d="M${X0} ${y + 16} H${X0 + len * Upx}" stroke="#C98A4B" stroke-width="10" stroke-linecap="round"/>`;
        for (let i = 0; i < st.n; i++) s += `<g class="${J && i === st.n - 1 && !st.ru ? 'k5-in' : ''}">` + (km ? `<path d="M${X0 + (i + 1) * Upx} ${y + 16} V${y - 34}" stroke="#6A55D6" stroke-width="4"/><rect x="${X0 + (i + 1) * Upx - 22}" y="${y - 58}" width="44" height="26" rx="6" fill="#1E9C70"/>` + ad1T(X0 + (i + 1) * Upx, y - 39, `${i + 1} กม.`, { s: 12, c: '#fff', th: 1 }) : `<rect x="${X0 + i * Upx + 1}" y="${y + 30}" width="${Upx - 2}" height="22" rx="4" fill="#F6C85F" stroke="#B5850F" stroke-width="2"/>` + ad1T(X0 + i * Upx + Upx / 2, y + 47, '1 เมตร', { s: 13, c: '#6B3E12', th: 1 })) + '</g>';
        if (st.ru) { const x0 = X0 + big * Upx, w = Upx; s += `<g class="${J ? 'k5-in' : ''}"><rect x="${x0}" y="${y + 60}" width="${w}" height="40" rx="4" fill="#DDF2F6" stroke="#1F7C94" stroke-width="2"/>`; for (let k = 0; k <= 10; k++) s += `<path d="M${(x0 + k * w / 10).toFixed(1)} ${y + 60} v${k % 5 ? 10 : 18}" stroke="#1F7C94" stroke-width="1.5"/>`; s += `<path d="M${(x0 + (sm / B) * w).toFixed(1)} ${y + 22} V${y + 104}" stroke="#E5487A" stroke-width="3"/>` + ad1T((x0 + (sm / B) * w).toFixed(1), y + 124, `${fmt(sm)} ${U2}`, { s: 15, c: '#E5487A', th: 1 }) + '</g>'; }
        s += k5Card(40, 262, 520, 60, '#B59CF5') + ad1T(300, 298, st.ru ? `${big} ${U1} ${fmt(sm)} ${U2}` : `วางแล้ว ${st.n} ${U1}`, { s: 20, c: '#5B3FB8', th: 1 });
        if (!st.ready) s += bvlBtn('st', 40, 40, 250, 52, km ? 'ปักหลัก 1 กม.' : 'วางไม้ 1 เมตร', '#7B5CD6', 18) + bvlBtn('ru', 310, 40, 250, 52, km ? 'วัดที่เหลือ (เมตร)' : 'วัดที่เหลือ (ไม้บรรทัด)', '#2F7BC0', 17);
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'st') { if (st.n >= big) return { bad: `เหลือไม่ถึง 1 ${U1} แล้ว — วัดส่วนที่เหลือ` }; st.n++; k5Mk(st); sfx.pop && sfx.pop(st.n + 2); return; } if (st.n < big) return { bad: `ยังเหลือมากกว่า 1 ${U1} — วาง${km ? 'หลัก' : 'ไม้ 1 เมตร'}ต่อก่อน` }; st.ru = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: st => st.n < big ? 'st' : 'ru', solve(st) { st.n = big; st.ru = true; st.ready = true; },
      steps: [k5eO(ans, [`${big}.${sm}`, k5eT(k5eF(T, dp + 1)), k5eT(k5eF(T, dp - 1)), `${big}.${String(sm).padStart(dp, '0')}0`.replace(/^(\d+\.\d+?)0+$/, '$1') === ans ? `${big + 1}.${sm}` : `${big}.${String(sm).padStart(dp, '0')}0`]), k5eO(fmt(T), [fmt(big * B + sm * 10), fmt(big + sm), fmt(big * B * 10 + sm)])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${big} ${U1} ${fmt(sm)} ${U2} = ${ans} ${U1} = ${fmt(T)} ${U2}` }; }
  const mass = kind === 'mass', big = rnd(1, 3), small = lv === 0 ? rnd(1, 19) * 50 : lv === 1 ? rnd(11, 99) * 10 : rnd(1, 9) * 10, sm = lv === 0 && small % 1000 === 0 ? 250 : small % 1000, T = big * 1000 + sm, ans = k5eT(k5eF(T, 3));
  const W = mass ? [['w1000', 1000, '1 กก.'], ['w500', 500, '500 ก.'], ['w100', 100, '100 ก.'], ['w50', 50, '50 ก.'], ['w10', 10, '10 ก.']] : [['w1000', 1000, '1 ลิตร'], ['w500', 500, '500 มล.'], ['w100', 100, '100 มล.'], ['w50', 50, '50 มล.'], ['w10', 10, '10 มล.']];
  const U1 = mass ? 'กิโลกรัม' : 'ลิตร', U2 = mass ? 'กรัม' : 'มิลลิลิตร', cur = st => st.w.reduce((a, id) => a + W.find(x => x[0] === id)[1], 0), NM = mass ? pick(['ข้าวสาร', 'แป้ง', 'น้ำตาล']) : pick(['น้ำผึ้ง', 'น้ำมะพร้าว', 'นม']);
  return { ready: false, init(st) { st.w = []; },
    ask: st => !st.ready ? (mass ? `${NM}ถุงนี้หนัก ${big} ${U1} ${sm} ${U2} — วางตุ้มให้ตาชั่งเท่ากัน` : `เท${NM}ลงโถให้ได้ ${big} ${U1} ${sm} ${U2} พอดีขีดแดง — แตะขวดตวง`) : st.done ? `${big} ${U1} ${sm} ${U2} = ${ans} ${U1}` : st.step === 0 ? `${big} ${U1} ${sm} ${U2} = ? ${U1}` : `${big} ${U1} ${sm} ${U2} = ? ${U2}`,
    hint: st => !st.ready ? `ต้องการ ${fmt(T)} ${U2} ตอนนี้ ${fmt(cur(st))} ${U2}` : st.step === 0 ? `1,000 ${U2} = 1 ${U1} → ${sm} ${U2} = ${k5eF(sm, 3)} ${U1}` : `${big} × 1,000 + ${sm} = ${fmt(T)}`,
    draw(st) { let s = k5Bg(); const c = cur(st), J = k5J(st);
      if (mass) { const tilt = Math.max(-12, Math.min(12, (T - c) / 120)), th = tilt * Math.PI / 180, cx = 300, cy = 112, L = 160, lx = cx - L * Math.cos(th), ly = cy + L * Math.sin(th), rx = cx + L * Math.cos(th), ry = cy - L * Math.sin(th);
        s += `<path d="M${cx} ${cy} L${cx - 24} 236 H${cx + 24}Z" fill="#B59CF5" stroke="#6A55D6" stroke-width="2.5"/><path d="M${lx.toFixed(1)} ${ly.toFixed(1)} L${rx.toFixed(1)} ${ry.toFixed(1)}" stroke="#6A55D6" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#F6C85F" stroke="#6A55D6" stroke-width="2.5"/>`;
        const pan = (x, y) => `<path d="M${(x - 22).toFixed(1)} ${y.toFixed(1)} L${(x - 60).toFixed(1)} ${(y + 52).toFixed(1)} M${(x + 22).toFixed(1)} ${y.toFixed(1)} L${(x + 60).toFixed(1)} ${(y + 52).toFixed(1)}" stroke="#8E86B5" stroke-width="2"/><path d="M${(x - 68).toFixed(1)} ${(y + 52).toFixed(1)} H${(x + 68).toFixed(1)} q-10 16 -30 16 H${(x - 38).toFixed(1)} q-20 0 -30 -16Z" fill="#E6DDF8" stroke="#6A55D6" stroke-width="2.5"/>`;
        s += pan(lx, ly) + pan(rx, ry) + `<path d="M${(lx - 30).toFixed(1)} ${(ly + 52).toFixed(1)} q-4 -40 14 -46 h32 q18 6 14 46z" fill="#F4E6C8" stroke="#B5850F" stroke-width="2.5"/>` + ad1T(lx, ly + 34, NM, { s: 13, c: '#6B3E12', th: 1 });
        st.w.forEach((id, i) => { const v = W.find(x => x[0] === id)[1], sz = v >= 1000 ? 26 : v >= 500 ? 22 : v >= 100 ? 18 : v >= 50 ? 14 : 11, x = rx - 52 + (i % 6) * 21, y = ry + 52 - Math.floor(i / 6) * 26; s += `<g class="${J && i === st.w.length - 1 ? 'k5-in' : ''}"><path d="M${(x - sz / 2).toFixed(1)} ${y.toFixed(1)} L${(x - sz / 3).toFixed(1)} ${(y - sz).toFixed(1)} H${(x + sz / 3).toFixed(1)} L${(x + sz / 2).toFixed(1)} ${y.toFixed(1)}Z" fill="#8E86B5" stroke="#4A3F7A" stroke-width="1.6"/></g>`; }); }
      else { const H = 200, top = 50, max = Math.ceil((T + 1) / 1000) * 1000, lvl = c / max * H, tg = T / max * H; s += `<rect x="70" y="${top}" width="150" height="${H}" rx="12" fill="#FBFDFF" stroke="#2F7BC0" stroke-width="3"/>` + (lvl > 4 ? `<rect class="${J ? 'k5-pop' : ''}" x="73" y="${(top + H - lvl).toFixed(1)}" width="144" height="${(lvl - 3).toFixed(1)}" rx="9" fill="#F6C85F" opacity=".85"/>` : '');
        for (let l = 1000; l <= max; l += 1000) s += `<path d="M70 ${top + H - l / max * H} h150" stroke="#2F7BC0" stroke-width="2" stroke-dasharray="6 4"/>` + ad1T(228, top + H - l / max * H + 5, `${l / 1000} ลิตร`, { s: 13, c: '#2F7BC0', th: 1, a: 'start' });
        s += `<path d="M60 ${(top + H - tg).toFixed(1)} h170" stroke="#E5487A" stroke-width="3"/>` + ad1T(56, top + H - tg + 5, 'ขีดแดง', { s: 13, c: '#E5487A', th: 1, a: 'end' }); } /* v434: ป้ายขีดแดงอยู่ซ้ายถ้วย ไม่ทับป้ายลิตร */
      s += mass ? k5Card(214, 28, 172, 56, '#6A55D6') + ad1T(300, 50, 'ตุ้มรวม', { s: 13, c: '#6A55D6', th: 1 }) + ad1T(300, 76, `${fmt(c)} กรัม`, { s: 19, c: '#5B3FB8', th: 1 }) : k5Card(388, 34, 196, 74, '#6A55D6') + ad1T(486, 58, 'เทแล้ว', { s: 14, c: '#6A55D6', th: 1 }) + ad1T(486, 92, `${fmt(c)} มล.`, { s: 22, c: '#5B3FB8', th: 1 });
      if (!st.ready) W.forEach(([id, , t], q) => { s += `<g data-t="${id}" class="ad1-tap">${k5Card(24 + q * 112, 262, 104, 58, '#7B5CD6', '#F4EEFF')}${ad1T(76 + q * 112, 298, t, { s: 17, c: '#5B3FB8', th: 1 })}</g>`; });
      else s += k5Card(40, 258, 520, 62, '#1E9C70', '#E3F6EE') + ad1T(300, 297, `${big} ${U1} ${sm} ${U2}`, { s: 21, c: '#1E6B50', th: 1 });
      return s; },
    tap(id, st) { if (st.ready) return; const t = W.find(x => x[0] === id); if (cur(st) + t[1] > T) return { bad: `ใส่ ${t[2]} แล้วจะเกิน ${fmt(T)} ${U2} — ลองอันที่เล็กกว่า` }; st.w.push(id); k5Mk(st); sfx.pop && sfx.pop(Math.min(9, st.w.length + 2)); if (cur(st) === T) st.ready = true; },
    key: st => W.find(x => cur(st) + x[1] <= T)[0], solve(st) { st.w = []; let c = 0; for (const [id, v] of W) while (c + v <= T) { st.w.push(id); c += v; } st.ready = true; },
    steps: [k5eO(ans, [`${big}.${sm}`, k5eT(k5eF(T, 2)), k5eT(k5eF(T, 4)), `${big}.${String(sm).padStart(3, '0').replace(/0+$/, '')}0`.replace(/\.0$/, '.5')]), k5eO(fmt(T), [fmt(big * 100 + sm), fmt(big + sm), fmt(big * 10000 + sm)])],
    dots: () => [], doneMsg: () => `ถูกต้อง! ${big} ${U1} ${sm} ${U2} = ${ans} ${U1} = ${fmt(T)} ${U2}` }; }

/* 561 ร้านค้าในถ้ำ: หยิบของตามรายการ */
function k5eShop(r) { const lv = r.lv || 0, CAT = shuffle([['croissant', 'ขนมปัง', 'ชิ้น', 12, 25], ['milk', 'นม', 'กล่อง', 12, 20], ['egg', 'ไข่', 'ฟอง', 4, 6], ['orange', 'ส้ม', 'ผล', 5, 9], ['banana', 'กล้วย', 'หวี', 25, 45], ['cookie', 'คุกกี้', 'ห่อ', 15, 35]]).slice(0, 4).map(([a, b, c, lo, hi]) => [a, b, c, rnd(lo, hi) * 100 + pick([25, 50, 75])]);
  const L = [[0, rnd(1, lv ? 3 : 2)], [1, rnd(1, 2)], ...(lv === 2 ? [[2, 1]] : [])], tot = L.reduce((a, [i, q]) => a + CAT[i][3] * q, 0), pay = tot < 5000 ? 5000 : tot < 10000 ? 10000 : 50000, ch = pay - tot, M = v => k5eF(v, 2), nm = k5Nm();
  const need = L.reduce((a, [, q]) => a + q, 0), cnt = (st, i) => st.b.filter(x => x === i).length;
  return { ready: false, init(st) { st.b = []; },
    ask: st => !st.ready ? `${nm}ซื้อ ${L.map(([i, q]) => `${CAT[i][1]} ${q} ${CAT[i][2]}`).join(' และ ')} — แตะหยิบของใส่ตะกร้าตามรายการ (${st.b.length}/${need})` : st.done ? `ทอนเงิน ${M(ch)} บาท` : st.step === 0 ? 'ราคารวมกี่บาท' : `จ่ายเงิน ${fmt(pay / 100)} บาท ได้เงินทอนกี่บาท`,
    hint: st => !st.ready ? 'หยิบเฉพาะของในรายการ และให้ครบจำนวน' : st.step === 0 ? L.map(([i, q]) => `${M(CAT[i][3])} × ${q}`).join(' + ') + ` = ${M(tot)}` : `${fmt(pay / 100)} − ${M(tot)} = ${M(ch)}`,
    draw(st) { let s = k5Bg(); const J = k5J(st);
      CAT.forEach(([art, nmI, u, p], i) => { const x = 24 + i * 140; s += `<g data-t="i${i}" class="ad1-tap">${k5Card(x, 34, 128, 126, '#B59CF5', '#FBF8FF')}${p1Art(art, x + 64, 112, 62)}${qzTag(x + 64, 138, `${M(p)} บาท`, { s: 13, ...QZ_BLU, w: 112, th: 1 })}</g>`; });
      s += k5Card(24, 174, 250, 150, '#7B5CD6') + ad1T(149, 198, 'รายการ', { s: 16, c: '#6A55D6', th: 1 }); L.forEach(([i, q], k) => { const ok = cnt(st, i) === q; s += ad1T(44, 232 + k * 30, `${CAT[i][1]} ${q} ${CAT[i][2]}`, { s: 17, c: ok ? '#1E9C70' : '#2B2550', th: 1, a: 'start' }) + ad1T(254, 232 + k * 30, `${cnt(st, i)}/${q}${ok ? ' ✓' : ''}`, { s: 16, c: ok ? '#1E9C70' : '#8E86B5', th: 1, a: 'end' }); });
      s += `<path d="M300 214 H570 L548 318 H322Z" fill="#F4E6C8" stroke="#B5850F" stroke-width="3"/><path d="M330 214 Q435 160 540 214" fill="none" stroke="#B5850F" stroke-width="4"/>`;
      st.b.forEach((i, k) => { s += `<g class="${J && k === st.b.length - 1 ? 'k5-in' : ''}">${p1Art(CAT[i][0], 344 + (k % 6) * 38, 270 + Math.floor(k / 6) * 34, 38)}</g>`; });
      if (st.ready) s += qzTag(436, 196, st.step > 0 || st.done ? `รวม ${M(tot)} บาท` : 'รวม ? บาท', { s: 16, ...QZ_GRN, w: 200, th: 1 });
      return s; },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1), it = L.find(([j]) => j === i); if (!it) return { bad: `${CAT[i][1]}ไม่ได้อยู่ในรายการ` }; if (cnt(st, i) >= it[1]) return { bad: `${CAT[i][1]}ครบ ${it[1]} ${CAT[i][2]}แล้ว` }; st.b.push(i); k5Mk(st); sfx.pop && sfx.pop(st.b.length + 2); if (st.b.length === need) st.ready = true; },
    key: st => 'i' + L.find(([i, q]) => cnt(st, i) < q)[0], solve(st) { st.b = L.flatMap(([i, q]) => Array(q).fill(i)); st.ready = true; },
    steps: [k5eO(M(tot), [M(tot + 100), M(tot - L[0][1] * CAT[L[0][0]][3] + CAT[L[0][0]][3]), M(tot + 1000), M(L.reduce((a, [i]) => a + CAT[i][3], 0))]), k5eO(M(ch), [M(ch + 100), M(Math.abs(ch - 1000)), M(tot), M(ch + 10)])],
    dots: () => [], doneMsg: () => `ถูกต้อง! ราคารวม ${M(tot)} บาท ทอน ${M(ch)} บาท` }; }

/* 560 / 562 โจทย์ */
const k5eStory1 = lv => { const nm = k5Nm();
  if (lv === 0) { const A = pick([125, 150, 175, 225, 250, 75]), N = rnd(3, 6), p = rnd(2, 6) * 5, a = k5eT(k5eF(A, 2)), ans = k5eT(k5eF(A * N, 2)); return { dec: 1, L: [`น้ำผลไม้ขวดละ ${a} ลิตร ${nm}ซื้อมา ${N} ขวด`, `ราคาขวดละ ${p} บาท ได้น้ำผลไม้รวมกี่ลิตร`], chips: [[`ขวดละ ${a} ลิตร`, 1], [`${N} ขวด`, 1], [`ขวดละ ${p} บาท`, 0]], e: `${a} × ${N}`, ew: [`${a} ÷ ${N}`, `${a} + ${N}`, `${p} × ${N}`], ans, aw: [k5eT(k5eF(A * N, 3)), k5eT(k5eF(A + N * 100, 2)), k5eT(k5eF(A * N, 1))], unit: 'ลิตร', model: 'rep', mp: { N, a, u: 'ขวด' }, why: `${N} ขวด ขวดละ ${a} ลิตร คือ ${a} × ${N}` }; }
  if (lv === 1) { const N = rnd(3, 6), Q = rnd(12, 48), T = Q * N, Ls = k5eT(k5eF(T, 1)), ans = k5eT(k5eF(Q, 1)), p = rnd(3, 9) * 10; return { dec: 1, L: [`ผ้ายาว ${Ls} เมตร ตัดเป็น ${N} ผืนยาวเท่ากัน`, `ผ้าราคาเมตรละ ${p} บาท ผืนละกี่เมตร`], chips: [[`${Ls} เมตร`, 1], [`${N} ผืน`, 1], [`${p} บาท`, 0]], e: `${Ls} ÷ ${N}`, ew: [`${Ls} × ${N}`, `${Ls} − ${N}`, `${N} ÷ ${Ls}`], ans, aw: [k5eT(k5eF(Q, 2)), k5eT(k5eF(Q * 10, 1)), k5eT(k5eF(T - N * 10, 1))], unit: 'เมตร', model: 'split', mp: { N, a: Ls, u: 'ผืน' }, why: `แบ่ง ${Ls} เมตร เป็น ${N} ผืนเท่ากัน คือ ${Ls} ÷ ${N}` }; }
  const A = pick([105, 115, 125, 135, 145, 112, 118, 124, 136, 148]), N = rnd(4, 9), h = rnd(2, 4), a = k5eT(k5eF(A, 1)), ans = k5eT(k5eF(A * N, 1)); return { dec: 1, L: [`รถคันหนึ่งวิ่งได้ ${a} กิโลเมตร ต่อน้ำมัน 1 ลิตร`, `เติมน้ำมัน ${N} ลิตร ขับนาน ${h} ชั่วโมง วิ่งได้กี่กิโลเมตร`], chips: [[`${a} กม. ต่อลิตร`, 1], [`${N} ลิตร`, 1], [`${h} ชั่วโมง`, 0]], e: `${a} × ${N}`, ew: [`${a} × ${h}`, `${a} ÷ ${N}`, `${a} + ${N}`], ans, aw: [k5eT(k5eF(A * h, 1)), k5eT(k5eF(A * N, 2)), k5eT(k5eF(A + N * 10, 1))], unit: 'กิโลเมตร', model: 'rep', mp: { N, a, u: 'ลิตร' }, why: `น้ำมัน 1 ลิตร วิ่งได้ ${a} กม. ${N} ลิตรจึงเป็น ${a} × ${N}` }; };
const k5eShowS = lv => { const nm = k5Nm();
  if (lv === 0) { const m = rnd(2, 4), c = rnd(11, 95), T = m * 100 + c, U = rnd(11, T / 10 - 5), Ts = k5eF(T, 2), Us = k5eT(k5eF(U, 1)), R = T - U * 10, ans = k5eT(k5eF(R, 2)); return { dec: 1, L: [`เชือกยาว ${m} เมตร ${c} เซนติเมตร ตัดไปใช้ ${Us} เมตร`, 'เหลือเชือกยาวกี่เมตร'], cards: [`${m} เมตร ${c} เซนติเมตร = ${Ts} เมตร`, `เหลือ ${Ts} − ${Us}`, 'ตอบ ? เมตร'], ans, aw: [k5eT(k5eF(T - U, 2)), k5eT(k5eF(R + 10, 2)), k5eT(k5eF(m * 100 + c - U * 10 + 100, 2))], why: `${Ts} − ${Us} = ${ans}` }; }
  if (lv === 1) { const A = pick([125, 175, 225, 150, 250]), k = pick([2, 4, 5]); let n = rnd(2, 4), tot = A * n; if ((tot * 10) % k) { n = 4; tot = A * n; } const Ts = k5eT(k5eF(tot, 2)), ans = k5eT(String(tot / 100 / k)); return { dec: 1, L: [`ส้ม ${n} ถุง ถุงละ ${k5eT(k5eF(A, 2))} กิโลกรัม`, `แบ่งใส่ ${k} กล่องเท่า ๆ กัน กล่องละกี่กิโลกรัม`], cards: [`ส้มทั้งหมด ${k5eT(k5eF(A, 2))} × ${n} = ${Ts}`, `กล่องละ ${Ts} ÷ ${k}`, 'ตอบ ? กิโลกรัม'], ans, aw: [k5eT(String(tot / 100 * k)), k5eT(String(A / 100 / k)), k5eT(String(tot / 1000 / k))], why: `${Ts} ÷ ${k} = ${ans}` }; }
  const b = pick([15, 25, 125, 175]), n = rnd(4, 6), dr = rnd(1101, 2950), bl = b >= 100 ? k5eT(k5eF(b, 2)) : k5eT(k5eF(b, 1)), totL = b >= 100 ? b * n * 10 : b * n * 100, R = totL - dr, ans = k5eT(k5eF(R, 3)), totS = k5eT(k5eF(totL, 3)), drS = k5eT(k5eF(dr, 3));
  return { dec: 1, L: [`ซื้อน้ำดื่ม ${n} ขวด ขวดละ ${bl} ลิตร`, `ดื่มไป ${fmt(dr)} มิลลิลิตร เหลือน้ำกี่ลิตร`], cards: [`น้ำทั้งหมด ${bl} × ${n} = ${totS}`, `${fmt(dr)} มิลลิลิตร = ${drS} ลิตร`, `เหลือ ${totS} − ${drS}`, 'ตอบ ? ลิตร'], ans, aw: [k5eT(String((totL - dr / 10) / 1000)), k5eT(k5eF(R, 2)), k5eT(k5eF(R + 1000, 3))], why: `${totS} − ${drS} = ${ans}` }; };

Object.assign(AD1_GAMES, {
  c5eLongDiv: (_i, _b, _m, r) => k5eShare('d', r), c5eZero: (_i, _b, _m, r) => k5eShare('z', r), c5eShift: (_i, _b, _m, r) => k5eShift('×', r), c5eShiftD: (_i, _b, _m, r) => k5eShift('÷', r),
  c5eLen: (_i, _b, _m, r) => k5eMeasure('len', r), c5eMass: (_i, _b, _m, r) => k5eMeasure('mass', r), c5eVol: (_i, _b, _m, r) => k5eMeasure('vol', r),
  c5eWord1: (_i, _b, _m, r) => k5fAnalyze(k5eStory1(r.lv || 0)), c5eWord2: (_i, _b, _m, r) => k5eShop(r), c5eShow: (_i, _b, _m, r) => k5fShow(k5eShowS(r.lv || 0))
});

/* ด่าน 541–562 */
[[541, 'c5eTen', 'แถบส่วนสิบ'], [542, 'c5eHund', 'ตารางส่วนร้อย'], [543, 'c5eThou', 'เครื่องจักรส่วนพัน'], [544, 'c5eRound0', 'เนินคริสตัลปัดเศษ'], [545, 'c5eRound1', 'แว่นขยายปัดเศษ'], [546, 'c5eRound2', 'ลิฟต์ปัดเศษ'], [547, 'c5eRepeat', 'กบกระโดดคูณ'], [548, 'c5eFrac', 'วางจุดทศนิยม'], [549, 'c5eColMul', 'ตั้งคูณทศนิยม'], [550, 'c5eShift', 'เลื่อนหลักคูณ'], [551, 'c5eDxD', 'ตารางคูณทศนิยม'],
  [552, 'c5eColDD', 'นับตำแหน่งทศนิยม'], [553, 'c5eDivFrac', 'แบ่งตาราง 100 ช่อง'], [554, 'c5eLongDiv', 'แจกบล็อกใส่ถุง'], [555, 'c5eZero', 'แลกบล็อกเติมศูนย์'], [556, 'c5eShiftD', 'เลื่อนหลักหาร'], [557, 'c5eLen', 'วัดด้วยไม้เมตร'], [558, 'c5eMass', 'ตาชั่งสองแขน'], [559, 'c5eVol', 'ตวงน้ำให้ถึงขีด'], [560, 'c5eWord1', 'นักสืบโจทย์ทศนิยม'], [561, 'c5eWord2', 'ร้านค้าในถ้ำ'], [562, 'c5eShow', 'เรียงวิธีทำทศนิยม']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P5C2.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
