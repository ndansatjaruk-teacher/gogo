/* =========================================================
   v420 (ผู้ใช้ขอ: ทำ ป.5 เทอม 1 คิดเกมให้สนุก เห็นภาพ) แบบฝึกหัดเสริม ป.5 บทที่ 1 เศษส่วน (ด่าน 501–530) · Q.addPlay · คำนำหน้า k5 (กลาง ป.5) / k5f · ชนิดเกม c5f*
   ธีมถ้ำคริสตัล: k5Bg() ฉากถ้ำ · k5Fr() เศษส่วน/จำนวนคละบนภาพ · k5Expr() ประโยคที่มีเศษส่วน · k5O() ตัวเลือก · k5Mk()/k5J() ชิ้นที่เพิ่งแตะขยับ (CSS .k5-*)
   501 c5fHalf   คัดการ์ดลงตะกร้า น้อยกว่า / เท่ากับ / มากกว่า 1/2 (แถบมีเส้นครึ่ง) → ข้อไม่มีภาพ
   502 c5fBench  ปีนเชือก: ทายก่อนว่านักปีนจะหยุดสูงหรือต่ำกว่าปมครึ่ง แล้วดูปีนจริง → > <
   503 c5fSame   กดตัวคูณให้แถบสองแถบมีตัวส่วนเท่ากัน (ห.ร.ม./ค.ร.น. ไม่เกิน 24) → > <
   504 c5fMixCmp บรรจุชิ้นคริสตัลใส่กล่องละ d ชิ้น (เศษเกิน → จำนวนคละ) → เทียบกับจำนวนคละ
   505 c5fOrder  แตะเรียงเศษส่วน ปักหมุดบนเส้นจำนวน 0–1 → ลำดับกลับด้าน
   506 c5fOrderMix แตะเรียงเศษส่วน/เศษเกิน/จำนวนคละ หินงอกโตตามค่า → ลำดับกลับด้าน
   507 c5fPicAdd เลือกมีดตัดพายสองวงให้ชิ้นเท่ากัน (ตัวส่วนร่วม) แล้วรวม / หยิบออก
   508 c5fLcm    บันไดพหุคูณ: แตะพหุคูณร่วมที่น้อยที่สุดทั้งสองแถว → เปลี่ยนตัวเศษ → ผลลัพธ์
   509 c5fMixAdd / 510 c5fFracMix  จำนวนคละ: ตัดพาย → เทชิ้นรวม → แลกพายเต็มเป็นก้อน (ทด) / ทุบก้อนเป็นชิ้น (กระจาย) → หยิบออก
   511–521 ดูหัวข้อถัดไปในไฟล์ · 522–530 โจทย์ปัญหา
   ไฟล์นี้อยู่หลัง p4qg.js (ใช้ตัวช่วย ป.1–ป.4 ได้ทุกตัว)
   ========================================================= */
const K5C = ['#B59CF5', '#6FD0E0', '#F7A8C8', '#F6C85F', '#8FD19E'];
const k5G = (a, b) => b ? k5G(b, a % b) : Math.abs(a);
const k5L = (a, b) => a * b / k5G(a, b);
const k5Lo = (n, d) => { const g = k5G(n, d) || 1; return [n / g, d / g]; };
const k5M = (k, r, d) => k ? (r ? `${k} ${r}/${d}` : `${k}`) : `${r}/${d}`;
const k5S = (n, d) => { const [a, b] = k5Lo(n, d); return b === 1 ? String(a) : k5M(Math.floor(a / b), a % b, b); };
const k5P = t => { t = String(t).trim(); let m = t.match(/^(\d+) (\d+)\/(\d+)$/); if (m) return [+m[1] * +m[3] + +m[2], +m[3]]; m = t.match(/^(\d+)\/(\d+)$/); return m ? [+m[1], +m[2]] : [+t, 1]; };
const k5V = t => { const [n, d] = k5P(t); return n / d; };
const k5Cmp = (a, b) => Math.abs(a - b) < 1e-9 ? '=' : a > b ? '>' : '<';
const k5Op = (x, op, y) => { const [a, b] = x, [c, d] = y; return k5Lo(...(op === '+' ? [a * d + c * b, b * d] : op === '−' ? [a * d - c * b, b * d] : op === '×' ? [a * c, b * d] : [a * d, b * c])); };
const k5Set = (n, c) => Array.from({ length: n }, () => c);
/* ตัวเลือก: คำตอบ + ตัวลวง (ไม่ซ้ำ ไม่ติดลบ) ครบ 4 */
const k5O = (ans, wr, n = 3) => { ans = String(ans); const av = k5V(ans), ok = w => w && w !== ans && !/NaN|undefined|Infinity|-|\/0\b|^0$/.test(w) && !(isFinite(av) && Math.abs(k5V(w) - av) < 1e-9), o = [];
  [...(wr || []).map(String), ...(isFinite(av) ? (([N, D]) => [k5S(N + D, D), k5S(N + 1, D), k5S(Math.max(1, N - 1), D), k5S(N, D + 1), k5S(N * 2, D)])(k5P(ans)) : [])].forEach(w => { if (ok(w) && !o.includes(w)) o.push(w); });
  return { ans, opts: shuffle([ans, ...o.slice(0, n)]), wide: true }; };
const K5_SYM = ['<', '=', '>'];
/* เพิ่งแตะ → วาดชิ้นนั้นพร้อมคลาสขยับ (วาดครั้งเดียว) */
const k5Mk = st => { st.an = st.pc || 0; }, k5J = st => st.an != null && st.an === (st.pc || 0);
/* ฉากถ้ำคริสตัล */
const k5Gem = (x, y, s, c = '#B59CF5', o = '') => `<g${o}><path d="M${x} ${y - s} L${x + s * .5} ${y - s * .55} L${x + s * .32} ${y} L${x - s * .32} ${y} L${x - s * .5} ${y - s * .55}Z" fill="${c}" stroke="#6A55D6" stroke-width="2"/><path d="M${x - s * .5} ${y - s * .55} H${x + s * .5} M${x} ${y - s} L${x - s * .14} ${y - s * .55} L${x} ${y} M${x} ${y - s} L${x + s * .14} ${y - s * .55} L${x} ${y}" stroke="#fff" stroke-width="1.4" fill="none" opacity=".75"/></g>`;
const k5Bg = (o = {}) => `<rect width="600" height="340" fill="#F3EEFA"/><path d="M0 0 H600 V22 L590 22 L582 48 L572 22 L522 22 L514 40 L505 22 L436 22 L428 56 L418 22 L310 22 L303 36 L296 22 L196 22 L188 50 L178 22 L104 22 L97 38 L89 22 L34 22 L26 46 L17 22 L0 22Z" fill="#DCD2EE"/><path d="M0 330 Q150 320 300 328 T600 324 V340 H0Z" fill="#DCD2EE"/>` + (o.gem === false ? '' : k5Gem(16, 336, 18, '#C9B4F2') + k5Gem(586, 336, 22, '#9FDCE8'));
/* เศษส่วน / จำนวนคละ / จำนวนนับ บนภาพ (x, y = กึ่งกลาง) */
const k5Mw = (t, s) => { const m = String(t).match(/^(\d+) (\d+)\/(\d+)$/), wW = m[1].length * s * .8, fW = Math.max(s * 1.1, Math.max(m[2].length, m[3].length) * s * .56); return [wW, fW, wW + fW + s * .14]; };
const k5W = (t, s) => { t = String(t); if (/^\d+ \d+\/\d+$/.test(t)) return k5Mw(t, s)[2]; const m = t.match(/^(\d+)\/(\d+)$/); if (m) return Math.max(s * 1.1, Math.max(m[1].length, m[2].length) * s * .62); return /^[^\d]$/.test(t) ? s * .9 : t.length * s * .8; };
const k5Fr = (x, y, t, s = 26, c = '#2B2550') => { t = String(t); const m = t.match(/^(\d+) (\d+)\/(\d+)$/);
  if (m) { const [wW, fW, W] = k5Mw(t, s), L = x - W / 2; return ad1T(L + wW / 2, y + s * .46, m[1], { s: s * 1.3, c }) + j3fFr(L + wW + s * .14 + fW / 2, y, m[2], m[3], s * .9, c); }
  const f = t.match(/^(\d+)\/(\d+)$/); if (f) return j3fFr(x, y, f[1], f[2], s, c); return ad1T(x, y + s * .46, t, { s: s * 1.3, c, th: !/^[\d.,]+$/.test(t) }); };
const k5Tok = e => String(e).match(/\d+ \d+\/\d+|\d+\/\d+|[\d.,]+|[^\s\d]/g) || [];
const k5EW = (T, s) => { T = Array.isArray(T) ? T : k5Tok(T); return T.reduce((a, t) => a + k5W(t, s), 0) + s * .32 * (T.length - 1); };
/* ประโยคสัญลักษณ์ · o.col[i] สีของตัวที่ i · o.tap[i] = id ให้แตะได้ · o.hl[i] ไฮไลต์ */
const k5Expr = (x, y, e, s = 24, c = '#2B2550', o = {}) => { const T = Array.isArray(e) ? e : k5Tok(e), g = s * .32 + (o.tap && Object.values(o.tap).some(Boolean) ? 12 : 0), W = T.map(t => k5W(t, s)), tot = W.reduce((a, b) => a + b, 0) + g * (T.length - 1); let cx = x - tot / 2, out = '';
  T.forEach((t, i) => { const m = cx + W[i] / 2, col = (o.col && o.col[i]) || (/^[+−×÷=<>]$/.test(t) ? '#C2185B' : c), sym = /^[^\d]$/.test(t), body0 = sym ? ad1T(m, y + s * .42, t, { s: s * 1.1, c: col }) : k5Fr(m, y, t, s, col), body = o.cls && o.cls[i] ? `<g class="${o.cls[i]}">${body0}</g>` : body0;
    out += o.tap && o.tap[i] ? `<g data-t="${o.tap[i]}" class="ad1-tap"><rect x="${(m - W[i] / 2 - 7).toFixed(1)}" y="${(y - s * 1.12).toFixed(1)}" width="${(W[i] + 14).toFixed(1)}" height="${(s * 2.24).toFixed(1)}" rx="10" fill="${o.hl && o.hl[i] ? '#FFE08A' : '#fff'}" stroke="${o.hl && o.hl[i] ? '#E5A92E' : '#C9B4F2'}" stroke-width="2.5"/>${body}</g>` : (o.hl && o.hl[i] ? `<rect x="${(m - W[i] / 2 - 6).toFixed(1)}" y="${(y - s * 1.1).toFixed(1)}" width="${(W[i] + 12).toFixed(1)}" height="${(s * 2.2).toFixed(1)}" rx="10" fill="#FFF1C9"/>` : '') + body; cx += W[i] + g; }); return out; };
/* ข้อความไทยที่มีเศษส่วนปน (เศษส่วนวาดแบบตั้ง) · y = เส้นฐานของตัวหนังสือ */
const K5_TWC = {}; let k5Ctx = null, k5Font = '';
const k5TWe = (t, s) => [...t.replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g, '')].reduce((a, ch) => a + (ch === ' ' ? .3 : /[0-9]/.test(ch) ? .6 : /[\u0E00-\u0E7F]/.test(ch) ? .6 : .58) * s, 0);
/* วัดความกว้างจริงด้วย canvas (ฟอนต์เดียวกับหน้า) — ไม่มี DOM ใช้ค่าประมาณ */
const k5TW = (t, s) => { const key = s + '|' + t; if (K5_TWC[key] != null) return K5_TWC[key]; let w = null;
  try { if (typeof document !== 'undefined') { k5Ctx = k5Ctx || document.createElement('canvas').getContext('2d'); k5Font = k5Font || getComputedStyle(document.body).fontFamily; k5Ctx.font = `800 ${s}px ${k5Font}`; w = k5Ctx.measureText(t).width; } } catch (e) { w = null; }
  if (!(w > 0) && t.trim()) return k5TWe(t, s); if (!document.fonts || document.fonts.status === 'loaded') K5_TWC[key] = w; return w || 0; };
const K5_FRX = /(\d+ \d+\/\d+|\d+\/\d+)/;
const k5LW = (str, s) => String(str).split(K5_FRX).reduce((a, p, i) => a + (!p ? 0 : i % 2 ? k5W(p, s * .8) + s * .3 : k5TW(p, s)), 0);
const k5Line = (x, y, str, s = 18, c = '#2B2550', a = 'middle') => { const P = String(str).split(K5_FRX), W = k5LW(str, s); let cx = a === 'middle' ? x - W / 2 : a === 'end' ? x - W : x, out = '';
  P.forEach((p, i) => { if (!p) return; if (i % 2) { const w = k5W(p, s * .8); out += k5Fr(cx + s * .15 + w / 2, y - s * .34, p, s * .8, c); cx += w + s * .3; } else { out += ad1T(cx.toFixed(1), y, p, { s, c, th: 1, a: 'start' }); cx += k5TW(p, s); } }); return out; };
/* การ์ดสีขาว */
const k5Card = (x, y, w, h, st = '#B59CF5', f = '#fff', o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${f}" stroke="${st}" stroke-width="2.5"${o}/>`;
/* พาย d ชิ้น ระบาย n ชิ้น (o.x = ชิ้นที่หยิบออก, o.cols = สีต่อชิ้น) */
const k5Pie = (cx, cy, R, d, n, col, o = {}) => { const F = {}; for (let i = 0; i < n; i++) F[i] = o.x && o.x.includes(i) ? '#ECE7F5' : o.cols && o.cols[i] || col; let s = j3fPie(cx, cy, R, d, F);
  (o.x || []).forEach(i => { const a = ((i + .5) * 360 / d - 90) * Math.PI / 180; s += ad1T((cx + R * .62 * Math.cos(a)).toFixed(1), (cy + R * .62 * Math.sin(a) + 5).toFixed(1), '×', { s: Math.max(11, Math.min(20, R * 1.3 / Math.sqrt(d))), c: '#E04D5E' }); }); return s; };
/* ชิ้นพายเดี่ยว (ไอคอน 1/d) */
const k5Slice = (cx, cy, R, d, c) => { if (d === 1) return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c}" stroke="#8A6D1E" stroke-width="2"/>`; const a = -Math.PI / 2 - Math.PI / d, b = -Math.PI / 2 + Math.PI / d, y0 = cy + R * .35;
  return `<path d="M${cx} ${y0} L${(cx + R * Math.cos(a)).toFixed(1)} ${(y0 + R * Math.sin(a)).toFixed(1)} A${R} ${R} 0 0 1 ${(cx + R * Math.cos(b)).toFixed(1)} ${(y0 + R * Math.sin(b)).toFixed(1)}Z" fill="${c}" stroke="#8A6D1E" stroke-width="2"/>`; };
const k5Nm = () => pick(['ฟ้าใส', 'ภูผา', 'ใบเตย', 'ต้นกล้า', 'น้ำหวาน', 'ดาวเหนือ', 'ข้าวหอม', 'ทะเล']);

Object.assign(AD1_GEN, Object.fromEntries(['c5fHalf', 'c5fBench', 'c5fSame', 'c5fMixCmp', 'c5fOrder', 'c5fOrderMix', 'c5fPicAdd', 'c5fLcm', 'c5fMixAdd', 'c5fFracMix', 'c5fOfNum', 'c5fNxF', 'c5fFxN', 'c5fFxF', 'c5fMxN', 'c5fMxF', 'c5fRecip', 'c5fNdivF', 'c5fFdivN', 'c5fFdivF', 'c5fMixDiv',
  'c5fWordAS', 'c5fWordMD', 'c5fShowAS', 'c5fShowMD', 'c5fBrkt', 'c5fNoBrkt', 'c5fWordMix1', 'c5fWordMix2', 'c5fShowMix'].map(k => [k, i => [i, 0, i % 3]])));

/* 509 / 510 จำนวนคละ บวก ลบ (kind 'mm' = คละกับคละ, 'mf' = คละกับเศษส่วน) */
function k5fMix(kind, r) { const lv = r.lv || 0, op = kind === 'mm' ? (lv === 2 ? '−' : '+') : (lv === 1 ? '−' : '+'); let P;
  for (let t = 0; t < 3000 && !P; t++) { const d1 = rnd(2, 6), m = rnd(2, 3), d2 = d1 * m; if (d2 > 12) continue; const sw = rnd(0, 1), dA = sw ? d2 : d1, dB = sw ? d1 : d2, nA = rnd(1, dA - 1), nB = rnd(1, dB - 1); if (k5G(nA, dA) > 1 || k5G(nB, dB) > 1) continue;
    const L = d2, a = nA * L / dA, b = nB * L / dB; let kA = rnd(1, 4), kB = rnd(1, 3);
    if (kind === 'mf') { if (lv === 2) kA = 0; else kB = 0; }
    if (op === '+') { if (kind === 'mm' && (lv === 1) !== (a + b >= L)) continue; if (kind === 'mf' && lv === 0 && a + b < L) continue; }
    else { if (a >= b || kA - 1 < kB) continue; }
    P = { kA, nA, dA, kB, nB, dB, L, a, b }; }
  P = P || { kA: 2, nA: 1, dA: 2, kB: 1, nB: 1, dB: 4, L: 4, a: 2, b: 1 };
  const { kA, nA, dA, kB, nB, dB, L, a, b } = P, sA = k5M(kA, nA, dA), sB = k5M(kB, nB, dB), e = `${sA} ${op} ${sB}`, V = op === '+' ? kA * L + a + kB * L + b : kA * L + a - kB * L - b, ans = k5S(V, L);
  const cutS = dA < dB ? 'A' : 'B', PH = ['cut', ...(op === '+' ? ['pour', ...(a + b >= L ? ['carry'] : []), ...(kB ? ['gem'] : [])] : [...(a < b ? ['borrow'] : []), 'take', ...(kB ? ['gem'] : [])])];
  const GM = Math.max(kB, op === '+' ? kA + kB + (a + b >= L ? 1 : 0) : kA), GS = Math.min(44, 222 / Math.max(GM, 3));
  const KEY = { cut: 'c' + cutS, pour: 'pB', carry: 'pF', gem: 'gB', borrow: 'gA', take: 'pB' };
  const TXT = { cut: `ตัวส่วนไม่เท่ากัน: แตะพายที่ต้องตัดเพิ่มให้เป็นชิ้นละ 1/${L}`, pour: 'แตะพายแถวล่าง เทชิ้นไปรวมกับแถวบน', carry: `ชิ้นรวมกันได้ครบ ${L} ชิ้น (= 1) แล้ว แตะพายที่เต็ม แลกเป็นคริสตัล 1 ก้อน`, gem: op === '+' ? 'แตะคริสตัลแถวล่าง ย้ายไปรวมกับแถวบน' : 'แตะคริสตัลแถวล่าง เพื่อหยิบคริสตัลแถวบนออกเท่ากัน',
    borrow: `ชิ้นแถวบนมี ${a} ชิ้น หยิบ ${b} ชิ้นไม่พอ — แตะคริสตัลแถวบน ทุบ 1 ก้อนเป็น ${L} ชิ้น`, take: `แตะพายแถวล่าง เพื่อหยิบชิ้นแถวบนออก ${b} ชิ้น` };
  return { ready: false, init(st) { st.ph = 0; },
    ask: st => !st.ready ? `${e} — ${TXT[PH[st.ph]]}` : st.done ? `${e} = ${ans}` : `${e} = ?`,
    hint: st => !st.ready ? TXT[PH[st.ph]] : op === '+' ? `จำนวนเต็มรวมกัน ชิ้นรวมกัน (ทดเมื่อชิ้นครบ ${L}) → ${ans}` : `นับคริสตัลที่เหลือ และชิ้นที่ไม่ถูกหยิบออก → ${ans}`,
    draw(st) { let s = k5Bg(); const dn = p => PH.indexOf(p) > -1 && PH.indexOf(p) < st.ph, cut = dn('cut'), yA = 98, yB = 222, gx = i => 128 + i * GS + GS / 2 - 22, J = k5J(st), last = PH[st.ph - 1];
      let gA = kA, gB = kB, xA = [], xG = []; let pA = cut ? a : nA, pdA = cut ? L : dA, pB = cut ? b : nB, pdB = cut ? L : dB, showB = true;
      if (op === '+') { if (dn('pour')) { pA = a + b; showB = false; } if (dn('carry')) { pA -= L; gA += 1; } if (dn('gem')) { gA += kB; gB = 0; } }
      else { if (dn('borrow')) { gA -= 1; pA = a + L; } if (dn('take')) { showB = false; xA = range(pA - b, pA - 1); } if (dn('gem')) { xG = range(gA - kB, gA - 1); gB = 0; } }
      const x0 = Math.min(384, 128 + Math.max(GM, 3) * GS + 34); /* v434: คริสตัลหลายก้อน (ทดแล้ว) ย่อระยะ ไม่ทับพาย */
      s += k5Card(24, yA - 52, 552, 104, '#C9B4F2', '#FBF8FF') + k5Card(24, yB - 52, 552, 104, '#C9B4F2', '#FBF8FF') + k5Fr(66, yA, sA, 20, '#5B3FB8') + k5Fr(66, yB, sB, 20, '#1F7C94') + ad1T(66, 168, op, { s: 34, c: '#C2185B' });
      const gems = (n, y, side, X) => { let g = ''; for (let i = 0; i < n; i++) { const crossed = side === 'A' && X.includes(i); g += `<g class="${J && ((last === 'carry' || last === 'gem') && side === 'A' && i >= n - (last === 'gem' ? kB : 1) && op === '+') ? 'k5-in' : ''}"${crossed ? ' opacity=".3"' : ''}>${k5Gem(gx(i), y + 22, GS, side === 'A' ? K5C[0] : K5C[1])}</g>` + (crossed ? ad1T(gx(i), y + 8, '×', { s: 26, c: '#E04D5E' }) : ''); } return g; };
      const tapG = side => (st.ready ? '' : ` data-t="g${side}" class="ad1-tap"`);
      s += `<g${tapG('A')}><rect x="104" y="${yA - 42}" width="${Math.max(gA, 1) * GS + 4}" height="84" fill="transparent"/>${gems(gA, yA, 'A', xG)}</g>`;
      if (gB) s += `<g${tapG('B')}><rect x="104" y="${yB - 42}" width="${gB * GS + 4}" height="84" fill="transparent"/>${gems(gB, yB, 'B', [])}</g>`;
      const nP = Math.max(1, Math.ceil(pA / pdA)); let pies = '';
      for (let p = 0; p < nP; p++) { const n = Math.max(0, Math.min(pdA, pA - p * pdA)), xs = xA.filter(i => i >= p * pdA && i < (p + 1) * pdA).map(i => i - p * pdA), cols = range(0, n - 1).map(i => (op === '+' && dn('pour') && !dn('carry') && p * pdA + i >= a) || (op === '+' && dn('carry') && false) ? K5C[1] : K5C[0]);
        const full = op === '+' && dn('pour') && !dn('carry') && p === 0 && pA >= L, id = full && !st.ready ? ' data-t="pF" class="ad1-tap"' : p === 0 && !cut && !st.ready ? ' data-t="cA" class="ad1-tap"' : '';
        pies += `<g${id}><g class="${J && (last === 'pour' || last === 'borrow' || (last === 'cut' && cutS === 'A')) ? 'k5-pop' : ''}">${k5Pie(x0 + p * 100, yA, 42, pdA, n, K5C[0], { x: xs, cols })}</g></g>`; }
      s += pies;
      if (showB) s += `<g${!st.ready && (!cut ? true : PH[st.ph] === 'pour' || PH[st.ph] === 'take') ? ` data-t="${!cut ? 'cB' : 'pB'}" class="ad1-tap"` : ''}><g class="${J && last === 'cut' && cutS === 'B' ? 'k5-pop' : ''}">${k5Pie(x0, yB, 42, pdB, pB, K5C[1])}</g></g>`;
      if (cut) s += k5Fr(x0 + (nP > 1 ? 172 : 76), yA, `${pA - xA.length}/${L}`, 15, '#5B3FB8');
      if (st.done) s += qzTag(470, yB, `= ${ans}`, { s: 22, ...QZ_GRN, w: 150 });
      return s; },
    tap(id, st) { if (st.ready) return; const p = PH[st.ph]; if (id !== KEY[p]) return { bad: TXT[p] }; st.ph++; k5Mk(st); sfx.pop && sfx.pop(st.ph + 3); if (st.ph === PH.length) st.ready = true; },
    key: st => KEY[PH[st.ph]], solve(st) { st.ph = PH.length; st.ready = true; },
    steps: [k5O(ans, [k5M(kA + kB, (a + b) % L || 1, L), k5M(op === '+' ? kA + kB : Math.max(1, kA - kB), Math.abs(a - b) || 1, L), `${V}/${L}`, k5S(V + L, L), op === '+' ? k5M(kA + kB, nA + nB, dA + dB) : k5M(Math.max(1, kA - kB), Math.abs(nA - nB) || 1, Math.abs(dA - dB) || 2)])],
    dots: () => [], doneMsg: () => `ถูกต้อง! ${e} = ${ans}` }; }

