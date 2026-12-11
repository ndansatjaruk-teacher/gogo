'use strict';
/* =========================================================
   INK: pen/finger drawing, palm rejection, handwriting
   recognition for digits, tracing score, scratch layer
   ========================================================= */
const PEN = { down: false, last: 0 };
addEventListener('pointerdown', e => { if (e.pointerType === 'pen') { PEN.down = true; PEN.last = Date.now(); } }, true);
['pointerup', 'pointercancel'].forEach(t => addEventListener(t, e => { if (e.pointerType === 'pen') { PEN.down = false; PEN.last = Date.now(); } }, true));
/* a touch is treated as a resting palm if the pen is in use, or the contact is very large */
const isPalm = e => e.pointerType === 'touch' && (PEN.down || Date.now() - PEN.last < 1200 || (e.width > 45 && e.height > 45));

/* ---------------- v263 (ผู้ใช้ขอ) ขีดซ้ำเพื่อลบ · scratch-to-erase (แบบ Goodnotes) ----------------
   ขีดไปมาเร็ว ๆ ทับหมึกที่เขียนไว้ = ลบเส้นที่อยู่ใต้รอยขีด โดยไม่ต้องเปลี่ยนเป็นยางลบ
   ใช้ได้ทั้งกระดาษทด (Scratch) และช่องเขียนคำตอบ (InkPad) · ปากกา Apple Pencil / สไตลัส นิ้ว และเมาส์
   จำว่าเป็นรอยขีดลบเมื่อ: เปลี่ยนทิศกลับไปมาตามแกนหลัก ≥ minRev ครั้ง (แต่ละขาไกลกว่า minLeg px) · มุมกลับแหลม (ไม่ใช่โค้งมนแบบลายมือ)
   ความยาวเส้นต่อขนาดกรอบ ≥ minDens · เร็วพอ (minSpeed px/ms) · กรอบไม่ใหญ่เกิน maxSize · และต้องมีหมึกอยู่ใต้รอยขีดจริง
   (v327) หรือวนทับตัวเอง ≥ minCross ครั้ง (ขีดวน) · ตัดสินตอนยกปากกาเท่านั้น (ระหว่างขีดแค่ทำให้จางบอกล่วงหน้า) · เส้นตรงเส้นเดียวไม่มีวันนับ
   เส้นที่ถูกลบ (v327): ≥ minCover ของความยาวเส้นอยู่ใน "พื้นที่ที่ขีดทับ" = ทางเดินปากกาหนา rad px + อุดช่องระหว่างรอบขีด ≤ fill px (scrubRegion) — เส้นข้าง ๆ / คำข้าง ๆ ไม่ถูกลบ
   ระหว่างขีด: เมื่อจำได้แล้ว รอยขีดจางลงเป็นสีเทา และเส้นที่จะถูกลบจางลง (บอกล่วงหน้า) · ยกปากกา = ลบทันที · ย้อน/ทำซ้ำได้ */
const SCRUB = { minRev: 4, minLeg: 7, sharpCos: -.25, sharpShare: .6, minCross: 7, minDens: 3, minSpeed: .25, maxSize: 360, minCover: .45, rad: 9, fill: 16 };
const SCRUB_LV = { low: { minRev: 5, minDens: 3.6, minCover: .6, sharpShare: .7, minSpeed: .4, minCross: 9 }, normal: {}, high: { minRev: 3, minDens: 2.4, minCover: .3, sharpShare: .5, minSpeed: .15, minCross: 5 } };
const scrubCfg = () => Object.assign({}, SCRUB, SCRUB_LV[(typeof SET !== 'undefined' && SET.scrubLv) || 'normal'] || {});
const scrubOn = () => typeof SET === 'undefined' || SET.scrubErase !== false;
function scrubRes(P, step = 3) { if (!P.length) return []; const out = [{ x: P[0].x, y: P[0].y }]; let px = P[0].x, py = P[0].y, acc = 0; /* even spacing (step px), points added between far-apart samples */
  for (let i = 1; i < P.length; i++) { let ax = px, ay = py; const bx = P[i].x, by = P[i].y; let d = Math.hypot(bx - ax, by - ay);
    while (acc + d >= step) { const t = (step - acc) / d; ax += (bx - ax) * t; ay += (by - ay) * t; out.push({ x: ax, y: ay }); d = Math.hypot(bx - ax, by - ay); acc = 0; }
    acc += d; px = bx; py = by; }
  return out; }
function scrubHull(P) { const a = P.map(p => [p.x, p.y]).sort((u, v) => u[0] - v[0] || u[1] - v[1]); if (a.length < 3) return a; const cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]), lo = [], up = [];
  for (const p of a) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = a.length - 1; i >= 0; i--) { const p = a[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
const scrubSegD = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)) : 0; return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
const scrubInHull = (x, y, H, tol) => { if (H.length < 3) return H.some(q => Math.hypot(x - q[0], y - q[1]) <= tol); let ins = false; for (let i = 0, j = H.length - 1; i < H.length; j = i++) { const [xi, yi] = H[i], [xj, yj] = H[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; }
  if (ins) return true; for (let i = 0, j = H.length - 1; i < H.length; j = i++) if (scrubSegD(x, y, H[j], H[i]) <= tol) return true; return false; };
/* is this stroke a scratch gesture? pts = [{x, y}], ms = how long it took · returns { R, H, box } or null */
function scrubShape(pts, ms, cfg = scrubCfg()) {
  const R = scrubRes(pts, 3); if (R.length < 10) return null;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, len = 0, mx = 0, my = 0; R.forEach((p, i) => { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); mx += p.x; my += p.y; if (i) len += Math.hypot(p.x - R[i - 1].x, p.y - R[i - 1].y); });
  const size = Math.max(x1 - x0, y1 - y0); if (size < 10 || size > cfg.maxSize || len / size < cfg.minDens || len / Math.max(1, ms) < cfg.minSpeed) return null;
  mx /= R.length; my /= R.length; let sxx = 0, syy = 0, sxy = 0; R.forEach(p => { const dx = p.x - mx, dy = p.y - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; });
  const th0 = Math.atan2(2 * sxy, sxx - syy) / 2; let rev = [];
  /* both the main axis and the one across it: a zig-zag that travels down a word has its back-and-forth across the main axis */
  for (const th of [th0, th0 + Math.PI / 2]) { const c = Math.cos(th), sn = Math.sin(th), u = R.map(p => (p.x - mx) * c + (p.y - my) * sn);
  /* direction changes along the main axis, with hysteresis: a leg counts only when it is longer than minLeg */
  const rv = []; let dir = 0, ext = 0, lo = 0, hi = 0; for (let i = 1; i < u.length; i++) {
    if (!dir) { if (u[i] > u[hi]) hi = i; if (u[i] < u[lo]) lo = i; if (u[i] - u[lo] > cfg.minLeg) { dir = 1; ext = i; } else if (u[hi] - u[i] > cfg.minLeg) { dir = -1; ext = i; } continue; }
    if (dir > 0) { if (u[i] >= u[ext]) ext = i; else if (u[ext] - u[i] > cfg.minLeg) { rv.push(ext); dir = -1; ext = i; } }
    else { if (u[i] <= u[ext]) ext = i; else if (u[i] - u[ext] > cfg.minLeg) { rv.push(ext); dir = 1; ext = i; } } }
    if (rv.length > rev.length) rev = rv; }
  if (rev.length < cfg.minRev) return null;
  const sharp = rev.filter(k => { const a = R[Math.max(0, k - 3)], m = R[k], b = R[Math.min(R.length - 1, k + 3)], v1 = [m.x - a.x, m.y - a.y], v2 = [b.x - m.x, b.y - m.y], n = Math.hypot(...v1) * Math.hypot(...v2); return n && (v1[0] * v2[0] + v1[1] * v2[1]) / n < cfg.sharpCos; }).length;
  if (sharp / rev.length < cfg.sharpShare && (scrubCross(R) < cfg.minCross || len / size < cfg.minDens * 1.6)) return null; /* v330: ลายมือวน ๆ (8 0 ม ทับรอยเดิม) ไม่ใช่ขีดลบ — ขีดวนต้องวนทับตัวเองหลายรอบและแน่น */ /* v327: วนเป็นห่วงทับตัวเองหลายรอบ (ขีดวน) ก็นับ แม้มุมกลับไม่แหลม */
  return { R, H: scrubHull(R), box: [x0, y0, x1, y1], G: scrubRegion(R, cfg) }; }
/* v327: how many times the gesture crosses itself (segments 6 px apart, neighbours skipped) */
const scrubSegX = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x)), o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b); return o1 * o2 <= 0 && o3 * o4 <= 0 && !(o1 === 0 && o2 === 0 && o3 === 0 && o4 === 0); }; /* touching at an end counts (exact grid points) · collinear does not */
function scrubCross(R) { const P = R.filter((_, i) => i % 2 === 0); let n = 0; for (let i = 1; i < P.length; i++) for (let j = i + 2; j < P.length; j++) if (scrubSegX(P[i - 1], P[i], P[j - 1], P[j])) n++; return n; }
/* v327 (ผู้ใช้ขอ: ขีดลบแบบ Goodnotes) พื้นที่ที่ขีดทับ = ทางเดินของปากกาทั้งเส้น หนา rad px ทุกด้าน แล้วอุดช่องว่างระหว่างรอบขีด (≤ fill px) ให้เป็นพื้นเดียว
   เป็นตาราง 3 px · ไม่ใช้กรอบนูนรอบทั้งรอย (เดิม) จึงไม่กินคำข้าง ๆ ที่อยู่ในมุมกรอบแต่ไม่ได้ถูกขีดทับ */
