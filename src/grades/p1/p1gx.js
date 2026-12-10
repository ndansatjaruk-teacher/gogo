/* =========================================================
   v364 (ผู้ใช้ขอ “ทำเลย … ทำให้เจ๋ง” จากภาพตัวอย่าง): แบบฝึกหัดเสริม ป.1 บทที่ 9 เมืองรูปทรง (ด่าน 261–268)
   โครง Q.addPlay (p1ax.js) + ภาพ ART / solidSVG ของเกมหลัก · สุ่มใหม่ทุกครั้ง · ขยับเบา ๆ · ชื่อบนสุดใช้คำนำหน้า gx
   261 c9Belt    สายพานคัดรูปทรง (วางนอน/คว่ำ/แบน ก็ยังชื่อเดิม · สีไม่บอกชนิด)  ·  c9Bag ถุงปริศนา: คำใบ้ทีละข้อ (กลิ้งได้ไหม ตั้งได้ไหม หน้าเรียบ)
   262 c9Shop    ร้านค้าเมืองรูปทรง: ลูกค้า 2 คน ขอของที่คล้ายรูปทรงละ 2 ชิ้น
   263 c9Spy     นักสืบรูปทรง: ฉากสุ่มจากรูปสองมิติ แตะหารูปที่กำหนดให้ครบ (วางเอียงก็ยังใช่) → นับอีกรูปหนึ่งด้วยตา
   264 c9Train   รถไฟเลียบขอบรูป: วิ่งรอบรูปจริง (SMIL) ปักธงทุกมุม ระบายด้านที่ผ่าน → กี่มุม → กี่ด้าน → ชื่อรูป · วงกลม/วงรีไม่หยุดเลย
   265 c9Stencil ช่างฉลุลาย: เลือกช่องของแผ่นแบบตามเส้นประ ดินสอวาดตาม → ภาพลงสี → ใช้รูป … กี่รูป
   266 c9Trace   ทาบของแล้ววาด (ของชิ้นไหน → ได้รูปอะไร)  ·  c9Robot โรงงานหุ่นยนต์: ประกอบตามพิมพ์เขียว → ใช้รูป … กี่รูป
   267 c9Wagon   รถไฟขนชุดที่ซ้ำ: เลือกตู้ละกี่รูป (เลือกผิด = ขนจริงให้เห็นว่าตู้ไม่เหมือนกัน) → ซ้ำกี่ชุด
   268 c9Flags   ธงประดับงานวัด: ลมพัดธงหลุด เติมธงจากตะกร้าให้แบบรูปซ้ำถูกต้อง → ชุดที่ซ้ำมีกี่ผืน
   ไฟล์นี้อยู่หลัง p1px.js ก่อน app/lessons.js
   ========================================================= */