Object.assign(AD1_GAMES, {
  /* 501 คัดการ์ดลงตะกร้า น้อยกว่า / เท่ากับ / มากกว่า 1/2 */
  c5fHalf: (_i, _b, _m, r) => { const lv = r.lv || 0, want = shuffle(lv ? ['<', '>', '=', pick(['<', '>'])] : ['<', '>', '<', '>']), seen = [], C = [];
    want.forEach(w => { for (let t = 0; t < 400; t++) { const d = rnd(3, 12), n = rnd(1, d - 1), c = k5Cmp(2 * n, d); if (c === w && !seen.includes(n / d)) { seen.push(n / d); C.push([n, d, c]); break; } } });
    let T = [7, 15]; for (let t = 0; t < 99; t++) { const d = rnd(9, 21), n = rnd(2, d - 2); if (!seen.includes(n / d) && (lv === 2 || 2 * n !== d)) { T = [n, d]; break; } }
    const tc = k5Cmp(2 * T[0], T[1]), BL = ['น้อยกว่า', 'เท่ากับ', 'มากกว่า'], BC = [['#DCEBFF', '#2F7BD0'], ['#FFF1C9', '#A87A0C'], ['#FFE0EC', '#E5487A']];
    const tip = ([n, d]) => `เศษ × 2 = ${n} × 2 = ${2 * n} ${BL[K5_SYM.indexOf(k5Cmp(2 * n, d))]}ตัวส่วน ${d} → ${n}/${d} ${BL[K5_SYM.indexOf(k5Cmp(2 * n, d))]} 1/2`;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ใบที่ ${st.k + 1}/4: ${C[st.k][0]}/${C[st.k][1]} มากกว่า น้อยกว่า หรือเท่ากับ 1/2 — แตะตะกร้าที่ถูก` : st.done ? `${T[0]}/${T[1]} ${tc} 1/2` : `ไม่มีแถบแล้ว ลองคิดเอง: ${T[0]}/${T[1]} □ 1/2`,
      hint: st => tip(st.ready ? T : C[st.k]),
      draw(st) { let s = k5Bg(); const cur = st.ready ? T : C[st.k], bar = !st.ready || st.help || st.done;
        s += `<g class="${k5J(st) && !st.ready ? 'k5-in' : ''}">` + k5Card(116, 32, 368, 140) + (st.ready ? k5Expr(300, 70, [`${T[0]}/${T[1]}`, st.done ? tc : '?', '1/2'], 26) : k5Fr(300, 66, `${cur[0]}/${cur[1]}`, 26, '#5B3FB8'));
        if (bar) s += j3fBar(140, 114, 320, 40, cur[1], k5Set(cur[0], K5C[0])) + `<path d="M300 104 V162" stroke="#E5487A" stroke-width="3.5" stroke-dasharray="7 5"/>` + ad1T(346, 108, 'ครึ่ง', { s: 13, c: '#E5487A', th: 1 });
        s += '</g>';
        K5_SYM.forEach((b, j) => { const cx = 112 + j * 188, got = C.slice(0, st.k).map((c, q) => [c, q]).filter(([c]) => c[2] === b);
          s += `<g data-t="b${j}" class="ad1-tap"><path d="M${cx - 86} 194 H${cx + 86} L${cx + 70} 312 H${cx - 70}Z" fill="${BC[j][0]}" stroke="${BC[j][1]}" stroke-width="3"/>` + ad1T(cx - 18, 226, BL[j], { s: 17, c: BC[j][1], th: 1 }) + k5Fr(cx + 44, 220, '1/2', 13, BC[j][1]);
          got.forEach(([c, q], u) => { const x = cx - 42 + u * 42; s += `<g class="${k5J(st) && q === st.k - 1 ? 'k5-in' : ''}">${k5Card(x - 18, 248, 36, 54, BC[j][1])}${k5Fr(x, 274, `${c[0]}/${c[1]}`, 15)}</g>`; }); s += '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (K5_SYM[j] !== C[st.k][2]) return { bad: tip(C[st.k]) }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === C.length) st.ready = true; },
      key: st => 'b' + K5_SYM.indexOf(C[st.k][2]), solve(st) { st.k = C.length; st.ready = true; },
      steps: [{ ans: tc, opts: K5_SYM }], dots: () => [], doneMsg: () => `ถูกต้อง! ${tip(T)}` }; },

  /* 502 ปีนเชือก: ทายก่อน แล้วดูนักปีนหยุดเหนือ/ใต้ปมครึ่ง */
  c5fBench: (_i, _b, _m, r) => { const lv = r.lv || 0; let A = [1, 3], B = [3, 4];
    for (let t = 0; t < 400; t++) { const b = rnd(3, 12), a = rnd(1, b - 1), d = rnd(3, 12), c = rnd(1, d - 1); if (2 * a < b && 2 * c > d && b !== d && k5G(a, b) === 1 && k5G(c, d) === 1 && (lv < 2 || c / d - a / b < .3)) { A = [a, b]; B = [c, d]; break; } }
    const F = rnd(0, 1) ? [A, B] : [B, A], sym = F[0] === A ? '<' : '>', X = [150, 330], top = 74, H = 222, bot = top + H, side = f => 2 * f[0] > f[1] ? 'u' : 'd', S = f => `${f[0]}/${f[1]}`;
    const tip = f => `เศษ × 2 = ${2 * f[0]} ${2 * f[0] > f[1] ? 'มากกว่า' : 'น้อยกว่า'}ตัวส่วน ${f[1]} → ${S(f)} ${2 * f[0] > f[1] ? 'มากกว่า' : 'น้อยกว่า'}ครึ่ง นักปีนจะหยุด${2 * f[0] > f[1] ? 'สูงกว่า' : 'ต่ำกว่า'}ปม`;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `เชือกเส้นที่ ${st.k + 1}: นักปีนปีนขึ้นไป ${S(F[st.k])} ของเชือก จะหยุดสูงกว่าหรือต่ำกว่าปมครึ่ง — ทายก่อน` : st.done ? `${S(F[0])} ${sym} ${S(F[1])}` : `${S(F[0])} □ ${S(F[1])} เติมเครื่องหมายใด`,
      hint: st => !st.ready ? tip(F[st.k]) : `${S(A)} ไม่ถึงครึ่ง แต่ ${S(B)} เกินครึ่ง จึงมากกว่า`,
      draw(st) { let s = k5Bg();
        F.forEach((f, j) => { const x = X[j], on = j < st.k, h = H * f[0] / f[1], cur = j === st.k && !st.ready;
          s += `<rect x="${x - 26}" y="${top}" width="52" height="${H}" rx="8" fill="#FBF8FF" stroke="${cur ? '#E5A92E' : '#B59CF5'}" stroke-width="${cur ? 4 : 2.5}"/>`;
          for (let i = 1; i < f[1]; i++) s += `<path d="M${x - 26} ${(bot - H * i / f[1]).toFixed(1)} h52" stroke="#C9B4F2" stroke-width="1.6"/>`;
          if (on) s += `<rect class="${k5J(st) && j === st.k - 1 ? 'k5-grow' : ''}" x="${x - 26}" y="${(bot - h).toFixed(1)}" width="52" height="${h.toFixed(1)}" rx="6" fill="${K5C[j]}" opacity=".85"/>`;
          s += `<path d="M${x} ${top - 12} V${bot}" stroke="#8A6D1E" stroke-width="4" opacity=".45"/><circle cx="${x}" cy="${top + H / 2}" r="9" fill="#E5487A" stroke="#fff" stroke-width="2.5"/>` + ad1T(x + 46, top + H / 2 + 5, 'ครึ่ง', { s: 13, c: '#E5487A', th: 1 }) + k5Fr(x - 66, top + 30, S(f), 22, '#5B3FB8');
          s += on ? `<g class="${k5J(st) && j === st.k - 1 ? 'k5-climb' : ''}" style="--dy:${h.toFixed(0)}px">${p1Art(j ? 'kid3' : 'kid1', x, bot - h + 8, 46)}</g>` : p1Art(j ? 'kid3' : 'kid1', x, bot + 8, 46); });
        s += st.ready ? k5Card(408, 104, 178, 96) + k5Expr(497, 152, [S(F[0]), st.done ? sym : '?', S(F[1])], 22) : bvlBtn('u', 418, 96, 166, 58, 'สูงกว่าปม ↑', '#7B5CD6', 18) + bvlBtn('d', 418, 196, 166, 58, 'ต่ำกว่าปม ↓', '#2F7BC0', 18);
        return s; },
      tap(id, st) { if (st.ready) return; if (id !== side(F[st.k])) return { bad: tip(F[st.k]) }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === 2) st.ready = true; },
      key: st => side(F[st.k]), solve(st) { st.k = 2; st.ready = true; },
      steps: [{ ans: sym, opts: K5_SYM }], dots: () => [], doneMsg: () => `ถูกต้อง! ${S(A)} น้อยกว่าครึ่ง ${S(B)} มากกว่าครึ่ง → ${S(F[0])} ${sym} ${S(F[1])}` }; },

  /* 503 ทำตัวส่วนให้เท่ากัน: เลือก × ให้แถบแต่ละแถบ */
  c5fSame: (_i, _b, _m, r) => { const lv = r.lv || 0; let P;
    for (let t = 0; t < 900 && !P; t++) { const b = rnd(2, 8), d = rnd(2, 9); if (b === d) continue; const L = k5L(b, d); if (L > 24 || L / b > 6 || L / d > 6 || (lv === 0) !== (L === Math.max(b, d))) continue; const a = rnd(1, b - 1), c = rnd(1, d - 1); if (k5G(a, b) > 1 || k5G(c, d) > 1 || a * d === c * b) continue; P = { a, b, c, d, L }; }
    P = P || { a: 1, b: 2, c: 2, d: 3, L: 6 }; const { a, b, c, d, L } = P, F = [[a, b], [c, d]], need = [0, 1].filter(j => F[j][1] !== L), sym = k5Cmp(a * d, c * b), M = [2, 3, 4, 5, 6], nm = j => `${F[j][0]}/${F[j][1]}`, X = 50, W = 360;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ทำตัวส่วนให้เป็น ${L} ทั้งคู่: แถบ ${nm(need[st.k])} ต้องคูณทั้งตัวเศษและตัวส่วนด้วยเท่าใด` : st.done ? `${nm(0)} ${sym} ${nm(1)}` : `ตัวส่วนเท่ากันแล้ว ${nm(0)} □ ${nm(1)}`,
      hint: st => !st.ready ? `${F[need[st.k]][1]} × ${L / F[need[st.k]][1]} = ${L}` : `${a * L / b}/${L} กับ ${c * L / d}/${L} เทียบตัวเศษ ${a * L / b} กับ ${c * L / d}`,
      draw(st) { let s = k5Bg();
        [0, 1].forEach(j => { const y = 50 + j * 122, done = !need.includes(j) || need.indexOf(j) < st.k, k = done ? L / F[j][1] : 1, D = F[j][1] * k, N = F[j][0] * k, cur = !st.ready && need[st.k] === j;
          s += `<g class="${k5J(st) && done && need.indexOf(j) === st.k - 1 ? 'k5-pop' : ''}">${j3fBar(X, y, W, 46, D, k5Set(N, K5C[j]))}</g>` + (cur ? `<rect x="${X - 6}" y="${y - 6}" width="${W + 12}" height="58" rx="10" fill="none" stroke="#E5A92E" stroke-width="3.5" stroke-dasharray="8 5"/>` : '');
          s += k5Fr(X + W + 42, y + 23, nm(j), 20, '#5B3FB8') + (done && k > 1 ? ad1T(X + W + 76, y + 31, '=', { s: 20, c: '#C2185B' }) + k5Fr(X + W + 114, y + 23, `${N}/${D}`, 20, '#1E9C70') : '');
          if (cur) M.forEach((m, q) => { s += bvlBtn('m' + m, X + q * 74, y + 58, 64, 46, '× ' + m, '#7B5CD6', 19); }); });
        if (st.ready) s += k5Card(150, 254, 300, 66) + k5Expr(300, 286, [`${a * L / b}/${L}`, st.done ? sym : '?', `${c * L / d}/${L}`], 22);
        return s; },
      tap(id, st) { if (st.ready) return; const m = +id.slice(1), j = need[st.k]; if (F[j][1] * m !== L) return { bad: `${F[j][1]} × ${m} = ${F[j][1] * m} ไม่ใช่ ${L}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === need.length) st.ready = true; },
      key: st => 'm' + L / F[need[st.k]][1], solve(st) { st.k = need.length; st.ready = true; },
      steps: [{ ans: sym, opts: K5_SYM }], dots: () => [], doneMsg: () => `ถูกต้อง! ${nm(0)} = ${a * L / b}/${L} และ ${nm(1)} = ${c * L / d}/${L} → ${nm(0)} ${sym} ${nm(1)}` }; },

  /* 504 บรรจุชิ้นคริสตัลใส่กล่อง (เศษเกิน → จำนวนคละ) แล้วเทียบ */
  c5fMixCmp: (_i, _b, _m, r) => { const lv = r.lv || 0, d = rnd(3, 6); let n = d + 1, k = 1, rr = 1;
    for (let t = 0; t < 99; t++) { const nn = rnd(d + 1, Math.min(23, 4 * d - 1)); if (nn % d && k5G(nn % d, d) === 1) { n = nn; k = Math.floor(nn / d); rr = nn % d; break; } }
    let O = null; for (let t = 0; t < 300 && !O; t++) { if (lv < 2) { const r2 = rnd(1, d - 1), k2 = lv === 1 ? k : rnd(Math.max(1, k - 1), k + 1); if (k2 * d + r2 !== n && k5G(r2, d) === 1) O = [k2, r2, d]; } else { const d2 = rnd(2, 8), k2 = pick([k - 1, k + 1].filter(v => v >= 1)), r2 = rnd(1, d2 - 1); if (d2 !== d && k5G(r2, d2) === 1) O = [k2, r2, d2]; } }
    O = O || [k + 1, 1, d]; const os = k5M(...O), sym = k5Cmp(n / d, O[0] + O[1] / O[2]), ms = k5M(k, rr, d), left = st => n - st.p * d;
    return { ready: false, init(st) { st.p = 0; },
      ask: st => !st.ready ? `ชิ้นคริสตัล ${n}/${d} บรรจุกล่องละ ${d} ชิ้น (กล่องละ 1) — แตะ “บรรจุ” จนบรรจุไม่ได้` : st.done ? `${n}/${d} = ${ms} ${sym} ${os}` : st.step === 0 ? `${n}/${d} เขียนเป็นจำนวนคละได้เท่าใด` : `${n}/${d} □ ${os}`,
      hint: st => !st.ready ? (left(st) >= d ? `ยังเหลือ ${left(st)} ชิ้น บรรจุได้อีก` : `เหลือ ${left(st)} ชิ้น ไม่ถึง ${d} ชิ้นแล้ว`) : st.step === 0 ? `ได้ ${k} กล่องเต็ม เหลือ ${rr} ชิ้น → ${ms}` : O[0] !== k ? `ดูจำนวนเต็มก่อน: ${k} กับ ${O[0]}` : `จำนวนเต็มเท่ากัน เทียบ ${rr}/${d} กับ ${O[1]}/${O[2]}`,
      draw(st) { let s = k5Bg() + k5Card(24, 34, 312, 200, '#C9B4F2', '#FBF8FF') + ad1T(40, 62, 'ชิ้นคริสตัล', { s: 15, c: '#6A55D6', th: 1, a: 'start' }) + k5Fr(150, 54, `${n}/${d}`, 16, '#5B3FB8'), L = left(st);
        for (let i = 0; i < L; i++) s += k5Slice(52 + (i % 8) * 36, 98 + Math.floor(i / 8) * 42, 17, d, K5C[0]);
        for (let p = 0; p < st.p; p++) s += `<g class="${k5J(st) && p === st.p - 1 ? 'k5-in' : ''}">${k5Pie(60 + p * 62, 280, 25, d, d, K5C[0])}</g>` + ad1T(60 + p * 62, 326, '1', { s: 14, c: '#6A55D6' });
        s += k5Card(352, 34, 228, 116) + ad1T(466, 62, 'เทียบกับ', { s: 15, c: '#6A55D6', th: 1 }) + k5Fr(466, 106, os, 24, '#1F7C94');
        if (!st.ready) s += bvlBtn('p', 352, 166, 228, 54, `บรรจุ 1 กล่อง (${d} ชิ้น)`, '#7B5CD6', 17) + bvlBtn('ok', 352, 232, 228, 54, 'บรรจุไม่ได้แล้ว', '#2F7BC0', 17);
        else s += k5Card(352, 172, 228, 120, '#1E9C70') + k5Expr(466, 206, [`${n}/${d}`, '=', st.step > 0 ? ms : '?'], 20) + (st.step > 0 ? k5Expr(466, 262, [ms, st.done ? sym : '?', os], 20) : '');
        return s; },
      tap(id, st) { if (st.ready) return; const L = left(st); if (id === 'p') { if (L < d) return { bad: `เหลือ ${L} ชิ้น ไม่ถึง ${d} ชิ้น บรรจุไม่เต็มกล่อง` }; st.p++; k5Mk(st); sfx.pop && sfx.pop(st.p + 2); return; } if (L >= d) return { bad: `ยังเหลือ ${L} ชิ้น บรรจุได้อีก` }; st.ready = true; },
      key: st => left(st) >= d ? 'p' : 'ok', solve(st) { st.p = k; st.ready = true; },
      steps: [k5O(ms, [k5M(k, d - rr, d), k5M(k + 1, rr, d), k5M(k, rr, d + 1), `${k}/${d}`]), { ans: sym, opts: K5_SYM }], dots: () => [], doneMsg: () => `ถูกต้อง! ${n}/${d} = ${ms} ${sym} ${os}` }; },

  /* 505 เรียงเศษส่วน ปักหมุดบนเส้นจำนวน */
  c5fOrder: (_i, _b, _m, r) => { const lv = r.lv || 0, desc = lv === 2; let V = null;
    for (let t = 0; t < 900 && !V; t++) { const c = []; for (let q = 0; q < 4; q++) { const d = rnd(2, 12), n = rnd(1, d - 1); if (k5G(n, d) === 1) c.push([n, d]); } if (c.length < 4) continue; const v = c.map(([n, d]) => n / d).sort((a, b) => a - b); if (v.every((x, i) => !i || x - v[i - 1] >= .07)) V = c; }
    V = V || [[1, 4], [1, 2], [2, 3], [5, 6]]; const S = f => `${f[0]}/${f[1]}`, ord = [...V].sort((x, y) => (desc ? -1 : 1) * (x[0] / x[1] - y[0] / y[1])), rev = [...ord].reverse(), seq = L => L.map(S).join(' , '), X = v => 60 + v * 480;
    const wr = [seq(ord), seq([rev[1], rev[0], rev[2], rev[3]]), seq([...V].sort((x, y) => x[1] - y[1] || x[0] - y[0])), seq([...V].sort((x, y) => y[1] - x[1] || y[0] - x[0])), seq([rev[0], rev[2], rev[1], rev[3]])];
    return { ready: false, init(st) { st.k = 0; st.u = []; },
      ask: st => !st.ready ? `แตะเศษส่วนเรียงจาก${desc ? 'มากไปน้อย' : 'น้อยไปมาก'} (${st.k}/4) หมุดจะปักบนเส้นจำนวน` : st.done ? seq(rev) : `ถ้าเรียงจาก${desc ? 'น้อยไปมาก' : 'มากไปน้อย'} จะเป็นข้อใด`,
      hint: st => !st.ready ? `ตัวที่${desc ? 'มาก' : 'น้อย'}ที่สุดที่เหลือคือ ${S(ord[st.k])} — ลองเทียบกับ 1/2 หรือทำตัวส่วนให้เท่ากัน` : 'ดูหมุดบนเส้นจำนวน อ่านจากอีกด้านหนึ่ง',
      draw(st) { let s = k5Bg();
        V.forEach((f, j) => { const used = st.u.includes(j), x = 26 + j * 140; s += `<g${used || st.ready ? ' opacity=".35"' : ` data-t="c${j}" class="ad1-tap"`}>${k5Card(x, 36, 126, 84, used ? '#C9B4F2' : '#B59CF5')}${k5Fr(x + 63, 76, S(f), 24, '#5B3FB8')}</g>`; });
        s += `<path d="M48 270 H552" stroke="#6A55D6" stroke-width="4" stroke-linecap="round"/>` + [0, .5, 1].map(v => `<path d="M${X(v)} 260 v20" stroke="#6A55D6" stroke-width="3"/>` + (v === .5 ? k5Fr(X(v), 304, '1/2', 13, '#6A55D6') : ad1T(X(v), 306, v, { s: 18, c: '#6A55D6' }))).join('');
        st.u.forEach((j, q) => { const f = V[j], x = X(f[0] / f[1]), y = q % 2 ? 170 : 212; s += `<g class="${k5J(st) && q === st.k - 1 ? 'k5-in' : ''}"><path d="M${x} ${y + 22} V266" stroke="#E5487A" stroke-width="3"/><circle cx="${x}" cy="270" r="7" fill="#E5487A"/>${k5Card(x - 22, y - 24, 44, 50, '#E5487A')}${k5Fr(x, y, S(f), 15, '#C2185B')}${qzBadge(x + 24, y - 22, q + 1, '#7B5CD6')}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.u.includes(j)) return; if (V[j] !== ord[st.k]) return { bad: `${S(V[j])} ยังไม่ใช่ตัวที่${desc ? 'มาก' : 'น้อย'}ที่สุดที่เหลือ — ลองเทียบกับ 1/2 หรือทำตัวส่วนให้เท่ากัน` }; st.u.push(j); st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === 4) st.ready = true; },
      key: st => 'c' + V.indexOf(ord[st.k]), solve(st) { st.u = ord.map(f => V.indexOf(f)); st.k = 4; st.ready = true; },
      steps: [k5O(seq(rev), wr)], dots: () => [], doneMsg: () => `ถูกต้อง! เรียงจาก${desc ? 'น้อยไปมาก' : 'มากไปน้อย'}: ${seq(rev)}` }; },

  /* 506 เรียงเศษส่วน เศษเกิน จำนวนคละ — หินงอกโตตามค่า */
  c5fOrderMix: (_i, _b, _m, r) => { const lv = r.lv || 0; let V = null;
    const mk = kind => { for (let t = 0; t < 99; t++) { if (kind === 0) { const d = rnd(2, 8), n = rnd(1, d - 1); if (k5G(n, d) === 1) return `${n}/${d}`; } else if (kind === 1) { const d = rnd(2, 6), n = rnd(d + 1, 3 * d - 1); if (n % d && k5G(n, d) === 1) return `${n}/${d}`; } else { const d = rnd(2, 8), k = rnd(1, 2), n = rnd(1, d - 1); if (k5G(n, d) === 1) return k5M(k, n, d); } } return '1/2'; };
    for (let t = 0; t < 900 && !V; t++) { const c = shuffle([mk(0), mk(1), mk(2), mk(lv === 2 ? 1 : 2)]), v = c.map(k5V).sort((a, b) => a - b); if (v.every((x, i) => !i || x - v[i - 1] >= .16)) V = c; }
    V = V || ['3/4', '5/4', '1 1/2', '2 1/3']; const ord = [...V].sort((x, y) => k5V(x) - k5V(y)), rev = [...ord].reverse(), seq = L => L.join(' , '), SX = [120, 240, 360, 480], Hh = v => v / 3 * 168;
    const wr = [seq(ord), seq([rev[1], rev[0], rev[2], rev[3]]), seq([rev[0], rev[2], rev[1], rev[3]]), seq([...V].sort((x, y) => k5P(y)[0] - k5P(x)[0]))];
    return { ready: false, init(st) { st.k = 0; st.u = []; },
      ask: st => !st.ready ? `แตะจำนวนเรียงจากน้อยไปมาก (${st.k}/4) หินงอกจะสูงตามค่า` : st.done ? seq(rev) : 'ถ้าเรียงจากมากไปน้อย จะเป็นข้อใด',
      hint: st => !st.ready ? `ทำให้อยู่ในรูปเดียวกันก่อน เช่น เปลี่ยนเศษเกินเป็นจำนวนคละ — ตัวที่น้อยที่สุดที่เหลือคือ ${ord[st.k]}` : 'ดูหินงอกจากต้นที่สูงที่สุด',
      draw(st) { let s = k5Bg();
        [1, 2, 3].forEach(v => { const y = 318 - Hh(v); s += `<path d="M64 ${y} H546" stroke="#C9B4F2" stroke-width="2" stroke-dasharray="6 6"/>` + ad1T(46, y + 6, v, { s: 16, c: '#6A55D6' }); });
        V.forEach((t, j) => { const used = st.u.includes(j), x = 30 + j * 138; s += `<g${used || st.ready ? ' opacity=".35"' : ` data-t="c${j}" class="ad1-tap"`}>${k5Card(x, 34, 126, 76, used ? '#C9B4F2' : '#B59CF5')}${k5Fr(x + 63, 70, t, 22, '#5B3FB8')}</g>`; });
        st.u.forEach((j, q) => { const x = SX[q], h = Hh(k5V(V[j])), top = 318 - h; s += `<path class="${k5J(st) && q === st.k - 1 ? 'k5-grow' : ''}" d="M${x - 36} 320 Q${x - 18} ${(top + h * .35).toFixed(1)} ${x} ${top.toFixed(1)} Q${x + 18} ${(top + h * .35).toFixed(1)} ${x + 36} 320Z" fill="${K5C[q % K5C.length]}" stroke="#6A55D6" stroke-width="2.5"/>` + `<g class="${k5J(st) && q === st.k - 1 ? 'k5-in' : ''}">${k5Card(x - 32, top - 54, 64, 46, '#6A55D6')}${k5Fr(x, top - 31, V[j], 15, '#5B3FB8')}</g>`; });
        for (let q = st.k; q < 4; q++) s += `<path d="M${SX[q] - 30} 320 H${SX[q] + 30}" stroke="#B59CF5" stroke-width="4" stroke-dasharray="5 5"/>`;
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.u.includes(j)) return; if (V[j] !== ord[st.k]) return { bad: `${V[j]} ยังไม่ใช่ตัวที่น้อยที่สุดที่เหลือ — ลองเปลี่ยนเศษเกินเป็นจำนวนคละแล้วเทียบจำนวนเต็มก่อน` }; st.u.push(j); st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === 4) st.ready = true; },
      key: st => 'c' + V.indexOf(ord[st.k]), solve(st) { st.u = ord.map(t => V.indexOf(t)); st.k = 4; st.ready = true; },
      steps: [k5O(seq(rev), wr)], dots: () => [], doneMsg: () => `ถูกต้อง! เรียงจากมากไปน้อย: ${seq(rev)}` }; },

  /* 507 เลือกมีดตัดพายสองวงให้ชิ้นเท่ากัน แล้วรวม / หยิบออก */
  c5fPicAdd: (_i, _b, _m, r) => { const lv = r.lv || 0, op = lv === 2 ? '−' : '+'; let P = null;
    for (let t = 0; t < 900 && !P; t++) { const b = pick([2, 3, 4, 6]), d = pick([2, 3, 4, 6, 8]); if (b === d) continue; const L = k5L(b, d); if (L > 12) continue; const a = rnd(1, b - 1), c = rnd(1, d - 1); if (k5G(a, b) > 1 || k5G(c, d) > 1) continue; const A = a * L / b, C = c * L / d;
      if (op === '+' && (lv === 0 ? A + C > L : A + C <= L)) continue; if (op === '−' && A <= C) continue; P = { a, b, c, d, L, A, C }; }
    P = P || { a: 1, b: 2, c: 1, d: 3, L: 6, A: 3, C: 2 }; const { a, b, c, d, L, A, C } = P, R = op === '+' ? A + C : A - C, e = `${a}/${b} ${op} ${c}/${d}`, low = k5S(R, L);
    const K = shuffle([L, ...shuffle([b + d, L + 1, 2 * L + 1, Math.max(b, d) + 1, L - 1, b * d + 1].filter((k, i, z) => k > 1 && k !== L && (k % b || k % d) && k <= 16 && z.indexOf(k) === i)).slice(0, 2)]);
    return { ready: false, init(st) { st.cut = false; },
      ask: st => !st.ready ? `${e} — ชิ้นยังไม่เท่ากัน แตะมีดที่ตัดพายทั้งสองวงได้ลงตัว` : st.done ? `${e} = ${low}` : st.step === 0 ? `${e} = □/${L}` : 'เขียนเป็นเศษส่วนอย่างต่ำ (หรือจำนวนคละ)',
      hint: st => !st.ready ? `ต้องเป็นจำนวนที่ทั้ง ${b} และ ${d} หารลงตัว` : st.step === 0 ? `${a}/${b} = ${A}/${L} , ${c}/${d} = ${C}/${L} → ${A} ${op} ${C} = ${R}` : `หารตัวเศษและตัวส่วนด้วย ${k5G(R, L)}`,
      draw(st) { let s = k5Bg(); const cut = st.cut, y = 120, J = k5J(st);
        s += `<g class="${J ? 'k5-pop' : ''}">${k5Pie(100, y, 56, cut ? L : b, cut ? A : a, K5C[0])}</g>` + ad1T(192, y + 12, op, { s: 36, c: '#C2185B' }) + `<g class="${J ? 'k5-pop' : ''}">${k5Pie(284, y, 56, cut ? L : d, cut ? C : c, K5C[1])}</g>` + ad1T(374, y + 12, '=', { s: 36, c: '#C2185B' });
        s += k5Fr(100, 208, cut ? `${A}/${L}` : `${a}/${b}`, 18, '#5B3FB8') + k5Fr(284, 208, cut ? `${C}/${L}` : `${c}/${d}`, 18, '#1F7C94');
        if (!cut) s += `<circle cx="478" cy="${y}" r="56" fill="#fff" stroke="#B59CF5" stroke-width="3" stroke-dasharray="8 6"/>` + ad1T(478, y + 12, '?', { s: 34, c: '#B59CF5' });
        else if (op === '+') { const nP = Math.ceil(R / L), Rr = nP > 1 ? 40 : 56; for (let p = 0; p < nP; p++) { const n = Math.min(L, R - p * L), cols = range(0, n - 1).map(i => p * L + i < A ? K5C[0] : K5C[1]); s += `<g class="${J ? 'k5-in' : ''}">${k5Pie(nP > 1 ? 436 + p * 92 : 478, y, Rr, L, n, K5C[0], { cols })}</g>`; } }
        else s += `<g class="${J ? 'k5-in' : ''}">${k5Pie(478, y, 56, L, A, K5C[0], { x: range(A - C, A - 1) })}</g>`;
        s += k5Fr(478, 208, cut && st.done ? low : cut && st.step > 0 ? `${R}/${L}` : '?', 18, '#1E9C70');
        if (!cut) K.forEach((k, q) => { s += `<g data-t="k${k}" class="ad1-tap">${k5Card(40 + q * 182, 248, 158, 66, '#7B5CD6', '#F4EEFF')}<path d="M${62 + q * 182} 282 l26 -8 l6 4 l-26 12z" fill="#9AA3B5"/><rect x="${88 + q * 182}" y="272" width="6" height="12" rx="2" fill="#8A6D1E"/>${ad1T(150 + q * 182, 290, `ตัด ${k} ชิ้น`, { s: 19, c: '#5B3FB8', th: 1 })}</g>`; });
        else s += k5Card(130, 252, 340, 62) + k5Expr(300, 283, [`${A}/${L}`, op, `${C}/${L}`, '=', st.step > 0 ? `${R}/${L}` : '?'], 20);
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (k % b || k % d) return { bad: `ตัดเป็น ${k} ชิ้นไม่ได้ เพราะ ${k % b ? b : d} หาร ${k} ไม่ลงตัว — ต้องเป็นพหุคูณของทั้ง ${b} และ ${d}` }; st.cut = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(5); },
      key: () => 'k' + L, solve(st) { st.cut = true; st.ready = true; },
      steps: [k5O(`${R}/${L}`, [`${op === '+' ? a + c : a - c}/${op === '+' ? b + d : Math.abs(b - d)}`, `${R}/${b * d}`, `${R + 1}/${L}`, `${op === '+' ? a + c : a - c}/${L}`]), ...(low !== `${R}/${L}` ? [k5O(low, [`${R}/${L * 2}`, k5S(R + 1, L), k5S(R, L + 1)])] : [])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${a}/${b} = ${A}/${L} , ${c}/${d} = ${C}/${L} → ${e} = ${low}` }; },

  /* 508 บันไดพหุคูณ: หาตัวส่วนร่วมที่น้อยที่สุด */
  c5fLcm: (_i, _b, _m, r) => { const lv = r.lv || 0, op = lv === 1 ? '−' : '+'; let P = null;
    for (let t = 0; t < 2000 && !P; t++) { const b = rnd(2, 9), d = rnd(2, 10); if (b === d || b % d === 0 || d % b === 0) continue; const L = k5L(b, d); if (L > 30 || L / b > 6 || L / d > 6) continue; const a = rnd(1, b - 1), c = rnd(1, d - 1); if (k5G(a, b) > 1 || k5G(c, d) > 1) continue; const A = a * L / b, C = c * L / d;
      if (op === '−' && A <= C) continue; if (op === '+' && lv === 0 && A + C >= L) continue; if (op === '+' && lv === 2 && A + C <= L) continue; P = { a, b, c, d, L, A, C }; }
    P = P || { a: 1, b: 4, c: 1, d: 6, L: 12, A: 3, C: 2 }; const { a, b, c, d, L, A, C } = P, R = op === '+' ? A + C : A - C, ans = k5S(R, L), Va = range(1, 6).map(i => b * i), Vb = range(1, 6).map(i => d * i), sx = i => 152 + i * 72;
    return { ready: false, init(st) { st.a = false; st.b = false; },
      ask: st => !st.ready ? `${a}/${b} ${op} ${c}/${d} — แตะพหุคูณร่วมที่น้อยที่สุด ${!st.a ? `ในแถวของ ${b}` : `ในแถวของ ${d}`}` : st.done ? `${a}/${b} ${op} ${c}/${d} = ${ans}` : st.step === 0 ? `${a}/${b} = □/${L}` : st.step === 1 ? `${c}/${d} = □/${L}` : `${A}/${L} ${op} ${C}/${L} = ?`,
      hint: st => !st.ready ? `หาจำนวนที่อยู่ในทั้งสองแถว ตัวที่น้อยที่สุดคือ ${L}` : st.step === 0 ? `${b} × ${L / b} = ${L} → ตัวเศษ ${a} × ${L / b} = ${A}` : st.step === 1 ? `${d} × ${L / d} = ${L} → ตัวเศษ ${c} × ${L / d} = ${C}` : `${A} ${op} ${C} = ${R} → ${R}/${L} = ${ans}`,
      draw(st) { let s = k5Bg();
        [[Va, b, 'a', 86, st.a, K5C[0]], [Vb, d, 'b', 170, st.b, K5C[1]]].forEach(([V, m, id, y, ok, col]) => { s += ad1T(64, y - 4, 'พหุคูณ', { s: 14, c: '#6A55D6', th: 1 }) + ad1T(64, y + 18, `ของ ${m}`, { s: 15, c: '#6A55D6', th: 1 }) + `<path d="M${sx(0)} ${y} H${sx(5)}" stroke="#C9B4F2" stroke-width="4"/>`;
          V.forEach((v, i) => { const hit = ok && v === L; s += `<g${st.ready || ok ? '' : ` data-t="${id}${i}" class="ad1-tap"`}><g class="${hit && k5J(st) ? 'k5-pop' : ''}"><circle cx="${sx(i)}" cy="${y}" r="27" fill="${hit ? '#FFE08A' : col}" stroke="${hit ? '#E5A92E' : '#6A55D6'}" stroke-width="${hit ? 4 : 2.5}"/>${ad1T(sx(i), y + 8, v, { s: 21, c: '#2B2550' })}</g></g>`; }); });
        if (st.a && st.b) s += `<path d="M${sx(L / b - 1)} 113 L${sx(L / d - 1)} 143" stroke="#E5A92E" stroke-width="4" stroke-dasharray="6 4"/>` + qzTag(540, 128, `ร่วม ${L}`, { s: 15, ...QZ_GRN, w: 96, th: 1 });
        s += k5Card(40, 218, 520, 100) + k5Expr(300, 268, [`${a}/${b}`, op, `${c}/${d}`, '=', st.ready && st.step > 0 ? `${A}/${L}` : '?', op, st.ready && st.step > 1 ? `${C}/${L}` : '?', '=', st.done ? ans : '?'], 22, '#2B2550', { col: { 4: '#5B3FB8', 6: '#1F7C94', 8: '#1E9C70' } });
        return s; },
      tap(id, st) { if (st.ready) return; const row = id[0], i = +id.slice(1), v = row === 'a' ? Va[i] : Vb[i], o = row === 'a' ? d : b;
        if (row === 'a' ? st.a : st.b) return; if (!st.a && row === 'b') return { bad: `เริ่มที่แถวของ ${b} ก่อน` }; if (v % o) return { bad: `${v} ไม่อยู่ในพหุคูณของ ${o}` }; if (v !== L) return { bad: `${v} เป็นพหุคูณร่วม แต่ยังมีตัวที่น้อยกว่า` };
        st[row] = true; k5Mk(st); sfx.pop && sfx.pop(4); if (st.a && st.b) st.ready = true; },
      key: st => !st.a ? 'a' + (L / b - 1) : 'b' + (L / d - 1), solve(st) { st.a = st.b = true; st.ready = true; },
      steps: [k5O(`${A}/${L}`, [`${a}/${L}`, `${a * L / d}/${L}`, `${A + 1}/${L}`]), k5O(`${C}/${L}`, [`${c}/${L}`, `${c * L / b}/${L}`, `${C + 1}/${L}`]), k5O(ans, [`${op === '+' ? a + c : a - c}/${op === '+' ? b + d : L}`, k5S(R + 1, L), `${R}/${L * 2}`, k5S(op === '+' ? R - 1 : R + 2, L)])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ตัวส่วนร่วมคือ ${L} → ${A}/${L} ${op} ${C}/${L} = ${ans}` }; },

  /* 509 / 510 จำนวนคละ */
  c5fMixAdd: (_i, _b, _m, r) => k5fMix('mm', r), c5fFracMix: (_i, _b, _m, r) => k5fMix('mf', r)
});