function scrubRegion(R, cfg = scrubCfg()) { const c = 3, r = cfg.rad, k = Math.max(1, Math.ceil(cfg.fill / 2 / c)), pad = r + (k + 2) * c;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; R.forEach(p => { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }); x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const gw = Math.ceil((x1 - x0) / c) + 1, gh = Math.ceil((y1 - y0) / c) + 1; let m = new Uint8Array(gw * gh);
  for (let i = 0; i < R.length; i++) { const a = R[Math.max(0, i - 1)], b = R[i], cx0 = Math.max(0, Math.floor((Math.min(a.x, b.x) - r - x0) / c)), cx1 = Math.min(gw - 1, Math.ceil((Math.max(a.x, b.x) + r - x0) / c)), cy0 = Math.max(0, Math.floor((Math.min(a.y, b.y) - r - y0) / c)), cy1 = Math.min(gh - 1, Math.ceil((Math.max(a.y, b.y) + r - y0) / c));
    for (let gy = cy0; gy <= cy1; gy++) for (let gx = cx0; gx <= cx1; gx++) if (!m[gy * gw + gx] && scrubSegD(x0 + gx * c, y0 + gy * c, [a.x, a.y], [b.x, b.y]) <= r) m[gy * gw + gx] = 1; }
  const pass = (src, grow) => { const t = new Uint8Array(gw * gh), o = new Uint8Array(gw * gh); /* square max (grow) / min (shrink) filter, k cells, rows then columns */
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { let v = grow ? 0 : 1; for (let d = -k; d <= k; d++) { const xx = x + d, q = xx < 0 || xx >= gw ? 0 : src[y * gw + xx]; if (grow ? q : !q) { v = grow ? 1 : 0; break; } } t[y * gw + x] = v; }
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { let v = grow ? 0 : 1; for (let d = -k; d <= k; d++) { const yy = y + d, q = yy < 0 || yy >= gh ? 0 : t[yy * gw + x]; if (grow ? q : !q) { v = grow ? 1 : 0; break; } } o[y * gw + x] = v; }
    return o; };
  m = pass(pass(m, 1), 0); return { m, gw, gh, x0, y0, c }; }
/* is (x, y) inside the region, allowing for a stroke half-width hw */
const scrubInG = (G, x, y, hw = 0) => { const gx = Math.round((x - G.x0) / G.c), gy = Math.round((y - G.y0) / G.c), e = Math.ceil(hw / G.c); for (let dy = -e; dy <= e; dy++) for (let dx = -e; dx <= e; dx++) { const X = gx + dx, Y = gy + dy; if (X >= 0 && Y >= 0 && X < G.gw && Y < G.gh && G.m[Y * G.gw + X] && dx * dx + dy * dy <= e * e + .5) return true; } return false; };
/* the strokes under a scratch: (v327) at least minCover of the stroke's length lies inside the scribbled region (stroke thickness counted)
   — a stroke only grazed, or a neighbouring word, keeps its ink */
function scrubTargets(sc, strokes, skip, cfg = scrubCfg()) { const out = [], G = sc.G || scrubRegion(sc.R, cfg), bx0 = G.x0, by0 = G.y0, bx1 = G.x0 + G.gw * G.c, by1 = G.y0 + G.gh * G.c;
  strokes.forEach(s => { if (!s || s === skip || s.erase || !s.pts || !s.pts.length) return; const hw = Math.min(6, (s.width || 4) / 2), Q = scrubRes(s.pts, 3);
    if (!Q.some(p => p.x >= bx0 && p.x <= bx1 && p.y >= by0 && p.y <= by1)) return;
    let ins = 0; for (const p of Q) if (scrubInG(G, p.x, p.y, hw)) ins++;
    if (ins / Q.length >= cfg.minCover) out.push(s); });
  return out; }
/* live check while the pen is still down (every few points) · s.__scrub = the strokes that will go */
function scrubLive(s, strokes) { if (!scrubOn() || s.erase) return false; const n = s.pts.length; if (n < 12 || n - (s.__chk || 0) < 4) return false; s.__chk = n;
  const sc = scrubShape(s.pts, performance.now() - s.t0), tg = sc ? scrubTargets(sc, strokes, s) : [], was = !!s.__scrub; s.__scrub = tg.length ? tg : null;
  return was !== !!s.__scrub || (s.__scrub && s.__scrub.length !== (s.__n || 0)) ? (s.__n = s.__scrub ? s.__scrub.length : 0, true) : false; }
/* at pen-up: the final decision · returns the erased strokes (with their old places) or null */
function scrubDo(s, strokes) { if (!scrubOn() || s.erase) return null; const sc = scrubShape(s.pts, performance.now() - s.t0), tg = sc ? scrubTargets(sc, strokes, s) : [];
  delete s.__scrub; if (!tg.length) return null; const items = tg.map(t => ({ s: t, i: strokes.indexOf(t) })).sort((a, b) => a.i - b.i);
  for (let k = items.length - 1; k >= 0; k--) strokes.splice(items[k].i, 1); const j = strokes.indexOf(s); if (j >= 0) strokes.splice(j, 1);
  try { sfx.pop && sfx.pop(2); } catch (_) { } return items; }
const scrubBack = (strokes, items) => items.forEach(({ s, i }) => strokes.splice(Math.min(i, strokes.length), 0, s));
/* how a stroke is painted while a scratch is being recognised */
const scrubAlpha = (s, cur) => cur && cur.__scrub ? (s === cur ? .35 : cur.__scrub.includes(s) ? .22 : 1) : 1;

/* ---------------- v327 (ผู้ใช้ขอ) ยางลบ 3 โหมด — แยกจากการขีดลบ ----------------
   precision (ละเอียด): ลบเฉพาะหมึกที่อยู่ในวงยางลบ เส้นขาดเป็นท่อน · standard (เป็นช่วง): ลบทีละช่วงของเส้น — ช่วงแบ่งที่มุมหักและจุดที่เส้นตัดกัน
   stroke (ทั้งเส้น): แตะเส้นไหน ลบทั้งเส้น · ลบขณะลาก · ย้อนได้ทั้งการลาก (เก็บสำเนาเส้นก่อนเริ่ม) · ปลายยางลบของปากกาสไตลัส (buttons & 32) ใช้ยางลบอัตโนมัติ */
const ERASE_R = { precision: 10, standard: 9, stroke: 9 };
const ERASE_MODES = [['precision', 'ละเอียด'], ['standard', 'เป็นช่วง'], ['stroke', 'ทั้งเส้น']];
const inkD = s => s.__d || (s.__d = s.pts.length > 1 ? scrubRes(s.pts, 2).concat(s.pts.slice(-1)) : s.pts.slice());
const inkBB = s => { if (s.__bb) return s.__bb; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of s.pts) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); } return (s.__bb = [x0, y0, x1, y1]); };
const inkPiece = (s, pts) => { const n = Object.assign({}, s, { pts }); delete n.__d; delete n.__bb; delete n.__cuts; delete n.__scrub; delete n.__chk; delete n.__n; return n; };
/* where a stroke may be split into "segments": sharp turns, and points where it crosses itself or another stroke */
function inkCuts(s, strokes) { if (s.__cuts) return s.__cuts; const D = inkD(s), C = new Set(), bb = inkBB(s);
  for (let k = 3; k < D.length - 3; k++) { const v1 = [D[k].x - D[k - 3].x, D[k].y - D[k - 3].y], v2 = [D[k + 3].x - D[k].x, D[k + 3].y - D[k].y], n = Math.hypot(...v1) * Math.hypot(...v2); if (n && (v1[0] * v2[0] + v1[1] * v2[1]) / n < .3) { C.add(k); k += 3; } }
  const P = D.filter((_, i) => i % 2 === 0 || i === D.length - 1), ix = i => Math.min(D.length - 1, i * 2);
  for (const o of strokes) { if (!o || o.erase || !o.pts || o.pts.length < 2) continue; const ob = inkBB(o); if (ob[0] > bb[2] || ob[2] < bb[0] || ob[1] > bb[3] || ob[3] < bb[1]) continue;
    const Q = o === s ? P : inkD(o).filter((_, i) => i % 2 === 0);
    for (let i = 1; i < P.length; i++) for (let j = o === s ? i + 2 : 1; j < Q.length; j++) if (scrubSegX(P[i - 1], P[i], Q[j - 1], Q[j])) { C.add(ix(i)); if (o === s) C.add(ix(j)); } }
  return (s.__cuts = [...C].sort((a, b) => a - b)); }
/* erase along the move a → b · mutates strokes · returns true when something changed */
function inkErase(strokes, a, b, mode = 'standard', R = ERASE_R[mode] || 9) { let ch = false; const A = [a.x, a.y], B = [b.x, b.y];
  for (let i = strokes.length - 1; i >= 0; i--) { const s = strokes[i]; if (!s || s.erase || !s.pts || !s.pts.length) continue; const tol = R + (s.width || 4) / 2, bb = inkBB(s);
    if (bb[0] - tol > Math.max(a.x, b.x) || bb[2] + tol < Math.min(a.x, b.x) || bb[1] - tol > Math.max(a.y, b.y) || bb[3] + tol < Math.min(a.y, b.y)) continue;
    const D = inkD(s), hit = D.map(p => scrubSegD(p.x, p.y, A, B) <= tol); if (!hit.some(Boolean)) continue; ch = true;
    if (mode === 'stroke') { strokes.splice(i, 1); continue; }
    let keep; if (mode === 'precision') keep = hit.map(h => !h);
    else { const cuts = inkCuts(s, strokes), bnd = [0, ...cuts, D.length - 1]; keep = D.map(() => true);
      for (let k = 1; k < bnd.length; k++) { const lo = bnd[k - 1], hi = bnd[k]; let any = false; for (let q = lo; q <= hi; q++) if (hit[q]) { any = true; break; } if (any) for (let q = lo + (k > 1 ? 1 : 0); q <= hi - (k < bnd.length - 1 ? 1 : 0); q++) keep[q] = false; } }
    const runs = []; let cur = []; D.forEach((p, q) => { if (keep[q]) cur.push(p); else { if (cur.length > 1) runs.push(cur); cur = []; } }); if (cur.length > 1) runs.push(cur);
    strokes.splice(i, 1, ...runs.map(r => inkPiece(s, r))); }
  return ch; }
