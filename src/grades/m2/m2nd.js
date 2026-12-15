/* =========================================================
   ม.2 บทที่ 6 พหุนาม — หน้าสอน (v337 · ผู้ใช้ขอ) × prefix pnd · วางท้าย order.txt
   ลงมือเองที่ผู้ใช้ขอ (จุดที่เด็กผิดบ่อย):
   ① pndSort  ลาก (หรือแตะ) พจน์ไปใส่กล่องของพจน์ที่คล้ายกัน แล้วเห็นผลรวมของแต่ละกล่อง — 3x + 2y รวมกันไม่ได้
   ② pndMinus แตะเปิดวงเล็บหลังเครื่องหมายลบทีละพจน์ เห็นเครื่องหมายเปลี่ยนทุกพจน์
   ③ pndArea  โมเดลพื้นที่ (x + a)(x + b) ลากขอบเปลี่ยน a, b เห็นครบ 4 ส่วน
   ④ pndBox   ตารางช่อง (Box Method) แตะคูณทีละช่อง แล้วรวมช่องสีเดียวกัน
   ⑤ pndDiv   แตะหารทีละพจน์ เห็นการหารสัมประสิทธิ์และการลดเลขชี้กำลัง แล้วตรวจด้วยการคูณกลับ
   ใช้ h6dB r4dShow f6dEq q5dChip g5dTry tgScene และ pgdTry pgdWrap pgdHandle pgdGrab pgdAt rjdPick
   ========================================================= */
const pndT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const PND_COL = ['#CFE3F7', '#CDEEDD', '#FFE3B8', '#F9D3E1', '#E3DAFB', '#FDF0B5'];
const pndKeyName = k => k || 'ค่าคงตัว';

/* ---------- ① ลาก/แตะ พจน์ใส่กล่องพจน์ที่คล้ายกัน ---------- */
function pndSort(rounds) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'pnd-sortw' }); let r = 0, sel = null, ghost = null;
  const play = () => { const { terms, cap } = rounds[r], keys = [...new Set(terms.map(pnKey))].sort((a, b) => pnOrd(pnM(1, terms.find(t => pnKey(t) === a).v), pnM(1, terms.find(t => pnKey(t) === b).v))); let left = terms.length; sel = null;
    const row = h('div', { class: 'pnd-tiles ia' }), bins = h('div', { class: 'pnd-bins' }), sum = h('div', { class: 'pnd-sum' });
    const place = (tile, bin) => { const t = terms[+tile.dataset.i]; if (bin.dataset.k !== pnKey(t)) { sfx.no(); tile.classList.remove('on'); out.innerHTML = `${pnNw(pnTerm(t, true))} ไม่ใช่พจน์ชนิด ${pndKeyName(bin.dataset.k)} — ดูตัวแปรและเลขชี้กำลังให้ตรงกัน`; return; }
      tile.classList.remove('on'); tile.disabled = true; bin.querySelector('.pnd-in').append(tile); sfx.pop(terms.length - left + 2); left--; sel = null;
      const inBin = [...bin.querySelectorAll('.pnd-tile')].map(x => terms[+x.dataset.i]); bin.querySelector('.pnd-tot').innerHTML = '= ' + pnNw(pnStr(pnSimp(inBin)));
      out.innerHTML = left ? `ถูกต้อง เหลืออีก ${left} พจน์` : 'ครบแล้ว ✓';
      if (!left) { sum.innerHTML = `${pnNw(terms.map((t, i) => pnTerm(t, !i)).join(''))} = <b>${pnNw(pnStr(pnSimp(terms)))}</b>`; sfx.ok(); if (++r < rounds.length) setTimeout(play, 1600); else teachDone(wrap); } };
    terms.forEach((t, i) => row.append(h('button', { class: 'btn pnd-tile', 'data-i': i, 'data-k': pnKey(t), html: pnNw(pnTerm(t, true)) })));
    keys.forEach((k, j) => { const b = h('div', { class: 'pnd-bin', 'data-k': k, style: `background:${PND_COL[j % PND_COL.length]}`, onclick: e => { e.stopPropagation(); if (sel) place(sel, b); } }, h('div', { class: 'pnd-bl', html: `พจน์ ${pndKeyName(k)}` }), h('div', { class: 'pnd-in' }), h('div', { class: 'pnd-tot' })); bins.append(b); });
    row.querySelectorAll('.pnd-tile').forEach(tile => {
      tile.addEventListener('pointerdown', e => { if (tile.disabled) return; e.preventDefault(); const x0 = e.clientX, y0 = e.clientY; let moved = false; try { tile.setPointerCapture(e.pointerId); } catch (_) { }
        const mv = ev => { if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; if (!moved) { moved = true; ghost = tile.cloneNode(true); ghost.classList.add('pnd-ghost'); document.body.append(ghost); } ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; };
        const up = ev => { tile.removeEventListener('pointermove', mv); tile.removeEventListener('pointerup', up); tile.removeEventListener('pointercancel', up);
          if (moved) { ghost.remove(); ghost = null; const el = document.elementFromPoint(ev.clientX, ev.clientY), bin = el && el.closest('.pnd-bin'); if (bin) place(tile, bin); else tile.classList.remove('on'); return; }
          row.querySelectorAll('.pnd-tile').forEach(x => x.classList.toggle('on', x === tile && x !== sel)); sel = sel === tile ? null : tile; if (sel) { sfx.tap(); out.innerHTML = `เลือก ${pnNw(pnTerm(terms[+tile.dataset.i], true))} แล้ว — แตะกล่องที่ใช่`; } };
        tile.addEventListener('pointermove', mv); tile.addEventListener('pointerup', up); tile.addEventListener('pointercancel', up); }); });
    area.replaceChildren(h('div', { class: 'cap', html: cap || `ลากพจน์ไปใส่กล่องของพจน์ที่คล้ายกัน (หรือแตะพจน์ แล้วแตะกล่อง) — ข้อ ${r + 1}/${rounds.length}` }), row, bins, sum); out.innerHTML = 'พจน์ที่คล้ายกัน = ตัวแปรชุดเดียวกัน เลขชี้กำลังเท่ากัน'; };
  wrap.append(area, out); play(); return wrap; }

/* ---------- ② แตะเปิดวงเล็บหลังเครื่องหมายลบทีละพจน์ ---------- */
function pndMinus(rounds) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'pnd-minus' }); let r = 0;
  const play = () => { const [A, B] = rounds[r]; let left = B.length; const got = [];
    const top = h('div', { class: 'pnd-line ia' }, h('span', { html: pnNw(pnStr(A)) + ' − (' })), res = h('div', { class: 'pnd-line pnd-res' }, h('span', { html: '= ' + pnNw(pnStr(A)) })), fin = h('div', { class: 'pnd-line pnd-fin' });
    B.forEach((t, i) => top.append(h('button', { class: 'btn pnd-tile', html: pnNw(pnTerm(t, !i).trim()), onclick: e => { e.stopPropagation(); const b = e.currentTarget; if (b.disabled) return; b.disabled = true; b.classList.add('ok'); got[i] = pnM(-t.c, t.v); left--; sfx.pop(B.length - left + 2);
      res.innerHTML = '= ' + pnNw(pnStr(A) + got.filter(Boolean).map(m => pnTerm(m, false)).join('')); out.innerHTML = `${pnNw(pnTerm(t, true))} → ${pnNw(pnTerm(pnM(-t.c, t.v), true))} (เครื่องหมายเปลี่ยน)`;
      if (!left) { fin.innerHTML = '= <b>' + pnNw(pnStr(pnSub(A, B))) + '</b>'; out.innerHTML = 'เปลี่ยนเครื่องหมายครบทุกพจน์ แล้วรวมพจน์ที่คล้ายกัน ✓'; sfx.ok(); if (++r < rounds.length) setTimeout(play, 1800); else teachDone(wrap); } } })));
    top.append(h('span', null, ')'));
    area.replaceChildren(h('div', { class: 'cap', html: `แตะพจน์ในวงเล็บทีละพจน์ เพื่อนำออกจากวงเล็บ (ลบหน้าวงเล็บ → เปลี่ยนเครื่องหมาย) — ข้อ ${r + 1}/${rounds.length}` }), top, res, fin); out.innerHTML = 'ลบหน้าวงเล็บ เปลี่ยนเครื่องหมาย<b>ทุกพจน์</b> ไม่ใช่แค่พจน์แรก'; };
  wrap.append(area, out); play(); return wrap; }

