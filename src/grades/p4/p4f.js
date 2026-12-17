/* =========================================================
   reuses: P3 fraction pictures (p3f: f3Fig f3ShadeEl f3Input f3W f3T) and the P5 fraction kit (p5: FR Rr fracBars fracAnswer Q.fCmp/fOrder/fCalc/fStory simCommon simAddBars simMixed)
   NEW: f4Multi (several wholes) · f4SetSVG (fraction of a group) · simF4Set · simF4Whole · simF4Imp · simF4Eq · simF4Simp
   P4 rules: writing fractions from pictures keeps the exact numerator/denominator (f3Input) · after clip 9 answers are written in lowest terms (fracAnswer)
         แบบฝึกเสริมทักษะ ป.4 (มีตราเพจทุกหน้า) = guidance only
   ========================================================= */
const f4Mw = (w, n, d) => `${thaiWords(w)}เศษ${thaiWords(n)}ส่วน${thaiWords(d)}`;
const f4M = (w, n, d) => FX(`[${w} ${n}/${d}]`), f4F = (n, d) => FX(`[${n}/${d}]`);
const f4cop = (d, lo = 1, hi = d - 1) => { for (let g = 0; g < 60; g++) { const n = rnd(lo, hi); if (gcdN(n, d) === 1) return n; } return lo; };
/* several wholes of the same shape: n parts shaded out of ⌈n/d⌉ wholes */
const f4Multi = (n, d, kind, o = {}) => { const k = Math.max(1, Math.ceil(n / d)) + (o.extra || 0), col = o.col || pick(F3C); kind = kind || pick(['pie', 'bar', ...(d in { 4: 1, 6: 1, 8: 1, 9: 1 } ? ['grid'] : [])]);
  return `<div class="f3-row f4-multi${k > 3 ? ' many' : ''}">${Array.from({ length: k }, (_, i) => f3Fig(Math.max(0, Math.min(d, n - i * d)), d, kind, { col })).join('')}</div>`; };
/* fraction of a group: d groups of `per` items, n groups coloured */
function f4SetSVG(d, per, n, o = {}) { const cols = Math.min(d, 6), gw = 86, gh = Math.ceil(per / 3) * 24 + 16, W = cols * (gw + 10) + 10, rows = Math.ceil(d / cols), col = o.col || '#EC7F1E';
  let s = ''; for (let g = 0; g < d; g++) { const x0 = 10 + (g % cols) * (gw + 10), y0 = 8 + Math.floor(g / cols) * (gh + 10), on = g < n;
    s += `<rect x="${x0}" y="${y0}" width="${gw}" height="${gh}" rx="12" fill="${on ? '#FFF1DE' : '#fff'}" stroke="${on ? col : '#8C84A8'}" stroke-width="2" stroke-dasharray="${on ? '' : '5 4'}"/>`;
    for (let j = 0; j < per; j++) s += `<circle cx="${x0 + 18 + (j % 3) * 25}" cy="${y0 + 18 + Math.floor(j / 3) * 24}" r="10" fill="${on ? col : '#D9D3EA'}" stroke="#2D2A40" stroke-width="1"/>`; }
  return `<svg viewBox="0 0 ${W} ${rows * (gh + 10) + 8}" class="f4-set" aria-hidden="true">${s}</svg>`; }
const f4bars = (r, o) => fracBars(r, { sm: true, ...o }).outerHTML;

/* ---------- sims ---------- */
function simF4Set() { // group of objects: choose how many equal groups, tap groups
  const box = h('div', { class: 'colstack' }, h6wait()), fig = h('div', { class: 'pw-fig ia' }), out = fNote(), seen = new Set(); let d = 4, per = 3, n = 0;
  const paint = () => { fig.innerHTML = f4SetSVG(d, per, n); out.innerHTML = `ของ ${d * per} ชิ้น แบ่งเป็น <b>${d}</b> กลุ่มเท่า ๆ กัน กลุ่มละ ${per} ชิ้น<br>` + (n ? `ระบาย <b>${n}</b> กลุ่ม = <span class="f3-big">${f4F(n, d)}</span> ของทั้งหมด (= ${n * per} ชิ้น)` : 'แตะรูปเพื่อระบายทีละกลุ่ม'); if (n) seen.add(`${d}:${n}`); if (seen.size >= 3) teachDone(box); };
  fig.addEventListener('click', e => { e.stopPropagation(); n = n >= d ? 0 : n + 1; sfx.pop(n); paint(); });
  box.append(h('div', { class: 'rowstack' }, stepper('จำนวนกลุ่ม', () => d, x => { d = x; n = Math.min(n, d); }, () => 2, () => 6, paint), stepper('กลุ่มละ', () => per, x => per = x, () => 2, () => 5, paint)), fig, h('div', { class: 'cap' }, 'แตะรูปเพื่อระบายเพิ่มทีละกลุ่ม'), out);
  paint(); return box; }
function simF4Whole(mode) { // 'one' = n/n · 'whole' = k wholes of d parts
  const box = h('div', { class: 'colstack' }, h6wait()), fig = h('div', { class: 'pw-fig' }), out = fNote(); let d = 4, k = mode === 'one' ? 1 : 3, moves = 0;
  const paint = () => { fig.innerHTML = f4Multi(k * d, d, 'pie', { col: '#2FA36B' }); out.innerHTML = `<span class="f3-big">${f4F(k * d, d)} = ${k}</span><br>${mode === 'one' ? `ตัวเศษเท่ากับตัวส่วน → ระบายครบทุกส่วน = 1` : `${k} รูปเต็ม แต่ละรูปแบ่ง ${d} ส่วน → ${k} × ${d} = ${k * d} ส่วน`}`; if (++moves > 3) teachDone(box); };
  box.append(h('div', { class: 'rowstack' }, stepper('แบ่งรูปละ', () => d, x => d = x, () => 2, () => 10, paint), mode === 'one' ? null : stepper('จำนวนรูปเต็ม', () => k, x => k = x, () => 1, () => 5, paint)), fig, out); paint(); moves = 0; return box; }
function simF4Imp(mode) { // add parts one by one → proper / improper / mixed
  const box = h('div', { class: 'colstack' }, h6wait()), fig = h('div', { class: 'pw-fig' }), out = fNote(), seen = new Set(); let d = 4, n = 3;
  const paint = () => { const w = Math.floor(n / d), r = n % d; fig.innerHTML = f4Multi(n, d, 'pie', { col: '#8E6CE0', extra: n % d === 0 && n ? 0 : 0 });
    const kind = n < d ? 'เศษส่วนแท้ (ตัวเศษน้อยกว่าตัวส่วน)' : 'เศษเกิน (ตัวเศษมากกว่าหรือเท่ากับตัวส่วน)';
    out.innerHTML = `<span class="f3-big">${f4F(n, d)}</span> — ${kind}` + (mode !== 'kind' && n > d && r ? `<br>= <b>${f4M(w, r, d)}</b> จำนวนคละ (${w} รูปเต็ม กับอีก ${f4F(r, d)})` : n >= d && !r ? `<br>= ${w}` : ''); seen.add(n < d ? 'p' : r ? 'm' : 'w'); if (seen.size >= 2) teachDone(box); };
  box.append(h('div', { class: 'rowstack' }, stepper('ตัวส่วน', () => d, x => d = x, () => 2, () => 8, paint), stepper('ตัวเศษ', () => n, x => n = x, () => 1, () => 30, paint)), fig, out); paint(); return box; }
function simF4Eq(mode) { // 'mul': cut every part into k · 'div': join k parts into one
  const box = h('div', { class: 'colstack' }, h6wait()), fig = h('div', { class: 'pw-fig colstack f4eqfig' }), out = fNote(), seen = new Set(); let n = mode === 'mul' ? 3 : 8, d = mode === 'mul' ? 4 : 12, k = mode === 'mul' ? 3 : 4; // v109 (ผู้ใช้ขอ): never start at × 1 / ÷ 1 (it showed 2/3 = 2/3) — the +/− stepper is removed in this chapter
  const ok = () => mode === 'mul' || (n % k === 0 && d % k === 0);
  const paint = () => { const N = mode === 'mul' ? n * k : n / k, D = mode === 'mul' ? d * k : d / k;
    fig.innerHTML = f4bars({ n, d }, { col: 'a' }) + (ok() ? f4bars({ n, d }, { col: 'b', d: D, n: N }) : '');
    out.innerHTML = ok() ? `${f4F(n, d)} = <span class="f3-big">${f4F(N, D)}</span><br>${mode === 'mul' ? `คูณทั้งตัวเศษและตัวส่วนด้วย ${k}` : `หารทั้งตัวเศษและตัวส่วนด้วย ${k}`} → ระบายเท่าเดิม` : `${n} หรือ ${d} หารด้วย ${k} ไม่ลงตัว ลองจำนวนอื่น`; if (ok() && k > 1) seen.add(n + '/' + d + ':' + k); if (seen.size >= 2 || (seen.size && !box.querySelector('.fstep'))) teachDone(box); };
  box.append(h('div', { class: 'rowstack' }, stepper(mode === 'mul' ? 'คูณด้วย' : 'หารด้วย', () => k, x => k = x, () => 1, () => mode === 'mul' ? 5 : 6, paint), p4more(() => { if (mode === 'mul') { d = rnd(2, 6); n = rnd(1, d - 1); k = rnd(2, 4); } else { const b = pick([[2, 3], [3, 4], [1, 2], [2, 5], [3, 5]]), m = pick([2, 3, 4]); n = b[0] * m; d = b[1] * m; k = m; } paint(); }, 'เศษส่วนใหม่')), fig, out);
  paint(); return box; }
function simF4Simp() { // keep dividing by a common factor until nothing divides
  const box = h('div', { class: 'colstack' }, h6wait()), big = h('div', { class: 'fbig' }), log = h('div', { class: 'colstack fstory' }), out = fNote(); let n = 24, d = 36, n0 = 24, d0 = 36;
  const paint = () => { big.innerHTML = f4F(n, d); out.innerHTML = gcdN(n, d) === 1 ? `<b>${f4F(n, d)}</b> เป็นเศษส่วนอย่างต่ำแล้ว (ไม่มีจำนวนใดนอกจาก 1 หารทั้งคู่ลงตัว)` : 'เลือกจำนวนที่หารทั้งตัวเศษและตัวส่วนลงตัว';
    if (gcdN(n, d) === 1) teachDone(box); };
  const row = h('div', { class: 'rowstack' }, ...[2, 3, 5, 7].map(k => h('button', { class: 'btn sm ia', onclick: e => { e.stopPropagation(); if (n % k || d % k) { sfx.no(); out.innerHTML = `${n} หรือ ${d} หารด้วย ${k} ไม่ลงตัว`; return; }
    log.append(h('div', { class: 'fst-row', html: `<b>÷ ${k}</b><span>${f4F(n, d)} = ${f4F(n / k, d / k)}</span>` })); n /= k; d /= k; sfx.pop(3); paint(); } }, `÷ ${k}`)),
    p4more(() => { const b = pick([[2, 3], [3, 4], [5, 6], [3, 8], [4, 9], [2, 5]]), m = pick([4, 6, 8, 9, 12]); n0 = n = b[0] * m; d0 = d = b[1] * m; log.innerHTML = ''; paint(); }, 'เศษส่วนใหม่'));
  box.append(big, row, log, out); paint(); return box; }

