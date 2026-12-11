/* =========================================================
   ม.2 บทที่ 11 การแยกตัวประกอบของพหุนามดีกรีสอง — หน้าสอน (v341 · ผู้ใช้ขอ) × prefix fcd · วางท้าย order.txt
   ลงมือเอง (ผู้ใช้อยากให้เข้าใจว่าทำไมเลือกคู่จำนวนนั้น ไม่ใช่แค่จำ):
   ① fcdTiles  แผ่นพีชคณิต: แตะคู่ตัวประกอบของ c แล้วต่อเป็นสี่เหลี่ยม (x + p)(x + q) เห็นว่าแถบ x มี p + q แผ่น
   ② fcdPairs  ตารางคู่จำนวน (รวมจำนวนลบ): แตะลองทีละคู่ เห็นผลคูณกับผลบวก จนเจอคู่ที่บวกได้ b
   ③ fcdGcf    แตะตัวประกอบที่ซ้ำกันของสองพจน์ ได้ ห.ร.ม. แล้วดึงออก
   ④ fcdSplit  ax² + bx + c: แตะคู่ที่คูณได้ ac บวกได้ b แล้วดูการแยกพจน์กลางและจัดกลุ่ม
   ⑤ q5dChip รูปพื้นที่ (x + b)² และ a² − b² ที่ตัดแล้วต่อใหม่ · pndBox (บทที่ 6) ตรวจคำตอบด้วยการกระจาย
   ========================================================= */
const fcdT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const FCD_C = { x2: '#BFD9F3', x: '#CDEEDD', u: '#FFE3B8', ng: '#F9D3E1', ink: '#2B2550' };

/* ---------- ① แผ่นพีชคณิต ---------- */
const fcdTileSvg = (p, q, opt = {}) => { const X = 110, U = 20, x0 = 30, y0 = 30, W = X + p * U, H = X + q * U; let s = '';
  s += `<rect x="${x0}" y="${y0}" width="${X}" height="${X}" fill="${FCD_C.x2}" stroke="${FCD_C.ink}" stroke-width="2"/>` + fcdT(x0 + X / 2, y0 + X / 2 + 8, 'x²', H6C.b, 'r4d-big');
  for (let i = 0; i < p; i++) s += `<rect x="${x0 + X + i * U}" y="${y0}" width="${U}" height="${X}" fill="${FCD_C.x}" stroke="${FCD_C.ink}" stroke-width="1.5"/>`;
  for (let j = 0; j < q; j++) s += `<rect x="${x0}" y="${y0 + X + j * U}" width="${X}" height="${U}" fill="${FCD_C.x}" stroke="${FCD_C.ink}" stroke-width="1.5"/>`;
  for (let i = 0; i < p; i++) for (let j = 0; j < q; j++) s += `<rect x="${x0 + X + i * U}" y="${y0 + X + j * U}" width="${U}" height="${U}" fill="${FCD_C.u}" stroke="${FCD_C.ink}" stroke-width="1.2"/>`;
  s += fcdT(x0 + X / 2, y0 - 8, 'x', H6C.ink, 'r4d-sm') + fcdT(x0 + X + p * U / 2, y0 - 8, `${p}`, H6C.g, 'r4d-sm') + fcdT(x0 - 8, y0 + X / 2 + 6, 'x', H6C.ink, 'r4d-sm', 'end') + fcdT(x0 - 8, y0 + X + q * U / 2 + 6, `${q}`, H6C.g, 'r4d-sm', 'end');
  return { s, W: x0 + W + 20, H: y0 + H + 16 }; };
function fcdTiles(rounds) {
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), fig = h('div', { class: 'tg-board fcd-tiles' }), row = h('div', { class: 'cy-tabs ia' }), tag = h('div', { class: 'tg-mis' }, ...rounds.map((_, i) => h('span', { class: 'tg-mi', html: `ข้อ ${i + 1}` }))); let r = 0, lock = false;
  const show = (p, q) => { const T = fcdTileSvg(p, q); fig.innerHTML = `<svg viewBox="0 0 ${Math.max(T.W, 200)} ${T.H}" class="tg-scene" aria-hidden="true">${T.s}</svg>`; };
  const play = () => { const { b, c } = rounds[r]; lock = false; cap.innerHTML = `ต่อแผ่น x² + ${b}x + ${c} ให้เป็นสี่เหลี่ยมผืนผ้า: แตะคู่จำนวนที่คูณได้ ${c} (ข้อ ${r + 1}/${rounds.length})`;
    let pile = `<rect x="30" y="30" width="110" height="110" fill="${FCD_C.x2}" stroke="${FCD_C.ink}" stroke-width="2"/>` + fcdT(85, 93, 'x²', H6C.b, 'r4d-big');
    for (let i = 0; i < b; i++) pile += `<rect x="${160 + i * 26}" y="30" width="20" height="110" fill="${FCD_C.x}" stroke="${FCD_C.ink}" stroke-width="1.5"/>`;
    for (let i = 0; i < c; i++) pile += `<rect x="${30 + i * 28}" y="170" width="20" height="20" fill="${FCD_C.u}" stroke="${FCD_C.ink}" stroke-width="1.2"/>`;
    pile += fcdT(85, 160, 'x² 1 แผ่น', H6C.b, 'r4d-sm') + fcdT(160 + b * 13, 160, `แถบ x ${b} แผ่น`, H6C.g, 'r4d-sm') + fcdT(30 + c * 14, 214, `แผ่นหน่วย ${c} แผ่น`, H6C.o, 'r4d-sm') + fcdT(200, 270, 'จะต่อเป็นสี่เหลี่ยมผืนผ้าได้อย่างไร?', H6C.p);
    fig.innerHTML = `<svg viewBox="0 0 ${Math.max(400, 40 + c * 28, 180 + b * 26)} 290" class="tg-scene" aria-hidden="true">${pile}</svg>`;
    out.innerHTML = `แผ่นหน่วย ${c} แผ่นต้องเรียงเป็นมุมสี่เหลี่ยม p × q`;
    row.replaceChildren(...fcPairs(c).filter(([x]) => x > 0).map(([p, q]) => h('button', { class: 'btn cy-tab', onclick: e => { e.stopPropagation(); if (lock) return; show(p, q);
      if (p + q !== b) { sfx.no(); out.innerHTML = `ได้สี่เหลี่ยม (x + ${p})(x + ${q}) แต่ใช้แถบ x ไป ${p + q} แผ่น — ต้องใช้ ${b} แผ่น`; return; }
      lock = true; tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = `ใช้แถบ x ${p} + ${q} = ${b} แผ่นพอดี ✓ จึงได้ <b>${pnNw(`x² + ${b}x + ${c} = ${fcXX(p, q)}`)}</b>`;
      if (++r < rounds.length) setTimeout(play, 2200); else teachDone(wrap); } }, `${p} × ${q}`))); };
  wrap.append(cap, tag, row, fig, out); play(); return wrap; }

