/* =========================================================
   v350 (ผู้ใช้ขอ): แบบฝึกหัดเสริม “ตามหาเลขซ่อนในภาพ” — ป.1 บทที่ 1
   ด่าน 3 (เขียน 1 และ 2) หาเลข 1 กับ 2 · ด่าน 4 (เขียน 3 และ 4) หาเลข 3 กับ 4 · ด่าน 5 (เขียน 5 และ 0) หาเลข 5 กับ 0
   เลขแอบเป็นของในภาพ (เมฆ ลำต้น ห่าน ใบเรือ ห่วงยาง งู ว่าว ป้าย หน้าต่าง ชอล์ก ทราย กลุ่มดาว …) ปนกับเลขหลอก
   ภาพมีของประดับเยอะ ๆ ให้หายาก · สุ่มใหม่ทุกครั้ง (ฉาก 4 แบบ × ตำแหน่ง × รูปแบบการซ่อน × เลขหลอก × สี × มุมเอียง ≤ 22°)
   ไม่หมุนเลขเกินนั้น: 3 ตะแคงดูเหมือน ๓ · 6 กลับหัวเป็น 9 — เด็กจะจำรูปเลขผิด
   ใช้ตัวช่วยวาดจาก p1sk.js · ไฟล์นี้อยู่ก่อน app/lessons.js (lessons.js ตั้ง L.extra ของด่าน 3–5)
   ========================================================= */
const HD1_K = '#3A3366', HD1_F = 'font-family:var(--font-num)';
const HD1_BR = ['#F25C6B', '#FFB347', '#5AAEF2', '#4CC48A', '#A77BF3', '#FF8FB8'];
const hd1T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="${o.w || 800}" style="${HD1_F}" fill="${o.f || HD1_K}"${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || 2}" stroke-linejoin="round"${o.da ? ` stroke-dasharray="${o.da}" stroke-linecap="round"` : ''}` : ''}${o.op ? ` opacity="${o.op}"` : ''}>${o.t}</text>`;
const hd1Grass = (x, y, c = '#6DBB6B') => `<path d="M${x - 9} ${y} q3 -12 5 -16 q2 9 4 16 q3 -11 7 -14 q-1 9 2 14" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const hd1Bird = (x, y) => `<path d="M${x - 8} ${y} q4 -5 8 0 q4 -5 8 0" stroke="#5A5280" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
const hd1Fly = (x, y, c) => sk1E(x - 6, y - 4, 6, 5, c, HD1_K, 1.5) + sk1E(x + 6, y - 4, 6, 5, c, HD1_K, 1.5) + sk1E(x - 4, y + 4, 4, 3.5, c, HD1_K, 1.5) + sk1E(x + 4, y + 4, 4, 3.5, c, HD1_K, 1.5) + `<line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y + 7}" stroke="${HD1_K}" stroke-width="2"/>`;
const hd1Rock = (x, y, k = 1) => sk1G(x, y, k, `<path d="M-30 0 q-4 -22 14 -28 q20 -8 36 6 q12 12 6 22 Z" fill="#C9C3D8" stroke="${HD1_K}" stroke-width="2.5"/>`);
const hd1Shell = (x, y) => `<path d="M${x - 9} ${y} q9 -16 18 0 z" fill="#FFC2D3" stroke="${HD1_K}" stroke-width="1.5"/><path d="M${x - 4} ${y} l2 -9 M${x + 4} ${y} l-2 -9" stroke="${HD1_K}" stroke-width="1"/>`;
const hd1Starfish = (x, y, c = '#FFB347') => sk1P(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 4.5 : 11; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }), c, HD1_K, 1.5);