/* ---------- question types ---------- */
Object.assign(Q, {
  f4Pic({ n, d, kind }) { const q = n > d ? 'เขียนเศษเกินแสดงส่วนที่ระบายสี' : 'เขียนเศษส่วนแสดงส่วนที่ระบายสี';
    return { prompt: q, say: q, __sig: `f4p ${n}/${d}`, mount(bd, ctx) { bd.append(h('div', { class: 't6-q p4-q p2q' }, h('div', { class: 'p4-fig', html: f4Multi(n, d, kind) }), f3Input(ctx, n, d, { hint: 'ตัวส่วน = จำนวนส่วนใน 1 รูป · ตัวเศษ = จำนวนส่วนที่ระบายทั้งหมด (นับทุกรูป)' }))); } }; },
  f4MixPic({ w, n, d }) { const q = 'เขียนจำนวนคละแสดงส่วนที่ระบายสี';
    return { prompt: q, say: q, __sig: `f4x ${w} ${n}/${d}`, mount(bd, ctx) { bd.append(h('div', { class: 't6-q p4-q p2q' }, h('div', { class: 'p4-fig', html: f4Multi(w * d + n, d) }), fracAnswer(ctx, Rr(w * d + n, d), { hint: 'นับรูปที่ระบายเต็มเป็นจำนวนเต็ม แล้วเขียนเศษส่วนของรูปที่เหลือ' }))); } }; },
  f4Set({ d, per, n }) { const q = `ส่วนที่ระบายสีเป็นเศษส่วนเท่าใดของทั้งหมด`;
    return { prompt: q, say: q, __sig: `f4s ${n}/${d}x${per}`, mount(bd, ctx) { bd.append(h('div', { class: 't6-q p4-q p2q' }, h('div', { class: 'p4-fig', html: f4SetSVG(d, per, n) }), f3Input(ctx, n, d, { hint: 'นับจำนวนกลุ่มที่เท่ากันเป็นตัวส่วน (ไม่ใช่จำนวนชิ้น) · กลุ่มที่ระบายเป็นตัวเศษ' }))); } }; },
  f4Fill({ tpl, ans, hint }) { const html = tpl.replace(/\[(\d+|□)\/(\d+|□)\]/g, (_, a, b) => `<span class="fr">${fqHTML(a === '□' ? P4BOX : a, b === '□' ? P4BOX : b)}</span>`).replace(/(^| )□( |$)/g, `$1${P4BOX}$2`);
    return { prompt: 'เติมจำนวนลงใน □', say: 'เติมจำนวนลงในกรอบ', __sig: `f4f ${tpl}`, mount(bd, ctx) { bd.append(h('div', { class: 't6-q p4-q p2q' }, h('div', { class: 'p4-fig', html: `<div class="f3-eq f4-fill">${html}</div>` }), answerBox(ctx, String(ans), { hint }))); } }; },
  f4ToImp({ w, n, d }) { const q = `เขียน ${f4M(w, n, d)} ในรูปเศษเกิน`;
    return { prompt: q, say: `เขียน ${f4Mw(w, n, d)} ในรูปเศษเกิน`, __sig: `f4i ${w} ${n}/${d}`, mount(bd, ctx) { bd.append(h('div', { class: 't6-q p4-q p2q' }, h('div', { class: 'p4-fig', html: `<div class="f3-big">${f4M(w, n, d)}</div>` }), f3Input(ctx, w * d + n, d, { hint: `ตัวส่วนเท่าเดิม ${d} · ตัวเศษ = ${w} × ${d} + ${n}` }))); } }; },
  f4ToMix({ n, d }) { const q = `เขียน ${f4F(n, d)} ในรูปจำนวนคละ`;
    return { prompt: q, say: `เขียน เศษ ${n} ส่วน ${d} ในรูปจำนวนคละ`, __sig: `f4j ${n}/${d}`, mount(bd, ctx) { bd.append(h('div', { class: 't6-q p4-q p2q' }, h('div', { class: 'p4-fig', html: `<div class="f3-big">${f4F(n, d)}</div>` }), fracAnswer(ctx, Rr(n, d), { hint: `${n} ÷ ${d} = ${Math.floor(n / d)} เศษ ${n % d} → จำนวนเต็ม ${Math.floor(n / d)} เศษส่วน ${f4F(n % d, d).replace(/<[^>]+>/g, '')}` }))); } }; },
  f4Eq({ n, d, k, mode, ask }) { const [N, D] = mode === 'mul' ? [n * k, d * k] : [n / k, d / k], tpl = ask === 'num' ? `[${n}/${d}] = [□/${D}]` : `[${n}/${d}] = [${N}/□]`;
    return { ...Q.f4Fill({ tpl, ans: ask === 'num' ? N : D, hint: mode === 'mul' ? `ตัวส่วน ${d} → ${D} คูณด้วย ${k} ตัวเศษก็ต้องคูณด้วย ${k}` : `หารทั้งตัวเศษและตัวส่วนด้วยจำนวนเดียวกัน` }), __sig: `f4e ${tpl}` }; },
  f4Simp({ n, d }) { const q = `เขียน ${f4F(n, d)} ให้เป็นเศษส่วนอย่างต่ำ`;
    return { prompt: q, say: `เขียน เศษ ${n} ส่วน ${d} ให้เป็นเศษส่วนอย่างต่ำ`, __sig: `f4l ${n}/${d}`, mount(bd, ctx) { bd.append(h('div', { class: 't6-q p4-q p2q' }, h('div', { class: 'p4-fig', html: `<div class="f3-big">${f4F(n, d)}</div>` }), fracAnswer(ctx, Rr(n, d), { hint: 'หารทั้งตัวเศษและตัวส่วนด้วยจำนวนที่หารลงตัวทั้งคู่ จนหารต่อไม่ได้' }))); } }; }
});
const f4Kind = L => ({ ...Q.ixGroup({ q: 'แตะการ์ด แล้วแตะกล่อง', bins: ['เศษส่วนแท้', 'เศษเกิน'], items: L.map(([n, d]) => ({ label: f4F(n, d), bin: n < d ? 0 : 1, why: n < d ? `ตัวเศษ ${n} น้อยกว่าตัวส่วน ${d}` : `ตัวเศษ ${n} มากกว่าหรือเท่ากับตัวส่วน ${d}` })) }), __sig: 'f4k ' + L.map(x => x.join('/')).join() });
const f4SimpKind = L => ({ ...Q.ixGroup({ q: 'แตะการ์ด แล้วแตะกล่อง', bins: ['อย่างต่ำแล้ว', 'ยังไม่ต่ำสุด'], items: L.map(([n, d]) => ({ label: f4F(n, d), bin: gcdN(n, d) === 1 ? 0 : 1, why: gcdN(n, d) === 1 ? 'ไม่มีจำนวนใดนอกจาก 1 หารทั้งคู่ลงตัว' : `หารด้วย ${gcdN(n, d)} ได้ ${f4F(n / gcdN(n, d), d / gcdN(n, d)).replace(/<[^>]+>/g, '')}` })) }), __sig: 'f4g ' + L.map(x => x.join('/')).join() });
const f4ReadQ = (w, n, d) => { const right = w ? f4Mw(w, n, d) : f3W(n, d), opts = w ? [right, f4Mw(w, d, n), `${thaiWords(w)}ส่วน${thaiWords(n)}ส่วน${thaiWords(d)}`] : [right, f3W(d, n), `${thaiWords(n)}ส่วน${thaiWords(d)}`];
  return { ...Q.p4Pick({ fig: `<div class="f3-big">${w ? f4M(w, n, d) : f4F(n, d)}</div>`, q: 'อ่านว่าอย่างไร', opts, right, hint: w ? 'อ่านจำนวนเต็ม แล้วตามด้วย เศษ…ส่วน…' : 'อ่านตัวเศษก่อน: เศษ…ส่วน…' }), __sig: `f4r ${w} ${n}/${d}` }; };
const f4EqPick = (n, d) => { const k = rnd(2, 5), right = `${n * k}/${d * k}`, w = [`${n * k}/${d * (k + 1)}`, `${n + k}/${d + k}`, `${n * k}/${d}`].filter(x => x !== right);
  return { ...Q.fPick({ q: `เศษส่วนใดเท่ากับ [${n}/${d}]`, opts: shuffle([right, ...w.slice(0, 2)]), right, hint: 'คูณ (หรือหาร) ทั้งตัวเศษและตัวส่วนด้วยจำนวนเดียวกัน' }), __sig: `f4q ${n}/${d}x${k}` }; };
const f4Cmp = (a, b, bars) => ({ ...Q.fCmp({ a, b, bars }), __sig: `f4c ${a}|${b}` });
const f4Ord = (list, dir) => ({ ...Q.fOrder({ list, dir }), __sig: `f4o ${dir} ${list.join()}` });
const f4Calc = (expr, vis) => ({ ...Q.fCalc({ expr, vis, hint: 'ทำตัวส่วนให้เท่ากันก่อน (คูณตัวส่วนที่น้อยกว่า) แล้วบวก/ลบตัวเศษ · ตอบเป็นเศษส่วนอย่างต่ำ' }), __sig: `f4a ${expr}` });
const f4Story = s => ({ ...Q.fStory(s), __sig: 'f4t ' + s.text.slice(0, 40) });
/* v151 (ผู้ใช้ขอ: เด็กทำเองทีละขั้น) — f4Work: บวก/ลบเศษส่วน จำนวนคละ ทีละขั้น
   ① จำนวนคละ → เศษเกิน ② ทำตัวส่วนให้เท่ากัน (เติม □) ③ บวก/ลบตัวเศษ ④ ทำเป็นจำนวนคละ/อย่างต่ำ (ถ้าต้องทำ) · ขั้นที่ทำแล้วเรียงไว้ด้านบน */