/* ---------- ② ตารางคู่จำนวน ---------- */
function fcdPairs(rounds) {
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), grid = h('div', { class: 'fcd-grid ia' }), log = h('div', { class: 'fcd-log' }), fin = h('div', { class: 'pnd-line pnd-fin' }), tag = h('div', { class: 'tg-mis' }, ...rounds.map((_, i) => h('span', { class: 'tg-mi', html: `ข้อ ${i + 1}` }))); let r = 0, lock = false;
  const play = () => { const { b, c } = rounds[r]; lock = false; fin.innerHTML = ''; log.innerHTML = '';
    cap.innerHTML = `${pnNw(fcQ(1, b, c))}: หาสองจำนวนที่<b>คูณได้ ${pnNum(c)}</b> และ<b>บวกได้ ${pnNum(b)}</b> — แตะลองทีละคู่ (ข้อ ${r + 1}/${rounds.length})`;
    out.innerHTML = c > 0 ? (b > 0 ? 'ผลคูณบวก ผลบวกบวก → บวกทั้งคู่' : 'ผลคูณบวก ผลบวกลบ → ลบทั้งคู่') : (b > 0 ? 'ผลคูณลบ → ต่างเครื่องหมาย ผลบวกบวก → ตัวบวกมีค่ามากกว่า' : 'ผลคูณลบ → ต่างเครื่องหมาย ผลบวกลบ → ตัวลบมีค่าสัมบูรณ์มากกว่า');
    const pr = []; fcPairs(c).forEach(([p, q]) => { pr.push([p, q]); if (c < 0) pr.push([-q, -p]); });
    const seen = new Set(), list = pr.filter(([p, q]) => { const k = [p, q].sort((m, n) => m - n).join(); if (seen.has(k)) return false; seen.add(k); return true; }).sort((u, v) => (u[0] < 0) - (v[0] < 0) || Math.abs(u[0]) - Math.abs(v[0]));
    grid.replaceChildren(...list.map(([p, q]) => h('button', { class: 'btn pnd-tile fcd-pr', html: `${pnNum(p)}, ${pnNum(q)}`, onclick: e => { e.stopPropagation(); const bt = e.currentTarget; if (lock || bt.disabled) return; bt.disabled = true; const ok = p + q === b;
      log.prepend(h('div', { class: 'fcd-row' + (ok ? ' ok' : ''), html: `${pnNum(p)} × ${pnNum(q)} = ${pnNum(c)} ✓&emsp;${pnNum(p)} + ${pnNum(q)} = ${pnNum(p + q)} ${ok ? '✓' : `✗ (ต้องการ ${pnNum(b)})`}` }));
      if (!ok) { sfx.no(); bt.classList.add('no'); return; }
      lock = true; bt.classList.add('ok'); tag.children[r].classList.add('ok'); sfx.ok(); fin.innerHTML = `${pnNw(fcQ(1, b, c))} = <b>${pnNw(fcXX(p, q))}</b>&emsp;ตรวจ: ${pnNw(fcExp(fcL(1, p), fcL(1, q)))} ✓`;
      if (++r < rounds.length) setTimeout(play, 2600); else teachDone(wrap); } })));
  };
  wrap.append(cap, tag, grid, log, fin, out); play(); return wrap; }