/* =========================================================
   511 c5fOfNum  แจกคริสตัลใส่ d ถุงเท่า ๆ กัน (แตะกองทีละรอบ) แล้วเลือก n ถุง = n/d ของ N
   512 c5fNxF    N จาน จานละ n/d: แตะเทชิ้นลงถาดรวม → เศษเกิน → จำนวนคละ
   513 c5fFxN    ตัดทอนก่อนคูณ: แตะ ÷ ที่หารตัวส่วนกับจำนวนนับลงตัว (ขีดฆ่า เขียนใหม่) → ผลคูณ
   514 c5fFxF    พื้นที่ทับกัน: ระบายแนวตั้ง a/b แล้วแนวนอน c/d → ช่องที่ทับ = ผลคูณ
   515 c5fMxN    ตัดคริสตัลก้อนเต็มเป็นชิ้น (คละ → เศษเกิน) แล้วทำซ้ำ × N
   516 c5fMxF    สี่เหลี่ยมกว้าง (k + r/d) สูง c/e: แตะส่วน ก กับ ข ดูผลคูณย่อย แล้วรวม
   517 c5fRecip  จับคู่การ์ดส่วนกลับ (เศษส่วน จำนวนนับ จำนวนคละ มีการ์ดหลอก)
   518 c5fNdivF  ตัดแท่งเป็นชิ้น 1/d แล้วจับกลุ่มละ n ชิ้น = N ÷ n/d
   519 c5fFdivN  แบ่งแท่ง n/d ให้ N คน (มีดแบ่งแต่ละช่องเป็น N แถว) → ส่วนของแต่ละคน
   520 c5fFdivF  ตักน้ำด้วยถ้วยตวง c/d ลิตร (มีถ้วยหลอก) นับถ้วย → × ส่วนกลับ
   521 c5fMixDiv แตะจำนวนคละให้เป็นเศษเกิน แล้วแตะ ÷ ให้กลายเป็น × ส่วนกลับ
   ========================================================= */