const f4lit = x => { const t = String(x).trim(); if (/^\d+$/.test(t)) return { w: +t, n: 0, d: 1 }; const m = t.match(/^(?:(\d+) )?(\d+)\/(\d+)$/); return { w: +(m[1] || 0), n: +m[2], d: +m[3] }; }; /* v157: จำนวนนับก็ได้ */
const f4H = (w, n, d) => `<span class="fr">${w ? `<b class="fw">${w}</b>` : ''}${fqHTML(n === '□' ? P4BOX : n, d)}</span>`;
function f4Plan(expr, o = {}) { const [A, op, B] = expr.split(/ ([+−]) /), a = f4lit(A), b = f4lit(B), L = a.d * b.d / gcdN(a.d, b.d), S = [];
  const F0 = (x, N) => x.d === 1 ? `<b class="num">${x.w}</b>` : f4H(0, N, x.d); /* v157: ตัวส่วนไม่จำเป็นต้องเป็นพหุคูณกัน · v361: ขั้นหาตัวส่วนใหม่ (o.lcm ใช้ใน ป.5) ไม่ใช้คำว่า ค.ร.น. — ป.5 ยังไม่เรียน ค.ร.น. (เรียน ป.6) ใช้การนับพหุคูณของตัวส่วนที่มากกว่าแทน */
  if (o.lcm && a.d > 1 && b.d > 1 && a.d !== b.d) { const M = Math.max(a.d, b.d), m = Math.min(a.d, b.d); S.push({ lab: `หา<b>ตัวส่วนใหม่</b>: นับทีละ ${M} หาตัวแรกที่ ${m} หารลงตัว`, html: `${[1, 2, 3].map(k => M * k).join(', ')}, … ตัวแรกที่ ${m} หารลงตัว = ${P4BOX}`, ans: L, hint: `${M} หาร ${m} ลงตัวไหม ถ้าไม่ได้ลอง ${2 * M}, ${3 * M} … ทีละตัว` }); }
  const N1 = a.w * a.d + a.n, N2 = b.w * b.d + b.n;
  if (a.w && a.n) S.push({ lab: `เปลี่ยน ${f4H(a.w, a.n, a.d)} เป็น<b>เศษเกิน</b>`, html: `${f4H(a.w, a.n, a.d)} = ${f4H(0, '□', a.d)}`, ans: N1, hint: `${a.w} × ${a.d} + ${a.n}` });
  if (b.w && b.n) S.push({ lab: `เปลี่ยน ${f4H(b.w, b.n, b.d)} เป็น<b>เศษเกิน</b>`, html: `${f4H(b.w, b.n, b.d)} = ${f4H(0, '□', b.d)}`, ans: N2, hint: `${b.w} × ${b.d} + ${b.n}` });
  const X = N1 * L / a.d, Y = N2 * L / b.d;
  if (a.d !== L) S.push({ lab: `ทำ<b>ตัวส่วนให้เท่ากัน</b> (เป็น ${L})`, html: `${F0(a, N1)} = ${f4H(0, '□', L)}`, ans: X, hint: a.d === 1 ? `1 = ${L}/${L} → ${a.w} × ${L}` : `${a.d} × ${L / a.d} = ${L} → ตัวเศษก็ต้อง × ${L / a.d}` });
  if (b.d !== L) S.push({ lab: `ทำ<b>ตัวส่วนให้เท่ากัน</b> (เป็น ${L})`, html: `${F0(b, N2)} = ${f4H(0, '□', L)}`, ans: Y, hint: b.d === 1 ? `1 = ${L}/${L} → ${b.w} × ${L}` : `${b.d} × ${L / b.d} = ${L} → ตัวเศษก็ต้อง × ${L / b.d}` });
  const R = op === '+' ? X + Y : X - Y;
  S.push({ lab: `ตัวส่วนเท่ากันแล้ว <b>${op === '+' ? 'บวก' : 'ลบ'}ตัวเศษ</b> (ตัวส่วนคงเดิม)`, html: `${f4H(0, X, L)} <b class="fop">${op}</b> ${f4H(0, Y, L)} = ${f4H(0, '□', L)}`, ans: R, hint: `${X} ${op} ${Y}` });
  const g = gcdN(R, L);
  if (R && (g > 1 || R >= L)) S.push({ lab: R % L === 0 ? 'เขียนเป็น<b>จำนวนนับ</b>' : R > L ? 'เขียนเป็น<b>จำนวนคละ</b> (เศษส่วนอย่างต่ำ)' : 'ทำเป็น<b>เศษส่วนอย่างต่ำ</b>', html: `${f4H(0, R, L)} = ?`, fin: Rr(R, L), whole: R % L === 0 ? R / L : null,
    hint: R >= L ? `${R} ÷ ${L} ได้ ${Math.floor(R / L)} เศษ ${R % L}${gcdN(R % L, L) > 1 ? ` แล้วทำเศษส่วนให้อย่างต่ำ (หารด้วย ${gcdN(R % L, L)})` : ''}` : `หารทั้งตัวเศษและตัวส่วนด้วย ${g}` });
  return { S, a, b, op, L }; }
/* v163 ป.5: คูณ/หารเศษส่วน จำนวนคละ ทีละขั้น — ① คละ → เศษเกิน ② (หาร) ส่วนกลับของตัวหาร ③ เศษคูณเศษ ส่วนคูณส่วน ตอบอย่างต่ำ/คละเลย (v346 ตัดทอนก่อนได้) */
function f5Plan(expr) { const [A, op, B] = expr.split(/ ([×÷]) /), a = f4lit(A), b = f4lit(B), S = [];
  const F = (n, d) => d === 1 ? `<b class="num">${n}</b>` : f4H(0, n, d);
  if (a.w && a.n) S.push({ lab: `เปลี่ยน ${f4H(a.w, a.n, a.d)} เป็น<b>เศษเกิน</b>`, html: `${f4H(a.w, a.n, a.d)} = ${f4H(0, '□', a.d)}`, ans: a.w * a.d + a.n, hint: `${a.w} × ${a.d} + ${a.n}` });
  if (b.w && b.n) S.push({ lab: `เปลี่ยน ${f4H(b.w, b.n, b.d)} เป็น<b>เศษเกิน</b>`, html: `${f4H(b.w, b.n, b.d)} = ${f4H(0, '□', b.d)}`, ans: b.w * b.d + b.n, hint: `${b.w} × ${b.d} + ${b.n}` });
  const X = { n: a.w * a.d + a.n, d: a.d }; let Y = { n: b.w * b.d + b.n, d: b.d };
  if (op === '÷') { const R = Rr(Y.d, Y.n); S.push({ lab: 'หารด้วยเศษส่วน = คูณด้วย<b>ส่วนกลับ</b>ของตัวหาร', html: `ส่วนกลับของ ${F(Y.n, Y.d)} = ?`, fin: R, imp: true, whole: R.d === 1 ? R.n : null, hint: 'สลับตัวเศษกับตัวส่วน (จำนวนนับ n = n/1)' }); Y = { n: R.n, d: R.d }; }
  /* v346 (ผู้ใช้ขอ): ไม่บังคับ “คูณก่อนแล้วค่อยทอน” — ขั้นเดียว ตอบเป็นเศษส่วนอย่างต่ำ/จำนวนคละ เด็กตัดทอนก่อนคูณเองได้ · คำใบ้บอกคู่ที่ตัดทอนได้ */
  const N = X.n * Y.n, D = X.d * Y.d, cut = [[X.n, Y.d], [Y.n, X.d], [X.n, X.d], [Y.n, Y.d]].filter(([u, v]) => v > 1 && gcdN(u, v) > 1).filter((x, k, A) => A.findIndex(y => y[0] === x[0] && y[1] === x[1]) === k);
  const R = Rr(N, D), lab = D === 1 || N % D === 0 ? 'เขียนเป็น<b>จำนวนนับ</b>' : N > D ? 'ตอบเป็น<b>จำนวนคละ</b> (เศษส่วนอย่างต่ำ)' : 'ตอบเป็น<b>เศษส่วนอย่างต่ำ</b>';
  S.push({ lab: `<b>เศษคูณเศษ</b> ส่วนคูณส่วน แล้ว${lab} — ตัดทอนก่อนคูณได้`, html: `${F(X.n, X.d)} <b class="fop">×</b> ${F(Y.n, Y.d)} = ?`, fin: R, whole: N % D === 0 ? N / D : null,
    hint: cut.length ? 'ตัดทอนได้: ' + cut.map(([u, v]) => `${u} กับ ${v} (หารด้วย ${gcdN(u, v)})`).join(', ') + ' แล้วจึงคูณ' : `${X.n} × ${Y.n} = ${N}, ${X.d} × ${Y.d} = ${D}` + (gcdN(N, D) > 1 || N >= D ? ' แล้วทำเป็นอย่างต่ำ' : '') });
  return { S, a, b, op }; }
function f4Work(expr, ctx, o = {}) { const P = /[×÷]/.test(expr) ? f5Plan(expr) : f4Plan(expr, o), S = P.S; let k = 0;
  const rows = h('div', { class: 'colstack f4wrows' }), lab = h('div', { class: 'p4steplab' }), slot = h('div', { class: 'colstack f4wslot' });
  const top = h('div', { class: 'fbig f4wtop', html: `${exprHTML(expr)} <b class="fop">=</b> <span class="fsign">?</span>` });
  const fill = (s, v) => s.fin ? s.html.replace(/= \?$/, '= ' + rHTML(s.fin, !s.imp)) : s.html.replace(P4BOX, `<b class="num">${v}</b>`);
  const run = () => { slot.innerHTML = ''; const s = S[k], last = k === S.length - 1; lab.innerHTML = `ขั้นที่ ${k + 1}: ${s.lab}`;
    const sub = last ? ctx : { check: (ok, hn) => { if (!ok) return ctx.check(false, hn); sfx.pop(Math.min(8, k + 3)); rows.append(h('div', { class: 'f3-eq f4wrow', html: fill(s, s.ans) + ' <span class="f4ok">✓</span>' })); k++; ctx.say && k === 1 && ctx.say('ถูกแล้ว! ทำขั้นต่อไป'); run(); }, say: ctx.say };
    const cur = h('div', { class: 'f3-eq f4-fill f4wcur', html: s.html }), A = s.fin ? (s.whole != null ? answerBox(sub, String(s.whole), { hint: s.hint }) : fracAnswer(sub, s.fin, { hint: s.hint })) : answerBox(sub, String(s.ans), { hint: s.hint });
    const sl = !s.fin && A.querySelector('.ans-slot'), hole = cur.querySelector('.p4box'); if (sl && hole) hole.replaceWith(sl); /* ช่องคำตอบอยู่ในเศษส่วนเลย (เหมือน fEquiv) */
    slot.append(cur, A);
    if (last) ctx.onRight = () => { const q = top.querySelector('.fsign'); if (q) q.outerHTML = rHTML(exprEval(expr)); }; };
  run(); return h('div', { class: 'p2q f4work f4w2' }, h('div', { class: 'colstack f4w-l' }, top, rows), h('div', { class: 'colstack f4w-r' }, lab, slot)); } /* v499 (ผู้ใช้ขอ): ไม่มีแผนภาพ · ซ้าย = โจทย์ + ขั้นที่ทำแล้วต่อลงมา · ขวา = ขั้นที่กำลังทำ + แป้น */
Object.assign(Q, {
  f4Calc2({ expr, bars, lcm }) { return { prompt: `หาผลลัพธ์ ${exprHTML(expr)} — ทำทีละขั้น`, say: `หาผลลัพธ์ ${exprSay(expr)}`, __sig: 'f4w ' + expr, mount(bd, ctx) {
    let pic = null; if (bars) { const P = f4Plan(expr); pic = h('div', { class: 'colstack f4wpic' }, fracBars(Rr(P.a.w * P.a.d + P.a.n, P.a.d), { col: 'a', sm: true }), fracBars(Rr(P.b.w * P.b.d + P.b.n, P.b.d), { col: 'b', sm: true })); }
    bd.append(f4Work(expr, ctx, { pic, lcm })); } }; },
  f4Story2({ text, expr, wrong = [], unit = '' }) { const opts = shuffle([expr, ...wrong].slice(0, 3));
    return { prompt: 'อ่านโจทย์ เลือกประโยคสัญลักษณ์ แล้วหาคำตอบ', say: FXsay(text), __sig: 'f4t ' + text.slice(0, 40), mount(bd, ctx) {
      const lab = h('div', { class: 'p4steplab', html: '① เลือก<b>ประโยคสัญลักษณ์</b>' }), slot = h('div', { class: 'colstack' }), box = h('div', { class: 'colstack x3st f4st' });
      const sub = { check: (ok, hn) => { if (!ok) return ctx.check(false, hn); sfx.pop(5); ctx.say && ctx.say('ใช่แล้ว! คิดแล้วกรอกคำตอบ'); lab.innerHTML = `<b>${exprHTML(expr)}</b> ✓${unit ? ` · ตอบเป็น<b>${unit}</b>` : ''}`; slot.innerHTML = ''; box.classList.add('p4s2on'); slot.append(p4stepBox(ctx, expr, { frac: true, final: true, head: lab })); } }; /* v480 (ผู้ใช้ขอ): กรอกคำตอบสุดท้ายอย่างเดียว */
      const ch = choices(sub, opts.map(o => ({ value: o, label: exprHTML(o) })), expr, { hint: 'รวม/เพิ่ม → บวก · เหลือ/ต่างกัน → ลบ' }); ch.querySelectorAll('.opt').forEach(o => o.classList.add('fopt')); slot.append(ch);
      box.append(h('div', { class: 'storybox', html: FX(text) }), lab, slot); bd.append(box); } }; }
});

