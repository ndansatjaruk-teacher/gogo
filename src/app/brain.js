/* =========================================================
   v345 (ผู้ใช้ขอ): เกมพักสมอง — ปัญหาเชาว์หลายแบบ ระดับตามชั้น (g = 1 ป.1 … 6 ป.6, 7 ม.1 … 9 ม.3) · prefix bk
   ① ย้ายไม้ขีด 1 ก้านให้สมการถูก ② เติมเครื่องหมายให้ได้เป้า ③ เกม 10 / 24 (รวมการ์ดทีละคู่) ④ ซูโดกุจิ๋ว (รูปทรง / ตัวเลข)
   ⑤ ตาชั่งปริศนา ⑥ นับรูปซ่อน (สามเหลี่ยม สี่เหลี่ยม) ⑦ แบบรูปถัดไป
   bkOpen(g, { onDone }) เปิดเต็มจอ · bkDemo() หน้าตัวอย่าง (เลือกชั้น/แบบได้)
   ========================================================= */
const bkR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const bkPk = a => a[Math.floor(Math.random() * a.length)];
const bkSh = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const bkN = n => (n < 0 ? '−' : '') + Math.abs(n);
const BK_GRADE = g => g <= 6 ? 'ป.' + g : 'ม.' + (g - 6);
const bkSvg = (W, H, inner, cls = '') => `<svg viewBox="0 0 ${W} ${H}" class="bk-svg ${cls}" aria-hidden="true">${inner}</svg>`;

/* ---------- ① ไม้ขีด ---------- */
const BK_SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
const BK_DIG = Object.fromEntries(Object.entries(BK_SEG).map(([d, s]) => [s, +d]));
const bkKey = set => [...set].sort().join('');
const bkEqToks = (a, op, b, c) => [...String(a)].map(d => ({ t: 'd', s: new Set(BK_SEG[d]) })).concat({ t: 'op', v: op === '+' }, ...[...String(b)].map(d => ({ t: 'd', s: new Set(BK_SEG[d]) })), { t: 'eq' }, ...[...String(c)].map(d => ({ t: 'd', s: new Set(BK_SEG[d]) })));
const bkEqVal = T => { let side = [[]], op = null; for (const k of T) { if (k.t === 'd') { const d = BK_DIG[bkKey(k.s)]; if (d === undefined) return null; side[side.length - 1].push(d); } else if (k.t === 'op') { op = k.v ? '+' : '-'; side.push([]); } else side.push([]); }
  if (side.some(s => !s.length || (s.length > 1 && s[0] === 0))) return null; const [A, B, C] = side.map(s => +s.join('')); return { A, B, C, op, ok: (op === '+' ? A + B : A - B) === C }; };
const bkClone = T => T.map(k => k.t === 'd' ? { t: 'd', s: new Set(k.s) } : { ...k });
const bkMoves = T => { const has = [], emp = []; T.forEach((k, i) => { if (k.t === 'd') 'abcdefg'.split('').forEach(sg => (k.s.has(sg) ? has : emp).push([i, sg])); else if (k.t === 'op') (k.v ? has : emp).push([i, 'v']); });
  const out = []; has.forEach(p => emp.forEach(q => { const U = bkClone(T); const take = ([i, sg], add) => { const k = U[i]; if (k.t === 'op') k.v = add; else add ? k.s.add(sg) : k.s.delete(sg); }; take(p, false); take(q, true); out.push({ U, p, q }); })); return out; };
function bkMatchMake(g) {
  for (let tries = 0; tries < 400; tries++) {
    const op = bkPk(['+', '-']), a = bkR(1, 9), b = bkR(op === '-' ? 0 : 1, op === '-' ? a : 9), c = op === '+' ? a + b : a - b;
    if (g <= 2 && c > 9) continue;
    const T = bkEqToks(a, op, b, c), cands = bkMoves(T).filter(m => { const v = bkEqVal(m.U); return v && !v.ok; });
    const good = bkSh(cands).map(m => ({ m, sols: bkMoves(m.U).filter(x => (bkEqVal(x.U) || {}).ok).length })).filter(x => x.sols >= 1 && x.sols <= 2);
    if (good.length) { const { m } = good[0]; return { start: m.U, back: m.p, answer: T }; }
  }
  return bkMatchMake(9); }
const BK_SW = 46, BK_SH = 88;
function bkSegXY(x, y, sg) { const w = BK_SW, h = BK_SH, m = 7;
  return { a: [x + m, y, x + w - m, y], b: [x + w, y + m, x + w, y + h / 2 - m], c: [x + w, y + h / 2 + m, x + w, y + h - m], d: [x + m, y + h, x + w - m, y + h], e: [x, y + h / 2 + m, x, y + h - m], f: [x, y + m, x, y + h / 2 - m], g: [x + m, y + h / 2, x + w - m, y + h / 2] }[sg]; }
