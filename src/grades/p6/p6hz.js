/* =========================================================
   v474 ป.6 บทที่ 1 ห.ร.ม. และ ค.ร.น. — ด่านพิเศษ 2 ด่าน (ผู้ใช้ขอ “ให้มาแค่ตัวเลขและถามตอบเลย ระดับง่ายถึงยาก 12 ข้อ”)
   7061 หลังด่าน 6 (หา ห.ร.ม.) · 7091 หลังด่าน 9 (หา ค.ร.น.) — พิมพ์คำตอบอย่างเดียว ใช้วิธีไหนก็ได้
   สุ่มตัวเลขใหม่ทุกครั้ง แต่ลำดับข้อคงที่ ง่าย → ยาก · เฉลยบอกผลคูณตัวประกอบเฉพาะ (why)
   prefix h6z · อยู่หลัง p6h.js และก่อน app/lessons.js (LESSONS สร้างจาก CITIES ที่นั่น)
   ========================================================= */
const h6zPick = (lo, hi, ok, tries = 400) => { for (let t = 0; t < tries; t++) { const a = rnd(lo, hi), b = rnd(lo, hi); if (a < b && ok(a, b)) return [a, b]; } return null; };
const h6zPick3 = (lo, hi, ok, tries = 600) => { for (let t = 0; t < tries; t++) { const a = rnd(lo, hi), b = rnd(lo, hi), c = rnd(lo, hi); if (a < b && b < c && ok(a, b, c)) return [a, b, c]; } return null; };
function h6zQ(mode, nums, k) {
  const M = mode === 'hcf' ? 'ห.ร.ม.' : 'ค.ร.น.', r = mode === 'hcf' ? h6gcd(nums) : h6lcm(nums), L = h6pfList(r);
  const q = Q.hNum({ q: `หา <span class="hl">${M}</span> ของ ${h6and(nums)}`, head: `${M} ของ ${nums.map(fmt).join(', ')} = <span class="fsign">?</span>`, a: r,
    hint: mode === 'hcf' ? 'แยกตัวประกอบ หรือตั้งหารสั้นด้วยจำนวนเฉพาะที่หารทุกจำนวนลงตัว' : 'แยกตัวประกอบ หรือตั้งหารสั้นด้วยจำนวนเฉพาะที่หารลงตัวอย่างน้อย 2 จำนวน',
    say: `หา ${mode === 'hcf' ? 'หอรอมอ' : 'คอรอนอ'} ของ ${nums.join(' และ ')}` });
  q.why = `${M} ของ ${h6and(nums)} = ${L.length > 1 ? h6x(L) + ' = ' : ''}<b>${fmt(r)}</b>${mode === 'hcf' && r === 1 ? ' (ไม่มีตัวประกอบร่วมอื่นนอกจาก 1)' : ''}`;
  q.__sig = `h6z ${mode} ${k} ${nums}`; q.__tier = k; return q;
}
/* ห.ร.ม. 12 ข้อ: 2 จำนวนเล็ก → ใหญ่ขึ้น → ไม่มีตัวร่วม (= 1) → 3 จำนวน → หลักร้อย */
function h6zHcf() { const g = h6gcd, out = [], seen = new Set(), add = (nums, k) => { if (!nums || seen.has(String(nums))) return false; seen.add(String(nums)); out.push(h6zQ('hcf', nums, k)); return true; };
  const T = [
    () => h6zPick(4, 20, (a, b) => b % a === 0 && b !== a),                         /* 1 ตัวหนึ่งหารอีกตัวลงตัว */
    () => h6zPick(6, 30, (a, b) => g([a, b]) >= 2 && g([a, b]) <= 6 && b % a),      /* 2 */
    () => h6zPick(6, 30, (a, b) => g([a, b]) >= 3 && b % a),                        /* 3 */
    () => h6zPick(20, 60, (a, b) => g([a, b]) >= 4 && b % a),                       /* 4 */
    () => h6zPick(8, 40, (a, b) => g([a, b]) === 1 && a % 2 + b % 2 < 2 && !h6prime(a) && !h6prime(b)), /* 5 ไม่มีตัวประกอบร่วม ห.ร.ม. = 1 */
    () => h6zPick(30, 90, (a, b) => g([a, b]) >= 6 && b % a),                       /* 6 */
    () => h6zPick(60, 150, (a, b) => g([a, b]) >= 10 && b % a),                     /* 7 */
    () => h6zPick(80, 200, (a, b) => g([a, b]) >= 12 && b % a && g([a, b]) !== a),  /* 8 */
    () => h6zPick3(6, 48, (a, b, c) => g([a, b, c]) >= 2 && g([a, b, c]) <= 6 && g([a, b]) > g([a, b, c])), /* 9 3 จำนวน */
    () => h6zPick3(12, 72, (a, b, c) => g([a, b, c]) >= 4 && c % a + c % b > 0),    /* 10 */
    () => h6zPick3(40, 150, (a, b, c) => g([a, b, c]) >= 8 && c % a + c % b > 0),   /* 11 */
    () => h6zPick(150, 400, (a, b) => g([a, b]) >= 18 && b % a)                     /* 12 หลักร้อย */
  ];
  T.forEach((f, i) => { for (let t = 0; t < 8 && !add(f(), i + 1); t++); }); return out; }
