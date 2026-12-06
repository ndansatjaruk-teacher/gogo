/* =========================================================
   v357 (ผู้ใช้ขอ: ลายเส้นและการจัดวางของแบบฝึกหัดเสริม ป.1 ต้องไปทางเดียวกับเกมหลัก “ไม่ให้กระโดดเกิน”)
   ชุดเครื่องมือกลางของแบบฝึกหัดเสริม ป.1 — ใช้กับ p1sk p1hd p1cm p1pw p1ax p1sx p1tx
   · p1Line(สี)  เส้นขอบสีเดียวกับเนื้อ (เข้มลง) ตามกฎของ art.js “เส้นขอบสีเข้ากับเนื้อ ไม่ใช้สีดำ”
   · p1Ink(svg)   เปลี่ยนเส้นขอบสีหมึกเข้ม (#3A3366 ของภาพชุดเก่า) เป็นเส้นสีเดียวกับเนื้อ บางลงเท่าเส้นของ ART
   · p1Art(key, x, y, size, o)  วาดภาพจากคลัง ART ของเกมหลัก วางที่จุดล่างกลาง (x, y) สูง size หน่วย
       o.tint = [จากสี, เป็นสี] เปลี่ยนชุดสี PAL · o.cls คลาส · o.flip กลับซ้ายขวา · o.style
   · คลาสขยับเบา ๆ (style.css v357): p1-bob (ขยับขึ้นลง) p1-sway (โยก) p1-drift (เมฆลอย) p1-breathe (หายใจ) p1-blink (กะพริบ)
     ใส่ --dl: -1.2s เพื่อไม่ให้ทุกชิ้นขยับพร้อมกัน · ปิดเองเมื่อเครื่องตั้งค่าลดภาพเคลื่อนไหว
   ไฟล์นี้อยู่ก่อน p1sk.js ใน order.txt
   ========================================================= */
const P1K_INK = '#3A3366', P1K_SOFT = '#7C74A6';
const p1kRgb = c => { let x = c.slice(1); if (x.length === 3) x = x.split('').map(v => v + v).join(''); return [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16) / 255); };
const p1kHex = (hh, s, l) => { const k = n => (n + hh / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return '#' + [f(0), f(8), f(4)].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join(''); };
const P1K_LN = new Map();
function p1Line(c) {
  if (typeof c !== 'string' || !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)) return P1K_SOFT;
  if (P1K_LN.has(c)) return P1K_LN.get(c);
  const [r, g, b] = p1kRgb(c), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let hh = 0; if (d) hh = mx === r ? 60 * (((g - b) / d) % 6) : mx === g ? 60 * ((b - r) / d + 2) : 60 * ((r - g) / d + 4); if (hh < 0) hh += 360;
  const out = s < .14 || l > .93 && s < .5 ? p1kHex(252, .24, Math.max(.36, Math.min(.74, l * .74))) /* ขาว/เทา → เส้นม่วงเทาอ่อน เหมือน PAL.white */
    : p1kHex(hh, Math.min(1, s * 1.05 + .08), Math.max(.2, l * .64));
  P1K_LN.set(c, out); return out;
}
const P1K_TAG = /<(?:circle|rect|ellipse|polygon|polyline|path|line)\b[^>]*?\bstroke="#3A3366"[^>]*>/gi, P1K_MEMO = new Map();
function p1Ink(s) {
  if (typeof s !== 'string' || s.indexOf(P1K_INK) < 0) return s;
  return s.replace(P1K_TAG, tag => { const m = P1K_MEMO.get(tag); if (m) return m;
    const fill = (tag.match(/\bfill="([^"]*)"/) || [])[1] || '', hexes = fill.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi), base = hexes ? hexes[hexes.length - 1] : null;
    let out = tag.replace('stroke="#3A3366"', `stroke="${base ? p1Line(base) : P1K_SOFT}"`).replace(/stroke-width="([\d.]+)"/, (_, w) => `stroke-width="${(+w * .78).toFixed(2)}"`);
    if (P1K_MEMO.size < 4000) P1K_MEMO.set(tag, out); return out; });
}
const P1K_TINT = new Map();
function p1Tint(key, from, to) {
  const id = key + ':' + from + ':' + to; if (P1K_TINT.has(id)) return P1K_TINT.get(id);
  let s = ART[key] || ''; if (from && to && from !== to && PAL[from] && PAL[to]) {
    s = s.replace(new RegExp(`#(g|l|h)-${from}\\)`, 'g'), `#$1-${to})`); PAL[from].forEach((c, i) => { s = s.split(c).join(PAL[to][i]).split(c.toLowerCase()).join(PAL[to][i]); }); }
  P1K_TINT.set(id, s); return s;
}
/* วาด ART ที่จุดล่างกลาง (x, y) สูง size หน่วย — ภาพ ART อยู่ในกล่อง 64 × 64 พื้นอยู่ที่ y ≈ 60 */
function p1Art(key, x, y, size, o = {}) {
  const k = size / 64, body = o.tint ? p1Tint(key, o.tint[0], o.tint[1]) : (ART[key] || '');
  const tf = `translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) scale(${o.flip ? -k : k} ${k}) translate(-32 -60)`;
  const g = `<g transform="${tf}">${body}</g>`; /* คลาสขยับอยู่กลุ่มนอก — CSS transform จะได้ไม่ทับ transform ที่วางตำแหน่ง */
  return o.cls || o.style || o.data ? `<g${o.cls ? ` class="${o.cls}"` : ''}${o.style ? ` style="${o.style}"` : ''}${o.data ? ` ${o.data}` : ''}>${g}</g>` : g;
}
/* ห่อชิ้นส่วนให้ขยับเบา ๆ (CSS) — d = หน่วงเวลา (วินาที ติดลบ = เริ่มกลางจังหวะ) */
const p1Move = (cls, inner, d = 0, extra = '') => `<g class="${cls}" style="--dl:${(+d).toFixed(2)}s${extra}">${inner}</g>`;
/* ฉากหลังมาตรฐานของแบบฝึกหัดเสริม (600 × 340): ฟ้า + เมฆลอย + พื้น — สีอ่อนแบบเดียวกับเกมหลัก */
function p1Sky(o = {}) {
  const gy = o.ground == null ? 268 : o.ground, gc = o.gc || '#D8EFC4', gc2 = o.gc2 || '#C4E5AC';
  const cl = (x, y, k, d) => p1Move('p1-drift', `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="34" ry="13" fill="#fff"/><ellipse cx="-13" cy="-9" rx="18" ry="12" fill="#fff"/><ellipse cx="11" cy="-11" rx="16" ry="11" fill="#fff"/></g>`, d);
  return `<rect width="600" height="340" fill="${o.sky || '#EAF4FF'}"/>` + (o.clouds === false ? '' : cl(o.c1 || 96, 46, 1, -1) + cl(o.c2 || 470, 34, .8, -4.2) + cl(o.c3 || 300, 70, .6, -2.4)) +
    (gy < 340 ? `<path d="M0 ${gy} Q150 ${gy - 14} 300 ${gy} T600 ${gy} V340 H0Z" fill="${gc}"/><path d="M0 ${gy + 26} Q200 ${gy + 14} 400 ${gy + 28} T600 ${gy + 22} V340 H0Z" fill="${gc2}"/>` : '');
}
