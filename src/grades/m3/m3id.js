/* =========================================================
   ม.3 บทที่ 1 อสมการเชิงเส้นตัวแปรเดียว — หน้าสอน (v342 · ผู้ใช้ขอ) × prefix iqd · วางท้าย order.txt
   ลงมือเอง (ผู้ใช้เน้นด่าน 8–10 และ 13 ให้เข้าใจธรรมชาติของอสมการ ไม่ใช่แค่ย้ายข้าง):
   ① iqdCmp   แตะจำนวนที่มากกว่าบนเส้นจำนวน
   ② iqdLine  สร้างเส้นจำนวนเอง: แตะจุดแบ่ง → เลือกจุดโปร่ง/ทึบ → เลือกทิศทาง
   ③ iqdRead  อ่านเส้นจำนวน แล้วแตะอสมการที่ตรงกัน
   ④ iqdFlip  คูณสองจำนวนด้วย −1 / −2 / 2 แล้วดูจุดเคลื่อนข้ามศูนย์ ลำดับสลับ → ต้องกลับเครื่องหมาย (ด่าน 13)
   ⑤ iqdTest  แตะลองแทนค่าทีละจำนวน เห็นจริง/เท็จบนเส้นจำนวน แล้วเผยว่าคำตอบเป็นช่วง (รวมทศนิยม)
   ⑥ iqdSolve เลือกขั้นตอนถัดไปในการแก้อสมการ (ตัวเลือกผิด = ข้อผิดพลาดที่พบบ่อย พร้อมเหตุผล)
   ========================================================= */
const iqdT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const iqdTags = n => h('div', { class: 'tg-mis' }, ...Array.from({ length: n }, (_, i) => h('span', { class: 'tg-mi', html: `ข้อ ${i + 1}` })));
const iqdSvg = (inner, W = 460, H = 96) => `<svg viewBox="0 0 ${W} ${H}" class="tg-scene iq-nl" aria-hidden="true">${inner}</svg>`;
const iqdBtn = (cls, html, on, data = {}) => h('button', { class: 'btn pnd-tile ' + cls, html, ...data, onclick: e => { e.stopPropagation(); on(e.currentTarget); } });

/* ---------- ① เปรียบเทียบบนเส้นจำนวน ---------- */
function iqdCmp(rounds) {
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), fig = h('div', { class: 'tg-board iqd-fig' }), row = h('div', { class: 'cy-tabs ia' }), tag = iqdTags(rounds.length); let r = 0, lock = false;
  const play = () => { const [a, b] = rounds[r], big = Math.max(a, b), sm = Math.min(a, b); lock = false; cap.innerHTML = `แตะจำนวนที่<b>มากกว่า</b> (ข้อ ${r + 1}/${rounds.length})`;
    fig.innerHTML = iqdSvg(iqNLs({ lo: -8, hi: 3, y: 56, pts: [{ v: a, t: pnNum(a), col: IQC.b }, { v: b, t: pnNum(b), col: IQC.ray }] }));
    out.innerHTML = 'บนเส้นจำนวน ยิ่งไปทางขวายิ่งมาก';
    row.replaceChildren(...[a, b].map(v => iqdBtn('iqd-c', pnNum(v), bt => { if (lock || bt.disabled) return;
      if (v !== big) { bt.disabled = true; sfx.no(); out.innerHTML = `${pnNum(v)} อยู่ทางซ้ายของ ${pnNum(big)} จึง<b>น้อยกว่า</b>`; return; }
      lock = true; bt.classList.add('ok'); tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = `${pnNum(big)} อยู่ทางขวา จึงมากกว่า: <b>${pnNum(big)} &gt; ${pnNum(sm)}</b>${big < 0 ? ' (จำนวนลบที่ใกล้ศูนย์กว่ามีค่ามากกว่า)' : ''}`;
      if (++r < rounds.length) setTimeout(play, 1900); else teachDone(wrap); }, { 'data-v': v }))); };
  wrap.append(cap, tag, fig, row, out); play(); return wrap; }

/* ---------- ② สร้างเส้นจำนวนเอง ---------- */
function iqdLine(rounds, lo = -6, hi = 6) {
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), fig = h('div', { class: 'tg-board iqd-fig' }), row = h('div', { class: 'cy-tabs ia' }), tag = iqdTags(rounds.length); let r = 0;
  const o = { lo, hi, y: 60 };
  const draw = (extra = '', taps = false) => { fig.innerHTML = iqdSvg(iqNLs(o) + extra + (taps ? Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map(v => `<rect class="iqd-tk ia" data-v="${v}" x="${iqX0(o, v) - 14}" y="20" width="28" height="74" fill="transparent"/>`).join('') : ''));
    if (taps) fig.querySelectorAll('.iqd-tk').forEach(t => t.onclick = e => { e.stopPropagation(); pickTick(+t.dataset.v); }); };
  let st = 0, pickTick = () => { };
  const play = () => { const { op, a, txt } = rounds[r], show = txt || iqX(op, a); st = 0; wrap.dataset.ans = JSON.stringify({ a, dot: iqClosed(op) ? 'c' : 'o', dir: iqRight(op) ? 'r' : 'l' });
    cap.innerHTML = `แสดง <b>${iqNw(show)}</b> บนเส้นจำนวน (ข้อ ${r + 1}/${rounds.length})`; out.innerHTML = 'ขั้นที่ 1: แตะจำนวนที่เป็น<b>จุดแบ่ง</b>บนเส้นจำนวน'; row.replaceChildren(); draw('', true);
    const ring = `<circle cx="${iqX0(o, a)}" cy="44" r="8.5" fill="#fff" stroke="#B7AED3" stroke-width="3" stroke-dasharray="4 3"/>`;
    pickTick = v => { if (st !== 0) return; if (v !== a) { sfx.no(); out.innerHTML = `${pnNum(v)} ยังไม่ใช่ — จุดแบ่งคือจำนวนที่อยู่ในอสมการ`; return; }
      st = 1; sfx.pop(3); draw(ring); out.innerHTML = `จุดแบ่งคือ ${pnNum(a)} ✓ ขั้นที่ 2: ${pnNum(a)} เป็นคำตอบด้วยหรือไม่`;
      row.replaceChildren(...[['o', 'จุดโปร่ง ○ ไม่รวม'], ['c', 'จุดทึบ ● รวมด้วย']].map(([k, t]) => iqdBtn('iqd-ch', t, bt => { if (st !== 1 || bt.disabled) return; const ok = k === (iqClosed(op) ? 'c' : 'o');
        if (!ok) { bt.disabled = true; sfx.no(); out.innerHTML = iqClosed(op) ? `${iqS(op)} มี “หรือเท่ากับ” จึงรวม ${pnNum(a)} ด้วย` : `${iqS(op)} ไม่มี “เท่ากับ” แทนค่า ${pnNum(a)} แล้วเป็นเท็จ`; return; }
        st = 2; sfx.pop(4); draw(`<circle cx="${iqX0(o, a)}" cy="44" r="8.5" fill="${iqClosed(op) ? IQC.ray : '#fff'}" stroke="${IQC.ray}" stroke-width="3.5"/>`); out.innerHTML = `${iqClosed(op) ? 'จุดทึบ' : 'จุดโปร่ง'} ✓ ขั้นที่ 3: คำตอบอยู่ทางใด`;
        row.replaceChildren(...[['l', '← ไปทางซ้าย (น้อยกว่า)'], ['r', 'ไปทางขวา (มากกว่า) →']].map(([d, t2]) => iqdBtn('iqd-dir', t2, b2 => { if (st !== 2 || b2.disabled) return; const ok2 = d === (iqRight(op) ? 'r' : 'l');
          if (!ok2) { b2.disabled = true; sfx.no(); out.innerHTML = `ลองแทนค่า: ${pnNum(a + (d === 'r' ? 2 : -2))} เป็นคำตอบของ ${iqNw(show)} หรือไม่`; return; }
          st = 3; o.rays = [{ a, op }]; draw(); delete o.rays; tag.children[r].classList.add('ok'); sfx.ok(); row.replaceChildren();
          out.innerHTML = `<b>${iqNw(show)}</b>: ${iqDesc(op, a)} ✓` + (txt ? ` (${iqNw(txt)} อ่านจากขวาไปซ้ายคือ ${iqNw(iqX(op, a))})` : '');
          if (++r < rounds.length) setTimeout(play, 2400); else teachDone(wrap); }, { 'data-k': d }))); }, { 'data-k': k }))); }; };
  wrap.append(cap, tag, row, fig, out); play(); return wrap; }

