/* =========================================================
   ป.1 บทที่ 9 รูปเรขาคณิต (ด่าน 261–268) — หน้าสอนและเกมเรียงใหม่ (v444 · ผู้ใช้ขอ: ให้เหมือนบทอื่น) · prefix y1d
   ประเด็นละหน้า: ① ดูภาพ (กระดานครู) → ลงมือเอง (คงหน้าทดลองเดิม: ทางลาด แตะรูปทรง ปั๊มหน้าเรียบ นับด้าน–มุม วาดตามแบบ สร้างภาพ หาชุดที่ซ้ำ)
   → ② ทำให้ดู (ดินสอเขียนทีละขั้น) → ③ ลองทำ · วางต่อจาก p1od.js
   ========================================================= */
const y1dS = (v, x, y, s = 60, p) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 64 64">${solidSVG(v, p)}</svg>`;
const y1dF = (v, x, y, s = 56, p, rot = 0, o = {}) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 64 64">${shapeSVG(v, p, { rot, ...o })}</svg>`;
const y1dO = (k, x, y, s = 58) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 64 64">${ART[k] || ''}</svg>`;
const y1dL = (x, y, t, col = H6C.ink, cls = 'r4d-sm') => h6dT(x, y, t, col, cls);
const y1dArrow = (x1, y, x2, col = H6C.fade) => `<path d="M${x1} ${y} H${x2 - 8}" stroke="${col}" stroke-width="2.4"/><path d="M${x2} ${y} l-9 -5 v10 z" fill="${col}"/>`;
/* pattern tokens 'tri.sky' / 'ci.pink.s' (shape.colour[.small]) or a picture key */
const Y1D_SH = { tri: 'tri', sq: 'square', ci: 'circle', el: 'ellipse', re: 'rect' };
const y1dTok = (t, x, y, s = 40) => { const [k, c, sz] = t.split('.'); if (!Y1D_SH[k]) return y1dO(k, x, y, s); const q = sz === 's' ? s * .62 : s, d = (s - q) / 2; return y1dF(Y1D_SH[k], x + d, y + d + (sz === 's' ? d * .6 : 0), q, c); };
const y1dRow = (seq, x = 10, y = 20, gap = 44, s = 40) => seq.map((t, i) => t === '?' ? `<rect x="${x + i * gap + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="8" fill="#FFF4D6" stroke="${H6C.o}" stroke-width="2" stroke-dasharray="5 4"/>` + h6dT(x + i * gap + s / 2, y + s * .7, '?', H6C.o, 'r4d-tx') : y1dTok(t, x + i * gap, y, s)).join('');
const y1dUnit = (a, b, x = 10, y = 20, gap = 44, s = 40, col = H6C.p) => `<rect x="${x + a * gap - 4}" y="${y - 6}" width="${(b - a) * gap + s - gap + 8 + (gap - s)}" height="${s + 12}" rx="10" fill="none" stroke="${col}" stroke-width="2.6"/>`;
/* sides / corners of a shape drawn at (x, y) size s (64-unit outline) */
const Y1D_PTS = { tri: [[32, 8], [58, 54], [6, 54]], square: [[10, 10], [54, 10], [54, 54], [10, 54]] };
const y1dSides = (k, x, y, s, col = H6C.b) => { const P = Y1D_PTS[k].map(([a, b]) => [x + a * s / 64, y + b * s / 64]); return P.map((p, i) => { const q = P[(i + 1) % P.length]; return `<path d="M${a4n(p[0])} ${a4n(p[1])} L${a4n(q[0])} ${a4n(q[1])}" stroke="${col}" stroke-width="4.5" stroke-linecap="round"/>`; }).join(''); };
const y1dCorners = (k, x, y, s, col = H6C.p) => Y1D_PTS[k].map(([a, b]) => `<circle cx="${a4n(x + a * s / 64)}" cy="${a4n(y + b * s / 64)}" r="6" fill="${col}" stroke="#fff" stroke-width="1.6"/>`).join('');
const y1dTriPath = (x, y, s) => { const P = Y1D_PTS.tri.map(([a, b]) => [x + a * s / 64, y + b * s / 64]); return `M${P.map(p => p.map(a4n).join(' ')).join(' L')} Z`; };