const bkStick = ([x1, y1, x2, y2], cls, data) => `<g class="bk-st ${cls}" ${data}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="bk-hit"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="bk-wood"/><circle cx="${x2}" cy="${y2}" r="6.5" class="bk-tip"/></g>`;
const bkSlot = ([x1, y1, x2, y2], data) => `<g class="bk-sl" ${data}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="bk-hit"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="bk-dash"/></g>`;
function bkMatch(g, ui) {
  const P = bkMatchMake(g); let T = bkClone(P.start), hold = null, moved = false;
  const box = h('div', { class: 'bk-match ia' });
  const draw = () => { let x = 20, s = '', y = 26; const lay = [];
    T.forEach((k, i) => { if (k.t === 'd') { lay.push([i, x]); x += BK_SW + 34; } else { lay.push([i, x]); x += 64; } });
    const W = x - 14;
    lay.forEach(([i, x0]) => { const k = T[i];
      if (k.t === 'd') 'abcdefg'.split('').forEach(sg => { const c = bkSegXY(x0, y, sg), d = `data-i="${i}" data-s="${sg}"`; s += k.s.has(sg) ? bkStick(c, hold && hold[0] === i && hold[1] === sg ? 'up' : '', d) : hold ? bkSlot(c, d) : ''; });
      else if (k.t === 'op') { const cx = x0 + 22, cy = y + BK_SH / 2; s += bkStick([cx - 20, cy, cx + 20, cy], 'fix', ''); const v = [cx, cy - 20, cx, cy + 20], d = `data-i="${i}" data-s="v"`; s += k.v ? bkStick(v, hold && hold[0] === i ? 'up' : '', d) : hold ? bkSlot(v, d) : ''; }
      else { const cx = x0 + 22, cy = y + BK_SH / 2; s += bkStick([cx - 20, cy - 9, cx + 20, cy - 9], 'fix', '') + bkStick([cx - 20, cy + 9, cx + 20, cy + 9], 'fix', ''); } });
    box.innerHTML = bkSvg(W, BK_SH + 52, s);
    box.querySelectorAll('.bk-st:not(.fix)').forEach(e => e.onclick = ev => { ev.stopPropagation(); if (moved) return; const key = [+e.dataset.i, e.dataset.s]; hold = hold && hold[0] === key[0] && hold[1] === key[1] ? null : key; sfx.pop(4); draw(); ui.note(hold ? 'แตะช่องว่าง (เส้นประ) ที่จะวางไม้ขีด' : 'แตะไม้ขีด 1 ก้านเพื่อหยิบ'); });
    box.querySelectorAll('.bk-sl').forEach(e => e.onclick = ev => { ev.stopPropagation(); if (!hold || moved) return; const q = [+e.dataset.i, e.dataset.s];
      const set = ([i, sg], add) => { const k = T[i]; if (k.t === 'op') k.v = add; else add ? k.s.add(sg) : k.s.delete(sg); }; set(hold, false); set(q, true); hold = null; moved = true; draw();
      const v = bkEqVal(T); if (v && v.ok) { ui.win(`ถูกต้อง! ${v.A} ${v.op === '+' ? '+' : '−'} ${v.B} = ${v.C}`); return; }
      sfx.no(); ui.note(v ? `${v.A} ${v.op === '+' ? '+' : '−'} ${v.B} = ${v.C} ยังไม่จริง — ไม้ขีดกลับที่เดิมนะ` : 'ตัวเลขอ่านไม่ได้ — ไม้ขีดกลับที่เดิมนะ');
      setTimeout(() => { T = bkClone(P.start); moved = false; draw(); ui.note('ลองย้ายก้านอื่นดู'); }, 1600); }); };
  draw();
  return { name: 'ย้ายไม้ขีด', ask: 'ย้ายไม้ขีด <b>1 ก้าน</b> ให้สมการเป็นจริง', el: box, note: 'แตะไม้ขีด 1 ก้านเพื่อหยิบ แล้วแตะช่องว่างที่จะวาง',
    hint: () => { const [i] = P.back, k = P.start[i]; return k.t === 'op' ? 'ลองดูที่เครื่องหมาย + หรือ −' : 'ลองหยิบไม้ขีดจากตัวเลขตัวที่ ' + (P.start.slice(0, i + 1).filter(x => x.t === 'd').length) + ' นับจากซ้าย'; } }; }

/* ---------- ② เติมเครื่องหมายให้ได้เป้า ---------- */
const BK_OPS = g => g <= 1 ? ['+', '−'] : g <= 3 ? ['+', '−', '×'] : ['+', '−', '×', '÷'];
function bkEval(ns, os) { const v = [ns[0]], o = []; /* คูณหารก่อน */
  for (let i = 0; i < os.length; i++) { if (os[i] === '×') v[v.length - 1] *= ns[i + 1]; else if (os[i] === '÷') { if (v[v.length - 1] % ns[i + 1]) return NaN; v[v.length - 1] /= ns[i + 1]; } else { v.push(ns[i + 1]); o.push(os[i]); } }
  return o.reduce((s, op, i) => op === '+' ? s + v[i + 1] : s - v[i + 1], v[0]); }
