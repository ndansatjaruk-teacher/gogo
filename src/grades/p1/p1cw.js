/* =========================================================
   v351 (ผู้ใช้ขอ): แบบฝึกหัดเสริม “เมฆกินกระดาน” — ป.1 บทที่ 1 ด่าน 6 (เขียน 6 และ 7) · ด่าน 7 (เขียน 8 9 10)
   จับเวลาเขียนเลขตามที่บอก: ตัวเลขฮินดูอารบิก / ตัวเลขไทย / ตัวหนังสือ (สุ่มทั้งสิ่งที่ให้ดูและสิ่งที่ให้เขียน)
   ระหว่างเขียน เมฆค่อย ๆ ลอยเข้ามาปิดกระดาน ที่เขียนไว้มองเห็นจางลงเรื่อย ๆ · เขียนถูก (ตรวจเองเมื่อหยุดเขียน) → เมฆปลิวหาย ข้อถัดไป
   เมฆปิดหมดก่อนเขียนถูก → เสียหัวใจ 1 ดวง (= ctx.check(false) · ครั้งที่ 3 เฉลย) แล้วเขียนข้อเดิมใหม่ · ข้อหลัง ๆ เมฆมาเร็วขึ้น
   ตรวจลายมือด้วย freeWriteCheck (ink.js) เหมือน Q.freeWrite · ไฟล์นี้อยู่ก่อน app/lessons.js
   ========================================================= */
const CW1_WHAT = { digit: 'ตัวเลขฮินดูอารบิก', thai: 'ตัวเลขไทย', word: 'ตัวหนังสือ' };
const CW1_SEC = { digit: 11, thai: 13, word: 19 }; /* เวลาต่อข้อ (วินาที) ก่อนเมฆปิดหมด · คำไทยเขียนนานกว่า */
const cw1Target = (n, ask) => ask === 'digit' ? String(n) : ask === 'thai' ? thai(n) : WORD[n];
function cw1Rounds(nums, N) {
  const all = []; nums.forEach(n => ['digit', 'thai', 'word'].forEach(ask => all.push({ n, ask })));
  const out = shuffle(all).slice(0, N);
  out.forEach(r => { r.from = pick(['digit', 'thai', 'word', 'pic'].filter(f => f !== r.ask)); });
  out.sort((a, b) => (a.ask === 'word') - (b.ask === 'word')); /* ตัวหนังสือไว้ท้าย ๆ */
  return out;
}
function cw1Cloud(W, H) { /* เมฆ 16 ก้อนรอบขอบ ลอยเข้าหากลางกระดาน */
  const P = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + Math.random() * .3, ex = W / 2 + Math.cos(a) * W * .62, ey = H / 2 + Math.sin(a) * H * .7;
    P.push({ ex, ey, tx: W / 2 + (Math.random() - .5) * W * .5, ty: H / 2 + (Math.random() - .5) * H * .45, r: Math.min(W, H) * (.22 + Math.random() * .12) }); }
  return P; }

