/* =========================================================
   v421 แบบฝึกหัดเสริม ป.5 บทที่ 8 ปริมาตรและความจุ (ด่าน 661–672) · Q.addPlay · คำนำหน้า k5v · ชนิดเกม c5v* · ใช้ตัวช่วย k5* ของ p5qf.js
   ภาพสามมิติแบบไอโซเมตริก: k5vP() จุด (i ยาว, j กว้าง, k สูง) → จอ · k5vCube() ลูกบาศก์ · k5vCubes() เรียงจากหลังไปหน้า · k5vBox() กล่อง (เส้นประ = สันที่มองไม่เห็น)
   661 c5v2D3D  รูปมาทีละรูป แตะถาด “2 มิติ” หรือ “3 มิติ” → นับรูปสามมิติ
   662 c5vPrism ปริซึมนอนตะแคง: แตะหน้าตัด → เห็นหน้าตัดอีกหน้าที่ขนานและเท่ากัน → ชื่อ / จำนวนหน้า สัน จุดยอด
   663 c5vBox   ทรงสี่เหลี่ยมมุมฉาก: แตะนับจุดยอด (ง่าย) สัน (กลาง) หน้า (ยาก) รวมที่มองไม่เห็น
   664 c5vIso   ต่อลูกบาศก์บนกระดาษจุดไอโซเมตริก กด +ยาว +กว้าง +สูง ให้ได้ตามสั่ง (ระดับยาก: ดูจากรูป) — เกิน = ผิด
   665 c5vCount นับลูกบาศก์ทีละชั้น แตะป้ายชั้นจากล่างขึ้นบน → รวม
   666 c5vVol   เติมลูกบาศก์ 1 ลบ.ซม. ทีละชั้นจนเต็มกล่อง → ปริมาตร = กว้าง × ยาว × สูง (ยาก: รู้ปริมาตร หาความสูง)
   667 c5vCap   เปิดน้ำเติมตู้ปลา → ความจุ ลบ.ซม. → ลิตร (ยาก: น้ำไม่เต็มตู้)
   668 c5vInner กล่องมีความหนา: แต่ละด้านต้องลบความหนากี่ซม. (ไม่มีฝา / มีฝา) → ความจุภายใน
   669 c5vUnit  เครื่องแปลงหน่วย × 1,000 หรือ ÷ 1,000 (ลิตร ↔ ลบ.ซม. · ลบ.ม. → ลิตร)
   670 c5vPack  จัดลูกบาศก์ลงกล่อง: เรียงตามยาว กว้าง สูง → จำนวนก้อน
   671 c5vRise  หย่อนหิน / ยกหินออก / เทน้ำ แล้วแตะส่วนที่น้ำสูงขึ้น → ปริมาตร
   672 c5vWordU โจทย์ใช้ความสัมพันธ์ของหน่วย เรียงการ์ดวิธีทำ (k5fShow)
   ไฟล์นี้อยู่หลัง p5qq.js
   ========================================================= */
const K5V_C = .866, k5vP = (o, i, j, k) => [o.x + (i - j) * o.s * K5V_C, o.y + (i + j) * o.s * .5 - k * o.s];
const k5vPt = A => A.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
const k5vSh = (hex, f) => { const n = parseInt(hex.slice(1), 16), m = v => Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => m(v).toString(16).padStart(2, '0')).join(''); };
const k5vFit = (L, W, H, b) => { const s = Math.min(b.w / ((L + W) * K5V_C), b.h / ((L + W) * .5 + H), b.max || 99); return { s, x: b.x + b.w / 2 - (L - W) * K5V_C * s / 2, y: b.y + b.h / 2 - ((L + W) * .5 - H) * s / 2 }; };
const k5vFace = (f, i, j, k) => f === 't' ? [[i, j, k + 1], [i + 1, j, k + 1], [i + 1, j + 1, k + 1], [i, j + 1, k + 1]] : f === 'r' ? [[i + 1, j, k + 1], [i + 1, j + 1, k + 1], [i + 1, j + 1, k], [i + 1, j, k]] : [[i, j + 1, k + 1], [i + 1, j + 1, k + 1], [i + 1, j + 1, k], [i, j + 1, k]];
const k5vCube = (o, i, j, k, c = '#8EC5FA', cls = '', st = '') => `<g${cls ? ` class="${cls}"` : ''}${st ? ` style="${st}"` : ''}>` + [['t', .38], ['r', 0], ['l', -.2]].map(([f, d]) => `<path d="M${k5vPt(k5vFace(f, i, j, k).map(p => k5vP(o, ...p)))}Z" fill="${k5vSh(c, d)}" stroke="${k5vSh(c, -.5)}" stroke-width="1.2" stroke-linejoin="round"/>`).join('') + '</g>';
const k5vCubes = (o, A) => A.slice().sort((a, b) => (a.i + a.j + a.k) - (b.i + b.j + b.k) || a.k - b.k).map(c => k5vCube(o, c.i, c.j, c.k, c.c, c.cls, c.st)).join('');
/* กล่อง L × W × H: x = { fill, st, op, hid (เส้นประ), tap (คำนำหน้า data-t ของหน้า t/r/l), fc (สีแต่ละหน้า), sw, cls } */
function k5vBox(o, L, W, H, x = {}) { const P = (i, j, k) => k5vP(o, i, j, k), f = x.fill || '#DDEBFA', stc = x.st || '#3E6FB0', op = x.op == null ? 1 : x.op, k0 = x.k0 || 0;
  const hid = () => '<g pointer-events="none">' + [[[0, 0, k0], [L, 0, k0]], [[0, 0, k0], [0, W, k0]], [[0, 0, k0], [0, 0, H]]].map(([a, b]) => `<path d="M${k5vPt([P(...a), P(...b)])}" stroke="${stc}" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>`).join('') + '</g>'; /* v434: เส้นประด้านหลังไม่บังการแตะหน้า */
  const F = { t: [[0, 0, H], [L, 0, H], [L, W, H], [0, W, H]], r: [[L, 0, H], [L, W, H], [L, W, k0], [L, 0, k0]], l: [[0, W, H], [L, W, H], [L, W, k0], [0, W, k0]] };
  let s = x.hid && op < 1 ? hid() : '';
  ['t', 'r', 'l'].forEach(k => { if (x.skip && x.skip.includes(k)) return; s += `<path${x.tap ? ` data-t="${x.tap}${k}" class="ad1-tap"` : ''} d="M${k5vPt(F[k].map(p => P(...p)))}Z" fill="${(x.fc && x.fc[k]) || k5vSh(f, k === 't' ? .3 : k === 'r' ? 0 : -.12)}" fill-opacity="${op}" stroke="${stc}" stroke-width="${x.sw || 2.2}" stroke-linejoin="round"/>`; });
  if (x.hid && op >= 1) s += hid();
  return x.cls ? `<g class="${x.cls}">${s}</g>` : s; }
/* ป้ายความยาวกลางสัน a → b ขยับ (dx, dy) */
const k5vLab = (o, a, b, t, dx, dy, c = '#A87A0C') => { const A = k5vP(o, ...a), B = k5vP(o, ...b); return qzTag((A[0] + B[0]) / 2 + dx, (A[1] + B[1]) / 2 + dy, t, { s: 12, f: '#fff', st: c, c, w: String(t).length * 7 + 18, th: 1 }); };
const k5vDims = (o, L, W, H, tL, tW, tH) => k5vLab(o, [0, W, 0], [L, W, 0], tL, -24, 16) + k5vLab(o, [L, 0, 0], [L, W, 0], tW, 26, 16) + k5vLab(o, [L, 0, 0], [L, 0, H], tH, 34, 0);
const k5vO = (ans, c) => k5eO(String(ans), [...new Set(c.map(String))].filter(v => v !== String(ans) && !/^-|^0$|NaN/.test(v)).slice(0, 3));
const k5vStone = (x, y, cls = '', st = '') => `<g${cls ? ` class="${cls}"` : ''}${st ? ` style="${st}"` : ''}><path d="M${x - 26} ${y + 8} Q${x - 30} ${y - 18} ${x - 6} ${y - 22} Q${x + 24} ${y - 26} ${x + 28} ${y - 2} Q${x + 26} ${y + 18} ${x} ${y + 18} Q${x - 22} ${y + 20} ${x - 26} ${y + 8}Z" fill="#8A8F9C" stroke="#4A4F5C" stroke-width="2.2"/><ellipse cx="${x - 8}" cy="${y - 10}" rx="7" ry="4" fill="#fff" opacity=".35"/></g>`;
const k5vLeft = () => `<rect x="30" y="62" width="364" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>`;
const k5vPanel = (L, o = {}) => k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + L.map((t, i) => t ? k5Line(497, (o.y || 94) + i * (o.gap || 30), t, i ? 14.5 : 15, Array.isArray(o.c) && o.c[i] ? o.c[i] : i ? '#2B2550' : '#5B3FB8') : '').join('');

