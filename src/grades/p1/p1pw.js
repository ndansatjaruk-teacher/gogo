/* =========================================================
   v353 (ผู้ใช้ขอ): แบบฝึกหัดเสริม “ส่วนย่อย–ส่วนรวม” ป.1 บทที่ 1 — ไม่มีการบวก (ยังไม่ได้เรียน): ไม่มีเครื่องหมาย + ไม่พูดว่า “บวก”
   ด่าน 11 (0–5): บ้านแมวสองห้อง · ลูกอมในกำมือ · ต้นไม้ตัวเลข
   ด่าน 12 (6–10): รถตู้/รถเมล์ (ที่นั่งเรียงแบบกรอบสิบ) · หมาแอบกินคุกกี้ · ต้นไม้ตัวเลข
   1 ข้อ = หลายรอบ ผสมเกม สุ่มจำนวนทุกครั้ง · ส่วนรวม (whole) ส่วนย่อยที่เห็น (a) หาส่วนย่อยที่ซ่อน (b = whole − a)
   ตัวเลือก 4 ตัว: คำตอบ + ความผิดพลาดที่เด็กทำบ่อย (ตอบส่วนที่เห็น · ตอบส่วนรวม · ห่างไป 1)
   ใช้ตัวช่วยวาดจาก p1sk.js / p1cm.js · ไฟล์นี้อยู่ก่อน app/lessons.js
   ========================================================= */
const PW1_K = '#3A3366', PW1_F = 'font-family:var(--font-num)';
const pw1T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${o.s || 22}" font-weight="800" fill="${o.c || '#2B2550'}"${o.th ? '' : ` style="${PW1_F}"`}>${s}</text>`;
const pw1Pill = (x, y, txt, c = '#6A55D6') => sk1R(x - txt.length * 7.6 - 18, y - 22, txt.length * 15.2 + 36, 40, '#fff', '#8E7CF0', 20, 3) + pw1T(x, y + 7, txt, { s: 20, c, th: 1 });
const pw1Candy = (x, y, c) => sk1P([[x - 9, y], [x - 17, y - 7], [x - 17, y + 7]], c, PW1_K, 1.3) + sk1P([[x + 9, y], [x + 17, y - 7], [x + 17, y + 7]], c, PW1_K, 1.3) + sk1C(x, y, 9, c, PW1_K, 1.6) + sk1C(x - 3, y - 3, 2.4, '#fff', 'none', 0);
const pw1Cookie = (x, y) => sk1C(x, y, 15, '#E9B872', '#A8743A', 2) + sk1C(x - 5, y - 4, 2.4, '#6B3F1F', 'none', 0) + sk1C(x + 5, y + 2, 2.4, '#6B3F1F', 'none', 0) + sk1C(x - 1, y + 7, 2.4, '#6B3F1F', 'none', 0);
const PW1_CC = ['#F25C6B', '#5AAEF2', '#4CC48A', '#FFB347', '#A77BF3'];
function pw1Spots(n, x0, y0, w, hh, gap) { for (let t = 0; t < 40; t++) { const P = []; for (let u = 0; u < 700 && P.length < n; u++) { const x = x0 + Math.random() * w, y = y0 + Math.random() * hh; if (P.every(([a, b]) => Math.hypot(a - x, b - y) > gap)) P.push([x, y]); } if (P.length === n) return P; } return Array.from({ length: n }, (_, i) => [x0 + (i % 4) * gap, y0 + Math.floor(i / 4) * gap]); }