/* ---------- ③ อ่านเส้นจำนวน ---------- */
function iqdRead(rounds, lo = -6, hi = 6) {
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), fig = h('div', { class: 'tg-board iqd-fig' }), row = h('div', { class: 'cy-tabs ia' }), tag = iqdTags(rounds.length); let r = 0, lock = false;
  const play = () => { const { op, a } = rounds[r]; lock = false; cap.innerHTML = `เส้นจำนวนนี้แทนอสมการใด (ข้อ ${r + 1}/${rounds.length})`;
    fig.innerHTML = iqdSvg(iqNLs({ lo, hi, y: 60, rays: [{ a, op }] })); out.innerHTML = 'ดู 2 อย่าง: จุดโปร่งหรือทึบ และลูกศรไปทางไหน';
    row.replaceChildren(...['<', '<=', '>', '>='].map(k => iqdBtn('iqd-sym', iqX(k, a), bt => { if (lock || bt.disabled) return;
      if (k !== op) { bt.disabled = true; sfx.no(); out.innerHTML = iqClosed(k) !== iqClosed(op) ? `ดูจุดอีกครั้ง: จุด${iqClosed(op) ? 'ทึบ = รวม (มีเท่ากับ)' : 'โปร่ง = ไม่รวม (ไม่มีเท่ากับ)'}` : `ดูลูกศรอีกครั้ง: ไปทาง${iqRight(op) ? 'ขวา = มากกว่า' : 'ซ้าย = น้อยกว่า'}`; return; }
      lock = true; bt.classList.add('ok'); tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = `${iqDesc(op, a)} → <b>${iqNw(iqX(op, a))}</b> ✓`;
      if (++r < rounds.length) setTimeout(play, 2000); else teachDone(wrap); }, { 'data-op': k }))); };
  wrap.append(cap, tag, row, fig, out); play(); return wrap; }

/* ---------- ④ ทำไมคูณจำนวนลบแล้วต้องกลับเครื่องหมาย ---------- */
function iqdFlip(rounds) {
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), fig = h('div', { class: 'tg-board iqd-fig' }), row = h('div', { class: 'cy-tabs ia' }), tag = iqdTags(rounds.length); let r = 0, lock = false;
  const o = { lo: -10, hi: 10, y: 72, H: 110 };
  const draw = (p, q, ghost) => { let s = iqNLs({ ...o, pts: [{ v: p, t: 'A', col: IQC.b }, { v: q, t: 'B', col: IQC.ray }] });
    if (ghost) s = `<line x1="${iqX0(o, 0)}" y1="28" x2="${iqX0(o, 0)}" y2="${o.y + 8}" stroke="#8E86B0" stroke-width="2" stroke-dasharray="5 4"/>` + iqdT(iqX0(o, 0), 20, 'กระจกที่ 0', '#8E86B0', 'r4d-sm') + s;
    fig.innerHTML = iqdSvg(s, 460, o.H); };
  const play = () => { const { p, q, k } = rounds[r]; lock = false; wrap.dataset.ans = k * p < k * q ? '<' : '>';
    cap.innerHTML = `A = ${pnNum(p)}, B = ${pnNum(q)} และ <b>${pnNum(p)} &lt; ${pnNum(q)}</b> (ข้อ ${r + 1}/${rounds.length})`; draw(p, q, k < 0);
    out.innerHTML = `A อยู่ทางซ้ายของ B — แตะปุ่มเพื่อคูณทั้งสองจำนวนด้วย ${pnNum(k)}`;
    row.replaceChildren(iqdBtn('iqd-go', `คูณทั้งสองข้างด้วย ${pnNum(k)}`, bt => { if (lock || bt.disabled) return; bt.disabled = true; sfx.pop(3); const t0 = performance.now(), D = 900;
      const step = now => { const u = Math.min(1, (now - t0) / D), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; draw(p + (k * p - p) * e, q + (k * q - q) * e, k < 0); if (u < 1) requestAnimationFrame(step); else ask(); };
      requestAnimationFrame(step); }));
    const ask = () => { draw(k * p, k * q, k < 0); out.innerHTML = `ตอนนี้ A = ${pnNum(k * p)}, B = ${pnNum(k * q)} ${k < 0 ? '— ดูว่าตอนนี้ใครอยู่ทางขวา' : '— ใครอยู่ทางขวา'}`;
      cap.innerHTML = `${pnNum(p)} &lt; ${pnNum(q)} คูณด้วย ${pnNum(k)}: <b>${pnNum(k * p)} □ ${pnNum(k * q)}</b> เติมเครื่องหมาย`;
      row.replaceChildren(...['<', '>'].map(s => iqdBtn('iqd-sym', iqS(s), b2 => { if (lock || b2.disabled) return; const ok = s === (k * p < k * q ? '<' : '>');
        if (!ok) { b2.disabled = true; sfx.no(); out.innerHTML = `ดูเส้นจำนวน: ${pnNum(Math.max(k * p, k * q))} อยู่ทางขวา จึงมากกว่า`; return; }
        lock = true; b2.classList.add('ok'); tag.children[r].classList.add('ok'); sfx.ok();
        out.innerHTML = k < 0 ? `คูณด้วยจำนวนลบ = สะท้อนข้ามศูนย์ ซ้ายขวาสลับกัน: <b>${pnNum(k * p)} &gt; ${pnNum(k * q)}</b> เครื่องหมาย<b>กลับ</b>` : `คูณด้วยจำนวนบวก = ยืดออก ลำดับเหมือนเดิม: <b>${pnNum(k * p)} &lt; ${pnNum(k * q)}</b> เครื่องหมาย<b>ไม่เปลี่ยน</b>`;
        if (++r < rounds.length) setTimeout(play, 2800); else teachDone(wrap); }, { 'data-op': s }))); }; };
  wrap.append(cap, tag, row, fig, out); play(); return wrap; }