/* ---------- รูปตัวอย่าง 2 มิติ / 3 มิติ ---------- */
const K5V_IT = [
  { n: 'วงกลม', d: 2, f: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * .8}" fill="#F9A8D4" stroke="#B4407A" stroke-width="2.5"/>` },
  { n: 'รูปสามเหลี่ยม', d: 2, f: (x, y, r) => `<path d="M${x} ${y - r * .8} L${x + r * .9} ${y + r * .7} L${x - r * .9} ${y + r * .7}Z" fill="#FFD27A" stroke="#A87A0C" stroke-width="2.5" stroke-linejoin="round"/>` },
  { n: 'รูปสี่เหลี่ยมจัตุรัส', d: 2, f: (x, y, r) => `<rect x="${x - r * .7}" y="${y - r * .7}" width="${r * 1.4}" height="${r * 1.4}" fill="#8EC5FA" stroke="#2F6FB0" stroke-width="2.5"/>` },
  { n: 'รูปดาว', d: 2, f: (x, y, r) => `<path d="M${range(0, 9).map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .38 : r * .85; return (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join(' L')}Z" fill="#FFE07A" stroke="#C99A0C" stroke-width="2.5" stroke-linejoin="round"/>` },
  { n: 'รูปหกเหลี่ยม', d: 2, f: (x, y, r) => `<path d="M${range(0, 5).map(i => { const a = i * Math.PI / 3; return (x + r * .8 * Math.cos(a)).toFixed(1) + ' ' + (y + r * .8 * Math.sin(a)).toFixed(1); }).join(' L')}Z" fill="#C4B5FD" stroke="#6A55D6" stroke-width="2.5" stroke-linejoin="round"/>` },
  { n: 'รูปสี่เหลี่ยมผืนผ้า', d: 2, f: (x, y, r) => `<rect x="${x - r}" y="${y - r * .5}" width="${r * 2}" height="${r}" fill="#7EDDB8" stroke="#1E9C70" stroke-width="2.5"/>` },
  { n: 'ลูกบาศก์', d: 3, f: (x, y, r) => k5vCube({ x, y, s: r * .78 }, 0, 0, 0, '#8EC5FA') },
  { n: 'ทรงกลม', d: 3, f: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * .8}" fill="#F48FB1" stroke="#B4407A" stroke-width="2.5"/><path d="M${x - r * .8} ${y} A${r * .8} ${r * .25} 0 0 0 ${x + r * .8} ${y}" fill="none" stroke="#B4407A" stroke-width="1.8"/><path d="M${x - r * .8} ${y} A${r * .8} ${r * .25} 0 0 1 ${x + r * .8} ${y}" fill="none" stroke="#B4407A" stroke-width="1.4" stroke-dasharray="4 3"/><ellipse cx="${x - r * .28}" cy="${y - r * .36}" rx="${r * .2}" ry="${r * .12}" fill="#fff" opacity=".75"/>` },
  { n: 'ทรงกระบอก', d: 3, f: (x, y, r) => `<path d="M${x - r * .6} ${y - r * .6} V${y + r * .6} A${r * .6} ${r * .2} 0 0 0 ${x + r * .6} ${y + r * .6} V${y - r * .6}" fill="#FFB38A" stroke="#B85A1E" stroke-width="2.5"/><ellipse cx="${x}" cy="${y - r * .6}" rx="${r * .6}" ry="${r * .2}" fill="#FFD3B8" stroke="#B85A1E" stroke-width="2.5"/>` },
  { n: 'กรวย', d: 3, f: (x, y, r) => `<path d="M${x} ${y - r * .85} L${x + r * .65} ${y + r * .6} A${r * .65} ${r * .2} 0 0 1 ${x - r * .65} ${y + r * .6}Z" fill="#7EDDB8" stroke="#1E7C5A" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x - r * .65} ${y + r * .6} A${r * .65} ${r * .2} 0 0 1 ${x + r * .65} ${y + r * .6}" fill="none" stroke="#1E7C5A" stroke-width="1.4" stroke-dasharray="4 3"/>` },
  { n: 'พีระมิด', d: 3, f: (x, y, r) => `<path d="M${x} ${y - r * .85} L${x - r * .8} ${y + r * .45} L${x + r * .1} ${y + r * .75}Z" fill="#FFE07A" stroke="#A87A0C" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x} ${y - r * .85} L${x + r * .1} ${y + r * .75} L${x + r * .85} ${y + r * .35}Z" fill="#F0C24A" stroke="#A87A0C" stroke-width="2.5" stroke-linejoin="round"/>` },
  { n: 'ทรงสี่เหลี่ยมมุมฉาก', d: 3, f: (x, y, r) => k5vBox(k5vFit(2, 1, 1, { x: x - r, y: y - r * .8, w: r * 2, h: r * 1.6 }), 2, 1, 1, { fill: '#C4B5FD', st: '#5B3FB8' }) }];
const K5V_PAIR = [['วงกลม', 'ทรงกลม'], ['รูปสี่เหลี่ยมจัตุรัส', 'ลูกบาศก์'], ['รูปสามเหลี่ยม', 'พีระมิด'], ['รูปสี่เหลี่ยมผืนผ้า', 'ทรงสี่เหลี่ยมมุมฉาก']];
const K5V_PN = { 3: 'ปริซึมสามเหลี่ยม', 4: 'ปริซึมสี่เหลี่ยม', 5: 'ปริซึมห้าเหลี่ยม', 6: 'ปริซึมหกเหลี่ยม', 8: 'ปริซึมแปดเหลี่ยม' };

Object.keys({ c5v2D3D: 0, c5vPrism: 0, c5vBox: 0, c5vIso: 0, c5vCount: 0, c5vVol: 0, c5vCap: 0, c5vInner: 0, c5vUnit: 0, c5vPack: 0, c5vRise: 0, c5vWordU: 0 }).forEach(k => { AD1_GEN[k] = i => [i, 0, i % 3]; });