/* ---------- รูปแบบการซ่อน: ส่งคืน { pre (วาดก่อนเลข), o (สีเลข), add (ของติดเลข), post (ของบังหลังเลข) } ---------- */
const HD1_STY = {
  cloud: (s) => ({ pre: (x, y) => sk1Cloud(x + 6, y + 2, s / 36), o: { f: '#DCE6F3' } }),
  trunk: (s) => ({ o: { f: '#A9744A', st: HD1_K, sw: 2 }, post: (x, y) => sk1C(x, y - s * .55, s * .46, '#7CCB7A') + sk1C(x - s * .14, y - s * .66, s * .14, '#A6E09D', 'none', 0) }),
  canopy: (s) => ({ pre: (x, y) => sk1R(x - 8, y + 20, 16, 60, '#A9744A', HD1_K, 3, 2) + sk1C(x, y, s * 1.05, '#7CCB7A') + sk1C(x - s * .5, y - s * .5, s * .22, '#A6E09D', 'none', 0), o: { f: '#62B260' }, post: (x, y) => [[-.6, .3], [.55, -.3], [.4, .55]].map(([a, b]) => sk1C(x + a * s, y + b * s, s * .12, '#A6E09D', 'none', 0)).join('') }),
  swan: (s) => ({ o: { f: '#FFFFFF', st: '#9AA6B8', sw: 1.4 }, add: (sz) => sk1P([[sz * .16, -sz * .42], [sz * .36, -sz * .36], [sz * .16, -sz * .3]], '#F5A23C', '#C47A1E', 1) + sk1C(sz * .08, -sz * .38, 2.2, '#2B2550', 'none', 0), post: (x, y) => sk1E(x, y + s * .38, s * .55, s * .12, '#9ED3F5') + `<path d="M${x - s * .5} ${y + s * .32} q${s * .25} -6 ${s * .5} 0 q${s * .25} -6 ${s * .5} 0" stroke="#fff" stroke-width="2" fill="none"/>` }),
  sail: (s) => ({ pre: (x, y) => `<path d="M${x - s * .55} ${y + s * .42} L${x + s * .55} ${y + s * .42} L${x + s * .4} ${y + s * .62} L${x - s * .4} ${y + s * .62} Z" fill="#C98F5A" stroke="${HD1_K}" stroke-width="2"/>`, o: { f: '#FFFDF6', st: '#B8B2C8', sw: 1.3 } }),
  ring: (s) => ({ pre: (x, y) => `<line x1="${x}" y1="${y - s * .6}" x2="${x}" y2="${y + s * 1.1}" stroke="#8A5A34" stroke-width="5"/>`, o: { f: 'none', st: '#F25C6B', sw: Math.max(4, s * .13) }, post: (x, y) => sk1Bush(x - s * .3, y + s * 1.1, s / 70) }),
  snake: (s) => ({ o: { f: '#8FD08A', st: '#4E9A4C', sw: 1.5 }, add: (sz) => sk1C(sz * .1, -sz * .36, 2.2, '#2B2550', 'none', 0) + `<path d="M${sz * .22} ${-sz * .34} l7 -2 m-7 2 l7 3" stroke="#E5487A" stroke-width="1.5"/>`, post: (x, y) => hd1Grass(x - s * .2, y + s * .4) + hd1Grass(x + s * .25, y + s * .42) + hd1Grass(x + s * .02, y + s * .44, '#7CC47A') }),
  rock: (s) => ({ pre: (x, y) => hd1Rock(x, y + s * .42, s / 34), o: { f: '#A9A2BD' } }),
  kite: (s) => { const c = pick(HD1_BR); return { o: { f: c, st: HD1_K, sw: 1.6 }, add: (sz) => `<path d="M0 ${sz * .38} q-8 12 0 22 q8 10 0 20" stroke="${HD1_K}" stroke-width="1.6" fill="none"/>` + sk1P([[-6, sz * .38 + 14], [0, sz * .38 + 18], [-6, sz * .38 + 22]], pick(HD1_BR), HD1_K, 1) }; },
  balloon: (s) => ({ o: { f: pick(HD1_BR), st: HD1_K, sw: 1.6 }, add: (sz) => `<path d="M0 ${sz * .4} q6 16 -2 34" stroke="${HD1_K}" stroke-width="1.4" fill="none"/>` }),
  flag: (s) => ({ pre: (x, y) => `<line x1="${x - s * .45}" y1="${y - s * .5}" x2="${x - s * .45}" y2="${y + s * 1.3}" stroke="${HD1_K}" stroke-width="3"/>`, o: { f: pick(HD1_BR), st: HD1_K, sw: 1.4 } }),
  sign: (s) => ({ pre: (x, y) => sk1R(x - 3, y + s * .45, 6, s * .9, '#A9744A', HD1_K, 2, 1.5) + sk1R(x - s * .55, y - s * .5, s * 1.1, s * .98, '#FFF6E6', '#E09A12', 6, 2.5), o: { f: '#C47A1E' } }),
  window: (s) => ({ pre: (x, y) => sk1R(x - s * .55, y - s * .55, s * 1.1, s * 1.1, '#FFE07A', '#252A5C', 3, 2), o: { f: '#D9B23A' } }),
  chalk: (s) => ({ o: { f: 'none', st: '#F4F7F2', sw: 2.2, op: .85 } }),
  sand: (s) => ({ o: { f: 'none', st: '#C9A464', sw: 3 } }),
  dots: (s) => ({ o: { f: 'none', st: '#FFE9A8', sw: 3, da: '0.5 7' } }),
  print: (s) => { const c = pick(HD1_BR), kind = pick(['box', 'book', 'ball']);
    return { pre: (x, y) => kind === 'ball' ? sk1C(x, y, s * .72, '#fff') + `<path d="M${x - s * .7} ${y} h${s * 1.4}" stroke="${c}" stroke-width="3"/>` : kind === 'book' ? sk1R(x - s * .55, y - s * .7, s * 1.1, s * 1.4, c, HD1_K, 4) + sk1R(x - s * .55, y - s * .7, 7, s * 1.4, '#fff', HD1_K, 2, 1.5) : sk1R(x - s * .65, y - s * .6, s * 1.3, s * 1.2, '#FFF3DD', c, 6, 3), o: { f: kind === 'book' ? '#FFFFFF' : c, st: kind === 'book' ? HD1_K : '', sw: 1 } }; },
  rug: (s) => ({ o: { f: '#E0A1B8' } }),
  pennant: (s) => { const c = pick(HD1_BR); return { pre: (x, y) => sk1P([[x - s * .6, y - s * .6], [x + s * .6, y - s * .6], [x, y + s * .8]], c, HD1_K, 1.5), o: { f: '#FFFFFF' } }; }
};

