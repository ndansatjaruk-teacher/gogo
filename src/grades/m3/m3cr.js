/* =========================================================
   ม.3 บทที่ 8 วงกลม — ด่าน 3801–3820 + บอส 3821 (v370 · ผู้ใช้ขอ · prefix crc · เมือง 122)
   ตามแผน 20 ด่านของผู้ใช้ · แต่ละด่านมีเฉพาะเนื้อหาตามจุดประสงค์ของด่านนั้น · เน้นโจทย์หลายประเภทต่อด่าน และสมบัติต่าง ๆ
     พื้นฐาน 1–3 (ส่วนประกอบ → คอร์ด → จำแนกในรูปซับซ้อน)
     มุม 4–10 (มุมที่จุดศูนย์กลาง → มุมในส่วนโค้ง → 2 เท่า → ส่วนโค้งเดียวกัน → ครึ่งวงกลม → หลายขั้นตอน (รวมรูปสี่เหลี่ยมแนบในวงกลม) → ให้เหตุผล)
     คอร์ด 11–15 (ตั้งฉากแบ่งครึ่ง → ยาวเท่ากันห่างเท่ากัน → ใกล้กว่ายาวกว่า → คำนวณ → ให้เหตุผล)
     เส้นสัมผัส 16–20 (ความหมาย → ตั้งฉากกับรัศมี → จากจุดภายนอกยาวเท่ากัน → คำนวณ (รวมมุมระหว่างเส้นสัมผัสกับคอร์ด) → ผสม)
   เอกสารที่ผู้ใช้ส่งมาใช้เป็นรายการหัวข้อเท่านั้น — โจทย์ ตัวเลข และสถานการณ์แต่งใหม่ (ข้อมูลสมมติ) · ความยาวจากพีทาโกรัสใช้ชุดจำนวนเต็ม
   ไฟล์นี้: รูป (crcFig) ชนิดข้อ เกม 20 ด่าน และบอส · หน้าสอนอยู่ใน m3crd.js
   ========================================================= */
const crcR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const crcP = a => a[Math.floor(Math.random() * a.length)];
const crcE = (a, b) => 2 * crcR(Math.ceil(a / 2), Math.floor(b / 2)); /* จำนวนคู่ในช่วง */
const CRC = { ink: '#2B2550', line: '#3A5FA8', fill: '#EEF5FF', r: '#E5487A', d: '#EC7F1E', ch: '#7C5CE0', arc: '#1B8862', ang: '#D98A00', t: '#1B8862', fade: '#8E86B0', red: '#E5505E' };
const crcD = d => d * Math.PI / 180;
/* จุดในหน่วยรัศมี: ตัวเลข = บนวงกลมที่มุม (องศา ทวนเข็ม 0° = ขวา) · [k, deg] = ห่างจากจุดศูนย์กลาง k เท่าของรัศมี · {x, y} = พิกัดหน่วยรัศมี (y ขึ้น) */
const crcU = v => typeof v === 'number' ? [Math.cos(crcD(v)), Math.sin(crcD(v))] : Array.isArray(v) ? [v[0] * Math.cos(crcD(v[1])), v[0] * Math.sin(crcD(v[1]))] : [v.x, v.y];
/* v378 จุดบนส่วนต่อของ AB เลย B ออกไป (t เท่าของ AB) */
const crcExt = (a, b, t = .35) => { const A = crcU(a), B = crcU(b); return { x: B[0] + t * (B[0] - A[0]), y: B[1] + t * (B[1] - A[1]) }; };
const crcFoot = (A, B) => { const ax = A[0], ay = A[1], bx = B[0], by = B[1], dx = bx - ax, dy = by - ay, t = -(ax * dx + ay * dy) / (dx * dx + dy * dy); return { x: ax + t * dx, y: ay + t * dy }; };
/* เส้นสัมผัสจากจุดภายนอก P = [k, deg]: จุดสัมผัสที่มุม deg ± acos(1/k) */
const crcTanPts = (k, deg) => { const a = Math.acos(1 / k) * 180 / Math.PI; return [deg + a, deg - a]; };
/* crcFig(o): o = { W, H, pad, pts: { A: 30, P: [1.8, 0], M: {x, y} }, O: true (จุดศูนย์กลาง), segs: [[A, B, col, w, dash]], lines: [[A, B, col, ext]] (ต่อเลยปลาย), arcs: [[A, B, col]] (ทวนเข็มจาก A ไป B),
   angs: [[P1, V, P2, label, col, r, big]] (big = มุมกลับ), rights: [[P1, V, P2]], ticks: [[A, B, n]], lab: true | { A: 'A' }, hide: ['M'] (ไม่ติดป้าย), circle: 'hl' (เน้นเส้นรอบวง), bare: 1 (ไม่วาดวงกลม — ใช้วาดทับ) } */
function crcFig(o = {}) {
  const W = o.W || 300, H = o.H || 260, pad = o.pad ?? 36, P0 = o.pts || {}, U = {};
  Object.entries(P0).forEach(([k, v]) => { U[k] = crcU(v); }); U.O = [0, 0];
  let x0 = -1, x1 = 1, y0 = -1, y1 = 1; Object.values(U).forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  const R = o.R || Math.min((W - 2 * pad) / (x1 - x0), (H - 2 * pad) / (y1 - y0)), cx = o.cx ?? W / 2 - (x0 + x1) / 2 * R, cy = o.cy ?? H / 2 + (y0 + y1) / 2 * R;
  const S = k => { const p = U[k]; return [cx + p[0] * R, cy - p[1] * R]; }, f = v => Math.round(v * 10) / 10, xy = p => `${f(p[0])} ${f(p[1])}`;
  let s = ''; const obs = [], obp = [], seg = (A, B) => obs.push([A, B]);
  if (o.bare && o.ring) s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="none" stroke="${o.ring}" stroke-width="6"/>`;
  if (!o.bare) s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="${CRC.fill}" stroke="${o.circle === 'hl' ? CRC.arc : CRC.line}" stroke-width="${o.circle === 'hl' ? 5 : 2.6}"/>`;
  (o.arcs || []).forEach(([a, b, col = CRC.arc, w = 6]) => { const A = S(a), B = S(b), ta = Math.atan2(U[a][1], U[a][0]), tb = Math.atan2(U[b][1], U[b][0]); let d = tb - ta; while (d < 0) d += 2 * Math.PI; s += `<path d="M${xy(A)} A${f(R)} ${f(R)} 0 ${d > Math.PI ? 1 : 0} 0 ${xy(B)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity=".85"/>`; });
  (o.fills || []).forEach(([ks, col = '#FFE7A8', op = .6]) => { s += `<path d="M${ks.map(k => xy(S(k))).join(' L')} Z" fill="${col}" fill-opacity="${op}" stroke="none"/>`; });
  (o.lines || []).forEach(([a, b, col = CRC.t, ext = 40, w = 3]) => { const A = S(a), B = S(b), dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; seg([A[0] - ux * ext, A[1] - uy * ext], [B[0] + ux * ext, B[1] + uy * ext]); s += `<path d="M${xy([A[0] - ux * ext, A[1] - uy * ext])} L${xy([B[0] + ux * ext, B[1] + uy * ext])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; });
  (o.segs || []).forEach(([a, b, col = CRC.ink, w = 2.6, dash]) => { seg(S(a), S(b)); s += `<path d="M${xy(S(a))} L${xy(S(b))}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`; });
  (o.ticks || []).forEach(([a, b, n = 1, col = CRC.ink]) => { const A = S(a), B = S(b), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L; for (let i = 0; i < n; i++) { const c = [m[0] + ux * (i - (n - 1) / 2) * 6, m[1] + uy * (i - (n - 1) / 2) * 6]; s += `<path d="M${xy([c[0] - uy * 7, c[1] + ux * 7])} L${xy([c[0] + uy * 7, c[1] - ux * 7])}" stroke="${col}" stroke-width="2.4"/>`; } });
  (o.rights || []).forEach(([a, v, b, col = CRC.ink]) => { const V = S(v), A = S(a), B = S(b), ua = [(A[0] - V[0]), (A[1] - V[1])], ub = [(B[0] - V[0]), (B[1] - V[1])], la = Math.hypot(...ua) || 1, lb = Math.hypot(...ub) || 1, k = 12;
    const p1 = [V[0] + ua[0] / la * k, V[1] + ua[1] / la * k], p2 = [p1[0] + ub[0] / lb * k, p1[1] + ub[1] / lb * k], p3 = [V[0] + ub[0] / lb * k, V[1] + ub[1] / lb * k]; s += `<path d="M${xy(p1)} L${xy(p2)} L${xy(p3)}" fill="none" stroke="${col}" stroke-width="2"/>`; });
  (o.angs || []).forEach(([a, v, b, lab, col = CRC.ang, rr = 22, big]) => { const V = S(v), A = S(a), B = S(b); let t1 = Math.atan2(-(A[1] - V[1]), A[0] - V[0]), t2 = Math.atan2(-(B[1] - V[1]), B[0] - V[0]), d = t2 - t1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI; if (big) d = d > 0 ? d - 2 * Math.PI : d + 2 * Math.PI;
    const p = t => [V[0] + rr * Math.cos(t), V[1] - rr * Math.sin(t)], e = p(t1 + d), st = p(t1), m = t1 + d / 2, q = [V[0] + (rr + 15) * Math.cos(m), V[1] - (rr + 15) * Math.sin(m) + 6]; obp.push([q[0], q[1] - 6], [V[0] + rr * .6 * Math.cos(m), V[1] - rr * .6 * Math.sin(m)]);
    s += `<path d="M${xy(V)} L${xy(st)} A${rr} ${rr} 0 ${Math.abs(d) > Math.PI ? 1 : 0} ${d > 0 ? 0 : 1} ${xy(e)} Z" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2"/>` + (lab ? `<text x="${f(q[0])}" y="${f(q[1])}" text-anchor="middle" class="crc-lb" style="fill:${col === CRC.ang ? '#9A5B00' : col}">${lab}</text>` : ''); });
  const lab = o.lab === undefined ? true : o.lab, hide = new Set(o.hide || []);
  Object.keys(U).forEach(k => { if (k === 'O' && !o.O) return; if (hide.has(k) || o.bare && !(o.only || []).includes(k)) return; const p = S(k), u = U[k], L = Math.hypot(...u);
    s += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${k === 'O' ? 4.5 : 3.8}" fill="${CRC.ink}"/>`;
    if (lab) { const t = lab === true ? k : lab[k]; if (t == null) return; const off = k === 'O' ? crcOfree(p, obs, obp, crcOoff(U), U) : L > .05 ? [u[0] / L * 18, -u[1] / L * 18 + 6] : [12, -8]; s += `<text x="${f(p[0] + off[0])}" y="${f(p[1] + off[1])}" text-anchor="middle" class="crc-pt">${t}</text>`; } });
  (o.texts || []).forEach(([k, t, col = CRC.ink, dx = 0, dy = 0]) => { const p = Array.isArray(k) ? k : k.includes('-') ? (([a, b]) => [(S(a)[0] + S(b)[0]) / 2, (S(a)[1] + S(b)[1]) / 2])(k.split('-')) : S(k); s += `<text x="${f(p[0] + dx)}" y="${f(p[1] + dy)}" text-anchor="middle" class="crc-lb" style="fill:${col}">${t}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H}" class="t6-svg cy-fig crc-fig" aria-hidden="true">${s}</svg>`;
}
/* ป้าย O: วางด้านตรงข้ามกับทิศเฉลี่ยของจุดอื่น เพื่อไม่ทับเส้นและมุมที่ O */
const crcOoff = U => { let x = 0, y = 0; Object.entries(U).forEach(([k, p]) => { if (k === 'O') return; const L = Math.hypot(p[0], p[1]) || 1; x += p[0] / L; y += p[1] / L; }); const L = Math.hypot(x, y); return L < .35 ? [-14, 20] : [-x / L * 20, y / L * 20 + 6]; };
/* ป้าย O: ลอง 8 ทิศ เลือกทิศที่ห่างจากเส้นและป้ายมุมมากที่สุด (เสมอกันใช้ทิศจาก crcOoff) */
const crcSegD = (p, [A, B]) => { const dx = B[0] - A[0], dy = B[1] - A[1], L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p[0] - A[0]) * dx + (p[1] - A[1]) * dy) / L)); return Math.hypot(p[0] - A[0] - t * dx, p[1] - A[1] - t * dy); };
const crcOfree = (O, obs, obp, d0, U) => { const dirs = Object.entries(U || {}).filter(([k, p]) => k !== 'O' && Math.hypot(p[0], p[1]) > .2).map(([, p]) => Math.atan2(p[1], p[0])).sort((a, b) => a - b), cand = [];
  if (dirs.length) { const gs = dirs.map((a, i) => { const b = i + 1 < dirs.length ? dirs[i + 1] : dirs[0] + 2 * Math.PI; return [b - a, (a + b) / 2]; }).sort((a, b) => b[0] - a[0]); gs.filter(g => g[0] >= gs[0][0] * .6).forEach(([, m]) => cand.push([24 * Math.cos(m), -24 * Math.sin(m) + 6])); }
  if (!cand.length) cand.push(d0); let best = cand[0], bs = -1;
  cand.forEach((d, i) => { const c = [O[0] + d[0], O[1] + d[1] - 6], sc = Math.min(30, ...obs.map(g => crcSegD(c, g)), ...obp.map(q => Math.hypot(c[0] - q[0], c[1] - q[1]) * .8)) - i * .5; if (sc > bs) { bs = sc; best = d; } }); return best; };
/* จุดตัดของคอร์ด AC กับ BD (หน่วยรัศมี) */
const crcX = (a, c, b, d) => { const p1 = crcU(a), p2 = crcU(c), p3 = crcU(b), p4 = crcU(d), q = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]), t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / q; return { x: p1[0] + t * (p2[0] - p1[0]), y: p1[1] + t * (p2[1] - p1[1]) }; };
/* ตำแหน่งบนจอของจุด (ใช้ในหน้าสอนเพื่อวางของทับ) */
function crcAt(o, k) { const W = o.W || 300, H = o.H || 260, pad = o.pad ?? 36, U = {}; Object.entries(o.pts || {}).forEach(([n, v]) => { U[n] = crcU(v); }); U.O = [0, 0];
  let x0 = -1, x1 = 1, y0 = -1, y1 = 1; Object.values(U).forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  const R = o.R || Math.min((W - 2 * pad) / (x1 - x0), (H - 2 * pad) / (y1 - y0)), cx = o.cx ?? W / 2 - (x0 + x1) / 2 * R, cy = o.cy ?? H / 2 + (y0 + y1) / 2 * R; return k ? [cx + U[k][0] * R, cy - U[k][1] * R] : { R, cx, cy }; }