Object.assign(AD1_GAMES, {
  /* 661 สองมิติ สามมิติ */
  c5v2D3D: (_i, _b, _m, r) => { const lv = r.lv || 0, by = n => K5V_IT.find(x => x.n === n); let I;
    if (lv === 1) { const P = shuffle(K5V_PAIR).slice(0, 3); I = shuffle(P.flat().map(by)); }
    else { const n3 = lv === 0 ? 3 : rnd(2, 4); I = shuffle([...shuffle(K5V_IT.filter(x => x.d === 3)).slice(0, n3), ...shuffle(K5V_IT.filter(x => x.d === 2)).slice(0, 6 - n3)]); }
    const N3 = I.filter(x => x.d === 3).length, odd = pick(I.filter(x => x.d === 3)).n, others = shuffle(K5V_IT.filter(x => x.d === 2).map(x => x.n));
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `รูปนี้เป็นรูปเรขาคณิตสองมิติหรือสามมิติ — แตะถาด (${st.k}/6)` : st.done ? `รูปสามมิติมี ${N3} รูป` : st.step === 0 ? 'ในถาดมีรูปเรขาคณิตสามมิติกี่รูป' : 'ข้อใดเป็นรูปเรขาคณิตสามมิติ',
      hint: st => !st.ready ? 'สองมิติแบนราบวาดบนกระดาษได้ สามมิติมีความหนา (กว้าง ยาว สูง) จับถือได้' : st.step === 0 ? 'นับรูปในถาด 3 มิติ' : 'รูปที่มีคำว่า “ทรง” ลูกบาศก์ พีระมิด กรวย เป็นสามมิติ',
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="300" height="252" rx="18" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>`; const J = k5J(st), cur = I[st.k];
        if (cur) s += `<g class="${J ? 'k5-in' : ''}">${cur.f(180, 180, 92)}</g>` + qzTag(180, 92, '?', { s: 18, f: '#FFF6D6', st: '#E5A92E', c: '#A87A0C', w: 44 });
        else s += ad1T(180, 176, 'แยกครบแล้ว!', { s: 22, c: '#1E9C70', th: 1 });
        if (st.k > 0) { const p = I[st.k - 1]; s += ad1T(180, 300, `✓ ${p.n} = ${p.d} มิติ`, { s: 14, c: '#1E9C70', th: 1 }); }
        [[2, 62, '2 มิติ (แบน)', '#EAF4FF', '#2F7BC0'], [3, 192, '3 มิติ (มีความหนา)', '#FFF1E6', '#C2410C']].forEach(([d, y, t, f, c]) => { const got = I.slice(0, st.k).filter(x => x.d === d);
          s += `<g${st.ready ? '' : ` data-t="d${d}" class="ad1-tap"`}><rect x="346" y="${y}" width="240" height="122" rx="18" fill="${f}" stroke="${c}" stroke-width="3"/>${ad1T(466, y + 26, t, { s: 16, c, th: 1 })}`;
          got.forEach((x, q) => { s += `<g class="${J && x === I[st.k - 1] ? 'k5-pop' : ''}">${x.f(372 + q * 46, y + 78, 22)}</g>`; }); s += '</g>'; });
        return s; },
      tap(id, st) { if (st.ready) return; const d = +id.slice(1), cur = I[st.k]; if (d !== cur.d) return { bad: cur.d === 3 ? `${cur.n} มีความหนา จับถือได้ เป็นรูปสามมิติ` : `${cur.n} แบนราบวาดบนกระดาษได้ เป็นรูปสองมิติ` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 2); if (st.k === 6) st.ready = true; },
      key: st => 'd' + I[st.k].d, solve(st) { st.k = 6; st.ready = true; },
      steps: [k5vO(N3, [6 - N3, N3 + 1, N3 - 1, 6, N3 + 2]), k5vO(odd, others)], dots: () => [], doneMsg: () => `ถูกต้อง! รูปสามมิติ ${N3} รูป · สองมิติ ${6 - N3} รูป` }; },

  /* 662 ปริซึม */
  c5vPrism: (_i, _b, _m, r) => { const lv = r.lv || 0, n = lv === 0 ? pick([3, 4]) : lv === 1 ? pick([5, 6]) : pick([6, 8, 5]), cx = 150, cy = 216, R = n === 3 ? 76 : 70, D = [118, -72];
    const V = range(0, n - 1).map(i => { const a = Math.PI / 2 + Math.PI / n + 2 * Math.PI * i / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; }), B = V.map(p => [p[0] + D[0], p[1] + D[1]]);
    const vis = range(0, n - 1).filter(i => { const a = Math.PI / 2 + Math.PI / n + 2 * Math.PI * i / n + Math.PI / n; return Math.cos(a) * D[0] + Math.sin(a) * D[1] > 1; });
    const nm = K5V_PN[n], Q = [['หน้า', n + 2, [n, n + 1, 2 * n, n + 3]], ['สัน', 3 * n, [2 * n, 3 * n + 2, n + 2, 4 * n]], ['จุดยอด', 2 * n, [n, n + 2, 3 * n, 2 * n + 2]]][lv];
    return { ready: false, init(st) { },
      ask: st => !st.ready ? 'แตะหน้าตัด (ฐาน) ของปริซึมนี้' : st.done ? `${nm} มี${Q[0]} ${Q[1]}` : st.step === 0 ? 'ปริซึมนี้ชื่ออะไร' : `${nm} มี${Q[0]}ทั้งหมดกี่${Q[0] === 'สัน' ? 'เส้น' : Q[0] === 'หน้า' ? 'หน้า' : 'จุด'}`,
      hint: st => !st.ready ? 'หน้าตัดคือหน้าหัวท้ายที่เหมือนกัน 2 หน้า (สีเหลือง) ไม่ใช่หน้าข้างที่เป็นสี่เหลี่ยมมุมฉาก' : st.step === 0 ? `หน้าตัดเป็นรูป${n === 4 ? 'สี่' : n === 3 ? 'สาม' : n === 5 ? 'ห้า' : n === 6 ? 'หก' : 'แปด'}เหลี่ยม` : Q[0] === 'หน้า' ? `หน้าตัด 2 + หน้าข้าง ${n}` : Q[0] === 'สัน' ? `ขอบหน้าตัดละ ${n} × 2 + สันข้าง ${n}` : `หน้าตัดละ ${n} จุด × 2`,
      draw(st) { let s = k5Bg({ gem: false }) + k5vLeft(); const J = k5J(st), pp = A => `M${k5vPt(A)}Z`;
        s += `<path d="${pp(B)}" fill="none" stroke="#6A7FA8" stroke-width="1.8" stroke-dasharray="5 4"/>` + range(0, n - 1).map(i => `<path d="M${k5vPt([V[i], B[i]])}" stroke="#6A7FA8" stroke-width="1.8" stroke-dasharray="5 4"/>`).join('');
        vis.forEach(i => { const j = (i + 1) % n; s += `<g${st.ready ? '' : ` data-t="s${i}" class="ad1-tap"`}><path d="${pp([V[i], V[j], B[j], B[i]])}" fill="#D7E8F8" stroke="#2F5F9A" stroke-width="2.4" stroke-linejoin="round"/></g>`; });
        if (st.ready) s += `<path class="${J ? 'k5-pop' : ''}" d="${pp(B)}" fill="#FFD27A" fill-opacity=".75" stroke="#E5487A" stroke-width="2.6" stroke-dasharray="6 4"/>`;
        s += `<g${st.ready ? '' : ' data-t="f" class="ad1-tap"'}><path d="${pp(V)}" fill="#FFD27A" stroke="${st.ready ? '#E5487A' : '#A87A0C'}" stroke-width="${st.ready ? 3.4 : 2.6}" stroke-linejoin="round"/></g>`;
        if (st.ready) s += qzTag(cx, cy, 'หน้าตัด', { s: 13, ...QZ_RED, w: 66, th: 1 }) + qzTag(cx + D[0], cy + D[1], 'หน้าตัด', { s: 13, ...QZ_RED, w: 66, th: 1 });
        s += k5vPanel(st.ready ? ['หน้าตัด 2 หน้า', 'ขนานกัน', 'เท่ากันทุกประการ', `หน้าข้าง ${n} หน้า`, 'เป็นสี่เหลี่ยมมุมฉาก'] : ['ปริซึม', 'หน้าตัดอยู่หัว-ท้าย', 'หน้าข้างเป็น', 'สี่เหลี่ยมมุมฉาก'], { c: [0, '#C2185B', '#C2185B', '#2F5F9A', '#2F5F9A'] });
        return s; },
      tap(id, st) { if (st.ready) return; if (id !== 'f') return { bad: 'นี่คือหน้าข้าง เป็นรูปสี่เหลี่ยมมุมฉาก — หน้าตัดคือหน้าสีเหลือง' }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'f', solve(st) { st.ready = true; },
      steps: [k5vO(nm, Object.values(K5V_PN)), k5vO(Q[1], Q[2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${nm} มีหน้า ${n + 2} สัน ${3 * n} จุดยอด ${2 * n}` }; },

  /* 663 ทรงสี่เหลี่ยมมุมฉาก: นับจุดยอด / สัน / หน้า */
  c5vBox: (_i, _b, _m, r) => { const lv = r.lv || 0; let L, W, H, o; for (let t = 0; t < 60; t++) { L = rnd(3, 5); W = rnd(2, 3); H = rnd(2, 3); o = k5vFit(L, W, H, { x: 60, y: 82, w: 300, h: 210 }); const p0 = k5vP(o, 0, 0, 0), p7 = k5vP(o, L, W, H); if (Math.hypot(p0[0] - p7[0], p0[1] - p7[1]) > 34) break; } /* v434: จุดยอดด้านหลังไม่ทับจุดยอดหน้า */ const X = [0, L], Y = [0, W], Z = [0, H];
    const VT = []; X.forEach(i => Y.forEach(j => Z.forEach(k => VT.push([i, j, k])))); const ED = []; VT.forEach((a, p) => VT.forEach((b, q) => { if (q > p && [0, 1, 2].filter(d => a[d] !== b[d]).length === 1) ED.push([a, b]); }));
    const hidV = p => p[0] === 0 && p[1] === 0 && p[2] === 0, hidE = e => hidV(e[0]) || hidV(e[1]), dir = e => [0, 1, 2].find(d => e[0][d] !== e[1][d]), DC = ['#E5A92E', '#2F7BD0', '#1E9C70'], FC = { t: '#FFD27A', r: '#8EC5FA', l: '#7EDDB8' };
    const N = [8, 12, 3][lv], what = ['จุดยอด', 'สัน', 'หน้าที่มองเห็น'][lv], unit = ['จุด', 'เส้น', 'หน้า'][lv];
    const ST = [[['จุดยอดทั้งหมดกี่จุด', 8, [6, 7, 9, 4], 'นับรวมจุดที่มองไม่เห็นด้วย'], ['ทรงสี่เหลี่ยมมุมฉากมีสันกี่เส้น', 12, [8, 10, 9, 6], 'สันบน 4 + สันล่าง 4 + สันตั้ง 4']],
      [['สันทั้งหมดกี่เส้น', 12, [9, 10, 8, 6], 'นับรวมสันเส้นประ'], [`สันที่ยาว ${L} หน่วยเท่ากันมีกี่เส้น`, 4, [2, 3, 6, 8], 'สีเดียวกันยาวเท่ากัน']],
      [['ทรงสี่เหลี่ยมมุมฉากมีหน้าทั้งหมดกี่หน้า', 6, [3, 4, 8, 5], 'หน้าที่มองเห็น 3 + หน้าตรงข้ามที่มองไม่เห็น 3'], ['แต่ละหน้าเป็นรูปอะไร', 'สี่เหลี่ยมมุมฉาก', ['สามเหลี่ยม', 'วงกลม', 'สี่เหลี่ยมคางหมู'], 'ทุกหน้าเป็นรูปสี่เหลี่ยมมุมฉาก']]][lv];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะ${what}ให้ครบทุก${lv === 2 ? 'หน้า' : unit} (${st.on.length}/${N})${lv < 2 ? ' — รวมเส้นประที่มองไม่เห็น' : ''}` : st.done ? ['จุดยอด 8 จุด สัน 12 เส้น', `สัน 12 เส้น · ยาว ${L} หน่วย 4 เส้น`, '6 หน้า ทุกหน้าเป็นสี่เหลี่ยมมุมฉาก'][lv] : ST[st.step][0], hint: st => !st.ready ? (lv === 2 ? 'แตะหน้าบน หน้าซ้าย หน้าขวา' : 'จุด/เส้นประด้านหลังก็นับด้วย') : ST[st.step][3],
      draw(st) { let s = k5Bg({ gem: false }) + k5vLeft(); const J = k5J(st), P = p => k5vP(o, ...p), last = st.on[st.on.length - 1];
        if (lv === 2) s += k5vBox(o, L, W, H, { tap: st.ready ? '' : 'f', fc: { t: st.on.includes('t') ? FC.t : '#EEF3FA', r: st.on.includes('r') ? FC.r : '#E3ECF7', l: st.on.includes('l') ? FC.l : '#D9E4F2' }, hid: true, st: '#3E5F8A' });
        else s += k5vBox(o, L, W, H, { fill: '#E6EEF8', st: '#3E5F8A', sw: 2 });
        if (lv === 1) ED.forEach((e, q) => { const a = P(e[0]), b = P(e[1]), on = st.on.includes(q); s += `<g${on || st.ready ? '' : ` data-t="e${q}" class="ad1-tap"`}><path d="M${k5vPt([a, b])}" stroke="transparent" stroke-width="18"/><path class="${on && q === last && J ? 'k5-pop' : ''}" d="M${k5vPt([a, b])}" stroke="${on ? DC[dir(e)] : '#3E5F8A'}" stroke-width="${on ? 5 : 2.4}" stroke-dasharray="${hidE(e) ? '6 4' : ''}"/></g>`; });
        if (lv === 0) { s += [[0, 0, 0]].map(h0 => [[L, 0, 0], [0, W, 0], [0, 0, H]].map(b => `<path d="M${k5vPt([P(h0), P(b)])}" stroke="#3E5F8A" stroke-width="1.8" stroke-dasharray="5 4"/>`).join('')).join('');
          VT.forEach((v, q) => { const p = P(v), on = st.on.includes(q), nth = st.on.indexOf(q) + 1; s += `<g${on || st.ready ? '' : ` data-t="v${q}" class="ad1-tap"`}><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="16" fill="transparent"/><circle class="${on && q === last && J ? 'k5-pop' : ''}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${on ? 11 : 7}" fill="${on ? '#1E9C70' : hidV(v) ? '#fff' : '#E5487A'}" stroke="${on ? '#fff' : '#E5487A'}" stroke-width="2.4" stroke-dasharray="${hidV(v) && !on ? '3 2' : ''}"/>${on ? ad1T(p[0], p[1] + 4.5, nth, { s: 12, c: '#fff', th: 1 }) : ''}</g>`; }); }
        if (lv === 2) st.on.forEach(f => { const c = { t: [L / 2, W / 2, H], r: [L, W / 2, H / 2], l: [L / 2, W, H / 2] }[f], p = P(c); s += `<g pointer-events="none" class="${f === last && J ? 'k5-pop' : ''}">${qzTag(p[0], p[1], '+ ตรงข้าม', { s: 11, f: '#fff', st: '#5B3FB8', c: '#5B3FB8', w: 74, th: 1 })}</g>`; });
        const cnt = lv === 2 ? st.on.length * 2 : st.on.length;
        s += k5vPanel([['นับจุดยอด', 'นับสัน', 'นับหน้า'][lv], lv === 2 ? `มองเห็น ${st.on.length} หน้า` : `นับได้ ${cnt} ${unit}`, lv === 2 ? `รวมตรงข้าม = ${cnt}` : '', ...(lv === 1 ? ['สีเหลือง: ยาว', 'สีฟ้า: กว้าง', 'สีเขียว: สูง'] : lv === 2 ? ['', 'หน้าที่อยู่ตรงข้าม', 'เท่ากันทุกประการ'] : ['', 'จุดขาวเส้นประ', 'คือจุดด้านหลัง'])], { c: [0, '#1E9C70', '#1E9C70', lv === 1 ? DC[0] : '#8E86B5', lv === 1 ? DC[1] : '#8E86B5', lv === 1 ? DC[2] : '#8E86B5'] });
        return s; },
      tap(id, st) { if (st.ready) return; const v = lv === 2 ? id.slice(1) : +id.slice(1); if (st.on.includes(v)) return; st.on.push(v); k5Mk(st); sfx.pop && sfx.pop(Math.min(12, st.on.length + 2)); if (st.on.length === N) st.ready = true; },
      key: st => lv === 2 ? 'f' + ['t', 'r', 'l'].find(f => !st.on.includes(f)) : (lv === 1 ? 'e' : 'v') + range(0, N - 1).find(q => !st.on.includes(q)), solve(st) { st.on = lv === 2 ? ['t', 'r', 'l'] : range(0, N - 1); st.ready = true; },
      steps: ST.map(([, a, w]) => k5vO(a, w)), dots: () => [], doneMsg: () => 'ถูกต้อง! ทรงสี่เหลี่ยมมุมฉากมีจุดยอด 8 สัน 12 หน้า 6' }; },

  /* 664 ต่อลูกบาศก์บนกระดาษจุดไอโซเมตริก */
  c5vIso: (_i, _b, _m, r) => { const lv = r.lv || 0; let l = 3, w = 2, h = 2; for (let t = 0; t < 50; t++) { l = rnd(2, 4); w = rnd(1, 3); h = rnd(1, 3); if (l * w * h >= 6 && !(l === 1 && w === 1)) break; }
    const s0 = 25, o = { s: s0, x: 212 - (l - w) * K5V_C * s0 / 2, y: 200 - ((l + w) * .5 - h) * s0 / 2 + 8 }, AX = { pl: 'ยาว', pw: 'กว้าง', ph: 'สูง' };
    return { ready: false, init(st) { st.L = 1; st.W = 1; st.H = 1; st.ax = ''; },
      ask: st => !st.ready ? (lv === 2 ? 'ต่อลูกบาศก์ให้เหมือนรูปในกรอบ — กด + ยาว / + กว้าง / + สูง' : `ต่อทรงสี่เหลี่ยมมุมฉาก ยาว ${l} กว้าง ${w} สูง ${h} — กด + ทีละด้าน`) : st.done ? `ใช้ลูกบาศก์ ${l * w * h} ก้อน` : st.step === 0 ? 'ใช้ลูกบาศก์ทั้งหมดกี่ก้อน' : 'ถ้าซ้อนเพิ่มอีก 1 ชั้น จะมีลูกบาศก์ทั้งหมดกี่ก้อน',
      hint: st => !st.ready ? (st.L < l ? 'ยังยาวไม่พอ' : st.W < w ? 'ยังกว้างไม่พอ' : 'ยังสูงไม่พอ') : st.step === 0 ? `ชั้นละ ${l} × ${w} = ${l * w} ก้อน มี ${h} ชั้น` : `${l * w} × ${h + 1}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5vLeft(); const J = k5J(st);
        for (let u = -8; u <= 8; u++) for (let v = -12; v <= 16; v++) { if ((u + v) % 2) continue; const x = o.x + u * K5V_C * s0, y = o.y + v * s0 / 2; if (x > 40 && x < 384 && y > 72 && y < 306) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.9" fill="#C9BFE6"/>`; }
        const A = []; for (let i = 0; i < st.L; i++) for (let j = 0; j < st.W; j++) for (let k = 0; k < st.H; k++) { const nw = J && ((st.ax === 'pl' && i === st.L - 1) || (st.ax === 'pw' && j === st.W - 1) || (st.ax === 'ph' && k === st.H - 1)); A.push({ i, j, k, c: st.ready ? '#7EDDB8' : '#8EC5FA', cls: nw ? 'k5-in' : '' }); }
        s += k5vCubes(o, A);
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF');
        if (lv === 2) { const o2 = k5vFit(l, w, h, { x: 420, y: 92, w: 154, h: 96, max: 16 }), T = []; for (let i = 0; i < l; i++) for (let j = 0; j < w; j++) for (let k = 0; k < h; k++) T.push({ i, j, k, c: '#FFD27A' }); s += k5Line(497, 84, 'ทำให้เหมือนรูปนี้', 13.5, '#5B3FB8') + k5vCubes(o2, T); }
        else s += k5Line(497, 92, 'ต้องการ', 15, '#5B3FB8') + k5Line(497, 124, `ยาว ${l} กว้าง ${w}`, 15) + k5Line(497, 152, `สูง ${h}`, 15);
        s += k5Line(497, 212, `ตอนนี้ ${st.L} × ${st.W} × ${st.H}`, 14.5, st.ready ? '#1E9C70' : '#2F6FB0');
        if (!st.ready) ['pl', 'pw', 'ph'].forEach((id, q) => { s += bvlBtn(id, 412 + q * 60, 232, 54, 66, '+' + AX[id], ['#E5A92E', '#2F7BC0', '#1E9C70'][q], 14); });
        else s += k5Line(497, 256, `ครบแล้ว ${st.L * st.W * st.H} ก้อน`, 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const want = { pl: l, pw: w, ph: h }[id], key = { pl: 'L', pw: 'W', ph: 'H' }[id]; if (st[key] >= want) return { bad: `${AX[id]}ครบ ${want} แล้ว เพิ่มอีกจะเกิน` }; st[key]++; st.ax = id; k5Mk(st); sfx.pop && sfx.pop(st.L + st.W + st.H); if (st.L === l && st.W === w && st.H === h) st.ready = true; },
      key: st => st.L < l ? 'pl' : st.W < w ? 'pw' : 'ph', solve(st) { st.L = l; st.W = w; st.H = h; st.ready = true; },
      steps: [k5vO(l * w * h, [l + w + h, l * w, l * w * h + l, l * w * (h - 1) || l * h + 1, 2 * (l * w + w * h + l * h)]), k5vO(l * w * (h + 1), [l * w * h + 1, l * w * h, l * w * (h + 2), (l + 1) * w * h])], dots: () => [], doneMsg: () => `ถูกต้อง! ${l} × ${w} × ${h} = ${l * w * h} ก้อน` }; },

  /* 665 นับลูกบาศก์ทีละชั้น */
  c5vCount: (_i, _b, _m, r) => { const lv = r.lv || 0; let L, W, Hm;
    if (lv === 0) { L = rnd(3, 4); W = rnd(2, 3); const H = rnd(2, 3); Hm = (i, j) => H; }
    else if (lv === 1) { L = rnd(3, 4); W = rnd(1, 2); const H = L; Hm = (i, j) => H - i; }
    else { L = 3; W = 3; const g = []; for (let i = 0; i < 3; i++) { g.push([]); for (let j = 0; j < 3; j++) { const up = Math.min(i ? g[i - 1][j] : 4, j ? g[i][j - 1] : 4); g[i].push(Math.max(1, up - (i + j === 0 ? 0 : rnd(0, 1)))); } } Hm = (i, j) => g[i][j]; }
    const K = Math.max(...range(0, L - 1).map(i => Math.max(...range(0, W - 1).map(j => Hm(i, j))))), C = range(0, K - 1).map(k => { let c = 0; for (let i = 0; i < L; i++) for (let j = 0; j < W; j++) if (Hm(i, j) > k) c++; return c; }), T = C.reduce((a, b) => a + b, 0);
    const o = k5vFit(L, W, K, { x: 118, y: 76, w: 262, h: 228, max: 34 }), LC = ['#8EC5FA', '#FFB38A', '#7EDDB8', '#C4B5FD'];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `นับลูกบาศก์ทีละชั้น — แตะป้ายชั้นจากล่างขึ้นบน (${st.k}/${K})` : st.done ? `ปริมาตร ${T} ลูกบาศก์หน่วย` : 'รวมทั้งหมดกี่ลูกบาศก์หน่วย',
      hint: st => !st.ready ? `แตะป้าย “ชั้น ${st.k + 1}”` : C.join(' + '),
      draw(st) { let s = k5Bg({ gem: false }) + k5vLeft(); const J = k5J(st), A = [];
        for (let i = 0; i < L; i++) for (let j = 0; j < W; j++) for (let k = 0; k < Hm(i, j); k++) A.push({ i, j, k, c: k < st.k ? LC[k % 4] : '#E3E8F2', cls: J && k === st.k - 1 ? 'k5-pop' : '' });
        s += k5vCubes(o, A);
        for (let k = 0; k < K; k++) { const p = k5vP(o, 0, W, k + .5), on = k < st.k; s += `<path d="M${(p[0] - 30).toFixed(1)} ${p[1].toFixed(1)} H${(p[0] - 4).toFixed(1)}" stroke="#B5A8D8" stroke-width="1.5" stroke-dasharray="3 3"/><g${on || st.ready ? '' : ` data-t="k${k}" class="ad1-tap"`}>${qzTag(Math.max(66, p[0] - 58), p[1], on ? `${C[k]} ก้อน` : `ชั้น ${k + 1}`, { s: 12, f: on ? LC[k % 4] : '#fff', st: on ? k5vSh(LC[k % 4], -.4) : '#8E7CF0', c: on ? '#1C2B4A' : '#5B3FB8', w: 62, th: 1 })}</g>`; }
        s += k5vPanel(['นับทีละชั้น', ...C.slice(0, st.k).map((c, k) => `ชั้น ${k + 1}: ${c} ก้อน`), ...(st.ready ? [`รวม ${st.done ? T : '?'} ก้อน`] : [])], { c: [0, ...C.map((_, k) => k5vSh(LC[k % 4], -.45)), '#1E9C70'] });
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (k !== st.k) return { bad: `เริ่มนับจากชั้นล่างขึ้นไป — ชั้นต่อไปคือชั้น ${st.k + 1}` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 3); if (st.k === K) st.ready = true; },
      key: st => 'k' + st.k, solve(st) { st.k = K; st.ready = true; },
      steps: [k5vO(T, [T - C[K - 1], T + C[0], L * W * K, T - 1, T + 2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${C.join(' + ')} = ${T} ลูกบาศก์หน่วย` }; },

  /* 666 เติมทีละชั้น → ปริมาตร */
  c5vVol: (_i, _b, _m, r) => { const lv = r.lv || 0, L = rnd(3, 5), W = rnd(2, 3), H = rnd(2, 4), V = L * W * H, o = k5vFit(L, W, H, { x: 46, y: 84, w: 330, h: 212, max: 34 });
    return { ready: false, init(st) { st.n = 0; },
      ask: st => !st.ready ? (lv === 2 ? `กล่องฐานกว้าง ${W} ยาว ${L} ซม. ใส่ลูกบาศก์ 1 ลบ.ซม. ได้ ${V} ก้อนพอดี — กดเติมทีละชั้นจนครบ ${V} ก้อน` : `เติมลูกบาศก์ 1 ลบ.ซม. ทีละชั้นจนเต็มกล่อง (${st.n}/${H} ชั้น)`) : st.done ? (lv === 2 ? `กล่องสูง ${H} ซม.` : `ปริมาตร ${V} ลบ.ซม.`) : lv === 2 ? 'กล่องสูงกี่เซนติเมตร' : st.step === 0 ? 'ปริมาตรของกล่องกี่ลูกบาศก์เซนติเมตร' : 'ปริมาตรทรงสี่เหลี่ยมมุมฉากหาได้จากข้อใด',
      hint: st => !st.ready ? `ชั้นละ ${L} × ${W} = ${L * W} ก้อน` : lv === 2 ? `${V} ÷ (${W} × ${L})` : st.step === 0 ? `${L * W} × ${H}` : 'จำนวนก้อนต่อชั้น × จำนวนชั้น',
      draw(st) { let s = k5Bg({ gem: false }) + k5vLeft(); const J = k5J(st), A = [], show = lv === 2 && !st.ready ? H + 1 : H;
        for (let i = 0; i < L; i++) for (let j = 0; j < W; j++) for (let k = 0; k < st.n; k++) A.push({ i, j, k, c: ['#8EC5FA', '#FFB38A', '#7EDDB8', '#C4B5FD'][k % 4], cls: J && k === st.n - 1 ? 'k5-in' : '' });
        s += k5vBox(o, L, W, lv === 2 && !st.ready ? 0 : H, { op: 0, st: '#9AA9C8', sw: 1.6, skip: [], hid: true }).replace(/fill-opacity="0"/g, 'fill-opacity="0" stroke-dasharray="4 3"') + k5vCubes(o, A);
        s += k5vLab(o, [0, W, 0], [L, W, 0], `ยาว ${L}`, -24, 16) + k5vLab(o, [L, 0, 0], [L, W, 0], `กว้าง ${W}`, 30, 16) + (lv === 2 && !st.ready ? '' : k5vLab(o, [L, 0, 0], [L, 0, H], `สูง ${H}`, 36, 0));
        s += k5vPanel(['หน่วย: ซม.', `ชั้นละ ${L * W} ก้อน`, `เติมแล้ว ${st.n} ชั้น`, `= ${L * W * st.n} ก้อน`], { c: [0, '#2F6FB0', '#2B2550', '#1E9C70'] });
        if (!st.ready) s += bvlBtn('add', 418, 222, 158, 72, 'เติม 1 ชั้น', '#7B5CD6', 18) + (lv === 2 ? ad1T(497, 212, `เป้าหมาย ${V} ก้อน`, { s: 13, c: '#C2185B', th: 1 }) : '');
        else s += k5Line(497, 250, lv === 2 ? `ครบ ${V} ก้อน!` : 'เต็มกล่องแล้ว!', 16, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; st.n++; k5Mk(st); sfx.pop && sfx.pop(st.n + 3); if (st.n === H) st.ready = true; },
      key: () => 'add', solve(st) { st.n = H; st.ready = true; },
      steps: lv === 2 ? [k5vO(H, [H + 1, V - L * W, L * W, H + 2])] : [k5vO(V, [L * W, L + W + H, V + L * W, 2 * (L * W + W * H + L * H)]), k5vO('กว้าง × ยาว × สูง', ['กว้าง + ยาว + สูง', 'กว้าง × ยาว', '2 × (กว้าง + ยาว)'])], dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ${V} ÷ ${L * W} = ${H} ซม.` : `ถูกต้อง! ${W} × ${L} × ${H} = ${V} ลบ.ซม.` }; },

  /* 667 ตู้ปลา: ความจุ */
  c5vCap: (_i, _b, _m, r) => { const lv = r.lv || 0; let L = 40, W = 25, H = 30, h2 = 20;
    for (let t = 0; t < 200; t++) { L = pick([30, 40, 50, 60]); W = pick([20, 25, 30]); H = pick([20, 30, 40]); h2 = pick([10, 15, 20, 25, 30]); if ((L * W * H) % 1000 === 0 && h2 < H && (L * W * h2) % 1000 === 0) break; }
    const wl = lv === 2 ? h2 : H, cm3 = L * W * wl, lit = cm3 / 1000, o = k5vFit(L / 10, W / 10, H / 10, { x: 52, y: 92, w: 300, h: 204, max: 44 }), l = L / 10, w = W / 10, h = H / 10;
    return { ready: false, init(st) { st.f = false; },
      ask: st => !st.f ? (lv === 2 ? `ตู้ปลาวัดภายใน กว้าง ${W} ยาว ${L} สูง ${H} ซม. — เปิดน้ำให้สูง ${h2} ซม.` : `ตู้ปลาวัดภายใน กว้าง ${W} ยาว ${L} สูง ${H} ซม. — เปิดน้ำเติมให้เต็มตู้`) : st.done ? `${fmt(cm3)} ลบ.ซม. = ${lit} ลิตร` : st.step === 0 ? `${lv === 2 ? 'น้ำในตู้' : 'ความจุของตู้'}กี่ลูกบาศก์เซนติเมตร` : `${fmt(cm3)} ลบ.ซม. เท่ากับกี่ลิตร`,
      hint: st => !st.f ? 'กดปุ่มเปิดน้ำ' : st.step === 0 ? `${W} × ${L} × ${wl}` : '1 ลิตร = 1,000 ลบ.ซม. → หารด้วย 1,000',
      draw(st) { let s = k5Bg({ gem: false }) + k5vLeft(); const J = k5J(st);
        s += k5vBox(o, l, w, h, { op: .22, fill: '#BFE3F5', st: '#5B8DB8', hid: true, skip: ['t'] });
        if (st.f) s += k5vBox(o, l, w, wl / 10, { op: .7, fill: '#5DB8E8', st: '#2F7BC0', sw: 1.6, cls: J ? 'k5-grow' : '' }) + (J ? `<path class="k5-fade" d="M${k5vPt([[k5vP(o, l / 2, w / 2, 0)[0], 70], [k5vP(o, l / 2, w / 2, 0)[0], k5vP(o, l / 2, w / 2, wl / 10)[1]]])}" stroke="#5DB8E8" stroke-width="7" stroke-linecap="round"/>` : '');
        const top = [[0, 0, h], [l, 0, h], [l, w, h], [0, w, h]].map(p => k5vP(o, ...p)); s += `<path d="M${k5vPt(top)}Z" fill="none" stroke="#5B8DB8" stroke-width="2.2"/>`;
        s += k5vDims(o, l, w, h, `${L} ซม.`, `${W} ซม.`, `${H} ซม.`);
        if (st.f && lv === 2) s += k5vLab(o, [0, w, 0], [0, w, wl / 10], `น้ำ ${h2}`, -30, 0, '#2F7BC0');
        s += k5vPanel(['ขนาดภายใน', `กว้าง × ยาว × ${lv === 2 ? 'สูงของน้ำ' : 'สูง'}`, st.f ? `${W} × ${L} × ${wl}` : '', st.f && (st.step > 0 || st.done) ? `= ${fmt(cm3)} ลบ.ซม.` : '', '1 ลิตร = 1,000 ลบ.ซม.'], { c: [0, '#2F6FB0', '#2B2550', '#1E9C70', '#C2185B'] });
        if (!st.f) s += bvlBtn('w', 418, 228, 158, 68, 'เปิดน้ำ', '#2F9BD6', 19);
        return s; },
      tap(id, st) { if (st.f) return; st.f = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: () => 'w', solve(st) { st.f = true; st.ready = true; },
      steps: [k5vO(fmt(cm3), [fmt(L * W), fmt(L + W + wl), fmt(cm3 * 10), fmt(L * W * H === cm3 ? L * W * (H + 10) : L * W * H)]), k5vO(lit, [cm3 / 100, cm3 / 10, lit * 10, lit + 1])], dots: () => [], doneMsg: () => `ถูกต้อง! ${W} × ${L} × ${wl} = ${fmt(cm3)} ลบ.ซม. = ${lit} ลิตร` }; },

  /* 668 ความจุภายใน (หักความหนา) */
  c5vInner: (_i, _b, _m, r) => { const lv = r.lv || 0, t = lv === 0 ? 1 : pick([1, 2]), lid = lv === 2, iL = pick([20, 25, 30, 40]), iW = pick([10, 15, 20]), iH = pick([10, 15, 20]), oL = iL + 2 * t, oW = iW + 2 * t, oH = iH + (lid ? 2 : 1) * t, V = iL * iW * iH;
    const ROW = [['ยาว', oL, 2], ['กว้าง', oW, 2], ['สูง', oH, lid ? 2 : 1]], o = k5vFit(oL / 10, oW / 10, oH / 10, { x: 44, y: 96, w: 190, h: 170, max: 44 }) /* v434: เว้นที่ให้ป้ายความยาวไม่ทับคำบรรยาย/ไม่ล้นกรอบ */, l = oL / 10, w = oW / 10, h = oH / 10, tt = t / 10;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `กล่อง${lid ? 'มีฝาปิด' : 'ไม่มีฝา'} หนา ${t} ซม. — ด้าน${ROW[st.k][0]}ภายในต้องลบความหนาออกเท่าไร` : st.done ? `ความจุ ${fmt(V)} ลบ.ซม.` : 'ความจุภายในกี่ลูกบาศก์เซนติเมตร',
      hint: st => !st.ready ? (st.k < 2 ? `ผนังมีทั้งสองข้าง (${t} + ${t})` : lid ? 'มีทั้งก้นกล่องและฝา' : 'ไม่มีฝา มีแค่ก้นกล่องด้านล่าง') : `${iW} × ${iL} × ${iH}`,
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="250" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>`; const J = k5J(st), P = (i, j, k) => k5vP(o, i, j, k);
        s += k5vBox(o, l, w, h, { fill: '#E7C9A0', st: '#8A5A1E' });
        const inner = [[tt, tt, h], [l - tt, tt, h], [l - tt, w - tt, h], [tt, w - tt, h]].map(p => P(...p)); s += `<path d="M${k5vPt(inner)}Z" fill="${lid ? '#E7C9A0' : '#6B4A24'}" stroke="#8A5A1E" stroke-width="1.6"/>`;
        if (lid) { const o2 = { ...o, y: o.y - 26 }; s += k5vBox(o2, l, w, h + tt * 0, { fill: '#F0D9B5', st: '#8A5A1E', k0: h - tt * 1.4, sw: 1.8 }); s += ad1T(...k5vP(o2, l / 2, 0, h + .3), 'ฝาปิด', { s: 12, c: '#8A5A1E', th: 1 }); }
        s += k5vLab(o, [0, w, 0], [l, w, 0], `${oL}`, -20, 16, '#8A5A1E') + k5vLab(o, [l, 0, 0], [l, w, 0], `${oW}`, 22, 16, '#8A5A1E') + k5vLab(o, [l, 0, 0], [l, 0, h], `${oH}`, 26, 0, '#8A5A1E') + ad1T(155, 306, `วัดภายนอก (ซม.) · หนา ${t} ซม.`, { s: 12, c: '#8A5A1E', th: 1 });
        s += k5Card(290, 62, 300, 252, '#C9B4F2', '#FBF8FF') + k5Line(440, 88, 'ขนาดภายใน (ซม.)', 15, '#5B3FB8');
        ROW.forEach(([nm, ov, m], q) => { const y = 106 + q * 66, dn = q < st.k; s += k5Line(368, y + 26, `${nm} ${ov}`, 15, '#2B2550');
          if (dn) s += `<g class="${J && q === st.k - 1 ? 'k5-pop' : ''}">${k5Line(505, y + 26, `${ov} − ${m * t} = ${ov - m * t}`, 15, '#1E9C70')}</g>`;
          else if (q === st.k && !st.ready) s += bvlBtn(`r${q}a`, 426, y + 6, 76, 44, `− ${t}`, '#E5A92E', 16) + bvlBtn(`r${q}b`, 508, y + 6, 76, 44, `− ${2 * t}`, '#2F7BC0', 16);
          else s += k5Line(505, y + 26, '?', 15, '#B5A8D8'); });
        if (st.ready) s += k5Line(440, 300, `${iW} × ${iL} × ${iH} = ${st.done ? fmt(V) : '?'}`, 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const q = +id[1], m = id[2] === 'a' ? 1 : 2; if (q !== st.k) return; if (m !== ROW[q][2]) return { bad: q < 2 ? `ด้าน${ROW[q][0]}มีผนังสองข้าง ต้องลบ ${t} + ${t} = ${2 * t}` : lid ? `มีก้นกล่องและฝาปิด ต้องลบ ${t} + ${t} = ${2 * t}` : `ไม่มีฝา มีแค่ก้นกล่อง ลบ ${t} เดียว` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === 3) st.ready = true; },
      key: st => `r${st.k}${ROW[st.k][2] === 1 ? 'a' : 'b'}`, solve(st) { st.k = 3; st.ready = true; },
      steps: [k5vO(fmt(V), [fmt(oL * oW * oH), fmt(iL * iW * (oH - (lid ? 0 : t))), fmt((oL - t) * (oW - t) * (oH - t)), fmt(iL * iW * (iH + t))])], dots: () => [], doneMsg: () => `ถูกต้อง! ${iW} × ${iL} × ${iH} = ${fmt(V)} ลบ.ซม.` }; },

  /* 669 เครื่องแปลงหน่วย */
  c5vUnit: (_i, _b, _m, r) => { const lv = r.lv || 0, x = lv === 1 ? pick([1500, 2000, 2500, 3000, 4000, 5000, 6000, 7500]) : pick([2, 3, 4, 5, 6, 1.5, 2.5]), mul = lv !== 1, y = mul ? x * 1000 : x / 1000;
    const U = [['ลิตร', 'ลบ.ซม.'], ['ลบ.ซม.', 'ลิตร'], ['ลบ.ม.', 'ลิตร']][lv], X = lv === 1 ? fmt(x) : k5eT(x), Y = mul ? fmt(y) : k5eT(y);
    const S2 = [['= ? มิลลิลิตร', fmt(x * 1000), [k5eT(x), fmt(x * 100), fmt(x * 10000)], '1 ลิตร = 1,000 มิลลิลิตร'], ['เท่ากับกี่มิลลิลิตร', fmt(x), [k5eT(x / 1000), fmt(x * 1000), fmt(x / 10)], '1 ลบ.ซม. = 1 มิลลิลิตร'], ['= ? ลบ.ซม.', fmt(x * 1000000), [fmt(x * 1000), fmt(x * 100000), fmt(x * 10000)], '1 ลบ.ม. = 1,000,000 ลบ.ซม.']][lv];
    return { ready: false, init(st) { st.u = false; },
      ask: st => !st.u ? `แปลง ${X} ${U[0]} เป็น${U[1]} — กดปุ่มที่ถูกต้อง` : st.done ? `${X} ${U[0]} = ${Y} ${U[1]}` : st.step === 0 ? `${X} ${U[0]} เท่ากับกี่${U[1]}` : `${X} ${U[0]} ${S2[0]}`,
      hint: st => !st.u ? (lv === 2 ? '1 ลบ.ม. = 1,000 ลิตร หน่วยใหญ่ → หน่วยเล็ก ต้องคูณ' : lv === 1 ? 'หน่วยเล็ก (ลบ.ซม.) → หน่วยใหญ่ (ลิตร) ต้องหาร' : 'หน่วยใหญ่ (ลิตร) → หน่วยเล็ก (ลบ.ซม.) ต้องคูณ') : st.step === 0 ? `${X} ${mul ? '×' : '÷'} 1,000` : S2[3],
      draw(st) { let s = k5Bg({ gem: false }) + `<rect x="30" y="62" width="250" height="252" rx="14" fill="#fff" stroke="#DCD2EE" stroke-width="2"/>`; const J = k5J(st), n = lv === 2 ? 10 : 10, o = k5vFit(n, n, n, { x: 50, y: 84, w: 210, h: 170, max: 40 }), P = (i, j, k) => k5vP(o, i, j, k);
        s += k5vBox(o, n, n, n, { fill: lv === 2 ? '#C4B5FD' : '#8EC5FA', st: lv === 2 ? '#5B3FB8' : '#2F6FB0' });
        for (let q = 1; q < n; q++) s += [[[q, 0, n], [q, n, n]], [[0, q, n], [n, q, n]], [[n, 0, q], [n, n, q]], [[n, q, 0], [n, q, n]], [[0, n, q], [n, n, q]], [[q, n, 0], [q, n, n]]].map(([a, b]) => `<path d="M${k5vPt([P(...a), P(...b)])}" stroke="#fff" stroke-width=".8" opacity=".8"/>`).join('');
        s += ad1T(155, 278, lv === 2 ? '1 ลบ.ม. = 1,000 ลิตร' : '10 × 10 × 10 ซม.', { s: 14, c: '#2B2550', th: 1 }) + ad1T(155, 300, lv === 2 ? 'ลูกบาศก์ยาวด้านละ 1 ม.' : '1 ลิตร = 1,000 ลบ.ซม.', { s: 13, c: '#C2185B', th: 1 });
        s += k5Card(290, 62, 300, 252, '#C9B4F2', '#FBF8FF') + qzTag(440, 100, `${X} ${U[0]}`, { s: 18, f: '#FFF6D6', st: '#E5A92E', c: '#7A5A08', w: 180 }) + `<path d="M440 122 V146" stroke="#8E7CF0" stroke-width="3"/><path d="M432 140 L440 150 L448 140" fill="none" stroke="#8E7CF0" stroke-width="3"/>`;
        if (!st.u) s += bvlBtn('m', 306, 160, 132, 64, '× 1,000', '#1E9C70', 20) + bvlBtn('d', 446, 160, 132, 64, '÷ 1,000', '#E5487A', 20);
        else s += `<g class="${J ? 'k5-pop' : ''}">${qzTag(440, 190, mul ? '× 1,000' : '÷ 1,000', { s: 18, ...QZ_GRN, w: 140 })}</g>`;
        s += `<path d="M440 232 V254" stroke="#8E7CF0" stroke-width="3"/><path d="M432 248 L440 258 L448 248" fill="none" stroke="#8E7CF0" stroke-width="3"/>` + qzTag(440, 282, st.u && (st.step > 0 || st.done) ? `${Y} ${U[1]}` : `? ${U[1]}`, { s: 18, f: '#EAF4FF', st: '#2F7BC0', c: '#1F4E8A', w: 200 });
        return s; },
      tap(id, st) { if (st.u) return; if ((id === 'm') !== mul) return { bad: mul ? `${U[0]}เป็นหน่วยใหญ่กว่า แปลงเป็นหน่วยเล็กต้องคูณ 1,000` : 'ลบ.ซม. เป็นหน่วยเล็ก แปลงเป็นลิตร (หน่วยใหญ่) ต้องหาร 1,000' }; st.u = true; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => mul ? 'm' : 'd', solve(st) { st.u = true; st.ready = true; },
      steps: [k5vO(Y, mul ? [k5eT(x / 1000), fmt(x * 100), fmt(x * 10000)] : [fmt(x * 1000), k5eT(x / 100), k5eT(x / 10)]), k5vO(S2[1], S2[2])], dots: () => [], doneMsg: () => `ถูกต้อง! ${X} ${U[0]} = ${Y} ${U[1]}` }; },

  /* 670 จัดลูกบาศก์ลงกล่อง */
  c5vPack: (_i, _b, _m, r) => { const lv = r.lv || 0, a = [2, 5, 3][lv], nL = rnd(2, 4), nW = rnd(1, 3), nH = rnd(1, 3), L = nL * a, W = nW * a, H = nH * a, N = nL * nW * nH, o = k5vFit(nL, nW, nH, { x: 50, y: 90, w: 320, h: 200, max: 46 });
    const AX = { pL: ['ยาว', L, nL], pW: ['กว้าง', W, nW], pH: ['สูง', H, nH] };
    return { ready: false, init(st) { st.d = []; },
      ask: st => !st.ready ? `กล่องวัดภายใน ยาว ${L} กว้าง ${W} สูง ${H} ซม. ใส่ลูกบาศก์ยาวด้านละ ${a} ซม. — กดเรียงทีละด้าน` : st.done ? `ใส่ได้ ${N} ก้อน` : st.step === 0 ? 'ใส่ลูกบาศก์ได้เต็มพอดีกี่ก้อน' : `ลูกบาศก์ 1 ก้อนมีปริมาตรกี่ลูกบาศก์เซนติเมตร`,
      hint: st => !st.ready ? 'กดปุ่มที่ยังไม่ได้กด' : st.step === 0 ? `${nL} × ${nW} × ${nH}` : `${a} × ${a} × ${a}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5vLeft(); const J = k5J(st), A = [], last = st.d[st.d.length - 1], has = k => st.d.includes(k), C = '#FFB38A';
        if (st.ready) { for (let i = 0; i < nL; i++) for (let j = 0; j < nW; j++) for (let k = 0; k < nH; k++) A.push({ i, j, k, c: C, cls: J ? 'k5-in' : '' }); }
        else { const add = (i, j, k, key) => { if (!A.some(c => c.i === i && c.j === j && c.k === k)) A.push({ i, j, k, c: { pL: '#FFD27A', pW: '#8EC5FA', pH: '#7EDDB8' }[key], cls: J && key === last ? 'k5-in' : '' }); };
          if (has('pL')) for (let i = 0; i < nL; i++) add(i, nW - 1, 0, 'pL'); if (has('pW')) for (let j = 0; j < nW; j++) add(nL - 1, j, 0, 'pW'); if (has('pH')) for (let k = 0; k < nH; k++) add(nL - 1, nW - 1, k, 'pH'); }
        s += k5vBox(o, nL, nW, nH, { op: .12, fill: '#B8C7E0', st: '#7D8FB3', hid: true, sw: 1.8 }) + k5vCubes(o, A);
        s += k5vLab(o, [0, nW, 0], [nL, nW, 0], `${L} ซม.`, -26, 16) + k5vLab(o, [nL, 0, 0], [nL, nW, 0], `${W} ซม.`, 30, 16) + k5vLab(o, [nL, 0, 0], [nL, 0, nH], `${H} ซม.`, 38, 0);
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 88, `ก้อนละ ${a} ซม.`, 15, '#5B3FB8');
        ['pL', 'pW', 'pH'].forEach((k, q) => { const y = 104 + q * 64, [nm, len, cnt] = AX[k]; if (has(k)) s += `<g class="${J && k === last ? 'k5-pop' : ''}">${k5Line(497, y + 22, `${nm} ${len} ÷ ${a}`, 14.5, '#2B2550')}${k5Line(497, y + 46, `= ${cnt} ก้อน`, 15, '#1E9C70')}</g>`; else if (!st.ready) s += bvlBtn(k, 414, y, 166, 54, `เรียงตาม${nm}`, ['#E5A92E', '#2F7BC0', '#1E9C70'][q], 16); });
        return s; },
      tap(id, st) { if (st.ready || st.d.includes(id)) return; st.d.push(id); k5Mk(st); sfx.pop && sfx.pop(st.d.length + 4); if (st.d.length === 3) st.ready = true; },
      key: st => ['pL', 'pW', 'pH'].find(k => !st.d.includes(k)), solve(st) { st.d = ['pL', 'pW', 'pH']; st.ready = true; },
      steps: [k5vO(N, [nL + nW + nH, nL * nW, N * a, L * W * H, N + nH]), k5vO(a * a * a, [a * 3, a * a, a * 6, a * a * a + a])], dots: () => [], doneMsg: () => `ถูกต้อง! ${nL} × ${nW} × ${nH} = ${N} ก้อน` }; },

  /* 671 น้ำสูงขึ้น */
  c5vRise: (_i, _b, _m, r) => { const lv = r.lv || 0; let L = 30, W = 20, d = 3, h1 = 12, X = 3;
    for (let t = 0; t < 300; t++) { L = pick([20, 25, 30, 40, 50]); W = pick([10, 20, 25]); d = rnd(2, 5); h1 = pick([10, 12, 15]); X = L * W * d / 1000; if (lv < 2 || X === Math.round(X * 2) / 2) break; }
    const H = 30, V = L * W * d, o = k5vFit(L / 10, W / 10, H / 10, { x: 56, y: 96, w: 290, h: 198, max: 46 }), l = L / 10, w = W / 10, h = H / 10, hA = (lv === 1 ? h1 + d : h1) / 10, hB = (lv === 1 ? h1 : h1 + d) / 10, lo = Math.min(hA, hB), hi = Math.max(hA, hB), stoneIn = lv === 1;
    const ACT = ['หย่อนหินลงตู้', 'ยกหินขึ้นจากตู้', `เทน้ำ ${k5eT(X)} ลิตร`][lv], ttl = lv === 2 ? 'น้ำที่เทเพิ่ม' : 'หิน';
    return { ready: false, init(st) { st.m = false; },
      ask: st => !st.m ? `ตู้วัดภายในกว้าง ${W} ยาว ${L} ซม. น้ำสูง ${(lv === 1 ? h1 + d : h1)} ซม. — แตะ “${ACT}”` : !st.ready ? `น้ำ${lv === 1 ? 'ลดลง' : 'สูงขึ้น'}${lv === 2 ? '' : ` ${d} ซม.`} — แตะส่วนของน้ำที่${lv === 1 ? 'หายไป' : 'สูงขึ้น'}` : st.done ? (lv === 2 ? `น้ำสูงขึ้น ${d} ซม.` : `หินมีปริมาตร ${fmt(V)} ลบ.ซม.`) : lv === 2 ? 'น้ำสูงขึ้นกี่เซนติเมตร' : 'หินมีปริมาตรกี่ลูกบาศก์เซนติเมตร',
      hint: st => !st.m ? `แตะปุ่ม “${ACT}”` : !st.ready ? 'ชั้นบาง ๆ ระหว่างระดับน้ำเดิมกับระดับใหม่' : lv === 2 ? `${k5eT(X)} ลิตร = ${fmt(V)} ลบ.ซม. → ${fmt(V)} ÷ (${W} × ${L})` : `${W} × ${L} × ${d}`,
      draw(st) { let s = k5Bg({ gem: false }) + k5vLeft(); const J = k5J(st), cur = st.m ? hB : hA;
        s += k5vBox(o, l, w, h, { op: .18, fill: '#BFE3F5', st: '#5B8DB8', hid: true, skip: ['t'] });
        const inS = stoneIn ? !st.m : st.m && lv === 0, sp = k5vP(o, l * .55, w * .5, .55), hy = Math.max(92, k5vP(o, l * .55, w * .5, h)[1] - 40);
        if (inS) s += k5vStone(sp[0], sp[1], J && lv === 0 ? 'k5-fly' : '', `--fx:0px;--fy:${(hy - sp[1]).toFixed(0)}px`);
        s += `<g${!st.ready ? ' data-t="ow" class="ad1-tap"' : ''}>${k5vBox(o, l, w, lo, { op: .72, fill: '#5DB8E8', st: '#2F7BC0', sw: 1.4 })}</g>`;
        if (hi > lo && (st.m || stoneIn)) { const show = st.m ? (lv === 1 ? 'gone' : 'up') : 'pre'; if (show !== 'gone' || st.m) s += `<g${st.m && !st.ready ? ' data-t="sl" class="ad1-tap"' : ''} class="${J && st.m && !st.ready ? 'k5-grow' : ''}">${k5vBox({ ...o }, l, w, hi, { op: st.ready ? .85 : lv === 1 && st.m ? .25 : .6, fill: st.ready ? '#F7A8C8' : '#8FD3F2', st: st.ready ? '#E5487A' : '#2F7BC0', sw: 1.6, k0: lo })}</g>`; else s += k5vBox(o, l, w, hi, { op: .6, fill: '#8FD3F2', st: '#2F7BC0', sw: 1.4, k0: lo }); }
        if ((lv === 0 && !st.m) || (lv === 1 && st.m)) s += `<path d="M${sp[0]} 64 V${hy - 20}" stroke="#4A4F5C" stroke-width="1.5"/>` + k5vStone(sp[0], hy, J && lv === 1 ? 'k5-fly' : '', `--fx:0px;--fy:${(sp[1] - hy).toFixed(0)}px`);
        const top = [[0, 0, h], [l, 0, h], [l, w, h], [0, w, h]].map(p => k5vP(o, ...p)); s += `<path d="M${k5vPt(top)}Z" fill="none" stroke="#5B8DB8" stroke-width="2.2"/>`;
        s += k5vLab(o, [0, w, 0], [l, w, 0], `${L} ซม.`, -26, 16) + k5vLab(o, [l, 0, 0], [l, w, 0], `${W} ซม.`, 30, 16);
        if (st.m) s += k5vLab(o, [l, 0, lo], [l, 0, hi], lv === 2 && !st.done ? '? ซม.' : `${d} ซม.`, 36, 0, '#C2185B');
        s += k5vPanel([ttl === 'หิน' ? 'ปริมาตรหิน' : 'น้ำที่เทเพิ่ม', '= ส่วนที่น้ำ', lv === 1 ? 'ลดลง' : 'สูงขึ้น', st.ready ? `${W} × ${L} × ${lv === 2 ? '?' : d}` : '', ...(lv === 2 ? ['1 ลิตร = 1,000 ลบ.ซม.'] : [])], { c: [0, '#2B2550', '#2B2550', '#C2185B', '#2F6FB0'] });
        if (!st.m) s += bvlBtn('go', 414, 236, 166, 62, ACT, lv === 2 ? '#2F9BD6' : '#7B6A58', 15);
        return s; },
      tap(id, st) { if (st.ready) return; if (!st.m) { if (id !== 'go') return { bad: `ก่อนอื่น แตะปุ่ม “${ACT}”` }; st.m = true; k5Mk(st); sfx.pop && sfx.pop(5); return; } if (id === 'ow') return { bad: 'นี่คือน้ำที่มีอยู่เดิม — ปริมาตรที่ต้องการคือชั้นที่น้ำเปลี่ยนไป' }; if (id !== 'sl') return; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(7); },
      key: st => st.m ? 'sl' : 'go', solve(st) { st.m = true; st.ready = true; },
      steps: [lv === 2 ? k5vO(d, [d + 1, d * 10, Math.max(1, d - 1), d + 2]) : k5vO(fmt(V), [fmt(L * W), fmt(L * W * (h1 + d)), fmt(L * W * h1), fmt(L + W + d)])], dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ${fmt(V)} ÷ ${L * W} = ${d} ซม.` : `ถูกต้อง! ${W} × ${L} × ${d} = ${fmt(V)} ลบ.ซม.` }; },

  /* 672 โจทย์ใช้หน่วย */
  c5vWordU: (_i, _b, _m, r) => { const lv = r.lv || 0, nm = k5Nm();
    if (lv === 0) { let a = 40, b = 30, c = 25, p = 5, V = 30000, n = 6; for (let t = 0; t < 300; t++) { a = pick([30, 40, 50, 60]); b = pick([20, 25, 30]); c = pick([20, 25, 30, 40]); p = pick([2, 3, 5, 10]); V = a * b * c; if (V % 1000 === 0 && (V / 1000) % p === 0 && V / 1000 / p > 1) break; } n = V / 1000 / p;
      return k5fShow({ L: [`ถังวัดภายในกว้าง ${b} ยาว ${a} สูง ${c} ซม. มีน้ำเต็มถัง`, `${nm}ตักออกครั้งละ ${p} ลิตร ตักกี่ครั้งน้ำจึงหมด`], cards: [`${b} × ${a} × ${c} = ${fmt(V)} ลบ.ซม.`, `${fmt(V)} ลบ.ซม. = ${V / 1000} ลิตร`, `ตัก ${V / 1000} ÷ ${p} = ${n} ครั้ง`, 'ตอบ ? ครั้ง'], ans: String(n), aw: [String(V / 1000), String(n * 10), String(n + p)], why: `${V / 1000} ÷ ${p} = ${n}` }); }
    if (lv === 1) { const a = pick([8, 10, 12, 15]), b = pick([4, 5, 6]), c = pick([1, 2]), V = a * b * c; return k5fShow({ L: [`สระน้ำกว้าง ${b} ม. ยาว ${a} ม. ลึก ${c} ม.`, 'ถ้าเติมน้ำเต็มสระ จะได้น้ำกี่ลิตร'], cards: [`ปริมาตร ${b} × ${a} × ${c} = ${V} ลบ.ม.`, '1 ลบ.ม. = 1,000 ลิตร', `${V} × 1,000 = ${fmt(V * 1000)} ลิตร`, 'ตอบ ? ลิตร'], ans: fmt(V * 1000), aw: [String(V), fmt(V * 100), fmt(V * 1000000)], why: `${V} ลบ.ม. = ${fmt(V * 1000)} ลิตร` }); }
    let a = 20, b = 10, c = 10, q = 250, V = 2000, n = 8; for (let t = 0; t < 300; t++) { a = pick([10, 15, 20, 25]); b = pick([8, 10, 12]); c = pick([10, 15, 20]); q = pick([200, 250, 500]); V = a * b * c; if (V % q === 0) break; } n = V / q;
    return k5fShow({ L: [`กล่องน้ำผลไม้วัดภายในกว้าง ${b} ยาว ${a} สูง ${c} ซม. มีน้ำผลไม้เต็ม`, `เทใส่ขวด ขวดละ ${q} มิลลิลิตร ได้กี่ขวด`], cards: [`${b} × ${a} × ${c} = ${fmt(V)} ลบ.ซม.`, `${fmt(V)} ลบ.ซม. = ${fmt(V)} มิลลิลิตร`, `${fmt(V)} ÷ ${q} = ${n} ขวด`, 'ตอบ ? ขวด'], ans: String(n), aw: [String(n * 10), String(n + 2), String(V / 1000 === Math.round(V / 1000) ? V / 1000 : n * 2)], why: `${fmt(V)} ÷ ${q} = ${n}` }); }
});

/* ด่าน 661–672 */
[[661, 'c5v2D3D', 'แยกรูปสองมิติ สามมิติ'], [662, 'c5vPrism', 'หาหน้าตัดปริซึม'], [663, 'c5vBox', 'นับจุดยอด สัน หน้า'], [664, 'c5vIso', 'ต่อลูกบาศก์ไอโซเมตริก'], [665, 'c5vCount', 'นับลูกบาศก์ทีละชั้น'], [666, 'c5vVol', 'เติมชั้นหาปริมาตร'],
  [667, 'c5vCap', 'เติมน้ำตู้ปลา'], [668, 'c5vInner', 'หักความหนากล่อง'], [669, 'c5vUnit', 'เครื่องแปลงหน่วย'], [670, 'c5vPack', 'จัดลูกบาศก์ลงกล่อง'], [671, 'c5vRise', 'น้ำสูงขึ้นเท่าไร'], [672, 'c5vWordU', 'โจทย์ใช้หน่วย']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P5C8.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