function bkTarget(g, ui) {
  const n = g >= 5 ? 4 : 3, ops = BK_OPS(g), mx = g <= 1 ? 9 : g <= 3 ? 10 : 12; let ns, sol, T;
  for (let t = 0; t < 500; t++) { ns = Array.from({ length: n }, () => bkR(1, mx)); sol = Array.from({ length: n - 1 }, () => bkPk(ops)); T = bkEval(ns, sol);
    if (!Number.isInteger(T) || T < 0 || T > (g <= 1 ? 20 : 100)) continue; if (g >= 3 && !sol.some(o => o === '×' || o === '÷')) continue; if (sol.every(o => o === '+')) continue; break; }
  const cur = sol.map(() => null), box = h('div', { class: 'bk-target ia' });
  const draw = () => { box.replaceChildren(...ns.flatMap((x, i) => [h('span', { class: 'bk-num' }, bkN(x)), i < n - 1 ? h('button', { class: 'btn bk-op' + (cur[i] ? ' set' : ''), onclick: e => { e.stopPropagation(); cur[i] = ops[(ops.indexOf(cur[i]) + 1) % ops.length]; sfx.pop(3 + i); draw(); check(); } }, cur[i] || '?') : null].filter(Boolean)), h('span', { class: 'bk-eq' }, '='), h('span', { class: 'bk-num goal' }, bkN(T))); };
  const check = () => { if (cur.some(x => !x)) return ui.note('แตะ ? เพื่อเปลี่ยนเครื่องหมาย (' + ops.join(' ') + ')'); const v = bkEval(ns, cur);
    if (v === T) ui.win(`ถูกต้อง! ${ns.map((x, i) => bkN(x) + (i < n - 1 ? ' ' + cur[i] + ' ' : '')).join('')} = ${T}`); else ui.note(Number.isNaN(v) ? 'หารไม่ลงตัว ลองเครื่องหมายอื่น' : `ตอนนี้ได้ ${bkN(v)} ยังไม่ใช่ ${T}`); };
  draw();
  return { name: 'เติมเครื่องหมาย', ask: `เติมเครื่องหมายให้ได้ <b>${T}</b>` + (ops.length > 2 ? ' (คูณหารก่อนบวกลบ)' : ''), el: box, note: 'แตะ ? เพื่อเปลี่ยนเครื่องหมาย', hint: () => `ช่องแรกลองใส่ ${sol[0]}` }; }

/* ---------- ③ เกม 10 / 24 ---------- */
const bkFr = (n, d = 1) => { const gg = (a, b) => b ? gg(b, a % b) : Math.abs(a), k = gg(n, d) || 1; return d < 0 ? { n: -n / k, d: -d / k } : { n: n / k, d: d / k }; };
const bkFs = f => f.d === 1 ? bkN(f.n) : `${bkN(f.n)}/${f.d}`;
const bkOp = (a, op, b) => op === '+' ? bkFr(a.n * b.d + b.n * a.d, a.d * b.d) : op === '−' ? bkFr(a.n * b.d - b.n * a.d, a.d * b.d) : op === '×' ? bkFr(a.n * b.n, a.d * b.d) : b.n ? bkFr(a.n * b.d, a.d * b.n) : null;
function bkSolve(fs, T, ops, intOnly, path = []) { if (fs.length === 1) return fs[0].n === T && fs[0].d === 1 ? path : null;
  for (let i = 0; i < fs.length; i++) for (let j = 0; j < fs.length; j++) if (i !== j) for (const op of ops) { if ((op === '+' || op === '×') && i > j) continue; const r = bkOp(fs[i], op, fs[j]); if (!r || (intOnly && (r.d !== 1 || r.n < 0))) continue;
    const rest = fs.filter((_, k) => k !== i && k !== j); const p = bkSolve([...rest, r], T, ops, intOnly, [...path, `${bkFs(fs[i])} ${op} ${bkFs(fs[j])} = ${bkFs(r)}`]); if (p) return p; } return null; }
