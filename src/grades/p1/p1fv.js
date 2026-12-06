/* =========================================================
   v358 (ผู้ใช้ขอ “จัดทำเลย” จากภาพตัวอย่าง 9 เกม): แบบฝึกหัดเสริม ป.1 บทที่ 5 การบวกลบจำนวนนับไม่เกิน 20 (ด่าน 211–219)
   โครง Q.addPlay (p1ax.js) + ภาพ ART ของเกมหลัก (p1Art) + ตัวช่วยของ p1tx.js (txF txL txTag txBtn txOpts txWheel) · ผลลัพธ์และตัวตั้งไม่เกิน 20 · สุ่มใหม่ทุกครั้ง
   211 c5Piggy กระปุกออมสิน (แตะถุงที่มากกว่าก่อน แล้วหยอดเหรียญนับต่อ · บวกเลขเท่ากัน · บวกสามจำนวน)
   212 c5Lift ลิฟต์ตึก 20 ชั้น (เส้นจำนวนแนวตั้ง กด ▲ ทีละชั้น + แบบแนวตั้ง)      213 c5Bus รถบัส 2 คัน คันละ 10 ที่ (ย้ายให้ครบสิบ)
   214 c5Cupcake ขีดฆ่าคัพเค้กที่กิน → นับที่เหลือ → ประโยคสัญลักษณ์                215 c5Ball ลูกบอลกลิ้งถอยหลังบนเส้นจำนวน (ลบสามจำนวน = กลิ้ง 2 ช่วง)
   216 c5Turtle เต่าคลานนับต่อจากตัวลบไปถึงตัวตั้ง                                   217 c5Scale ตาชั่งสมดุล หาตัวไม่ทราบค่า (ตอบผิด → ตาชั่งเอียงบอกว่ามาก/น้อยไป)
   218 c5Market ตลาดน้ำ (แตะข้อมูลที่ใช้ ระวังข้อมูลเกิน → เลือกประโยค → ตอบ)       219 c5Story นักแต่งโจทย์ (เลือกการ์ดเรื่อง 3 ตอนให้ตรงกับประโยค แล้วภาพเล่นตามเรื่อง)
   ไฟล์นี้อยู่หลัง p1tx.js ก่อน app/lessons.js
   ========================================================= */
const fvSent = (x, y, parts, o) => sxSent(x, y, parts, o);
const fvV = (x, y, a, op, b, q = '?') => `<rect x="${x - 46}" y="${y}" width="92" height="118" rx="14" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(x + 26, y + 34, a, { s: 28, a: 'end' }) + ad1T(x - 30, y + 66, op, { s: 26, a: 'start', c: '#7E6ED6' }) + ad1T(x + 26, y + 66, b, { s: 28, a: 'end' }) + `<line x1="${x - 32}" y1="${y + 78}" x2="${x + 32}" y2="${y + 78}" stroke="#5E5883" stroke-width="2.6"/>` + ad1T(x + 26, y + 108, q, { s: 28, a: 'end', c: q === '?' ? '#E04D5E' : '#1E9C70' });
const fvOpts = (ans, lo = 0, hi = 20) => txOpts(ans, lo, hi);
const fvBag = (x, y, n, done, on) => `<path d="M${x - 38} ${y} q-8 -52 20 -64 l-8 -12 h52 l-8 12 q28 12 20 64 z" fill="${done ? '#F7F5FB' : 'url(#l-tan)'}" stroke="${done ? '#C9C3DD' : on ? '#2FBF8C' : PAL.tan[3]}" stroke-width="${on ? 3.4 : 2}"${done ? ' stroke-dasharray="6 5"' : ''}/>` + `<rect x="${x - 24}" y="${y - 80}" width="48" height="9" rx="4" ${txL(done ? 'grey' : 'red')}/>` + ad1T(x, y - 20, n, { s: 30, c: done ? '#B6B0CC' : '#2B2550' }) + ad1T(x, y + 22, `${n} เหรียญ`, { s: 15, c: '#A87140', th: 1 });
function fvPiggy(x, y, v, hop) {
  return `<g class="${hop ? 'fv-hop' : ''}"><g transform="translate(${x} ${y})"><ellipse cx="0" cy="76" rx="84" ry="8" fill="#2B2550" opacity=".1"/>` + [-50, -18, 22, 52].map(dx => `<rect x="${dx - 9}" y="40" width="18" height="34" rx="7" ${txL('pink')}/>`).join('') +
    `<ellipse cx="0" cy="8" rx="96" ry="70" ${txF('pink')}/><path d="M-44 -54 l-12 -30 l30 14 z" ${txF('pink')} stroke-linejoin="round"/><path d="M30 -58 l8 -30 l18 26 z" ${txF('pink')} stroke-linejoin="round"/>` +
    `<ellipse cx="-30" cy="-30" rx="24" ry="12" transform="rotate(-25 -30 -30)" fill="#fff" opacity=".5"/><rect x="-22" y="-62" width="44" height="9" rx="4.5" fill="#D16A86"/>` +
    `<ellipse cx="86" cy="12" rx="22" ry="26" ${txF('pink')}/><ellipse cx="80" cy="6" rx="3" ry="5" fill="#D16A86"/><ellipse cx="92" cy="18" rx="3" ry="5" fill="#D16A86"/><g class="p1-blink" style="--dl:-1.1s"><circle cx="58" cy="-14" r="5" fill="#2B2550"/></g><ellipse cx="50" cy="8" rx="9" ry="5" fill="#FF8FA3" opacity=".55"/>` +
    `<circle cx="-6" cy="16" r="30" fill="#FFFDF8" stroke="#D16A86" stroke-width="2.4"/>` + ad1T(-6, 28, v, { s: 32 }) + '</g></g>';
}
function fvBus(x, y, k, seats, lab, fly) {
  let s = `<rect x="${x}" y="${y}" width="250" height="122" rx="22" ${txL(k)}/><rect x="${x + 14}" y="${y + 104}" width="222" height="8" rx="4" fill="#fff" opacity=".5"/>` + txWheel(x + 52, y + 124, 15) + txWheel(x + 198, y + 124, 15) + ad1T(x + 125, y - 10, lab, { s: 16, c: '#7E6ED6', th: 1 });
  for (let i = 0; i < 10; i++) { const cx = x + 18 + (i % 5) * 44, cy = y + 14 + Math.floor(i / 5) * 46; s += `<rect x="${cx}" y="${cy}" width="40" height="40" rx="8" fill="#DCEBFF" stroke="${PAL[k][3]}" stroke-width="1.4"/>`;
    const o = seats[i]; if (!o) continue; const c = p1Art('chick', cx + 20, cy + 40, 38);
    s += o.t ? `<g data-t="${o.t}" class="ad1-tap"><rect x="${cx}" y="${cy}" width="40" height="40" fill="transparent"/>${c}</g>` : fly === i ? `<g class="sx-fly" style="--fx:${o.fx}px;--fy:0px">${c}</g>` : c; }
  return s;
}
const fvNL = (x0, x1, y, lo, hi, hl = {}) => { const X = v => x0 + (v - lo) * (x1 - x0) / (hi - lo); return [X, `<line x1="${x0 - 12}" y1="${y}" x2="${x1 + 12}" y2="${y}" stroke="#5E5883" stroke-width="3" stroke-linecap="round"/>` + range(lo, hi).map(v => `<line x1="${X(v)}" y1="${y - 7}" x2="${X(v)}" y2="${y + 7}" stroke="#5E5883" stroke-width="2"/>` + ad1T(X(v), y + 27, v, { s: hi - lo > 12 ? 14 : 17, c: hl[v] || '#2B2550' })).join('')]; };
const fvArc = (x1, x2, y, c, h = 24) => `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - h} ${x2} ${y}" stroke="${c}" stroke-width="2.6" fill="none" stroke-dasharray="5 4"/><path d="M${x2} ${y} l${x2 < x1 ? 7 : -7} -7" stroke="${c}" stroke-width="2.6" fill="none"/>`;
const FV1_WHO = ['ป้าแดง', 'ลุงมี', 'ยายพร', 'น้าสม', 'ป้าบุญ'], FV1_FRUIT = [['mango', 'มะม่วง', 'ผล'], ['mangosteen', 'มังคุด', 'ผล'], ['rambutan', 'เงาะ', 'ผล'], ['coconut', 'มะพร้าว', 'ลูก'], ['pineapple', 'สับปะรด', 'ลูก']];