/* ค.ร.น. 12 ข้อ: 2 จำนวนเล็ก → มีตัวร่วม → ใหญ่ขึ้น → 3 จำนวน → ค.ร.น. หลักร้อย */
function h6zLcm() { const l = h6lcm, g = h6gcd, out = [], seen = new Set(), add = (nums, k) => { if (!nums || seen.has(String(nums))) return false; seen.add(String(nums)); out.push(h6zQ('lcm', nums, k)); return true; };
  const T = [
    () => h6zPick(2, 7, (a, b) => g([a, b]) === 1 && a > 1 && a * b <= 35),                        /* 1 ไม่มีตัวร่วม ค.ร.น. = ผลคูณ */
    () => h6zPick(2, 12, (a, b) => b % a === 0 && b !== a),                         /* 2 ตัวหนึ่งหารอีกตัวลงตัว */
    () => h6zPick(4, 12, (a, b) => g([a, b]) >= 2 && b % a),                        /* 3 */
    () => h6zPick(6, 20, (a, b) => g([a, b]) >= 2 && b % a && l([a, b]) <= 90),     /* 4 */
    () => h6zPick(8, 24, (a, b) => g([a, b]) >= 3 && b % a && l([a, b]) <= 120),    /* 5 */
    () => h6zPick(10, 30, (a, b) => g([a, b]) >= 4 && b % a && l([a, b]) <= 180),   /* 6 */
    () => h6zPick(12, 40, (a, b) => g([a, b]) >= 2 && b % a && l([a, b]) >= 100 && l([a, b]) <= 300), /* 7 */
    () => h6zPick(20, 60, (a, b) => g([a, b]) >= 5 && b % a && l([a, b]) <= 360),   /* 8 */
    () => h6zPick3(2, 12, (a, b, c) => l([a, b, c]) <= 60 && c % a + c % b > 0 && a > 1), /* 9 3 จำนวน */
    () => h6zPick3(4, 18, (a, b, c) => l([a, b, c]) >= 36 && l([a, b, c]) <= 180 && c % a + c % b > 0), /* 10 */
    () => h6zPick3(6, 30, (a, b, c) => l([a, b, c]) >= 60 && l([a, b, c]) <= 360 && c % a + c % b > 0 && b % a), /* 11 */
    () => h6zPick(24, 90, (a, b) => g([a, b]) >= 6 && b % a && l([a, b]) >= 200 && l([a, b]) <= 720) /* 12 ค.ร.น. หลักร้อย */
  ];
  T.forEach((f, i) => { for (let t = 0; t < 8 && !add(f(), i + 1); t++); }); return out; }
const H6Z_GOAL = m => `ตัวเลขล้วน 12 ข้อ ไล่จากง่ายไปยาก — หา ${m} แล้วพิมพ์คำตอบ ใช้วิธีไหนก็ได้ (แยกตัวประกอบ หรือตั้งหารสั้น) · สุ่มตัวเลขใหม่ทุกครั้ง`;
LESSONS_P6C1.splice(LESSONS_P6C1.findIndex(L => L.id === 706) + 1, 0, { id: 7061, bonus: true, place: 'ลานหิมะ ห.ร.ม. พิเศษ', title: 'ด่านพิเศษ: หา ห.ร.ม. 12 ข้อ (ง่าย → ยาก)', short: 'ห.ร.ม. 12 ข้อ', tone: 'yellow', learned: true, noTeach: true, gameN: 12, goal: H6Z_GOAL('ห.ร.ม.'), teach: [], game: h6zHcf });
LESSONS_P6C1.splice(LESSONS_P6C1.findIndex(L => L.id === 709) + 1, 0, { id: 7091, bonus: true, place: 'ลานหิมะ ค.ร.น. พิเศษ', title: 'ด่านพิเศษ: หา ค.ร.น. 12 ข้อ (ง่าย → ยาก)', short: 'ค.ร.น. 12 ข้อ', tone: 'yellow', learned: true, noTeach: true, gameN: 12, goal: H6Z_GOAL('ค.ร.น.'), teach: [], game: h6zLcm });