/* ---------- random data ---------- */
const f4pp = () => { const d = rnd(5, 12), n = rnd(1, d - 1); return [n, d]; };
const f4imp = () => { const d = rnd(2, 8), n = rnd(d + 1, 3 * d - 1); return [n, d]; };
const f4mix = () => { const d = rnd(3, 9); return [rnd(1, 4), f4cop(d), d]; };
const f4pair = () => { const b = rnd(2, 6), k = pick([2, 3, 4]), D = b * k; let x = f4cop(b), y = f4cop(D); if (Math.random() < .15) y = x * k; return Math.random() < .5 ? [`${x}/${b}`, `${y}/${D}`] : [`${y}/${D}`, `${x}/${b}`]; };
const f4pairMix = () => { const t = rnd(0, 2), b = rnd(2, 6), k = pick([2, 3]), D = b * k, w = rnd(1, 4);
  if (t === 0) { const n = f4cop(D, w * D + 1, (w + 1) * D - 1), m = f4cop(b); return shuffle([`${n}/${D}`, `${w} ${m}/${b}`]); }
  if (t === 1) { const m = f4cop(b), y = f4cop(D); return shuffle([`${w} ${m}/${b}`, `${w} ${y}/${D}`]); }
  const m = f4cop(b); return shuffle([`${w} ${m}/${b}`, `${w + pick([-1, 1]) || 2} ${f4cop(D)}/${D}`]); };
const f4list = mix => { const b = rnd(2, 5), D = b * pick([2, 3]), S = new Set(), out = []; let g = 0;
  while (out.length < 4 && g++ < 100) { const d = pick([b, D]), n = mix && Math.random() < .5 ? f4cop(d, d + 1, 3 * d - 1) : f4cop(d), v = n / d; if (S.has(v)) continue; S.add(v);
    out.push(mix && n > d && n % d ? `${Math.floor(n / d)} ${n % d}/${d}` : `${n}/${d}`); } return out; };
const f4addPair = op => { for (let g = 0; g < 100; g++) { const b = rnd(2, 6), k = pick([2, 3, 4]), D = b * k, x = f4cop(b), y = f4cop(D);
  if (op === '+' ? true : x / b !== y / D) { const [p, q] = op === '+' ? shuffle([`${x}/${b}`, `${y}/${D}`]) : x / b > y / D ? [`${x}/${b}`, `${y}/${D}`] : [`${y}/${D}`, `${x}/${b}`]; return `${p} ${op} ${q}`; } } return '1/2 + 1/4'; };
const f4mixPair = () => { const op = pick(['+', '−']), b = rnd(2, 5), D = b * pick([1, 2, 3]), w1 = rnd(2, 5), w2 = rnd(1, w1 - 1), x = f4cop(b), y = f4cop(D);
  const A = `${w1} ${x}/${b}`, B = `${w2} ${y}/${D}`; return op === '+' ? `${A} + ${B}` : `${A} − ${B}`; };
const F4S = (text, expr, wrong, unit) => ({ text, expr, wrong, unit });
const F4_ST1 = [F4S('แม่มีน้ำปลา [5/9] ขวด ใช้ทำอาหารไป [2/9] ขวด เหลือน้ำปลากี่ขวด', '5/9 − 2/9', ['5/9 + 2/9'], 'ขวด'),
  F4S('ปิ่นกินเค้ก [3/10] ก้อน ปูกินเค้ก [5/10] ก้อน สองคนกินเค้กรวมกันกี่ก้อน', '3/10 + 5/10', ['5/10 − 3/10'], 'ก้อน'),
  F4S('เชือกยาว [11/12] เมตร ตัดไปใช้ [7/12] เมตร เหลือเชือกกี่เมตร', '11/12 − 7/12', ['11/12 + 7/12'], 'เมตร'),
  F4S('วันเสาร์ทาสีรั้ว [2/7] ของรั้ว วันอาทิตย์ทาอีก [3/7] ของรั้ว ทาสีไปทั้งหมดเท่าไรของรั้ว', '2/7 + 3/7', ['3/7 − 2/7'], 'ของรั้ว'),
  F4S('ถังมีน้ำ [13/15] ถัง ใช้รดน้ำต้นไม้ [4/15] ถัง เหลือน้ำกี่ถัง', '13/15 − 4/15', ['13/15 + 4/15'], 'ถัง'),
  F4S('ข้าวสาร [7/8] กิโลกรัม หุงไป [3/8] กิโลกรัม เหลือข้าวสารกี่กิโลกรัม', '7/8 − 3/8', ['7/8 + 3/8'], 'กิโลกรัม'),
  F4S('ต้นวิ่ง [4/11] กิโลเมตร แล้วเดินต่ออีก [5/11] กิโลเมตร ต้นไปได้ทั้งหมดกี่กิโลเมตร', '4/11 + 5/11', ['5/11 − 4/11'], 'กิโลเมตร'),
  F4S('ฝนอ่านหนังสือวันแรก [1/6] เล่ม วันที่สองอ่าน [3/6] เล่ม อ่านไปทั้งหมดกี่เล่ม', '1/6 + 3/6', ['3/6 − 1/6'], 'เล่ม'),
  F4S('ผ้าผืนหนึ่งยาว [9/10] เมตร ตัดไปทำผ้าเช็ดหน้า [3/10] เมตร เหลือผ้ากี่เมตร', '9/10 − 3/10', ['9/10 + 3/10'], 'เมตร'),
  F4S('แปลงผักปลูกพริก [5/14] ของแปลง ปลูกมะเขือ [4/14] ของแปลง ปลูกพริกมากกว่ามะเขือเท่าไรของแปลง', '5/14 − 4/14', ['5/14 + 4/14'], 'ของแปลง')];
const F4_ST2 = [F4S('น้ำผลไม้ขวดหนึ่งมี [3/4] ลิตร ดื่มไป [3/8] ลิตร เหลือน้ำผลไม้กี่ลิตร', '3/4 − 3/8', ['3/4 + 3/8'], 'ลิตร'),
  F4S('ไหมซื้อแป้ง [1/3] กิโลกรัม และน้ำตาล [5/9] กิโลกรัม ซื้อรวมกันกี่กิโลกรัม', '1/3 + 5/9', ['5/9 − 1/3'], 'กิโลกรัม'),
  F4S('เส้นทางยาว [9/10] กิโลเมตร เดินไปแล้ว [2/5] กิโลเมตร ต้องเดินอีกกี่กิโลเมตร', '9/10 − 2/5', ['9/10 + 2/5'], 'กิโลเมตร'),
  F4S('แม่ใช้นม [1/2] ลิตร ทำขนม และ [3/8] ลิตร ทำเครื่องดื่ม ใช้นมรวมกันกี่ลิตร', '1/2 + 3/8', ['1/2 − 3/8'], 'ลิตร'),
  F4S('ทาสีกำแพง [2/3] ของกำแพง ทาสีเหลือง [1/6] ของกำแพง ทาสีอื่นที่ไม่ใช่เหลืองเท่าไรของกำแพง', '2/3 − 1/6', ['2/3 + 1/6'], 'ของกำแพง'),
  F4S('หนูนาวิ่ง [5/12] รอบสนาม แล้ววิ่งต่ออีก [1/4] รอบ วิ่งไปทั้งหมดกี่รอบ', '5/12 + 1/4', ['5/12 − 1/4'], 'รอบ'),
  F4S('ริบบิ้นยาว [7/8] เมตร ตัดไปผูกกล่อง [1/4] เมตร เหลือริบบิ้นกี่เมตร', '7/8 − 1/4', ['7/8 + 1/4'], 'เมตร'),
  F4S('สวนปลูกมะม่วง [3/10] ของสวน ปลูกกล้วย [2/5] ของสวน ปลูกสองอย่างรวมกันเท่าไรของสวน', '3/10 + 2/5', ['2/5 − 3/10'], 'ของสวน'),
  F4S('ถุงมีถั่ว [5/6] กิโลกรัม แบ่งให้เพื่อน [1/3] กิโลกรัม เหลือถั่วกี่กิโลกรัม', '5/6 − 1/3', ['5/6 + 1/3'], 'กิโลกรัม'),
  F4S('ทอมใช้เวลาทำการบ้าน [1/2] ชั่วโมง อ่านหนังสือ [1/6] ชั่วโมง รวมใช้เวลากี่ชั่วโมง', '1/2 + 1/6', ['1/2 − 1/6'], 'ชั่วโมง')];
const F4_ST3 = [F4S('แม่ซื้อเนื้อหมู [2 1/4] กิโลกรัม เนื้อไก่ [1 1/2] กิโลกรัม ซื้อเนื้อรวมกันกี่กิโลกรัม', '2 1/4 + 1 1/2', ['2 1/4 − 1 1/2'], 'กิโลกรัม'),
  F4S('ถังน้ำมี [5 3/4] ลิตร ใช้ล้างรถ [2 1/8] ลิตร เหลือน้ำกี่ลิตร', '5 3/4 − 2 1/8', ['5 3/4 + 2 1/8'], 'ลิตร'),
  F4S('ต้นไม้สูง [3 2/3] เมตร อีกปีหนึ่งสูงขึ้น [1 1/6] เมตร ต้นไม้สูงกี่เมตร', '3 2/3 + 1 1/6', ['3 2/3 − 1 1/6'], 'เมตร'),
  F4S('ผ้ายาว [6 1/2] เมตร ตัดไปตัดชุด [3 3/10] เมตร เหลือผ้ากี่เมตร', '6 1/2 − 3 3/10', ['6 1/2 + 3 3/10'], 'เมตร'),
  F4S('ปั่นจักรยานเช้า [4 2/5] กิโลเมตร เย็น [2 3/10] กิโลเมตร ปั่นรวมกันกี่กิโลเมตร', '4 2/5 + 2 3/10', ['4 2/5 − 2 3/10'], 'กิโลเมตร'),
  F4S('ข้าวสาร [8 3/4] กิโลกรัม หุงไป [3 5/8] กิโลกรัม เหลือข้าวสารกี่กิโลกรัม', '8 3/4 − 3 5/8', ['8 3/4 + 3 5/8'], 'กิโลกรัม'),
  F4S('ภูมิอ่านหนังสือ [1 1/3] ชั่วโมง เล่นดนตรี [2 1/6] ชั่วโมง รวมกี่ชั่วโมง', '1 1/3 + 2 1/6', ['2 1/6 − 1 1/3'], 'ชั่วโมง'),
  F4S('เชือกสีแดงยาว [7 5/6] เมตร สีฟ้ายาว [4 1/3] เมตร สีแดงยาวกว่าสีฟ้ากี่เมตร', '7 5/6 − 4 1/3', ['7 5/6 + 4 1/3'], 'เมตร'),
  F4S('กระสอบแรกหนัก [9 1/2] กิโลกรัม กระสอบที่สองหนัก [6 3/4] กิโลกรัม รวมหนักกี่กิโลกรัม', '9 1/2 + 6 3/4', ['9 1/2 − 6 3/4'], 'กิโลกรัม'),
  F4S('นมมี [3 7/10] ลิตร ทำโยเกิร์ตไป [1 1/5] ลิตร เหลือนมกี่ลิตร', '3 7/10 − 1 1/5', ['3 7/10 + 1 1/5'], 'ลิตร')];

