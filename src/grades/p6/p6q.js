/* =========================================================
   ป.6 บทที่ 10 การนำเสนอข้อมูล (แผนภูมิรูปวงกลม) — pie engine, drag-to-build pie, parts, reading %,
   counts ↔ percent, amounts from percent, word problems.   Levels 871–876 + boss 879   (prefix pz)
   ========================================================= */
const PZCOL = ['#6FB2F5', '#FF8A80', '#FFD166', '#7EDDB8', '#C4B5FD', '#FFB38A', '#9BE3E0', '#F9A8D4'];
const pzXY = (c, r, deg) => [c[0] + r * Math.cos((deg - 90) * Math.PI / 180), c[1] + r * Math.sin((deg - 90) * Math.PI / 180)];
const pzFmt = v => fmtDec(String(Math.round(v * 100) / 100));
/* d = { title, count?, unit, items: [[name, value, hide?]] } · o: W H r hl[] show ('pct'|'count'|'amt'|'none') total legend hits handles */
function pieSVG(d, o = {}) {
  const W = o.W || 560, H = o.H || 320, items = d.items, tot = items.reduce((s, it) => s + it[1], 0), r = o.r || 112, cx = o.cx || W / 2, cy = o.cy || (o.legend ? 30 + r : H / 2 + (d.title && o.title !== false ? 12 : 0)), C = [cx, cy]; /* v328 o.legend: ร้อยละบนชิ้น ชื่อรายการเป็นคำอธิบายสีใต้วงกลม (วงกลมใหญ่ ไม่มีป้ายยื่นออกนอกกรอบ) */
  let s = `<svg viewBox="0 0 ${W} ${H}" class="t6-svg pz-svg" aria-hidden="true">`, lab = '', a = 0;
  if (d.title && o.title !== false) s += `<text x="${W / 2}" y="18" text-anchor="middle" class="pz-t">${d.title}</text>`;
  items.forEach((it, i) => { const sw = it[1] / tot * 360, a0 = a, a1 = a + sw, mid = (a0 + a1) / 2, ex = (o.hl || []).includes(i) ? 9 : 0, c = pzXY(C, ex, mid), p0 = pzXY(c, r, a0), p1 = pzXY(c, r, a1);
    s += `<path class="pz-sec${o.hits ? ' ia' : ''}" data-i="${i}" d="${sw >= 359.9 ? `M${c[0]} ${c[1] - r} A${r} ${r} 0 1 1 ${c[0] - .01} ${c[1] - r} Z` : `M${c} L${p0} A${r} ${r} 0 ${sw > 180 ? 1 : 0} 1 ${p1} Z`}" fill="${PZCOL[i % PZCOL.length]}" stroke="${ex ? '#2B2550' : '#fff'}" stroke-width="${ex ? 3 : 2}"/>`;
    const show = o.show || (d.count ? 'count' : 'pct'), val = o.vals && o.vals[i] != null ? o.vals[i] : it[2] ? '?' : show === 'pct' ? `${pzFmt(it[1] / tot * 100)}%` : show === 'count' ? `${fmt(it[1])} ${d.unit || ''}` : show === 'amt' ? `${pzFmt(it[1] / tot * (o.total || 0))}` : '';
    const frac = it[1] / tot, tw = t => String(t).replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g, '').length * 8.6, chord = 2 * r * .6 * Math.sin(Math.min(Math.PI, sw * Math.PI / 180) / 2),
      inside = o.legend ? frac >= .08 : frac >= .12 && it[0].length <= 14 && !o.outside && chord >= Math.max(tw(it[0]), tw(val));
    if (o.legend) { const q = pzXY(c, inside ? r * .62 : r + 18, mid); lab += `<text x="${q[0]}" y="${q[1] + 6}" text-anchor="middle" class="pz-v">${val}</text>`; a = a1; return; } // a label that does not fit its slice goes outside with a leader line
    if (inside) { const q = pzXY(c, r * .6, mid); lab += `<text x="${q[0]}" y="${q[1] - 3}" text-anchor="middle" class="pz-n">${it[0]}</text>${val ? `<text x="${q[0]}" y="${q[1] + 16}" text-anchor="middle" class="pz-v">${val}</text>` : ''}`; }
    else { const q1 = pzXY(c, r * .92, mid), q2 = pzXY(c, r + 16, mid), right = q2[0] >= cx, q3 = [q2[0] + (right ? 10 : -10), q2[1]];
      lab += `<path d="M${q1} L${q2} L${q3}" fill="none" stroke="#6B6489" stroke-width="1.3"/><text x="${q3[0] + (right ? 4 : -4)}" y="${q3[1] + 5}" text-anchor="${right ? 'start' : 'end'}" class="pz-o">${it[0]}${val ? ' ' + val : ''}</text>`; }
    a = a1; });
  s += lab;
  if (o.legend) { const cw = W / 2, y0 = cy + r + 28; items.forEach((it, i) => { const x = 14 + (i % 2) * cw, y = y0 + Math.floor(i / 2) * 26; s += `<rect x="${x}" y="${y - 13}" width="16" height="16" rx="4" fill="${PZCOL[i % PZCOL.length]}"/><text x="${x + 22}" y="${y}" class="pz-o">${it[0]}</text>`; }); }
  if (o.handles) { let acc = 0; items.slice(0, -1).forEach((it, i) => { acc += it[1] / tot * 360; const p = pzXY(C, r, acc); s += `<circle class="pz-h drag" data-k="${i}" cx="${p[0]}" cy="${p[1]}" r="11" fill="#7E6ED6" stroke="#fff" stroke-width="2.4"/>`; }); }
  return s + (o.extra || '') + '</svg>';
}
const pzTot = d => d.items.reduce((s, it) => s + it[1], 0);

