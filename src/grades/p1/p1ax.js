/* =========================================================
   v354 (ไฟล์ p1ax.js · ผู้ใช้ขอ จากเอกสารออกแบบที่ส่งมา): แบบฝึกหัดเสริม ป.1 บทที่ 2 การบวกที่ผลบวกไม่เกิน 10 — Q.addPlay
   ด่าน 1 รวมจำนวน: ร้านขนม (แตะขนมใส่ถาดตามที่ลูกค้าสั่ง) · รถไฟ (แตะตู้มาเชื่อม) → นับทั้งหมด
   ด่าน 2 ประโยคสัญลักษณ์: นักล่าสมบัติ (เติม ☐ + ☐ = ☐ ทีละช่อง) · หอคอยบล็อก (a + b = ?) · มีบวกศูนย์
   ด่าน 3 ผลบวกเป็น 10: เติมเชื้อเพลิงจรวด ถัง 10 ช่อง (a + ? = 10)
   ด่าน 4 ส่วนย่อย–ส่วนรวมกับการบวก: หอคอยมีผ้าคลุม (a + ? = w / ? + b = w)
   ด่าน 5 สลับที่: หอคอยกลับหัว (a + b = s → b + a = ?)
   ด่าน 6 สถานการณ์: ตกปลา · ลิงเก็บกล้วย → เลือกประโยคที่ตรงกับภาพ
   ด่าน 7 โจทย์ปัญหา: อ่านเรื่อง (ไม่มีภาพ) ตอบจำนวน · ตอบผิดจึงเห็นภาพช่วย (ลดตัวช่วย)
   ตอบผิด → ติดเลขนับบนของในภาพให้นับใหม่ (ไม่เฉลยทันที) + ctx.check(false) · สุ่มใหม่ทุกครั้ง ผลบวกไม่เกิน 10
   ใช้ตัวช่วยวาดจาก p1sk.js / p1cm.js / p1pw.js · ไฟล์นี้อยู่ก่อน app/lessons.js
   ========================================================= */
const AD1_K = '#3A3366';
const ad1T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 22}" font-weight="800" fill="${o.c || '#2B2550'}"${o.th ? '' : ' style="font-family:var(--font-num)"'}>${s}</text>`;
const ad1Donut = (x, y) => p1Art('donut', x, y + 18, 40); /* v357 ภาพจากคลัง ART ของเกมหลัก */
const AD1_FPAL = { '#F25C6B': 'coral', '#5AAEF2': 'sky', '#FFB347': 'orange' };
const ad1Fish = (x, y, c) => p1Art('fish', x, y + 18, 46, { flip: true, tint: ['sky', AD1_FPAL[c] || 'sky'] });
const ad1Banana = (x, y) => `<path d="M${x - 16} ${y - 6} q16 26 34 0 q-16 14 -34 0 z" fill="#FFD84D" stroke="#C99A1E" stroke-width="2"/><path d="M${x - 16} ${y - 6} l-3 -3" stroke="#6B4A2B" stroke-width="3"/>`;
const ad1Monkey = (x, y, k = 1) => sk1G(x, y, k, sk1C(-22, -40, 10, '#B9845A', AD1_K, 2) + sk1C(22, -40, 10, '#B9845A', AD1_K, 2) + sk1E(0, -12, 20, 22, '#9A6A43', AD1_K, 2.5) + sk1C(0, -42, 20, '#9A6A43', AD1_K, 2.5) + sk1E(0, -36, 13, 10, '#F3DCC3') + sk1C(-6, -46, 2.6, AD1_K, 'none', 0) + sk1C(6, -46, 2.6, AD1_K, 'none', 0) + `<path d="M-5 -34 q5 4 10 0" stroke="${AD1_K}" stroke-width="1.8" fill="none"/>`);
const ad1Gem = (x, y, c) => sk1P([[x - 11, y - 4], [x - 5, y - 12], [x + 5, y - 12], [x + 11, y - 4], [x, y + 12]], c, AD1_K, 1.6) + `<path d="M${x - 11} ${y - 4} h22" stroke="#fff" stroke-width="1.2" opacity=".7"/>`;
const ad1Block = (x, y, c, w = 64, hh = 28) => sk1R(x - w / 2, y - hh, w, hh, c, AD1_K, 5, 2.2) + sk1C(x - w * .2, y - hh - 2, 5, c, AD1_K, 1.5) + sk1C(x + w * .2, y - hh - 2, 5, c, AD1_K, 1.5);
const ad1Bubble = (x, y, w, txt) => sk1R(x - w / 2, y - 22, w, 44, '#fff', '#8E7CF0', 14, 2.5) + ad1T(x, y + 7, txt, { s: 18, c: '#6A55D6', th: 1 });
const ad1Box = (x, y, v, o = {}) => sk1R(x - 28, y - 30, 56, 56, o.f || '#fff', o.st || '#CFC7E6', 12, 3).replace('/>', o.d ? ' stroke-dasharray="7 5"/>' : '/>') + ad1T(x, y + 10, v, { s: 32, c: o.c || '#2B2550' });
const ad1Sent = (x, y, parts, o = {}) => { let s = '', cx = x - (parts.length - 1) * 33; parts.forEach((p, i) => { const sym = p === '+' || p === '='; s += sym ? ad1T(cx + i * 66, y + 10, p, { s: 34, c: o.sym }) : ad1Box(cx + i * 66, y, p, p === '?' ? { d: 1, c: '#E5487A', st: '#E5487A' } : (o.col || [])[i] || {}); }); return s; };
const AD1_RED = { f: '#FFE0E6', st: '#E5487A', c: '#C83246' }, AD1_BLU = { f: '#DCEBFF', st: '#2F7BD0', c: '#2F7BD0' }, AD1_GRN = { f: '#D9F2E7', st: '#1E9C70', c: '#1E9C70' };