/* ---------- ฉากของแต่ละเกม: draw(done) = SVG 600 × 330 · ask = คำถาม · hint = คำใบ้ (นับต่อ / นับดูส่วนที่เหลือ ไม่ใช้การบวก) ---------- */
const PW1_GAMES = {
  house: (w, a) => { const b = w - a, spA = pw1Spots(a, 84, 200, 170, 70, 52), spB = pw1Spots(b, 344, 200, 170, 70, 52);
    return { name: 'บ้านแมวสองห้อง', ask: `บ้านนี้มีแมวทั้งหมด ${w} ตัว ห้องที่ปิดประตูมีแมวกี่ตัว`, hint: `แมวมีทั้งหมด ${w} ตัว ห้องที่เปิดมี ${a} ตัว นับต่อจาก ${a} ไปจนถึง ${w} ดูนะ`,
      draw: done => sk1R(40, 100, 520, 220, '#FFE0E6', PW1_K, 8, 3) + sk1P([[24, 104], [300, 10], [576, 104]], '#F0708F') + `<line x1="300" y1="108" x2="300" y2="320" stroke="${PW1_K}" stroke-width="5"/>` + pw1Pill(300, 70, `มีแมวทั้งหมด ${w} ตัว`) +
        sk1R(56, 118, 228, 190, '#FFF6EC', PW1_K, 6, 2) + spA.map(([x, y]) => sk1G(x, y + 40, 1.05, SK1_IT.cat.d())).join('') +
        sk1R(316, 118, 228, 190, '#FFF6EC', PW1_K, 6, 2) + (done ? spB.map(([x, y]) => sk1G(x, y + 40, 1.05, SK1_IT.cat.d())).join('') + (b ? '' : pw1T(430, 230, 'ไม่มีแมวเลย', { s: 22, c: '#8E86B5', th: 1 })) + `<path d="M316 118 l44 14 v170 l-44 6 z" fill="#B98A5E" stroke="${PW1_K}" stroke-width="2.5"/>`
          : sk1R(316, 118, 228, 190, '#B98A5E', PW1_K, 6, 3) + sk1C(520, 216, 7, '#FFD23F', PW1_K, 2) + pw1T(430, 236, '?', { s: 80, c: '#fff' })) }; },
  fist: (w, a) => { const b = w - a, ca = shuffle(PW1_CC).slice(0, 5);
    const candies = (n, cx) => `<g transform="translate(${cx} 238) scale(1.35) translate(${-cx} -238)">` + Array.from({ length: n }, (_, i) => pw1Candy(cx - (Math.min(n, 3) - 1) * 21 + (i % 3) * 42, 232 + Math.floor(i / 3) * 30 - (n > 3 ? 14 : 0), ca[i])).join('') + '</g>';
    return { name: 'ลูกอมในกำมือ', ask: `ลูกไก่มีลูกอม ${w} เม็ด มือขวามีกี่เม็ด`, hint: `ลูกอมมีทั้งหมด ${w} เม็ด มือซ้ายมี ${a} เม็ด นับต่อจาก ${a} ไปจนถึง ${w}`,
      draw: done => sk1G(300, 205, 1.9, SK1_IT.chick.d()) + pw1Pill(300, 40, `ลูกไก่มีลูกอม ${w} เม็ด`) +
        sk1E(130, 238, 108, 64, '#FFE07A', PW1_K, 3) + (a ? candies(a, 130) : pw1T(130, 246, 'ว่างเปล่า', { s: 20, c: '#B8A060', th: 1 })) + pw1T(130, 325, 'มือซ้าย', { s: 18, c: '#8E86B5', th: 1 }) +
        (done ? sk1E(470, 238, 108, 64, '#FFE07A', PW1_K, 3) + (b ? candies(b, 470) : pw1T(470, 246, 'ว่างเปล่า', { s: 20, c: '#B8A060', th: 1 }))
          : sk1E(470, 238, 100, 64, '#FFD23F', PW1_K, 3) + `<path d="M386 214 q84 -30 168 0 M384 238 q86 -28 172 0 M388 262 q82 -24 164 0" stroke="#C99A1E" stroke-width="4" fill="none"/>` + pw1T(470, 254, '?', { s: 52, c: '#E5487A' })) + pw1T(470, 325, 'มือขวา', { s: 18, c: '#8E86B5', th: 1 }) }; },
  tree: (w, a) => { const b = w - a;
    const node = (x, y, v, c, s, q) => sk1C(x, y, 34, q ? '#fff' : s, c, 3).replace('/>', q ? ' stroke-dasharray="7 5"/>' : '/>') + pw1T(x, y + 13, v, { s: 36, c });
    return { name: 'ต้นไม้ตัวเลข', ask: `ยอดต้นไม้คือ ${w} กิ่งหนึ่งเป็น ${a} อีกกิ่งต้องเป็นเท่าไร`, hint: `${w} แยกเป็น ${a} กับอีกส่วนหนึ่ง นับต่อจาก ${a} ไปจนถึง ${w}`, choiceFruit: true,
      draw: done => `<path d="M300 330 L300 150" stroke="#A9744A" stroke-width="22" stroke-linecap="round"/>` + sk1C(300, 110, 104, done ? '#8FD08A' : '#A6DCA0', 'none', 0) + sk1C(240, 70, 40, '#B8E6B2', 'none', 0) +
        (done ? [[210, 60], [380, 80], [250, 170], [370, 180], [300, 30]].map(([x, y]) => [0, 72, 144, 216, 288].map(d => sk1C(x + 9 * Math.cos(d * Math.PI / 180), y + 9 * Math.sin(d * Math.PI / 180), 7, '#FF9CC0', 'none', 0)).join('') + sk1C(x, y, 5, '#FFE066', 'none', 0)).join('') : '') +
        `<line x1="300" y1="92" x2="200" y2="212" stroke="${PW1_K}" stroke-width="4"/><line x1="300" y1="92" x2="400" y2="212" stroke="${PW1_K}" stroke-width="4"/>` +
        node(300, 70, w, '#6A55D6', '#ECE7FF') + node(200, 228, a, '#C47A1E', '#FFF0CF') + node(400, 228, done ? b : '?', done ? '#C47A1E' : '#E5487A', '#FFF0CF', !done) }; },
  bus: (w, a) => { const b = w - a, rows = w > 5 ? 2 : 1, per = Math.ceil(w / rows), sw = 64, x0 = 300 - per * sw / 2;
    const seats = done => Array.from({ length: w }, (_, i) => { const r = Math.floor(i / per), c = i % per, x = x0 + c * sw, y = 122 + r * 74; const sat = i < a || done;
      return sk1R(x + 4, y, sw - 8, 64, '#BFE3FF', PW1_K, 8, 2) + (sat ? sk1G(x + sw / 2, y + 60, .62, SK1_IT.chick.d()) : pw1T(x + sw / 2, y + 44, '?', { s: 26, c: '#8E86B5' })); }).join('');
    return { name: `รถ ${w} ที่นั่ง`, ask: `รถคันนี้มี ${w} ที่นั่ง ลูกไก่นั่งแล้ว ${a} ตัว ขึ้นได้อีกกี่ตัวรถจึงเต็ม`, hint: `ที่นั่งมีทั้งหมด ${w} ที่ นับที่นั่งที่ยังว่างดูนะ`,
      draw: done => pw1Pill(300, 40, `รถ ${w} ที่นั่ง`) + sk1R(x0 - 30, 98, per * sw + 90, rows * 74 + 70, '#FFD23F', PW1_K, 24, 3) + sk1R(x0 + per * sw + 14, 116, 40, rows * 74 - 10, '#BFE3FF', PW1_K, 6, 2) +
        `<rect x="${x0 - 30}" y="${98 + rows * 74 + 34}" width="${per * sw + 90}" height="14" fill="#F2A03D"/>` + sk1C(x0 + 30, 98 + rows * 74 + 70, 22, '#4A4570') + sk1C(x0 + per * sw + 10, 98 + rows * 74 + 70, 22, '#4A4570') + seats(done) }; },
  cookie: (w, a) => { const b = w - a, sp = pw1Spots(a, 70, 130, 270, 160, 46);
    return { name: 'หมาแอบกินคุกกี้', ask: `กล่องเขียนว่ามีคุกกี้ ${w} ชิ้น ตอนนี้เหลือ ${a} ชิ้น หมาแอบกินไปกี่ชิ้น`, hint: `กล่องมีคุกกี้ ${w} ชิ้น เหลืออยู่ ${a} ชิ้น นับต่อจาก ${a} ไปจนถึง ${w} คือชิ้นที่หายไป`,
      draw: done => sk1R(40, 100, 330, 220, '#FFF3DD', PW1_K, 14, 3) + sk1R(135, 76, 140, 44, '#fff', '#E09A12', 10, 3) + pw1T(205, 106, `คุกกี้ ${w} ชิ้น`, { s: 20, c: '#C47A1E', th: 1 }) + sp.map(([x, y]) => pw1Cookie(x, y)).join('') +
        sk1G(480, 300, 1.9, SK1_IT.dog.d()) + (done ? `<g>${Array.from({ length: b }, (_, i) => sk1C(430 + (i % 5) * 22, 170 + Math.floor(i / 5) * 20, 7, '#E9B872', '#A8743A', 1.5)).join('')}</g>` + sk1R(400, 66, 176, 44, '#fff', PW1_K, 16, 2.5) + pw1T(488, 95, `แอบกินไป ${b} ชิ้นจริง ๆ`, { s: 16, th: 1 })
          : sk1C(440, 214, 4, '#E9B872', 'none', 0) + sk1C(452, 222, 3, '#E9B872', 'none', 0) + sk1R(408, 66, 160, 44, '#fff', PW1_K, 16, 2.5) + pw1T(488, 95, 'ไม่ได้กินนะ!', { s: 18, th: 1 })) }; }
};
function pw1Rounds(lo, hi, kinds, N) { const out = [], ks = shuffle(kinds); /* ทุกเกมได้เล่นอย่างน้อย 1 รอบ แล้วสุ่มเพิ่ม */
  for (let i = 0; i < N; i++) { const kind = i < ks.length ? ks[i] : pick(kinds); let w, a, t = 0;
    do { w = kind === 'bus' ? rnd(Math.max(lo, 6), hi) : rnd(lo === 0 ? 2 : lo, hi); a = rnd(kind === 'tree' || kind === 'cookie' ? 1 : 0, w - (kind === 'cookie' || kind === 'bus' ? 1 : 0)); t++; }
    while (t < 50 && out.some(r => r.w === w && r.a === a));
    out.push({ kind, w, a, b: w - a }); }
  return out; }