/* ---------- ⑤ ลองแทนค่า เห็นจริง/เท็จบนเส้นจำนวน แล้วเผยช่วงคำตอบ ---------- */
const iqdSub = (a, b, v) => (a === 1 ? pnNum(v) : a === -1 ? `−(${pnNum(v)})` : `${pnNum(a)}(${pnNum(v)})`) + (b ? iqPM(b) : '');
function iqdTest(o) {
  const { a, b, op, c, cands, lo = -2, hi = 6 } = o, wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), fig = h('div', { class: 'tg-board iqd-fig' }), row = h('div', { class: 'cy-tabs ia' }), log = h('div', { class: 'fcd-log iqd-log' }), done = [];
  const txt = `${iqE(a, b)} ${iqS(op)} ${pnNum(c)}`, bnd = (c - b) / a, sop = a < 0 ? IQF[op] : op, L = { lo, hi, y: 60 };
  const draw = fin => fig.innerHTML = iqdSvg(iqNLs({ ...L, rays: fin ? [{ a: bnd, op: sop, col: '#F3A6C0' }] : [], pts: done.map(([v, ok]) => ({ v, t: done.some(([w]) => w !== v && Math.abs(w - v) < .3) ? '' : ok ? '✓' : '✗', col: ok ? IQC.ok : IQC.no })) }));
  cap.innerHTML = o.cap || `แตะลองแทนค่าใน <b>${iqNw(txt)}</b> ให้ครบทุกจำนวน`; out.innerHTML = 'จำนวนที่ทำให้เป็นจริง = คำตอบ (จุดเขียว)'; draw();
  row.replaceChildren(...cands.map(v => iqdBtn('iqd-c', pnNum(v), bt => { if (bt.disabled) return; bt.disabled = true; const lv = a * v + b, ok = iqHold(Math.round(lv * 1000) / 1000, op, c); done.push([v, ok]); bt.classList.add(ok ? 'ok' : 'no'); ok ? sfx.pop(done.length + 2) : sfx.no();
    log.prepend(h('div', { class: 'fcd-row' + (ok ? ' ok' : ''), html: `x = ${pnNum(v)}: ${iqNw(iqdSub(a, b, v))}${a === 1 && !b ? '' : ' = ' + pnNum(Math.round(lv * 1000) / 1000)} ${iqS(op)} ${pnNum(c)} ${ok ? '✓ จริง' : '✗ เท็จ'}` }));
    draw(); out.innerHTML = ok ? `${pnNum(v)} เป็นคำตอบ` : `${pnNum(v)} ไม่เป็นคำตอบ`;
    if (done.length === cands.length) { draw(true); sfx.ok(); out.innerHTML = o.fin || `คำตอบไม่ได้มีแค่จำนวนที่ลอง: ทุกจำนวนที่ <b>${iqNw(iqX(sop, bnd))}</b> เป็นคำตอบ (ส่วนที่ระบาย)`; teachDone(wrap); } }, { 'data-v': v })));
  wrap.append(cap, row, fig, log, out); return wrap; }

/* ---------- ⑥ เลือกขั้นตอนถัดไป ----------
   rounds: [{ q, steps: [{ ch: [[ข้อความ, เหตุผลถ้าผิด], …] (ตัวแรกถูก), res }] }] */
function iqdSolve(rounds) {
  const wrap = pgdWrap(), out = fNote2(), cap = h('div', { class: 'cap' }), lines = h('div', { class: 'iqd-lines' }), row = h('div', { class: 'iqd-ops ia' }), tag = iqdTags(rounds.length); let r = 0;
  const play = () => { const R = rounds[r]; let s = 0; cap.innerHTML = `แก้อสมการ <b>${iqNw(R.q)}</b>: แตะขั้นตอนถัดไปที่ถูกต้อง (ข้อ ${r + 1}/${rounds.length})`;
    lines.replaceChildren(h('div', { class: 'iqd-ln', html: iqNw(R.q) }));
    const ask = () => { const St = R.steps[s], k = (r + s) % St.ch.length, ch = [...St.ch.slice(1, 1 + k), St.ch[0], ...St.ch.slice(1 + k)];
      out.innerHTML = St.hint || 'เลือกสิ่งที่ทำกับทั้งสองข้าง';
      row.replaceChildren(...ch.map(([t, why]) => iqdBtn('iqd-op', t, bt => { if (bt.disabled) return; bt.disabled = true;
        if (why) { bt.classList.add('no'); sfx.no(); out.innerHTML = why; return; }
        sfx.pop(s + 3); lines.append(h('div', { class: 'iqd-ln', html: `${iqNw(St.res)}<span class="iqd-w">${t}</span>` }));
        if (++s < R.steps.length) return ask();
        row.replaceChildren(); lines.lastChild.classList.add('fin'); tag.children[r].classList.add('ok'); sfx.ok(); out.innerHTML = R.fin || `ได้คำตอบ <b>${iqNw(St.res)}</b> ✓`;
        if (++r < rounds.length) setTimeout(play, 2600); else teachDone(wrap); }))); };
    ask(); };
  wrap.append(cap, tag, lines, row, out); play(); return wrap; }