/* ---------- ฉาก: decor = ของประดับ (สตริง) · slots = ที่วางเลข { x, y, s, st } ---------- */
function hd1Park() { const D = [], S = [];
  D.push(`<rect width="700" height="520" fill="url(#sk1sky)"/>` + sk1Sun(644, 50));
  [[240, 132, .6], [626, 150, .55]].forEach(([x, y, k]) => D.push(sk1Cloud(x, y, k)));
  for (let i = 0; i < 5; i++) D.push(hd1Bird(rnd(40, 660), rnd(30, 200)));
  [[118, 74], [330, 62], [520, 96]].forEach(([x, y]) => S.push({ x: x + rnd(-10, 10), y, s: rnd(34, 42), st: 'cloud' }));
  [[250, 160], [430, 160]].forEach(([x, y]) => S.push({ x: x + rnd(-12, 12), y: y + rnd(-8, 8), s: rnd(30, 36), st: 'kite' }));
  S.push({ x: 580, y: 176, s: 32, st: 'balloon' });
  D.push(`<path d="M0 250 Q140 204 300 236 Q450 266 700 214 L700 520 L0 520Z" fill="#E2F3D7"/><path d="M0 300 Q200 272 380 298 Q560 320 700 290 L700 520 L0 520Z" fill="#CBEAB9"/>`);
  D.push(sk1Fence(318, 150, 560));
  S.push({ x: 66, y: 292, s: rnd(66, 74), st: 'trunk' }); S.push({ x: 630, y: 294, s: rnd(62, 70), st: 'trunk' });
  S.push({ x: 455, y: 236, s: 34, st: 'canopy' });
  D.push(sk1Bush(180, 336, .8) + sk1Bush(290, 340, .7) + sk1Bush(560, 342, .75));
  D.push(sk1E(330, 420, 206, 66, '#C9C2B4') + sk1E(330, 420, 194, 58, '#9ED3F5') + [[200, 432], [300, 452], [450, 404], [380, 470]].map(([x, y]) => sk1E(x, y, 14, 6, '#7CCB7A')).join('') + `<path d="M170 398 q14 -6 28 0 M420 446 q14 -6 28 0 M300 392 q14 -6 28 0" stroke="#fff" stroke-width="2" fill="none"/>`);
  D.push(sk1G(330, 438, .62, SK1_IT.duck.d()));
  S.push({ x: 244, y: 418, s: rnd(36, 42), st: 'swan' }); S.push({ x: 404, y: 432, s: rnd(34, 40), st: 'swan' }); S.push({ x: 488, y: 396, s: rnd(30, 36), st: 'sail' });
  S.push({ x: 104, y: 372, s: 30, st: 'ring' });
  D.push(`<rect x="0" y="474" width="700" height="46" fill="#BFE3A8"/>`);
  S.push({ x: 56, y: 492, s: 38, st: 'snake' }); S.push({ x: 640, y: 494, s: 36, st: 'snake' });
  S.push({ x: 236, y: 486, s: 30, st: 'rock' }); S.push({ x: 520, y: 486, s: 30, st: 'rock' });
  S.push({ x: 676, y: 404, s: 28, st: 'flag' }); S.push({ x: 390, y: 486, s: 28, st: 'sign' });
  D.push(sk1R(586, 424, 64, 8, '#C98F5A', HD1_K, 3, 2) + sk1R(590, 432, 6, 14, '#8E86B5', HD1_K, 2, 1.5) + sk1R(640, 432, 6, 14, '#8E86B5', HD1_K, 2, 1.5));
  for (let i = 0; i < 14; i++) D.push(sk1Flower(rnd(14, 690), rnd(478, 508), pick(SK1_FL)));
  for (let i = 0; i < 16; i++) D.push(hd1Grass(rnd(10, 690), rnd(330, 514)));
  for (let i = 0; i < 3; i++) D.push(hd1Fly(rnd(40, 660), rnd(250, 300), pick(['#C9B5FF', '#FFB3D1', '#FFE07A'])));
  for (let i = 0; i < 5; i++) D.push(sk1Bush(rnd(30, 670), rnd(500, 530), rnd(4, 6) / 10, pick(['#8FD08A', '#A6DCA0', '#7CC47A'])));
  return { name: 'สวนริมบ่อ', D, S }; }