const k5Cup = (x, y, w, h, f, col = '#7FC8F0') => { const wl = f > 0 ? h * Math.min(1, f) : 0; return `<path d="M${x} ${y} H${x + w} L${x + w - 7} ${y + h} H${x + 7}Z" fill="#FBFDFF" stroke="#2F7BC0" stroke-width="2.5"/>` + (wl ? `<path d="M${(x + 7 * (1 - wl / h) + 1).toFixed(1)} ${(y + h - wl).toFixed(1)} H${(x + w - 7 * (1 - wl / h) - 1).toFixed(1)} L${x + w - 8} ${y + h - 1} H${x + 8}Z" fill="${col}" opacity=".85"/>` : '') + `<path d="M${x + w} ${y + 8} q12 0 12 14 t-12 14" fill="none" stroke="#2F7BC0" stroke-width="2.5"/>`; };
Object.assign(AD1_GAMES, {
  /* 511 แจกใส่ถุงเท่า ๆ กัน แล้วหยิบ n ถุง */
  c5fOfNum: (_i, _b, _m, r) => { const lv = r.lv || 0; let d = 3, n = 2, m = 4;
    for (let t = 0; t < 199; t++) { const dd = rnd(2, 6), mm = rnd(2, lv === 2 ? 6 : 4), nn = rnd(1, dd - 1); if (k5G(nn, dd) === 1 && dd * mm <= 36 && (lv === 0 ? true : nn > 1)) { d = dd; m = mm; n = nn; break; } }
    const N = d * m, ans = n * m, [NM, COL] = pick([['คริสตัลม่วง', K5C[0]], ['คริสตัลฟ้า', K5C[1]], ['คริสตัลชมพู', K5C[2]]]), bw = Math.min(104, 540 / d - 10), bx = j => 300 + (j - (d - 1) / 2) * (bw + 10), left = st => N - st.g * d;
    return { ready: false, init(st) { st.g = 0; st.sel = []; },
      ask: st => st.g < m ? `${n}/${d} ของ${NM} ${N} ก้อน: แบ่งเป็น ${d} ถุงเท่า ๆ กันก่อน — แตะกองคริสตัล แจกถุงละ 1 ก้อน` : !st.ready ? `ถุงละ ${m} ก้อน คือ 1/${d} ของ ${N} — แตะเลือก ${n} ถุง (${st.sel.length}/${n})` : st.done ? `${n}/${d} ของ ${N} = ${ans}` : `${n}/${d} ของ ${N} เท่ากับเท่าใด`,
      hint: st => st.g < m ? 'แตะกองคริสตัลด้านบนทีละครั้ง จนแจกหมด' : !st.ready ? `เลือกให้ครบ ${n} ถุง` : `${n} ถุง ถุงละ ${m} ก้อน → ${n} × ${m} = ${ans}`,
      draw(st) { let s = k5Bg(); const L = left(st), J = k5J(st);
        s += `<g${st.g < m ? ' data-t="pile" class="ad1-tap"' : ''}>${k5Card(30, 32, 540, 120, '#C9B4F2', '#FBF8FF')}`;
        for (let i = 0; i < L; i++) s += k5Gem(52 + (i % 18) * 29, 72 + Math.floor(i / 18) * 40, 26, COL);
        if (!L) s += ad1T(300, 100, 'แจกหมดแล้ว', { s: 18, c: '#8E86B5', th: 1 }); s += '</g>';
        for (let j = 0; j < d; j++) { const x = bx(j), on = st.sel.includes(j); s += `<g${st.g >= m && !st.ready ? ` data-t="b${j}" class="ad1-tap"` : ''}><path d="M${x - bw / 2} 198 Q${x} 180 ${x + bw / 2} 198 L${x + bw / 2 - 6} 314 H${x - bw / 2 + 6}Z" fill="${on ? '#FFE08A' : '#F4E6C8'}" stroke="${on ? '#E5A92E' : '#B5850F'}" stroke-width="${on ? 4 : 2.5}"/>`;
          for (let q = 0; q < st.g; q++) s += `<g class="${J && q === st.g - 1 && !st.sel.length && st.g <= m ? 'k5-in' : ''}">${k5Gem(x - (bw - 30) / 2 + (q % 3) * ((bw - 30) / 2), 238 + Math.floor(q / 3) * 36, 24, COL)}</g>`;
          s += (on ? qzBadge(x, 190, '✓', '#1E9C70') : '') + '</g>'; }
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'pile') { if (st.g >= m) return { bad: 'แจกครบแล้ว — แตะเลือกถุง' }; st.g++; k5Mk(st); sfx.pop && sfx.pop(st.g + 2); return; }
        if (st.g < m) return { bad: 'ยังแจกไม่หมด — แตะกองคริสตัลด้านบนก่อน' }; const j = +id.slice(1); st.sel = st.sel.includes(j) ? st.sel.filter(x => x !== j) : [...st.sel, j]; sfx.pop && sfx.pop(st.sel.length + 3); if (st.sel.length === n) st.ready = true; },
      key: st => st.g < m ? 'pile' : 'b' + range(0, d - 1).find(j => !st.sel.includes(j)), solve(st) { st.g = m; st.sel = range(0, n - 1); st.ready = true; },
      steps: [k5O(String(ans), [String(m), String(N - ans), String(n + N), String(ans + m)])], dots: () => [], doneMsg: () => `ถูกต้อง! 1/${d} ของ ${N} คือ ${m} → ${n}/${d} ของ ${N} = ${n} × ${m} = ${ans}` }; },

  /* 512 N จาน จานละ n/d เทรวมกัน */
  c5fNxF: (_i, _b, _m, r) => { const lv = r.lv || 0, N = rnd(2 + lv, 3 + lv); let d = 4, n = 3;
    for (let t = 0; t < 99; t++) { const dd = rnd(2, 6), nn = rnd(1, dd - 1); if (k5G(nn, dd) === 1 && N * nn > dd && (N * nn) % dd) { d = dd; n = nn; break; } }
    const T = N * n, imp = `${T}/${d}`, ans = k5S(T, d), px = j => 300 + (j - (N - 1) / 2) * 112, nP = Math.ceil(T / d), R = nP > 4 ? 30 : 38, rx = p => 300 + (p - (nP - 1) / 2) * (R * 2 + 20);
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `${N} × ${n}/${d}: มี ${N} จาน จานละ ${n}/${d} — แตะทีละจาน เทชิ้นลงถาดรวม (${st.u.length}/${N})` : st.done ? `${N} × ${n}/${d} = ${ans}` : st.step === 0 ? `${N} × ${n}/${d} = □/${d}` : 'เขียนเป็นจำนวนคละ (หรือจำนวนนับ)',
      hint: st => !st.ready ? 'แตะจานที่ยังมีชิ้นอยู่' : st.step === 0 ? `ชิ้นละ 1/${d} มีทั้งหมด ${N} × ${n} = ${T} ชิ้น` : `${T} ÷ ${d} = ${Math.floor(T / d)} เศษ ${T % d}`,
      draw(st) { let s = k5Bg(); const J = k5J(st), done = st.u.length;
        for (let j = 0; j < N; j++) { const used = st.u.includes(j); s += `<g${used || st.ready ? '' : ` data-t="p${j}" class="ad1-tap"`}><rect x="${px(j) - 52}" y="44" width="104" height="112" fill="transparent"/><ellipse cx="${px(j)}" cy="108" rx="50" ry="15" fill="#fff" stroke="#C9B4F2" stroke-width="2.5"/>${used ? '' : k5Pie(px(j), 88, 34, d, n, K5C[j % 5])}${used ? ad1T(px(j), 146, 'เทแล้ว', { s: 14, c: '#8E86B5', th: 1 }) : k5Fr(px(j), 142, `${n}/${d}`, 12, '#5B3FB8')}</g>`; }
        s += k5Card(36, 172, 528, 150, '#C9B4F2', '#FBF8FF') + ad1T(64, 198, 'ถาดรวม', { s: 15, c: '#6A55D6', th: 1, a: 'start' }) + k5Fr(530, 196, `${done * n}/${d}`, 13, '#5B3FB8');
        for (let p = 0; p < nP; p++) { const cnt = Math.max(0, Math.min(d, done * n - p * d)), cols = range(0, cnt - 1).map(i => K5C[st.u[Math.floor((p * d + i) / n)] % 5]); s += `<g class="${J && cnt && p === Math.floor((done * n - 1) / d) ? 'k5-pop' : ''}">${k5Pie(rx(p), 258, R, d, cnt, K5C[0], { cols })}</g>`; }
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.u.includes(j)) return; st.u.push(j); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 2); if (st.u.length === N) st.ready = true; },
      key: st => 'p' + range(0, N - 1).find(j => !st.u.includes(j)), solve(st) { st.u = range(0, N - 1); st.ready = true; },
      steps: [k5O(imp, [`${T}/${N * d}`, `${n}/${N * d}`, `${N + n}/${d}`, `${T}/${d + N}`]), ...(ans !== imp ? [k5O(ans, [k5S(T - 1, d), k5S(T + d, d), `${n}/${d}`, k5M(Math.floor(T / d), T % d, d + 1)])] : [])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${N} × ${n}/${d} = ${T}/${d}${ans !== imp ? ` = ${ans}` : ''}` }; },

  /* 513 ตัดทอนก่อนคูณ */
  c5fFxN: (_i, _b, _m, r) => { const lv = r.lv || 0; let n = 3, d = 8, N = 12;
    for (let t = 0; t < 3000; t++) { const dd = rnd(3, 12), nn = rnd(1, dd - 1), NN = rnd(4, 36), g = k5G(dd, NN); if (k5G(nn, dd) !== 1 || g < 2 || g > 6 || NN === dd) continue; if (lv === 0 ? NN % dd : lv === 1 ? !(NN % dd) : !(g === 4 || g === 6)) continue; n = nn; d = dd; N = NN; break; }
    const ans = k5S(n * N, d), B = [2, 3, 4, 5, 6], x1 = 196, x2 = 340;
    return { ready: false, init(st) { st.h = [[d, N]]; },
      ask: st => { const [x, y] = st.h[st.h.length - 1]; return !st.ready ? `${n}/${d} × ${N} — ตัดทอนก่อนคูณ: แตะตัวที่หารทั้ง ${x} และ ${y} ลงตัว` : st.done ? `${n}/${d} × ${N} = ${ans}` : 'ตัดทอนจนหารร่วมกันไม่ได้แล้ว ผลคูณเท่ากับเท่าใด'; },
      hint: st => { const [x, y] = st.h[st.h.length - 1]; return !st.ready ? `${x} และ ${y} หารด้วย ${k5G(x, y)} ลงตัวทั้งคู่` : `${n} × ${y} = ${n * y} ส่วน ${x} → ${ans}`; },
      draw(st) { let s = k5Bg() + k5Card(84, 34, 432, 232); const H = st.h, J = k5J(st), k = H.length - 1;
        s += ad1T(x1, 112, n, { s: 40, c: '#5B3FB8' }) + `<path d="M${x1 - 36} 128 H${x1 + 36}" stroke="#5B3FB8" stroke-width="4" stroke-linecap="round"/>` + ad1T(268, 158, '×', { s: 40, c: '#C2185B' });
        H.forEach(([x, y], i) => { const last = i === k; s += `<g class="${J && last && i ? 'k5-in' : ''}">` + ad1T(x1, 172 + i * 36, x, { s: i ? 28 : 40, c: last ? '#5B3FB8' : '#B5A8D8' }) + ad1T(x2, 158 - i * 42, y, { s: i ? 30 : 40, c: last ? '#1F7C94' : '#9FC9D6' }) + '</g>';
          if (!last) s += `<path d="M${x1 - 26} ${172 + i * 36 - (i ? 8 : 12)} l52 -16" stroke="#E04D5E" stroke-width="3"/><path d="M${x2 - 28} ${158 - i * 42 - (i ? 8 : 12)} l56 -16" stroke="#E04D5E" stroke-width="3"/>`; });
        if (st.ready) s += ad1T(404, 158, '=', { s: 34, c: '#C2185B' }) + k5Fr(456, 146, st.done ? ans : '?', 22, '#1E9C70');
        else B.forEach((b, q) => { s += bvlBtn('v' + b, 66 + q * 96, 276, 84, 46, '÷ ' + b, '#7B5CD6', 20); });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1), [x, y] = st.h[st.h.length - 1]; if (x % v || y % v) return { bad: `${v} หาร ${x % v ? x : y} ไม่ลงตัว` }; st.h.push([x / v, y / v]); k5Mk(st); sfx.pop && sfx.pop(st.h.length + 2); if (k5G(x / v, y / v) === 1) st.ready = true; },
      key: st => { const [x, y] = st.h[st.h.length - 1], g = k5G(x, y); return 'v' + [...B].reverse().find(b => g % b === 0); }, solve(st) { const g = k5G(d, N); st.h = [[d, N], [d / g, N / g]]; st.ready = true; },
      steps: [k5O(ans, [`${n}/${d * N}`, k5S(n + N, d), k5S(N, d * n), k5S(n * N + 1, d)])], dots: () => [], doneMsg: () => { const g = k5G(d, N); return `ถูกต้อง! ${d} กับ ${N} หารด้วย ${g} ได้ ${d / g} กับ ${N / g} → ${n} × ${N / g} ส่วน ${d / g} = ${ans}`; } }; },

  /* 514 พื้นที่ทับกัน */
  c5fFxF: (_i, _b, _m, r) => { const lv = r.lv || 0; let a = 1, b = 2, c = 2, d = 3;
    for (let t = 0; t < 300; t++) { const bb = rnd(2, 6), dd = rnd(2, 6), aa = rnd(1, bb - 1), cc = rnd(1, dd - 1); if (k5G(aa, bb) === 1 && k5G(cc, dd) === 1 && (lv < 2 || k5G(aa * cc, bb * dd) > 1)) { a = aa; b = bb; c = cc; d = dd; break; } }
    const P = a * c, Q = b * d, ans = k5S(P, Q), X0 = 84, Y0 = 84, S = 220, cw = S / b, rh = S / d;
    return { ready: false, init(st) { st.v = []; st.h = []; },
      ask: st => st.v.length < a ? `${a}/${b} × ${c}/${d} คือ ${c}/${d} ของ ${a}/${b} — แตะแถบด้านบน ระบาย ${a}/${b} (${st.v.length}/${a})` : !st.ready ? `แตะแถบด้านซ้าย ระบาย ${c}/${d} (${st.h.length}/${c}) ส่วนที่ทับกันคือผลคูณ` : st.done ? `${a}/${b} × ${c}/${d} = ${ans}` : st.step === 0 ? 'ช่องที่ทับกันคิดเป็นเศษส่วนเท่าใดของทั้งรูป' : 'เขียนเป็นเศษส่วนอย่างต่ำ',
      hint: st => st.v.length < a ? `ระบายแนวตั้ง ${a} แถบจาก ${b} แถบ` : !st.ready ? `ระบายแนวนอน ${c} แถบจาก ${d} แถบ` : st.step === 0 ? `ทับกัน ${a} × ${c} = ${P} ช่อง จากทั้งหมด ${b} × ${d} = ${Q} ช่อง` : `หารตัวเศษและตัวส่วนด้วย ${k5G(P, Q)}`,
      draw(st) { let s = k5Bg(); const J = k5J(st);
        s += `<rect x="${X0}" y="${Y0}" width="${S}" height="${S}" fill="#FFFDF6" stroke="#6A55D6" stroke-width="3"/>`;
        st.v.forEach(i => { s += `<rect class="${J && i === st.v[st.v.length - 1] && !st.h.length ? 'k5-grow' : ''}" x="${X0 + i * cw}" y="${Y0}" width="${cw}" height="${S}" fill="${K5C[1]}" opacity=".55"/>`; });
        st.h.forEach(j => { s += `<rect class="${J && j === st.h[st.h.length - 1] ? 'k5-growx' : ''}" x="${X0}" y="${Y0 + j * rh}" width="${S}" height="${rh}" fill="${K5C[2]}" opacity=".6"/>`; });
        if (st.ready) st.v.forEach(i => st.h.forEach(j => { s += `<rect x="${X0 + i * cw + 3}" y="${Y0 + j * rh + 3}" width="${cw - 6}" height="${rh - 6}" rx="4" fill="#7B5CD6" opacity=".8"/>`; }));
        for (let i = 1; i < b; i++) s += `<path d="M${X0 + i * cw} ${Y0} v${S}" stroke="#6A55D6" stroke-width="2"/>`;
        if (st.v.length >= a) for (let j = 1; j < d; j++) s += `<path d="M${X0} ${Y0 + j * rh} h${S}" stroke="#6A55D6" stroke-width="2"/>`;
        for (let i = 0; i < b; i++) s += `<g data-t="v${i}" class="ad1-tap"><rect x="${X0 + i * cw + 2}" y="${Y0 - 36}" width="${cw - 4}" height="30" rx="8" fill="${st.v.includes(i) ? K5C[1] : '#F4EEFF'}" stroke="#2F7BD0" stroke-width="2"/></g>`;
        for (let j = 0; j < d; j++) s += `<g data-t="h${j}" class="ad1-tap"><rect x="${X0 - 38}" y="${Y0 + j * rh + 2}" width="30" height="${rh - 4}" rx="8" fill="${st.h.includes(j) ? K5C[2] : '#F4EEFF'}" stroke="#E5487A" stroke-width="2"/></g>`;
        s += k5Card(334, 62, 244, 246) + k5Expr(456, 108, [`${a}/${b}`, '×', `${c}/${d}`], 24);
        s += st.ready ? ad1T(456, 172, `ทับกัน ${st.step > 0 ? P : '?'} ช่อง`, { s: 18, c: '#6A55D6', th: 1 }) + ad1T(456, 200, `จากทั้งหมด ${st.step > 0 ? Q : '?'} ช่อง`, { s: 18, c: '#6A55D6', th: 1 }) + k5Expr(456, 258, ['=', st.step > 0 ? `${P}/${Q}` : '?', ...(st.done && ans !== `${P}/${Q}` ? ['=', ans] : [])], 22, '#1E9C70') : ad1T(456, 196, 'ระบายให้ครบก่อน', { s: 17, c: '#B5A8D8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const t = id[0], i = +id.slice(1);
        if (st.v.length < a) { if (t === 'h') return { bad: `ระบาย ${a}/${b} ก่อน — แตะแถบด้านบน` }; st.v = st.v.includes(i) ? st.v.filter(x => x !== i) : [...st.v, i]; }
        else { if (t === 'v') return { bad: `ระบาย ${a}/${b} ครบแล้ว — แตะแถบด้านซ้าย ระบาย ${c}/${d}` }; st.h = st.h.includes(i) ? st.h.filter(x => x !== i) : [...st.h, i]; if (st.h.length === c) st.ready = true; }
        k5Mk(st); sfx.pop && sfx.pop(st.v.length + st.h.length + 2); },
      key: st => st.v.length < a ? 'v' + range(0, b - 1).find(i => !st.v.includes(i)) : 'h' + range(0, d - 1).find(j => !st.h.includes(j)), solve(st) { st.v = range(0, a - 1); st.h = range(0, c - 1); st.ready = true; },
      steps: [k5O(`${P}/${Q}`, [`${P}/${b + d}`, `${a + c}/${Q}`, `${a * d}/${b * c}`, `${P + 1}/${Q}`]), ...(ans !== `${P}/${Q}` ? [k5O(ans, [`${P}/${Q + 1}`, k5S(P + 1, Q), `${a + c}/${b + d}`])] : [])],
      dots: () => [], doneMsg: () => `ถูกต้อง! เศษคูณเศษ ${a} × ${c} = ${P} ส่วนคูณส่วน ${b} × ${d} = ${Q} → ${ans}` }; },

  /* 515 จำนวนคละ × จำนวนนับ */
  c5fMxN: (_i, _b, _m, r) => { const lv = r.lv || 0, k = rnd(1, lv === 2 ? 3 : 2), N = rnd(2, lv ? 4 : 3); let d = 3, rr = 1;
    for (let t = 0; t < 99; t++) { const dd = rnd(2, 6), r2 = rnd(1, dd - 1); if (k5G(r2, dd) === 1) { d = dd; rr = r2; break; } }
    const m = k5M(k, rr, d), I = k * d + rr, T = I * N, imp = `${T}/${d}`, ans = k5S(T, d), ix = i => 70 + i * 92;
    return { ready: false, init(st) { st.w = []; st.x = false; },
      ask: st => st.w.length < k ? `${m} × ${N}: เปลี่ยนจำนวนคละเป็นเศษเกินก่อน — แตะคริสตัลก้อนเต็ม ตัดเป็นชิ้นละ 1/${d}` : !st.ready ? `${m} = ${I}/${d} แล้ว — แตะ “ทำซ้ำ × ${N}”` : st.done ? `${m} × ${N} = ${ans}` : st.step === 0 ? `${I}/${d} × ${N} = □/${d}` : 'เขียนเป็นจำนวนคละ (หรือจำนวนนับ)',
      hint: st => st.w.length < k ? 'แตะคริสตัลก้อนใหญ่ที่ยังไม่ถูกตัด' : !st.ready ? `แตะปุ่ม ทำซ้ำ × ${N}` : st.step === 0 ? `${I} × ${N} = ${T}` : `${T} ÷ ${d} = ${Math.floor(T / d)} เศษ ${T % d}`,
      draw(st) { let s = k5Bg() + k5Card(24, 34, 372, 122, '#C9B4F2', '#FBF8FF'); const J = k5J(st);
        for (let i = 0; i < k; i++) { const cut = st.w.includes(i); s += `<g${cut || st.ready ? '' : ` data-t="w${i}" class="ad1-tap"`}><rect x="${ix(i) - 42}" y="44" width="84" height="98" fill="transparent"/>${cut ? `<g class="${J && i === st.w[st.w.length - 1] ? 'k5-pop' : ''}">${k5Pie(ix(i), 94, 38, d, d, K5C[0])}</g>` : k5Gem(ix(i), 138, 84, K5C[0])}</g>`; }
        s += `<g${st.ready ? '' : ' data-t="pp" class="ad1-tap"'}>${k5Pie(ix(k), 94, 38, d, rr, K5C[0])}</g>`;
        s += st.w.length >= k ? qzTag(210, 172, `${m} = ${I}/${d}`, { s: 17, ...QZ_GRN, w: 190 }) : ad1T(210, 178, m, { s: 18, c: '#5B3FB8' });
        s += st.x ? '' : bvlBtn('x', 414, 54, 166, 82, `ทำซ้ำ × ${N}`, st.w.length >= k ? '#7B5CD6' : '#B5A8D8', 21);
        s += k5Card(24, 192, 552, 132, '#C9B4F2', '#FBF8FF');
        if (st.x) { for (let q = 0; q < N; q++) s += `<g class="${J ? 'k5-in' : ''}">${range(0, k).map(i => k5Pie(52 + i * 34, 214 + q * 29, 12, d, i < k ? d : rr, K5C[q % 5])).join('')}${ad1T(52 + (k + 1) * 34, 220 + q * 29, `${I} ชิ้น`, { s: 14, c: '#6A55D6', th: 1, a: 'start' })}</g>`;
          s += k5Expr(440, 258, [`${I}/${d}`, '×', String(N), '=', st.step > 0 ? imp : '?'], 21); }
        else s += ad1T(300, 264, 'ตัดก้อนเต็มก่อน แล้วทำซ้ำ', { s: 17, c: '#B5A8D8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'pp') return { bad: `พายนี้เป็นชิ้น ${rr}/${d} อยู่แล้ว — ตัดคริสตัลก้อนเต็ม` }; if (id === 'x') { if (st.w.length < k) return { bad: 'ตัดคริสตัลก้อนเต็มให้เป็นชิ้นก่อน' }; st.x = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); return; }
        const i = +id.slice(1); if (st.w.includes(i)) return; st.w.push(i); k5Mk(st); sfx.pop && sfx.pop(st.w.length + 2); },
      key: st => st.w.length < k ? 'w' + range(0, k - 1).find(i => !st.w.includes(i)) : 'x', solve(st) { st.w = range(0, k - 1); st.x = true; st.ready = true; },
      steps: [k5O(imp, [`${(k + rr) * N}/${d}`, `${rr * N}/${d}`, `${I}/${d * N}`, `${T + N}/${d}`]), ...(ans !== imp ? [k5O(ans, [k5M(k * N, rr, d), k5S(T + d, d), k5S(T - 1, d), k5M(k + N, rr, d)])] : [])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${m} × ${N} = ${I}/${d} × ${N} = ${imp}${ans !== imp ? ` = ${ans}` : ''}` }; },

  /* 516 สี่เหลี่ยมแบ่งส่วน: (k + r/d) × c/e */
  c5fMxF: (_i, _b, _m, r) => { const lv = r.lv || 0, k = rnd(1, lv === 2 ? 3 : 2); let rr = 1, d = 2, c = 2, e = 3;
    for (let t = 0; t < 99; t++) { const dd = rnd(2, 5), r2 = rnd(1, dd - 1), ee = rnd(2, 6), cc = rnd(1, ee - 1); if (k5G(r2, dd) === 1 && k5G(cc, ee) === 1 && (lv || k5G(k * cc, ee) === 1 || true)) { rr = r2; d = dd; c = cc; e = ee; break; } }
    const m = k5M(k, rr, d), pA = k5S(k * c, e), pB = k5S(rr * c, d * e), [Tn, Td] = k5Op([k * d + rr, d], '×', [c, e]), ans = k5S(Tn, Td), U = Math.min(150, 330 / (k + rr / d)), X0 = 60, Y0 = 62, H = 200, W = (k + rr / d) * U, h = H * c / e, yB = Y0 + H - h;
    return { ready: false, init(st) { st.a = false; st.b = false; },
      ask: st => !st.ready ? `${m} × ${c}/${e}: รูปกว้าง ${m} สูง ${c}/${e} — แตะส่วน ${!st.a ? 'ก' : 'ข'} ดูผลคูณทีละส่วน` : st.done ? `${m} × ${c}/${e} = ${ans}` : `${pA} + ${pB} = ?`,
      hint: st => !st.ready ? `ส่วน ก กว้าง ${k} · ส่วน ข กว้าง ${rr}/${d} · สูง ${c}/${e} เท่ากัน` : `ทำตัวส่วนให้เท่ากันแล้วบวก หรือคิด ${k * d + rr}/${d} × ${c}/${e}`,
      draw(st) { let s = k5Bg(); const J = k5J(st);
        s += `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="#FBF8FF" stroke="#B59CF5" stroke-width="2.5" stroke-dasharray="7 5"/>`;
        s += `<g${st.ready ? '' : ' data-t="z" class="ad1-tap"'}><rect x="${X0}" y="${Y0}" width="${W}" height="${(H - h).toFixed(1)}" fill="transparent"/></g>`;
        s += `<g${st.a || st.ready ? '' : ' data-t="A" class="ad1-tap"'}><rect class="${J && st.a && st.last === 'A' ? 'k5-pop' : ''}" x="${X0}" y="${yB.toFixed(1)}" width="${k * U}" height="${h.toFixed(1)}" fill="${st.a ? K5C[0] : '#E6DDF8'}" stroke="#6A55D6" stroke-width="3"/></g>`;
        s += `<g${st.b || st.ready ? '' : ' data-t="B" class="ad1-tap"'}><rect class="${J && st.b && st.last === 'B' ? 'k5-pop' : ''}" x="${X0 + k * U}" y="${yB.toFixed(1)}" width="${(W - k * U).toFixed(1)}" height="${h.toFixed(1)}" fill="${st.b ? K5C[1] : '#DDF2F6'}" stroke="#1F7C94" stroke-width="3"/></g>`;
        s += '<g pointer-events="none">'; /* v434: เส้นแบ่ง/ป้าย ก ข ไม่บังการแตะส่วน */
        for (let i = 1; i <= k; i++) s += `<path d="M${X0 + i * U} ${Y0} v${H}" stroke="#6A55D6" stroke-width="2.5"/>`;
        for (let j = 1; j < rr; j++) s += `<path d="M${(X0 + k * U + j * U / d).toFixed(1)} ${Y0} v${H}" stroke="#B59CF5" stroke-width="1.5"/>`;
        for (let j = 1; j < e; j++) s += `<path d="M${X0} ${(Y0 + H - j * H / e).toFixed(1)} h${W.toFixed(1)}" stroke="#B59CF5" stroke-width="1.5" stroke-dasharray="4 4"/>`;
        for (let i = 0; i < k; i++) s += ad1T(X0 + i * U + U / 2, Y0 + H + 24, '1', { s: 18, c: '#6A55D6' });
        s += k5Fr(X0 + k * U + (W - k * U) / 2, Y0 + H + 22, `${rr}/${d}`, 12, '#1F7C94') + k5Fr(X0 - 24, yB + h / 2, `${c}/${e}`, 13, '#C2185B') + qzBadge(X0 + k * U / 2, yB + h / 2, 'ก', '#7B5CD6') + qzBadge(X0 + k * U + (W - k * U) / 2, yB + h / 2, 'ข', '#1F7C94') + '</g>';
        s += k5Card(410, 62, 172, 228) + qzBadge(428, 104, 'ก', '#7B5CD6') + k5Expr(510, 104, [String(k), '×', `${c}/${e}`], 15) + ad1T(510, 146, '= ', { s: 16, c: '#C2185B', a: 'end' }) + k5Fr(536, 140, st.a ? pA : '?', 15, '#5B3FB8');
        s += qzBadge(428, 186, 'ข', '#1F7C94') + k5Expr(510, 186, [`${rr}/${d}`, '×', `${c}/${e}`], 15) + ad1T(510, 228, '= ', { s: 16, c: '#C2185B', a: 'end' }) + k5Fr(536, 222, st.b ? pB : '?', 15, '#1F7C94');
        s += ad1T(452, 274, 'รวม =', { s: 16, c: '#1E9C70', th: 1 }) + k5Fr(530, 268, st.done ? ans : '?', 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'z') return { bad: `ส่วนบนสูงเกิน ${c}/${e} — ผลคูณคือส่วนที่สูง ${c}/${e} เท่านั้น` }; if (id === 'A') st.a = true; else st.b = true; st.last = id; k5Mk(st); sfx.pop && sfx.pop(4); if (st.a && st.b) st.ready = true; },
      key: st => !st.a ? 'A' : 'B', solve(st) { st.a = st.b = true; st.ready = true; },
      steps: [k5O(ans, [pA, k5M(k, rr * c, d * e), k5S(Tn + 1, Td), k5S(k * c + rr * c, d * e), k5M(k * c, rr * c, d * e)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${m} × ${c}/${e} = ${pA} + ${pB} = ${ans}` }; },

  /* 517 จับคู่ส่วนกลับ */
  c5fRecip: (_i, _b, _m, r) => { const n = rnd(2, 9), mk = () => { for (let t = 0; t < 99; t++) { const dd = rnd(2, 6), r2 = rnd(1, dd - 1), kk = rnd(1, 3); if (k5G(r2, dd) === 1) return [kk, r2, dd]; } return [1, 1, 2]; };
    const [k, rr, d] = mk(), mx = k5M(k, rr, d), I = k * d + rr; let a = 3, b = 5; for (let t = 0; t < 99; t++) { const bb = rnd(3, 9), aa = rnd(2, 9); if (aa !== bb && k5G(aa, bb) === 1 && !(aa === d && bb === I) && !(aa === I && bb === d)) { a = aa; b = bb; break; } } /* v434: คู่ a/b ห้ามซ้ำค่ากับคู่จำนวนคละ (การ์ดซ้ำ → คีย์หาไม่เจอ) */ let X2 = mk(); for (let t = 0; t < 20 && k5M(...X2) === mx; t++) X2 = mk(); const x2 = k5M(...X2), I2 = X2[0] * X2[2] + X2[1], R2 = `${X2[2]}/${I2}`;
    const PAIRS = [[`${a}/${b}`, `${b}/${a}`], [`${n}`, `1/${n}`], [mx, `${d}/${I}`]], DEC = [`${I}/${d}`, `${d}/${rr}`, `${n}/${n + 1}`].filter((x, i, z) => !PAIRS.flat().some(p => Math.abs(k5V(p) - k5V(x)) < 1e-9) && z.indexOf(x) === i).slice(0, 2);
    const C = shuffle([...PAIRS.flat(), ...DEC]), inP = x => PAIRS.findIndex(p => p.includes(x)), mate = i => { const p = PAIRS[inP(C[i])]; return p ? C.indexOf(p[0] === C[i] ? p[1] : p[0]) : -1; };
    return { ready: false, init(st) { st.sel = -1; st.m = []; },
      ask: st => !st.ready ? `จับคู่ส่วนกลับ (คูณกันได้ 1) — แตะการ์ดสองใบที่เป็นคู่กัน (${st.m.length / 2}/3 คู่)` : st.done ? `ส่วนกลับของ ${x2} คือ ${R2}` : `ส่วนกลับของ ${x2} คือข้อใด`,
      hint: st => !st.ready ? (st.sel >= 0 && mate(st.sel) < 0 ? `${C[st.sel]} ไม่มีคู่ในกองนี้ ลองใบอื่น` : 'จำนวนคละ เปลี่ยนเป็นเศษเกินก่อนแล้วกลับเศษเป็นส่วน · จำนวนนับ n มีส่วนกลับเป็น 1/n') : `${x2} = ${I2}/${X2[2]} → กลับเศษเป็นส่วน`,
      draw(st) { let s = k5Bg();
        C.forEach((t, i) => { const x = 22 + (i % 4) * 142, y = 42 + Math.floor(i / 4) * 120, mt = st.m.includes(i), on = st.sel === i;
          s += `<g${mt || st.ready ? '' : ` data-t="c${i}" class="ad1-tap"`}><g class="${k5J(st) && mt && st.lastM && st.lastM.includes(i) ? 'k5-flip' : ''}">${k5Card(x, y, 130, 106, mt ? '#1E9C70' : on ? '#E5A92E' : '#B59CF5', mt ? '#E3F6EE' : on ? '#FFF1C9' : '#fff')}${k5Fr(x + 65, y + 53, t, 24, mt ? '#1E9C70' : '#5B3FB8')}${mt ? qzBadge(x + 114, y + 16, inP(t) + 1, '#1E9C70') : ''}</g></g>`; });
        s += st.ready ? k5Line(300, 302, `ส่วนกลับของ ${x2} คือ ${st.done ? R2 : '?'}`, 19, '#6A55D6') : ad1T(300, 302, 'คู่ส่วนกลับ คูณกันได้ 1', { s: 18, c: '#8E86B5', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.m.includes(i)) return; if (st.sel < 0) { st.sel = i; return; } if (st.sel === i) { st.sel = -1; return; }
        const x = C[st.sel], y = C[i]; st.sel = -1; if (Math.abs(k5V(x) * k5V(y) - 1) > 1e-9) return { bad: `${x} × ${y} ไม่เท่ากับ 1 จึงไม่ใช่ส่วนกลับกัน` };
        st.m.push(C.indexOf(x), i); st.lastM = [C.indexOf(x), i]; k5Mk(st); sfx.pop && sfx.pop(st.m.length + 2); if (st.m.length === 6) st.ready = true; },
      key: st => st.sel >= 0 ? 'c' + (mate(st.sel) >= 0 ? mate(st.sel) : st.sel) : 'c' + C.findIndex((t, q) => inP(t) >= 0 && !st.m.includes(q)), solve(st) { st.m = PAIRS.flat().map(t => C.indexOf(t)); st.sel = -1; st.ready = true; },
      steps: [k5O(R2, [`${X2[2]}/${X2[1]}`, `${I2}/${X2[2]}`, `1/${I2}`, k5M(X2[0], X2[2], X2[1] + X2[2])])], dots: () => [], doneMsg: () => `ถูกต้อง! ${x2} = ${I2}/${X2[2]} ส่วนกลับคือ ${R2} (${I2}/${X2[2]} × ${R2} = 1)` }; },

  /* 518 จำนวนนับ ÷ เศษส่วน: ตัดแท่ง แล้วจับกลุ่ม */
  c5fNdivF: (_i, _b, _m, r) => { const lv = r.lv || 0, N = rnd(2, lv === 2 ? 4 : 3); let d = 4, n = 1;
    for (let t = 0; t < 199; t++) { const dd = rnd(2, 6), nn = lv === 0 ? 1 : rnd(2, dd - 1); if (k5G(nn, dd) === 1 && (N * dd) % nn === 0) { d = dd; n = nn; break; } }
    const P = N * d, G = P / n, f = `${n}/${d}`, BW = 380, X0 = 40, by = i => 64 + i * 56, px = q => X0 + (q % d) * BW / d, rec = n === 1 ? `${d}` : `${d}/${n}`, GC = ['#E5487A', '#2F7BD0', '#1E9C70', '#E5A92E'];
    return { ready: false, init(st) { st.c = []; st.g = 0; },
      ask: st => st.c.length < N ? `${N} ÷ ${f}: คริสตัล ${N} แท่งมี ${f} อยู่กี่ส่วน — แตะแท่งทีละแท่ง ตัดเป็นชิ้นละ 1/${d}` : !st.ready ? `จับกลุ่มละ ${n} ชิ้น (= ${f}) แตะปุ่มทีละกลุ่ม (${st.g}/${G})` : st.done ? `${N} ÷ ${f} = ${G}` : st.step === 0 ? `${N} ÷ ${f} = ?` : `${N} ÷ ${f} เขียนเป็นการคูณได้อย่างไร`,
      hint: st => st.c.length < N ? 'แตะแท่งที่ยังไม่ถูกตัด' : !st.ready ? 'แตะปุ่ม จับกลุ่ม' : st.step === 0 ? (n > 1 ? `มี ${P} ชิ้น จับกลุ่มละ ${n} ได้ ${G} กลุ่ม` : `แท่งละ ${d} ชิ้น ${N} แท่ง = ${P} ชิ้น`) : `หารด้วย ${f} = คูณด้วยส่วนกลับ ${rec}`,
      draw(st) { let s = k5Bg(); const J = k5J(st);
        for (let i = 0; i < N; i++) { const cut = st.c.includes(i); s += `<g${cut || st.ready ? '' : ` data-t="b${i}" class="ad1-tap"`}><g class="${J && cut && i === st.c[st.c.length - 1] && !st.g ? 'k5-pop' : ''}">${cut ? j3fBar(X0, by(i), BW, 40, d, k5Set(d, K5C[i % 5])) : `<rect x="${X0}" y="${by(i)}" width="${BW}" height="40" rx="8" fill="${K5C[i % 5]}" stroke="#6A55D6" stroke-width="2.5"/>` + ad1T(X0 + BW / 2, by(i) + 28, '1 แท่ง', { s: 18, c: '#fff', th: 1 })}</g></g>`; }
        for (let g = 0; g < st.g; g++) { const segs = []; for (let q = g * n; q < g * n + n; q++) { const row = Math.floor(q / d); if (!segs.length || segs[segs.length - 1].row !== row) segs.push({ row, a: q, b: q }); else segs[segs.length - 1].b = q; }
          segs.forEach(sg => { s += `<rect class="${J && g === st.g - 1 ? 'k5-pop' : ''}" x="${(px(sg.a) + 3).toFixed(1)}" y="${by(sg.row) - 4}" width="${((sg.b - sg.a + 1) * BW / d - 6).toFixed(1)}" height="48" rx="10" fill="none" stroke="${GC[g % 4]}" stroke-width="3.5"/>`; });
          s += qzBadge((px(g * n) + 14).toFixed(1), by(Math.floor(g * n / d)) + 20, g + 1, GC[g % 4]); }
        if (n > 1 && !st.ready) s += bvlBtn('g', 436, 104, 150, 76, `จับกลุ่มละ ${n} ชิ้น`, '#7B5CD6', 16);
        if (st.ready) s += k5Card(436, 96, 150, 124) + ad1T(511, 134, n > 1 ? 'ได้กี่กลุ่ม' : 'ได้กี่ชิ้น', { s: 16, c: '#6A55D6', th: 1 }) + ad1T(511, 190, st.step > 0 || st.done ? G : '?', { s: 36, c: '#1E9C70' });
        s += k5Fr(511, 268, f, 16, '#C2185B') + ad1T(511, 314, `= ${n} ชิ้น`, { s: 15, c: '#C2185B', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'g') { if (st.c.length < N) return { bad: 'ตัดให้ครบทุกแท่งก่อน' }; st.g++; k5Mk(st); sfx.pop && sfx.pop(st.g % 8 + 2); if (st.g === G) st.ready = true; return; }
        const i = +id.slice(1); if (st.c.includes(i)) return; st.c.push(i); k5Mk(st); sfx.pop && sfx.pop(st.c.length + 2); if (st.c.length === N && n === 1) st.ready = true; },
      key: st => st.c.length < N ? 'b' + range(0, N - 1).find(i => !st.c.includes(i)) : 'g', solve(st) { st.c = range(0, N - 1); st.g = n > 1 ? G : 0; st.ready = true; },
      steps: [k5O(String(G), [String(P === G ? P + d : P), String(N * n), String(G + d), String(Math.max(1, G - n))]), k5O(`${N} × ${rec}`, [`${N} × ${n}/${d}`, `${d} × ${n}/${N}`, `${N} ÷ ${rec}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${N} ÷ ${f} = ${N} × ${rec} = ${G}` }; },

  /* 519 เศษส่วน ÷ จำนวนนับ: แบ่งให้ N คน */
  c5fFdivN: (_i, _b, _m, r) => { const lv = r.lv || 0, N = rnd(2, lv === 2 ? 4 : 3); let d = 4, n = 3;
    for (let t = 0; t < 99; t++) { const dd = rnd(2, 6), nn = rnd(1, dd - 1); if (k5G(nn, dd) === 1 && (lv || nn > 1)) { d = dd; n = nn; break; } }
    const f = `${n}/${d}`, ans = k5S(n, d * N), X0 = 50, W = 380, Y0 = 52, H = 160, KC = ['#F7A8C8', '#6FD0E0', '#F6C85F', '#8FD19E'], kx = j => 300 + (j - (N - 1) / 2) * 128;
    return { ready: false, init(st) { st.cut = false; st.kid = -1; },
      ask: st => !st.cut ? `${f} ÷ ${N}: แบ่งคริสตัล ${f} แท่ง ให้ ${N} คนเท่า ๆ กัน — แตะมีด แบ่งทุกช่องเป็น ${N} ส่วน` : !st.ready ? 'แตะเด็กคนหนึ่ง ดูว่าได้ส่วนไหน' : st.done ? `${f} ÷ ${N} = ${ans}` : st.step === 0 ? 'แต่ละคนได้กี่ส่วนของแท่ง' : `${f} ÷ ${N} เขียนเป็นการคูณได้อย่างไร`,
      hint: st => !st.cut ? 'แตะปุ่มมีด' : !st.ready ? 'แตะเด็กคนใดก็ได้' : st.step === 0 ? `ทั้งแท่งถูกแบ่งเป็น ${d} × ${N} = ${d * N} ช่อง แต่ละคนได้ ${n} ช่อง` : `หารด้วย ${N} = คูณด้วย 1/${N}`,
      draw(st) { let s = k5Bg(); const J = k5J(st), cw = W / d, R = st.cut ? N : 1, rh = H / R;
        for (let i = 0; i < d; i++) for (let j = 0; j < R; j++) { const sh = i < n, col = !sh ? '#FFFBEA' : st.cut ? KC[j % 4] : K5C[0], dim = st.kid >= 0 && sh && j !== st.kid; s += `<rect class="${J && st.cut && !st.ready && sh ? 'k5-pop' : ''}" x="${(X0 + i * cw).toFixed(1)}" y="${(Y0 + j * rh).toFixed(1)}" width="${cw.toFixed(1)}" height="${rh.toFixed(1)}" fill="${col}" stroke="#8A6D1E" stroke-width="1.5"${dim ? ' opacity=".25"' : ''}/>`; }
        s += `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="none" stroke="#6A55D6" stroke-width="3"/>`; for (let i = 1; i < d; i++) s += `<path d="M${(X0 + i * cw).toFixed(1)} ${Y0} v${H}" stroke="#6A55D6" stroke-width="3"/>`;
        s += ad1T(518, 84, 'คริสตัล', { s: 15, c: '#6A55D6', th: 1 }) + k5Fr(518, 122, f, 22, '#5B3FB8') + (st.cut ? qzTag(518, 186, `${d * N} ช่อง`, { s: 16, ...QZ_BLU, w: 110, th: 1 }) : bvlBtn('k', 450, 158, 136, 58, `แบ่ง ${N} ส่วน`, '#7B5CD6', 18));
        for (let j = 0; j < N; j++) { const x = kx(j); s += `<g${st.kid >= 0 || st.ready ? '' : ` data-t="kid${j}" class="ad1-tap"`}><rect x="${x - 44}" y="226" width="88" height="104" fill="transparent"/><ellipse cx="${x}" cy="318" rx="40" ry="9" fill="${KC[j % 4]}"/>${p1Art('kid' + [2, 5, 7, 9][j], x, 316, 70)}${st.kid === j ? qzBadge(x + 34, 244, '✓', '#1E9C70') : ''}</g>`; }
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'k') { st.cut = true; k5Mk(st); sfx.pop && sfx.pop(5); return; } if (!st.cut) return { bad: 'ยังไม่ได้แบ่ง — แตะมีดก่อน' }; st.kid = +id.slice(3); st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: st => !st.cut ? 'k' : 'kid0', solve(st) { st.cut = true; st.kid = 0; st.ready = true; },
      steps: [k5O(ans, [`${n}/${d + N}`, `${n * N}/${d}`, `${N}/${d * n}`, f]), k5O(`${f} × 1/${N}`, [`${f} × ${N}`, `${d}/${n} × ${N}`, `${d}/${n} × 1/${N}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${f} ÷ ${N} = ${f} × 1/${N} = ${ans}` }; },

  /* 520 ตักน้ำด้วยถ้วยตวง: เศษส่วน ÷ เศษส่วน */
  c5fFdivF: (_i, _b, _m, r) => { const lv = r.lv || 0; let P = null;
    for (let t = 0; t < 900 && !P; t++) { const d = pick([2, 3, 4, 5, 6, 8]), c = lv === 0 ? 1 : rnd(2, d - 1); if (k5G(c, d) > 1) continue; const q0 = lv === 2 ? rnd(1, 3) : rnd(2, 5), qn = lv === 2 ? 2 * q0 + 1 : q0, qd = lv === 2 ? 2 : 1, [Jn, Jd] = k5Lo(qn * c, qd * d); if (Jn / Jd > 3 || Jn / Jd < .5) continue; P = { d, c, qn, qd, Jn, Jd }; }
    P = P || { d: 4, c: 1, qn: 3, qd: 1, Jn: 3, Jd: 4 }; const { d, c, qn, qd, Jn, Jd } = P, J = Jn / Jd, cup = c / d, Js = k5S(Jn, Jd), cs = `${c}/${d}`, qs = k5S(qn, qd), CJ = Math.ceil(J - 1e-9), U = Math.min(110, 224 / CJ), bot = 300;
    let dec = `${c}/${d + 1}`; for (const w of [`1/${d * 2}`, `${c + 1}/${d + 2}`, `1/${d + 1}`, `${c}/${d + 1}`]) if (k5G(...k5P(w)) === 1 && Math.abs(k5V(w) - cup) > 1e-9) { dec = w; break; }
    const sw = rnd(0, 1), rem = st => Math.max(0, J - (st.s + st.f) * cup), full = Math.floor(qn / qd + 1e-9), part = qn / qd - full;
    return { ready: false, init(st) { st.s = 0; st.f = 0; },
      ask: st => !st.ready ? `มีน้ำ ${Js} ลิตร ตักด้วยถ้วยขนาด ${cs} ลิตร ได้กี่ถ้วย (${Js} ÷ ${cs}) — แตะถ้วยที่ถูกขนาด ตักทีละครั้ง` : st.done ? `${Js} ÷ ${cs} = ${qs}` : st.step === 0 ? `${Js} ÷ ${cs} = ?` : `${Js} ÷ ${cs} เท่ากับข้อใด`,
      hint: st => !st.ready ? `ใช้ถ้วยขนาด ${cs} ลิตร` : st.step === 0 ? `นับถ้วยที่ตักได้ ${part ? '(ถ้วยสุดท้ายได้ครึ่งถ้วย)' : ''}` : `หารด้วย ${cs} = คูณด้วยส่วนกลับ ${d}/${c}`,
      draw(st) { let s = k5Bg(); const J2 = k5J(st), Hj = CJ * U, wl = rem(st) * U;
        s += `<rect x="70" y="${bot - Hj}" width="120" height="${Hj}" rx="10" fill="#FBFDFF" stroke="#2F7BC0" stroke-width="3"/>` + (wl > 4 ? `<rect class="${J2 ? 'k5-pop' : ''}" x="73" y="${(bot - wl).toFixed(1)}" width="114" height="${(wl - 3).toFixed(1)}" rx="7" fill="#7FC8F0" opacity=".85"/>` : '');
        for (let m = 1; m * cup < CJ - 1e-9; m++) s += `<path d="M70 ${(bot - m * cup * U).toFixed(1)} h18" stroke="#2F7BC0" stroke-width="2"/>`;
        for (let l = 1; l <= CJ; l++) s += `<path d="M70 ${bot - l * U} h120" stroke="#2F7BC0" stroke-width="2" stroke-dasharray="6 4"/>` + ad1T(200, bot - l * U + 5, `${l} ลิตร`, { s: 13, c: '#2F7BC0', th: 1, a: 'start' });
        s += k5Fr(112, 318, Js, 13, '#1F5F94') + ad1T(146, 324, 'ลิตร', { s: 13, c: '#1F5F94', th: 1, a: 'start' });
        const B = [['c', cs], ['x', dec]]; if (sw) B.reverse(); if (!st.ready) B.forEach(([id, t], q) => { const x = 270 + q * 164; s += `<g data-t="${id}" class="ad1-tap">${k5Card(x, 40, 150, 108, '#2F7BC0', '#EEF6FF')}${k5Cup(x + 22, 62, 50, 64, 1)}${k5Fr(x + 112, 82, t, 17, '#1F5F94')}${ad1T(x + 112, 132, 'ลิตร', { s: 14, c: '#1F5F94', th: 1 })}</g>`; });
        else s += k5Card(270, 40, 314, 108) + k5Expr(427, 94, [Js, '÷', cs, '=', st.done || st.step > 0 ? qs : '?'], 22);
        const nC = st.s + (st.f ? 1 : 0); for (let i = 0; i < nC; i++) { const fr = i < st.s ? 1 : part; s += `<g class="${J2 && i === nC - 1 ? 'k5-in' : ''}">${k5Cup(262 + (i % 6) * 54, 200 + Math.floor(i / 6) * 60, 40, 52, fr)}</g>` + ad1T(282 + (i % 6) * 54, 270 + Math.floor(i / 6) * 60, fr < 1 ? 'ครึ่ง' : i + 1, { s: 13, c: '#1F5F94', th: fr < 1 }); }
        if (!nC) s += ad1T(420, 240, 'ถ้วยที่ตักได้จะมาเรียงตรงนี้', { s: 16, c: '#B5A8D8', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'x') return { bad: `ถ้วยนี้ขนาด ${dec} ลิตร — ต้องใช้ถ้วยขนาด ${cs} ลิตร` }; const R = rem(st); if (R >= cup - 1e-9) st.s++; else st.f = R / cup; k5Mk(st); sfx.pop && sfx.pop(st.s + 2); if (rem(st) < 1e-9) st.ready = true; },
      key: () => 'c', solve(st) { st.s = full; st.f = part; st.ready = true; },
      steps: [k5O(qs, [k5S(Jn * c, Jd * d), k5S(Jd * c, Jn * d), k5S(qn + qd, qd), k5S(qn * 2, qd)]), k5O(`${Js} × ${d}/${c}`, [`${Js} × ${cs}`, `${Jd}/${Jn} × ${cs}`, `${Jd}/${Jn} × ${d}/${c}`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${Js} ÷ ${cs} = ${Js} × ${d}/${c} = ${qs} ถ้วย` }; },

  /* 521 การหารจำนวนคละ: แปลงร่างก่อนหาร */
  c5fMixDiv: (_i, _b, _m, r) => { const lv = r.lv || 0; let P = null;
    for (let t = 0; t < 2000 && !P; t++) { const k1 = rnd(1, 3), d1 = rnd(2, 6), r1 = rnd(1, d1 - 1); if (k5G(r1, d1) > 1) continue; let B;
      if (lv === 0) { const e = rnd(2, 8), c = rnd(1, e - 1); if (k5G(c, e) > 1) continue; B = [0, c, e]; } else if (lv === 1) B = [rnd(2, 5), 0, 1]; else { const e = rnd(2, 5), c = rnd(1, e - 1), k2 = rnd(1, 2); if (k5G(c, e) > 1) continue; B = [k2, c, e]; }
      const An = [k1 * d1 + r1, d1], Bn = [B[0] * B[2] + B[1], B[2]], R = k5Op(An, '÷', Bn); if (R[1] > 40 || R[0] > 150 || (R[1] === 1 && lv < 2 && rnd(0, 1))) continue; P = { A: k5M(k1, r1, d1), An, Bs: B[2] === 1 ? `${B[0]}` : k5M(...B), Bn, R, mixB: B[0] > 0 && B[2] > 1 }; }
    P = P || { A: '1 1/2', An: [3, 2], Bs: '3/4', Bn: [3, 4], R: [2, 1], mixB: false }; const { A, An, Bs, Bn, R, mixB } = P, ans = k5S(...R), Ai = `${An[0]}/${An[1]}`, Bi = Bn[1] === 1 ? `${Bn[0]}` : `${Bn[0]}/${Bn[1]}`, Br = Bn[1] === 1 ? `1/${Bn[0]}` : `${Bn[1]}/${Bn[0]}`;
    const STEP = ['① จำนวนคละ → เศษเกิน', '② ÷ กลายเป็น × ส่วนกลับ', '③ เศษคูณเศษ ส่วนคูณส่วน'];
    return { ready: false, init(st) { st.a = false; st.b = !mixB; st.f = false; },
      ask: st => !st.ready ? (!st.a || !st.b ? `${A} ÷ ${Bs}: แตะจำนวนคละ เปลี่ยนเป็นเศษเกินก่อน` : 'แตะเครื่องหมาย ÷ เปลี่ยนเป็นคูณด้วยส่วนกลับ') : st.done ? `${A} ÷ ${Bs} = ${ans}` : `${Ai} × ${Br} = ?`,
      hint: st => !st.ready ? (!st.a || !st.b ? 'จำนวนคละ k r/d = (k × d + r)/d' : 'ตัวหารกลับเศษเป็นส่วน') : `${An[0]} × ${Bn[1]} ส่วน ${An[1]} × ${Bn[0]} แล้วทำเป็นอย่างต่ำ`,
      draw(st) { let s = k5Bg() + k5Card(60, 40, 480, 130); const J = k5J(st), T = [st.a ? Ai : A, st.f ? '×' : '÷', st.f ? Br : st.b && mixB ? Bi : Bs];
        s += k5Expr(300, 104, T, 34, '#2B2550', { tap: st.ready ? {} : { 0: st.a ? '' : 'tA', 1: 'op', 2: mixB && !st.b ? 'tB' : '' }, col: { 0: '#5B3FB8', 2: '#1F7C94' }, cls: J ? { 0: st.last === 'tA' ? 'k5-flip' : '', 2: st.last === 'tB' || st.last === 'op' ? 'k5-flip' : '', 1: st.last === 'op' ? 'k5-pop' : '' } : {} });
        STEP.forEach((t, i) => { const ok = i === 0 ? st.a && st.b : i === 1 ? st.f : st.done; s += k5Card(60, 186 + i * 44, 300, 38, ok ? '#1E9C70' : '#C9B4F2', ok ? '#E3F6EE' : '#fff') + ad1T(76, 211 + i * 44, t + (ok ? '  ✓' : ''), { s: 16, c: ok ? '#1E6B50' : '#8E86B5', th: 1, a: 'start' }); });
        if (st.ready) s += k5Card(380, 186, 160, 126, '#1E9C70') + ad1T(460, 218, 'ผลลัพธ์', { s: 15, c: '#1E9C70', th: 1 }) + k5Fr(460, 264, st.done ? ans : '?', 24, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'op') { if (!st.a || !st.b) return { bad: 'เปลี่ยนจำนวนคละเป็นเศษเกินก่อน แล้วค่อยเปลี่ยน ÷ เป็น ×' }; st.f = true; st.ready = true; } else if (id === 'tA') st.a = true; else st.b = true; st.last = id; k5Mk(st); sfx.pop && sfx.pop(4); },
      key: st => !st.a ? 'tA' : !st.b ? 'tB' : 'op', solve(st) { st.a = st.b = st.f = true; st.ready = true; },
      steps: [k5O(ans, [k5S(...k5Op(An, '×', Bn)), k5S(...k5Op(Bn, '÷', An)), k5S(R[0] + 1, R[1]), k5S(R[0], R[1] + 1)])], dots: () => [], doneMsg: () => `ถูกต้อง! ${A} ÷ ${Bs} = ${Ai} × ${Br} = ${ans}` }; }
});

/* =========================================================
   522 c5fWordAS / 523 c5fWordMD  นักสืบโจทย์: แตะข้อมูลที่ต้องใช้ (มีข้อมูลเกิน 1 ใบ) → แบบจำลองแถบ → ประโยคสัญลักษณ์ → คำตอบ
   524 c5fShowAS / 525 c5fShowMD / 530 c5fShowMix  เรียงการ์ดแสดงวิธีทำ → ค่าของการ์ด “?”
   526 c5fBrkt / 527 c5fNoBrkt  แตะเครื่องหมายที่ต้องทำก่อน (วงเล็บ / × ÷ ก่อน + −) ค่ายุบเป็นกล่อง → ค่าแต่ละขั้น
   528 c5fWordMix1  แตะกลุ่มของที่ใช้ไป a/b แล้วแบ่งที่เหลือใหม่ ใช้ไป c/d ของที่เหลือ → คงเหลือ
   529 c5fWordMix2  วางตุ้มน้ำหนัก 1, 1/2, 1/4 กก. ให้ตาชั่งเท่ากับผลไม้ → ราคา → เงินทอน
   ========================================================= */
const k5Pair = (o = {}) => { for (let t = 0; t < 900; t++) { const b = rnd(2, o.maxD || 9), d = rnd(2, o.maxD || 10); if (b === d) continue; const L = k5L(b, d); if (L > (o.maxL || 24)) continue; const a = rnd(1, b - 1), c = rnd(1, d - 1); if (k5G(a, b) > 1 || k5G(c, d) > 1) continue; if (o.big && a * d <= c * b) continue; return [a, b, c, d, L]; } return [3, 4, 1, 3, 12]; };
const k5Mix = (lo = 1, hi = 3, md = 6) => { for (let t = 0; t < 99; t++) { const d = rnd(2, md), r = rnd(1, d - 1); if (k5G(r, d) === 1) return [rnd(lo, hi), r, d]; } return [1, 1, 2]; };
/* แถบจำลองโจทย์ */
function k5Model(kind, m) { const X = 96, W = 408; let s = k5Card(30, 194, 540, 130, '#C9B4F2', '#FBF8FF');
  const bar = (x, w, y, c, o = '') => `<rect x="${x.toFixed(1)}" y="${y}" width="${Math.max(4, w).toFixed(1)}" height="32" rx="6" fill="${c}" stroke="#6A55D6" stroke-width="2.5"${o}/>`, q = (x, y, t = '?') => qzTag(x, y, t, { s: 17, ...QZ_RED, w: Math.max(46, t.length * 12 + 26), th: 1 }), brace = (x1, x2, y) => `<path d="M${x1} ${y} q0 -8 8 -8 H${(x1 + x2) / 2 - 6} l6 -7 l6 7 H${x2 - 8} q8 0 8 8" fill="none" stroke="#E5487A" stroke-width="2.5"/>`;
  if (kind === 'sum') { const wa = W * m.va / (m.va + m.vb); s += bar(X, wa, 248, K5C[0]) + bar(X + wa, W - wa, 248, K5C[1]) + brace(X, X + W, 240) + q(X + W / 2, 214) + k5Fr(X + wa / 2, 302, m.a, 12, '#5B3FB8') + k5Fr(X + wa + (W - wa) / 2, 302, m.b, 12, '#1F7C94'); }
  else if (kind === 'diff' || kind === 'rem') { const wb = W * m.vb / m.va; if (kind === 'diff') s += bar(X, W, 212, K5C[0]) + bar(X, wb, 258, K5C[1]) + `<rect x="${(X + wb).toFixed(1)}" y="258" width="${(W - wb).toFixed(1)}" height="32" rx="6" fill="none" stroke="#E5487A" stroke-width="2.5" stroke-dasharray="6 4"/>` + k5Fr(X - 40, 228, m.a, 12, '#5B3FB8') + k5Fr(X - 40, 274, m.b, 12, '#1F7C94') + q(X + wb + (W - wb) / 2, 306);
    else s += bar(X, W, 246, K5C[0]) + `<rect x="${X}" y="246" width="${wb.toFixed(1)}" height="32" rx="6" fill="#ECE7F5" stroke="#6A55D6" stroke-width="2.5"/><path d="M${X + 4} 250 l${(wb - 8).toFixed(1)} 24" stroke="#E04D5E" stroke-width="2.5"/>` + brace(X, X + W, 238) + k5Fr(X + W / 2, 216, m.a, 12, '#5B3FB8') + k5Line(X + wb / 2, 306, `ใช้ ${m.b}`, 13, '#C2185B') + q(X + wb + (W - wb) / 2, 306); }
  else if (kind === 'cut') { const k = m.k, W2 = W - 60; s += bar(X, W2, 246, K5C[3]); for (let i = 1; i < k; i++) s += `<path d="M${(X + i * W2 / k).toFixed(1)} 238 v48" stroke="#E04D5E" stroke-width="2.5" stroke-dasharray="4 3"/>`; s += brace(X, X + W2, 238) + k5Fr(X + W2 / 2, 216, m.a, 12, '#8A5A1E') + k5Fr(X + W2 / k / 2, 302, m.p, 11, '#8A5A1E') + q(X + W2 + 50, 262, '? เส้น'); }
  else if (kind === 'of') { const { a, b } = m; for (let i = 0; i < b; i++) s += bar(X + i * W / b, W / b, 248, i < a ? K5C[2] : '#fff'); s += brace(X, X + W, 240) + ad1T(X + W / 2, 220, m.top, { s: 15, c: '#6A55D6', th: 1 }) + `<path d="M${X} 288 q0 8 8 8 H${X + a * W / b - 8} q8 0 8 -8" fill="none" stroke="#E5487A" stroke-width="2.5"/>` + q(X + a * W / b / 2, 312); }
  else if (kind === 'rep') { const N = m.N; for (let i = 0; i < N; i++) s += bar(X + i * W / N, W / N, 248, K5C[i % 2 ? 1 : 0]); s += brace(X, X + W, 240) + q(X + W / 2, 214) + k5Fr(X + W / N / 2, 302, m.a, 11, '#5B3FB8') + ad1T(X + W - 4, 308, `${N} ${m.u || 'ขวด'}`, { s: 14, c: '#6A55D6', th: 1, a: 'end' }); }
  else if (kind === 'pct') { const wp = W * m.p / 100; s += bar(X, W, 248, '#fff') + bar(X, wp, 248, K5C[2]) + brace(X, X + W, 240) + ad1T(X + W / 2, 220, `${m.top} = 100%`, { s: 14, c: '#6A55D6', th: 1 }) + ad1T(X + wp / 2, 270, `${m.p}%`, { s: 14, c: '#2B2550' }) + ad1T(X + wp + (W - wp) / 2, 270, `${100 - m.p}%`, { s: 14, c: '#8E86B5' }) + q(m.rest ? X + wp + (W - wp) / 2 : X + wp / 2, 306); }
  else if (kind === 'split') { const N = m.N; for (let i = 0; i < N; i++) s += bar(X + i * W / N, W / N, 248, i ? '#fff' : K5C[3]); s += brace(X, X + W, 240) + k5Fr(X + W / 2, 216, m.a, 12, '#8A5A1E') + q(X + W / N / 2, 306) + ad1T(X + W - 4, 308, `${N} ${m.u || 'ส่วน'}เท่ากัน`, { s: 14, c: '#6A55D6', th: 1, a: 'end' }); }
  return s; }

/* 522 / 523 โจทย์ */
const k5fStoryAS = lv => { const nm = k5Nm();
  if (lv === 0) { const [a, b, c, d] = k5Pair(), A = `${a}/${b}`, B = `${c}/${d}`, p = rnd(3, 9) * 5; return { L: [`${nm}มีริบบิ้นสีแดงยาว ${A} เมตร สีฟ้ายาว ${B} เมตร`, `ซื้อมาราคา ${p} บาท รวมมีริบบิ้นยาวกี่เมตร`], chips: [[`${A} เมตร`, 1], [`${B} เมตร`, 1], [`${p} บาท`, 0]], e: `${A} + ${B}`, ew: [`${A} − ${B}`, `${A} + ${p}`, `${p} − ${A}`], ans: k5S(...k5Op([a, b], '+', [c, d])), unit: 'เมตร', model: 'sum', mp: { va: a / b, vb: c / d, a: A, b: B }, why: 'ถามว่า “รวม” จึงใช้การบวก' }; }
  if (lv === 1) { const [a, b, c, d] = k5Pair({ big: 1 }), A = `${a}/${b}`, B = `${c}/${d}`, t = rnd(5, 15); return { L: [`ถังใบใหญ่จุน้ำ ${A} ลิตร ใบเล็กจุน้ำ ${B} ลิตร`, `ใช้เวลาเติมน้ำ ${t} นาที ใบใหญ่จุมากกว่าใบเล็กกี่ลิตร`], chips: [[`${A} ลิตร`, 1], [`${B} ลิตร`, 1], [`${t} นาที`, 0]], e: `${A} − ${B}`, ew: [`${A} + ${B}`, `${B} − ${A}`, `${A} − ${t}`], ans: k5S(...k5Op([a, b], '−', [c, d])), unit: 'ลิตร', model: 'diff', mp: { va: a / b, vb: c / d, a: A, b: B }, why: 'ถามว่า “มากกว่ากี่ลิตร” จึงใช้การลบ ตัวมากลบตัวน้อย' }; }
  let X, Y; for (let t = 0; t < 99; t++) { X = k5Mix(2, 4); Y = k5Mix(1, 2); if (X[0] > Y[0] && X[2] !== Y[2] && k5L(X[2], Y[2]) <= 24) break; } const A = k5M(...X), B = k5M(...Y), n = rnd(8, 20), Ai = [X[0] * X[2] + X[1], X[2]], Bi = [Y[0] * Y[2] + Y[1], Y[2]];
  return { L: [`${nm}มีแป้ง ${A} กิโลกรัม ใช้ทำขนม ${B} กิโลกรัม`, `ทำขนมได้ ${n} ชิ้น เหลือแป้งกี่กิโลกรัม`], chips: [[`${A} กก.`, 1], [`${B} กก.`, 1], [`${n} ชิ้น`, 0]], e: `${A} − ${B}`, ew: [`${A} + ${B}`, `${B} − ${A}`, `${A} − ${n}`], ans: k5S(...k5Op(Ai, '−', Bi)), unit: 'กิโลกรัม', model: 'rem', mp: { va: Ai[0] / Ai[1], vb: Bi[0] / Bi[1], a: A, b: B }, why: 'ถามว่า “เหลือ” จึงใช้การลบ' }; };
const k5fStoryMD = lv => { const nm = k5Nm();
  if (lv === 0) { let c = 1, d = 2; for (let t = 0; t < 99; t++) { d = rnd(2, 5); c = rnd(1, d - 1); if (k5G(c, d) === 1) break; } const k = rnd(3, 8), A = k5S(k * c, d), p = `${c}/${d}`, q = rnd(2, 9) * 5;
    return { L: [`${nm}มีริบบิ้นยาว ${A} เมตร ตัดเป็นเส้น เส้นละ ${p} เมตร`, `ริบบิ้นราคาเมตรละ ${q} บาท ตัดได้กี่เส้น`], chips: [[`${A} เมตร`, 1], [`เส้นละ ${p} เมตร`, 1], [`${q} บาท`, 0]], e: `${A} ÷ ${p}`, ew: [`${A} × ${p}`, `${p} ÷ ${A}`, `${A} − ${p}`], ans: String(k), aw: [String(k + 1), String(k * 2), k5S(k * c * c, d * d)], unit: 'เส้น', model: 'cut', mp: { k, a: A, p }, why: 'ถามว่า “ตัดได้กี่เส้น” คือมีเส้นละ ' + p + ' อยู่กี่ส่วน จึงใช้การหาร' }; }
  if (lv === 1) { let a = 2, b = 5; for (let t = 0; t < 99; t++) { b = rnd(3, 8); a = rnd(1, b - 1); if (k5G(a, b) === 1) break; } const N = b * rnd(4, Math.floor(40 / b)), q = rnd(2, 3);
    return { L: [`ห้องเรียนมีนักเรียน ${N} คน เป็นนักเรียนหญิง ${a}/${b} ของทั้งห้อง`, `มีครูประจำชั้น ${q} คน มีนักเรียนหญิงกี่คน`], chips: [[`นักเรียน ${N} คน`, 1], [`หญิง ${a}/${b} ของห้อง`, 1], [`ครู ${q} คน`, 0]], e: `${a}/${b} × ${N}`, ew: [`${N} ÷ ${a}/${b}`, `${N} − ${a}/${b}`, `${a}/${b} × ${q}`], ans: String(N * a / b), aw: [String(N / b), String(N - N * a / b), String(N * a / b + q)], unit: 'คน', model: 'of', mp: { a, b, top: `${N} คน` }, why: `“${a}/${b} ของ ${N}” คือ ${a}/${b} × ${N}` }; }
  let a = 3, b = 4; for (let t = 0; t < 99; t++) { b = rnd(2, 5); a = rnd(1, b - 1); if (k5G(a, b) === 1) break; } const N = rnd(3, 8), p = rnd(2, 6) * 5;
  return { L: [`น้ำผลไม้ขวดละ ${a}/${b} ลิตร ${nm}ซื้อมา ${N} ขวด`, `จ่ายเงิน ${p * N} บาท ได้น้ำผลไม้รวมกี่ลิตร`], chips: [[`ขวดละ ${a}/${b} ลิตร`, 1], [`${N} ขวด`, 1], [`${p * N} บาท`, 0]], e: `${N} × ${a}/${b}`, ew: [`${N} ÷ ${a}/${b}`, `${N} + ${a}/${b}`, `${a}/${b} ÷ ${N}`], ans: k5S(N * a, b), unit: 'ลิตร', model: 'rep', mp: { N, a: `${a}/${b}` }, why: `${N} ขวด ขวดละ ${a}/${b} ลิตร คือ ${N} × ${a}/${b}` }; };
function k5fAnalyze(S) { const ch = shuffle(S.chips.map(c => [...c])), need = ch.filter(c => c[1]).length;
  return { ready: false, init(st) { st.u = []; },
    ask: st => !st.ready ? `อ่านโจทย์ แล้วแตะข้อมูลที่ต้องใช้ตอบคำถาม (${st.u.length}/${need})` : st.done ? `${S.e} = ${S.ans} ${S.unit}` : st.step === 0 ? 'เขียนประโยคสัญลักษณ์ได้อย่างไร' : `คำตอบคือกี่${S.unit}`,
    hint: st => !st.ready ? 'โจทย์ถามเรื่องอะไร ใช้ข้อมูลที่เกี่ยวกับเรื่องนั้น — มีข้อมูลเกินมา 1 อย่าง' : st.step === 0 ? S.why : `${S.e} = ${S.ans}`,
    draw(st) { let s = k5Bg() + k5Card(20, 30, 560, 88, '#B59CF5') + k5Line(300, 66, S.L[0], 18) + k5Line(300, 104, S.L[1], 18);
      ch.forEach(([t, use], j) => { const on = st.u.includes(j), x = 22 + j * 188; s += `<g${on || st.ready ? '' : ` data-t="d${j}" class="ad1-tap"`}><g class="${k5J(st) && on && st.u[st.u.length - 1] === j ? 'k5-pop' : ''}">${k5Card(x, 130, 178, 54, on ? '#1E9C70' : '#7B5CD6', on ? '#E3F6EE' : '#F4EEFF')}${k5Line(x + 89, 164, t, 17, on ? '#1E9C70' : '#5B3FB8')}${on ? qzBadge(x + 166, 134, '✓', '#1E9C70') : ''}</g></g>`; });
      s += st.ready ? k5Model(S.model, S.mp) : ad1T(300, 262, 'ข้อมูลไหนใช้ตอบคำถาม?', { s: 18, c: '#B5A8D8', th: 1 });
      return s; },
    tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.u.includes(j)) return; if (!ch[j][1]) return { bad: `“${ch[j][0]}” ไม่เกี่ยวกับสิ่งที่โจทย์ถาม` }; st.u.push(j); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 3); if (st.u.length === need) st.ready = true; },
    key: st => 'd' + ch.findIndex((c, j) => c[1] && !st.u.includes(j)), solve(st) { st.u = ch.map((c, j) => c[1] ? j : -1).filter(j => j >= 0); st.ready = true; },
    steps: [k5O(S.e, S.ew), (S.dec ? k5eO : k5O)(S.ans, S.aw || [])], dots: () => [], doneMsg: () => `ถูกต้อง! ${S.e} = ${S.ans} ${S.unit}` }; }