/* ---------- กระดานภาพ ---------- */
const iqdNLb = (o, dy = 0) => `<g transform="translate(0 ${dy})">${iqNLs({ W: 420, ...o })}</g>`;

/* =========================================================
   หน้าสอนแต่ละด่าน
   ========================================================= */
const IQD_TEACH = {
  3101: L => [
    h6dB('เปรียบเทียบบนเส้นจำนวน', [[iqdNLb({ lo: -5, hi: 5, y: 40, pts: [{ v: -4, t: '−4', col: IQC.b }, { v: -1, t: '−1', col: IQC.ray }] }), 'ยิ่งไปทางขวา ยิ่งมาก'], [iqdT(210, 110, '−1 อยู่ทางขวาของ −4 จึง −1 &gt; −4', H6C.p), 'จำนวนลบ: ใกล้ศูนย์กว่า มากกว่า'], [iqdT(210, 150, 'จำนวนลบ &lt; 0 &lt; จำนวนบวก', H6C.g, 'r4d-big'), 'ศูนย์อยู่ตรงกลาง']], 'ขวามากกว่าซ้าย', { W: 420, H: 170 }),
    h6dOld('แตะจำนวนที่มากกว่า', el => el.append(iqdCmp([[-7, -3], [-2, 1], [-4.5, -4]]))),
    pgdTry(L, 'เปรียบเทียบจำนวน', 3)],
  3102: L => [
    h6dB('สัญลักษณ์การไม่เท่ากัน', [[iqdT(210, 34, '&lt; น้อยกว่า เช่น 3 &lt; 5', H6C.b), 'ปากเปิดหาจำนวนที่มากกว่า'], [iqdT(210, 70, '&gt; มากกว่า เช่น 5 &gt; 3', H6C.p), ''], [iqdT(210, 106, '≤ น้อยกว่าหรือเท่ากับ เช่น 4 ≤ 4', H6C.g), 'มีขีดล่าง = มี “หรือเท่ากับ”'], [iqdT(210, 142, '≥ มากกว่าหรือเท่ากับ เช่น 7 ≥ 2', H6C.o), ''], [iqdT(210, 178, '≠ ไม่เท่ากับ เช่น x ≠ 1', H6C.v), 'ทุกจำนวนยกเว้นค่านั้น']], 'ห้าสัญลักษณ์ของอสมการ', { W: 420, H: 196 }),
    h6dOld('เติมเครื่องหมาย', el => el.append(rjdPick('เติมเครื่องหมายในช่อง □ ให้ถูกต้อง', [['−5 □ −2', 0], ['4 □ −9', 1], ['−1 □ −1', 2], ['0 □ −3', 1], ['−8 □ 2', 0], ['2.5 □ 2.5', 2]], ['<', '>', '='], i => ['−5 อยู่ทางซ้ายของ −2', '4 เป็นบวก มากกว่าจำนวนลบ', 'เท่ากัน', 'ศูนย์มากกว่าจำนวนลบ', 'จำนวนลบน้อยกว่าจำนวนบวก', 'เท่ากัน'][i]))),
    pgdTry(L, 'สัญลักษณ์', 3)],
  3103: L => [
    h6dB('สมการกับอสมการ', [[`<g stroke="${H6C.ink}" stroke-width="3" fill="none"><line x1="100" y1="80" x2="100" y2="40"/><line x1="40" y1="40" x2="160" y2="40"/><line x1="300" y1="80" x2="300" y2="40"/><line x1="240" y1="54" x2="360" y2="26"/></g>` + iqdT(100, 30, 'x + 2 = 5', H6C.b) + iqdT(300, 18, 'x + 2 &gt; 5', H6C.p), 'ตาชั่งเท่ากัน กับ ตาชั่งเอียง'], [iqdT(100, 112, 'สมการ: คำตอบเดียว x = 3', H6C.b, 'r4d-sm') + iqdT(300, 112, 'อสมการ: x = 4, 5, 3.5, …', H6C.p, 'r4d-sm'), 'อสมการมีคำตอบมากมาย'], [iqdT(200, 156, 'อสมการ = ประโยคที่ใช้ &lt;, &gt;, ≤, ≥ หรือ ≠', H6C.g), 'แปลประโยค: “มากกว่า” → &gt;']], 'สมการใช้ = อสมการใช้เครื่องหมายไม่เท่ากัน', { W: 400, H: 176 }),
    h6dOld('สมการหรืออสมการ', el => el.append(rjdPick('แต่ละข้อเป็นสมการ อสมการ หรือไม่ใช่ทั้งสอง', [['x + 3 = 8', 0], ['2x &lt; 10', 1], ['3 + 4 ≠ 8', 1], ['5 − x = 1', 0], ['x ≥ −2', 1], ['4x − 1', 2]], ['สมการ', 'อสมการ', 'ไม่ใช่ทั้งสอง'], i => ['ใช้ =', 'ใช้ &lt;', 'ใช้ ≠ (ไม่มีตัวแปรก็เป็นอสมการได้)', 'ใช้ =', 'ใช้ ≥', 'เป็นแค่นิพจน์ ไม่มีเครื่องหมายเปรียบเทียบ'][i]))),
    pgdTry(L, 'ความหมาย', 4)],
  3104: L => [
    h6dB('อสมการเชิงเส้นตัวแปรเดียว', [[iqdT(210, 40, '3x − 5 &gt; 7', H6C.b, 'r4d-big'), 'ตัวแปร x ตัวเดียว'], [iqdT(210, 86, 'x มีเลขชี้กำลังเป็น 1', H6C.g), 'เชิงเส้น = กำลังหนึ่ง'], [iqdT(210, 130, 'ไม่ใช่: x² &lt; 9 ,  x + y &gt; 2 ,  5/x &gt; 1', H6C.o, 'r4d-sm'), 'กำลังสอง สองตัวแปร x ในตัวส่วน']], 'ตัวแปรเดียว กำลังหนึ่ง', { W: 420, H: 150 }),
    h6dOld('ใช่หรือไม่ใช่', el => el.append(rjdPick('แต่ละข้อเป็นอสมการเชิงเส้นตัวแปรเดียวหรือไม่', [['3x − 5 &gt; 7', 0], ['x² ≤ 9', 1], ['2(x + 1) ≥ x', 0], ['x + y &lt; 4', 1], ['0.5x ≠ 3', 0], ['5/x &gt; 1', 1]], ['ใช่', 'ไม่ใช่'], i => ['ตัวแปรเดียว กำลังหนึ่ง', 'x ยกกำลังสอง', 'กระจายแล้ว x ยังกำลังหนึ่ง', 'มีสองตัวแปร', 'สัมประสิทธิ์เป็นทศนิยมได้', 'x อยู่ในตัวส่วน'][i]))),
    pgdTry(L, 'เชิงเส้นตัวแปรเดียว', 4)],
  3105: L => [
    h6dB('คำตอบของอสมการ', [[iqdT(210, 40, 'x &gt; 2', H6C.ink, 'r4d-big'), ''], [iqdT(210, 84, 'x = 5: 5 &gt; 2 จริง → เป็นคำตอบ', H6C.g), 'แทนค่าแล้วเป็นจริง'], [iqdT(210, 124, 'x = 2: 2 &gt; 2 เท็จ → ไม่เป็นคำตอบ', H6C.o), 'แทนค่าแล้วเป็นเท็จ'], [iqdT(210, 164, 'คำตอบ = ทุกจำนวนที่ทำให้อสมการเป็นจริง', H6C.p), '']], 'แทนค่าแล้วจริง = คำตอบ', { W: 420, H: 184 }),
    h6dOld('แตะลองแทนค่า', el => el.append(iqdTest({ a: 1, b: 0, op: '>', c: 2, cands: [0, 1, 2, 3, 4, 2.5] }))),
    pgdTry(L, 'คำตอบคืออะไร', 3)],
  3106: L => [
    pgdShow('ตรวจคำตอบ', { W: 360, H: 80, fig: iqdT(180, 48, '3x − 5 ≥ 7', H6C.ink, 'r4d-big'), q: 'x = 4 เป็นคำตอบของ 3x − 5 ≥ 7 หรือไม่',
      steps: [{ w: 'แทน x = 4: 3(4) − 5 = 7', n: 'แทนค่าแล้วคำนวณก่อน' }, { w: '7 ≥ 7 เป็นจริง', n: 'เท่ากันก็จริงสำหรับ ≥' }, { w: 'x = 4 เป็นคำตอบ', n: '', ans: 1 }], fin: 'แทนค่า → คำนวณ → ดูว่าจริงหรือเท็จ', say: 'เอ็กซ์เท่ากับสี่เป็นคำตอบ' }),
    h6dOld('ตรวจทีละจำนวน', el => el.append(iqdTest({ a: 2, b: -1, op: '>=', c: 5, cands: [-1, 0, 2, 3, 4, 5] }))),
    pgdTry(L, 'ตรวจคำตอบ', 4)],
  3107: L => [
    h6dOld('หาจุดที่เปลี่ยนจากจริงเป็นเท็จ', el => el.append(iqdTest({ a: 3, b: 1, op: '<', c: 13, cands: [1, 2, 3, 4, 5, 6], fin: 'x = 3 จริง แต่ x = 4 เท็จ (13 &lt; 13 เท็จ) จุดเปลี่ยนอยู่ที่ 4 → คำตอบคือ <b>x &lt; 4</b> ทุกจำนวน (รวม 3.9, 0, −2 ด้วย)' }))),
    h6dB('ลองแทนค่าอย่างเป็นระบบ', [[iqdT(210, 36, '2x + 1 &gt; 9', H6C.ink, 'r4d-big'), ''], [iqdT(210, 78, 'x = 3: 7 &gt; 9 ✗ ,  x = 4: 9 &gt; 9 ✗', H6C.o, 'r4d-sm'), 'เท็จ'], [iqdT(210, 114, 'x = 5: 11 &gt; 9 ✓ ,  x = 6: 13 &gt; 9 ✓', H6C.g, 'r4d-sm'), 'จริง'], [iqdT(210, 156, 'จุดเปลี่ยนที่ 4 → คำตอบ x &gt; 4', H6C.p), 'ลองทศนิยม 4.5: 10 &gt; 9 ✓']], 'หาจุดเปลี่ยน แล้วตรวจทั้งสองฝั่ง', { W: 420, H: 176 }),
    pgdTry(L, 'ลองแทนค่า', 5)],
  3108: L => [
    h6dB('จุดโปร่ง จุดทึบ และทิศทาง', [[iqdNLb({ lo: -4, hi: 5, y: 44, rays: [{ a: 2, op: '>' }] }) + iqdT(40, 18, 'x &gt; 2', H6C.p, 'r4d-sm', 'start'), 'จุดโปร่ง = ไม่รวม 2 (&lt;, &gt;)'], [iqdNLb({ lo: -4, hi: 5, y: 44, rays: [{ a: -1, op: '<=', col: IQC.b }] }, 84) + iqdT(380, 102, 'x ≤ −1', H6C.b, 'r4d-sm', 'end'), 'จุดทึบ = รวม −1 (≤, ≥)'], [iqdT(210, 196, 'มากกว่า → ลูกศรไปขวา ,  น้อยกว่า → ลูกศรไปซ้าย', H6C.g, 'r4d-sm'), '']], 'จุดบอกว่ารวมหรือไม่ ลูกศรบอกทิศ', { W: 420, H: 214 }),
    h6dOld('สร้างเส้นจำนวนเอง', el => el.append(iqdLine([{ op: '>', a: 2 }, { op: '<=', a: -1 }, { op: '>=', a: 0 }, { op: '<', a: 3, txt: '3 &gt; x' }]))),
    pgdTry(L, 'วาดเส้นจำนวน', 4)],
  3109: L => [
    h6dOld('อ่านเส้นจำนวน', el => el.append(iqdRead([{ op: '>=', a: 1 }, { op: '<', a: -2 }, { op: '>', a: 0 }, { op: '<=', a: 4 }]))),
    h6dB('อ่าน 2 ขั้น', [[iqdNLb({ lo: -4, hi: 5, y: 44, rays: [{ a: 3, op: '<' }] }), ''], [iqdT(210, 104, '1. จุดโปร่ง → &lt; หรือ &gt;  (จุดทึบ → ≤ หรือ ≥)', H6C.b, 'r4d-sm'), 'ดูจุด'], [iqdT(210, 140, '2. ลูกศรไปซ้าย → น้อยกว่า', H6C.g, 'r4d-sm'), 'ดูทิศ'], [iqdT(210, 180, 'ได้ x &lt; 3', H6C.p, 'r4d-big'), '']], 'ดูจุด แล้วดูทิศ', { W: 420, H: 198 }),
    pgdTry(L, 'อ่านเส้นจำนวน', 4)],
  3110: L => [
    h6dOld('ระหว่าง 2 กับ 3 ก็เป็นคำตอบ', el => el.append(iqdTest({ a: 1, b: 0, op: '>', c: 2, cands: [1.9, 2, 2.1, 2.5, 2.99, 3], lo: 1, hi: 4, cap: 'x &gt; 2: ลองแทนค่าที่<b>ไม่ใช่จำนวนเต็ม</b>ด้วย แตะให้ครบ', fin: '2.1, 2.5, 2.99 ก็เป็นคำตอบ — คำตอบเป็น<b>ช่วงต่อเนื่อง</b> ไม่ใช่แค่ 3, 4, 5, … (ระบายทั้งเส้น)' }))),
    h6dB('จำนวนเต็มกับจำนวนจริง', [[iqdT(210, 36, 'x &lt; 4', H6C.ink, 'r4d-big'), ''], [iqdT(210, 80, 'x เป็นจำนวนเต็มบวก: 1, 2, 3', H6C.b), 'นับได้ เป็นจุด ๆ'], [iqdT(210, 120, 'x เป็นจำนวนจริง: ทุกจำนวนที่น้อยกว่า 4', H6C.p), 'รวม 3.9, 0, −7.5, …'], [iqdT(210, 162, 'โจทย์ไม่บอก → ถือว่าเป็นจำนวนจริง', H6C.g), 'คำตอบเป็นช่วง']], 'คำตอบขึ้นกับว่า x เป็นจำนวนแบบใด', { W: 420, H: 180 }),
    pgdTry(L, 'คำตอบเป็นช่วง', 4)],
  3111: L => [
    h6dB('บวกลบทั้งสองข้าง', [[iqdNLb({ lo: -1, hi: 9, y: 44, pts: [{ v: 2, t: '2', col: IQC.b }, { v: 5, t: '5', col: IQC.ray }] }), '2 &lt; 5'], [iqdNLb({ lo: -1, hi: 9, y: 44, pts: [{ v: 5, t: '5', col: IQC.b }, { v: 8, t: '8', col: IQC.ray }] }, 80), 'บวก 3 ทั้งคู่: 5 &lt; 8 ลำดับเหมือนเดิม'], [iqdT(210, 196, 'x + 4 &lt; 9 → ลบ 4 ทั้งสองข้าง → x &lt; 5', H6C.g), 'เครื่องหมายไม่เปลี่ยน']], 'เลื่อนเท่ากัน ลำดับไม่เปลี่ยน', { W: 420, H: 214 }),
    h6dOld('เลือกขั้นตอน', el => el.append(iqdSolve([
      { q: 'x + 4 &lt; 9', steps: [{ ch: [['ลบ 4 ทั้งสองข้าง'], ['บวก 4 ทั้งสองข้าง', 'จะได้ x + 8 ยังไม่เหลือ x ตัวเดียว'], ['หารด้วย 4 ทั้งสองข้าง', '4 บวกอยู่กับ x ไม่ได้คูณ']], res: 'x &lt; 5' }] },
      { q: 'x − 6 ≥ −2', steps: [{ ch: [['บวก 6 ทั้งสองข้าง'], ['ลบ 6 ทั้งสองข้าง', 'จะได้ x − 12'], ['บวก 6 แล้วกลับเครื่องหมาย', 'บวกลบไม่ต้องกลับเครื่องหมาย']], res: 'x ≥ 4' }] },
      { q: '7 &gt; x + 2', steps: [{ ch: [['ลบ 2 ทั้งสองข้าง'], ['บวก 2 ทั้งสองข้าง', 'จะได้ x + 4'], ['ลบ 7 ทั้งสองข้าง', 'ต้องกำจัด + 2 ที่อยู่กับ x']], res: '5 &gt; x' }, { ch: [['เขียนใหม่ x &lt; 5'], ['เขียนใหม่ x &gt; 5', '5 มากกว่า x แปลว่า x น้อยกว่า 5'], ['เขียนใหม่ x ≤ 5', 'ไม่มี “เท่ากับ”']], res: 'x &lt; 5' }] }]))),
    pgdTry(L, 'บวกลบทั้งสองข้าง', 4)],
  3112: L => [
    h6dB('คูณด้วยจำนวนบวก', [[iqdNLb({ lo: -1, hi: 9, y: 44, pts: [{ v: 2, t: '2', col: IQC.b }, { v: 3, t: '3', col: IQC.ray }] }), '2 &lt; 3'], [iqdNLb({ lo: -1, hi: 9, y: 44, pts: [{ v: 4, t: '4', col: IQC.b }, { v: 6, t: '6', col: IQC.ray }] }, 80), 'คูณ 2 ทั้งคู่: 4 &lt; 6 ยืดออก ลำดับเหมือนเดิม'], [iqdT(210, 196, '3x ≤ 12 → หารด้วย 3 → x ≤ 4', H6C.g), 'เครื่องหมายไม่เปลี่ยน']], 'คูณหารจำนวนบวก ไม่ต้องกลับ', { W: 420, H: 214 }),
    h6dOld('เลือกขั้นตอน', el => el.append(iqdSolve([
      { q: '3x ≤ 12', steps: [{ ch: [['หารด้วย 3 ทั้งสองข้าง'], ['ลบ 3 ทั้งสองข้าง', '3 คูณอยู่กับ x ต้องหาร'], ['หารด้วย 3 แล้วกลับเครื่องหมาย', '3 เป็นบวก ไม่ต้องกลับ']], res: 'x ≤ 4' }] },
      { q: 'x/2 &gt; −3', steps: [{ ch: [['คูณ 2 ทั้งสองข้าง'], ['คูณ 2 แล้วกลับเครื่องหมาย', 'ข้างขวาติดลบไม่เกี่ยว คูณด้วย 2 ซึ่งเป็นบวก'], ['หารด้วย 2 ทั้งสองข้าง', 'จะได้ x/4']], res: 'x &gt; −6' }] },
      { q: '2x + 5 ≥ 11', steps: [{ ch: [['ลบ 5 ทั้งสองข้าง'], ['หารด้วย 2 ก่อน', 'ทำได้แต่ต้องหารทุกพจน์ ยุ่งกว่า — ลบ 5 ก่อนง่ายกว่า'], ['บวก 5 ทั้งสองข้าง', 'จะได้ 2x + 10']], res: '2x ≥ 6' }, { ch: [['หารด้วย 2 ทั้งสองข้าง'], ['ลบ 2 ทั้งสองข้าง', '2 คูณอยู่กับ x'], ['หารด้วย 2 แล้วกลับเครื่องหมาย', '2 เป็นบวก']], res: 'x ≥ 3' }] }]))),
    pgdTry(L, 'คูณหารจำนวนบวก', 4)],
  3113: L => [
    h6dOld('คูณด้วยจำนวนลบแล้วเกิดอะไรขึ้น', el => el.append(iqdFlip([{ p: 3, q: 5, k: -1 }, { p: -2, q: 4, k: -1 }, { p: 1, q: 3, k: 2 }, { p: -1, q: 2, k: -2 }]))),
    h6dB('ทำไมต้องกลับเครื่องหมาย', [[iqdNLb({ lo: -6, hi: 6, y: 44, pts: [{ v: 3, t: '3', col: IQC.b }, { v: 5, t: '5', col: IQC.ray }, { v: -3, t: '−3', col: IQC.b }, { v: -5, t: '−5', col: IQC.ray }] }), '3 &lt; 5 แต่ −3 &gt; −5'], [iqdT(210, 110, 'คูณ −1 = สะท้อนข้ามศูนย์ ซ้ายกลายเป็นขวา', H6C.p), 'ลำดับสลับ'], [iqdT(210, 150, '−2x &lt; 6 → หารด้วย −2 → x &gt; −3', H6C.g, 'r4d-big'), 'จึงต้องกลับเครื่องหมาย'], [iqdT(210, 188, 'ตรวจ: x = 0 → 0 &lt; 6 ✓ (0 &gt; −3 ✓)', H6C.o, 'r4d-sm'), 'แทนค่าตรวจทุกครั้ง']], 'คูณหรือหารด้วยจำนวนลบ → กลับเครื่องหมาย', { W: 420, H: 206 }),
    h6dOld('เลือกขั้นตอน (จำนวนลบ)', el => el.append(iqdSolve([
      { q: '−3x &lt; 12', steps: [{ ch: [['หารด้วย −3 และกลับเครื่องหมาย'], ['หารด้วย −3 เครื่องหมายเหมือนเดิม', 'ลองแทน x = 0: 0 &lt; 12 จริง แต่ x &lt; −4 ไม่รวม 0'], ['หารด้วย 3 ทั้งสองข้าง', 'ได้ −x &lt; 4 ยังมีเครื่องหมายลบ']], res: 'x &gt; −4' }] },
      { q: '5 − 2x ≥ 11', steps: [{ ch: [['ลบ 5 ทั้งสองข้าง'], ['บวก 5 ทั้งสองข้าง', 'จะได้ 10 − 2x'], ['หารด้วย −2 ก่อน', 'ต้องกำจัด 5 ก่อน']], res: '−2x ≥ 6' }, { ch: [['หารด้วย −2 และกลับเครื่องหมาย'], ['หารด้วย −2 เครื่องหมายเหมือนเดิม', 'หารด้วยจำนวนลบ ลำดับสลับ'], ['หารด้วย 2 ทั้งสองข้าง', 'ได้ −x ≥ 3 ยังไม่เสร็จ']], res: 'x ≤ −3' }] }]))),
    pgdTry(L, 'คูณหารจำนวนลบ', 5)],
  3114: L => [
    pgdShow('อสมการที่มีวงเล็บ', { W: 360, H: 80, fig: iqdT(180, 48, '3(x − 2) &gt; 2x + 1', H6C.ink, 'r4d-big'), q: 'แก้อสมการ 3(x − 2) &gt; 2x + 1',
      steps: [{ w: '3x − 6 &gt; 2x + 1', n: 'กระจาย 3 ให้ทุกพจน์' }, { w: 'x − 6 &gt; 1', n: 'ลบ 2x ทั้งสองข้าง' }, { w: 'x &gt; 7', n: 'บวก 6 ทั้งสองข้าง', ans: 1 }], fin: 'ตรวจ: x = 8 → 3(8 − 2) = 18 และ 2(8) + 1 = 17 ได้ 18 &gt; 17 ✓', say: 'เอ็กซ์มากกว่าเจ็ด' }),
    h6dOld('เลือกขั้นตอน (วงเล็บ)', el => el.append(iqdSolve([
      { q: '−2(x + 1) ≤ 6', steps: [{ ch: [['กระจาย: −2x − 2'], ['กระจาย: −2x + 2', '−2 × 1 = −2 ไม่ใช่ +2'], ['กระจาย: −2x + 1', 'ต้องคูณ −2 กับ 1 ด้วย']], res: '−2x − 2 ≤ 6' }, { ch: [['บวก 2 ทั้งสองข้าง'], ['ลบ 2 ทั้งสองข้าง', 'จะได้ −2x − 4'], ['หารด้วย −2 ก่อน', 'กำจัดค่าคงตัวก่อนง่ายกว่า']], res: '−2x ≤ 8' }, { ch: [['หารด้วย −2 และกลับเครื่องหมาย'], ['หารด้วย −2 เครื่องหมายเหมือนเดิม', 'หารด้วยจำนวนลบต้องกลับ'], ['หารด้วย 2', 'ได้ −x ≤ 4 ยังไม่เสร็จ']], res: 'x ≥ −4' }] }]))),
    pgdTry(L, 'มีวงเล็บ', 5)],
  3115: L => [
    f6dEq('ตัวส่วนต่างกัน', [{ e: 'x/2 + x/3 &gt; 5' }, { e: '3x + 2x &gt; 30', w: 'คูณ ค.ร.น. 6 ทั้งสองข้าง (บวก ไม่กลับ)', n: '' }, { e: '5x &gt; 30', w: 'รวมพจน์', n: '' }, { e: '= *x &gt; 6', w: 'หารด้วย 5', n: '', ans: 1 }], { q: 'แก้อสมการ x/2 + x/3 &gt; 5', fin: 'คูณ ค.ร.น. ให้ทุกพจน์ รวมทั้ง 5 ด้วย', say: 'เอ็กซ์มากกว่าหก' }),
    pgdShow('ทศนิยม', { W: 360, H: 80, fig: iqdT(180, 48, '0.3x − 1.2 ≤ 0.6', H6C.ink, 'r4d-big'), q: 'แก้อสมการ 0.3x − 1.2 ≤ 0.6',
      steps: [{ w: '3x − 12 ≤ 6', n: 'คูณ 10 ทั้งสองข้าง' }, { w: '3x ≤ 18', n: 'บวก 12' }, { w: 'x ≤ 6', n: 'หารด้วย 3', ans: 1 }], fin: 'ทำให้เป็นจำนวนเต็มก่อน คิดง่ายขึ้น', say: 'เอ็กซ์น้อยกว่าหรือเท่ากับหก' }),
    pgdTry(L, 'เศษส่วนและทศนิยม', 5)],
  3116: L => [
    h6dOld('ตัวแปรทั้งสองข้าง', el => el.append(iqdSolve([
      { q: '5x − 3 &gt; 2x + 9', steps: [{ ch: [['ลบ 2x ทั้งสองข้าง'], ['บวก 2x ทั้งสองข้าง', 'จะได้ 7x ข้างซ้าย และ 4x ข้างขวา'], ['หารด้วย 5', 'ยังมี x ทั้งสองข้าง']], res: '3x − 3 &gt; 9' }, { ch: [['บวก 3 ทั้งสองข้าง'], ['ลบ 3 ทั้งสองข้าง', 'จะได้ 3x − 6']], res: '3x &gt; 12' }, { ch: [['หารด้วย 3 ทั้งสองข้าง'], ['หารด้วย 3 แล้วกลับเครื่องหมาย', '3 เป็นบวก']], res: 'x &gt; 4' }] },
      { q: '2x + 7 ≤ 5x − 2', steps: [{ ch: [['ลบ 5x ทั้งสองข้าง'], ['ลบ 2x แล้วกลับเครื่องหมาย', 'ลบไม่ต้องกลับเครื่องหมาย'], ['หารด้วย 2', 'ยังมี x ทั้งสองข้าง']], res: '−3x + 7 ≤ −2' }, { ch: [['ลบ 7 ทั้งสองข้าง'], ['บวก 7 ทั้งสองข้าง', 'จะได้ −3x + 14']], res: '−3x ≤ −9' }, { ch: [['หารด้วย −3 และกลับเครื่องหมาย'], ['หารด้วย −3 เครื่องหมายเหมือนเดิม', 'หารด้วยจำนวนลบต้องกลับ']], res: 'x ≥ 3' }] }]))),
    h6dB('กรณีพิเศษ', [[iqdT(210, 40, 'x + 5 &gt; x + 2 → 5 &gt; 2 จริงเสมอ', H6C.g), 'ทุกจำนวนเป็นคำตอบ'], [iqdT(210, 90, '2x + 1 &lt; 2x − 3 → 1 &lt; −3 เท็จเสมอ', H6C.o), 'ไม่มีจำนวนใดเป็นคำตอบ'], [iqdT(210, 136, 'ย้าย x ไว้ข้างหนึ่ง ค่าคงตัวอีกข้าง แล้วหาร', H6C.p), 'สัมประสิทธิ์ลบ → กลับเครื่องหมาย']], 'x หายไปหมด ให้ดูว่าจริงหรือเท็จ', { W: 420, H: 156 }),
    pgdTry(L, 'หลายขั้นตอน', 6)],
  3117: L => [
    h6dOld('คำนี้ใช้เครื่องหมายใด', el => el.append(rjdPick('แต่ละคำในโจทย์ใช้เครื่องหมายใด', [['อย่างน้อย', 0], ['ไม่เกิน', 1], ['ไม่ต่ำกว่า', 0], ['อย่างมาก', 1], ['ไม่เท่ากับ', 2], ['ไม่น้อยกว่า', 0]], ['≥', '≤', '≠'], i => ['อย่างน้อย 5 = 5 หรือมากกว่า', 'ไม่เกิน 5 = 5 หรือน้อยกว่า', 'ไม่ต่ำกว่า = มากกว่าหรือเท่ากับ', 'อย่างมาก = น้อยกว่าหรือเท่ากับ', 'ไม่เท่ากับ = ≠', 'ไม่น้อยกว่า = มากกว่าหรือเท่ากับ'][i]))),
    pgdShow('แปลโจทย์', { W: 360, H: 90, fig: iqdT(180, 40, 'เงิน 200 บาท ซื้อสมุดเล่มละ 15 บาท', H6C.ink, 'r4d-sm') + iqdT(180, 76, 'เหลือเงินอย่างน้อย 50 บาท', H6C.p, 'r4d-sm'), q: 'ให้ x เป็นจำนวนสมุด เขียนเป็นอสมการ',
      steps: [{ w: 'เงินที่จ่าย = 15x', n: '' }, { w: 'เงินที่เหลือ = 200 − 15x', n: '' }, { w: '200 − 15x ≥ 50', n: 'อย่างน้อย → ≥', ans: 1 }], fin: 'หาคำสำคัญก่อน: อย่างน้อย ไม่เกิน ไม่ถึง เกิน', say: 'สองร้อยลบสิบห้าเอ็กซ์ มากกว่าหรือเท่ากับห้าสิบ' }),
    pgdTry(L, 'แปลโจทย์', 4)],
  3118: L => [
    pgdShow('ปัดลงหรือปัดขึ้น', { W: 360, H: 90, fig: iqdT(180, 40, 'เงิน 200 บาท เหลืออย่างน้อย 50 บาท', H6C.ink, 'r4d-sm') + iqdT(180, 76, 'สมุดเล่มละ 15 บาท ซื้อได้มากที่สุดกี่เล่ม', H6C.p, 'r4d-sm'), q: '200 − 15x ≥ 50 ซื้อได้มากที่สุดกี่เล่ม',
      steps: [{ w: '−15x ≥ −150', n: 'ลบ 200' }, { w: 'x ≤ 10', n: 'หารด้วย −15 กลับเครื่องหมาย' }, { w: 'ซื้อได้มากที่สุด 10 เล่ม', n: 'ตรวจ: 200 − 150 = 50 ≥ 50 ✓', ans: 1 }], fin: 'ตอบเป็นภาษาของโจทย์', say: 'สิบเล่ม' }),
    pgdShow('จำนวนคนต้องเป็นจำนวนเต็ม', { W: 360, H: 80, fig: iqdT(180, 34, 'รถตู้นั่งได้คันละ 12 คน', H6C.ink, 'r4d-sm') + iqdT(180, 66, 'มีนักเรียน 75 คน', H6C.p, 'r4d-sm'), q: 'ต้องใช้รถตู้อย่างน้อยกี่คัน',
      steps: [{ w: '12x ≥ 75', n: 'ที่นั่งต้องพอ' }, { w: 'x ≥ 6.25', n: 'หารด้วย 12' }, { w: 'อย่างน้อย 7 คัน', n: 'จำนวนคันเป็นจำนวนเต็ม ปัดขึ้น (6 คันนั่งได้แค่ 72 คน)', ans: 1 }], fin: 'x ≥ 6.25 แต่รถเป็นจำนวนเต็ม จึงตอบ 7', say: 'เจ็ดคัน' }),
    pgdTry(L, 'แก้โจทย์ปัญหา', 6)]
};
LESSONS_M3C1.forEach(L => { const f = IQD_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