function hd1Class() { const D = [], S = [];
  D.push(`<rect width="700" height="520" fill="#FFF3DD"/><rect y="396" width="700" height="124" fill="#E8D2B0"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${i * 100}" y1="396" x2="${i * 100 - 50}" y2="520" stroke="#D8BF98" stroke-width="2"/>`).join(''));
  D.push(`<path d="M0 14 Q350 40 700 14" stroke="${HD1_K}" stroke-width="1.5" fill="none"/>`); [40, 100, 210, 270, 330, 480, 540, 600, 660].forEach(x => D.push(sk1P([[x - 14, 20], [x + 14, 22], [x, 44]], pick(HD1_BR), HD1_K, 1.5)));
  [[155, 22], [400, 24]].forEach(([x, y]) => S.push({ x, y: y + 6, s: 22, st: 'pennant' }));
  D.push(sk1R(130, 56, 340, 160, '#3F7A5C', '#8A5A34', 6, 8));
  D.push(['ก', 'ข', 'ค', 'ง', 'จ'].map((t, i) => hd1T(170 + i * 62, 88 + (i % 2) * 6, 22, { t, f: 'none', st: '#F4F7F2', sw: 1.4, op: .7 })).join('') + `<path d="M170 190 q14 -20 28 0 q14 20 28 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><circle cx="440" cy="190" r="12" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><path d="M390 202 l10 -18 l10 18 z" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`);
  [[190, 140], [270, 170], [350, 130], [430, 150]].forEach(([x, y]) => S.push({ x: x + rnd(-8, 8), y: y + rnd(-6, 6), s: rnd(30, 38), st: 'chalk' }));
  D.push(sk1C(560, 80, 26, '#fff', HD1_K, 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6; return `<line x1="${560 + 20 * Math.sin(a)}" y1="${80 - 20 * Math.cos(a)}" x2="${560 + 24 * Math.sin(a)}" y2="${80 - 24 * Math.cos(a)}" stroke="${HD1_K}" stroke-width="2"/>`; }).join('') + `<line x1="560" y1="80" x2="560" y2="64" stroke="${HD1_K}" stroke-width="3"/><line x1="560" y1="80" x2="572" y2="86" stroke="${HD1_K}" stroke-width="3"/>`);
  D.push(sk1R(510, 120, 90, 100, '#FFFFFF', HD1_K, 6, 2) + sk1C(536, 150, 12, '#FFB347', 'none', 0) + sk1P([[560, 200], [585, 160], [600, 200]], '#7DD3A8', 'none', 0)); S.push({ x: 560, y: 176, s: 26, st: 'print' });
  D.push(sk1R(18, 230, 96, 100, '#CFEAFF', '#8A5A34', 4, 6) + `<line x1="66" y1="230" x2="66" y2="330" stroke="#8A5A34" stroke-width="4"/>`); S.push({ x: 50, y: 266, s: 24, st: 'cloud' });
  D.push(sk1R(610, 140, 80, 10, '#C98F5A', HD1_K, 3, 2) + [0, 1, 2, 3, 4].map(i => sk1R(614 + i * 14, 98 + (i % 2) * 6, 12, 42 - (i % 2) * 6, pick(HD1_BR), HD1_K, 2, 1.5)).join(''));
  D.push(sk1R(620, 250, 70, 10, '#C98F5A', HD1_K, 3, 2) + sk1C(650, 224, 22, '#7FB8F0', HD1_K, 2) + `<path d="M632 216 q18 10 36 0 M640 236 q10 -10 22 -4" stroke="#7DD3A8" stroke-width="5" fill="none"/>`);
  D.push(sk1R(290, 330, 280, 16, '#C98F5A', HD1_K, 4) + sk1R(304, 346, 12, 100, '#A9744A', HD1_K, 3, 2) + sk1R(544, 346, 12, 100, '#A9744A', HD1_K, 3, 2));
  S.push({ x: 340, y: 308, s: 22, st: 'print' }); S.push({ x: 470, y: 310, s: 24, st: 'print' });
  D.push(sk1R(390, 300, 26, 30, '#FFB3C8', HD1_K, 5, 2) + [0, 1, 2].map(i => sk1R(394 + i * 7, 280 - i * 3, 5, 24, pick(HD1_BR), HD1_K, 1, 1)).join('') + sk1C(530, 318, 12, '#F25C6B', HD1_K, 2) + `<path d="M530 306 q4 -8 10 -8" stroke="#4E9A4C" stroke-width="3" fill="none"/>`);
  D.push(sk1E(190, 466, 150, 40, '#F7C6D6') + sk1E(190, 466, 128, 30, 'none', '#E0A1B8', 2) + [[120, 460], [160, 476], [230, 452], [262, 472], [200, 480]].map(([x, y]) => sk1C(x, y, 5, '#E0A1B8', 'none', 0)).join(''));
  S.push({ x: 190, y: 462, s: 34, st: 'rug' });
  D.push(sk1R(600, 400, 70, 84, '#7FB8F0', HD1_K, 14) + sk1R(612, 440, 46, 30, '#CFE8FF', HD1_K, 6, 2)); S.push({ x: 635, y: 418, s: 22, st: 'print' });
  D.push(sk1R(40, 380, 60, 8, '#C98F5A', HD1_K, 3, 2) + sk1R(40, 330, 8, 100, '#C98F5A', HD1_K, 3, 2) + sk1R(92, 388, 8, 50, '#C98F5A', HD1_K, 3, 2));
  for (let i = 0; i < 6; i++) D.push(sk1R(rnd(330, 560), rnd(420, 500), 18, 6, pick(HD1_BR), HD1_K, 2, 1.2));
  D.push(sk1R(20, 60, 90, 120, '#FFFFFF', HD1_K, 4, 2) + sk1C(46, 92, 12, '#7FB8F0', 'none', 0) + sk1C(82, 110, 9, '#FFB347', 'none', 0) + sk1P([[34, 160], [60, 124], [96, 160]], '#7DD3A8', 'none', 0) + sk1R(150, 240, 70, 46, '#FFE0E6', HD1_K, 4, 2) + sk1C(170, 262, 8, '#F25C6B', 'none', 0) + sk1R(186, 254, 22, 16, '#7FB8F0', 'none', 2, 0));
  for (let i = 0; i < 8; i++) D.push(sk1C(rnd(140, 600), rnd(230, 300), rnd(3, 6), pick(HD1_BR), 'none', 0));
  return { name: 'ห้องเรียน', D, S }; }