/* ---------- lessons ---------- */
const L4F = (no, place, title, short, goal, teach, game) => ({ id: 1420 + no, place, title, short, tone: TONES5[(no + 2) % 6], goal, teach, game, learned: true });
const f4N = (k, f) => Array.from({ length: k }, f);
const f4ex = (rows, fin) => [rows, fin];
const LESSONS_P4C6 = [
  L4F(1, 'โอเอซิสแบ่งส่วน', 'ความหมาย การอ่านและการเขียนเศษส่วน', 'ความหมายเศษส่วน', 'บอกความหมายของเศษส่วน อ่านและเขียนเศษส่วนของรูปและของกลุ่มสิ่งของ',
    [...learnStep('ยินดีต้อนรับสู่ <b>ทะเลทรายเศษส่วน</b>!', 'ยินดีต้อนรับสู่ทะเลทรายเศษส่วน', [
      { fig: f3Fig(3, 8, 'pie', { col: '#EC7F1E' }), name: 'เศษส่วนของรูป', text: 'แบ่ง 8 ส่วนเท่า ๆ กัน ระบาย 3 ส่วน = [3/8]<br>อ่านว่า เศษสามส่วนแปด' },
      { fig: f4SetSVG(5, 3, 2), name: 'เศษส่วนของกลุ่ม', text: 'ของ 15 ชิ้น แบ่ง 5 กลุ่มเท่า ๆ กัน ระบาย 2 กลุ่ม = [2/5]' }], 'ตัวส่วน = จำนวนส่วน (หรือกลุ่ม) ที่เท่ากันทั้งหมด'),
     pexStep('ตัวอย่างทีละขั้น: เศษส่วนของกลุ่ม', 'ตัวอย่างทีละขั้น เศษส่วนของกลุ่ม', [['① นับกลุ่มที่เท่ากัน', 'ลูกบอล 12 ลูก แบ่งเป็น 4 กลุ่ม กลุ่มละ 3 ลูก', f4SetSVG(4, 3, 0)], ['② นับกลุ่มที่ระบาย', 'ระบาย 3 กลุ่ม', f4SetSVG(4, 3, 3)]], `= <b>${f4F(3, 4)}</b> ของลูกบอลทั้งหมด`),
     T('ลองแบ่งกลุ่มแล้วระบาย', 'ลองแบ่งกลุ่มแล้วระบาย', el => el.append(simF4Set()))],
    () => [...f4N(2, () => { const [n, d] = f4pp(); return Q.f4Pic({ n, d }); }), ...f4N(2, () => { const d = rnd(3, 6); return Q.f4Set({ d, per: rnd(2, 4), n: rnd(1, d - 1) }); }), f4ReadQ(0, ...f4pp())]),
  L4F(2, 'บ่อน้ำเต็มหนึ่ง', 'เศษส่วนที่เท่ากับ 1', 'เศษส่วนที่เท่ากับ 1', 'บอกได้ว่าเศษส่วนที่ตัวเศษเท่ากับตัวส่วนมีค่าเท่ากับ 1',
    [...learnStep('<b>เศษส่วนที่เท่ากับ 1</b>', 'เศษส่วนที่เท่ากับหนึ่ง', [
      { fig: f3Fig(6, 6, 'pie', { col: '#2FA36B' }), name: 'ระบายครบทุกส่วน', text: '[6/6] = 1 รูปเต็ม' },
      { fig: f3Fig(4, 4, 'bar', { col: '#5B9BD5' }), name: 'ตัวเศษเท่ากับตัวส่วน', text: '[4/4] = 1 · [9/9] = 1' }], 'ตัวเศษ = ตัวส่วน → มีค่าเท่ากับ 1'),
     pexStep('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', [['โจทย์', 'เติม □ ให้ □/7 = 1', f3Fig(0, 7, 'poly')], ['① ตัวส่วน 7', 'ต้องระบายครบ 7 ส่วน', f3Fig(7, 7, 'poly', { col: '#2FA36B' })]], `${f4F(7, 7)} = 1 → □ = <b>7</b>`),
     T('ลองเปลี่ยนจำนวนส่วน', 'ลองเปลี่ยนจำนวนส่วน', el => el.append(simF4Whole('one')))],
    () => [...f4N(3, () => { const d = rnd(3, 15); return Math.random() < .5 ? Q.f4Fill({ tpl: `[□/${d}] = 1`, ans: d, hint: 'ตัวเศษต้องเท่ากับตัวส่วน' }) : Q.f4Fill({ tpl: `[${d}/□] = 1`, ans: d, hint: 'ตัวส่วนต้องเท่ากับตัวเศษ' }); }),
      (() => { const d = rnd(4, 10); return Q.f4Pic({ n: d, d }); })(), (() => { const d = rnd(5, 12); return { ...Q.fPick({ q: 'เศษส่วนใดเท่ากับ 1', opts: shuffle([`${d}/${d}`, `${d - 1}/${d}`, `1/${d}`]), right: `${d}/${d}`, hint: 'ตัวเศษเท่ากับตัวส่วน' }), __sig: `f4one ${d}` }; })()]),
  L4F(3, 'ทุ่งพายเต็มดวง', 'เศษส่วนที่เท่ากับจำนวนนับ', 'เท่ากับจำนวนนับ', 'บอกได้ว่าเศษส่วนที่ตัวเศษเป็นพหุคูณของตัวส่วนมีค่าเท่ากับจำนวนนับ',
    [...learnStep('<b>เศษส่วนที่เท่ากับจำนวนนับ</b>', 'เศษส่วนที่เท่ากับจำนวนนับ', [
      { fig: f4Multi(12, 4, 'pie', { col: '#E3A21C' }), name: '3 รูปเต็ม', text: 'แต่ละรูปแบ่ง 4 ส่วน ระบาย 12 ส่วน = [12/4] = 3' },
      { fig: p4big('12 ÷ 4 = 3'), name: 'ตัวเศษ ÷ ตัวส่วน', text: 'ถ้าหารลงตัว ได้จำนวนนับ' }], 'ตัวเศษหารด้วยตัวส่วนลงตัว → เท่ากับจำนวนนับ'),
     pexStep('ตัวอย่างทีละขั้น: 4 = □/6', 'ตัวอย่างทีละขั้น สี่เท่ากับกรอบส่วนหก', [['① 4 รูปเต็ม', 'แต่ละรูปแบ่ง 6 ส่วน', f4Multi(24, 6, 'pie', { col: '#E3A21C' })], ['② นับส่วนทั้งหมด', '4 × 6 = 24', null]], `4 = ${f4F(24, 6)} → □ = <b>24</b>`),
     T('ลองเปลี่ยนจำนวนรูปเต็ม', 'ลองเปลี่ยนจำนวนรูปเต็ม', el => el.append(simF4Whole('whole')))],
    () => f4N(6, (_, i) => { const d = rnd(2, 12), k = rnd(2, 9), t = i % 3; return t === 0 ? Q.f4Fill({ tpl: `[${k * d}/${d}] = □`, ans: k, hint: `${k * d} ÷ ${d}` }) : t === 1 ? Q.f4Fill({ tpl: `${k} = [□/${d}]`, ans: k * d, hint: `${k} × ${d}` }) : Q.f4Fill({ tpl: `[${k * d}/□] = ${k}`, ans: d, hint: `${k} × □ = ${k * d}` }); })),
  L4F(4, 'เนินแท้เกิน', 'เศษส่วนแท้ เศษเกิน', 'เศษส่วนแท้ เศษเกิน', 'จำแนกเศษส่วนแท้ (ตัวเศษน้อยกว่าตัวส่วน) และเศษเกิน (ตัวเศษมากกว่าหรือเท่ากับตัวส่วน)',
    [...learnStep('<b>เศษส่วนแท้</b> กับ <b>เศษเกิน</b>', 'เศษส่วนแท้กับเศษเกิน', [
      { fig: f3Fig(3, 5, 'pie', { col: '#5B9BD5' }), name: 'เศษส่วนแท้', text: '[3/5] ตัวเศษน้อยกว่าตัวส่วน (น้อยกว่า 1)' },
      { fig: f4Multi(7, 5, 'pie', { col: '#8E6CE0' }), name: 'เศษเกิน', text: '[7/5] ตัวเศษมากกว่าตัวส่วน (มากกว่า 1)' },
      { fig: f3Fig(5, 5, 'pie', { col: '#2FA36B' }), name: '[5/5] ก็เป็นเศษเกิน', text: 'ตัวเศษเท่ากับตัวส่วน' }], 'ดูตัวเศษเทียบกับตัวส่วน'),
     pexStep('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', [['① ดูรูป', 'แต่ละรูปแบ่ง 4 ส่วน ระบาย 4 + 3 = 7 ส่วน', f4Multi(7, 4, 'bar', { col: '#8E6CE0' })], ['② เขียน', `${f4F(7, 4)} ตัวเศษ 7 มากกว่าตัวส่วน 4`, null]], `${f4F(7, 4)} เป็น<b>เศษเกิน</b>`),
     T('ลองเพิ่มตัวเศษ', 'ลองเพิ่มตัวเศษ', el => el.append(simF4Imp('kind')))],
    () => [f4Kind(f4N(6, (_, i) => i % 2 ? f4imp() : f4pp())), ...f4N(3, () => { const [n, d] = f4imp(); return Q.f4Pic({ n, d }); }), (() => { const [n, d] = f4imp(); return { ...Q.dPick({ q: `${f4F(n, d)} เป็นเศษส่วนชนิดใด`, opts: ['เศษเกิน', 'เศษส่วนแท้'], right: 'เศษเกิน', hint: 'ตัวเศษมากกว่าหรือเท่ากับตัวส่วน' }), __sig: `f4kd ${n}/${d}` }; })()]),
  L4F(5, 'ตลาดจำนวนคละ', 'จำนวนคละ', 'จำนวนคละ', 'อ่าน เขียน และบอกจำนวนคละจากรูป',
    [...learnStep('<b>จำนวนคละ</b>', 'จำนวนคละ', [
      { fig: f4Multi(11, 4, 'pie', { col: '#EC7F1E' }), name: 'จำนวนนับ + เศษส่วนแท้', text: '2 รูปเต็ม กับอีก [3/4] = [2 3/4]' },
      { fig: `<div class="f3-big">${f4M(2, 3, 4)}</div>`, name: 'อ่านว่า', text: 'สองเศษสามส่วนสี่' }], 'จำนวนคละ = จำนวนนับ กับ เศษส่วนแท้'),
     pexStep('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', [['① รูปเต็ม', 'ระบายเต็ม 3 รูป → 3', f4Multi(17, 5, 'bar', { col: '#EC7F1E' })], ['② รูปที่เหลือ', 'ระบาย 2 ส่วนจาก 5 → [2/5]', null]], `= <b>${f4M(3, 2, 5)}</b> อ่านว่า สามเศษสองส่วนห้า`),
     T('ลองเพิ่มส่วน แล้วดูจำนวนคละ', 'ลองเพิ่มส่วน แล้วดูจำนวนคละ', el => el.append(simF4Imp('mix')))],
    () => [...f4N(3, () => { const [w, n, d] = f4mix(); return Q.f4MixPic({ w, n, d }); }), ...f4N(2, () => f4ReadQ(...f4mix()))]),
  L4F(6, 'บ่อแปลงร่าง', 'การเขียนจำนวนคละในรูปเศษเกินและการเขียนเศษเกินในรูปจำนวนคละ', 'จำนวนคละ ↔ เศษเกิน', 'เขียนจำนวนคละในรูปเศษเกิน และเขียนเศษเกินในรูปจำนวนคละ',
    [...learnStep('จำนวนคละ <b>→ เศษเกิน</b>', 'จำนวนคละเป็นเศษเกิน', [
      { fig: f4Multi(11, 4, 'pie', { col: '#5B9BD5' }), name: 'นับส่วนทั้งหมด', text: '[2 3/4]: 2 รูปเต็ม = 2 × 4 = 8 ส่วน + 3 = 11 ส่วน' },
      { fig: `<div class="f3-big">${f4M(2, 3, 4)} = ${f4F(11, 4)}</div>`, name: 'ตัวส่วนเท่าเดิม', text: 'ตัวเศษ = จำนวนนับ × ตัวส่วน + ตัวเศษ' }], 'จำนวนคละ → เศษเกิน: (จำนวนนับ × ตัวส่วน) + ตัวเศษ'),
     pexStep('ตัวอย่างทีละขั้น: 3 5/6', 'ตัวอย่างทีละขั้น สามเศษห้าส่วนหก', [['① คูณ', '3 × 6 = 18', f4Multi(23, 6, 'pie', { col: '#5B9BD5' })], ['② บวกตัวเศษ', '18 + 5 = 23', null]], `${f4M(3, 5, 6)} = <b>${f4F(23, 6)}</b>`),
     learnStep('เรื่องใหม่: เศษเกิน <b>→ จำนวนคละ</b>', 'เรื่องใหม่ เศษเกินเป็นจำนวนคละ', [
       { fig: f4Multi(17, 5, 'bar', { col: '#8E6CE0' }), name: 'หารตัวเศษด้วยตัวส่วน', text: '17 ÷ 5 = 3 เศษ 2' },
       { fig: `<div class="f3-big">${f4F(17, 5)} = ${f4M(3, 2, 5)}</div>`, name: 'ผลหาร = จำนวนนับ · เศษ = ตัวเศษ', text: 'ตัวส่วนเท่าเดิม' }], 'เศษเกิน → จำนวนคละ: ตัวเศษ ÷ ตัวส่วน'),
     pexStep('ตัวอย่างทีละขั้น: 29/8', 'ตัวอย่างทีละขั้น ยี่สิบเก้าส่วนแปด', [['① หาร', '29 ÷ 8 = 3 เศษ 5', f4Multi(29, 8, 'bar', { col: '#8E6CE0' })], ['② เขียน', 'จำนวนนับ 3 · เศษส่วน [5/8]', null]], `${f4F(29, 8)} = <b>${f4M(3, 5, 8)}</b>`),
     T('ลองเปลี่ยนตัวเศษ', 'ลองเปลี่ยนตัวเศษ', el => el.append(simF4Imp('mix')))],
    () => [...f4N(3, () => { const [w, n, d] = f4mix(); return Q.f4ToImp({ w: w + rnd(0, 6), n, d }); }), ...f4N(3, () => { const [w, n, d] = f4mix(); return Q.f4ToMix({ n: (w + rnd(0, 6)) * d + n, d }); })]),
  L4F(7, 'ลานคูณเท่ากัน', 'การทำเศษส่วนให้เท่ากับเศษส่วนที่กำหนดด้วยการคูณ', 'เศษส่วนเท่ากัน (คูณ)', 'หาเศษส่วนที่เท่ากันโดยคูณตัวเศษและตัวส่วนด้วยจำนวนเดียวกัน',
    [...learnStep('<b>เศษส่วนที่เท่ากัน</b> (คูณ)', 'เศษส่วนที่เท่ากัน คูณ', [
      { fig: f4bars({ n: 2, d: 3 }, { col: 'a' }) + f4bars({ n: 2, d: 3 }, { col: 'b', d: 6, n: 4 }), name: 'ตัดแต่ละส่วนเป็น 2', text: '[2/3] = [4/6] ระบายเท่าเดิม' },
      { fig: p4big(`${f4F(2, 3)} = ${f4F(2 * 4, 3 * 4)}`), name: 'คูณทั้งบนและล่าง', text: '2 × 4 = 8 · 3 × 4 = 12' }], 'คูณตัวเศษและตัวส่วนด้วยจำนวนเดียวกัน → เศษส่วนเท่าเดิม'),
     pexStep('ตัวอย่างทีละขั้น: 3/5 = □/20', 'ตัวอย่างทีละขั้น', [['① ตัวส่วน', '5 → 20 คูณด้วย 4', f4bars({ n: 3, d: 5 }, { col: 'a' })], ['② ตัวเศษ', '3 × 4 = 12', f4bars({ n: 3, d: 5 }, { col: 'b', d: 20, n: 12 })]], `${f4F(3, 5)} = <b>${f4F(12, 20)}</b>`),
     T('ลองคูณด้วยจำนวนต่าง ๆ', 'ลองคูณด้วยจำนวนต่าง ๆ', el => el.append(simF4Eq('mul')))],
    () => [...f4N(4, () => { const d = rnd(2, 9), n = f4cop(d); return Q.f4Eq({ n, d, k: rnd(2, 6), mode: 'mul', ask: pick(['num', 'den']) }); }), f4EqPick(...(() => { const d = rnd(3, 7); return [f4cop(d), d]; })())]),
  L4F(8, 'ผาหารเท่ากัน', 'การทำเศษส่วนให้เท่ากับเศษส่วนที่กำหนดด้วยการหาร', 'เศษส่วนเท่ากัน (หาร)', 'หาเศษส่วนที่เท่ากันโดยหารตัวเศษและตัวส่วนด้วยจำนวนเดียวกัน',
    [...learnStep('<b>เศษส่วนที่เท่ากัน</b> (หาร)', 'เศษส่วนที่เท่ากัน หาร', [
      { fig: f4bars({ n: 6, d: 8 }, { col: 'a' }) + f4bars({ n: 3, d: 4 }, { col: 'b' }), name: 'รวม 2 ส่วนเป็น 1 ส่วน', text: '[6/8] = [3/4]' },
      { fig: p4big(`${f4F(6, 8)} = ${f4F(3, 4)}`), name: 'หารทั้งบนและล่าง', text: '6 ÷ 2 = 3 · 8 ÷ 2 = 4' }], 'หารด้วยจำนวนที่หารทั้งตัวเศษและตัวส่วนลงตัว'),
     pexStep('ตัวอย่างทีละขั้น: 24/36 = □/3', 'ตัวอย่างทีละขั้น', [['① ตัวส่วน', '36 → 3 หารด้วย 12', f4bars({ n: 2, d: 3 }, { col: 'a', d: 12, n: 8 })], ['② ตัวเศษ', '24 ÷ 12 = 2', f4bars({ n: 2, d: 3 }, { col: 'b' })]], `${f4F(24, 36)} = <b>${f4F(2, 3)}</b>`),
     T('ลองหารด้วยจำนวนต่าง ๆ', 'ลองหารด้วยจำนวนต่าง ๆ', el => el.append(simF4Eq('div')))],
    () => f4N(6, () => { const d = rnd(2, 9), n = f4cop(d), k = rnd(2, 8); return Q.f4Eq({ n: n * k, d: d * k, k, mode: 'div', ask: pick(['num', 'den']) }); })),
  L4F(9, 'กระโจมอย่างต่ำ', 'เศษส่วนอย่างต่ำ', 'เศษส่วนอย่างต่ำ', 'เขียนเศษส่วนให้เป็นเศษส่วนอย่างต่ำ',
    [...learnStep('<b>เศษส่วนอย่างต่ำ</b>', 'เศษส่วนอย่างต่ำ', [
      { fig: p4big(`${f4F(3, 4)}`), name: 'ไม่มีจำนวนใดหารทั้งคู่ลงตัว', text: 'นอกจาก 1 → [3/4] เป็นเศษส่วนอย่างต่ำ' },
      { fig: p4big(`${f4F(12, 18)} → ${f4F(6, 9)} → ${f4F(2, 3)}`), name: 'หารไปเรื่อย ๆ', text: '÷ 2 แล้ว ÷ 3 จนหารต่อไม่ได้' }], 'หารจนไม่มีจำนวนใด (นอกจาก 1) หารทั้งคู่ลงตัว'),
     pexStep('ตัวอย่างทีละขั้น: 40/90', 'ตัวอย่างทีละขั้น สี่สิบส่วนเก้าสิบ', [['① ÷ 10', `${f4F(40, 90)} = ${f4F(4, 9)}`, p4big(f4F(40, 90))], ['② ตรวจ', '4 กับ 9 ไม่มีจำนวนใดหารทั้งคู่ลงตัว (นอกจาก 1)', p4big(f4F(4, 9))]], `เศษส่วนอย่างต่ำคือ <b>${f4F(4, 9)}</b>`),
     T('ลองทำให้เป็นอย่างต่ำ', 'ลองทำให้เป็นอย่างต่ำ', el => el.append(simF4Simp()))],
    () => [...f4N(4, () => { const d = rnd(2, 11), n = f4cop(d), k = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]); return Q.f4Simp({ n: n * k, d: d * k }); }), f4SimpKind(f4N(5, (_, i) => { const d = rnd(3, 10), n = f4cop(d), k = i % 2 ? rnd(2, 6) : 1; return [n * k, d * k]; }))]),
  L4F(10, 'ลานชั่งเศษส่วน', 'การเปรียบเทียบเศษส่วน', 'เปรียบเทียบเศษส่วน', 'เปรียบเทียบเศษส่วนที่ตัวส่วนตัวหนึ่งเป็นพหุคูณของอีกตัวหนึ่ง',
    [...learnStep('<b>เปรียบเทียบเศษส่วน</b>', 'เปรียบเทียบเศษส่วน', [
      { fig: f4bars({ n: 3, d: 4 }, { col: 'a' }) + f4bars({ n: 5, d: 8 }, { col: 'b' }), name: 'ตัวส่วนไม่เท่ากัน', text: '[3/4] กับ [5/8] ชิ้นคนละขนาด' },
      { fig: f4bars({ n: 3, d: 4 }, { col: 'a', d: 8, n: 6 }) + f4bars({ n: 5, d: 8 }, { col: 'b' }), name: 'ทำตัวส่วนให้เท่ากัน', text: '[3/4] = [6/8] > [5/8]' }], 'ทำตัวส่วนให้เท่ากัน แล้วเทียบตัวเศษ'),
     pexStep('ตัวอย่างทีละขั้น: 7/12 กับ 2/3', 'ตัวอย่างทีละขั้น', [['① 12 เป็นพหุคูณของ 3', `${f4F(2, 3)} = ${f4F(8, 12)}`, f4bars({ n: 2, d: 3 }, { col: 'b', d: 12, n: 8 })], ['② เทียบตัวเศษ', '7 < 8', f4bars({ n: 7, d: 12 }, { col: 'a' })]], `${f4F(7, 12)} <b>&lt;</b> ${f4F(2, 3)}`),
     T('ลองแบ่งให้ชิ้นเท่ากัน', 'ลองแบ่งให้ชิ้นเท่ากัน', el => el.append(simCommon('5/6', '7/12')))],
    () => f4N(6, (_, i) => f4Cmp(...f4pair(), i < 2))),
  L4F(11, 'ลานชั่งจำนวนคละ', 'การเปรียบเทียบเศษส่วนและจำนวนคละ', 'เทียบเศษส่วน จำนวนคละ', 'เปรียบเทียบจำนวนคละกับจำนวนคละ และเศษเกินกับจำนวนคละ',
    [...learnStep('<b>เปรียบเทียบจำนวนคละ</b>', 'เปรียบเทียบจำนวนคละ', [
      { fig: p4big(`${f4M(3, 1, 4)} > ${f4M(2, 7, 8)}`), name: 'ดูจำนวนนับก่อน', text: '3 มากกว่า 2 → มากกว่าแน่นอน' },
      { fig: p4big(`${f4M(2, 3, 5)} ? ${f4M(2, 7, 10)}`), name: 'จำนวนนับเท่ากัน', text: 'เทียบเศษส่วน: [3/5] = [6/10] < [7/10]' }], 'จำนวนนับก่อน แล้วจึงเศษส่วน'),
     learnStep('เรื่องใหม่: <b>เศษเกิน กับ จำนวนคละ</b>', 'เรื่องใหม่ เศษเกินกับจำนวนคละ', [
       { fig: p4big(`${f4F(19, 7)} = ${f4M(2, 5, 7)}`), name: 'เปลี่ยนให้อยู่รูปเดียวกัน', text: '19 ÷ 7 = 2 เศษ 5' },
       { fig: p4big(`${f4M(2, 5, 7)} > ${f4M(1, 2, 7)}`), name: 'แล้วเปรียบเทียบ', text: 'จำนวนนับ 2 มากกว่า 1' }], 'เปลี่ยนเศษเกินเป็นจำนวนคละ (หรือกลับกัน) ก่อนเทียบ'),
     pexStep('ตัวอย่างทีละขั้น: 23/6 กับ 3 5/6', 'ตัวอย่างทีละขั้น', [['① เปลี่ยน', `${f4F(23, 6)} = ${f4M(3, 5, 6)}`, f4bars({ n: 23, d: 6 }, { col: 'a' })], ['② เทียบ', 'เท่ากันทุกส่วน', null]], `${f4F(23, 6)} <b>=</b> ${f4M(3, 5, 6)}`)],
    () => f4N(6, () => f4Cmp(...f4pairMix()))),
  L4F(12, 'ขบวนอูฐเรียงแถว', 'การเรียงลำดับเศษส่วน จำนวนคละ', 'เรียงลำดับ', 'เรียงลำดับเศษส่วนและจำนวนคละ',
    [...learnStep('<b>เรียงลำดับ</b> เศษส่วน', 'เรียงลำดับเศษส่วน', [
      { fig: p4big(`${f4F(1, 2)} , ${f4F(3, 8)} , ${f4F(3, 4)}`), name: 'ตัวส่วนเท่ากันก่อน', text: '[4/8] , [3/8] , [6/8]' },
      { fig: p4big(`${f4F(3, 8)} , ${f4F(1, 2)} , ${f4F(3, 4)}`), name: 'เรียงตามตัวเศษ', text: 'น้อยไปมาก: 3, 4, 6' }], 'ทำตัวส่วนให้เท่ากันทุกตัว แล้วเรียงตัวเศษ'),
     pexStep('ตัวอย่างทีละขั้น: มีจำนวนคละ', 'ตัวอย่างทีละขั้น มีจำนวนคละ', [['① แยกตามจำนวนนับ', `${f4M(1, 1, 3)} , ${f4F(5, 6)} , ${f4M(1, 1, 6)}`, p4big(`${f4M(1, 1, 3)} , ${f4F(5, 6)} , ${f4M(1, 1, 6)}`)], ['② น้อยกว่า 1 มาก่อน', `${f4F(5, 6)} น้อยที่สุด`, null], ['③ จำนวนนับเท่ากัน', `${f4M(1, 1, 6)} < ${f4M(1, 2, 6)}`, null]], `${f4F(5, 6)} , ${f4M(1, 1, 6)} , ${f4M(1, 1, 3)}`),
     T('ลองเรียงเอง', 'ลองเรียงเอง', el => el.append(qSim(f4Ord(['5/6', '1/3', '7/12'], 'asc'), 'ถูกต้อง!')))],
    () => f4N(5, (_, i) => f4Ord(f4list(i >= 2), pick(['asc', 'desc'])))),
  L4F(13, 'บ่อรวมเศษส่วน', 'การบวกเศษส่วนที่ตัวส่วนไม่เท่ากันโดยตัวส่วนตัวหนึ่งเป็นพหุคูณของตัวส่วนอีกตัวหนึ่ง', 'บวก (ตัวส่วนเป็นพหุคูณ)', 'บวกเศษส่วนที่ตัวส่วนตัวหนึ่งเป็นพหุคูณของอีกตัวหนึ่ง และตอบเป็นเศษส่วนอย่างต่ำ',
    [...learnStep('<b>บวก</b>เศษส่วนตัวส่วนไม่เท่ากัน', 'บวกเศษส่วนตัวส่วนไม่เท่ากัน', [
      { fig: f4bars({ n: 1, d: 4 }, { col: 'a' }) + f4bars({ n: 3, d: 8 }, { col: 'b' }), name: 'ชิ้นคนละขนาด', text: '[1/4] + [3/8] บวกตรง ๆ ไม่ได้' },
      { fig: f4bars({ n: 1, d: 4 }, { col: 'a', d: 8, n: 2 }) + f4bars({ n: 3, d: 8 }, { col: 'b' }), name: 'ทำตัวส่วนให้เท่ากัน', text: '[1/4] = [2/8] → [2/8] + [3/8] = [5/8]' }], 'ทำตัวส่วนให้เท่ากัน แล้วบวกตัวเศษ'),
     pexStep('ตัวอย่างทีละขั้น: 2/3 + 5/6', 'ตัวอย่างทีละขั้น', [['① ตัวส่วนเท่ากัน', `${f4F(2, 3)} = ${f4F(4, 6)}`, f4bars({ n: 4, d: 6 }, { col: 'a' })], ['② บวกตัวเศษ', `${f4F(4, 6)} + ${f4F(5, 6)} = ${f4F(9, 6)}`, f4bars({ n: 9, d: 6 }, { col: 'c' })], ['③ อย่างต่ำ / จำนวนคละ', `${f4F(9, 6)} = ${f4F(3, 2)} = ${f4M(1, 1, 2)}`, null]], `= <b>${f4M(1, 1, 2)}</b>`),
     T('ลองทำตัวส่วนให้เท่ากันแล้วบวก', 'ลองทำตัวส่วนให้เท่ากันแล้วบวก', el => el.append(simAddBars('3/10', '2/5', '+')))],
    () => f4N(6, (_, i) => Q.f4Calc2({ expr: f4addPair('+'), bars: i < 2 }))), /* v151: ทำทีละขั้น */
  L4F(14, 'บ่อแบ่งเศษส่วน', 'การลบเศษส่วนที่ตัวส่วนไม่เท่ากันโดยตัวส่วนตัวหนึ่งเป็นพหุคูณของตัวส่วนอีกตัวหนึ่ง', 'ลบ (ตัวส่วนเป็นพหุคูณ)', 'ลบเศษส่วนที่ตัวส่วนตัวหนึ่งเป็นพหุคูณของอีกตัวหนึ่ง และตอบเป็นเศษส่วนอย่างต่ำ',
    [...learnStep('<b>ลบ</b>เศษส่วนตัวส่วนไม่เท่ากัน', 'ลบเศษส่วนตัวส่วนไม่เท่ากัน', [
      { fig: f4bars({ n: 5, d: 6 }, { col: 'a' }) + f4bars({ n: 1, d: 3 }, { col: 'b' }), name: 'ชิ้นคนละขนาด', text: '[5/6] − [1/3]' },
      { fig: f4bars({ n: 5, d: 6 }, { col: 'a' }) + f4bars({ n: 1, d: 3 }, { col: 'b', d: 6, n: 2 }), name: 'ทำตัวส่วนให้เท่ากัน', text: '[5/6] − [2/6] = [3/6] = [1/2]' }], 'ทำตัวส่วนให้เท่ากัน แล้วลบตัวเศษ · ตอบเป็นอย่างต่ำ'),
     pexStep('ตัวอย่างทีละขั้น: 9/10 − 2/5', 'ตัวอย่างทีละขั้น', [['① ตัวส่วนเท่ากัน', `${f4F(2, 5)} = ${f4F(4, 10)}`, f4bars({ n: 4, d: 10 }, { col: 'b' })], ['② ลบตัวเศษ', `${f4F(9, 10)} − ${f4F(4, 10)} = ${f4F(5, 10)}`, f4bars({ n: 5, d: 10 }, { col: 'c' })], ['③ อย่างต่ำ', `${f4F(5, 10)} = ${f4F(1, 2)}`, null]], `= <b>${f4F(1, 2)}</b>`),
     T('ลองทำตัวส่วนให้เท่ากันแล้วลบ', 'ลองทำตัวส่วนให้เท่ากันแล้วลบ', el => el.append(simAddBars('7/8', '1/4', '−')))],
    () => f4N(6, (_, i) => Q.f4Calc2({ expr: f4addPair('−'), bars: i < 2 }))), /* v151 */
  L4F(15, 'คาราวานจำนวนคละ', 'การบวก การลบเศษส่วน จำนวนคละ', 'บวก ลบ จำนวนคละ', 'บวกและลบจำนวนคละ (ตัวส่วนเท่ากัน หรือตัวหนึ่งเป็นพหุคูณของอีกตัวหนึ่ง)',
    [...learnStep('<b>บวก</b>จำนวนคละ', 'บวกจำนวนคละ', [
      { fig: p4big(`${f4M(2, 1, 4)} + ${f4M(1, 3, 8)}`), name: 'จำนวนนับบวกจำนวนนับ', text: '2 + 1 = 3' },
      { fig: p4big(`${f4F(2, 8)} + ${f4F(3, 8)} = ${f4F(5, 8)}`), name: 'เศษส่วนบวกเศษส่วน', text: 'ทำตัวส่วนให้เท่ากันก่อน → รวมได้ [3 5/8]' }], 'จำนวนนับ + จำนวนนับ · เศษส่วน + เศษส่วน'),
     learnStep('เรื่องใหม่: <b>ลบ</b>จำนวนคละที่ต้องกระจาย', 'เรื่องใหม่ ลบจำนวนคละที่ต้องกระจาย', [
       { fig: p4big(`${f4M(4, 1, 6)} − ${f4M(1, 1, 2)}`), name: 'เศษส่วนลบไม่พอ', text: '[1/6] − [3/6] ลบไม่ได้' },
       { fig: p4big(`${f4M(3, 7, 6)} − ${f4M(1, 3, 6)} = ${f4M(2, 4, 6)}`), name: 'กระจาย 1 = [6/6]', text: '[4 1/6] = [3 7/6] → ได้ [2 4/6] = [2 2/3]' }], 'ถ้าเศษส่วนลบไม่พอ กระจาย 1 จากจำนวนนับ'),
     pexStep('ตัวอย่างทีละขั้น: 4 1/6 − 1 1/2', 'ตัวอย่างทีละขั้น', [['① ตัวส่วนเท่ากัน', `${f4M(1, 1, 2)} = ${f4M(1, 3, 6)}`, f4bars({ n: 25, d: 6 }, { col: 'a' })], ['② เศษส่วนลบไม่พอ กระจาย 1', `${f4M(4, 1, 6)} = ${f4M(3, 7, 6)}`, null], ['③ ลบ', `${f4M(3, 7, 6)} − ${f4M(1, 3, 6)} = ${f4M(2, 4, 6)} = ${f4M(2, 2, 3)}`, f4bars({ n: 16, d: 6 }, { col: 'c' })]], `= <b>${f4M(2, 2, 3)}</b>`),
     T('ลองบวกจำนวนคละ', 'ลองบวกจำนวนคละ', el => el.append(simMixed('2 1/4', '1 5/8', '+')))],
    () => f4N(6, () => Q.f4Calc2({ expr: f4mixPair() }))), /* v151 */
  L4F(16, 'เนินโจทย์ตัวส่วนเท่า', 'โจทย์ปัญหาการบวกและการลบเศษส่วนที่มีตัวส่วนเท่ากัน', 'โจทย์ (ตัวส่วนเท่ากัน)', 'แก้โจทย์ปัญหาการบวกและการลบเศษส่วนที่ตัวส่วนเท่ากัน',
    [...learnStep('<b>โจทย์ปัญหา</b>เศษส่วน', 'โจทย์ปัญหาเศษส่วน', [
      { fig: `<div class="storybox">${FX('มีน้ำปลา [5/9] ขวด ใช้ไป [2/9] ขวด เหลือกี่ขวด')}</div>`, name: '① โจทย์ถามอะไร', text: 'เหลือ → ลบ' },
      { fig: p4big(`${f4F(5, 9)} − ${f4F(2, 9)} = ${f4F(3, 9)} = ${f4F(1, 3)}`), name: '② คำนวณแล้วทำเป็นอย่างต่ำ', text: 'ตอบ [1/3] ขวด' }], 'รวม/ทั้งหมด → บวก · เหลือ/มากกว่า → ลบ'),
     pexStep('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', [['โจทย์', FX('ปิ่นกินเค้ก [3/10] ก้อน ปูกินอีก [5/10] ก้อน รวมกินกี่ก้อน'), f4bars({ n: 3, d: 10 }, { col: 'a' })], ['① ประโยคสัญลักษณ์', FX('[3/10] + [5/10] = □ (รวมกัน → บวก)'), f4bars({ n: 8, d: 10 }, { col: 'c' })], ['② คำนวณ อย่างต่ำ', FX('[8/10] = [4/5]'), null]], `กินรวมกัน <b>${f4F(4, 5)}</b> ก้อน`),
     T('ลองทำเอง', 'ลองทำเอง', el => el.append(qSim(f4Story(F4S('ข้าวเหนียว [4/7] กิโลกรัม ซื้อเพิ่ม [2/7] กิโลกรัม มีข้าวเหนียวกี่กิโลกรัม', '4/7 + 2/7', ['4/7 − 2/7'], 'กิโลกรัม')), 'ถูกต้อง!')))],
    () => pkF(F4_ST1, 6).map(s => Q.f4Story2(s))), /* v151 */
  L4F(17, 'เนินโจทย์พหุคูณ', 'โจทย์ปัญหาการบวกและการลบเศษส่วนที่มีตัวส่วนตัวหนึ่งเป็นพหุคูณของตัวส่วนอีกตัวหนึ่ง', 'โจทย์ (ตัวส่วนเป็นพหุคูณ)', 'แก้โจทย์ปัญหาการบวกและการลบเศษส่วนที่ตัวส่วนตัวหนึ่งเป็นพหุคูณของอีกตัวหนึ่ง',
    [...learnStep('โจทย์ <b>ตัวส่วนไม่เท่ากัน</b>', 'โจทย์ตัวส่วนไม่เท่ากัน', [
      { fig: `<div class="storybox">${FX('น้ำผลไม้ [3/4] ลิตร ดื่มไป [3/8] ลิตร เหลือกี่ลิตร')}</div>`, name: '① ประโยคสัญลักษณ์', text: '[3/4] − [3/8] = □' },
      { fig: p4big(`${f4F(6, 8)} − ${f4F(3, 8)} = ${f4F(3, 8)}`), name: '② ทำตัวส่วนให้เท่ากัน', text: 'ตอบ [3/8] ลิตร' }], 'เขียนประโยคสัญลักษณ์ → ตัวส่วนเท่ากัน → คำนวณ → อย่างต่ำ'),
     pexStep('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', [['โจทย์', FX('เส้นทางยาว [9/10] กิโลเมตร เดินไปแล้ว [2/5] กิโลเมตร ต้องเดินอีกกี่กิโลเมตร'), f4bars({ n: 9, d: 10 }, { col: 'a' })], ['① ประโยคสัญลักษณ์', FX('[9/10] − [2/5] = □'), null], ['② ตัวส่วนเท่ากัน', FX('[2/5] = [4/10] → [9/10] − [4/10] = [5/10]'), f4bars({ n: 5, d: 10 }, { col: 'c' })], ['③ อย่างต่ำ', FX('[5/10] = [1/2]'), null]], `เดินอีก <b>${f4F(1, 2)}</b> กิโลเมตร`),
     T('ลองทำเอง', 'ลองทำเอง', el => el.append(qSim(f4Story(F4S('ปลาวิ่ง [1/2] กิโลเมตร แล้วเดินอีก [1/4] กิโลเมตร ไปได้ทั้งหมดกี่กิโลเมตร', '1/2 + 1/4', ['1/2 − 1/4'], 'กิโลเมตร')), 'ถูกต้อง!')))],
    () => pkF(F4_ST2, 6).map(s => Q.f4Story2(s))), /* v151 */
  L4F(18, 'ยอดเนินจำนวนคละ', 'โจทย์ปัญหาการบวกและการลบเศษส่วน จำนวนคละ', 'โจทย์จำนวนคละ', 'แก้โจทย์ปัญหาการบวกและการลบจำนวนคละ',
    [...learnStep('โจทย์ <b>จำนวนคละ</b>', 'โจทย์จำนวนคละ', [
      { fig: `<div class="storybox">${FX('หมู [2 1/4] กิโลกรัม ไก่ [1 1/2] กิโลกรัม รวมกี่กิโลกรัม')}</div>`, name: '① ประโยคสัญลักษณ์', text: '[2 1/4] + [1 1/2] = □' },
      { fig: p4big(`${f4M(2, 1, 4)} + ${f4M(1, 2, 4)} = ${f4M(3, 3, 4)}`), name: '② จำนวนนับ + เศษส่วน', text: 'ตอบ [3 3/4] กิโลกรัม' }], 'จำนวนนับบวกจำนวนนับ เศษส่วนบวกเศษส่วน'),
     pexStep('ตัวอย่างทีละขั้น', 'ตัวอย่างทีละขั้น', [['โจทย์', FX('ถังมีน้ำ [5 3/4] ลิตร ใช้ไป [2 1/8] ลิตร เหลือกี่ลิตร'), f4bars({ n: 46, d: 8 }, { col: 'a' })], ['① ประโยคสัญลักษณ์', FX('[5 3/4] − [2 1/8] = □'), null], ['② ตัวส่วนเท่ากัน', FX('[5 6/8] − [2 1/8] = [3 5/8]'), f4bars({ n: 29, d: 8 }, { col: 'c' })]], `เหลือน้ำ <b>${f4M(3, 5, 8)}</b> ลิตร`),
     T('ลองทำเอง', 'ลองทำเอง', el => el.append(qSim(f4Story(F4S('แป้ง [3 1/2] กิโลกรัม ใช้ไป [1 1/4] กิโลกรัม เหลือแป้งกี่กิโลกรัม', '3 1/2 − 1 1/4', ['3 1/2 + 1 1/4'], 'กิโลกรัม')), 'ถูกต้อง!')))],
    () => pkF(F4_ST3, 6).map(s => Q.f4Story2(s)))
];