/* ---------- ③ ห.ร.ม. จากตัวประกอบ ---------- */
const fcdPrime = n => { const f = []; let m = n; for (let d = 2; m > 1; d++) while (m % d === 0) { f.push(String(d)); m /= d; } return f; };
function fcdGcf(rounds) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'pnd-minus' }), tag = h('div', { class: 'tg-mis' }, ...rounds.map((_, i) => h('span', { class: 'tg-mi', html: `ข้อ ${i + 1}` }))); let r = 0;
  const play = () => { const [[c1, e1], [c2, e2]] = rounds[r], A = [...fcdPrime(c1), ...Array(e1).fill('x')], B = [...fcdPrime(c2), ...Array(e2).fill('x')], used = new Set(), got = [];
    const common = []; { const pool = [...B]; A.forEach(t => { const i = pool.indexOf(t); if (i >= 0) { common.push(t); pool.splice(i, 1); } }); }
    const rowB = h('div', { class: 'pnd-line' }, h('span', { html: `${pnNw(pnStr(pnX(c2, e2)))} =&ensp;` }), ...B.map((t, i) => h('span', { class: 'fcd-f', 'data-i': i, html: t }))), fin = h('div', { class: 'pnd-line pnd-fin' });
    const rowA = h('div', { class: 'pnd-line ia' }, h('span', { html: `${pnNw(pnStr(pnX(c1, e1)))} =&ensp;` }), ...A.map(t => h('button', { class: 'btn pnd-tile fcd-f', html: t, onclick: e => { e.stopPropagation(); const bt = e.currentTarget; if (bt.disabled) return;
      const j = B.findIndex((u, k) => u === t && !used.has(k)); if (j < 0) { sfx.no(); out.innerHTML = `${t} ไม่มีคู่ในพจน์ล่างแล้ว จึงไม่ใช่ตัวประกอบร่วม`; return; }
      used.add(j); bt.disabled = true; bt.classList.add('ok'); rowB.querySelector(`[data-i="${j}"]`).classList.add('ok'); got.push(t); sfx.pop(got.length + 2);
      const g = got.filter(x => x !== 'x').reduce((m, v) => m * +v, 1), ge = got.filter(x => x === 'x').length; out.innerHTML = `ตัวร่วมที่เจอ: ${got.join(' × ')}`;
      if (got.length === common.length) { const G = pnX(g, ge), P = pnDiv([pnX(c1, e1), pnX(c2, e2)], G); tag.children[r].classList.add('ok'); sfx.ok(); fin.innerHTML = `ห.ร.ม. = <b>${pnNw(pnStr(G))}</b>&emsp;${pnNw(pnStr([pnX(c1, e1), pnX(c2, e2)]))} = <b>${pnNw(pnStr(G) + fcB(P))}</b>`; out.innerHTML = 'ดึงตัวร่วมทั้งหมดออก เหลือในวงเล็บคือส่วนที่ไม่ซ้ำ';
        if (++r < rounds.length) setTimeout(play, 2600); else teachDone(wrap); } } })));
    area.replaceChildren(h('div', { class: 'cap', html: `หา ห.ร.ม. ของ ${pnNw(pnStr(pnX(c1, e1)))} กับ ${pnNw(pnStr(pnX(c2, e2)))}: แตะตัวประกอบด้านบนที่มีในด้านล่างด้วย (ข้อ ${r + 1}/${rounds.length})` }), rowA, rowB, fin); out.innerHTML = 'แยกเป็นตัวประกอบเฉพาะ และ x แต่ละตัว'; };
  wrap.append(tag, area, out); play(); return wrap; }

/* ---------- ④ แยกพจน์กลาง ---------- */
function fcdSplit(rounds) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'pnd-minus' }), tag = h('div', { class: 'tg-mis' }, ...rounds.map((_, i) => h('span', { class: 'tg-mi', html: `ข้อ ${i + 1}` }))); let r = 0;
  const play = () => { const [a, b, c, ans] = rounds[r], ac = a * c, steps = h('div', { class: 'pnd-steps' }); let lock = false;
    const pairs = []; fcPairs(ac).forEach(([p, q]) => pairs.push([p, q])); const seen = new Set();
    const row = h('div', { class: 'pnd-line ia' }, ...pairs.filter(([p, q]) => { const k = [p, q].join(); if (seen.has(k)) return false; seen.add(k); return Math.abs(p) <= 12 || p + q === b; }).slice(0, 8).map(([p, q]) => h('button', { class: 'btn pnd-tile', html: `${pnNum(p)}, ${pnNum(q)}`, onclick: e => { e.stopPropagation(); const bt = e.currentTarget; if (lock || bt.disabled) return; bt.disabled = true;
      if (p + q !== b) { sfx.no(); bt.classList.add('no'); out.innerHTML = `${pnNum(p)} × ${pnNum(q)} = ${pnNum(ac)} แต่ ${pnNum(p)} + ${pnNum(q)} = ${pnNum(p + q)} ไม่ใช่ ${pnNum(b)}`; return; }
      lock = true; bt.classList.add('ok'); sfx.pop(3); const S = ans; let k = 0;
      const lines = [`${pnNw(fcQ(a, b, c))} = ${pnNw(pnStr([pnX(a, 2), pnX(p, 1), pnX(q, 1), pnM(c)]))}`, `= ${pnNw(S[0])} + ${pnNw(S[1])}`, `= <b>${pnNw(S[2])}</b>`];
      const next = () => { steps.append(h('div', { class: 'pnd-step', html: lines[k] })); sfx.pop(k + 3); if (++k < lines.length) setTimeout(next, 700); else { tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = 'แยกพจน์กลาง → จัดกลุ่มสองพจน์ → ดึงวงเล็บที่ซ้ำกันออก ✓'; if (++r < rounds.length) setTimeout(play, 2600); else teachDone(wrap); } }; next(); } })));
    area.replaceChildren(h('div', { class: 'cap', html: `${pnNw(fcQ(a, b, c))}: หาสองจำนวนที่คูณได้ ${a} × ${pnNum(c)} = ${pnNum(ac)} และบวกได้ ${pnNum(b)} (ข้อ ${r + 1}/${rounds.length})` }), row, steps); out.innerHTML = 'แตะคู่จำนวนที่คิดว่าใช่'; };
  wrap.append(tag, area, out); play(); return wrap; }