function hd1Beach() { const D = [], S = [];
  D.push(`<rect width="700" height="520" fill="#CFEAFF"/>` + sk1Sun(76, 58) + sk1Cloud(380, 120, .6));
  for (let i = 0; i < 6; i++) D.push(hd1Bird(rnd(150, 680), rnd(30, 190)));
  [[250, 70], [480, 62]].forEach(([x, y]) => S.push({ x: x + rnd(-10, 10), y, s: rnd(32, 40), st: 'cloud' }));
  [[360, 150], [600, 140]].forEach(([x, y]) => S.push({ x: x + rnd(-12, 12), y: y + rnd(-8, 8), s: rnd(30, 36), st: 'kite' }));
  D.push(`<rect y="214" width="700" height="140" fill="#7CC4F2"/>` + [0, 1, 2].map(r => `<path d="M0 ${238 + r * 38} q35 -12 70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0" stroke="#BFE3FF" stroke-width="3" fill="none"/>`).join(''));
  S.push({ x: 170, y: 246, s: rnd(26, 32), st: 'sail' }); S.push({ x: 470, y: 236, s: rnd(24, 30), st: 'sail' }); S.push({ x: 330, y: 300, s: rnd(32, 38), st: 'swan' });
  D.push(`<path d="M0 340 Q200 320 400 344 Q560 360 700 336 L700 520 L0 520Z" fill="#F6E3B4"/>`);
  S.push({ x: 650, y: 316, s: 28, st: 'flag' }); S.push({ x: 560, y: 420, s: 26, st: 'sign' });
  D.push(sk1R(630, 250, 34, 90, '#FFFFFF', HD1_K, 4) + [0, 1, 2].map(i => `<rect x="631" y="${262 + i * 26}" width="32" height="11" fill="#F25C6B"/>`).join('') + sk1R(626, 232, 42, 20, '#FFE9A8', HD1_K, 4, 2) + sk1P([[622, 234], [647, 214], [672, 234]], '#F25C6B'));
  D.push(`<line x1="300" y1="470" x2="300" y2="352" stroke="${HD1_K}" stroke-width="4"/><path d="M226 364 Q300 296 374 364 Z" fill="#FF8FA3" stroke="${HD1_K}" stroke-width="2.5"/><path d="M262 364 Q300 300 300 300 M338 364 Q300 300 300 300" stroke="#fff" stroke-width="3" fill="none"/>`);
  D.push(sk1R(390, 420, 120, 60, '#FFFFFF', HD1_K, 6) + [0, 1, 2, 3, 4].map(i => `<rect x="${390 + i * 24}" y="421" width="12" height="58" fill="#7FB8F0"/>`).join(''));
  S.push({ x: 450, y: 450, s: 28, st: 'print' }); S.push({ x: 120, y: 470, s: 24, st: 'print' }); S.push({ x: 580, y: 482, s: 24, st: 'print' });
  D.push(sk1R(564, 462, 32, 34, '#FFD45E', HD1_K, 4, 2) + `<path d="M566 462 q14 -18 28 0" stroke="${HD1_K}" stroke-width="2" fill="none"/>`);
  S.push({ x: 220, y: 490, s: 32, st: 'sand' }); S.push({ x: 360, y: 496, s: 32, st: 'sand' });
  S.push({ x: 60, y: 404, s: 30, st: 'rock' });
  for (let i = 0; i < 7; i++) D.push(hd1Shell(rnd(20, 680), rnd(380, 510))); for (let i = 0; i < 4; i++) D.push(hd1Starfish(rnd(20, 680), rnd(380, 510), pick(['#FFB347', '#FF8FB8', '#F25C6B'])));
  for (let i = 0; i < 6; i++) { const x = rnd(140, 560), y = rnd(372, 512); D.push(sk1E(x, y, 5, 3, '#E2C88E') + sk1E(x + 10, y - 10, 5, 3, '#E2C88E')); }
  return { name: 'ชายหาด', D, S }; }