/* ---------- ชนิดข้อ ---------- */
const crcSay = t => cySay(String(t).replace(/∠/g, ' มุม ').replace(/°/g, ' องศา ').replace(/⟂/g, ' ตั้งฉากกับ '));
const crcK = (q, kind, sig, diff, say) => { const m0 = q.mount; return Object.assign(q, { __sig: `crc${kind} ${sig}`, __kind: 'crc' + kind, __diff: diff, __tier: 0, say, mount(bd, ctx) { bd.classList.add('pgq', 'cyq', 'crcq'); return m0.call(this, bd, ctx); } }); };
const crcQ = o => o.story ? Object.assign({}, o, { q: o.story + ' ' + o.q, story: undefined, sig: o.sig ?? o.q }) : o;
const crcNum = (kind, o) => (o = crcQ(o), crcK(Q.tgNum({ q: o.q, fig: o.fig, a: Math.round(o.a * 100) / 100, unit: o.unit ?? 'องศา', hint: o.hint, sig: 'crc' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, crcSay(o.q)));
const crcOpt = (kind, o) => { o = crcQ(o); const opts = [...new Set(o.opts.map(String))].slice(0, o.max || 3), r = String(o.right), op = opts.includes(r) ? opts : [r, ...opts.slice(0, -1)];
  return crcK(Q.tgOpt({ q: o.q, fig: o.fig, opts: op, right: r, hint: o.hint, sig: 'crc' + kind + (o.sig ?? o.q) }), kind, o.sig ?? o.q, o.diff ?? 5, crcSay(o.q)); };
const crcTF = (text, ok, why, diff = 3) => crcK({ ...Q.hTF({ text, ok, why }) }, 'tf', text, diff, crcSay(text + ' ถูกต้องหรือไม่'));
const crcF = o => crcFig({ W: 300, H: 260, ...o });
const crcFr = (n, d) => { const g = (a, b) => b ? g(b, a % b) : a, k = g(n, d); return d / k === 1 ? String(n / k) : `${n / k}/${d / k}`; };
/* เหตุผลที่ใช้ในโจทย์ให้เหตุผล */
const CRC_RS = { same: 'มุมในส่วนโค้งเดียวกันเท่ากัน', twice: 'มุมที่จุดศูนย์กลางเป็น 2 เท่าของมุมในส่วนโค้ง', semi: 'มุมในครึ่งวงกลมเป็นมุมฉาก', rad: 'รัศมีของวงกลมเดียวกันยาวเท่ากัน', iso: 'มุมที่ฐานของสามเหลี่ยมหน้าจั่วเท่ากัน', tri: 'มุมภายในสามเหลี่ยมรวมกันเป็น 180°', cyc: 'มุมตรงข้ามของรูปสี่เหลี่ยมแนบในวงกลมรวมกันเป็น 180°', vert: 'มุมตรงข้ามจุดยอดเท่ากัน',
  bis: 'เส้นจากจุดศูนย์กลางที่ตั้งฉากกับคอร์ดแบ่งครึ่งคอร์ด', mid: 'เส้นจากจุดศูนย์กลางไปจุดกึ่งกลางคอร์ดตั้งฉากกับคอร์ด', eqd: 'คอร์ดยาวเท่ากันอยู่ห่างจากจุดศูนย์กลางเท่ากัน', eqc: 'คอร์ดที่อยู่ห่างจากจุดศูนย์กลางเท่ากันยาวเท่ากัน', pyth: 'ทฤษฎีบทพีทาโกรัส', rhs: 'ฉาก-ด้าน-ด้าน (ฉ.ด.ด.)',
  tan: 'เส้นสัมผัสตั้งฉากกับรัศมีที่จุดสัมผัส', ext: 'เส้นสัมผัสจากจุดภายนอกเดียวกันยาวเท่ากัน', tch: 'มุมระหว่างเส้นสัมผัสกับคอร์ด เท่ากับมุมในส่วนโค้งตรงข้าม' };
const crcWhy = (kind, q, fig, key, pool, diff = 5) => crcOpt(kind, { q, fig: fig || undefined, opts: [CRC_RS[key], ...pool.filter(k => k !== key).sort(() => Math.random() - .5).slice(0, 2).map(k => CRC_RS[k])], right: CRC_RS[key], hint: 'ดูว่าข้อความนี้ได้มาจากสมบัติใดของวงกลม', sig: key + q, diff });
/* ชุดตัวเลข */
const CRC_TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];

/* =========================================================
   หมวด 1 พื้นฐาน
   ========================================================= */
/* ① ส่วนประกอบของวงกลม (ยังไม่มีคอร์ด) */
const crcG1 = () => { const r = crcR(3, 15), d = 2 * crcR(3, 15), a = crcR(10, 80), k = crcP(['in', 'on', 'out']), rr = crcR(6, 12), op = k === 'in' ? rr - crcR(1, 4) : k === 'on' ? rr : rr + crcR(1, 5), u = crcP(['ซม.', 'ม.']);
  const base = { pts: { A: 200, B: 20, C: 110 }, O: true };
  return [
    crcOpt('pC', { q: 'จากรูป จุด O เรียกว่าอะไร', fig: crcF({ pts: { A: 30 }, O: true, segs: [] }), opts: ['จุดศูนย์กลาง', 'จุดบนเส้นรอบวง', 'รัศมี'], right: 'จุดศูนย์กลาง', hint: 'จุดที่อยู่ห่างจากทุกจุดบนวงกลมเท่ากัน', sig: 'c', diff: 1 }),
    crcOpt('pR', { q: 'จากรูป ส่วนของเส้นตรง OA เรียกว่าอะไร', fig: crcF({ pts: { A: a }, O: true, segs: [['O', 'A', CRC.r, 4]] }), opts: ['รัศมี', 'เส้นผ่านศูนย์กลาง', 'เส้นรอบวง'], right: 'รัศมี', hint: 'จากจุดศูนย์กลางไปถึงจุดบนวงกลม', sig: 'r', diff: 1 }),
    crcOpt('pD', { q: 'จากรูป ส่วนของเส้นตรง AB ที่ผ่านจุด O เรียกว่าอะไร', fig: crcF({ pts: { A: 180 + a, B: a }, O: true, segs: [['A', 'B', CRC.d, 4]] }), opts: ['เส้นผ่านศูนย์กลาง', 'รัศมี', 'ส่วนโค้ง'], right: 'เส้นผ่านศูนย์กลาง', hint: 'ผ่านจุดศูนย์กลาง ปลายทั้งสองอยู่บนวงกลม', sig: 'd', diff: 1 }),
    crcOpt('pCirc', { q: 'จากรูป เส้นสีเขียวที่ล้อมรอบทั้งวงเรียกว่าอะไร', fig: crcF({ pts: {}, O: true, circle: 'hl' }), opts: ['เส้นรอบวง', 'รัศมี', 'เส้นผ่านศูนย์กลาง'], right: 'เส้นรอบวง', hint: 'เส้นโค้งปิดที่เป็นขอบของวงกลม', sig: 'cc', diff: 1 }),
    crcOpt('pArc', { q: 'จากรูป ส่วนที่ระบายสีเขียวบนวงกลมระหว่าง A กับ B เรียกว่าอะไร', fig: crcF({ pts: { A: 20, B: 110 }, O: true, arcs: [['A', 'B']] }), opts: ['ส่วนโค้ง', 'เส้นผ่านศูนย์กลาง', 'รัศมี'], right: 'ส่วนโค้ง', hint: 'ส่วนหนึ่งของเส้นรอบวง', sig: 'arc', diff: 2 }),
    crcNum('d', { q: `วงกลมมีรัศมี ${r} ${u} เส้นผ่านศูนย์กลางยาวกี่${u === 'ม.' ? 'เมตร' : 'เซนติเมตร'}`, a: 2 * r, unit: u, hint: 'เส้นผ่านศูนย์กลาง = 2 × รัศมี', sig: 'd' + r, diff: 1 }),
    crcNum('r', { q: `วงกลมมีเส้นผ่านศูนย์กลาง ${d} ${u} รัศมียาวกี่${u === 'ม.' ? 'เมตร' : 'เซนติเมตร'}`, a: d / 2, unit: u, hint: 'รัศมี = เส้นผ่านศูนย์กลาง ÷ 2', sig: 'r' + d, diff: 1 }),
    crcNum('eqR', { q: `จากรูป O เป็นจุดศูนย์กลาง ถ้า OA = ${r} ซม. แล้ว OC ยาวกี่เซนติเมตร`, fig: crcF({ ...base, segs: [['O', 'A', CRC.r, 3], ['O', 'C', CRC.r, 3]] }), a: r, unit: 'ซม.', hint: 'รัศมีทุกเส้นของวงกลมเดียวกันยาวเท่ากัน', sig: 'eq' + r, diff: 2 }),
    crcNum('sum', { q: `จากรูป AB ผ่านจุดศูนย์กลาง O ถ้า OA = ${r} ซม. แล้ว AB ยาวกี่เซนติเมตร`, fig: crcF({ pts: { A: 200, B: 20 }, O: true, segs: [['A', 'B', CRC.d, 3]] }), a: 2 * r, unit: 'ซม.', hint: 'AB = OA + OB และ OB = OA', sig: 'sm' + r, diff: 2 }),
    crcTF('รัศมีทุกเส้นของวงกลมเดียวกันยาวเท่ากัน', true, 'ทุกจุดบนวงกลมอยู่ห่างจากจุดศูนย์กลางเท่ากัน', 1),
    crcOpt('pos', { q: `วงกลมมีรัศมี ${rr} ซม. จุด P อยู่ห่างจากจุดศูนย์กลาง ${op} ซม. จุด P อยู่ที่ใด`, opts: ['ภายในวงกลม', 'บนวงกลม', 'ภายนอกวงกลม'], right: { in: 'ภายในวงกลม', on: 'บนวงกลม', out: 'ภายนอกวงกลม' }[k], hint: 'เทียบระยะจากจุดศูนย์กลางกับรัศมี', sig: 'p' + k + op, diff: 3 }),
    crcOpt('major', { q: 'จากรูป ส่วนโค้ง ADB (ผ่านจุด D) เป็นส่วนโค้งแบบใด', fig: crcF({ pts: { A: 30, B: 130, C: 80, D: 260 }, O: true, arcs: [['B', 'A', CRC.arc]] }), opts: ['ส่วนโค้งใหญ่', 'ส่วนโค้งน้อย', 'ครึ่งวงกลม'], right: 'ส่วนโค้งใหญ่', hint: 'ส่วนโค้งที่ยาวกว่าครึ่งวงกลมเรียกว่าส่วนโค้งใหญ่', sig: 'mj', diff: 3 }),
    crcOpt('minor', { q: 'จากรูป ส่วนโค้ง ACB (ผ่านจุด C) เป็นส่วนโค้งแบบใด', fig: crcF({ pts: { A: 30, B: 130, C: 80, D: 260 }, O: true, arcs: [['A', 'B', CRC.arc]] }), opts: ['ส่วนโค้งน้อย', 'ส่วนโค้งใหญ่', 'ครึ่งวงกลม'], right: 'ส่วนโค้งน้อย', hint: 'ส่วนโค้งที่สั้นกว่าครึ่งวงกลม', sig: 'mn', diff: 3 }),
    crcOpt('many', { q: 'วงกลมหนึ่งวงมีรัศมีได้กี่เส้น', opts: ['มากมายนับไม่ถ้วน', '1 เส้น', '4 เส้น'], right: 'มากมายนับไม่ถ้วน', hint: 'ลากจากจุดศูนย์กลางไปจุดใดก็ได้บนวงกลม', sig: 'mny', diff: 2 })
  ]; };

/* ② คอร์ดและเส้นผ่านศูนย์กลาง */
const crcG2 = () => { const r = crcR(4, 15), n = crcP([3, 4]), D = 2 * crcR(6, 20), big = 2 * r + crcR(1, 6);
  const pts4 = n === 3 ? { A: 90, B: 210, C: 330 } : { A: 45, B: 135, C: 225, D: 315 };
  return [
    crcOpt('ch', { q: 'จากรูป ส่วนของเส้นตรง CD เรียกว่าอะไร', fig: crcF({ pts: { C: 150, D: 40 }, O: true, segs: [['C', 'D', CRC.ch, 4]] }), opts: ['คอร์ด', 'รัศมี', 'เส้นผ่านศูนย์กลาง'], right: 'คอร์ด', hint: 'ปลายทั้งสองอยู่บนวงกลม แต่ไม่ผ่านจุดศูนย์กลาง', sig: 'ch', diff: 1 }),
    crcOpt('def', { q: 'คอร์ดของวงกลมคืออะไร', opts: ['ส่วนของเส้นตรงที่มีปลายทั้งสองอยู่บนวงกลม', 'ส่วนของเส้นตรงจากจุดศูนย์กลางถึงวงกลม', 'ส่วนหนึ่งของเส้นรอบวง'], right: 'ส่วนของเส้นตรงที่มีปลายทั้งสองอยู่บนวงกลม', hint: 'ปลายทั้งสองข้างต้องอยู่บนวงกลม', sig: 'df', diff: 1 }),
    crcTF('เส้นผ่านศูนย์กลางเป็นคอร์ดชนิดหนึ่ง', true, 'ปลายทั้งสองอยู่บนวงกลม จึงเป็นคอร์ด (คอร์ดที่ผ่านจุดศูนย์กลาง)', 2),
    crcTF('รัศมีเป็นคอร์ดของวงกลม', false, 'รัศมีมีปลายข้างหนึ่งอยู่ที่จุดศูนย์กลาง ไม่ได้อยู่บนวงกลมทั้งสองปลาย', 2),
    crcOpt('long', { q: 'คอร์ดที่ยาวที่สุดของวงกลมคือข้อใด', opts: ['เส้นผ่านศูนย์กลาง', 'รัศมี', 'คอร์ดที่อยู่ไกลจุดศูนย์กลางที่สุด'], right: 'เส้นผ่านศูนย์กลาง', hint: 'คอร์ดที่ผ่านจุดศูนย์กลาง', sig: 'lg', diff: 2 }),
    crcNum('max', { q: `วงกลมรัศมี ${r} ซม. คอร์ดที่ยาวที่สุดยาวกี่เซนติเมตร`, a: 2 * r, unit: 'ซม.', hint: 'คอร์ดที่ยาวที่สุดคือเส้นผ่านศูนย์กลาง = 2r', sig: 'mx' + r, diff: 2 }),
    crcOpt('which', { q: 'จากรูป คอร์ดใดยาวที่สุด', fig: crcF({ pts: { A: 200, B: 20, C: 130, D: 60, E: 300, F: 250 }, O: true, segs: [['A', 'B', CRC.ch, 3], ['C', 'D', CRC.ch, 3], ['E', 'F', CRC.ch, 3]] }), opts: ['AB', 'CD', 'EF'], right: 'AB', hint: 'คอร์ดที่ผ่านจุดศูนย์กลางยาวที่สุด', sig: 'wh', diff: 3 }),
    crcTF(`คอร์ดยาว ${big} ซม. อยู่ในวงกลมรัศมี ${r} ซม. ได้`, false, `คอร์ดยาวได้ไม่เกินเส้นผ่านศูนย์กลาง ${2 * r} ซม.`, 4),
    crcNum('half', { q: `AB เป็นเส้นผ่านศูนย์กลางยาว ${D} ซม. AO ยาวกี่เซนติเมตร`, fig: crcF({ pts: { A: 200, B: 20 }, O: true, segs: [['A', 'B', CRC.d, 3]] }), a: D / 2, unit: 'ซม.', hint: 'O เป็นจุดกึ่งกลางของเส้นผ่านศูนย์กลาง', sig: 'hf' + D, diff: 2 }),
    crcNum('count', { q: 'จากรูป มีคอร์ดทั้งหมดกี่เส้น', fig: crcF({ pts: pts4, O: false, segs: Object.keys(pts4).flatMap((a, i, k) => k.slice(i + 1).map(b => [a, b, CRC.ch, 2.6])) }), a: n * (n - 1) / 2, unit: 'เส้น', hint: 'นับทุกส่วนของเส้นตรงที่เชื่อมจุดสองจุดบนวงกลม', sig: 'ct' + n, diff: 4 }),
    crcOpt('thru', { q: 'คอร์ดที่ผ่านจุดศูนย์กลางของวงกลมเรียกว่าอะไร', opts: ['เส้นผ่านศูนย์กลาง', 'รัศมี', 'ส่วนโค้ง'], right: 'เส้นผ่านศูนย์กลาง', hint: 'ผ่านจุดศูนย์กลาง', sig: 'th', diff: 1 }),
    crcTF('คอร์ดทุกเส้นผ่านจุดศูนย์กลางของวงกลม', false, 'มีเพียงเส้นผ่านศูนย์กลางเท่านั้นที่ผ่านจุดศูนย์กลาง', 2),
    crcNum('r2', { q: `คอร์ดที่ยาวที่สุดของวงกลมยาว ${D} ซม. วงกลมนี้มีรัศมีกี่เซนติเมตร`, a: D / 2, unit: 'ซม.', hint: 'คอร์ดที่ยาวที่สุด = เส้นผ่านศูนย์กลาง', sig: 'r2' + D, diff: 3 })
  ]; };

/* ③ จำแนกส่วนต่าง ๆ ในรูปซับซ้อน */
const crcG3 = () => { const fig = { pts: { A: 200, B: 20, C: 110, D: 300, E: 160 }, O: true, segs: [['A', 'B', CRC.ink, 2.6], ['O', 'C', CRC.ink, 2.6], ['C', 'D', CRC.ink, 2.6], ['B', 'C', CRC.ink, 2.6], ['O', 'D', CRC.ink, 2.6], ['C', 'E', CRC.ink, 2.6]] };
  const Q3 = [['AB', 'เส้นผ่านศูนย์กลาง'], ['OC', 'รัศมี'], ['CD', 'คอร์ด'], ['BC', 'คอร์ด'], ['OD', 'รัศมี'], ['CE', 'คอร์ด'], ['OA', 'รัศมี']];
  const its = Q3.map(([sg, t], i) => crcOpt('cls' + sg, { q: `จากรูป ${sg} เป็นส่วนใดของวงกลม`, fig: crcF({ ...fig, segs: fig.segs.map(s => (s[0] + s[1] === sg || (sg === 'OA' && s[0] + s[1] === 'AB')) ? [s[0], s[1], CRC.r, 4.4] : s) }), opts: ['รัศมี', 'คอร์ด', 'เส้นผ่านศูนย์กลาง'], right: t, hint: 'รัศมี: จาก O ถึงวงกลม · คอร์ด: ปลายทั้งสองบนวงกลม · เส้นผ่านศูนย์กลาง: คอร์ดที่ผ่าน O'.replace(/ · /g, ', '), sig: sg, diff: 2 + (i % 3) }));
  return [...its,
    crcNum('nR', { q: 'จากรูป มีรัศมีที่ลากไว้ทั้งหมดกี่เส้น (นับ OA และ OB ที่เป็นส่วนของเส้นผ่านศูนย์กลางด้วย)', fig: crcF(fig), a: 4, unit: 'เส้น', hint: 'OA, OB, OC, OD', sig: 'nr', diff: 5 }),
    crcNum('nC', { q: 'จากรูป มีคอร์ดทั้งหมดกี่เส้น (นับเส้นผ่านศูนย์กลางด้วย)', fig: crcF(fig), a: 4, unit: 'เส้น', hint: 'AB, BC, CD, CE', sig: 'nc', diff: 5 }),
    crcOpt('notC', { q: 'จากรูป ข้อใดไม่ใช่คอร์ด', fig: crcF(fig), opts: ['OC', 'CD', 'BC'], right: 'OC', hint: 'คอร์ดต้องมีปลายทั้งสองบนวงกลม', sig: 'nt', diff: 4 }),
    crcOpt('arcN', { q: 'จากรูป ส่วนโค้งที่ระบายสีเขียวเขียนแทนด้วยข้อใด', fig: crcF({ ...fig, arcs: [['B', 'C']] }), opts: ['ส่วนโค้ง BC', 'ส่วนโค้ง BD', 'ส่วนโค้ง AC'], right: 'ส่วนโค้ง BC', hint: 'ดูจุดปลายของส่วนโค้ง', sig: 'an', diff: 3 }),
    crcOpt('semi', { q: 'จากรูป ส่วนโค้ง ACB (ผ่าน C) มีลักษณะอย่างไร', fig: crcF({ ...fig, arcs: [['B', 'A']] }), opts: ['ครึ่งวงกลม', 'ส่วนโค้งใหญ่', 'ส่วนโค้งน้อย'], right: 'ครึ่งวงกลม', hint: 'AB เป็นเส้นผ่านศูนย์กลาง ส่วนโค้งที่ปลายอยู่ที่ A และ B จึงเป็นครึ่งวงกลม', sig: 'sm', diff: 5 })
  ]; };

/* =========================================================
   หมวด 2 มุม
   ========================================================= */
/* ④ มุมที่จุดศูนย์กลาง */
const crcG4 = () => { const kk = crcR(20, 40), x = crcE(40, 140), a0 = crcR(190, 230), y = crcR(25, 70), p = crcR(60, 130), q = crcR(60, 130), z = 360 - p - q, fr = crcP([[4, 90], [3, 120], [6, 60], [12, 30]]), circ = crcP([24, 36, 48, 60]), ang = crcP([30, 60, 90, 120, 150]), k = crcR(10, 30);
  const F = (A, B, more = {}) => crcF({ pts: { A, B }, O: true, segs: [['O', 'A', CRC.r, 3], ['O', 'B', CRC.r, 3]], ...more });
  return [
    crcOpt('id', { q: 'มุมใดเป็นมุมที่จุดศูนย์กลาง', fig: crcF({ pts: { A: 200, B: 340, C: 90 }, O: true, segs: [['O', 'A'], ['O', 'B'], ['C', 'A'], ['C', 'B']] }), opts: ['∠AOB', '∠ACB', '∠OAB'], right: '∠AOB', hint: 'จุดยอดของมุมอยู่ที่จุดศูนย์กลาง O', sig: 'id', diff: 1 }),
    crcNum('around', { q: 'จากรูป ∠AOB + ∠BOC + ∠COA รอบจุด O รวมกันเท่ากับกี่องศา และถ้า ∠AOB = ' + p + '° ∠BOC = ' + q + '° แล้ว ∠COA เท่ากับกี่องศา', fig: crcF({ pts: { A: 90, B: 90 + p, C: 90 + p + q }, O: true, segs: [['O', 'A'], ['O', 'B'], ['O', 'C']], angs: [['A', 'O', 'B', p + '°'], ['B', 'O', 'C', q + '°']] }), a: z, hint: 'มุมรอบจุดรวมกันเป็น 360°', sig: 'ar' + p + q, diff: 3 }),
    crcNum('reflex', { q: `จากรูป ∠AOB = ${x}° มุมกลับ AOB เท่ากับกี่องศา`, fig: F(a0, a0 + x, { angs: [['A', 'O', 'B', x + '°'], ['A', 'O', 'B', '?', CRC.ch, 34, 1]] }), a: 360 - x, hint: 'มุมกลับ = 360° − มุมเดิม', sig: 'rf' + x, diff: 3 }),
    crcNum('iso', { q: `จากรูป O เป็นจุดศูนย์กลาง ∠AOB = ${x}° ∠OAB เท่ากับกี่องศา`, fig: F(a0, a0 + x, { segs: [['O', 'A', CRC.r, 3], ['O', 'B', CRC.r, 3], ['A', 'B']], angs: [['A', 'O', 'B', x + '°'], ['O', 'A', 'B', '?', CRC.ch]] }), a: (180 - x) / 2, hint: 'OA = OB (รัศมี) สามเหลี่ยม OAB เป็นหน้าจั่ว มุมฐานเท่ากัน', sig: 'is' + x, diff: 4 }),
    crcNum('iso2', { q: `จากรูป O เป็นจุดศูนย์กลาง ∠OAB = ${y}° ∠AOB เท่ากับกี่องศา`, fig: F(a0, a0 + 180 - 2 * y, { segs: [['O', 'A', CRC.r, 3], ['O', 'B', CRC.r, 3], ['A', 'B']], angs: [['O', 'A', 'B', y + '°'], ['A', 'O', 'B', '?', CRC.ch]] }), a: 180 - 2 * y, hint: `มุมฐานทั้งสอง = ${y}° แล้ว 180° − 2 × ${y}°`, sig: 'i2' + y, diff: 4 }),
    crcNum('diam', { q: `จากรูป AB เป็นเส้นผ่านศูนย์กลาง ∠AOC = ${x}° ∠BOC เท่ากับกี่องศา`, fig: crcF({ pts: { A: 180, B: 0, C: 180 - x }, O: true, segs: [['A', 'B'], ['O', 'C']], angs: [['C', 'O', 'A', x + '°'], ['B', 'O', 'C', '?', CRC.ch]] }), a: 180 - x, hint: 'AOB เป็นเส้นตรง มุมบนเส้นตรงรวมกันเป็น 180°', sig: 'dm' + x, diff: 3 }),
    crcNum('frac', { q: `ส่วนโค้ง AB ยาวเป็น 1/${fr[0]} ของเส้นรอบวง มุมที่จุดศูนย์กลางที่รองรับส่วนโค้ง AB เท่ากับกี่องศา`, a: fr[1], hint: `ทั้งวงคือ 360° → 360 ÷ ${fr[0]}`, sig: 'fr' + fr[0], diff: 3 }),
    crcNum('arcL', { q: `วงกลมมีเส้นรอบวงยาว ${circ} ซม. ∠AOB = ${ang}° ส่วนโค้งน้อย AB ยาวกี่เซนติเมตร`, a: circ * ang / 360, unit: 'ซม.', hint: `ส่วนโค้งยาวเป็น ${ang}/360 ของเส้นรอบวง`, sig: 'al' + circ + ang, diff: 5 }),
    crcTF('ในวงกลมเดียวกัน มุมที่จุดศูนย์กลางที่เท่ากัน รองรับส่วนโค้งที่ยาวเท่ากัน', true, 'มุมที่จุดศูนย์กลางกำหนดความยาวส่วนโค้ง', 3),
    crcNum('eqC', { q: `จากรูป AB = CD (คอร์ดยาวเท่ากัน) ∠AOB = ${x}° ∠COD เท่ากับกี่องศา`, fig: crcF({ pts: { A: 100, B: 100 + x, C: 100 + x + (180 - x), D: 100 + 2 * x + (180 - x) }, O: true, segs: [['O', 'A'], ['O', 'B'], ['O', 'C'], ['O', 'D'], ['A', 'B', CRC.ch, 3], ['C', 'D', CRC.ch, 3]], ticks: [['A', 'B'], ['C', 'D']], angs: [['A', 'O', 'B', x + '°']] }), a: x, hint: 'คอร์ดที่ยาวเท่ากัน รองรับมุมที่จุดศูนย์กลางเท่ากัน', sig: 'ec' + x, diff: 4 }),
    crcNum('alg', { q: `จากรูป AB เป็นเส้นผ่านศูนย์กลาง ∠AOC = (2k + ${k})° และ ∠COB = (k + ${180 - 3 * kk - k})° หา k`, fig: crcF({ pts: { A: 180, B: 0, C: 180 - 2 * kk - k }, O: true, segs: [['A', 'B'], ['O', 'C']] }), a: kk, unit: '', hint: 'มุมทั้งสองรวมกันเป็น 180° แล้วแก้สมการ', sig: 'al' + k + kk, diff: 6 }),
    crcOpt('frac2', { q: `∠AOB = ${ang}° ส่วนโค้งน้อย AB ยาวเป็นเท่าใดของเส้นรอบวง`, opts: [crcFr(ang, 360), crcFr(ang, 180), `${ang}/100`], right: crcFr(ang, 360), hint: `${ang}/360 แล้วทำให้เป็นเศษส่วนอย่างต่ำ`, sig: 'f2' + ang, diff: 4 })
  ]; };

/* ⑤ มุมในส่วนโค้ง (ยังไม่ใช้ทฤษฎีบท 2 เท่า) */
const crcG5 = () => { const x = crcR(40, 80), y = crcR(30, 70), z = 180 - x - y, p = crcR(20, 40), q2 = crcR(15, 35), n = crcP([2, 3, 4]);
  return [
    crcOpt('id', { q: 'มุมใดเป็นมุมในส่วนโค้งของวงกลม', fig: crcF({ pts: { A: 200, B: 340, C: 90, P: [.35, 250] }, O: true, segs: [['O', 'A'], ['O', 'B'], ['C', 'A'], ['C', 'B'], ['P', 'A', CRC.fade, 2, '5 4'], ['P', 'B', CRC.fade, 2, '5 4']] }), opts: ['∠ACB', '∠AOB', '∠APB'], right: '∠ACB', hint: 'จุดยอดอยู่บนเส้นรอบวง แขนทั้งสองเป็นคอร์ด', sig: 'id', diff: 1 }),
    crcOpt('vtx', { q: 'มุมในส่วนโค้งของวงกลมมีจุดยอดอยู่ที่ใด', opts: ['บนเส้นรอบวง', 'ที่จุดศูนย์กลาง', 'ภายในวงกลม'], right: 'บนเส้นรอบวง', hint: 'ชื่อบอกว่า “ในส่วนโค้ง”', sig: 'vx', diff: 1 }),
    crcOpt('sub', { q: 'จากรูป ∠ACB รองรับด้วยส่วนโค้งใด', fig: crcF({ pts: { A: 210, B: 330, C: 100 }, O: true, segs: [['C', 'A'], ['C', 'B']], arcs: [['A', 'B']], angs: [['A', 'C', 'B', '']] }), opts: ['ส่วนโค้ง AB ที่ไม่มีจุด C', 'ส่วนโค้ง AC', 'ส่วนโค้ง BC'], right: 'ส่วนโค้ง AB ที่ไม่มีจุด C', hint: 'ส่วนโค้งที่อยู่ระหว่างแขนของมุม ฝั่งตรงข้ามจุดยอด', sig: 'sb', diff: 2 }),
    crcNum('tri', { q: `จากรูป ABC แนบในวงกลม ∠A = ${x}° ∠B = ${y}° ∠C เท่ากับกี่องศา`, fig: crcF({ pts: { A: 200, B: 200 + 2 * z, C: 200 + 2 * z + 2 * x }, O: false, segs: [['A', 'B'], ['B', 'C'], ['C', 'A']], angs: [['B', 'A', 'C', x + '°'], ['C', 'B', 'A', y + '°'], ['A', 'C', 'B', '?', CRC.ch]] }), a: z, hint: 'มุมภายในสามเหลี่ยมรวมกันเป็น 180°', sig: 'tr' + x + y, diff: 2 }),
    crcNum('isoC', { q: `จากรูป O เป็นจุดศูนย์กลาง ∠OCA = ${p}° ∠OAC เท่ากับกี่องศา`, fig: crcF({ pts: { A: 210, B: 330, C: 90 }, O: true, segs: [['O', 'A', CRC.r], ['O', 'C', CRC.r], ['C', 'A']], angs: [['O', 'C', 'A', p + '°'], ['C', 'A', 'O', '?', CRC.ch]] }), a: p, hint: 'OA = OC (รัศมี) สามเหลี่ยม OAC เป็นหน้าจั่ว', sig: 'ic' + p, diff: 3 }),
    crcTF('∠AOB ที่มีจุดยอดอยู่ที่จุดศูนย์กลาง เป็นมุมในส่วนโค้ง', false, 'มุมในส่วนโค้งต้องมีจุดยอดอยู่บนเส้นรอบวง', 2),
    crcOpt('notIn', { q: 'จากรูป จุด P อยู่ภายในวงกลม ∠APB เป็นมุมในส่วนโค้งหรือไม่', fig: crcF({ pts: { A: 200, B: 340, P: [.4, 100] }, O: true, segs: [['P', 'A'], ['P', 'B']] }), opts: ['ไม่ใช่ เพราะ P ไม่อยู่บนเส้นรอบวง', 'ใช่ เพราะแขนทั้งสองถึงวงกลม', 'ใช่ เพราะ P อยู่ในวงกลม'], right: 'ไม่ใช่ เพราะ P ไม่อยู่บนเส้นรอบวง', hint: 'ตรวจตำแหน่งของจุดยอด', sig: 'ni', diff: 3 }),
    crcNum('count', { q: 'จากรูป มุมในส่วนโค้งที่รองรับด้วยส่วนโค้ง AB (สีเขียว) มีกี่มุม', fig: crcF({ pts: Object.assign({ A: 220, B: 320 }, ...['C', 'D', 'E', 'F'].slice(0, n).map((k, i) => ({ [k]: 40 + i * 100 / (n - 1 || 1) }))), O: false, arcs: [['A', 'B']], segs: ['C', 'D', 'E', 'F'].slice(0, n).flatMap(k => [[k, 'A'], [k, 'B']]) }), a: n, unit: 'มุม', hint: 'นับจุดยอดบนวงกลมที่แขนไปที่ A และ B', sig: 'ct' + n, diff: 3 }),
    crcOpt('which', { q: 'จากรูป มุมใดรองรับด้วยส่วนโค้ง BC', fig: crcF({ pts: { A: 100, B: 220, C: 320 }, O: false, segs: [['A', 'B'], ['B', 'C'], ['C', 'A']], arcs: [['B', 'C']] }), opts: ['∠BAC', '∠ABC', '∠ACB'], right: '∠BAC', hint: 'มุมที่มีแขนไปที่ B และ C', sig: 'wh', diff: 3 }),
    crcNum('sum', { q: `จากรูป O เป็นจุดศูนย์กลาง ∠OAC = ${p}° ∠OBC = ${q2}° ∠ACB เท่ากับกี่องศา`, fig: crcF({ pts: { A: 205, B: 335, C: 90 }, O: true, segs: [['C', 'A'], ['C', 'B'], ['O', 'C', CRC.r], ['O', 'A', CRC.r], ['O', 'B', CRC.r]], angs: [['C', 'A', 'O', p + '°'], ['O', 'B', 'C', q2 + '°'], ['A', 'C', 'B', '?', CRC.ch, 30]] }), a: p + q2, hint: `OA = OC จึง ∠OCA = ${p}° และ OB = OC จึง ∠OCB = ${q2}° แล้วรวมกัน`, sig: 'sm' + p + q2, diff: 6 }),
    crcTF('แขนทั้งสองของมุมในส่วนโค้งเป็นคอร์ดของวงกลม', true, 'แขนลากจากจุดบนวงกลมไปถึงจุดบนวงกลม', 2)
  ]; };

/* ⑥ มุมที่จุดศูนย์กลาง = 2 × มุมในส่วนโค้ง */
const crcG6 = () => { const xx = crcR(20, 55), x = crcR(20, 75), c = crcE(40, 160), xo = crcR(100, 150), y = crcR(25, 60), k = crcR(10, 25), fr = crcP([[3, 120], [4, 90], [6, 60], [5, 72]]), a0 = crcR(200, 220);
  const F = (cen, more = {}) => crcF({ pts: { A: a0, B: a0 + cen, C: a0 + cen + (360 - cen) / 2 }, O: true, segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r], ['C', 'A'], ['C', 'B']], ...more });
  return [
    crcNum('c2', { q: `จากรูป ∠ACB = ${x}° ∠AOB เท่ากับกี่องศา`, fig: F(2 * x, { angs: [['A', 'C', 'B', x + '°'], ['A', 'O', 'B', '?', CRC.ch]] }), a: 2 * x, hint: 'มุมที่จุดศูนย์กลาง = 2 × มุมในส่วนโค้งที่รองรับด้วยส่วนโค้งเดียวกัน', sig: 'c2' + x, diff: 2 }),
    crcNum('h', { q: `จากรูป ∠AOB = ${c}° ∠ACB เท่ากับกี่องศา`, fig: F(c, { angs: [['A', 'O', 'B', c + '°'], ['A', 'C', 'B', '?', CRC.ch]] }), a: c / 2, hint: 'มุมในส่วนโค้ง = ครึ่งหนึ่งของมุมที่จุดศูนย์กลาง', sig: 'h' + c, diff: 2 }),
    crcNum('rfx', { q: `จากรูป C อยู่บนส่วนโค้งน้อย AB และ ∠AOB = ${c}° ∠ACB เท่ากับกี่องศา`, fig: crcF({ pts: { A: a0, B: a0 + c, C: a0 + c / 2 }, O: true, segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r], ['C', 'A'], ['C', 'B']], angs: [['A', 'O', 'B', c + '°'], ['B', 'C', 'A', '?', CRC.ch]] }), a: (360 - c) / 2, hint: `∠ACB รองรับด้วยส่วนโค้งใหญ่ มุมที่จุดศูนย์กลางคือมุมกลับ 360° − ${c}°`, sig: 'rx' + c, diff: 5 }),
    crcNum('obt', { q: `จากรูป ∠ACB = ${xo}° (C อยู่บนส่วนโค้งน้อย) ∠AOB (มุมที่ไม่ใช่มุมกลับ) เท่ากับกี่องศา`, fig: crcF({ pts: { A: a0, B: a0 + 360 - 2 * xo, C: a0 + (360 - 2 * xo) / 2 }, O: true, segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r], ['C', 'A'], ['C', 'B']], angs: [['B', 'C', 'A', xo + '°']] }), a: 360 - 2 * xo, hint: `มุมกลับ AOB = 2 × ${xo}° = ${2 * xo}° แล้ว 360° − ${2 * xo}°`, sig: 'ob' + xo, diff: 6 }),
    crcNum('alg', { q: `∠AOB = (4k + ${2 * k})° และ ∠ACB = (k + ${2 * k})° รองรับด้วยส่วนโค้ง AB เดียวกัน หา k`, a: k, unit: '', hint: `4k + ${2 * k} = 2(k + ${2 * k})`, sig: 'al' + k, diff: 6 }),
    crcNum('iso', { q: `จากรูป O เป็นจุดศูนย์กลาง ∠OAB = ${y}° ∠ACB เท่ากับกี่องศา`, fig: F(180 - 2 * y, { segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r], ['A', 'B'], ['C', 'A'], ['C', 'B']], angs: [['O', 'A', 'B', y + '°'], ['A', 'C', 'B', '?', CRC.ch]] }), a: 90 - y, hint: `∠AOB = 180° − 2 × ${y}° แล้วหารด้วย 2`, sig: 'is' + y, diff: 6 }),
    crcTF('มุมที่จุดศูนย์กลางเท่ากับครึ่งหนึ่งของมุมในส่วนโค้งที่รองรับด้วยส่วนโค้งเดียวกัน', false, 'กลับกัน: มุมที่จุดศูนย์กลางเป็น 2 เท่าของมุมในส่วนโค้ง', 3),
    crcOpt('rel', { q: 'ข้อใดถูกต้อง เมื่อ ∠AOB และ ∠ACB รองรับด้วยส่วนโค้ง AB เดียวกัน', fig: F(100), opts: ['∠AOB = 2∠ACB', '∠ACB = 2∠AOB', '∠AOB = ∠ACB'], right: '∠AOB = 2∠ACB', hint: 'มุมที่จุดศูนย์กลางใหญ่กว่า', sig: 'rl', diff: 2 }),
    crcNum('frac', { q: `ส่วนโค้ง AB ยาว 1/${fr[0]} ของเส้นรอบวง C อยู่บนส่วนโค้งใหญ่ ∠ACB เท่ากับกี่องศา`, a: fr[1] / 2, hint: `∠AOB = ${fr[1]}° แล้วหาร 2`, sig: 'fr' + fr[0], diff: 5 }),
    crcOpt('mist', { q: `นักเรียนคิดว่า ∠AOB = ${c}° แล้ว ∠ACB = ${2 * c}° ผิดตรงไหน`, opts: ['ต้องหาร 2: มุมในส่วนโค้งเป็นครึ่งหนึ่ง', 'ต้องลบ 180°', 'ถูกต้องแล้ว'], right: 'ต้องหาร 2: มุมในส่วนโค้งเป็นครึ่งหนึ่ง', hint: 'มุมในส่วนโค้งเล็กกว่ามุมที่จุดศูนย์กลาง', sig: 'ms' + c, diff: 4 }),
    crcNum('x', { q: `จากรูป ∠AOB = ${2 * xx + 2 * k}° ∠ACB = (x + ${k})° หา x`, fig: F(2 * xx + 2 * k, { angs: [['A', 'O', 'B', (2 * xx + 2 * k) + '°'], ['A', 'C', 'B', `x + ${k}`, CRC.ch]] }), a: xx, unit: '', hint: `x + ${k} = ${xx + k}`, sig: 'x' + xx + k, diff: 5 }),
    crcNum('twoC', { q: `จากรูป ∠ACB = ${x}° ∠ADB รองรับด้วยส่วนโค้ง AB เดียวกัน ∠AOB + ∠ADB เท่ากับกี่องศา`, fig: crcF({ pts: { A: a0, B: a0 + 2 * x, C: a0 + 2 * x + (360 - 2 * x) * .35, D: a0 + 2 * x + (360 - 2 * x) * .7 }, O: true, segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r], ['C', 'A'], ['C', 'B'], ['D', 'A'], ['D', 'B']], angs: [['A', 'C', 'B', x + '°']] }), a: 3 * x, hint: `∠AOB = ${2 * x}° และ ∠ADB = ∠ACB = ${x}°`, sig: 'tc' + x, diff: 6 })
  ]; };