const inkEraserTip = e => e.pointerType === 'pen' && (e.buttons & 32) === 32;
function inkCursor(x, p, mode) { const R = ERASE_R[mode] || 9; x.save(); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.beginPath(); x.arc(p.x, p.y, R + 2, 0, 7); x.fillStyle = 'rgba(255,255,255,.55)'; x.fill(); x.lineWidth = 1.6; x.strokeStyle = '#8E86B0'; x.setLineDash(mode === 'stroke' ? [3, 3] : []); x.stroke(); x.restore(); }

class InkPad {
  constructor(canvas, o = {}) {
    this.c = canvas; this.x = canvas.getContext('2d');
    this.o = Object.assign({ width: 7, color: '#2B2550' }, o);
    this.strokes = []; this.cur = null; this.pid = null; this.hist = [];
    canvas.classList.add('pad-canvas'); canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', e => this.down(e));
    canvas.addEventListener('pointermove', e => this.move(e));
    canvas.addEventListener('pointerup', e => this.up(e));
    canvas.addEventListener('pointercancel', e => this.up(e));
    canvas.addEventListener('lostpointercapture', e => { if (e.pointerId === this.pid) this.up(e); });
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas); canvas.__pad = this;
    this.resize();
  }
  pos(e) { const r = this.c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  resize() {
    const r = this.c.getBoundingClientRect(), d = devicePixelRatio || 1;
    if (!r.width) return;
    this.w = r.width; this.h = r.height;
    this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d);
    this.x.setTransform(d, 0, 0, d, 0, 0); this.redraw();
  }
  down(e) {
    if (this.o.disabled || isPalm(e)) return;
    if (e.pointerType === 'pen' && this.cur && this.cur.type !== 'pen') { this.strokes.pop(); this.cur = null; this.redraw(); }
    if ((this.cur || this.er) && e.pointerType === 'pen' && e.pointerId !== this.pid) this.up({ pointerId: this.pid, type: 'pointerup' }); /* v330: ยกปากกาครั้งก่อนหาย (ไม่มี pointerup) — ปิดเส้นเก่าก่อน ไม่ให้ช่องค้างเขียนไม่ติด */
    if (this.cur || this.er) return;
    e.preventDefault(); e.stopPropagation();
    try { this.c.setPointerCapture(e.pointerId); } catch (_) { }
    this.pid = e.pointerId;
    if (this.tool === 'eraser' || inkEraserTip(e)) { const p = this.pos(e); this.er = { last: p, snap: this.strokes.slice(), ch: inkErase(this.strokes, p, p, this.emode()) }; this.redraw(); inkCursor(this.x, p, this.emode()); return; } /* v327 ยางลบ */
    this.cur = { pts: [this.pos(e)], type: e.pointerType, color: this.o.color, width: this.o.width, t0: performance.now() };
    this.strokes.push(this.cur); this.drawLast();
    this.o.onStart && this.o.onStart();
  }
  emode() { return this.o.emode || (typeof Scratch !== 'undefined' && Scratch.emode) || 'standard'; }
  move(e) {
    if (this.er && e.pointerId === this.pid) { e.preventDefault(); const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; let p = this.er.last; for (const ev of (evs.length ? evs : [e])) { const q = this.pos(ev); if (inkErase(this.strokes, p, q, this.emode())) this.er.ch = true; p = q; } this.er.last = p; this.redraw(); inkCursor(this.x, p, this.emode()); return; }
    if (!this.cur || e.pointerId !== this.pid) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) { this.cur.pts.push(this.pos(ev)); this.drawLast(); }
    if (!this.o.noScrub && scrubLive(this.cur, this.strokes)) this.redraw(); /* v263: บอกล่วงหน้าว่ากำลังขีดลบ */
  }
  up(e) {
    if (this.er && e.pointerId === this.pid) { const r = this.er; this.er = null; this.pid = null; if (r.ch) { this.hist.push({ snap: r.snap }); this.o.onErase && this.o.onErase([]); this.o.onStroke && this.o.onStroke(this.strokes); } this.redraw(); return; }
    if (!this.cur || e.pointerId !== this.pid) return;
    const s = this.cur; this.cur = null; this.pid = null;
    const gone = !this.o.noScrub && scrubDo(s, this.strokes); /* v263: ขีดซ้ำเพื่อลบ */
    if (gone) { this.hist.push({ gone, n: this.strokes.length }); this.redraw(); this.o.onErase && this.o.onErase(gone); }
    this.o.onStroke && this.o.onStroke(this.strokes);
  }
  drawStroke(s, from = 1) {
    const x = this.x, p = s.pts;
    x.strokeStyle = s.__scrub ? '#9A93B8' : s.color; x.lineWidth = s.width; x.lineCap = 'round'; x.lineJoin = 'round'; x.globalAlpha = scrubAlpha(s, this.cur);
    x.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over';
    if (p.length === 1) { x.beginPath(); x.arc(p[0].x, p[0].y, s.width / 2, 0, 7); x.fillStyle = s.color; x.fill(); }
    x.beginPath(); x.moveTo(p[Math.max(0, from - 1)].x, p[Math.max(0, from - 1)].y);
    for (let i = from; i < p.length; i++) x.lineTo(p[i].x, p[i].y);
    x.stroke(); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
  }
  drawLast() { const s = this.cur; if (s) this.drawStroke(s, Math.max(1, s.pts.length - 1)); }
  redraw() {
    if (!this.w) return;
    this.x.clearRect(0, 0, this.w, this.h);
    this.o.drawBg && this.o.drawBg(this.x, this.w, this.h);
    for (const s of this.strokes) this.drawStroke(s);
  }
  clear() { this.strokes = []; this.cur = null; this.er = null; this.hist = []; this.redraw(); }
  undo() { const h = this.hist[this.hist.length - 1]; if (h && h.snap) { this.hist.pop(); this.strokes = h.snap.slice(); } else if (h && h.n === this.strokes.length) { this.hist.pop(); scrubBack(this.strokes, h.gone); } else this.strokes.pop(); this.redraw(); } /* v263: ย้อนการขีดลบได้ */
  destroy() { this.ro.disconnect(); }
}

/* ---------------- digit stroke templates (0..100 box, y down) ---------------- */
function arc(cx, cy, rx, ry, a0, a1, n = 16) {
  const p = []; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return p;
}
/* Each digit: list of variants; each variant: list of strokes. Variant 0 is the teaching model (stroke order shown). */
const DIGIT_STROKES = {
  '0': [[arc(50, 50, 28, 45, -90, -450, 36)], [arc(50, 50, 28, 45, -90, 270, 36)], [arc(50, 50, 32, 44, -70, -430, 36)]],
  '1': [[[[50, 5], [50, 95]]], [[[30, 24], [50, 5], [50, 95]]], [[[30, 24], [50, 5], [50, 95]], [[28, 95], [72, 95]]], [[[54, 5], [46, 95]]]],
  '2': [[[...arc(50, 30, 25, 24, 190, 380, 18), [24, 95], [80, 95]]],
  [[...arc(50, 32, 27, 26, 200, 365, 16), [26, 93], [78, 93]]],
  [[...arc(50, 28, 25, 22, 180, 390, 18), [40, 70], [22, 94], [36, 88], [80, 92]]]],
  '3': [[[...arc(48, 28, 25, 22, 200, 450, 16), ...arc(48, 72, 28, 23, 270, 520, 18)]],
  [[[22, 8], [74, 8], [46, 42], ...arc(48, 70, 28, 25, 250, 520, 18)]],
  [[...arc(50, 28, 22, 21, 210, 450, 14), ...arc(50, 71, 26, 24, 270, 510, 16)]]],
  '4': [[[[58, 5], [16, 66], [86, 66]], [[66, 34], [66, 95]]],
  [[[58, 5], [16, 66], [86, 66]], [[66, 5], [66, 95]]],
  [[[26, 5], [22, 60], [82, 60]], [[66, 5], [66, 95]]],
  [[[26, 5], [22, 60], [82, 60], [70, 60], [70, 20], [70, 95]]]],
  '5': [[[[30, 5], [27, 45], ...arc(50, 68, 27, 26, 215, 520, 18)], [[30, 5], [78, 5]]],
  [[[78, 5], [30, 5], [27, 45], ...arc(50, 68, 27, 26, 215, 520, 18)]],
  [[[30, 5], [28, 46], ...arc(46, 68, 26, 25, 230, 500, 16)], [[28, 5], [76, 7]]]],
  '6': [[[[72, 6], [52, 14], [36, 30], [27, 55], ...arc(50, 70, 23, 24, 180, -180, 26)]],
  [[[64, 5], [34, 40], ...arc(50, 70, 22, 23, 200, -160, 24)]],
  [[[70, 8], [40, 25], [28, 55], ...arc(50, 72, 22, 22, 180, -150, 24)]]],
  '7': [[[[20, 8], [80, 8], [42, 95]]], [[[20, 8], [80, 8], [42, 95]], [[36, 52], [72, 52]]], [[[20, 22], [20, 8], [80, 8], [46, 95]]], [[[22, 8], [78, 8], [56, 50], [50, 95]]]],
  '8': [[[...arc(50, 27, 20, 21, -30, -270, 16), ...arc(50, 72, 25, 23, -90, 270, 26), ...arc(50, 27, 20, 21, 90, -30, 10)]],
  [arc(50, 27, 20, 21, -90, 270, 22), arc(50, 72, 25, 23, -90, 270, 26)],
  [[...arc(50, 26, 21, 21, -20, -250, 16), [70, 68], ...arc(50, 72, 22, 22, 0, 180, 12), [70, 30]]]],
  '9': [[[...arc(48, 30, 23, 24, 0, -360, 26), [71, 30], [68, 95]]],
  [[...arc(46, 28, 24, 23, -10, -360, 26), [70, 30], [64, 94]]],
  [[...arc(48, 30, 23, 24, 0, -360, 26), [71, 30], [70, 72], [60, 92], [42, 95]]]]
};