/* ---------- boss ---------- */
const f4X = (q, opts, lv, fig) => ({ q, fig, opts: opts.map(o => typeof o === 'string' && /\[/.test(o) ? { html: FX(o), say: FXsay(o) } : o), a: 0, lv });
const EXAM_P4C6 = d6spread([
  f4X('ส่วนที่ระบายสีเป็นเศษส่วนเท่าใดของทั้งหมด', ['[2/3]', '[2/9]', '[1/3]', '[3/2]'], 1421, f4SetSVG(3, 3, 2)),
  f4X(`${f4F(7, 7)} มีค่าเท่าใด`, ['1', '7', '0', '14'], 1422),
  f4X(`${f4F(36, 9)} มีค่าเท่าใด`, ['4', '9', '27', '45'], 1423),
  f4X('ข้อใดเป็นเศษเกิน', ['[11/8]', '[8/11]', '[1/8]', '[7/8]'], 1424),
  f4X('ส่วนที่ระบายสีเขียนเป็นจำนวนคละได้อย่างไร', ['[2 3/5]', '[3 2/5]', '[13/2]', '[2 5/3]'], 1425, f4Multi(13, 5, 'bar', { col: '#EC7F1E' })),
  f4X(`${f4M(4, 2, 7)} เขียนในรูปเศษเกินได้อย่างไร`, ['[30/7]', '[13/7]', '[42/7]', '[30/4]'], 1426),
  f4X(`${f4F(38, 9)} เขียนในรูปจำนวนคละได้อย่างไร`, ['[4 2/9]', '[3 2/9]', '[4 9/2]', '[2 4/9]'], 1426),
  f4X(`${f4F(3, 7)} = ${fqHTML('?', 35)} จำนวนที่แทน ? คือข้อใด`, ['15', '21', '5', '31'], 1427),
  f4X(`${f4F(45, 60)} = ${fqHTML('?', 4)} จำนวนที่แทน ? คือข้อใด`, ['3', '15', '12', '45'], 1428),
  f4X(`เศษส่วนอย่างต่ำของ ${f4F(28, 42)} คือข้อใด`, ['[2/3]', '[14/21]', '[4/6]', '[7/12]'], 1429),
  f4X('ข้อใดเป็นเศษส่วนอย่างต่ำ', ['[8/15]', '[6/15]', '[10/15]', '[12/15]'], 1429),
  f4X(`${f4F(5, 6)} ☐ ${f4F(7, 12)} ควรเติมเครื่องหมายใด`, ['>', '<', '='], 1430),
  f4X(`${f4F(23, 4)} ☐ ${f4M(5, 7, 8)} ควรเติมเครื่องหมายใด`, ['<', '>', '='], 1431),
  f4X('ข้อใดเรียงจากน้อยไปมาก', ['[3/10] , [2/5] , [1/2]', '[1/2] , [2/5] , [3/10]', '[2/5] , [3/10] , [1/2]'], 1432),
  f4X(`${f4F(1, 3)} + ${f4F(4, 9)} = ?`, ['[7/9]', '[5/12]', '[5/9]', '[7/12]'], 1433),
  f4X(`${f4F(11, 12)} − ${f4F(1, 4)} = ?`, ['[2/3]', '[10/8]', '[7/12]', '[5/6]'], 1434),
  f4X(`${f4M(5, 1, 3)} − ${f4M(2, 1, 6)} = ?`, ['[3 1/6]', '[3 1/3]', '[7 1/2]', '[2 5/6]'], 1435),
  f4X(FX('แม่ใช้น้ำตาล [2/9] กิโลกรัม แล้วใช้อีก [4/9] กิโลกรัม รวมใช้น้ำตาลกี่กิโลกรัม'), ['[2/3] กิโลกรัม', '[6/18] กิโลกรัม', '[2/9] กิโลกรัม'], 1436),
  f4X(FX('ริบบิ้นยาว [5/6] เมตร ตัดไป [1/2] เมตร เหลือกี่เมตร'), ['[1/3] เมตร', '[4/6] เมตร', '[1 1/3] เมตร'], 1437),
  f4X(FX('ถังมีน้ำ [6 3/4] ลิตร ใช้ไป [2 5/8] ลิตร เหลือน้ำกี่ลิตร'), ['[4 1/8] ลิตร', '[4 2/8] ลิตร', '[9 3/8] ลิตร'], 1438)]);
LESSONS_P4C6.push({ id: 1439, boss: true, place: 'รังแมงป่องเศษส่วน', title: 'ด่านบอส: บทที่ 6 เศษส่วน', short: 'ด่านบอส · ข้อสอบ', tone: 'coral',
  goal: 'คำถามท้ายบท 20 ข้อ (ความหมาย · เศษเกิน จำนวนคละ · เศษส่วนที่เท่ากัน อย่างต่ำ · เปรียบเทียบ เรียงลำดับ · บวก ลบ · โจทย์ปัญหา) ตอบถูก 10 ข้อขึ้นไปเพื่อชนะบอส',
  exam: EXAM_P4C6, pass: 10, bossName: 'แมงป่องเศษส่วน', bossPal: 'coral', emblem: '½', bossKind: 'scorp',
  winLine: 'ชนะแมงป่องเศษส่วนแล้ว! เก่งเรื่องเศษส่วนมาก', loseLine: 'แมงป่องเศษส่วนยังไม่ยอมแพ้ กลับไปทวนแล้วสู้ใหม่นะ!' });
