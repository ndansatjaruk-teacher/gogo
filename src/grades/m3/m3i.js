/* =========================================================
   ม.3 บทที่ 1 อสมการเชิงเส้นตัวแปรเดียว — ด่าน 3101–3118 + บอส 3119 (v342 · ผู้ใช้ขอ ตามแผน 18 ด่าน) · prefix iq · เมือง 120 (ขั้วโลก)
   หมวด 1 พื้นฐาน ① เปรียบเทียบจำนวน ② สัญลักษณ์ ③ ความหมาย (สมการกับอสมการ แปลประโยค) ④ อสมการเชิงเส้นตัวแปรเดียว
   หมวด 2 คำตอบและเส้นจำนวน ⑤ ความหมายของคำตอบ ⑥ ตรวจคำตอบ ⑦ ลองแทนค่า ⑧ เขียนคำตอบบนเส้นจำนวน ⑨ อ่านอสมการจากเส้นจำนวน ⑩ คำตอบเป็นช่วง (จำนวนเต็มกับจำนวนจริง)
   หมวด 3 การแก้ ⑪ บวกลบ ⑫ คูณหารด้วยจำนวนบวก ⑬ คูณหารด้วยจำนวนลบ (ทำไมกลับเครื่องหมาย) ⑭ วงเล็บ ⑮ เศษส่วน/ทศนิยม ⑯ หลายขั้นตอน ตัวแปรสองข้าง
   หมวด 4 ⑰ แปลโจทย์ (อย่างน้อย ไม่ต่ำกว่า ไม่เกิน อย่างมาก ไม่เท่ากับ) ⑱ แก้โจทย์และแปลความหมายคำตอบ
   ผู้ใช้เน้นด่าน 8–10 และ 13 · ตัวเลือกผิดมาจากข้อผิดพลาดที่พบบ่อย (ลืมกลับเครื่องหมาย จุดโปร่ง/ทึบสลับ กระจายวงเล็บไม่ครบ ตีความคำตอบเป็นทศนิยม)
   เครื่องหมาย < > เขียนเป็น &lt; &gt; ในข้อความ HTML · หน้าสอนอยู่ใน m3id.js · ข้อมูลในโจทย์เป็นข้อมูลสมมติ
   ========================================================= */