/* ⑦ มุมในส่วนโค้งเดียวกันเท่ากัน */
const crcG7 = () => { const x = crcR(25, 70), y = crcR(25, 65), k = crcR(12, 30), m = crcR(3, 8), a0 = crcR(200, 220);
  const BT = (more = {}) => { const g = { pts: { A: 140, B: 220, C: 220 + 2 * x, D: 140 - 2 * y } }; const E = (() => { const p1 = crcU(g.pts.A), p2 = crcU(g.pts.C), p3 = crcU(g.pts.B), p4 = crcU(g.pts.D), d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]), t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d; return { x: p1[0] + t * (p2[0] - p1[0]), y: p1[1] + t * (p2[1] - p1[1]) }; })();
    return crcF({ pts: { ...g.pts, E }, segs: [['A', 'C'], ['B', 'D'], ['A', 'B'], ['C', 'D']], ...more }); };
  const F2 = (more = {}) => crcF({ pts: { A: a0, B: a0 + 2 * x, C: a0 + 2 * x + (360 - 2 * x) * .3, D: a0 + 2 * x + (360 - 2 * x) * .72 }, segs: [['C', 'A'], ['C', 'B'], ['D', 'A'], ['D', 'B']], ...more });
  return [
    crcNum('eq', { q: `จากรูป ∠ACB = ${x}° ∠ADB เท่ากับกี่องศา`, fig: F2({ angs: [['A', 'C', 'B', x + '°'], ['A', 'D', 'B', '?', CRC.ch]] }), a: x, hint: 'มุมในส่วนโค้งที่รองรับด้วยส่วนโค้งเดียวกันมีขนาดเท่ากัน', sig: 'eq' + x, diff: 1 }),
    crcNum('bow', { q: `จากรูป คอร์ด AC กับ BD ตัดกันที่ E ∠BAC = ${x}° ∠BDC เท่ากับกี่องศา`, fig: BT({ angs: [['B', 'A', 'C', x + '°'], ['B', 'D', 'C', '?', CRC.ch]] }), a: x, hint: 'ทั้งสองมุมรองรับด้วยส่วนโค้ง BC', sig: 'bw' + x, diff: 3 }),
    crcNum('bow2', { q: `จากรูป ∠ABD = ${y}° ∠ACD เท่ากับกี่องศา`, fig: BT({ angs: [['A', 'B', 'D', y + '°'], ['A', 'C', 'D', '?', CRC.ch]] }), a: y, hint: 'ทั้งสองมุมรองรับด้วยส่วนโค้ง AD', sig: 'b2' + y, diff: 3 }),
    crcNum('bowE', { q: `จากรูป ∠BAC = ${x}° ∠ABD = ${y}° ∠AEB เท่ากับกี่องศา`, fig: BT({ angs: [['B', 'A', 'C', x + '°'], ['A', 'B', 'D', y + '°'], ['A', 'E', 'B', '?', CRC.ch]] }), a: 180 - x - y, hint: 'มุมภายในสามเหลี่ยม ABE รวมกันเป็น 180°', sig: 'be' + x + y, diff: 4 }),
    crcNum('bowD', { q: `จากรูป ∠BAC = ${x}° ∠ABD = ${y}° ∠DEC เท่ากับกี่องศา`, fig: BT({ angs: [['B', 'A', 'C', x + '°'], ['A', 'B', 'D', y + '°']] }), a: 180 - x - y, hint: `∠BDC = ${x}° ∠ACD = ${y}° แล้วใช้สามเหลี่ยม DEC (หรือมุมตรงข้ามจุดยอดกับ ∠AEB)`, sig: 'bd' + x + y, diff: 6 }),
    crcNum('alg', { q: `∠ACB = (3k − ${k})° และ ∠ADB = (2k + ${m})° รองรับด้วยส่วนโค้ง AB เดียวกัน หา k`, a: k + m, unit: '', hint: `3k − ${k} = 2k + ${m}`, sig: 'al' + k + m, diff: 5 }),
    crcTF('มุมในส่วนโค้งที่รองรับด้วยส่วนโค้งเดียวกันมีขนาดเท่ากัน', true, 'ทุกมุมเท่ากับครึ่งหนึ่งของมุมที่จุดศูนย์กลางเดียวกัน', 1),
    crcOpt('which', { q: 'จากรูป มุมใดเท่ากับ ∠ACB แน่นอน', fig: crcF({ pts: { A: a0, B: a0 + 100, C: a0 + 180, D: a0 + 250, F: a0 + 50 }, segs: [['C', 'A'], ['C', 'B'], ['D', 'A'], ['D', 'B'], ['F', 'A', CRC.fade, 2, '5 4'], ['F', 'B', CRC.fade, 2, '5 4']] }), opts: ['∠ADB', '∠AFB', '∠CAB'], right: '∠ADB', hint: 'D อยู่ด้านเดียวกับ C (บนส่วนโค้งเดียวกัน) ส่วน F อยู่อีกด้าน', sig: 'wh', diff: 4 }),
    crcNum('three', { q: `จากรูป ∠ACB = ${x}° ∠ADB + ∠AEB เท่ากับกี่องศา (C D E อยู่บนส่วนโค้งเดียวกัน)`, fig: crcF({ pts: { A: a0, B: a0 + 2 * x, C: a0 + 2 * x + 60, D: a0 + 2 * x + (360 - 2 * x) / 2, E: a0 - 60 }, segs: [['C', 'A'], ['C', 'B'], ['D', 'A'], ['D', 'B'], ['E', 'A'], ['E', 'B']], angs: [['A', 'C', 'B', x + '°']] }), a: 2 * x, hint: 'ทุกมุมเท่ากับ ∠ACB', sig: 'th' + x, diff: 3 }),
    crcTF('∠ACB = ∠ADB เสมอ แม้ C และ D จะอยู่คนละด้านของคอร์ด AB', false, 'ถ้าอยู่คนละด้าน มุมทั้งสองรองรับด้วยส่วนโค้งคนละส่วน', 4),
    crcNum('arc', { q: `ส่วนโค้ง AB ยาวเท่ากับส่วนโค้ง CD ∠APB = ${y}° (P บนวงกลม) ∠CQD เท่ากับกี่องศา (Q บนวงกลม ไม่อยู่บนส่วนโค้ง CD)`, a: y, hint: 'ส่วนโค้งที่ยาวเท่ากันรองรับมุมในส่วนโค้งที่เท่ากัน', sig: 'ar' + y, diff: 5 }),
    crcNum('bowA', { q: `จากรูป ∠BDC = ${x}° ∠ACD = ${y}° ∠BAC + ∠ABD เท่ากับกี่องศา`, fig: BT({ angs: [['B', 'D', 'C', x + '°'], ['A', 'C', 'D', y + '°']] }), a: x + y, hint: `∠BAC = ∠BDC = ${x}° และ ∠ABD = ∠ACD = ${y}°`, sig: 'ba' + x + y, diff: 5 })
  ]; };

