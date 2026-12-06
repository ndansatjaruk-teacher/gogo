/* =========================================================
   v349 (ผู้ใช้ขอ): แบบฝึกหัดเสริมท้ายเกมของแต่ละด่าน (L.extra) — ป.1 บทที่ 1 ด่าน 1 “ส่องหา นับให้ครบ” · ด่าน 2 “บอลลูนหลากสี” (นับ 6–10, บอลลูนลอยไปมา)
   ภาพฉากเดียว (ธีมเมืองตัวเลข) มีของหลายอย่าง บางชิ้นแอบอยู่ (หลังเมฆ ในหน้าต่าง หลังต้นไม้ ในพุ่ม หลังม้านั่ง ใต้น้ำ …)
   เด็กแตะของในภาพเพื่อติดเลขนับ แล้วเลือกจำนวนของแต่ละอย่างเอง (0 ถึง max)
   สุ่มใหม่ทุกครั้ง: ฉาก 3 แบบ (ถนนในเมือง / สวนสาธารณะ / ลานโรงเรียน) × ตำแหน่งเมฆ บ้าน ต้นไม้ พุ่ม บ่อน้ำ × ชนิดของ × จำนวน × จุดซ่อน
   ไฟล์นี้อยู่ก่อน app/lessons.js (lessons.js ตั้ง L.extra ของด่าน 1 และ 2)
   ========================================================= */
const SK1_INK = '#3A3366';
/* v355 (ผู้ใช้ขอ: ให้ดู 3 มิติ สวยขึ้น): สีพื้นทุกสีของภาพแบบฝึกหัดเสริม ป.1 กลายเป็นไล่เฉดอัตโนมัติ
   วงกลม/วงรี = ไล่แบบรัศมี (จุดสว่างซ้ายบน เงาเข้มขวาล่าง) · สี่เหลี่ยม/รูปหลายเหลี่ยม = ไล่บนลงล่าง
   gradient ทั้งหมดอยู่ใน <svg> ซ่อนตัวเดียวใน body (id ร่วมกันทั้งหน้า) · fill="url(#…) สีเดิม" — ถ้าหา gradient ไม่เจอก็ยังเห็นสีเดิม
   เงาตกกระทบ: filter #hfx-sh (ใช้ผ่าน CSS กับของที่แตะได้) */