/* v466 วาดใหม่ทุกครั้งที่แตะ → ของเดิมไม่ต้องเล่นภาพเคลื่อนไหวตอนเกิดซ้ำ (เช่น ลังกล้วย เมล็ดทด) */
const ad1Sig = e => e.tagName + '|' + [...e.attributes].filter(a => a.name !== 'class' && a.name !== 'style').map(a => a.name + '=' + a.value).join('|') + '|' + (e.children.length ? e.children.length : e.textContent);
function ad1Sigs(svg) { const M = new Map(); svg.querySelectorAll('*').forEach(e => { const k = ad1Sig(e); M.set(k, (M.get(k) || 0) + 1); }); return M; }
function ad1Still(svg, M) { svg.querySelectorAll('*').forEach(e => { const k = ad1Sig(e), n = M.get(k); if (!n) return; M.set(k, n - 1); const cs = getComputedStyle(e); if (cs.animationName && cs.animationName !== 'none' && cs.animationIterationCount !== 'infinite') e.style.animation = 'none'; }); }
/* ---------- เกมย่อย: ask(st) · draw(st) → SVG 600 × 340 · tap(t, st) · steps [{ ans, opts?, ask? }] · dots(st) = ตำแหน่งของที่ให้นับ (ตอบผิดแล้วติดเลข) ---------- */
const AD1_GAMES = {
  bakery(a, b) { const xc = rnd(1, 2), xd = rnd(1, 2), items = [];
    for (let i = 0; i < a + xc; i++) items.push({ k: 'c', x: 60 + i * 40, y: 118 }); for (let i = 0; i < b + xd; i++) items.push({ k: 'd', x: 60 + i * 40, y: 208 });
    const inTray = st => items.filter(it => it.m).map((it, i) => ({ ...it, x: 380 + (i % 5) * 36, y: 252 + Math.floor(i / 5) * 32 }));
    return { ready: false, items, hint: 'แตะขนมแต่ละชิ้นในถาด จะขึ้นเลขให้นับ นับให้ครบทุกชิ้น',
      ask: st => st.ready ? 'ในถาดมีขนมทั้งหมดกี่ชิ้น' : `ลูกค้าสั่งคุกกี้ ${a} ชิ้น โดนัท ${b} ชิ้น แตะขนมใส่ถาด`,
      draw: st => sk1R(20, 50, 300, 270, '#FFF3DD', AD1_K, 14, 3) + ad1T(170, 82, 'ตู้ขนม', { s: 18, c: '#C47A1E', th: 1 }) + sk1R(34, 140, 272, 9, '#C98F5A', 'none', 2, 0) + sk1R(34, 230, 272, 9, '#C98F5A', 'none', 2, 0) +
        items.map((it, i) => it.m ? '' : `<g data-t="i${i}" class="ad1-tap">${it.k === 'c' ? pw1Cookie(it.x, it.y) : ad1Donut(it.x, it.y)}</g>`).join('') +
        p1Move('p1-bob', sk1G(520, 170, 1.15, SK1_IT.cat.d()), -1.1) + ad1Bubble(470, 40, 210, `คุกกี้ ${a} · โดนัท ${b}`) + ad1T(470, 84, `ใส่แล้ว คุกกี้ ${items.filter(i => i.m && i.k === 'c').length} โดนัท ${items.filter(i => i.m && i.k === 'd').length}`, { s: 14, c: '#8E86B5', th: 1 }) +
        sk1E(452, 268, 112, 42, '#E9E3F5', AD1_K, 3) + inTray(st).map(it => `<g class="ad1-new">${it.k === 'c' ? pw1Cookie(it.x, it.y) : ad1Donut(it.x, it.y)}</g>`).join('') + (st.done ? sk1C(560, 220, 16, '#FFD23F', '#C98A12', 2.5) + ad1T(560, 227, '฿', { s: 16, c: '#7A4A00' }) : ''),
      tap(t, st) { const it = items[+t.slice(1)]; if (!it || it.m) return; const want = it.k === 'c' ? a : b, have = items.filter(x => x.m && x.k === it.k).length;
        if (have >= want) return `ลูกค้าสั่ง${it.k === 'c' ? 'คุกกี้' : 'โดนัท'}แค่ ${want} ชิ้น`; it.m = true; sfx.pop && sfx.pop(have);
        if (items.filter(x => x.m && x.k === 'c').length === a && items.filter(x => x.m && x.k === 'd').length === b) st.ready = true; },
      steps: [{ ans: a + b }], dots: st => inTray(st).map(it => [it.x, it.y]) }; },
  train(a, b) { const car = (x, n, c) => sk1R(x, 150, 134, 66, c, AD1_K, 10, 3) + Array.from({ length: n }, (_, i) => sk1G(x + 18 + (i % 5) * 25, 202, .36, SK1_IT.chick.d())).join('') + sk1C(x + 26, 220, 11, '#4A4570') + sk1C(x + 108, 220, 11, '#4A4570');
    const pos = (st) => { const P = []; for (let i = 0; i < a; i++) P.push([116 + (i % 5) * 25, 192]); for (let i = 0; i < b; i++) P.push([(st.ready ? 256 : 420) + (i % 5) * 25, 192]); return P; };
    return { ready: false, hint: 'แตะลูกไก่ทุกตัวในรถไฟ จะขึ้นเลขให้นับ',
      ask: st => st.ready ? 'รถไฟขบวนนี้มีลูกไก่ทั้งหมดกี่ตัว' : `ตู้แรกมีลูกไก่ ${a} ตัว ตู้ที่สองมี ${b} ตัว แตะตู้ที่สองให้มาเชื่อมกัน`,
      draw: st => `<line x1="0" y1="232" x2="600" y2="232" stroke="#B9B1D3" stroke-width="6"/>` + `<g class="ad1-train">` + sk1R(24, 124, 70, 92, '#7FB8F0', AD1_K, 10, 3) + sk1R(34, 98, 24, 30, '#4A4570', AD1_K, 5) + sk1C(42, 220, 12, '#4A4570') + sk1C(78, 220, 12, '#4A4570') + car(98, a, '#FFE0E6') +
        `<g data-t="car" class="${st.ready ? 'ad1-new' : 'ad1-tap ad1-wiggle'}">${car(st.ready ? 238 : 402, b, '#DCEBFF')}</g></g>` + (st.ready ? '' : ad1T(470, 130, 'แตะเพื่อเชื่อมตู้', { s: 16, c: '#8E7CF0', th: 1 })) + ad1T(165, 270, `${a} ตัว`, { s: 18, c: '#E5487A', th: 1 }) + ad1T(st.ready ? 305 : 469, 270, `${b} ตัว`, { s: 18, c: '#2F7BD0', th: 1 }),
      tap(t, st) { if (t === 'car' && !st.ready) { st.ready = true; sfx.pop && sfx.pop(3); } }, steps: [{ ans: a + b }], dots: pos }; },
  chest(a, b) { const X = [40, 320], sc = .85, loc = n => pw1Spots(n, 44, 52, 172, 36, 30), la = loc(a), lb = loc(b), toS = (L, x0) => L.map(([x, y]) => [x0 + x * sc, 14 + y * sc]);
    const ga = toS(la, X[0]), gb = toS(lb, X[1]), vals = [a, b, a + b];
    const ch = (x0, L, col, gc, empty) => `<g transform="translate(${x0} 14) scale(${sc})">${cm1Chest(0, true, col)}${L.map(([x, y]) => ad1Gem(x, y, gc)).join('')}${empty ? ad1T(130, 80, 'หีบว่าง', { s: 20, c: '#FFE9A8', th: 1 }) : ''}</g>`;
    return { ready: true, hint: 'แตะนับเพชรในหีบอีกครั้ง แล้วเติมทีละช่อง',
      ask: st => ['หีบใบที่ 1 มีเพชรกี่เม็ด', 'หีบใบที่ 2 มีเพชรกี่เม็ด', 'รวมเพชรทั้งหมดกี่เม็ด'][Math.min(st.step, 2)] + ' เติมในช่อง',
      draw: st => ch(X[0], la, '#B8743E', '#5AAEF2') + ch(X[1], lb, '#9C5F34', '#F25C6B', !b) + ad1T(150, 222, 'หีบใบที่ 1', { s: 15, c: '#8E86B5', th: 1 }) + ad1T(430, 222, 'หีบใบที่ 2', { s: 15, c: '#8E86B5', th: 1 }) +
        ad1Sent(300, 286, [st.step > 0 ? a : st.step === 0 ? '?' : '', '+', st.step > 1 ? b : st.step === 1 ? '?' : '', '=', st.step > 2 ? a + b : st.step === 2 ? '?' : ''], { col: [AD1_BLU, 0, AD1_RED, 0, AD1_GRN] }) +
        (st.done ? `<g class="ad1-new"><g transform="translate(560 150) rotate(-30)">` + sk1C(-22, 0, 16, '#FFD23F', '#C98A12', 3) + sk1C(-22, 0, 6, '#FFFDF8', 'none', 0) + sk1R(-8, -5, 46, 10, '#FFD23F', '#C98A12', 3, 2) + '</g></g>' : ''),
      steps: vals.map(v => ({ ans: v })), dots: st => st.step === 1 ? gb : st.step === 0 ? ga : [...ga, ...gb] }; },
  tower(a, b) { const P = []; for (let i = 0; i < a + b; i++) P.push([300, 300 - i * 26 - 13]);
    return { ready: true, hint: 'แตะบล็อกทีละชิ้นจากล่างขึ้นบน จะขึ้นเลขให้นับ',
      ask: () => `บล็อกแดง ${a} ชิ้น ซ้อนกับบล็อกเขียว ${b} ชิ้น ได้หอคอยสูงกี่ชิ้น`,
      draw: st => `<rect x="0" y="300" width="600" height="40" fill="#E8D2B0"/>` + Array.from({ length: a + b }, (_, i) => ad1Block(300, 300 - i * 26, i < a ? '#F25C6B' : '#4CC48A', 70, 24)).join('') +
        ad1Sent(118, 110, [a, '+', b], { col: [AD1_RED, 0, AD1_GRN] }).replace(/(<text[^>]*>)/g, '$1') + ad1T(118, 170, '= ?', { s: 34 }) + (st.done ? ad1T(470, 160, `${a} + ${b} = ${a + b}`, { s: 34, c: '#1E9C70' }) : ''),
      steps: [{ ans: a + b }], dots: () => P }; },
  towerMiss(w, a) { const b = w - a, top = Math.random() < .5, P = []; for (let i = 0; i < w; i++) P.push([170, 300 - i * 24 - 12]);
    const hide = i => top ? i >= a : i < a, ans = top ? b : a; /* ล่าง = แดง a ชิ้น · บน = เขียว b ชิ้น */
    return { ready: true, hint: `หอคอยมีบล็อกทั้งหมด ${w} ชิ้น นับต่อจากส่วนที่เห็นไปจนถึง ${w}`,
      ask: () => `หอคอยสูง ${w} ชิ้น ใต้ผ้ามีบล็อกกี่ชิ้น`,
      draw: st => `<rect x="0" y="300" width="600" height="40" fill="#E8D2B0"/>` + Array.from({ length: w }, (_, i) => ad1Block(170, 300 - i * 24, i < a ? '#F25C6B' : '#4CC48A', 70, 22)).join('') +
        (st.done ? '' : (() => { const lo = top ? a : 0, hi = top ? w : a, y0 = 300 - hi * 24 - 6, y1 = 300 - lo * 24 + 2; return `<path d="M122 ${y1} L122 ${y0 + 8} Q170 ${y0 - 10} 218 ${y0 + 8} L218 ${y1} Z" fill="#B9A5F5" stroke="${AD1_K}" stroke-width="2.5"/>` + ad1T(170, (y0 + y1) / 2 + 12, '?', { s: 36, c: '#fff' }); })()) +
        ad1Bubble(420, 70, 170, `ทั้งหมด ${w} ชิ้น`) + ad1Sent(420, 180, top ? [a, '+', '?', '=', w] : ['?', '+', b, '=', w], { col: top ? [AD1_RED, 0, 0, 0, AD1_BLU] : [0, 0, AD1_GRN, 0, AD1_BLU] }).replace(/translate/, 'translate'),
      steps: [{ ans }], dots: () => P.filter((_, i) => !hide(i)) }; },
  towerSwap(a, b) { const s = a + b, P = []; for (let i = 0; i < s; i++) P.push([420, 300 - i * 24 - 12]);
    return { ready: true, hint: 'นับบล็อกในหอคอยที่สอง หรือดูว่าใช้บล็อกชุดเดียวกับหอคอยแรกไหม',
      ask: () => `กลับหัวหอคอย: ${a} + ${b} = ${s} แล้ว ${b} + ${a} ได้เท่าไร`,
      draw: st => `<rect x="0" y="300" width="600" height="40" fill="#E8D2B0"/>` + Array.from({ length: s }, (_, i) => ad1Block(150, 300 - i * 24, i < a ? '#F25C6B' : '#4CC48A', 64, 22)).join('') + Array.from({ length: s }, (_, i) => ad1Block(420, 300 - i * 24, i < b ? '#4CC48A' : '#F25C6B', 64, 22)).join('') +
        `<path d="M220 ${290 - s * 12} q65 -60 130 0" stroke="#8E7CF0" stroke-width="3.5" fill="none"/>` + sk1P([[346, 282 - s * 12], [356, 294 - s * 12], [342, 296 - s * 12]], '#8E7CF0', '#8E7CF0', 1) + ad1T(285, 250 - s * 12 - 20, 'กลับหัว', { s: 16, c: '#8E7CF0', th: 1 }) +
        ad1T(150, 34, `${a} + ${b} = ${s}`, { s: 26 }) + ad1T(420, 34, `${b} + ${a} = ${st.done ? s : '?'}`, { s: 26, c: st.done ? '#1E9C70' : '#E5487A' }) + (st.done ? ad1T(285, 330, 'สลับที่กัน ผลบวกเท่าเดิม', { s: 16, c: '#1E9C70', th: 1 }) : ''),
      steps: [{ ans: s }], dots: () => P }; },
  rocket(a) { const b = 10 - a, P = []; for (let i = a; i < 10; i++) P.push([115, 300 - i * 26 - 12]);
    return { ready: true, hint: 'แตะช่องที่ยังว่างในถัง จะขึ้นเลขให้นับ', ask: () => `ถังมี 10 ช่อง เติมสีฟ้าแล้ว ${a} ช่อง ต้องเติมสีเหลืองอีกกี่ช่องจึงเต็ม`,
      draw: st => `<rect width="600" height="340" rx="22" fill="#2B2F6B"/>` + Array.from({ length: 26 }, (_, i) => sk1C((i * 211) % 590 + 5, (i * 97) % 330 + 5, 1.4, '#FFE9A8', 'none', 0)).join('') +
        sk1R(76, 30, 78, 280, '#3E4488', '#AEB3E6', 12, 3) + Array.from({ length: 10 }, (_, i) => sk1R(86, 300 - (i + 1) * 26 + 3, 58, 21, i < a ? '#5AAEF2' : st.done ? '#FFD23F' : '#2A2F66', i < a || st.done ? AD1_K : '#5A61A8', 4, 1.5)).join('') + ad1T(115, 24, '10 ช่อง', { s: 14, c: '#FFE9A8', th: 1 }) +
        `<g class="ad1-rocket"><g class="p1-float">` + `<g transform="translate(300 190)">` + sk1P([[0, -80], [30, -28], [30, 52], [-30, 52], [-30, -28]], '#F4F1FF', AD1_K, 3) + sk1C(0, -16, 14, '#7FB8F0', AD1_K, 2.5) + sk1P([[-30, 24], [-52, 62], [-30, 52]], '#F25C6B', AD1_K, 2) + sk1P([[30, 24], [52, 62], [30, 52]], '#F25C6B', AD1_K, 2) + (st.done ? sk1P([[-16, 54], [16, 54], [0, 98]], '#FFB347', '#FFE9A8', 2) : '') + '</g></g></g>' +
        ad1Sent(470, 100, [a, '+', st.done ? b : '?'], { sym: '#FFE9A8', col: [AD1_BLU, 0, { f: '#FFF0B3', st: '#C99A00', c: '#9A6400' }] }) + ad1T(470, 176, '= 10', { s: 34, c: '#FFE9A8' }) + (st.done ? ad1T(470, 250, 'จรวดทะยาน!', { s: 20, c: '#FFE9A8', th: 1 }) : ''),
      steps: [{ ans: b }], dots: () => P }; },
  fish(a, b, mode) { const sc = st => { let s = `<rect y="150" width="600" height="190" fill="#9ED3F5"/><path d="M0 152 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#fff" stroke-width="3" fill="none"/>` + sk1R(0, 110, 170, 44, '#C98F5A', AD1_K, 4, 2.5) + p1Move('p1-bob', sk1G(80, 112, 1, SK1_IT.cat.d()), -.6) + `<path d="M100 74 L250 40 L254 200" stroke="#8A5A34" stroke-width="3" fill="none"/>`;
      s += sk1R(320, 20, 260, 120, '#fff', '#E0D9EE', 14, 2) + ad1T(450, 42, 'ถังปลา', { s: 14, c: '#8E86B5', th: 1 }); for (let i = 0; i < a + b; i++) s += ad1Fish(356 + (i % 5) * 48, 70 + Math.floor(i / 5) * 34, i < a ? '#F25C6B' : '#5AAEF2');
      return s + ad1T(380, 132, `ได้ ${a} ตัว`, { s: 14, c: '#E5487A', th: 1 }) + ad1T(500, 132, `ตกเพิ่มอีก ${b} ตัว`, { s: 14, c: '#2F7BD0', th: 1 }) + [[150, 260], [330, 220], [470, 290]].map(([x, y]) => ad1Fish(x, y, '#FFB347')).join(''); };
    const P = Array.from({ length: a + b }, (_, i) => [356 + (i % 5) * 48, 70 + Math.floor(i / 5) * 34]);
    return ad1Story(`แมวตกปลาได้ ${a} ตัว แล้วตกได้อีก ${b} ตัว`, 'แมวมีปลาทั้งหมดกี่ตัว', a, b, mode, sc, P, 'ปลา'); },
  monkey(a, b, mode) { const sc = st => { let s = `<path d="M0 330 Q300 280 600 330 L600 340 L0 340Z" fill="#CBEAB9"/>` + sk1R(24, 60, 24, 270, '#A9744A', AD1_K, 4, 2) + sk1C(36, 60, 70, '#7CCB7A') + p1Move('p1-bob', ad1Monkey(190, 300, 1.5), -.4) + sk1E(190, 318, 70, 14, '#C98F5A', AD1_K, 2);
      for (let i = 0; i < a; i++) s += ad1Banana(150 + (i % 4) * 28, 304 - Math.floor(i / 4) * 16);
      s += p1Move('p1-bob', ad1Monkey(460, 290, 1.3), -1.7); for (let i = 0; i < b; i++) s += ad1Banana(420 + (i % 4) * 26, 214 - Math.floor(i / 4) * 16);
      return s + ad1T(190, 186, `ลิงเก็บได้ ${a} ผล`, { s: 16, c: '#C47A1E', th: 1 }) + ad1T(460, 150, `เพื่อนนำมาให้อีก ${b} ผล`, { s: 16, c: '#2F7BD0', th: 1 }) + `<path d="M410 230 Q320 200 250 270" stroke="#8E7CF0" stroke-width="3" fill="none" stroke-dasharray="7 6"/>`; };
    const P = [...Array.from({ length: a }, (_, i) => [150 + (i % 4) * 28, 300 - Math.floor(i / 4) * 16]), ...Array.from({ length: b }, (_, i) => [420 + (i % 4) * 26, 210 - Math.floor(i / 4) * 16])];
    return ad1Story(`ลิงเก็บกล้วยได้ ${a} ผล เพื่อนนำมาให้อีก ${b} ผล`, 'ลิงมีกล้วยทั้งหมดกี่ผล', a, b, mode, sc, P, 'กล้วย'); }
};
/* ด่าน 6 (sent): ดูภาพ เลือกประโยค · ด่าน 7 (story): อ่านเรื่อง ไม่มีภาพ (ตอบผิดจึงเห็นภาพ) ตอบจำนวน */
function ad1Story(story, q, a, b, mode, scene, P, what) {
  const s = a + b, sentOpts = () => { const right = `${a} + ${b} = ${s}`, c = [`${a} + ${b} = ${s + 1 <= 10 ? s + 1 : s - 1}`, `${a} + ${b + 1} = ${s + 1}`, `${a + 1} + ${b} = ${s + 1}`, `${b} + ${b} = ${b * 2}`, `${a} + ${a} = ${a * 2}`, `${a - 1} + ${b} = ${s - 1}`, `${a} + ${b - 1} = ${s - 1}`, `${a} + ${b} = ${s - 1}`].filter(t => !/-/.test(t))
    .filter(t => t !== right && t !== `${b} + ${a} = ${s}` && !/(^|\D)(1[1-9]|[2-9]\d)/.test(t)); return shuffle([right, ...shuffle([...new Set(c)]).slice(0, 2)]); };
  if (mode === 'sent') { const opts = sentOpts(); return { ready: true, hint: `${what}มีอยู่ ${a} แล้วได้มาอีก ${b} เป็นการรวม ดูตัวเลขในภาพให้ดี`, ask: () => `${story} ประโยคไหนตรงกับภาพ`, draw: st => scene(st) + (st.done ? ad1Bubble(300, 40, 220, `${a} + ${b} = ${s}`) : ''), steps: [{ ans: `${a} + ${b} = ${s}`, opts }], dots: () => P }; }
  return { ready: true, hint: `${story} อ่านอีกครั้ง แล้วดูภาพช่วยนับ`, ask: () => 'อ่านเรื่อง แล้วตอบคำถาม',
    draw: st => (st.help || st.done ? `<g opacity="${st.done ? 1 : .9}">${scene(st)}</g>` : sk1R(40, 40, 520, 260, '#FFFDF6', '#E0D9EE', 22, 3) + ad1T(300, 130, story, { s: 24, th: 1 }) + ad1T(300, 190, q, { s: 26, c: '#2F7BD0', th: 1 }) + ad1T(300, 258, 'ลองคิดเองก่อน ตอบผิดจะมีภาพช่วย', { s: 15, c: '#8E86B5', th: 1 })) + (st.done ? ad1Bubble(300, 40, 220, `${a} + ${b} = ${s}`) : ''),
    steps: [{ ans: s }], dots: () => P }; }