/* ---------- ③ โมเดลพื้นที่ (x + a)(x + b): ลากขอบขวา (a) และขอบล่าง (b) ---------- */
function pndArea(missions) { return txdBig(pndArea0(missions)); }
function pndArea0(missions) { const O = [70, 46], X = 190, U = 30, W = 520, H = 440;
  const hs = st => ({ a: [O[0] + X + st.a * U, O[1] + (X + st.b * U) / 2], b: [O[0] + (X + st.a * U) / 2, O[1] + X + st.b * U] });
  return tgScene({ W, H, st: { a: 2, b: 1 }, cap: 'ลาก<b>จุดสีส้ม</b> ที่ขอบขวาและขอบล่าง เปลี่ยนตัวเลขในวงเล็บ ดูพื้นที่ทั้ง 4 ส่วนของ (x + a)(x + b)',
    svg: st => { const a = st.a, b = st.b, x1 = O[0] + X, y1 = O[1] + X, x2 = x1 + a * U, y2 = y1 + b * U; let s = '';
      s += `<rect x="${O[0]}" y="${O[1]}" width="${X}" height="${X}" fill="#CFE3F7" stroke="#2B2550" stroke-width="2"/>` + `<rect x="${x1}" y="${O[1]}" width="${a * U}" height="${X}" fill="#CDEEDD" stroke="#2B2550" stroke-width="2"/>` + `<rect x="${O[0]}" y="${y1}" width="${X}" height="${b * U}" fill="#CDEEDD" stroke="#2B2550" stroke-width="2"/>` + `<rect x="${x1}" y="${y1}" width="${a * U}" height="${b * U}" fill="#FFE3B8" stroke="#2B2550" stroke-width="2"/>`;
      for (let i = 1; i < a; i++) s += `<path d="M${x1 + i * U} ${O[1]} V${y2}" stroke="#2B2550" stroke-width=".8" opacity=".5"/>`; for (let j = 1; j < b; j++) s += `<path d="M${O[0]} ${y1 + j * U} H${x2}" stroke="#2B2550" stroke-width=".8" opacity=".5"/>`;
      s += pndT(O[0] + X / 2, O[1] + X / 2 + 8, 'x²', H6C.b, 'r4d-big') + pndT(x1 + a * U / 2, O[1] + X / 2 + 8, `${a > 1 ? a : ''}x`, H6C.g, 'r4d-big') + pndT(O[0] + X / 2, y1 + b * U / 2 + 8, `${b > 1 ? b : ''}x`, H6C.g, 'r4d-big') + pndT(x1 + a * U / 2, y1 + b * U / 2 + 8, `${a * b}`, H6C.o, 'r4d-big');
      s += pndT(O[0] + X / 2, O[1] - 12, 'x', H6C.ink, 'r4d-big') + pndT(x1 + a * U / 2, O[1] - 12, `${a}`, H6C.ink, 'r4d-big') + pndT(O[0] - 14, O[1] + X / 2 + 8, 'x', H6C.ink, 'r4d-big', 'end') + pndT(O[0] - 14, y1 + b * U / 2 + 8, `${b}`, H6C.ink, 'r4d-big', 'end');
      const P = hs(st); return s + pgdHandle(...P.a) + pgdHandle(...P.b); },
    drag: (p, st) => { const g = pgdGrab(st, p, hs(st)), n = { ...st, ...g }; if (g.h === 'a') n.a = Math.max(1, Math.min(6, Math.round((p[0] - O[0] - X) / U))); if (g.h === 'b') n.b = Math.max(1, Math.min(6, Math.round((p[1] - O[1] - X) / U))); return n; },
    info: st => `(x + ${st.a})(x + ${st.b}) = x² + ${st.a > 1 ? st.a : ''}x + ${st.b > 1 ? st.b : ''}x + ${st.a * st.b} = <b>${pnNw(pnStr(pnMul(pnLin(1, st.a), pnLin(1, st.b))))}</b>`, missions }); }

/* ---------- ④ ตารางช่อง (Box Method): แตะช่องเพื่อคูณ แล้วรวมช่องสีเดียวกัน ---------- */
function pndBox(rounds) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'pnd-boxw' }); let r = 0;
  const play = () => { const [P, Q] = rounds[r], tbl = h('table', { class: 'pnd-box ia' }), fin = h('div', { class: 'pnd-line pnd-fin' }); let left = P.length * Q.length; const prods = [];
    tbl.append(h('tr', null, h('th', { class: 'pnd-mul', html: 'คูณ' }), ...Q.map((t, j) => h('th', { html: pnNw(pnTerm(t, true)) }))));
    P.forEach((p, i) => tbl.append(h('tr', null, h('th', { html: pnNw(pnTerm(p, true)) }), ...Q.map((q, j) => h('td', null, h('button', { class: 'btn pnd-cell', onclick: e => { e.stopPropagation(); const b = e.currentTarget; if (b.disabled) return; b.disabled = true; const m = pnMulM(p, q); prods.push(m); b.innerHTML = pnNw(pnTerm(m, true)); b.dataset.k = pnKey(m); left--; sfx.pop(prods.length + 1);
      out.innerHTML = `${pnNw(pnTerm(p, true))} × ${pnNw(pnTerm(q, true))} = ${pnNw(pnTerm(m, true))}`;
      if (!left) { const keys = [...new Set(prods.map(pnKey))]; tbl.querySelectorAll('.pnd-cell').forEach(c => { c.style.background = PND_COL[keys.indexOf(c.dataset.k) % PND_COL.length]; });
        fin.innerHTML = `รวมช่องสีเดียวกัน: <b>${pnNw(pnStr(pnMul(P, Q)))}</b>`; out.innerHTML = `คูณครบ ${P.length * Q.length} ช่อง ✓ ช่องสีเดียวกันคือพจน์ที่คล้ายกัน`; sfx.ok(); if (++r < rounds.length) setTimeout(play, 2000); else teachDone(wrap); } } }, '?'))))));
    area.replaceChildren(h('div', { class: 'cap', html: `${pnNw(pnB(P) + pnB(Q))} — แตะทุกช่องเพื่อคูณพจน์แถวกับพจน์หลัก (ข้อ ${r + 1}/${rounds.length})` }), tbl, fin); out.innerHTML = `ต้องคูณทั้งหมด ${P.length} × ${Q.length} = ${P.length * Q.length} คู่`; };
  wrap.append(area, out); play(); return wrap; }

/* ---------- ⑤ แตะหารทีละพจน์ ---------- */
const pndDivStep = (m, d) => { const q = pnDivM(m, d);
  return `${pnNw(pnTerm(m, true))} ÷ ${pnNw(pnTerm(d, true))} = (${pnNum(m.c)} ÷ ${pnNum(d.c)}) ${Object.keys({ ...m.v, ...d.v }).sort().map(k => `${k}<sup>${m.v[k] || 0} − ${d.v[k] || 0}</sup>`).join(' ')} = <b>${pnNw(pnTerm(q, true))}</b>`; };