function hd1Night() { const D = [], S = [];
  D.push(`<rect width="700" height="520" fill="#2B2F6B"/>`); for (let i = 0; i < 90; i++) D.push(sk1C(rnd(6, 694), rnd(6, 300), Math.random() < .2 ? 2.2 : 1.2, '#FFE9A8', 'none', 0));
  D.push(sk1C(600, 64, 28, '#FFE9A8', 'none', 0) + sk1C(614, 54, 26, '#2B2F6B', 'none', 0));
  [[120, 90], [320, 76], [470, 150]].forEach(([x, y]) => S.push({ x: x + rnd(-14, 14), y: y + rnd(-8, 8), s: rnd(52, 62), st: 'dots' }));
  const B = [[0, 90, 170], [92, 110, 236], [206, 92, 150], [302, 120, 256], [426, 100, 196], [530, 84, 262], [618, 82, 184]];
  B.forEach(([x, w, hh]) => { D.push(sk1R(x, 520 - hh, w, hh + 10, '#3E4488', '#252A5C', 3, 2)); for (let r = 520 - hh + 14; r < 440; r += 24) for (let c = x + 10; c < x + w - 14; c += 22) D.push(`<rect x="${c}" y="${r}" width="11" height="13" fill="${Math.random() < .45 ? '#FFE07A' : '#2A2F66'}"/>`); });
  B.forEach(([x, w]) => { D.push(sk1R(x + 6, 452, w - 12, 50, '#252A5C', '#1E2250', 3, 2)); });
  B.forEach(([x, w], i) => { if (i % 2 === 0 || i === 3) S.push({ x: x + w / 2, y: 477, s: 28, st: 'window' }); else D.push(sk1R(x + w / 2 - 15, 462, 30, 30, '#FFE07A', '#252A5C', 3, 2)); });
  [[147, 520 - 236 + 30], [362, 520 - 256 + 34], [572, 520 - 262 + 36]].forEach(([x, y]) => S.push({ x, y, s: 26, st: 'window' }));
  [[255, 520 - 150 - 20], [476, 520 - 196 - 18]].forEach(([x, y]) => S.push({ x, y, s: 24, st: 'sign' }));
  D.push(`<line x1="560" y1="258" x2="560" y2="220" stroke="#8E86B5" stroke-width="3"/>` + sk1C(560, 218, 3, '#F25C6B', 'none', 0) + `<line x1="140" y1="284" x2="140" y2="252" stroke="#8E86B5" stroke-width="3"/>`);
  S.push({ x: 40, y: 330, s: 28, st: 'flag' }); S.push({ x: 660, y: 316, s: 28, st: 'flag' });
  D.push(hd1T(660, 420, 14, { t: 'ร้าน', f: '#FFE07A' }) + hd1T(40, 420, 14, { t: 'ก ข', f: '#FFE07A' }));
  return { name: 'คืนดาวในเมือง', D, S }; }
