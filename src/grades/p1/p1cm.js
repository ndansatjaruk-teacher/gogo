/* =========================================================
   v352 (ผู้ใช้ขอ): แบบฝึกหัดเสริม ป.1 บทที่ 1
   ด่าน 8 (จับคู่เปรียบเทียบ) “ภารกิจล่าสมบัติ” Q.treasureChest — หีบ 2 ใบ แตะเปิดทีละใบ (เปิดแล้วค้างไว้) · v396 (ผู้ใช้ขอ): ต้องเปิดครบทั้ง 2 ใบก่อน ปุ่มเลือกจึงกดได้ แล้วเลือกหีบที่มีเหรียญมากกว่า / น้อยกว่า
   ด่าน 9 (มากกว่า น้อยกว่า) “นักล่าบอลลูนตัวเลข” Q.balloonPop — บอลลูนตัวเลขลอยไปมา เด้งกลับที่ขอบ อยู่ในกรอบตลอด (v396 ผู้ใช้ขอ — เดิมลอยพ้นจอแล้ววนกลับมา) แตะบอลลูนที่มากกว่า / น้อยกว่าเลขที่กำหนด ถูกแตกเป็นดาว
   สุ่มใหม่ทุกครั้ง · ตอบผิด = ctx.check(false) (ครั้งที่ 3 เฉลย) · ใช้ตัวช่วยวาดจาก p1sk.js · ไฟล์นี้อยู่ก่อน app/lessons.js
   ========================================================= */
const CM1_K = '#3A3366';
const cm1Coin = (x, y, r = 15) => sk1C(x, y + 2.5, r, '#C98A12', 'none', 0) + sk1C(x, y, r, '#FFD23F', '#C98A12', 2) + sk1C(x, y, r * .62, 'none', '#E8A81E', 1.6) + `<path d="M${x - r * .35} ${y - r * .4} q${r * .3} -${r * .25} ${r * .6} -${r * .1}" stroke="#FFF6C9" stroke-width="2" fill="none" stroke-linecap="round"/>`;
function cm1Spots(n, w, hh) { /* ตำแหน่งเหรียญกระจายในหีบ ไม่ทับกัน */
  for (let t = 0; t < 60; t++) { const P = []; for (let u = 0; u < 900 && P.length < n; u++) { const x = 18 + Math.random() * (w - 36), y = 18 + Math.random() * (hh - 36); if (P.every(([a, b]) => Math.hypot(a - x, b - y) > 33)) P.push([x, y]); } if (P.length === n) return P; }
  return Array.from({ length: n }, (_, i) => [24 + (i % 5) * 44, 24 + Math.floor(i / 5) * 40]); }
function cm1Chest(n, open, col) { /* หีบ 260 × 230: ปิด = ฝาโค้ง · เปิด = ฝายกขึ้น เห็นเหรียญ */
  const body = sk1R(10, 96, 240, 124, col, CM1_K, 10, 3) + `<rect x="10" y="150" width="240" height="14" fill="#C98A12" stroke="${CM1_K}" stroke-width="2"/>` + sk1R(116, 140, 28, 34, '#FFD23F', CM1_K, 5, 2.5) + sk1C(130, 154, 4, CM1_K, 'none', 0);
  if (!open) return body + `<path d="M10 100 Q130 22 250 100 Z" fill="${col}" stroke="${CM1_K}" stroke-width="3" stroke-linejoin="round"/><path d="M10 100 h240" stroke="#C98A12" stroke-width="8"/>` + sk1R(116, 84, 28, 26, '#FFD23F', CM1_K, 5, 2.5);
  const sp = cm1Spots(n, 224, 104);
  return `<path d="M14 98 L40 10 Q130 -24 220 10 L246 98 Z" fill="#7A4A26" stroke="${CM1_K}" stroke-width="3" stroke-linejoin="round"/><path d="M40 10 Q130 -24 220 10" stroke="#C98A12" stroke-width="7" fill="none"/>` +
    `<ellipse cx="130" cy="98" rx="120" ry="14" fill="#4A2E18"/>` + `<g class="cm1-glow"><ellipse cx="130" cy="90" rx="110" ry="40" fill="#FFF3B0" opacity=".55"/></g>` +
    sp.map(([x, y]) => cm1Coin(18 + x, 42 + y * .62, 13)).join('') + body; }

