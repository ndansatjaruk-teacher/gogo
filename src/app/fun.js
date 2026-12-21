/* v505 (ผู้ใช้ขอ: เพิ่มลูกเล่น) — ตัวช่วยลูกเล่นที่ใช้ทั้งเกม (prefix fun)
   funCombo: ป้าย “ติดกัน ×N” · funPop: ตัวเลข/คำลอยขึ้นจากจุดหนึ่ง · funSpot: หน้าลงมือ “นักสืบหาที่ผิด” (ทีละการ์ด ใช้หน้าตาเดียวกับ rjdPick) */
const funPop = (host, text, cls = '') => { if (!host || !host.isConnected) return; const d = h('span', { class: 'fun-pop ' + cls, html: text }); host.append(d); setTimeout(() => d.remove(), 1300); };
const funX = t => String(t).replace(/^=\s*/, '\u0000').split(/\s=\s/).map(x => { const lead = x.startsWith('\u0000'), y = x.replace('\u0000', ''); let o; try { o = exprHTML(y); } catch (e) { o = y; } return (lead ? '= ' : '') + o; }).join(' = ');
const funBump = (el, c) => { if (!el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };

/* นักสืบหาที่ผิด: items = [{ q, lines: ['นิพจน์', '= …', '= …'], bad, fix, why }] — แตะบรรทัดที่ผิด */
function funSpot(cap, items) {
  const wrap = pgdWrap(), out = fNote2(), done = new Set(), miss = new Set(), box = h('div', { class: 'pg-sort rj1-box' }), cnt = h('div', { class: 'rj1-n' }), nx = h('button', { class: 'btn primary rj1-nx' }, 'คดีถัดไป ›');
  const dots = h('div', { class: 'rj1-dots' }, ...items.map(() => h('span', { class: 'rj1-dot' }))), combo = h('div', { class: 'rj1-combo' }), deck = h('div', { class: 'rj1-deck' }, box, combo); let cur = 0, streak = 0;
  const show = i => { cur = i; [...box.children].forEach((c, k) => { c.hidden = k !== i; if (k === i) funBump(c, 'in'); }); [...dots.children].forEach((d, k) => d.classList.toggle('cur', k === i));
    deck.dataset.left = Math.min(3, items.length - done.size - 1); cnt.textContent = `คดีที่ ${i + 1} จาก ${items.length}`; nx.style.visibility = 'hidden'; out.innerHTML = 'วิธีทำนี้มี<b>บรรทัดที่ผิด 1 บรรทัด</b> — แตะบรรทัดนั้น'; };
  items.forEach((it, i) => { const card = h('div', { class: 'pg-card rj1-card fun-case' }, h('div', { class: 'fun-q', html: it.q }), h('div', { class: 'rj1-stamp' }, 'เจอแล้ว!')), sol = h('div', { class: 'fun-sol' });
    it.lines.forEach((ln, j) => { const b = h('button', { class: 'btn fun-ln' + (j ? '' : ' first'), html: funX(ln), onclick: e => { e.stopPropagation(); if (done.has(i) || !j) return;
      if (j !== it.bad) { sfx.no(); miss.add(i); streak = 0; combo.className = 'rj1-combo'; b.classList.add('fine'); funBump(card, 'shake'); out.innerHTML = 'บรรทัดนี้<b>ถูกแล้ว</b> ✓ — ลองหาบรรทัดอื่น'; return; }
      done.add(i); card.classList.add('ok'); b.classList.add('bad'); b.after(h('div', { class: 'fun-fix', html: `แก้เป็น ${funX(it.fix)}` })); const d = dots.children[i]; d.classList.add(miss.has(i) ? 'ok' : 'star'); funBump(d, 'pop');
      if (!miss.has(i)) streak++; else streak = 0; if (streak >= 2) { combo.innerHTML = `ติดกัน <b>×${streak}</b>`; combo.className = 'rj1-combo'; funBump(combo, 'show'); }
      sfx.pop(done.size + 2 + streak); out.innerHTML = `จับได้แล้ว ✓ ${it.why}`;
      if (done.size === items.length) { setTimeout(() => sfx.win(), 250); const first = items.length - miss.size, st = first === items.length ? 3 : first >= items.length - 1 ? 2 : 1;
        nx.replaceWith(h('div', { class: 'rj1-end', html: `<div class="rj1-stars">${[0, 1, 2].map(k => `<i class="${k < st ? 'on' : ''}" style="animation-delay:${k * .18}s">★</i>`).join('')}</div><span><b>ปิดคดีครบ ${items.length} คดี!</b><br>จับได้ตั้งแต่ครั้งแรก ${first} คดี</span>` })); teachDone(wrap); }
      else nx.style.visibility = ''; } }); sol.append(b); });
    card.append(sol); box.append(card); });
  nx.onclick = e => { e.stopPropagation(); const n = items.findIndex((_, k) => k > cur && !done.has(k)); if (n >= 0) { sfx.page(); show(n); } };
  wrap.append(h('div', { class: 'cap', html: cap }), h('div', { class: 'rj1' }, h('div', { class: 'rj1-r' }, h('div', { class: 'rj1-top' }, cnt, dots), deck, nx)), out); show(0); return wrap; }

/* ป.4 บทที่ 4 ด่าน 477 (ระคน มีและไม่มีวงเล็บ): หน้าลงมือ “นักสืบหาที่ผิด” ก่อนลองทำ */
const FUN_SPOT_477 = [
  { q: 'หาผลลัพธ์ 400 − (125 + 75)', lines: ['400 − (125 + 75)', '= 275 + 75', '= 350'], bad: 1, fix: '= 400 − 200 = 200', why: 'ต้องทำ<b>ในวงเล็บก่อน</b>: 125 + 75 = 200' },
  { q: 'หาผลลัพธ์ 36 + 12 ÷ 4', lines: ['36 + 12 ÷ 4', '= 48 ÷ 4', '= 12'], bad: 1, fix: '= 36 + 3 = 39', why: '<b>หารก่อนบวก</b>: 12 ÷ 4 = 3' },
  { q: 'หาผลลัพธ์ 500 − 120 − 80', lines: ['500 − 120 − 80', '= 500 − 40', '= 460'], bad: 1, fix: '= 380 − 80 = 300', why: 'ลบ<b>จากซ้ายไปขวา</b> ห้ามเอา 120 − 80 ก่อน' },
  { q: 'หาผลลัพธ์ (18 + 6) × 5', lines: ['(18 + 6) × 5', '= 24 × 5', '= 100'], bad: 2, fix: '= 120', why: 'ลำดับถูกแล้ว แต่<b>คูณผิด</b>: 24 × 5 = 120' },
  { q: 'หาผลลัพธ์ 72 ÷ 8 × 3', lines: ['72 ÷ 8 × 3', '= 72 ÷ 24', '= 3'], bad: 1, fix: '= 9 × 3 = 27', why: 'คูณหาร<b>จากซ้ายไปขวา</b>: 72 ÷ 8 = 9 ก่อน' }];
const FUN_SPOT_1451 = [
  { q: 'หาผลลัพธ์ 4.6 + 2.75', lines: ['4.6 + 2.75', '= 0.46 + 2.75', '= 3.21'], bad: 1, fix: '= 4.60 + 2.75 = 7.35', why: '4.6 = <b>4.60</b> เติม 0 ข้างหลัง ไม่ใช่เลื่อนจุด' },
  { q: 'หาผลลัพธ์ 8 − 2.35', lines: ['8 − 2.35', '= 8.00 − 2.35', '= 6.35'], bad: 2, fix: '= 5.65', why: '8.00 − 2.35 ต้อง<b>กระจาย</b> ได้ 5.65' },
  { q: 'หาผลลัพธ์ 0.4 + 0.08', lines: ['0.4 + 0.08', '= 0.40 + 0.08', '= 0.12'], bad: 2, fix: '= 0.48', why: '<b>จุดตรงจุด</b>: 40 ส่วนร้อย + 8 ส่วนร้อย = 48 ส่วนร้อย' },
  { q: 'หาผลลัพธ์ 12.5 − 3.75', lines: ['12.5 − 3.75', '= 12.50 − 3.75', '= 9.25'], bad: 2, fix: '= 8.75', why: 'หลักส่วนร้อย 0 − 5 ลบไม่ได้ ต้อง<b>กระจาย</b> ห้ามเอา 5 − 0' },
  { q: 'หาผลลัพธ์ 5.25 + 1.8', lines: ['5.25 + 1.8', '= 5.25 + 1.08', '= 6.33'], bad: 1, fix: '= 5.25 + 1.80 = 7.05', why: '1.8 = <b>1.80</b> ไม่ใช่ 1.08' }];
const FUN_SPOT_508 = [
  { q: 'หาผลลัพธ์ 1/2 + 1/3', lines: ['1/2 + 1/3', '= 2/5'], bad: 1, fix: '= 3/6 + 2/6 = 5/6', why: '<b>ห้ามบวกตัวส่วน</b> ทำตัวส่วนให้เท่ากันก่อน' },
  { q: 'หาผลลัพธ์ 3/4 − 1/6', lines: ['3/4 − 1/6', '= 9/12 − 2/12', '= 7/24'], bad: 2, fix: '= 7/12', why: 'ตัวส่วนเท่ากันแล้ว ลบ<b>เฉพาะตัวเศษ</b> ตัวส่วนคงเดิม' },
  { q: 'หาผลลัพธ์ 2/3 + 1/6', lines: ['2/3 + 1/6', '= 2/6 + 1/6', '= 3/6'], bad: 1, fix: '= 4/6 + 1/6 = 5/6', why: '2/3 = 4/6 ต้อง<b>คูณทั้งเศษและส่วน</b>ด้วย 2' },
  { q: 'หาผลลัพธ์ 1/4 + 3/8', lines: ['1/4 + 3/8', '= 2/8 + 3/8', '= 5/16'], bad: 2, fix: '= 5/8', why: 'ตัวส่วนเท่ากันแล้ว บวก<b>เฉพาะตัวเศษ</b>' },
  { q: 'หาผลลัพธ์ 7/10 − 2/5', lines: ['7/10 − 2/5', '= 7/10 − 2/10', '= 5/10'], bad: 1, fix: '= 7/10 − 4/10 = 3/10', why: '2/5 = <b>4/10</b> (คูณทั้งเศษและส่วนด้วย 2)' }];
const FUN_SPOT_2612 = [
  { q: 'แก้สมการ 5x − 2 = 2x + 10', lines: ['5x − 2 = 2x + 10', '5x − 2x = 10 − 2', '3x = 8'], bad: 1, fix: '5x − 2x = 10 + 2', why: 'ย้าย −2 ข้ามข้าง ต้อง<b>เปลี่ยนเป็น +2</b> (บวก 2 ทั้งสองข้าง)' },
  { q: 'แก้สมการ 3x + 4 = x + 12', lines: ['3x + 4 = x + 12', '3x − x = 12 − 4', '2x = 8', 'x = 16'], bad: 3, fix: 'x = 4', why: '2x = 8 ต้อง<b>หารด้วย 2</b> ทั้งสองข้าง ไม่ใช่คูณ' },
  { q: 'แก้สมการ 7x = 4x + 9', lines: ['7x = 4x + 9', '7x + 4x = 9', '11x = 9'], bad: 1, fix: '7x − 4x = 9 ได้ 3x = 9', why: 'ย้าย 4x ข้ามข้าง ต้อง<b>เปลี่ยนเป็น −4x</b>' },
  { q: 'แก้สมการ 6x − 5 = 2x + 7', lines: ['6x − 5 = 2x + 7', '4x − 5 = 7', '4x = 2'], bad: 2, fix: '4x = 12', why: '<b>บวก 5 ทั้งสองข้าง</b>: 7 + 5 = 12' },
  { q: 'แก้สมการ 2x + 9 = 5x', lines: ['2x + 9 = 5x', '9 = 7x'], bad: 1, fix: '9 = 3x ได้ x = 3', why: '<b>ลบ 2x ทั้งสองข้าง</b>: 5x − 2x = 3x' }];
const funAddSpot = (id, cap, items) => { const L = typeof LESSONS !== 'undefined' && LESSONS.find(x => x.id === id); if (!L || !L.teach) return; const k = L.teach.findIndex(s => /ลองทำ/.test(s.t || ''));
  L.teach.splice(k < 0 ? L.teach.length : k, 0, T('<b>ลงมือเอง</b> — นักสืบหาที่ผิด', 'ลงมือเอง นักสืบหาที่ผิด', el => el.append(funSpot(cap, items)))); };
funAddSpot(477, 'นักสืบตรวจการบ้าน — วิธีทำแต่ละข้อ<b>ผิด 1 บรรทัด</b>', FUN_SPOT_477);
funAddSpot(1451, 'นักสืบตรวจการบ้าน — บวกลบทศนิยม<b>ผิด 1 บรรทัด</b>', FUN_SPOT_1451);
funAddSpot(508, 'นักสืบตรวจการบ้าน — บวกลบเศษส่วน<b>ผิด 1 บรรทัด</b>', FUN_SPOT_508);
funAddSpot(2612, 'นักสืบตรวจการบ้าน — แก้สมการ<b>ผิด 1 บรรทัด</b>', FUN_SPOT_2612);
