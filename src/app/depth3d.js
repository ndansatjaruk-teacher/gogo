/* =========================================================
   v322 (ผู้ใช้ขอ): รูปบนกระดาน / ดินสอ / ชิป (svg.r4d-svg) ดูเป็น 3 มิติ — prefix dp3
   ไม่ต้องแก้ตัววาดทีละบท: เมื่อ svg.r4d-svg ถูกใส่ลงหน้า จะเติมให้อัตโนมัติ
   · วงกลม / วงรีที่มีสี → ไล่สีแบบลูกบอลมีแสง (radial) + เงา
   · สี่เหลี่ยมมุมมน (rx ≥ 3) ที่มีสี → ไล่สีบนสว่างล่างเข้ม + เงา · การ์ดสีขาวมุมมน → เงาอย่างเดียว
   · รูปปิดที่มีสี (path/polygon นอกไอคอน) → เงา
   ไม่แตะ: ตัวหนังสือ เส้น ตาราง/กริด (มุมฉาก) สีขาว ไอคอนที่มีไล่สีอยู่แล้ว (url(...)) และของใน svg ซ้อน (ไอคอนผลไม้ ฯลฯ)
   ========================================================= */
const DP3 = { defs: null, made: new Set() };
const dp3Hex = c => { c = String(c || '').trim(); if (/^#[0-9a-f]{3}$/i.test(c)) c = '#' + [...c.slice(1)].map(x => x + x).join(''); return /^#[0-9a-f]{6}$/i.test(c) ? c.toLowerCase() : null; };
const dp3Mix = (h, t, k) => { const a = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), b = t === 'w' ? [255, 255, 255] : [30, 24, 60]; return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const dp3Lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255); return .3 * r + .59 * g + .11 * b; };
const dp3Defs = () => { if (DP3.defs && DP3.defs.isConnected) return DP3.defs; const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', '0'); s.setAttribute('height', '0'); s.setAttribute('aria-hidden', 'true'); s.style.position = 'absolute';
  s.innerHTML = '<defs><filter id="dp3s" x="-30%" y="-30%" width="160%" height="175%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.3" flood-color="#2B2550" flood-opacity=".26"/></filter><filter id="dp3S" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="2.4" stdDeviation="2.2" flood-color="#2B2550" flood-opacity=".18"/></filter></defs>';
  document.body.append(s); DP3.defs = s.firstChild; DP3.made = new Set(); return DP3.defs; };
const dp3Grad = (h, kind) => { const id = `dp3${kind}${h.slice(1)}`; if (DP3.made.has(id) && document.getElementById(id)) return id; const d = dp3Defs(), ns = 'http://www.w3.org/2000/svg', g = document.createElementNS(ns, kind === 'r' ? 'radialGradient' : 'linearGradient'); g.id = id;
  if (kind === 'r') { g.setAttribute('cx', '.34'); g.setAttribute('cy', '.28'); g.setAttribute('r', '.8'); g.innerHTML = `<stop offset="0" stop-color="${dp3Mix(h, 'w', .55)}"/><stop offset=".3" stop-color="${h}"/><stop offset=".85" stop-color="${h}"/><stop offset="1" stop-color="${dp3Mix(h, 'k', .22)}"/>`; /* จุดแสงเล็กมุมบนซ้าย กลางวงยังเป็นสีเดิม (ตัวหนังสือบนวงกลมอ่านได้) */ }
  else { const k = kind === 's' ? [.2, .08] : [.3, .14]; g.setAttribute('x1', '0'); g.setAttribute('y1', '0'); g.setAttribute('x2', '0'); g.setAttribute('y2', '1'); g.innerHTML = `<stop offset="0" stop-color="${dp3Mix(h, 'w', k[0])}"/><stop offset=".55" stop-color="${h}"/><stop offset="1" stop-color="${dp3Mix(h, 'k', k[1])}"/>`; }
  d.append(g); DP3.made.add(id); return id; };