function ad1Opts(ans, hi = 10) { const o = new Set([ans]); [ans + 1, ans - 1, ans + 2, ans - 2].forEach(v => { if (o.size < 4 && v >= 0 && v <= hi) o.add(v); }); for (let v = 0; o.size < 4; v++) o.add(v); return [...o].sort((x, y) => x - y); }
const AD1_GEN = {}; /* v356: เกมของไฟล์อื่น (p1sx.js) ลงทะเบียนตัวสุ่มเลข: AD1_GEN[kind] = i => [a, b, lv] */
function ad1Rounds(kinds, N) { const out = [], seen = new Set(); for (let i = 0; i < N; i++) { const kind = kinds[i % kinds.length]; let a, b, t = 0;
    if (AD1_GEN[kind]) { let v; do { v = AD1_GEN[kind](i); } while (++t < 40 && seen.has(kind + v.join())); seen.add(kind + v.join()); out.push({ kind, a: v[0], b: v[1], lv: v[2] }); continue; }
    do { if (kind === 'rocket') { a = rnd(1, 9); b = 10 - a; } else if (kind === 'towerMiss') { a = rnd(5, 10); b = rnd(1, a - 1); } else if (kind === 'towerSwap') { a = rnd(1, 7); b = rnd(1, 10 - a); if (a === b) continue; } else if (kind === 'bakery') { a = rnd(1, 4); b = rnd(1, Math.min(3, 7 - a)); } else if (kind === 'train') { a = rnd(1, 5); b = rnd(1, Math.min(5, 10 - a)); }
      else if (kind === 'chest' || kind === 'tower') { a = rnd(1, 6); b = i === 2 ? 0 : rnd(1, 10 - a); } /* ข้อที่ 3 บวกศูนย์ */ else { a = rnd(2, 6); b = rnd(1, 10 - a); } } while (++t < 40 && (seen.has(kind + a + ',' + b) || (kind === 'towerSwap' && a === b)));
    seen.add(kind + a + ',' + b); out.push({ kind, a, b }); } return out; }