function bkMake(g, ui) {
  const T = g <= 2 ? 10 : g <= 3 ? bkPk([10, 12]) : 24, ops = g <= 2 ? ['+', '−'] : g <= 3 ? ['+', '−', '×'] : ['+', '−', '×', '÷'], n = g <= 2 ? 3 : 4, mx = g <= 2 ? 9 : g <= 6 ? 9 : 13;
  let ns, sol; for (let t = 0; t < 800; t++) { ns = Array.from({ length: n }, () => bkR(1, mx)); sol = bkSolve(ns.map(x => bkFr(x)), T, ops, true); if (sol && !(g <= 2 && ns.reduce((a, b) => a + b) === T)) break; }
  const start = ns.map((x, i) => ({ id: i, f: bkFr(x) })); let cards = start.map(c => ({ ...c })), sel = null, op = null, hist = [], nid = n;
  const box = h('div', { class: 'bk-make ia' }), cardRow = h('div', { class: 'bk-cards' }), opRow = h('div', { class: 'bk-ops' }), tools = h('div', { class: 'bk-tools' });
  const draw = () => {
    cardRow.replaceChildren(...cards.map(c => h('button', { class: 'bk-card' + (sel === c.id ? ' sel' : '') + (c.f.d !== 1 ? ' fr' : ''), onclick: e => { e.stopPropagation(); tapCard(c); } }, bkFs(c.f))));
    opRow.replaceChildren(...ops.map(o => h('button', { class: 'btn bk-op' + (op === o ? ' set' : ''), onclick: e => { e.stopPropagation(); if (sel === null) return ui.note('แตะการ์ดตัวเลขก่อน'); op = o; sfx.pop(5); draw(); ui.note(`${bkFs(cards.find(c => c.id === sel).f)} ${o} … แตะการ์ดอีกใบ`); } }, o)));
    tools.replaceChildren(h('button', { class: 'btn', disabled: !hist.length, onclick: e => { e.stopPropagation(); cards = hist.pop(); sel = op = null; draw(); ui.note('ย้อนกลับ 1 ขั้น'); } }, '↶ ย้อน'), h('button', { class: 'btn', onclick: e => { e.stopPropagation(); cards = start.map(c => ({ ...c })); hist = []; sel = op = null; draw(); ui.note('เริ่มใหม่'); } }, '⟲ เริ่มใหม่')); };
  const tapCard = c => { if (sel === null || op === null) { sel = sel === c.id ? null : c.id; op = null; sfx.pop(3); draw(); return ui.note(sel === null ? 'แตะการ์ดตัวเลข' : 'เลือกเครื่องหมาย'); }
    if (c.id === sel) { sel = op = null; draw(); return; }
    const a = cards.find(x => x.id === sel), r = bkOp(a.f, op, c.f); if (!r) { sfx.no(); return ui.note('หารด้วยศูนย์ไม่ได้'); }
    hist.push(cards.map(x => ({ ...x }))); const line = `${bkFs(a.f)} ${op} ${bkFs(c.f)} = ${bkFs(r)}`;
    cards = cards.filter(x => x.id !== a.id && x.id !== c.id).concat({ id: nid++, f: r }); sel = cards[cards.length - 1].id; op = null; sfx.pop(6); draw();
    if (cards.length === 1) { if (r.n === T && r.d === 1) ui.win(`ได้ ${T} แล้ว! (${line})`); else { sfx.no(); ui.note(`${line} ได้ ${bkFs(r)} ไม่ใช่ ${T} — กดย้อนแล้วลองใหม่`); } }
    else ui.note(`${line} — รวมต่อได้เลย`); };
  box.append(cardRow, opRow, tools); draw();
  return { name: `เกม ${T}`, ask: `ใช้การ์ด<b>ทุกใบ ใบละครั้ง</b> รวมกันทีละคู่ให้ได้ <b>${T}</b>`, el: box, note: 'แตะการ์ด → เครื่องหมาย → การ์ดอีกใบ', hint: () => 'ขั้นแรกลอง ' + sol[0] }; }

/* ---------- ④ ซูโดกุจิ๋ว ---------- */
const BK_SYM = [['●', '#E5487A'], ['▲', '#2F7BD0'], ['■', '#1E9C70'], ['★', '#E09A12'], ['◆', '#8E7CF0'], ['♥', '#E04D5E']];
function bkSudoku(g, ui) {
  const N = g >= 7 ? 6 : 4, bw = N === 6 ? 3 : 2, bh = 2, sym = g >= 4;   /* ป.4 ขึ้นไปใช้ตัวเลข */
  const base = Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => ((r % bh) * bw + Math.floor(r / bh) + c) % N));
  const perm = bkSh([...Array(N).keys()]), bandR = bkSh([...Array(N / bh).keys()]).flatMap(b => bkSh([...Array(bh).keys()]).map(k => b * bh + k));
  const sol = bandR.map(r => base[r].map(v => perm[v])), blanks = N === 6 ? 16 : g <= 1 ? 5 : g <= 3 ? 7 : 8;
  const hide = new Set(bkSh([...Array(N * N).keys()]).slice(0, blanks)), cur = sol.map((row, r) => row.map((v, c) => hide.has(r * N + c) ? null : v));
  let sel = null; const box = h('div', { class: 'bk-sudo ia n' + N }), grid = h('div', { class: 'bk-grid' }), pal = h('div', { class: 'bk-pal' });
  const lab = v => sym && N === 4 ? String(v + 1) : sym ? String(v + 1) : BK_SYM[v][0], col = v => sym ? '#2B2550' : BK_SYM[v][1];
  const bad = (r, c) => { const v = cur[r][c]; if (v === null) return false; for (let k = 0; k < N; k++) { if (k !== c && cur[r][k] === v) return true; if (k !== r && cur[k][c] === v) return true; }
    const r0 = Math.floor(r / bh) * bh, c0 = Math.floor(c / bw) * bw; for (let i = r0; i < r0 + bh; i++) for (let j = c0; j < c0 + bw; j++) if ((i !== r || j !== c) && cur[i][j] === v) return true; return false; };
  const draw = () => {
    grid.replaceChildren(...cur.flatMap((row, r) => row.map((v, c) => { const fixed = !hide.has(r * N + c);
      return h('button', { class: 'bk-cell' + (fixed ? ' fix' : '') + (sel && sel[0] === r && sel[1] === c ? ' sel' : '') + (bad(r, c) ? ' bad' : '') + ((c + 1) % bw === 0 && c < N - 1 ? ' br' : '') + ((r + 1) % bh === 0 && r < N - 1 ? ' bb' : ''), style: { color: v === null ? '' : col(v) },
        onclick: e => { e.stopPropagation(); if (fixed) return; sel = [r, c]; sfx.pop(3); draw(); } }, v === null ? '' : lab(v)); })));
    pal.replaceChildren(...[...Array(N).keys()].map(v => h('button', { class: 'btn bk-sym', style: { color: col(v) }, onclick: e => { e.stopPropagation(); if (!sel) return ui.note('แตะช่องว่างก่อน'); cur[sel[0]][sel[1]] = v; sfx.pop(4 + v); draw(); check(); } }, lab(v))),
      h('button', { class: 'btn bk-sym', onclick: e => { e.stopPropagation(); if (sel) { cur[sel[0]][sel[1]] = null; draw(); } } }, '⌫')); };
  const check = () => { if (cur.some((row, r) => row.some((v, c) => bad(r, c)))) return ui.note('มีช่องสีแดงซ้ำกันอยู่ ลองเปลี่ยนดู');
    if (cur.every(row => row.every(v => v !== null))) ui.win('ครบทุกช่อง ไม่ซ้ำกันเลย!'); else ui.note('ดีมาก เติมต่อเลย'); };
  box.append(grid, pal); draw();
  const what = sym ? `ตัวเลข 1–${N}` : 'รูปทั้ง ' + N + ' แบบ';
  return { name: 'ซูโดกุจิ๋ว', ask: `เติม${what}ให้ครบ <b>แต่ละแถว แต่ละหลัก และแต่ละกรอบหนา</b> ไม่ซ้ำกัน`, el: box, note: 'แตะช่องว่าง แล้วแตะตัวเลือกด้านขวา',
    hint: () => { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (cur[r][c] === null) { cur[r][c] = sol[r][c]; draw(); check(); return 'เติมให้ 1 ช่องแล้ว'; } return 'ครบแล้ว'; } }; }