const HD1_SCENES = { park: hd1Park, class: hd1Class, beach: hd1Beach, night: hd1Night };
/* เลขหลอกที่หน้าตาคล้ายเลขที่ตามหา (ไม่ใช้เลขกลับด้าน) */
const HD1_DECOY = { '1,2': [7, 4, 5, 3, 9, 6], '3,4': [8, 9, 1, 5, 7, 2], '5,0': [6, 8, 9, 2, 3, 4] };

function hd1Make(targets, theme) {
  const T = HD1_SCENES[theme || pick(Object.keys(HD1_SCENES))](), slots = shuffle(T.S), want = [];
  targets.forEach(d => { for (let i = rnd(2, 3); i > 0; i--) want.push({ d, t: 1 }); });
  const pool = shuffle(HD1_DECOY[targets.join(',')] || range(0, 9).filter(d => !targets.includes(d)));
  for (let i = 0, n = rnd(4, 5); i < n; i++) want.push({ d: pool[i % pool.length], t: 0 });
  const items = []; let svg = T.D.join('');
  shuffle(want).forEach((w, i) => { const sl = slots[i]; if (!sl) return; const s = sl.s, sty = HD1_STY[sl.st](s), r = rnd(-14, 14) + (sl.st === 'chalk' || sl.st === 'sand' ? rnd(-8, 8) : 0), n = items.length, o = sty.o;
    items.push({ d: w.d, t: w.t, x: sl.x, y: sl.y, s, st: sl.st });
    svg += (sty.pre ? sty.pre(sl.x, sl.y) : '') + `<g class="hd1-d" data-n="${n}" transform="translate(${sl.x} ${sl.y}) rotate(${r})"><rect x="${-s * .42}" y="${-s * .5}" width="${s * .84}" height="${s}" fill="transparent"/>` + hd1T(0, s * .36, s, { t: w.d, f: o.f, st: o.st, sw: o.sw, op: o.op, da: o.da }) + (sty.add ? sty.add(s) : '') + '</g>' + (sty.post ? sty.post(sl.x, sl.y) : ''); });
  return { theme: T.name, svg, items, targets };
}

