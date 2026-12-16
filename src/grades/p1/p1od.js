/* =========================================================
   ป.1 บทที่ 8 การบอกตำแหน่งและอันดับที่ (ด่าน 251–254) — หน้าสอนและเกมเรียงใหม่ (v326 · ผู้ใช้ขอ) · prefix o1d
   ประเด็นละหน้า: ① ดูภาพ (กระดานครู: เด็กเข้าแถว ซ้าย ขวา ตรงกลาง ระหว่าง · แถวหน้า/หลัง · แข่งวิ่ง อันดับที่ · ขึ้นรถ คนที่ · จัดอันดับจากจำนวน · ชั้นวางของ · ลู่จักรยาน · คะแนนรวมยิงเป้า)
   → ลงมือเอง (คง lineTap gridTap shelfTap · ชิปแทน targetSim (ปุ่มรวมคะแนน)) → ② ทำให้ดู (ดินสอ) → ③ ลองทำ · raceSim busSim rankSim (ปุ่มกด) เป็นกระดาน · วางต่อจาก p1wd.js
   ========================================================= */
const O1D_LK = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0];
/* a row of kids: names, x0, y, gap */
const o1dLine = (names, y = 34, gap = 70, x0 = 22, s = 48) => names.map((n, i) => mtIco('kid' + O1D_LK[i % 12], x0 + i * gap, y, s) + h6dT(x0 + s / 2 + i * gap, y + s + 18, n, H6C.ink, 'r4d-sm')).join('');
const o1dRing = (x, y, w, h, col) => `<rect x="${a4n(x)}" y="${a4n(y)}" width="${w}" height="${h}" rx="12" fill="none" stroke="${col}" stroke-width="3"/>`;
const o1dMk = (i, lab, col, y = 34, gap = 70, x0 = 22, s = 48) => o1dRing(x0 - 6 + i * gap, y - 6, s + 12, s + 32, col) + (lab ? h6dT(x0 + s / 2 + i * gap, y + s + 46, lab, col, 'r4d-sm') : '');
const o1dBadge = (x, y, t, col = H6C.p) => `<rect x="${a4n(x - 30)}" y="${a4n(y - 15)}" width="60" height="24" rx="12" fill="${col}"/>` + h6dT(x, y + 3, t, '#fff', 'r4d-sm');
/* race track: lanes [name, icon, pos 0..1] */
const o1dTrack = (R, y0 = 34, lh = 54, s = 40, o = {}) => { const x0 = o.x0 || 70, len = o.len || 250, fin = x0 + len + s;
  return R.map(([n, e, p], i) => { const y = y0 + i * lh; return `<rect x="${x0 - 6}" y="${y - 4}" width="${len + s + 12}" height="${lh - 6}" rx="8" fill="${i % 2 ? '#F3EEE2' : '#F8F4EA'}"/>` + h6dT(x0 - 14, y + s * .7, o.lane ? `ลู่ ${i + 1}` : n, H6C.ink, 'r4d-sm', 'end') + mtIco(e, x0 + p * len, y, s); }).join('') + `<path d="M${fin} ${y0 - 10} V${y0 + R.length * lh - 4}" stroke="${H6C.p}" stroke-width="3" stroke-dasharray="6 5"/>` + h6dT(fin, y0 - 14, 'เส้นชัย', H6C.p, 'r4d-sm'); };