/* 524 / 525 / 530 เรียงการ์ดแสดงวิธีทำ */
const k5fShowAS = lv => { const nm = k5Nm();
  if (lv === 0) { const [a, b, c, d, L] = k5Pair(), A = `${a}/${b}`, B = `${c}/${d}`, R = a * L / b + c * L / d;
    return { L: [`${nm}เดินไปโรงเรียน ${A} กิโลเมตร แล้วเดินต่อไปบ้านเพื่อน`, `อีก ${B} กิโลเมตร รวมเดินกี่กิโลเมตร`], cards: [`${A} + ${B} = □`, `= ${a * L / b}/${L} + ${c * L / d}/${L}`, `= ${R}/${L}`, 'ตอบ ? กิโลเมตร'], ans: k5S(R, L), aw: [`${a + c}/${b + d}`, `${R}/${L * 2}`, k5S(R + 1, L)], why: `${R}/${L} เขียนเป็นอย่างต่ำ/จำนวนคละ` }; }
  let X, Y; for (let t = 0; t < 199; t++) { X = k5Mix(lv === 1 ? 2 : 1, 4, 6); Y = k5Mix(1, lv === 1 ? 1 : 3, 6); const L = k5L(X[2], Y[2]); if (X[2] !== Y[2] && L <= 12 && (lv === 2 || (X[0] > Y[0] && X[1] * L / X[2] < Y[1] * L / Y[2]))) break; }
  const op = lv === 1 ? '−' : '+', A = k5M(...X), B = k5M(...Y), L = k5L(X[2], Y[2]), An = X[0] * X[2] + X[1], Bn = Y[0] * Y[2] + Y[1], An2 = An * L / X[2], Bn2 = Bn * L / Y[2], R = op === '+' ? An2 + Bn2 : An2 - Bn2;
  return { L: lv === 1 ? [`ผ้าผืนหนึ่งยาว ${A} เมตร ตัดไปใช้ ${B} เมตร`, 'เหลือผ้ายาวกี่เมตร'] : [`${nm}เก็บเห็ดได้ ${A} กิโลกรัม เพื่อนเก็บได้ ${B} กิโลกรัม`, 'รวมเก็บเห็ดได้กี่กิโลกรัม'], cards: [`${A} ${op} ${B} = □`, `= ${An}/${X[2]} ${op} ${Bn}/${Y[2]}`, `= ${An2}/${L} ${op} ${Bn2}/${L}`, `= ${R}/${L}`, `ตอบ ? ${lv === 1 ? 'เมตร' : 'กิโลกรัม'}`], ans: k5S(R, L), aw: [k5M(op === '+' ? X[0] + Y[0] : X[0] - Y[0], Math.abs(X[1] - Y[1]) || 1, L), `${R}/${L}`, k5S(R + L, L), k5S(R - 1, L)], why: `${R}/${L} = ${k5S(R, L)}` }; };