Object.assign(Q, {
  /* ป.1 ตามหาเลขซ่อนในภาพ: targets = [a, b] · แตะเลขหลอก = ตอบผิด (กฎ 3 ครั้งของเกม) */
  hideDigit({ targets = [1, 2], theme } = {}) {
    const sc = hd1Make(targets, theme), [a, b] = targets;
    const prompt = `แบบฝึกหัดเสริม: หาเลข ${a} และ ${b} ที่ซ่อนใน${sc.theme}ให้ครบ`;
    return { prompt, say: `ตามหาเลข ${a} และเลข ${b} ที่ซ่อนอยู่ในภาพให้ครบ ระวังเลขหลอกด้วยนะ`, __kind: 'hideDigit', __hide: sc, __sig: 'hideDigit ' + targets + ' ' + Math.random().toString(36).slice(2, 8),
      mount(bd, ctx) {
        const wrap = h('div', { class: 'sk1 hd1 ia' }), pane = h('div', { class: 'sk1-pane' }), side = h('div', { class: 'hd1-side rvl' });
        pane.innerHTML = `<svg viewBox="0 0 700 520" class="sk1-scene hd1-scene" role="img" aria-label="ภาพ${sc.theme}"><defs><linearGradient id="sk1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFEAFF"/><stop offset="1" stop-color="#F4FAFF"/></linearGradient><clipPath id="hd1cl"><rect width="700" height="520" rx="22"/></clipPath></defs><g clip-path="url(#hd1cl)">${sc.svg}<g class="hd1-marks"></g></g><rect width="700" height="520" rx="22" fill="none" stroke="#E5DFF2" stroke-width="3"/></svg>`;
        const svg = pane.querySelector('svg'), marks = svg.querySelector('.hd1-marks'), found = new Set(), bad = new Set();
        const need = d => sc.items.filter(it => it.t && it.d === d).length, got = d => [...found].filter(n => sc.items[n].d === d).length;
        const rows = {}, hearts = h('div', { class: 'hd1-hearts', 'aria-label': 'หัวใจ' });
        targets.forEach(d => { const dots = h('div', { class: 'hd1-dots' }); rows[d] = dots; side.append(h('div', { class: 'hd1-row' }, h('b', { class: 'hd1-big' }, String(d)), h('div', null, h('span', null, `เลข ${d}`), dots))); });
        const paint = () => { targets.forEach(d => { rows[d].innerHTML = Array.from({ length: need(d) }, (_, i) => `<i class="${i < got(d) ? 'on' : ''}"></i>`).join(''); }); hearts.innerHTML = [0, 1, 2].map(i => `<i class="${i < 3 - bad.size ? 'h' : ''}">♥</i>`).join(''); };
        let mag = 1, over = false; const magBtn = h('button', { class: 'hd1-mag', onclick: e => { e.stopPropagation(); if (!mag || over) return; const left = sc.items.map((it, n) => [it, n]).filter(([it, n]) => it.t && !found.has(n)); if (!left.length) return; mag = 0; magBtn.disabled = true; const [it] = pick(left), ox = rnd(-18, 18), oy = rnd(-18, 18);
          marks.insertAdjacentHTML('beforeend', `<circle class="hd1-zoom" cx="${it.x + ox}" cy="${it.y + oy}" r="${Math.max(54, it.s * 1.1)}" fill="rgba(255,240,180,.18)" stroke="#F2A03D" stroke-width="4" stroke-dasharray="10 7"/>`); setTimeout(() => marks.querySelector('.hd1-zoom')?.remove(), 2600); sfx.pop && sfx.pop(5); } }, '🔍 แว่นขยาย', h('small', null, 'ใช้ได้ 1 ครั้ง'));
        side.append(h('div', { class: 'hd1-warn' }, h('b', null, 'ระวังเลขหลอก!'), ' แตะผิดเสียหัวใจ'), hearts, magBtn);
        const mark = (n, ok) => { const it = sc.items[n], r = Math.max(22, it.s * .62); marks.insertAdjacentHTML('beforeend', ok ? `<g class="hd1-ok"><circle cx="${it.x}" cy="${it.y}" r="${r}" fill="none" stroke="#2BB673" stroke-width="4"/><circle cx="${it.x + r * .75}" cy="${it.y - r * .75}" r="11" fill="#2BB673" stroke="#fff" stroke-width="2.5"/><path d="M${it.x + r * .75 - 5} ${it.y - r * .75} l4 4 l7 -8" stroke="#fff" stroke-width="2.6" fill="none"/></g>` : `<g class="hd1-no"><circle cx="${it.x}" cy="${it.y}" r="${r}" fill="none" stroke="#E5487A" stroke-width="4" stroke-dasharray="6 5"/><path d="M${it.x - 9} ${it.y - 9} l18 18 m0 -18 l-18 18" stroke="#E5487A" stroke-width="4" stroke-linecap="round"/></g>`); };
        svg.addEventListener('click', e => { e.stopPropagation(); if (over) return; const g = e.target.closest('.hd1-d'); if (!g) return; const n = +g.dataset.n, it = sc.items[n]; if (found.has(n) || bad.has(n)) return;
          if (it.t) { found.add(n); mark(n, true); sfx.pop && sfx.pop(found.size); paint(); if (targets.every(d => got(d) === need(d))) { over = true; ctx.check(true); } return; }
          bad.add(n); mark(n, false); paint(); ctx.check(false, `ตรงนั้นคือเลข ${it.d} ไม่ใช่เลข ${a} หรือ ${b} ดูรูปร่างเลขให้ดีนะ`); });
        side.reveal = () => { over = true; sc.items.forEach((it, n) => { if (it.t && !found.has(n)) { found.add(n); mark(n, true); } }); paint(); };
        paint(); wrap.append(pane, side); wrap.addEventListener('click', e => e.stopPropagation()); bd.append(wrap);
      } };
  } });