const REC_N = 44;
function samplePts(strokes, n = REC_N) {
  const S = strokes.map(s => (s.pts || s).map(p => Array.isArray(p) ? p : [p.x, p.y])).filter(s => s.length);
  const segs = []; let total = 0;
  for (const s of S) for (let i = 1; i < s.length; i++) { const d = Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); if (d > 0) { segs.push([s[i - 1], s[i], d]); total += d; } }
  const out = [];
  if (total < 1e-6) { for (const s of S) out.push(s[0]); return out.length ? out : [[0, 0]]; }
  const step = total / (n - 1); let acc = 0, next = 0;
  for (const [a, b, d] of segs) {
    while (next <= acc + d + 1e-9 && out.length < n) { const t = (next - acc) / d; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); next += step; }
    acc += d;
  }
  while (out.length < n) out.push(segs[segs.length - 1][1]);
  return out;
}
function bboxOf(P) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of P) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; } return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 }; }
function normPts(P) {
  const b = bboxOf(P), s = Math.max(b.w, b.h) || 1, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
  return P.map(([x, y]) => [(x - cx) / s, (y - cy) / s]);
}
function chamfer(A, B) {
  let sa = 0, sb = 0;
  for (const a of A) { let m = 1e9; for (const b of B) { const d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2; if (d < m) m = d; } sa += Math.sqrt(m); }
  for (const b of B) { let m = 1e9; for (const a of A) { const d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2; if (d < m) m = d; } sb += Math.sqrt(m); }
  return Math.max(sa / A.length, sb / B.length) * .6 + (sa / A.length + sb / B.length) / 2 * .4;
}
/* endpoint feature: where strokes start/end matters a little (open vs closed shapes) */
function endpoints(strokes) {
  const all = samplePts(strokes, REC_N), b = bboxOf(all), s = Math.max(b.w, b.h) || 1, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
  const E = [];
  for (const st of strokes) {
    const p = (st.pts || st).map(q => Array.isArray(q) ? q : [q.x, q.y]); if (p.length < 2) continue;
    const L = p.reduce((a, q, i) => i ? a + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0, 0);
    if (L < s * .08) continue;
    const a = p[0], z = p[p.length - 1];
    if (Math.hypot(a[0] - z[0], a[1] - z[1]) < s * .12) continue; // closed loop: no free ends
    E.push([(a[0] - cx) / s, (a[1] - cy) / s], [(z[0] - cx) / s, (z[1] - cy) / s]);
  }
  return E;
}
function endDist(E1, E2) {
  if (!E1.length && !E2.length) return 0;
  if (!E1.length || !E2.length) return .25;
  const f = (A, B) => A.reduce((t, a) => t + Math.min(...B.map(b => Math.hypot(a[0] - b[0], a[1] - b[1]))), 0) / A.length;
  return Math.min(.3, (f(E1, E2) + f(E2, E1)) / 2);
}
const TEMPLATES = [];
for (const [d, vars] of Object.entries(DIGIT_STROKES)) for (const v of vars) TEMPLATES.push({ d, pts: normPts(samplePts(v)), ends: endpoints(v) });

function glyphScores(strokes) {
  const P = normPts(samplePts(strokes)), E = endpoints(strokes), best = {};
  for (const t of TEMPLATES) {
    const sc = chamfer(P, t.pts) + .35 * endDist(E, t.ends);
    if (best[t.d] == null || sc < best[t.d]) best[t.d] = sc;
  }
  return best; // digit -> score (lower is better)
}
function strokeBoxes(strokes) {
  return strokes.filter(s => s.pts.length).map(s => { const b = bboxOf(s.pts.map(p => [p.x, p.y])); return { s, ...b }; }).sort((a, b) => a.x0 - b.x0);
}
function groupByX(strokes) {
  const bs = strokeBoxes(strokes); if (!bs.length) return [];
  const H = Math.max(...bs.map(b => b.y1)) - Math.min(...bs.map(b => b.y0)) || 1;
  const groups = [];
  for (const b of bs) {
    const g = groups[groups.length - 1];
    if (g && b.x0 < g.x1 + H * .04) { g.x1 = Math.max(g.x1, b.x1); g.strokes.push(b.s); }
    else groups.push({ x0: b.x0, x1: b.x1, strokes: [b.s] });
  }
  return groups.map(g => g.strokes);
}
/* Recognise a handwritten whole number. candidates: array of strings like '0'..'10'. */
function recognizeNumber(strokes, candidates = range(0, 10).map(String)) {
  strokes = strokes.filter(s => s.pts && s.pts.length);
  if (!strokes.length) return null;
  if (candidates === 'any') { // read each glyph on its own; tiny marks low on the line (commas) are skipped
    const bs = strokeBoxes(strokes), y0 = Math.min(...bs.map(b => b.y0)), y1 = Math.max(...bs.map(b => b.y1)), H = y1 - y0 || 1;
    const keep = bs.filter(b => Math.max(b.y1 - b.y0, b.x1 - b.x0) > H * .32 || b.y0 < y0 + H * .45).map(b => b.s);
    const g = groupByX(keep); if (!g.length) return null;
    let tot = 0, val = '';
    for (const part of g) { const sc = glyphScores(part); let bd = null; for (const d in sc) if (d.length === 1 && (bd == null || sc[d] < sc[bd])) bd = d; val += bd; tot += sc[bd]; }
    const score = tot / g.length; return { value: val.replace(/^0+(\d)/, '$1'), score, confident: score < .16 };
  }
  const partitions = [];
  const g = groupByX(strokes); partitions.push(g);
  if (g.length > 1) partitions.push([strokes]);
  const bs = strokeBoxes(strokes).map(b => b.s);
  if (bs.length >= 2 && g.length === 1) for (let k = 1; k < bs.length; k++) partitions.push([bs.slice(0, k), bs.slice(k)]);
  let best = null;
  for (const part of partitions) {
    const scores = part.map(glyphScores);
    for (const c of candidates) {
      if (c.length !== part.length) continue;
      let s = 0; for (let i = 0; i < c.length; i++) s += scores[i][c[i]];
      s /= c.length;
      if (part !== g) s += .02; // prefer the natural grouping
      if (!best || s < best.score) best = { value: c, score: s };
    }
  }
  if (!best) return null;
  best.confident = best.score < .16;
  return best;
}