const k5fShowMD = lv => { const nm = k5Nm();
  if (lv === 0) { let a = 3, b = 4; for (let t = 0; t < 99; t++) { b = rnd(2, 6); a = rnd(1, b - 1); if (k5G(a, b) === 1) break; } const N = rnd(3, 9); for (let t = 0; t < 20 && (N * a) % b === 0; t++);
    return { L: [`ขนมปังหนึ่งก้อนใช้แป้ง ${a}/${b} ถ้วย`, `${nm}ทำขนมปัง ${N} ก้อน ใช้แป้งกี่ถ้วย`], cards: [`${N} × ${a}/${b} = □`, `= ${N * a}/${b}`, 'ตอบ ? ถ้วย'], ans: k5S(N * a, b), aw: [`${a}/${N * b}`, k5S(N * a + 1, b), k5S(N + a, b)], why: `${N * a}/${b} = ${k5S(N * a, b)}` }; }
  if (lv === 1) { let X, c = 1, d = 2, q = 2; for (let t = 0; t < 299; t++) { d = rnd(2, 6); c = rnd(1, d - 1); q = rnd(3, 8); if (k5G(c, d) > 1) continue; const [n0, d0] = k5Lo(q * c, d); if (n0 > d0 && d0 > 1) { X = [Math.floor(n0 / d0), n0 % d0, d0]; break; } } X = X || [2, 1, 2]; const A = k5M(...X), An = X[0] * X[2] + X[1];
    return { L: [`มีน้ำ ${A} ลิตร แบ่งใส่ขวด ขวดละ ${c}/${d} ลิตร`, 'ได้น้ำกี่ขวด'], cards: [`${A} ÷ ${c}/${d} = □`, `= ${An}/${X[2]} ÷ ${c}/${d}`, `= ${An}/${X[2]} × ${d}/${c}`, 'ตอบ ? ขวด'], ans: String(q), aw: [String(q + 1), k5S(An * c, X[2] * d), String(q * 2)], why: `${An}/${X[2]} × ${d}/${c} = ${q}` }; }
  let f = [2, 3], X = k5Mix(1, 3, 5); for (let t = 0; t < 99; t++) { const e = rnd(2, 6), c = rnd(1, e - 1); if (k5G(c, e) === 1) { f = [c, e]; break; } } const A = k5M(...X), An = X[0] * X[2] + X[1], num = f[0] * An, den = f[1] * X[2];
  return { L: [`ที่ดินแปลงหนึ่งมีพื้นที่ ${A} ไร่ ปลูกผัก ${f[0]}/${f[1]} ของที่ดิน`, 'ปลูกผักกี่ไร่'], cards: [`${f[0]}/${f[1]} × ${A} = □`, `= ${f[0]}/${f[1]} × ${An}/${X[2]}`, `= ${num}/${den}`, 'ตอบ ? ไร่'], ans: k5S(num, den), aw: [k5M(X[0], f[0] * X[1], f[1] * X[2]), k5S(num + 1, den), k5S(An * f[1], X[2] * f[0])], why: `${num}/${den} = ${k5S(num, den)}` }; };