/* ---------- ⑤ ตาชั่งปริศนา ---------- */
const BK_SHP = { c: (x, y, f) => `<circle cx="${x}" cy="${y - 13}" r="13" fill="${f}"/>`, t: (x, y, f) => `<path d="M${x} ${y - 28} L${x + 15} ${y} L${x - 15} ${y} Z" fill="${f}"/>`, s: (x, y, f) => `<rect x="${x - 13}" y="${y - 26}" width="26" height="26" rx="4" fill="${f}"/>`, h: (x, y, f) => `<path d="M${x} ${y - 28} L${x + 15} ${y - 14} L${x} ${y} L${x - 15} ${y - 14} Z" fill="${f}"/>` };
const BK_SC = { c: '#E5487A', t: '#2F7BD0', s: '#1E9C70', h: '#E09A12' };
const bkPan = (items, cx, y) => { const xs = items.length, gap = 32; return items.map((k, i) => BK_SHP[k](cx + (i - (xs - 1) / 2) * gap, y, BK_SC[k])).join(''); };
const bkScaleSvg = (L, R, W = 400) => { const cx = W / 2, y = 70; return bkSvg(W, 120, `<path d="M${cx - 10} 112 h20 l-6 -42 h-8 z" fill="#B9AFD6"/><line x1="${cx - 130}" y1="${y}" x2="${cx + 130}" y2="${y}" stroke="#8E86B0" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${y}" r="6" fill="#8E86B0"/>`
  + `<path d="M${cx - 190} ${y + 4} h120 l-8 10 h-104 z" fill="#E0DAF2"/><path d="M${cx + 70} ${y + 4} h120 l-8 10 h-104 z" fill="#E0DAF2"/>` + bkPan(L, cx - 130, y + 4) + bkPan(R, cx + 130, y + 4), 'bk-scale'); };
function bkScale(g, ui) { const rep = (k, n) => Array(n).fill(k); let facts, ask, ans, wrong;
  if (g <= 2) { const a = bkR(2, 3), m = bkR(2, 3); facts = [[rep('c', a), ['s']]]; ask = [rep('s', m), 'c']; ans = a * m; wrong = [a + m, a]; }
  else if (g <= 5) { const a = bkR(2, 3), b = bkR(2, 3); facts = [[rep('c', a), ['t']], [rep('t', b), ['s']]]; ask = [['s'], 'c']; ans = a * b; wrong = [a + b, b]; }
  else { const a = bkR(2, 4), b = bkR(1, 3); facts = [[['s', 't'], rep('c', a + b)], [['t'], rep('c', b)]]; ask = [['s'], 'c']; ans = a; wrong = [a + b, b]; }
  const opts = bkSh([...new Set([ans, ...wrong, ans + 1])].filter(x => x > 0).slice(0, 3).concat(ans)).filter((x, i, A) => A.indexOf(x) === i).slice(0, 3); if (!opts.includes(ans)) opts[0] = ans;
  const box = h('div', { class: 'bk-scales ia' }, h('div', { class: 'bk-facts' }, ...facts.map(([L, R]) => h('div', { class: 'bk-fact', html: bkScaleSvg(L, R) }))),
    h('div', { class: 'bk-q', html: bkSvg(40 + ask[0].length * 32, 40, bkPan(ask[0], 20 + ask[0].length * 16, 34)) + `<span>= ? </span>` + bkSvg(60, 40, BK_SHP[ask[1]](30, 34, BK_SC[ask[1]])) }),
    h('div', { class: 'bk-ans' }, ...bkSh(opts).map(v => h('button', { class: 'btn bk-pick', onclick: e => { e.stopPropagation(); if (v === ans) ui.win(`ถูกต้อง! ได้ ${ans} ลูก`); else { e.currentTarget.disabled = true; sfx.no(); ui.note('ลองแทนของบนตาชั่งทีละขั้นดู'); } } }, v + ' ลูก'))));
  return { name: 'ตาชั่งปริศนา', ask: 'ตาชั่งทุกอันสมดุล <b>ต้องใช้กี่ลูก</b>จึงจะหนักเท่ากัน', el: box, note: 'ดูตาชั่งด้านบน แล้วแทนของทีละขั้น', hint: () => g <= 2 ? 'รูปเหลี่ยม 1 ชิ้น หนักเท่ากับวงกลมกี่ลูก?' : g <= 5 ? 'เปลี่ยนรูปเหลี่ยมเป็นสามเหลี่ยมก่อน แล้วเปลี่ยนสามเหลี่ยมเป็นวงกลม' : 'เอาสามเหลี่ยมออกจากตาชั่งแรก (แทนด้วยวงกลม)' }; }