/* ---------------- tracing guides & scoring ---------------- */
/* geometry for an Arabic digit model inside a w*h box */
function digitXf(w, h, scale = .74) { const k = h * scale / 100; return ([x, y]) => [w / 2 + (x - 50) * k, h / 2 + (y - 50) * k]; }
function digitModel(d) {
  if (d.length === 1) return DIGIT_STROKES[d][0].map(s => s.map(p => [p[0], p[1]]));
  // multi-digit (10): place side by side
  const out = []; const n = d.length;
  [...d].forEach((ch, i) => { const off = (i - (n - 1) / 2) * 62; for (const s of DIGIT_STROKES[ch][0]) out.push(s.map(p => [p[0] + off, p[1]])); });
  return out;
}
function drawGuide(x, w, h, g, mode, level = 0) {
  // mode: 'show' (faded, dashed, start dots) | 'mask' (solid); level 0 full · 1 light · 2 faint (show only)
  x.save();
  if (mode !== 'mask') x.globalAlpha = [1, .45, .16][level] ?? 1;
  if (g.kind === 'digit') {
    const f = digitXf(w, h, g.d.length > 1 ? .62 : .74), S = digitModel(g.d).map(s => s.map(f));
    const lw = h * (mode === 'mask' ? .1 : .085);
    x.lineCap = 'round'; x.lineJoin = 'round';
    for (const s of S) {
      x.beginPath(); s.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]));
      x.strokeStyle = mode === 'mask' ? '#000' : '#EEEBFF'; x.lineWidth = lw; x.stroke();
      if (mode !== 'mask') { x.setLineDash([1, 10]); x.strokeStyle = '#8E7CF0'; x.lineWidth = 4; x.stroke(); x.setLineDash([]); }
    }
    if (mode !== 'mask') { x.globalAlpha = level >= 2 ? .55 : 1; } if (mode !== 'mask') S.forEach((s, i) => {
      x.beginPath(); x.arc(s[0][0], s[0][1] + 1.5, 12, 0, 7); x.fillStyle = '#1E9C70'; x.fill(); x.beginPath(); x.arc(s[0][0], s[0][1], 12, 0, 7); x.fillStyle = '#2FBF8C'; x.fill();
      x.fillStyle = '#fff'; x.font = '900 13px Nunito, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(i + 1, s[0][0], s[0][1] + 1);
    });
  } else {
    /* v396 (ผู้ใช้ขอ): iPad (WebKit) ไม่จัดข้อความไทยกึ่งกลางตาม textAlign — เส้นประเริ่มที่กลางกรอบแล้วล้นขวา เขียนไม่ได้
       วัดกรอบหมึกจริงของตัวอักษร (inkTBox) แล้ววางชิดซ้ายเองให้อยู่กลางกรอบทั้งแนวนอนและแนวตั้ง */
    const F = s => `${g.weight || 500} ${s}px 'IBM Plex Sans Thai Looped', Thonburi, sans-serif`, B = inkTBox(g.text, F(100));
    const fs = Math.min(h * (g.text.length > 2 ? .66 : .72) / ((B.b - B.t) || 1), w * .86 / ((B.r - B.l) || 1)) * 100, k = fs / 100;
    x.font = F(fs); x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    const X = w / 2 - (B.l + B.r) / 2 * k, y = h / 2 - (B.t + B.b) / 2 * k;
    if (mode === 'mask') { x.fillStyle = '#000'; x.fillText(g.text, X, y); x.lineWidth = fs * .05; x.strokeStyle = '#000'; x.strokeText(g.text, X, y); }
    else {
      x.fillStyle = '#EEEBFF'; x.fillText(g.text, X, y);
      x.setLineDash([3, 5]); x.lineWidth = 1.6; x.strokeStyle = '#8E7CF0'; x.strokeText(g.text, X, y); x.setLineDash([]);
    }
  }
  x.restore();
}
/* ink box of `text` drawn left-aligned on the alphabetic baseline at (0, 0) with `font` (100px) — measured from pixels, so it does not depend on textAlign / measureText (WebKit gets both wrong for Thai) */
const INK_TBOX = {};
function inkTBox(text, font) {
  const key = font + '|' + text; if (INK_TBOX[key]) return INK_TBOX[key];
  const n = [...text].length, W = 150 * n + 240, H = 360, ox = 120, oy = 230, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.font = font; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillStyle = '#000'; x.fillText(text, ox, oy);
  let l = W, r = -1, t = H, b = -1; try { const d = x.getImageData(0, 0, W, H).data; for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) if (d[(yy * W + xx) * 4 + 3] > 40) { if (xx < l) l = xx; if (xx > r) r = xx; if (yy < t) t = yy; if (yy > b) b = yy; } } catch (_) { }
  let box; if (r < 0) { const m = x.measureText(text); box = { l: 0, r: m.width || 60 * n, t: -(m.actualBoundingBoxAscent || 70), b: m.actualBoundingBoxDescent || 0 }; }
  else box = { l: l - ox, r: r + 1 - ox, t: t - oy, b: b + 1 - oy };
  if (r >= 0 && (!document.fonts || document.fonts.status === 'loaded')) INK_TBOX[key] = box; /* วัดตอนฟอนต์ยังโหลดไม่เสร็จ: ไม่เก็บ วัดใหม่ครั้งหน้า */
  return box;
}
function fitFont(x, text, maxW, maxH) {
  const t = 100; x.font = `500 ${t}px 'IBM Plex Sans Thai Looped', Thonburi, sans-serif`;
  const m = x.measureText(text), gh = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) || t * .7, gw = m.width || t;
  return Math.min(maxH / gh, maxW / gw) * t;
}
function gridMask(gw, gh, draw) {
  const c = document.createElement('canvas'); c.width = gw; c.height = gh;
  const x = c.getContext('2d'); draw(x);
  const d = x.getImageData(0, 0, gw, gh).data, m = new Uint8Array(gw * gh);
  for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 50 ? 1 : 0;
  return m;
}
function distMap(m, gw, gh) {
  const D = new Float32Array(gw * gh); const INF = 1e6;
  for (let i = 0; i < m.length; i++) D[i] = m[i] ? 0 : INF;
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const i = y * gw + x; if (x) D[i] = Math.min(D[i], D[i - 1] + 1); if (y) D[i] = Math.min(D[i], D[i - gw] + 1); if (x && y) D[i] = Math.min(D[i], D[i - gw - 1] + 1.4); if (y && x < gw - 1) D[i] = Math.min(D[i], D[i - gw + 1] + 1.4); }
  for (let y = gh - 1; y >= 0; y--) for (let x = gw - 1; x >= 0; x--) { const i = y * gw + x; if (x < gw - 1) D[i] = Math.min(D[i], D[i + 1] + 1); if (y < gh - 1) D[i] = Math.min(D[i], D[i + gw] + 1); if (x < gw - 1 && y < gh - 1) D[i] = Math.min(D[i], D[i + gw + 1] + 1.4); if (y < gh - 1 && x) D[i] = Math.min(D[i], D[i + gw - 1] + 1.4); }
  return D;
}
/* returns {coverage, precision, pass} */
function scoreTrace(pad, guide) {
  const G = 44, cell = pad.h / G, gw = Math.ceil(pad.w / cell), gh = G, k = 1 / cell;
  const gm = gridMask(gw, gh, x => { x.scale(k, k); drawGuide(x, pad.w, pad.h, guide, 'mask'); });
  const im = gridMask(gw, gh, x => {
    x.scale(k, k); x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = Math.max(6, pad.h * .035); x.strokeStyle = '#000';
    for (const s of pad.strokes) { x.beginPath(); s.pts.forEach((p, i) => i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y)); if (s.pts.length === 1) x.lineTo(s.pts[0].x + .5, s.pts[0].y); x.stroke(); }
  });
  const dI = distMap(im, gw, gh), dG = distMap(gm, gw, gh);
  let gc = 0, gcov = 0, ic = 0, iok = 0;
  for (let i = 0; i < gm.length; i++) {
    if (gm[i]) { gc++; if (dI[i] <= 2.2) gcov++; }
    if (im[i]) { ic++; if (dG[i] <= 2.5) iok++; }
  }
  const coverage = gc ? gcov / gc : 0, precision = ic ? iok / ic : 0;
  const t = guide.kind === 'digit' ? [.7, .72] : [.62, .68];
  return { coverage, precision, pass: coverage >= t[0] && precision >= t[1] && ic > 6 };
}
/* animate the writing of an Arabic digit on a canvas (stroke order) */
function animateDigit(canvas, d, opts = {}) {
  const x = canvas.getContext('2d'), dpr = devicePixelRatio || 1, r = canvas.getBoundingClientRect();
  const w = r.width, hh = r.height; canvas.width = w * dpr; canvas.height = hh * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const f = digitXf(w, hh, d.length > 1 ? .62 : .74), S = digitModel(d).map(s => s.map(f));
  const lens = S.map(s => s.reduce((a, p, i) => i ? a + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0, 0));
  const total = lens.reduce((a, b) => a + b, 0), dur = opts.dur || 1800;
  let t0 = null, stop = false;
  function frame(ts) {
    if (stop) return; if (!t0) t0 = ts;
    const prog = Math.min(1, (ts - t0) / dur) * total;
    x.clearRect(0, 0, w, hh); drawGuide(x, w, hh, { kind: 'digit', d }, 'show');
    let left = prog, pen = null;
    x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#FF6F7D'; x.lineWidth = hh * .075;
    S.forEach((s, si) => {
      if (left <= 0) return;
      x.beginPath(); x.moveTo(s[0][0], s[0][1]); pen = s[0];
      for (let i = 1; i < s.length && left > 0; i++) {
        const seg = Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]);
        if (seg <= left) { x.lineTo(s[i][0], s[i][1]); left -= seg; pen = s[i]; }
        else { const t = left / seg; pen = [s[i - 1][0] + (s[i][0] - s[i - 1][0]) * t, s[i - 1][1] + (s[i][1] - s[i - 1][1]) * t]; x.lineTo(pen[0], pen[1]); left = 0; }
      }
      x.stroke();
    });
    if (pen) { x.beginPath(); x.arc(pen[0], pen[1], hh * .05, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#2B2550'; x.stroke(); }
    if (prog < total) requestAnimationFrame(frame); else opts.onDone && opts.onDone();
  }
  requestAnimationFrame(frame);
  return () => { stop = true; };
}

/* ---------------- v459 วาดแล้วกดค้าง (แบบ Goodnotes “Draw and Hold”) · prefix ish ----------------
   ลากเส้นแล้ว “ค้างปลายปากกาไว้นิ่ง ๆ” ~0.55 วิ (ไม่ยก) → ดูว่าตั้งใจวาดรูปอะไร แล้วเปลี่ยนเป็นรูปเรียบร้อย (ค่อย ๆ แปลงร่าง 0.18 วิ)
   เส้นตรง (จุดเริ่ม/จุดจบเดิม · เกือบแนวนอน/ตั้ง/45° จะตรงพอดี) · เส้นหักหลายช่วง (มุม) · วงกลม/วงรี · สามเหลี่ยม · สี่เหลี่ยม (มุมเกือบฉาก → สี่เหลี่ยมมุมฉาก) · หลายเหลี่ยม
   หลังเป็นเส้นตรงแล้วยังลากต่อได้ (ปลายเส้นตามปากกา) · ย้อน (undo) ครั้งแรก = กลับเป็นเส้นเดิมที่วาดมือ
   กันพลาดตอนเขียนตัวหนังสือ: ต้องยาว ≥ 40 px กรอบ ≥ 30 px ค้างนิ่ง (ขยับ < 5 px) และรูปต้องเข้ากันดีพอ ไม่งั้นไม่ทำอะไร */