/* ⑧ มุมในครึ่งวงกلม */
const crcG8 = () => { const kq = crcR(10, 20), x = crcR(20, 70), [a, b, c] = crcP(CRC_TR), [a2, b2, c2] = crcP(CRC_TR), k = crcR(8, 18), r = c2 / 2, cen = crcE(40, 140);
  const F = (ang, more = {}) => crcF({ pts: { A: 180, B: 0, C: 2 * ang }, O: true, segs: [['A', 'B'], ['C', 'A'], ['C', 'B']], rights: more.noR ? [] : [['A', 'C', 'B']], ...more });
  return [
    crcNum('90', { q: 'จากรูป AB เป็นเส้นผ่านศูนย์กลาง ∠ACB เท่ากับกี่องศา', fig: F(x, { rights: [], angs: [['A', 'C', 'B', '?', CRC.ch]] }), a: 90, hint: 'มุมในครึ่งวงกลมเป็นมุมฉาก', sig: '90', diff: 1 }),
    crcNum('oth', { q: `จากรูป AB เป็นเส้นผ่านศูนย์กลาง ∠CAB = ${x}° ∠CBA เท่ากับกี่องศา`, fig: F(x, { angs: [['B', 'A', 'C', x + '°'], ['C', 'B', 'A', '?', CRC.ch]] }), a: 90 - x, hint: '∠ACB = 90° แล้วมุมในสามเหลี่ยมรวม 180°', sig: 'ot' + x, diff: 2 }),
    crcNum('hyp', { q: `จากรูป AB เป็นเส้นผ่านศูนย์กลาง AC = ${a} ซม. BC = ${b} ซม. AB ยาวกี่เซนติเมตร`, fig: F(Math.atan2(b, a) * 180 / Math.PI, { texts: [] }), a: c, unit: 'ซม.', hint: `∠ACB = 90° ใช้พีทาโกรัส √(${a}² + ${b}²)`, sig: 'hy' + a, diff: 4 }),
    crcNum('leg', { q: `AB เป็นเส้นผ่านศูนย์กลาง C อยู่บนวงกลม AB = ${c} ซม. AC = ${a} ซม. BC ยาวกี่เซนติเมตร`, fig: F(Math.atan2(b, a) * 180 / Math.PI), a: b, unit: 'ซม.', hint: `BC = √(${c}² − ${a}²)`, sig: 'lg' + a, diff: 4 }),
    crcNum('rad', { q: `AB เป็นเส้นผ่านศูนย์กลาง C อยู่บนวงกลม AC = ${a2} ซม. BC = ${b2} ซม. วงกลมมีรัศมีกี่เซนติเมตร`, a: r, unit: 'ซม.', hint: `หา AB ก่อน = ${c2} แล้วหาร 2`, sig: 'rd' + a2, diff: 5 }),
    crcNum('alg', { q: `AB เป็นเส้นผ่านศูนย์กลาง ∠CAB = (2k)° ∠CBA = (3k)° หา k`, a: 18, unit: '', hint: '2k + 3k = 90', sig: 'al', diff: 4 }),
    crcNum('alg2', { q: `AB เป็นเส้นผ่านศูนย์กลาง C อยู่บนวงกลม ∠CAB = (k + ${k})° ∠CBA = (2k + ${90 - 3 * kq - k})° หา k`, a: kq, unit: '', hint: 'มุมทั้งสองรวมกันเป็น 90° (เพราะ ∠ACB = 90°)', sig: 'a2' + k + kq, diff: 6 }),
    crcNum('isoR', { q: 'AB เป็นเส้นผ่านศูนย์กลาง C อยู่บนวงกลมโดย AC = BC ∠CAB เท่ากับกี่องศา', fig: F(45, { ticks: [['A', 'C'], ['B', 'C']] }), a: 45, hint: 'สามเหลี่ยมมุมฉากหน้าจั่ว มุมฐานเท่ากัน', sig: 'ir', diff: 3 }),
    crcOpt('which', { q: 'จากรูป AB เป็นเส้นผ่านศูนย์กลาง มุมใดเป็นมุมฉาก', fig: F(x, { rights: [] }), opts: ['∠ACB', '∠CAB', '∠CBA'], right: '∠ACB', hint: 'มุมที่จุดยอดอยู่บนวงกลมและรองรับเส้นผ่านศูนย์กลาง', sig: 'wh', diff: 1 }),
    crcTF('ถ้ามุมในส่วนโค้ง ∠ACB เป็นมุมฉาก แล้ว AB เป็นเส้นผ่านศูนย์กลาง', true, 'บทกลับของมุมในครึ่งวงกลม', 4),
    crcNum('area', { q: `AB เป็นเส้นผ่านศูนย์กลาง AC = ${a} ซม. BC = ${b} ซม. สามเหลี่ยม ABC มีพื้นที่กี่ตารางเซนติเมตร`, a: a * b / 2, unit: 'ตร.ซม.', hint: 'มุม C เป็นมุมฉาก ใช้ ½ × AC × BC', sig: 'ar' + a, diff: 4 }),
    crcNum('OC', { q: `AB เป็นเส้นผ่านศูนย์กลางยาว ${2 * k} ซม. C อยู่บนวงกลม OC ยาวกี่เซนติเมตร`, a: k, unit: 'ซม.', hint: 'OC เป็นรัศมี', sig: 'oc' + k, diff: 2 }),
    crcNum('cen', { q: `จากรูป AB เป็นเส้นผ่านศูนย์กลาง ∠BOC = ${cen}° ∠CAB เท่ากับกี่องศา`, fig: crcF({ pts: { A: 180, B: 0, C: cen }, O: true, segs: [['A', 'B'], ['C', 'A'], ['C', 'B'], ['O', 'C', CRC.r]], angs: [['B', 'O', 'C', cen + '°']] }), a: cen / 2, hint: '∠CAB รองรับส่วนโค้ง BC เดียวกับ ∠BOC → ครึ่งหนึ่ง', sig: 'cn' + cen, diff: 5 })
  ]; };