/* ---------- ⑥ นับรูปซ่อน ---------- */
const bkC2 = n => n * (n - 1) / 2;
function bkCount(g, ui) { const S = '#2B2550'; let svg, ans, wrong, what, why;
  const kind = g <= 2 ? bkPk(['tri', 'strip']) : g <= 5 ? bkPk(['tri', 'tri2', 'rect']) : bkPk(['sq', 'rect', 'tri2']);
  if (kind === 'tri' || kind === 'tri2') { const k = g <= 2 ? bkR(1, 2) : bkR(2, 3), mid = kind === 'tri2', A = [150, 14], B = [20, 200], C = [280, 200];
    let s = `<path d="M${A} L${B} L${C} Z" fill="#FFF6DA" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`;
    for (let i = 1; i <= k; i++) { const x = 20 + 260 * i / (k + 1); s += `<line x1="${A[0]}" y1="${A[1]}" x2="${x}" y2="200" stroke="${S}" stroke-width="3"/>`; }
    if (mid) s += `<line x1="${(A[0] + B[0]) / 2}" y1="107" x2="${(A[0] + C[0]) / 2}" y2="107" stroke="${S}" stroke-width="3"/>`;
    const one = bkC2(k + 2); ans = mid ? 2 * one : one; wrong = mid ? [one, 2 * (k + 1)] : [k + 1, k + 2]; what = 'รูปสามเหลี่ยม'; svg = bkSvg(300, 214, s);
    why = `แต่ละชั้นนับได้ ${one} รูป (เล็ก ${k + 1} + รวม 2 ชิ้น ${k} + …)` + (mid ? ' มี 2 ชั้น จึงได้ ' + ans : ''); }
  else { const m = kind === 'strip' ? 1 : kind === 'sq' ? bkR(3, 4) : 2, n = kind === 'strip' ? bkR(3, 4) : kind === 'sq' ? m : 3, cw = Math.min(70, 260 / n), ch = Math.min(70, 180 / m);
    let s = ''; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) s += `<rect x="${20 + c * cw}" y="${14 + r * ch}" width="${cw}" height="${ch}" fill="#E4F0FF" stroke="${S}" stroke-width="3"/>`;
    svg = bkSvg(40 + n * cw, 28 + m * ch, s);
    if (kind === 'sq') { ans = 0; for (let k = 1; k <= m; k++) ans += k * k; wrong = [m * m, m * m + 1]; what = 'รูปสี่เหลี่ยมจัตุรัส'; why = Array.from({ length: m }, (_, i) => `${i + 1}×${i + 1}: ${(m - i) * (m - i)}`).join(', ') + ` รวม ${ans}`; }
    else { ans = bkC2(m + 1) * bkC2(n + 1); wrong = [m * n, m * n + 1 + (m > 1 ? 1 : 0)]; what = 'รูปสี่เหลี่ยม (ทุกขนาด)'; why = m === 1 ? `ยาว 1 ช่อง ${n} + ยาว 2 ช่อง ${n - 1} + … = ${ans}` : `เลือกเส้นแนวนอน 2 เส้น (${bkC2(m + 1)} วิธี) × เส้นแนวตั้ง 2 เส้น (${bkC2(n + 1)} วิธี) = ${ans}`; } }
  const opts = [...new Set([ans, ...wrong])].slice(0, 3); while (opts.length < 3) opts.push(ans + opts.length + 1);
  const box = h('div', { class: 'bk-count ia' }, h('div', { class: 'bk-fig', html: svg }), h('div', { class: 'bk-ans' }, ...bkSh(opts).map(v => h('button', { class: 'btn bk-pick', onclick: e => { e.stopPropagation(); if (v === ans) ui.win(`ถูกต้อง! มี ${ans} รูป — ${why}`); else { e.currentTarget.disabled = true; sfx.no(); ui.note('อย่าลืมรูปใหญ่ที่เกิดจากรูปเล็กหลายรูปรวมกัน'); } } }, String(v)))));
  return { name: 'นับรูปซ่อน', ask: `ในรูปมี<b>${what}</b>ทั้งหมดกี่รูป`, el: box, note: 'นับทั้งรูปเล็กและรูปใหญ่ที่ซ้อนกัน', hint: () => 'นับรูปที่เล็กที่สุดก่อน แล้วนับรูปที่เกิดจาก 2 ชิ้น 3 ชิ้น … รวมกัน' }; }