const iqR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const iqPk = a => a[Math.floor(Math.random() * a.length)];
const IQS = { '<': '&lt;', '>': '&gt;', '<=': '≤', '>=': '≥', '!=': '≠', '=': '=' };
const IQF = { '<': '>', '>': '<', '<=': '>=', '>=': '<=', '!=': '!=', '=': '=' };          /* กลับเครื่องหมาย */
const IQO = { '<': '<=', '<=': '<', '>': '>=', '>=': '>', '!=': '=', '=': '!=' };            /* สลับจุดโปร่ง/ทึบ */
const iqS = op => IQS[op];
const iqN = n => typeof n === 'string' ? n : pnNum(n);
const iqX = (op, a, v = 'x') => `${v} ${iqS(op)} ${iqN(a)}`;                               /* x < a */
const iqPM = n => n < 0 ? ` − ${pnNum(-n)}` : ` + ${pnNum(n)}`;                              /* + 3 / − 3 */
const iqE = (a, b, v = 'x') => (a === 1 ? v : a === -1 ? '−' + v : pnNum(a) + v) + (b ? iqPM(b) : '');   /* ax + b */
const iqHold = (l, op, r) => ({ '<': l < r, '>': l > r, '<=': l <= r, '>=': l >= r, '!=': l !== r, '=': l === r })[op];
const iqGcd = (a, b) => b ? iqGcd(b, a % b) : Math.abs(a);
const iqFr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = iqGcd(n, d) || 1; n /= g; d /= g; return d === 1 ? n : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; };   /* เศษส่วนอย่างต่ำ หรือจำนวนเต็ม */
const iqClosed = op => op === '<=' || op === '>=';
const iqRight = op => op === '>' || op === '>=';
const iqSay = t => pnSay(String(t).replace(/<[^>]+>/g, ' ').replace(/&lt;/g, ' น้อยกว่า ').replace(/&gt;/g, ' มากกว่า ').replace(/≤/g, ' น้อยกว่าหรือเท่ากับ ').replace(/≥/g, ' มากกว่าหรือเท่ากับ ').replace(/≠/g, ' ไม่เท่ากับ ').replace(/(\d)\/(\d)/g, '$1 ส่วน $2').replace(/x\/(\d)/g, 'เอ็กซ์ส่วน $1').replace(/□/g, ' ช่องว่าง '));
const IQ_NEG = ' (ถ้าติดลบให้ตอบด้วยเครื่องหมาย −)';
const iqNw = t => /[฀-๿]/.test(t) ? t : `<span class="pn-nw">${t}</span>`;
const iqK = (q, kind, sig, diff, say) => { const m0 = q.mount; return Object.assign(q, { __sig: `iq${kind} ${sig}`, __kind: 'iq' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'iqq'); return m0.call(this, bd, ctx); } }); };
const iqNum = (kind, o) => iqK(Q.tgNum({ q: o.q, fig: o.fig, a: o.a, unit: o.unit, hint: o.hint, sig: 'iq' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, iqSay(o.q));
const iqOpt = (kind, o) => { const r = String(o.right), raw = [...new Set(o.opts.map(String))].filter(x => x !== r), op = [r, ...raw].slice(0, o.max || 3);
  return iqK(Q.tgOpt({ q: o.q, story: o.story, fig: o.fig, opts: op.map(iqNw), right: iqNw(r), hint: o.hint, sig: 'iq' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, iqSay((o.story ? o.story + ' ' : '') + o.q)); };
const iqTF = (text, ok, why, diff = 3) => iqK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, iqSay(text + ' ถูกต้องหรือไม่'));
/* ตัวเลือกคำตอบของอสมการ: [op, ค่า] ตัวแรกถูก */
const iqSol = (kind, q, list, hint, sig, diff, o = {}) => iqOpt(kind, { q, opts: list.map(([op, v]) => iqX(op, v)), right: iqX(...list[0]), hint, sig, diff, ...o });

/* ---------- เส้นจำนวน (SVG) ใช้ทั้งเกมและหน้าสอน ----------
   o: { lo, hi, W, H, y, rays: [{ a, op, col }], pts: [{ v, t, col, up }], tick: true } */
const IQC = { ray: '#E5487A', dot: '#2B2550', ax: '#2B2550', tk: '#5B5480', ok: '#1B8862', no: '#D9534F', b: '#2F7BC0' };
const iqX0 = (o, v) => { const pad = o.pad ?? 30; return pad + (v - o.lo) * ((o.W ?? 460) - 2 * pad) / (o.hi - o.lo); };
const iqNLs = o => { const W = o.W ?? 460, y = o.y ?? 50, X = v => iqX0(o, v), n = o.hi - o.lo, every = n > 16 ? 2 : 1; let s = '';
  s += `<line x1="8" y1="${y}" x2="${W - 8}" y2="${y}" stroke="${IQC.ax}" stroke-width="2.5"/><path d="M${W - 8} ${y} l-11 -6 v12 z M8 ${y} l11 -6 v12 z" fill="${IQC.ax}"/>`;
  for (let v = o.lo; v <= o.hi; v++) { s += `<line x1="${X(v)}" y1="${y - 7}" x2="${X(v)}" y2="${y + 7}" stroke="${IQC.tk}" stroke-width="2"/>`; if ((v - o.lo) % every === 0 || v === 0) s += `<text x="${X(v)}" y="${y + 28}" text-anchor="middle" class="iq-tk" fill="${IQC.tk}">${pnNum(v)}</text>`; }
  (o.rays || []).forEach(({ a, op, col = IQC.ray }) => { const xa = X(a), dirs = op === '!=' ? ['l', 'r'] : [iqRight(op) ? 'r' : 'l'];
    dirs.forEach(d => { const xe = d === 'r' ? W - 14 : 14; s += `<line x1="${xa}" y1="${y - 16}" x2="${xe}" y2="${y - 16}" stroke="${col}" stroke-width="6" stroke-linecap="round"/><path d="M${xe + (d === 'r' ? 8 : -8)} ${y - 16} l${d === 'r' ? -14 : 14} -9 v18 z" fill="${col}"/>`; });
    s += `<line x1="${xa}" y1="${y - 16}" x2="${xa}" y2="${y}" stroke="${col}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="${xa}" cy="${y - 16}" r="8.5" fill="${iqClosed(op) ? col : '#fff'}" stroke="${col}" stroke-width="3.5"/>`; });
  (o.pts || []).forEach(({ v, t, col = IQC.b, up = 1 }) => { s += `<circle cx="${X(v)}" cy="${y}" r="7" fill="${col}" stroke="#fff" stroke-width="2"/>` + (t ? `<text x="${X(v)}" y="${up ? y - 16 : y + 46}" text-anchor="middle" class="iq-pt" fill="${col}">${t}</text>` : ''); });
  return s; };
const iqNL = o => `<svg viewBox="0 0 ${o.W ?? 460} ${o.H ?? 86}" class="iq-nl" aria-hidden="true">${iqNLs(o)}</svg>`;
const iqLine = (op, a, lo, hi) => iqNL({ lo: lo ?? Math.min(-2, a - 4), hi: hi ?? Math.max(5, a + 4), rays: [{ a, op }] });
/* คำบรรยายเส้นจำนวน */
const iqDesc = (op, a) => `จุด${iqClosed(op) ? 'ทึบ' : 'โปร่ง'}ที่ ${iqN(a)} ลูกศรไป${op === '!=' ? 'ทั้งสองทาง' : iqRight(op) ? 'ทางขวา' : 'ทางซ้าย'}`;

/* =========================================================
   games ① … ⑱
   ========================================================= */
/* ① ทบทวนการเปรียบเทียบจำนวน */
const iqG1 = () => { const a = iqR(2, 7), b = a + iqR(1, 5), c = iqR(1, 9), d = iqR(2, 9), n = iqR(3, 9), m = iqR(2, 8), p = iqR(1, 6);
  const vs = (() => { let v; do { v = [iqR(-6, 6), iqR(-6, 6), iqR(-6, 6)]; } while (new Set(v).size < 3); return v; })(), mn = vs.indexOf(Math.min(...vs));
  const S = [-b, -a, 0, p], asc = S.join(), byAbs = [...S].sort((u, v) => Math.abs(u) - Math.abs(v) || u - v), desc = [...S].reverse(), str = A => A.map(pnNum).join(', ');
  const fr = iqPk([['−1/2', '−0.4', '−0.4'], ['−3/4', '−0.7', '−0.7'], ['−1/4', '−0.3', '−1/4'], ['−2/5', '−0.5', '−2/5']]);
  return [
    iqOpt('big', { q: `จำนวนใดมากกว่า ระหว่าง ${pnNum(-a)} กับ ${pnNum(-b)}`, opts: [pnNum(-a), pnNum(-b), 'เท่ากัน'], right: pnNum(-a), hint: `บนเส้นจำนวน ${pnNum(-a)} อยู่ทางขวาของ ${pnNum(-b)}`, sig: 'bg' + a + b, diff: 1 }),
    iqOpt('neg0', { q: `จำนวนใดน้อยกว่า ระหว่าง 0 กับ ${pnNum(-c)}`, opts: [pnNum(-c), '0', 'เท่ากัน'], right: pnNum(-c), hint: 'จำนวนลบน้อยกว่าศูนย์เสมอ', sig: 'n0' + c, diff: 1 }),
    iqOpt('left', { q: 'บนเส้นจำนวน จำนวนที่อยู่ทางซ้ายมีค่าเป็นอย่างไร เมื่อเทียบกับจำนวนที่อยู่ทางขวา', opts: ['น้อยกว่า', 'มากกว่า', 'เท่ากัน'], right: 'น้อยกว่า', hint: 'ยิ่งไปทางขวายิ่งมาก', sig: 'lf', diff: 1 }),
    iqOpt('dec', { q: `จำนวนใดน้อยกว่า ระหว่าง ${pnNum(-d - 0.5)} กับ ${pnNum(-d)}`, opts: [pnNum(-d - 0.5), pnNum(-d), 'เท่ากัน'], right: pnNum(-d - 0.5), hint: `${pnNum(-d - 0.5)} อยู่ทางซ้ายของ ${pnNum(-d)}`, sig: 'dc' + d, diff: 2 }),
    iqNum('lt', { q: `จำนวนเต็มที่มากที่สุดที่น้อยกว่า ${pnNum(-n)} คือเท่าใด` + IQ_NEG, a: -n - 1, hint: `ถัดไปทางซ้ายของ ${pnNum(-n)} หนึ่งช่อง`, sig: 'lt' + n, diff: 2 }),
    iqNum('gt', { q: `จำนวนเต็มที่น้อยที่สุดที่มากกว่า ${pnNum(-m)} คือเท่าใด` + IQ_NEG, a: -m + 1, hint: `ถัดไปทางขวาของ ${pnNum(-m)} หนึ่งช่อง`, sig: 'gt' + m, diff: 2 }),
    iqOpt('pt', { q: 'จุดใดแทนจำนวนที่น้อยที่สุด', fig: iqNL({ lo: -7, hi: 7, pts: vs.map((v, i) => ({ v, t: 'ABC'[i], col: [IQC.b, IQC.ray, IQC.ok][i] })) }), opts: ['A', 'B', 'C'].filter((_, i) => i !== mn), right: 'ABC'[mn], hint: 'จุดที่อยู่ทางซ้ายสุด', sig: 'pt' + vs, diff: 2 }),
    iqOpt('ord', { q: `เรียง ${str([p, -a, 0, -b])} จากน้อยไปมาก`, opts: [str(S), str(byAbs), str(desc)], right: str(S), hint: 'จำนวนลบที่มีค่าสัมบูรณ์มากกว่า มีค่าน้อยกว่า', sig: 'or' + asc, diff: 3 }),
    iqNum('btw', { q: `มีจำนวนเต็มกี่จำนวนที่มากกว่า ${pnNum(-a)} แต่น้อยกว่า ${c}`, a: a + c - 1, unit: 'จำนวน', hint: `นับ ${pnNum(-a + 1)} ไปจนถึง ${c - 1}`, sig: 'bt' + a + c, diff: 3 }),
    iqNum('dist', { q: `บนเส้นจำนวน ${pnNum(-a)} กับ ${d} อยู่ห่างกันกี่หน่วย`, a: a + d, unit: 'หน่วย', hint: `${a} + ${d}`, sig: 'ds' + a + d, diff: 3 }),
    iqOpt('frac', { q: `จำนวนใดมากกว่า ระหว่าง ${fr[0]} กับ ${fr[1]}`, opts: [fr[0], fr[1], 'เท่ากัน'], right: fr[2], hint: 'เปลี่ยนเป็นทศนิยมก่อน แล้วดูว่าตัวใดอยู่ทางขวา', sig: 'fr' + fr[0], diff: 4 }),
    iqTF(`${pnNum(-a)} &gt; ${pnNum(-b)}`, true, `${pnNum(-a)} อยู่ทางขวาของ ${pnNum(-b)}`, 2),
    iqTF(`0 &lt; ${pnNum(-c)}`, false, 'ศูนย์มากกว่าจำนวนลบทุกจำนวน', 2)
  ]; };

/* ② สัญลักษณ์แสดงการไม่เท่ากัน */
const iqG2 = () => { const a = iqR(2, 6), b = a + iqR(1, 5), k = iqR(3, 9), n = iqR(2, 9), m = iqR(4, 12), t = iqR(2, 8), u = iqR(5, 15);
  const pair = iqPk([[-b, -a], [-a, -b], [-a, a], [a, -b]]), rel = pair[0] < pair[1] ? '&lt;' : '&gt;';
  return [
    iqOpt('fill', { q: `เติมเครื่องหมาย: ${pnNum(pair[0])} □ ${pnNum(pair[1])}`, opts: [rel, rel === '&lt;' ? '&gt;' : '&lt;', '='], right: rel, hint: 'ดูว่าตัวใดอยู่ทางขวาบนเส้นจำนวน', sig: 'fl' + pair, diff: 1 }),
    iqOpt('rd1', { q: `x ≥ ${k} อ่านว่าอย่างไร`, opts: [`x มากกว่าหรือเท่ากับ ${k}`, `x มากกว่า ${k}`, `x น้อยกว่าหรือเท่ากับ ${k}`], right: `x มากกว่าหรือเท่ากับ ${k}`, hint: 'ขีดล่างหมายถึง “หรือเท่ากับ”', sig: 'r1' + k, diff: 1 }),
    iqOpt('rd2', { q: `x ≤ ${pnNum(-n)} อ่านว่าอย่างไร`, opts: [`x น้อยกว่าหรือเท่ากับ ${pnNum(-n)}`, `x น้อยกว่า ${pnNum(-n)}`, `x มากกว่าหรือเท่ากับ ${pnNum(-n)}`], right: `x น้อยกว่าหรือเท่ากับ ${pnNum(-n)}`, hint: 'ปากเปิดไปทางจำนวนที่มากกว่า', sig: 'r2' + n, diff: 1 }),
    iqOpt('ne', { q: `x ≠ ${t} หมายความว่าอย่างไร`, opts: [`x เป็นจำนวนใดก็ได้ ยกเว้น ${t}`, `x มากกว่า ${t}`, `x น้อยกว่า ${t}`], right: `x เป็นจำนวนใดก็ได้ ยกเว้น ${t}`, hint: '≠ อ่านว่า ไม่เท่ากับ', sig: 'ne' + t, diff: 2 }),
    iqOpt('wr1', { q: `“x น้อยกว่า ${m}” เขียนเป็นสัญลักษณ์ได้อย่างไร`, opts: [iqX('<', m), iqX('<=', m), iqX('>', m)], right: iqX('<', m), hint: 'น้อยกว่า ไม่รวมเท่ากับ', sig: 'w1' + m, diff: 2 }),
    iqOpt('wr2', { q: `“x มากกว่าหรือเท่ากับ ${pnNum(-a)}” เขียนเป็นสัญลักษณ์ได้อย่างไร`, opts: [iqX('>=', -a), iqX('>', -a), iqX('<=', -a)], right: iqX('>=', -a), hint: 'มากกว่าหรือเท่ากับ ใช้ ≥', sig: 'w2' + a, diff: 2 }),
    iqOpt('eqok', { q: 'ข้อใดเป็นจริง', opts: [`${k} ≥ ${k}`, `${k} &gt; ${k}`, `${k} &lt; ${k}`], right: `${k} ≥ ${k}`, hint: '≥ เป็นจริงเมื่อมากกว่า หรือ เท่ากัน', sig: 'eq' + k, diff: 2 }),
    iqOpt('true', { q: 'ข้อใดเป็นจริง', opts: [`${pnNum(-b)} ≤ ${pnNum(-a)}`, `${pnNum(-b)} ≥ ${pnNum(-a)}`, `${pnNum(-a)} &lt; ${pnNum(-b)}`], right: `${pnNum(-b)} ≤ ${pnNum(-a)}`, hint: `${pnNum(-b)} อยู่ทางซ้ายของ ${pnNum(-a)}`, sig: 'tr' + a + b, diff: 3 }),
    iqOpt('same', { q: 'a &gt; b มีความหมายเหมือนข้อใด', opts: ['b &lt; a', 'b &gt; a', 'a &lt; b'], right: 'b &lt; a', hint: 'อ่านจากขวาไปซ้าย: b น้อยกว่า a', sig: 'sm', diff: 3 }),
    iqNum('maxlt', { q: `จำนวนเต็มที่มากที่สุดที่ทำให้ x &lt; ${u} เป็นจริงคือเท่าใด`, a: u - 1, hint: `${u} ไม่รวม`, sig: 'ml' + u, diff: 3 }),
    iqNum('maxle', { q: `จำนวนเต็มที่มากที่สุดที่ทำให้ x ≤ ${u + 3} เป็นจริงคือเท่าใด`, a: u + 3, hint: `${u + 3} รวมด้วย`, sig: 'me' + u, diff: 3 }),
    iqNum('mingt', { q: `จำนวนเต็มที่น้อยที่สุดที่ทำให้ x &gt; ${pnNum(-n)} เป็นจริงคือเท่าใด` + IQ_NEG, a: -n + 1, hint: `ไม่รวม ${pnNum(-n)} จึงเริ่มที่จำนวนถัดไปทางขวา`, sig: 'mg' + n, diff: 4 }),
    iqTF(`${k} ≤ ${k} เป็นจริง`, true, `${k} เท่ากับ ${k} จึงเป็นจริง`, 2),
    iqTF(`${pnNum(-a)} &gt; ${pnNum(-a)} เป็นจริง`, false, 'สองจำนวนเท่ากัน จึงไม่มากกว่า', 2)
  ]; };

/* ③ ความหมายของอสมการ: สมการกับอสมการ และแปลประโยค */
const iqG3 = () => { const a = iqR(2, 9), b = iqR(3, 15), c = iqR(5, 12), d = iqR(2, 6), e = iqR(5, 20), k = iqR(3, 6), m = iqR(6, 15);
  return [
    iqOpt('isin', { q: 'ข้อใดเป็นอสมการ', opts: [`${a}x − 1 &gt; ${b}`, `${a}x − 1 = ${b}`, `${a}x − 1`], right: `${a}x − 1 &gt; ${b}`, hint: 'อสมการใช้ &lt;, &gt;, ≤, ≥ หรือ ≠', sig: 'in' + a + b, diff: 1 }),
    iqOpt('iseq', { q: 'ข้อใดเป็นสมการ', opts: [`x + ${c} = ${b + c}`, `x + ${c} ≤ ${b + c}`, `x + ${c} ≠ ${b + c}`], right: `x + ${c} = ${b + c}`, hint: 'สมการใช้เครื่องหมาย =', sig: 'eq' + b + c, diff: 1 }),
    iqOpt('diff', { q: 'สมการกับอสมการต่างกันอย่างไร', opts: ['สมการใช้ = ส่วนอสมการใช้ &lt;, &gt;, ≤, ≥ หรือ ≠', 'สมการมีตัวแปร ส่วนอสมการไม่มีตัวแปร', 'ไม่ต่างกัน'], right: 'สมการใช้ = ส่วนอสมการใช้ &lt;, &gt;, ≤, ≥ หรือ ≠', hint: 'ดูเครื่องหมายตรงกลาง', sig: 'df', diff: 1 }),
    iqOpt('t1', { q: `“สองเท่าของจำนวนหนึ่งมากกว่า ${e}” เขียนเป็นอสมการได้อย่างไร`, opts: [`2x &gt; ${e}`, `2x ≥ ${e}`, `x + 2 &gt; ${e}`], right: `2x &gt; ${e}`, hint: 'สองเท่า = คูณ 2', sig: 't1' + e, diff: 2 }),
    iqOpt('t2', { q: `“จำนวนหนึ่งบวกด้วย ${d} น้อยกว่า ${m}” เขียนเป็นอสมการได้อย่างไร`, opts: [`x + ${d} &lt; ${m}`, `${d}x &lt; ${m}`, `x + ${d} &gt; ${m}`], right: `x + ${d} &lt; ${m}`, hint: 'บวกด้วย = + ', sig: 't2' + d + m, diff: 2 }),
    iqOpt('t3', { q: `“จำนวนหนึ่งลบด้วย ${d} มากกว่าหรือเท่ากับ ${c}” เขียนเป็นอสมการได้อย่างไร`, opts: [`x − ${d} ≥ ${c}`, `x − ${d} &gt; ${c}`, `${d} − x ≥ ${c}`], right: `x − ${d} ≥ ${c}`, hint: 'จำนวนหนึ่งลบด้วย d = x − d', sig: 't3' + d + c, diff: 3 }),
    iqOpt('t4', { q: `“ครึ่งหนึ่งของจำนวนหนึ่ง น้อยกว่าหรือเท่ากับ ${a}” เขียนเป็นอสมการได้อย่างไร`, opts: [`x/2 ≤ ${a}`, `2x ≤ ${a}`, `x/2 &lt; ${a}`], right: `x/2 ≤ ${a}`, hint: 'ครึ่งหนึ่ง = หารด้วย 2', sig: 't4' + a, diff: 3 }),
    iqOpt('t5', { q: `“สามเท่าของจำนวนหนึ่งลบด้วย ${d} ไม่เท่ากับ ${b}” เขียนเป็นอสมการได้อย่างไร`, opts: [`3x − ${d} ≠ ${b}`, `3(x − ${d}) ≠ ${b}`, `3x − ${d} = ${b}`], right: `3x − ${d} ≠ ${b}`, hint: 'คูณ 3 ก่อน แล้วจึงลบ', sig: 't5' + d + b, diff: 4 }),
    iqOpt('back', { q: `อสมการ ${k}x ≤ ${e + 10} แปลเป็นข้อความได้อย่างไร`, opts: [`${k} เท่าของจำนวนหนึ่ง น้อยกว่าหรือเท่ากับ ${e + 10}`, `จำนวนหนึ่งบวก ${k} น้อยกว่าหรือเท่ากับ ${e + 10}`, `${k} เท่าของจำนวนหนึ่ง น้อยกว่า ${e + 10}`], right: `${k} เท่าของจำนวนหนึ่ง น้อยกว่าหรือเท่ากับ ${e + 10}`, hint: `${k}x = ${k} เท่าของ x`, sig: 'bk' + k + e, diff: 3 }),
    iqNum('n1', { q: `สมการ x + ${c} = ${b + c} มีคำตอบกี่คำตอบ`, a: 1, unit: 'คำตอบ', hint: `มีเพียง x = ${b} เท่านั้น`, sig: 'n1' + b + c, diff: 2 }),
    iqOpt('many', { q: `อสมการ x + ${c} &gt; ${b + c} มีคำตอบกี่คำตอบ`, opts: ['มากมายนับไม่ถ้วน', '1 คำตอบ', 'ไม่มีคำตอบ'], right: 'มากมายนับไม่ถ้วน', hint: `ทุกจำนวนที่มากกว่า ${b} เป็นคำตอบ`, sig: 'mn' + b + c, diff: 2 }),
    iqOpt('t6', { q: `“จำนวนหนึ่งเพิ่มขึ้นอีก ${d} แล้ว มากกว่าสองเท่าของจำนวนนั้น” เขียนเป็นอสมการได้อย่างไร`, opts: [`x + ${d} &gt; 2x`, `x + ${d} &gt; x + 2`, `${d}x &gt; 2x`], right: `x + ${d} &gt; 2x`, hint: 'สองเท่าของจำนวนนั้น = 2x', sig: 't6' + d, diff: 5 }),
    iqTF(`${a} + ${d} &gt; ${a} เป็นอสมการ`, true, 'มีเครื่องหมาย &gt; จึงเป็นอสมการ', 2),
    iqTF(`x + ${d} = ${m} เป็นอสมการ`, false, 'ใช้ = จึงเป็นสมการ', 2)
  ]; };

/* ④ อสมการเชิงเส้นตัวแปรเดียว */
const iqG4 = () => { const a = iqR(2, 7), b = iqR(1, 9), c = iqR(5, 20), v = iqPk(['m', 'n', 'y', 'k', 'a']), k = iqR(2, 9), s = iqR(2, 5);
  return [
    iqNum('pow', { q: 'ในอสมการเชิงเส้นตัวแปรเดียว เลขชี้กำลังของตัวแปรเป็นเท่าใด', a: 1, hint: 'เชิงเส้น = ตัวแปรกำลังหนึ่ง', sig: 'pw', diff: 1 }),
    iqOpt('var', { q: `ตัวแปรของอสมการ ${a}${v} + ${b} &gt; ${c} คือข้อใด`, opts: [v, `${a}${v}`, String(c)], right: v, hint: 'ตัวอักษรที่แทนจำนวนที่ยังไม่รู้ค่า', sig: 'vr' + v + a, diff: 1 }),
    iqOpt('yes', { q: 'ข้อใดเป็นอสมการเชิงเส้นตัวแปรเดียว', opts: [`${a}x + ${b} &gt; ${c}`, `x² + ${b} &gt; ${c}`, `x + y &lt; ${c}`], right: `${a}x + ${b} &gt; ${c}`, hint: 'มีตัวแปรตัวเดียว และกำลังหนึ่ง', sig: 'ys' + a + b, diff: 2 }),
    iqOpt('no', { q: 'ข้อใดไม่ใช่อสมการเชิงเส้นตัวแปรเดียว', opts: [`x² − ${b} ≥ 0`, `${a}x − ${b} &lt; 1`, `${c} − x ≥ ${b}`], right: `x² − ${b} ≥ 0`, hint: 'x² ไม่ใช่กำลังหนึ่ง', sig: 'no' + a + b, diff: 2 }),
    iqOpt('ne', { q: 'ข้อใดเป็นอสมการเชิงเส้นตัวแปรเดียว', opts: [`x − ${b} ≠ ${c}`, `x − ${b} = ${c}`, `x² ≠ ${c}`], right: `x − ${b} ≠ ${c}`, hint: '≠ ก็เป็นอสมการ', sig: 'nq' + b + c, diff: 3 }),
    iqOpt('two', { q: `x + y ≥ ${s} เป็นอสมการแบบใด`, opts: ['อสมการเชิงเส้นสองตัวแปร', 'อสมการเชิงเส้นตัวแปรเดียว', 'สมการ'], right: 'อสมการเชิงเส้นสองตัวแปร', hint: 'มี x และ y', sig: 'tw' + s, diff: 3 }),
    iqOpt('sq', { q: `x² &lt; ${k * k} เป็นอสมการเชิงเส้นตัวแปรเดียวหรือไม่`, opts: ['ไม่ใช่ เพราะ x ยกกำลังสอง', 'ใช่ เพราะมีตัวแปรตัวเดียว', 'ไม่ใช่ เพราะเป็นสมการ'], right: 'ไม่ใช่ เพราะ x ยกกำลังสอง', hint: 'เชิงเส้นต้องเป็นกำลังหนึ่ง', sig: 'sq' + k, diff: 3 }),
    iqNum('coef', { q: `ในอสมการ ${c} − ${s}x ≥ ${b} สัมประสิทธิ์ของ x คือเท่าใด` + IQ_NEG, a: -s, hint: `พจน์ −${s}x`, sig: 'cf' + s + c, diff: 3 }),
    iqNum('const', { q: `ในอสมการ ${a}x + ${b} &lt; ${c} ค่าคงตัวทางซ้ายคือเท่าใด`, a: b, hint: 'พจน์ที่ไม่มีตัวแปร', sig: 'cs' + a + b, diff: 2 }),
    iqOpt('par', { q: `${s}(x + ${b}) &gt; ${a}x เป็นอสมการเชิงเส้นตัวแปรเดียวหรือไม่`, opts: ['ใช่ เพราะกระจายแล้ว x ยังเป็นกำลังหนึ่ง', 'ไม่ใช่ เพราะมีวงเล็บ', 'ไม่ใช่ เพราะมี x ทั้งสองข้าง'], right: 'ใช่ เพราะกระจายแล้ว x ยังเป็นกำลังหนึ่ง', hint: 'ลองกระจายวงเล็บ', sig: 'pr' + s + b + a, diff: 4 }),
    iqOpt('xx', { q: `x(x + ${b}) &gt; ${c} เป็นอสมการเชิงเส้นตัวแปรเดียวหรือไม่`, opts: ['ไม่ใช่ เพราะกระจายแล้วได้ x²', 'ใช่ เพราะมีตัวแปรตัวเดียว', 'ใช่ เพราะไม่เห็นเลขยกกำลัง'], right: 'ไม่ใช่ เพราะกระจายแล้วได้ x²', hint: 'x × x = x²', sig: 'xx' + b + c, diff: 5 }),
    iqOpt('inv', { q: `${k}/x &gt; ${s} เป็นอสมการเชิงเส้นตัวแปรเดียวหรือไม่`, opts: ['ไม่ใช่ เพราะ x อยู่ในตัวส่วน', 'ใช่ เพราะมีตัวแปรตัวเดียว', 'ใช่ เพราะ x กำลังหนึ่ง'], right: 'ไม่ใช่ เพราะ x อยู่ในตัวส่วน', hint: 'x อยู่ในตัวส่วน = x ยกกำลังลบหนึ่ง', sig: 'iv' + k + s, diff: 5 }),
    iqTF(`0.5x + ${b} ≥ ${c} เป็นอสมการเชิงเส้นตัวแปรเดียว`, true, 'สัมประสิทธิ์เป็นทศนิยมได้', 3),
    iqTF(`xy &gt; ${s} เป็นอสมการเชิงเส้นตัวแปรเดียว`, false, 'มีสองตัวแปร และ xy มีดีกรีสอง', 3)
  ]; };

/* ⑤ ความหมายของคำตอบ */
const iqG5 = () => { const k = iqR(2, 9), j = iqR(3, 9), n = iqR(4, 9), m = iqR(2, 8), t = iqR(2, 8), w = iqR(3, 8);
  return [
    iqOpt('mean', { q: 'คำตอบของอสมการ คือข้อใด', opts: ['จำนวนที่แทนค่าตัวแปรแล้วทำให้อสมการเป็นจริง', 'จำนวนที่ทำให้สองข้างเท่ากันพอดี', 'ตัวเลขที่อยู่ทางขวาของอสมการ'], right: 'จำนวนที่แทนค่าตัวแปรแล้วทำให้อสมการเป็นจริง', hint: 'แทนค่าแล้วต้องเป็นจริง', sig: 'mn', diff: 1 }),
    iqOpt('gt', { q: `จำนวนใดเป็นคำตอบของ x &gt; ${k}`, opts: [String(k + 2), String(k), pnNum(k - 3)], right: String(k + 2), hint: `${k} &gt; ${k} เป็นเท็จ`, sig: 'gt' + k, diff: 1 }),
    iqOpt('ge', { q: `จำนวนใดเป็นคำตอบของ x ≥ ${j}`, opts: [String(j), String(j - 1), String(j - 2)], right: String(j), hint: `${j} ≥ ${j} เป็นจริง (เท่ากันก็ได้)`, sig: 'ge' + j, diff: 2 }),
    iqOpt('notlt', { q: `จำนวนใดไม่เป็นคำตอบของ x &lt; ${pnNum(-m)}`, opts: [pnNum(-m), pnNum(-m - 1), pnNum(-m - 3)], right: pnNum(-m), hint: `${pnNum(-m)} &lt; ${pnNum(-m)} เป็นเท็จ`, sig: 'nl' + m, diff: 2 }),
    iqOpt('inf', { q: `อสมการ x &gt; ${t} มีคำตอบกี่จำนวน`, opts: ['มากมายนับไม่ถ้วน', `${t} จำนวน`, '1 จำนวน'], right: 'มากมายนับไม่ถ้วน', hint: `${t + 1}, ${t + 2}, ${t}.5, … เป็นคำตอบทั้งหมด`, sig: 'if' + t, diff: 2 }),
    iqNum('cntlt', { q: `จำนวนเต็มบวกที่เป็นคำตอบของ x &lt; ${n} มีกี่จำนวน`, a: n - 1, unit: 'จำนวน', hint: `1 ถึง ${n - 1}`, sig: 'cl' + n, diff: 3 }),
    iqNum('cntle', { q: `จำนวนเต็มบวกที่เป็นคำตอบของ x ≤ ${n + 2} มีกี่จำนวน`, a: n + 2, unit: 'จำนวน', hint: `1 ถึง ${n + 2}`, sig: 'ce' + n, diff: 3 }),
    iqOpt('real', { q: `${w}.5 เป็นคำตอบของ x &gt; ${w} หรือไม่`, opts: [`เป็น เพราะ ${w}.5 &gt; ${w}`, 'ไม่เป็น เพราะคำตอบต้องเป็นจำนวนเต็ม', `ไม่เป็น เพราะ ${w}.5 ไม่ใช่ ${w + 1}`], right: `เป็น เพราะ ${w}.5 &gt; ${w}`, hint: 'ทศนิยมก็เป็นคำตอบได้', sig: 'rl' + w, diff: 3 }),
    iqOpt('ne', { q: `จำนวนใดไม่เป็นคำตอบของ x ≠ ${t}`, opts: [String(t), String(t + 1), String(t - 1)], right: String(t), hint: `ทุกจำนวนยกเว้น ${t}`, sig: 'ne' + t, diff: 3 }),
    iqOpt('rev', { q: `${k} &lt; x มีความหมายเหมือนข้อใด`, opts: [iqX('>', k), iqX('<', k), iqX('>=', k)], right: iqX('>', k), hint: `อ่านจากขวาไปซ้าย: x มากกว่า ${k}`, sig: 'rv' + k, diff: 3 }),
    iqNum('ming', { q: `จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบของ x &gt; ${pnNum(-j)} คือเท่าใด` + IQ_NEG, a: -j + 1, hint: `ไม่รวม ${pnNum(-j)}`, sig: 'mg' + j, diff: 4 }),
    iqNum('maxh', { q: `จำนวนเต็มที่มากที่สุดที่เป็นคำตอบของ x &lt; ${n}.5 คือเท่าใด`, a: n, hint: `${n} &lt; ${n}.5 แต่ ${n + 1} ไม่ใช่`, sig: 'mh' + n, diff: 4 }),
    iqTF(`${pnNum(-m - 0.5)} เป็นคำตอบของ x &lt; ${pnNum(-m)}`, true, `${pnNum(-m - 0.5)} อยู่ทางซ้ายของ ${pnNum(-m)}`, 3),
    iqTF(`${pnNum(-m)} เป็นคำตอบของ x &lt; ${pnNum(-m)}`, false, 'เท่ากันไม่ใช่น้อยกว่า', 3)
  ]; };

/* ⑥ ตรวจสอบคำตอบโดยแทนค่า */
const iqG6 = () => { const a = iqR(2, 5), b = iqR(1, 6), x = (() => { let v; do { v = iqR(-3, 5); } while (a * v - b === v); return v; })(), c0 = a * x - b, c = c0 + iqPk([-2, -1, 1, 2]), op = iqPk(['>', '>=']), ok = iqHold(c0, op, c);
  const p = iqR(2, 4), q = iqR(1, 7), r = p * iqR(2, 5) + q;                 /* px + q < r : x < (r − q)/p */
  const bnd = (r - q) / p, s5 = iqR(4, 9), t5 = iqR(1, 3);                   /* s − x ≤ t → x ≥ s − t */
  const g = iqR(1, 4), sset = g + 3;                                         /* x − sset ≥ −g → x ≥ 3 */
  const yy = iqR(2, 4), m2 = -2 * -yy + 1;
  const L = [-2, -1, 0, 1, 2, 3], d = iqR(1, 3), cnt = L.filter(v => 2 * v - d > 0).length;
  const u = iqR(1, 4), lhs = 4 * u - 1, rhs = 2 * u + 7;
  return [
    iqNum('val', { q: `แทน x = ${pnNum(x)} ใน ${iqE(a, -b)} จะได้ค่าเท่าใด` + IQ_NEG, a: c0, hint: `${a} × (${pnNum(x)}) − ${b}`, sig: 'v' + a + b + x, diff: 1 }),
    iqOpt('why', { q: `x = ${pnNum(x)} เป็นคำตอบของ ${iqE(a, -b)} ${iqS(op)} ${pnNum(c)} หรือไม่`, opts: [ok ? `เป็น เพราะ ${pnNum(c0)} ${iqS(op)} ${pnNum(c)} เป็นจริง` : `ไม่เป็น เพราะ ${pnNum(c0)} ${iqS(op)} ${pnNum(c)} เป็นเท็จ`, ok ? `ไม่เป็น เพราะ ${pnNum(c0)} ${iqS(op)} ${pnNum(c)} เป็นเท็จ` : `เป็น เพราะ ${pnNum(c0)} ${iqS(op)} ${pnNum(c)} เป็นจริง`, iqHold(x, op, c) ? `เป็น เพราะ ${pnNum(x)} ${iqS(op)} ${pnNum(c)}` : `ไม่เป็น เพราะ ${pnNum(x)} ${iqS(op)} ${pnNum(c)} เป็นเท็จ`], right: ok ? `เป็น เพราะ ${pnNum(c0)} ${iqS(op)} ${pnNum(c)} เป็นจริง` : `ไม่เป็น เพราะ ${pnNum(c0)} ${iqS(op)} ${pnNum(c)} เป็นเท็จ`, hint: `แทนค่าก่อน: ${iqE(a, -b)} = ${pnNum(c0)} (อย่าเทียบ x กับ ${pnNum(c)} ตรง ๆ)`, sig: 'w' + a + b + x + c + op, diff: 2 }),
    iqOpt('which', { q: `จำนวนใดเป็นคำตอบของ ${iqE(p, q)} &lt; ${r}`, opts: [String(bnd - 1), String(bnd), String(bnd + 2)], right: String(bnd - 1), hint: `แทน x = ${bnd} ได้ ${r} &lt; ${r} เป็นเท็จ`, sig: 'wh' + p + q + r, diff: 2 }),
    iqOpt('not', { q: `จำนวนใดไม่เป็นคำตอบของ ${s5} − x ≤ ${t5}`, opts: [String(s5 - t5 - 1), String(s5 - t5), String(s5 - t5 + 2)], right: String(s5 - t5 - 1), hint: `แทน x = ${s5 - t5 - 1} ได้ ${t5 + 1} ≤ ${t5} เป็นเท็จ`, sig: 'nt' + s5 + t5, diff: 3 }),
    iqOpt('set', { q: `ข้อใดทุกจำนวนเป็นคำตอบของ x − ${sset} ≥ ${pnNum(-g)}`, opts: ['3, 4, 5', '2, 3, 4', '0, 1, 2'], right: '3, 4, 5', hint: 'ตรวจทีละจำนวน: x − ' + sset + ' ต้องไม่น้อยกว่า ' + pnNum(-g), sig: 'st' + sset, diff: 3 }),
    iqNum('cnt', { q: `จาก −2, −1, 0, 1, 2, 3 มีกี่จำนวนที่เป็นคำตอบของ 2x − ${d} &gt; 0`, a: cnt, unit: 'จำนวน', hint: 'แทนค่าทีละจำนวน', sig: 'cn' + d, diff: 4 }),
    iqOpt('sign', { q: `แทน x = ${pnNum(-yy)} ใน −2x + 1 &gt; 5 ได้ผลอย่างไร`, opts: [`${m2} &gt; 5 เป็น${m2 > 5 ? 'จริง' : 'เท็จ'}`, `${pnNum(-2 * yy + 1)} &gt; 5 เป็นเท็จ`, `${m2} &gt; 5 เป็น${m2 > 5 ? 'เท็จ' : 'จริง'}`], right: `${m2} &gt; 5 เป็น${m2 > 5 ? 'จริง' : 'เท็จ'}`, hint: `−2 × (${pnNum(-yy)}) = ${2 * yy} (ลบคูณลบได้บวก)`, sig: 'sg' + yy, diff: 4 }),
    iqNum('lhs', { q: `แทน x = ${u} ใน 4x − 1 ≤ 2x + 7 ข้างซ้ายมีค่าเท่าใด`, a: lhs, hint: `4 × ${u} − 1`, sig: 'lh' + u, diff: 3 }),
    iqOpt('both', { q: `x = ${u} เป็นคำตอบของ 4x − 1 ≤ 2x + 7 หรือไม่`, opts: [`${iqHold(lhs, '<=', rhs) ? 'เป็น' : 'ไม่เป็น'} เพราะ ${lhs} ≤ ${rhs} เป็น${iqHold(lhs, '<=', rhs) ? 'จริง' : 'เท็จ'}`, `${iqHold(lhs, '<=', rhs) ? 'ไม่เป็น' : 'เป็น'} เพราะ ${lhs} ≤ ${rhs} เป็น${iqHold(lhs, '<=', rhs) ? 'เท็จ' : 'จริง'}`, 'บอกไม่ได้ เพราะมี x ทั้งสองข้าง'], right: `${iqHold(lhs, '<=', rhs) ? 'เป็น' : 'ไม่เป็น'} เพราะ ${lhs} ≤ ${rhs} เป็น${iqHold(lhs, '<=', rhs) ? 'จริง' : 'เท็จ'}`, hint: `แทนทั้งสองข้าง: ซ้าย ${lhs} ขวา ${rhs}`, sig: 'bo' + u, diff: 4 }),
    iqOpt('dec', { q: `x = ${t5 + 1}.5 เป็นคำตอบของ 2x &gt; ${2 * t5 + 2} หรือไม่`, opts: [`เป็น เพราะ ${2 * t5 + 3} &gt; ${2 * t5 + 2}`, 'ไม่เป็น เพราะไม่ใช่จำนวนเต็ม', `ไม่เป็น เพราะ ${t5 + 1}.5 &lt; ${2 * t5 + 2}`], right: `เป็น เพราะ ${2 * t5 + 3} &gt; ${2 * t5 + 2}`, hint: 'แทนค่าแล้วเป็นจริง ก็เป็นคำตอบ', sig: 'dc' + t5, diff: 4 }),
    iqNum('neg', { q: `แทน x = ${pnNum(-g)} ใน ${s5} − 3x จะได้ค่าเท่าใด`, a: s5 + 3 * g, hint: `${s5} − 3 × (${pnNum(-g)})`, sig: 'ng' + s5 + g, diff: 3 }),
    iqTF(`x = 0 เป็นคำตอบของ ${s5} − x &gt; ${s5 - 1}`, true, `${s5} &gt; ${s5 - 1}`, 3),
    iqTF(`x = ${bnd} เป็นคำตอบของ ${iqE(p, q)} &lt; ${r}`, false, `${r} &lt; ${r} เป็นเท็จ`, 3)
  ]; };

/* ⑦ หาคำตอบโดยลองแทนค่า */
const iqG7 = () => { const a = iqR(2, 4), t = iqR(2, 5), b = iqR(1, 6), c = a * t + b;     /* ax + b > c → x > t */
  const p = iqR(2, 3), s = iqR(3, 6), q = iqR(1, 9), r = p * s + q;                   /* px + q ≥ r → x ≥ s */
  const e = iqR(3, 5), f = iqR(2, 5), g = e * f - iqR(1, 3);                          /* ex − ? < g */
  const k = iqR(2, 4), n = iqR(3, 6), m = iqR(4, 9), h = iqR(3, 7), z = iqR(2, 5);
  const big = (g + 3) / e, maxI = Math.ceil(big) - 1;
  return [
    iqNum('first', { q: `ลองแทน x = 1, 2, 3, … ใน ${iqE(a, b)} &gt; ${c} จำนวนแรกที่ทำให้เป็นจริงคือเท่าใด`, a: t + 1, hint: `x = ${t} ได้ ${c} &gt; ${c} เป็นเท็จ`, sig: 'f' + a + b + t, diff: 2 }),
    iqNum('minge', { q: `จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบของ ${iqE(p, q)} ≥ ${r} คือเท่าใด`, a: s, hint: `x = ${s} ได้ ${r} ≥ ${r} เป็นจริง`, sig: 'mg' + p + q + s, diff: 2 }),
    iqNum('maxlt', { q: `จำนวนเต็มที่มากที่สุดที่เป็นคำตอบของ ${e}x − 3 &lt; ${g} คือเท่าใด`, a: maxI, hint: `ลองแทน x = ${maxI} และ ${maxI + 1}`, sig: 'ml' + e + g, diff: 3 }),
    iqNum('cnt', { q: `จำนวนเต็มบวกที่เป็นคำตอบของ ${k}x + 1 ≤ ${k * n + 1} มีกี่จำนวน`, a: n, unit: 'จำนวน', hint: `x = ${n} ได้ ${k * n + 1} ≤ ${k * n + 1} เป็นจริง`, sig: 'cn' + k + n, diff: 3 }),
    iqOpt('conc', { q: `ลองแทนค่าใน ${iqE(a, b)} &gt; ${c} พบว่า x = ${t} เป็นเท็จ แต่ x = ${t + 1}, ${t + 2}, ${t + 3} เป็นจริง ควรสรุปอย่างไร`, opts: [`คำตอบน่าจะเป็นทุกจำนวนที่มากกว่า ${t} (ต้องตรวจจำนวนระหว่าง ${t} กับ ${t + 1} ด้วย)`, `คำตอบมีแค่ ${t + 1}, ${t + 2}, ${t + 3}`, `คำตอบคือ ${t + 1} เท่านั้น`], right: `คำตอบน่าจะเป็นทุกจำนวนที่มากกว่า ${t} (ต้องตรวจจำนวนระหว่าง ${t} กับ ${t + 1} ด้วย)`, hint: 'การลองแทนค่าบอกแนวโน้ม แต่คำตอบมีมากกว่าที่ลอง', sig: 'cc' + a + b + t, diff: 3 }),
    iqNum('neg', { q: `จำนวนเต็มที่มากที่สุดที่เป็นคำตอบของ x + ${h} &lt; ${pnNum(h - z)} คือเท่าใด` + IQ_NEG, a: -z - 1, hint: `x = ${pnNum(-z)} ได้ ${pnNum(h - z)} &lt; ${pnNum(h - z)} เป็นเท็จ`, sig: 'ng' + h + z, diff: 4 }),
    iqOpt('pick', { q: `จำนวนใดเป็นคำตอบของ ${2 * m} − 2x &gt; ${pnNum(2 * m - 2 * z)}`, opts: [String(z - 1), String(z), String(z + 2)], right: String(z - 1), hint: `แทน x = ${z} ได้ ${pnNum(2 * m - 2 * z)} &gt; ${pnNum(2 * m - 2 * z)} เป็นเท็จ`, sig: 'pk' + m + z, diff: 4 }),
    iqNum('minneg', { q: `จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบของ ${m} − x &lt; ${pnNum(m - n)} คือเท่าใด`, a: n + 1, hint: `x = ${n} ได้ ${pnNum(m - n)} &lt; ${pnNum(m - n)} เป็นเท็จ`, sig: 'mn' + m + n, diff: 5 }),
    iqOpt('eq', { q: `x = ${s} ทำให้ ${iqE(p, q)} = ${r} พอดี แล้ว ${iqE(p, q)} &gt; ${r} มีคำตอบเป็นข้อใด`, opts: [iqX('>', s), iqX('>=', s), iqX('<', s)], right: iqX('>', s), hint: `ลองแทน ${s + 1} (จริง) และ ${s - 1} (เท็จ)`, sig: 'eq' + p + q + s, diff: 4 }),
    iqNum('even', { q: `จำนวนคู่ที่น้อยที่สุดที่เป็นคำตอบของ 3x &gt; ${3 * (2 * f) + 1} คือเท่าใด`, a: 2 * f + 2, hint: `3 × ${2 * f} = ${6 * f} ยังไม่มากกว่า ${6 * f + 1}`, sig: 'ev' + f, diff: 5 }),
    iqNum('cneg', { q: `จำนวนเต็มลบที่เป็นคำตอบของ x + ${n} ≥ 0 มีกี่จำนวน`, a: n, unit: 'จำนวน', hint: `${pnNum(-n)}, …, −1`, sig: 'cg' + n, diff: 4 }),
    iqTF(`x = 0 เป็นคำตอบของ ${h} − x &gt; ${h - 1}`, true, `${h} &gt; ${h - 1}`, 3),
    iqTF(`x = ${t} เป็นคำตอบของ ${iqE(a, b)} &gt; ${c}`, false, `${c} &gt; ${c} เป็นเท็จ`, 3)
  ]; };

/* ⑧ เขียนคำตอบบนเส้นจำนวน (เน้น) */
const iqG8 = () => { const a = iqR(-4, 4), b = iqR(-3, 4), c = iqR(1, 5), d = iqR(-5, -1), e = iqR(-2, 3), f = iqR(-3, 3);
  const opD = iqPk(['>', '<', '>=', '<=']), err = iqPk(['dot', 'dir', 'ok']), shown = err === 'dot' ? IQO[opD] : err === 'dir' ? IQF[opD] : opD;
  const opF = iqPk(['>=', '>']);
  return [
    iqOpt('dot1', { q: `เขียน x &gt; ${pnNum(a)} บนเส้นจำนวน ที่ ${pnNum(a)} ใช้จุดแบบใด`, opts: [`จุดโปร่ง (ไม่รวม ${pnNum(a)})`, `จุดทึบ (รวม ${pnNum(a)})`, 'ไม่ต้องมีจุด'], right: `จุดโปร่ง (ไม่รวม ${pnNum(a)})`, hint: '&gt; ไม่มีเท่ากับ', sig: 'd1' + a, diff: 1 }),
    iqOpt('dot2', { q: `เขียน x ≤ ${pnNum(b)} บนเส้นจำนวน ที่ ${pnNum(b)} ใช้จุดแบบใด`, opts: [`จุดทึบ (รวม ${pnNum(b)})`, `จุดโปร่ง (ไม่รวม ${pnNum(b)})`, 'ไม่ต้องมีจุด'], right: `จุดทึบ (รวม ${pnNum(b)})`, hint: '≤ รวมเท่ากับด้วย', sig: 'd2' + b, diff: 1 }),
    iqOpt('dir1', { q: `เขียน x ≥ ${pnNum(e)} บนเส้นจำนวน ลูกศรชี้ไปทางใด`, opts: ['ทางขวา', 'ทางซ้าย', 'ทั้งสองทาง'], right: 'ทางขวา', hint: 'มากกว่า = ไปทางขวา', sig: 'r1' + e, diff: 1 }),
    iqOpt('dir2', { q: `เขียน x &lt; ${pnNum(d)} บนเส้นจำนวน ลูกศรชี้ไปทางใด`, opts: ['ทางซ้าย', 'ทางขวา', 'ทั้งสองทาง'], right: 'ทางซ้าย', hint: 'น้อยกว่า = ไปทางซ้าย', sig: 'r2' + d, diff: 1 }),
    iqOpt('full', { q: `x ≥ ${pnNum(d)} เขียนบนเส้นจำนวนแบบใด`, opts: [iqDesc('>=', d), iqDesc('>', d), iqDesc('<=', d)], right: iqDesc('>=', d), hint: 'ดูทั้งจุดและทิศทาง', sig: 'fl' + d, diff: 2 }),
    iqOpt('check', { q: `รูปนี้เขียนแทน ${iqX(opD, f)} ถูกต้องหรือไม่`, fig: iqLine(shown, f), opts: ['ถูกต้อง', `ไม่ถูก ต้องใช้จุด${iqClosed(opD) ? 'ทึบ' : 'โปร่ง'}`, `ไม่ถูก ลูกศรต้องไป${iqRight(opD) ? 'ทางขวา' : 'ทางซ้าย'}`], right: err === 'ok' ? 'ถูกต้อง' : err === 'dot' ? `ไม่ถูก ต้องใช้จุด${iqClosed(opD) ? 'ทึบ' : 'โปร่ง'}` : `ไม่ถูก ลูกศรต้องไป${iqRight(opD) ? 'ทางขวา' : 'ทางซ้าย'}`, hint: 'ตรวจจุดก่อน แล้วตรวจทิศทาง', sig: 'ck' + opD + f + err, diff: 3 }),
    iqOpt('rev', { q: `${c} &lt; x เขียนบนเส้นจำนวนแบบใด`, opts: [iqDesc('>', c), iqDesc('<', c), iqDesc('>=', c)], right: iqDesc('>', c), hint: `${c} &lt; x คือ x &gt; ${c}`, sig: 'rv' + c, diff: 3 }),
    iqOpt('rev2', { q: `${pnNum(d)} ≥ x เขียนบนเส้นจำนวนแบบใด`, opts: [iqDesc('<=', d), iqDesc('>=', d), iqDesc('<', d)], right: iqDesc('<=', d), hint: `${pnNum(d)} ≥ x คือ x ≤ ${pnNum(d)}`, sig: 'r3' + d, diff: 4 }),
    iqOpt('ne', { q: `x ≠ ${pnNum(e)} เขียนบนเส้นจำนวนแบบใด`, opts: [iqDesc('!=', e), `จุดทึบที่ ${pnNum(e)} ลูกศรไปทั้งสองทาง`, iqDesc('>', e)], right: iqDesc('!=', e), hint: `ทุกจำนวนยกเว้น ${pnNum(e)}`, sig: 'ne' + e, diff: 4 }),
    iqNum('first', { q: `ระบายเส้นจำนวนของ x &gt; ${pnNum(a)} จำนวนเต็มที่น้อยที่สุดในส่วนที่ระบายคือเท่าใด` + IQ_NEG, a: a + 1, hint: `จุดโปร่งที่ ${pnNum(a)} ไม่รวม`, sig: 'fs' + a, diff: 3 }),
    iqNum('fig', { q: 'จากรูป จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบคือเท่าใด' + IQ_NEG, fig: iqLine(opF, b), a: opF === '>=' ? b : b + 1, hint: opF === '>=' ? 'จุดทึบ รวมจุดนั้นด้วย' : 'จุดโปร่ง ไม่รวมจุดนั้น', sig: 'fg' + opF + b, diff: 4 }),
    iqTF(`x ≤ ${c} ใช้จุดทึบที่ ${c}`, true, '≤ รวม ' + c, 2),
    iqTF(`x &lt; ${pnNum(d)} ลูกศรชี้ไปทางขวา`, false, 'น้อยกว่า ลูกศรไปทางซ้าย', 2)
  ]; };

/* ⑨ เขียนอสมการจากเส้นจำนวน (เน้น) */
const iqG9 = () => { const out = [], used = new Set();
  [['>', 1], ['<=', 1], ['>=', 2], ['<', 2], ['>', 3], ['<=', 3], ['>=', 4]].forEach(([op, diff]) => { let a; do { a = iqR(-5, 5); } while (used.has(op + a)); used.add(op + a);
    out.push(iqOpt('read', { q: 'รูปนี้แทนอสมการใด', fig: iqLine(op, a), opts: [iqX(op, a), iqX(IQO[op], a), iqX(IQF[op], a)], right: iqX(op, a), hint: `จุด${iqClosed(op) ? 'ทึบ (มีเท่ากับ)' : 'โปร่ง (ไม่มีเท่ากับ)'} ลูกศรไป${iqRight(op) ? 'ขวา (มากกว่า)' : 'ซ้าย (น้อยกว่า)'}`, sig: 'rd' + op + a, diff })); });
  const e = iqR(-3, 3), m = iqR(-2, 4), n = iqR(-4, 2), k = iqR(-3, 3);
  out.push(iqOpt('ne', { q: 'รูปนี้แทนอสมการใด', fig: iqLine('!=', e), opts: [iqX('!=', e), iqX('>', e), iqX('<', e)], right: iqX('!=', e), hint: 'ลูกศรสองทาง เว้นเพียงจุดเดียว', sig: 'ne' + e, diff: 3 }));
  out.push(iqNum('max', { q: 'จากรูป จำนวนเต็มที่มากที่สุดที่เป็นคำตอบคือเท่าใด' + IQ_NEG, fig: iqLine('<', m), a: m - 1, hint: 'จุดโปร่ง ไม่รวมจุดนั้น', sig: 'mx' + m, diff: 4 }));
  out.push(iqNum('max2', { q: 'จากรูป จำนวนเต็มที่มากที่สุดที่เป็นคำตอบคือเท่าใด' + IQ_NEG, fig: iqLine('<=', n), a: n, hint: 'จุดทึบ รวมจุดนั้นด้วย', sig: 'm2' + n, diff: 3 }));
  out.push(iqOpt('notin', { q: 'จากรูป จำนวนใดไม่เป็นคำตอบ', fig: iqLine('>', k), opts: [pnNum(k), pnNum(k + 0.5), pnNum(k + 3)], right: pnNum(k), hint: 'จุดโปร่ง ไม่รวมจุดนั้น', sig: 'ni' + k, diff: 4 }));
  out.push(iqOpt('rev', { q: 'รูปนี้แทนอสมการใด', fig: iqLine('>=', k), opts: [`${pnNum(k)} ≤ x`, `${pnNum(k)} ≥ x`, `${pnNum(k)} &lt; x`], right: `${pnNum(k)} ≤ x`, hint: `${pnNum(k)} ≤ x คือ x ≥ ${pnNum(k)}`, sig: 'rv' + k, diff: 5 }));
  out.push(iqTF(`จุดโปร่งบนเส้นจำนวนหมายความว่าไม่รวมจำนวนนั้น`, true, 'ใช้กับ &lt; และ &gt;', 2));
  return out; };

/* ⑩ คำตอบเป็นช่วง: จำนวนเต็มกับจำนวนจริง (เน้น) */
const iqG10 = () => { const a = iqR(2, 7), k = iqR(3, 8), n = iqR(3, 9), b = iqR(2, 6), m = iqR(2, 6), h = iqR(2, 6);
  return [
    iqOpt('between', { q: `จำนวนที่อยู่ระหว่าง ${a} กับ ${a + 1} เป็นคำตอบของ x &gt; ${a} หรือไม่`, opts: [`เป็นทุกจำนวน เช่น ${a}.1, ${a}.5, ${a}.99`, 'ไม่เป็น เพราะไม่ใช่จำนวนเต็ม', `เป็นเฉพาะ ${a}.5`], right: `เป็นทุกจำนวน เช่น ${a}.1, ${a}.5, ${a}.99`, hint: 'คำตอบเป็นช่วงต่อเนื่อง', sig: 'bw' + a, diff: 2 }),
    iqOpt('about', { q: `ข้อใดถูกต้องเกี่ยวกับคำตอบของ x ≥ ${b}`, opts: [`${b} เป็นคำตอบ และทุกจำนวนที่มากกว่า ${b} ก็เป็นคำตอบ`, `มีคำตอบเดียวคือ ${b}`, `คำตอบคือ ${b + 1}, ${b + 2}, ${b + 3} เท่านั้น`], right: `${b} เป็นคำตอบ และทุกจำนวนที่มากกว่า ${b} ก็เป็นคำตอบ`, hint: 'ระบายตั้งแต่จุดทึบไปทางขวาทั้งหมด', sig: 'ab' + b, diff: 2 }),
    iqNum('nat', { q: `จำนวนนับที่เป็นคำตอบของ x ≤ ${k} มีกี่จำนวน`, a: k, unit: 'จำนวน', hint: `1, 2, …, ${k}`, sig: 'nt' + k, diff: 2 }),
    iqOpt('intp', { q: `คำตอบของ x &lt; ${m + 2} เมื่อ x เป็นจำนวนเต็มบวก คือข้อใด`, opts: [Array.from({ length: m + 1 }, (_, i) => i + 1).join(', '), Array.from({ length: m + 2 }, (_, i) => i + 1).join(', '), `ทุกจำนวนที่น้อยกว่า ${m + 2} เช่น ${m + 1}.9, 0, −3`], right: Array.from({ length: m + 1 }, (_, i) => i + 1).join(', '), hint: `${m + 2} ไม่รวม และต้องเป็นจำนวนเต็มบวก`, sig: 'ip' + m, diff: 3 }),
    iqOpt('realp', { q: `คำตอบของ x &lt; ${m + 2} เมื่อ x เป็นจำนวนจริง คือข้อใด`, opts: [`ทุกจำนวนที่น้อยกว่า ${m + 2} เช่น ${m + 1}.9, 0, −3`, Array.from({ length: m + 1 }, (_, i) => i + 1).join(', '), `0, 1, 2, …, ${m + 1}`], right: `ทุกจำนวนที่น้อยกว่า ${m + 2} เช่น ${m + 1}.9, 0, −3`, hint: 'จำนวนจริงรวมทศนิยมและจำนวนลบ', sig: 'rp' + m, diff: 3 }),
    iqOpt('half', { q: `ถ้า x เป็นจำนวนเต็ม คำตอบของ x &gt; ${h}.5 เขียนได้อย่างไร`, opts: [`${h + 1}, ${h + 2}, ${h + 3}, …`, `${h}, ${h + 1}, ${h + 2}, …`, `${h}.5, ${h + 1}, ${h + 1}.5, …`], right: `${h + 1}, ${h + 2}, ${h + 3}, …`, hint: `จำนวนเต็มแรกที่มากกว่า ${h}.5 คือ ${h + 1}`, sig: 'hf' + h, diff: 4 }),
    iqNum('pos', { q: `จำนวนเต็มบวกที่น้อยกว่า 10 และเป็นคำตอบของ x &gt; ${n} มีกี่จำนวน`, a: 9 - n, unit: 'จำนวน', hint: `${n + 1} ถึง 9`, sig: 'ps' + n, diff: 3 }),
    iqNum('negc', { q: `จำนวนเต็มลบที่เป็นคำตอบของ x &gt; ${pnNum(-k)} มีกี่จำนวน`, a: k - 1, unit: 'จำนวน', hint: `${pnNum(-k + 1)} ถึง −1`, sig: 'nc' + k, diff: 4 }),
    iqNum('odd', { q: `จำนวนคี่บวกที่เป็นคำตอบของ x &lt; ${2 * b} มีกี่จำนวน`, a: b, unit: 'จำนวน', hint: `1, 3, …, ${2 * b - 1}`, sig: 'od' + b, diff: 4 }),
    iqOpt('sameZ', { q: `ถ้า x เป็นจำนวนเต็ม อสมการ x &gt; ${a} กับ x ≥ ${a + 1} มีคำตอบเป็นอย่างไร`, opts: ['เหมือนกันทุกตัว', `x &gt; ${a} มีคำตอบมากกว่า`, `ต่างกันที่ ${a}`], right: 'เหมือนกันทุกตัว', hint: `จำนวนเต็มที่มากกว่า ${a} เริ่มที่ ${a + 1}`, sig: 'sz' + a, diff: 5 }),
    iqOpt('sameR', { q: `ถ้า x เป็นจำนวนจริง อสมการ x &gt; ${a} กับ x ≥ ${a + 1} มีคำตอบเป็นอย่างไร`, opts: [`ต่างกัน เช่น ${a}.5 เป็นคำตอบของ x &gt; ${a} แต่ไม่ใช่ของ x ≥ ${a + 1}`, 'เหมือนกันทุกตัว', `ต่างกันที่ ${a} เท่านั้น`], right: `ต่างกัน เช่น ${a}.5 เป็นคำตอบของ x &gt; ${a} แต่ไม่ใช่ของ x ≥ ${a + 1}`, hint: 'จำนวนจริงมีทศนิยมระหว่างจำนวนเต็ม', sig: 'sr' + a, diff: 5 }),
    iqOpt('eqv', { q: `สมการ x + 1 = ${b + 1} มีคำตอบ x = ${b} แล้วอสมการ x + 1 &gt; ${b + 1} มีคำตอบเป็นข้อใด`, opts: [`x &gt; ${b} (หลายจำนวน)`, `x = ${b} เท่านั้น`, `x = ${b + 1} เท่านั้น`], right: `x &gt; ${b} (หลายจำนวน)`, hint: 'สมการมีคำตอบเดียว อสมการมีคำตอบเป็นช่วง', sig: 'ev' + b, diff: 3 }),
    iqTF(`${a}.25 เป็นคำตอบของ x &gt; ${a}`, true, `${a}.25 &gt; ${a}`, 3)
  ]; };

/* ⑪ บวก/ลบทั้งสองข้าง */
const iqG11 = () => { const a = iqR(2, 9), b = iqR(3, 15), c = iqR(2, 9), d = iqR(4, 12), e = iqR(2, 8), f = iqR(3, 12), g = iqR(2, 6), h = iqR(3, 9), m = iqR(2, 7);
  return [
    iqOpt('rule', { q: 'บวกหรือลบจำนวนเดียวกันทั้งสองข้างของอสมการ เครื่องหมายอสมการเป็นอย่างไร', opts: ['ไม่เปลี่ยน', 'ต้องกลับเครื่องหมาย', 'กลับเครื่องหมายเมื่อบวกจำนวนลบ'], right: 'ไม่เปลี่ยน', hint: 'เลื่อนทั้งสองข้างไปทางเดียวกัน ลำดับไม่เปลี่ยน', sig: 'ru', diff: 1 }),
    iqNum('box1', { q: `x + ${a} &gt; ${b} ลบ ${a} ทั้งสองข้าง ได้ x &gt; □ ช่อง □ คือเท่าใด` + IQ_NEG, a: b - a, hint: `${b} − ${a}`, sig: 'b1' + a + b, diff: 1 }),
    iqNum('box2', { q: `x − ${c} ≤ ${d} บวก ${c} ทั้งสองข้าง ได้ x ≤ □ ช่อง □ คือเท่าใด`, a: d + c, hint: `${d} + ${c}`, sig: 'b2' + c + d, diff: 1 }),
    iqSol('s1', `แก้อสมการ x + ${e} ≥ ${f}`, [['>=', f - e], ['>=', f + e], ['<=', f - e]], `ลบ ${e} ทั้งสองข้าง`, 's1' + e + f, 2),
    iqSol('s2', `แก้อสมการ x − ${g} &lt; ${pnNum(-h)}`, [['<', g - h], ['<', -g - h], ['>', g - h]], `บวก ${g} ทั้งสองข้าง: ${pnNum(-h)} + ${g}`, 's2' + g + h, 2),
    iqSol('s3', `แก้อสมการ ${a} + x &gt; ${pnNum(-c)}`, [['>', -c - a], ['>', a - c], ['<', -c - a]], `ลบ ${a} ทั้งสองข้าง`, 's3' + a + c, 3),
    iqSol('right', `แก้อสมการ ${d} ≥ x + ${m}`, [['<=', d - m], ['>=', d - m], ['<=', d + m]], `${d} − ${m} ≥ x คือ x ≤ ${pnNum(d - m)}`, 'rt' + d + m, 3),
    iqSol('dec', `แก้อสมการ x − ${m}.5 ≥ ${g}.5`, [['>=', m + g + 1], ['>=', g - m], ['<=', m + g + 1]], `บวก ${m}.5 ทั้งสองข้าง`, 'dc' + m + g, 3),
    iqSol('xx', `แก้อสมการ 2x + ${c} &gt; x + ${f + c}`, [['>', f], ['>', f + 2 * c], ['<', f]], `ลบ x และลบ ${c} ทั้งสองข้าง`, 'xx' + c + f, 4),
    iqNum('min', { q: `จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบของ x + ${a} &gt; ${b} คือเท่าใด` + IQ_NEG, a: b - a + 1, hint: `x &gt; ${pnNum(b - a)} ไม่รวม ${pnNum(b - a)}`, sig: 'mn' + a + b, diff: 4 }),
    iqOpt('line', { q: `คำตอบของ x − ${c} ≤ ${pnNum(-h)} เขียนบนเส้นจำนวนแบบใด`, opts: [iqDesc('<=', c - h), iqDesc('<=', -c - h), iqDesc('>=', c - h)], right: iqDesc('<=', c - h), hint: `x ≤ ${pnNum(c - h)}`, sig: 'ln' + c + h, diff: 4 }),
    iqOpt('err', { q: `นักเรียนแก้ x + ${e} &gt; ${g} ได้ x &gt; ${e + g} ข้อใดถูก`, opts: [`ผิด ต้องลบ ${e} ทั้งสองข้าง ได้ x &gt; ${pnNum(g - e)}`, 'ถูกแล้ว', `ผิด ต้องกลับเครื่องหมาย ได้ x &lt; ${e + g}`], right: `ผิด ต้องลบ ${e} ทั้งสองข้าง ได้ x &gt; ${pnNum(g - e)}`, hint: `ต้องการกำจัด + ${e} จึงลบ ${e}`, sig: 'er' + e + g, diff: 4 }),
    iqTF(`ถ้า ${a} &lt; ${a + c} แล้ว ${a} + 10 &lt; ${a + c} + 10`, true, 'บวกเท่ากันทั้งสองข้าง ลำดับไม่เปลี่ยน', 2),
    iqTF(`ถ้า ${a + c} &gt; ${a} แล้ว ${a + c} − 20 &lt; ${a} − 20`, false, 'ลบเท่ากันทั้งสองข้าง เครื่องหมายคงเดิม', 3)
  ]; };

/* ⑫ คูณ/หารด้วยจำนวนบวก */
const iqG12 = () => { const a = iqR(2, 6), t = iqR(2, 8), k = iqR(2, 5), n = iqR(2, 6), p = iqR(2, 5), s = iqR(2, 6), q = iqR(1, 9), m = iqR(2, 5), w = iqR(1, 5), r = iqR(2, 4);
  const num7 = iqPk([[3, 7], [3, 8], [4, 9], [5, 12], [2, 7]]), [d7, n7] = num7;
  return [
    iqOpt('rule', { q: 'คูณหรือหารทั้งสองข้างของอสมการด้วยจำนวนบวก เครื่องหมายอสมการเป็นอย่างไร', opts: ['ไม่เปลี่ยน', 'ต้องกลับเครื่องหมายเสมอ', 'กลับเมื่อผลลัพธ์ติดลบ'], right: 'ไม่เปลี่ยน', hint: 'ยืดหรือหดเส้นจำนวน ลำดับไม่สลับ', sig: 'ru', diff: 1 }),
    iqNum('box1', { q: `${a}x &lt; ${a * t} หารด้วย ${a} ทั้งสองข้าง ได้ x &lt; □ ช่อง □ คือเท่าใด`, a: t, hint: `${a * t} ÷ ${a}`, sig: 'b1' + a + t, diff: 1 }),
    iqNum('box2', { q: `x/${k} ≥ ${n} คูณด้วย ${k} ทั้งสองข้าง ได้ x ≥ □ ช่อง □ คือเท่าใด`, a: k * n, hint: `${n} × ${k}`, sig: 'b2' + k + n, diff: 1 }),
    iqSol('negr', `แก้อสมการ ${p}x ≥ ${pnNum(-p * s)}`, [['>=', -s], ['<=', -s], ['>=', s]], `หารด้วย ${p} ซึ่งเป็นบวก เครื่องหมายไม่เปลี่ยน (ข้างขวาติดลบไม่เกี่ยว)`, 'ng' + p + s, 2),
    iqSol('div', `แก้อสมการ ${a}x &gt; ${a * t}`, [['>', t], ['>', iqFr(1, t)], ['<', t]], `หารด้วย ${a} ทั้งสองข้าง: ${a * t} ÷ ${a}`, 'dv' + a + t, 2),
    iqSol('frac', `แก้อสมการ x/${m} &lt; ${pnNum(-w)}`, [['<', -m * w], ['>', -m * w], ['<', `−${w}/${m}`]], `คูณ ${m} ทั้งสองข้าง`, 'fr' + m + w, 3),
    iqSol('two', `แก้อสมการ ${r}x + ${q} &gt; ${r * s + q}`, [['>', s], ['>', s + q], ['<', s]], `ลบ ${q} แล้วหารด้วย ${r}`, 'tw' + r + q + s, 3),
    iqSol('two2', `แก้อสมการ ${p}x − ${q} ≤ ${pnNum(p * t - q)}`, [['<=', t], ['<=', t - q], ['>=', t]], `บวก ${q} แล้วหารด้วย ${p}`, 't2' + p + q + t, 3),
    iqSol('notint', `แก้อสมการ ${d7}x &gt; ${n7}`, [['>', `${n7}/${d7}`], ['>', `${d7}/${n7}`], ['>', n7 - d7]], `หารด้วย ${d7}: x &gt; ${n7}/${d7}`, 'ni' + d7 + n7, 4),
    iqNum('min', { q: `จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบของ ${d7}x &gt; ${n7} คือเท่าใด`, a: Math.floor(n7 / d7) + 1, hint: `${n7}/${d7} ≈ ${(n7 / d7).toFixed(2)}`, sig: 'mn' + d7 + n7, diff: 4 }),
    iqNum('max', { q: `จำนวนเต็มที่มากที่สุดที่เป็นคำตอบของ x/2 + 1 ≤ ${s + 1} คือเท่าใด`, a: 2 * s, hint: `x/2 ≤ ${s} จึง x ≤ ${2 * s}`, sig: 'mx' + s, diff: 4 }),
    iqOpt('err', { q: `นักเรียนแก้ 2x &gt; ${pnNum(-2 * n)} ได้ x &lt; ${pnNum(-n)} ข้อใดถูก`, opts: [`ผิด ต้องได้ x &gt; ${pnNum(-n)} เพราะหารด้วย 2 ซึ่งเป็นบวก`, 'ถูกแล้ว เพราะมีจำนวนลบ', `ผิด ต้องได้ x &gt; ${n}`], right: `ผิด ต้องได้ x &gt; ${pnNum(-n)} เพราะหารด้วย 2 ซึ่งเป็นบวก`, hint: 'ดูตัวที่นำไปหาร ไม่ใช่ผลลัพธ์', sig: 'er' + n, diff: 5 }),
    iqTF(`ถ้า ${n} &lt; ${n + 3} แล้ว 3 × ${n} &lt; 3 × ${n + 3}`, true, 'คูณจำนวนบวก ลำดับไม่เปลี่ยน', 2),
    iqTF(`${p}x &lt; ${pnNum(-p * s)} แก้ได้ x &gt; ${pnNum(-s)}`, false, `หารด้วย ${p} (บวก) ได้ x &lt; ${pnNum(-s)}`, 3)
  ]; };

/* ⑬ คูณ/หารด้วยจำนวนลบ — ทำไมต้องกลับเครื่องหมาย (เน้น) */
const iqG13 = () => { const pr = iqPk([[3, 5], [2, 7], [1, 4], [4, 6]]), [u, v] = pr, a = iqR(2, 5), t = iqR(2, 7), s = iqR(2, 6), k = iqR(3, 6), m = iqR(2, 5), w = iqR(2, 6), b = iqR(5, 12), c = iqR(2, 4);
  const np = iqPk([[-2, 4], [-3, 1], [-5, 2], [-1, 6]]);
  const g3 = iqPk([[3, 7], [3, 8], [4, 9], [2, 5]]), x13 = -Math.floor(g3[1] / g3[0]) - 1;
  return [
    iqOpt('m1', { q: `${u} &lt; ${v} คูณทั้งสองข้างด้วย −1 ได้ข้อใด`, opts: [`${pnNum(-u)} &gt; ${pnNum(-v)}`, `${pnNum(-u)} &lt; ${pnNum(-v)}`, `${u} &gt; ${v}`], right: `${pnNum(-u)} &gt; ${pnNum(-v)}`, hint: `บนเส้นจำนวน ${pnNum(-u)} อยู่ทางขวาของ ${pnNum(-v)}`, sig: 'm1' + pr, diff: 1 }),
    iqOpt('m2', { q: `${pnNum(np[0])} &lt; ${np[1]} คูณทั้งสองข้างด้วย −1 ได้ข้อใด`, opts: [`${pnNum(-np[0])} &gt; ${pnNum(-np[1])}`, `${pnNum(-np[0])} &lt; ${pnNum(-np[1])}`, `${pnNum(np[0])} &gt; ${np[1]}`], right: `${pnNum(-np[0])} &gt; ${pnNum(-np[1])}`, hint: 'คูณ −1 = สะท้อนข้ามศูนย์ ซ้ายขวาสลับกัน', sig: 'm2' + np, diff: 1 }),
    iqOpt('why', { q: 'ทำไมคูณหรือหารทั้งสองข้างด้วยจำนวนลบ จึงต้องกลับเครื่องหมายอสมการ', opts: ['เพราะการคูณด้วยจำนวนลบสลับซ้ายขวาบนเส้นจำนวน จำนวนที่เคยน้อยกว่ากลับมีค่ามากกว่า', 'เพราะเป็นกฎที่ต้องจำ ไม่มีเหตุผล', 'เพราะต้องกลับทุกครั้งที่ในอสมการมีจำนวนลบ'], right: 'เพราะการคูณด้วยจำนวนลบสลับซ้ายขวาบนเส้นจำนวน จำนวนที่เคยน้อยกว่ากลับมีค่ามากกว่า', hint: 'ลองดู 3 &lt; 5 กับ −3 และ −5', sig: 'wy', diff: 2 }),
    iqNum('box', { q: `−${a}x &lt; ${a * t} หารด้วย −${a} ทั้งสองข้าง ได้ x &gt; □ ช่อง □ คือเท่าใด` + IQ_NEG, a: -t, hint: `${a * t} ÷ (−${a})`, sig: 'bx' + a + t, diff: 2 }),
    iqSol('s1', `แก้อสมการ −${m}x ≥ ${m * s}`, [['<=', -s], ['>=', -s], ['<=', s]], `หารด้วย −${m} และกลับ ≥ เป็น ≤`, 's1' + m + s, 2),
    iqSol('s2', `แก้อสมการ −x &gt; ${k}`, [['<', -k], ['>', -k], ['<', k]], 'คูณ −1 ทั้งสองข้าง และกลับเครื่องหมาย', 's2' + k, 3),
    iqSol('s3', `แก้อสมการ −x/${c} ≤ ${w}`, [['>=', -c * w], ['<=', -c * w], ['>=', c * w]], `คูณ −${c} ทั้งสองข้าง และกลับเครื่องหมาย`, 's3' + c + w, 3),
    iqOpt('which', { q: 'ข้อใดต้องกลับเครื่องหมายอสมการ', opts: [`หารด้วย −${k} ทั้งสองข้าง`, `บวก −${k} ทั้งสองข้าง`, `หารด้วย ${k} เมื่อข้างขวาติดลบ`], right: `หารด้วย −${k} ทั้งสองข้าง`, hint: 'กลับเฉพาะคูณหรือหารด้วยจำนวนลบ', sig: 'wc' + k, diff: 3 }),
    iqSol('s4', `แก้อสมการ ${b} − 2x &gt; ${b + 2 * s}`, [['<', -s], ['>', -s], ['<', s]], `ลบ ${b} ได้ −2x &gt; ${2 * s} แล้วหารด้วย −2`, 's4' + b + s, 4),
    iqSol('s5', `แก้อสมการ ${b} − x ≤ ${pnNum(b - t)}`, [['>=', t], ['<=', t], ['>=', -t]], `−x ≤ ${pnNum(-t)} คูณ −1 กลับเครื่องหมาย`, 's5' + b + t, 4),
    iqSol('s6', `แก้อสมการ −${c}x &gt; ${pnNum(-c * t)}`, [['<', t], ['>', t], ['<', -t]], `หารด้วย −${c} กลับเครื่องหมาย: ${pnNum(-c * t)} ÷ (−${c}) = ${t}`, 's6' + c + t, 4),
    iqOpt('err', { q: `นักเรียนแก้ −${a}x &lt; ${a * s} ได้ x &lt; ${pnNum(-s)} ข้อใดถูก`, opts: [`ผิด ลืมกลับเครื่องหมาย ต้องได้ x &gt; ${pnNum(-s)}`, 'ถูกแล้ว', `ผิด ต้องได้ x &lt; ${s}`], right: `ผิด ลืมกลับเครื่องหมาย ต้องได้ x &gt; ${pnNum(-s)}`, hint: `หารด้วย −${a} ต้องกลับ &lt; เป็น &gt;`, sig: 'er' + a + s, diff: 4 }),
    iqNum('maxI', { q: `จำนวนเต็มที่มากที่สุดที่เป็นคำตอบของ −${g3[0]}x &gt; ${g3[1]} คือเท่าใด` + IQ_NEG, a: x13, hint: `x &lt; −${g3[1]}/${g3[0]}`, sig: 'mi' + g3, diff: 5 }),
    iqTF(`ถ้า ${u} &lt; ${v} แล้ว ${pnNum(-u)} &lt; ${pnNum(-v)}`, false, `${pnNum(-u)} &gt; ${pnNum(-v)} ต้องกลับเครื่องหมาย`, 3),
    iqTF(`คูณทั้งสองข้างด้วย ${k} (จำนวนบวก) ไม่ต้องกลับเครื่องหมาย`, true, 'กลับเฉพาะจำนวนลบ', 2)
  ]; };

/* ⑭ อสมการที่มีวงเล็บ */
const iqG14 = () => { const k = iqR(2, 5), a = iqR(1, 6), t = iqR(1, 6), m = iqR(2, 4), b = iqR(2, 6), s = iqR(1, 5), r = iqR(1, 4), c2 = iqR(1, 4);
  const L1 = k * (t + a);                                                                       /* k(x + a) > L1 → x > t */
  const q = iqR(2, 4), R = iqR(1, 3), p = q + R, x0 = iqR(1, 5), cc = R * x0 - p;               /* p(x − 1) ≥ qx + cc → Rx ≥ p + cc = R x0 */
  return [
    iqNum('dist', { q: `กระจาย ${m}(2x − ${b}) ได้ ${2 * m}x − □ ช่อง □ คือเท่าใด`, a: m * b, hint: `${m} × ${b}`, sig: 'ds' + m + b, diff: 1 }),
    iqSol('s1', `แก้อสมการ ${k}(x + ${a}) &gt; ${L1}`, [['>', t], ['>', iqFr(L1 - a, k)], ['<', t]], `กระจายก่อน: ${k}x + ${k * a} &gt; ${L1}`, 's1' + k + a + t, 2),
    iqNum('s2', { q: `แก้อสมการ ${m}(x − ${b}) ≤ ${m * s} ได้ x ≤ □ ช่อง □ คือเท่าใด`, a: s + b, hint: `${m}x − ${m * b} ≤ ${m * s}`, sig: 's2' + m + b + s, diff: 2 }),
    iqSol('s3', `แก้อสมการ 4(x + ${r}) − x &gt; ${4 * r + 3 * t}`, [['>', t], ['>', iqFr(3 * r + 3 * t, 3)], ['<', t]], `4x + ${4 * r} − x = 3x + ${4 * r}`, 's3' + r + t, 3),
    iqOpt('err', { q: `นักเรียนแก้ 3(x − ${b}) &lt; ${3 * s} ดังนี้ 3x − ${b} &lt; ${3 * s} ข้อใดถูก`, opts: [`ผิดตั้งแต่บรรทัดแรก ต้องกระจายเป็น 3x − ${3 * b}`, 'ถูกแล้ว', 'ผิด เพราะต้องกลับเครื่องหมาย'], right: `ผิดตั้งแต่บรรทัดแรก ต้องกระจายเป็น 3x − ${3 * b}`, hint: 'คูณ 3 ทุกพจน์ในวงเล็บ', sig: 'er' + b + s, diff: 3 }),
    iqSol('neg', `แก้อสมการ −2(x − ${c2}) &lt; ${2 * s + 2 * c2}`, [['>', -s], ['<', -s], ['>', -s - 2 * c2]], `−2x + ${2 * c2} &lt; ${2 * s + 2 * c2} แล้วหารด้วย −2 กลับเครื่องหมาย`, 'ng' + c2 + s, 4),
    iqSol('both', `แก้อสมการ ${p}(x − 1) ≥ ${iqE(q, cc)}`, [['>=', x0], ['>=', iqFr(cc + 1, R)], ['<=', x0]], `กระจาย: ${p}x − ${p} ≥ ${iqE(q, cc)} (คูณ ${p} ทั้ง x และ 1)`, 'bt' + p + q + x0, 4),
    iqSol('minus', `แก้อสมการ −(x + ${a}) ≥ ${s}`, [['<=', -a - s], ['>=', -a - s], ['<=', a - s]], `−x − ${a} ≥ ${s} (เครื่องหมายลบหน้าวงเล็บเปลี่ยนทุกพจน์)`, 'mi' + a + s, 4),
    iqNum('minI', { q: `จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบของ 2(x + ${a}) &gt; ${2 * a + 2 * t + 1} คือเท่าใด`, a: t + 1, hint: `2x &gt; ${2 * t + 1} จึง x &gt; ${t}.5`, sig: 'mn' + a + t, diff: 4 }),
    iqSol('rev', `แก้อสมการ 2(${b} − x) ≤ ${2 * b + 2 * s}`, [['>=', -s], ['<=', -s], ['>=', s]], `${2 * b} − 2x ≤ ${2 * b + 2 * s} ได้ −2x ≤ ${2 * s}`, 'rv' + b + s, 5),
    iqSol('two', `แก้อสมการ 3(x − 1) − 2(x + ${r}) &gt; ${t}`, [['>', t + 3 + 2 * r], ['>', t + 3 - 2 * r], ['<', t + 3 + 2 * r]], `3x − 3 − 2x − ${2 * r} = x − ${3 + 2 * r}`, 'tw' + r + t, 5),
    iqTF(`−3(x − ${b}) = −3x − ${3 * b}`, false, `−3 × (−${b}) = +${3 * b}`, 3),
    iqTF(`${m}(x + ${b}) = ${m}x + ${m * b}`, true, 'คูณทุกพจน์', 2)
  ]; };

/* ⑮ อสมการที่มีเศษส่วนและทศนิยม */
const iqG15 = () => { const k = iqR(2, 5), n = iqR(2, 7), a = iqR(2, 6), t = iqR(2, 5), s = iqR(2, 6), w = iqR(2, 6), m = iqR(2, 5), e = iqR(1, 4);
  return [
    iqNum('box', { q: `x/${k} &gt; ${n} คูณ ${k} ทั้งสองข้าง ได้ x &gt; □ ช่อง □ คือเท่าใด`, a: k * n, hint: `${n} × ${k}`, sig: 'bx' + k + n, diff: 1 }),
    iqNum('lcm', { q: 'ค.ร.น. ของตัวส่วนในอสมการ x/2 + x/3 &gt; 5 คือเท่าใด', a: 6, hint: 'ค.ร.น. ของ 2 และ 3', sig: 'lc', diff: 2 }),
    iqNum('dec10', { q: `คูณทั้งสองข้างของ 0.${m}x + 1.${e} &gt; 2.${e + 2} ด้วย 10 ได้ ${m}x + 1${e} &gt; □ ช่อง □ คือเท่าใด`, a: 20 + e + 2, hint: `2.${e + 2} × 10`, sig: 'dt' + m + e, diff: 2 }),
    iqSol('half', `แก้อสมการ x/2 + 1 ≤ ${t + 1}`, [['<=', 2 * t], ['<=', `${t}/2`], ['>=', 2 * t]], `x/2 ≤ ${t} แล้วคูณ 2`, 'hf' + t, 2),
    iqSol('dec', `แก้อสมการ 1.5x ≥ ${1.5 * 2 * a}`, [['>=', 2 * a], ['>=', 1.5 * 1.5 * 2 * a], ['<=', 2 * a]], 'หารด้วย 1.5 ทั้งสองข้าง', 'dc' + a, 2),
    iqSol('num', `แก้อสมการ (x + 1)/3 ≥ ${s}`, [['>=', 3 * s - 1], ['>=', 3 * s + 1], ['<=', 3 * s - 1]], `x + 1 ≥ ${3 * s} แล้วลบ 1`, 'nm' + s, 3),
    iqSol('d2', `แก้อสมการ 0.2x − 1 &lt; ${pnNum(0.2 * 5 * w - 1)}`, [['<', 5 * w], ['<', w], ['>', 5 * w]], `0.2x &lt; ${pnNum(w)} แล้วหารด้วย 0.2 (คูณ 5)`, 'd2' + w, 3),
    iqSol('sum', `แก้อสมการ x/2 + x/3 &gt; ${5 * k}`, [['>', 6 * k], ['>', 25 * k], ['<', 6 * k]], `คูณ 6: 3x + 2x &gt; ${30 * k}`, 'sm' + k, 4),
    iqSol('negf', `แก้อสมการ −x/4 &gt; ${t}`, [['<', -4 * t], ['>', -4 * t], ['<', `−${t}/4`]], 'คูณ −4 ทั้งสองข้าง และกลับเครื่องหมาย', 'nf' + t, 4),
    iqSol('dpar', `แก้อสมการ 0.5(x − 4) ≥ ${s}`, [['>=', 2 * s + 4], ['>=', 2 * (s + 4)], ['<=', 2 * s + 4]], `x − 4 ≥ ${2 * s}`, 'dp' + s, 4),
    iqSol('ff', `แก้อสมการ (2x − 1)/5 ≤ (x + 2)/3`, [['<=', 13], ['<=', 3], ['>=', 13]], 'คูณ 15: 3(2x − 1) ≤ 5(x + 2)', 'ff', 5),
    iqSol('fx', `แก้อสมการ x/3 − ${2 * a} &lt; x/6`, [['<', 12 * a], ['>', 12 * a], ['<', 2 * a]], `คูณ 6: 2x − ${12 * a} &lt; x`, 'fx' + a, 5),
    iqTF('คูณทั้งสองข้างด้วย ค.ร.น. ที่เป็นจำนวนบวก เครื่องหมายอสมการไม่เปลี่ยน', true, 'ค.ร.น. เป็นบวกเสมอ', 2)
  ]; };

/* ⑯ หลายขั้นตอน ตัวแปรทั้งสองข้าง */
const iqG16 = () => { const t = iqR(2, 6), a = iqR(3, 7), b = iqR(1, a - 1), c = iqR(1, 9), s = iqR(2, 5), r = iqR(1, 4), g = iqR(2, 5), m = iqR(1, 9);
  const d = c + (a - b) * t;                                                     /* ax − ? … ax + c > bx + d → (a−b)x > d − c = (a−b)t → x > t */
  const q7 = iqPk([[4, 11], [4, 13], [3, 8], [5, 12]]), x16 = iqR(4, 9), K16 = 2 * x16 - 13, fa = iqPk([2, 4]), fb = iqPk([4, 6]);
  return [
    iqNum('box', { q: `จัด ${a}x + ${c} &lt; ${b}x + ${d} ให้ตัวแปรอยู่ข้างซ้าย ได้ ${a - b}x &lt; □ ช่อง □ คือเท่าใด`, a: d - c, hint: `ลบ ${b}x และลบ ${c} ทั้งสองข้าง`, sig: 'bx' + a + b + c + d, diff: 1 }),
    iqOpt('first', { q: `ขั้นตอนแรกที่เหมาะสมในการแก้ 3(x + ${r}) ≤ x − ${g} คือข้อใด`, opts: [`กระจาย 3(x + ${r}) = 3x + ${3 * r}`, `ลบ ${r} ทั้งสองข้าง`, 'กลับเครื่องหมายอสมการ'], right: `กระจาย 3(x + ${r}) = 3x + ${3 * r}`, hint: 'จัดวงเล็บก่อน', sig: 'fs' + r + g, diff: 2 }),
    iqSol('s1', `แก้อสมการ ${a}x + ${c} &gt; ${b}x + ${d}`, [['>', t], ['>', iqFr(d - c, a + b)], ['<', t]], `${a - b}x &gt; ${d - c}`, 's1' + a + b + c + d, 2),
    iqSol('s2', `แก้อสมการ ${iqE(b, c)} ≤ ${iqE(a, c - (a - b) * s)}`, [['>=', s], ['<=', s], ['>=', -s]], `${pnNum(b - a)}x ≤ ${pnNum(-(a - b) * s)} หารด้วยจำนวนลบ กลับเครื่องหมาย`, 's2' + a + b + c + s, 3),
    iqSol('s3', `แก้อสมการ 2x − ${m} ≥ ${iqE(5, 3 * s - m)}`, [['<=', -s], ['>=', -s], ['<=', s]], `−3x ≥ ${3 * s} หารด้วย −3 กลับเครื่องหมาย`, 's3' + m + s, 3),
    iqSol('par', `แก้อสมการ 4(x − 1) − 3 &gt; 2(x + 3)${K16 ? iqPM(K16) : ''}`, [['>', x16], ['>', iqFr(10 + K16, 2)], ['<', x16]], `กระจาย: 4x − 7 &gt; ${iqE(2, 6 + K16)} แล้วรวมพจน์`, 'pr' + x16, 4),
    iqNum('minI', { q: `จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบของ ${q7[0] + 3}x − 2 &gt; 3x + ${q7[1] - 2} คือเท่าใด`, a: Math.floor(q7[1] / q7[0]) + 1, hint: `${q7[0]}x &gt; ${q7[1]}`, sig: 'mn' + q7, diff: 4 }),
    iqNum('maxI', { q: `จำนวนเต็มที่มากที่สุดที่เป็นคำตอบของ ${c} − 3x ≥ ${iqE(1, c - 4 * s)} คือเท่าใด`, a: s, hint: `−4x ≥ ${pnNum(-4 * s)} หารด้วย −4 ได้ x ≤ ${s}`, sig: 'mx' + c + s, diff: 4 }),
    iqOpt('err', { q: `นักเรียนแก้ 3x + 2 &gt; 5x − ${2 * s - 2} ได้ −2x &gt; ${pnNum(-2 * s)} แล้วตอบ x &gt; ${s} ข้อใดถูก`, opts: [`ผิดที่ขั้นสุดท้าย ต้องได้ x &lt; ${s}`, 'ผิดที่ขั้นแรก', 'ถูกแล้ว'], right: `ผิดที่ขั้นสุดท้าย ต้องได้ x &lt; ${s}`, hint: 'หารด้วย −2 ต้องกลับเครื่องหมาย', sig: 'er' + s, diff: 4 }),
    iqSol('fr', `แก้อสมการ (x − ${fa})/3 ≥ x − ${fb}`, [['<=', iqFr(3 * fb - fa, 2)], ['<=', iqFr(fb - fa, 2)], ['>=', iqFr(3 * fb - fa, 2)]], `คูณ 3 ทั้งสองข้าง: x − ${fa} ≥ 3x − ${3 * fb}`, 'fr' + fa + fb, 5),
    iqOpt('all', { q: `อสมการ x + ${r + 2} &gt; x + ${r} มีคำตอบเป็นอย่างไร`, opts: ['ทุกจำนวนเป็นคำตอบ', 'ไม่มีจำนวนใดเป็นคำตอบ', iqX('>', r)], right: 'ทุกจำนวนเป็นคำตอบ', hint: `ลบ x ทั้งสองข้าง: ${r + 2} &gt; ${r} จริงเสมอ`, sig: 'al' + r, diff: 5 }),
    iqOpt('none', { q: `อสมการ 2x + 1 &lt; 2x − ${g} มีคำตอบเป็นอย่างไร`, opts: ['ไม่มีจำนวนใดเป็นคำตอบ', 'ทุกจำนวนเป็นคำตอบ', iqX('<', -g)], right: 'ไม่มีจำนวนใดเป็นคำตอบ', hint: `ลบ 2x ทั้งสองข้าง: 1 &lt; ${pnNum(-g)} เท็จเสมอ`, sig: 'nn' + g, diff: 5 }),
    iqTF('ย้าย x ไปรวมกันข้างเดียวก่อน แล้วจึงหารด้วยสัมประสิทธิ์ของ x', true, 'ถ้าสัมประสิทธิ์ติดลบต้องกลับเครื่องหมาย', 3)
  ]; };

/* ⑰ แปลโจทย์ปัญหาเป็นอสมการ */
const IQ_WORDS = [['อย่างน้อย', '≥', ['&gt;', '≤']], ['ไม่ต่ำกว่า', '≥', ['&gt;', '≤']], ['ไม่เกิน', '≤', ['&lt;', '≥']], ['อย่างมาก', '≤', ['&lt;', '≥']], ['ไม่เท่ากับ', '≠', ['&lt;', '=']], ['ไม่ถึง', '&lt;', ['≤', '&gt;']], ['เกิน', '&gt;', ['≥', '&lt;']]];
const IQ_NAMES = ['สมศรี', 'มานี', 'ปิติ', 'ชูใจ', 'วีระ', 'สมชาย', 'ดวงใจ', 'ก้องภพ', 'ปรางทิพย์', 'ธนา'];
const iqG17 = () => { const nm = iqPk(IQ_NAMES), M = iqR(12, 30) * 10, pc = iqR(8, 25), lf = iqR(2, 6) * 10, W = iqR(6, 10) * 100, me = iqR(55, 80), bx = iqR(15, 30), s1 = iqR(65, 80), s2 = iqR(70, 90), av = iqR(70, 80), sp = iqR(4, 9) * 10, dist = sp * iqR(4, 8), k = iqR(4, 9), g = iqR(15, 30);
  const out = IQ_WORDS.slice(0, 5).map(([w, s, wr], i) => iqOpt('word', { q: `คำว่า “${w}” ใช้เครื่องหมายใด`, opts: [s, ...wr], right: s, hint: w === 'ไม่เท่ากับ' ? 'ไม่เท่ากับ = ≠' : (s === '≥' ? 'รวมค่านั้นด้วย และมากกว่าได้' : 'รวมค่านั้นด้วย และน้อยกว่าได้'), sig: 'wd' + i, diff: 1 }));
  out.push(iqOpt('w2', { q: `“สองเท่าของจำนวนหนึ่งบวกด้วย ${k} ไม่ต่ำกว่า ${g}” เขียนเป็นอสมการได้อย่างไร`, opts: [`2x + ${k} ≥ ${g}`, `2x + ${k} &gt; ${g}`, `2(x + ${k}) ≥ ${g}`], right: `2x + ${k} ≥ ${g}`, hint: 'ไม่ต่ำกว่า = ≥', sig: 'w2' + k + g, diff: 2 }));
  out.push(iqOpt('money', { story: `${nm}มีเงิน ${M} บาท ซื้อปากกาด้ามละ ${pc} บาท จำนวน x ด้าม และต้องการให้เหลือเงินอย่างน้อย ${lf} บาท`, q: 'เขียนเป็นอสมการได้อย่างไร', opts: [`${M} − ${pc}x ≥ ${lf}`, `${M} − ${pc}x &gt; ${lf}`, `${M} − ${pc}x ≤ ${lf}`], right: `${M} − ${pc}x ≥ ${lf}`, hint: 'เงินที่เหลือ อย่างน้อย = ≥', sig: 'mo' + M + pc + lf, diff: 3 }));
  out.push(iqOpt('lift', { story: `ลิฟต์รับน้ำหนักได้ไม่เกิน ${W} กิโลกรัม ชายคนหนึ่งหนัก ${me} กิโลกรัม ขนกล่องหนักกล่องละ ${bx} กิโลกรัม จำนวน x กล่อง`, q: 'เขียนเป็นอสมการได้อย่างไร', opts: [`${me} + ${bx}x ≤ ${W}`, `${me} + ${bx}x &lt; ${W}`, `${me} + ${bx}x ≥ ${W}`], right: `${me} + ${bx}x ≤ ${W}`, hint: 'ไม่เกิน = ≤', sig: 'lf' + W + me + bx, diff: 3 }));
  out.push(iqOpt('car', { story: `รถคันหนึ่งวิ่งด้วยอัตราเร็ว ${sp} กิโลเมตรต่อชั่วโมง เป็นเวลา x ชั่วโมง ได้ระยะทางไม่ถึง ${dist} กิโลเมตร`, q: 'เขียนเป็นอสมการได้อย่างไร', opts: [`${sp}x &lt; ${dist}`, `${sp}x ≤ ${dist}`, `x + ${sp} &lt; ${dist}`], right: `${sp}x &lt; ${dist}`, hint: 'ไม่ถึง = น้อยกว่า (ไม่รวม)', sig: 'cr' + sp + dist, diff: 3 }));
  out.push(iqOpt('even', { q: `“ผลบวกของจำนวนคู่สองจำนวนที่เรียงติดกัน มากกว่า ${4 * k + 2}” ให้ x เป็นจำนวนคู่ที่น้อยกว่า เขียนเป็นอสมการได้อย่างไร`, opts: [`x + (x + 2) &gt; ${4 * k + 2}`, `x + (x + 1) &gt; ${4 * k + 2}`, `x + 2x &gt; ${4 * k + 2}`], right: `x + (x + 2) &gt; ${4 * k + 2}`, hint: 'จำนวนคู่ถัดไปห่างกัน 2', sig: 'ev' + k, diff: 4 }));
  out.push(iqOpt('avg', { story: `${nm}สอบสามครั้ง ได้ ${s1} และ ${s2} คะแนน ครั้งที่สามได้ x คะแนน ต้องการคะแนนเฉลี่ยอย่างน้อย ${av} คะแนน`, q: 'เขียนเป็นอสมการได้อย่างไร', opts: [`(${s1} + ${s2} + x)/3 ≥ ${av}`, `${s1} + ${s2} + x ≥ ${av}`, `(${s1} + ${s2} + x)/3 &gt; ${av}`], right: `(${s1} + ${s2} + x)/3 ≥ ${av}`, hint: 'ค่าเฉลี่ย = ผลรวม ÷ 3', sig: 'av' + s1 + s2 + av, diff: 4 }));
  out.push(iqOpt('incl', { q: `“อายุไม่น้อยกว่า ${g} ปี” รวมคนที่อายุ ${g} ปีพอดีหรือไม่`, opts: [`รวม (x ≥ ${g})`, `ไม่รวม (x &gt; ${g})`, `หมายถึง x &lt; ${g}`], right: `รวม (x ≥ ${g})`, hint: 'ไม่น้อยกว่า = มากกว่าหรือเท่ากับ', sig: 'ic' + g, diff: 2 }));
  out.push(iqTF(`“ไม่เกิน ${g}” เขียนเป็น x &lt; ${g}`, false, `ไม่เกิน = ≤ (${g} ก็ได้)`, 2));
  return out; };

/* ⑱ แก้โจทย์และแปลความหมายคำตอบ */
const iqG18 = () => { const nm = iqPk(IQ_NAMES), M = iqR(15, 30) * 10, pr = iqPk([12, 15, 18, 25, 35]), s1 = iqR(65, 85), s2 = iqR(65, 85), av = iqR(75, 85), cap = iqPk([10, 12, 14, 15]), ppl = cap * iqR(5, 9) + iqR(1, cap - 1);
  const t = iqR(8, 15), L = iqR(10, 16), P = 2 * (L + iqR(4, 9)), rope = iqR(40, 70), cut = iqPk([3, 4, 6, 7]), N3 = iqR(15, 30) * 3, base = iqR(25, 40), per = iqPk([5, 6, 8]), money = base + per * iqR(10, 20) + iqR(1, per - 1);
  const fee = iqPk([200, 300, 400]), m1 = iqPk([20, 30]), m2 = m1 + iqPk([20, 30, 50]), shirts = iqR(3, 4), budget = iqR(40, 70) * 10, xs = budget / shirts;
  const dec = iqR(3, 8);
  return [
    iqNum('buy', { story: `${nm}มีเงิน ${M} บาท ซื้อสมุดเล่มละ ${pr} บาท`, q: 'ซื้อได้มากที่สุดกี่เล่ม', a: Math.floor(M / pr), unit: 'เล่ม', hint: `${pr}x ≤ ${M} ได้ x ≤ ${(M / pr).toFixed(2)} จำนวนเล่มเป็นจำนวนเต็ม`, sig: 'by' + M + pr, diff: 2 }),
    iqOpt('round', { q: `แก้อสมการได้ x ≥ ${dec}.3 เมื่อ x คือจำนวนคน ควรตอบว่าอย่างไร`, opts: [`อย่างน้อย ${dec + 1} คน`, `อย่างน้อย ${dec} คน`, `${dec}.3 คน`], right: `อย่างน้อย ${dec + 1} คน`, hint: 'จำนวนคนเป็นจำนวนเต็ม และต้องไม่น้อยกว่า ' + dec + '.3', sig: 'rd' + dec, diff: 2 }),
    iqNum('rope', { story: `เชือกยาว ${rope} เมตร ตัดเป็นท่อนละ ${cut} เมตร`, q: 'ตัดได้มากที่สุดกี่ท่อน', a: Math.floor(rope / cut), unit: 'ท่อน', hint: `${cut}x ≤ ${rope}`, sig: 'rp' + rope + cut, diff: 2 }),
    iqOpt('box', { q: `แก้อสมการได้ x &lt; ${dec}.5 เมื่อ x คือจำนวนกล่อง ข้อใดถูก`, opts: [`ได้มากที่สุด ${dec} กล่อง`, `ได้มากที่สุด ${dec + 1} กล่อง`, `ได้ ${dec}.5 กล่อง`], right: `ได้มากที่สุด ${dec} กล่อง`, hint: `${dec + 1} &lt; ${dec}.5 เป็นเท็จ`, sig: 'bx' + dec, diff: 3 }),
    iqNum('van', { story: `รถตู้นั่งได้คันละ ${cap} คน มีคน ${ppl} คน`, q: 'ต้องใช้รถตู้อย่างน้อยกี่คัน', a: Math.ceil(ppl / cap), unit: 'คัน', hint: `${cap}x ≥ ${ppl} ได้ x ≥ ${(ppl / cap).toFixed(2)} ปัดขึ้น`, sig: 'vn' + cap + ppl, diff: 3 }),
    iqNum('score', { story: `${nm}ต้องการคะแนนเฉลี่ยสามครั้งอย่างน้อย ${av} คะแนน สองครั้งแรกได้ ${s1} และ ${s2} คะแนน`, q: 'ครั้งที่สามต้องได้อย่างน้อยกี่คะแนน', a: 3 * av - s1 - s2, unit: 'คะแนน', hint: `${s1} + ${s2} + x ≥ ${3 * av}`, sig: 'sc' + s1 + s2 + av, diff: 3 }),
    iqNum('rect', { story: `สี่เหลี่ยมผืนผ้ายาว ${L} เซนติเมตร มีความยาวรอบรูปไม่เกิน ${P} เซนติเมตร`, q: 'ด้านกว้างยาวได้มากที่สุดกี่เซนติเมตร', a: P / 2 - L, unit: 'เซนติเมตร', hint: `2(${L} + x) ≤ ${P}`, sig: 'rc' + L + P, diff: 3 }),
    iqNum('least', { q: `จำนวนเต็มบวกที่น้อยที่สุดซึ่งสามเท่าของจำนวนนั้นลบด้วย 7 แล้วมากกว่า ${3 * t - 7} คือเท่าใด`, a: t + 1, hint: `3x − 7 &gt; ${3 * t - 7} ได้ x &gt; ${t}`, sig: 'ls' + t, diff: 3 }),
    iqOpt('shirt', { q: `ซื้อเสื้อ ${shirts} ตัว ราคาตัวละเท่ากัน จ่ายไม่ถึง ${budget} บาท ราคาต่อตัวข้อใดเป็นไปได้`, opts: [`${Math.ceil(xs) - 2} บาท`, `${Math.ceil(xs) + 1} บาท`, `${Math.ceil(xs) + 5} บาท`], right: `${Math.ceil(xs) - 2} บาท`, hint: `${shirts}x &lt; ${budget} ได้ x &lt; ${xs.toFixed(2)}`, sig: 'sh' + shirts + budget, diff: 4 }),
    iqNum('taxi', { story: `ค่าบริการรถรับส่ง (ข้อมูลสมมติ) ${base} บาทแรก แล้วคิดเพิ่มกิโลเมตรละ ${per} บาท ${nm}มีเงิน ${money} บาท`, q: 'นั่งเพิ่มได้อีกไม่เกินกี่กิโลเมตร (นับเป็นจำนวนเต็ม)', a: Math.floor((money - base) / per), unit: 'กิโลเมตร', hint: `${base} + ${per}x ≤ ${money}`, sig: 'tx' + base + per + money, diff: 4 }),
    iqNum('cons', { q: `ผลบวกของจำนวนเต็มสามจำนวนที่เรียงติดกันน้อยกว่า ${N3} จำนวนที่มากที่สุดเป็นได้มากที่สุดเท่าใด`, a: N3 / 3, hint: `x + (x + 1) + (x + 2) &lt; ${N3} ได้ x &lt; ${N3 / 3 - 1} จึง x มากที่สุดคือ ${N3 / 3 - 2}`, sig: 'cs' + N3, diff: 5 }),
    iqNum('member', { story: `สระว่ายน้ำ (ข้อมูลสมมติ) ถ้าเป็นสมาชิกจ่ายค่าสมัคร ${fee} บาท แล้วจ่ายครั้งละ ${m1} บาท ถ้าไม่เป็นสมาชิกจ่ายครั้งละ ${m2} บาท`, q: 'ต้องว่ายอย่างน้อยกี่ครั้ง การเป็นสมาชิกจึงจ่ายน้อยกว่า', a: Math.floor(fee / (m2 - m1)) + 1, unit: 'ครั้ง', hint: `${fee} + ${m1}x &lt; ${m2}x ได้ x &gt; ${pnNum(fee / (m2 - m1))}`, sig: 'mb' + fee + m1 + m2, diff: 5 })
  ]; };

/* =========================================================
   บทเรียน ม.3 บทที่ 1
   ========================================================= */
const LI1 = (no, place, title, short, goal, game) => ({ id: 3100 + no, no, place, title, short, tone: TONES5[(no + 1) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M3C1 = [
  LI1(1, 'ลานน้ำแข็งเส้นจำนวน', 'ทบทวนจำนวนและการเปรียบเทียบจำนวน', 'เปรียบเทียบจำนวน', 'จำนวนบวก จำนวนลบ ศูนย์ บนเส้นจำนวน ยิ่งไปทางขวายิ่งมาก', iqG1),
  LI1(2, 'ป้ายสัญลักษณ์', 'สัญลักษณ์แสดงการไม่เท่ากัน', 'สัญลักษณ์', 'มากกว่า น้อยกว่า มากกว่าหรือเท่ากับ น้อยกว่าหรือเท่ากับ และไม่เท่ากับ', iqG2),
  LI1(3, 'ตาชั่งเอียง', 'ความหมายของอสมการ', 'ความหมาย', 'สมการกับอสมการต่างกันอย่างไร และเขียนประโยคภาษาเป็นอสมการ', iqG3),
  LI1(4, 'กระท่อมตัวแปร', 'อสมการเชิงเส้นตัวแปรเดียว', 'เชิงเส้นตัวแปรเดียว', 'มีตัวแปรตัวเดียว และเลขชี้กำลังของตัวแปรเป็นหนึ่ง', iqG4),
  LI1(5, 'บ่อตกปลาคำตอบ', 'ความหมายของคำตอบอสมการ', 'คำตอบคืออะไร', 'จำนวนที่แทนค่าตัวแปรแล้วทำให้อสมการเป็นจริง', iqG5),
  LI1(6, 'ด่านตรวจหิมะ', 'การตรวจสอบคำตอบของอสมการ', 'ตรวจคำตอบ', 'แทนค่าแล้วคำนวณ ดูว่าอสมการเป็นจริงหรือเท็จ', iqG6),
  LI1(7, 'ห้องทดลองค่า', 'การหาคำตอบโดยการลองแทนค่า', 'ลองแทนค่า', 'ลองแทนหลาย ๆ จำนวน หาจุดที่เปลี่ยนจากจริงเป็นเท็จ', iqG7),
  LI1(8, 'สะพานเส้นจำนวน', 'การเขียนคำตอบบนเส้นจำนวน', 'วาดเส้นจำนวน', 'จุดโปร่ง (ไม่รวม) จุดทึบ (รวม) และทิศทางของลูกศร', iqG8),
  LI1(9, 'หอส่องเส้นจำนวน', 'การเขียนอสมการจากเส้นจำนวน', 'อ่านเส้นจำนวน', 'อ่านจุดและทิศทางบนเส้นจำนวน แล้วเขียนเป็นอสมการ', iqG9),
  LI1(10, 'ทุ่งคำตอบไม่สิ้นสุด', 'คำตอบของอสมการเป็นช่วงของจำนวน', 'คำตอบเป็นช่วง', 'คำตอบมีมากมายเป็นช่วง ทั้งจำนวนเต็มและทศนิยม ไม่ใช่คำตอบเดียว', iqG10),
  LI1(11, 'สะพานบวกลบ', 'การบวกและลบจำนวนทั้งสองข้าง', 'บวกลบทั้งสองข้าง', 'บวกหรือลบจำนวนเดียวกันทั้งสองข้าง เครื่องหมายอสมการไม่เปลี่ยน', iqG11),
  LI1(12, 'ลานยืดหด', 'การคูณและหารด้วยจำนวนบวก', 'คูณหารจำนวนบวก', 'คูณหรือหารด้วยจำนวนบวก เครื่องหมายอสมการไม่เปลี่ยน', iqG12),
  LI1(13, 'กระจกสะท้อนน้ำแข็ง', 'การคูณและหารด้วยจำนวนลบ', 'คูณหารจำนวนลบ', 'คูณหรือหารด้วยจำนวนลบ ซ้ายขวาบนเส้นจำนวนสลับกัน จึงต้องกลับเครื่องหมาย', iqG13),
  LI1(14, 'ถ้ำวงเล็บ', 'การแก้อสมการที่มีวงเล็บ', 'มีวงเล็บ', 'กระจายวงเล็บด้วยสมบัติการแจกแจงก่อน แล้วจึงแก้อสมการ', iqG14),
  LI1(15, 'ลานเศษส่วน', 'การแก้อสมการที่มีเศษส่วนและทศนิยม', 'เศษส่วนและทศนิยม', 'คูณด้วย ค.ร.น. หรือ 10, 100 ทั้งสองข้าง ให้เป็นจำนวนเต็มก่อน', iqG15),
  LI1(16, 'บันไดหลายขั้น', 'การแก้อสมการหลายขั้นตอน', 'หลายขั้นตอน', 'ย้ายตัวแปรไว้ข้างเดียว ค่าคงตัวไว้อีกข้าง แล้วหาร ระวังจำนวนลบ', iqG16),
  LI1(17, 'สถานีแปลภาษา', 'การแปลโจทย์ปัญหาเป็นอสมการ', 'แปลโจทย์', 'อย่างน้อย ไม่ต่ำกว่า (≥) ไม่เกิน อย่างมาก (≤) ไม่เท่ากับ (≠)', iqG17),
  LI1(18, 'ภูเขาน้ำแข็งภารกิจ', 'การแก้โจทย์ปัญหาและแปลความหมายคำตอบ', 'แก้โจทย์ปัญหา', 'ตั้งอสมการ แก้ ตรวจเงื่อนไข แล้วตอบเป็นภาษาของโจทย์ (เช่น จำนวนคนต้องเป็นจำนวนเต็ม)', iqG18)
];

/* ---------- บอส: 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const EXAM_M3C1 = xrot([
  { q: 'ข้อใดเป็นจริง', opts: ['−7 &lt; −2', '−7 &gt; −2', '−2 &lt; −7', '−7 = −2'], a: 0 },
  { q: '“x ไม่เกิน 12” เขียนเป็นอสมการได้อย่างไร', opts: ['x ≤ 12', 'x &lt; 12', 'x ≥ 12', 'x &gt; 12'], a: 0 },
  { q: 'ข้อใดเป็นอสมการเชิงเส้นตัวแปรเดียว', opts: ['5x − 2 ≥ 8', 'x² + 1 &lt; 5', 'x + y &gt; 3', '3x − 4 = 11'], a: 0 },
  { q: 'จำนวนใดเป็นคำตอบของ 3x − 2 &gt; 10', opts: ['5', '4', '3', '−4'], a: 0 },
  { q: 'แทน x = −3 ใน 1 − 2x ≤ 6 ข้อใดถูก', opts: ['7 ≤ 6 เป็นเท็จ จึงไม่เป็นคำตอบ', '−5 ≤ 6 เป็นจริง จึงเป็นคำตอบ', '7 ≤ 6 เป็นจริง', 'แทนค่าไม่ได้'], a: 0 },
  { q: 'x ≥ −1 แสดงบนเส้นจำนวนแบบใด', opts: ['จุดทึบที่ −1 ลูกศรไปทางขวา', 'จุดโปร่งที่ −1 ลูกศรไปทางขวา', 'จุดทึบที่ −1 ลูกศรไปทางซ้าย', 'จุดโปร่งที่ −1 ลูกศรไปทางซ้าย'], a: 0 },
  { q: 'เส้นจำนวนมีจุดโปร่งที่ 4 และลูกศรไปทางซ้าย แทนอสมการใด', opts: ['x &lt; 4', 'x ≤ 4', 'x &gt; 4', 'x ≥ 4'], a: 0 },
  { q: 'ข้อใดถูกต้องเกี่ยวกับคำตอบของ x &gt; 6', opts: ['6.01, 7 และ 100 เป็นคำตอบทั้งหมด', 'มีคำตอบเดียวคือ 7', '6 เป็นคำตอบ', 'คำตอบมีแค่จำนวนเต็ม'], a: 0 },
  { q: 'แก้อสมการ x − 9 ≥ −4', opts: ['x ≥ 5', 'x ≥ −13', 'x ≤ 5', 'x ≥ 13'], a: 0 },
  { q: 'แก้อสมการ 6x &lt; −18', opts: ['x &lt; −3', 'x &gt; −3', 'x &lt; 3', 'x &lt; −12'], a: 0 },
  { q: 'แก้อสมการ −4x ≤ 28', opts: ['x ≥ −7', 'x ≤ −7', 'x ≥ 7', 'x ≤ 7'], a: 0 },
  { q: 'ข้อใดอธิบายได้ถูกว่าทำไม 2 &lt; 5 คูณด้วย −1 แล้วได้ −2 &gt; −5', opts: ['บนเส้นจำนวน −2 อยู่ทางขวาของ −5', 'เพราะ 2 น้อยกว่า 5', 'เพราะจำนวนลบทุกตัวเท่ากัน', 'เพราะ −5 มีค่ามากกว่า −2'], a: 0 },
  { q: 'แก้อสมการ 7 − 3x &gt; 19', opts: ['x &lt; −4', 'x &gt; −4', 'x &lt; 4', 'x &gt; 4'], a: 0 },
  { q: 'แก้อสมการ 2(x − 5) ≥ 4', opts: ['x ≥ 7', 'x ≥ 4.5', 'x ≥ 2', 'x ≤ 7'], a: 0 },
  { q: 'แก้อสมการ x/3 − 1 &lt; 2', opts: ['x &lt; 9', 'x &lt; 3', 'x &lt; 1', 'x &gt; 9'], a: 0 },
  { q: 'แก้อสมการ 5x − 4 ≤ 2x + 11', opts: ['x ≤ 5', 'x ≤ 1', 'x ≥ 5', 'x ≤ 15'], a: 0 },
  { q: 'จำนวนเต็มที่น้อยที่สุดที่เป็นคำตอบของ 4x + 1 &gt; 15 คือข้อใด', opts: ['4', '3', '3.5', '5'], a: 0 },
  { q: 'กล่องใบหนึ่งใส่ของได้ไม่เกิน 20 กิโลกรัม มีของในกล่องแล้ว 8 กิโลกรัม เติมถุงละ 1.5 กิโลกรัม x ถุง เขียนเป็นอสมการได้อย่างไร', opts: ['8 + 1.5x ≤ 20', '8 + 1.5x &lt; 20', '8 + 1.5x ≥ 20', '1.5(8 + x) ≤ 20'], a: 0 },
  { q: 'มีเงิน 250 บาท ซื้อขนมชิ้นละ 18 บาท ซื้อได้มากที่สุดกี่ชิ้น', opts: ['13 ชิ้น', '14 ชิ้น', '13.8 ชิ้น', '12 ชิ้น'], a: 0 },
  { q: 'นักเรียนแก้ −2x &gt; 8 ได้ x &gt; −4 ข้อใดถูก', opts: ['ผิด ต้องได้ x &lt; −4', 'ถูกแล้ว', 'ผิด ต้องได้ x &gt; 4', 'ผิด ต้องได้ x &lt; 4'], a: 0 }
].map(x => ({ ...x })), 5);
LESSONS_M3C1.push({ id: 3119, boss: true, place: 'ถ้ำเยติอสมการ', title: 'ด่านบอส: ม.3 บทที่ 1 อสมการเชิงเส้นตัวแปรเดียว', short: 'ด่านบอส · ข้อสอบ', tone: 'lilac',
  goal: 'ตอบคำถามเรื่องอสมการเชิงเส้นตัวแปรเดียว 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อชนะเยติอสมการ',
  exam: EXAM_M3C1, pass: 16, bossName: 'เยติอสมการ', bossPal: 'lilac', emblem: '≥', bossKind: 'yeti',
  winLine: 'ชนะเยติอสมการแล้ว! อ่านเส้นจำนวนคล่อง และไม่ลืมกลับเครื่องหมายเมื่อคูณหารด้วยจำนวนลบ', loseLine: 'เยติอสมการยังเฝ้าถ้ำอยู่ ลองทวนเรื่องเส้นจำนวนและการกลับเครื่องหมายแล้วกลับมาใหม่' });