/* ---------- build a pie by dragging the boundaries (always 100%) ---------- */
function simPieBuild() {
  const D = { title: 'กิจกรรมยามว่างที่นักเรียนชอบ', items: [['อ่านหนังสือ', 30], ['เล่นกีฬา', 35], ['ดูโทรทัศน์', 20], ['เล่นดนตรี', 15]] }; let drag = null;
  const fig = h('div', { class: 't6-board ia s9-view' }), out = fNote(), W = 420, H = 300, C = [280, 172];
  const draw = () => { fig.innerHTML = pieSVG(D, { W, H, handles: true });
    const it = D.items, big = it.reduce((b, x, i) => x[1] > it[b][1] ? i : b, 0);
    /* v457 (ผู้ใช้ขอ): เขียนเรียงแถวแบบตั้งบวก วง 100% ไว้ แล้วสรุปแยกบรรทัดด้านล่าง */
    out.innerHTML = `<div class="sumx"><table class="sumx-t">${it.map((x, i) => `<tr><td class="op">${i ? '+' : ''}</td><td>${x[0]}</td><td class="v">${x[1]}%</td></tr>`).join('')}<tr class="tot"><td class="op"></td><td>รวม</td><td class="v"><b>100%</b></td></tr></table><div class="sumx-f">วงกลมทั้งวงแทนข้อมูลทั้งหมด</div><div class="sumx-s">ส่วนที่ใหญ่ที่สุด: ${it[big][0]} ${it[big][1]}%</div></div>`; };
  fig.addEventListener('pointerdown', e => { const hd = e.target.closest('.pz-h'); if (!hd) return; e.preventDefault(); drag = +hd.dataset.k; try { fig.setPointerCapture(e.pointerId); } catch (_) { } });
  fig.addEventListener('pointermove', e => { if (drag == null) return; const p = c8pt(e); let ang = Math.atan2(p[1] - C[1], p[0] - C[0]) * 180 / Math.PI + 90; if (ang < 0) ang += 360;
    const it = D.items, before = it.slice(0, drag).reduce((s, x) => s + x[1], 0), pair = it[drag][1] + it[drag + 1][1]; let v = Math.round(ang / 3.6) - before; v = Math.max(1, Math.min(pair - 1, v)); it[drag][1] = v; it[drag + 1][1] = pair - v; draw(); });
  fig.addEventListener('pointerup', () => { if (drag != null) sfx.tap(); drag = null; });
  draw(); return h('div', { class: 'colstack' }, fig, h('div', { class: 'cap' }, 'ลากจุดสีม่วงบนขอบวงกลม — ส่วนหนึ่งใหญ่ขึ้น อีกส่วนเล็กลง รวมกันยังเป็น 100%'), out);
}
/* chart LEFT · everything else RIGHT, top to bottom (ผู้ใช้ขอ: ทุกหน้าในบทนี้) */
const pzSide = (L, R) => h('div', { class: 'pzs' }, h('div', { class: 'pzs-l' }, L), h('div', { class: 'pzs-r' }, R));
const pzBoard = (D, o = {}) => h('div', { class: 't6-board pz-b', html: pieSVG(D, { W: 560, H: 320, ...o }) });
/* ---------- the parts of a pie chart: blinking circles on the chart; tap one → its label appears right there ---------- */
function simPieParts() {
  const D = { title: 'ผลไม้ที่นักเรียนชอบ', items: [['มะม่วง', 40], ['กล้วย', 25], ['ส้ม', 20], ['แตงโม', 15]] }, W = 560, H = 320, C = [280, 172], r = 112, seen = new Set();
  const wrap = h('div', { class: 'pzp-wrap' }), fig = h('div', { class: 't6-board ia pz-b pzp' }, wrap), note = h('div', { class: 'pzp-note' });
  /* hot spot [x, y] · callout box [x, y, w] (svg units) · text */
  const SP = { title: { at: null, box: null, t: '<b>ชื่อแผนภูมิ</b> บอกว่าแผนภูมินี้แสดงข้อมูลเรื่องอะไร' },
    sec: { at: pzXY(C, r * .28, 189), box: [8, 232, 170], t: '<b>ส่วนของวงกลม</b> 1 ส่วนแทนข้อมูล 1 รายการ ส่วนใหญ่ = มาก' },
    val: { at: null, box: [404, 112, 150], t: '<b>ร้อยละ</b> มะม่วง 40 ส่วน จาก 100 ส่วน' },
    all: { at: pzXY(C, r, 285), box: [6, 92, 150], t: '<b>วงกลมทั้งวง</b> แทนข้อมูลทั้งหมด = 100%' } };
  const pct = (v, m) => `${(v / m * 100).toFixed(2)}%`;
  wrap.innerHTML = pieSVG(D, { W, H });
  const svg = wrap.querySelector('svg'), NS = 'http://www.w3.org/2000/svg', mk = (tag, a) => { const e = document.createElementNS(NS, tag); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const place = () => { // spots that depend on where the text really is
    const tt = svg.querySelector('.pz-t'), vv = svg.querySelector('.pz-v'); let tb = { x: 210, y: 4, width: 140, height: 18 }, vb = { x: 328, y: 154, width: 34, height: 18 };
    try { const b = tt.getBBox(); if (b.width) tb = b; const c = vv.getBBox(); if (c.width) vb = c; } catch (_) { }
    SP.title.at = [tb.x + tb.width + 16, tb.y + tb.height / 2]; SP.title.box = [Math.min(W - 186, tb.x + tb.width + 34), 2, 184];
    SP.val.at = [vb.x + vb.width + 14, vb.y + vb.height / 2]; };
  const spots = () => { svg.querySelectorAll('.pzhs').forEach(n => n.remove()); Object.entries(SP).forEach(([k, p]) => { if (seen.has(k)) return;
    const g = mk('g', { class: 'pzhs ia', 'data-k': k }); g.append(mk('circle', { cx: p.at[0], cy: p.at[1], r: 24, fill: 'transparent' }), mk('circle', { class: 'pzhs-ring', cx: p.at[0], cy: p.at[1], r: 13 }), mk('circle', { class: 'pzhs-dot', cx: p.at[0], cy: p.at[1], r: 6 })); svg.append(g); }); };
  const callout = k => { const p = SP[k], [bx, by, bw] = p.box, near = [Math.max(bx, Math.min(bx + bw, p.at[0])), by + 18];
    svg.insertBefore(mk('path', { class: 'pzc-line', d: `M${p.at[0]} ${p.at[1]} L${near[0]} ${near[1]}` }), svg.querySelector('.pzhs'));
    svg.append(mk('circle', { class: 'pzc-pin', cx: p.at[0], cy: p.at[1], r: 5 }));
    wrap.append(h('div', { class: 'pzc', html: p.t, style: { left: pct(bx, W), top: pct(by, H), width: pct(bw, W) } })); };
  const tell = () => { note.innerHTML = seen.size < 4 ? `แตะ<b>วงกลมที่กะพริบ</b>บนแผนภูมิ · พบแล้ว ${seen.size}/4` : '✓ ครบแล้ว — <b>ร้อยละทุกส่วนรวมกัน = 100%</b> เท่ากับวงกลมทั้งวง'; note.classList.toggle('ok', seen.size >= 4); };
  fig.addEventListener('click', e => { const g = e.target.closest('.pzhs'); if (!g) return; e.stopPropagation(); const k = g.dataset.k; if (seen.has(k)) return; seen.add(k); sfx.pop(seen.size); callout(k); spots(); tell();
    if (seen.size === 4) { sfx.ok(); teachDone(fig); } });
  requestAnimationFrame(() => { place(); spots(); }); place(); spots(); tell();
  return h('div', { class: 'colstack pzp-col' }, h6wait(), fig, note);
}
/* ---------- read: tap 1 part → its data · tap a 2nd → both · tap once more → the comparison · tap a chosen part again → cancel it ---------- */
function simPieRead(D, total) {
  let sel = [], cmp = false, T = total || 0, shown = false; const fig = h('div', { class: 't6-board ia pz-b' }), tip = h('div', { class: 'pzr-tip' }), cards = h('div', { class: 'pzr-cards' }), tot = pzTot(D), it = D.items, P = i => it[i][1] / tot * 100;
  const cmpBtn = h('button', { class: 'btn ia pzr-go', onclick: e => { e.stopPropagation(); go(); } }, icon('right'), h('span', null, 'เปรียบเทียบ'));
  const amt = p => T ? ` = ${pzFmt(p)}/100 × ${fmt(T)} = <b>${fmt(Math.round(p / 100 * T * 100) / 100)}</b> ${D.unit || 'บาท'}` : '';
  const draw = () => { fig.innerHTML = pieSVG(D, { W: 560, H: 320, hl: sel, hits: true }); cards.innerHTML = '';
    sel.forEach((i, n) => cards.append(h('div', { class: 'pzr-card' }, h('span', { class: 'pzr-dot', style: { background: PZCOL[i % PZCOL.length] } }), h('span', { html: `<b>${it[i][0]}</b> ${pzFmt(P(i))}%${amt(P(i))}` }))));
    if (cmp && sel.length === 2) { const [i, j] = sel, df = Math.abs(P(i) - P(j)), rt = P(i) / P(j), big = P(i) >= P(j) ? i : j, sm = big === i ? j : i, k = P(big) / P(sm);
      const lines = [`ต่างกัน ${pzFmt(Math.max(P(i), P(j)))} − ${pzFmt(Math.min(P(i), P(j)))} = <b>${pzFmt(df)}%</b>${T ? ` = <b>${fmt(Math.round(df / 100 * T * 100) / 100)}</b> ${D.unit || 'บาท'}` : ''}`, `รวมกัน ${pzFmt(P(i))} + ${pzFmt(P(j))} = <b>${pzFmt(P(i) + P(j))}%</b>`];
      if (Number.isInteger(Math.round(k * 1e6) / 1e6) && k > 1) lines.push(`${it[big][0]} ${pzFmt(P(big))}% เป็น ${pzFmt(P(big))} ÷ ${pzFmt(P(sm))} = <b>${pzFmt(k)} เท่า</b>ของ${it[sm][0]}`); else if (k === 1) lines.push('เท่ากัน');
      cards.append(h('div', { class: 'pzr-cmp' }, h('div', { class: 'pzr-cmph' }, 'เปรียบเทียบ'), ...lines.map((l, n) => h('div', { class: 'pzr-l', style: { animationDelay: n * .12 + 's' }, html: l })))); }
    tip.innerHTML = !sel.length ? 'แตะส่วนของวงกลม <b>1 ส่วน</b> เพื่ออ่านข้อมูล' : sel.length === 1 ? 'แตะอีก <b>1 ส่วน</b> · แตะส่วนเดิมอีกครั้ง = ยกเลิก' : !cmp ? 'แตะ<b>อีกครั้ง</b> (หรือปุ่มเปรียบเทียบ) เพื่อเปรียบเทียบ · แตะส่วนที่เลือกไว้ = ยกเลิก' : 'แตะส่วนที่เลือกไว้เพื่อยกเลิก แล้วลองคู่อื่น';
    cmpBtn.style.display = sel.length === 2 && !cmp ? '' : 'none'; };
  const go = () => { if (sel.length !== 2 || cmp) return; cmp = true; sfx.pop(5); draw(); if (!shown) { shown = true; teachDone(fig); } };
  fig.addEventListener('click', e => { const t = e.target.closest('.pz-sec'); if (!t) { if (sel.length === 2 && !cmp && e.target.closest('svg')) go(); return; } e.stopPropagation(); const i = +t.dataset.i;
    if (sel.includes(i)) { sel = sel.filter(x => x !== i); cmp = false; sfx.tap(); draw(); return; }
    if (sel.length < 2) { sel.push(i); cmp = false; sfx.pop(sel.length + 1); draw(); return; }
    go(); });
  const right = [tip, cards, cmpBtn];
  if (total) right.unshift(h('div', { class: 'pzr-totv', html: `${D.totLab || 'ทั้งหมด'} <b>${fmt(T)}</b> ${D.unit || 'บาท'} = 100%` })); // no stepper (ผู้ใช้ขอ) — other totals are their own pages
  draw(); return pzSide(fig, h('div', { class: 'colstack pzr-r' }, h6wait(), ...right));
}
/* ---------- counts → percent: tap the parts one by one, the key facts appear step by step ---------- */
function simPieCount() {
  const D = { title: 'วิธีมาโรงเรียนของนักเรียน', count: true, unit: 'คน', items: [['เดิน', 30], ['จักรยาน', 45], ['รถโรงเรียน', 60], ['รถผู้ปกครอง', 15]] }, tot = pzTot(D), done = [], it = D.items;
  const fig = h('div', { class: 't6-board ia pz-b' }), tip = h('div', { class: 'pzr-tip' }), rows = h('div', { class: 'colstack fstory pzr-rows' });
  const pc = i => pzFmt(it[i][1] / tot * 100), row = (a, b) => rows.append(h('div', { class: 'fst-row' }, h('b', null, a), h('span', { html: b })));
  const draw = () => { fig.innerHTML = pieSVG(D, { W: 560, H: 320, hits: true, hl: done.slice(-1), vals: it.map((x, i) => done.includes(i) ? `${pc(i)}%` : `${x[1]} คน`) });
    tip.innerHTML = !done.length ? 'แตะส่วนของวงกลม<b>ทีละส่วน</b> — ข้อมูลสำคัญจะค่อย ๆ ขึ้นมา' : done.length < it.length ? `แตะส่วนต่อไป (${done.length}/${it.length})` : '✓ ร้อยละ = จำนวน ÷ ทั้งหมด × 100'; };
  fig.addEventListener('click', e => { const t = e.target.closest('.pz-sec'); if (!t) return; e.stopPropagation(); const i = +t.dataset.i; if (done.includes(i)) { sfx.tap(); return; }
    if (!done.length) row('ทั้งหมด', `${it.map(x => x[1]).join(' + ')} = <b>${tot}</b> คน = 100%`);
    done.push(i); sfx.pop(done.length + 1); row(it[i][0], `${it[i][1]} ÷ ${tot} × 100 = <b>${pc(i)}%</b>`);
    if (done.length === it.length) { row('ตรวจ', `${it.map((_, k) => pc(k)).join(' + ')} = <b>100%</b> ✓`); sfx.ok(); teachDone(fig); } draw(); });
  draw(); return pzSide(fig, h('div', { class: 'colstack pzr-r' }, h6wait(), tip, rows));
}
const pzWithFig = (D, el, o = {}) => pzSide(pzBoard(D, o), el);

/* =========================================================
   ========================================================= */
const PZ = {
  ws1: { title: 'นักเรียน ป.6 ที่เข้าร่วมชมรมกีฬา', count: true, unit: 'คน', items: [['ฟุตบอล', 20], ['แบดมินตัน', 36], ['เทนนิส', 50], ['เทควันโด', 54], ['บาสเกตบอล', 40]] },
  ws2: { title: 'ค่าใช้จ่ายของไพรลิน 20,000 บาท ใน 1 เดือน', items: [['ค่าอาหาร', 30], ['ค่าเดินทาง', 15], ['ค่าเช่าบ้าน', 25], ['ค่าใช้จ่ายอื่น ๆ', 20], ['ค่ากองทุน', 10]] },
  ws3: { title: 'ปริมาณขยะของชุมชน 2,000 กก. ใน 2 สัปดาห์', items: [['ขยะอินทรีย์', 38], ['ขยะรีไซเคิล', 32], ['ขยะอันตราย', 10], ['ขยะทั่วไป', 20]] },
  ws4: { title: 'หนังสือที่นักเรียนอ่าน 350 เล่ม ใน 1 สัปดาห์', items: [['หนังสือการ์ตูน', 25], ['หนังสือเรียน', 40], ['สารคดี', 15], ['นิตยสาร', 12], ['อื่น ๆ', 8]] },
  ws5: { title: 'โซเชียลมีเดียที่วัยรุ่น 500 คนใช้', count: true, unit: 'คน', items: [['Facebook', 140], ['Instagram', 110, 1], ['TikTok', 125], ['YouTube', 75], ['อื่น ๆ', 50]] },
  ws6a: { title: 'สินค้าที่ขายได้ พ.ศ. 2563 (120,000 ชิ้น)', items: [['ภาคเหนือ', 30], ['ภาคกลาง', 40], ['ภาคอีสาน', 20], ['ภาคใต้', 10]] },
  ws6b: { title: 'สินค้าที่ขายได้ พ.ศ. 2564 (256,000 ชิ้น)', items: [['ภาคเหนือ', 39], ['ภาคกลาง', 41], ['ภาคอีสาน', 8], ['ภาคใต้', 12]] },
  ws7: { title: 'การใช้น้ำของโรงแรม 15,650 ลบ.ม. ใน 1 เดือน', items: [['อาบน้ำแขก', 40], ['ซักผ้าปูที่นอน', 20], ['ล้างจาน', 15], ['รดน้ำต้นไม้', 10], ['สระว่ายน้ำ', 15]] },
  ws8: { title: 'วิชาที่นักเรียน 2,000 คนชอบ', items: [['คณิตศาสตร์', 32], ['วิทยาศาสตร์', 14], ['ภาษาไทย', 22], ['ภาษาอังกฤษ', 17], ['สังคมศึกษา', 5], ['ภาษาจีน', 10]] },
  ws9: { title: 'พื้นที่ทำการเกษตรในจังหวัด A 2,400 ไร่', items: [['ปลูกข้าว', 32], ['ปลูกผัก', 18], ['ปลูกผลไม้', 22], ['เลี้ยงสัตว์', 21], ['ที่อยู่อาศัย', 7]] },
  ws10: { title: 'รถบนถนนสายหลัก 260,000 คันใน 1 วัน', items: [['รถยนต์ส่วนตัว', 32], ['รถบรรทุก', 23], ['รถจักรยานยนต์', 26], ['รถโดยสาร', 19]] },
  b1: { title: 'หนังสือที่ร้านขายได้ 2,500 เล่ม', items: [['นิตยสาร', 38], ['นิยาย', 20], ['การ์ตูน', 35], ['สารคดี', 7]] },
  b2: { title: 'รายได้จากการขายผลไม้ 9,500 บาท', items: [['ส้ม', 20], ['ทุเรียน', 10, 1], ['องุ่น', 15], ['เงาะ', 30], ['ลองกอง', 25]] },
  b3: { title: 'หนังสือในห้องสมุดของโรงเรียน', items: [['ภาษาไทย', 30], ['อื่น ๆ', 12, 1], ['วิทยาศาสตร์', 20], ['คณิตศาสตร์', 26], ['อ้างอิง', 12, 1]] },
  b4: { title: 'ช่องทางการชำระเงินสินค้าออนไลน์', items: [['เว็บธนาคาร', 12], ['แอปธนาคาร', 22], ['บัตรเครดิต', 27], ['เก็บปลายทาง', 10], ['เคาน์เตอร์', 9], ['ตู้ ATM', 14], ['บัตรเดบิต', 6]] },
  b5: { title: 'ขยะในทะเลของไทย พ.ศ. 2563', items: [['โฟม', 22], ['หลอดดูด', 6], ['ถุงพลาสติก', 41], ['ก้นบุหรี่', 5], ['ขวดเครื่องดื่ม', 18], ['อื่น ๆ', 8]] }
};
const pzF = (k, o) => pieSVG(PZ[k], { W: 560, H: 320, ...o });
const pzPick = (k, q, opts, right, hint) => Q.c8Pick({ fig: pzF(k), q, opts, right, hint });
const pzNum = (k, q, a, unit, hint, o) => Q.t6Num({ fig: pzF(k, o), q, a: String(a), unit, hint });
/* teaching data (different from the game) */
const PZ_T = {
  sport: { title: 'นักเรียน 400 คนเลือกกีฬาที่ชอบ', items: [['ฟุตบอล', 35], ['ว่ายน้ำ', 25], ['วอลเลย์บอล', 15], ['ปิงปอง', 10], ['วิ่ง', 15]] },
  shop: { title: 'รายได้ร้านขนม 12,000 บาท', items: [['ขนมปัง', 40], ['เค้ก', 25], ['คุกกี้', 20], ['เครื่องดื่ม', 15]] },
  farm: { title: 'พื้นที่ฟาร์ม 800 ไร่', items: [['ปลูกข้าวโพด', 45], ['ปลูกอ้อย', 30], ['บ่อปลา', 15], ['ที่อยู่อาศัย', 10]] }
};

/* =========================================================
   LEVELS 871–876
   ========================================================= */
const L6Q = (no, place, title, short, goal, teach, game) => ({ id: 870 + no, place, title, short, tone: TONES5[(no + 3) % 6], goal, teach, game });

/* เปรียบเทียบ 2 แผนภูมิ: two pie charts with different totals — the bigger percent is not always the bigger number */
const PQ2_CTX = [['ผู้เข้าชมงานหนังสือ', 'คน', ['นักเรียน', 'ผู้ปกครอง', 'ครู', 'อื่น ๆ'], [['ปี 2567', 'ปี 2568'], ['วันเสาร์', 'วันอาทิตย์']]], ['เครื่องดื่มที่ร้านขายได้', 'แก้ว', ['ชาเย็น', 'กาแฟ', 'น้ำผลไม้', 'นม'], [['เดือนมกราคม', 'เดือนกุมภาพันธ์'], ['สาขา ก', 'สาขา ข']]], ['สมาชิกชมรมกีฬา', 'คน', ['ฟุตบอล', 'ว่ายน้ำ', 'แบดมินตัน', 'วิ่ง'], [['โรงเรียน ก', 'โรงเรียน ข'], ['ปี 2567', 'ปี 2568']]], ['ค่าใช้จ่าย', 'บาท', ['อาหาร', 'เดินทาง', 'ค่าเรียน', 'เก็บออม'], [['เดือนมกราคม', 'เดือนกุมภาพันธ์'], ['ครอบครัว ก', 'ครอบครัว ข']]]];
const pq2Pct = () => { for (;;) { const a = [rnd(2, 9), rnd(2, 9), rnd(2, 9)], s = a.reduce((x, y) => x + y, 0); if (s <= 18) return [...a, 20 - s].map(x => x * 5); } };
function pq2Data(ci) { const [nm, u, cats, labs] = ci != null ? PQ2_CTX[ci % PQ2_CTX.length] : pick(PQ2_CTX), lab = pick(labs);
  const T = shuffle([2000, 4000, 5000, 8000, 10000]).slice(0, 2), P = [pq2Pct(), pq2Pct()];
  const fig = `<div class="rowstack">${lab.map((l, k) => `<div class="t6-board sm">${pieSVG({ title: `${l} (ทั้งหมด ${fmt(T[k])} ${u})`, items: cats.map((c, i) => [c, P[k][i]]) }, { W: 340, H: 240, r: 75 })}</div>`).join('')}</div>`;
  const figs = lab.map((l, k) => pieSVG({ title: `${l} (ทั้งหมด ${fmt(T[k])} ${u})`, items: cats.map((c, i) => [c, P[k][i]]) }, { W: 300, H: 290, r: 96, legend: 1 }));
  return { nm, u, cats, lab, T, P, fig, figs, n: (k, i) => P[k][i] * T[k] / 100 }; }
/* v328 (ผู้ใช้ขอ) 2 แผนภูมิ: วางคู่กันทางซ้าย ใหญ่ชัด · ช่องตอบ/ตัวเลือกทางขวา · จบในหน้าเดียวไม่ต้องเลื่อน */
const pq2Q = (q, figs, ans) => { q.mount = (bd, ctx) => { bd.append(ppSide(h('div', { class: 'pz2 pq2' }, ...figs.map(f => h('div', { class: 't6-board pz-b', html: f }))), ans(ctx))); bd.classList.add('p2wsd', 'pq2d'); }; return q; };
const pq2N = (figs, o) => pq2Q(Q.t6Num(o), figs, ctx => decAnswer(ctx, DQ(o.a), { hint: o.hint, unit: o.unit }));
const pq2P = (figs, o) => pq2Q(Q.p4Pick(o), figs, ctx => { const c = choices(ctx, (o.keep ? o.opts : shuffle(o.opts)).map(v => ({ value: v, label: v })), o.right, { hint: o.hint }); c.querySelectorAll('.opt').forEach(b => b.classList.add('fopt', 'txt')); return c; });
function pq2Set() { const out = [];
  { const D = pq2Data(), i = rnd(0, 3), a = D.n(0, i), b = D.n(1, i); if (a !== b) { const more = b > a; out.push(pq2N(D.figs, { fig: D.fig, q: `${D.nm}: <b>${D.cats[i]}</b> ใน<b>${D.lab[1]}</b> ${more ? 'มากกว่า' : 'น้อยกว่า'}ใน<b>${D.lab[0]}</b> กี่${D.u}`, a: String(Math.abs(b - a)), unit: D.u, hint: `${D.lab[0]}: ${D.P[0][i]}/100 × ${fmt(D.T[0])} = ${fmt(a)} · ${D.lab[1]}: ${D.P[1][i]}/100 × ${fmt(D.T[1])} = ${fmt(b)}` })); } }
  { const D = pq2Data(), i = rnd(0, 3), a = D.n(0, i), b = D.n(1, i); out.push(pq2N(D.figs, { fig: D.fig, q: `${D.nm}: <b>${D.cats[i]}</b> ทั้งใน<b>${D.lab[0]}</b> และ<b>${D.lab[1]}</b> รวมกันกี่${D.u}`, a: String(a + b), unit: D.u, hint: `หาจำนวนจริงของแต่ละแผนภูมิก่อน: ${D.P[0][i]}% ของ ${fmt(D.T[0])} และ ${D.P[1][i]}% ของ ${fmt(D.T[1])} แล้วนำมาบวกกัน` })); }
  { for (let g = 0; g < 40; g++) { const D = pq2Data(), i = rnd(0, 3), a = D.n(0, i), b = D.n(1, i); if (a === b || (D.P[0][i] > D.P[1][i]) === (a > b)) continue; // bigger % but fewer — the classic trap
      const right = a > b ? D.lab[0] : D.lab[1];
      out.push(pq2P(D.figs, { fig: D.fig, q: `${D.nm}: <b>${D.cats[i]}</b> ใน<b>${D.lab[0]}</b> หรือ<b>${D.lab[1]}</b> ${D.u === 'บาท' ? 'มากกว่า' : 'มีจำนวนมากกว่า'}`, opts: [D.lab[0], D.lab[1], 'เท่ากัน'], right, keep: true, hint: `ร้อยละมากกว่าไม่ได้แปลว่าจำนวนมากกว่า เพราะจำนวนทั้งหมดไม่เท่ากัน: ${D.P[0][i]}% ของ ${fmt(D.T[0])} = ${fmt(a)} · ${D.P[1][i]}% ของ ${fmt(D.T[1])} = ${fmt(b)}` })); break; } }
  { const D = pq2Data(), k = rnd(0, 1), i = rnd(0, 3), j = (i + rnd(1, 3)) % 4, a = D.n(k, i), b = D.n(k, j); if (a !== b) out.push(pq2N(D.figs, { fig: D.fig, q: `${D.nm}: ใน<b>${D.lab[k]}</b> <b>${D.cats[i]}</b> กับ<b>${D.cats[j]}</b> ต่างกันกี่${D.u}`, a: String(Math.abs(a - b)), unit: D.u, hint: `ใช้แผนภูมิของ${D.lab[k]}เท่านั้น: (${Math.max(D.P[k][i], D.P[k][j])} − ${Math.min(D.P[k][i], D.P[k][j])})/100 × ${fmt(D.T[k])}` })); }
  out.forEach(q => { q.__base = 'pq2 ' + String(q.prompt).replace(/<[^>]+>/g, ''); q.__baseCap = 1; }); // same wording only once per game
  return out; }
const LESSONS_P6C10 = [
  L6Q(1, 'ลานพายภูเขา', 'ส่วนต่าง ๆ ของแผนภูมิรูปวงกลม', 'ส่วนของแผนภูมิวงกลม', 'บอกส่วนต่าง ๆ ของแผนภูมิรูปวงกลม: ชื่อแผนภูมิ ส่วนของวงกลม และร้อยละ (วงกลมทั้งวง = 100%)', [
    T('ยินดีต้อนรับสู่ <b>ภูเขาข้อมูล</b>! <b>ลากจุดสีม่วง</b>ปรับขนาดแต่ละส่วน — ร้อยละรวมกันได้เท่าไรเสมอ?', 'ยินดีต้อนรับสู่ภูเขาข้อมูล ลากจุดสีม่วงปรับขนาดแต่ละส่วน ร้อยละรวมกันได้เท่าไรเสมอ', el => el.append(simPieBuild())),
    T('แตะ<b>วงกลมที่กะพริบ</b>บนแผนภูมิ — รู้จักส่วนต่าง ๆ ของแผนภูมิรูปวงกลม', 'แตะวงกลมที่กะพริบบนแผนภูมิ รู้จักส่วนต่าง ๆ ของแผนภูมิรูปวงกลม', el => el.append(simPieParts())),
    T('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', el => el.append(pzWithFig(PZ_T.sport, dcWalk('', [['① อ่านชื่อแผนภูมิ', 'กีฬาที่นักเรียน 400 คนชอบ'], ['② วงกลมทั้งวง', 'นักเรียนทั้งหมด 400 คน = 100%'], ['③ ส่วนครึ่งวงกลม', '= 50% · ส่วน ¼ ของวงกลม = 25% (ว่ายน้ำ)'], ['④ ตรวจ', '35 + 25 + 15 + 10 + 15 = 100 ✓']], 'ร้อยละทุกส่วนรวมกัน = 100', 'ร้อยละทุกส่วนรวมกันเท่ากับหนึ่งร้อย'))))],
    () => [pzPick('ws3', 'แผนภูมินี้แสดงข้อมูลเกี่ยวกับอะไร', ['ปริมาณขยะของชุมชน', 'จำนวนนักเรียน', 'รายได้ของชุมชน'], 'ปริมาณขยะของชุมชน'),
      pzPick('ws4', 'ร้อยละของทุกส่วนในแผนภูมินี้รวมกันได้เท่าใด', ['100', '50', '360'], '100'),
      pzPick('ws9', 'ส่วนที่มีขนาดใหญ่ที่สุดแทนข้อมูลใด', ['ปลูกข้าว', 'ปลูกผลไม้', 'เลี้ยงสัตว์'], 'ปลูกข้าว'),
      Q.dPick({ q: 'ส่วนของแผนภูมิรูปวงกลมที่มีขนาดครึ่งวงกลม แทนข้อมูลร้อยละเท่าใด', opts: ['50', '25', '100'], right: '50' }),
      Q.dPick({ q: 'ส่วนที่มีขนาด ¼ ของวงกลม แทนข้อมูลร้อยละเท่าใด', opts: ['25', '4', '40'], right: '25' }),
      Q.dPick({ q: 'วงกลมทั้งวงในแผนภูมิรูปวงกลมแทนอะไร', opts: ['ข้อมูลทั้งหมด (100%)', 'ข้อมูลที่มากที่สุด', 'ข้อมูล 1 รายการ'], right: 'ข้อมูลทั้งหมด (100%)' }),
      pzPick('ws4', 'หนังสือประเภทใดที่นักเรียนอ่านมากที่สุด', ['หนังสือเรียน', 'หนังสือการ์ตูน', 'สารคดี'], 'หนังสือเรียน'),
      Q.dPick({ q: 'ในแผนภูมิรูปวงกลม ส่วนที่มีขนาดใหญ่กว่าแทนข้อมูลอย่างไร', opts: ['ข้อมูลที่มีจำนวนมากกว่า', 'ข้อมูลที่มีจำนวนน้อยกว่า', 'ข้อมูลที่เกิดขึ้นก่อน'], right: 'ข้อมูลที่มีจำนวนมากกว่า' })] /* v134: ≥ 8 ข้อ */),
  L6Q(2, 'หน้าผาร้อยละ', 'การอ่านแผนภูมิรูปวงกลม (ตอนที่ 1)', 'อ่านร้อยละ', 'อ่านข้อมูลจากแผนภูมิรูปวงกลม: มากที่สุด น้อยที่สุด เปรียบเทียบผลต่างร้อยละ และกี่เท่า', [
    T('แตะ 1 ส่วน แล้วแตะอีก 1 ส่วน — แตะอีกครั้งเพื่อ<b>เปรียบเทียบ</b>', 'แตะหนึ่งส่วน แล้วแตะอีกหนึ่งส่วน แตะอีกครั้งเพื่อเปรียบเทียบ', el => el.append(simPieRead(PZ_T.sport))),
    T('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', el => el.append(pzWithFig(PZ_T.shop, dcWalk('', [['มากที่สุด', 'ขนมปัง 40%'], ['น้อยที่สุด', 'เครื่องดื่ม 15%'], ['ต่างกัน', 'ขนมปังมากกว่าคุกกี้ 40 − 20 = 20%'], ['กี่เท่า', 'ขนมปัง 40% เป็น 40 ÷ 20 = 2 เท่าของคุกกี้']], 'เปรียบเทียบร้อยละได้เลย ไม่ต้องรู้จำนวนจริง', 'เปรียบเทียบร้อยละได้เลย'))))],
    () => [pzPick('ws2', 'ค่าใช้จ่ายใดมากที่สุด', ['ค่าอาหาร 30%', 'ค่าเช่าบ้าน 25%', 'ค่าใช้จ่ายอื่น ๆ 20%'], 'ค่าอาหาร 30%'),
      pzPick('ws3', 'ขยะประเภทใดมีปริมาณน้อยที่สุด', ['ขยะอันตราย 10%', 'ขยะทั่วไป 20%', 'ขยะรีไซเคิล 32%'], 'ขยะอันตราย 10%'),
      pzNum('ws3', 'ขยะทั่วไปมีปริมาณเป็นกี่เท่าของขยะอันตราย', 2, 'เท่า', '20 ÷ 10'),
      pzNum('b4', 'ผู้ที่ชำระด้วยบัตรเครดิตเป็นกี่เท่าของผู้ที่โอนผ่านเคาน์เตอร์ธนาคาร', 3, 'เท่า', '27 ÷ 9'),
      pzNum('b4', 'ผู้ที่โอนผ่านเว็บธนาคารต่างจากผู้ที่โอนผ่านเคาน์เตอร์ธนาคารกี่เปอร์เซ็นต์', 3, '%', '12 − 9'),
      pzPick('b4', 'ผู้ที่ชำระด้วยบัตรเดบิตและตู้ ATM รวมกัน มากกว่าหรือน้อยกว่าผู้ที่ใช้แอปธนาคารกี่เปอร์เซ็นต์', ['น้อยกว่า 2%', 'มากกว่า 2%', 'เท่ากัน'], 'น้อยกว่า 2%', '6 + 14 = 20 เทียบกับ 22'),
      Q.c8Pick({ fig: pzF('b4'), q: 'อัตราส่วนผู้ที่เก็บเงินปลายทางต่อผู้ที่โอนผ่านเว็บธนาคารเป็นเท่าใด', opts: ['5 : 6', '6 : 5', '10 : 22'], right: '5 : 6', hint: '10 : 12 = 5 : 6' }),
      pzNum('ws4', 'นักเรียนอ่านหนังสือเรียนมากกว่าสารคดีกี่เปอร์เซ็นต์', 25, '%', '40 − 15'), pzPick('ws9', 'ส่วนที่มีขนาดเล็กที่สุดแทนข้อมูลใด', ['ที่อยู่อาศัย 7%', 'ปลูกผัก 18%', 'เลี้ยงสัตว์ 21%'], 'ที่อยู่อาศัย 7%')] /* v134: ≥ 8 ข้อ */),
  L6Q(3, 'ลานนับคน', 'การอ่านแผนภูมิรูปวงกลม (ตอนที่ 2)', 'จำนวน ↔ ร้อยละ', 'อ่านแผนภูมิรูปวงกลมที่แสดงเป็นจำนวน หาข้อมูลทั้งหมด และเปลี่ยนจำนวนเป็นร้อยละ', [
    T('แตะส่วนของวงกลม<b>ทีละส่วน</b> — ร้อยละ = จำนวน ÷ ทั้งหมด × 100', 'แตะส่วนของวงกลมทีละส่วน ร้อยละเท่ากับจำนวนหารทั้งหมดคูณร้อย', el => el.append(simPieCount())),
    T('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', el => el.append(dcWalk('', [['โจทย์', 'นักเรียน 250 คน ชอบสีฟ้า 75 คน คิดเป็นร้อยละเท่าใด'], ['① เขียนเป็นเศษส่วน', '75/250'], ['② ทำส่วนเป็น 100', '75 ÷ 250 × 100 = 30'], ['③ ตรวจ', '30% ของ 250 = 75 ✓']], 'ชอบสีฟ้า <b>30%</b>', 'ร้อยละสามสิบ')))],
    () => [pzNum('ws1', 'นักเรียน ป.6 ที่เข้าร่วมชมรมกีฬามีทั้งหมดกี่คน', 200, 'คน', '20 + 36 + 50 + 54 + 40'),
      pzNum('ws1', 'ชมรมเทควันโดมีนักเรียนคิดเป็นร้อยละเท่าใดของทั้งหมด', 27, '%', '54 ÷ 200 × 100'),
      pzNum('ws1', 'ชมรมฟุตบอลมีนักเรียนคิดเป็นร้อยละเท่าใดของทั้งหมด', 10, '%', '20 ÷ 200 × 100'),
      pzNum('ws5', 'วัยรุ่นที่ใช้ Instagram มีกี่คน', 110, 'คน', '500 − 140 − 125 − 75 − 50'),
      pzNum('ws5', 'วัยรุ่นที่ใช้ Instagram และ TikTok รวมกันคิดเป็นร้อยละเท่าใด', 47, '%', '(110 + 125) ÷ 500 × 100'),
      pzNum('ws5', 'วัยรุ่นที่ใช้ YouTube น้อยกว่า Facebook คิดเป็นร้อยละเท่าใดของทั้งหมด', 13, '%', '(140 − 75) ÷ 500 × 100')]),
  L6Q(4, 'ฐานโจทย์วงกลม 1', 'การแก้โจทย์ปัญหาโดยใช้ข้อมูลจากแผนภูมิรูปวงกลม (ตอนที่ 1)', 'หาจำนวนจากร้อยละ', 'หาจำนวนจริงจากร้อยละในแผนภูมิรูปวงกลม: ร้อยละ ÷ 100 × จำนวนทั้งหมด', [
    T('รายได้ทั้งหมด <b>12,000 บาท</b> — แตะส่วนของวงกลม ร้อยละนั้นเป็นเงินจริงเท่าใด', 'แตะส่วนของวงกลม ร้อยละนั้นเป็นเงินจริงเท่าใด', el => el.append(simPieRead(PZ_T.shop, 12000))),
    T('ตัวอย่างที่ 2: รายได้ทั้งหมด <b>15,000 บาท</b> — แตะส่วนของวงกลม', 'ตัวอย่างที่สอง รายได้ทั้งหมดหนึ่งหมื่นห้าพันบาท แตะส่วนของวงกลม', el => el.append(simPieRead(PZ_T.shop, 15000))),
    T('ตัวอย่างที่ 3: รายได้ทั้งหมด <b>8,000 บาท</b> — แตะส่วนของวงกลม', 'ตัวอย่างที่สาม รายได้ทั้งหมดแปดพันบาท แตะส่วนของวงกลม', el => el.append(simPieRead(PZ_T.shop, 8000))),
    T('วางแผนทีละขั้น', 'วางแผนทีละขั้น', el => el.append(pzWithFig(PZ_T.farm, simStepPick('ฟาร์มมีพื้นที่ 800 ไร่ ปลูกข้าวโพดมากกว่าปลูกอ้อยกี่ไร่', [{ q: 'ผลต่างเป็นร้อยละ', opts: ['45 − 30', '45 + 30', '45 × 30'], right: '45 − 30', unit: '%', why: 'ต่างกัน → ลบ' }, { q: 'เปลี่ยนเป็นไร่', opts: ['15/100 × 800', '15 × 800', '800 ÷ 15'], right: '15/100 × 800', unit: 'ไร่', why: '15% ของ 800' }], 'ตอบ <b>120</b> ไร่'))))],
    () => [pzNum('ws2', 'ไพรลินจ่ายค่าเช่าบ้านกี่บาท', 5000, 'บาท', '25/100 × 20,000'),
      pzNum('ws2', 'ค่าอาหารรวมกับค่ากองทุนคิดเป็นเงินกี่บาท', 8000, 'บาท', '(30 + 10)/100 × 20,000'),
      pzNum('ws3', 'ขยะรีไซเคิลมีปริมาณกี่กิโลกรัม', 640, 'กก.', '32/100 × 2,000'),
      pzNum('ws4', 'นักเรียนอ่านนิตยสารกี่เล่ม', 42, 'เล่ม', '12/100 × 350'),
      pzNum('b1', 'ร้านขายหนังสือการ์ตูนได้มากกว่านิยายกี่เล่ม', 375, 'เล่ม', '(35 − 20)/100 × 2,500'),
      pzNum('b1', 'ร้านขายหนังสือสารคดีและนิตยสารรวมกันได้กี่เล่ม', 1125, 'เล่ม', '(7 + 38)/100 × 2,500')]),
  L6Q(5, 'ฐานโจทย์วงกลม 2', 'การแก้โจทย์ปัญหาโดยใช้ข้อมูลจากแผนภูมิรูปวงกลม (ตอนที่ 2)', 'หาส่วนที่หายไป', 'แก้โจทย์ปัญหาที่ต้องหาร้อยละที่ไม่ได้แสดง (100 − ส่วนที่รู้) หรือคำนวณหลายขั้น', [
    T('วางแผนทีละขั้น: หาร้อยละที่หายไป', 'วางแผนทีละขั้น หาร้อยละที่หายไป', el => el.append(pzWithFig({ ...PZ_T.shop, items: [['ขนมปัง', 40], ['เค้ก', 25], ['คุกกี้', 20, 1], ['เครื่องดื่ม', 15]] }, simStepPick('ร้านขนมมีรายได้ 12,000 บาท รายได้จากคุกกี้เป็นเงินเท่าใด', [{ q: 'ร้อยละของคุกกี้', opts: ['100 − (40 + 25 + 15)', '40 + 25 + 15', '100 − 40'], right: '100 − (40 + 25 + 15)', unit: '%', why: 'ทั้งวง = 100%' }, { q: 'เปลี่ยนเป็นบาท', opts: ['20/100 × 12000', '20 × 12000', '12000 ÷ 20'], right: '20/100 × 12000', unit: 'บาท', why: '20% ของ 12,000' }], 'ตอบ <b>2,400</b> บาท')))),
    T('ตัวอย่างทีละขั้น: ส่วนที่เท่ากัน', 'ตัวอย่างทีละขั้น ส่วนที่เท่ากัน', el => el.append(dcStory('แผนภูมิแสดงสัตว์เลี้ยงของนักเรียน 600 คน: แมว 35% สุนัข 41% ที่เหลือเป็นปลากับนก จำนวนเท่ากัน มีนักเรียนเลี้ยงนกกี่คน', [['① ปลา + นก', '100 − 35 − 41 = 24%'], ['② นก', '24 ÷ 2 = 12%'], ['③ เป็นคน', '12/100 × 600']], '12/100 × 600')))],
    () => [pzNum('b2', 'ร้านลุงสมมีรายได้จากการขายทุเรียนเป็นเงินเท่าใด', 950, 'บาท', '100 − (20 + 15 + 30 + 25) = 10% → 10/100 × 9,500'),
      pzNum('b2', 'รายได้จากเงาะกับทุเรียนรวมกันเป็นเงินเท่าใด', 3800, 'บาท', '(30 + 10)/100 × 9,500'),
      pzNum('b2', 'รายได้จากส้มกับองุ่นต่างกันเป็นเงินเท่าใด', 475, 'บาท', '(20 − 15)/100 × 9,500'),
      pzNum('b3', 'ถ้าห้องสมุดมีหนังสือ 1,200 เล่ม และหนังสืออ้างอิงกับหนังสืออื่น ๆ มีจำนวนเท่ากัน หนังสือคณิตศาสตร์มากกว่าหนังสืออ้างอิงกี่เล่ม', 168, 'เล่ม', 'อ้างอิง = (100 − 30 − 20 − 26) ÷ 2 = 12% → (26 − 12)/100 × 1,200'),
      pzNum('b3', 'ถ้าห้องสมุดมีหนังสือ 4,500 เล่ม และหนังสืออ้างอิงกับหนังสืออื่น ๆ มีจำนวนเท่ากัน หนังสือวิทยาศาสตร์ต่างจากหนังสืออ้างอิงกี่เล่ม', 360, 'เล่ม', '(20 − 12)/100 × 4,500'),
      pzNum('ws7', 'ค่าน้ำลูกบาศก์เมตรละ 25 บาท โรงแรมเสียค่าน้ำสำหรับล้างจานกี่บาท', 58687.5, 'บาท', '15/100 × 15,650 × 25'),
      pzNum('ws9', 'จังหวัด B ปลูกผลไม้ 480 ไร่ จังหวัด A ปลูกผลไม้มากกว่าจังหวัด B กี่ไร่', 48, 'ไร่', '22/100 × 2,400 − 480')]),
  L6Q(6, 'ยอดเขาข้อมูล', 'การแก้โจทย์ปัญหาโดยใช้ข้อมูลจากแผนภูมิรูปวงกลม (ตอนที่ 3)', 'เปรียบเทียบหลายแผนภูมิ', 'แก้โจทย์ปัญหาที่ใช้แผนภูมิรูปวงกลมหลายแผนภูมิ หรือมีการเปลี่ยนแปลงข้อมูล', [
    T('วางแผนทีละขั้น: 2 แผนภูมิ', 'วางแผนทีละขั้น สองแผนภูมิ', el => el.append(pzSide(h('div', { class: 'pz2' }, h('div', { class: 't6-board pz-b', html: pieSVG({ title: 'ปี 2566 (5,000 คน)', items: [['ชาย', 40], ['หญิง', 60]] }, { W: 300, H: 240, r: 75 }) }), h('div', { class: 't6-board pz-b', html: pieSVG({ title: 'ปี 2567 (6,000 คน)', items: [['ชาย', 45], ['หญิง', 55]] }, { W: 300, H: 240, r: 75 }) })),
      simStepPick('ผู้ชมงานเป็นผู้ชายในปี 2567 มากกว่าปี 2566 กี่คน', [{ q: 'ผู้ชายปี 2566', opts: ['40/100 × 5000', '40 × 5000', '45/100 × 5000'], right: '40/100 × 5000', unit: 'คน', why: '40% ของ 5,000' }, { q: 'ผู้ชายปี 2567', opts: ['45/100 × 6000', '45/100 × 5000', '40/100 × 6000'], right: '45/100 × 6000', unit: 'คน', why: '45% ของ 6,000' }, { q: 'ต่างกัน', opts: ['2700 − 2000', '2700 + 2000', '45 − 40'], right: '2700 − 2000', unit: 'คน', why: 'คิดจากจำนวนคน ไม่ใช่ร้อยละ (ทั้งหมดไม่เท่ากัน)' }], 'ตอบ <b>700</b> คน')))),
    T('ตัวอย่างทีละขั้น: ข้อมูลเปลี่ยน → ร้อยละใหม่', 'ตัวอย่างทีละขั้น ข้อมูลเปลี่ยน ร้อยละใหม่', el => el.append(dcStory('ห้องสมุดมีหนังสือ 1,000 เล่ม เป็นนิทาน 30% ต่อมาซื้อนิทานเพิ่ม 100 เล่ม (ทั้งหมดเป็น 1,100 เล่ม) นิทานคิดเป็นร้อยละเท่าใด (ทศนิยม 1 ตำแหน่ง)', [['① นิทานเดิม', '30/100 × 1,000 = 300 เล่ม'], ['② นิทานใหม่', '300 + 100 = 400 เล่ม'], ['③ ร้อยละใหม่', '400 ÷ 1,100 × 100 ≈ 36.4%']], '')))],
    () => [...pq2Set(), ...pq2Set(), pq2N([pzF('ws6a', { W: 320, H: 300, r: 96, legend: 1 }), pzF('ws6b', { W: 320, H: 300, r: 96, legend: 1 })], { fig: `<div class="pz2">${pzF('ws6a', { W: 320, H: 300, r: 96, legend: 1 })}${pzF('ws6b', { W: 320, H: 300, r: 96, legend: 1 })}</div>`, q: 'สินค้าที่ขายได้ในภาคเหนือปี 2564 เพิ่มขึ้นจากปี 2563 กี่ชิ้น', a: '63840', unit: 'ชิ้น', hint: '39/100 × 256,000 − 30/100 × 120,000' }),
      ...pkF([() => pzNum('ws8', 'ถ้านักเรียนที่ชอบภาษาจีนและสังคมศึกษาเพิ่มขึ้นวิชาละร้อยละ 3 ของจำนวนเดิมของวิชานั้น นักเรียนที่ชอบสองวิชานี้รวมกันมีกี่คน', 309, 'คน', 'เดิม 200 + 100 = 300 → 300 + 3/100 × 300'),
      () => pzNum('ws10', 'รถยนต์ส่วนตัวลดลง 2,000 คัน รถทั้งหมดยังเป็น 260,000 คัน รถยนต์ส่วนตัวเป็นกี่ % (ทศนิยม 1 ตำแหน่ง)', 31.2, '%', 'ทั้งหมดยังเป็น 260,000 · รถยนต์ 83,200 − 2,000 = 81,200 → 81,200 ÷ 260,000 × 100'),
      () => pzNum('b4', 'ถ้ามีผู้ซื้อทั้งหมด 14,800 คน ผู้ที่โอนผ่านเคาน์เตอร์ธนาคารมากกว่าผู้ใช้บัตรเดบิตกี่คน', 444, 'คน', '(9 − 6)/100 × 14,800'),
      () => pzNum('b5', 'ถ้าพบขยะ 261,500 ชิ้น ขยะที่พบมากที่สุดมีกี่ชิ้น', 107215, 'ชิ้น', 'ถุงพลาสติก 41/100 × 261,500'),
      () => pzNum('b5', 'ถ้าพบขยะ 261,500 ชิ้น และนำขวดเครื่องดื่มกลับมาใช้ใหม่อย่างน้อยร้อยละ 10 ต้องนำกลับมาใช้อย่างน้อยกี่ชิ้น', 4707, 'ชิ้น', '18/100 × 261,500 = 47,070 → 10/100 × 47,070')], 1).map(f => f())])
];

/* =========================================================
   ========================================================= */
const EXAM_P6C10 = d6spread([
  { q: 'ร้อยละของทุกส่วนในแผนภูมิรูปวงกลมรวมกันได้เท่าใด', opts: ['100', '360', '50', '10'], a: 0 },
  { q: 'ค่าใช้จ่ายใดของไพรลินมากที่สุด', fig: pzF('ws2'), opts: ['ค่าอาหาร', 'ค่าเช่าบ้าน', 'ค่าใช้จ่ายอื่น ๆ', 'ค่าเดินทาง'], a: 0 },
  { q: 'ไพรลินจ่ายค่าเดินทางกี่บาท', fig: pzF('ws2'), opts: ['3,000 บาท', '1,500 บาท', '15,000 บาท', '5,000 บาท'], a: 0 },
  { q: 'ค่าใช้จ่ายอื่น ๆ มากกว่าค่าเดินทางกี่บาท', fig: pzF('ws2'), opts: ['1,000 บาท', '500 บาท', '5,000 บาท', '3,000 บาท'], a: 0 },
  { q: 'ขยะอินทรีย์และขยะทั่วไปรวมกันมีปริมาณกี่กิโลกรัม', fig: pzF('ws3'), opts: ['1,160 กก.', '580 กก.', '760 กก.', '1,380 กก.'], a: 0 },
  { q: 'นักเรียนอ่านหนังสือเรียนมากกว่านิตยสารกี่เล่ม', fig: pzF('ws4'), opts: ['98 เล่ม', '28 เล่ม', '140 เล่ม', '42 เล่ม'], a: 0 },
  { q: 'นักเรียนอ่านสารคดีน้อยกว่าหนังสือการ์ตูนกี่เปอร์เซ็นต์', fig: pzF('ws4'), opts: ['10%', '15%', '25%', '40%'], a: 0 },
  { q: 'นักเรียนชมรมบาสเกตบอลมากกว่าชมรมแบดมินตันกี่คน', fig: pzF('ws1'), opts: ['4 คน', '14 คน', '40 คน', '76 คน'], a: 0 },
  { q: 'วัยรุ่นที่ใช้ Instagram คิดเป็นร้อยละเท่าใดของทั้งหมด', fig: pzF('ws5'), opts: ['22%', '11%', '28%', '110%'], a: 0 },
  { q: 'ร้านขายหนังสืออะไรได้มากที่สุด และขายได้กี่เล่ม', fig: pzF('b1'), opts: ['นิตยสาร 950 เล่ม', 'การ์ตูน 875 เล่ม', 'นิตยสาร 380 เล่ม', 'นิยาย 500 เล่ม'], a: 0 },
  { q: 'ร้านขายหนังสือนิยายได้น้อยกว่านิตยสารกี่เล่ม', fig: pzF('b1'), opts: ['450 เล่ม', '18 เล่ม', '500 เล่ม', '950 เล่ม'], a: 0 },
  { q: 'ร้านลุงสมมีรายได้จากการขายทุเรียนเป็นเงินเท่าใด', fig: pzF('b2'), opts: ['950 บาท', '1,900 บาท', '9,500 บาท', '475 บาท'], a: 0 },
  { q: 'ถ้ามีหนังสือ 2,000 เล่ม หนังสืออ้างอิงกับอื่น ๆ มีจำนวนเท่ากัน หนังสือภาษาไทยมากกว่าหนังสืออื่น ๆ กี่เล่ม', fig: pzF('b3'), opts: ['360 เล่ม', '600 เล่ม', '240 เล่ม', '120 เล่ม'], a: 0 },
  { q: 'ถ้ามีหนังสือ 6,000 เล่ม หนังสืออ้างอิงกับอื่น ๆ มีจำนวนเท่ากัน หนังสืออ้างอิงรวมกับอื่น ๆ มีกี่เล่ม', fig: pzF('b3'), opts: ['1,440 เล่ม', '720 เล่ม', '2,400 เล่ม', '1,200 เล่ม'], a: 0 },
  { q: 'ช่องทางใดมีการชำระเงินมากที่สุด กี่เปอร์เซ็นต์', fig: pzF('b4'), opts: ['บัตรเครดิต 27%', 'แอปธนาคาร 22%', 'ตู้ ATM 14%', 'บัตรเครดิต 22%'], a: 0 },
  { q: 'ถ้ามีผู้ซื้อทั้งหมด 14,800 คน ผู้ที่โอนผ่านแอปธนาคารมีกี่คน', fig: pzF('b4'), opts: ['3,256 คน', '2,072 คน', '3,996 คน', '1,480 คน'], a: 0 },
  { q: 'ถ้าพบขยะ 261,500 ชิ้น ขยะที่พบน้อยที่สุดเป็นประเภทใด และมีกี่ชิ้น', fig: pzF('b5'), opts: ['ก้นบุหรี่ 13,075 ชิ้น', 'หลอดดูด 15,690 ชิ้น', 'ก้นบุหรี่ 5,230 ชิ้น', 'อื่น ๆ 20,920 ชิ้น'], a: 0 },
  { q: 'ค่าน้ำลูกบาศก์เมตรละ 25 บาท โรงแรมเสียค่าน้ำสำหรับล้างจานกี่บาท', fig: pzF('ws7'), opts: ['58,687.5 บาท', '2,347.5 บาท', '97,812.5 บาท', '39,125 บาท'], a: 0 },
  { q: 'ถ้าจังหวัด B ปลูกผลไม้ 480 ไร่ จังหวัด A ปลูกมากกว่าหรือน้อยกว่าจังหวัด B กี่ไร่', fig: pzF('ws9'), opts: ['มากกว่า 48 ไร่', 'น้อยกว่า 48 ไร่', 'มากกว่า 528 ไร่', 'เท่ากัน'], a: 0 },
  { q: 'สินค้าที่ขายได้ในภาคเหนือปี 2564 เพิ่มขึ้นจากปี 2563 กี่ชิ้น', fig: `<div class="pz2">${pzF('ws6a', { W: 320, H: 300, r: 96, legend: 1 })}${pzF('ws6b', { W: 320, H: 300, r: 96, legend: 1 })}</div>`, opts: ['63,840 ชิ้น', '99,840 ชิ้น', '36,000 ชิ้น', '10,800 ชิ้น'], a: 0 }
]);
LESSONS_P6C10.push({ id: 879, boss: true, place: 'ยอดเขาเยติข้อมูล', title: 'ด่านบอส: บทที่ 10 การนำเสนอข้อมูล', short: 'ด่านบอส · ข้อสอบ', tone: 'magenta',
  goal: 'คำถามท้ายบท 20 ข้อ (ส่วนต่าง ๆ การอ่าน และโจทย์ปัญหาจากแผนภูมิรูปวงกลม) ตอบถูก 10 ข้อขึ้นไปเพื่อพิชิตยอดเขา',
  exam: EXAM_P6C10, pass: 10, bossName: 'เยติข้อมูล', bossPal: 'magenta', emblem: '%', bossKind: 'yeti' });