function pndDiv(rounds) {
  const wrap = pgdWrap(), out = fNote2(), area = h('div', { class: 'pnd-minus' }); let r = 0;
  const play = () => { const [P, d] = rounds[r]; let left = P.length; const got = [], steps = h('div', { class: 'pnd-steps' }), fin = h('div', { class: 'pnd-line pnd-fin' });
    const top = h('div', { class: 'pnd-line ia' }, h('span', null, '('));
    P.forEach((t, i) => top.append(h('button', { class: 'btn pnd-tile', html: pnNw(pnTerm(t, !i).trim()), onclick: e => { e.stopPropagation(); const b = e.currentTarget; if (b.disabled) return; b.disabled = true; b.classList.add('ok'); got[i] = pnDivM(t, d); left--; sfx.pop(P.length - left + 2);
      steps.append(h('div', { class: 'pnd-step', html: pndDivStep(t, d) }));
      if (!left) { const Qt = pnSimp(got); fin.innerHTML = `ผลหาร = <b>${pnNw(pnStr(Qt))}</b>&emsp;ตรวจ: ${pnNw(pnTerm(d, true))} × (${pnNw(pnStr(Qt))}) = ${pnNw(pnStr(pnMul(d, Qt)))} ✓`; out.innerHTML = 'หารครบทุกพจน์ และคูณกลับได้ตัวตั้งพอดี ✓'; sfx.ok(); if (++r < rounds.length) setTimeout(play, 2200); else teachDone(wrap); } } })));
    top.append(h('span', { html: ') ÷ ' + pnNw(pnStr(d)) }));
    area.replaceChildren(h('div', { class: 'cap', html: `แตะทีละพจน์เพื่อหารด้วย ${pnNw(pnStr(d))} (ข้อ ${r + 1}/${rounds.length})` }), top, steps, fin); out.innerHTML = 'หารสัมประสิทธิ์ และลบเลขชี้กำลังของตัวแปรเดียวกัน'; };
  wrap.append(area, out); play(); return wrap; }

/* =========================================================
   หน้าสอนของแต่ละด่าน
   ========================================================= */