Object.assign(Q, {
  cloudWrite({ nums = [6, 7], rounds = 6 } = {}) {
    const R = cw1Rounds(nums, rounds), prompt = 'แบบฝึกหัดเสริม: เมฆกินกระดาน! เขียนให้ทันก่อนเมฆปิดหมด';
    return { prompt, say: 'เมฆกินกระดาน เขียนเลขตามที่บอกให้ทันก่อนเมฆปิดกระดานหมดนะ', __kind: 'cloudWrite', __cw: R, __sig: 'cloudWrite ' + R.map(r => r.n + r.ask).join() + Math.random().toString(36).slice(2, 7),
      mount(bd, ctx) {
        const wrap = h('div', { class: 'cw1 ia' }), left = h('div', { class: 'cw1-left rvl' }), right = h('div', { class: 'cw1-right' });
        const dots = h('div', { class: 'cw1-dots' }), hearts = h('div', { class: 'cw1-hearts' }), ask = h('div', { class: 'cw1-ask' }), cue = h('div', { class: 'cw1-cue' });
        left.append(dots, h('div', { class: 'cw1-card' }, ask, cue), hearts);
        const holder = h('div', { class: 'cw1-board' }), cv = h('canvas', { class: 'pad cw1-pad' });
        const NS = 'http://www.w3.org/2000/svg', fog = document.createElementNS(NS, 'svg'); fog.setAttribute('class', 'cw1-fog');
        const ref = h('div', { class: 'cw1-ref' }), msg = h('div', { class: 'cw1-msg' }, 'เขียนในกระดานได้เลย');
        holder.append(cv, fog, ref);
        const tbar = h('div', { class: 'cw1-time' }, h('b'));
        right.append(tbar, holder, h('div', { class: 'pad-tools' },
          h('button', { class: 'btn sm icon', 'aria-label': 'ย้อน', onclick: e => { e.stopPropagation(); pad.undo(); } }, icon('undo')),
          h('button', { class: 'btn sm', onclick: e => { e.stopPropagation(); pad.clear(); } }, icon('eraser'), 'ล้าง'),
          h('button', { class: 'btn sm primary', onclick: e => { e.stopPropagation(); tryNow(true); } }, icon('check'), 'ส่งคำตอบ')), msg);
        wrap.append(left, right); wrap.addEventListener('click', e => e.stopPropagation()); bd.append(wrap);
        let k = 0, lost = 0, t0 = 0, dur = 0, puffs = [], over = false, busy = false, timer = null;
        const pad = new InkPad(cv, { width: 9, color: '#2B2550', drawBg: linesBg, onStart() { clearTimeout(timer); }, onStroke() { clearTimeout(timer); timer = setTimeout(() => tryNow(false), 650); } });
        const paintTop = () => { dots.innerHTML = R.map((_, i) => `<i class="${i < k ? 'on' : i === k ? 'cur' : ''}"></i>`).join(''); hearts.innerHTML = [0, 1, 2].map(i => `<i class="${i < 3 - lost ? 'h' : ''}">♥</i>`).join(''); };
        function showRound() {
          const r = R[k]; ask.innerHTML = `เขียน<b>${CW1_WHAT[r.ask]}</b>`; cue.innerHTML = ''; cue.className = 'cw1-cue';
          if (r.from === 'pic') cue.append(tenFrame(r.n, { w: '180px' })); else { cue.classList.add(r.from); cue.textContent = r.from === 'digit' ? String(r.n) : r.from === 'thai' ? thai(r.n) : WORD[r.n]; }
          say(`เขียน${CW1_WHAT[r.ask]} ของ${r.from === 'pic' ? 'จำนวนในกรอบ' : ' ' + WORD[r.n]}`);
          pad.clear(); ref.classList.remove('on'); msg.textContent = r.ask === 'word' ? 'เขียนตัวหนังสือให้ครบทุกตัวนะ' : 'เขียนในกระดานได้เลย';
          const W = holder.clientWidth || 520, H = holder.clientHeight || 300; fog.setAttribute('viewBox', `0 0 ${W} ${H}`); puffs = cw1Cloud(W, H);
          dur = CW1_SEC[r.ask] * 1000 * Math.max(.7, 1 - k * .05); t0 = performance.now(); paintTop(); fogDraw(0);
        }
        function fogDraw(p) {
          const W = holder.clientWidth || 520, H = holder.clientHeight || 300, e = p * p * (3 - 2 * p);
          const end = Math.max(0, (p - .9) / .1); /* ช่วงท้าย 10% เมฆทึบจนมองไม่เห็น */
          fog.innerHTML = `<rect width="${W}" height="${H}" fill="#F4F8FF" opacity="${Math.min(.98, e * .5 + end * .5)}"/>` + puffs.map(q => { const x = q.ex + (q.tx - q.ex) * e, y = q.ey + (q.ty - q.ey) * e, r = q.r * (.55 + e * .8);
            return `<g opacity="${Math.min(1, .2 + e * .55 + end * .3)}"><circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/><circle cx="${x - r * .55}" cy="${y + r * .15}" r="${r * .7}" fill="#FFFFFF"/><circle cx="${x + r * .5}" cy="${y + r * .2}" r="${r * .62}" fill="#F1F5FC"/></g>`; }).join('');
          tbar.firstChild.style.width = Math.max(0, 100 - p * 100) + '%'; tbar.classList.toggle('low', p > .7);
        }
        function tick() { if (!wrap.isConnected || over) return; if (!busy) { const p = Math.min(1, (performance.now() - t0) / dur); fogDraw(p); if (p >= 1) timeUp(); } requestAnimationFrame(tick); }
        function tryNow(manual) {
          if (over || busy || !pad.strokes.length) { if (manual && !pad.strokes.length) msg.textContent = 'เขียนในกระดานก่อนนะ'; return; }
          const r = R[k], res = freeWriteCheck(pad.strokes, cw1Target(r.n, r.ask), r.ask);
          if (res.ok) return win();
          if (manual) { msg.textContent = r.ask === 'digit' && res.read ? `อ่านได้ว่า ${res.read} ลองเขียนใหม่ เร็ว ๆ!` : 'ยังไม่ค่อยเหมือน ลองเขียนใหม่ เร็ว ๆ!'; sfx.no && sfx.no(); setTimeout(() => pad.clear(), 500); }
        }
        function win() {
          busy = true; sfx.ok && sfx.ok(); msg.textContent = pick(['เยี่ยม! เมฆปลิวไปแล้ว', 'ถูกต้อง! เมฆหายวับ', 'เร็วมาก!']); holder.classList.add('blow'); k++; paintTop();
          setTimeout(() => { holder.classList.remove('blow'); busy = false; if (k >= R.length) { over = true; fogDraw(0); fog.innerHTML = ''; ctx.check(true); } else showRound(); }, 650);
        }
        function timeUp() {
          busy = true; lost++; paintTop(); const r = R[k]; ref.textContent = cw1Target(r.n, r.ask); ref.classList.add('on'); msg.textContent = 'เมฆปิดหมดแล้ว! ดูคำตอบแล้วเขียนใหม่';
          ctx.check(false, `${WORD[r.n]} เขียนเป็น${CW1_WHAT[r.ask]}ว่า ${cw1Target(r.n, r.ask)} เขียนให้เร็วขึ้นนะ`);
          if (over) return; setTimeout(() => { if (over) return; busy = false; showRound(); }, 1800);
        }
        left.reveal = () => { over = true; clearTimeout(timer); pad.o.disabled = true; fog.innerHTML = ''; const r = R[k]; ref.textContent = cw1Target(r.n, r.ask); ref.classList.add('on'); };
        wrap.__test = { R, pad, now: () => k, win, timeUp, tryNow, setP: p => { t0 = performance.now() - p * dur; } };
        requestAnimationFrame(() => { pad.resize(); showRound(); requestAnimationFrame(tick); });
      } };
  } });