const k5fShowMix = lv => { const nm = k5Nm();
  if (lv === 0) { let c = 1, d = 2, k = 6, A = '3'; for (let t = 0; t < 99; t++) { d = rnd(2, 5); c = rnd(1, d - 1); k = rnd(4, 12); if (k5G(c, d) === 1) { A = k5S(k * c, d); break; } } const q = rnd(2, 9) * 5;
    return { L: [`มีน้ำผึ้ง ${A} ลิตร แบ่งใส่ขวด ขวดละ ${c}/${d} ลิตร`, `ขายขวดละ ${q} บาท จะได้เงินกี่บาท`], cards: [`จำนวนขวด ${A} ÷ ${c}/${d} = ${k}`, `เงินที่ได้ = ${k} × ${q}`, 'ตอบ ? บาท'], ans: String(k * q), aw: [String(k * q + q), String((k - 1) * q), String(k + q)], why: `${k} × ${q} = ${k * q}` }; }
  if (lv === 1) { let a = 1, b = 3, N = 12, m = 2; for (let t = 0; t < 299; t++) { b = rnd(2, 5); a = rnd(1, b - 1); N = b * rnd(2, 6); m = rnd(2, 4); if (k5G(a, b) === 1 && N - N * a / b > 0) break; } const u = N * a / b, R = N - u;
    return { L: [`ผ้ายาว ${N} เมตร ใช้ไป ${a}/${b} ของผ้าทั้งหมด`, `ที่เหลือตัดเป็น ${m} ผืนยาวเท่ากัน ผืนละกี่เมตร`], cards: [`ใช้ไป ${a}/${b} × ${N} = ${u}`, `เหลือ ${N} − ${u} = ${R}`, `ผืนละ ${R} ÷ ${m}`, 'ตอบ ? เมตร'], ans: k5S(R, m), aw: [k5S(N, m), k5S(u, m), k5S(R + m, m)], why: `${R} ÷ ${m} = ${k5S(R, m)}` }; }
  let X, Y, S; for (let t = 0; t < 299; t++) { const d = pick([2, 4]); X = k5Mix(1, 3, d); X[2] = d; Y = [rnd(1, 2), rnd(1, d - 1), d]; if (k5G(X[1], d) > 1 || k5G(Y[1], d) > 1 || (X[0] === Y[0] && X[1] === Y[1])) continue; S = k5Op([X[0] * d + X[1], d], '+', [Y[0] * d + Y[1], d]); if (S[1] <= 2) break; }
  const p = pick([20, 40, 60, 80]), A = k5M(...X), B = k5M(...Y), Ss = k5S(...S), C = S[0] * p / S[1];
  return { L: [`ซื้อส้ม ${A} กิโลกรัม และมังคุด ${B} กิโลกรัม`, `ราคากิโลกรัมละ ${p} บาทเท่ากัน ต้องจ่ายเงินกี่บาท`], cards: [`น้ำหนักรวม ${A} + ${B} = ${Ss}`, `จ่ายเงิน ${Ss} × ${p}`, 'ตอบ ? บาท'], ans: String(C), aw: [String(C + p), String(C - p / 2), String((X[0] + Y[0]) * p)], why: `${Ss} × ${p} = ${C}` }; };
function k5fShow(S) { const n = S.cards.length, pos = shuffle(range(0, n - 1)), rows = Math.ceil(n / 2), ch = rows > 2 ? 62 : 86, gap = rows > 2 ? 8 : 14;
  return { ready: false, init(st) { st.k = 0; },
    ask: st => !st.ready ? `เรียงการ์ดแสดงวิธีทำ — แตะการ์ดตามลำดับ (${st.k}/${n})` : st.done ? `ตอบ ${S.ans}` : 'การ์ด “ตอบ” ต้องเติมคำตอบเท่าใด',
    hint: st => !st.ready ? `เริ่มจากประโยคสัญลักษณ์ คิดทีละขั้น จบด้วย “ตอบ” — ขั้นต่อไปคือ “${S.cards[st.k]}”` : S.why,
    draw(st) { const fz = (t, z, w) => Math.min(z, z * w / Math.max(1, k5LW(t, z))); let s = k5Bg() + k5Card(20, 28, 560, 80, '#B59CF5') + k5Line(300, 60, S.L[0], fz(S.L[0], 17, 540)) + k5Line(300, 94, S.L[1], fz(S.L[1], 17, 540));
      S.cards.forEach((t, i) => { const p = pos.indexOf(i), x = 22 + (p % 2) * 282, y = 118 + Math.floor(p / 2) * (ch + gap), on = i < st.k, txt = st.done ? t.replace('?', S.ans) : t;
        s += `<g${on || st.ready ? '' : ` data-t="s${i}" class="ad1-tap"`}><g class="${k5J(st) && on && i === st.k - 1 ? 'k5-pop' : ''}">${k5Card(x, y, 274, ch, on ? '#1E9C70' : '#7B5CD6', on ? '#E3F6EE' : '#fff')}${k5Line(x + 146, y + ch / 2 + 7, txt, fz(txt, 16, 236), on ? '#1E6B50' : '#2B2550')}${on ? qzBadge(x + 17, y + 17, i + 1, '#1E9C70') : ''}</g></g>`; });
      return s; },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i < st.k) return; if (i !== st.k) return { bad: st.k === 0 ? 'เริ่มจากประโยคสัญลักษณ์ของโจทย์ก่อน' : 'ยังไม่ใช่ขั้นนี้ — คิดว่าต้องทำอะไรต่อจากการ์ดที่แล้ว' }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === n) st.ready = true; },
    key: st => 's' + st.k, solve(st) { st.k = n; st.ready = true; },
    steps: [(S.dec ? k5eO : k5O)(S.ans, S.aw)], dots: () => [], doneMsg: () => `ถูกต้อง! ตอบ ${S.ans}` }; }