const Y1D_TEACH = {
  261: L => [
    h6dB('รูปเรขาคณิตสามมิติ 4 ชนิด', [
      [y1dS('box', 22, 26, 70, 'coral') + y1dL(57, 116, 'ทรงสี่เหลี่ยมมุมฉาก') + y1dS('sphere', 118, 26, 70, 'pink') + y1dL(153, 116, 'ทรงกลม') + y1dS('cyl', 214, 26, 70, 'sky') + y1dL(249, 116, 'ทรงกระบอก') + y1dS('cone', 310, 26, 70, 'mint') + y1dL(345, 116, 'กรวย'), 'รูปเรขาคณิตสามมิติที่เราจะเรียน มี <b>4 ชนิด</b>'],
      [o1dRing(112, 18, 82, 108, H6C.p) + y1dL(153, 150, 'ผิวโค้งทั้งหมด กลิ้งได้ทุกทาง', H6C.p), '<b>ทรงกลม</b> ผิวโค้งทั้งลูก ไม่มีหน้าเรียบ กลิ้งได้ทุกทิศ'],
      [o1dRing(208, 18, 82, 108, H6C.b) + o1dRing(304, 18, 82, 108, H6C.b) + y1dL(297, 150, 'มีหน้าเรียบเป็นวงกลม', H6C.b), '<b>ทรงกระบอก</b>กับ<b>กรวย</b> มีหน้าเรียบเป็นวงกลม วางนอนแล้วกลิ้งได้'],
      [o1dRing(16, 18, 82, 108, H6C.g) + y1dL(57, 150, 'หน้าเรียบทุกหน้า', H6C.g), '<b>ทรงสี่เหลี่ยมมุมฉาก</b> มีหน้าเรียบทุกหน้า วางแล้วกลิ้งไม่ได้'],
      { ink: y1dS('box', 22, 40, 50, 'yellow') + y1dS('tower', 70, 26, 64, 'lilac') + y1dS('sphere', 150, 50, 40, 'orange') + y1dS('sphere', 196, 30, 70, 'green') + y1dS('cylLie', 280, 40, 56, 'pink') + y1dS('coneDown', 336, 34, 56, 'sky') + y1dL(200, 140, 'ใหญ่ เล็ก สูง เตี้ย หรือวางกลับด้าน ก็ยังชื่อเดิม'), t: 'ขนาด สี หรือการวาง<b>ไม่ทำให้ชื่อเปลี่ยน</b>', clear: 1 }
    ], 'ดูรูปร่าง: ผิวโค้งหรือหน้าเรียบ', { W: 400, H: 170 }),
    ...s9dKeep(L, [1, 2]),
    r4dShow('รูปนี้คือรูปเรขาคณิตใด', { W: 360, H: 150, fig: y1dS('cylLie', 120, 20, 110, 'lilac'), q: 'รูปนี้คือรูปเรขาคณิตใด', steps: [{ ink: `<ellipse cx="141" cy="74" rx="12" ry="26" fill="none" stroke="${H6C.p}" stroke-width="3"/>`, w: 'ปลายสองข้างเป็นวงกลม', n: '' }, { ink: `<path d="M150 48 H222 M150 100 H222" stroke="${H6C.b}" stroke-width="3"/>`, w: 'ลำตัวตรง ยาวเท่ากันตลอด', n: '' }, { ink: '', w: 'ทรงกระบอก (วางนอน)', n: '', ans: 1 }], fin: 'วางนอนก็ยังเป็นทรงกระบอก' }),
    w3dTry(L, 'บอกชื่อรูปทรง')],
  262: L => [
    h6dB('ของรอบตัวคล้ายรูปทรงอะไร', [
      [y1dO('ball', 20, 16, 64) + y1dArrow(92, 48, 132) + y1dS('sphere', 138, 16, 64, 'pink') + h6dT(214, 54, 'ลูกบอล → ทรงกลม', H6C.ink, 'r4d-tx', 'start'), '<b>ลูกบอล</b> กลมทั้งลูก คล้าย<b>ทรงกลม</b>'],
      [y1dO('drum', 20, 92, 64) + y1dArrow(92, 124, 132) + y1dS('cyl', 138, 92, 64, 'sky') + h6dT(214, 130, 'กลอง → ทรงกระบอก', H6C.ink, 'r4d-tx', 'start'), '<b>กลอง</b> มีหน้ากลมสองข้าง คล้าย<b>ทรงกระบอก</b>'],
      [y1dO('icecream', 20, 168, 64) + y1dArrow(92, 200, 132) + y1dS('coneDown', 138, 168, 64, 'mint') + h6dT(214, 206, 'โคนไอศกรีม → กรวย', H6C.ink, 'r4d-tx', 'start'), '<b>โคนไอศกรีม</b> ปลายแหลม คล้าย<b>กรวย</b>'],
      [y1dO('giftbox', 20, 244, 64) + y1dArrow(92, 276, 132) + y1dS('tower', 138, 244, 64, 'coral') + h6dT(214, 282, 'กล่อง → ทรงสี่เหลี่ยมมุมฉาก', H6C.ink, 'r4d-tx', 'start'), '<b>กล่องของขวัญ</b> มีหน้าเรียบทุกหน้า คล้าย<b>ทรงสี่เหลี่ยมมุมฉาก</b>']
    ], 'ดูรูปร่าง ไม่ต้องดูสีหรือลาย', { W: 440, H: 320 }),
    ...s9dKeep(L, [0, 1]),
    r4dShow('ของชิ้นนี้คล้ายรูปทรงใด', { W: 360, H: 150, fig: y1dO('can', 60, 20, 110), q: 'กระป๋องน้ำอัดลมคล้ายรูปเรขาคณิตใด', steps: [{ ink: `<ellipse cx="115" cy="37" rx="30" ry="9" fill="none" stroke="${H6C.p}" stroke-width="3"/>`, w: 'ฝาบนและก้นเป็นวงกลม', n: '' }, { ink: `<path d="M85 40 V114 M145 40 V114" stroke="${H6C.b}" stroke-width="3"/>`, w: 'ลำตัวตรงขึ้นลง', n: '' }, { ink: y1dS('cyl', 250, 30, 80, 'sky'), w: 'คล้ายทรงกระบอก', n: '', ans: 1 }], fin: 'หน้ากลมสองข้าง + ลำตัวตรง = ทรงกระบอก' }),
    w3dTry(L, 'ของรอบตัวกับรูปทรง')],
  263: L => [
    h6dB('รูปเรขาคณิตสองมิติ', [
      [y1dS('cyl', 20, 20, 70, 'sky') + y1dArrow(98, 56, 140) + y1dF('circle', 150, 26, 60, 'sky') + y1dL(180, 104, 'วงกลม'), 'กดหน้าเรียบของ<b>ทรงกระบอก</b>ลงบนกระดาษ ได้<b>วงกลม</b>'],
      [y1dS('box', 210, 20, 70, 'coral') + y1dArrow(288, 56, 320) + y1dF('square', 326, 26, 60, 'coral') + y1dL(356, 104, 'รูปสี่เหลี่ยม'), 'หน้าเรียบของ<b>ทรงสี่เหลี่ยมมุมฉาก</b> ได้<b>รูปสี่เหลี่ยม</b>'],
      { ink: y1dF('tri', 20, 30, 70, 'mint') + y1dL(55, 124, 'รูปสามเหลี่ยม') + y1dF('rect', 115, 30, 70, 'coral') + y1dL(150, 124, 'รูปสี่เหลี่ยม') + y1dF('circle', 210, 30, 70, 'sky') + y1dL(245, 124, 'วงกลม') + y1dF('ellipse', 305, 30, 70, 'pink') + y1dL(340, 124, 'วงรี'), t: 'รูปแบน ๆ มี 4 ชนิด: <b>รูปสามเหลี่ยม รูปสี่เหลี่ยม วงกลม วงรี</b>', clear: 1 },
      { ink: y1dF('tri', 20, 30, 70, 'mint', 25) + y1dF('tri', 110, 40, 50, 'mint', 180) + y1dF('rtri', 180, 30, 70, 'mint') + y1dF('stri', 270, 30, 70, 'mint', -20) + y1dL(200, 124, 'หมุนหรือขนาดต่างกัน ก็ยังเป็นรูปสามเหลี่ยม', H6C.p), t: 'หมุน ใหญ่ เล็ก ก็<b>ยังชื่อเดิม</b>', clear: 1 }
    ], 'แบน = สองมิติ · มีความหนา = สามมิติ', { W: 400, H: 140 }),
    ...s9dKeep(L, [0, 1]),
    r4dShow('รูปนี้คือรูปอะไร', { W: 360, H: 150, fig: y1dF('square', 40, 20, 110, 'lilac', 45), q: 'รูปนี้คือรูปอะไร', steps: [{ ink: y1dCorners('square', 40, 20, 110).replace(/cx="([\d.]+)" cy="([\d.]+)"/g, (m, a, b) => { const cx = 95, cy = 75, dx = +a - cx, dy = +b - cy, c = Math.SQRT1_2; return `cx="${a4n(cx + dx * c - dy * c)}" cy="${a4n(cy + dx * c + dy * c)}"`; }), w: 'นับมุมได้ 4 มุม', n: '' }, { ink: '', w: 'มี 4 ด้าน 4 มุม', n: '' }, { ink: '', w: 'รูปสี่เหลี่ยม (วางเอียง)', n: '', ans: 1 }], fin: 'วางเอียงก็ยังเป็นรูปสี่เหลี่ยม' }),
    w3dTry(L, 'บอกชื่อรูป')],
  264: L => [
    h6dB('ด้านและมุม', [
      [y1dF('tri', 40, 20, 110, 'mint', 0, { outline: 1 }) + y1dF('square', 220, 20, 110, 'coral', 0, { outline: 1 }), 'รูปสามเหลี่ยมกับรูปสี่เหลี่ยม มี<b>ด้าน</b>และ<b>มุม</b>'],
      [y1dSides('tri', 40, 20, 110) + y1dL(95, 150, '3 ด้าน', H6C.b, 'r4d-tx'), '<b>ด้าน</b> คือเส้นตรงรอบรูป — รูปสามเหลี่ยมมี <b>3 ด้าน</b>'],
      [y1dCorners('tri', 40, 20, 110) + y1dL(95, 176, '3 มุม', H6C.p, 'r4d-tx'), '<b>มุม</b> คือจุดที่ด้านสองด้านมาชนกัน — มี <b>3 มุม</b>'],
      [y1dSides('square', 220, 20, 110) + y1dCorners('square', 220, 20, 110) + y1dL(275, 150, '4 ด้าน', H6C.b, 'r4d-tx') + y1dL(275, 176, '4 มุม', H6C.p, 'r4d-tx'), 'รูปสี่เหลี่ยมมี <b>4 ด้าน 4 มุม</b>'],
      { ink: y1dF('circle', 50, 20, 100, 'sky') + y1dF('ellipse', 220, 20, 110, 'pink') + y1dL(200, 150, 'ขอบโค้ง ไม่มีด้าน ไม่มีมุม', H6C.g, 'r4d-tx'), t: '<b>วงกลม</b>กับ<b>วงรี</b> ขอบโค้ง <b>ไม่มีด้าน ไม่มีมุม</b>', clear: 1 }
    ], 'นับด้านด้วยนิ้ว นับมุมตรงที่ด้านชนกัน', { W: 380, H: 190 }),
    ...s9dKeep(L, [0, 1, 3]),
    r4dShow('รูปนี้มีกี่ด้าน กี่มุม', { W: 360, H: 160, fig: y1dF('tri', 120, 20, 120, 'yellow', 0, { outline: 1 }), q: 'รูปสามเหลี่ยมนี้มีกี่ด้าน กี่มุม', steps: [{ ink: y1dSides('tri', 120, 20, 120), w: 'นับด้าน: 1, 2, 3 → 3 ด้าน', n: '' }, { ink: y1dCorners('tri', 120, 20, 120), w: 'นับมุม: 1, 2, 3 → 3 มุม', n: '' }, { ink: '', w: '3 ด้าน 3 มุม', n: '', ans: 1 }], fin: 'รูปสามเหลี่ยม: 3 ด้าน 3 มุม' }),
    w3dTry(L, 'ด้านและมุม')],
  265: L => [
    h6dB('เขียนรูปโดยใช้แบบของรูป', [
      [`<rect x="20" y="20" width="160" height="120" rx="10" fill="#FFFDF8" stroke="#E8E1D3" stroke-width="2"/>` + y1dF('tri', 60, 30, 90, 'yellow'), 'วาง<b>แบบรูปสามเหลี่ยม</b>บนกระดาษ จับให้นิ่ง'],
      [`<path d="${y1dTriPath(60, 30, 90)}" fill="none" stroke="${H6C.p}" stroke-width="3" stroke-dasharray="0" transform="translate(0 0)"/>`, 'ลากดินสอ<b>ไปตามขอบ</b>ให้รอบรูป ไม่ยกดินสอ'],
      [`<rect x="220" y="20" width="160" height="120" rx="10" fill="#FFFDF8" stroke="#E8E1D3" stroke-width="2"/><path d="${y1dTriPath(255, 30, 90)}" fill="none" stroke="${H6C.p}" stroke-width="3"/>` + y1dArrow(184, 80, 216) + y1dL(300, 158, 'ยกแบบออก ได้รูปสามเหลี่ยม', H6C.p), 'ยกแบบออก จะได้<b>รูปสามเหลี่ยม</b>'],
      { ink: `<rect x="20" y="20" width="160" height="120" rx="10" fill="#FFFDF8" stroke="#E8E1D3" stroke-width="2"/>` + y1dF('circle', 65, 35, 80, 'sky') + `<rect x="220" y="20" width="160" height="120" rx="10" fill="#FFFDF8" stroke="#E8E1D3" stroke-width="2"/><circle cx="300" cy="75" r="33" fill="none" stroke="${H6C.p}" stroke-width="3"/>` + y1dArrow(184, 80, 216) + y1dL(200, 158, 'วงกลม: ค่อย ๆ ลากเส้นโค้งจนบรรจบจุดเริ่ม', H6C.b), t: 'วงกลมก็ทำแบบเดียวกัน', clear: 1 }
    ], 'วาง ลาก ยกออก', { W: 400, H: 170 }),
    ...s9dKeep(L, [0, 1]),
    r4dShow('วาดรูปสี่เหลี่ยมจากแบบ', { W: 360, H: 160, fig: `<rect x="30" y="20" width="300" height="120" rx="10" fill="#FFFDF8" stroke="#E8E1D3" stroke-width="2"/>`, q: 'ใช้แบบรูปสี่เหลี่ยมวาดรูป', steps: [{ ink: y1dF('square', 70, 30, 100, 'coral'), w: 'วางแบบให้นิ่ง', n: '' }, { ink: `<rect x="78" y="38" width="84" height="84" fill="none" stroke="${H6C.p}" stroke-width="3"/>`, w: 'ลากตามขอบให้รอบ', n: '' }, { ink: `<rect x="218" y="38" width="84" height="84" fill="none" stroke="${H6C.p}" stroke-width="3"/>`, w: 'ยกแบบออก ได้รูปสี่เหลี่ยม', n: '', ans: 1 }], fin: 'ลากรอบแบบ ได้รูปเดียวกับแบบ' }),
    w3dTry(L, 'วาดรูปจากแบบ')],
  266: L => [
    h6dB('ใช้สิ่งของเป็นแบบ', [
      [y1dO('coin', 20, 20, 64) + y1dArrow(92, 52, 130) + `<circle cx="168" cy="52" r="28" fill="none" stroke="${H6C.p}" stroke-width="3"/>` + h6dT(214, 58, 'เหรียญ → วงกลม', H6C.ink, 'r4d-tx', 'start'), 'ลากเส้นรอบ<b>เหรียญ</b> ได้<b>วงกลม</b>'],
      [y1dO('cardbook', 20, 96, 64) + y1dArrow(92, 128, 130) + `<rect x="140" y="102" width="56" height="52" fill="none" stroke="${H6C.p}" stroke-width="3"/>` + h6dT(214, 134, 'สมุด → รูปสี่เหลี่ยม', H6C.ink, 'r4d-tx', 'start'), 'ลากเส้นรอบ<b>สมุด</b> ได้<b>รูปสี่เหลี่ยม</b>'],
      [y1dO('setsquare', 20, 172, 64) + y1dArrow(92, 204, 130) + `<path d="M142 232 L142 178 L196 232 Z" fill="none" stroke="${H6C.p}" stroke-width="3"/>` + h6dT(214, 210, 'ไม้ฉาก → รูปสามเหลี่ยม', H6C.ink, 'r4d-tx', 'start'), 'ลากเส้นรอบ<b>ไม้ฉาก</b> ได้<b>รูปสามเหลี่ยม</b>'],
      [y1dO('plate', 20, 248, 64) + y1dArrow(92, 280, 130) + `<ellipse cx="168" cy="280" rx="32" ry="20" fill="none" stroke="${H6C.p}" stroke-width="3"/>` + h6dT(214, 286, 'จานรูปไข่ → วงรี', H6C.ink, 'r4d-tx', 'start'), 'ลากเส้นรอบ<b>จานรูปไข่</b> ได้<b>วงรี</b>']
    ], 'รูปที่ได้ = รูปของด้านที่วางลงบนกระดาษ', { W: 400, H: 320 }),
    ...s9dKeep(L, [2]),
    r4dShow('ลากรอบสิ่งของได้รูปอะไร', { W: 360, H: 150, fig: y1dO('clock', 40, 20, 100), q: 'ลากเส้นรอบนาฬิกาแขวนนี้ จะได้รูปอะไร', steps: [{ ink: `<circle cx="90" cy="70" r="46" fill="none" stroke="${H6C.p}" stroke-width="3" stroke-dasharray="6 5"/>`, w: 'ขอบนาฬิกาโค้งรอบตัว', n: '' }, { ink: `<circle cx="260" cy="70" r="46" fill="none" stroke="${H6C.p}" stroke-width="3"/>`, w: 'ไม่มีด้าน ไม่มีมุม กลมเท่ากันทุกทาง', n: '' }, { ink: '', w: 'วงกลม', n: '', ans: 1 }], fin: 'ขอบกลม → วงกลม' }),
    w3dTry(L, 'สิ่งของเป็นแบบ')],
  267: L => { const A = rep(['tri.sky', 'ci.pink'], 4), B = rep(['sq.mint', 'sq.yellow', 'sq.coral'], 3), C = rep(['ci.lilac', 'ci.lilac', 'ci.lilac.s'], 3);
    return [
      h6dB('แบบรูปซ้ำ', [
        [y1dRow(A, 12, 20), 'รูปเรียงกัน: สามเหลี่ยม วงกลม สามเหลี่ยม วงกลม …'],
        [y1dUnit(0, 2, 12, 20) + y1dL(56, 82, 'ชุดที่ซ้ำ', H6C.p), 'ชุด <b>สามเหลี่ยม–วงกลม</b> ซ้ำไปเรื่อย ๆ เรียกว่า<b>แบบรูปซ้ำ</b>'],
        [y1dUnit(2, 4, 12, 20, 44, 40, H6C.b) + y1dUnit(4, 6, 12, 20, 44, 40, H6C.b) + y1dUnit(6, 8, 12, 20, 44, 40, H6C.b), 'ชุดเดิมมาอีก ทีละ 2 รูป'],
        { ink: y1dRow(B.slice(0, 8), 12, 20) + y1dUnit(0, 3, 12, 20) + y1dL(190, 82, 'ซ้ำเรื่องสี (ชุดละ 3 รูป)', H6C.p), t: 'ชุดที่ซ้ำอาจมี 3 รูป ซ้ำเรื่อง<b>สี</b>', clear: 1 },
        { ink: y1dRow(C.slice(0, 8), 12, 20) + y1dUnit(0, 3, 12, 20) + y1dL(190, 82, 'ซ้ำเรื่องขนาด: ใหญ่ ใหญ่ เล็ก', H6C.p), t: 'หรือซ้ำเรื่อง<b>ขนาด</b>: ใหญ่ ใหญ่ เล็ก', clear: 1 }
      ], 'หาชุดเล็กที่สุดที่ซ้ำไปเรื่อย ๆ', { W: 380, H: 100 }),
      ...s9dKeep(L, [0, 2]),
      r4dShow('หาชุดที่ซ้ำ', { W: 380, H: 110, fig: y1dRow(rep(['orange', 'apple', 'apple'], 3).slice(0, 8), 12, 20), q: 'แบบรูปนี้ ชุดที่ซ้ำคือชุดใด', steps: [{ ink: y1dUnit(0, 3, 12, 20), w: 'ลองจับ 3 รูปแรก: ส้ม แอปเปิล แอปเปิล', n: '' }, { ink: y1dUnit(3, 6, 12, 20, 44, 40, H6C.b), w: 'ถัดไปก็ ส้ม แอปเปิล แอปเปิล อีก', n: '' }, { ink: '', w: 'ชุดที่ซ้ำ: ส้ม แอปเปิล แอปเปิล', n: '', ans: 1 }], fin: 'ชุดเดิมมาซ้ำ = ชุดที่ซ้ำ' }),
      w3dTry(L, 'แบบรูปซ้ำ')]; },
  268: L => { const A = ['sq.pink', 'ci.lilac', 'sq.pink', 'ci.lilac', 'sq.pink', '?', 'sq.pink', 'ci.lilac'], B = ['tri.sky', 'tri.sky.s', 'tri.sky', '?', 'tri.sky', 'tri.sky.s'];
    return [
      h6dB('หารูปที่หายไป', [
        [y1dRow(A, 12, 20), 'แบบรูปซ้ำนี้มี<b>ช่องว่าง</b> 1 ช่อง'],
        [y1dUnit(0, 2, 12, 20) + y1dL(56, 82, 'ชุดที่ซ้ำ', H6C.p), 'หา<b>ชุดที่ซ้ำ</b>ก่อน: สี่เหลี่ยม–วงกลม'],
        [y1dUnit(4, 6, 12, 20, 44, 40, H6C.b), 'ช่องว่างอยู่ตำแหน่ง<b>ที่สอง</b>ของชุด'],
        [y1dTok('ci.lilac', 12 + 5 * 44, 20) + y1dL(12 + 5 * 44 + 20, 82, 'วงกลม', H6C.g), 'ตำแหน่งที่สองของชุดคือ<b>วงกลม</b>'],
        { ink: y1dRow(B, 12, 20) + y1dUnit(0, 2, 12, 20) + y1dTok('tri.sky.s', 12 + 3 * 44, 20) + y1dL(200, 82, 'ใหญ่ เล็ก ใหญ่ เล็ก → เล็ก', H6C.g), t: 'ซ้ำเรื่องขนาดก็ทำแบบเดียวกัน', clear: 1 }
      ], 'หาชุดที่ซ้ำ → ดูตำแหน่งในชุด', { W: 380, H: 100 }),
      ...s9dKeep(L, [0, 1]),
      r4dShow('รูปใดหายไป', { W: 380, H: 110, fig: y1dRow(['mangoG', 'plum', 'chompoo', 'mangoG', '?', 'chompoo', 'mangoG', 'plum'], 12, 20), q: 'ผลไม้ในช่องว่างคืออะไร', steps: [{ ink: y1dUnit(0, 3, 12, 20), w: 'ชุดที่ซ้ำ: มะม่วง พลัม ชมพู่', n: '' }, { ink: y1dUnit(3, 6, 12, 20, 44, 40, H6C.b), w: 'ช่องว่างอยู่ตำแหน่งที่สองของชุด', n: '' }, { ink: y1dTok('plum', 12 + 4 * 44, 20), w: 'พลัม', n: '', ans: 1 }], fin: 'ตำแหน่งเดียวกันในชุด = รูปเดียวกัน' }),
      w3dTry(L, 'รูปที่หายไป')]; }
};
w3dSet(LESSONS_CH9, Y1D_TEACH);