Object.assign(AD1_GEN, {
  c5Piggy: i => { if (i === 2) { const d = rnd(6, 10); return [d, d, 1]; } if (i === 3) { const a = rnd(4, 8), b = rnd(2, Math.min(6, 15 - a)); return [a, b, 2]; } let a, b; do { a = rnd(3, 10); b = rnd(3, 10); } while (a === b || a + b < 11 || a + b > 20); return [a, b, 0]; },
  c5Lift: i => { const b = rnd(3, 7), a = rnd(i < 2 ? 3 : 8, 20 - b); return [a, b, 0]; },
  c5Bus: () => { const a = rnd(6, 9), b = rnd(11 - a, 9); return [a, b, 0]; },
  c5Cupcake: () => { const a = rnd(11, 18), b = rnd(3, Math.min(9, a - 3)); return [a, b, 0]; },
  c5Ball: i => { const lv = i % 2; if (lv) { const a = rnd(12, 20), b = rnd(2, 5), c = rnd(2, Math.min(5, a - b - 2)); return [a, b * 10 + c, 1]; } const a = rnd(11, 20), b = rnd(3, 7); return [a, b, 0]; },
  c5Turtle: () => { const a = rnd(11, 20), d = rnd(2, 6); return [a, a - d, 0]; },
  c5Scale: i => { const lv = i % 3, x = rnd(2, 9); return lv === 0 ? [rnd(3, 20 - x), x, 0] : lv === 1 ? [rnd(Math.max(11, x + 2), 20), x, 1] : [rnd(3, 20 - x), x, 2]; },
  c5Market: i => { const lv = i % 2, a = lv ? rnd(6, 12) : rnd(11, 20), b = lv ? rnd(3, Math.min(8, 20 - a)) : rnd(3, Math.min(9, a - 2)); return [a, b, lv]; },
  c5Story: i => { const lv = i === 1 ? 1 : 0; let a, b; do { if (lv) { a = rnd(6, 12); b = rnd(2, Math.min(6, 18 - a)); } else { a = rnd(11, 18); b = rnd(3, Math.min(8, a - 3)); } } while (a === b || (!lv && a === 2 * b)); return [a, b, lv]; }
});