/* ⑨ โจทย์หามุมหลายขั้นตอน (รวมรูปสี่เหลี่ยมแนบในวงกลม) */
const crcG9 = () => { const x = crcR(55, 120), y = crcR(60, 115), e = crcR(60, 120), k = crcR(20, 35), c = crcE(80, 150), z = crcR(20, 50);
  const Q4 = (A, more = {}) => { const B = 300, D = B + 2 * A, Cc = B + A; return crcF({ pts: { B, C: Cc, D, A: D + (360 - 2 * A) / 2 }, segs: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']], ...more }); };
  return [
    crcNum('cyc', { q: `จากรูป ABCD แนบในวงกลม ∠A = ${x}° ∠C เท่ากับกี่องศา`, fig: Q4(x, { angs: [['B', 'A', 'D', x + '°'], ['D', 'C', 'B', '?', CRC.ch]] }), a: 180 - x, hint: 'มุมตรงข้ามของรูปสี่เหลี่ยมแนบในวงกลมรวมกันเป็น 180°', sig: 'cy' + x, diff: 2 }),
    crcNum('cyc2', { q: `ABCD แนบในวงกลม ∠B = ${y}° ∠D เท่ากับกี่องศา`, a: 180 - y, hint: '∠B + ∠D = 180°', sig: 'c2' + y, diff: 2 }),
    crcNum('ext', { q: `ABCD แนบในวงกลม ต่อ BC ออกไปถึง E มุมภายนอก ∠DCE = ${e}° ∠A เท่ากับกี่องศา`, a: e, hint: `∠BCD = 180° − ${e}° และ ∠A = 180° − ∠BCD`, sig: 'ex' + e, diff: 4 }),
    crcNum('alg', { q: `ABCD แนบในวงกลม ∠A = (2k + 10)° ∠C = (3k − 30)° หา k`, a: 40, unit: '', hint: '(2k + 10) + (3k − 30) = 180', sig: 'al', diff: 4 }),
    crcNum('cenCyc', { q: `ABCD แนบในวงกลมจุดศูนย์กลาง O ∠BOD ที่รองรับส่วนโค้ง BCD (ผ่าน C) = ${c}° ∠BCD เท่ากับกี่องศา`, a: 180 - c / 2, hint: `∠BAD = ${c}° ÷ 2 = ${c / 2}° แล้ว ∠BCD = 180° − ${c / 2}°`, sig: 'cc' + c, diff: 6 }),
    crcNum('isoSemi', { q: `AB เป็นเส้นผ่านศูนย์กลาง C อยู่บนวงกลม ∠OCA = ${z}° (O จุดศูนย์กลาง) ∠CBA เท่ากับกี่องศา`, fig: crcF({ pts: { A: 180, B: 0, C: 180 - (180 - 2 * z) }, O: true, segs: [['A', 'B'], ['C', 'A'], ['C', 'B'], ['O', 'C', CRC.r]], angs: [['O', 'C', 'A', z + '°'], ['C', 'B', 'A', '?', CRC.ch]] }), a: 90 - z, hint: `OA = OC → ∠OAC = ${z}° แล้ว ∠ACB = 90° ใช้สามเหลี่ยม ABC`, sig: 'is' + z, diff: 6 }),
    crcNum('mix', { q: `วงกลมจุดศูนย์กลาง O ∠AOB = ${c}° C อยู่บนส่วนโค้งใหญ่ D อยู่บนส่วนโค้งน้อย AB ∠ADB เท่ากับกี่องศา`, a: 180 - c / 2, hint: `∠ACB = ${c / 2}° และ ACBD เป็นรูปสี่เหลี่ยมแนบในวงกลม`, sig: 'mx' + c, diff: 7 }),
    crcTF('มุมตรงข้ามของรูปสี่เหลี่ยมแนบในวงกลมมีขนาดเท่ากัน', false, 'มุมตรงข้ามรวมกันเป็น 180° (ไม่จำเป็นต้องเท่ากัน)', 3),
    crcNum('isoCen', { q: `วงกลมจุดศูนย์กลาง O ∠OAB = ${k}° C อยู่บนส่วนโค้งใหญ่ AB ∠ACB เท่ากับกี่องศา`, a: 90 - k, hint: `∠AOB = 180° − 2 × ${k}° แล้วหาร 2`, sig: 'ic' + k, diff: 5 }),
    crcNum('rect', { q: 'รูปสี่เหลี่ยมด้านขนานแนบในวงกลมได้ มุมแต่ละมุมของรูปนั้นมีขนาดกี่องศา', a: 90, hint: 'มุมตรงข้ามเท่ากัน (ด้านขนาน) และรวมกันได้ 180° (แนบในวงกลม)', sig: 'rc', diff: 7 }),
    crcNum('two', { q: `ABCD แนบในวงกลม ∠A = ${x}° ∠B = ${y}° ∠C + ∠D เท่ากับกี่องศา`, a: 360 - x - y, hint: `∠C = 180° − ${x}° ∠D = 180° − ${y}°`, sig: 'tw' + x + y, diff: 4 }),
    crcNum('extS', { q: `ABCD แนบในวงกลม ∠BAD = ${y}° ต่อ DC ออกไปถึง F มุมภายนอก ∠BCF เท่ากับกี่องศา`, a: y, hint: `∠BCD = 180° − ${y}° แล้ว ∠BCF = 180° − ∠BCD`, sig: 'es' + y, diff: 6 })
  ]; };

/* ⑩ ให้เหตุผลเกี่ยวกับมุมในวงกลม */
const crcG10 = () => { const pool = ['same', 'twice', 'semi', 'rad', 'iso', 'tri', 'cyc', 'vert'], a0 = 210;
  const F1 = crcF({ pts: { A: a0, B: a0 + 100, C: a0 + 190, D: a0 + 260 }, segs: [['C', 'A'], ['C', 'B'], ['D', 'A'], ['D', 'B']] });
  const F2 = crcF({ pts: { A: a0, B: a0 + 110, C: a0 + 240 }, O: true, segs: [['O', 'A'], ['O', 'B'], ['C', 'A'], ['C', 'B']] });
  const F3 = crcF({ pts: { A: 180, B: 0, C: 120 }, O: true, segs: [['A', 'B'], ['C', 'A'], ['C', 'B']] });
  const F4 = crcF({ pts: { A: 150, B: 230, C: 320, D: 60 }, segs: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']] });
  const F5 = crcF({ pts: { A: a0, B: a0 + 120 }, O: true, segs: [['O', 'A', CRC.r], ['O', 'B', CRC.r], ['A', 'B']] });
  return [
    crcWhy('w1', 'จากรูป ∠ACB = ∠ADB เพราะเหตุใด', F1, 'same', pool, 2),
    crcWhy('w2', 'จากรูป ∠AOB = 2∠ACB เพราะเหตุใด', F2, 'twice', pool, 2),
    crcWhy('w3', 'จากรูป AB เป็นเส้นผ่านศูนย์กลาง ∠ACB = 90° เพราะเหตุใด', F3, 'semi', pool, 2),
    crcWhy('w4', 'จากรูป OA = OB เพราะเหตุใด', F5, 'rad', pool, 2),
    crcWhy('w5', 'จากรูป ∠OAB = ∠OBA เพราะเหตุใด', F5, 'iso', pool, 4),
    crcWhy('w6', 'จากรูป ∠A + ∠C = 180° เพราะเหตุใด', F4, 'cyc', pool, 3),
    crcWhy('w7', 'คอร์ด AC กับ BD ตัดกันที่ E แล้ว ∠AEB = ∠CED เพราะเหตุใด', null, 'vert', pool, 4),
    crcWhy('w8', 'ในสามเหลี่ยม ABC แนบในวงกลม ∠A + ∠B + ∠C = 180° เพราะเหตุใด', null, 'tri', pool, 3),
    crcOpt('step', { q: 'พิสูจน์ว่า ∠OAB = 90° − ∠ACB (O จุดศูนย์กลาง C บนส่วนโค้งใหญ่) ขั้นแรกควรใช้ข้อใด', opts: ['OA = OB เพราะเป็นรัศมี จึงได้ ∠OAB = ∠OBA', '∠ACB = 90° เพราะเป็นมุมในครึ่งวงกลม', '∠OAB = ∠ACB เพราะรองรับส่วนโค้งเดียวกัน'], right: 'OA = OB เพราะเป็นรัศมี จึงได้ ∠OAB = ∠OBA', hint: 'เริ่มจากสามเหลี่ยมหน้าจั่ว OAB', sig: 'st', diff: 6 }),
    crcOpt('concl', { q: 'ถ้ารู้ว่า ∠ACB และ ∠ADB รองรับด้วยส่วนโค้ง AB เดียวกัน สรุปได้ว่าอย่างไร', opts: ['∠ACB = ∠ADB', '∠ACB + ∠ADB = 180°', '∠ACB = 2∠ADB'], right: '∠ACB = ∠ADB', hint: 'มุมในส่วนโค้งเดียวกัน', sig: 'cn', diff: 3 }),
    crcOpt('miss', { q: 'พิสูจน์: AB เป็นเส้นผ่านศูนย์กลาง → ∠ACB = 90° → ∠CAB + ∠CBA = ? ข้อความที่หายไปคือข้อใด', opts: ['90°', '180°', '45°'], right: '90°', hint: 'มุมในสามเหลี่ยมรวม 180° และมีมุมฉากแล้ว 1 มุม', sig: 'mi', diff: 4 }),
    crcOpt('order', { q: 'เรียงลำดับเหตุผล: (1) ∠AOB = 2∠ACB (2) ∠AOB = 2∠ADB (3) จึงได้ ∠ACB = ∠ADB — ข้อสรุป (3) ได้จากอะไร', opts: ['(1) และ (2) มีค่าเท่ากัน หารด้วย 2', 'มุมตรงข้ามจุดยอด', 'มุมในครึ่งวงกลม'], right: '(1) และ (2) มีค่าเท่ากัน หารด้วย 2', hint: 'ทั้งสองมุมเป็นครึ่งหนึ่งของ ∠AOB', sig: 'or', diff: 6 })
  ]; };

/* =========================================================
   หมวด 3 คอร์ด
   ========================================================= */
const crcChordFig = (r, d, more = {}) => { const k = Math.min(.72, Math.max(.3, d / r)), a = Math.acos(k) * 180 / Math.PI; return crcF({ pts: { A: 270 - a, B: 270 + a, M: { x: 0, y: -k } }, O: true, segs: [['A', 'B', CRC.ch, 3], ['O', 'M', CRC.r, 2.6, '6 4']], rights: [['O', 'M', 'B']], ...more }); };
/* ⑪ เส้นจากจุดศูนย์กลางตั้งฉากกับคอร์ดแบ่งครึ่งคอร์ด */
const crcG11 = () => { const c = crcE(8, 40), m = crcR(4, 20), [h1, d1, r1] = crcP(CRC_TR), [h2, d2, r2] = crcP(CRC_TR), [h3, d3, r3] = crcP(CRC_TR), x = crcR(25, 70);
  return [
    crcNum('half', { q: `จากรูป OM ⟂ AB AB = ${c} ซม. AM ยาวกี่เซนติเมตร`, fig: crcChordFig(5, 3, { texts: [] }), a: c / 2, unit: 'ซม.', hint: 'เส้นจากจุดศูนย์กลางที่ตั้งฉากกับคอร์ดแบ่งครึ่งคอร์ด', sig: 'hf' + c, diff: 1 }),
    crcNum('full', { q: `จากรูป OM ⟂ AB AM = ${m} ซม. AB ยาวกี่เซนติเมตร`, fig: crcChordFig(5, 3), a: 2 * m, unit: 'ซม.', hint: 'AB = 2 × AM', sig: 'fl' + m, diff: 1 }),
    crcNum('ang', { q: 'จากรูป M เป็นจุดกึ่งกลางของคอร์ด AB ∠OMA เท่ากับกี่องศา', fig: crcChordFig(5, 3, { rights: [], ticks: [['A', 'M'], ['M', 'B']] }), a: 90, hint: 'เส้นจากจุดศูนย์กลางไปจุดกึ่งกลางคอร์ดตั้งฉากกับคอร์ด', sig: 'an', diff: 2 }),
    crcNum('OM', { q: `วงกลมรัศมี ${r1} ซม. คอร์ด AB ยาว ${2 * h1} ซม. คอร์ดนี้อยู่ห่างจากจุดศูนย์กลางกี่เซนติเมตร`, fig: crcChordFig(r1, d1), a: d1, unit: 'ซม.', hint: `AM = ${h1} แล้ว OM = √(${r1}² − ${h1}²)`, sig: 'om' + r1 + h1, diff: 4 }),
    crcNum('AB', { q: `วงกลมรัศมี ${r2} ซม. คอร์ด AB อยู่ห่างจากจุดศูนย์กลาง ${d2} ซม. AB ยาวกี่เซนติเมตร`, fig: crcChordFig(r2, d2), a: 2 * h2, unit: 'ซม.', hint: `AM = √(${r2}² − ${d2}²) = ${h2} แล้วคูณ 2`, sig: 'ab' + r2 + d2, diff: 4 }),
    crcNum('r', { q: `คอร์ด AB ยาว ${2 * h3} ซม. อยู่ห่างจากจุดศูนย์กลาง ${d3} ซม. วงกลมมีรัศมีกี่เซนติเมตร`, fig: crcChordFig(r3, d3), a: r3, unit: 'ซม.', hint: `OA = √(${h3}² + ${d3}²)`, sig: 'r' + h3 + d3, diff: 4 }),
    crcTF('เส้นจากจุดศูนย์กลางที่ตั้งฉากกับคอร์ด จะแบ่งครึ่งคอร์ดนั้น', true, 'สามเหลี่ยม OAM กับ OBM เท่ากันทุกประการ (ฉ.ด.ด.)', 1),
    crcTF('เส้นแบ่งครึ่งและตั้งฉากกับคอร์ด ผ่านจุดศูนย์กลางของวงกลม', true, 'ใช้หาจุดศูนย์กลางได้จากคอร์ดสองเส้น', 3),
    crcOpt('eq', { q: 'จากรูป OM ⟂ AB ข้อใดถูกต้อง', fig: crcChordFig(5, 3), opts: ['AM = MB', 'OM = AM', 'OA = AB'], right: 'AM = MB', hint: 'M เป็นจุดกึ่งกลางของ AB', sig: 'eq', diff: 2 }),
    crcNum('diam', { q: `CD เป็นเส้นผ่านศูนย์กลางตั้งฉากกับคอร์ด AB ที่ M AM = ${m} ซม. MB ยาวกี่เซนติเมตร`, a: m, unit: 'ซม.', hint: 'เส้นผ่านศูนย์กลางที่ตั้งฉากกับคอร์ดแบ่งครึ่งคอร์ด', sig: 'dm' + m, diff: 2 }),
    crcNum('angAOB', { q: `จากรูป OM ⟂ AB ∠AOM = ${x}° ∠AOB เท่ากับกี่องศา`, fig: crcChordFig(5, 3, { segs: [['A', 'B', CRC.ch, 3], ['O', 'M', CRC.r, 2.6, '6 4'], ['O', 'A'], ['O', 'B']] }), a: 2 * x, hint: 'สามเหลี่ยม OAM กับ OBM เท่ากันทุกประการ ∠AOM = ∠BOM', sig: 'ao' + x, diff: 5 }),
    crcOpt('why', { q: 'ทำไม AM = MB เมื่อ OM ⟂ AB', opts: ['สามเหลี่ยม OAM ≅ OBM แบบ ฉ.ด.ด. (OA = OB รัศมี OM ร่วม)', 'เพราะ OM ยาวเท่ากับ AM', 'เพราะ AB เป็นเส้นผ่านศูนย์กลาง'], right: 'สามเหลี่ยม OAM ≅ OBM แบบ ฉ.ด.ด. (OA = OB รัศมี OM ร่วม)', hint: 'มีมุมฉาก ด้านตรงข้ามมุมฉาก (รัศมี) และด้านร่วม', sig: 'wy', diff: 5 })
  ]; };

/* ⑫ คอร์ดยาวเท่ากัน ↔ อยู่ห่างจากจุดศูนย์กลางเท่ากัน */
const crcG12 = () => { const d = crcR(3, 12), c = crcE(8, 30), [h, dd, r] = crcP(CRC_TR), x = crcR(40, 120), k = crcR(2, 6), j = crcR(3, 9);
  const F = (more = {}) => { const a = Math.acos(.55) * 180 / Math.PI; return crcF({ pts: { A: 270 - a, B: 270 + a, C: 90 - a, D: 90 + a, M: { x: 0, y: -.55 }, N: { x: 0, y: .55 } }, O: true, segs: [['A', 'B', CRC.ch, 3], ['C', 'D', CRC.ch, 3], ['O', 'M', CRC.r, 2.4, '6 4'], ['O', 'N', CRC.r, 2.4, '6 4']], rights: [['O', 'M', 'B'], ['O', 'N', 'D']], ...more }); };
  return [
    crcNum('d', { q: `จากรูป AB = CD OM ⟂ AB ON ⟂ CD OM = ${d} ซม. ON ยาวกี่เซนติเมตร`, fig: F({ ticks: [['A', 'B'], ['C', 'D']] }), a: d, unit: 'ซม.', hint: 'คอร์ดยาวเท่ากันอยู่ห่างจากจุดศูนย์กลางเท่ากัน', sig: 'd' + d, diff: 1 }),
    crcNum('c', { q: `จากรูป OM = ON AB = ${c} ซม. CD ยาวกี่เซนติเมตร`, fig: F({ ticks: [['O', 'M'], ['O', 'N']] }), a: c, unit: 'ซม.', hint: 'คอร์ดที่อยู่ห่างจากจุดศูนย์กลางเท่ากันยาวเท่ากัน', sig: 'c' + c, diff: 1 }),
    crcNum('calc', { q: `วงกลมรัศมี ${r} ซม. AB = CD และ OM = ON = ${dd} ซม. CD ยาวกี่เซนติเมตร`, fig: F(), a: 2 * h, unit: 'ซม.', hint: `ครึ่งคอร์ด = √(${r}² − ${dd}²) = ${h}`, sig: 'cl' + r + dd, diff: 4 }),
    crcTF('ในวงกลมเดียวกัน คอร์ดที่ยาวเท่ากันอยู่ห่างจากจุดศูนย์กลางเท่ากัน', true, 'ใช้สามเหลี่ยมมุมฉากที่มีด้านตรงข้ามมุมฉากเป็นรัศมี', 1),
    crcTF('ถ้าคอร์ดสองเส้นอยู่ห่างจากจุดศูนย์กลางเท่ากัน แล้วคอร์ดทั้งสองยาวเท่ากัน', true, 'เป็นบทกลับที่เป็นจริงเช่นกัน', 2),
    crcOpt('concl', { q: 'คอร์ด PQ และ RS อยู่ห่างจากจุดศูนย์กลางเท่ากัน สรุปได้ว่าอย่างไร', opts: ['PQ = RS', 'PQ ⟂ RS', 'PQ ขนานกับ RS'], right: 'PQ = RS', hint: 'ห่างเท่ากัน → ยาวเท่ากัน', sig: 'cn', diff: 2 }),
    crcNum('halfC', { q: `AB = CD M และ N เป็นจุดกึ่งกลางของ AB และ CD AM = ${j} ซม. CN ยาวกี่เซนติเมตร`, a: j, unit: 'ซม.', hint: 'คอร์ดยาวเท่ากัน ครึ่งคอร์ดก็ยาวเท่ากัน', sig: 'hc' + j, diff: 2 }),
    crcNum('cen', { q: `AB = CD ∠AOB = ${x}° ∠COD เท่ากับกี่องศา`, a: x, hint: 'คอร์ดยาวเท่ากันรองรับมุมที่จุดศูนย์กลางเท่ากัน', sig: 'ce' + x, diff: 3 }),
    crcNum('alg', { q: `AB = CD OM = (2k + 1) ซม. ON = (k + ${k + 1}) ซม. หา k`, a: k, unit: '', hint: '2k + 1 = k + ' + (k + 1), sig: 'al' + k, diff: 4 }),
    crcNum('alg2', { q: `OM = ON AB = (3k − 2) ซม. CD = (2k + ${j + 0}) ซม. AB ยาวกี่เซนติเมตร`, a: 3 * (j + 2) - 2, unit: 'ซม.', hint: `3k − 2 = 2k + ${j} → k = ${j + 2}`, sig: 'a2' + j, diff: 5 }),
    crcTF('คอร์ดที่ยาวเท่ากันต้องขนานกันเสมอ', false, 'ยาวเท่ากันแต่วางทิศทางต่างกันได้', 3),
    crcNum('per', { q: `AB = CD = ${c} ซม. และ OM = ON = ${d} ซม. ผลบวกของ AB + CD + OM + ON เท่ากับกี่เซนติเมตร`, a: 2 * c + 2 * d, unit: 'ซม.', hint: 'ใช้ค่าที่เท่ากัน', sig: 'pr' + c + d, diff: 2 })
  ]; };

/* ⑬ คอร์ดที่อยู่ใกล้จุดศูนย์กลางมากกว่ายาวกว่า */
const crcG13 = () => { const d1 = crcR(2, 6), d2 = d1 + crcR(1, 5), d3 = d2 + crcR(1, 4), r = crcP([13, 25, 17]), pairs = { 13: [[5, 12], [12, 5]], 25: [[7, 24], [24, 7], [15, 20], [20, 15]], 17: [[8, 15], [15, 8]] }, pp = crcP(pairs[r]), qq = pairs[r].find(p => p[0] !== pp[0]) || pp;
  const F = (dA0, dB0, more = {}) => { const dA = Math.min(.82, dA0), dB = Math.min(.82, dB0), a = Math.acos(dA) * 180 / Math.PI, b = Math.acos(dB) * 180 / Math.PI; return crcF({ pts: { A: 270 - a, B: 270 + a, C: 90 - b, D: 90 + b, M: { x: 0, y: -dA }, N: { x: 0, y: dB } }, O: true, segs: [['A', 'B', CRC.ch, 3], ['C', 'D', CRC.ch, 3], ['O', 'M', CRC.r, 2.4, '6 4'], ['O', 'N', CRC.r, 2.4, '6 4']], ...more }); };
  return [
    crcOpt('cmp', { q: `จากรูป OM = ${d1} ซม. ON = ${d2} ซม. คอร์ดใดยาวกว่า`, fig: F(.3, .62), opts: ['AB', 'CD', 'ยาวเท่ากัน'], right: 'AB', hint: 'คอร์ดที่อยู่ใกล้จุดศูนย์กลางมากกว่ายาวกว่า', sig: 'cp' + d1 + d2, diff: 1 }),
    crcOpt('ord', { q: `คอร์ด AB CD EF อยู่ห่างจากจุดศูนย์กลาง ${d2} ${d1} และ ${d3} ซม. ตามลำดับ เรียงจากยาวไปสั้นได้อย่างไร`, opts: ['CD, AB, EF', 'EF, AB, CD', 'AB, CD, EF'], right: 'CD, AB, EF', hint: 'ยิ่งใกล้ยิ่งยาว', sig: 'or' + d1 + d2 + d3, diff: 3 }),
    crcTF('คอร์ดที่อยู่ใกล้จุดศูนย์กลางมากกว่าจะยาวกว่า', true, 'ครึ่งคอร์ด = √(r² − d²) d น้อยครึ่งคอร์ดยิ่งมาก', 1),
    crcTF('คอร์ดที่ยาวที่สุดคือคอร์ดที่ผ่านจุดศูนย์กลาง (ห่าง 0)', true, 'คือเส้นผ่านศูนย์กลาง', 2),
    crcTF('คอร์ดที่อยู่ห่างจากจุดศูนย์กลางมากกว่าจะยาวกว่า', false, 'กลับกัน: ห่างมากกว่าสั้นกว่า', 2),
    crcNum('diff', { q: `วงกลมรัศมี ${r} ซม. คอร์ด AB ห่างจากจุดศูนย์กลาง ${pp[0]} ซม. คอร์ด CD ห่าง ${qq[0]} ซม. AB กับ CD ยาวต่างกันกี่เซนติเมตร`, fig: F(pp[0] / r, qq[0] / r), a: Math.abs(2 * pp[1] - 2 * qq[1]), unit: 'ซม.', hint: `AB = 2√(${r}² − ${pp[0]}²) CD = 2√(${r}² − ${qq[0]}²)`, sig: 'df' + r + pp[0], diff: 6 }),
    crcOpt('rev', { q: 'คอร์ด AB ยาวกว่าคอร์ด CD สรุปเรื่องระยะห่างจากจุดศูนย์กลางได้อย่างไร (OM ถึง AB, ON ถึง CD)', opts: ['OM < ON', 'OM > ON', 'OM = ON'], right: 'OM < ON', hint: 'ยาวกว่า → อยู่ใกล้กว่า', sig: 'rv', diff: 3 }),
    crcNum('len', { q: `วงกลมรัศมี ${r} ซม. คอร์ดอยู่ห่างจากจุดศูนย์กลาง ${pp[0]} ซม. คอร์ดยาวกี่เซนติเมตร`, a: 2 * pp[1], unit: 'ซม.', hint: `2 × √(${r}² − ${pp[0]}²)`, sig: 'ln' + r + pp[0], diff: 4 }),
    crcOpt('poss', { q: `AB ยาวกว่า CD และ CD ห่างจากจุดศูนย์กลาง ${d2} ซม. ระยะจากจุดศูนย์กลางถึง AB อาจเป็นเท่าใด`, opts: [`${d1} ซม.`, `${d2} ซม.`, `${d3} ซม.`], right: `${d1} ซม.`, hint: 'AB ยาวกว่าจึงต้องอยู่ใกล้กว่า', sig: 'ps' + d1 + d2, diff: 4 }),
    crcNum('max', { q: `วงกลมรัศมี ${r} ซม. คอร์ดที่ยาวที่สุดยาวกี่เซนติเมตร`, a: 2 * r, unit: 'ซม.', hint: 'ห่าง 0 = เส้นผ่านศูนย์กลาง', sig: 'mx' + r, diff: 2 }),
    crcOpt('short', { q: `คอร์ด 3 เส้นห่างจากจุดศูนย์กลาง ${d1} ${d3} และ ${d2} ซม. คอร์ดที่สั้นที่สุดห่างกี่เซนติเมตร`, opts: [`${d3} ซม.`, `${d1} ซม.`, `${d2} ซม.`], right: `${d3} ซม.`, hint: 'ไกลที่สุด สั้นที่สุด', sig: 'sh' + d3, diff: 3 }),
    crcOpt('why', { q: 'ทำไมคอร์ดที่ใกล้จุดศูนย์กลางมากกว่าจึงยาวกว่า', opts: ['ครึ่งคอร์ด² = r² − d² เมื่อ d น้อยลง ครึ่งคอร์ดยาวขึ้น', 'เพราะคอร์ดนั้นผ่านจุดศูนย์กลางเสมอ', 'เพราะมุมที่จุดศูนย์กลางเล็กลง'], right: 'ครึ่งคอร์ด² = r² − d² เมื่อ d น้อยลง ครึ่งคอร์ดยาวขึ้น', hint: 'ใช้พีทาโกรัสในสามเหลี่ยม OAM', sig: 'wy', diff: 5 })
  ]; };

/* ⑭ ใช้สมบัติคอร์ดแก้โจทย์ (พีทาโกรัส) */
const crcG14 = () => { const T = () => crcP(CRC_TR), [h1, d1, r1] = T(), [h2, d2, r2] = T(), [h3, d3, r3] = T(), A1 = crcP([[13, 5, 12], [25, 7, 24], [25, 15, 20], [17, 8, 15], [10, 6, 8]]), arch = crcP([[16, 4, 10], [24, 6, 15], [40, 10, 25], [48, 16, 26], [24, 8, 13]]), pipe = crcP([[13, 24, 5], [25, 48, 7], [10, 16, 6], [17, 30, 8]]);
  const [R, dA, hA] = A1, dB = crcP([[13, 12, 5], [25, 24, 7], [25, 20, 15], [17, 15, 8], [10, 8, 6]].filter(t => t[0] === R)) || [R, hA, dA];
  return [
    crcNum('c', { q: `วงกลมรัศมี ${r1} ซม. คอร์ดอยู่ห่างจากจุดศูนย์กลาง ${d1} ซม. คอร์ดยาวกี่เซนติเมตร`, fig: crcChordFig(r1, d1), a: 2 * h1, unit: 'ซม.', hint: `ครึ่งคอร์ด = √(${r1}² − ${d1}²) = ${h1}`, sig: 'c' + r1 + d1, diff: 3 }),
    crcNum('r', { q: `คอร์ดยาว ${2 * h2} ซม. อยู่ห่างจากจุดศูนย์กลาง ${d2} ซม. วงกลมมีรัศมีกี่เซนติเมตร`, fig: crcChordFig(r2, d2), a: r2, unit: 'ซม.', hint: `r = √(${h2}² + ${d2}²)`, sig: 'r' + h2 + d2, diff: 3 }),
    crcNum('d', { q: `วงกลมรัศมี ${r3} ซม. มีคอร์ดยาว ${2 * h3} ซม. คอร์ดอยู่ห่างจากจุดศูนย์กลางกี่เซนติเมตร`, fig: crcChordFig(r3, d3), a: d3, unit: 'ซม.', hint: `d = √(${r3}² − ${h3}²)`, sig: 'd' + r3 + h3, diff: 3 }),
    crcNum('same', { q: `วงกลมรัศมี ${R} ซม. มีคอร์ดขนานกันสองเส้นอยู่ด้านเดียวกันของจุดศูนย์กลาง ห่างจากจุดศูนย์กลาง ${dA} ซม. และ ${dB[1]} ซม. คอร์ดทั้งสองอยู่ห่างกันกี่เซนติเมตร`, a: Math.abs(dA - dB[1]), unit: 'ซม.', hint: 'ด้านเดียวกัน: ลบระยะ', sig: 'sm' + R + dA, diff: 4 }),
    crcNum('opp', { q: `วงกลมรัศมี ${R} ซม. มีคอร์ดขนานกันสองเส้นอยู่คนละด้านของจุดศูนย์กลาง ห่างจากจุดศูนย์กลาง ${dA} ซม. และ ${dB[1]} ซม. คอร์ดทั้งสองอยู่ห่างกันกี่เซนติเมตร`, a: dA + dB[1], unit: 'ซม.', hint: 'คนละด้าน: บวกระยะ', sig: 'op' + R + dA, diff: 4 }),
    crcNum('par', { q: `วงกลมรัศมี ${R} ซม. คอร์ดขนานยาว ${2 * hA} ซม. และ ${2 * dB[2]} ซม. อยู่ด้านเดียวกันของจุดศูนย์กลาง คอร์ดทั้งสองอยู่ห่างกันกี่เซนติเมตร`, a: Math.abs(dA - dB[1]), unit: 'ซม.', hint: `หาระยะของแต่ละคอร์ดด้วยพีทาโกรัส แล้วลบกัน`, sig: 'pa' + R + hA, diff: 7 }),
    crcNum('arch', { story: `สะพานโค้งเป็นส่วนโค้งของวงกลม ช่วงกว้างของสะพาน (คอร์ด) ยาว ${arch[0]} ม. จุดสูงสุดของโค้งสูงจากคอร์ด ${arch[1]} ม.`, q: 'วงกลมนี้มีรัศมีกี่เมตร', a: arch[2], unit: 'ม.', hint: `ให้รัศมี r: r² = (r − ${arch[1]})² + ${arch[0] / 2}²`, sig: 'ac' + arch[0], diff: 8 }),
    crcNum('pipe', { story: `ท่อน้ำรัศมีภายใน ${pipe[0]} ซม. มีน้ำอยู่ ผิวน้ำกว้าง ${pipe[1]} ซม. (น้ำไม่ถึงครึ่งท่อ)`, q: 'น้ำลึกกี่เซนติเมตร', a: pipe[0] - pipe[2], unit: 'ซม.', hint: `ผิวน้ำห่างจากจุดศูนย์กลาง √(${pipe[0]}² − ${pipe[1] / 2}²) = ${pipe[2]} แล้วความลึก = ${pipe[0]} − ${pipe[2]}`, sig: 'pp' + pipe[0], diff: 7 }),
    crcNum('pipe2', { story: `ท่อน้ำรัศมีภายใน ${pipe[0]} ซม. มีน้ำเกินครึ่งท่อ ผิวน้ำกว้าง ${pipe[1]} ซม.`, q: 'น้ำลึกกี่เซนติเมตร', a: pipe[0] + pipe[2], unit: 'ซม.', hint: `ผิวน้ำอยู่เหนือจุดศูนย์กลาง ${pipe[2]} ซม. ความลึก = ${pipe[0]} + ${pipe[2]}`, sig: 'p2' + pipe[0], diff: 7 }),
    crcNum('sign', { story: `ป้ายวงกลมเส้นผ่านศูนย์กลาง ${2 * r1} ซม. ติดแถบตรงยาว ${2 * h1} ซม. ปลายทั้งสองแตะขอบป้าย`, q: 'แถบอยู่ห่างจากจุดศูนย์กลางของป้ายกี่เซนติเมตร', a: d1, unit: 'ซม.', hint: `รัศมี ${r1} ครึ่งแถบ ${h1}`, sig: 'sg' + r1, diff: 5 }),
    crcNum('area', { q: `วงกลมรัศมี ${r2} ซม. คอร์ด AB ห่างจากจุดศูนย์กลาง ${d2} ซม. สามเหลี่ยม OAB มีพื้นที่กี่ตารางเซนติเมตร`, a: h2 * d2, unit: 'ตร.ซม.', hint: `ฐาน AB = ${2 * h2} สูง OM = ${d2}`, sig: 'ar' + r2 + d2, diff: 5 }),
    crcNum('half', { q: `วงกลมรัศมี ${r3} ซม. M เป็นจุดกึ่งกลางของคอร์ด AB และ OM = ${d3} ซม. AM ยาวกี่เซนติเมตร`, a: h3, unit: 'ซม.', hint: `OM ⟂ AB แล้ว AM = √(${r3}² − ${d3}²)`, sig: 'hf' + r3 + d3, diff: 3 })
  ]; };

/* ⑮ ให้เหตุผลเกี่ยวกับคอร์ด */
const crcG15 = () => { const pool = ['bis', 'mid', 'eqd', 'eqc', 'rad', 'pyth', 'rhs'];
  const F = crcChordFig(5, 3, { segs: [['A', 'B', CRC.ch, 3], ['O', 'M', CRC.r, 2.6, '6 4'], ['O', 'A'], ['O', 'B']] });
  return [
    crcWhy('w1', 'จากรูป OM ⟂ AB จึงได้ AM = MB เพราะเหตุใด', F, 'bis', pool, 2),
    crcWhy('w2', 'M เป็นจุดกึ่งกลางของคอร์ด AB จึงได้ OM ⟂ AB เพราะเหตุใด', null, 'mid', pool, 3),
    crcWhy('w3', 'AB = CD จึงได้ OM = ON เพราะเหตุใด (OM ON ตั้งฉากกับคอร์ด)', null, 'eqd', pool, 2),
    crcWhy('w4', 'OM = ON จึงได้ AB = CD เพราะเหตุใด', null, 'eqc', pool, 3),
    crcWhy('w5', 'จากรูป OA = OB เพราะเหตุใด', F, 'rad', pool, 1),
    crcWhy('w6', 'จากรูป OA² = OM² + AM² เพราะเหตุใด', F, 'pyth', pool, 3),
    crcWhy('w7', 'จากรูป △OAM ≅ △OBM เพราะเหตุใด', F, 'rhs', pool, 4),
    crcOpt('need', { q: 'จะพิสูจน์ △OAM ≅ △OBM แบบ ฉ.ด.ด. ต้องใช้ข้อมูลใดบ้าง', opts: ['∠OMA = ∠OMB = 90° OA = OB และ OM ร่วม', 'AM = MB และ ∠AOB', 'OA = AB และ OM = MB'], right: '∠OMA = ∠OMB = 90° OA = OB และ OM ร่วม', hint: 'ฉาก (มุมฉาก) ด้าน (ด้านตรงข้ามมุมฉาก) ด้าน', sig: 'nd', diff: 5 }),
    crcOpt('step', { q: 'พิสูจน์ว่า AM = MB เมื่อ OM ⟂ AB หลังจากได้ △OAM ≅ △OBM แล้ว ขั้นต่อไปคือข้อใด', opts: ['AM = MB เพราะเป็นด้านที่สมนัยกันของรูปที่เท่ากันทุกประการ', 'OA = OB เพราะเป็นรัศมี', '∠OMA = 90°'], right: 'AM = MB เพราะเป็นด้านที่สมนัยกันของรูปที่เท่ากันทุกประการ', hint: 'รูปที่เท่ากันทุกประการ ด้านที่สมนัยกันยาวเท่ากัน', sig: 'st', diff: 5 }),
    crcOpt('ctr', { q: 'มีคอร์ด AB และ CD ที่ไม่ขนานกัน ลากเส้นแบ่งครึ่งตั้งฉากของทั้งสองคอร์ด จุดตัดของเส้นทั้งสองคืออะไร', opts: ['จุดศูนย์กลางของวงกลม', 'จุดกึ่งกลางของ AB', 'จุดบนเส้นรอบวง'], right: 'จุดศูนย์กลางของวงกลม', hint: 'เส้นแบ่งครึ่งตั้งฉากของคอร์ดทุกเส้นผ่านจุดศูนย์กลาง', sig: 'ct', diff: 6 }),
    crcOpt('miss', { q: 'พิสูจน์: AB = CD → OM = ON → … ถ้า OM = 6 ซม. และ CD ห่างจาก O เท่ากับ ON ข้อความต่อไปที่ถูกต้องคือข้อใด', opts: ['ON = 6 ซม.', 'CD = 6 ซม.', 'ON = 12 ซม.'], right: 'ON = 6 ซม.', hint: 'ห่างเท่ากัน', sig: 'mi', diff: 3 })
  ]; };

/* =========================================================
   หมวด 4 เส้นสัมผัส
   ========================================================= */
/* ⑯ ความหมายของเส้นสัมผัส */
const crcG16 = () => { const r = crcR(5, 12), dd = crcR(1, 15), n = dd < r ? 2 : dd === r ? 1 : 0;
  const L = (k, more = {}) => crcF({ pts: { P: { x: -1.6, y: k }, Q: { x: 1.6, y: k } }, O: true, segs: [['P', 'Q', CRC.t, 3.4]], hide: ['P', 'Q'], ...more });
  return [
    crcOpt('tan', { q: 'จากรูป เส้นตรงนี้กับวงกลมมีความสัมพันธ์แบบใด', fig: L(1), opts: ['เส้นสัมผัสวงกลม', 'เส้นตัดวงกลม', 'ไม่ตัดวงกลม'], right: 'เส้นสัมผัสวงกลม', hint: 'แตะวงกลมเพียงจุดเดียว', sig: 'tn', diff: 1 }),
    crcOpt('sec', { q: 'จากรูป เส้นตรงนี้กับวงกลมมีความสัมพันธ์แบบใด', fig: L(.4), opts: ['เส้นตัดวงกลม', 'เส้นสัมผัสวงกลม', 'ไม่ตัดวงกลม'], right: 'เส้นตัดวงกลม', hint: 'ตัดวงกลมสองจุด', sig: 'sc', diff: 1 }),
    crcOpt('none', { q: 'จากรูป เส้นตรงนี้กับวงกลมมีความสัมพันธ์แบบใด', fig: L(1.35), opts: ['ไม่ตัดวงกลม', 'เส้นสัมผัสวงกลม', 'เส้นตัดวงกลม'], right: 'ไม่ตัดวงกลม', hint: 'ไม่มีจุดร่วมกับวงกลม', sig: 'nn', diff: 1 }),
    crcNum('pts', { q: 'เส้นสัมผัสวงกลมมีจุดร่วมกับวงกลมกี่จุด', a: 1, unit: 'จุด', hint: 'แตะเพียงจุดเดียว', sig: 'pt', diff: 1 }),
    crcNum('dist', { q: `วงกลมรัศมี ${r} ซม. เส้นตรงอยู่ห่างจากจุดศูนย์กลาง ${dd} ซม. เส้นตรงนี้มีจุดร่วมกับวงกลมกี่จุด`, a: n, unit: 'จุด', hint: 'ห่างน้อยกว่ารัศมี: 2 จุด · เท่ากับรัศมี: 1 จุด · มากกว่ารัศมี: ไม่มี'.replace(/ · /g, ', '), sig: 'ds' + r + dd, diff: 3 }),
    crcNum('d', { q: `เส้นตรงสัมผัสวงกลมรัศมี ${r} ซม. เส้นตรงนี้อยู่ห่างจากจุดศูนย์กลางกี่เซนติเมตร`, a: r, unit: 'ซม.', hint: 'เส้นสัมผัสอยู่ห่างจากจุดศูนย์กลางเท่ากับรัศมี', sig: 'd' + r, diff: 2 }),
    crcNum('on', { q: 'ที่จุด P บนวงกลม ลากเส้นสัมผัสวงกลมได้กี่เส้น', a: 1, unit: 'เส้น', hint: 'ที่จุดบนวงกลมมีเส้นสัมผัสได้เส้นเดียว', sig: 'on', diff: 2 }),
    crcNum('out', { q: 'จากจุด P ภายนอกวงกลม ลากเส้นสัมผัสวงกลมได้กี่เส้น', fig: crcF({ pts: { P: [2.1, 0], A: crcTanPts(2.1, 0)[0], B: crcTanPts(2.1, 0)[1] }, O: true, segs: [['P', 'A', CRC.t, 3], ['P', 'B', CRC.t, 3]] }), a: 2, unit: 'เส้น', hint: 'จากจุดภายนอกมีเส้นสัมผัสสองเส้น', sig: 'ou', diff: 2 }),
    crcNum('in', { q: 'จากจุด P ภายในวงกลม ลากเส้นสัมผัสวงกลมได้กี่เส้น', a: 0, unit: 'เส้น', hint: 'เส้นตรงที่ผ่านจุดภายในตัดวงกลมสองจุดเสมอ', sig: 'in', diff: 3 }),
    crcOpt('pt', { q: 'จุดที่เส้นสัมผัสแตะวงกลมเรียกว่าอะไร', opts: ['จุดสัมผัส', 'จุดศูนย์กลาง', 'จุดตัด'], right: 'จุดสัมผัส', hint: 'จุดที่เส้นสัมผัสแตะ', sig: 'tp', diff: 1 }),
    crcTF('เส้นสัมผัสวงกลมผ่านภายในวงกลม', false, 'เส้นสัมผัสแตะวงกลมจุดเดียว ส่วนอื่นอยู่นอกวงกลมทั้งหมด', 2),
    crcOpt('sec2', { q: 'เส้นตรงที่ตัดวงกลมสองจุดเรียกว่าอะไร', opts: ['เส้นตัดวงกลม', 'เส้นสัมผัสวงกลม', 'รัศมี'], right: 'เส้นตัดวงกลม', hint: 'ตัด = มีจุดร่วมสองจุด', sig: 's2', diff: 1 })
  ]; };

/* ⑰ รัศมีตั้งฉากกับเส้นสัมผัส */
const crcG17 = () => { const x = crcR(25, 60), [t1, r1, o1] = crcP(CRC_TR), [t2, r2, o2] = crcP(CRC_TR), [t3, r3, o3] = crcP(CRC_TR), k = crcR(15, 25);
  const F = (k0, more = {}) => { const k2 = Math.min(2.4, Math.max(1.12, k0)), a = Math.acos(1 / k2) * 180 / Math.PI; return crcF({ pts: { P: 90, T: [k2, 90 - a] }, O: true, segs: [['O', 'P', CRC.r, 3], ['O', 'T', CRC.ink, 2.4, '6 4']], lines: [['T', 'P', CRC.t, 40]], rights: [['O', 'P', 'T']], ...more }); };
  return [
    crcNum('90', { q: 'จากรูป เส้นตรง TP สัมผัสวงกลมที่ P ∠OPT เท่ากับกี่องศา', fig: F(1.8, { rights: [], angs: [['O', 'P', 'T', '?', CRC.ch]] }), a: 90, hint: 'เส้นสัมผัสตั้งฉากกับรัศมีที่จุดสัมผัส', sig: '90', diff: 1 }),
    crcNum('ang', { q: `จากรูป TP สัมผัสวงกลมที่ P ∠POT = ${x}° ∠PTO เท่ากับกี่องศา`, fig: F(1 / Math.cos(crcD(x)), { angs: [['P', 'O', 'T', x + '°'], ['O', 'T', 'P', '?', CRC.ch]] }), a: 90 - x, hint: '∠OPT = 90° มุมในสามเหลี่ยมรวม 180°', sig: 'an' + x, diff: 2 }),
    crcNum('OT', { q: `จากรูป TP สัมผัสวงกลมที่ P รัศมี OP = ${r1} ซม. PT = ${t1} ซม. OT ยาวกี่เซนติเมตร`, fig: F(o1 / r1), a: o1, unit: 'ซม.', hint: `OT = √(${r1}² + ${t1}²)`, sig: 'ot' + r1 + t1, diff: 3 }),
    crcNum('PT', { q: `จากรูป TP สัมผัสวงกลมที่ P OP = ${r2} ซม. OT = ${o2} ซม. PT ยาวกี่เซนติเมตร`, fig: F(o2 / r2), a: t2, unit: 'ซม.', hint: `PT = √(${o2}² − ${r2}²)`, sig: 'pt' + r2 + o2, diff: 3 }),
    crcNum('r', { q: `TP สัมผัสวงกลมที่ P OT = ${o3} ซม. PT = ${t3} ซม. วงกลมมีรัศมีกี่เซนติเมตร`, fig: F(o3 / r3), a: r3, unit: 'ซม.', hint: `OP = √(${o3}² − ${t3}²)`, sig: 'r' + o3 + t3, diff: 4 }),
    crcTF('เส้นสัมผัสวงกลมตั้งฉากกับรัศมีที่ลากไปยังจุดสัมผัส', true, 'เป็นสมบัติสำคัญของเส้นสัมผัส', 1),
    crcTF('เส้นตรงที่ตั้งฉากกับรัศมีที่ปลายบนวงกลม เป็นเส้นสัมผัสวงกลม', true, 'เป็นบทกลับที่เป็นจริง', 3),
    crcOpt('which', { q: 'จากรูป มุมใดเป็นมุมฉาก', fig: F(1.8, { rights: [] }), opts: ['∠OPT', '∠POT', '∠PTO'], right: '∠OPT', hint: 'มุมระหว่างรัศมีกับเส้นสัมผัสที่จุดสัมผัส', sig: 'wh', diff: 1 }),
    crcNum('alg', { q: `TP สัมผัสวงกลมที่ P ∠OPT = (3k + ${90 - 3 * k})° หา k`, a: k, unit: '', hint: `3k + ${90 - 3 * k} = 90`, sig: 'al' + k, diff: 4 }),
    crcNum('near', { q: `จุด T อยู่ห่างจากจุดศูนย์กลาง ${o1} ซม. วงกลมรัศมี ${r1} ซม. T อยู่ห่างจากจุดบนวงกลมที่ใกล้ที่สุดกี่เซนติเมตร`, a: o1 - r1, unit: 'ซม.', hint: 'OT − รัศมี', sig: 'nr' + o1 + r1, diff: 4 }),
    crcTF('เส้นสัมผัสที่ปลายทั้งสองของเส้นผ่านศูนย์กลางขนานกัน', true, 'ทั้งสองเส้นตั้งฉากกับเส้นผ่านศูนย์กลางเดียวกัน', 5),
    crcNum('area', { q: `TP สัมผัสวงกลมที่ P OP = ${r2} ซม. PT = ${t2} ซม. สามเหลี่ยม OPT มีพื้นที่กี่ตารางเซนติเมตร`, a: r2 * t2 / 2, unit: 'ตร.ซม.', hint: '∠OPT = 90° ใช้ ½ × OP × PT', sig: 'ar' + r2, diff: 4 })
  ]; };

/* ⑱ เส้นสัมผัสจากจุดภายนอกยาวเท่ากัน */
const crcG18 = () => { const t = crcR(5, 20), x = crcE(50, 120), [tt, r, d] = crcP(CRC_TR), k = crcR(2, 6), cen = crcE(80, 130);
  const F = (k0 = 2, more = {}) => { const kk = Math.min(2.4, Math.max(1.12, k0)), [a, b] = crcTanPts(kk, 0); return crcF({ pts: { P: [kk, 0], A: a, B: b }, O: true, segs: [['P', 'A', CRC.t, 3], ['P', 'B', CRC.t, 3], ['O', 'A', CRC.r, 2.6], ['O', 'B', CRC.r, 2.6]], rights: [['O', 'A', 'P'], ['O', 'B', 'P']], ...more }); };
  return [
    crcNum('eq', { q: `จากรูป PA และ PB สัมผัสวงกลมที่ A และ B PA = ${t} ซม. PB ยาวกี่เซนติเมตร`, fig: F(2, { ticks: [['P', 'A'], ['P', 'B']] }), a: t, unit: 'ซม.', hint: 'เส้นสัมผัสจากจุดภายนอกเดียวกันยาวเท่ากัน', sig: 'eq' + t, diff: 1 }),
    crcNum('aob', { q: `จากรูป ∠APB = ${x}° ∠AOB เท่ากับกี่องศา`, fig: F(1 / Math.sin(crcD(x / 2)), { angs: [['A', 'P', 'B', x + '°'], ['B', 'O', 'A', '?', CRC.ch]] }), a: 180 - x, hint: 'รูปสี่เหลี่ยม OAPB มีมุมฉากสองมุม มุมรวม 360°', sig: 'ao' + x, diff: 3 }),
    crcNum('apb', { q: `จากรูป ∠AOB = ${cen}° ∠APB เท่ากับกี่องศา`, fig: F(1 / Math.cos(crcD(cen / 2)), { angs: [['B', 'O', 'A', cen + '°']] }), a: 180 - cen, hint: '∠APB + ∠AOB = 180°', sig: 'ap' + cen, diff: 3 }),
    crcNum('bis', { q: `จากรูป ∠APB = ${x}° ∠APO เท่ากับกี่องศา`, fig: F(1 / Math.sin(crcD(x / 2)), { segs: [['P', 'A', CRC.t, 3], ['P', 'B', CRC.t, 3], ['O', 'A', CRC.r, 2.6], ['O', 'B', CRC.r, 2.6], ['O', 'P', CRC.ink, 2, '6 4']], angs: [['A', 'P', 'B', x + '°', CRC.ang, 30]] }), a: x / 2, hint: 'OP แบ่งครึ่งมุม APB (สามเหลี่ยม OAP ≅ OBP)', sig: 'bs' + x, diff: 4 }),
    crcNum('base', { q: `PA และ PB สัมผัสวงกลมที่ A และ B ∠APB = ${x}° ∠PAB เท่ากับกี่องศา`, a: (180 - x) / 2, hint: 'PA = PB สามเหลี่ยม PAB เป็นหน้าจั่ว', sig: 'bs2' + x, diff: 4 }),
    crcNum('len', { q: `จากรูป OA = ${r} ซม. OP = ${d} ซม. PA ยาวกี่เซนติเมตร`, fig: F(d / r), a: tt, unit: 'ซม.', hint: `∠OAP = 90° PA = √(${d}² − ${r}²)`, sig: 'ln' + r + d, diff: 4 }),
    crcNum('alg', { q: `PA และ PB สัมผัสวงกลม PA = (2k + 3) ซม. PB = (5k − ${3 * k - 3}) ซม. หา k`, a: k, unit: '', hint: `2k + 3 = 5k − ${3 * k - 3}`, sig: 'al' + k, diff: 5 }),
    crcTF('เส้นสัมผัสสองเส้นที่ลากจากจุดภายนอกเดียวกันยาวเท่ากัน', true, 'สามเหลี่ยม OAP ≅ OBP แบบ ฉ.ด.ด.', 1),
    crcNum('quad', { q: 'จากรูป ∠OAP + ∠OBP เท่ากับกี่องศา', fig: F(2), a: 180, hint: 'แต่ละมุมเป็นมุมฉาก', sig: 'qd', diff: 2 }),
    crcNum('sum', { q: `PA และ PB สัมผัสวงกลม PA = ${t} ซม. PA + PB เท่ากับกี่เซนติเมตร`, a: 2 * t, unit: 'ซม.', hint: 'PB = PA', sig: 'sm' + t, diff: 1 }),
    crcOpt('eqAng', { q: 'จากรูป ข้อใดถูกต้อง', fig: F(2), opts: ['∠AOP = ∠BOP', '∠AOP = ∠APO', 'OA = PA'], right: '∠AOP = ∠BOP', hint: 'สามเหลี่ยม OAP ≅ OBP', sig: 'ea', diff: 3 }),
    crcNum('kite', { q: `จากรูป OA = ${r} ซม. PA = ${tt} ซม. รูปสี่เหลี่ยม OAPB มีความยาวรอบรูปกี่เซนติเมตร`, fig: F(d / r), a: 2 * r + 2 * tt, unit: 'ซม.', hint: 'OA = OB และ PA = PB', sig: 'kt' + r, diff: 3 })
  ]; };

/* ⑲ โจทย์คำนวณเกี่ยวกับเส้นสัมผัส (รวมมุมระหว่างเส้นสัมผัสกับคอร์ด) */
const crcG19 = () => { const [x, y, z] = crcP([[4, 6, 8], [3, 5, 7], [5, 6, 9], [2, 7, 8], [6, 4, 5]]), a = y + z, b = x + z, c = x + y, s = x + y + z, w = crcR(30, 75), [tt, r, d] = crcP(CRC_TR), q = crcP([[12, 9, 10], [15, 11, 8], [14, 10, 13]]), [AB, BC, CD] = q, DA = AB + CD - BC;
  return [
    crcNum('inc', { q: `วงกลมแนบในสามเหลี่ยม ABC สัมผัสด้าน AB AC ที่จุด D E โดย AB = ${c} ซม. AC = ${b} ซม. BC = ${a} ซม. AD ยาวกี่เซนติเมตร`, a: x, unit: 'ซม.', hint: `AD = AE และ BD + CE = BC → AD = (AB + AC − BC) ÷ 2`, sig: 'ic' + a + b + c, diff: 6 }),
    crcNum('per', { q: `วงกลมแนบในสามเหลี่ยม ABC เส้นสัมผัสจาก A B C ยาว ${x} ${y} และ ${z} ซม. สามเหลี่ยมมีความยาวรอบรูปกี่เซนติเมตร`, a: 2 * s, unit: 'ซม.', hint: 'แต่ละความยาวนับสองครั้ง (ด้านละสองส่วน)', sig: 'pe' + x + y + z, diff: 4 }),
    crcNum('side', { q: `วงกลมแนบในสามเหลี่ยม ABC เส้นสัมผัสจาก B ยาว ${y} ซม. จาก C ยาว ${z} ซม. ด้าน BC ยาวกี่เซนติเมตร`, a: y + z, unit: 'ซม.', hint: 'BC = ส่วนจาก B + ส่วนจาก C', sig: 'sd' + y + z, diff: 2 }),
    crcNum('pitot', { q: `รูปสี่เหลี่ยม ABCD ล้อมรอบวงกลม (ทุกด้านสัมผัสวงกลม) AB = ${AB} BC = ${BC} CD = ${CD} ซม. DA ยาวกี่เซนติเมตร`, a: DA, unit: 'ซม.', hint: 'AB + CD = BC + DA (เส้นสัมผัสจากจุดเดียวกันยาวเท่ากัน)', sig: 'pt' + AB + BC + CD, diff: 7 }),
    crcNum('tch', { q: `จากรูป TA สัมผัสวงกลมที่ A ∠TAB = ${w}° ∠ACB เท่ากับกี่องศา`, fig: crcF({ pts: { A: 270, B: 270 + 2 * w, C: 270 + 2 * w + (360 - 2 * w) / 2, T: { x: 1.2, y: -1 } }, segs: [['A', 'B'], ['C', 'A'], ['C', 'B']], lines: [['A', 'T', CRC.t, 30]], angs: [['T', 'A', 'B', w + '°'], ['A', 'C', 'B', '?', CRC.ch]] }), a: w, hint: 'มุมระหว่างเส้นสัมผัสกับคอร์ด เท่ากับมุมในส่วนโค้งที่อยู่ตรงข้าม', sig: 'tc' + w, diff: 5 }),
    crcNum('tch2', { q: `TA สัมผัสวงกลมจุดศูนย์กลาง O ที่ A ∠TAB = ${w}° ∠AOB เท่ากับกี่องศา`, a: 2 * w, hint: `∠ACB = ${w}° แล้ว ∠AOB = 2 × ${w}° (หรือ ∠OAB = 90° − ${w}°)`, sig: 't2' + w, diff: 6 }),
    crcNum('tch3', { q: `TA สัมผัสวงกลมจุดศูนย์กลาง O ที่ A ∠TAB = ${w}° ∠OAB เท่ากับกี่องศา`, a: 90 - w, hint: '∠OAT = 90°', sig: 't3' + w, diff: 4 }),
    crcNum('kiteA', { q: `PA PB สัมผัสวงกลมรัศมี ${r} ซม. ที่ A B และ OP = ${d} ซม. รูป OAPB มีพื้นที่กี่ตารางเซนติเมตร`, a: r * tt, unit: 'ตร.ซม.', hint: `PA = ${tt} พื้นที่ = 2 × (½ × ${r} × ${tt})`, sig: 'ka' + r + d, diff: 6 }),
    crcNum('far', { q: `จุด P อยู่ห่างจากจุดศูนย์กลาง ${d} ซม. ลากเส้นสัมผัสวงกลมรัศมี ${r} ซม. เส้นสัมผัสยาวกี่เซนติเมตร`, a: tt, unit: 'ซม.', hint: `√(${d}² − ${r}²)`, sig: 'fr' + r + d, diff: 4 }),
    crcNum('diam', { q: `AB เป็นเส้นผ่านศูนย์กลาง เส้นสัมผัสที่ B ทำมุมกับคอร์ด BC เท่ากับ ${w}° ∠BAC เท่ากับกี่องศา`, a: w, hint: 'มุมระหว่างเส้นสัมผัสกับคอร์ด BC = มุมในส่วนโค้งตรงข้าม (∠BAC)', sig: 'dm' + w, diff: 6 }),
    crcNum('incR', { q: `สามเหลี่ยมมุมฉากด้านประกอบมุมฉากยาว ${[6, 8, 10][0]} และ 8 ซม. ด้านตรงข้ามมุมฉาก 10 ซม. มีวงกลมแนบใน รัศมีวงกลมยาวกี่เซนติเมตร`, a: 2, unit: 'ซม.', hint: 'r = (ด้านประกอบ + ด้านประกอบ − ด้านตรงข้ามมุมฉาก) ÷ 2', sig: 'ir', diff: 8 }),
    crcNum('ext2', { q: `PA PB สัมผัสวงกลมที่ A B ∠APB = ${2 * w > 160 ? 60 : 2 * w}° C อยู่บนส่วนโค้งใหญ่ AB ∠ACB เท่ากับกี่องศา`, a: (180 - (2 * w > 160 ? 60 : 2 * w)) / 2, hint: '∠AOB = 180° − ∠APB แล้ว ∠ACB = ครึ่งหนึ่งของ ∠AOB', sig: 'e2' + w, diff: 7 })
  ]; };

/* ⑳ โจทย์ประยุกต์และให้เหตุผลรวมทั้งบท */
const crcG20 = () => { const pool = ['same', 'twice', 'semi', 'cyc', 'bis', 'eqd', 'tan', 'ext', 'tch'], x = crcR(25, 60), [h, d, r] = crcP(CRC_TR), [tt, rr, dd] = crcP(CRC_TR), c = crcE(80, 140);
  return [
    crcWhy('w1', 'TA สัมผัสวงกลมที่ A จึงได้ ∠OAT = 90° เพราะเหตุใด', null, 'tan', pool, 3),
    crcWhy('w2', 'PA PB สัมผัสวงกลม จึงได้ PA = PB เพราะเหตุใด', null, 'ext', pool, 3),
    crcWhy('w3', 'OM ⟂ คอร์ด AB จึงได้ AM = MB เพราะเหตุใด', null, 'bis', pool, 3),
    crcWhy('w4', '∠TAB = ∠ACB เมื่อ TA เป็นเส้นสัมผัส เพราะเหตุใด', null, 'tch', pool, 5),
    crcWhy('w5', 'ABCD แนบในวงกลม ∠B + ∠D = 180° เพราะเหตุใด', null, 'cyc', pool, 3),
    crcNum('m1', { story: `สวนสาธารณะวงกลมรัศมี ${r} ม. มีทางเดินตรงยาว ${2 * h} ม. ปลายทั้งสองอยู่บนขอบสวน`, q: 'ทางเดินอยู่ห่างจากจุดศูนย์กลางของสวนกี่เมตร', a: d, unit: 'ม.', hint: `√(${r}² − ${h}²)`, sig: 'm1' + r, diff: 5 }),
    crcNum('m2', { story: `จากจุด P นอกสระน้ำวงกลมรัศมี ${rr} ม. ซึ่งห่างจากจุดศูนย์กลาง ${dd} ม. ลากเชือกให้แตะขอบสระพอดี`, q: 'เชือกจาก P ถึงจุดที่แตะยาวกี่เมตร', a: tt, unit: 'ม.', hint: 'เชือกเป็นเส้นสัมผัส ตั้งฉากกับรัศมีที่จุดสัมผัส', sig: 'm2' + rr, diff: 5 }),
    crcNum('m3', { q: `AB เป็นเส้นผ่านศูนย์กลาง C และ D อยู่บนวงกลม โดย D อยู่ด้านเดียวกับ A เมื่อเทียบกับคอร์ด BC ∠CAB = ${x}° ∠CDB เท่ากับกี่องศา`, a: x, hint: '∠CDB กับ ∠CAB รองรับด้วยส่วนโค้ง CB เดียวกัน', sig: 'm3' + x, diff: 5 }),
    crcNum('m4', { q: `ABCD แนบในวงกลมจุดศูนย์กลาง O ∠BOD = ${c}° (ฝั่งที่มี C) ∠BCD เท่ากับกี่องศา`, a: 180 - c / 2, hint: `∠BAD = ${c / 2}° แล้วใช้มุมตรงข้ามรวม 180°`, sig: 'm4' + c, diff: 7 }),
    crcNum('m5', { q: `TA สัมผัสวงกลมที่ A AB เป็นเส้นผ่านศูนย์กลาง C บนวงกลม ∠TAC = ${x}° ∠CAB เท่ากับกี่องศา`, a: 90 - x, hint: '∠TAB = 90° (เส้นสัมผัส ⟂ รัศมี)', sig: 'm5' + x, diff: 6 }),
    crcNum('m6', { q: `PA PB สัมผัสวงกลมจุดศูนย์กลาง O ∠APB = ${2 * x}° C อยู่บนส่วนโค้งใหญ่ AB ∠ACB เท่ากับกี่องศา`, a: (180 - 2 * x) / 2, hint: '∠AOB = 180° − ∠APB → ∠ACB = ครึ่งหนึ่ง', sig: 'm6' + x, diff: 7 }),
    crcOpt('m7', { q: 'ข้อใดไม่ใช่สมบัติของวงกลม', opts: ['มุมตรงข้ามของรูปสี่เหลี่ยมแนบในวงกลมเท่ากัน', 'มุมในครึ่งวงกลมเป็นมุมฉาก', 'เส้นสัมผัสตั้งฉากกับรัศมีที่จุดสัมผัส'], right: 'มุมตรงข้ามของรูปสี่เหลี่ยมแนบในวงกลมเท่ากัน', hint: 'มุมตรงข้ามรวมกันเป็น 180° ไม่ใช่เท่ากัน', sig: 'm7', diff: 4 })
  ]; };

/* =========================================================
   lessons (หน้าสอนมาจาก m3crd.js)
   ========================================================= */
const LCR = (no, place, title, short, goal, game) => ({ id: 3800 + no, no, place, title, short, tone: TONES5[(no + 2) % 6], goal, teach: [T(`<b>${title}</b>`, title, el => el.append(fNote(goal)))], game, gameN: 10 });
const LESSONS_M3C8 = [
  LCR(1, 'ลานวงแหวน', 'รู้จักวงกลมและส่วนประกอบ', 'ส่วนประกอบ', 'บอกจุดศูนย์กลาง รัศมี เส้นผ่านศูนย์กลาง เส้นรอบวง และส่วนโค้ง (น้อย/ใหญ่) ของวงกลม', crcG1),
  LCR(2, 'สะพานคอร์ด', 'รู้จักคอร์ดและเส้นผ่านศูนย์กลาง', 'คอร์ด', 'บอกความหมายของคอร์ด และความสัมพันธ์ระหว่างคอร์ดกับเส้นผ่านศูนย์กลาง (คอร์ดที่ยาวที่สุด)', crcG2),
  LCR(3, 'ห้องแยกส่วน', 'การจำแนกส่วนต่าง ๆ ของวงกลม', 'จำแนกส่วน', 'แยกรัศมี คอร์ด เส้นผ่านศูนย์กลาง และส่วนโค้ง จากรูปที่มีหลายเส้น', crcG3),
  LCR(4, 'หอนาฬิกาน้ำแข็ง', 'มุมที่จุดศูนย์กลาง', 'มุมที่จุดศูนย์กลาง', 'มุมที่จุดยอดอยู่ที่จุดศูนย์กลาง สัมพันธ์กับส่วนโค้ง มุมรอบจุด และมุมกลับ', crcG4),
  LCR(5, 'ระเบียงขอบวง', 'มุมในส่วนโค้งของวงกลม', 'มุมในส่วนโค้ง', 'รู้จักมุมที่จุดยอดอยู่บนเส้นรอบวง และส่วนโค้งที่รองรับมุม', crcG5),
  LCR(6, 'กระจกสองเท่า', 'มุมที่จุดศูนย์กลางกับมุมในส่วนโค้ง', '2 เท่า', 'มุมที่จุดศูนย์กลางเป็น 2 เท่าของมุมในส่วนโค้งที่รองรับด้วยส่วนโค้งเดียวกัน', crcG6),
  LCR(7, 'ลานมุมแฝด', 'มุมในส่วนโค้งเดียวกัน', 'ส่วนโค้งเดียวกัน', 'มุมในส่วนโค้งที่รองรับด้วยส่วนโค้งเดียวกันมีขนาดเท่ากัน', crcG7),
  LCR(8, 'ครึ่งดวงจันทร์', 'มุมในครึ่งวงกลม', 'ครึ่งวงกลม', 'มุมที่รองรับด้วยเส้นผ่านศูนย์กลางเป็นมุมฉาก และใช้ร่วมกับพีทาโกรัส', crcG8),
  LCR(9, 'บันไดหลายขั้น', 'โจทย์หามุมหลายขั้นตอน', 'มุมหลายขั้นตอน', 'ใช้สมบัติของมุมหลายข้อร่วมกัน รวมทั้งรูปสี่เหลี่ยมแนบในวงกลม (มุมตรงข้ามรวม 180°)', crcG9),
  LCR(10, 'ศาลาเหตุผล', 'โจทย์ให้เหตุผลเกี่ยวกับมุมในวงกลม', 'ให้เหตุผลเรื่องมุม', 'บอกเหตุผลจากสมบัติของมุมและส่วนโค้ง และเติมขั้นตอนการพิสูจน์', crcG10),
  LCR(11, 'เสาแบ่งครึ่ง', 'ความสัมพันธ์ระหว่างคอร์ดกับจุดศูนย์กลาง', 'ตั้งฉากแบ่งครึ่ง', 'เส้นจากจุดศูนย์กลางที่ตั้งฉากกับคอร์ดแบ่งครึ่งคอร์ด (และบทกลับ)', crcG11),
  LCR(12, 'สะพานคู่', 'คอร์ดที่ยาวเท่ากัน', 'คอร์ดเท่ากัน', 'คอร์ดที่ยาวเท่ากันอยู่ห่างจากจุดศูนย์กลางเท่ากัน และบทกลับ', crcG12),
  LCR(13, 'ทางลาดคอร์ด', 'ระยะห่างจากจุดศูนย์กลางถึงคอร์ด', 'ใกล้กว่ายาวกว่า', 'คอร์ดที่อยู่ใกล้จุดศูนย์กลางมากกว่าจะยาวกว่า', crcG13),
  LCR(14, 'โรงคำนวณคอร์ด', 'การใช้สมบัติของคอร์ดแก้โจทย์', 'คำนวณคอร์ด', 'หาความยาวคอร์ด ระยะห่าง และรัศมี ด้วยพีทาโกรัส รวมโจทย์สะพานโค้งและท่อน้ำ', crcG14),
  LCR(15, 'ห้องพิสูจน์คอร์ด', 'โจทย์ให้เหตุผลเกี่ยวกับคอร์ด', 'ให้เหตุผลเรื่องคอร์ด', 'บอกเหตุผลจากสมบัติของคอร์ด และขั้นตอนการพิสูจน์ด้วยรูปที่เท่ากันทุกประการ', crcG15),
  LCR(16, 'แนวสัมผัส', 'ความหมายของเส้นสัมผัสวงกลม', 'เส้นสัมผัส', 'เส้นสัมผัส เส้นตัด และจุดสัมผัส เทียบระยะจากจุดศูนย์กลางกับรัศมี', crcG16),
  LCR(17, 'มุมฉากสัมผัส', 'รัศมีตั้งฉากกับเส้นสัมผัส', 'รัศมี ⟂ เส้นสัมผัส', 'รัศมีที่ลากไปยังจุดสัมผัสตั้งฉากกับเส้นสัมผัส และใช้ร่วมกับพีทาโกรัส', crcG17),
  LCR(18, 'ประตูสองบาน', 'เส้นสัมผัสจากจุดภายนอก', 'เส้นสัมผัสจากจุดภายนอก', 'เส้นสัมผัสสองเส้นจากจุดภายนอกเดียวกันยาวเท่ากัน และมุมที่เกี่ยวข้อง', crcG18),
  LCR(19, 'ห้องคำนวณสัมผัส', 'โจทย์คำนวณเกี่ยวกับเส้นสัมผัส', 'คำนวณเส้นสัมผัส', 'วงกลมแนบในรูปหลายเหลี่ยม มุมระหว่างเส้นสัมผัสกับคอร์ด และพีทาโกรัส', crcG19),
  LCR(20, 'ยอดวงแหวน', 'โจทย์ประยุกต์และพิสูจน์วงกลม', 'ประยุกต์วงกลม', 'ผสมสมบัติของมุม คอร์ด และเส้นสัมผัส ในโจทย์คำนวณ สถานการณ์ และการให้เหตุผล', crcG20)
];

/* ---------- บอส 20 ข้อ (แต่งใหม่ทั้งหมด) ---------- */
const crcBX = html => `<div class="xfig">${html}</div>`;
const EXAM_M3C8 = xrot([
  { q: 'วงกลมมีรัศมี 9 ซม. คอร์ดที่ยาวที่สุดยาวเท่าใด', opts: ['18 ซม.', '9 ซม.', '81 ซม.', '4.5 ซม.'], a: 0 },
  { q: 'ข้อใดเป็นคอร์ดของวงกลม', opts: ['ส่วนของเส้นตรงที่ปลายทั้งสองอยู่บนวงกลม', 'ส่วนของเส้นตรงจากจุดศูนย์กลางถึงวงกลม', 'เส้นตรงที่แตะวงกลมจุดเดียว', 'ส่วนหนึ่งของเส้นรอบวง'], a: 0 },
  { q: 'จากรูป ∠ACB = 34° ∠AOB เท่ากับเท่าใด' + crcBX(crcFig({ W: 280, H: 220, pts: { A: 210, B: 278, C: 64 }, O: true, segs: [['O', 'A'], ['O', 'B'], ['C', 'A'], ['C', 'B']], angs: [['A', 'C', 'B', '34°']] })), opts: ['68°', '17°', '34°', '146°'], a: 0 },
  { q: '∠AOB = 140° C อยู่บนส่วนโค้งใหญ่ AB ∠ACB เท่ากับเท่าใด', opts: ['70°', '140°', '110°', '40°'], a: 0 },
  { q: '∠AOB = 100° C อยู่บนส่วนโค้งน้อย AB ∠ACB เท่ากับเท่าใด', opts: ['130°', '50°', '100°', '260°'], a: 0 },
  { q: '∠ACB และ ∠ADB รองรับด้วยส่วนโค้ง AB เดียวกัน ∠ACB = 41° ∠ADB เท่ากับเท่าใด', opts: ['41°', '82°', '139°', '49°'], a: 0 },
  { q: 'AB เป็นเส้นผ่านศูนย์กลาง ∠CAB = 28° ∠CBA เท่ากับเท่าใด', opts: ['62°', '28°', '152°', '56°'], a: 0 },
  { q: 'AB เป็นเส้นผ่านศูนย์กลาง AC = 9 ซม. BC = 12 ซม. รัศมียาวเท่าใด', opts: ['7.5 ซม.', '15 ซม.', '10.5 ซม.', '21 ซม.'], a: 0 },
  { q: 'ABCD แนบในวงกลม ∠A = 76° ∠C เท่ากับเท่าใด', opts: ['104°', '76°', '14°', '152°'], a: 0 },
  { q: 'O เป็นจุดศูนย์กลาง ∠OAB = 35° ∠AOB เท่ากับเท่าใด', opts: ['110°', '70°', '145°', '35°'], a: 0 },
  { q: 'วงกลมรัศมี 17 ซม. คอร์ดอยู่ห่างจากจุดศูนย์กลาง 8 ซม. คอร์ดยาวเท่าใด', opts: ['30 ซม.', '15 ซม.', '18 ซม.', '25 ซม.'], a: 0 },
  { q: 'คอร์ดยาว 24 ซม. อยู่ห่างจากจุดศูนย์กลาง 5 ซม. รัศมียาวเท่าใด', opts: ['13 ซม.', '12 ซม.', '19 ซม.', '29 ซม.'], a: 0 },
  { q: 'AB = CD ในวงกลมเดียวกัน OM ⟂ AB = 6 ซม. ระยะจาก O ถึง CD เท่ากับเท่าใด', opts: ['6 ซม.', '12 ซม.', '3 ซม.', 'บอกไม่ได้'], a: 0 },
  { q: 'คอร์ด AB ห่างจากจุดศูนย์กลาง 3 ซม. คอร์ด CD ห่าง 7 ซม. ข้อใดถูกต้อง', opts: ['AB ยาวกว่า CD', 'CD ยาวกว่า AB', 'AB = CD', 'บอกไม่ได้'], a: 0 },
  { q: 'เส้นตรงอยู่ห่างจากจุดศูนย์กลางของวงกลมรัศมี 6 ซม. เป็นระยะ 6 ซม. เส้นตรงนี้เป็นอะไร', opts: ['เส้นสัมผัส', 'เส้นตัด', 'เส้นผ่านศูนย์กลาง', 'ไม่ตัดวงกลม'], a: 0 },
  { q: 'TP สัมผัสวงกลมที่ P OP = 8 ซม. PT = 15 ซม. OT ยาวเท่าใด', opts: ['17 ซม.', '23 ซม.', '13 ซม.', '7 ซม.'], a: 0 },
  { q: 'PA และ PB สัมผัสวงกลมที่ A และ B ∠APB = 48° ∠AOB เท่ากับเท่าใด', opts: ['132°', '48°', '96°', '24°'], a: 0 },
  { q: 'PA และ PB สัมผัสวงกลม PA = 11 ซม. PB ยาวเท่าใด', opts: ['11 ซม.', '22 ซม.', '5.5 ซม.', 'บอกไม่ได้'], a: 0 },
  { q: 'TA สัมผัสวงกลมที่ A ∠TAB = 52° C อยู่บนส่วนโค้งตรงข้าม ∠ACB เท่ากับเท่าใด', opts: ['52°', '38°', '104°', '128°'], a: 0 },
  { q: 'ข้อใดเป็นเหตุผลว่า ∠ACB = 90° เมื่อ AB เป็นเส้นผ่านศูนย์กลาง', opts: ['มุมในครึ่งวงกลมเป็นมุมฉาก', 'มุมในส่วนโค้งเดียวกันเท่ากัน', 'เส้นสัมผัสตั้งฉากกับรัศมี', 'คอร์ดยาวเท่ากันอยู่ห่างเท่ากัน'], a: 0 }
].map(x => ({ ...x })), 7);
LESSONS_M3C8.push({ id: 3821, boss: true, place: 'ปราสาทวงแหวนน้ำแข็ง', title: 'ด่านบอส: ม.3 บทที่ 8 วงกลม', short: 'ด่านบอส · ข้อสอบ', tone: 'sky',
  goal: 'ตอบคำถามเรื่องวงกลม 20 ข้อ ตอบถูก 16 ข้อขึ้นไปเพื่อชนะหมีขั้วโลก',
  exam: EXAM_M3C8, pass: 16, bossName: 'หมีขั้วโลกวงแหวน', bossPal: 'sky', emblem: '◯', bossKind: 'pbear',
  winLine: 'ชนะหมีขั้วโลกแล้ว! ใช้สมบัติของมุม คอร์ด และเส้นสัมผัสได้ถูกต้อง', loseLine: 'หมีขั้วโลกยังยืนอยู่ — ทบทวนว่ามุมรองรับด้วยส่วนโค้งใด และเส้นใดตั้งฉากกัน แล้วลองใหม่' });