const o1dRk = (i, t, col = H6C.p, y0 = 34, lh = 54, s = 40, x0 = 70, len = 250) => o1dBadge(x0 + len + s + 38, y0 + i * lh + s * .55, t, col);
const o1dBus = (x, y) => `<rect x="${x}" y="${y}" width="96" height="62" rx="14" fill="#F4B63A"/><rect x="${x + 10}" y="${y + 10}" width="22" height="20" rx="4" fill="#DDF1FF"/><rect x="${x + 38}" y="${y + 10}" width="22" height="20" rx="4" fill="#DDF1FF"/><rect x="${x + 66}" y="${y + 10}" width="20" height="36" rx="4" fill="#DDF1FF"/><circle cx="${x + 22}" cy="${y + 62}" r="9" fill="#3B3355"/><circle cx="${x + 74}" cy="${y + 62}" r="9" fill="#3B3355"/>`;
/* shelf: rows[r] (r = 0 bottom) of fruit icons */
const o1dShelf = (rows, x = 70, y = 10, cw = 70, rh = 52) => { const n = rows.length; let out = `<rect x="${x - 8}" y="${y - 4}" width="${cw * 3 + 16}" height="${n * rh + 12}" rx="10" fill="#93582F" stroke="#6B3D1E" stroke-width="1.5"/>`; /* v496 ชั้นวางไม้สีเดียวกับในเกม */
  rows.forEach((r, ri) => { const yy = y + (n - 1 - ri) * rh; out += [0, 1, 2].map(ci => `<rect x="${x + ci * cw + 3}" y="${yy + 2}" width="${cw - 6}" height="${rh - 6}" rx="7" fill="#6E3D1F"/>`).join('') + h6dT(x - 18, yy + rh * .62, `ชั้นที่ ${ri + 1}`, H6C.ink, 'r4d-sm', 'end') + r.map((e, ci) => mtIco(e, x + ci * cw + (cw - 38) / 2, yy + 6, 38)).join(''); });
  return out + ['ข้างซ้าย', 'ตรงกลาง', 'ข้างขวา'].map((t, ci) => h6dT(x + ci * cw + cw / 2, y + n * rh + 30, t, H6C.fade, 'r4d-sm')).join(''); };