Object.assign(Q, {
  addPlay({ kinds = ['bakery', 'train'], rounds = 4, mode, title } = {}) {
    const R = ad1Rounds(kinds, rounds), prompt = 'แบบฝึกหัดเสริม: ' + (title || { bakery: 'ร้านขนมและรถไฟ รวมของสองกลุ่ม', chest: 'นักล่าสมบัติและหอคอยบล็อก เขียนประโยคการบวก', rocket: 'เติมเชื้อเพลิงจรวดให้ครบ 10', towerMiss: 'หอคอยซ่อนบล็อก', towerSwap: 'หอคอยกลับหัว', fish: mode === 'story' ? 'อ่านเรื่อง แล้วตอบ' : 'ดูภาพ เลือกประโยคการบวก' }[kinds[0]] || 'การบวก');
    return { prompt, say: prompt.replace('แบบฝึกหัดเสริม: ', ''), __kind: 'addPlay', __ad: R, __sig: 'addPlay ' + R.map(r => r.kind + r.a + r.b).join() + Math.random().toString(36).slice(2, 7),
      mount(bd, ctx) {
        const wrap = h('div', { class: 'cm1 pw1 ad1 ia' }), top = h('div', { class: 'cm1-top' }), dots = h('div', { class: 'cw1-dots' }), ask = h('div', { class: 'pw1-ask rvl' });
        const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 600 340'); svg.setAttribute('class', 'pw1-scene ad1-scene');
        const opts = h('div', { class: 'pw1-opts' }), msg = h('div', { class: 'cm1-msg' });
        top.append(dots, ask); wrap.append(top, svg, opts, msg); wrap.addEventListener('click', e => e.stopPropagation()); bd.append(wrap);
        let k = 0, g = null, st = null, busy = false, tagged = [];
        const paint = () => { const seen = st.pc ? ad1Sigs(svg) : null; svg.innerHTML = `<rect width="600" height="340" rx="22" fill="#F7FBFF"/>` + p1Ink(g.draw(st)) + (st.help ? g.dots(st).map(([x, y], i) => `<g class="ad1-tag"><circle cx="${x}" cy="${y - 18}" r="12" fill="#8E7CF0" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y - 13}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${i + 1}</text></g>`).join('') : '');
          if (seen) ad1Still(svg, seen); /* v466: ของที่อยู่บนจอแล้วไม่เด้งซ้ำ เด้งเฉพาะชิ้นที่เพิ่งเพิ่ม */ g.after && g.after(svg, st); /* v360 หลังวาด: ให้เกมขยับเข็ม/คานต่อเอง */ ask.textContent = g.ask(st); dots.innerHTML = R.map((_, i) => `<i class="${i < k ? 'on' : i === k ? 'cur' : ''}"></i>`).join(''); st.pc = (st.pc || 0) + 1; }; /* v357 st.pc = วาดไปแล้วกี่ครั้ง (ภาพเคลื่อนไหวตอนเปิดข้อเล่นแค่ครั้งแรก) */
        function choices() { opts.innerHTML = ''; if (!g.ready && !st.ready) return; const sp = g.steps[st.step]; if (!sp) return;
          const O = sp.opts || ad1Opts(sp.ans), wide = sp.wide != null ? sp.wide : O.some(x => !/^\d+$/.test(String(x))); O.forEach(v => opts.append(h('button', { class: 'pw1-o' + (wide ? ' ad1-sent' : '') + (wide && String(v).replace(/<[^>]+>/g, '').length > 13 ? ' ad1-long' : '') /* v461: ข้อความยาว ตัดบรรทัดในกรอบ */ + (sp.cls ? ' ' + sp.cls : ''), 'data-v': v, onclick: e => { e.stopPropagation(); answer(v, e.currentTarget); } }, String(v)))); if (wide) requestAnimationFrame(() => opts.querySelectorAll('.ad1-sent:not(.ad1-long)').forEach(b => { if (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1) b.classList.add('ad1-long'); })); /* v461: ยาวเกินกรอบ → ตัดบรรทัด */ }
        function round() { const r = R[k]; g = AD1_GAMES[r.kind](r.a, r.b, mode, r); st = { step: 0, ready: g.ready, done: false, help: false, wrong: 0, pc: 0 }; g.init && g.init(st); busy = false; msg.textContent = ''; paint(); choices(); say(g.ask(st)); }
        function answer(v, btn) {
          if (busy) return; const sp = g.steps[st.step];
          if (String(v) !== String(sp.ans)) { btn.classList.remove('bad'); void btn.offsetWidth; btn.classList.add('bad'); st.help = true; st.wrong = (st.wrong || 0) + 1; g.onWrong && g.onWrong(v, st); paint(); ctx.check(false, typeof g.hint === 'function' ? g.hint(st) : g.hint); return; }
          sfx.ok && sfx.ok(); st.step++; st.help = false; g.onStep && g.onStep(st); /* v359 เรียกก่อนวาด (ภาพเปลี่ยนทันที) */
          if (st.step < g.steps.length) { paint(); choices(); return; }
          finish(btn);
        }
        const okBadge = () => { wrap.querySelectorAll('.ad1-ok').forEach(x => x.remove()); const b = h('div', { class: 'ad1-ok', role: 'status' }, h('span', { class: 'ad1-okic' }, '✓'), h('b', null, k >= R.length - 1 ? 'ถูกต้อง! ครบทุกข้อแล้ว' : 'ถูกต้อง!'));
          const R0 = wrap.getBoundingClientRect(), R1 = svg.getBoundingClientRect(), z = wrap.offsetWidth ? R0.width / wrap.offsetWidth : 1; b.style.left = ((R1.left + R1.width / 2 - R0.left) / z) + 'px'; b.style.top = ((R1.top + R1.height / 2 - R0.top) / z) + 'px'; wrap.append(b); setTimeout(() => b.remove(), (g.doneMs || 1600) - 80); };
        function finish(btn) { /* v357 แยกออกมา: เกมแตะในภาพ (st.win) จบข้อได้โดยไม่มีปุ่มคำตอบ */
          busy = true; st.done = true; paint(); btn && btn.classList.add('on'); okBadge(); /* v398 (ผู้ใช้ขอ): ทำถูกแล้วขึ้นป้าย “ถูกต้อง!” ชัด ๆ บนภาพ ไม่ใช่เปลี่ยนข้อไปเฉย ๆ */ opts.querySelectorAll('button').forEach(b => b !== btn && (b.disabled = true)); requestAnimationFrame(() => svg.classList.add('ad1-done'));
          const r = R[k]; msg.textContent = g.doneMsg ? g.doneMsg(st) : r.kind === 'rocket' ? `ถูกต้อง! ${r.a} + ${r.b} = 10` : r.kind === 'towerMiss' ? `ถูกต้อง! ใต้ผ้ามี ${g.steps[0].ans} ชิ้น` : `ถูกต้อง! ${r.a} + ${r.b} = ${r.a + r.b}`;
          setTimeout(() => { svg.classList.remove('ad1-done'); k++; if (k >= R.length) { k = R.length - 1; ctx.check(true); return; } round(); }, g.doneMs || 1600);
        }
        const shake = id => { const t = svg.querySelector(`[data-t="${id}"]`); if (!t) return; t.classList.remove('ad1-no'); void t.getBoundingClientRect(); t.classList.add('ad1-no'); };
        function onTap(id) { if (busy || !g.tap) return; const was = st.ready, w = g.tap(id, st);
          if (w && typeof w === 'object' && 'pick' in w) { const pb = [...opts.querySelectorAll('button')].find(x => x.dataset.v === String(w.pick)); answer(w.pick, pb || h('button')); return; } /* v359 แตะในภาพ = เลือกคำตอบของขั้นนี้ */
          if (w && typeof w === 'object') { st.help = true; st.wrong = (st.wrong || 0) + 1; paint(); shake(id); sfx.no && sfx.no(); ctx.check(false, w.bad || (typeof g.hint === 'function' ? g.hint(st) : g.hint)); return; } /* v357 แตะผิดในภาพ = ตอบผิด */
          if (w) { msg.textContent = w; shake(id); return; } msg.textContent = st.note || ''; st.note = ''; paint(); if (st.win) { sfx.ok && sfx.ok(); finish(null); return; } if (st.ready && !was) { choices(); say(g.ask(st)); } }
        svg.addEventListener('click', e => { e.stopPropagation(); const t = e.target.closest('[data-t]'); if (t) onTap(t.dataset.t); });
        ask.reveal = () => { busy = true; const i0 = st.step, cur = g.steps[i0], fb = () => cur && [...opts.querySelectorAll('button')].find(b => b.dataset.v === String(cur.ans)); let rb = fb(); g.solve && g.solve(st); st.done = true; st.ready = true; if (!rb && cur) { st.step = i0; choices(); rb = fb(); } st.step = g.steps.length; paint(); ask.textContent = 'เฉลย';
          if (rb) { rb.classList.remove('bad'); rb.classList.add('on', 'ad1-rv'); opts.querySelectorAll('button').forEach(b => { b.classList.remove('bad'); if (b !== rb) b.disabled = true; }); const rest = g.steps.slice(i0 + 1).map(s => s.ans); msg.textContent = rest.length ? 'ขั้นต่อไป: ' + rest.join(' , ') : ''; } /* v466 (ผู้ใช้ขอ): เฉลย = ปุ่มคำตอบที่ถูกเป็นสีเขียว ไม่เขียนคำตอบไว้ข้างล่าง */
          else msg.textContent = g.revealMsg ? g.revealMsg(st) : 'คำตอบคือ ' + g.steps.map(s => s.ans).join(' , '); };
        wrap.__test = { R, now: () => k, st: () => st, g: () => g, tap: onTap, answer: v => answer(v, opts.querySelector(`[data-v="${v}"]`) || h('button')) };
        round();
      } };
  } });