const ISH = { hold: 550, still: 5, minLen: 40, minBox: 30 };
const ishLen = P => P.reduce((a, p, i) => i ? a + Math.hypot(p.x - P[i - 1].x, p.y - P[i - 1].y) : 0, 0);
const ishSegD = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L)) : 0; return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy); };
function ishRDP(P, eps) { if (P.length < 3) return P.slice(); let m = 0, k = 0; for (let i = 1; i < P.length - 1; i++) { const d = ishSegD(P[i], P[0], P[P.length - 1]); if (d > m) { m = d; k = i; } }
  if (m <= eps) return [P[0], P[P.length - 1]]; const a = ishRDP(P.slice(0, k + 1), eps), b = ishRDP(P.slice(k), eps); return a.slice(0, -1).concat(b); }
const ishSnapAng = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), st = Math.PI / 4, q = Math.round(ang / st) * st; return Math.abs(ang - q) < 4 * Math.PI / 180 ? { x: a.x + L * Math.cos(q), y: a.y + L * Math.sin(q) } : b; };
const ishDense = (V, closed) => scrubRes(closed ? V.concat([V[0]]) : V, 3);
function ishRecognize(raw) {
  const P = scrubRes(raw, 4); if (P.length < 6) return null; const L = ishLen(P); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; P.forEach(p => { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); });
  const W = x1 - x0, H = y1 - y0, D = Math.hypot(W, H); if (L < ISH.minLen || D < ISH.minBox) return null;
  const a = P[0], z = P[P.length - 1], chord = Math.hypot(z.x - a.x, z.y - a.y);
  /* เส้นตรง */ if (chord > .82 * L && Math.max(...P.map(p => ishSegD(p, a, z))) <= Math.max(6, .07 * chord)) return { kind: 'line', V: [a, ishSnapAng(a, z)] };
  const closed = chord < Math.max(18, .2 * D) && L > 2 * D;
  if (!closed) { const V = ishRDP(P, Math.max(6, .06 * D)); if (V.length >= 3 && V.length <= 5 && V.slice(1).every((v, i) => Math.hypot(v.x - V[i].x, v.y - V[i].y) > .12 * D)) {
      const err = P.reduce((m, p) => Math.max(m, Math.min(...V.slice(1).map((v, i) => ishSegD(p, V[i], v)))), 0); if (err <= Math.max(4, .035 * D) && P.reduce((t, p) => t + Math.min(...V.slice(1).map((v, i) => ishSegD(p, V[i], v))), 0) / P.length <= Math.max(2, .015 * D)) return { kind: 'poly', V }; } return null; }
  /* วงกลม / วงรี */ const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = W / 2, ry = H / 2;
  const eErr = P.reduce((t, p) => t + Math.abs(Math.hypot((p.x - cx) / (rx || 1), (p.y - cy) / (ry || 1)) - 1), 0) / P.length;
  const Q = P.slice(); if (Math.hypot(Q[0].x - Q[Q.length - 1].x, Q[0].y - Q[Q.length - 1].y) > 1) Q.push(Q[0]);
  let V = ishRDP(Q, Math.max(7, .07 * D)); V = V.slice(0, -1); if (V.length > 2 && Math.hypot(V[0].x - V[V.length - 1].x, V[0].y - V[V.length - 1].y) < .12 * D) V.pop();
  /* มุมที่แทบเป็นเส้นตรง (ป้านมาก) ไม่นับเป็นมุม */ for (let pass = 0; pass < 3 && V.length > 3; pass++) V = V.filter((v, i) => { const p = V[(i - 1 + V.length) % V.length], q = V[(i + 1) % V.length], u = Math.atan2(p.y - v.y, p.x - v.x), w = Math.atan2(q.y - v.y, q.x - v.x); let d = Math.abs(u - w) * 180 / Math.PI; if (d > 180) d = 360 - d; return d < 158; });
  const pErr = V.length >= 3 ? P.reduce((t, p) => t + Math.min(...V.map((v, i) => ishSegD(p, v, V[(i + 1) % V.length]))), 0) / P.length / D : 1;
  if (eErr < .13 && (V.length > 6 || eErr * 1.0 < pErr * 2.2 || V.length < 3)) { const N = 72, r = Math.abs(rx - ry) < .15 * Math.max(rx, ry) ? (rx + ry) / 2 : 0, out = [];
    for (let i = 0; i < N; i++) { const t = i / N * 2 * Math.PI; out.push({ x: cx + (r || rx) * Math.cos(t), y: cy + (r || ry) * Math.sin(t) }); } return { kind: r ? 'circle' : 'ellipse', V: out, closed: 1 }; }
  if (V.length < 3 || V.length > 8 || pErr > .045) return null;
  if (V.length === 4) { const ang = i => { const p = V[(i + 3) % 4], v = V[i], q = V[(i + 1) % 4]; return Math.abs(Math.atan2((p.x - v.x) * (q.y - v.y) - (p.y - v.y) * (q.x - v.x), (p.x - v.x) * (q.x - v.x) + (p.y - v.y) * (q.y - v.y))) * 180 / Math.PI; };
    if ([0, 1, 2, 3].every(i => Math.abs(ang(i) - 90) < 14)) { const th0 = Math.atan2(V[1].y - V[0].y, V[1].x - V[0].x), st = Math.PI / 2, q = Math.round(th0 / st) * st, th = Math.abs(th0 - q) < 6 * Math.PI / 180 ? q : th0;
      const c = { x: V.reduce((t, v) => t + v.x, 0) / 4, y: V.reduce((t, v) => t + v.y, 0) / 4 }, w = (Math.hypot(V[1].x - V[0].x, V[1].y - V[0].y) + Math.hypot(V[3].x - V[2].x, V[3].y - V[2].y)) / 2, hh = (Math.hypot(V[2].x - V[1].x, V[2].y - V[1].y) + Math.hypot(V[0].x - V[3].x, V[0].y - V[3].y)) / 2;
      const ux = Math.cos(th), uy = Math.sin(th), sg = ((V[1].x - V[0].x) * (V[2].y - V[1].y) - (V[1].y - V[0].y) * (V[2].x - V[1].x)) > 0 ? 1 : -1, vx = -uy * sg, vy = ux * sg;
      const R = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => ({ x: c.x + i * w / 2 * ux + j * hh / 2 * vx, y: c.y + i * w / 2 * uy + j * hh / 2 * vy })); return { kind: 'rect', V: R, closed: 1 }; } }
  return { kind: V.length === 3 ? 'triangle' : 'poly', V, closed: 1 }; }
/* เริ่มรูปใหม่ที่จุดที่ใกล้จุดเริ่มเดิม และวนทางเดียวกับที่วาด */
function ishAlign(V, raw) { const ar = Q => Q.reduce((t, p, i) => { const q = Q[(i + 1) % Q.length]; return t + p.x * q.y - q.x * p.y; }, 0); let W = V.slice(); if (Math.sign(ar(W)) !== Math.sign(ar(scrubRes(raw, 6)))) W.reverse();
  let k = 0, m = 1e9; W.forEach((p, i) => { const d = Math.hypot(p.x - raw[0].x, p.y - raw[0].y); if (d < m) { m = d; k = i; } }); return W.slice(k).concat(W.slice(0, k)); }
/* ใช้กับ Scratch และ InkPad ({ shapes: true }) — host: { redraw(), strokes } · เรียก ishMove ทุกครั้งที่มีจุดใหม่ (ก่อนเพิ่มจุด) */
function ishMove(host, s, p) {
  if (s.__shape) { if (s.__shape === 'line') { const a = s.pts[0], b = ishSnapAng(a, p); s.pts = ishDense([a, b]); s.__V = [a, b]; host.redraw(); } return true; }
  const hd = s.__hold || (s.__hold = { x: p.x, y: p.y }); clearTimeout(hd.t);
  if (Math.hypot(p.x - hd.x, p.y - hd.y) > ISH.still) { hd.x = p.x; hd.y = p.y; }
  hd.t = setTimeout(() => ishFire(host, s), ISH.hold); return false; }
function ishFire(host, s) { if (s.__done || s.__shape || s.__scrub || s.erase || !host.strokes.includes(s)) return; const raw = s.pts.slice(), r = ishRecognize(raw); if (!r) return;
  const V = r.closed ? ishAlign(r.V, raw) : r.V, tgt = ishDense(V, r.closed); s.__orig = raw; s.__shape = r.kind; s.__V = V; s.__closed = !!r.closed;
  const N = 60, A = scrubRes(raw, Math.max(1, ishLen(raw) / N)), B = scrubRes(tgt, Math.max(1, ishLen(tgt) / N)), n = Math.min(A.length, B.length), t0 = performance.now(), dur = 180;
  const step = () => { const k = Math.min(1, (performance.now() - t0) / dur), e = 1 - Math.pow(1 - k, 3); if (k < 1) { s.pts = Array.from({ length: n }, (_, i) => { const a = A[Math.round(i * (A.length - 1) / (n - 1))], b = B[Math.round(i * (B.length - 1) / (n - 1))]; return { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e }; }); host.redraw(); requestAnimationFrame(step); }
    else { if (s.__shape === r.kind) s.pts = tgt; host.redraw(); } };
  requestAnimationFrame(step); try { navigator.vibrate && navigator.vibrate(8); } catch (_) { } }
const ishEnd = s => { if (s.__hold) clearTimeout(s.__hold.t); s.__done = 1; };

/* ---------------- Scratch layer (ทด) ---------------- */
/* v330 (ผู้ใช้ขอ: เขียนด้วยปากกาติดบ้างไม่ติดบ้าง) ที่ที่ Apple Pencil เริ่มเขียนทดได้เมื่อปิดโหมดทด: ที่ว่าง และกระดานครู (.d1b ทั้งแผ่น — เดิมกระดานเป็น .ia ทั้งแผ่น เขียนทับไม่ติดเลย)
   ไม่เริ่มบนปุ่ม ตัวเลือก ของที่ลาก แป้นตัวเลข ช่องเขียนคำตอบ และแถบบน/ล่าง · แตะเบา ๆ (ไม่ลาก) = แตะปกติ (ส่งคลิกให้เอง) */