const o1dShelfMk = (rows, r, c, col, x = 70, y = 10, cw = 70, rh = 52) => o1dRing(x + c * cw + 4, y + (rows.length - 1 - r) * rh + 2, cw - 8, rh - 6, col);
const O1D_TEAMS = WS8_TARGET, O1D_SUM = O1D_TEAMS.map(t => t.hits.reduce((a, b) => a + b, 0));
const o1dTeam = (i, x = 330, y = 30) => h6dT(x, y + i * 68, O1D_TEAMS[i].name, O1D_TEAMS[i].col, 'r4d-sm') + h6dT(x, y + 26 + i * 68, O1D_TEAMS[i].hits.join(' + '), H6C.ink, 'r4d-tx');
const O1D_TEACH = {
  251: L => { const N = WS8_LINE, G = WS8_GRID, gx = (c) => 104 + c * 84, gy = r => 14 + r * 78,
      grid = G.map((r, ri) => r.map((n, ci) => mtIco('kid' + O1D_LK[(ri * 3 + ci) % 12], gx(ci), gy(ri), 42) + h6dT(gx(ci) + 21, gy(ri) + 58, n, H6C.ink, 'r4d-sm')).join('')).join('') + h6dT(190, 262, '↑ เรามองจากตรงนี้ (ข้างหน้า)', H6C.b, 'r4d-sm'), gm = (r, c, lab, col) => o1dRing(gx(c) - 8, gy(r) - 6, 58, 72, col) + (lab ? h6dT(gx(c) + 21 + (c === 0 ? -62 : c === 2 ? 62 : 0), gy(r) + 32, lab, col, 'r4d-sm') : '');
    return [
      h6dB('ข้างซ้าย ข้างขวา ตรงกลาง', [[o1dLine(N) + h6dT(40, 14, '← มือซ้าย', H6C.fade, 'r4d-sm') + h6dT(330, 14, 'มือขวา →', H6C.fade, 'r4d-sm'), 'เด็ก 5 คนเข้าแถว มองจากที่เรายืน'], [o1dMk(2, 'ตรงกลาง', H6C.p), `<b>${N[2]}</b>อยู่<b>ตรงกลาง</b> ซ้ายมี 2 คน ขวามี 2 คน`],
        [o1dMk(1, 'ข้างซ้าย', H6C.b) + o1dMk(3, 'ข้างขวา', H6C.g), `${N[1]}อยู่<b>ข้างซ้าย</b>ของ${N[2]} ${N[3]}อยู่<b>ข้างขวา</b>ของ${N[2]}`],
        { ink: o1dLine(N) + h6dT(40, 14, '← มือซ้าย', H6C.fade, 'r4d-sm') + h6dT(330, 14, 'มือขวา →', H6C.fade, 'r4d-sm') + o1dMk(0, '', H6C.b) + o1dMk(2, '', H6C.b) + o1dMk(1, 'ระหว่าง', H6C.o), t: `${N[1]}อยู่<b>ระหว่าง</b>${N[0]}กับ${N[2]}`, clear: 1 }], 'ซ้าย ขวา ดูจากมือของเรา', { W: 380, H: 150 }),
      ...s9dKeep(L, [1]),
      h6dB('ข้างหน้า ข้างหลัง', [[grid, 'นักเรียนนั่ง 3 แถว เรามองจากด้านล่าง'], [gm(1, 1, '', H6C.p), `ดู<b>${G[1][1]}</b> ที่อยู่ตรงกลาง`], [gm(2, 1, '', H6C.g), `${G[2][1]}อยู่<b>ข้างหน้า</b>${G[1][1]} (ใกล้เรากว่า)`],
        [gm(0, 1, '', H6C.o), `${G[0][1]}อยู่<b>ข้างหลัง</b>${G[1][1]} (ไกลออกไป)`], [gm(1, 0, 'ซ้าย', H6C.b) + gm(1, 2, 'ขวา', H6C.b), `${G[1][0]}อยู่ข้างซ้าย ${G[1][2]}อยู่ข้างขวาของ${G[1][1]}`]], 'ใกล้เรา = ข้างหน้า ไกลออกไป = ข้างหลัง', { W: 380, H: 272 }),
      ...s9dKeep(L, [2]),
      r4dShow('อยู่ระหว่าง', { W: 380, H: 150, fig: o1dLine(['ต้น', 'ฝ้าย', 'บีม', 'ปอ', 'เมย์']), q: 'ใครอยู่ระหว่างบีมกับเมย์', steps: [{ ink: o1dMk(2, '', H6C.b) + o1dMk(4, '', H6C.b), w: 'หาบีมกับเมย์', n: '' }, { ink: o1dMk(3, 'ระหว่าง', H6C.o), w: 'ดูคนที่อยู่ตรงกลางสองคนนี้', n: '' }, { ink: '', w: 'ปอ', n: '', ans: 1 }], fin: 'ระหว่าง = อยู่ตรงกลางของสองสิ่ง', say: 'ระหว่าง คืออยู่ตรงกลางของสองสิ่ง' }),
      w3dTry(L, 'บอกตำแหน่ง')]; },
  252: L => { const R = WS8_HORSE.map(r => [r.name, r.e, r.pos]), B = WS8_BUS, BL = WS8_BALL, bx = 30, bg = 60;
    return [
      h6dB('อันดับที่', [[o1dTrack(R), 'วิ่งแข่ง: ใครอยู่ใกล้<b>เส้นชัย</b>ที่สุด'], [o1dRk(2, 'ที่ 1'), `${R[2][0]}ถึงเส้นชัยก่อน ได้<b>อันดับที่ 1</b>`], [o1dRk(1, 'ที่ 2', H6C.b) + o1dRk(0, 'ที่ 3', H6C.o), `${R[1][0]}ได้อันดับที่ 2 ${R[0][0]}ได้อันดับที่ 3`]], 'ถึงก่อน = อันดับที่ 1', { W: 440, H: 200 }),
      h6dB('ขึ้นรถเป็นคนที่เท่าไร', [[o1dLine(B, 40, bg, bx, 42) + o1dBus(328, 34), 'เข้าแถวรอขึ้นรถ รถจอดอยู่ข้างขวา'], [o1dBadge(bx + 4 * bg + 21, 26, 'คนที่ 1'), `${B[4]}อยู่<b>ใกล้รถที่สุด</b> ได้ขึ้นเป็นคนที่ 1`],
        [o1dBadge(bx + 3 * bg + 21, 26, 'คนที่ 2', H6C.b) + o1dBadge(bx + 2 * bg + 21, 26, 'คนที่ 3', H6C.b) + o1dBadge(bx + bg + 21, 26, 'คนที่ 4', H6C.b) + o1dBadge(bx + 21, 26, 'คนที่ 5', H6C.b), 'นับจากคนที่อยู่ใกล้รถ: คนที่ 2, 3, 4, 5']], 'นับจากหัวแถว', { W: 440, H: 130 }),
      h6dB('จัดอันดับจากจำนวน', [[l1dPP(BL.map(b => [b.name, b.n, 'ball']), 10, 20, { s: 20 }), 'โยนลูกบอลลงตะกร้า ใครได้มากที่สุด'], [l1dPP(BL.map(b => [b.name, b.n, 'ball']), 10, 20, { s: 20, cnt: 1 }), BL.map(b => `${b.name} ${b.n}`).join(' ')],
        [h6dT(235, 132, '12 > 10 > 7', H6C.p, 'r4d-big'), 'เรียงจากมากไปน้อย'], [h6dT(235, 172, 'ที่ 1 ก๊อต ที่ 2 หลิน ที่ 3 นุ้ย', H6C.g, 'r4d-tx'), '<b>มากที่สุด</b> ได้อันดับที่ 1']], 'มากที่สุด = อันดับที่ 1', { W: 470, H: 188 }),
      r4dShow('ใครได้อันดับที่ 2', { W: 440, H: 200, fig: o1dTrack([['ก้อง', 'kid2', .45], ['แพร', 'kid4', .95], ['ภูมิ', 'kid6', .7]]), q: 'ใครได้อันดับที่ 2', steps: [{ ink: o1dRk(1, 'ที่ 1'), w: 'แพรใกล้เส้นชัยที่สุด ได้ที่ 1', n: '' }, { ink: o1dRk(2, 'ที่ 2', H6C.b), w: 'ถัดมาคือภูมิ', n: '' }, { ink: '', w: 'ภูมิได้อันดับที่ 2', n: '', ans: 1 }], fin: 'ใกล้เส้นชัยที่สุด = อันดับที่ 1 แล้วนับต่อ', say: 'ใกล้เส้นชัยที่สุด คืออันดับที่หนึ่ง แล้วนับต่อ' }),
      w3dTry(L, 'บอกอันดับที่')]; },
  253: L => { const S = WS8_SHELF, K = WS8_BIKE.map(b => [b.name, b.e, b.pos]);
    return [
      h6dB('ชั้นวางของ', [[o1dShelf(S, 120), 'ชั้นวางผลไม้ 4 ชั้น'], [o1dRing(38, 168, 76, 34, H6C.p), '<b>ชั้นที่ 1 อยู่ล่างสุด</b> นับขึ้นไป 2, 3, 4'], [o1dShelfMk(S, 1, 1, H6C.p, 120), 'มังคุดอยู่<b>ชั้นที่ 2 ตรงกลาง</b>'], [o1dShelfMk(S, 3, 0, H6C.b, 120), 'กล้วยอยู่<b>ชั้นที่ 4 ข้างซ้าย</b>']], 'บอกชั้นก่อน แล้วบอกซ้าย กลาง ขวา', { W: 380, H: 250 }),
      ...s9dKeep(L, [0]),
      h6dB('ลู่และอันดับที่', [[o1dTrack(K, 34, 36, 30, { lane: 1, x0: 70, len: 260 }), 'นักปั่น 6 คน อยู่ลู่ 1 ถึงลู่ 6'], [o1dRk(5, 'ที่ 1', H6C.p, 34, 36, 30, 70, 260), `${K[5][0]} (ลู่ 6) ใกล้เส้นชัยที่สุด ได้<b>อันดับที่ 1</b>`], [o1dRk(4, 'ที่ 2', H6C.b, 34, 36, 30, 70, 260) + o1dRk(0, 'ที่ 3', H6C.o, 34, 36, 30, 70, 260), `ไกค์ (ลู่ 5) ได้ที่ 2 บอล (ลู่ 1) ได้ที่ 3`]], 'ลู่ = ที่อยู่ อันดับที่ = ลำดับที่ถึง', { W: 440, H: 254 }),
      r4dShow('อยู่ชั้นไหน', { W: 380, H: 250, fig: o1dShelf(S, 120), q: 'ชมพู่อยู่ชั้นที่เท่าไร ตรงไหน', steps: [{ ink: h6dT(356, 190, '1', H6C.b, 'r4d-tx') + h6dT(356, 138, '2', H6C.b, 'r4d-tx') + h6dT(356, 86, '3', H6C.b, 'r4d-tx'), w: 'นับชั้นจากล่างขึ้นบน 1, 2, 3', n: '' }, { ink: o1dShelfMk(S, 2, 1, H6C.p, 120), w: 'ชมพู่อยู่ตรงกลาง', n: '' }, { ink: '', w: 'ชั้นที่ 3 ตรงกลาง', n: '', ans: 1 }], fin: 'นับชั้นจากล่าง', say: 'นับชั้นจากล่างขึ้นบน' }),
      w3dTry(L, 'ตำแหน่งและอันดับที่')]; },
  254: L => { const D = WS8_DOLL, tg = s9dG(targetSVG(O1D_TEAMS), 4, 6, 1.5), ord = [0, 1, 2].sort((a, b) => O1D_SUM[b] - O1D_SUM[a]);
    return [
      h6dB('แข่งวางตุ๊กตา', [[l1dPP(D.map(d => [d.name.replace('ทีม', ''), d.n, 'teddy']), 10, 20, { s: 26 }), 'แต่ละทีมวางตุ๊กตาได้กี่ตัว'], [l1dPP(D.map(d => [d.name.replace('ทีม', ''), d.n, 'teddy']), 10, 20, { s: 26, cnt: 1 }), D.map(d => `${d.name} ${d.n}`).join(' ')],
        [h6dT(190, 152, 'ที่ 1 สีแดง ที่ 2 สีฟ้า ที่ 3 สีเขียว', H6C.g, 'r4d-tx'), '<b>วางได้มากที่สุด</b> ชนะ ได้อันดับที่ 1']], 'มากที่สุด = อันดับที่ 1', { W: 380, H: 168 }),
      h6dB('คะแนนรวมยิงเป้า', [[tg + o1dTeam(0) + o1dTeam(1) + o1dTeam(2), 'แต่ละทีมยิง 3 นัด ดูคะแนนแต่ละนัด'], ...[0, 1, 2].map(i => [h6dT(400, 56 + i * 68, `= ${O1D_SUM[i]}`, H6C.p, 'r4d-tx', 'start'), `${O1D_TEAMS[i].name}: ${O1D_TEAMS[i].hits.join(' + ')} = <b>${O1D_SUM[i]}</b>`]),
        [ord.map((i, k) => o1dBadge(250, 26 + i * 68, `ที่ ${k + 1}`, [H6C.p, H6C.b, H6C.o][k])).join(''), 'คะแนนรวมมากที่สุดได้<b>อันดับที่ 1</b>']], 'รวมคะแนนก่อน แล้วจัดอันดับ', { W: 460, H: 226 }),
      q5dChip('แตะเลือกทีม', 'แตะเลือก<b>ทีม</b> ดูคะแนนรวม', [0, 1, 2], i => O1D_TEAMS[i].name.replace('ทีม', ''), i => i == null ? { s: tg + h6dT(340, 110, '?', '#8E86B0', 'r4d-big'), H: 226 } : { s: tg + h6dT(340, 70, O1D_TEAMS[i].name, O1D_TEAMS[i].col, 'r4d-tx') + h6dT(340, 116, O1D_TEAMS[i].hits.join(' + '), H6C.ink, 'r4d-tx') + h6dT(340, 166, `= ${O1D_SUM[i]}`, H6C.p, 'r4d-big'), H: 226, note: `${O1D_TEAMS[i].name}ได้คะแนนรวม <b>${O1D_SUM[i]}</b> ได้<b>อันดับที่ ${ord.indexOf(i) + 1}</b>` }),
      f6dEq('รวมคะแนน', [{ e: '9 + 7 + 8 = □' }, { e: '9 + 7 = 16', w: 'บวกสองนัดแรก', n: '' }, { e: '16 + 8 = *24', w: 'คะแนนรวม 24', n: '', ans: 1 }], { q: 'ทีมสีส้มยิงได้ 9, 7 และ 8 คะแนน คะแนนรวมเท่าไร', fin: 'บวกทีละนัด', say: 'บวกทีละนัด' }),
      w3dTry(L, 'จัดอันดับจากคะแนนรวม')]; }
};
w3dSet(LESSONS_CH8, O1D_TEACH);