/* ---------- ⑦ แบบรูปถัดไป ---------- */
function bkPattern(g, ui) { let items, ans, opts, rule;
  if (g <= 3) { const sh = bkSh(['c', 't', 's', 'h']), unit = bkPk([[0, 1], [0, 0, 1], [0, 1, 2], [0, 1, 1, 2]]).map(i => sh[i]), L = unit.length * 2 + bkR(0, unit.length - 1);
    const seq = Array.from({ length: L + 1 }, (_, i) => unit[i % unit.length]); items = seq.slice(0, L).map(k => BK_SHP[k](22, 44, BK_SC[k])); ans = seq[L]; opts = bkSh([...new Set([ans, ...sh.slice(0, 3)])]).slice(0, 3); if (!opts.includes(ans)) opts[0] = ans;
    rule = 'ชุด ' + unit.length + ' รูปซ้ำกันไปเรื่อย ๆ';
    const box = h('div', { class: 'bk-pat ia' }, h('div', { class: 'bk-seq' }, ...items.map(s => h('span', { html: bkSvg(44, 50, s) })), h('span', { class: 'bk-qm' }, '?')),
      h('div', { class: 'bk-ans' }, ...opts.map(k => h('button', { class: 'btn bk-pick', html: bkSvg(44, 50, BK_SHP[k](22, 44, BK_SC[k])), onclick: e => { e.stopPropagation(); if (k === ans) ui.win('ถูกต้อง! ' + rule); else { e.currentTarget.disabled = true; sfx.no(); ui.note('หาชุดที่ซ้ำกันก่อน'); } } }))));
    return { name: 'แบบรูปถัดไป', ask: 'รูปถัดไปคือรูปใด', el: box, note: 'หาว่ารูปชุดไหนซ้ำกัน', hint: () => rule }; }
  const kinds = g <= 5 ? ['add', 'mul', 'grow'] : ['mul', 'grow', 'sq', 'fib', 'alt']; const k = bkPk(kinds); let s;
  if (k === 'add') { const a = bkR(2, 20), d = bkR(3, 12); s = [0, 1, 2, 3, 4].map(i => a + d * i); rule = `เพิ่มขึ้นทีละ ${d}`; opts = [s[4], s[4] + 1, s[3] + 2 * d - 2]; }
  else if (k === 'mul') { const a = bkR(1, 5), r = bkPk([2, 3]); s = [0, 1, 2, 3, 4].map(i => a * r ** i); rule = `คูณ ${r} ทุกครั้ง`; opts = [s[4], s[3] + (s[3] - s[2]), s[4] + r]; }
  else if (k === 'grow') { const a = bkR(1, 10); s = [a]; for (let i = 1; i < 5; i++) s.push(s[i - 1] + i); rule = 'เพิ่มขึ้น 1, 2, 3, 4, …'; opts = [s[4], s[4] + 1, s[3] + 3]; }
  else if (k === 'sq') { const a = bkR(1, 4); s = [0, 1, 2, 3, 4].map(i => (a + i) ** 2); rule = 'จำนวนยกกำลังสอง'; opts = [s[4], s[3] + (s[3] - s[2]), s[4] + 1]; }
  else if (k === 'fib') { s = [bkR(1, 3), bkR(2, 5)]; for (let i = 2; i < 6; i++) s.push(s[i - 1] + s[i - 2]); s = s.slice(1); rule = 'ผลบวกของสองจำนวนก่อนหน้า'; opts = [s[4], s[3] + (s[3] - s[2]), s[4] + 1]; }
  else { const a = bkR(2, 9), d = bkR(2, 6); s = [a, a + d, a, a + 2 * d, a, a + 3 * d]; rule = `สลับกัน: ${a} กับจำนวนที่เพิ่มทีละ ${d}`; opts = [a + 3 * d, a, a + 4 * d]; }
  const shown = s.slice(0, k === 'alt' ? 5 : 4), ans2 = k === 'alt' ? s[5] : s[4]; ans = ans2; opts = [...new Set(opts.map(x => x === undefined ? ans : x))]; if (!opts.includes(ans)) opts[0] = ans; while (opts.length < 3) opts.push(ans + opts.length * 2 + 1);
  const box = h('div', { class: 'bk-pat ia' }, h('div', { class: 'bk-seq num' }, ...shown.map(v => h('span', { class: 'bk-num' }, bkN(v))), h('span', { class: 'bk-qm' }, '?')),
    h('div', { class: 'bk-ans' }, ...bkSh(opts.slice(0, 3)).map(v => h('button', { class: 'btn bk-pick', onclick: e => { e.stopPropagation(); if (v === ans) ui.win('ถูกต้อง! ' + rule); else { e.currentTarget.disabled = true; sfx.no(); ui.note('ดูว่าจากจำนวนหนึ่งไปอีกจำนวนเปลี่ยนไปเท่าไร'); } } }, bkN(v)))));
  return { name: 'แบบรูปถัดไป', ask: 'จำนวนถัดไปคือเท่าใด', el: box, note: 'ดูว่าแต่ละจำนวนเปลี่ยนไปอย่างไร', hint: () => rule }; }