const PEN_NO = 'button,a,canvas,input,textarea,select,.opt,.xopt,.h6-chip,.chip,.keypad,.mi,.pi,.ncard,.slot,.counter,.heart,.obj.tappable,.drag,.piece,[draggable="true"],.topbar,.bottombar,.modal-bg,.sheet,.scratch-tools,.d1b-again';
const penFree = t => !!t && !t.closest(PEN_NO) && (!t.closest('.ia') || !!t.closest('.d1b'));
const Scratch = {
  on: false, enabled: false, color: '#4C9BF0', strokes: [], cur: null, hist: [], fwd: [], tool: 'pen', emode: (() => { try { return localStorage.getItem('eraseMode') || 'standard'; } catch (_) { return 'standard'; } })(),
  /* v327: เลือกปากกา / ยางลบ และโหมดยางลบ */
  setTool(t) { this.tool = t; if (!this.tools) return; this.tools.classList.toggle('erasing', t === 'eraser'); this.tools.querySelector('.er-btn').classList.toggle('on', t === 'eraser'); this.tools.querySelectorAll('.sw').forEach(b => b.classList.toggle('on', t === 'pen' && b.dataset.c === this.color)); },
  setEMode(m) { this.emode = m; try { localStorage.setItem('eraseMode', m); } catch (_) { } this.tools && this.tools.querySelectorAll('.er-m').forEach(b => b.classList.toggle('on', b.dataset.m === m)); this.setTool('eraser'); },
  /* v179 (ผู้ใช้ขอ: แถบเครื่องมือทดลากย้ายได้) จับที่ป้าย "กระดาษทด" แล้วลาก — แถบไม่บังโจทย์ · จำตำแหน่งไว้ (ถ้าเบราว์เซอร์ให้เก็บ) */
  dragBar() { const T = this.tools, g = T.querySelector('.t'); g.classList.add('grip'); g.title = 'ลากเพื่อย้ายแถบ';
    const place = (x, y) => { const r = T.getBoundingClientRect(), X = Math.max(4, Math.min(innerWidth - r.width - 4, x)), Y = Math.max(4, Math.min(innerHeight - r.height - 4, y)); Object.assign(T.style, { left: X + 'px', top: Y + 'px', bottom: 'auto', transform: 'none' }); return [X, Y]; };
    this.placeBar = place; try { this.barPos = JSON.parse(localStorage.getItem('scratchBar') || 'null'); } catch (_) { }
    let d = null;
    g.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); const r = T.getBoundingClientRect(); d = { dx: e.clientX - r.left, dy: e.clientY - r.top }; T.classList.add('dragging'); try { g.setPointerCapture(e.pointerId); } catch (_) { } });
    g.addEventListener('pointermove', e => { if (d) this.barPos = place(e.clientX - d.dx, e.clientY - d.dy); });
    const end = () => { if (!d) return; d = null; T.classList.remove('dragging'); try { localStorage.setItem('scratchBar', JSON.stringify(this.barPos)); } catch (_) { } };
    g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
    addEventListener('resize', () => { if (this.barPos) this.barPos = place(...this.barPos); }); },
  init() {
    this.c = h('canvas', { id: 'scratch' }); document.body.append(this.c); this.x = this.c.getContext('2d');
    const sw = c => h('button', { class: 'sw' + (c === this.color ? ' on' : ''), 'data-c': c, style: { background: c }, 'aria-label': 'สี', onclick: () => { this.color = c; this.setTool('pen'); } });
    this.tools = h('div', { class: 'scratch-tools' }, h('span', { class: 't' }, icon('pencil'), 'กระดาษทด'),
      ['#4C9BF0', '#FF6F7D', '#2FBF8C', '#2B2550'].map(sw),
      h('button', { class: 'ibtn', 'aria-label': 'ย้อน', onclick: () => this.undo() }, icon('undo')),
      h('button', { class: 'ibtn', 'aria-label': 'ทำซ้ำ', onclick: () => this.redo() }, icon('redo')),
      h('button', { class: 'ibtn er-btn', 'aria-label': 'ยางลบ', onclick: () => this.setTool(this.tool === 'eraser' ? 'pen' : 'eraser') }, icon('eraser')),
      h('span', { class: 'er-modes' }, ...ERASE_MODES.map(([m, t]) => h('button', { class: 'er-m' + (m === this.emode ? ' on' : ''), 'data-m': m, onclick: () => this.setEMode(m) }, t))),
      h('button', { class: 'ibtn', 'aria-label': 'ล้าง', onclick: () => this.clear(true) }, icon('trash')),
      h('button', { class: 'ibtn', 'aria-label': 'ปิด', onclick: () => this.toggle(false) }, icon('close')));
    document.body.append(this.tools); this.dragBar();
    addEventListener('resize', () => this.resize()); this.resize();
    // finger/pen drawing while scratch mode is on
    this.c.addEventListener('pointerdown', e => {
      // taps on the top bar (e.g. pressing ทด again to close) go to the button underneath instead of drawing
      const tb = document.querySelector('.topbar'), r = tb && tb.getBoundingClientRect();
      // (iPad Safari fires its own click afterwards at the same spot — which would hit ทด again and reopen scratch — so swallow it)
      if (r && e.clientY <= r.bottom) { e.preventDefault(); const b = this.under(e.clientX, e.clientY)?.closest('button'); if (b) b.click(); this.blockClickUntil = Date.now() + 700; return; }
      e.preventDefault();
      // Apple Pencil always writes · finger / mouse: a short tap presses what is underneath (answers, keypad), a drag writes.
      // The tap is tracked even when palm rejection blocks drawing (a finger right after the Pencil, or a wide fingertip on iPad).
      if (e.pointerType !== 'pen') this.tapC = { id: e.pointerId, x: e.clientX, y: e.clientY, t: Date.now(), moved: 0 };
      if (!isPalm(e)) this.start(e);
      try { this.c.setPointerCapture(e.pointerId); } catch (_) { } });
    this.c.addEventListener('pointermove', e => { const T = this.tapC; if (T && e.pointerId === T.id) T.moved = Math.max(T.moved, Math.hypot(e.clientX - T.x, e.clientY - T.y)); this.move(e); });
    this.c.addEventListener('pointerup', e => this.end(e)); this.c.addEventListener('pointercancel', e => this.end(e));
    // Apple Pencil: write anywhere on blank space even when scratch mode is off
    document.addEventListener('pointerdown', e => {
      if (this.on || !this.enabled || !SET.penAnywhere || e.pointerType !== 'pen') return;
      if (!penFree(e.target)) return;
      e.preventDefault(); this.start(e, true);
      const mv = ev => this.move(ev), up = ev => { this.end(ev); removeEventListener('pointermove', mv, true); removeEventListener('pointerup', up, true); removeEventListener('pointercancel', up, true); };
      addEventListener('pointermove', mv, true); addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
    }, true);
    // fingers scroll the page; an Apple Pencil on blank space writes instead of scrolling (Safari reports touchType 'stylus')
    document.addEventListener('touchstart', e => {
      if (this.on || !this.enabled || !SET.penAnywhere) return; const t = e.touches[0]; if (!t || t.touchType !== 'stylus') return;
      if (!penFree(e.target)) return;
      e.preventDefault();
    }, { passive: false, capture: true });
    // swallow the click that follows a pen scribble so it doesn't advance the lesson
    addEventListener('click', e => { if (this.ours) return; if (Date.now() < (this.blockClickUntil || 0)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); /* v330: ฟังที่ window (ก่อนกระดานครูที่ฟัง click ที่ window) — เขียนทับกระดานแล้วกระดานไม่เดินเอง */
  },
  resize() {
    const d = devicePixelRatio || 1; this.c.width = innerWidth * d; this.c.height = innerHeight * d;
    this.c.style.width = innerWidth + 'px'; this.c.style.height = innerHeight + 'px'; this.x.setTransform(d, 0, 0, d, 0, 0); this.redraw();
  },
  start(e, passive) { if (e.pointerType === 'pen' && this.cur && this.cur.type !== 'pen') { const i = this.strokes.lastIndexOf(this.cur); if (i >= 0) this.strokes.splice(i, 1); this.cur = null; this.tapC = null; this.redraw(); } /* v330: ฝ่ามือแตะก่อนปากกา — ทิ้งรอยฝ่ามือ ปากกาเขียนต่อได้ */ if (!passive && (this.tool === 'eraser' || inkEraserTip(e))) { const p = { x: e.clientX, y: e.clientY }; this.er = { id: e.pointerId, last: p, snap: this.strokes.slice(), ch: inkErase(this.strokes, p, p, this.emode) }; this.redraw(); inkCursor(this.x, p, this.emode); return; } this.cur = { pts: [{ x: e.clientX, y: e.clientY }], color: this.color, id: e.pointerId, type: e.pointerType, moved: 0, passive, t0: performance.now() }; this.strokes.push(this.cur); this.drawSeg(this.cur); },
  move(e) {
    const r = this.er; if (r && e.pointerId === r.id) { const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; let p = r.last; for (const ev of (evs.length ? evs : [e])) { const q = { x: ev.clientX, y: ev.clientY }; if (inkErase(this.strokes, p, q, this.emode)) r.ch = true; p = q; } r.last = p; this.redraw(); inkCursor(this.x, p, this.emode); return; }
    const s = this.cur; if (!s || e.pointerId !== s.id) return;
    if (ishMove(this, s, { x: e.clientX, y: e.clientY })) return; /* v459 วาดแล้วกดค้าง */
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) { const l = s.pts[s.pts.length - 1]; s.moved += Math.hypot(ev.clientX - l.x, ev.clientY - l.y); s.pts.push({ x: ev.clientX, y: ev.clientY }); if (!s.__scrub) this.drawSeg(s); }
    if (scrubLive(s, this.strokes) || s.__scrub) this.redraw(); /* v263: กำลังขีดลบ → รอยขีดเป็นสีเทาจาง เส้นที่จะถูกลบจางลง */
  },
  tapAt(x, y) { const el = this.under(x, y); if (!el) return; const o = { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 99, pointerType: 'touch', isPrimary: true };
    try { el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new PointerEvent('pointerup', o)); } catch (_) {}
    this.ours = true; try { const b = el.closest('button, a, label'); if (b) b.click(); else el.dispatchEvent(new MouseEvent('click', o)); } finally { this.ours = false; } this.blockClickUntil = Date.now() + 500; },
  under(x, y) { this.c.style.pointerEvents = 'none'; const el = document.elementFromPoint(x, y); this.c.style.pointerEvents = ''; return el; },
  end(e) {
    const T = this.tapC; if (T && e.pointerId === T.id) { this.tapC = null;
      if (T.moved < 12 && Date.now() - T.t < 700 && e.type !== 'pointercancel') { // finger tap → act like a normal tap on the page
        const s = this.cur; if (s && s.id === e.pointerId) { this.cur = null; this.strokes.pop(); this.redraw(); }
        if (this.er && this.er.id === e.pointerId) { this.strokes = this.er.snap; this.er = null; this.redraw(); }
        this.tapAt(T.x, T.y); return; } }
    const r = this.er; if (r && e.pointerId === r.id) { this.er = null; if (r.ch && e.type !== 'pointercancel') { this.hist.push({ snap: r.snap, after: this.strokes.slice() }); this.fwd = []; } else if (r.ch) this.strokes = r.snap; this.redraw(); return; }
    const s = this.cur; if (!s || e.pointerId !== s.id) return; this.cur = null; ishEnd(s);
    if (s.passive && s.moved < 6) { this.strokes.pop(); this.redraw(); if (e.type !== 'pointercancel') this.tapAt(s.pts[0].x, s.pts[0].y); return; } if (s.passive) this.blockClickUntil = Date.now() + 400; /* v330: ปากกาแตะ = แตะ (ส่งคลิกเอง — iPad ไม่ส่งคลิกเพราะกัน touchstart ไว้) */
    const gone = e.type !== 'pointercancel' && !s.__shape && scrubDo(s, this.strokes); /* v263: ขีดซ้ำเพื่อลบ */
    this.hist.push(gone ? { gone } : { add: s }); if (s.__shape) { if (s.__V && s.__shape !== 'line') s.pts = ishDense(s.__V, s.__closed); this.hist.push({ shape: s, orig: s.__orig, now: s.pts }); } /* v459: ย้อนครั้งแรก = กลับเป็นเส้นที่วาดมือ */ this.fwd = []; this.redraw();
  },
  /* v263: ย้อน / ทำซ้ำ (รวมการขีดลบและการล้าง) */
  undo() { const h = this.hist.pop(); if (!h) { this.strokes.pop(); this.redraw(); return; } if (h.shape) { h.shape.pts = h.orig; h.shape.__shape = null; } else if (h.add) { const i = this.strokes.lastIndexOf(h.add); if (i >= 0) this.strokes.splice(i, 1); } else if (h.gone) scrubBack(this.strokes, h.gone); else if (h.snap) this.strokes = h.snap.slice(); else if (h.all) this.strokes = h.all.slice(); this.fwd.push(h); this.redraw(); },
  redo() { const h = this.fwd.pop(); if (!h) return; if (h.shape) h.shape.pts = h.now; else if (h.add) this.strokes.push(h.add); else if (h.gone) h.gone.slice().reverse().forEach(({ s }) => { const i = this.strokes.indexOf(s); if (i >= 0) this.strokes.splice(i, 1); }); else if (h.snap) this.strokes = h.after.slice(); else if (h.all) this.strokes = []; this.hist.push(h); this.redraw(); },
  drawSeg(s) {
    const x = this.x, p = s.pts, n = p.length; x.strokeStyle = s.color; x.fillStyle = s.color; x.lineWidth = 4; x.lineCap = 'round'; x.lineJoin = 'round';
    if (n === 1) { x.beginPath(); x.arc(p[0].x, p[0].y, 2, 0, 7); x.fill(); return; }
    x.beginPath(); x.moveTo(p[n - 2].x, p[n - 2].y); x.lineTo(p[n - 1].x, p[n - 1].y); x.stroke();
  },
  redraw() { this.x.clearRect(0, 0, innerWidth, innerHeight); for (const s of this.strokes) { const p = s.pts; this.x.globalAlpha = scrubAlpha(s, this.cur); this.x.strokeStyle = s.__scrub ? '#9A93B8' : s.color; this.x.lineWidth = 4; this.x.lineCap = 'round'; this.x.lineJoin = 'round'; this.x.beginPath(); p.forEach((q, i) => i ? this.x.lineTo(q.x, q.y) : this.x.moveTo(q.x, q.y)); this.x.stroke(); } this.x.globalAlpha = 1; },
  clear(undoable) { if (undoable && this.strokes.length) { this.hist.push({ all: this.strokes.slice() }); this.fwd = []; } else { this.hist = []; this.fwd = []; } this.strokes = []; this.cur = null; this.er = null; this.redraw(); },
  toggle(v = !this.on) { this.on = v; this.c.classList.toggle('on', v); this.tools.classList.toggle('on', v); const b = $('#btnScratch'); b && b.classList.toggle('on', v); if (v && this.barPos && this.placeBar) requestAnimationFrame(() => { this.barPos = this.placeBar(...this.barPos); }); },
  setEnabled(v) { this.enabled = v; if (!v) { this.toggle(false); this.clear(); } }
};