const PND_TEACH = {
  8601: L => [
    h6dB('ส่วนประกอบของนิพจน์', [[pndT(210, 60, '5x − 3', H6C.ink, 'r4d-big'), 'นิพจน์ 5x − 3'], [pndT(150, 110, '5 = สัมประสิทธิ์', H6C.b) + `<path d="M193 70 L170 92" stroke="${H6C.b}" stroke-width="2"/>`, '<b>สัมประสิทธิ์</b> คือจำนวนที่คูณอยู่กับตัวแปร'],
      [pndT(220, 150, 'x = ตัวแปร', H6C.p) + `<path d="M213 70 L220 132" stroke="${H6C.p}" stroke-width="2"/>`, '<b>ตัวแปร</b> คือตัวอักษรที่แทนจำนวนที่เปลี่ยนค่าได้'], [pndT(300, 110, '−3 = ค่าคงตัว', H6C.g) + `<path d="M250 70 L285 92" stroke="${H6C.g}" stroke-width="2"/>`, '<b>ค่าคงตัว</b> คือจำนวนที่ไม่มีตัวแปร (รวมเครื่องหมายหน้ามัน)'],
      [pndT(210, 200, 'ถ้า x = 2: 5(2) − 3 = 7', H6C.o), 'แทนค่าตัวแปรแล้วคำนวณ']], 'สัมประสิทธิ์ × ตัวแปร + ค่าคงตัว', { W: 420, H: 220 }),
    q5dChip('แทนค่าในนิพจน์', 'แตะเลือกค่า x ดูค่าของ 3x − 4 (ลองให้ครบ 3 ค่า)', [-2, 0, 1, 3, 5], v => `x = ${pnNum(v)}`, v => v == null ? { s: pndT(200, 100, 'แตะค่า x ด้านล่าง', '#8E86B0'), H: 200 } : { s: pndT(200, 70, `3(${pnNum(v)}) − 4`, H6C.ink, 'r4d-big') + pndT(200, 130, `= ${pnNum(3 * v)} − 4 = ${pnNum(3 * v - 4)}`, H6C.b, 'r4d-big'), H: 200, note: `x = ${pnNum(v)} → 3x − 4 = <b>${pnNum(3 * v - 4)}</b>${v < 0 ? ' (ใส่วงเล็บเมื่อแทนจำนวนลบ)' : ''}` }),
    f6dEq('แทนค่าจำนวนลบ', [{ e: 'x² − 3x เมื่อ x = −2' }, { e: '(−2)² − 3(−2)', w: 'ใส่วงเล็บทุกครั้งที่แทนจำนวนลบ', n: '' }, { e: '4 + 6', w: '(−2)² = 4 และ −3(−2) = 6', n: '' }, { e: '= *10', w: '', n: '', ans: 1 }], { q: 'หาค่าของ x² − 3x เมื่อ x = −2', fin: 'แทนค่าโดยใส่วงเล็บ', say: 'ได้สิบ' }),
    pgdTry(L, 'พื้นฐานพีชคณิต', 4)],

  8602: L => [
    h6dB('x² ไม่ใช่ 2x', [[pndT(110, 50, 'x × x = x²', H6C.b, 'r4d-big') + pndT(110, 90, 'คูณกัน 2 ตัว', H6C.b, 'r4d-sm'), '<b>เลขยกกำลัง</b>: x คูณกันสองตัวเขียนเป็น x²'], [pndT(310, 50, 'x + x = 2x', H6C.g, 'r4d-big') + pndT(310, 90, 'บวกกัน 2 ตัว', H6C.g, 'r4d-sm'), 'บวกกันสองตัวเป็น 2x'],
      [pndT(210, 140, 'x = 5: x² = 25 แต่ 2x = 10', H6C.p), 'ค่าไม่เท่ากัน จึงเป็นคนละอย่าง'], [pndT(210, 190, 'xᵐ × xⁿ = xᵐ⁺ⁿ    xᵐ ÷ xⁿ = xᵐ⁻ⁿ', H6C.o), 'ฐานเดียวกัน คูณ = บวกเลขชี้กำลัง หาร = ลบเลขชี้กำลัง']], 'คูณ → เลขชี้กำลัง บวก → สัมประสิทธิ์', { W: 420, H: 210 }),
    q5dChip('คูณเลขยกกำลังฐานเดียวกัน', 'แตะเลือกคู่ ดูว่าเขียน x ออกมาได้กี่ตัว (ลองให้ครบ 3 คู่)', [[2, 3], [1, 4], [3, 3], [4, 2]], v => `x${pnSup(v[0])} × x${pnSup(v[1])}`.replace(/x¹/g, 'x'), v => v == null ? { s: pndT(200, 100, 'แตะคู่ด้านล่าง', '#8E86B0'), H: 200 } : { s: pndT(200, 70, `(${Array(v[0]).fill('x').join('·')}) × (${Array(v[1]).fill('x').join('·')})`, H6C.ink) + pndT(200, 130, `= x${pnSup(v[0] + v[1])}`, H6C.b, 'r4d-big'), H: 200, note: `x คูณกัน ${v[0]} + ${v[1]} = ${v[0] + v[1]} ตัว → <b>x${pnSup(v[0] + v[1])}</b>` }),
    f6dEq('หารเลขยกกำลังฐานเดียวกัน', [{ e: 'x⁷ ÷ x³' }, { e: '= x⁷⁻³', w: 'ลบเลขชี้กำลัง', n: '' }, { e: '= *x⁴', w: '', n: '', ans: 1 }], { q: 'หา x⁷ ÷ x³', fin: 'ฐานเดียวกันหารกัน ลบเลขชี้กำลัง', say: 'เอ็กซ์กำลังสี่' }),
    pgdTry(L, 'เลขชี้กำลัง', 4)],

  8603: L => [
    h6dB('ส่วนประกอบของเอกนาม', [[pndT(210, 60, '−4x²y³', H6C.ink, 'r4d-big'), 'เอกนาม −4x²y³'], [pndT(110, 120, 'สัมประสิทธิ์ −4', H6C.b), 'ส่วนที่เป็นจำนวน (รวมเครื่องหมาย)'], [pndT(310, 120, 'ตัวแปร x²y³', H6C.p), 'ส่วนที่เป็นตัวแปร'],
      [pndT(210, 175, 'ดีกรี = 2 + 3 = 5', H6C.g, 'r4d-big'), '<b>ดีกรี</b> = ผลบวกเลขชี้กำลังของตัวแปรทุกตัว'], [pndT(210, 215, 'ค่าคงตัว 7 = 7x⁰ → ดีกรี 0', H6C.o, 'r4d-sm'), 'จำนวนเฉย ๆ ก็เป็นเอกนาม']], 'สัมประสิทธิ์ × ตัวแปร (เลขชี้กำลังเป็นจำนวนเต็มบวกหรือศูนย์)', { W: 420, H: 230 }),
    h6dOld('แตะเลือก เป็นเอกนาม หรือ ไม่เป็น', el => el.append(rjdPick('นิพจน์ใดเป็นเอกนาม', [['−3x²y', 0], ['x + 2', 1], ['5', 0], ['4/x', 1], ['½ab²', 0], ['x⁻²', 1]], ['เป็นเอกนาม', 'ไม่เป็น'],
      i => ['จำนวนคูณตัวแปร เลขชี้กำลังบวก', 'มีการบวก จึงมีสองพจน์', '5 = 5x⁰', 'ตัวแปรเป็นตัวหาร (x⁻¹)', 'สัมประสิทธิ์เป็นเศษส่วนได้', 'เลขชี้กำลังติดลบ'][i]))),
    pgdShow('สัมประสิทธิ์และดีกรี', { W: 300, H: 110, fig: pndT(150, 60, '−x³y²z', H6C.ink, 'r4d-big'), q: 'บอกสัมประสิทธิ์และดีกรีของ −x³y²z',
      steps: [{ w: '−x³y²z = (−1)x³y²z', n: 'ไม่มีตัวเลข = 1' }, { w: 'สัมประสิทธิ์ = −1', n: '', ans: 1 }, { w: 'ดีกรี = 3 + 2 + 1 = 6', n: 'z = z¹', ans: 1 }], fin: 'ตัวแปรที่ไม่เขียนเลขชี้กำลังคือกำลังหนึ่ง', say: 'สัมประสิทธิ์ลบหนึ่ง ดีกรีหก' }),
    pgdTry(L, 'เอกนาม', 4)],

  8604: L => [
    h6dB('เอกนามที่คล้ายกัน', [[pndT(210, 50, '3x²y  กับ  −5x²y', H6C.g, 'r4d-big') + pndT(210, 82, 'คล้ายกัน ✓', H6C.g), 'ตัวแปรชุดเดียวกัน เลขชี้กำลังเท่ากัน (สัมประสิทธิ์ต่างได้)'], [pndT(210, 130, '3x²y  กับ  3xy²', H6C.p, 'r4d-big') + pndT(210, 162, 'ไม่คล้าย ✗', H6C.p), 'เลขชี้กำลังของ x และ y ไม่ตรงกัน'],
      [pndT(210, 210, 'abc กับ cba คล้ายกัน (สลับลำดับได้)', H6C.b, 'r4d-sm'), 'ลำดับตัวแปรไม่สำคัญ']], 'ตัวแปรเหมือนกัน + เลขชี้กำลังเหมือนกัน', { W: 420, H: 225 }),
    h6dOld('ลากพจน์ใส่กล่องที่คล้ายกัน', el => el.append(pndSort([{ terms: [pnX(3), pnM(2, { y: 1 }), pnX(-1, 2), pnX(5), pnM(-4, { y: 1 }), pnX(2, 2)] }, { terms: [pnM(4, { x: 1, y: 1 }), pnM(-2, { x: 2, y: 1 }), pnM(1, { x: 1, y: 1 }), pnM(3, { x: 1, y: 2 }), pnM(5, { x: 2, y: 1 }), pnM(-6, { x: 1, y: 2 })] }]))),
    pgdTry(L, 'เอกนามที่คล้ายกัน', 4)],

  8605: L => [
    h6dB('บวกเอกนามที่คล้ายกัน', [[[0, 1, 2].map(i => `<rect x="${30 + i * 34}" y="30" width="26" height="80" rx="4" fill="#9EDDBB" stroke="#2B2550"/>`).join('') + pndT(80, 136, '3x', H6C.g), '3x = แท่ง x สามแท่ง'], [[0, 1].map(i => `<rect x="${170 + i * 34}" y="30" width="26" height="80" rx="4" fill="#9EDDBB" stroke="#2B2550"/>`).join('') + pndT(204, 136, '2x', H6C.g), '2x = แท่ง x สองแท่ง'],
      [pndT(340, 80, '= 5x', H6C.p, 'r4d-big'), 'รวมได้ 5 แท่ง: 3x + 2x = 5x (บวกเฉพาะสัมประสิทธิ์)'], [pndT(210, 185, 'x กับ y เป็นคนละชนิด: 3x + 2y รวมกันไม่ได้', H6C.o), 'พจน์ที่ไม่คล้ายกันตอบในรูปเดิม']], 'บวกสัมประสิทธิ์ ตัวแปรเหมือนเดิม', { W: 420, H: 200 }),
    h6dOld('รวมพจน์ที่คล้ายกัน', el => el.append(pndSort([{ terms: [pnX(5), pnM(3, { y: 1 }), pnX(-2), pnM(-7, { y: 1 }), pnM(4), pnX(1)] }, { terms: [pnM(6, { a: 2 }), pnM(-2, { a: 1 }), pnM(-4, { a: 2 }), pnM(5, { a: 1 }), pnM(-3), pnM(1, { a: 2 })] }]))),
    f6dEq('ลบเอกนามที่ติดลบ', [{ e: '(−7st²) − (−2st²)' }, { e: '= (−7 − (−2))st²', w: 'ลบสัมประสิทธิ์', n: '' }, { e: '= (−7 + 2)st²', w: 'ลบด้วยจำนวนลบ = บวก', n: '' }, { e: '= *−5st²', w: '', n: '', ans: 1 }], { q: 'หา (−7st²) − (−2st²)', fin: 'ลบด้วยจำนวนลบ เปลี่ยนเป็นบวก', say: 'ได้ ลบห้า เอสทีกำลังสอง' }),
    pgdTry(L, 'บวกลบเอกนาม', 5)],

  8606: L => [
    h6dB('พหุนาม', [[pndT(210, 50, '4x² − 7x + 9', H6C.ink, 'r4d-big'), 'พหุนาม = เอกนามหรือผลบวกของเอกนาม'], [pndT(110, 100, '4x²', H6C.b) + pndT(210, 100, '−7x', H6C.p) + pndT(310, 100, '9', H6C.g), 'แต่ละเอกนามเรียกว่า <b>พจน์</b> (−7x เป็นพจน์พร้อมเครื่องหมาย)'],
      [pndT(210, 150, 'เอกนาม 1 พจน์ · ทวินาม 2 พจน์ · ตรีนาม 3 พจน์', H6C.o, 'r4d-sm'), 'เรียกชื่อตามจำนวนพจน์'], [pndT(210, 195, '2/x + 1 และ √x ไม่ใช่พหุนาม', H6C.v, 'r4d-sm'), 'ตัวแปรเป็นตัวหาร หรืออยู่ในราก ไม่ใช่เอกนาม']], 'พหุนาม = ผลบวกของเอกนาม', { W: 420, H: 210 }),
    h6dOld('แตะเลือก เป็นพหุนาม หรือ ไม่เป็น', el => el.append(rjdPick('นิพจน์ใดเป็นพหุนาม', [['3x² − 5x + 1', 0], ['4/x + 2', 1], ['7xy', 0], ['√x − 3', 1], ['x³ + 8', 0], ['x⁻¹ + x', 1]], ['เป็นพหุนาม', 'ไม่เป็น'],
      i => ['ผลบวกของเอกนามสามพจน์', 'ตัวแปรเป็นตัวหาร', 'เอกนามก็เป็นพหุนาม', 'ตัวแปรอยู่ในเครื่องหมายราก', 'ทวินาม', 'x⁻¹ เลขชี้กำลังติดลบ'][i]))),
    pgdTry(L, 'พหุนาม', 4)],

  8607: L => [
    h6dB('ดีกรีและรูปมาตรฐาน', [[pndT(210, 50, '−4 + 3x + 6x³ + 3x²', H6C.ink, 'r4d-big'), 'พหุนามที่ยังไม่เรียง'], [pndT(210, 100, 'ดีกรีของพจน์: 0, 1, 3, 2', H6C.b), 'ดีกรีของแต่ละพจน์'],
      [pndT(210, 145, 'ดีกรีของพหุนาม = 3', H6C.p, 'r4d-big'), '<b>ดีกรีของพหุนาม</b> = ดีกรีสูงสุดของพจน์ (ไม่ใช่ผลบวก)'], [pndT(210, 195, 'รูปมาตรฐาน: 6x³ + 3x² + 3x − 4', H6C.g, 'r4d-big'), 'เรียงดีกรีจากมากไปน้อย พาเครื่องหมายไปด้วย']], 'ดีกรีพหุนาม = ดีกรีสูงสุด', { W: 420, H: 215 }),
    q5dChip('ดีกรีของพหุนาม', 'แตะเลือกพหุนาม ดูดีกรีของแต่ละพจน์ (ลองให้ครบ 3 ข้อ)', [0, 1, 2, 3], i => ['5x² − x + 7', '3x²y² − 5xy', '2x³ + 5x − 2x³', 'x⁴ − 3x⁵ + 1'][i], i => { if (i == null) return { s: pndT(200, 100, 'แตะพหุนามด้านล่าง', '#8E86B0'), H: 200 };
      const D = [['5x²(2), −x(1), 7(0)', 2], ['3x²y²(4), −5xy(2)', 4], ['จัดรูปก่อน: เหลือ 5x (1)', 1], ['x⁴(4), −3x⁵(5), 1(0)', 5]][i]; return { s: pndT(200, 70, D[0], H6C.b) + pndT(200, 130, `ดีกรีของพหุนาม = ${D[1]}`, H6C.p, 'r4d-big'), H: 200, note: `ดีกรี = ดีกรีสูงสุด = <b>${D[1]}</b>${i === 2 ? ' (จัดรูปก่อนเสมอ)' : ''}` }; }),
    pgdTry(L, 'ดีกรีของพหุนาม', 5)],

  8608: L => [
    h6dB('บวกพหุนามแบบตั้งตรง', [[pndT(230, 40, '2x² − 3x + 1', H6C.ink, 'r4d-big', 'end') + pndT(230, 80, '+   x² + 5x − 4', H6C.ink, 'r4d-big', 'end') + `<path d="M60 92 H240" stroke="${H6C.ink}" stroke-width="2"/>`, 'วางพจน์ที่คล้ายกันให้ตรงกันในหลักเดียวกัน'], [pndT(230, 130, '3x² + 2x − 3', H6C.p, 'r4d-big', 'end'), 'บวกทีละหลัก: x² + x², x + x, ค่าคงตัว'],
      [pndT(340, 60, 'x²: 2 + 1 = 3', H6C.b, 'r4d-sm') + pndT(340, 90, 'x: −3 + 5 = 2', H6C.g, 'r4d-sm') + pndT(340, 120, 'คงตัว: 1 − 4 = −3', H6C.o, 'r4d-sm'), 'บวกสัมประสิทธิ์ของแต่ละชนิด']], 'จับคู่พจน์ที่คล้ายกันแล้วบวก', { W: 440, H: 150 }),
    h6dOld('รวมพจน์จากสองพหุนาม', el => el.append(pndSort([{ terms: [pnX(2, 2), pnX(-3), pnM(1), pnX(1, 2), pnX(5), pnM(-4)], cap: 'ลากพจน์ของ (2x² − 3x + 1) + (x² + 5x − 4) ใส่กล่องที่คล้ายกัน' }, { terms: [pnM(3, { x: 1, y: 1 }), pnM(2, { y: 1 }), pnM(-1, { x: 1, y: 1 }), pnM(4, { x: 1 }), pnM(-5, { y: 1 })], cap: 'ลากพจน์ของ (3xy + 2y) + (−xy + 4x − 5y) ใส่กล่องที่คล้ายกัน' }]))),
    f6dEq('บวกพหุนามสามพหุนาม', [{ e: '(x + 2) + (3x − 5) + (x² − x)' }, { e: '= x² + (x + 3x − x) + (2 − 5)', w: 'จัดกลุ่มพจน์ที่คล้ายกัน', n: '' }, { e: '= *x² + 3x − 3', w: 'เรียงในรูปมาตรฐาน', n: '', ans: 1 }], { q: 'หา (x + 2) + (3x − 5) + (x² − x)', fin: 'จัดกลุ่มพจน์ที่คล้ายกันก่อนบวก', say: 'ได้ เอ็กซ์กำลังสอง บวกสามเอ็กซ์ ลบสาม' }),
    pgdTry(L, 'บวกพหุนาม', 5)],

  8609: L => [
    h6dB('ลบพหุนาม = บวกด้วยจำนวนตรงข้าม', [[pndT(210, 50, '(5x + 3) − (2x − 4)', H6C.ink, 'r4d-big'), 'ลบพหุนามทั้งวงเล็บ'], [pndT(210, 100, '= 5x + 3 − 2x + 4', H6C.p, 'r4d-big'), 'เปิดวงเล็บหลังเครื่องหมายลบ: เปลี่ยนเครื่องหมาย<b>ทุกพจน์</b>'],
      [pndT(210, 150, '= 3x + 7', H6C.g, 'r4d-big'), 'แล้วรวมพจน์ที่คล้ายกัน'], [pndT(210, 195, 'ผิดบ่อย: 5x + 3 − 2x − 4 (เปลี่ยนแค่พจน์แรก)', H6C.o, 'r4d-sm'), '−(−4) = +4 อย่าลืม']], 'ลบหน้าวงเล็บ เปลี่ยนเครื่องหมายทุกพจน์', { W: 420, H: 210 }),
    h6dOld('เปิดวงเล็บทีละพจน์', el => el.append(pndMinus([[pnLin(5, 3), pnLin(2, -4)], [pnQuad(3, -1, 6), pnQuad(1, -4, -2)], [pnSimp([pnM(4, { x: 1, y: 1 }), pnM(-6, { y: 2 })]), pnSimp([pnM(5, { x: 1, y: 1 }), pnM(-8, { y: 2 }), pnM(3)])]]))),
    f6dEq('นำไปลบออกจาก', [{ e: 'นำ 2x² − x ไปลบออกจาก 5x² + 3x' }, { e: '(5x² + 3x) − (2x² − x)', w: 'ตัวตั้งคือตัวที่ถูกลบออก', n: '' }, { e: '= 5x² + 3x − 2x² + x', w: 'เปลี่ยนเครื่องหมายทุกพจน์', n: '' }, { e: '= *3x² + 4x', w: '', n: '', ans: 1 }], { q: 'นำ 2x² − x ไปลบออกจาก 5x² + 3x', fin: 'นำ A ไปลบออกจาก B = B − A', say: 'ได้ สามเอ็กซ์กำลังสอง บวกสี่เอ็กซ์' }),
    pgdTry(L, 'ลบพหุนาม', 5)],

  8610: L => [
    h6dB('แบบรูปไม้ขีด', [[txdIn(pnSticks(3)), 'สี่เหลี่ยมไม้ขีด รูปที่ 1, 2, 3'], [pndT(210, 175, '4, 7, 10, … เพิ่มทีละ 3', H6C.b), 'นับไม้ขีด: เพิ่มขึ้นรูปละ 3 ก้าน'], [pndT(210, 215, 'รูปที่ n: 3n + 1 ก้าน', H6C.p, 'r4d-big'), 'เพิ่มทีละ 3 → 3n แล้วบวก 1 ให้รูปแรกได้ 4']], 'เพิ่มเท่ากันทุกครั้ง → (ค่าที่เพิ่ม)n + ค่าคงตัว', { W: 420, H: 230 }),
    q5dChip('รูปที่ n ใช้ไม้ขีดกี่ก้าน', 'แตะเลือกรูปที่ n ดูจำนวนไม้ขีดจาก 3n + 1 (ลองให้ครบ 3 รูป)', [1, 2, 3, 4], n => `รูปที่ ${n}`, n => n == null ? { s: pndT(200, 100, 'แตะรูปด้านล่าง', '#8E86B0'), H: 200 } : (() => { const U = 30; let s = ''; for (let i = 0; i < n; i++) s += `<path d="M${40 + i * U} 40 h${U} M${40 + i * U} ${40 + U} h${U} M${40 + i * U} 40 v${U}${i === n - 1 ? ` M${40 + (i + 1) * U} 40 v${U}` : ''}" stroke="#C27A1A" stroke-width="5" stroke-linecap="round"/>`;
      return { s: s + pndT(200, 140, `3(${n}) + 1 = ${3 * n + 1} ก้าน`, H6C.p, 'r4d-big'), H: 200, note: `รูปที่ ${n}: <b>${3 * n + 1}</b> ก้าน — ลองนับในรูปดูได้` }; })()),
    pgdShow('หาพจน์ที่ n', { W: 300, H: 110, fig: pndT(150, 60, '5, 8, 11, 14, …', H6C.ink, 'r4d-big'), q: 'เขียนพจน์ที่ n ของแบบรูป 5, 8, 11, 14, …',
      steps: [{ w: 'เพิ่มขึ้นทีละ 3 → 3n', n: '' }, { w: 'n = 1: 3(1) = 3 ต้องบวก 2 จึงได้ 5', n: '' }, { w: 'พจน์ที่ n = 3n + 2', n: '', ans: 1 }], fin: 'ตรวจด้วยพจน์ที่ 2: 3(2) + 2 = 8 ✓', say: 'สามเอ็น บวกสอง' }),
    pgdTry(L, 'แบบรูป', 5)],

  8611: L => [
    h6dB('ความยาวรอบรูปเป็นพหุนาม', [[txdIn(pnRect('2x + 3', 'x + 1', { W: 420, H: 180, w: 220, h: 100 })), 'สี่เหลี่ยมผืนผ้ากว้าง x + 1 ยาว 2x + 3'], [pndT(210, 205, '2[(x + 1) + (2x + 3)] = 6x + 8', H6C.p, 'r4d-big'), 'ยาวรอบรูป = 2 × (กว้าง + ยาว)']], 'เขียนเป็นพหุนามแล้วรวมพจน์', { W: 420, H: 225 }),
    pgdShow('หาค่า x จากความยาวรอบรูป', { W: 300, H: 120, fig: pndT(150, 45, 'รอบรูป 6x + 8 = 38', H6C.ink, 'r4d-big') + pndT(150, 95, '6x = 30', H6C.b), q: 'สี่เหลี่ยมผืนผ้ายาวรอบรูป 6x + 8 ซม. ถ้ายาวรอบรูปเป็น 38 ซม. หาค่า x',
      steps: [{ w: '6x + 8 = 38', n: 'ตั้งสมการ' }, { w: '6x = 30', n: 'ลบ 8 ทั้งสองข้าง' }, { w: 'x = 5', n: '', ans: 1 }], fin: 'ใช้พหุนามตั้งสมการ', say: 'เอ็กซ์เท่ากับห้า' }),
    f6dEq('อายุรวมและอายุต่าง', [{ e: 'พี่ x + 5 ปี น้อง x − 2 ปี' }, { e: 'รวม = (x + 5) + (x − 2) = 2x + 3', w: 'บวกพหุนาม', n: '' }, { e: 'ต่าง = (x + 5) − (x − 2) = *7', w: 'ลบพหุนาม: x หักล้างกัน', n: '', ans: 1 }], { q: 'พี่อายุ x + 5 ปี น้องอายุ x − 2 ปี อายุรวมและอายุต่างกันเท่าใด', fin: 'อายุต่างกันคงที่เสมอ', say: 'อายุรวม สองเอ็กซ์บวกสาม อายุต่างกันเจ็ดปี' }),
    pgdTry(L, 'โจทย์บวกลบ', 6)],

  8612: L => [
    h6dB('สมบัติการแจกแจงด้วยพื้นที่', [[`<rect x="40" y="40" width="150" height="80" fill="#CFE3F7" stroke="#2B2550" stroke-width="2"/><rect x="190" y="40" width="90" height="80" fill="#FFE3B8" stroke="#2B2550" stroke-width="2"/>` + pndT(115, 30, 'x', H6C.ink) + pndT(235, 30, '4', H6C.ink) + pndT(28, 86, '3', H6C.ink, 'r4d-tx', 'end'), 'สี่เหลี่ยมกว้าง 3 ยาว x + 4'],
      [pndT(115, 86, '3x', H6C.b, 'r4d-big') + pndT(235, 86, '12', H6C.o, 'r4d-big'), 'แบ่งเป็นสองส่วน: 3 × x และ 3 × 4'], [pndT(360, 80, '3(x + 4)', H6C.ink) + pndT(360, 115, '= 3x + 12', H6C.p, 'r4d-big'), '<b>สมบัติการแจกแจง</b>: คูณเข้าทุกพจน์ในวงเล็บ'],
      [pndT(210, 170, '(3x)(4x) = (3 × 4)(x × x) = 12x²', H6C.g), 'คูณเอกนาม: สลับที่และจัดกลุ่มใหม่ได้ (สมบัติการสลับที่ การเปลี่ยนหมู่)']], 'a(b + c) = ab + ac', { W: 440, H: 190 }),
    q5dChip('คิดเลขเร็วด้วยการแจกแจง', 'แตะเลือกโจทย์ ดูการแจกแจง (ลองให้ครบ 3 ข้อ)', [[7, 98], [6, 102], [9, 99], [4, 205]], v => `${v[0]} × ${v[1]}`, v => { if (v == null) return { s: pndT(200, 100, 'แตะโจทย์ด้านล่าง', '#8E86B0'), H: 200 }; const b = Math.round(v[1] / 100) * 100, d = v[1] - b;
      return { s: pndT(200, 60, `${v[0]} × (${b} ${d < 0 ? '−' : '+'} ${Math.abs(d)})`, H6C.ink, 'r4d-big') + pndT(200, 115, `= ${v[0] * b} ${d < 0 ? '−' : '+'} ${v[0] * Math.abs(d)}`, H6C.b, 'r4d-big') + pndT(200, 165, `= ${v[0] * v[1]}`, H6C.p, 'r4d-big'), H: 200, note: `${v[0]} × ${v[1]} = <b>${v[0] * v[1]}</b>` }; }),
    pgdShow('คูณเอกนามกับเอกนาม', { W: 300, H: 110, fig: pndT(150, 60, '(−2a²b)(5ab³)', H6C.ink, 'r4d-big'), q: 'หา (−2a²b)(5ab³)',
      steps: [{ w: 'สัมประสิทธิ์: (−2)(5) = −10', n: '' }, { w: 'a: a² × a = a³ และ b: b × b³ = b⁴', n: 'บวกเลขชี้กำลัง' }, { w: '= −10a³b⁴', n: '', ans: 1 }], fin: 'คูณสัมประสิทธิ์ บวกเลขชี้กำลังของตัวแปรเดียวกัน', say: 'ลบสิบ เอกำลังสาม บีกำลังสี่' }),
    pgdTry(L, 'สมบัติการคูณ', 5)],

  8613: L => [
    h6dB('เอกนาม × พหุนาม ด้วยพื้นที่', [[`<rect x="40" y="40" width="150" height="90" fill="#CFE3F7" stroke="#2B2550" stroke-width="2"/><rect x="190" y="40" width="80" height="90" fill="#CDEEDD" stroke="#2B2550" stroke-width="2"/>` + pndT(115, 30, 'x', H6C.ink) + pndT(230, 30, '3', H6C.ink) + pndT(28, 91, '2x', H6C.ink, 'r4d-tx', 'end'), 'สี่เหลี่ยมกว้าง 2x ยาว x + 3'],
      [pndT(115, 92, '2x²', H6C.b, 'r4d-big') + pndT(230, 92, '6x', H6C.g, 'r4d-big'), '2x × x = 2x² และ 2x × 3 = 6x'], [pndT(360, 80, '2x(x + 3)', H6C.ink) + pndT(360, 118, '= 2x² + 6x', H6C.p, 'r4d-big'), 'คูณเอกนามเข้ากับ<b>ทุกพจน์</b>'],
      [pndT(210, 180, 'ผิดบ่อย: 2x(x + 3) = 2x² + 3 (ลืมคูณพจน์ที่สอง)', H6C.o, 'r4d-sm'), 'คูณให้ครบทุกพจน์ในวงเล็บ']], 'คูณเอกนามเข้าทุกพจน์', { W: 440, H: 195 }),
    q5dChip('คูณกระจายทีละพจน์', 'แตะเลือกโจทย์ ดูการคูณทีละพจน์ (ลองให้ครบ 3 ข้อ)', [[pnX(3), pnLin(2, -5)], [pnX(-2), pnQuad(1, -3, 4)], [pnM(1, { x: 1, y: 1 }), pnSimp([pnM(3, { x: 1 }), pnM(-2, { y: 1 })])], [pnX(4, 2), pnLin(1, 2)]], v => `${pnStr(v[0])}${pnB(v[1])}`, v => v == null ? { s: pndT(200, 100, 'แตะโจทย์ด้านล่าง', '#8E86B0'), H: 200 } : { s: v[1].map((t, i) => pndT(200, 36 + i * 36, `${pnTerm(v[0], true)} × ${pnB(t)} = ${pnTerm(pnMulM(v[0], t), true)}`, H6C.b)).join('') + pndT(200, 36 + v[1].length * 36 + 14, `= ${pnStr(pnMul(v[0], v[1]))}`, H6C.p, 'r4d-big'), H: 200, note: `คูณ ${v[1].length} ครั้ง ได้ <b>${pnNw(pnStr(pnMul(v[0], v[1])))}</b>` }),
    f6dEq('คูณแล้วลบ', [{ e: '3x(x + 2) − x(x − 1)' }, { e: '= 3x² + 6x − (x² − x)', w: 'คูณกระจายทั้งสองส่วน', n: '' }, { e: '= 3x² + 6x − x² + x', w: 'เปลี่ยนเครื่องหมายทั้งวงเล็บ', n: '' }, { e: '= *2x² + 7x', w: '', n: '', ans: 1 }], { q: 'หา 3x(x + 2) − x(x − 1)', fin: 'คูณก่อน แล้วระวังเครื่องหมายลบหน้าวงเล็บ', say: 'สองเอ็กซ์กำลังสอง บวกเจ็ดเอ็กซ์' }),
    pgdTry(L, 'เอกนาม × พหุนาม', 5)],

  8614: L => [
    h6dB('พหุนาม × พหุนาม ต้องคูณครบทุกคู่', [[pndT(210, 50, '(x + 2)(x + 3)', H6C.ink, 'r4d-big'), 'ทวินาม × ทวินาม'], [pndT(210, 95, 'x·x + x·3 + 2·x + 2·3', H6C.b), 'แต่ละพจน์ของวงเล็บแรก คูณกับ<b>ทุกพจน์</b>ของวงเล็บหลัง (2 × 2 = 4 คู่)'],
      [pndT(210, 140, '= x² + 3x + 2x + 6 = x² + 5x + 6', H6C.p, 'r4d-big'), 'แล้วรวมพจน์ที่คล้ายกัน'], [pndT(210, 190, 'ผิดบ่อย: x² + 6 (ลืมพจน์กลาง)', H6C.o, 'r4d-sm'), 'โมเดลพื้นที่ช่วยให้เห็นครบทั้ง 4 ส่วน']], 'คูณครบทุกคู่ แล้วรวมพจน์', { W: 420, H: 205 }),
    h6dOld('โมเดลพื้นที่ (x + a)(x + b)', el => el.append(pndArea([['ทำ (x + 2)(x + 3)', st => (st.a === 2 && st.b === 3) || (st.a === 3 && st.b === 2)], ['ทำให้ค่าคงตัวเป็น 8', st => st.a * st.b === 8], ['สัมประสิทธิ์ของ x เป็น 7 และค่าคงตัวเป็น 12', st => st.a + st.b === 7 && st.a * st.b === 12]]))),
    h6dOld('ตารางช่องคูณพหุนาม', el => el.append(pndBox([[pnLin(2, -1), pnLin(1, 5)], [pnLin(1, 2), pnQuad(1, -1, 3)]]))),
    pgdTry(L, 'พหุนาม × พหุนาม', 5)],

  8615: L => [
    h6dOld('ตารางช่องหลายพจน์', el => el.append(pndBox([[pnQuad(1, 2, -1), pnLin(1, -3)], [pnSimp([pnM(1, { x: 1, y: 1 }), pnM(2)]), pnSimp([pnM(1, { x: 1, y: 1 }), pnM(-3)])]]))),
    f6dEq('คูณสามวงเล็บ', [{ e: '(x + 1)(x + 2)(x + 3)' }, { e: '= (x² + 3x + 2)(x + 3)', w: 'คูณสองวงเล็บแรกก่อน', n: '' }, { e: '= x³ + 3x² + 3x² + 9x + 2x + 6', w: 'คูณครบ 6 คู่', n: '' }, { e: '= *x³ + 6x² + 11x + 6', w: 'รวมพจน์', n: '', ans: 1 }], { q: 'หา (x + 1)(x + 2)(x + 3)', fin: 'คูณทีละคู่ของวงเล็บ', say: 'เอ็กซ์กำลังสาม บวกหกเอ็กซ์กำลังสอง บวกสิบเอ็ดเอ็กซ์ บวกหก' }),
    pgdShow('ตรวจผลคูณด้วยการแทนค่า', { W: 300, H: 120, fig: pndT(150, 45, '(x + 2)(x + 3) = x² + 5x + 6 ?', H6C.ink) + pndT(150, 95, 'แทน x = 1', H6C.b), q: 'ตรวจว่า (x + 2)(x + 3) = x² + 5x + 6 ถูกต้องหรือไม่ โดยแทน x = 1',
      steps: [{ w: 'ซ้าย: (1 + 2)(1 + 3) = 3 × 4 = 12', n: '' }, { w: 'ขวา: 1 + 5 + 6 = 12', n: '' }, { w: 'ได้เท่ากัน ✓', n: 'ถ้าไม่เท่า แสดงว่าคูณผิด', ans: 1 }], fin: 'แทนค่าตัวเลขเล็ก ๆ ตรวจผลคูณได้เร็ว', say: 'ได้สิบสองเท่ากัน ถูกต้อง' }),
    pgdShow('พื้นที่กรอบรูป', { W: 300, H: 220, fig: `<rect x="60" y="20" width="180" height="180" fill="#FFE3B8" stroke="#2B2550" stroke-width="2.4"/><rect x="100" y="60" width="100" height="100" fill="#fff" stroke="#2B2550" stroke-width="2"/>` + pndT(150, 116, 'x × x', H6C.ink) + pndT(150, 14, 'x + 4', H6C.ink), q: 'กรอบรูปขนาด (x + 4) × (x + 4) มีช่องกลางขนาด x × x พื้นที่ของกรอบเท่าใด',
      steps: [{ w: 'รูปใหญ่: (x + 4)(x + 4) = x² + 8x + 16', n: 'คูณครบ 4 คู่' }, { w: 'ลบช่องกลาง x²', n: '' }, { w: 'กรอบ = 8x + 16', n: '', ans: 1 }], fin: 'พื้นที่กรอบ = รูปใหญ่ − ช่องกลาง', say: 'แปดเอ็กซ์ บวกสิบหก' }),
    pgdTry(L, 'คูณขั้นสูง', 6)],

  8616: L => [
    h6dB('หารเอกนามด้วยเอกนาม', [[pndT(210, 50, '12x⁵ ÷ 3x²', H6C.ink, 'r4d-big'), 'หารเอกนาม'], [pndT(210, 95, '= (12 ÷ 3) × (x⁵ ÷ x²)', H6C.b), 'แยกหารสัมประสิทธิ์ กับหารตัวแปร'],
      [pndT(210, 140, '= 4x⁵⁻² = 4x³', H6C.p, 'r4d-big'), 'ฐานเดียวกัน ลบเลขชี้กำลัง'], [pndT(210, 190, 'ผิดบ่อย: x⁵ ÷ x² = x²·⁵ (หารเลขชี้กำลัง)', H6C.o, 'r4d-sm'), 'เลขชี้กำลังต้อง <b>ลบ</b> ไม่ใช่หาร']], 'หารสัมประสิทธิ์ ลบเลขชี้กำลัง', { W: 420, H: 205 }),
    q5dChip('ตัด x ที่หารกันได้', 'แตะเลือกโจทย์ เขียน x ออกมาแล้วตัดกัน (ลองให้ครบ 3 ข้อ)', [[5, 2], [4, 1], [6, 3], [3, 3]], v => `x${pnSup(v[0])} ÷ x${pnSup(v[1])}`.replace(/x¹(?!\d)/g, 'x'), v => { if (v == null) return { s: pndT(200, 100, 'แตะโจทย์ด้านล่าง', '#8E86B0'), H: 200 }; let s = ''; for (let i = 0; i < v[0]; i++) s += pndT(80 + i * 48, 60, 'x', i < v[1] ? '#B7AED3' : H6C.b, 'r4d-big') + (i < v[1] ? `<path d="M${68 + i * 48} 66 l24 -28" stroke="${H6C.p}" stroke-width="3"/>` : '');
      for (let i = 0; i < v[1]; i++) s += pndT(80 + i * 48, 110, 'x', '#B7AED3', 'r4d-big') + `<path d="M${68 + i * 48} 116 l24 -28" stroke="${H6C.p}" stroke-width="3"/>`; s += `<path d="M60 76 H${70 + Math.max(v[0], 1) * 48}" stroke="${H6C.ink}" stroke-width="2"/>`;
      const r = v[0] - v[1]; return { s: s + pndT(200, 170, `= ${r ? 'x' + (r > 1 ? pnSup(r) : '') : '1'}`, H6C.p, 'r4d-big'), H: 200, note: `ตัดกันได้ ${v[1]} คู่ เหลือ x ${r} ตัว → <b>${r ? 'x' + (r > 1 ? pnSup(r) : '') : '1'}</b> (= x${pnSup(v[0])}⁻${pnSup(v[1])})` }; }),
    f6dEq('หารเอกนามสองตัวแปร', [{ e: '18x⁴y³ ÷ (−6x⁴y)' }, { e: '= (18 ÷ (−6)) × x⁴⁻⁴ × y³⁻¹', w: 'แยกหารทีละส่วน', n: '' }, { e: '= −3 × x⁰ × y²', w: 'x⁰ = 1', n: '' }, { e: '= *−3y²', w: '', n: '', ans: 1 }], { q: 'หา 18x⁴y³ ÷ (−6x⁴y)', fin: 'x⁴ ÷ x⁴ = 1 ตัวแปรหายไป', say: 'ลบสาม วายกำลังสอง' }),
    pgdTry(L, 'เอกนาม ÷ เอกนาม', 5)],

  8617: L => [
    h6dB('หารพหุนามด้วยเอกนาม', [[pndT(210, 50, '(8x³ − 4x² + 12x) ÷ 4x', H6C.ink, 'r4d-big'), 'พหุนาม ÷ เอกนาม'], [pndT(210, 100, '= 8x³÷4x − 4x²÷4x + 12x÷4x', H6C.b), 'หาร<b>ทุกพจน์</b>ด้วยตัวหารเดียวกัน'],
      [pndT(210, 150, '= 2x² − x + 3', H6C.p, 'r4d-big'), 'ได้พจน์เท่าเดิม'], [pndT(210, 195, 'ตรวจ: 4x(2x² − x + 3) = 8x³ − 4x² + 12x ✓', H6C.g, 'r4d-sm'), 'คูณกลับต้องได้ตัวตั้ง']], 'หารทีละพจน์ แล้วตรวจด้วยการคูณ', { W: 420, H: 210 }),
    h6dOld('หารทีละพจน์', el => el.append(pndDiv([[pnSimp([pnX(6, 2), pnX(9)]), pnX(3)], [pnSimp([pnX(8, 3), pnX(-4, 2), pnX(12)]), pnX(4)], [pnSimp([pnM(10, { a: 2, b: 1 }), pnM(-15, { a: 1, b: 2 })]), pnM(-5, { a: 1, b: 1 })]]))),
    pgdShow('หาความยาวจากพื้นที่', { W: 300, H: 200, fig: txdIn(pnRect('?', '3x', { W: 300, H: 200, w: 180, h: 100, inner: '6x² + 9x' })), q: 'สี่เหลี่ยมผืนผ้ามีพื้นที่ 6x² + 9x ตร.หน่วย กว้าง 3x หน่วย ยาวเท่าใด',
      steps: [{ w: 'ยาว = พื้นที่ ÷ กว้าง', n: '' }, { w: '= 6x² ÷ 3x + 9x ÷ 3x', n: 'หารทีละพจน์' }, { w: '= 2x + 3', n: '', ans: 1 }], fin: 'ตรวจ: 3x(2x + 3) = 6x² + 9x ✓', say: 'ยาว สองเอ็กซ์บวกสาม' }),
    pgdTry(L, 'พหุนาม ÷ เอกนาม', 5)],

  8618: L => [
    h6dB('สรุปพหุนาม', [[pndT(210, 40, 'บวก/ลบ: รวมพจน์ที่คล้ายกัน', H6C.b), 'บวกลบได้เฉพาะพจน์ที่คล้ายกัน'], [pndT(210, 80, 'ลบวงเล็บ: เปลี่ยนเครื่องหมายทุกพจน์', H6C.p), 'จุดที่ผิดบ่อยที่สุด'],
      [pndT(210, 120, 'คูณ: คูณครบทุกคู่ บวกเลขชี้กำลัง', H6C.g), 'เอกนาม × พหุนาม: ทุกพจน์ · พหุนาม × พหุนาม: ทุกคู่'], [pndT(210, 160, 'หาร: หารทีละพจน์ ลบเลขชี้กำลัง', H6C.o), 'ตรวจด้วยการคูณกลับ']], 'บวก ลบ คูณ หาร พหุนาม', { W: 420, H: 180 }),
    h6dOld('แตะเลือกผลที่ถูกต้อง', el => el.append(rjdPick('ผลลัพธ์แต่ละข้อถูกหรือผิด', [['3x + 2x = 5x', 0], ['3x + 2y = 5xy', 1], ['x³ × x² = x⁵', 0], ['(x + 2)(x + 3) = x² + 6', 1], ['−(2x − 3) = −2x + 3', 0], ['x⁶ ÷ x² = x³', 1]], ['ถูก', 'ผิด'],
      i => ['บวกสัมประสิทธิ์', 'x กับ y ไม่คล้ายกัน รวมไม่ได้', 'บวกเลขชี้กำลัง 3 + 2', 'ลืมพจน์กลาง 5x', 'เปลี่ยนเครื่องหมายทุกพจน์', 'ต้องลบเลขชี้กำลัง ได้ x⁴'][i]))),
    pgdShow('โจทย์หลายขั้นตอน', { W: 300, H: 120, fig: pndT(150, 60, '(x + 3)(x − 2) − x(x + 1)', H6C.ink, 'r4d-big'), q: 'หา (x + 3)(x − 2) − x(x + 1)',
      steps: [{ w: '(x + 3)(x − 2) = x² + x − 6', n: 'คูณครบ 4 คู่' }, { w: 'x(x + 1) = x² + x', n: '' }, { w: 'x² + x − 6 − x² − x', n: 'เปลี่ยนเครื่องหมายทั้งวงเล็บ' }, { w: '= −6', n: '', ans: 1 }], fin: 'ทำทีละส่วน แล้วรวม', say: 'ได้ลบหก' }),
    pgdTry(L, 'พิชิตพหุนาม', 6)]
};
LESSONS_M2C6.forEach(L => { const f = PND_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