/* ฝึกลำดับ: ผลต่างมาก → น้อย (ง่าย → ยาก) · สลับ มากกว่า/น้อยกว่า */
function cm1ChestRounds(N, lo = 1, hi = 10) {
  const out = [], ds = [4, 3, 2, 1, 1, 1]; let more = Math.random() < .5;
  for (let i = 0; i < N; i++) { const d = Math.min(ds[i] || 1, hi - lo); let a; do { a = rnd(lo, hi - d); } while (out.length && out[out.length - 1].a === a); const p = shuffle([a, a + d]); out.push({ a, L: p[0], R: p[1], more }); more = !more; }
  return out; }

Object.assign(Q, {
  treasureChest({ rounds = 4, lo = 1, hi = 10 } = {}) {
    const R = cm1ChestRounds(rounds, lo, hi), prompt = 'แบบฝึกหัดเสริม: ภารกิจล่าสมบัติ! เปิดหีบดูเหรียญ แล้วเลือกหีบตามคำสั่ง';
    return { prompt, say: 'ภารกิจล่าสมบัติ เปิดหีบดูเหรียญทีละใบ แล้วเลือกหีบตามคำสั่ง', __kind: 'treasureChest', __tc: R, __sig: 'treasureChest ' + R.map(r => r.L + '-' + r.R).join() + Math.random().toString(36).slice(2, 7),
      mount(bd, ctx) {
        const wrap = h('div', { class: 'cm1 ia' }), top = h('div', { class: 'cm1-top' }), order = h('div', { class: 'cm1-order rvl' }), dots = h('div', { class: 'cw1-dots' });
        const MSG0 = 'แตะหีบเพื่อเปิดดูให้ครบทั้ง 2 ใบ', row = h('div', { class: 'cm1-chests' }), msg = h('div', { class: 'cm1-msg' }, MSG0);
        top.append(dots, order); wrap.append(top, row, msg); wrap.addEventListener('click', e => e.stopPropagation()); bd.append(wrap);
        let k = 0, seen = [false, false], over = false; const cols = ['#B8743E', '#9C5F34'];
        const slots = [0, 1].map(i => { const sv = h('div', { class: 'cm1-chest', role: 'button', 'aria-label': `หีบใบที่ ${i + 1}` }), pickB = h('button', { class: 'btn primary cm1-pick' }, `เลือกหีบใบที่ ${i + 1}`), cnt = h('div', { class: 'cm1-cnt' });
          sv.onclick = e => { e.stopPropagation(); if (over || seen[i]) return; seen[i] = true; sfx.pop && sfx.pop(i); if (seen[0] && seen[1]) msg.textContent = 'นับเหรียญทั้ง 2 หีบ แล้วกดเลือกหีบ'; draw(); };
          pickB.onclick = e => { e.stopPropagation(); choose(i); };
          row.append(h('div', { class: 'cm1-slot' }, h('div', { class: 'cm1-lab' }, `หีบใบที่ ${i + 1}`), sv, cnt, pickB)); return { sv, pickB, cnt }; });
        const nOf = i => i ? R[k].R : R[k].L;
        function draw() {
          const r = R[k]; dots.innerHTML = R.map((_, i) => `<i class="${i < k ? 'on' : i === k ? 'cur' : ''}"></i>`).join('');
          order.innerHTML = `เลือกหีบที่มีเหรียญ<b class="${r.more ? 'more' : 'less'}">${r.more ? 'มากกว่า' : 'น้อยกว่า'}</b>`;
          const both = seen[0] && seen[1]; slots.forEach((s, i) => { const o = seen[i] || over; s.sv.innerHTML = `<svg viewBox="-6 -30 272 256">${p1Ink(cm1Chest(nOf(i), o, cols[i]))}</svg>`; s.sv.classList.toggle('open', o); s.pickB.disabled = over || !both; s.pickB.textContent = both || over ? `เลือกหีบใบที่ ${i + 1}` : 'เปิดหีบให้ครบก่อน'; });
        }
        function choose(i) {
          if (over || !(seen[0] && seen[1])) return; const r = R[k], ok = r.more ? nOf(i) > nOf(1 - i) : nOf(i) < nOf(1 - i);
          if (!ok) { slots[i].sv.classList.remove('bad'); void slots[i].sv.offsetWidth; slots[i].sv.classList.add('bad'); ctx.check(false, `จับคู่เหรียญของ 2 หีบทีละ 1 เหรียญ หีบไหนมีเหรียญ${r.more ? 'มากกว่า' : 'น้อยกว่า'}`); return; }
          sfx.ok && sfx.ok(); draw(); slots[i].sv.classList.add('win'); msg.innerHTML = `ถูกต้อง! หีบใบที่ ${i + 1} มี ${nOf(i)} เหรียญ ${r.more ? 'มากกว่า' : 'น้อยกว่า'} ${nOf(1 - i)} เหรียญ`;
          over = true; setTimeout(() => { slots[i].sv.classList.remove('win'); k++; if (k >= R.length) { k = R.length - 1; ctx.check(true); return; } over = false; seen = [false, false]; msg.textContent = MSG0; draw(); }, 1300);
        }
        order.reveal = () => { over = true; draw(); const r = R[k], i = (r.more ? r.L > r.R : r.L < r.R) ? 0 : 1; slots[i].sv.classList.add('win'); msg.textContent = `หีบใบที่ ${i + 1} มี ${nOf(i)} เหรียญ หีบใบที่ ${2 - i} มี ${nOf(1 - i)} เหรียญ`; };
        wrap.__test = { R, now: () => k, choose, open: i => { seen[i] = true; draw(); }, seen: () => seen.slice() };
        draw();
      } };
  },

  balloonPop({ rounds = 3, lo = 0, hi = 10 } = {}) {
    const R = []; let more = Math.random() < .5;
    for (let i = 0; i < rounds; i++) { let t; do { t = more ? rnd(lo + 4, hi - 3) : rnd(lo + 3, hi - 4); } while (R.some(r => r.t === t && r.more === more)); /* ผิดได้ ≥ 4 ลูก ถูก 2–3 ลูก */
      const good = shuffle(range(lo, hi).filter(v => more ? v > t : v < t)).slice(0, rnd(2, 3)), bad = shuffle(range(lo, hi).filter(v => more ? v < t : v > t));
      const vals = shuffle([...good, ...bad.slice(0, 7 - good.length), t]); R.push({ t, more, vals, need: good.length }); more = !more; }
    const prompt = 'แบบฝึกหัดเสริม: นักล่าบอลลูนตัวเลข! แตะบอลลูนตามคำสั่งให้ครบ';
    return { prompt, say: 'นักล่าบอลลูนตัวเลข แตะบอลลูนตามคำสั่งให้ครบ', __kind: 'balloonPop', __bp: R, __sig: 'balloonPop ' + R.map(r => r.t + (r.more ? '>' : '<')).join() + Math.random().toString(36).slice(2, 7),
      mount(bd, ctx) {
        const wrap = h('div', { class: 'cm1 bp1 ia' }), top = h('div', { class: 'cm1-top' }), order = h('div', { class: 'cm1-order rvl' }), dots = h('div', { class: 'cw1-dots' }), left = h('div', { class: 'bp1-left' });
        const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 760 440'); svg.setAttribute('class', 'bp1-sky');
        top.append(dots, order, left); wrap.append(top, svg); wrap.addEventListener('click', e => e.stopPropagation()); bd.append(wrap);
        const BG = p1Ink(`<defs><linearGradient id="bp1g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFEAFF"/><stop offset="1" stop-color="#F4FAFF"/></linearGradient></defs><rect width="760" height="440" rx="22" fill="url(#bp1g)"/>` + sk1Cloud(120, 80, .8) + sk1Cloud(560, 60, .7) + sk1Cloud(380, 170, .5) + `<g transform="translate(0 -80) scale(1.086 1)" opacity=".45">${sk1City()}</g>`);
        let k = 0, B = [], popped = 0, over = false, last = performance.now(); const COL = SK1_BCOL;
        function round() {
          const r = R[k]; popped = 0; dots.innerHTML = R.map((_, i) => `<i class="${i < k ? 'on' : i === k ? 'cur' : ''}"></i>`).join('');
          order.innerHTML = `แตะบอลลูนที่<b class="${r.more ? 'more' : 'less'}">${r.more ? 'มากกว่า' : 'น้อยกว่า'}</b><span class="cm1-num">${r.t}</span>`; left.textContent = `เหลืออีก ${r.need} ลูก`;
          B = r.vals.map((v, i) => ({ v, x: 60 + (i % 8) * 90 + rnd(-10, 10), y: 150 + ((i * 113) % 260) + Math.random() * 20, /* เริ่มเห็นทุกลูกบนจอ */ vy: (Math.random() < .5 ? -1 : 1) * (22 + Math.random() * 16), vx: (Math.random() < .5 ? -1 : 1) * (14 + Math.random() * 16), ph: Math.random() * 6, c: COL[i % COL.length], gone: false }));
          paint();
        }
        function paint() {
          svg.innerHTML = `<defs><clipPath id="bp1c"><rect width="760" height="440" rx="22"/></clipPath></defs><g clip-path="url(#bp1c)"><g class="bp1-bg">${BG}</g>` + B.map((b, i) => b.gone ? '' : `<g class="bp1-b" data-i="${i}" transform="translate(${(b.x + Math.sin(b.ph) * 14).toFixed(1)} ${b.y.toFixed(1)})"><rect x="-40" y="-122" width="80" height="126" fill="transparent"/>${sk1G(0, 0, .95, p1Ink(SK1_IT.balloon.d(b.c[1], b.c[2])))}<text x="0" y="-56" text-anchor="middle" font-size="40" font-weight="800" fill="#fff" stroke="${b.c[3]}" stroke-width="5" paint-order="stroke" style="font-family:var(--font-num)">${b.v}</text></g>`).join('') + `<g class="bp1-fx"></g></g>`;
        }
        function burst(x, y, good) { const fx = svg.querySelector('.bp1-fx'); const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'bp1-burst');
          g.innerHTML = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2, d = 46; return `<g style="--tx:${(Math.cos(a) * d).toFixed(1)}px;--ty:${(Math.sin(a) * d).toFixed(1)}px">${sk1P(Array.from({ length: 10 }, (_, j) => { const aa = -Math.PI / 2 + j * Math.PI / 5, rr = j % 2 ? 4 : 10; return [x + rr * Math.cos(aa), y + rr * Math.sin(aa)]; }), good ? pick(['#FFD23F', '#FF8FB8', '#7FB8F0', '#7DD3A8']) : '#C9C3D8', 'none', 0)}</g>`; }).join('');
          fx.append(g); setTimeout(() => g.remove(), 700); }
        svg.addEventListener('click', e => { e.stopPropagation(); if (over) return; const g = e.target.closest('.bp1-b'); if (!g) return; const i = +g.dataset.i, b = B[i], r = R[k], ok = r.more ? b.v > r.t : b.v < r.t;
          if (!ok) { g.classList.remove('bad'); void g.getBoundingClientRect(); g.classList.add('bad'); ctx.check(false, `${b.v} ${b.v === r.t ? 'เท่ากับ' : r.more ? 'น้อยกว่า' : 'มากกว่า'} ${r.t} หาบอลลูนที่${r.more ? 'มากกว่า' : 'น้อยกว่า'} ${r.t}`); return; }
          b.gone = true; popped++; sfx.pop && sfx.pop(popped + 2); burst(b.x + Math.sin(b.ph) * 14, b.y - 68, true); g.remove(); left.textContent = popped >= r.need ? 'ครบแล้ว!' : `เหลืออีก ${r.need - popped} ลูก`;
          if (popped >= r.need) { over = true; sfx.ok && sfx.ok(); setTimeout(() => { k++; if (k >= R.length) { ctx.check(true); return; } over = false; round(); }, 900); } });
        function tick(now) { if (!wrap.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now;
          if (!svg.__frozen) { B.forEach(b => { if (b.gone) return; b.x += b.vx * dt; b.y += b.vy * dt; b.ph += dt * 1.3; /* เด้งในกรอบ: ตัวบอลลูนสูง ~126 เหนือจุดวาง แกว่งซ้ายขวา ±14 */
              if (b.x < 58) { b.x = 58; b.vx = Math.abs(b.vx); } if (b.x > 702) { b.x = 702; b.vx = -Math.abs(b.vx); } if (b.y < 132) { b.y = 132; b.vy = Math.abs(b.vy); } if (b.y > 432) { b.y = 432; b.vy = -Math.abs(b.vy); } });
            svg.querySelectorAll('.bp1-b').forEach(g => { const b = B[+g.dataset.i]; g.setAttribute('transform', `translate(${(b.x + Math.sin(b.ph) * 14).toFixed(1)} ${b.y.toFixed(1)})`); }); }
          requestAnimationFrame(tick); }
        order.reveal = () => { over = true; svg.__frozen = true; const r = R[k]; B.forEach((b, i) => { if (b.gone) return; b.y = Math.min(Math.max(b.y, 130), 420); }); paint();
          svg.querySelectorAll('.bp1-b').forEach(g => { const b = B[+g.dataset.i]; g.classList.add((r.more ? b.v > r.t : b.v < r.t) ? 'right' : 'dim'); }); };
        wrap.__test = { R, now: () => k, B: () => B, freeze: v => { svg.__frozen = v; } };
        round(); requestAnimationFrame(t => { last = t; tick(t); });
      } };
  } });