/* ---------------- free writing check (no guide) ----------------
   Arabic digits → recognizeNumber. Thai digits & Thai words → compare the
   child's ink with font-rendered templates of every candidate; the target
   must be the closest shape and close enough in absolute terms.          */
const GLYPH_PTS = {};
function glyphPoints(text, N = 110, font = "'IBM Plex Sans Thai Looped'") {
  const key = font + '|' + text; if (GLYPH_PTS[key]) return GLYPH_PTS[key];
  const W = 360, H = 200, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), B = inkTBox(text, `400 100px ${font}, Thonburi, sans-serif`), fs = Math.min(150 / ((B.b - B.t) || 70), 330 / ((B.r - B.l) || 100)) * 100, k = fs / 100; /* v396: วางตามกรอบหมึกจริง (WebKit ไม่จัดกึ่งกลางข้อความไทย → แม่แบบล้นขอบ ตรวจลายมือผิด) */
  x.font = `400 ${fs}px ${font}, Thonburi, sans-serif`; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillStyle = '#000'; x.fillText(text, W / 2 - (B.l + B.r) / 2 * k, H / 2 - (B.t + B.b) / 2 * k);
  const d = x.getImageData(0, 0, W, H).data, P = [];
  for (let yy = 0; yy < H; yy += 2) for (let xx = 0; xx < W; xx += 2) if (d[(yy * W + xx) * 4 + 3] > 120) P.push([xx, yy]);
  const out = []; const step = Math.max(1, P.length / N); for (let k = 0; k < P.length && out.length < N; k += step) out.push(P[Math.floor(k)]);
  return (GLYPH_PTS[key] = normPts(out.length ? out : [[0, 0]]));
}
const TEMPLATE_FONTS = ["'IBM Plex Sans Thai Looped'", 'Mali'];
function freeScorePts(P, cands) { return cands.map(t => ({ t, s: Math.min(...TEMPLATE_FONTS.map(f => chamfer(P, glyphPoints(t, 110, f)))) })).sort((a, b) => a.s - b.s); }
const THAI_DIGIT_CANDS = [...TH_DIG.split(''), '๑๐'];
function freeWriteCheck(strokes, target, kind) {
  strokes = strokes.filter(s => s.pts && s.pts.length);
  if (!strokes.length) return { ok: false, empty: true };
  if (kind === 'digit') { const r = recognizeNumber(strokes, String(target).length > 1 && target !== '10' ? range(0, 99).map(String) : undefined); return { ok: !!r && r.value === String(target) && r.score < .2, read: r && r.value, score: r && r.score }; }
  const W10 = WORD.slice(0, 11), cands = kind === 'thai' ? (THAI_DIGIT_CANDS.includes(target) ? THAI_DIGIT_CANDS : range(0, 20).map(n => thai(n))) : (W10.includes(target) ? W10 : WORD.slice(0, 21));
  { const P = strokes.flatMap(s => s.pts), xs = P.map(p => p.x), ys = P.map(p => p.y), D = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) || 1;
    const L = strokes.reduce((a, s) => a + s.pts.reduce((b, p, i) => i ? b + Math.hypot(p.x - s.pts[i - 1].x, p.y - s.pts[i - 1].y) : 0, 0), 0);
    if (L < D * 1.8) return { ok: false, read: '', score: 1 }; } /* v397: ขีดเส้นตรงเส้นเดียวเคยผ่านเป็น “สิบสอง” — ตัวเลขไทย/คำไทยต้องมีเส้นโค้งวนมากกว่าเส้นตรง */
  const ranked = freeScorePts(normPts(samplePts(strokes, 110)), cands);
  const tgt = ranked.find(r => r.t === target);
  const ok = tgt.s < .14 && (ranked[0].t === target || tgt.s <= ranked[0].s * 1.06);
  return { ok, read: ranked[0].t, score: tgt.s, ranked };
}