const GX_SN = { box: 'ทรงสี่เหลี่ยมมุมฉาก', sphere: 'ทรงกลม', cyl: 'ทรงกระบอก', cone: 'กรวย' }, GX_SNS = ['ทรงสี่เหลี่ยมมุมฉาก', 'ทรงกลม', 'ทรงกระบอก', 'กรวย'];
const GX_SV = { box: ['box', 'cube', 'slab', 'tower'], sphere: ['sphere'], cyl: ['cyl', 'disk', 'cylLie'], cone: ['cone', 'coneDown'] };
const GX_COL = ['yellow', 'pink', 'coral', 'orange', 'sky', 'mint', 'lilac', 'green'];
const GX_FEAT = { box: 'มีหน้าเรียบเป็นรูปสี่เหลี่ยมทุกหน้า มีมุม กลิ้งไม่ได้', sphere: 'กลมทุกด้าน ไม่มีหน้าเรียบ กลิ้งได้ทุกทาง', cyl: 'มีหน้าเรียบเป็นวงกลม 2 หน้า ด้านข้างโค้ง', cone: 'มียอดแหลม 1 ยอด ฐานเป็นวงกลม 1 หน้า' };
const GX_FN = { tri: 'รูปสามเหลี่ยม', quad: 'รูปสี่เหลี่ยม', circle: 'วงกลม', ellipse: 'วงรี' }, GX_FNS = ['รูปสามเหลี่ยม', 'รูปสี่เหลี่ยม', 'วงกลม', 'วงรี'];
const GX_FH = { tri: 'รูปสามเหลี่ยมมี 3 ด้าน 3 มุม — วางเอียงหรือกลับหัวก็ยังเป็นรูปสามเหลี่ยม', quad: 'รูปสี่เหลี่ยมมี 4 ด้าน 4 มุม — วางเอียงก็ยังเป็นรูปสี่เหลี่ยม', circle: 'วงกลมโค้งกลมเท่ากันทุกด้าน ไม่มีมุม', ellipse: 'วงรีโค้ง ไม่มีมุม แต่ยาวรีกว่าวงกลม' };
const GX_FH2 = { tri: 'มี 3 ด้าน 3 มุม', quad: 'มี 4 ด้าน 4 มุม', circle: 'โค้งกลม ไม่มีมุม', ellipse: 'โค้ง ไม่มีมุม แต่ยาวรี' };
const gxSol = (v, x, y, size, p) => { const k = size / 64; return `<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) scale(${k.toFixed(3)}) translate(-32 -60)">${solidSVG(v, p)}</g>`; };
const gxN = n => +(+n).toFixed(1);
const gxPoly = pts => 'M' + pts.map(p => gxN(p[0]) + ' ' + gxN(p[1])).join(' L') + ' Z';
const gxRect = (x, y, w, hh) => gxPoly([[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]]);
const gxEll = (cx, cy, rx, ry, deg = 0) => { const a = deg * Math.PI / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a); return `M${gxN(cx - dx)} ${gxN(cy - dy)} A${rx} ${ry} ${deg} 1 0 ${gxN(cx + dx)} ${gxN(cy + dy)} A${rx} ${ry} ${deg} 1 0 ${gxN(cx - dx)} ${gxN(cy - dy)} Z`; };
const gxRotP = (pts, cx, cy, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]); };
const gxOK = (x, y, r = 11) => `<g class="tx-pop"><circle cx="${x}" cy="${y}" r="${r}" fill="#2FBF8C" stroke="#fff" stroke-width="2.5"/><path d="M${x - r * .45} ${y} l${r * .3} ${r * .32} l${r * .55} -${r * .62}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const gxNO = (x, y, r = 11) => `<g class="tx-pop"><circle cx="${x}" cy="${y}" r="${r}" fill="#E04D5E" stroke="#fff" stroke-width="2.5"/><path d="M${x - r * .38} ${y - r * .38} l${r * .76} ${r * .76} M${x + r * .38} ${y - r * .38} l-${r * .76} ${r * .76}" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g>`;
const gxCard = (x, y, w, hh, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${o.r || 14}" fill="${o.f || '#FFFDF8'}" stroke="${o.s || '#DCD6EA'}" stroke-width="${o.sw || 2}"/>`;
const gxGlow = (d, c = '#F2AE2E') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-dasharray="9 6" class="gx-pulse"/>`;
/* โทเคนของแบบรูปซ้ำ: {s: tri|circle|sq|ell|tdn, c: สี} หรือ {a: ภาพ ART} */
function gxTok(t, x, y, z) { if (t.a) return p1Art(t.a, x, y + z * .46, z * 1.08); const F = txF(t.c), r = z / 2;
  if (t.s === 'circle') return `<circle cx="${gxN(x)}" cy="${gxN(y)}" r="${gxN(r * .92)}" ${F}/>`;
  if (t.s === 'ell') return `<ellipse cx="${gxN(x)}" cy="${gxN(y)}" rx="${gxN(r)}" ry="${gxN(r * .62)}" ${F}/>`;
  if (t.s === 'sq') return `<rect x="${gxN(x - r * .84)}" y="${gxN(y - r * .84)}" width="${gxN(r * 1.68)}" height="${gxN(r * 1.68)}" rx="2" ${F}/>`;
  if (t.s === 'tdn') return `<path d="${gxPoly([[x - r, y - r * .8], [x + r, y - r * .8], [x, y + r * .9]])}" ${F} stroke-linejoin="round"/>`;
  return `<path d="${gxPoly([[x, y - r * .9], [x + r, y + r * .8], [x - r, y + r * .8]])}" ${F} stroke-linejoin="round"/>`; }
const gxTokKey = t => t.a || t.s + '.' + t.c;
/* แบบรูปซ้ำสุ่ม: ชุดยาว u (ไม่มีคาบสั้นกว่า) จากธีม รูปร่าง / สี / ผลไม้ */
function gxUnit(u, theme) {
  const TPL = { 2: ['AB'], 3: ['ABB', 'AAB', 'ABC', 'ABB'], 4: ['AABB', 'ABCC', 'ABAC', 'ABBB', 'AABC'] }[u], tpl = pick(TPL), L = [...new Set(tpl)];
  let pool; if (theme === 'fruit') pool = shuffle(['apple', 'orange', 'strawberry', 'pear', 'lemon', 'grape']).map(a => ({ a }));
  else if (theme === 'color') { const s = pick(['circle', 'sq', 'tri']); pool = shuffle(['coral', 'sky', 'yellow', 'mint', 'lilac']).map(c => ({ s, c })); }
  else pool = shuffle(['tri', 'circle', 'sq', 'ell']).map((s, i) => ({ s, c: theme === 'mix' ? pick(['coral', 'sky', 'yellow', 'mint', 'lilac']) : ['coral', 'sky', 'yellow', 'mint'][i] }));
  const M = {}; L.forEach((l, i) => { M[l] = pool[i]; }); return [...tpl].map(l => M[l]);
}

Object.assign(AD1_GEN, { c9Belt: i => [i, 0, i], c9Bag: i => [i, 0, i], c9Shop: i => [i, 0, i % 2], c9Spy: i => [i, 0, i], c9Train: i => [i, 0, i % 3], c9Stencil: i => [i, 0, i], c9Trace: i => [i, 0, i], c9Robot: i => [i, 0, i], c9Wagon: i => [i, 0, i % 3], c9Flags: i => [i, 0, i % 3] });

Object.assign(AD1_GAMES, {
  /* 261 สายพานคัดรูปทรง */
  c9Belt() { const K = shuffle(['box', 'sphere', 'cyl', 'cone']), kinds = shuffle([...K.slice(0, 3), pick(K)]), N = 4;
    const IT = kinds.map(k => ({ k, v: pick(GX_SV[k]), p: pick(GX_COL) })); if (!IT.some(t => /Down|Lie|slab|tower|disk/.test(t.v))) { const j = IT.findIndex(t => t.k !== 'sphere'); IT[j].v = { box: pick(['slab', 'tower']), cyl: pick(['cylLie', 'disk']), cone: 'coneDown' }[IT[j].k]; }
    const BIN = shuffle(['box', 'sphere', 'cyl', 'cone']), BX = i => 82 + i * 145, LAB = { box: ['ทรงสี่เหลี่ยม', 'มุมฉาก'], sphere: ['ทรงกลม'], cyl: ['ทรงกระบอก'], cone: ['กรวย'] }, PIC = { box: 'box', sphere: 'sphere', cyl: 'cyl', cone: 'cone' };
    return { ready: false, init(st) { st.k = 0; st.mv = false; st.drop = -1; },
      ask: st => st.k < N ? `สายพานส่งของเล่นมา! ชิ้นใต้ที่คีบเป็นรูปทรงอะไร แตะถังที่ถูก (ชิ้นที่ ${st.k + 1} จาก ${N})` : 'คัดครบทุกชิ้นแล้ว!',
      hint: st => { const t = IT[Math.min(st.k, N - 1)]; return st.wrong >= 2 ? `วิธีคิดทีละขั้น: มียอดแหลมไหม → มีหน้าเรียบเป็นวงกลมกี่หน้า → ชิ้นนี้${GX_FEAT[t.k]} คือ${GX_SN[t.k]}` : `ชิ้นนี้${GX_FEAT[t.k]} (วางนอน ตั้ง หรือคว่ำ ก็ยังชื่อเดิม)`; },
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect y="306" width="600" height="34" fill="#E9E3F3"/>` + ad1T(18, 30, 'โรงงานคัดรูปทรง', { s: 16, c: '#7E6ED6', a: 'start', th: 1 }) + txBadge(546, 26, `${st.k} / ${N}`, '#8E7CF0');
        s += `<rect x="18" y="118" width="564" height="20" rx="10" ${txL('grey')}/>` + [40, 100, 160, 220, 280, 340, 400, 460, 520, 560].map(x => `<g class="gx-roll">${txWheel(x, 128, 6)}<path d="M${x - 4} 128 h8" stroke="${PAL.grey[3]}" stroke-width="1.6"/></g>`).join('') + `<path d="M40 138 v40 M560 138 v40" stroke="${PAL.grey[3]}" stroke-width="5"/>`;
        s += [70, 200, 390, 520].map(x => `<path d="M${x} 112 l8 -5 l-8 -5" fill="none" stroke="#B7AFCD" stroke-width="2.4" stroke-linecap="round"/>`).join('');
        const mv = a => st.mv ? `<g class="sx-in" style="--fx:-130px;--fy:0px">${a}</g>` : a;
        let belt = ''; if (st.k + 2 < N) belt += gxSol(IT[st.k + 2].v, 56, 118, 48, IT[st.k + 2].p); if (st.k + 1 < N) belt += gxSol(IT[st.k + 1].v, 176, 118, 60, IT[st.k + 1].p);
        if (st.k < N) belt += `<ellipse cx="300" cy="80" rx="54" ry="46" fill="#FFF1C9" opacity=".75"/>` + p1Move('p1-bob', gxSol(IT[st.k].v, 300, 120, 84, IT[st.k].p));
        s += mv(belt);
        s += `<path d="M300 0 V${st.k < N ? 20 : 8}" stroke="#6F6A8A" stroke-width="5"/><rect x="282" y="${st.k < N ? 18 : 6}" width="36" height="12" rx="4" ${txL('grey')}/><path d="M286 ${st.k < N ? 30 : 18} q-12 10 -5 24 M314 ${st.k < N ? 30 : 18} q12 10 5 24" fill="none" stroke="#6F6A8A" stroke-width="4.5" stroke-linecap="round"/>`;
        const inBin = {}; for (let i = 0; i < st.k; i++) (inBin[IT[i].k] = inBin[IT[i].k] || []).push(i);
        BIN.forEach((k, i) => { const x = BX(i), L = LAB[k], hot = st.help && st.wrong >= 2 && st.k < N && IT[st.k].k === k;
          (inBin[k] || []).forEach((j, n, A) => { const a = gxSol(IT[j].v, x + (n - (A.length - 1) / 2) * 36, 224, 42, IT[j].p); s += j === st.drop ? `<g class="sx-in" style="--fx:${300 - x}px;--fy:-110px">${a}</g>` : a; });
          s += `<g data-t="b${k}" class="ad1-tap"><path d="M${x - 62} 214 h124 l-10 90 h-104 z" ${txL(['yellow', 'coral', 'sky', 'mint'][i])}/><rect x="${x - 66}" y="206" width="132" height="14" rx="7" ${txF(['yellow', 'coral', 'sky', 'mint'][i])}/>` + `<g opacity=".5">${gxSol(PIC[k], x, 254, 30, 'white')}</g>` + ad1T(x, L[1] ? 276 : 284, L[0], { s: 15, th: 1 }) + (L[1] ? ad1T(x, 294, L[1], { s: 15, th: 1 }) : '') + (hot ? `<path d="M${x - 62} 214 h124 l-10 90 h-104 z" fill="none" stroke="#F2AE2E" stroke-width="4" class="gx-pulse"/>` : '') + '</g>'; });
        if (st.k >= N) s += ad1Bubble(300, 74, 230, 'คัดครบแล้ว เก่งมาก!');
        st.mv = false; st.drop = -1; return s; },
      tap(t, st) { if (st.k >= N) return; const b = t.slice(1), it = IT[st.k]; if (b !== it.k) return { bad: `ชิ้นนี้ไม่ใช่${GX_SN[b]} — ดูให้ดี ชิ้นนี้${GX_FEAT[it.k]}` };
        st.drop = st.k; st.k++; st.mv = true; sfx.pop && sfx.pop(st.k + 2); if (st.k === N) st.win = true; },
      solve(st) { st.k = N; }, key: st => 'b' + IT[st.k].k, steps: [], dots: () => [], doneMs: 1800, revealMsg: () => 'คัดให้ครบแล้ว: ' + IT.map(t => GX_SN[t.k]).join(' · '), doneMsg: () => 'คัดเก่งมาก! วางนอน ตั้ง หรือคว่ำ ก็ยังเป็นรูปทรงเดิม' }; },

  /* 261 ถุงปริศนา */
  c9Bag() { const k = pick(['box', 'sphere', 'cyl', 'cone']), CL = { box: ['กลิ้งไม่ได้เลย', 'วางซ้อนกันได้มั่นคง', 'มีหน้าเรียบ 6 หน้า เป็นรูปสี่เหลี่ยม'], sphere: ['กลิ้งได้ทุกทิศทาง', 'วางของซ้อนข้างบนไม่ได้', 'ไม่มีหน้าเรียบเลย กลมทุกด้าน'], cyl: ['วางนอนแล้วกลิ้งได้', 'วางตั้งแล้วตั้งอยู่ได้', 'มีหน้าเรียบเป็นวงกลม 2 หน้า'], cone: ['วางนอนแล้วกลิ้งเป็นวงรอบตัวเอง', 'มีหน้าเรียบเป็นวงกลม 1 หน้า', 'มียอดแหลม 1 ยอด'] };
    const C = [...shuffle(CL[k].slice(0, 2)), CL[k][2]], v = pick(GX_SV[k]), p = pick(GX_COL), IC = ['มือ', 'ตา', 'นิ้ว'];
    return { ready: true, init(st) { st.c = 1; st.nc = false; },
      ask: st => `ถุงปริศนา: ของในถุงเป็นรูปทรงอะไร? ${st.c < 3 ? 'แตะถุงเพื่อล้วงหาคำใบ้เพิ่มได้' : 'ได้คำใบ้ครบ 3 ข้อแล้ว'}`,
      hint: st => st.c < 3 ? 'ล้วงถุงอีกครั้ง จะได้คำใบ้เพิ่ม' : st.wrong >= 2 ? `วิธีคิดทีละขั้น: คำใบ้ข้อ 3 “${C[2]}” — เป็นลักษณะของ${GX_SN[k]}` : `อ่านคำใบ้ทั้ง 3 ข้อ แล้วนึกถึงรูปทรงที่เป็นแบบนั้นทุกข้อ`,
      onWrong(_v, st) { if (st.c < 3) { st.c++; st.nc = true; } },
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect y="290" width="600" height="50" fill="#EFE2CC"/>` + `<rect x="18" y="226" width="200" height="72" rx="10" ${txL('tan')}/>`;
        const bag = `<path d="M60 236 q-14 -96 34 -122 l-12 -20 h76 l-12 20 q48 26 34 122 z" ${txL('lilac')}/><path d="M90 98 q28 10 56 0" fill="none" stroke="${PAL.lilac[3]}" stroke-width="3"/><path d="M104 92 l-10 -16 M132 92 l10 -16" stroke="${PAL.lilac[3]}" stroke-width="3" stroke-linecap="round"/>` + (st.done ? '' : ad1T(118, 190, '?', { s: 54, c: '#fff' }));
        s += st.done ? bag : `<g data-t="bag" class="ad1-tap">${p1Move('p1-sway', bag, -.4)}</g>`;
        if (st.done) s += `<g class="tx-pop">${gxSol(v, 118, 222, 110, p)}</g>` + ad1Bubble(118, 48, 190, GX_SN[k]);
        else if (st.c < 3) s += p1Move('p1-float', `<g transform="translate(176 160)"><circle r="16" fill="#fff" stroke="#8E7CF0" stroke-width="2.4"/><path d="M-6 4 v-10 a2.5 2.5 0 0 1 5 0 v6 v-9 a2.5 2.5 0 0 1 5 0 v9 v-6 a2.5 2.5 0 0 1 5 0 v8 q0 9 -9 9 h-3 q-6 0 -9 -7 l-3 -6 a2.5 2.5 0 0 1 4 -2 z" fill="#FFE3C8" stroke="#A87140" stroke-width="1.4"/></g>`, -.2);
        s += p1Move('p1-bob', p1Art('chick', 60, 318, 54), -.6);
        C.forEach((c, i) => { const y = 34 + i * 92, on = i < st.c, nw = st.nc && i === st.c - 1;
          const box = gxCard(250, y, 334, 76, { f: on ? '#FFFDF8' : '#F2EFF8', s: on ? '#C9BFF2' : '#DCD6EA', sw: on ? 2.4 : 2, r: 16 }) + `<circle cx="282" cy="${y + 38}" r="17" fill="${on ? '#8E7CF0' : '#C9C3DD'}"/>` + ad1T(282, y + 44, String(i + 1), { s: 17, c: '#fff' }) +
            (on ? ad1T(310, y + 46, c, { s: 18, a: 'start', th: 1 }) : ad1T(310, y + 46, `คำใบ้ที่ ${i + 1}: ล้วงถุงเพื่อดู`, { s: 15, c: '#9C97B6', a: 'start', th: 1 }));
          s += nw ? `<g class="tx-pop">${box}</g>` : box; });
        st.nc = false; return s; },
      tap(t, st) { if (t !== 'bag' || st.done) return; if (st.c >= 3) return 'ได้คำใบ้ครบแล้ว ลองตอบดูนะ'; st.c++; st.nc = true; sfx.pop && sfx.pop(st.c + 2); },
      steps: [{ ans: GX_SN[k], opts: GX_SNS, cls: 'gx-long' }], dots: () => [], doneMs: 2000, doneMsg: () => `ถูกต้อง! ในถุงคือ${GX_SN[k]} — ${GX_FEAT[k]}` }; },

  /* 262 ร้านค้าเมืองรูปทรง */
  c9Shop(_i, _b, _m, r) { const lv = r.lv || 0, OB = [['can', 'กระป๋อง', 'cyl'], ['drum', 'กลอง', 'cyl'], ['candle', 'เทียน', 'cyl'], ['mug', 'แก้วน้ำ', 'cyl'], ['pot', 'หม้อ', 'cyl'], ['ball', 'ลูกบอล', 'sphere'], ['globe', 'ลูกโลก', 'sphere'], ['basketball', 'ลูกบาสเกตบอล', 'sphere'], ['carton', 'กล่องนม', 'box'], ['giftbox', 'กล่องของขวัญ', 'box'], ['dice', 'ลูกเต๋า', 'box'], ['brick', 'ก้อนอิฐ', 'box'], ['tissue', 'กล่องทิชชู', 'box'], ['icecream', 'ไอศกรีมโคน', 'cone'], ['partyhat', 'หมวกวันเกิด', 'cone'], ['trafficcone', 'กรวยจราจร', 'cone']];
    const K = shuffle(['box', 'sphere', 'cyl', 'cone']), by = k => shuffle(OB.filter(o => o[2] === k)), need = [K[0], K[1]];
    const IT = shuffle([...by(K[0]).slice(0, 2), ...by(K[1]).slice(0, 2), ...by(K[2]).slice(0, 3), ...by(K[3]).slice(0, 3)]), CU = shuffle(['cat', 'dog', 'rabbit', 'panda', 'pig']).slice(0, 2), CP = pick(GX_COL);
    const IX = i => 284 + (i % 5) * 64, IY = i => i < 5 ? 150 : 286;
    return { ready: false, init(st) { st.c = 0; st.got = []; st.sold = []; st.mv = true; st.last = -1; },
      ask: st => st.c < 2 ? `ลูกค้าคนที่ ${st.c + 1} ขอของที่คล้าย${GX_SN[need[st.c]]} 2 ชิ้น แตะของบนชั้นวางใส่ตะกร้า` : 'ขายของครบแล้ว!',
      hint: st => { const k = need[Math.min(st.c, 1)]; return st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูรูปในบัตร → ${GX_SN[k]}${GX_FEAT[k]} → หาของบนชั้นที่รูปร่างเหมือนกัน (ของที่มีแสงกะพริบ)` : `${GX_SN[k]}${GX_FEAT[k]}`; },
      draw(st) { const c = Math.min(st.c, 1), k = need[c]; let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect y="300" width="600" height="40" fill="#EFE2CC"/>`;
        if (st.c < 2) { s += gxCard(12, 12, 164, 120) + `<path d="M62 132 l10 16 l12 -16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/><path d="M63 130 h20" stroke="#FFFDF8" stroke-width="4"/>` + ad1T(94, 34, 'ขอของที่คล้าย', { s: 14, c: '#7E6ED6', th: 1 });
          s += lv ? ad1T(94, 74, GX_SN[k].length > 9 ? 'ทรงสี่เหลี่ยม' : GX_SN[k], { s: 17, th: 1 }) + (GX_SN[k].length > 9 ? ad1T(94, 96, 'มุมฉาก', { s: 17, th: 1 }) : '') : gxSol(GX_SV[k][0], 64, 116, 60, CP) + ad1T(130, 96, '2 ชิ้น', { s: 16, th: 1 });
          if (lv) s += ad1T(94, 122, '2 ชิ้น', { s: 15, c: '#5E5883', th: 1 });
          const a = p1Move('p1-breathe', p1Art(CU[c], 80, 300, 104)); s += st.mv ? `<g class="sx-in" style="--fx:-160px;--fy:0px">${a}</g>` : a; }
        else s += ad1Bubble(110, 80, 190, 'ขอบคุณจ้า!') + p1Move('p1-bob', p1Art(CU[1], 80, 300, 104));
        s += `<path d="M128 262 h84 l-8 40 h-68 z" ${txL('tan')}/><path d="M138 262 q32 -36 64 0" fill="none" stroke="${PAL.tan[3]}" stroke-width="4"/>` + st.got.map((i, n) => { const a = p1Art(IT[i][0], 150 + n * 38, 272, 38); return i === st.last ? `<g class="sx-in" style="--fx:${IX(i) - 150 - n * 38}px;--fy:${IY(i) - 272}px">${a}</g>` : a; }).join('');
        if (st.c < 2) s += txBadge(170, 316, `${st.got.length} / 2`, '#2FBF8C');
        s += `<rect x="236" y="20" width="350" height="280" rx="12" ${txL('tan')}/><rect x="248" y="30" width="326" height="260" rx="8" fill="#FFF6E6"/>` + [150, 286].map(y => `<rect x="244" y="${y}" width="334" height="10" rx="4" ${txF('tan')}/>`).join('');
        const glow = st.help && st.wrong >= 2 && st.c < 2 ? IT.findIndex((o, i) => o[2] === k && !st.sold.includes(i)) : -1;
        IT.forEach((o, i) => { const x = IX(i), y = IY(i); if (st.sold.includes(i)) { s += `<rect x="${x - 26}" y="${y - 54}" width="52" height="52" rx="10" fill="none" stroke="#C9C3DD" stroke-width="2" stroke-dasharray="6 5"/>`; return; }
          s += `<g data-t="o${i}" class="ad1-tap"><rect x="${x - 30}" y="${y - 64}" width="60" height="64" fill="transparent"/>${i === glow ? `<ellipse cx="${x}" cy="${y - 30}" rx="31" ry="34" fill="#FFF1C9" class="gx-pulse"/>` : ''}${p1Art(o[0], x, y, 56)}</g>`; });
        st.mv = false; st.last = -1; return s; },
      tap(t, st) { if (st.c >= 2) return; const i = +t.slice(1), o = IT[i]; if (st.sold.includes(i)) return; const k = need[st.c];
        if (o[2] !== k) return { bad: `${o[1]}คล้าย${GX_SN[o[2]]} ไม่ใช่${GX_SN[k]}` };
        st.got.push(i); st.sold.push(i); st.last = i; sfx.pop && sfx.pop(st.got.length + 2);
        if (st.got.length === 2) { st.c++; if (st.c === 2) { st.win = true; return; } st.got = []; st.mv = true; st.note = 'ขายได้แล้ว! ลูกค้าคนต่อไปมาแล้ว'; } },
      solve(st) { st.c = 2; st.got = []; }, key: st => 'o' + IT.findIndex((o, i) => o[2] === need[st.c] && !st.sold.includes(i)), steps: [], dots: () => [], doneMs: 1800,
      revealMsg: () => `ของที่คล้าย${GX_SN[need[0]]}: ${IT.filter(o => o[2] === need[0]).map(o => o[1]).join(' ')} · ของที่คล้าย${GX_SN[need[1]]}: ${IT.filter(o => o[2] === need[1]).map(o => o[1]).join(' ')}`, doneMsg: () => `ขายเก่งมาก! ${GX_SN[need[0]]}และ${GX_SN[need[1]]} หาของที่คล้ายได้ถูกทั้งหมด` }; },

  /* 263 นักสืบรูปทรง */
  c9Spy() { const g = 282; let P, T, O, cnt, cntO, deco;
    for (let t = 0; t < 80; t++) { P = []; deco = '';
      const add = (k, d, f, c, cls) => P.push({ k, d, f, c, cls });
      const prop = (nm, x) => {
        if (nm === 'house') { const w = 96, hh = 84, col = pick(['lilac', 'pink', 'sky']); add('quad', gxRect(x - w / 2, g - hh, w, hh), col, [x - 30, g - hh + 18]); add('tri', gxPoly([[x - w / 2 - 12, g - hh], [x, g - hh - 58], [x + w / 2 + 12, g - hh]]), 'coral', [x, g - hh - 22]); add('quad', gxRect(x - 13, g - 44, 26, 44), 'tan', [x, g - 22]);
          if (pick([0, 1])) add('circle', gxEll(x + 30, g - 62, 11, 11), 'sky', [x + 30, g - 62]); else add('quad', gxRect(x + 19, g - 72, 22, 22), 'sky', [x + 30, g - 61]); }
        else if (nm === 'boat') { add('ellipse', gxEll(x, g + 4, 70, 15), 'sky', [x + 52, g + 4]); deco += `<path d="M${x - 4} ${g - 34} V${g - 128}" stroke="${PAL.tan[3]}" stroke-width="3"/>`;
          add('quad', gxPoly([[x - 58, g - 36], [x + 58, g - 36], [x + 40, g - 6], [x - 40, g - 6]]), 'tan', [x, g - 20]); add('tri', gxPoly([[x + 2, g - 44], [x + 2, g - 124], [x + 52, g - 48]]), 'white', [x + 20, g - 66], 'p1-sway'); add('tri', gxPoly([[x - 6, g - 128], [x - 38, g - 120], [x - 6, g - 110]]), 'red', [x - 18, g - 120]); }
        else if (nm === 'snow') { add('circle', gxEll(x, g - 34, 34, 34), 'white', [x, g - 30]); add('circle', gxEll(x, g - 90, 22, 22), 'white', [x - 8, g - 92]); add('quad', gxRect(x - 18, g - 128, 36, 20), 'lilac', [x, g - 118]); }
        else if (nm === 'treeR') { add('quad', gxRect(x - 8, g - 60, 16, 60), 'tan', [x, g - 26]); if (pick([0, 1])) add('ellipse', gxEll(x, g - 104, 32, 48), 'green', [x, g - 104], 'p1-sway'); else add('circle', gxEll(x, g - 100, 40, 40), 'green', [x, g - 100], 'p1-sway'); }
        else if (nm === 'pine') { add('quad', gxRect(x - 7, g - 26, 14, 26), 'tan', [x, g - 13]); add('tri', gxPoly([[x - 44, g - 24], [x, g - 92], [x + 44, g - 24]]), 'mint', [x, g - 46]); add('tri', gxPoly([[x - 32, g - 84], [x, g - 140], [x + 32, g - 84]]), 'mint', [x, g - 104]); }
        else if (nm === 'sign') { deco += `<path d="M${x} ${g} V${g - 70}" stroke="#9C97B6" stroke-width="5"/>`; const k = pick(['tri', 'circle', 'quad']);
          if (k === 'tri') add('tri', gxPoly([[x, g - 128], [x + 34, g - 70], [x - 34, g - 70]]), 'yellow', [x, g - 88]); else if (k === 'circle') add('circle', gxEll(x, g - 96, 28, 28), 'red', [x, g - 96]); else add('quad', gxPoly(gxRotP([[x - 26, g - 122], [x + 26, g - 122], [x + 26, g - 70], [x - 26, g - 70]], x, g - 96, 45)), 'sky', [x, g - 96]); } };
      const A = shuffle(['house', 'boat', 'snow']), B = shuffle(['treeR', 'pine', 'sign']), D = shuffle(['house', 'boat', 'treeR', 'pine'].filter(n => n !== A[0]));
      prop(A[0], 108); prop(B[0], 236); prop(pick(['pine', 'treeR', 'sign', 'snow'].filter(n => n !== B[0] && n !== A[0])), 352); prop(D[0], 482);
      const sky = shuffle(['sun', 'balloon', 'kite', 'flag']).slice(0, 2 + rnd(0, 1));
      if (sky.includes('sun')) add('circle', gxEll(548, 50, 28, 28), 'yellow', [548, 50]);
      if (sky.includes('balloon')) { deco += `<path d="M180 104 q-6 30 6 56" fill="none" stroke="#9C97B6" stroke-width="1.6"/>`; add('ellipse', gxEll(180, 80, 17, 24, rnd(-15, 15)), pick(['pink', 'coral', 'lilac']), [180, 80], 'p1-float'); }
      if (sky.includes('kite')) { deco += `<path d="M410 104 q-24 44 6 84" fill="none" stroke="#9C97B6" stroke-width="1.6"/>`; add('quad', gxPoly([[410, 36], [440, 70], [410, 104], [380, 70]]), 'sky', [410, 70], 'p1-sway'); }
      if (sky.includes('flag')) { deco += `<path d="M300 112 V34" stroke="#9C97B6" stroke-width="3"/>`; add('tri', gxPoly([[300, 36], [342, 52], [300, 68]]), 'coral', [314, 52], 'p1-sway'); }
      const C = k => P.filter(p => p.k === k).length, ok = ['tri', 'quad', 'circle', 'ellipse'].filter(k => C(k) >= 2 && C(k) <= 6);
      if (!ok.length) continue; T = pick(ok); const oth = ['tri', 'quad', 'circle', 'ellipse'].filter(k => k !== T && C(k) >= 1 && C(k) <= 9); if (!oth.length) continue;
      O = pick(oth); cnt = C(T); cntO = C(O); break; }
    return { ready: false, init(st) { st.f = []; st.last = -1; },
      ask: st => !st.ready ? `นักสืบรูปทรง: หา${GX_FN[T]}ในภาพให้ครบ แตะทีละรูป (เจอแล้ว ${st.f.length} รูป)` : `เจอ${GX_FN[T]}ครบ ${cnt} รูปแล้ว! แล้วในภาพมี${GX_FN[O]}กี่รูป`,
      hint: st => !st.ready ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูทีละสิ่งจากซ้ายไปขวา บ้าน ต้นไม้ ป้าย ของบนฟ้า — ${GX_FH[T]} (รูปที่ยังไม่เจอมีเส้นประกะพริบ)` : GX_FH[T]) : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${GX_FH[O]} ตัวเลขบนภาพช่วยนับให้แล้ว` : `${GX_FH[O]} นับจากซ้ายไปขวา`),
      draw(st) { let s = `<rect width="600" height="340" fill="#EAF5FF"/><path d="M0 ${g - 6} Q300 ${g - 28} 600 ${g - 6} V340 H0 Z" fill="#DDF2DC"/><path d="M0 ${g + 26} Q300 ${g + 14} 600 ${g + 28} V340 H0 Z" fill="#CDEBC6"/>` + deco;
        P.forEach((p, i) => { const sh = `<path d="${p.d}" ${txF(p.f)} stroke-linejoin="round"/>`; s += `<g data-t="p${i}" class="ad1-tap">${p.cls ? p1Move(p.cls, sh, -i * .3) : sh}</g>`; });
        const showT = !st.ready && st.help && st.wrong >= 2; P.forEach((p, i) => { if (p.k === T && !st.f.includes(i) && showT) s += gxGlow(p.d); if (p.k === T && st.f.includes(i) && !st.ready) s += `<path pointer-events="none" d="${p.d}" fill="none" stroke="#F2AE2E" stroke-width="4" stroke-linejoin="round"/>`; });
        if (!st.ready) st.f.forEach((i, n) => { const [x, y] = P[i].c; s += i === st.last ? `<g class="tx-pop">${txTag(x, y, n + 1, '#F2AE2E')}</g>` : txTag(x, y, n + 1, '#F2AE2E'); });
        if (st.ready && (st.help || st.done)) P.filter(p => p.k === O).forEach((p, n) => { s += `<path pointer-events="none" d="${p.d}" fill="none" stroke="#8E7CF0" stroke-width="4" stroke-linejoin="round"/>` + txTag(p.c[0], p.c[1], n + 1); });
        s += `<g transform="translate(14 12)"><circle cx="15" cy="15" r="12" fill="#fff" stroke="#7E6ED6" stroke-width="4"/><path d="M24 24 l11 11" stroke="#7E6ED6" stroke-width="6" stroke-linecap="round"/></g>` + ad1T(58, 36, 'นักสืบรูปทรง', { s: 15, c: '#7E6ED6', a: 'start', th: 1 });
        st.last = -1; return s; },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1), p = P[i]; if (st.f.includes(i)) return 'ชิ้นนี้นับแล้วนะ';
        if (p.k !== T) return { bad: `ชิ้นนี้เป็น${GX_FN[p.k]} (${GX_FH2[p.k]}) — กำลังหา${GX_FN[T]}` };
        st.f.push(i); st.last = i; sfx.pop && sfx.pop(st.f.length + 2); if (st.f.length === cnt) st.ready = true; },
      solve(st) { st.f = P.map((p, i) => i).filter(i => P[i].k === T); }, key: st => 'p' + P.findIndex((p, i) => p.k === T && !st.f.includes(i)),
      steps: [{ ans: cntO, opts: ad1Opts(cntO, 9) }], dots: () => [], doneMsg: () => `เก่งมาก นักสืบ! ${GX_FN[T]} ${cnt} รูป · ${GX_FN[O]} ${cntO} รูป` }; },

  /* 264 รถไฟเลียบขอบรูป */
  c9Train(_i, _b, _m, r) { const lv = r.lv || 0, k = lv === 0 ? pick(['tri', 'quad']) : lv === 1 ? pick(['quad', 'tri', 'quad']) : pick(['circle', 'ellipse']); let V = null, PD;
    const ang = (a, b, c) => { const u = [a[0] - b[0], a[1] - b[1]], w = [c[0] - b[0], c[1] - b[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI; };
    const okPoly = Q => Q.every(([x, y]) => x >= 70 && x <= 530 && y >= 52 && y <= 298) && Q.every((p, i) => { const a = ang(Q[(i + Q.length - 1) % Q.length], p, Q[(i + 1) % Q.length]); return a > (Q.length === 3 ? 32 : 58) && a < (Q.length === 3 ? 115 : 125); }) && Q.every((p, i) => Math.hypot(p[0] - Q[(i + 1) % Q.length][0], p[1] - Q[(i + 1) % Q.length][1]) > 150);
    if (k === 'tri') for (let t = 0; t < 400 && !V; t++) { const Q = [[rnd(80, 520), rnd(56, 120)], [rnd(330, 520), rnd(200, 294)], [rnd(80, 270), rnd(200, 294)]]; if (pick([0, 1])) Q[0] = [rnd(80, 200), rnd(56, 110)]; if (okPoly(Q)) V = Q; }
    if (k === 'quad') for (let t = 0; t < 400 && !V; t++) { const ty = pick(['rect', 'trap', 'free']); let Q;
      if (ty === 'rect') { const w = rnd(300, 420), hh = rnd(170, 220); Q = gxRotP([[300 - w / 2, 175 - hh / 2], [300 + w / 2, 175 - hh / 2], [300 + w / 2, 175 + hh / 2], [300 - w / 2, 175 + hh / 2]], 300, 175, rnd(-12, 12)); }
      else if (ty === 'trap') { const w = rnd(360, 440), tw = rnd(180, 280), sh = rnd(-60, 60); Q = [[300 - tw / 2 + sh, 66], [300 + tw / 2 + sh, 66], [300 + w / 2, 290], [300 - w / 2, 290]]; }
      else Q = [[rnd(80, 220), rnd(56, 140)], [rnd(380, 520), rnd(56, 140)], [rnd(380, 520), rnd(210, 296)], [rnd(80, 220), rnd(210, 296)]];
      if (okPoly(Q)) V = Q; }
    if (!V && (k === 'tri' || k === 'quad')) V = k === 'tri' ? [[150, 70], [500, 280], [100, 280]] : [[110, 70], [480, 60], [520, 285], [120, 290]];
    const n = V ? V.length : 0, RX = k === 'circle' ? 122 : 210, RY = k === 'circle' ? 122 : 102;
    PD = V ? gxPoly(V) : gxEll(300, 176, RX, RY);
    const CEN = V ? [V.reduce((a, p) => a + p[0], 0) / n, V.reduce((a, p) => a + p[1], 0) / n] : [300, 176];
    const NM = k === 'tri' ? 'รูปสามเหลี่ยม' : k === 'quad' ? 'รูปสี่เหลี่ยม' : GX_FN[k];
    const train = `<g><rect x="-50" y="-10" width="26" height="20" rx="5" ${txF('sky')}/><path d="M-24 0 h6" stroke="#6F6A8A" stroke-width="3"/><rect x="-18" y="-12" width="38" height="24" rx="7" ${txF('coral')}/><rect x="-16" y="-10" width="13" height="20" rx="3" ${txF('red')}/><circle cx="8" cy="0" r="5" ${txF('grey')}/><circle cx="18" cy="-6" r="2.4" fill="#FFE07A"/><circle cx="18" cy="6" r="2.4" fill="#FFE07A"/></g>`;
    const SP = 170, PA = .55;
    return { ready: false, init(st) { st.run = false; st.anim = false; st.mid = 'gxm' + Math.random().toString(36).slice(2, 8); },
      ask: st => !st.ready ? `รถไฟจะวิ่งเลียบขอบรูปนี้ 1 รอบ หยุดปักธงทุกครั้งที่ถึงมุม แตะปุ่ม “ออกเดินทาง”` : st.step === 0 ? `รถไฟหยุดปักธงกี่ครั้ง? รูปนี้มีกี่มุม` : st.step === 1 ? (V ? 'รางตรงระหว่างมุมสองมุม = 1 ด้าน รูปนี้มีกี่ด้าน' : 'ขอบของรูปนี้เป็นเส้นตรงหรือเส้นโค้ง') : 'รูปนี้คือรูปอะไร',
      hint: st => !st.ready ? 'แตะปุ่มสีเขียว “ออกเดินทาง” กลางรูป' : st.step === 0 ? (V ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: นับธงบนราง 1, 2, 3 … ธง 1 ผืน = มุม 1 มุม` : 'นับธงที่รถไฟปัก 1 ธง = 1 มุม') : 'รถไฟวิ่งวนโดยไม่หยุดเลย เพราะไม่มีมุมให้หยุด') : st.step === 1 ? (V ? 'ด้าน = เส้นตรงจากมุมหนึ่งไปอีกมุมหนึ่ง นับช่วงรางสีเขียว' : 'รางโค้งไปเรื่อย ๆ ไม่มีช่วงที่เป็นเส้นตรง') : (V ? `${n} ด้าน ${n} มุม คือ${NM}` : k === 'circle' ? 'โค้งกลมเท่ากันทุกด้าน คือวงกลม' : 'โค้ง ไม่มีมุม แต่ยาวรี คือวงรี'),
      draw(st) { let s = `<rect width="600" height="340" fill="#F2FAF0"/>` + [[30, 40], [570, 316], [24, 310], [578, 32]].map(([x, y], i) => p1Move('p1-sway', p1Art(i % 2 ? 'tree' : 'flower', x, y + 20, i % 2 ? 46 : 34), -i)).join('');
        s += `<path d="${PD}" fill="#FFF7EC" stroke="#D8BC92" stroke-width="22" stroke-linejoin="round"/><path d="${PD}" fill="none" stroke="#8C6A45" stroke-width="20" stroke-dasharray="3 10" stroke-linejoin="round"/><path d="${PD}" fill="none" stroke="#6F6A8A" stroke-width="2" stroke-linejoin="round"/>`;
        const fin = st.run && !st.anim, seq = []; let t = 0;
        if (V) { for (let i = 1; i <= n; i++) { const a = V[i - 1], b = V[i % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); seq.push({ a, b, t0: t, dur: L / SP }); t += L / SP; seq[i - 1].arr = t; t += PA; } }
        const TT = V ? t : 4.2;
        if (V) seq.forEach((g, i) => { const d = `M${gxN(g.a[0])} ${gxN(g.a[1])} L${gxN(g.b[0])} ${gxN(g.b[1])}`;
          if (fin) s += `<path d="${d}" stroke="#2FBF8C" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
          else if (st.anim) s += `<path d="${d}" stroke="#2FBF8C" stroke-width="7" stroke-linecap="round" opacity=".9" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" from="1" to="0" begin="${st.mid}.begin+${g.t0.toFixed(2)}s" dur="${g.dur.toFixed(2)}s" fill="freeze"/></path>`;
          if ((fin || st.anim) && st.help && st.step === 1) { const mx = (g.a[0] + g.b[0]) / 2, my = (g.a[1] + g.b[1]) / 2; s += txTag(mx + (CEN[0] - mx) * .14, my + (CEN[1] - my) * .14, i + 1, '#2FBF8C'); } });
        if (V) seq.forEach((g, i) => { const [x, y] = g.b, dx = x - CEN[0], dy = y - CEN[1], L = Math.hypot(dx, dy), fx = x + dx / L * 20, fy = y + dy / L * 20;
          const fl = `<path d="M${gxN(fx)} ${gxN(fy)} v-40" stroke="#6F6A8A" stroke-width="3"/><path d="M${gxN(fx)} ${gxN(fy - 40)} h28 l-8 9 l8 9 h-28 z" fill="#2FBF8C" stroke="#1E9C70" stroke-width="2"/>` + ad1T(fx + 12, fy - 25, String(i + 1), { s: 13, c: '#fff' });
          if (fin) s += fl; else if (st.anim) s += `<g opacity="0">${fl}<set attributeName="opacity" to="1" begin="${st.mid}.begin+${g.arr.toFixed(2)}s" fill="freeze"/></g>`; });
        const A0 = V ? Math.atan2(V[1][1] - V[0][1], V[1][0] - V[0][0]) * 180 / Math.PI : 0, P0 = V ? V[0] : [300 - RX, 176];
        if (st.anim) { let kp, kt; if (V) { const L = seq.map(g => g.dur * SP), tot = L.reduce((a, b) => a + b, 0); let cum = 0; kp = ['0']; kt = ['0']; seq.forEach((g, i) => { cum += L[i]; kp.push((cum / tot).toFixed(4), (cum / tot).toFixed(4)); kt.push((g.arr / TT).toFixed(4), (Math.min(TT, g.arr + PA) / TT).toFixed(4)); }); kt[kt.length - 1] = '1'; }
          const path = V ? 'M' + [...V, V[0]].map(p => gxN(p[0]) + ' ' + gxN(p[1])).join(' L') : `M${300 - RX} 176 A${RX} ${RY} 0 1 0 ${300 + RX} 176 A${RX} ${RY} 0 1 0 ${300 - RX} 176`;
          s += `<g>${train}<animateMotion id="${st.mid}" begin="indefinite" dur="${TT.toFixed(2)}s" ${V ? `keyPoints="${kp.join(';')}" keyTimes="${kt.join(';')}" calcMode="linear"` : 'repeatCount="1"'} rotate="auto" fill="freeze" path="${path}"/></g>`;
          if (!V) s += `<g opacity="0">${ad1Bubble(300, 176, 250, 'ไม่หยุดเลย! ไม่มีมุม')}<set attributeName="opacity" to="1" begin="${st.mid}.begin+${(TT - .3).toFixed(2)}s" fill="freeze"/></g>`; }
        else s += `<g transform="translate(${gxN(P0[0])} ${gxN(P0[1])}) rotate(${V ? gxN(A0) : 90})">${train}</g>`;
        if (fin && !V) s += ad1Bubble(300, 176, 250, 'ไม่หยุดเลย! ไม่มีมุม');
        if (!st.run) s += `<g data-t="go" class="ad1-tap"><rect x="${CEN[0] - 78}" y="${CEN[1] - 26}" width="156" height="52" rx="26" fill="#2FBF8C" stroke="#1E9C70" stroke-width="3" class="gx-pulse"/>` + ad1T(CEN[0], CEN[1] + 8, 'ออกเดินทาง', { s: 19, c: '#fff', th: 1 }) + '</g>';
        else if (fin && !(st.done && V)) s += p1Move('p1-bob', p1Art('chick', CEN[0], CEN[1] + (V ? 34 : 86), 56), -.3);
        if (st.done) s += `<g class="tx-pop">${ad1Bubble(CEN[0], V ? CEN[1] : 64, 200, NM)}</g>`;
        return s; },
      after(svg, st) { if (!st.anim) return; const m = svg.querySelector('animateMotion'); try { m && m.beginElement(); } catch (e) { /* ไม่มี SMIL */ } st.anim = false; },
      tap(t, st) { if (t !== 'go' || st.run) return; st.run = true; st.anim = true; st.ready = true; sfx.pop && sfx.pop(5); },
      solve(st) { st.run = true; st.anim = false; }, key: () => 'go',
      steps: V ? [{ ans: `${n} มุม`, opts: ['3 มุม', '4 มุม', '5 มุม', 'ไม่มีมุม'] }, { ans: `${n} ด้าน`, opts: ['3 ด้าน', '4 ด้าน', '5 ด้าน', 'ไม่มีด้าน'] }, { ans: NM, opts: GX_FNS }]
        : [{ ans: 'ไม่มีมุม', opts: ['3 มุม', '4 มุม', '5 มุม', 'ไม่มีมุม'] }, { ans: 'เส้นโค้ง', opts: ['เส้นตรง', 'เส้นโค้ง', 'มีทั้งสองแบบ'] }, { ans: NM, opts: GX_FNS }], dots: () => [],
      doneMs: 1900, doneMsg: () => V ? `ถูกต้อง! ${n} ด้าน ${n} มุม คือ${NM}` : `ถูกต้อง! ขอบโค้ง ไม่มีมุม คือ${NM}` }; },

  /* 265 ช่างฉลุลาย */
  c9Stencil(_i, _b, _m, r) { const cx = 440, cy = 178, rp = (pts) => pts.map(([x, y]) => [cx + x, cy + y]);
    const DS = [
      ['ปลา', [['ellipse', gxEll(cx - 14, cy, 72, 44), 'sky'], ['tri', gxPoly(rp([[52, 0], [116, -46], [116, 46]])), 'orange'], ['circle', gxEll(cx - 50, cy - 12, 9, 9), 'white']]],
      ['บ้าน', [['quad', gxRect(cx - 70, cy - 6, 140, 100), 'lilac'], ['tri', gxPoly(rp([[-88, -6], [0, -92], [88, -6]])), 'coral'], ['quad', gxRect(cx - 18, cy + 42, 36, 52), 'tan'], ['circle', gxEll(cx + 42, cy + 26, 15, 15), 'sky']]],
      ['ไอศกรีม', [['tri', gxPoly(rp([[-44, 6], [44, 6], [0, 118]])), 'cookie'], ['circle', gxEll(cx, cy - 22, 42, 42), 'pink'], ['circle', gxEll(cx, cy - 84, 30, 30), 'mint']]],
      ['รถ', [['quad', gxRect(cx - 112, cy - 4, 224, 56), 'coral'], ['quad', gxPoly(rp([[-62, -4], [-40, -56], [46, -56], [70, -4]])), 'sky'], ['circle', gxEll(cx - 62, cy + 56, 25, 25), 'grey'], ['circle', gxEll(cx + 62, cy + 56, 25, 25), 'grey']]],
      ['ลูกเจี๊ยบ', [['ellipse', gxEll(cx - 10, cy + 34, 74, 52), 'yellow'], ['circle', gxEll(cx + 48, cy - 44, 34, 34), 'yellow'], ['tri', gxPoly(rp([[80, -54], [116, -42], [80, -30]])), 'orange'], ['ellipse', gxEll(cx - 22, cy + 28, 34, 18, -20), 'orange']]],
      ['จรวด', [['quad', gxRect(cx - 32, cy - 56, 64, 140), 'lilac'], ['tri', gxPoly(rp([[-32, -56], [0, -122], [32, -56]])), 'coral'], ['circle', gxEll(cx, cy - 14, 17, 17), 'sky'], ['tri', gxPoly(rp([[-32, 40], [-66, 84], [-32, 84]])), 'coral'], ['tri', gxPoly(rp([[32, 40], [66, 84], [32, 84]])), 'coral']]]];
    const [nm, PT] = DS[(r.a * 2 + rnd(0, 5)) % DS.length], kinds = [...new Set(PT.map(p => p[0]))], X = pick(kinds), cntX = PT.filter(p => p[0] === X).length;
    const HO = [['tri', 'M84 66 L132 146 L36 146 Z', [84, 120]], ['quad', 'M160 72 h78 v72 h-78 z', [199, 108]], ['quad', 'M38 178 h102 v52 h-102 z', [89, 204]], ['circle', 'M168 204 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0 Z', [204, 204]], ['ellipse', 'M38 274 a52 26 0 1 0 104 0 a52 26 0 1 0 -104 0 Z', [90, 274]], ['tri', 'M174 254 L246 254 L174 296 Z', [196, 268]]];
    return { ready: false, init(st) { st.n = 0; st.an = false; st.bad = -1; },
      ask: st => st.n < PT.length ? `วาด${nm}ตามตัวอย่าง: ส่วนที่เป็นเส้นประต้องใช้ช่องรูปอะไรของแผ่นแบบ แตะช่องนั้น (ส่วนที่ ${st.n + 1} จาก ${PT.length})` : `วาด${nm}เสร็จแล้ว! ภาพนี้ใช้${GX_FN[X]}กี่รูป`,
      hint: st => st.n < PT.length ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: นับมุมของเส้นประ — เส้นประ${GX_FH2[PT[st.n][0]]} → ${GX_FN[PT[st.n][0]]}` : `ดูเส้นประ: ${GX_FH2[PT[st.n][0]]}`) : `${GX_FH[X]} นับในภาพที่ลงสีแล้ว`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/>` + `<rect x="18" y="40" width="250" height="272" rx="22" fill="#9FE0C4" stroke="#1E9C70" stroke-width="2.4" opacity=".95"/>` + ad1T(143, 30, 'แผ่นแบบ', { s: 15, c: '#1E9C70', th: 1 });
        const nx = st.n < PT.length ? PT[st.n][0] : null, hot = st.help && st.wrong >= 2;
        HO.forEach(([k, d], i) => { s += `<g data-t="h${i}" class="ad1-tap"><path d="${d}" fill="${i === st.bad ? '#FDE4E7' : '#FFFDF8'}" stroke="${hot && k === nx ? '#F2AE2E' : '#1E9C70'}" stroke-width="${hot && k === nx ? 4 : 2}" stroke-linejoin="round"${hot && k === nx ? ' class="gx-pulse"' : ''}/></g>`; });
        s += `<rect x="290" y="14" width="296" height="312" rx="10" fill="#fff" stroke="#DCD6EA" stroke-width="2"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${304 + i * 22} 22 v296" stroke="#EEF3FB" stroke-width="1.2"/>`).join('');
        const all = st.n >= PT.length; PT.forEach(([k, d, c], i) => { if (i < st.n) s += all ? `<path d="${d}" ${txF(c)} stroke-linejoin="round" class="${st.an && i === st.n - 1 ? '' : ''}"/>` : `<path d="${d}" fill="#fff" fill-opacity=".6" stroke="#2B2550" stroke-width="3.2" stroke-linejoin="round" pathLength="1"${st.an && i === st.n - 1 ? ' class="gx-trace"' : ''}/>`; });
        if (all && st.ready && (st.help || st.done)) PT.forEach(([k, d], i) => { if (k === X) s += `<path d="${d}" fill="none" stroke="#8E7CF0" stroke-width="4" stroke-linejoin="round"/>`; });
        if (!all) { const d = PT[st.n][1]; s += `<path d="${d}" fill="none" stroke="#B7AFCD" stroke-width="3" stroke-dasharray="7 7" stroke-linejoin="round" class="gx-pulse"/>`; const m = /M([\d.]+) ([\d.]+)/.exec(d); s += p1Move('p1-bob', `<g transform="translate(${m[1]} ${m[2]}) rotate(24)">${txPencil(0, 0, 54)}</g>`, -.2); }
        else s += `<g class="tx-pop">${ad1Bubble(516, 296, 120, 'ลงสีแล้ว!')}</g>`;
        if (!all) { s += gxCard(476, 22, 104, 84); const sc = .3; s += `<g transform="translate(${528 - cx * sc} ${74 - cy * sc}) scale(${sc})">${PT.map(([, d, c]) => `<path d="${d}" ${txF(c)} stroke-width="5" stroke-linejoin="round"/>`).join('')}</g>` + ad1T(528, 102, 'ตัวอย่าง', { s: 11, c: '#7E6ED6', th: 1 }); }
        st.an = false; st.bad = -1; return s; },
      tap(t, st) { if (st.n >= PT.length) return; const i = +t.slice(1), k = HO[i][0], need = PT[st.n][0]; if (k !== need) { st.bad = i; return { bad: `ช่องนั้นเป็น${GX_FN[k]} แต่เส้นประ${GX_FH2[need]}` }; }
        st.n++; st.an = true; sfx.pop && sfx.pop(st.n + 2); if (st.n === PT.length) st.ready = true; },
      solve(st) { st.n = PT.length; }, key: st => 'h' + HO.findIndex(h => h[0] === PT[st.n][0]),
      steps: [{ ans: cntX, opts: ad1Opts(cntX, 6) }], dots: () => [], doneMsg: () => `เก่งมาก! ${nm}ใช้${GX_FN[X]} ${cntX} รูป` }; },

  /* 266 ทาบของแล้ววาด */
  c9Trace() { const OB = { circle: [['clock', 'นาฬิกา'], ['coin', 'เหรียญ'], ['cookie', 'คุกกี้']], ellipse: [['mirror', 'กระจก'], ['egg', 'ไข่']], tri: [['setsquare', 'ไม้ฉาก'], ['sandwichT', 'แซนด์วิช']], quad: [['cardbook', 'สมุด']] };
    const ks = shuffle(['circle', 'ellipse', 'tri', 'quad']), O = ks.map(k => [...pick(OB[k]), k]), T = pick(O), tk = T[2], px = 160, py = 172;
    const OUT = { circle: gxEll(px, py, 70, 70), ellipse: gxEll(px, py, 52, 80), quad: gxRect(px - 62, py - 82, 124, 164), tri: T[0] === 'setsquare' ? gxPoly([[px - 66, py - 84], [px - 66, py + 80], [px + 74, py + 80]]) : gxPoly([[px - 84, py + 70], [px + 84, py + 70], [px, py - 86]]) }[tk];
    const OX = i => 380 + (i % 2) * 120, OY = i => i < 2 ? 150 : 296;
    return { ready: true, init(st) { st.an = true; },
      ask: st => st.step === 0 ? 'มีคนเอาของมาวางบนกระดาษ แล้ววาดเส้นตามขอบ ได้เส้นนี้ ของชิ้นไหนที่ใช้ทาบ? (แตะในภาพได้)' : `ทาบ${T[1]}แล้ววาดตามขอบ ได้รูปอะไร`,
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: เส้นบนกระดาษ${GX_FH2[tk]} → หาของที่ขอบด้านเรียบเป็นแบบเดียวกัน` : `เส้นบนกระดาษ${GX_FH2[tk]} ของชิ้นไหนมีขอบแบบนี้`) : GX_FH[tk],
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF7EC"/><rect x="330" y="40" width="262" height="290" rx="16" ${txL('tan')}/>` + ad1T(461, 30, 'ของบนโต๊ะ', { s: 14, c: '#A87140', th: 1 });
        s += `<rect x="20" y="20" width="284" height="306" rx="10" fill="#fff" stroke="#DCD6EA" stroke-width="2"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${34 + i * 21} 28 v290" stroke="#EEF3FB" stroke-width="1.2"/>`).join('');
                s += `<path d="${OUT}" fill="none" stroke="#2B2550" stroke-width="3.6" stroke-linejoin="round" pathLength="1"${st.an && st.pc === 0 ? ' class="gx-trace gx-slow"' : ''}/>`;
        if (st.done) s += `<path d="${OUT}" ${txF(['coral', 'sky', 'mint', 'yellow'][ks.indexOf(tk)])} fill-opacity=".55" stroke-linejoin="round" class="tx-pop"/>` + `<g class="tx-pop">${ad1Bubble(162, 50, 150, GX_FN[tk])}</g>`;
        else s += p1Move('p1-bob', `<g transform="translate(${gxN(OUT.match(/M([\d.]+) ([\d.]+)/)[1])} ${gxN(OUT.match(/M([\d.]+) ([\d.]+)/)[2])}) rotate(24)">${txPencil(0, 0, 54)}</g>`, -.2);
        O.forEach(([e, nm], i) => { const x = OX(i), y = OY(i), hot = st.step === 0 && st.help && st.wrong >= 2 && e === T[0];
          s += `<g data-t="o${i}" class="ad1-tap"><rect x="${x - 54}" y="${y - 104}" width="108" height="118" rx="12" fill="${hot ? '#FFF1C9' : 'transparent'}"${hot ? ' class="gx-pulse"' : ''}/>${p1Move('p1-bob', p1Art(e, x, y - 22, 78), -i * .4)}` + ad1T(x, y + 4, nm, { s: 15, th: 1 }) + '</g>'; });
        st.an = false; return s; },
      tap(t, st) { if (st.step !== 0) return 'ข้อนี้ตอบด้วยปุ่มด้านข้างนะ'; return { pick: O[+t.slice(1)][1] }; },
      steps: [{ ans: T[1], opts: O.map(o => o[1]), pick: true }, { ans: GX_FN[tk], opts: GX_FNS }], dots: () => [], doneMsg: () => `ถูกต้อง! ทาบ${T[1]}แล้ววาด ได้${GX_FN[tk]}` }; },

  /* 266 โรงงานหุ่นยนต์ */
  c9Robot() { const cx = 330, hk = pick(['quad', 'circle']), ek = pick(['circle', 'quad']), ak = pick(['tri', 'circle']), rk = pick(['ellipse', 'quad']), lk = pick(['quad', 'ellipse']);
    const PART = { head: hk === 'quad' ? [gxRect(cx - 34, 50, 68, 58)] : [gxEll(cx, 80, 33, 33)], eyes: ek === 'circle' ? [gxEll(cx - 14, 78, 8, 8), gxEll(cx + 14, 78, 8, 8)] : [gxRect(cx - 22, 72, 14, 12), gxRect(cx + 8, 72, 14, 12)],
      ant: ak === 'tri' ? [gxPoly([[cx, 20], [cx + 14, 46], [cx - 14, 46]])] : [gxEll(cx, 34, 12, 12)], arms: rk === 'ellipse' ? [gxEll(cx - 64, 152, 15, 36), gxEll(cx + 64, 152, 15, 36)] : [gxRect(cx - 76, 122, 22, 62), gxRect(cx + 54, 122, 22, 62)],
      legs: lk === 'quad' ? [gxRect(cx - 34, 212, 24, 40), gxRect(cx + 10, 212, 24, 40)] : [gxEll(cx - 22, 232, 13, 21), gxEll(cx + 22, 232, 13, 21)] };
    const G = [['head', 'หัว', hk, 'lilac'], ['eyes', 'ตา', ek, 'sky'], ['ant', 'เสาอากาศ', ak, 'yellow'], ['arms', 'แขน', rk, 'orange'], ['legs', 'ขา', lk, 'mint']], BODY = gxRect(cx - 46, 114, 92, 96);
    const all = [['quad', BODY], ...G.flatMap(([id, , k]) => PART[id].map(d => [k, d]))], CNT = k => all.filter(p => p[0] === k).length;
    const ASK = pick(['quad', 'circle', 'ellipse', 'tri'].filter(k => CNT(k) >= 2)) || 'quad', ans = CNT(ASK);
    const TR = shuffle([['tri', p => gxPoly([[p, 270], [p + 24, 318], [p - 24, 318]])], ['quad', p => gxRect(p - 22, 274, 44, 40)], ['quad', p => gxRect(p - 11, 272, 22, 46)], ['circle', p => gxEll(p, 296, 22, 22)], ['ellipse', p => gxEll(p, 296, 13, 26)], ['ellipse', p => gxEll(p, 296, 28, 14)], ['tri', p => gxPoly([[p - 24, 274], [p + 24, 296], [p - 24, 318]])]]).map((t, i) => [...t, 52 + i * 70]);
    return { ready: false, init(st) { st.k = 0; st.mv = -1; st.bad = -1; },
      ask: st => st.k < G.length ? `ประกอบหุ่นยนต์ให้เหมือนพิมพ์เขียว ต่อไปคือ${G[st.k][1]} — แตะชิ้นส่วนในถาด` : `หุ่นยนต์ตื่นแล้ว! หุ่นยนต์ตัวนี้ใช้${GX_FN[ASK]}กี่รูป`,
      hint: st => st.k < G.length ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดู${G[st.k][1]}ในพิมพ์เขียว (สีเหลือง) — ${GX_FH2[G[st.k][2]]} → ${GX_FN[G[st.k][2]]}` : `ดู${G[st.k][1]}ในพิมพ์เขียว (สีเหลือง): ${GX_FH2[G[st.k][2]]}`) : `${GX_FH[ASK]} นับทุกส่วนรวมทั้งตัวหุ่นยนต์`,
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/>`;
        s += `<rect x="16" y="16" width="190" height="236" rx="12" fill="#3E6FB0"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${30 + i * 20} 24 v220 M24 ${38 + i * 24} h176" stroke="#5F8CC8" stroke-width="1"/>`).join('') + ad1T(111, 40, 'พิมพ์เขียว', { s: 15, c: '#fff', th: 1 });
        const bl = (d, on) => `<path d="${d}" fill="${on ? 'rgba(255,224,122,.6)' : 'none'}" stroke="${on ? '#FFE07A' : '#fff'}" stroke-width="${on ? 4 : 2.6}" stroke-linejoin="round"${on ? ' class="gx-pulse"' : ''}/>`;
        s += `<g transform="translate(111 52) scale(.6) translate(${-cx} -18)">${bl(BODY)}${G.map(([id], i) => PART[id].map(d => bl(d, i === st.k)).join('')).join('')}</g>`;
        const live = st.k >= G.length; let bot = `<path d="${BODY}" ${txF('coral')} stroke-linejoin="round"/><path d="M${cx - 20} 150 h40 M${cx - 20} 166 h40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
        G.forEach(([id, , k, c], i) => { if (i < st.k) { const sh = PART[id].map(d => `<path d="${d}" ${txF(c)} stroke-linejoin="round"/>`).join(''); const w = id === 'arms' && live ? p1Move('p1-sway', sh, -.2) : sh;
            bot += i === st.mv ? `<g class="sx-in" style="--fx:${TR[st.from][2] - cx}px;--fy:120px">${w}</g>` : w; }
          else bot += PART[id].map(d => `<path d="${d}" fill="none" stroke="${i === st.k ? '#F2AE2E' : '#C9C3DD'}" stroke-width="3" stroke-dasharray="7 6" stroke-linejoin="round"${i === st.k ? ' class="gx-pulse"' : ''}/>`).join(''); });
        if (ak === 'circle' && st.k > 2) bot += `<path d="M${cx} 46 v4" stroke="#6F6A8A" stroke-width="3"/>`;
        s += live ? p1Move('p1-bob', bot, -.2) : bot;
        if (live && (st.help || st.done)) all.forEach(([k, d], i) => { if (k === ASK) s += `<path d="${d}" fill="none" stroke="#8E7CF0" stroke-width="4" stroke-linejoin="round"/>`; });
        if (live) s += `<g class="tx-pop">${ad1Bubble(500, 60, 150, 'บี๊บ บี๊บ!')}</g>` + p1Move('p1-bob', p1Art('chick', 520, 236, 70), -.5);
        s += `<rect x="16" y="262" width="568" height="70" rx="14" ${txL('grey')}/>`;
        if (!live) TR.forEach(([k, f, x], i) => { s += `<g data-t="t${i}" class="ad1-tap"><rect x="${x - 32}" y="266" width="64" height="62" fill="transparent"/><path d="${f(x)}" ${txF(i === st.bad ? 'red' : ['mint', 'orange', 'pink', 'yellow', 'sky', 'lilac', 'coral'][i])} stroke-linejoin="round"/></g>`; });
        else s += ad1T(300, 304, 'ประกอบเสร็จแล้ว!', { s: 18, c: '#5E5883', th: 1 });
        st.mv = -1; st.bad = -1; return s; },
      tap(t, st) { if (st.k >= G.length) return; const i = +t.slice(1), k = TR[i][0], need = G[st.k][2]; if (k !== need) { st.bad = i; return { bad: `${G[st.k][1]}ในพิมพ์เขียว${GX_FH2[need]} แต่ชิ้นนั้นเป็น${GX_FN[k]}` }; }
        st.mv = st.k; st.from = i; st.k++; sfx.pop && sfx.pop(st.k + 2); if (st.k === G.length) st.ready = true; },
      solve(st) { st.k = G.length; }, key: st => 't' + TR.findIndex(t => t[0] === G[st.k][2]),
      steps: [{ ans, opts: ad1Opts(ans, 10) }], dots: () => [], doneMs: 1900, doneMsg: () => `เก่งมาก! หุ่นยนต์ใช้${GX_FN[ASK]} ${ans} รูป` }; },

  /* 267 รถไฟขนชุดที่ซ้ำ */
  c9Wagon(_i, _b, _m, r) { const lv = r.lv || 0, u = [3, 2, 4][lv], U = gxUnit(u, pick(lv === 1 ? ['color', 'fruit', 'shape'] : ['shape', 'fruit', 'color', 'mix'])), reps = u === 2 ? 4 : 3, S = Array.from({ length: u * reps }, (_, i) => U[i % u]), N = S.length;
    const X = i => 300 - (N - 1) * 22 + i * 44, ENG = 96;
    return { ready: true, init(st) { st.v = 0; st.go = false; },
      onWrong(v, st) { if (st.step === 0) { st.v = +v; st.go = true; } }, onStep(st) { if (st.step === 1) { st.v = u; st.go = true; } },
      ask: st => st.step === 0 ? 'ขนรูปขึ้นรถไฟ ตู้ละ 1 ชุดที่ซ้ำ ทุกตู้ต้องเหมือนกันหมด — ตู้ละกี่รูปดี?' : 'ทุกตู้เหมือนกันแล้ว! แบบรูปนี้มีชุดที่ซ้ำกันกี่ชุด',
      hint: st => st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ดูรูปแรก แล้วหาว่าแบบรูป “เริ่มใหม่” ตรงไหน — ก่อนเริ่มใหม่มีกี่รูป = 1 ชุด` : 'ตู้ยังไม่เหมือนกัน ลองดูว่าแบบรูปเริ่มซ้ำตรงไหน') : 'นับตู้รถไฟ 1 ตู้ = 1 ชุดที่ซ้ำ',
      draw(st) { let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect y="296" width="600" height="44" fill="#E9E3F3"/>` + `<rect x="14" y="52" width="572" height="62" rx="12" ${txL('tan')}/>` + ad1T(300, 38, 'ชานชาลา', { s: 14, c: '#A87140', th: 1 });
        const load = st.v > 0, ok = st.v === u;
        S.forEach((t, i) => { s += load ? `<circle cx="${X(i)}" cy="83" r="16" fill="none" stroke="#D8C9AE" stroke-width="2" stroke-dasharray="5 4"/>` : p1Move('p1-bob', gxTok(t, X(i), 83, 34), -((i * 3) % 7) * .3); });
        if (ok) s += `<path d="M${X(0) - 20} 124 v8 h${(u - 1) * 44 + 40} v-8" fill="none" stroke="#8E7CF0" stroke-width="3"/>` + ad1T(X(0) + (u - 1) * 22, 150, 'ชุดที่ซ้ำ', { s: 14, c: '#8E7CF0', th: 1 });
        s += `<path d="M6 292 H594" stroke="#8C6A45" stroke-width="5"/>` + Array.from({ length: 20 }, (_, i) => `<rect x="${10 + i * 30}" y="292" width="16" height="6" fill="#B08A60"/>`).join('');
        const eng = `<g transform="translate(${600 - ENG - 6} 196)"><rect x="0" y="16" width="${ENG}" height="58" rx="10" ${txF('coral')}/><rect x="52" y="-12" width="40" height="36" rx="6" ${txF('red')}/><rect x="60" y="-4" width="24" height="16" rx="3" fill="#fff"/><rect x="12" y="-6" width="16" height="24" ${txF('grey')}/>${txWheel(24, 82, 11)}${txWheel(74, 82, 11)}</g>`;
        if (!load) { s += `<rect x="40" y="212" width="400" height="58" rx="10" fill="none" stroke="#C9C3DD" stroke-width="2.4" stroke-dasharray="8 6"/>` + ad1T(240, 248, 'ตู้รถไฟรอขนของ — ตู้ละกี่รูป?', { s: 16, c: '#9C97B6', th: 1 }) + p1Move('p1-bob', eng, -.2); return s; }
        const v = st.v, nW = Math.ceil(N / v), avail = 600 - ENG - 20, slot = Math.min(34, (avail / nW - 22) / v), ww = v * slot + 14, gap = Math.max(4, (avail - nW * ww) / nW), sig = j => S.slice(j * v, j * v + v).map(gxTokKey).join('|');
        for (let j = 0; j < nW; j++) { const x0 = 8 + j * (ww + gap), full = (j + 1) * v <= N, same = full && sig(j) === sig(0), col = ['sky', 'mint', 'lilac', 'yellow', 'pink', 'orange'][j % 6];
          s += `<rect x="${gxN(x0)}" y="212" width="${gxN(ww)}" height="58" rx="9" ${txL(col)}/>` + txWheel(x0 + ww * .25, 278, 9) + txWheel(x0 + ww * .75, 278, 9) + `<path d="M${gxN(x0 + ww)} 252 h${gxN(gap)}" stroke="#6F6A8A" stroke-width="4"/>`;
          for (let q = 0; q < v && j * v + q < N; q++) { const i = j * v + q, x = x0 + 7 + slot * (q + .5), a = gxTok(S[i], x, 240, slot - 4); s += st.go ? `<g class="sx-in" style="--fx:${gxN(X(i) - x)}px;--fy:-157px">${a}</g>` : a; }
          s += same && ok ? gxOK(x0 + ww - 4, 208, 10) : !same ? gxNO(x0 + ww - 4, 208, 10) : ''; }
        s += eng; if (!ok) s += ad1T(300, 186, `ตู้ละ ${v} รูป: ตู้ไม่เหมือนกัน ✗`, { s: 15, c: '#E04D5E', th: 1 }); else if (st.step >= 1 && st.help) for (let j = 0; j < reps; j++) s += txTag(8 + j * (ww + gap) + ww / 2, 200, j + 1);
        st.go = false; return s; },
      steps: [{ ans: u, opts: [2, 3, 4] }, { ans: reps, opts: [2, 3, 4, 5] }], dots: () => [], doneMs: 1900, doneMsg: () => `ถูกต้อง! ชุดที่ซ้ำมี ${u} รูป ซ้ำกัน ${reps} ชุด` }; },

  /* 268 ธงประดับงานวัด */
  c9Flags(_i, _b, _m, r) { const lv = r.lv || 0, u = [3, 2, 4][lv], CO = shuffle(['coral', 'sky', 'yellow', 'mint', 'lilac']);
    const TPL = pick({ 2: ['AB'], 3: ['AAB', 'ABB', 'ABC'], 4: ['AABB', 'ABCC', 'AABC', 'ABAC'] }[u]), L = [...new Set(TPL)], TK = shuffle([{ s: 'tdn', c: CO[0] }, { s: 'sq', c: CO[1] }, { s: 'tdn', c: CO[2] }, { s: 'sq', c: CO[0] }, { s: 'tdn', c: CO[1] }]).slice(0, L.length);
    if (new Set(TK.map(t => t.s)).size === 1 && u > 2) TK[0] = { s: TK[0].s === 'sq' ? 'tdn' : 'sq', c: CO[3] };
    const UN = [...TPL].map(l => TK[L.indexOf(l)]), N = u === 2 ? 10 : 12, S = Array.from({ length: N }, (_, i) => UN[i % u]), gN = lv === 2 ? 3 : 2;
    const GP = shuffle(Array.from({ length: N - u }, (_, i) => i + u)).slice(0, gN).sort((a, b) => a - b), key = gxTokKey;
    const SP = (() => { const need = [...new Set(GP.map(i => key(S[i])))].map(k => S.find(t => key(t) === k)), pool = shuffle([{ s: 'tdn', c: CO[0] }, { s: 'sq', c: CO[0] }, { s: 'tdn', c: CO[1] }, { s: 'sq', c: CO[1] }, { s: 'tdn', c: CO[2] }, { s: 'sq', c: CO[2] }, { s: 'tdn', c: CO[3] }]);
      const out = [...need]; pool.forEach(t => { if (out.length < 5 && !out.some(o => key(o) === key(t))) out.push(t); }); return shuffle(out); })();
    const FX = i => 20 + 560 * (i + .5) / N, FY = i => { const t = (i + .5) / N; return 46 + 200 * t * (1 - t) * .9; };
    const flag = (t, x, y, z = 1) => t.s === 'tdn' ? `<path d="${gxPoly([[x - 19 * z, y], [x + 19 * z, y], [x, y + 42 * z]])}" ${txF(t.c)} stroke-linejoin="round"/>` : `<rect x="${gxN(x - 17 * z)}" y="${gxN(y)}" width="${gxN(34 * z)}" height="${gxN(34 * z)}" rx="2" ${txF(t.c)}/>`;
    return { ready: false, init(st) { st.g = 0; st.last = -1; st.bad = -1; },
      ask: st => st.g < gN ? `ลมพัดธงหลุดไป ${gN} ผืน! แตะธงในตะกร้า เติมช่อง ? ที่กะพริบให้แบบรูปซ้ำถูกต้อง` : 'ธงครบแล้ว! ชุดที่ซ้ำมีธงกี่ผืน',
      hint: st => st.g < gN ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: แบบรูปซ้ำทุก ${u} ผืน — ธงช่องนี้ต้องเหมือนธงที่อยู่ก่อนหน้า ${u} ผืน (มีลูกศรชี้)` : 'ดูชุดที่ซ้ำจากธงด้านซ้าย ธงช่องนี้ต้องเป็นรูปร่างและสีแบบไหน') : 'หาว่าแบบรูปเริ่มซ้ำตรงไหน ก่อนเริ่มซ้ำมีธงกี่ผืน',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF3E2"/><rect y="284" width="600" height="56" fill="#EFE2CC"/>`;
        s += `<path d="M48 168 h120 l-14 -34 h-92 z" ${txL('pink')}/><rect x="60" y="168" width="96" height="64" ${txF('white')}/><path d="M76 168 v64 M140 168 v64" stroke="#E9E4F2" stroke-width="2"/>` + `<path d="M432 168 h120 l-14 -34 h-92 z" ${txL('mint')}/><rect x="444" y="168" width="96" height="64" ${txF('white')}/>` + p1Move('p1-bob', p1Art('rabbit', 236, 286, 64), -.3) + p1Move('p1-bob', p1Art('cat', 380, 286, 60), -1.1);
        s += `<rect x="12" y="30" width="10" height="254" rx="3" ${txF('tan')}/><rect x="578" y="30" width="10" height="254" rx="3" ${txF('tan')}/><path d="M17 40 Q300 ${46 + 200 * .25 * .9 * 2 - 6} 583 40" fill="none" stroke="#8C6A45" stroke-width="2.4"/>`;
        S.forEach((t, i) => { const x = FX(i), y = FY(i), gi = GP.indexOf(i);
          if (gi < 0 || gi < st.g) { const f = flag(t, x, y); s += gi >= 0 && gi === st.last ? `<g class="tx-pop">${f}</g>` : p1Move('p1-sway', f, -((i * 5) % 9) * .25); return; }
          if (st.pc === 0) s += `<g class="fv-away">${flag(t, x, y)}</g>`;
          const on = gi === st.g; s += `<rect x="${gxN(x - 22)}" y="${gxN(y - 2)}" width="44" height="48" rx="8" fill="${on ? '#FFF1C9' : '#FFFDF8'}" stroke="${on ? '#F2AE2E' : '#C9C3DD'}" stroke-width="2.4" stroke-dasharray="6 5"${on ? ' class="gx-pulse"' : ''}/>` + ad1T(x, y + 30, '?', { s: 22, c: on ? '#F2AE2E' : '#B7AFCD' });
          if (on && st.help && st.wrong >= 2) { const j = i - u, x2 = FX(j), y2 = FY(j); s += `<path d="M${gxN(x - 6)} ${gxN(y + 52)} Q${gxN((x + x2) / 2)} ${gxN(Math.max(y, y2) + 96)} ${gxN(x2 + 4)} ${gxN(y2 + 50)}" fill="none" stroke="#8E7CF0" stroke-width="3" stroke-dasharray="6 5"/><circle cx="${gxN(x2 + 4)}" cy="${gxN(y2 + 50)}" r="4" fill="#8E7CF0"/>` + `<rect x="${gxN(x2 - 22)}" y="${gxN(y2 - 2)}" width="44" height="48" rx="8" fill="none" stroke="#8E7CF0" stroke-width="3"/>`; } });
        if (st.g >= gN && st.ready && (st.help || st.done)) s += `<path d="M${gxN(FX(0) - 20)} ${gxN(FY(0) - 10)} h${gxN(FX(u - 1) - FX(0) + 40)}" stroke="#8E7CF0" stroke-width="4" stroke-linecap="round"/>` + ad1T((FX(0) + FX(u - 1)) / 2, FY(0) - 18, 'ชุดที่ซ้ำ', { s: 13, c: '#8E7CF0', th: 1 });
        s += `<path d="M300 236 h272 l-16 62 h-240 z" ${txL('tan')}/>` + ad1T(436, 230, 'ตะกร้าธงสำรอง', { s: 14, c: '#A87140', th: 1 });
        SP.forEach((t, j) => { const x = 334 + j * 52; s += `<g data-t="s${j}" class="ad1-tap"><rect x="${x - 25}" y="240" width="50" height="56" fill="transparent"/>${j === st.bad ? `<rect x="${x - 23}" y="242" width="46" height="50" rx="8" fill="#FDE4E7"/>` : ''}${flag(t, x, 248, .95)}</g>`; });
        st.last = -1; st.bad = -1; return s; },
      tap(t, st) { if (st.g >= gN) return; const j = +t.slice(1), want = S[GP[st.g]]; if (key(SP[j]) !== key(want)) { st.bad = j; return { bad: `ธงผืนนั้นไม่เข้าชุด — ดูธงที่อยู่ก่อนหน้า ${u} ผืน ต้องเหมือนกันทั้งรูปร่างและสี` }; }
        st.last = GP[st.g]; st.g++; sfx.pop && sfx.pop(st.g + 3); if (st.g === gN) st.ready = true; },
      solve(st) { st.g = gN; }, key: st => 's' + SP.findIndex(t => key(t) === key(S[GP[st.g]])),
      steps: [{ ans: u, opts: [2, 3, 4, 5] }], dots: () => [], doneMs: 1900, doneMsg: () => `สวยงาม! ชุดที่ซ้ำมีธง ${u} ผืน` }; }
});