const HFX = (() => {
  const made = new Map(); let host = null;
  const rgb = c => { let h = c.slice(1); if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const mix = (c, t, k) => '#' + rgb(c).map(v => Math.round(v + (t - v) * k).toString(16).padStart(2, '0')).join('');
  function ensure() { if (typeof document === 'undefined' || !document.body) return null; if (host && host.isConnected) return host;
    host = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); host.setAttribute('aria-hidden', 'true'); host.setAttribute('class', 'hfx-defs'); host.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    host.innerHTML = '<defs><filter id="hfx-sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="3.5" stdDeviation="2.4" flood-color="#2B2550" flood-opacity=".28"/></filter>' + [...made.values()].join('') + '</defs>';
    document.body.append(host); return host; }
  function f(c, kind) { if (typeof c !== 'string' || !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)) return c; const key = kind + c.slice(1).toLowerCase(), id = 'hfx-' + key;
    if (!made.has(key)) { const L = mix(c, 255, kind === 'r' ? .5 : .32), D = mix(c, 0, kind === 'r' ? .2 : .14);
      const g = kind === 'r' ? `<radialGradient id="${id}" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="${L}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${D}"/></radialGradient>`
        : `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${D}"/></linearGradient>`;
      made.set(key, g); const hst = ensure(); if (hst && !hst.querySelector('#' + id)) hst.firstChild.insertAdjacentHTML('beforeend', g); }
    else ensure();
    return `url(#${id}) ${c}`; }
  return { f, ensure };
})();
const sk1C = (x, y, r, f, s = SK1_INK, w = 2.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${HFX.f(f, 'r')}" stroke="${s}" stroke-width="${w}"/>`;
const sk1R = (x, y, w, h, f, s = SK1_INK, r = 6, sw = 2.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${HFX.f(f, 'l')}" stroke="${s}" stroke-width="${sw}"/>`;
const sk1P = (pts, f, s = SK1_INK, w = 2.5) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${HFX.f(f, 'l')}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const sk1E = (x, y, rx, ry, f, s = 'none', w = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${HFX.f(f, 'r')}" stroke="${s}" stroke-width="${w}"/>`;
const sk1G = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;

/* ---------- ของที่ให้นับ: วาดที่จุดล่างกลาง (0, 0) สูง H หน่วย · px = ขนาดจริงเมื่ออยู่ใกล้ ---------- */
const SK1_IT = {
  chick: { n: 'ลูกไก่', u: 'ตัว', H: 64, W: 60, px: 44, c: '#E09A12',
    d: () => `<g transform="translate(0 -17)">` + sk1E(0, 14, 20, 5, 'rgba(0,0,0,.12)') + sk1C(0, -14, 24, '#FFD84D', '#C99A1E') + `<path d="M-4 -38 q4 -10 8 0" stroke="#C99A1E" stroke-width="2.5" fill="#FFD84D"/>` + sk1C(-8, -18, 3.4, '#2B2550', 'none', 0) + sk1C(8, -18, 3.4, '#2B2550', 'none', 0) + sk1P([[-6, -10], [6, -10], [0, -2]], '#F5A23C', '#C47A1E', 1.5) + sk1E(-15, -8, 5, 3, '#FFB3B3') + sk1E(15, -8, 5, 3, '#FFB3B3') + sk1P([[-8, 10], [-4, 10], [-6, 14]], '#F5A23C', 'none', 0) + sk1P([[4, 10], [8, 10], [6, 14]], '#F5A23C', 'none', 0) + '</g>' },
  cat: { n: 'แมว', u: 'ตัว', H: 58, W: 66, px: 48, c: '#E5487A',
    d: () => `<g transform="translate(0 -2)">` + `<path d="M14 -6 q22 -4 16 -26" stroke="${SK1_INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 -6 q22 -4 16 -26" stroke="#F6B65A" stroke-width="3.5" fill="none" stroke-linecap="round"/>` + sk1E(0, -14, 16, 16, '#F6B65A', SK1_INK, 2.5) + sk1P([[-15, -38], [-12, -56], [-3, -44]], '#F6B65A') + sk1P([[15, -38], [12, -56], [3, -44]], '#F6B65A') + sk1C(0, -38, 15, '#F6B65A') + sk1C(-5, -40, 2.6, '#2B2550', 'none', 0) + sk1C(5, -40, 2.6, '#2B2550', 'none', 0) + sk1P([[-2, -34], [2, -34], [0, -31]], '#F07A9A', 'none', 0) + `<path d="M-4 -31 l-12 -2 M-4 -29 l-12 2 M4 -31 l12 -2 M4 -29 l12 2" stroke="${SK1_INK}" stroke-width="1"/>` + '</g>' },
  dog: { n: 'หมา', u: 'ตัว', H: 58, W: 66, px: 48, c: '#8A5A34',
    d: () => `<path d="M18 -20 q16 -6 12 -22" stroke="${SK1_INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M18 -20 q16 -6 12 -22" stroke="#D9A066" stroke-width="3.5" fill="none" stroke-linecap="round"/>` + sk1R(-14, -10, 8, 10, '#D9A066', SK1_INK, 3, 2) + sk1R(8, -10, 8, 10, '#D9A066', SK1_INK, 3, 2) + sk1E(0, -18, 21, 14, '#D9A066', SK1_INK, 2.5) + sk1C(-6, -40, 16, '#E8B983') + sk1E(-20, -38, 6, 12, '#8A5A34', SK1_INK, 2) + sk1E(8, -38, 6, 12, '#8A5A34', SK1_INK, 2) + sk1C(-11, -43, 2.6, '#2B2550', 'none', 0) + sk1C(-1, -43, 2.6, '#2B2550', 'none', 0) + sk1E(-6, -34, 4.5, 3.5, '#2B2550') + `<path d="M-6 -31 q0 5 -5 5 M-6 -31 q0 5 5 5" stroke="${SK1_INK}" stroke-width="1.5" fill="none"/>` },
  duck: { n: 'เป็ด', u: 'ตัว', H: 48, W: 64, px: 42, c: '#2F7BD0',
    d: () => sk1E(0, -14, 23, 14, '#FFFFFF', SK1_INK, 2.5) + `<path d="M-16 -16 q10 -10 22 0" stroke="#C9C3DD" stroke-width="3" fill="none"/>` + sk1C(15, -34, 12, '#FFFFFF') + sk1P([[25, -36], [36, -32], [25, -29]], '#F5A23C', '#C47A1E', 1.5) + sk1C(18, -37, 2.4, '#2B2550', 'none', 0) + sk1P([[-23, -16], [-31, -24], [-27, -12]], '#FFFFFF') },
  fish: { n: 'ปลา', u: 'ตัว', H: 26, W: 58, px: 26, c: '#E5487A',
    d: () => sk1P([[-18, -13], [-30, -24], [-30, -2]], '#FF9F43') + sk1E(0, -13, 20, 12, '#FFB15C', SK1_INK, 2.5) + sk1C(10, -16, 2.6, '#2B2550', 'none', 0) + `<path d="M-2 -21 q4 8 0 16" stroke="#E07A1F" stroke-width="2" fill="none"/>` },
  butterfly: { n: 'ผีเสื้อ', u: 'ตัว', H: 36, W: 48, px: 32, c: '#8E7CF0',
    d: () => sk1E(-11, -24, 11, 10, '#C9B5FF', SK1_INK, 2) + sk1E(11, -24, 11, 10, '#C9B5FF', SK1_INK, 2) + sk1E(-8, -9, 8, 7, '#FFB3D1', SK1_INK, 2) + sk1E(8, -9, 8, 7, '#FFB3D1', SK1_INK, 2) + `<path d="M0 -32 L0 -3 M0 -31 q-5 -6 -8 -6 M0 -31 q5 -6 8 -6" stroke="${SK1_INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` },
  balloon: { n: 'บอลลูน', u: 'ลูก', H: 106, W: 66, px: 78, c: '#E5487A',
    d: (f = '#FF9CB5', g = '#FFD3DE') => `<g transform="translate(0 -69)">` + `<path d="M-30 0 C-30 -48 30 -48 30 0 C30 22 10 34 0 40 C-10 34 -30 22 -30 0Z" fill="${HFX.f(f, 'r')}" stroke="${SK1_INK}" stroke-width="2.5"/>` + `<path d="M0 -36 C-12 -20 -12 20 0 40 C12 20 12 -20 0 -36Z" fill="${g}" stroke="${SK1_INK}" stroke-width="1.5"/>` + `<ellipse cx="-15" cy="-16" rx="6" ry="13" fill="#fff" opacity=".55" transform="rotate(20 -15 -16)"/><ellipse cx="-17" cy="4" rx="2.6" ry="4" fill="#fff" opacity=".45"/>` + `<line x1="-8" y1="40" x2="-9" y2="54" stroke="${SK1_INK}" stroke-width="1.5"/><line x1="8" y1="40" x2="9" y2="54" stroke="${SK1_INK}" stroke-width="1.5"/>` + sk1R(-11, 54, 22, 15, '#C98F5A', SK1_INK, 3, 2) + '</g>' },
  kite: { n: 'ว่าว', u: 'ตัว', H: 100, W: 64, px: 70, c: '#2F7BD0',
    d: (f = '#7FB8F0') => sk1P([[0, -100], [28, -70], [0, -32], [-28, -70]], f) + `<path d="M0 -100 L0 -32 M-28 -70 L28 -70" stroke="${SK1_INK}" stroke-width="2"/>` + `<path d="M0 -32 q-10 10 0 18 q10 8 2 14" stroke="${SK1_INK}" stroke-width="2" fill="none"/>` + sk1P([[-7, -22], [0, -18], [-7, -14]], '#FF8FA3', SK1_INK, 1.5) + sk1P([[7, -12], [0, -8], [7, -4]], '#FFD45E', SK1_INK, 1.5) },
  plane: { n: 'เครื่องบิน', u: 'ลำ', H: 66, W: 100, px: 46, c: '#2F7BD0',
    d: () => `<g transform="translate(0 -33)">` + `<path d="M-40 0 Q-40 -10 -26 -10 L28 -10 Q42 -8 46 0 Q42 8 28 10 L-26 10 Q-40 10 -40 0Z" fill="#fff" stroke="${SK1_INK}" stroke-width="2.5"/>` + sk1P([[-4, -10], [10, -10], [-10, -32], [-18, -32]], '#8FC1F2') + sk1P([[-4, 10], [10, 10], [-10, 32], [-18, 32]], '#8FC1F2') + sk1P([[-36, -6], [-30, -6], [-40, -24], [-46, -24]], '#8FC1F2') + sk1C(20, -2, 3, '#BFE3FF', SK1_INK, 1.5) + sk1C(8, -2, 3, '#BFE3FF', SK1_INK, 1.5) + '</g>' },
  car: { n: 'รถ', u: 'คัน', H: 48, W: 84, px: 40, c: '#1E9C70',
    d: (f = '#7FB8F0') => `<g transform="translate(0 -11)">` + `<path d="M-36 0 L-36 -16 Q-34 -22 -26 -22 L-16 -22 L-8 -36 L16 -36 L26 -22 L32 -22 Q38 -20 38 -12 L38 0 Z" fill="${HFX.f(f, 'l')}" stroke="${SK1_INK}" stroke-width="2.5" stroke-linejoin="round"/>` + sk1P([[-4, -32], [12, -32], [19, -22], [-10, -22]], '#DFF1FF', SK1_INK, 2) + sk1C(-20, 2, 9, '#4A4570') + sk1C(-20, 2, 3.5, '#DDD', 'none', 0) + sk1C(22, 2, 9, '#4A4570') + sk1C(22, 2, 3.5, '#DDD', 'none', 0) + sk1C(36, -12, 3, '#FFE9A8', 'none', 0) + '</g>' },
  ball: { n: 'ลูกบอล', u: 'ลูก', H: 32, W: 36, px: 28, c: '#E5487A',
    d: () => sk1C(0, -16, 15, '#FFFFFF') + `<path d="M0 -31 A15 15 0 0 1 13 -23 L0 -16 Z" fill="#FF6B8A"/><path d="M15 -16 A15 15 0 0 1 8 -3 L0 -16 Z" fill="#FFD45E"/><path d="M-6 -2 A15 15 0 0 1 -15 -14 L0 -16 Z" fill="#5AB1F0"/><path d="M-14 -22 A15 15 0 0 1 -6 -30 L0 -16 Z" fill="#7DD3A8"/>` + sk1C(0, -16, 15, 'none') }
};
const SK1_TINT = { car: ['#7FB8F0', '#FF8FA3', '#7DD3A8', '#FFC35C', '#B9A5F5'], balloon: [['#FF9CB5', '#FFD3DE'], ['#9FD4FF', '#D6EEFF'], ['#FFD45E', '#FFEAA6'], ['#B8A6FF', '#E4DCFF'], ['#8EE0B5', '#D2F5E2']], kite: ['#7FB8F0', '#FF8FA3', '#FFC35C', '#7DD3A8', '#B9A5F5'] };
/* v357: ของที่มีในคลัง ART ของเกมหลัก ใช้ภาพจาก ART (ลายเส้น สี เงา แบบเดียวกับเกมหลัก) — px = ขนาดจริงเมื่ออยู่ใกล้ */
[['chick', 44, 54, 46], ['cat', 42, 50, 48], ['dog', 40, 48, 52], ['duck', 35, 36, 52], ['fish', 27, 34, 54], ['ball', 28, 44, 44], ['car', 47, 38, 58]].forEach(([k, px, H, W]) => Object.assign(SK1_IT[k], { H, W, px, d: t => p1Art(k, 0, 0, 64, t ? { tint: ['coral', t] } : {}) })); /* H W = ขนาดเนื้อภาพจริงในกล่อง 64 (ใช้วางพื้นที่แตะ/ป้ายเลข) */
SK1_TINT.car = ['sky', 'coral', 'mint', 'yellow', 'lilac'];
const sk1Draw = (k, i = 0) => { const T = SK1_TINT[k], t = T ? T[i % T.length] : null; return Array.isArray(t) ? SK1_IT[k].d(...t) : SK1_IT[k].d(t || undefined); };
const sk1Icon = k => { const it = SK1_IT[k]; return `<svg viewBox="${-it.W / 2} ${-it.H - 4} ${it.W} ${it.H + 8}" aria-hidden="true">${p1Ink(sk1Draw(k))}</svg>`; };

/* ---------- ของประกอบฉาก (ไม่ได้ให้นับ) ---------- */
const sk1House = (x, y, k, wall, roof) => sk1G(x, y, k, sk1R(-44, -60, 88, 60, wall, SK1_INK, 4) + sk1P([[-54, -58], [0, -104], [54, -58]], roof) + sk1R(-12, -34, 24, 34, '#B98A5E', SK1_INK, 3, 2) + sk1R(-36, -48, 18, 16, '#BFE3FF', SK1_INK, 3, 2) + sk1R(18, -48, 18, 16, '#BFE3FF', SK1_INK, 3, 2));
const sk1Win = (x, y, k, dx) => `<rect x="${x + (dx - 9) * k}" y="${y - 48 * k}" width="${18 * k}" height="${16 * k}" rx="3" fill="none" stroke="${SK1_INK}" stroke-width="2.3"/><line x1="${x + dx * k}" y1="${y - 48 * k}" x2="${x + dx * k}" y2="${y - 32 * k}" stroke="${SK1_INK}" stroke-width="1.5"/>`;
const sk1Tree = (x, y, k = 1) => p1Move('p1-sway', sk1G(x, y, k, sk1R(-7, -34, 14, 34, '#A9744A', SK1_INK, 3, 2) + sk1C(0, -62, 34, '#7CCB7A') + sk1C(-10, -72, 11, '#A6E09D', 'none', 0)), -Math.random() * 4);
const sk1Bush = (x, y, k = 1, f = '#8FD08A') => sk1G(x, y, k, sk1C(-24, -10, 20, f) + sk1C(24, -10, 20, f) + sk1C(0, -22, 24, f) + `<rect x="-40" y="-12" width="80" height="14" fill="${f}"/><path d="M-44 2 L44 2" stroke="${SK1_INK}" stroke-width="2.5"/>` + sk1C(-8, -28, 5, '#B8E6B2', 'none', 0) + sk1C(18, -16, 4, '#B8E6B2', 'none', 0));
const sk1Cloud = (x, y, k = 1) => p1Move('p1-drift', sk1G(x, y, k, sk1E(0, 0, 54, 22, '#fff') + sk1E(-20, -14, 30, 20, '#fff') + sk1E(16, -18, 26, 18, '#fff')), -Math.random() * 10);
const sk1Sun = (x, y) => [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="${x + 34 * Math.cos(a * Math.PI / 180)}" y1="${y + 34 * Math.sin(a * Math.PI / 180)}" x2="${x + 46 * Math.cos(a * Math.PI / 180)}" y2="${y + 46 * Math.sin(a * Math.PI / 180)}" stroke="#F7B731" stroke-width="5" stroke-linecap="round"/>`).join('') + sk1C(x, y, 26, '#FFD84D', '#F2A71B', 3) + sk1C(x - 8, y - 4, 2.5, '#2B2550', 'none', 0) + sk1C(x + 8, y - 4, 2.5, '#2B2550', 'none', 0) + `<path d="M${x - 8} ${y + 6} q8 7 16 0" stroke="#2B2550" stroke-width="2" fill="none"/>`;
const sk1Flower = (x, y, f) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 14}" stroke="#5DAA5A" stroke-width="2.5"/>` + [0, 72, 144, 216, 288].map(a => sk1E(x + 5 * Math.cos(a * Math.PI / 180), y + 5 * Math.sin(a * Math.PI / 180), 4.5, 4.5, f)).join('') + sk1C(x, y, 3, '#FFE066', 'none', 0);
const sk1Lamp = (x, y) => sk1R(x - 3, y - 92, 6, 92, '#8E86B5', SK1_INK, 2, 1.5) + `<path d="M${x} ${y - 92} q0 -14 16 -14" stroke="${SK1_INK}" stroke-width="4" fill="none"/>` + sk1R(x + 10, y - 110, 16, 12, '#FFE9A8', SK1_INK, 4, 2);
const sk1Fence = (y, x0 = 0, x1 = 700) => { let f = `<rect x="${x0}" y="${y + 6}" width="${x1 - x0}" height="5" fill="#fff" stroke="#C9BFDF" stroke-width="1"/>`; for (let x = x0 + 8; x < x1; x += 22) f += sk1P([[x, y + 22], [x, y - 2], [x + 5, y - 8], [x + 10, y - 2], [x + 10, y + 22]], '#FFFFFF', '#C9BFDF', 1.5); return f; };
const sk1Hills = () => `<path d="M0 262 Q120 214 250 244 Q380 274 500 230 Q610 196 700 236 L700 520 L0 520Z" fill="#E2F3D7"/><path d="M0 316 Q160 286 350 308 Q540 330 700 296 L700 520 L0 520Z" fill="#CBEAB9"/>`;
const SK1_FL = ['#FF8FB1', '#B49CF5', '#FFB36B', '#7FB8F0'];

/* ช่องวาง (slot): { x, y = จุดล่างกลาง, d = ระยะ (1 ใกล้ · น้อยกว่า 1 ไกล/เล็ก), t = ชนิดที่วางได้, w = ที่ซ่อน (ไม่มี = มองเห็นชัด) }
   ของที่วางในช่องจะถูกวาด “ตรงตำแหน่งนั้นในลำดับการวาด” — สิ่งที่วาดต่อจากช่อง (เมฆ พุ่ม กรอบหน้าต่าง ต้นไม้ …) จึงบังของชิ้นนั้น */
const SK1_MOVE = { chick: 'p1-bob', cat: 'p1-bob', dog: 'p1-bob', duck: 'p1-bob', fish: 'p1-swim', butterfly: 'p1-float', kite: 'p1-sway' }; /* v357 ขยับเบา ๆ */
const SK1_SKY0 = ['balloon', 'kite', 'plane'], SK1_SKY1 = ['balloon', 'kite', 'plane', 'butterfly'];
function sk1Sky(S) {
  S.push(`<rect width="700" height="520" fill="url(#sk1sky)"/>`);
  const cols = [70, 185, 300, 415, 530, 640], rows = [70, 162], sunL = Math.random() < .5, pts = [];
  rows.forEach((y, r) => cols.forEach((x, c) => { if (r === 0 && c === (sunL ? 0 : 5)) return; pts.push({ x: x + rnd(-12, 12), y, r }); }));
  S.push(sk1Sun(sunL ? 64 : 636, 56));
  const cl = shuffle(pts.map((_, i) => i)).slice(0, 3);
  pts.forEach((p, i) => { const t = p.r ? SK1_SKY1 : SK1_SKY0;
    if (cl.includes(i)) { S.push({ x: p.x, y: p.y + 36, d: .85, t, w: 'หลังเมฆ' }); S.push(sk1Cloud(p.x + 30, p.y - 14, 1)); }
    else S.push({ x: p.x, y: p.y + 36, d: p.r ? .85 : .7, t }); });
}
function sk1Ground(S, xs, y, bushes, t, flowers = true) {
  const bz = shuffle(xs.map((_, i) => i)).slice(0, bushes);
  xs.forEach((x, i) => { if (bz.includes(i)) { S.push({ x, y: y - 4, d: .9, t, w: 'ในพุ่มไม้' }); S.push(sk1Bush(x - 6, y + 14, .9)); } else S.push({ x, y, d: 1, t }); });
  if (flowers) xs.slice(0, -1).forEach((x, i) => { const fx = (x + xs[i + 1]) / 2; if (Math.random() < .7) S.push(sk1Flower(fx - 8, y - 30, pick(SK1_FL)) + sk1Flower(fx + 10, y - 22, pick(SK1_FL))); if (Math.random() < .6) S.push({ x: fx, y: y - 24, d: .95, t: ['butterfly'] }); });
}
const SK1_TPL = {
  street: { name: 'ถนนในเมือง', kinds: ['chick', 'cat', 'dog', 'car', 'balloon', 'kite', 'ball', 'butterfly', 'plane'], absent: ['duck', 'fish', 'plane'],
    build(S) {
      sk1Sky(S); S.push(sk1Hills());
      const spots = [110, 255, 400, 545], tr = rnd(0, 3), walls = shuffle([['#FFD9E2', '#F0708F'], ['#D7EBFF', '#7A8CF0'], ['#FFF0C2', '#F2A03D'], ['#E2F6E6', '#3FAE7A']]);
      S.push(sk1Tree(24, 324, .8) + sk1Tree(680, 326, .8));
      spots.forEach((x, i) => { const y = 332;
        if (i === tr) { S.push({ x: x + 12, y: y + 2, d: .7, t: ['chick', 'cat', 'dog'], w: 'หลังต้นไม้' }); S.push(sk1Tree(x, y + 4, 1.05)); return; }
        const k = 1.05, [wl, rf] = walls[i]; S.push(sk1House(x, y, k, wl, rf));
        [-27, 27].forEach(dx => { S.push({ x: x + dx * k, y: y - 33 * k, d: .46, t: ['chick', 'cat'], w: 'ในหน้าต่าง' }); S.push(sk1Win(x, y, k, dx)); });
        S.push({ x: x + 24 * k, y: y - 82 * k, d: .62, t: ['cat', 'chick'] }); });
      S.push(sk1Fence(338));
      const fb = shuffle([70, 190, 330, 470, 610]).slice(0, 2);
      fb.forEach(x => { S.push({ x, y: 368, d: .82, t: ['chick', 'cat', 'dog', 'ball', 'car'], w: 'หลังพุ่มไม้' }); S.push(sk1Bush(x, 374, 1)); });
      S.push(`<rect x="0" y="378" width="700" height="86" fill="#DCD7EA"/><line x1="0" y1="421" x2="700" y2="421" stroke="#fff" stroke-width="5" stroke-dasharray="26 18"/>`);
      S.push(sk1Lamp(pick([170, 200]), 380) + sk1Lamp(pick([500, 530]), 380));
      [90, 260, 430, 600].forEach(x => S.push({ x, y: 420, d: 1, t: ['car'] })); [175, 345, 515].forEach(x => S.push({ x, y: 462, d: 1, t: ['car'] }));
      S.push(`<rect x="0" y="462" width="700" height="58" fill="#BFE3A8"/>`);
      sk1Ground(S, [55, 150, 245, 340, 435, 530, 625], 514, 2, ['chick', 'cat', 'dog', 'ball']);
    } },
  park: { name: 'สวนสาธารณะ', kinds: ['duck', 'fish', 'chick', 'cat', 'dog', 'ball', 'kite', 'butterfly', 'balloon'], absent: ['car', 'plane'],
    build(S) {
      sk1Sky(S); S.push(sk1Hills());
      const pl = Math.random() < .5, px = pl ? 250 : 450, sp = shuffle(pl ? [530, 640] : [60, 175]);
      /* ต้นไม้ใหญ่ 3 ต้น มีกิ่งให้แมว/ลูกไก่นั่ง และหลังลำต้นให้แอบ */
      const tx = pl ? [60, 330, 470] : [240, 380, 640];
      tx.forEach(x => { const y = 338, k = 1.2; S.push({ x: x + 14, y: y + 2, d: .66, t: ['chick', 'cat', 'dog'], w: 'หลังต้นไม้' }); S.push(sk1Tree(x, y, k));
        S.push(`<path d="M${x + 4} ${y - 44 * k} q22 -4 ${40 * k} -14" stroke="#A9744A" stroke-width="7" stroke-linecap="round" fill="none"/>`); S.push({ x: x + 34 * k, y: y - 56 * k, d: .5, t: ['cat', 'chick'] }); });
      /* สไลเดอร์ + ม้านั่ง */
      const sx = sp[0], bx = sp[1];
      S.push({ x: sx - 4, y: 420, d: .8, t: ['ball', 'dog', 'cat', 'chick'], w: 'ใต้สไลเดอร์' });
      S.push(`<path d="M${sx - 40} 420 L${sx - 22} 346 L${sx + 6} 346 L${sx + 58} 420" stroke="${SK1_INK}" stroke-width="2.5" fill="none"/>` + sk1P([[sx + 2, 344], [sx + 12, 344], [sx + 66, 418], [sx + 52, 420]], '#FF8FA3') + sk1R(sx - 28, 338, 40, 10, '#FFC35C', SK1_INK, 3, 2) + [0, 1, 2, 3].map(i => `<line x1="${sx - 38 + i * 4.5}" y1="${412 - i * 18}" x2="${sx - 24 + i * 4.5}" y2="${412 - i * 18}" stroke="${SK1_INK}" stroke-width="2.5"/>`).join(''));
      S.push({ x: sx - 8, y: 338, d: .6, t: ['chick', 'cat'] });
      S.push({ x: bx, y: 442, d: .8, t: ['cat', 'dog', 'chick', 'ball'], w: 'หลังม้านั่ง' });
      S.push(sk1R(bx - 50, 410, 100, 9, '#C98F5A', SK1_INK, 3, 2) + sk1R(bx - 50, 424, 100, 9, '#C98F5A', SK1_INK, 3, 2) + sk1R(bx - 54, 438, 108, 10, '#B07A48', SK1_INK, 3, 2) + sk1R(bx - 46, 446, 8, 20, '#8E86B5', SK1_INK, 2, 1.5) + sk1R(bx + 38, 446, 8, 20, '#8E86B5', SK1_INK, 2, 1.5));
      /* บ่อน้ำ: เป็ดลอยน้ำ (เห็นชัด) · ปลาโผล่ครึ่งตัว (ครึ่งล่างจมน้ำ) */
      S.push(sk1E(px, 428, 156, 54, '#C9C2B4') + sk1E(px, 428, 146, 46, '#9ED3F5') + sk1E(px - 60, 446, 18, 7, '#7CCB7A') + sk1E(px + 96, 416, 14, 6, '#7CCB7A'));
      [[-92, 420], [-6, 452], [84, 432]].forEach(([dx, y]) => S.push({ x: px + dx, y, d: .9, t: ['duck'] }));
      [[-40, 414], [42, 410], [100, 452]].forEach(([dx, y]) => { S.push({ x: px + dx, y: y + 6, d: 1, t: ['fish'], w: 'ในน้ำ' }); S.push(sk1E(px + dx, y + 2, 26, 7, '#9ED3F5') + `<path d="M${px + dx - 22} ${y - 2} q11 -6 22 0 q11 6 22 0" stroke="#fff" stroke-width="2" fill="none"/>`); });
      sk1Ground(S, pl ? [430, 530, 630] : [60, 160, 260], 514, 1, ['chick', 'cat', 'dog', 'ball']);
      (pl ? [40, 130] : [560, 650]).forEach(x => S.push({ x, y: 508, d: 1, t: ['chick', 'cat', 'dog', 'ball'] }));
    } },
  school: { name: 'ลานโรงเรียน', kinds: ['chick', 'cat', 'dog', 'ball', 'car', 'kite', 'balloon', 'butterfly', 'plane'], absent: ['duck', 'fish'],
    build(S) {
      sk1Sky(S); S.push(sk1Hills());
      const bx = rnd(300, 380), bw = 300, by = 336;
      S.push(sk1Tree(60, 340, 1.1)); S.push({ x: 72, y: 342, d: .66, t: ['chick', 'cat', 'dog'], w: 'หลังต้นไม้' }); S.push(sk1R(60 + 2 - 7 * 1.1, 340 - 34 * 1.1, 14 * 1.1, 34 * 1.1, '#A9744A', SK1_INK, 3, 2));
      S.push(sk1Tree(660, 344, 1)); S.push({ x: 650, y: 346, d: .66, t: ['chick', 'cat', 'dog'], w: 'หลังต้นไม้' }); S.push(sk1R(660 - 7, 344 - 34, 14, 34, '#A9744A', SK1_INK, 3, 2));
      S.push(sk1R(bx - bw / 2, by - 118, bw, 118, '#FFF3DD', SK1_INK, 4) + sk1P([[bx - bw / 2 - 12, by - 116], [bx, by - 160], [bx + bw / 2 + 12, by - 116]], '#E86A5C') + sk1R(bx - 22, by - 52, 44, 52, '#B98A5E', SK1_INK, 3, 2) + sk1R(bx - 46, by - 150, 92, 22, '#fff', SK1_INK, 8, 2) + `<text x="${bx}" y="${by - 134}" text-anchor="middle" font-size="14" font-weight="800" fill="#C47A1E">โรงเรียน</text>`);
      [[-110, -98], [-55, -98], [55, -98], [110, -98], [-110, -52], [-55, -52], [55, -52], [110, -52]].forEach(([dx, dy]) => { const x = bx + dx, y = by + dy;
        S.push(`<rect x="${x - 17}" y="${y - 14}" width="34" height="28" rx="3" fill="#BFE3FF" stroke="${SK1_INK}" stroke-width="2"/>`); S.push({ x, y: y + 13, d: .5, t: ['chick', 'cat'], w: 'ในหน้าต่าง' }); S.push(`<rect x="${x - 17}" y="${y - 14}" width="34" height="28" rx="3" fill="none" stroke="${SK1_INK}" stroke-width="2.3"/><line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y + 14}" stroke="${SK1_INK}" stroke-width="1.5"/>`); });
      S.push(`<rect x="0" y="${by}" width="700" height="${520 - by}" fill="#F3E6C8"/>`);
      const fx = bx + bw / 2 + 40; S.push(`<line x1="${Math.min(fx, 600)}" y1="${by + 4}" x2="${Math.min(fx, 600)}" y2="${by - 170}" stroke="#8E86B5" stroke-width="5"/>` + sk1P([[Math.min(fx, 600) + 2, by - 168], [Math.min(fx, 600) + 50, by - 156], [Math.min(fx, 600) + 2, by - 144]], '#7FB8F0'));
      shuffle([bx - 120, bx - 30, bx + 70]).slice(0, 2).forEach(x => { S.push({ x, y: by + 12, d: .8, t: ['chick', 'cat', 'dog', 'ball'], w: 'หลังพุ่มไม้' }); S.push(sk1Bush(x, by + 22, .85)); });
      /* ลานจอดรถ (ซ้าย) · สนามฟุตบอล (ขวา) */
      S.push(`<rect x="0" y="392" width="240" height="70" fill="#DCD7EA"/>` + [80, 160].map(x => `<line x1="${x}" y1="392" x2="${x}" y2="462" stroke="#fff" stroke-width="3"/>`).join(''));
      [40, 120, 200].forEach(x => S.push({ x, y: 452, d: .95, t: ['car'] }));
      S.push(`<rect x="270" y="388" width="420" height="120" rx="10" fill="#A9DE9A" stroke="#fff" stroke-width="3"/><line x1="480" y1="388" x2="480" y2="508" stroke="#fff" stroke-width="3"/><circle cx="480" cy="448" r="26" fill="none" stroke="#fff" stroke-width="3"/>` + sk1R(272, 426, 16, 44, 'none', '#fff', 2, 3) + sk1R(672, 426, 16, 44, 'none', '#fff', 2, 3));
      [[320, 430], [400, 478], [540, 420], [600, 492], [660, 410], [450, 500]].forEach(([x, y]) => S.push({ x, y, d: 1, t: ['ball', 'dog', 'chick', 'cat'] }));
      sk1Ground(S, [40, 120, 200], 512, 1, ['chick', 'cat', 'dog', 'ball'], false);
      S.push(sk1Flower(240, 486, pick(SK1_FL)) + sk1Flower(256, 496, pick(SK1_FL))); S.push({ x: 248, y: 470, d: 1, t: ['butterfly'] });
    } }
};

/* ---------- สร้างฉากสุ่ม: เลือกชนิด จำนวน และช่องวาง ---------- */
function sk1Make(tplKey, max = 5) {
  const T = SK1_TPL[tplKey], S = []; T.build(S);
  const slots = S.filter(o => typeof o === 'object');
  const ok = (s, k) => s.t.includes(k) && !s.k;
  const usable = T.kinds.filter(k => slots.some(s => ok(s, k) && !s.w));
  const zero = Math.random() < .6, nK = zero ? 4 : 5;
  const SKY = ['balloon', 'kite', 'plane']; let kinds = []; shuffle(usable).forEach(k => { if (kinds.length < nK && !(SKY.includes(k) && kinds.filter(x => SKY.includes(x)).length >= 2)) kinds.push(k); }); /* ท้องฟ้าไม่เกิน 2 ชนิด ของบนพื้นจะได้เด่น */
  kinds.sort((a, b) => slots.filter(s => s.t.includes(a)).length - slots.filter(s => s.t.includes(b)).length);
  const counts = {}, used = new Set();
  kinds.forEach(k => { let want = rnd(1, max); const vis = shuffle(slots.filter(s => ok(s, k) && !s.w)), hid = shuffle(slots.filter(s => ok(s, k) && s.w));
    if (!vis.length) return; const take = [vis.shift()];
    if (want >= 2 && hid.length) take.push(hid.shift());
    const rest = shuffle([...vis, ...hid]); while (take.length < want && rest.length) take.push(rest.shift());
    take.forEach((s, i) => { s.k = k; s.i = i; }); counts[k] = take.length; used.add(k); });
  kinds = kinds.filter(k => counts[k]);
  if (zero || kinds.length < 4) { const ab = shuffle(T.absent.filter(k => !used.has(k)))[0] || shuffle(Object.keys(SK1_IT).filter(k => !used.has(k)))[0]; counts[ab] = 0; kinds.push(ab); }
  const items = [];
  const svg = S.map(o => { if (typeof o === 'string') return o; if (!o.k) return ''; const it = SK1_IT[o.k], sc = it.px * o.d / it.H, n = items.length;
    items.push({ k: o.k, x: o.x, y: o.y, top: o.y - it.H * sc, w: o.w || '' });
    const hw = Math.max(it.W * sc, 40) / sc, hh = Math.max(it.H * sc, 40) / sc; /* พื้นที่แตะอย่างน้อย 40 หน่วย — ของเล็ก/ของที่แอบ แตะโดนง่าย */
    return `<g class="sk1-it${o.w ? ' hid' : ''}" data-n="${n}" data-k="${o.k}">` + sk1G(o.x, o.y, +sc.toFixed(3), `<rect class="sk1-hit" x="${-hw / 2}" y="${-it.H / 2 - hh / 2}" width="${hw}" height="${hh}" fill="transparent"/>` + (SK1_MOVE[o.k] ? p1Move(SK1_MOVE[o.k], sk1Draw(o.k, o.i), -Math.random() * 3) : sk1Draw(o.k, o.i))) + '</g>'; }).join('');
  return { tpl: tplKey, svg, items, counts, rows: shuffle(kinds) };
}

/* ---------- บอลลูนหลากสี (ป.1 บทที่ 1 ด่าน 2 นับ 6–10): ฉากเมือง บอลลูนลอยไปมาเล็กน้อย นับบอลลูนแต่ละสี ---------- */
const SK1_BCOL = [['แดง', '#F25C6B', '#FFC2C9', '#C83246'], ['เหลือง', '#FFD23F', '#FFF0B3', '#C99A00'], ['ฟ้า', '#5AAEF2', '#CFE8FF', '#2F7BD0'], ['เขียว', '#4CC48A', '#C8F0DC', '#1E9C70'], ['ม่วง', '#A77BF3', '#E4D8FF', '#7652C9']];
const sk1City = () => { let s = ''; const cols = ['#FFE0E6', '#DCEBFF', '#FFF1C9', '#E3F5E5', '#ECE4FF'], ws = [];
  for (let x = -10; x < 700;) { const w = rnd(70, 110), hh = rnd(70, 140); ws.push([x, w, hh]); x += w + rnd(4, 10); }
  ws.forEach(([x, w, hh], i) => { const y = 520 - hh; s += sk1R(x, y, w, hh + 8, cols[i % 5], SK1_INK, 5, 2.5); for (let r = y + 14; r < 500; r += 26) for (let c = x + 12; c < x + w - 18; c += 24) s += `<rect x="${c}" y="${r}" width="12" height="14" rx="2" fill="#BFE3FF" stroke="${SK1_INK}" stroke-width="1.5"/>`; });
  return s; };
function sk1BalloonScene(min = 6, max = 10, nCol = 3) {
  const cols = shuffle(SK1_BCOL).slice(0, nCol), vals = shuffle(range(min, max)).slice(0, nCol), counts = {}, info = {};
  const pts = [], total = vals.reduce((a, b) => a + b, 0);
  for (let t = 0; t < 6000 && pts.length < total; t++) { const x = 40 + Math.random() * 620, y = 96 + Math.random() * 300; if (pts.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.1) > 58)) pts.push([x, y]); }
  const kinds = []; cols.forEach((c, i) => { const k = 'b' + c[0]; counts[k] = vals[i]; info[k] = { n: 'สี' + c[0], u: 'ลูก', c: c[3], icon: `<svg viewBox="-34 -108 68 112" aria-hidden="true">${p1Ink(SK1_IT.balloon.d(c[1], c[2]))}</svg>` }; for (let j = 0; j < vals[i]; j++) kinds.push([k, c]); });
  shuffle(kinds); const items = [];
  let svg = `<rect width="700" height="520" fill="url(#sk1sky)"/>` + sk1Sun(Math.random() < .5 ? 60 : 640, 50) + [0, 1, 2].map(() => sk1Cloud(rnd(60, 640), rnd(60, 320), .9)).join('') + sk1City();
  kinds.forEach(([k, c], n) => { if (!pts[n]) return; const [x, y] = pts[n], sc = 62 / 106, dx = rnd(-9, 9) || 5, dy = rnd(-10, 10) || -6, du = (2.4 + Math.random() * 2.4).toFixed(2), de = (-Math.random() * 4).toFixed(2);
    items.push({ k, x, y, top: y - 62, w: '' });
    svg += `<g class="sk1-it sk1-fl" data-n="${n}" data-k="${k}" style="--dx:${dx}px;--dy:${dy}px;animation-duration:${du}s;animation-delay:${de}s">` + sk1G(x.toFixed(1), y.toFixed(1), sc.toFixed(3), `<rect x="-40" y="-100" width="80" height="104" fill="transparent"/>` + SK1_IT.balloon.d(c[1], c[2])) + '</g>'; });
  Object.keys(counts).forEach(k => { counts[k] = items.filter(i => i.k === k).length; });
  return { tpl: 'balloon', name: 'ท้องฟ้าเมืองตัวเลข', svg, items, counts, rows: Object.keys(counts), info, ride: true };
}

/* ---------- ส่วนเล่นร่วม: ภาพ (แตะติดเลข) + แถวคำตอบ 0..max ---------- */
function sk1Mount(b, ctx, sc, max, lo = 0) { /* ปุ่มคำตอบ lo..max (บอลลูน 6–10 ตอบได้แค่ 6–10) */
  const wrap = h('div', { class: 'sk1 ia' }), pane = h('div', { class: 'sk1-pane' }), list = h('div', { class: 'sk1-rows rvl' });
  pane.innerHTML = `<svg viewBox="0 0 700 520" class="sk1-scene" role="img" aria-label="ภาพ${sc.name}"><defs><linearGradient id="sk1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFEAFF"/><stop offset="1" stop-color="#F4FAFF"/></linearGradient><clipPath id="sk1cl"><rect width="700" height="520" rx="22"/></clipPath></defs><g clip-path="url(#sk1cl)">${p1Ink(sc.svg)}<g class="sk1-tags"></g></g></svg>`;
  const tip = h('div', { class: 'sk1-tip' }, 'แตะของในภาพ จะขึ้นเลขให้นับ'); pane.append(tip);
  const svg = pane.querySelector('svg'), tapped = {}, info = k => sc.info[k];
  const tagL = svg.querySelector('.sk1-tags'); /* ฉากนิ่ง: ป้ายเลขอยู่ชั้นบนสุด (ไม่ถูกพุ่ม/เมฆบัง) · บอลลูนลอย: ป้ายอยู่ในบอลลูน ลอยไปด้วยกัน */
  const drawTags = () => { svg.querySelectorAll('.sk1-tag').forEach(t => t.remove()); Object.entries(tapped).forEach(([k, arr]) => arr.forEach((n, j) => { const it = sc.items[n], y = Math.max(16, it.top - 4), g = sc.ride ? svg.querySelector(`.sk1-it[data-n="${n}"]`) : tagL;
    g && g.insertAdjacentHTML('beforeend', `<g class="sk1-tag"><circle cx="${it.x}" cy="${y}" r="14" fill="${info(k).c}" stroke="#fff" stroke-width="3"/><text x="${it.x}" y="${y + 5.5}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${j + 1}</text></g>`); })); };
  let doneAll = false; const wrong = {}, left = new Set(sc.rows), rowEl = {};
  svg.addEventListener('click', e => { e.stopPropagation(); if (doneAll) return; const g = e.target.closest('.sk1-it'); if (!g) return; const n = +g.dataset.n, k = g.dataset.k, a = tapped[k] = tapped[k] || [];
    tip.classList.add('gone'); const at = a.indexOf(n); if (at >= 0) a.splice(at, 1); else { a.push(n); sfx.pop && sfx.pop(Math.min(a.length - 1, 9)); } g.classList.toggle('on', at < 0); if (sc.ride && at < 0) g.parentNode.append(g); /* บอลลูนที่แตะขึ้นมาอยู่หน้าสุด ป้ายเลขไม่ถูกบัง */ drawTags(); });
  sc.rows.forEach(k => { const it = info(k), r = h('div', { class: 'sk1-row', 'data-k': k });
    const ic = h('div', { class: 'sk1-ic' }); ic.innerHTML = it.icon;
    const nums = h('div', { class: 'sk1-nums' + (max - lo > 5 ? ' two' : '') });
    for (let v = lo; v <= max; v++) nums.append(h('button', { class: 'sk1-n', 'data-v': v, 'aria-label': `${it.n} ${v} ${it.u}`, onclick: ev => { ev.stopPropagation(); answer(k, v, ev.currentTarget); } }, String(v)));
    r.append(ic, h('div', { class: 'sk1-q' }, h('b', { class: it.n.length > 6 ? 'lg' : '' }, it.n), h('span', null, `กี่${it.u}?`)), nums, h('i', { class: 'sk1-ck' }));
    list.append(r); rowEl[k] = r; });
  function answer(k, v, btn) {
    if (doneAll || !left.has(k)) return; const r = rowEl[k];
    if (v === sc.counts[k]) { btn.classList.add('on'); r.classList.add('ok'); left.delete(k); sfx.pop && sfx.pop(3);
      if (!left.size) { doneAll = true; svg.classList.add('sk1-win'); ctx.check(true); } else ctx.progress && ctx.progress(); return; }
    wrong[k] = (wrong[k] || 0) + 1; btn.classList.remove('bad'); void btn.offsetWidth; btn.classList.add('bad');
    if (wrong[k] >= 2) svg.querySelectorAll(`.sk1-it.hid[data-k="${k}"]`).forEach(g => g.classList.add('peek'));
    ctx.check(false, sc.hint(k));
  }
  list.reveal = () => { doneAll = true; tip.classList.add('gone'); sc.rows.forEach(k => { const r = rowEl[k]; if (r.classList.contains('ok')) return; r.classList.add('ok', 'shown'); r.querySelector(`.sk1-n[data-v="${sc.counts[k]}"]`).classList.add('on'); });
    sc.items.forEach((it, n) => { (tapped[it.k] = tapped[it.k] || []).includes(n) || tapped[it.k].push(n); }); svg.querySelectorAll('.sk1-it').forEach(g => g.classList.add('on')); svg.querySelectorAll('.sk1-it.hid').forEach(g => g.classList.add('peek')); drawTags(); };
  wrap.append(pane, list); wrap.addEventListener('click', e => e.stopPropagation()); b.append(wrap);
}

Object.assign(Q, {
  /* ภาพส่องหา (เมือง/สวน/โรงเรียน) นับของแต่ละอย่าง 0..max — บางชิ้นแอบอยู่ */
  seekCount({ tpl, max = 5 } = {}) {
    const sc = sk1Make(tpl || pick(Object.keys(SK1_TPL)), max), seed = Object.entries(sc.counts).map(([k, v]) => k + v).join(',');
    sc.name = SK1_TPL[sc.tpl].name; sc.info = {}; sc.rows.forEach(k => { const it = SK1_IT[k]; sc.info[k] = { n: it.n, u: it.u, c: it.c, icon: sk1Icon(k) }; });
    sc.hint = k => { const it = SK1_IT[k], w = [...new Set(sc.items.filter(x => x.k === k && x.w).map(x => x.w))];
      return w.length ? `${it.n}บาง${it.u}แอบอยู่${w.join(' ')} แตะทีละ${it.u}แล้วนับใหม่นะ` : `ลองมองหา${it.n}ให้ทั่วภาพ แตะทีละ${it.u} จะขึ้นเลขให้นับ`; };
    const prompt = `แบบฝึกหัดเสริม: ส่องหาให้ทั่ว${sc.name} แล้วนับว่ามีแต่ละอย่างกี่อัน`;
    return { prompt, say: prompt.replace('แบบฝึกหัดเสริม: ', '') + ' บางอย่างแอบซ่อนอยู่นะ', __sig: 'seekCount ' + sc.tpl + ' ' + seed + ' ' + Math.random().toString(36).slice(2, 7), __kind: 'seekCount', __seek: sc,
      mount(b, ctx) { sk1Mount(b, ctx, sc, max); } };
  },
  /* บอลลูนหลากสีลอยไปมา นับบอลลูนแต่ละสี (แต่ละสี min..max ลูก ไม่ซ้ำกัน) */
  balloonCount({ min = 6, max = 10, colors = 3 } = {}) {
    const sc = sk1BalloonScene(min, max, colors), seed = Object.entries(sc.counts).map(([k, v]) => k + v).join(',');
    sc.hint = k => `บอลลูน${sc.info[k].n}ลอยไปมา แตะทีละลูก จะขึ้นเลขให้นับ ลูกที่แตะแล้วจะมีเลขติดไปด้วย`;
    const prompt = 'แบบฝึกหัดเสริม: บอลลูนลอยอยู่เหนือเมือง นับว่าบอลลูนแต่ละสีมีกี่ลูก';
    return { prompt, say: 'บอลลูนลอยอยู่เหนือเมือง นับว่าบอลลูนแต่ละสีมีกี่ลูก บอลลูนขยับได้นะ ดูดี ๆ', __sig: 'balloonCount ' + seed + ' ' + Math.random().toString(36).slice(2, 7), __kind: 'balloonCount', __seek: sc,
      mount(b, ctx) { sk1Mount(b, ctx, sc, max, min); } };
  } });