function pw1Choices(r, lo, hi) { const opts = new Set([r.b]); [r.a, r.w, r.b + 1, r.b - 1, r.b + 2].forEach(v => { if (opts.size < 4 && v >= 0 && v <= hi && v !== r.b) opts.add(v); });
  for (let v = 0; opts.size < 4 && v <= hi; v++) opts.add(v); return [...opts].sort((x, y) => x - y); }

Object.assign(Q, {
  partWholePlay({ lo = 0, hi = 5, kinds = ['house', 'fist', 'tree'], rounds = 4 } = {}) {
    const R = pw1Rounds(lo, hi, kinds, rounds), prompt = `แบบฝึกหัดเสริม: ส่วนย่อย ส่วนรวม (${lo === 0 ? 0 : lo} ถึง ${hi}) หาส่วนที่ซ่อนอยู่`;
    return { prompt, say: 'หาส่วนที่ซ่อนอยู่ ดูจากจำนวนทั้งหมด กับส่วนที่มองเห็น', __kind: 'partWholePlay', __pw: R, __sig: 'partWholePlay ' + R.map(r => r.kind + r.w + r.a).join() + Math.random().toString(36).slice(2, 7),
      mount(bd, ctx) {
        const wrap = h('div', { class: 'cm1 pw1 ia' }), top = h('div', { class: 'cm1-top' }), dots = h('div', { class: 'cw1-dots' }), ask = h('div', { class: 'pw1-ask rvl' });
        const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 600 340'); svg.setAttribute('class', 'pw1-scene');
        const opts = h('div', { class: 'pw1-opts' }), msg = h('div', { class: 'cm1-msg' });
        top.append(dots, ask); wrap.append(top, svg, opts, msg); wrap.addEventListener('click', e => e.stopPropagation()); bd.append(wrap);
        let k = 0, g = null, busy = false;
        function show(done) { svg.innerHTML = `<rect width="600" height="340" rx="22" fill="#F7FBFF"/>` + g.draw(done); }
        function round() {
          const r = R[k]; g = PW1_GAMES[r.kind](r.w, r.a); busy = false; msg.textContent = '';
          dots.innerHTML = R.map((_, i) => `<i class="${i < k ? 'on' : i === k ? 'cur' : ''}"></i>`).join('');
          ask.innerHTML = `<b>${g.name}</b> ${g.ask}`; say(g.ask); show(false);
          opts.innerHTML = ''; pw1Choices(r, lo, hi).forEach(v => opts.append(h('button', { class: 'pw1-o' + (g.choiceFruit ? ' fruit' : ''), 'data-v': v, onclick: e => { e.stopPropagation(); answer(v, e.currentTarget); } }, String(v))));
        }
        function answer(v, btn) {
          if (busy) return; const r = R[k];
          if (v !== r.b) { btn.classList.remove('bad'); void btn.offsetWidth; btn.classList.add('bad'); ctx.check(false, g.hint); return; }
          busy = true; btn.classList.add('on'); sfx.ok && sfx.ok(); show(true); svg.classList.remove('pop'); void svg.getBoundingClientRect(); svg.classList.add('pop');
          msg.textContent = `ถูกต้อง! ${r.w} แยกเป็น ${r.a} กับ ${r.b}`;
          setTimeout(() => { k++; if (k >= R.length) { k = R.length - 1; ctx.check(true); return; } round(); }, 1500);
        }
        ask.reveal = () => { busy = true; show(true); const r = R[k]; opts.querySelector(`[data-v="${r.b}"]`)?.classList.add('on'); msg.textContent = `${r.w} แยกเป็น ${r.a} กับ ${r.b}`; };
        wrap.__test = { R, now: () => k, answer: v => answer(v, opts.querySelector(`[data-v="${v}"]`)) };
        round();
      } };
  } });