/* ---------- ชุดปริศนาตามชั้น ---------- */
const BK_TYPES = [
  { id: 'match', f: bkMatch, g: [1, 9] }, { id: 'target', f: bkTarget, g: [1, 9] }, { id: 'make', f: bkMake, g: [1, 9] },
  { id: 'sudoku', f: bkSudoku, g: [1, 9] }, { id: 'scale', f: bkScale, g: [1, 9] }, { id: 'count', f: bkCount, g: [1, 9] }, { id: 'pattern', f: bkPattern, g: [1, 9] }];
let bkLast = null;
function bkPuzzle(g, ui, type) { const list = BK_TYPES.filter(t => g >= t.g[0] && g <= t.g[1] && t.id !== bkLast); const T = type ? BK_TYPES.find(t => t.id === type) : bkPk(list); bkLast = T.id; return { id: T.id, ...T.f(g, ui) }; }

/* ---------- หน้าจอพักสมอง ---------- */
function bkOpen(g, o = {}) {
  const bg = h('div', { class: 'bk-bg' + (o.demo ? ' demo' : '') }), card = h('div', { class: 'bk-card-main', role: 'dialog' }); bg.append(card); document.body.append(bg);
  let P = null, won = false, hintN = 0;
  const head = h('div', { class: 'bk-head' }), stage = h('div', { class: 'bk-stage' }), note = h('div', { class: 'bk-note' }), foot = h('div', { class: 'bk-foot' });
  const ui = { note: t => { if (won) return; note.innerHTML = t; note.classList.remove('win'); },
    win: t => { if (won) return; won = true; note.innerHTML = '🎉 ' + t; note.classList.add('win'); sfx.win(); confetti(40); say && say(String(t).replace(/<[^>]+>/g, '')); drawFoot(); } };
  const load = type => { won = false; hintN = 0; P = bkPuzzle(g, ui, type || o.type); stage.replaceChildren(P.el); ui.note(P.note);
    head.replaceChildren(h('div', { class: 'bk-mas' }, mascot(won ? 'wow' : 'happy')), h('div', { class: 'bk-ttl' }, h('div', { class: 'overline' }, `พักสมอง · ${P.name}` + (o.demo ? ` · ${BK_GRADE(g)}` : '')), h('h2', { html: P.ask })));
    say && say('พักสมอง ' + String(P.ask).replace(/<[^>]+>/g, '')); drawFoot(); };
  const drawFoot = () => foot.replaceChildren(
    won ? null : h('button', { class: 'btn', onclick: e => { e.stopPropagation(); hintN++; ui.note('💡 ' + P.hint()); } }, '💡 คำใบ้'),
    h('button', { class: 'btn', onclick: e => { e.stopPropagation(); sfx.page(); load(o.demo ? P.id : null); } }, won ? '▶ เล่นอีกข้อ' : '⟲ ข้อใหม่'),
    h('button', { class: 'btn ' + (won ? 'primary' : ''), onclick: e => { e.stopPropagation(); bg.remove(); o.onDone && o.onDone(won); } }, won ? 'ไปเรียนต่อ ›' : 'ข้ามไปก่อน'));
  card.append(head, stage, note, foot); load(); return bg; }

/* หน้าตัวอย่าง: เลือกชั้น + แบบ */
function bkDemo() {
  const names = { match: 'ย้ายไม้ขีด', target: 'เติมเครื่องหมาย', make: 'เกม 10 / 24', sudoku: 'ซูโดกุจิ๋ว', scale: 'ตาชั่งปริศนา', count: 'นับรูปซ่อน', pattern: 'แบบรูปถัดไป' };
  let g = 3, type = 'match'; const bg = h('div', { class: 'bk-demo' }), row1 = h('div', { class: 'cy-tabs' }), row2 = h('div', { class: 'cy-tabs' });
  const go = () => { document.querySelectorAll('.bk-bg').forEach(x => x.remove()); bkOpen(g, { type, demo: true, onDone: () => { } }); draw(); };
  const draw = () => { row1.replaceChildren(...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => h('button', { class: 'cy-tab' + (k === g ? ' on' : ''), onclick: () => { g = k; go(); } }, BK_GRADE(k))));
    row2.replaceChildren(...Object.entries(names).map(([k, n]) => h('button', { class: 'cy-tab' + (k === type ? ' on' : ''), onclick: () => { type = k; go(); } }, n))); };
  bg.append(h('b', null, 'ตัวอย่างเกมพักสมอง — เลือกชั้นและแบบ'), row1, row2); document.body.append(bg); go(); }

/* นับด่านที่เล่นจบ (ด่านเกมและด่านบอสที่ผ่าน รวมเล่นซ้ำ) ครบ 2 ด่าน → เปิดพักสมอง 1 ข้อบนหน้าสรุปผล · ปิด/ข้ามได้เสมอ ไม่มีคะแนน */
const BK_EVERY = 2;
function bkTick(L, wait = 2300) {
  SAVE.bkN = (SAVE.bkN || 0) + 1; if (SAVE.bkN < BK_EVERY) return; SAVE.bkN = 0;
  const g = (cityOf(L) || {}).grade || 1;
  setTimeout(() => { if (!document.querySelector('#stage .screen.result') || document.querySelector('.bk-bg')) return; bkOpen(g); }, wait); }