/* ---------- รูปพื้นที่ (ชิป) ---------- */
const fcdSqDraw = b => { const X = 150, U = 26, x0 = 60, y0 = 26, B = b * U; let s = `<rect x="${x0}" y="${y0}" width="${X}" height="${X}" fill="${FCD_C.x2}" stroke="${FCD_C.ink}" stroke-width="2"/><rect x="${x0 + X}" y="${y0}" width="${B}" height="${X}" fill="${FCD_C.x}" stroke="${FCD_C.ink}" stroke-width="2"/><rect x="${x0}" y="${y0 + X}" width="${X}" height="${B}" fill="${FCD_C.x}" stroke="${FCD_C.ink}" stroke-width="2"/><rect x="${x0 + X}" y="${y0 + X}" width="${B}" height="${B}" fill="${FCD_C.u}" stroke="${FCD_C.ink}" stroke-width="2"/>`;
  s += fcdT(x0 + X / 2, y0 + X / 2 + 8, 'x²', H6C.b, 'r4d-big') + fcdT(x0 + X + B / 2, y0 + X / 2 + 8, `${b}x`, H6C.g) + fcdT(x0 + X / 2, y0 + X + B / 2 + 7, `${b}x`, H6C.g) + fcdT(x0 + X + B / 2, y0 + X + B / 2 + 7, `${b * b}`, H6C.o, 'r4d-sm');
  return s; };