Object.assign(AD1_GAMES, {
  /* 211 บวกโดยนับต่อ: กระปุกออมสิน */
  c5Piggy(a, b, _m, r) { const lv = r.lv || 0, c = lv === 2 ? rnd(2, Math.min(5, 20 - a - b)) : 0, V = lv === 2 ? shuffle([a, b, c]) : Math.random() < .5 ? [a, b] : [b, a], sum = a + b + c;
    const BX = V.length === 3 ? [60, 150, 540] : [96, 504], big = V.indexOf(Math.max(...V)), coin = (k, i) => [BX[k] + ((i % 3) - 1) * 30, 292 - Math.floor(i / 3) * 30];
    return { ready: false, init(st) { st.open = -1; st.got = []; st.last = null; },
      ask: st => st.ready ? (V.length === 3 ? `${V.join(' + ')} = ?` : `${V[big]} + ${V[1 - big]} = ?`) + ' กระปุกมีกี่เหรียญ' : st.open < 0 ? `ถุงมี ${V.join(' , ')} เหรียญ แตะถุงที่มากที่สุดก่อน${lv === 1 ? ' (ถุงเท่ากัน เลือกถุงไหนก็ได้)' : ''}` : `กระปุกมี ${V[st.open]} เหรียญแล้ว แตะเหรียญที่เหลือทีละเหรียญ นับต่อ`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: เริ่มที่ ${V[big]} → นับต่อทีละเหรียญ ${range(V[big] + 1, Math.min(sum, V[big] + 3)).join(' ')} … จนครบ` : 'เริ่มจากจำนวนที่มากที่สุด แล้วนับต่อทีละ 1',
      draw(st) { const base = st.open < 0 ? 0 : V[st.open], now = base + st.got.length;
        let s = p1Sky({ ground: 268, gc: '#F3E6C8', gc2: '#EBDDB9' }) + fvPiggy(300, 168, st.open < 0 ? 0 : now, st.done);
        V.forEach((v, k) => { if (k === st.open) { s += fvBag(BX[k], 292, v, true); return; }
          if (st.open < 0) { s += `<g data-t="b${k}" class="ad1-tap${st.help && k === big ? ' sx-pulse' : ''}"><rect x="${BX[k] - 44}" y="200" width="88" height="120" fill="transparent"/>${p1Move('p1-bob', fvBag(BX[k], 292, v), -k)}</g>`; return; }
          for (let i = 0; i < v; i++) { if (st.got.includes(k + ':' + i)) continue; const [x, y] = coin(k, i); s += `<g data-t="c${k}:${i}" class="ad1-tap"><rect x="${x - 15}" y="${y - 30}" width="30" height="30" fill="transparent"/>${p1Art('coin', x, y, 32)}</g>`; } });
        if (st.last) { const [k, i] = st.last.split(':').map(Number), [x, y] = coin(k, i); s += `<g class="sx-fly" style="--fx:${x - 300}px;--fy:${y - 112}px">${p1Art('coin', 300, 112, 32)}</g>` + txTag(334, 92, now, '#F2AE2E'); }
        if (st.open >= 0) s += ad1Bubble(300, 32, 250, st.done || st.ready ? (V.length === 3 ? V.join(' + ') : `${V[st.open]} + ${V[1 - st.open]}`) + ` = ${st.done ? sum : '?'}` : `เริ่มที่ ${V[st.open]} แล้วนับต่อ`);
        return s; },
      tap(t, st) { if (st.ready) return; st.last = null;
        if (t[0] === 'b') { const k = +t.slice(1); if (V[k] < V[big]) return 'เริ่มจากถุงที่มีมากที่สุด จะนับต่อได้เร็วกว่า'; st.open = k; sfx.pop && sfx.pop(4); return; }
        const id = t.slice(1); if (st.got.includes(id)) return; st.got.push(id); st.last = id; sfx.pop && sfx.pop(Math.min(st.got.length, 9)); if (st.got.length === sum - V[st.open]) st.ready = true; },
      solve(st) { st.open = big; st.got = []; V.forEach((v, k) => { if (k !== big) for (let i = 0; i < v; i++) st.got.push(k + ':' + i); }); st.last = null; },
      steps: [{ ans: sum, opts: fvOpts(sum, 2) }], dots: () => [], doneMsg: () => `ถูกต้อง! เริ่มที่ ${V[big]} นับต่อได้ ${sum} เหรียญ` }; },

  /* 212 บวกด้วยเส้นจำนวน: ลิฟต์ตึก 20 ชั้น */
  c5Lift(a, b) { const Y = f => 318 - f * 14.2, s0 = a + b, who = pick(['กระต่าย', 'ลูกไก่', 'แมว']), art = { 'กระต่าย': 'rabbit', 'ลูกไก่': 'chick', 'แมว': 'cat' }[who];
    return { ready: false, init(st) { st.k = 0; st.mv = false; },
      ask: st => st.ready ? `${a} + ${b} = ? ${who}ถึงชั้นไหน` : `${who}อยู่ชั้น ${a} ขึ้นลิฟต์ไปอีก ${b} ชั้น กด ▲ ทีละชั้น`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: เริ่มที่ชั้น ${a} → ขึ้นทีละ 1 ชั้น ${b} ครั้ง → ดูเลขชั้นที่ลิฟต์หยุด` : 'ดูเลขชั้นข้างตึก ลิฟต์หยุดที่ชั้นไหน',
      draw(st) { const f = a + st.k; let s = `<rect width="600" height="340" fill="#EAF4FF"/>` + p1Move('p1-drift', `<ellipse cx="490" cy="300" rx="44" ry="14" fill="#fff"/><ellipse cx="470" cy="290" rx="22" ry="12" fill="#fff"/>`, -2.5);
        s += `<rect x="150" y="12" width="56" height="324" rx="10" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/><rect x="206" y="12" width="140" height="324" rx="10" ${txL('lilac')}/><rect x="226" y="18" width="38" height="314" rx="4" fill="#5A45A6" opacity=".25"/>`;
        for (let v = 0; v <= 20; v++) { const y = Y(v); s += `<line x1="206" y1="${y}" x2="226" y2="${y}" stroke="#fff" stroke-width="1.6" opacity=".8"/>` + ad1T(194, y + 5, v, { s: 13, c: v === a ? '#E04D5E' : (st.done || st.help) && v === s0 ? '#1E9C70' : '#2B2550', a: 'end' }); if (v && v % 2 === 0) s += `<rect x="276" y="${y - 6}" width="18" height="12" rx="3" fill="#FFF3B0" opacity=".9"/><rect x="304" y="${y - 6}" width="18" height="12" rx="3" fill="#FFF3B0" opacity=".9"/>`; }
        for (let v = a; v < f; v++) s += `<path d="M268 ${Y(v)} q14 -7 0 -14" stroke="#E04D5E" stroke-width="2.4" fill="none"/>` + ad1T(286, Y(v) - 3, '+1', { s: 11, c: '#E04D5E' });
        const car = `<rect x="228" y="${Y(f) - 26}" width="34" height="30" rx="5" fill="#FFFDF8" stroke="#7E6ED6" stroke-width="2"/>${p1Art(art, 245, Y(f) + 2, 30)}`;
        s += st.mv ? `<g class="fv-rise">${car}</g>` : car; st.mv = false;
        s += `<rect x="374" y="96" width="92" height="150" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/><rect x="390" y="110" width="60" height="34" rx="8" fill="#2B2550"/>` + ad1T(420, 134, st.ready || st.done ? (st.done ? f : '?') : f, { s: 22, c: '#7DF0B5' }) +
          `<g data-t="up" class="ad1-tap${st.ready ? '' : ' sx-pulse'}"><circle cx="420" cy="184" r="26" ${txF(st.ready ? 'grey' : 'mint')}/>` + ad1T(420, 193, '▲', { s: 22, c: '#fff' }) + '</g>' + ad1T(420, 234, `ขึ้นแล้ว ${st.k} ชั้น`, { s: 13, c: '#5E5883', th: 1 });
        s += fvV(536, 110, a, '+', b, st.done ? s0 : '?'); return s; },
      tap(t, st) { if (t !== 'up') return; if (st.ready) return `ขึ้นครบ ${b} ชั้นแล้ว ตอบได้เลย`; st.k++; st.mv = true; sfx.pop && sfx.pop(Math.min(st.k, 9)); if (st.k === b) st.ready = true; },
      solve(st) { st.k = b; }, steps: [{ ans: s0, opts: fvOpts(s0, 4) }], dots: () => [], doneMsg: () => `ถูกต้อง! ชั้น ${a} ขึ้นไปอีก ${b} ชั้น ถึงชั้น ${s0} · ${a} + ${b} = ${s0}` }; },

  /* 213 ทำให้ครบสิบ: รถบัส 2 คัน คันละ 10 ที่ */
  c5Bus(a, b) { const s0 = a + b, need = 10 - a;
    return { ready: false, init(st) { st.mv = []; st.fly = -1; },
      ask: st => !st.ready ? `คันแรกมีลูกไก่ ${a} ตัว คันที่สองมี ${b} ตัว แตะย้ายลูกไก่จากคันที่สองไปนั่งคันแรกให้เต็ม 10 ที่` : st.step === 0 ? 'คันแรกเต็ม 10 ตัว คันที่สองเหลือกี่ตัว' : `${a} + ${b} = ?`,
      hint: st => !st.ready ? `คันแรกยังว่าง ${10 - a} ที่` : st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: คันที่สองมี ${b} ย้ายไป ${need} → นับที่เหลือในคันที่สอง` : 'นับลูกไก่ที่ยังอยู่ในคันที่สอง') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${a} + ${b} = 10 + ${s0 - 10} = ?` : `10 กับ ${s0 - 10} รวมเป็นเท่าไร`),
      draw(st) { const s1 = [], s2 = []; for (let i = 0; i < 10; i++) { s1.push(i < a + st.mv.length ? {} : null); s2.push(i < b && !st.mv.includes(i) ? (st.ready ? {} : { t: 'k' + i }) : null); }
        const fx = st.fly >= 0 ? (() => { const j = st.mv.indexOf(st.fly), dst = a + j, src = st.fly; return { i: dst, fx: (326 + 18 + (src % 5) * 44) - (24 + 18 + (dst % 5) * 44) }; })() : null; if (fx) s1[fx.i] = { fx: fx.fx };
        let s = p1Sky({ ground: 300, gc: '#D7D3E4', gc2: '#CFCAE0' }) + fvBus(24, 116, 'yellow', s1, 'คันแรก (10 ที่)', fx ? fx.i : -1) + fvBus(326, 116, 'sky', s2, 'คันที่สอง (10 ที่)');
        s += `<path d="M360 108 Q300 66 236 108" stroke="#7E6ED6" stroke-width="3" fill="none" stroke-dasharray="7 6"/><path d="M236 108 l10 -2 l-4 -9" stroke="#7E6ED6" stroke-width="3" fill="none"/>`;
        s += ad1Bubble(300, 34, 320, !st.ready ? `${a} + ${b} = 10 + ? = ?` : st.step === 0 ? `${a} + ${b} = 10 + ? = ?` : `${a} + ${b} = 10 + ${s0 - 10} = ${st.done ? s0 : '?'}`);
        if (st.help && st.ready && st.step === 0) s2.forEach((o, i) => { if (o) s += txTag(326 + 38 + (i % 5) * 44, 116 + 10 + Math.floor(i / 5) * 46, s2.slice(0, i + 1).filter(Boolean).length); });
        st.fly = -1; return s; },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1); if (st.mv.includes(i)) return; if (st.mv.length >= need) return 'คันแรกเต็มแล้ว'; st.mv.push(i); st.fly = i; sfx.pop && sfx.pop(Math.min(a + st.mv.length, 9)); if (st.mv.length === need) st.ready = true; },
      solve(st) { st.mv = range(0, need - 1); }, steps: [{ ans: s0 - 10, opts: ad1Opts(s0 - 10) }, { ans: s0, opts: fvOpts(s0, 2) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${a} + ${b} = 10 + ${s0 - 10} = ${s0}` }; },

  /* 214 ลบโดยวาดรูป: ร้านคัพเค้ก ขีดฆ่าชิ้นที่กิน */
  c5Cupcake(a, b) { const c = a - b, P = i => [74 + (i % 5) * 64, 150 + Math.floor(i / 5) * 52], wrongS = [a + b <= 20 ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${c - 1}`, `${a} − ${b} = ${c + 1}`];
    return { ready: false, init(st) { st.x = []; },
      ask: st => !st.ready ? `มีคัพเค้ก ${a} ชิ้น แมวกินไป ${b} ชิ้น แตะขีดฆ่าชิ้นที่กินไป` : st.step === 0 ? 'เหลือคัพเค้กกี่ชิ้น' : 'ประโยคสัญลักษณ์ข้อไหนตรงกับภาพ',
      hint: st => !st.ready ? `ขีดฆ่าให้ครบ ${b} ชิ้น` : st.step === 0 ? (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ชิ้นที่ไม่ถูกขีดฆ่า นับทีละชิ้น` : 'นับชิ้นที่ยังไม่ถูกขีดฆ่า') : 'มีอยู่ก่อน ลบด้วยที่กินไป ได้ที่เหลือ',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF4F6"/><rect width="600" height="44" fill="#FFE0E7"/>` + range(0, 7).map(i => `<path d="M${i * 90 - 10} 44 q45 30 90 0" fill="#FFB3C4"/>`).join('') + `<rect x="34" y="92" width="340" height="232" rx="18" ${txL('white')}/>`;
        for (let i = 0; i < a; i++) { const [x, y] = P(i), on = st.x.includes(i), cut = on ? `<path d="M${x - 18} ${y - 42} L${x + 18} ${y - 4} M${x + 18} ${y - 42} L${x - 18} ${y - 4}" stroke="#7E6ED6" stroke-width="4.5" stroke-linecap="round" class="${st.last === i ? 'sx-draw' : ''}"/>` : '';
          s += `<g data-t="u${i}" class="ad1-tap"><rect x="${x - 26}" y="${y - 48}" width="52" height="50" fill="transparent"/>${p1Art('cupcake', x, y, 48)}${cut}</g>`; }
        s += p1Move('p1-bob', p1Art('cat', 486, 252, 106), -.7) + ad1Bubble(486, 130, 180, `ขอกิน ${b} ชิ้นนะ`) + ad1T(486, 292, `ขีดแล้ว ${st.x.length} / ${b}`, { s: 16, c: '#7E6ED6', th: 1 }) + fvSent(204, 62, [a, '−', b, '=', st.done ? c : '?']);
        st.last = -1; return s; },
      tap(t, st) { if (st.ready) return; const i = +t.slice(1), at = st.x.indexOf(i); if (at >= 0) { st.x.splice(at, 1); return; } if (st.x.length >= b) return `แมวกินแค่ ${b} ชิ้น`; st.x.push(i); st.last = i; sfx.pop && sfx.pop(Math.min(st.x.length, 9)); if (st.x.length === b) st.ready = true; },
      solve(st) { st.x = range(a - b, a - 1); }, steps: [{ ans: c, opts: fvOpts(c, 0) }, { ans: `${a} − ${b} = ${c}`, opts: shuffle([`${a} − ${b} = ${c}`, ...wrongS]) }],
      dots: st => st.ready && st.step === 0 ? range(0, a - 1).filter(i => !st.x.includes(i)).map(i => [P(i)[0], P(i)[1] - 30]) : [], doneMsg: () => `ถูกต้อง! ${a} − ${b} = ${c}` }; },

  /* 215 ลบด้วยเส้นจำนวน: ลูกบอลกลิ้งถอยหลัง (lv 1 = ลบสามจำนวน) */
  c5Ball(a, bc, _m, r) { const lv = r.lv || 0, b = lv ? Math.floor(bc / 10) : bc, c = lv ? bc % 10 : 0, tot = b + c, ans = a - tot, sent = lv ? `${a} − ${b} − ${c}` : `${a} − ${b}`;
    return { ready: false, init(st) { st.k = 0; st.mv = false; },
      ask: st => st.ready ? `${sent} = ?` : `${sent} = ? ลูกบอลอยู่ที่ ${a} แตะ “กลิ้ง” ให้ถอยหลัง ${b} ช่อง${lv ? ` แล้วอีก ${c} ช่อง` : ''}`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: เริ่มที่ ${a} → ถอยหลัง ${b} ช่อง${lv ? ` → ถอยอีก ${c} ช่อง` : ''} → อ่านเลขที่ลูกบอลหยุด` : 'ดูเลขบนเส้นจำนวนตรงที่ลูกบอลหยุด',
      draw(st) { const [X, line] = fvNL(40, 560, 256, 0, 20, { [a]: '#E04D5E', ...(st.done || st.help ? { [a - st.k]: '#1E9C70' } : {}) }), pos = a - st.k;
        let s = p1Sky({ ground: 226 }) + p1Move('p1-sway', p1Art('tree', 572, 230, 64), -1.4) + `<path d="M440 226 Q520 170 600 156 V226 Z" fill="#C4E5AC"/>` + line;
        for (let j = 0; j < st.k; j++) s += fvArc(X(a - j), X(a - j - 1), 248, j < b ? '#E04D5E' : '#3F8BDB', 22);
        if (st.k) { s += ad1T((X(a) + X(a - Math.min(st.k, b))) / 2, 212, `− ${Math.min(st.k, b)}`, { s: 17, c: '#E04D5E' }); if (st.k > b) s += ad1T((X(a - b) + X(pos)) / 2, 212, `− ${st.k - b}`, { s: 17, c: '#3F8BDB' }); }
        const ball = p1Art('ball', X(pos), 246, 40); s += st.mv ? `<g class="sx-hop" style="--fx:${X(1) - X(0)}px">${ball}</g>` : ball; st.mv = false;
        s += txBtn(300, 48, 160, '◀ กลิ้ง 1 ช่อง', 'roll', !st.ready) + ad1T(300, 88, `กลิ้งแล้ว ${st.k} ช่อง`, { s: 14, c: '#5E5883', th: 1 }) + fvSent(300, 136, lv ? [a, '−', b, '−', c, '=', st.done ? ans : '?'] : [a, '−', b, '=', st.done ? ans : '?']);
        return s; },
      tap(t, st) { if (t !== 'roll') return; if (st.ready) return `กลิ้งครบ ${tot} ช่องแล้ว ตอบได้เลย`; st.k++; st.mv = true; sfx.pop && sfx.pop(Math.min(st.k, 9)); if (st.k === tot) st.ready = true; },
      solve(st) { st.k = tot; }, steps: [{ ans, opts: fvOpts(ans, 0) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${sent} = ${ans}` }; },

  /* 216 ลบโดยนับต่อ: เต่าคลานจากตัวลบไปถึงตัวตั้ง */
  c5Turtle(a, b) { const d = a - b, hi = Math.min(20, a + 2), lo = hi - 10, X = v => 30 + (v - lo) * 52;
    return { ready: false, init(st) { st.k = 0; st.mv = false; },
      ask: st => st.ready ? `${a} − ${b} = ? เต่าคลานกี่ก้าว` : `${a} − ${b} = ? นับต่อจาก ${b} ไปถึง ${a} แตะ “คลาน” ทีละก้าว`,
      hint: st => st.wrong >= 2 ? `วิธีคิดทีละขั้น: จาก ${b} นับต่อ ${range(b + 1, a).join(' ')} → นับว่ากี่ก้าว` : 'นับเลขบนป้ายเขียวว่ามีกี่ก้าว',
      draw(st) { let s = p1Sky({ ground: 196 }) + `<rect x="0" y="236" width="600" height="20" fill="#E7D7BE"/>`, pos = b + st.k;
        for (let v = lo; v <= hi; v++) s += `<ellipse cx="${X(v)}" cy="246" rx="15" ry="7" fill="#C98E55" opacity=".55"/>` + ad1T(X(v), 284, v, { s: 18, c: v === b || v === a ? '#E04D5E' : '#2B2550' });
        s += `<line x1="${X(a)}" y1="244" x2="${X(a)}" y2="166" stroke="#7C74A6" stroke-width="2.6"/><path d="M${X(a)} 166 h38 l-7 12 l7 12 h-38 z" fill="#E5505E"/>` + ad1T(X(a) + 17, 184, a, { s: 15, c: '#fff' });
        for (let j = 1; j <= st.k; j++) s += txTag(X(b + j), 202, j, '#2FBF8C');
        s += [[44, 216], [560, 210]].map(([x, y], i) => p1Move('p1-sway', p1Art('tree', x, y, 58), -i * 1.7)).join('');
        const t = p1Art('turtle', X(pos), 252, 62); s += st.mv ? `<g class="sx-hop" style="--fx:-52px">${t}</g>` : p1Move('p1-bob', t, -.4); st.mv = false;
        s += txBtn(140, 50, 150, 'คลาน 1 ก้าว ▶', 'step', !st.ready) + ad1T(140, 94, `คลานแล้ว ${st.k} ก้าว`, { s: 14, c: '#5E5883', th: 1 }) + fvV(536, 14, a, '−', b, st.done ? d : '?');
        return s; },
      tap(t, st) { if (t !== 'step') return; if (st.ready) return `ถึงธง ${a} แล้ว ตอบได้เลย`; st.k++; st.mv = true; sfx.pop && sfx.pop(Math.min(st.k, 9)); if (st.k === d) st.ready = true; },
      solve(st) { st.k = d; }, steps: [{ ans: d, opts: fvOpts(d, 1) }], dots: () => [], doneMsg: () => `ถูกต้อง! จาก ${b} ไป ${a} ได้ ${d} ก้าว · ${a} − ${b} = ${d}` }; },

  /* 217 ตัวไม่ทราบค่า: ตาชั่งสมดุล (lv 0: a + ☐ = s · lv 1: s − ☐ = c → c + ☐ = s · lv 2: ☐ + b = s) */
  c5Scale(k, x, _m, r) { const lv = r.lv || 0, S = lv === 1 ? k : k + x, known = lv === 1 ? k - x : k, sentP = lv === 0 ? [k, '+', '?', '=', S] : lv === 1 ? [k, '−', '?', '=', k - x] : ['?', '+', k, '=', S];
    return { ready: true, init(st) { st.try = null; }, onWrong(v, st) { st.try = +v; },
      ask: () => `${sentP.join(' ').replace('?', '☐')} เลือกตุ้มน้ำหนักใส่ในกล่อง ? ให้ตาชั่งตรง`,
      hint: st => st.wrong >= 2 ? (lv === 1 ? `วิธีคิดทีละขั้น: ${k} − ☐ = ${k - x} แปลว่า ${k - x} + ☐ = ${k} → นับต่อจาก ${k - x} ไปถึง ${k}` : `วิธีคิดทีละขั้น: นับต่อจาก ${known} ไปจนถึง ${S} ได้กี่ครั้ง`) : st.try == null ? 'ดูว่าฝั่งไหนหนักกว่า' : st.try < x ? 'ฝั่งซ้ายยังเบากว่า ต้องใช้ตุ้มที่มากขึ้น' : 'ฝั่งซ้ายหนักเกินไป ต้องใช้ตุ้มที่น้อยลง',
      draw(st) { const v = st.done ? x : st.try, tilt = st.done ? 0 : v == null || v < x ? 7 : 7 * -1, ly = 110 - Math.sin(tilt * Math.PI / 180) * 140, ry = 110 + Math.sin(tilt * Math.PI / 180) * 140;
        let s = `<rect width="600" height="340" fill="#F4F8FF"/><rect y="300" width="600" height="40" fill="#EFE6D6"/>` + `<path d="M300 300 l-46 0 l26 -18 h40 l26 18 z" ${txL('tan')}/><rect x="292" y="104" width="16" height="182" rx="6" ${txL('tan')}/>`;
        const W = (cx, y, t, kk, w = 60) => `<path d="M${cx - w / 2} ${y} l8 -46 h${w - 16} l8 46 z" ${txL(kk)}/><circle cx="${cx}" cy="${y - 52}" r="8" fill="none" stroke="${PAL[kk][3]}" stroke-width="3"/>` + ad1T(cx, y - 14, t, { s: 22, c: '#fff' });
        const box = (cx, y) => v != null ? `<g class="${st.done ? 'tx-pop' : ''}">${W(cx, y, v, st.done ? 'mint' : 'coral')}</g>` : `<rect x="${cx - 30}" y="${y - 46}" width="60" height="46" rx="8" fill="#FFFDF8" stroke="#E04D5E" stroke-width="2.6" stroke-dasharray="6 4"/>` + ad1T(cx, y - 14, '?', { s: 24, c: '#E04D5E' });
        s += `<g class="${st.try != null || st.done ? 'fv-wob' : ''}"><g transform="rotate(${tilt} 300 110)"><rect x="110" y="104" width="380" height="12" rx="6" ${txL('grey')}/>` + [[140, 120], [180, 200], [420, 400], [460, 480]].map(([x1, x2]) => `<line x1="${x1}" y1="116" x2="${x2}" y2="200" stroke="#9790B0" stroke-width="2"/>`).join('') + '</g></g>';
        s += `<g transform="translate(0 ${(ly - 110).toFixed(1)})"><path d="M92 200 h136 q-10 26 -68 26 q-58 0 -68 -26 z" ${txL('grey')}/>${W(130, 198, known, 'sky')}${box(194, 198)}</g>` + `<g transform="translate(0 ${(ry - 110).toFixed(1)})"><path d="M372 200 h136 q-10 26 -68 26 q-58 0 -68 -26 z" ${txL('grey')}/>${W(440, 198, S, 'lilac', 72)}</g>`;
        s += `<circle cx="300" cy="104" r="10" ${txF('yellow')}/>` + ad1T(300, 40, st.done ? 'ตรงพอดี!' : v == null ? 'ฝั่งซ้ายเบากว่า ยังไม่ตรง' : v < x ? `ใส่ ${v} แล้ว ฝั่งซ้ายยังเบากว่า` : `ใส่ ${v} แล้ว ฝั่งซ้ายหนักเกินไป`, { s: 17, c: st.done ? '#1E9C70' : '#E04D5E', th: 1 });
        if (lv === 1) s += ad1T(300, 70, `(${k} − ☐ = ${k - x} คือ ${k - x} + ☐ = ${k})`, { s: 14, c: '#7E6ED6', th: 1 });
        s += fvSent(300, 290, sentP.map(p => p === '?' && st.done ? x : p)); return s; },
      steps: [{ ans: x, opts: fvOpts(x, 1, 10) }], dots: () => [], doneMsg: () => `ถูกต้อง! ${sentP.join(' ').replace('?', x)}` }; },

  /* 218 โจทย์ปัญหา (1): ตลาดน้ำ — แตะข้อมูลที่ใช้ (ระวังข้อมูลเกิน) → เลือกประโยค → ตอบ */
  c5Market(a, b, _m, r) { const lv = r.lv || 0, who = pick(FV1_WHO), [art, item, u] = pick(FV1_FRUIT), dn = pick([2, 3, 4, 5].filter(v => v !== a && v !== b)), ans = lv ? a + b : a - b;
    const L1 = `${who}พายเรือมาขายของกับหลาน ${dn} คน`, L2 = lv ? `มี${item} ${a} ${u} เก็บมาเพิ่มอีก ${b} ${u}` : `มี${item} ${a} ${u} ขายไป ${b} ${u}`, Qs = lv ? `มี${item}ทั้งหมดกี่${u}` : `เหลือ${item}กี่${u}`;
    const chips = shuffle([{ id: 'a', t: `${a} ${u}`, key: 1 }, { id: 'b', t: `${b} ${u}`, key: 1 }, { id: 'd', t: `${dn} คน`, key: 0 }]), right = lv ? `${a} + ${b} = ☐` : `${a} − ${b} = ☐`;
    const opts = shuffle([right, lv ? `${a} − ${b} = ☐` : (a + b <= 20 ? `${a} + ${b} = ☐` : `${b} + ${b} = ☐`), a + dn <= 20 ? `${a} + ${dn} = ☐` : `${a} − ${dn} = ☐`]);
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? 'อ่านโจทย์ แตะข้อมูลที่ต้องใช้หาคำตอบให้ครบ (ระวังข้อมูลที่ไม่ได้ใช้)' : st.step === 0 ? 'เลือกประโยคสัญลักษณ์ที่ตรงกับโจทย์' : Qs,
      hint: st => !st.ready ? `โจทย์ถาม “${Qs}” ใช้ข้อมูลเรื่อง${item}เท่านั้น` : st.step === 0 ? (lv ? 'เก็บมาเพิ่ม = รวมกัน ใช้การบวก' : 'ขายไป = เอาออก ใช้การลบ') : (st.wrong >= 2 ? `วิธีคิดทีละขั้น: ${right.replace('☐', '?')} ${lv ? `นับต่อจาก ${a} อีก ${b}` : `นับถอยหลังจาก ${a} ไป ${b}`}` : 'คิดจากประโยคสัญลักษณ์ที่เลือก'),
      draw(st) { let s = `<rect width="600" height="340" fill="#EAF4FF"/><rect y="196" width="600" height="144" fill="#9ED3F5"/>` + range(0, 6).map(i => p1Move('p1-drift', `<path d="M${i * 100 - 20} 218 q24 -8 48 0" stroke="#fff" stroke-width="3" fill="none"/>`, -i)).join('');
        s += p1Move('p1-sway', p1Art('palm', 40, 200, 96), -1) + p1Move('p1-sway', p1Art('palm', 566, 200, 88), -2.4);
        const n = st.done ? ans : a, boat = p1Art('boat', 300, 326, 170) + p1Art('girl', 238, 290, 62) + range(0, n).map(i => p1Art(art, 318 + (i % 5) * 19, 290 - Math.floor(i / 5) * 16, 22)).join('');
        s += p1Move('p1-bob', boat, -1.2);
        s += `<rect x="16" y="10" width="568" height="120" rx="16" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(36, 42, L1, { s: 19, a: 'start', th: 1 }) + ad1T(36, 76, L2, { s: 19, a: 'start', th: 1 }) + ad1T(36, 112, Qs, { s: 19, a: 'start', c: '#7E6ED6', th: 1 });
        chips.forEach((c, i) => { const x = 60 + i * 168, on = st.on.includes(c.id) || (st.ready && c.key); s += `<g data-t="k${c.id}" class="ad1-tap${st.help && !st.ready && c.key && !on ? ' sx-pulse' : ''}"><rect x="${x}" y="142" width="148" height="40" rx="12" fill="${on ? '#DDF5EA' : '#FFFDF8'}" stroke="${on ? '#2FBF8C' : '#C9C3DD'}" stroke-width="2.4"/>` + ad1T(x + 74, 169, c.t, { s: 19, c: on ? '#1E9C70' : '#2B2550', th: 1 }) + (on ? `<circle cx="${x + 140}" cy="146" r="10" fill="#2FBF8C"/>` + ad1T(x + 140, 151, '✓', { s: 12, c: '#fff', th: 1 }) : '') + '</g>'; });
        if (st.ready) s += ad1Bubble(470, 238, 190, st.step === 0 ? 'ใช้การบวกหรือลบ?' : (st.done ? right.replace('☐', ans) : right));
        return s; },
      tap(t, st) { if (st.ready) return; const id = t.slice(1), c = chips.find(x => x.id === id); if (!c) return; if (!c.key) return { bad: `จำนวนคนไม่เกี่ยวกับ${item} โจทย์ถามเรื่อง${item}` }; if (st.on.includes(id)) return; st.on.push(id); sfx.pop && sfx.pop(st.on.length + 2); if (st.on.length === 2) st.ready = true; },
      solve(st) { st.on = ['a', 'b']; }, steps: [{ ans: right, opts }, { ans, opts: fvOpts(ans, 0) }], dots: () => [],
      doneMsg: () => `ถูกต้อง! ${right.replace('☐', ans)} ${lv ? 'มี' : 'เหลือ'}${item} ${ans} ${u}` }; },

  /* 219 โจทย์ปัญหา (2): นักแต่งโจทย์ — เลือกการ์ด 3 ตอนให้ตรงกับประโยค แล้วภาพเล่นตามเรื่อง */
  c5Story(a, b, _m, r) { const lv = r.lv || 0, c = lv ? a + b : a - b, T = pick([{ k: 'duck', n: 'เป็ด', w: 'ในบ่อ', out: 'ว่ายออกไป', in: 'ว่ายมาเพิ่ม' }, { k: 'chick', n: 'ลูกไก่', w: 'ในสนาม', out: 'วิ่งกลับเล้า', in: 'วิ่งมาเพิ่ม' }]);
    const sent = lv ? `${a} + ${b} = ${c}` : `${a} − ${b} = ${c}`, mv = lv ? T.in : T.out;
    const S = [{ ans: `มี${T.n}${T.w} ${a} ตัว`, opts: shuffle([`มี${T.n}${T.w} ${a} ตัว`, `มี${T.n}${T.w} ${b} ตัว`, `มี${T.n}${T.w} ${c} ตัว`]) },
      { ans: `${mv} ${b} ตัว`, opts: shuffle([`${mv} ${b} ตัว`, `${lv ? T.out : T.in} ${b} ตัว`, `${mv} ${c} ตัว`]) },
      { ans: lv ? `มี${T.n}${T.w}ทั้งหมดกี่ตัว` : `เหลือ${T.n}${T.w}กี่ตัว`, opts: shuffle([`เหลือ${T.n}${T.w}กี่ตัว`, `มี${T.n}${T.w}ทั้งหมดกี่ตัว`, `${mv}กี่ตัว`]) }];
    const P = i => [62 + (i % 6) * 48, 186 + Math.floor(i / 6) * 40];
    return { ready: true,
      ask: st => `แต่งโจทย์จากภาพให้ตรงกับ ${sent} เลือกการ์ดตอนที่ ${Math.min(st.step + 1, 3)}`,
      hint: st => st.step === 0 ? `ตอนแรกบอกว่ามีอยู่เท่าไร ดูตัวเลขตัวแรกของ ${sent}` : st.step === 1 ? `เครื่องหมาย ${lv ? '+ คือมาเพิ่ม' : '− คือออกไป'} ดูตัวเลขตัวที่สอง` : (lv ? 'มาเพิ่มแล้วถามว่ารวมเป็นเท่าไร' : 'ออกไปแล้วถามว่าเหลือเท่าไร'),
      draw(st) { let s = `<rect width="600" height="340" fill="#E2F3D7"/>`;
        s += T.k === 'duck' ? `<ellipse cx="190" cy="226" rx="176" ry="92" fill="#9ED3F5" stroke="#6FB2F5" stroke-width="2"/>` : `<rect x="14" y="140" width="352" height="176" rx="24" fill="#CBEAB9"/>` + p1Art('house', 330, 140, 70);
        for (let i = 0; i < a; i++) { const [x, y] = P(i), leave = !lv && st.done && i >= a - b, body = p1Art(T.k, x, y + 14, 40);
          s += leave ? `<g class="fv-away">${body}</g>` : p1Move('p1-bob', body, -i * .3); }
        if (lv) for (let i = 0; i < b; i++) { const [x, y] = P(a + i); s += st.done ? `<g class="tx-out" style="--fx:${40 + i * 30 - x}px;--fy:${132 - y - 14}px;--d:${(i * .15).toFixed(2)}s">${p1Art(T.k, x, y + 14, 40)}</g>` : p1Move('p1-bob', p1Art(T.k, 40 + i * 30, 132, 34), -i * .4); }
        s += p1Move('p1-sway', p1Art('tree', 470, 140, 100), -1) + `<rect x="18" y="14" width="210" height="46" rx="12" fill="#FFFDF8" stroke="#DCD6EA" stroke-width="2"/>` + ad1T(123, 46, sent, { s: 26 });
        S.forEach((sp, i) => { const y = 168 + i * 54, on = i < st.step || st.done, cur = i === st.step && !st.done;
          s += `<rect x="380" y="${y}" width="208" height="46" rx="12" fill="${on ? '#FFFDF8' : 'none'}" stroke="${on ? '#2FBF8C' : cur ? '#7E6ED6' : '#C9C3DD'}" stroke-width="2"${on ? '' : ' stroke-dasharray="6 5"'}/><circle cx="402" cy="${y + 23}" r="12" fill="${on ? '#2FBF8C' : cur ? '#7E6ED6' : '#DCD6EA'}"/>` + ad1T(402, y + 28, i + 1, { s: 14, c: '#fff' }) +
            ad1T(494, y + 29, on ? sp.ans : `ตอนที่ ${i + 1} ?`, { s: on && sp.ans.length > 15 ? 13 : 15, c: on ? '#2B2550' : '#9C97B6', th: 1 }); });
        return s; },
      steps: S, dots: () => [], doneMs: 2000, doneMsg: () => `เยี่ยม! ${S.map(x => x.ans).join(' ')} → ${sent}` }; }
});