function dp3Leaf(e, root) { if (e.__dp3) return; e.__dp3 = 1; if (e.closest('.dp3-off')) return;
  for (let p = e.parentNode; p && p !== root; p = p.parentNode) if (p.tagName && p.tagName.toLowerCase() === 'svg') return; /* ไอคอนใน svg ซ้อน */
  const tag = e.tagName.toLowerCase(), fill = e.getAttribute('fill'), h = dp3Hex(fill), op = +(e.getAttribute('opacity') || e.getAttribute('fill-opacity') || 1), num = n => +(e.getAttribute(n) || 0);
  if (!h || op < .5) return; const white = dp3Lum(h) > .95;
  const sk = e.getAttribute('stroke'), shape2d = !!sk && sk !== 'none' && !/^#?f{3,6}$/i.test(sk.replace('#', '')) && sk !== 'white'; /* v455 (ผู้ใช้ขอ): รูปเรขาคณิตสองมิติ (มีเส้นขอบ) ไม่มีเงา ไม่ไล่แสง */
  if (tag === 'circle' || tag === 'ellipse') { const r = tag === 'circle' ? num('r') : Math.min(num('rx'), num('ry')); if (r < 6 || white || (shape2d && r >= 22)) return; e.setAttribute('fill', `url(#${dp3Grad(h, 'r')})`); if (r >= 8) e.setAttribute('filter', 'url(#dp3s)'); return; }
  if (tag === 'rect') { const w = num('width'), hh = num('height'), rx = num('rx'); if (w < 12 || hh < 12 || (shape2d && w >= 50 && hh >= 50)) return; if (rx < 3) { if (!white && w >= 14 && hh >= 14 && w * hh < 60000) e.setAttribute('fill', `url(#${dp3Grad(h, 's')})`); return; } /* มุมฉาก (แถบ ตาราง) → ไล่สีอ่อน ไม่มีเงา */ if (white) { if (w >= 40 && hh >= 26 && w * hh < 90000) { dp3Defs(); /* v412: Safari ไม่วาดการ์ดขาวที่อ้าง filter ซึ่งยังไม่ถูกสร้าง */ e.setAttribute('filter', 'url(#dp3S)'); } return; }
    e.setAttribute('fill', `url(#${dp3Grad(h, 'l')})`); if (w * hh < 60000) e.setAttribute('filter', 'url(#dp3s)'); return; }
  if ((tag === 'path' || tag === 'polygon') && !white && !shape2d && !e.closest('.t6-svg, .s9-svg')) { const d = e.getAttribute('d') || ''; if (tag === 'path' && !/z\s*$/i.test(d.trim())) return; e.setAttribute('fill', `url(#${dp3Grad(h, 's')})`); e.setAttribute('filter', 'url(#dp3s)'); } }
const dp3Svg = (svg, from) => (from || svg).querySelectorAll('circle, ellipse, rect, path, polygon').forEach(e => dp3Leaf(e, svg));
const DP3_OBS = typeof MutationObserver !== 'undefined' ? new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType !== 1) return;
  const host = n.closest && n.closest('svg.r4d-svg'); if (host) { if (n.matches('circle, ellipse, rect, path, polygon')) dp3Leaf(n, host); else dp3Svg(host, n); return; }
  if (n.querySelectorAll) n.querySelectorAll('svg.r4d-svg').forEach(s => dp3Svg(s)); }))) : null;
if (DP3_OBS && typeof document !== 'undefined') { const st = () => DP3_OBS.observe(document.documentElement, { childList: true, subtree: true }); if (document.documentElement) st(); }
/* v455 (ผู้ใช้ขอ): เส้นขอบรูปสองมิติบาง ~1.8 px เท่าเส้นของรูปสามมิติ ไม่ว่ารูปจะถูกขยายแค่ไหน (ทั้งขอบดำและขอบสี)
   รูปปิดที่มีสีพื้น + เส้นขอบ ที่บนจอหนากว่า 2.4 px → vector-effect non-scaling-stroke + 1.8 px (ตัดสินครั้งเดียวต่อชิ้น)
   ไม่แตะ: เส้นเปิด (ด้านที่ไฮไลต์ เส้นจำนวน) ขอบสีขาว (เส้นแบ่งพาย) ไอคอนเล็ก ตัวละคร พื้นที่แตะ */
const DP3_THIN = 1.8;
function dp3ThinOne(e) { if (e.__thin) return; const cs = getComputedStyle(e); if (cs.display === 'none') return;
  const fill = cs.fill, st = cs.stroke; if (!st || st === 'none' || !fill || fill === 'none' || /rgba\([^)]*,\s*0\)/.test(fill) || /rgba\([^)]*,\s*0\)/.test(st)) { e.__thin = 1; return; }
  if (/^rgb\(255, 255, 255\)$/.test(st) || +cs.strokeOpacity === 0) { e.__thin = 1; return; }
  if (e.closest('.m-svg, .ic, .mascot, .dp3-off, .keypad, button svg') || /hit|g6h|t6-h|tg-h|a4-drag/.test(e.getAttribute('class') || '')) { e.__thin = 1; return; }
  const tag = e.tagName.toLowerCase(); if (tag === 'path' && !/z\s*$/i.test((e.getAttribute('d') || '').trim())) { e.__thin = 1; return; }
  const m = e.getScreenCTM && e.getScreenCTM(); if (!m) return; const k = Math.hypot(m.a, m.b) || 1, sw = parseFloat(cs.strokeWidth) || 0; if (!sw) { e.__thin = 1; return; }
  const r = e.getBoundingClientRect(); if (r.width < 1 && r.height < 1) return; e.__thin = 1;
  if (cs.vectorEffect === 'non-scaling-stroke') { if (sw > 2.4) e.style.strokeWidth = DP3_THIN + 'px'; return; }
  if (sw * k > 2.4 && Math.max(r.width, r.height) > 36) { e.style.vectorEffect = 'non-scaling-stroke'; e.style.strokeWidth = DP3_THIN + 'px'; } }
let dp3ThinRaf = 0;
const dp3ThinAll = () => { dp3ThinRaf = 0; const st = document.getElementById('stage'); if (!st) return; st.querySelectorAll('svg circle, svg ellipse, svg rect, svg polygon, svg path').forEach(dp3ThinOne); };
if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.documentElement) new MutationObserver(() => { if (!dp3ThinRaf) dp3ThinRaf = requestAnimationFrame(() => requestAnimationFrame(dp3ThinAll)); }).observe(document.documentElement, { childList: true, subtree: true });