/* 526 / 527 ลำดับการคำนวณ */
function k5fOrd(br, r) { const lv = r.lv || 0, F = () => { const d = rnd(2, 6), n = rnd(1, d - 1); return k5G(n, d) === 1 ? [n, d] : [1, d]; }, MX = () => { const [k, rr, d] = k5Mix(1, 2, 5); return [k * d + rr, d]; }, WH = () => [rnd(2, 5), 1];
  const str = x => k5S(...x), V = x => x[0] / x[1]; let P = null;
  for (let t = 0; t < 4000 && !P; t++) { const A = [F, MX, WH][rnd(0, 2)](), B = [F, MX][rnd(0, 1)](), C = [F, MX, WH][rnd(0, 2)](); let T, o1, o2, first, mk;
    if (br) { const tp = [['+', '×'], ['−', '÷'], ['×', '+']][lv]; if (lv === 2) { T = [str(A), '×', '(', str(B), '+', str(C), ')']; first = 4; mk = () => { const s1 = k5Op(B, '+', C); return [s1, k5Op(A, '×', s1), [str(A), '×', '□']]; }; }
      else { T = ['(', str(A), tp[0], str(B), ')', tp[1], str(C)]; first = 2; mk = () => { const s1 = k5Op(A, tp[0], B); return [s1, k5Op(s1, tp[1], C), ['□', tp[1], str(C)]]; }; } }
    else { const tp = [['+', '×'], ['−', '÷'], ['×', '−']][lv]; T = [str(A), tp[0], str(B), tp[1], str(C)]; if (lv === 2) { first = 1; mk = () => { const s1 = k5Op(A, '×', B); return [s1, k5Op(s1, '−', C), ['□', '−', str(C)]]; }; } else { first = 3; mk = () => { const s1 = k5Op(B, tp[1], C); return [s1, k5Op(A, tp[0], s1), [str(A), tp[0], '□']]; }; } }
    const [s1, fin, T2] = mk(); if (s1[0] <= 0 || fin[0] <= 0 || s1[1] > 24 || fin[1] > 36 || fin[0] > 150 || s1[0] > 100) continue; if ([A, B, C].some(x => x[1] === 1) && rnd(0, 2) === 0) continue;
    const ops = T.map((x, i) => /^[+−×÷]$/.test(x) ? i : -1).filter(i => i >= 0), wrong = !br && lv < 2 ? k5Op(k5Op(A, T[1], B), T[3], C) : br && lv < 2 ? k5Op(A, T[2], k5Op(B, T[5], C)) : null;
    P = { T, T2, first, s1, fin, ops, wrong: wrong && wrong[0] > 0 ? str(wrong) : null, A, B, C }; }
  P = P || { T: ['(', '1/2', '+', '1/4', ')', '×', '2'], T2: ['□', '×', '2'], first: 2, s1: [3, 4], fin: [3, 2], ops: [2, 5], wrong: '1', A: [1, 2], B: [1, 4], C: [2, 1] };
  const { T, T2, first, s1, fin, ops, wrong } = P, S1 = str(s1), FN = str(fin), rule = br ? 'ทำในวงเล็บก่อน' : T[first] === '×' || T[first] === '÷' ? 'ไม่มีวงเล็บ: ทำ × ÷ ก่อน + −' : 'ทำจากซ้ายไปขวา', e = T.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
  return { ready: false, init(st) { st.k = 0; },
    ask: st => st.k === 0 ? `${e} — แตะเครื่องหมายที่ต้องทำก่อน` : !st.ready ? 'ต่อไป แตะเครื่องหมายที่เหลือ' : st.done ? `${e} = ${FN}` : st.step === 0 ? 'ค่าในกล่อง □ เท่ากับเท่าใด' : `${e} = ?`,
    hint: st => !st.ready ? rule : st.step === 0 ? `${rule} → ${S1}` : `แทน □ ด้วย ${S1} แล้วคำนวณต่อ`,
    draw(st) { let s = k5Bg() + k5Card(30, 34, 540, 116); const J = k5J(st), tapM = {}; if (st.k === 0 && !st.ready) ops.forEach(i => { tapM[i] = 'a' + i; });
      s += k5Expr(300, 92, T, 26, '#2B2550', { tap: tapM, hl: st.k > 0 ? { [first]: 1 } : {} });
      if (st.k >= 1) { const T2v = T2.map(x => x === '□' && st.ready && st.step > 0 ? S1 : x), bi = T2.indexOf('□'), oi = T2.findIndex(x => /^[+−×÷]$/.test(x));
        s += `<g class="${J && st.k === 1 ? 'k5-in' : ''}">${k5Card(110, 164, 380, 82, '#B59CF5', '#FBF8FF')}${ad1T(132, 214, '=', { s: 28, c: '#C2185B' })}${k5Expr(310, 205, T2v, 24, '#2B2550', { tap: st.k === 1 && !st.ready ? { [oi]: 'b' } : {}, hl: { [bi]: 1 }, col: { [bi]: '#1E9C70' } })}</g>`; }
      if (st.k >= 2) s += `<g class="${J ? 'k5-in' : ''}">${k5Expr(300, 286, ['=', st.done ? FN : '?'], 26, '#1E9C70')}</g>`;
      return s; },
    tap(id, st) { if (st.ready) return; if (id === 'b') { st.k = 2; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(5); return; } const i = +id.slice(1); if (i !== first) return { bad: rule }; st.k = 1; k5Mk(st); sfx.pop && sfx.pop(4); },
    key: st => st.k === 0 ? 'a' + first : 'b', solve(st) { st.k = 2; st.ready = true; },
    steps: [k5O(S1, [str(k5Op(P.A, T[ops.find(i => i !== first)], P.B)), k5S(s1[0] + 1, s1[1]), k5S(s1[0], s1[1] + 1)]), k5O(FN, [wrong, k5S(fin[0] + 1, fin[1]), k5S(fin[0] * 2, fin[1]), k5S(fin[0], fin[1] + 1)])],
    dots: () => [], doneMsg: () => `ถูกต้อง! ${rule}: ${e} = ${FN}` }; }

/* 528 ใช้ไป a/b แล้วใช้ c/d ของที่เหลือ */
function k5fUse(r) { const lv = r.lv || 0; let N = 24, a = 1, b = 3, c = 1, d = 2;
  for (let t = 0; t < 999; t++) { const bb = rnd(2, 5), aa = rnd(1, bb - 1), dd = rnd(2, 5), cc = rnd(1, dd - 1), NN = bb * rnd(2, 8); if (k5G(aa, bb) > 1 || k5G(cc, dd) > 1 || NN > 40 || NN < 8) continue; const rest = NN - NN * aa / bb; if (rest % dd) continue; N = NN; a = aa; b = bb; c = cc; d = dd; break; }
  const u1 = N * a / b, R1 = N - u1, u2 = R1 * c / d, R2 = R1 - u2, nm = k5Nm(), K = [{ L: [`โอ่งมีน้ำ ${N} ลิตร ใช้รดน้ำต้นไม้ ${a}/${b} ของน้ำทั้งหมด`, `แล้วใช้ล้างรถอีก ${c}/${d} ของน้ำที่เหลือ เหลือน้ำกี่ลิตร`], u: 'ลิตร', ic: 'drop', q1: 'รดน้ำต้นไม้ไปกี่ลิตร' },
    { L: [`${nm}มีลูกอม ${N} เม็ด ให้น้อง ${a}/${b} ของทั้งหมด`, `แล้วให้เพื่อน ${c}/${d} ของที่เหลือ ${nm}เหลือลูกอมกี่เม็ด`], u: 'เม็ด', ic: 'candy', q1: 'ให้น้องไปกี่เม็ด' },
    { L: [`${nm}มีเงิน ${N * 5} บาท (เหรียญละ 5 บาท ${N} เหรียญ) ซื้อสมุด ${a}/${b} ของเงิน`, `แล้วซื้อขนม ${c}/${d} ของเงินที่เหลือ เหลือเงินกี่บาท`], u: 'บาท', ic: 'coin', q1: 'ซื้อสมุดไปกี่บาท', m: 5 }][lv], M = K.m || 1;
  const icon = (x, y, on, col) => K.ic === 'drop' ? `<path d="M${x} ${y - 9} q8 10 0 16 q-8 -6 0 -16z" fill="${on ? col : '#E5E0F0'}" stroke="${on ? '#2F7BC0' : '#C9B4F2'}" stroke-width="1.5"/>` : K.ic === 'coin' ? `<circle cx="${x}" cy="${y}" r="8" fill="${on ? '#F6C85F' : '#E5E0F0'}" stroke="${on ? '#B5850F' : '#C9B4F2'}" stroke-width="1.5"/>` : `<circle cx="${x}" cy="${y}" r="7.5" fill="${on ? col : '#E5E0F0'}" stroke="${on ? '#C2185B' : '#C9B4F2'}" stroke-width="1.5"/>`;
  const boxes = (G, per, used, x0, w, y0, col, id) => { const bw = (w - (G - 1) * 8) / G, cz = per <= 10 && bw >= 120 ? 32 : 21, cols = Math.max(1, Math.floor((bw - 8) / cz)), rows = Math.ceil(per / cols), bh = rows * cz + 14; let s = '';
    for (let g = 0; g < G; g++) { const x = x0 + g * (bw + 8), u = used.includes(g); s += `<g${id && !u ? ` data-t="${id}${g}" class="ad1-tap"` : ''}><rect x="${x.toFixed(1)}" y="${y0}" width="${bw.toFixed(1)}" height="${bh}" rx="10" fill="${u ? '#F3EEFA' : '#fff'}" stroke="${u ? '#E04D5E' : '#7B5CD6'}" stroke-width="${u ? 2 : 2.5}"${u ? ' stroke-dasharray="5 4"' : ''}/>`;
      for (let q = 0; q < per; q++) s += `<g transform="translate(${(x + 7 + cz / 2 + (q % cols) * cz).toFixed(1)} ${y0 + 7 + cz / 2 + Math.floor(q / cols) * cz}) scale(${(cz / 21).toFixed(2)})">${icon(0, 0, !u, col)}</g>`; s += (u ? ad1T((x + bw / 2).toFixed(1), y0 + bh / 2 + 8, '×', { s: 26, c: '#E04D5E' }) : '') + '</g>'; } return [s, bh]; };
  return { ready: false, init(st) { st.p = 0; st.u1 = []; st.u2 = []; },
    ask: st => st.p === 0 ? `ของ ${N} ${K.u === 'บาท' ? 'เหรียญ' : K.u} แบ่งเป็น ${b} กลุ่มเท่ากันแล้ว — แตะ ${a} กลุ่ม (${a}/${b}) ที่ใช้ไป (${st.u1.length}/${a})` : !st.ready ? `ที่เหลือแบ่งใหม่เป็น ${d} กลุ่ม — แตะ ${c} กลุ่ม (${c}/${d} ของที่เหลือ) (${st.u2.length}/${c})` : st.done ? `เหลือ ${R2 * M} ${K.u}` : st.step === 0 ? K.q1 : `เหลือกี่${K.u}`,
    hint: st => st.p === 0 ? `แตะกลุ่มใดก็ได้ ${a} กลุ่ม` : !st.ready ? `แตะกลุ่มใดก็ได้ ${c} กลุ่ม` : st.step === 0 ? `${a}/${b} × ${N * M} = ${u1 * M}` : `${N * M} − ${u1 * M} = ${R1 * M} แล้วใช้ไป ${c}/${d} × ${R1 * M} = ${u2 * M} เหลือ ${R2 * M}`,
    draw(st) { let s = k5Bg() + k5Card(20, 28, 560, 80, '#B59CF5') + k5Line(300, 60, K.L[0], 16) + k5Line(300, 94, K.L[1], 16);
      if (st.p === 0) { const [bx, bh] = boxes(b, N / b, st.u1, 30, 540, 124, K5C[1], st.ready ? '' : 'g'); s += bx + ad1T(300, 124 + bh + 28, `แบ่ง ${b} กลุ่มเท่า ๆ กัน กลุ่มละ ${N / b}`, { s: 16, c: '#6A55D6', th: 1 }); }
      else { s += qzTag(110, 132, `ใช้ไป ${u1 * M}`, { s: 15, ...QZ_RED, w: 150, th: 1 }) + qzTag(290, 132, `เหลือ ${R1 * M}`, { s: 15, ...QZ_BLU, w: 150, th: 1 }); const [bx, bh] = boxes(d, R1 / d, st.u2, 30, 540, 156, K5C[2], st.ready ? '' : 'h'); s += `<g class="${k5J(st) && st.u2.length === 0 ? 'k5-in' : ''}">${bx}</g>` + ad1T(300, Math.min(320, 156 + bh + 28), `ที่เหลือ ${R1 * M} แบ่ง ${d} กลุ่ม กลุ่มละ ${R1 / d * M}`, { s: 15, c: '#6A55D6', th: 1 }); }
      return s; },
    tap(id, st) { if (st.ready) return; const g = +id.slice(1); if (st.p === 0) { if (id[0] !== 'g' || st.u1.includes(g)) return; st.u1.push(g); k5Mk(st); sfx.pop && sfx.pop(st.u1.length + 2); if (st.u1.length === a) { st.p = 1; } return; }
      if (id[0] !== 'h' || st.u2.includes(g)) return; st.u2.push(g); k5Mk(st); sfx.pop && sfx.pop(st.u2.length + 4); if (st.u2.length === c) st.ready = true; },
    key: st => st.p === 0 ? 'g' + range(0, b - 1).find(g => !st.u1.includes(g)) : 'h' + range(0, d - 1).find(g => !st.u2.includes(g)), solve(st) { st.p = 1; st.u1 = range(0, a - 1); st.u2 = range(0, c - 1); st.ready = true; },
    steps: [k5O(String(u1 * M), [String(R1 * M), String(N / b * M), String(u1 * M + M * 2)]), k5O(String(R2 * M), [String(R1 * M), String((u1 + u2) * M), String(u2 * M), String(R2 * M + M)])],
    dots: () => [], doneMsg: () => `ถูกต้อง! ใช้ไป ${u1 * M} เหลือ ${R1 * M} แล้วใช้อีก ${u2 * M} เหลือ ${R2 * M} ${K.u}` }; }

/* 529 ตาชั่งสองแขน + เงินทอน */
function k5fShop(r) { const lv = r.lv || 0, k = rnd(1, 3), fr = lv === 0 ? [1, 2] : pick([[1, 4], [3, 4]]), Wn = k * fr[1] + fr[0], Wd = fr[1], Ws = k5M(k, fr[0], fr[1]), p = lv === 0 ? rnd(4, 12) * 10 : pick([40, 60, 80, 100, 120]), C = Wn * p / Wd, M = C < 100 ? 100 : C < 500 ? 500 : 1000;
  const [NM, ART] = pick([['ส้ม', 'orange'], ['มังคุด', 'mangosteen'], ['องุ่น', 'grape'], ['เงาะ', 'rambutan'], ['มะม่วง', 'mango']]), nm = k5Nm(), WT = [['w1', 1, '1 กก.'], ['wh', .5, '1/2 กก.'], ['wq', .25, '1/4 กก.']], W = Wn / Wd, cur = st => st.w.reduce((a, id) => a + WT.find(x => x[0] === id)[1], 0);
  return { ready: false, init(st) { st.w = []; },
    ask: st => !st.ready ? `${NM}ราคากิโลกรัมละ ${p} บาท ${nm}ซื้อ ${Ws} กิโลกรัม — วางตุ้มน้ำหนักให้ตาชั่งเท่ากัน` : st.done ? `ทอนเงิน ${M - C} บาท` : st.step === 0 ? `${Ws} × ${p} = ? บาท` : `จ่ายเงิน ${M} บาท ได้เงินทอนกี่บาท`,
    hint: st => !st.ready ? `ต้องการ ${Ws} กก. ตอนนี้วางแล้ว ${k5S(Math.round(cur(st) * 4), 4) || 0} กก.` : st.step === 0 ? `${Ws} = ${Wn}/${Wd} → ${Wn}/${Wd} × ${p} = ${C}` : `${M} − ${C} = ${M - C}`,
    draw(st) { let s = k5Bg(); const c = cur(st), tilt = -Math.max(-14, Math.min(14, (W - c) * 12)), J = k5J(st), th = tilt * Math.PI / 180, cx = 300, cy = 92, L = 170, lx = cx - L * Math.cos(th), ly = cy - L * Math.sin(th), rx = cx + L * Math.cos(th), ry = cy + L * Math.sin(th);
      s += `<path d="M${cx} ${cy} L${cx - 26} 236 H${cx + 26}Z" fill="#B59CF5" stroke="#6A55D6" stroke-width="2.5"/><path d="M${lx.toFixed(1)} ${ly.toFixed(1)} L${rx.toFixed(1)} ${ry.toFixed(1)}" stroke="#6A55D6" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#F6C85F" stroke="#6A55D6" stroke-width="2.5"/>`;
      const pan = (x, y) => `<path d="M${(x - 22).toFixed(1)} ${y.toFixed(1)} L${(x - 62).toFixed(1)} ${(y + 58).toFixed(1)} M${(x + 22).toFixed(1)} ${y.toFixed(1)} L${(x + 62).toFixed(1)} ${(y + 58).toFixed(1)}" stroke="#8E86B5" stroke-width="2"/><path d="M${(x - 70).toFixed(1)} ${(y + 58).toFixed(1)} H${(x + 70).toFixed(1)} q-10 18 -30 18 H${(x - 40).toFixed(1)} q-20 0 -30 -18Z" fill="#E6DDF8" stroke="#6A55D6" stroke-width="2.5"/>`;
      s += pan(lx, ly) + pan(rx, ry) + p1Art(ART, lx - 30, ly + 60, 40) + p1Art(ART, lx + 4, ly + 60, 40) + p1Art(ART, lx + 34, ly + 60, 40) + ad1T(lx, ly + 100, `${Ws} กก.`, { s: 15, c: '#6A55D6', th: 1 });
      st.w.forEach((id, i) => { const t = WT.find(x => x[0] === id), sz = id === 'w1' ? 30 : id === 'wh' ? 24 : 18, x = rx - 54 + (i % 5) * 26, y = ry + 58 - Math.floor(i / 5) * 30; s += `<g class="${J && i === st.w.length - 1 ? 'k5-in' : ''}"><path d="M${(x - sz / 2).toFixed(1)} ${y.toFixed(1)} L${(x - sz / 3).toFixed(1)} ${(y - sz).toFixed(1)} H${(x + sz / 3).toFixed(1)} L${(x + sz / 2).toFixed(1)} ${y.toFixed(1)}Z" fill="${['#8E86B5', '#B59CF5', '#C9B4F2'][WT.indexOf(t)]}" stroke="#4A3F7A" stroke-width="2"/></g>`; });
      s += k5Card(464, 30, 122, 74, '#6A55D6') + ad1T(525, 52, 'ตุ้มรวม (กก.)', { s: 13, c: '#6A55D6', th: 1 }) + k5Fr(525, 80, c ? k5S(Math.round(c * 4), 4) : '0', 14, '#5B3FB8');
      if (!st.ready) WT.forEach(([id, , t], q) => { s += `<g data-t="${id}" class="ad1-tap">${k5Card(60 + q * 168, 262, 150, 60, '#7B5CD6', '#F4EEFF')}${k5Line(135 + q * 168, 300, 'ตุ้ม ' + t, 17, '#5B3FB8')}</g>`; });
      else s += k5Card(60, 258, 480, 66, '#1E9C70', '#E3F6EE') + k5Line(300, 298, st.step === 0 ? `${Ws} × ${p} = ? บาท` : `ราคา ${C} บาท จ่าย ${M} บาท ทอน ${st.done ? M - C : '?'} บาท`, 18, '#1E6B50');
      return s; },
    tap(id, st) { if (st.ready) return; const t = WT.find(x => x[0] === id); if (cur(st) + t[1] > W + 1e-9) return { bad: `ใส่ตุ้ม ${t[2]} แล้วจะเกิน ${Ws} กก. — ลองตุ้มที่เบากว่า` }; st.w.push(id); k5Mk(st); sfx.pop && sfx.pop(st.w.length + 2); if (Math.abs(cur(st) - W) < 1e-9) st.ready = true; },
    key: st => WT.find(x => cur(st) + x[1] <= W + 1e-9)[0], solve(st) { st.w = [...Array(k).fill('w1'), ...(fr[1] === 2 ? ['wh'] : fr[0] === 3 ? ['wh', 'wq'] : ['wq'])]; st.ready = true; },
    steps: [k5O(String(C), [String(k * p), String(C + p / 2), String(Math.max(5, C - p / 4)), String(p * (k + fr[0]))]), k5O(String(M - C), [String(M - k * p), String(M - C + 10), String(C)])],
    dots: () => [], doneMsg: () => `ถูกต้อง! ${Ws} × ${p} = ${C} บาท ทอน ${M} − ${C} = ${M - C} บาท` }; }

Object.assign(AD1_GAMES, {
  c5fWordAS: (_i, _b, _m, r) => k5fAnalyze(k5fStoryAS(r.lv || 0)), c5fWordMD: (_i, _b, _m, r) => k5fAnalyze(k5fStoryMD(r.lv || 0)),
  c5fShowAS: (_i, _b, _m, r) => k5fShow(k5fShowAS(r.lv || 0)), c5fShowMD: (_i, _b, _m, r) => k5fShow(k5fShowMD(r.lv || 0)), c5fShowMix: (_i, _b, _m, r) => k5fShow(k5fShowMix(r.lv || 0)),
  c5fBrkt: (_i, _b, _m, r) => k5fOrd(1, r), c5fNoBrkt: (_i, _b, _m, r) => k5fOrd(0, r), c5fWordMix1: (_i, _b, _m, r) => k5fUse(r), c5fWordMix2: (_i, _b, _m, r) => k5fShop(r)
});

/* ด่าน 501–530 */
[[501, 'c5fHalf', 'ตะกร้าครึ่งหนึ่ง'], [502, 'c5fBench', 'ปีนเชือกครึ่งทาง'], [503, 'c5fSame', 'ทำตัวส่วนให้เท่ากัน'], [504, 'c5fMixCmp', 'บรรจุคริสตัลใส่กล่อง'], [505, 'c5fOrder', 'ปักหมุดเส้นจำนวน'], [506, 'c5fOrderMix', 'หินงอกเรียงค่า'], [507, 'c5fPicAdd', 'มีดตัดพาย'], [508, 'c5fLcm', 'บันไดพหุคูณ'], [509, 'c5fMixAdd', 'รวมคริสตัลจำนวนคละ'], [510, 'c5fFracMix', 'ทด และทุบก้อนคริสตัล'],
  [511, 'c5fOfNum', 'แจกคริสตัลใส่ถุง'], [512, 'c5fNxF', 'เทชิ้นรวมกัน'], [513, 'c5fFxN', 'ตัดทอนก่อนคูณ'], [514, 'c5fFxF', 'พื้นที่ทับกัน'], [515, 'c5fMxN', 'ตัดก้อนแล้วทำซ้ำ'], [516, 'c5fMxF', 'สี่เหลี่ยมสองส่วน'], [517, 'c5fRecip', 'จับคู่ส่วนกลับ'], [518, 'c5fNdivF', 'มีกี่ส่วนในแท่ง'], [519, 'c5fFdivN', 'แบ่งให้เพื่อน'], [520, 'c5fFdivF', 'ตักด้วยถ้วยตวง'],
  [521, 'c5fMixDiv', 'แปลงร่างก่อนหาร'], [522, 'c5fWordAS', 'นักสืบโจทย์บวกลบ'], [523, 'c5fWordMD', 'นักสืบโจทย์คูณหาร'], [524, 'c5fShowAS', 'เรียงวิธีทำบวกลบ'], [525, 'c5fShowMD', 'เรียงวิธีทำคูณหาร'], [526, 'c5fBrkt', 'วงเล็บมาก่อน'], [527, 'c5fNoBrkt', 'คูณหารมาก่อน'], [528, 'c5fWordMix1', 'ใช้ไปของที่เหลือ'], [529, 'c5fWordMix2', 'ตาชั่งผลไม้'], [530, 'c5fShowMix', 'เรียงวิธีทำสองขั้น']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P5C1.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