const fcdDiffDraw = b => { const A = 170, U = 26, B = b * U, x0 = 20, y0 = 30; let s = `<path d="M${x0} ${y0} h${A} v${A - B} h${-B} v${B} h${-(A - B)} Z" fill="${FCD_C.x2}" stroke="${FCD_C.ink}" stroke-width="2"/><rect x="${x0 + A - B}" y="${y0 + A - B}" width="${B}" height="${B}" fill="none" stroke="${FCD_C.ink}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  s += fcdT(x0 + A / 2, y0 - 8, 'x', H6C.ink, 'r4d-sm') + fcdT(x0 + A - B / 2, y0 + A - B / 2 + 6, `${b}²`, '#8E86B0', 'r4d-sm');
  const rx = 230, w = A + B, hh = A - B; s += `<rect x="${rx}" y="${y0 + 30}" width="${A}" height="${hh}" fill="${FCD_C.x2}" stroke="${FCD_C.ink}" stroke-width="2"/><rect x="${rx + A}" y="${y0 + 30}" width="${B}" height="${hh}" fill="${FCD_C.x}" stroke="${FCD_C.ink}" stroke-width="2"/>`;
  s += fcdT(rx + w / 2, y0 + 22, `x + ${b}`, H6C.g, 'r4d-sm') + fcdT(rx - 8, y0 + 30 + hh / 2 + 6, `x − ${b}`, H6C.p, 'r4d-sm', 'end');
  return s; };

/* =========================================================
   หน้าสอนของแต่ละด่าน
   ========================================================= */
const FCD_TEACH = {
  9101: L => [
    h6dB('ส่วนประกอบของพหุนาม', [[fcdT(210, 50, '3x² − 5x + 7', H6C.ink, 'r4d-big'), 'พหุนามดีกรีสอง มี 3 พจน์'], [fcdT(110, 100, '3 = สัมประสิทธิ์ของ x²', H6C.b, 'r4d-sm') + fcdT(310, 100, '−5 = สัมประสิทธิ์ของ x', H6C.g, 'r4d-sm'), 'จำนวนที่คูณกับตัวแปร (รวมเครื่องหมาย)'], [fcdT(210, 140, '7 = ค่าคงตัว   ดีกรี = 2', H6C.o), 'ดีกรีของพหุนาม = ดีกรีสูงสุดของพจน์']], 'ax² + bx + c: a, b, c และดีกรี 2', { W: 420, H: 160 }),
    h6dOld('จัดพจน์ที่คล้ายกัน', el => el.append(pndSort([{ terms: [pnX(3, 2), pnX(2, 1), pnX(-1, 2), pnM(4), pnX(-5, 1), pnM(-1)] }]))),
    pgdTry(L, 'ทบทวนพหุนาม', 3)],
  9102: L => [
    h6dOld('ลบพหุนาม: เปลี่ยนเครื่องหมายทุกพจน์', el => el.append(pndMinus([[pnQuad(3, 2, -1), pnQuad(1, -4, 5)], [pnQuad(2, -3, 4), pnQuad(-1, 2, -6)]]))),
    f6dEq('บวกพหุนาม', [{ e: '(2x² − 3x + 5) + (x² + 7x − 2)' }, { e: '= (2 + 1)x² + (−3 + 7)x + (5 − 2)', w: 'รวมพจน์ที่คล้ายกัน', n: '' }, { e: '= *3x² + 4x + 3', w: '', n: '', ans: 1 }], { q: 'หา (2x² − 3x + 5) + (x² + 7x − 2)', fin: 'บวกเฉพาะสัมประสิทธิ์ ตัวแปรคงเดิม', say: 'สามเอ็กซ์กำลังสองบวกสี่เอ็กซ์บวกสาม' }),
    pgdTry(L, 'บวกลบพหุนาม', 4)],
  9103: L => [
    h6dB('สมบัติการแจกแจง', [[fcdT(210, 50, '3x(2x + 5)', H6C.ink, 'r4d-big'), 'เอกนามคูณพหุนาม'], [fcdT(210, 100, '= 3x × 2x + 3x × 5', H6C.p), 'คูณเอกนามกับทุกพจน์'], [fcdT(210, 150, '= 6x² + 15x', H6C.g, 'r4d-big'), 'x × x = x²']], 'คูณทุกพจน์ในวงเล็บ', { W: 420, H: 170 }),
    h6dOld('คูณทีละช่อง', el => el.append(pndBox([[[pnX(3, 1)], fcL(2, 5)], [[pnM(-4)], pnQuad(1, -3, 2)]]))),
    pgdTry(L, 'เอกนาม × พหุนาม', 4)],
  9104: L => [
    h6dOld('กระจายสองวงเล็บ', el => el.append(pndBox([[fcL(1, 2), fcL(1, 3)], [fcL(1, 5), fcL(1, -2)], [fcL(1, -4), fcL(1, -3)]]))),
    h6dB('สังเกตรูปแบบ', [[fcdT(210, 40, '(x + p)(x + q) = x² + (p + q)x + pq', H6C.ink, 'r4d-big'), 'กระจายแล้วได้รูปนี้เสมอ'], [fcdT(210, 90, 'พจน์กลาง = ผลบวก p + q', H6C.g), 'สองแถบ x รวมกัน'], [fcdT(210, 130, 'พจน์ท้าย = ผลคูณ p × q', H6C.o), 'มุมสี่เหลี่ยมหน่วย'], [fcdT(210, 176, 'แยกตัวประกอบ = ย้อนกลับ: หาคู่ที่บวกได้ b คูณได้ c', H6C.p, 'r4d-sm'), 'จะใช้ในด่าน 9–12']], 'ผลบวก → พจน์กลาง  ผลคูณ → พจน์ท้าย', { W: 420, H: 196 }),
    pgdTry(L, 'พหุนาม × พหุนาม', 4)],
  9105: L => [
    h6dB('การแยกตัวประกอบ', [[fcdT(210, 50, '(x + 2)(x + 3)  →  x² + 5x + 6', H6C.b, 'r4d-big'), 'กระจาย (คูณออก)'], [fcdT(210, 100, 'x² + 5x + 6  →  (x + 2)(x + 3)', H6C.p, 'r4d-big'), '<b>แยกตัวประกอบ</b> = เขียนเป็นผลคูณ'], [fcdT(210, 150, 'ตรวจคำตอบ: กระจายกลับต้องได้พหุนามเดิม', H6C.g), 'ทำทุกครั้ง']], 'แยกตัวประกอบ ↔ กระจาย', { W: 420, H: 170 }),
    h6dOld('อยู่ในรูปการแยกตัวประกอบหรือยัง', el => el.append(rjdPick('แต่ละข้ออยู่ในรูปผลคูณทั้งหมดแล้วหรือยัง', [['(x + 1)(x + 4)', 0], ['x(x + 5) + 4', 1], ['3(x − 2)', 0], ['x² + 5x + 4', 1], ['(x − 3)²', 0], ['(x + 1)(x + 2) + 3', 1]], ['เป็นผลคูณแล้ว', 'ยังไม่ใช่'], i => ['ผลคูณสองวงเล็บ', 'มี + 4 ค้างข้างนอก', 'ผลคูณ', 'ยังเป็นผลบวกของพจน์', '(x − 3)(x − 3)', 'มี + 3 ค้างข้างนอก'][i]))),
    pgdTry(L, 'ความหมาย', 3)],
  9106: L => [
    h6dB('ดึงตัวประกอบร่วม', [[fcdT(210, 46, '6x + 15', H6C.ink, 'r4d-big'), 'ทั้งสองพจน์มี 3 เป็นตัวประกอบ'], [fcdT(210, 96, '= 3 × 2x + 3 × 5', H6C.p), 'เขียนให้เห็นตัวร่วม'], [fcdT(210, 146, '= 3(2x + 5)', H6C.g, 'r4d-big'), 'ดึง 3 ออก (สมบัติการแจกแจงย้อนกลับ)']], 'ab + ac = a(b + c)', { W: 420, H: 166 }),
    h6dOld('แตะตัวประกอบที่ซ้ำกัน', el => el.append(fcdGcf([[[6, 1], [9, 0]], [[4, 2], [10, 1]]]))),
    pgdTry(L, 'ดึงตัวร่วม', 4)],
  9107: L => [
    h6dOld('หา ห.ร.ม. ทีละตัวประกอบ', el => el.append(fcdGcf([[[12, 2], [18, 1]], [[8, 3], [20, 2]]]))),
    h6dB('แยกให้สมบูรณ์', [[fcdT(210, 46, '4x² + 8x = 2x(2x + 4)', H6C.o), 'ยังดึง 2 ออกจากวงเล็บได้อีก'], [fcdT(210, 96, '= 4x(x + 2)', H6C.g, 'r4d-big'), 'ดึง ห.ร.ม. 4x ทีเดียว'], [fcdT(210, 140, 'ห.ร.ม.: ตัวเลขใช้ ห.ร.ม. ตัวแปรใช้กำลังต่ำสุด', H6C.p, 'r4d-sm'), 'ในวงเล็บต้องไม่มีตัวร่วมเหลือ']], 'ดึง ห.ร.ม. ให้หมด', { W: 420, H: 160 }),
    pgdTry(L, 'ห.ร.ม.', 5)],
  9108: L => [
    h6dB('ดึงจำนวนลบออก', [[fcdT(210, 46, '−4x + 12', H6C.ink, 'r4d-big'), 'พจน์หน้าติดลบ'], [fcdT(210, 96, '= −4(x − 3)', H6C.g, 'r4d-big'), 'ดึง −4 ออก: เครื่องหมายในวงเล็บเปลี่ยนทุกพจน์'], [fcdT(210, 140, 'ตรวจ: −4 × x = −4x, −4 × (−3) = +12 ✓', H6C.p), 'กระจายกลับ'], [fcdT(210, 180, '5 − x = −(x − 5)', H6C.o, 'r4d-big'), 'ใช้จัดวงเล็บให้เหมือนกัน']], 'ดึง − ออก = เปลี่ยนเครื่องหมายทุกพจน์', { W: 420, H: 196 }),
    pgdShow('วงเล็บกลับด้าน', { W: 360, H: 80, fig: fcdT(180, 48, 'x(x − 4) + 3(4 − x)', H6C.ink, 'r4d-big'), q: 'แยกตัวประกอบ x(x − 4) + 3(4 − x)',
      steps: [{ w: '3(4 − x) = −3(x − 4)', n: 'ดึง − ออก' }, { w: 'x(x − 4) − 3(x − 4)', n: '' }, { w: '= (x − 4)(x − 3)', n: '(x − 4) เป็นตัวร่วม', ans: 1 }], fin: 'ทำวงเล็บให้เหมือนกันก่อนดึงออก', say: 'เอ็กซ์ลบสี่ คูณ เอ็กซ์ลบสาม' }),
    pgdTry(L, 'ดึงตัวลบ', 5)],
  9109: L => [
    h6dOld('ต่อแผ่นเป็นสี่เหลี่ยม', el => el.append(fcdTiles([{ b: 5, c: 6 }, { b: 8, c: 12 }, { b: 7, c: 10 }]))),
    h6dB('ทำไมต้องคูณได้ c บวกได้ b', [[fcdT(210, 40, '(x + p)(x + q) = x² + (p + q)x + pq', H6C.ink), 'จากการกระจาย'], [fcdT(210, 86, 'x² + 7x + 12: pq = 12 และ p + q = 7', H6C.p), 'จับคู่พจน์'], [fcdT(210, 130, '1 × 12 (13), 2 × 6 (8), 3 × 4 (7 ✓)', H6C.g), 'ไล่คู่ที่คูณได้ 12'], [fcdT(210, 176, 'x² + 7x + 12 = (x + 3)(x + 4)', H6C.o, 'r4d-big'), 'ตรวจด้วยการกระจาย']], 'ผลคูณ = c ผลบวก = b', { W: 420, H: 196 }),
    pgdTry(L, 'c บวก', 4)],
  9110: L => [
    h6dB('ตารางเครื่องหมาย', [[fcdT(210, 34, 'ผลคูณ +  ผลบวก + → บวกทั้งคู่', H6C.b), ''], [fcdT(210, 70, 'ผลคูณ +  ผลบวก − → ลบทั้งคู่', H6C.p), ''], [fcdT(210, 106, 'ผลคูณ −  ผลบวก + → ต่างกัน ตัวบวกมากกว่า', H6C.g), 'c ลบ: เครื่องหมายต่างกันเสมอ'], [fcdT(210, 142, 'ผลคูณ −  ผลบวก − → ต่างกัน ตัวลบมากกว่า', H6C.o), ''], [fcdT(210, 186, 'x² + 2x − 15: −3 × 5 = −15, −3 + 5 = 2', H6C.ink), '= (x − 3)(x + 5)']], 'ดูเครื่องหมายของ c ก่อน แล้วดู b', { W: 420, H: 204 }),
    h6dOld('ลองคู่จำนวน (c ลบ)', el => el.append(fcdPairs([{ b: 2, c: -15 }, { b: -4, c: -12 }, { b: 5, c: -24 }]))),
    pgdTry(L, 'c ลบ', 4)],
  9111: L => [
    h6dOld('ลองคู่จำนวน (b ลบ)', el => el.append(fcdPairs([{ b: -7, c: 12 }, { b: -9, c: 20 }, { b: -3, c: -18 }]))),
    h6dOld('ตรวจด้วยการกระจาย', el => el.append(pndBox([[fcL(1, -3), fcL(1, -4)], [fcL(1, 3), fcL(1, -6)]]))),
    pgdTry(L, 'b ลบ', 5)],
  9112: L => [
    h6dOld('หลายคู่ — ไล่ให้เป็นระบบ', el => el.append(fcdPairs([{ b: 13, c: 36 }, { b: 14, c: 24 }]))),
    h6dB('เมื่อไรแยกไม่ได้', [[fcdT(210, 40, 'x² + x + 1: คู่ที่คูณได้ 1 มี 1, 1 และ −1, −1', H6C.ink, 'r4d-sm'), 'ไล่ครบทุกคู่'], [fcdT(210, 80, 'ผลบวก 2 และ −2 ไม่มีคู่ไหนได้ 1', H6C.p), ''], [fcdT(210, 124, 'แยกเป็นตัวประกอบที่มีสัมประสิทธิ์เป็นจำนวนเต็มไม่ได้', H6C.o), 'ไม่ใช่ทุกพหุนามจะแยกได้']], 'ไล่ครบทุกคู่ ไม่เจอ = แยกไม่ได้', { W: 420, H: 144 }),
    pgdTry(L, 'หลายคู่', 5)],
  9113: L => [
    h6dOld('แยกพจน์กลาง', el => el.append(fcdSplit([[6, 7, 2, ['3x(2x + 1)', '2(2x + 1)', '(3x + 2)(2x + 1)']], [2, 5, -3, ['x(2x − 1)', '3(2x − 1)', '(2x − 1)(x + 3)']]]))),
    pgdShow('ลองตัวประกอบ', { W: 360, H: 80, fig: fcdT(180, 48, '3x² + 10x + 8', H6C.ink, 'r4d-big'), q: 'แยกตัวประกอบ 3x² + 10x + 8',
      steps: [{ w: 'ac = 3 × 8 = 24 หาคู่ที่บวกได้ 10: 4 กับ 6', n: '' }, { w: '3x² + 4x + 6x + 8', n: 'แยกพจน์กลาง' }, { w: '= x(3x + 4) + 2(3x + 4)', n: 'จัดกลุ่ม' }, { w: '= (3x + 4)(x + 2)', n: '', ans: 1 }], fin: 'ตรวจ: (3x + 4)(x + 2) = 3x² + 10x + 8 ✓', say: 'สามเอ็กซ์บวกสี่ คูณ เอ็กซ์บวกสอง' }),
    pgdTry(L, 'ax² + bx + c', 5)],
  9114: L => [
    q5dChip('กำลังสองสมบูรณ์', 'แตะเลือกค่า b ดูรูปพื้นที่ของ (x + b)² (ลองให้ครบ 3 ค่า)', [1, 2, 3], v => `b = ${v}`, v => v == null ? { s: fcdT(200, 120, 'แตะค่า b ด้านล่าง', '#8E86B0'), H: 260 } : { s: fcdSqDraw(v), H: 270, note: nxEq([`(x + ${v})² = x² + ${v}x + ${v}x + ${v * v}`, `= ${pnNw(fcQ(1, 2 * v, v * v))}`], `พจน์กลาง ${2 * v}x = 2 × x × ${v}`) /* v458 */ }),
    h6dB('สังเกตรูปแบบ', [[fcdT(210, 40, 'a² + 2ab + b² = (a + b)²', H6C.ink, 'r4d-big'), 'สูตร'], [fcdT(210, 90, 'x² + 10x + 25: 25 = 5², 10x = 2 × x × 5 ✓', H6C.p, 'r4d-sm'), 'ตรวจสามอย่าง'], [fcdT(210, 136, '= (x + 5)²', H6C.g, 'r4d-big'), '']], 'พจน์แรก² พจน์ท้าย² พจน์กลาง 2ab', { W: 420, H: 156 }),
    pgdTry(L, 'กำลังสองสมบูรณ์', 4)],
  9115: L => [
    h6dB('กำลังสองสมบูรณ์ (ลบ)', [[fcdT(210, 40, 'a² − 2ab + b² = (a − b)²', H6C.ink, 'r4d-big'), 'พจน์กลางติดลบ'], [fcdT(210, 90, 'x² − 8x + 16: 16 = 4², 8x = 2 × x × 4', H6C.p, 'r4d-sm'), ''], [fcdT(210, 136, '= (x − 4)²', H6C.g, 'r4d-big'), 'ตรวจ: (x − 4)(x − 4) = x² − 8x + 16'], [fcdT(210, 176, 'ระวัง: ค่าคงตัวต้องเป็นบวก', H6C.o), '(−4)² = +16']], 'พจน์กลางลบ → (a − b)²', { W: 420, H: 194 }),
    h6dOld('ใช่กำลังสองสมบูรณ์ไหม', el => el.append(rjdPick('แต่ละข้อเป็นกำลังสองสมบูรณ์หรือไม่', [['x² − 6x + 9', 0], ['x² − 6x − 9', 1], ['x² + 4x + 4', 0], ['x² − 5x + 25', 1], ['4x² − 12x + 9', 0], ['x² + 9', 1]], ['ใช่', 'ไม่ใช่'], i => ['(x − 3)²', 'ค่าคงตัวติดลบ', '(x + 2)²', 'พจน์กลางต้องเป็น 10x', '(2x − 3)²', 'ไม่มีพจน์กลาง'][i]))),
    pgdTry(L, 'กำลังสองสมบูรณ์ (ลบ)', 5)],
  9116: L => [
    q5dChip('ตัดมุมแล้วต่อใหม่', 'แตะเลือกค่า b ดู x² − b² กลายเป็นสี่เหลี่ยมผืนผ้า (ลองให้ครบ 3 ค่า)', [1, 2, 3], v => `b = ${v}`, v => v == null ? { s: fcdT(200, 120, 'แตะค่า b ด้านล่าง', '#8E86B0'), H: 240 } : { s: fcdDiffDraw(v), H: 240, note: nxEq([`x² − ${v * v} = ${pnNw(fcF(1, fcL(1, v), fcL(1, -v)))}`], [`ตัด ${v}² ออกจาก x² แล้วย้ายแถบมาต่อ`, `ได้สี่เหลี่ยมผืนผ้า กว้าง x − ${v} ยาว x + ${v}`]) /* v458 */ }),
    h6dB('ผลต่างของกำลังสอง', [[fcdT(210, 40, 'a² − b² = (a + b)(a − b)', H6C.ink, 'r4d-big'), 'สูตร'], [fcdT(210, 90, '9x² − 25 = (3x)² − 5² = (3x + 5)(3x − 5)', H6C.p, 'r4d-sm'), 'เขียนให้เห็นกำลังสองก่อน'], [fcdT(210, 136, 'x² + 25 แยกไม่ได้ (ผลบวก ไม่ใช่ผลต่าง)', H6C.o), 'ระวัง']], 'ผลต่างแยกได้ ผลบวกแยกไม่ได้', { W: 420, H: 156 }),
    pgdTry(L, 'ผลต่างกำลังสอง', 5)],
  9117: L => [
    h6dB('ขั้นตอนเลือกวิธี', [[fcdT(210, 36, '1. มีตัวประกอบร่วมไหม? → ดึงออกก่อนเสมอ', H6C.b), ''], [fcdT(210, 76, '2. มีสองพจน์ a² − b²? → ผลต่างกำลังสอง', H6C.p), ''], [fcdT(210, 116, '3. สามพจน์ a² ± 2ab + b²? → กำลังสองสมบูรณ์', H6C.g), ''], [fcdT(210, 156, '4. สามพจน์อื่น ๆ → หาสองจำนวน / แยกพจน์กลาง', H6C.o), ''], [fcdT(210, 196, '5. แยกต่อได้อีกไหม? ตรวจด้วยการกระจาย', H6C.ink), '2x² − 18 = 2(x − 3)(x + 3)']], 'ดึงตัวร่วม → ดูรูป → แยกต่อ → ตรวจ', { W: 420, H: 214 }),
    h6dOld('เลือกวิธีหลัก', el => el.append(rjdPick('แต่ละพหุนามควรเริ่มด้วยวิธีใด', [['5x² + 15x', 0], ['x² − 49', 1], ['x² + 6x + 9', 1], ['x² + 7x + 10', 2], ['3x² − 27', 0], ['16x² − 1', 1]], ['ดึงตัวร่วม', 'ใช้สูตร', 'หาสองจำนวน'], i => ['5x เป็นตัวร่วม', 'ผลต่างกำลังสอง: 7²', 'กำลังสองสมบูรณ์: (x + 3)²', '2 × 5 = 10, 2 + 5 = 7', 'ดึง 3 ก่อน แล้วใช้ผลต่างกำลังสอง', 'ผลต่างกำลังสอง: (4x)² − 1²'][i]))),
    pgdTry(L, 'เลือกวิธี', 6)],
  9118: L => [
    pgdShow('โจทย์พื้นที่', { W: 360, H: 90, fig: fcdT(180, 40, 'พื้นที่ x² + 9x + 20 ตร.หน่วย', H6C.ink) + fcdT(180, 76, 'ด้านกว้าง (x + 4)', H6C.b), q: 'สี่เหลี่ยมผืนผ้ามีพื้นที่ x² + 9x + 20 กว้าง (x + 4) หาด้านยาว',
      steps: [{ w: 'x² + 9x + 20 = (x + 4)(x + 5)', n: '4 × 5 = 20, 4 + 5 = 9' }, { w: 'ยาว = x + 5', n: '', ans: 1 }], fin: 'แยกตัวประกอบพื้นที่ ได้ความยาวด้าน', say: 'เอ็กซ์บวกห้า' }),
    pgdShow('คิดเลขเร็ว', { W: 360, H: 80, fig: fcdT(180, 48, '103² − 97²', H6C.ink, 'r4d-big'), q: 'หา 103² − 97² โดยไม่ยกกำลังจริง',
      steps: [{ w: '= (103 + 97)(103 − 97)', n: 'a² − b² = (a + b)(a − b)' }, { w: '= 200 × 6', n: '' }, { w: '= 1,200', n: '', ans: 1 }], fin: 'สูตรช่วยคิดเลขเร็วได้', say: 'หนึ่งพันสองร้อย' }),
    pgdTry(L, 'ประยุกต์', 7)]
};
LESSONS_M2C11.forEach(L => { const f = FCD_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
