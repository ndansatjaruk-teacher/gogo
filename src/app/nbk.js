/* =========================================================
   v345 (ผู้ใช้ขอ): สมุดโจทย์คณิต ป.6 เตรียมสอบเข้า ม.1 — เปิดจากแท็บสีทอง “เตรียมสอบ ม.1” ท้ายแถบชั้นบนหน้าแผนที่
   ห้องสมุด (21 บท + ข้อสอบรวม) → หน้าบท (สรุป + สมุด 3 ระดับ) → สมุด (1 ข้อ = 1 หน้า เขียนทด ซูม ปัดเปลี่ยนข้อ)
   ย้ายมาจากต้นแบบใน Arena ทั้งก้อน: ทุกอย่างอยู่ใน IIFE เดียว (ไม่มีชื่อ global นอกจาก nbkOpen / nbkClose / NBK_CSS)
   แสดงใน shadow DOM ของ .nbk-host (position fixed เต็มจอ) → class ของสมุดไม่ชนกับเกม · ปุ่ม .btn คัดลอกกฎจากเกม
   window.NBK_ON = true ระหว่างเปิด: ตัวซูมทั้งเกม (บีบสองนิ้ว / ctrl+ล้อ / ctrl+=) และ Space ของเกมหยุดทำงาน → บีบในสมุดซูมแค่หน้ากระดาษ
   ความคืบหน้า localStorage ascent-nb-v1 · ลายมือ IndexedDB ascent-nb-ink · ทดสอบ tests/notebook.py
   ========================================================= */
const nbkOpen = (() => {
const $ = (s, r = SR) => r.querySelector(s);
const $$ = (s, r = SR) => [...r.querySelectorAll(s)];

/* h('div.cls#id', {props}, ...children) — ข้อความใส่ด้วย textContent เสมอ */
function h(tag, props, ...kids) {
  const m = String(tag).match(/^([a-z0-9-]+)?((?:[.#][\w-]+)*)$/i);
  const el = document.createElement((m && m[1]) || 'div');
  if (m && m[2]) for (const part of m[2].match(/[.#][\w-]+/g)) part[0] === '.' ? el.classList.add(part.slice(1)) : (el.id = part.slice(1));
  if (props && (typeof props !== 'object' || props instanceof Node || Array.isArray(props))) { kids.unshift(props); props = null; }
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className += (el.className ? ' ' : '') + v;
    else if (k === 'style' && typeof v === 'object') for (const [sk, sv] of Object.entries(v)) { if (sk.startsWith('--')) el.style.setProperty(sk, sv); else el.style[sk] = sv; }
    else if (k === 'html') el.innerHTML = v;              // ใช้กับ SVG ที่เราสร้างเองเท่านั้น
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k === 'value') el.value = v;
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  const add = c => { if (c == null || c === false) return; if (Array.isArray(c)) c.forEach(add); else el.append(c instanceof Node ? c : document.createTextNode(String(c))); };
  kids.forEach(add);
  return el;
}
const svgEl = markup => { const t = document.createElement('template'); t.innerHTML = markup.trim(); return t.content.firstElementChild; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => (n == null || isNaN(n)) ? '–' : Number(n).toLocaleString('en-US');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const store = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } },
  del(k) { try { localStorage.removeItem(k); } catch { } }
};

/* ---------- ข้อความคณิต ----------
   {3/4} = เศษส่วน · x^2 หรือ x^(n+1) = ยกกำลัง · H_2O = ตัวห้อย · √(x) หรือ sqrt(x) = ราก
   $ ... $ = สูตร LaTeX (KaTeX) · ขึ้นบรรทัดใหม่ได้ */
function richHTML(text) {
  const src = String(text ?? '');
  const parts = src.split(/(\$[^$]+\$)/g);
  return parts.map(p => {
    if (/^\$[^$]+\$$/.test(p)) {
      const tex = p.slice(1, -1);
      if (window.katex) { try { return katex.renderToString(tex, { throwOnError: false, output: 'html' }); } catch { } }
      return esc(tex);
    }
    let s = esc(p);
    const unwrap = t => { t = t.trim(); if (!/^\(.*\)$/.test(t)) return t; let d = 0; for (let k = 0; k < t.length; k++) { d += t[k] === '(' ? 1 : t[k] === ')' ? -1 : 0; if (d === 0 && k < t.length - 1) return t; } return t.slice(1, -1); };
    s = s.replace(/\{([^{}\/]+)\/([^{}]+)\}/g, (_, a, b) => `<span class="frac"><span>${unwrap(a)}</span><span>${unwrap(b)}</span></span>`);
    s = s.replace(/(?:√|sqrt)\(([^()]+)\)/g, '<span class="sqrt">√<span class="rad">$1</span></span>');
    s = s.replace(/√(\d+(?:\.\d+)?|[a-zA-Z])/g, '<span class="sqrt">√<span class="rad">$1</span></span>');
    s = s.replace(/\^\(([^()]+)\)/g, '<sup>$1</sup>').replace(/\^(-?[0-9a-zA-Z]+)/g, '<sup>$1</sup>');
    s = s.replace(/_\(([^()]+)\)/g, '<sub>$1</sub>').replace(/_([0-9a-zA-Z]+)/g, '<sub>$1</sub>');
    s = s.replace(/ \* /g, ' × ').replace(/\n/g, '<br>');
    return s;
  }).join('');
}
function rich(el, text) { el.classList.add('rich'); el.innerHTML = richHTML(text); return el; }

/* ---------- ข้อความแจ้ง / กล่องยืนยัน ---------- */
let toastT;
function toast(msg, ms = 2600) {
  let t = $('.toast'); if (!t) { t = h('div.toast', { role: 'status' }); SR.append(t); }
  t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms);
}
function modal(title, body, buttons) {
  return new Promise(res => {
    const close = v => { scrim.remove(); res(v); };
    const scrim = h('div.scrim', { onclick: e => { if (e.target === scrim) close(null); } },
      h('div.modal', { role: 'dialog', 'aria-modal': 'true' }, h('h2', title), body ? (typeof body === 'string' ? h('p', { style: { margin: 0, color: 'var(--ink-2)' } }, body) : body) : null,
        h('div.row', buttons.map(b => h('button.btn' + (b.cls ? '.' + b.cls : ''), { onclick: () => close(b.value) }, b.label)))));
    SR.append(scrim);
  });
}
const confirmBox = (title, body, yes = 'ตกลง', cls = 'danger') => modal(title, body, [{ label: 'ยกเลิก', value: false }, { label: yes, value: true, cls }]);

function nbConfetti(n = 120) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = h('div.confetti'); const cols = ['#FBCA41', '#145DA0', '#FF6F7D', '#2FBF8C', '#4C9BF0', '#8E7CF0', '#F5B52E'];
  for (let i = 0; i < n; i++) {
    const s = h('i'); s.style.left = Math.random() * 100 + 'vw'; s.style.background = cols[i % cols.length];
    s.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px'); s.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
    s.style.animationDuration = (2.4 + Math.random() * 2.2) + 's'; s.style.animationDelay = (Math.random() * .9) + 's';
    if (i % 3 === 0) s.style.borderRadius = '50%';
    box.append(s);
  }
  SR.append(box); setTimeout(() => box.remove(), 6000);
}

const SFX = { fanfare: () => sfx.win(), tap: () => sfx.tap(), pop: () => sfx.pop(4), tick: () => sfx.tap() };
/* =========================================================
   Ink — หน้ากระดาษที่ซูม/เลื่อน/เขียนได้ แบบ GoodNotes
   - Apple Pencil (pointerType 'pen') เขียนเสมอ · นิ้ว 1 นิ้ว = เลื่อน (หรือเขียน ถ้าเปิด "เขียนด้วยนิ้ว")
   - นิ้ว 2 นิ้ว = บีบซูม + เลื่อน · เมาส์: ลากเขียน · ล้อเมาส์เลื่อน · Ctrl/⌘ + ล้อ = ซูม
   - เมื่อเห็นปากกาแล้ว นิ้วจะไม่เขียนอีก (กันฝ่ามือ)
   - เส้นเก็บเป็นพิกัดบนกระดาษ วาดใหม่ทุกครั้งตามระดับซูม → คมทุกขนาด
   - ปัดซ้าย/ขวา (ตอนไม่ได้ซูม) = เปลี่ยนหน้า
   ========================================================= */
class Ink {
  constructor(stage, paper, opts = {}) {
    this.stage = stage; this.paper = paper; this.opts = opts;
    this.W = opts.width || 840; this.H = opts.height || 1188;
    this.canvas = document.createElement('canvas'); this.canvas.className = 'ink-canvas';
    stage.append(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.s = 1; this.tx = 0; this.ty = 0; this.fitS = 1;
    this.strokes = []; this.undoS = []; this.redoS = [];
    this.tool = { kind: 'pen', color: '#2B2550', width: 3 };
    this.fingerDraw = false; this.penSeen = false;
    this.ptrs = new Map(); this.cur = null; this.pinch = null; this.pan = null;
    this.dirty = false;
    this._bind();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(stage);
    this.resize(true);
  }
  destroy() { this.ro.disconnect(); this._unbind?.(); this.canvas.remove(); }

  /* ---------- พิกัด ---------- */
  toPage(x, y) { const r = this.stage.getBoundingClientRect(); return [(x - r.left - this.tx) / this.s, (y - r.top - this.ty) / this.s]; }
  local(x, y) { const r = this.stage.getBoundingClientRect(); return [x - r.left, y - r.top]; }
  resize(first) {
    const w = this.stage.clientWidth, h = this.stage.clientHeight, d = Math.min(window.devicePixelRatio || 1, 3);
    this.vw = w; this.vh = h; this.dpr = d;
    this.canvas.width = Math.max(1, Math.round(w * d)); this.canvas.height = Math.max(1, Math.round(h * d));
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    const wasFit = first || Math.abs(this.s - this.fitS) < 1e-3;
    this.fitS = Math.min((w - 24) / this.W, 2.2);
    if (wasFit) this.fit(); else { this.clampView(); this.apply(); }
  }
  fit() { this.s = this.fitS; this.tx = (this.vw - this.W * this.s) / 2; this.ty = 12; this.apply(); }
  zoomBy(k, cx = this.vw / 2, cy = this.vh / 3) {
    const ns = clamp(this.s * k, this.fitS * .6, 6);
    const px = (cx - this.tx) / this.s, py = (cy - this.ty) / this.s;
    this.s = ns; this.tx = cx - px * ns; this.ty = cy - py * ns; this.clampView(); this.apply();
  }
  clampView() {
    const pw = this.W * this.s, ph = this.H * this.s, m = 80;
    if (pw <= this.vw) this.tx = clamp(this.tx, Math.min(0, (this.vw - pw) / 2), Math.max(0, this.vw - pw));
    else this.tx = clamp(this.tx, this.vw - pw - m, m);
    this.ty = clamp(this.ty, Math.min(12, this.vh - ph - m), m + 12);
  }
  apply() {
    this.paper.style.transform = `translate(${this.tx}px,${this.ty}px) scale(${this.s})`;
    this.render();
    this.opts.onView?.(this);
  }

  /* ---------- วาด ---------- */
  render() {
    const c = this.ctx, d = this.dpr;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.canvas.width, this.canvas.height);
    c.setTransform(d * this.s, 0, 0, d * this.s, d * this.tx, d * this.ty);
    for (const st of this.strokes) this.drawStroke(st);
    if (this.cur) this.drawStroke(this.cur);
  }
  drawStroke(st) {
    const c = this.ctx, p = st.p; if (!p.length) return;
    c.save();
    c.lineCap = st.k === 'hl' ? 'butt' : 'round'; c.lineJoin = 'round'; c.strokeStyle = st.c; c.lineWidth = st.w;
    if (st.k === 'hl') { c.globalAlpha = .32; c.globalCompositeOperation = 'multiply'; }
    c.beginPath(); c.moveTo(p[0], p[1]);
    if (p.length === 2) { c.lineTo(p[0] + .01, p[1] + .01); }
    else {
      for (let i = 2; i < p.length - 2; i += 2) { const mx = (p[i] + p[i + 2]) / 2, my = (p[i + 1] + p[i + 3]) / 2; c.quadraticCurveTo(p[i], p[i + 1], mx, my); }
      c.lineTo(p[p.length - 2], p[p.length - 1]);
    }
    c.stroke(); c.restore();
  }

  /* ---------- เครื่องมือ ---------- */
  setTool(t) { this.tool = { ...this.tool, ...t }; }
  load(strokes) { this.strokes = Array.isArray(strokes) ? strokes : []; this.undoS = []; this.redoS = []; this.cur = null; this.render(); }
  undo() { const a = this.undoS.pop(); if (!a) return; this._revert(a); this.redoS.push(a); this.changed(); }
  redo() { const a = this.redoS.pop(); if (!a) return; this._replay(a); this.undoS.push(a); this.changed(); }
  clear() { if (!this.strokes.length) return; const a = { clear: this.strokes }; this.strokes = []; this.undoS.push(a); this.redoS = []; this.changed(); }
  _revert(a) {
    if (a.add) this.strokes.splice(this.strokes.indexOf(a.add), 1);
    if (a.erase) a.erase.slice().sort((x, y) => x[0] - y[0]).forEach(([i, st]) => this.strokes.splice(i, 0, st));
    if (a.clear) this.strokes = a.clear;
  }
  _replay(a) {
    if (a.add) this.strokes.push(a.add);
    if (a.erase) a.erase.forEach(([, st]) => { const i = this.strokes.indexOf(st); if (i >= 0) this.strokes.splice(i, 1); });
    if (a.clear) this.strokes = [];
  }
  changed() { this.render(); this.opts.onChange?.(this.strokes); }
  eraseAt(x, y, act) {
    const r = 14 / Math.min(this.s, 2.5);
    for (let i = this.strokes.length - 1; i >= 0; i--) {
      const st = this.strokes[i], p = st.p, rr = r + st.w / 2;
      for (let j = 0; j < p.length; j += 2) if ((p[j] - x) ** 2 + (p[j + 1] - y) ** 2 < rr * rr) {
        act.erase.push([i, st]); this.strokes.splice(i, 1); break;
      }
    }
  }

  /* ---------- อินพุต ---------- */
  _bind() {
    const st = this.stage;
    const down = e => this.onDown(e), move = e => this.onMove(e), up = e => this.onUp(e);
    const wheel = e => this.onWheel(e), gest = e => e.preventDefault();
    st.addEventListener('pointerdown', down); st.addEventListener('pointermove', move);
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up); st.addEventListener('lostpointercapture', up);
    st.addEventListener('wheel', wheel, { passive: false });
    st.addEventListener('gesturestart', gest); st.addEventListener('gesturechange', gest);
    st.addEventListener('touchstart', gest, { passive: false }); st.addEventListener('touchmove', gest, { passive: false });
    this._unbind = () => {
      st.removeEventListener('pointerdown', down); st.removeEventListener('pointermove', move);
      st.removeEventListener('pointerup', up); st.removeEventListener('pointercancel', up); st.removeEventListener('lostpointercapture', up);
      st.removeEventListener('wheel', wheel); st.removeEventListener('gesturestart', gest); st.removeEventListener('gesturechange', gest);
      st.removeEventListener('touchstart', gest); st.removeEventListener('touchmove', gest);
    };
  }
  drawingAllowed(e) {
    if (e.pointerType === 'pen') return true;
    if (e.pointerType === 'mouse') return e.button === 0 && !e.altKey;
    return this.fingerDraw && !this.penSeen;
  }
  onDown(e) {
    if (e.target.closest && e.target.closest('button,a,input,select,textarea')) return;
    try { this.stage.setPointerCapture(e.pointerId); } catch { }
    if (e.pointerType === 'pen') this.penSeen = true;
    const [lx, ly] = this.local(e.clientX, e.clientY);
    this.ptrs.set(e.pointerId, { x: lx, y: ly, type: e.pointerType });
    const touches = [...this.ptrs.values()].filter(p => p.type === 'touch');
    if (e.pointerType === 'touch' && touches.length >= 2) {
      /* นิ้วที่สองแตะ = เริ่มบีบซูม ยกเลิกเส้นที่นิ้วแรกเพิ่งเริ่มเขียน */
      if (this.cur && this.cur.pid !== undefined && this.ptrs.get(this.cur.pid)?.type === 'touch') { this.cur = null; this.render(); }
      this.pan = null;
      const [a, b] = touches;
      this.pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, c0: [(a.x + b.x) / 2, (a.y + b.y) / 2], s0: this.s, t0: [this.tx, this.ty] };
      return;
    }
    if (this.cur) return;
    if (this.drawingAllowed(e)) {
      const [x, y] = this.toPage(e.clientX, e.clientY);
      if (this.tool.kind === 'eraser') { this.cur = null; this.erasing = { pid: e.pointerId, act: { erase: [] } }; this.eraseAt(x, y, this.erasing.act); this.render(); return; }
      const hl = this.tool.kind === 'hl';
      this.cur = { k: hl ? 'hl' : 'pen', c: this.tool.color, w: hl ? 16 : this.tool.width, p: [x, y], pid: e.pointerId };
      this.render();
    } else {
      this.pan = { pid: e.pointerId, x0: lx, y0: ly, t0: [this.tx, this.ty], at: performance.now() };
    }
    e.preventDefault();
  }
  onMove(e) {
    const P = this.ptrs.get(e.pointerId); if (!P) return;
    const [lx, ly] = this.local(e.clientX, e.clientY); P.x = lx; P.y = ly;
    if (this.pinch) {
      const touches = [...this.ptrs.values()].filter(p => p.type === 'touch'); if (touches.length < 2) return;
      const [a, b] = touches, d = Math.hypot(a.x - b.x, a.y - b.y), c = [(a.x + b.x) / 2, (a.y + b.y) / 2];
      const pk = this.pinch, ns = clamp(pk.s0 * d / pk.d0, this.fitS * .6, 6);
      const px = (pk.c0[0] - pk.t0[0]) / pk.s0, py = (pk.c0[1] - pk.t0[1]) / pk.s0;
      this.s = ns; this.tx = c[0] - px * ns; this.ty = c[1] - py * ns; this.clampView(); this.apply();
      return;
    }
    if (this.erasing && this.erasing.pid === e.pointerId) {
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of evs) { const [x, y] = this.toPage(ev.clientX, ev.clientY); this.eraseAt(x, y, this.erasing.act); }
      this.render(); return;
    }
    if (this.cur && this.cur.pid === e.pointerId) {
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      const p = this.cur.p, c = this.ctx, d = this.dpr;
      for (const ev of evs) {
        const [x, y] = this.toPage(ev.clientX, ev.clientY);
        const lx2 = p[p.length - 2], ly2 = p[p.length - 1];
        if ((x - lx2) ** 2 + (y - ly2) ** 2 < .25 / (this.s * this.s)) continue;
        p.push(x, y);
        if (this.cur.k !== 'hl') {   /* วาดต่อทันทีโดยไม่ต้องวาดใหม่ทั้งหน้า */
          c.setTransform(d * this.s, 0, 0, d * this.s, d * this.tx, d * this.ty);
          c.lineCap = 'round'; c.strokeStyle = this.cur.c; c.lineWidth = this.cur.w;
          c.beginPath(); c.moveTo(lx2, ly2); c.lineTo(x, y); c.stroke();
        }
      }
      if (this.cur.k === 'hl') this.render();
      return;
    }
    if (this.pan && this.pan.pid === e.pointerId) {
      this.tx = this.pan.t0[0] + lx - this.pan.x0; this.ty = this.pan.t0[1] + ly - this.pan.y0;
      const pw = this.W * this.s;
      if (pw <= this.vw + 1) this.tx = this.pan.t0[0] + (lx - this.pan.x0) * .35;   // ยังไม่ซูม: เลื่อนแนวนอนแค่พอให้รู้สึกปัดหน้า
      this.clampView(); this.apply();
    }
  }
  onUp(e) {
    const P = this.ptrs.get(e.pointerId); if (!P) return;
    this.ptrs.delete(e.pointerId);
    if (this.pinch) {
      const touches = [...this.ptrs.values()].filter(p => p.type === 'touch');
      if (touches.length < 2) {
        this.pinch = null;
        if (Math.abs(this.s - this.fitS) / this.fitS < .06) this.fit();
        if (touches.length === 1) { const id = [...this.ptrs.entries()].find(([, p]) => p.type === 'touch')[0], t = this.ptrs.get(id); this.pan = { pid: id, x0: t.x, y0: t.y, t0: [this.tx, this.ty], at: performance.now(), noSwipe: true }; }
      }
      return;
    }
    if (this.erasing && this.erasing.pid === e.pointerId) {
      const act = this.erasing.act; this.erasing = null;
      if (act.erase.length) { this.undoS.push(act); this.redoS = []; this.changed(); }
      return;
    }
    if (this.cur && this.cur.pid === e.pointerId) {
      const st = this.cur; this.cur = null; delete st.pid;
      st.p = st.p.map(v => Math.round(v * 10) / 10);
      this.strokes.push(st); this.undoS.push({ add: st }); this.redoS = []; this.changed();
      return;
    }
    if (this.pan && this.pan.pid === e.pointerId) {
      const pn = this.pan; this.pan = null;
      const dx = P.x - pn.x0, dy = P.y - pn.y0, dt = performance.now() - pn.at;
      const fitted = this.W * this.s <= this.vw + 1;
      if (!pn.noSwipe && fitted && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && dt < 700) {
        this.tx = pn.t0[0]; this.apply();
        this.opts.onSwipe?.(dx < 0 ? 1 : -1);
      } else if (fitted) { this.tx = (this.vw - this.W * this.s) / 2; this.apply(); }
    }
  }
  onWheel(e) {
    e.preventDefault();
    const [lx, ly] = this.local(e.clientX, e.clientY);
    if (e.ctrlKey || e.metaKey) this.zoomBy(clamp(Math.exp(-e.deltaY * .01), .8, 1.25), lx, ly);
    else { this.tx -= e.deltaX; this.ty -= e.deltaY; this.clampView(); this.apply(); }
  }
}
/* =========================================================
   สมุดโจทย์คณิต ป.6 เตรียมสอบเข้า ม.1 — The Ascent
   ห้องสมุด (21 บท + ข้อสอบรวม) → หน้าบท (สรุป + 3 ระดับ) → สมุด (1 ข้อ = 1 หน้า ซูม/เขียนทดได้)
   ความคืบหน้าเก็บในเครื่องนี้ (localStorage) · ลายมือเก็บใน IndexedDB
   ========================================================= */
let root = null;
const KEY = 'ascent-nb-v1';
const S = Object.assign({ ans: {}, exams: [], pos: {}, finger: false, learn: {} }, store.get(KEY, {}));
const save = () => store.set(KEY, S);
const TH = ['ก', 'ข', 'ค', 'ง'];
const chOf = id => NBK_CHAPTERS.find(c => c.id === id);
const probsOf = (ch, lv) => NBK_PROBLEMS.filter(p => p.ch === ch && (!lv || p.lv === lv));
const byId = id => NBK_PROBLEMS.find(p => p.id === id);
const LV = lv => NBK_LEVELS[lv - 1];
const ic = d => svgEl(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`);
const IC = {
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', prev: '<path d="M15 5l-7 7 7 7"/>',
  pen: '<path d="M4 20l1.2-4.8L16 4.4l3.6 3.6L8.8 18.8z"/><path d="M14 6.4l3.6 3.6"/>',
  hl: '<path d="M5 19h7"/><path d="M8.5 15.5l9-9-3-3-9 9-1 4z" fill="currentColor" fill-opacity=".18"/>',
  eraser: '<path d="M8 20h12"/><path d="M4.6 14.6l9-9a2 2 0 012.8 0l3 3a2 2 0 010 2.8L12 18.8H8.8z"/><path d="M9 10l6 6"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>', redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 000 10h3"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 013 0V12m0-6.5v-1a1.5 1.5 0 013 0V12m0-5.5a1.5 1.5 0 013 0V14a6 6 0 01-6 6h-1a6 6 0 01-5-2.7L4.2 14a1.5 1.5 0 012.4-1.8L8 14"/>',
  fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', pages: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  trash: '<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13"/>', key: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/>'
};
const logo = () => h('div.logo', { html: mascotSVG('happy') });

/* ---------- ลายมือ: IndexedDB (สำรอง: หน่วยความจำ) ---------- */
const InkDB = (() => {
  let dbp = null; const mem = new Map();
  const open = () => dbp || (dbp = new Promise(res => {
    try { const r = indexedDB.open('ascent-nb-ink', 1); r.onupgradeneeded = () => r.result.createObjectStore('ink'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch { res(null); }
  }));
  return {
    async get(k) { const db = await open(); if (!db) return mem.get(k) || []; return new Promise(res => { try { const q = db.transaction('ink').objectStore('ink').get(k); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); } catch { res([]); } }); },
    async set(k, v) { const db = await open(); if (!db) { mem.set(k, v); return; } try { db.transaction('ink', 'readwrite').objectStore('ink').put(v, k); } catch { mem.set(k, v); } }
  };
})();

/* ---------- ตรวจคำตอบ ---------- */
function parseNum(v) {
  const s = String(v ?? '').trim().replace(/,/g, '').replace(/−/g, '-').replace(/\s+/g, ' ');
  let m;
  if ((m = s.match(/^(-?\d+) (\d+)\/(\d+)$/))) { const w = +m[1], f = +m[2] / +m[3]; return w < 0 ? w - f : w + f; }
  if ((m = s.match(/^(-?\d*\.?\d+)\/(\d*\.?\d+)$/))) return +m[2] ? +m[1] / +m[2] : null;
  if (/^-?\d*\.?\d+$/.test(s)) return +s;
  return null;
}
function isRight(p, v) {
  if (v == null || v === '') return false;
  if (p.type === 'mc') return +v === +p.ans;
  const a = parseNum(v), b = parseNum(p.ans);
  if (a != null && b != null) return Math.abs(a - b) < 1e-9;
  return String(v).replace(/\s+/g, '').toLowerCase() === String(p.ans).replace(/\s+/g, '').toLowerCase();
}
const ansText = p => p.type === 'mc' ? `${TH[p.ans]}. ${p.choices[p.ans]}` : `${p.ans}${p.unit ? ' ' + p.unit : ''}`;
const fmtAns = p => p.type === 'mc' ? `${TH[p.ans]}. ${p.choices[p.ans]}` : `${/^\d{4,}$/.test(p.ans) ? fmt(+p.ans) : p.ans}${p.unit ? ' ' + p.unit : ''}`;

/* ---------- รูปประกอบโจทย์ (วาดเอง) ---------- */
const FIGS = {
  match: () => { let s = ''; for (let i = 0; i < 3; i++) { const x = 40 + i * 110; s += `<g stroke="#C98612" stroke-width="7" stroke-linecap="round"><path d="M${x} 30h100M${x} 130h100M${x} 30v100"/>${i === 2 ? `<path d="M${x + 100} 30v100"/>` : ''}</g>`; } return `<svg viewBox="0 0 420 160">${s}<g fill="#E5484D">${[0, 1, 2].map(i => `<circle cx="${40 + i * 110}" cy="30" r="6"/>`).join('')}</g><text x="210" y="155" text-anchor="middle" font-size="16" fill="#5E5883">3 รูป ใช้ 10 ก้าน</text></svg>`; },
  zigzag: () => `<svg viewBox="0 0 460 260" font-family="Nunito,sans-serif" font-weight="800" font-size="20"><g stroke="#2B2550" stroke-width="3"><path d="M30 50H430M30 210H430"/></g><g stroke="#2F7BD0" stroke-width="3" fill="none"><path d="M140 50L300 130L120 210"/></g><g fill="#2B2550"><circle cx="140" cy="50" r="5"/><circle cx="300" cy="130" r="5"/><circle cx="120" cy="210" r="5"/></g><text x="30" y="38">A</text><text x="140" y="38">B</text><text x="30" y="240">C</text><text x="114" y="240">D</text><text x="312" y="136">E</text><text x="176" y="80" fill="#E5484D" font-size="18">40°</text><text x="160" y="196" fill="#E5484D" font-size="18">35°</text><path d="M404 44l12 6-12 6M404 204l12 6-12 6" stroke="#2B2550" stroke-width="2.5" fill="none"/></svg>`,
  incircle: () => `<svg viewBox="0 0 260 260"><rect x="30" y="30" width="200" height="200" fill="#DCEBFA" stroke="#2B2550" stroke-width="3"/><circle cx="130" cy="130" r="100" fill="#fff" stroke="#2B2550" stroke-width="3"/><text x="130" y="252" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#2B2550">14 ซม.</text></svg>`,
  bars: () => { const v = [25, 40, 35, 50], d = ['จ.', 'อ.', 'พ.', 'พฤ.']; return `<svg viewBox="0 0 420 240" font-family="Nunito,sans-serif" font-size="15"><path d="M50 20V200H400" stroke="#2B2550" stroke-width="2" fill="none"/>${[0, 10, 20, 30, 40, 50].map(t => `<text x="42" y="${200 - t * 3.4 + 5}" text-anchor="end" fill="#5E5883">${t}</text><path d="M50 ${200 - t * 3.4}H400" stroke="#E7E2D8"/>`).join('')}${v.map((x, i) => `<rect x="${80 + i * 80}" y="${200 - x * 3.4}" width="44" height="${x * 3.4}" rx="4" fill="#4C9BF0"/><text x="${102 + i * 80}" y="222" text-anchor="middle" fill="#2B2550" font-weight="800">${d[i]}</text>`).join('')}<text x="12" y="14" fill="#5E5883">กล่อง</text></svg>`; }
};

/* ================= ห้องสมุด ================= */
function chStats(ch) { const ps = probsOf(ch); const done = ps.filter(p => S.ans[p.id]?.ok).length; return { n: ps.length, done }; }
function renderHome() {
  closeAll(); HOST && (HOST.scrollTop = 0);
  const open = S.exams.filter(e => !e.done);
  root.replaceChildren(h('main.nb-home.fade-in',
    h('header.nb-head', h('button.btn.sm.nb-back', { onclick: nbkClose }, ic(IC.back), 'กลับเกม'), logo(), h('div.grow', h('h1', 'สมุดโจทย์คณิต ป.6 เตรียมสอบเข้า ม.1'), h('p', '21 บท ครบทุกเรื่องของประถมปลาย · โจทย์ 3 ระดับ · 1 ข้อ 1 หน้า ซูมและเขียนทดได้เหมือน GoodNotes'))),
    h('section.exam-card',
      h('div.grow', h('h2', 'ข้อสอบรวมทุกบท'), h('p', 'สุ่มโจทย์จากทุกบท เลือกจำนวนข้อ ระดับ และจับเวลาได้ · ตรวจคะแนนตอนส่ง')),
      open.length ? h('button.btn.lg', { onclick: () => openExam(open[0]) }, 'ทำต่อ') : null,
      h('button.btn.accent.lg', { onclick: examModal }, 'เริ่มชุดใหม่')),
    S.exams.length ? h('div.hist', S.exams.slice(0, 4).map(e => h('div.hist-row', h('div.grow', h('b', e.title), h('div.hint', `${new Date(e.created).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })} · ${e.pids.length} ข้อ`)),
      e.done ? h('b.num', `${e.score}/${e.pids.length}`) : h('span.chip', 'ยังไม่ส่ง'),
      h('button.btn.sm', { onclick: () => e.done ? renderResult(e) : openExam(e) }, e.done ? 'ดูผล' : 'ทำต่อ')))) : null,
    h('h2.nb-sec', 'รายบท'),
    h('div.covers', NBK_CHAPTERS.map(c => { const st = chStats(c.id); return h('button.cover', { style: { '--cc': c.color }, onclick: () => renderChapter(c.id) },
      h('div.cv-n', c.n), h('div.cv-t', c.title),
      h('div.cv-lab', st.n ? `ถูก ${st.done}/${st.n} ข้อ` : 'ยังไม่มีโจทย์', h('div.cv-bar', h('i', { style: { width: (st.n ? st.done / st.n * 100 : 0) + '%' } })))); }))));
}

/* ================= หน้าบท ================= */
function renderChapter(id) {
  closeAll(); const c = chOf(id);
  root.replaceChildren(h('main.nb-ch.fade-in', { style: { '--cc': c.color } },
    h('div', h('button.btn.sm', { onclick: renderHome }, ic(IC.back), 'ห้องสมุด')),
    h('section.ch-hero', h('div.cv-n', c.n), h('div', h('div', { style: { opacity: .9, fontWeight: 700 } }, `บทที่ ${c.n}`), h('h1', c.title))),
    h('div.ch-body',
      h('section.topics', h('div.ls-start', h('div.grow', h('b', 'เรียนเนื้อหาทีละหัวข้อ'), h('small', `${c.topics.length} หัวข้อ · มีตัวอย่างและแบบฝึกหัดคั่น` + (S.learn[id]?.done ? ` · เรียนจบแล้ว ✓ (ลองทำถูก ${S.learn[id].score}/${S.learn[id].total})` : ''))),
          h('button.btn.lg.primary', { onclick: () => openLesson(id) }, S.learn[id]?.done ? 'เรียนอีกครั้ง' : 'เริ่มเรียน')),
        h('h2.nb-sec', { style: { margin: '0 2px' } }, 'สรุปเนื้อหา'), c.topics.map((t, i) => h('article.topic',
        h('h3', h('span.num', `${c.n}.${i + 1}`), t.t, h('button.btn.sm.ls-jump', { onclick: () => openLesson(id, i) }, 'เรียนหัวข้อนี้')), h('ul', t.pts.map(x => rich(h('li'), x)))))),
      h('aside.levels', h('h2.nb-sec', { style: { margin: '0 2px' } }, 'ฝึกทำโจทย์'), NBK_LEVELS.map(L => {
        const ps = probsOf(id, L.lv), ok = ps.filter(p => S.ans[p.id]?.ok).length, sample = ps.length && ps.every(p => p.sample);
        return h('button.lvbook', { style: { '--lc': L.color }, disabled: !ps.length, onclick: () => openNotebook({ title: `บทที่ ${c.n} ${c.title}`, sub: `${L.name} · ${L.sub}`, pids: ps.map(p => p.id), ctx: `p:${id}:${L.lv}`, mode: 'practice' }) },
          h('div.grow', h('b', L.name, sample ? h('span.lv-badge', 'ตัวอย่าง') : null), h('small', `${L.sub} · ${ps.length ? `${ps.length} ข้อ · ถูก ${ok}` : 'รอเพิ่มโจทย์'}`)),
          h('span.btn.sm' + (ps.length ? '.primary' : ''), ps.length ? 'เปิดสมุด' : '—'));
      }), h('p.hint', 'โจทย์ที่มีป้าย "ตัวอย่าง" แต่งขึ้นเพื่อทดลองระบบ ครูจะเพิ่มโจทย์จริงของแต่ละบทภายหลัง')))));
}


/* ================= บทเรียนทีละหัวข้อ (v347 ผู้ใช้ขอ: สรุปเนื้อหาเป็นการนำเสนอทีละประเด็น ทีละหน้า มีแบบฝึกหัดคั่น) =================
   ปก → [หัวข้อ: เปิดทีละประเด็น → ตัวอย่าง: เปิดทีละขั้น → ลองทำ: ต้องตอบถูกหรือดูเฉลยก่อนไปต่อ] × ทุกหัวข้อ → จบบท
   เนื้อหาหัวข้อจาก NBK_CHAPTERS[].topics · ตัวอย่างและแบบฝึกหัดจาก NBK_LEARN (nbklearn.js) */
const LFIG = {
  frac: () => { const bar = (y, n, d, col) => Array.from({ length: d }, (_, i) => `<rect x="${20 + i * 320 / d}" y="${y}" width="${320 / d}" height="44" fill="${i < n ? col : '#fff'}" stroke="#2B2550" stroke-width="2.5"/>`).join('');
    return `<svg viewBox="0 0 400 190" font-family="Nunito,sans-serif" font-weight="800" font-size="22" fill="#2B2550">${bar(20, 3, 4, '#FF9AA6')}<text x="350" y="50">3/4</text>${bar(110, 6, 8, '#7FC4F5')}<text x="350" y="140">6/8</text><text x="200" y="185" text-anchor="middle" font-size="17" font-weight="700">ส่วนที่ระบายยาวเท่ากัน</text></svg>`; },
  cmp: () => { const bar = (y, n, d, col) => Array.from({ length: d }, (_, i) => `<rect x="${20 + i * 312 / d}" y="${y}" width="${312 / d}" height="40" fill="${i < n ? col : '#fff'}" stroke="#2B2550" stroke-width="2"/>`).join('');
    return `<svg viewBox="0 0 400 140" font-family="Nunito,sans-serif" font-weight="800" font-size="20" fill="#2B2550">${bar(16, 5, 8, '#FF9AA6')}<text x="342" y="44">5/8</text>${bar(80, 7, 12, '#7FC4F5')}<text x="342" y="108">7/12</text></svg>`; },
  angles: () => { const A = (x, deg, lab) => { const r = 54, a = deg * Math.PI / 180, ex = x + r * Math.cos(a), ey = 92 - r * Math.sin(a); return `<g stroke="#2B2550" stroke-width="3" stroke-linecap="round"><line x1="${x}" y1="92" x2="${x + 62}" y2="92"/><line x1="${x}" y1="92" x2="${ex}" y2="${ey}"/></g><path d="M${x + 20} 92 A20 20 0 ${deg > 180 ? 1 : 0} 0 ${x + 20 * Math.cos(a)} ${92 - 20 * Math.sin(a)}" fill="none" stroke="#E5487A" stroke-width="3"/><text x="${x + 10}" y="140" text-anchor="middle" font-size="15" fill="#2B2550">${lab}</text>`; };
    return `<svg viewBox="0 0 420 150" font-family="IBM Plex Sans Thai Looped,sans-serif" font-weight="700">${A(30, 50, 'แหลม')}${A(120, 90, 'ฉาก')}${A(210, 135, 'ป้าน')}${A(300, 180, 'ตรง')}${A(380, 250, 'กลับ')}</svg>`; },
  circle: () => `<svg viewBox="0 0 300 220" font-family="IBM Plex Sans Thai Looped,sans-serif" font-weight="700" font-size="16"><circle cx="130" cy="110" r="90" fill="#EAF4FF" stroke="#2B2550" stroke-width="3"/><circle cx="130" cy="110" r="4" fill="#2B2550"/><line x1="130" y1="110" x2="220" y2="110" stroke="#E5487A" stroke-width="3.5"/><text x="175" y="102" text-anchor="middle" fill="#E5487A">รัศมี r</text><line x1="66" y1="46" x2="194" y2="174" stroke="#2F7BD0" stroke-width="3.5"/><text x="90" y="160" fill="#2F7BD0">เส้นผ่านศูนย์กลาง = 2r</text></svg>`
};
function lessonSlides(c) { const L = NBK_LEARN[c.id] || [], out = [{ k: 'cover' }];
  c.topics.forEach((t, i) => { const d = L[i] || {}; out.push({ k: 'topic', i, n: ((NBK_VIS[c.id] || [])[i] || t.pts).length }); if (d.ex) out.push({ k: 'ex', i, n: d.ex.steps.length + 2 }); if (d.q) out.push({ k: 'q', i, perm: shuffle(d.q.choices.map((_, j) => j)) }); });
  out.push({ k: 'end' }); return out; }
function openLesson(id, from = 0) {
  closeAll(); HOST && (HOST.scrollTop = 0);
  const c = chOf(id), L = NBK_LEARN[id] || [], SL = lessonSlides(c), nq = SL.filter(x => x.k === 'q').length;
  let k = Math.max(0, SL.findIndex(x => x.k === 'topic' && x.i === from)); if (!from) k = 0;
  let rev = 1; const passed = new Set(), first = new Set(), tries = {};
  const card = h('section.ls-card'), bar = h('div.ls-bar'), cnt = h('div.ls-cnt');
  const prevB = h('button.btn.lg.ls-prev', { onclick: () => go(-1) }, ic(IC.back), 'ย้อน');
  const nextB = h('button.btn.lg.primary.ls-next', { onclick: () => go(1) }, 'ถัดไป', ic(IC.next));
  const tag = (t, cls = '') => h('div.ls-tag' + cls, t), put = (...a) => card.replaceChildren(...a.filter(Boolean));
  const full = x => x.k === 'topic' || x.k === 'ex' ? x.n : 1;
  const canNext = () => { const x = SL[k]; if (x.k === 'q' && !passed.has(k)) return false; return k < SL.length - 1 || rev < full(x); };
  function draw() {
    const x = SL[k], t = c.topics[x.i], d = L[x.i] || {};
    bar.replaceChildren(...c.topics.map((_, i) => h('i' + (x.i === i ? '.cur' : '') + ((x.k === 'end' || (x.i != null && i < x.i)) ? '.on' : ''))));
    cnt.textContent = x.k === 'cover' ? 'เริ่มบทเรียน' : x.k === 'end' ? 'จบบท' : `หัวข้อ ${x.i + 1}/${c.topics.length}`;
    if (x.k === 'cover') put(tag(`บทที่ ${c.n}`), h('h1.ls-h', c.title), h('p.ls-lead', 'ในบทนี้เราจะเรียนทีละหัวข้อ แต่ละหัวข้อมีตัวอย่างและแบบฝึกหัดให้ลองทำ'),
      h('ol.ls-toc', c.topics.map((tp, i) => h('li', { onclick: e => { e.stopPropagation(); k = SL.findIndex(y => y.k === 'topic' && y.i === i); rev = 1; draw(); } }, h('b', `${c.n}.${i + 1}`), tp.t))));
    else if (x.k === 'topic' && (NBK_VIS[id] || [])[x.i]) { const vs = NBK_VIS[id][x.i], v = vs[Math.min(rev, vs.length) - 1];   /* v348: 1 ประเด็น = 1 หน้า ภาพใหญ่ + ข้อความสั้น */
      put(h('div.ls-vhead', tag(`${c.n}.${x.i + 1}`), h('h2.ls-h', t.t), h('div.ls-dots', vs.map((_, j) => h('i' + (j === rev - 1 ? '.cur' : j < rev ? '.on' : ''))))),
        h('div.ls-vis.new', { html: `<svg viewBox="0 0 640 300" class="ls-svg" role="img" aria-label="${esc(v.c)}">${v.f()}</svg>` }), rich(h('div.ls-cap.new'), v.c),
        rev < x.n ? h('div.ls-more', 'แตะเพื่อดูประเด็นถัดไป') : null); }
    else if (x.k === 'topic') { const pts = h('ul.ls-pts', t.pts.slice(0, rev).map((p, j) => rich(h('li.ls-pt' + (j === rev - 1 ? '.new' : '')), p)));
      put(tag(`${c.n}.${x.i + 1} · ประเด็น ${rev}/${x.n}`), h('h2.ls-h', t.t), d.fig ? h('div.ls-row', pts, h('div.ls-fig', { html: LFIG[d.fig]() })) : pts,
        rev < x.n ? h('div.ls-more', 'แตะเพื่อดูประเด็นถัดไป') : null); }
    else if (x.k === 'ex') { const e = d.ex, shown = Math.min(rev - 1, e.steps.length);
      put(tag(`${c.n}.${x.i + 1} · ตัวอย่าง`, '.ex'), rich(h('div.ls-exq'), e.q),
        h('ol.ls-steps', e.steps.slice(0, shown).map((p, j) => rich(h('li' + (j === shown - 1 ? '.new' : '')), p))),
        rev > e.steps.length + 1 ? rich(h('div.ls-ans.new'), 'ตอบ ' + e.ans) : h('div.ls-more', shown ? 'แตะเพื่อดูขั้นต่อไป' : 'ลองคิดเองก่อน แล้วแตะเพื่อดูวิธีทำทีละขั้น')); }
    else if (x.k === 'q') { const q = d.q, done = passed.has(k), sol = h('div.ls-sol' + (done ? '' : '.hide'));
      if (done) rich(sol, (first.has(k) ? 'ถูกต้อง! ' : 'เฉลย: ') + q.sol);
      const msg = h('div.ls-msg');
      const btns = x.perm.map((j, pos) => { const b = h('button.ls-c', { onclick: ev => { ev.stopPropagation(); pick(j, b); } }, h('b', TH[pos]), rich(h('span'), q.choices[j]));
        if (done && j === q.ans) b.classList.add('right'); return b; });
      const pick = (j, b) => { if (passed.has(k) || b.disabled) return; tries[k] = (tries[k] || 0) + 1;
        if (j === q.ans) { b.classList.add('right'); passed.add(k); if (tries[k] === 1) first.add(k); sfx.pop(6); rich(sol, 'ถูกต้อง! ' + q.sol); sol.classList.remove('hide'); msg.textContent = ''; btns.forEach(x2 => x2.disabled = true); paint(); return; }
        b.classList.add('wrong'); b.disabled = true; sfx.no && sfx.no();
        if (tries[k] >= 2) { passed.add(k); btns[x.perm.indexOf(q.ans)].classList.add('right'); btns.forEach(x2 => x2.disabled = true); rich(sol, 'เฉลย: ' + q.sol); sol.classList.remove('hide'); msg.textContent = ''; paint(); }
        else msg.textContent = 'ยังไม่ถูก ลองอีกครั้งนะ'; };
      if (done) btns.forEach(b => b.disabled = true);
      put(tag(`${c.n}.${x.i + 1} · ลองทำ`, '.q'), rich(h('div.ls-q'), q.q), h('div.ls-ch', btns), msg, sol); }
    else { const sc = first.size; S.learn[id] = { done: true, score: sc, total: nq, at: Date.now() }; save();
      const l1 = probsOf(id, 1);
      put(h('div.ls-end', h('div.ls-mas', { html: mascotSVG(sc >= nq * .7 ? 'wow' : 'happy') }), h('h1.ls-h', `เรียนจบบทที่ ${c.n} ${c.title}`),
        h('p.ls-lead', `แบบฝึกหัดคั่น ตอบถูกในครั้งแรก ${sc} จาก ${nq} ข้อ`),
        h('div.ls-endb', l1.length ? h('button.btn.lg.primary', { onclick: e => { e.stopPropagation(); openNotebook({ title: `บทที่ ${c.n} ${c.title}`, sub: `${LV(1).name} · ${LV(1).sub}`, pids: l1.map(p => p.id), ctx: `p:${id}:1`, mode: 'practice' }); } }, 'ทำโจทย์ระดับ 1 ต่อ') : null,
          h('button.btn.lg', { onclick: e => { e.stopPropagation(); renderChapter(id); } }, 'กลับหน้าบท'),
          h('button.btn.lg', { onclick: e => { e.stopPropagation(); passed.clear(); first.clear(); Object.keys(tries).forEach(q => delete tries[q]); k = 0; rev = 1; draw(); } }, 'เรียนอีกครั้ง'))));
      if (sc >= nq * .7) nbConfetti(80); }
    paint(); }
  function paint() { prevB.disabled = k === 0 && rev <= 1; nextB.disabled = !canNext(); nextB.classList.toggle('hidden', SL[k].k === 'end'); nextB.firstChild.textContent = SL[k].k === 'q' && !passed.has(k) ? 'ตอบก่อน' : 'ถัดไป'; }
  function go(dir) {
    const x = SL[k];
    if (dir > 0) { if (!canNext()) return; if (rev < full(x)) { rev++; sfx.pop && sfx.pop(Math.min(8, rev + 2)); } else { k++; rev = 1; sfx.page && sfx.page(); } }
    else { if (rev > 1 && x.k !== 'q') { rev--; } else if (k > 0) { k--; rev = full(SL[k]); } }
    draw(); }
  card.addEventListener('click', e => { const t = e.composedPath()[0]; if (t.closest && t.closest('button,li[onclick],.ls-toc li')) return; go(1); });
  const onKey = e => { if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } };
  addEventListener('keydown', onKey); NBV = { close() { removeEventListener('keydown', onKey); } };
  root.replaceChildren(h('main.ls.fade-in', { style: { '--cc': c.color } },
    h('header.ls-top', h('button.btn.sm', { onclick: () => renderChapter(id) }, ic(IC.back), 'หน้าบท'), h('div.ls-title', h('b', `บทที่ ${c.n} ${c.title}`), h('small', 'เรียนทีละหัวข้อ')), cnt),
    bar, card, h('footer.ls-foot', prevB, h('div.grow.ls-tip', 'แตะการ์ด หรือกด → เพื่อไปต่อ'), nextB)));
  draw(); }

/* ================= สมุด ================= */
let NBV = null;
function closeAll() { if (NBV) { NBV.close(); NBV = null; } $$('.drawer,.scrim').forEach(x => x.remove()); }
function openNotebook(o) {
  closeAll();
  const pids = o.pids.filter(byId); if (!pids.length) { toast('ยังไม่มีโจทย์'); return; }
  const exam = o.exam || null, mode = o.mode;
  let i = clamp(o.start ?? S.pos[o.ctx] ?? 0, 0, pids.length - 1), ink = null, saveT = null, solEl = null, kpEl = null, timerT = null;
  const paper = h('div.paper'), stage = h('main.nb-stage');
  const titleEl = h('div.nb-title', h('b', o.title), h('small', o.sub || ''));
  const pgBtn = h('button.pgbtn', { onclick: drawer });
  const ansBar = h('footer.nb-ans');
  const timerEl = exam && exam.mins && mode === 'exam' ? h('div.timer') : null;
  const ansOf = pid => exam ? exam.ans[pid] : S.ans[pid]?.v;
  /* เครื่องมือ */
  const COLORS = [['#2B2550', 'ดำ'], ['#E04D5E', 'แดง'], ['#2F7BD0', 'น้ำเงิน']];
  let tool = { kind: 'pen', color: COLORS[0][0] };
  const toolBtns = [];
  const tb = (label, child, pressed, on) => { const b = h('button.tool', { 'aria-label': label, title: label, 'aria-pressed': String(!!pressed), onclick: on }, child); return b; };
  const setTool = t => { tool = { ...tool, ...t }; ink.setTool(tool.kind === 'hl' ? { kind: 'hl', color: '#FFD45C' } : tool); paintTools(); };
  const penBtns = COLORS.map(([c, n]) => { const b = tb('ปากกา' + n, h('span.dot', { style: { '--c': c } }), false, () => setTool({ kind: 'pen', color: c })); b.dataset.c = c; return b; });
  const hlBtn = tb('ไฮไลต์', ic(IC.hl), false, () => setTool({ kind: 'hl' }));
  const erBtn = tb('ยางลบ', ic(IC.eraser), false, () => setTool({ kind: 'eraser' }));
  const fingerBtn = tb('เขียนด้วยนิ้ว', ic(IC.hand), false, () => { S.finger = !S.finger; save(); ink.fingerDraw = S.finger; paintTools(); toast(S.finger ? 'นิ้วเขียนได้ (ใช้ 2 นิ้วเลื่อน/ซูม)' : 'นิ้วใช้เลื่อนหน้า · เขียนด้วยปากกาหรือเมาส์'); });
  function paintTools() {
    penBtns.forEach(b => b.setAttribute('aria-pressed', String(tool.kind === 'pen' && b.dataset.c === tool.color)));
    hlBtn.setAttribute('aria-pressed', String(tool.kind === 'hl')); erBtn.setAttribute('aria-pressed', String(tool.kind === 'eraser'));
    fingerBtn.setAttribute('aria-pressed', String(!!S.finger)); fingerBtn.title = S.finger ? 'นิ้วเขียนได้' : 'นิ้วใช้เลื่อน';
  }
  const tools = h('div.tools', ...penBtns, hlBtn, erBtn, h('span.tsep'),
    tb('ย้อนกลับ', ic(IC.undo), false, () => ink.undo()), tb('ทำซ้ำ', ic(IC.redo), false, () => ink.redo()),
    tb('ลบลายมือหน้านี้', ic(IC.trash), false, async () => { if (await confirmBox('ลบลายมือทั้งหน้านี้?', 'กดย้อนกลับเพื่อคืนได้', 'ลบ')) ink.clear(); }),
    h('span.tsep'), fingerBtn, tb('พอดีหน้า', ic(IC.fit), false, () => ink.fit()));
  const top = h('header.nb-top',
    h('button.btn.sm.icon.ghost', { 'aria-label': 'กลับ', onclick: back }, ic(IC.back)), titleEl, tools, pgBtn, timerEl,
    exam && !exam.done ? h('button.btn.sm.accent', { onclick: () => submitExam(exam) }, 'ส่งข้อสอบ') : null);
  const view = h('div.nb', top, stage, ansBar);
  SR.append(view);
  stage.append(paper);
  ink = new Ink(stage, paper, { onChange: strokes => { clearTimeout(saveT); const k = inkKey(); saveT = setTimeout(() => InkDB.set(k, strokes), 400); }, onSwipe: d => go(i + d) });
  ink.fingerDraw = !!S.finger; setTool({}); window.__ink = ink;   /* ใช้ในการทดสอบ */
  const inkKey = () => `${exam ? 'e:' + exam.id : 'p'}:${pids[i]}`;
  const flush = () => { if (saveT) { clearTimeout(saveT); saveT = null; InkDB.set(inkKey(), ink.strokes); } };

  function paperFor(p, n) {
    const c = chOf(p.ch), L = LV(p.lv), a = ansOf(p.id), st = S.ans[p.id];
    const longCh = p.type === 'mc' && p.choices.some(x => x.length > 18);
    const stamp = mode === 'review' ? (isRight(p, a) ? h('div.pp-stamp.ok', 'ถูก') : h('div.pp-stamp.no', a == null || a === '' ? 'ไม่ได้ตอบ' : 'ผิด')) : (mode === 'practice' && st?.ok ? h('div.pp-stamp.ok', 'ถูก ✓') : null);
    paper.replaceChildren(...[
      h('div.pp-head', { style: { '--lc': L.color } }, h('span.pp-chip', `บทที่ ${c.n} ${c.title}`), h('span.pp-chip', { style: { background: L.color } }, L.name), h('span.grow'), h('span.pp-no', `ข้อ ${n + 1}`)),
      rich(h('div.pp-q'), p.q),
      p.svg && FIGS[p.svg] ? h('div.pp-fig', { html: FIGS[p.svg]() }) : p.img ? h('div.pp-fig', h('img', { src: p.img, alt: '' })) : null,
      p.type === 'mc' ? h('div.pp-choices' + (longCh ? '.long' : ''), p.choices.map((x, k) => h('div', h('b', TH[k] + '.'), rich(h('span'), x)))) : null,
      h('div.pp-work', h('span', 'พื้นที่ทดเลข')),
      stamp, p.sample ? h('div.pp-sample', 'โจทย์ตัวอย่าง · แต่งขึ้นเพื่อทดลองระบบ') : null].filter(Boolean));
  }
  async function show(n) {
    flush(); hideSol(); hideKeypad();
    i = clamp(n, 0, pids.length - 1); if (!exam) { S.pos[o.ctx] = i; save(); }
    const p = byId(pids[i]);
    paperFor(p, i); ink.load([]); ink.fit();
    const k = inkKey(); const strokes = await InkDB.get(k); if (inkKey() === k) ink.load(strokes);
    pgBtn.textContent = `ข้อ ${i + 1}/${pids.length}`;
    drawAnswer(p);
  }
  const go = n => { if (n < 0 || n >= pids.length) return; show(n); };

  /* --- แถบคำตอบ --- */
  function drawAnswer(p) {
    const a = ansOf(p.id), st = S.ans[p.id] || {}, review = mode === 'review', practice = mode === 'practice';
    const prev = h('button.nav', { 'aria-label': 'ข้อก่อนหน้า', disabled: i === 0, onclick: () => go(i - 1) }, ic(IC.prev));
    const next = h('button.nav', { 'aria-label': 'ข้อถัดไป', disabled: i === pids.length - 1, onclick: () => go(i + 1) }, ic(IC.next));
    const fb = h('div.fb');
    const solBtn = h('button.btn.sm.info', { onclick: () => showSol(p) }, 'ดูวิธีทำ');
    let area;
    const setFb = (cls, t) => { fb.className = 'fb ' + cls; fb.textContent = t; };
    if (p.type === 'mc') {
      area = h('div.mc', p.choices.map((x, k) => { const pressed = a != null && +a === k;
        const b = h('button.mcb', { 'aria-pressed': String(pressed), onclick: () => choose(k) }, TH[k], h('span', x.replace(/[{}]/g, '')));
        if (review || (practice && st.ok)) { if (k === p.ans) b.classList.add('right'); else if (pressed) b.classList.add('wrong'); }
        return b; }));
    } else {
      const inp = h('input.fill', { value: a ?? '', inputmode: 'none', autocomplete: 'off', placeholder: 'คำตอบ', 'aria-label': 'คำตอบ', readOnly: review,
        onfocus: () => { if (!review) showKeypad(inp, submitFill); }, onclick: () => { if (!review && inp.inputMode === 'none') showKeypad(inp, submitFill); }, onkeydown: e => { if (e.key === 'Enter') submitFill(); }, oninput: () => { if (exam) { exam.ans[p.id] = inp.value.trim(); save(); } } });
      if (review || (practice && st.ok)) inp.classList.add(isRight(p, a) ? 'right' : 'wrong');
      area = h('div.fillrow', inp, p.unit ? h('span.unit', p.unit) : null, !review && !exam ? h('button.btn.primary', { onclick: submitFill }, 'ตรวจ') : null,
        !review ? h('button.btn.sm.icon.ghost', { 'aria-label': 'แป้นพิมพ์', title: 'ใช้แป้นพิมพ์ของเครื่อง', onclick: () => { hideKeypad(); inp.inputMode = 'text'; inp.blur(); setTimeout(() => inp.focus(), 30); } }, ic(IC.key)) : null);
      function submitFill() { hideKeypad(); const v = inp.value.trim(); if (!v) { setFb('info', 'พิมพ์คำตอบก่อนนะ'); return; } if (exam) { exam.ans[p.id] = v; save(); setFb('info', 'บันทึกคำตอบแล้ว'); paintPg(); return; } grade(v, inp); }
    }
    function choose(k) {
      if (review) return;
      if (exam) { exam.ans[p.id] = k; save(); $$('.mcb', area).forEach((b, j) => b.setAttribute('aria-pressed', String(j === k))); setFb('info', 'บันทึกคำตอบแล้ว'); paintPg(); return; }
      if (st.ok) return;
      $$('.mcb', area).forEach((b, j) => b.setAttribute('aria-pressed', String(j === k)));
      grade(k, $$('.mcb', area)[k]);
    }
    function grade(v, el) {
      const ok = isRight(p, v), r = S.ans[p.id] = { ...(S.ans[p.id] || {}), v, n: (S.ans[p.id]?.n || 0) + 1, ok: ok || !!S.ans[p.id]?.ok }; save();
      if (ok) {
        SFX.fanfare?.(); setFb('ok', 'ถูกต้อง! เก่งมาก'); el.classList.remove('wrong'); el.classList.add('right');
        paperFor(p, i); solBtn.hidden = false; next.classList.add('pulse');
      } else {
        SFX.tap?.(); setFb('no', r.n >= 2 ? 'ยังไม่ถูก — ลองดูวิธีทำได้' : 'ยังไม่ถูก ลองทดใหม่อีกครั้ง');
        if (p.type === 'mc') { el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 900); } else { el.classList.remove('wrong'); void el.offsetWidth; el.classList.add('wrong'); }
        solBtn.hidden = r.n < 2;
      }
    }
    solBtn.hidden = !(review || st.ok || (st.n || 0) >= 2);
    if (review) setFb(isRight(p, a) ? 'ok' : 'no', isRight(p, a) ? 'ตอบถูก' : `เฉลย: ${fmtAns(p)}`);
    else if (exam) setFb('info', a != null && a !== '' ? 'บันทึกคำตอบแล้ว' : '');
    else if (st.ok) setFb('ok', 'ทำถูกแล้ว');
    ansBar.replaceChildren(...[prev, h('div.grow', h('div', { style: { display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' } }, area, fb)), exam && !review ? null : solBtn, next].filter(Boolean));
  }
  function showSol(p) {
    hideSol();
    solEl = h('div.sol', h('h3', 'วิธีทำ', h('span.grow'), h('button.btn.sm.ghost', { onclick: hideSol }, 'ปิด')),
      h('div.sol-ans', 'คำตอบ: ', rich(h('span'), fmtAns(p))), rich(h('div.sol-body'), p.sol || ''));
    ansBar.append(solEl);
  }
  function hideSol() { solEl?.remove(); solEl = null; }
  function showKeypad(inp, done) {
    if (kpEl) return; inp.inputMode = 'none';
    const put = t => { const s0 = inp.selectionStart ?? inp.value.length, e0 = inp.selectionEnd ?? s0; inp.value = inp.value.slice(0, s0) + t + inp.value.slice(e0); const c = s0 + t.length; try { inp.setSelectionRange(c, c); } catch { } inp.dispatchEvent(new Event('input')); };
    const keys = ['7', '8', '9', '/', '⌫', '4', '5', '6', '.', 'ล้าง', '1', '2', '3', '−', '␣', '0'];
    kpEl = h('div.keypad', { onpointerdown: e => e.preventDefault() }, keys.map(k => h('button', { onclick: () => {
      if (k === '⌫') { const s0 = inp.selectionStart ?? inp.value.length; if (s0 > 0) { inp.value = inp.value.slice(0, s0 - 1) + inp.value.slice(s0); try { inp.setSelectionRange(s0 - 1, s0 - 1); } catch { } inp.dispatchEvent(new Event('input')); } }
      else if (k === 'ล้าง') { inp.value = ''; inp.dispatchEvent(new Event('input')); }
      else put(k === '␣' ? ' ' : k === '−' ? '-' : k);
    } }, k === '␣' ? 'เว้น' : k)), h('button.k-ok', { onclick: () => done() }, exam ? 'บันทึก' : 'ตรวจ ✓'));
    ansBar.append(kpEl);
  }
  function hideKeypad() { kpEl?.remove(); kpEl = null; }
  const outside = e => { const t = e.composedPath ? e.composedPath()[0] : e.target; if (kpEl && t && t.nodeType === 1 && !kpEl.contains(t) && !t.closest('.fill')) hideKeypad(); };
  document.addEventListener('pointerdown', outside, true);

  /* --- สารบัญหน้า --- */
  function paintPg() { pgBtn.textContent = `ข้อ ${i + 1}/${pids.length}`; }
  function drawer() {
    const d = h('div.drawer', { onclick: e => { if (e.target === d) d.remove(); } }, h('div.drawer-in',
      h('h3', o.title), h('div.hint', o.sub || ''),
      h('div.legend', exam && mode !== 'review' ? [h('span', h('i', { style: { background: 'var(--sky-soft)' } }), 'ตอบแล้ว')] : [h('span', h('i', { style: { background: 'var(--mint-soft)' } }), 'ถูก'), h('span', h('i', { style: { background: 'var(--coral-soft)' } }), 'ยังไม่ถูก')]),
      h('div.tiles', pids.map((pid, k) => { const p = byId(pid), a = ansOf(pid), st = S.ans[pid];
        const cls = mode === 'review' ? (isRight(p, a) ? '.ok' : '.no') : exam ? (a != null && a !== '' ? '.ans' : '') : st?.ok ? '.ok' : st?.n ? '.no' : '';
        return h('button.tile' + cls + (k === i ? '.cur' : ''), { onclick: () => { d.remove(); go(k); } }, k + 1, h('small', `ระดับ ${p.lv}`)); }))));
    SR.append(d);
  }

  /* --- เวลา --- */
  function tick() {
    if (!timerEl || !exam || exam.done) return;
    const left = Math.max(0, exam.mins * 60000 - (Date.now() - exam.startAt));
    const m = Math.floor(left / 60000), s = Math.floor(left / 1000) % 60;
    timerEl.textContent = `${m}:${String(s).padStart(2, '0')}`; timerEl.classList.toggle('low', left < 5 * 60000);
    if (left <= 0) { toast('หมดเวลา ส่งข้อสอบอัตโนมัติ'); submitExam(exam, true); return; }
    timerT = setTimeout(tick, 500);
  }
  const onKey = e => {
    const t = e.composedPath ? e.composedPath()[0] : e.target; if (t && t.closest && t.closest('input,textarea')) return;
    if (e.key === 'ArrowRight') go(i + 1); else if (e.key === 'ArrowLeft') go(i - 1);
    else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? ink.redo() : ink.undo(); }
  };
  addEventListener('keydown', onKey);
  function back() { closeAll(); exam ? (mode === 'review' ? renderResult(exam) : renderHome()) : renderChapter(o.ctx.split(':')[1]); }
  NBV = { close() { flush(); clearTimeout(timerT); removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', outside, true); ink.destroy(); view.remove(); } };
  show(i); tick();
}

/* ================= ข้อสอบรวม ================= */
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
async function examModal() {
  let n = 20, lv = 0, mins = 60;
  const seg = (opts, cur, set) => { const s = h('div.seg', opts.map(([v, l]) => h('button', { type: 'button', 'aria-pressed': String(v === cur), onclick: e => { set(v); $$('button', s).forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }, l))); return s; };
  const body = h('div', { style: { display: 'grid', gap: '16px' } },
    h('div.field', h('span', 'จำนวนข้อ'), seg([[10, '10 ข้อ'], [20, '20 ข้อ'], [30, '30 ข้อ'], [0, 'ทั้งหมด']], n, v => n = v)),
    h('div.field', h('span', 'ระดับ'), seg([[0, 'ผสมทุกระดับ'], [1, 'ระดับ 1'], [2, 'ระดับ 2'], [3, 'ระดับ 3']], lv, v => lv = v)),
    h('div.field', h('span', 'จับเวลา'), seg([[0, 'ไม่จับ'], [30, '30 นาที'], [60, '60 นาที'], [90, '90 นาที']], mins, v => mins = v)),
    h('p.hint', 'ระบบเลือกโจทย์กระจายให้ครบทุกบทก่อน แล้วเรียงตามบท · ระหว่างทำจะยังไม่บอกถูกผิด ตรวจตอนกดส่ง'));
  if (!await modal('ข้อสอบรวมทุกบท', body, [{ label: 'ยกเลิก', value: false }, { label: 'เริ่มทำ', value: true, cls: 'primary' }])) return;
  const pool = NBK_PROBLEMS.filter(p => !lv || p.lv === lv);
  if (!pool.length) { toast('ยังไม่มีโจทย์ระดับนี้'); return; }
  /* กระจายทุกบท: สุ่มลำดับในแต่ละบท แล้วหยิบวนทีละบท */
  const byCh = NBK_CHAPTERS.map(c => shuffle(pool.filter(p => p.ch === c.id))).filter(a => a.length);
  const want = n ? Math.min(n, pool.length) : pool.length, picked = [];
  for (let r = 0; picked.length < want; r++) { let any = false; for (const a of shuffle(byCh)) { if (a[r] && picked.length < want) { picked.push(a[r]); any = true; } } if (!any) break; }
  const order = Object.fromEntries(NBK_CHAPTERS.map((c, k) => [c.id, k]));
  picked.sort((a, b) => order[a.ch] - order[b.ch] || a.lv - b.lv);
  const e = { id: Date.now().toString(36), title: `ข้อสอบรวม ${picked.length} ข้อ${lv ? ` · ระดับ ${lv}` : ''}`, created: Date.now(), startAt: Date.now(), mins, pids: picked.map(p => p.id), ans: {}, done: false };
  S.exams.unshift(e); S.exams = S.exams.slice(0, 30); save();
  openExam(e);
}
function openExam(e) { openNotebook({ title: e.title, sub: e.mins ? `จับเวลา ${e.mins} นาที` : 'ไม่จับเวลา', pids: e.pids, ctx: 'e:' + e.id, mode: 'exam', exam: e, start: 0 }); }
async function submitExam(e, force) {
  const blank = e.pids.filter(pid => e.ans[pid] == null || e.ans[pid] === '').length;
  if (!force && !(await confirmBox('ส่งข้อสอบ?', blank ? `ยังไม่ได้ตอบ ${blank} ข้อ` : 'ตอบครบทุกข้อแล้ว', 'ส่ง', 'accent'))) return;
  e.done = true; e.endAt = Date.now(); e.score = e.pids.filter(pid => isRight(byId(pid), e.ans[pid])).length; save();
  closeAll(); renderResult(e); if (e.score / e.pids.length >= .8) nbConfetti();
}
function renderResult(e) {
  closeAll();
  const ps = e.pids.map(byId).filter(Boolean), ok = p => isRight(p, e.ans[p.id]);
  const pct = Math.round(e.score / ps.length * 100), used = Math.round(((e.endAt || Date.now()) - e.startAt) / 60000);
  const rows = (key, list, name) => list.map(k => { const g = ps.filter(p => p[key] === k); if (!g.length) return null; const c = g.filter(ok).length;
    return h('tr', h('td', name(k)), h('td.num', `${c}/${g.length}`), h('td.bar', h('div.bar', h('i', { style: { width: c / g.length * 100 + '%', background: c / g.length >= .7 ? 'var(--mint)' : c / g.length >= .4 ? 'var(--gold)' : 'var(--coral)' } })))); });
  root.replaceChildren(h('main.nb-res.fade-in',
    h('div', h('button.btn.sm', { onclick: renderHome }, ic(IC.back), 'ห้องสมุด')),
    h('section.res-top', h('div.res-score', e.score, h('small', `/${ps.length}`)),
      h('div.grow', h('h1', { style: { margin: 0, color: 'var(--brand)' } }, pct >= 80 ? 'ยอดเยี่ยม!' : pct >= 50 ? 'ทำได้ดี สู้ต่อ!' : 'ฝึกเพิ่มอีกนิดนะ'),
        h('p', { style: { margin: '4px 0 0', color: 'var(--ink-2)' } }, `${e.title} · ถูก ${pct}% · ใช้เวลา ${used} นาที`)),
      h('button.btn.brand.lg', { onclick: () => openNotebook({ title: e.title, sub: 'ทบทวน: ดูเฉลยและวิธีทำ', pids: e.pids, ctx: 'e:' + e.id, mode: 'review', exam: e, start: Math.max(0, ps.findIndex(p => !ok(p))) }) }, 'ทบทวนข้อที่ผิด')),
    h('h2.nb-sec', 'แยกตามระดับ'),
    h('table.res-table', h('tbody', rows('lv', [1, 2, 3], k => `${LV(k).name} (${LV(k).sub})`))),
    h('h2.nb-sec', 'แยกตามบท'),
    h('table.res-table', h('tbody', rows('ch', NBK_CHAPTERS.map(c => c.id), k => `บทที่ ${chOf(k).n} ${chOf(k).title}`))),
    h('h2.nb-sec', 'ทุกข้อ'),
    h('div.tiles', { style: { maxWidth: '760px' } }, ps.map((p, k) => h('button.tile' + (ok(p) ? '.ok' : '.no'), { onclick: () => openNotebook({ title: e.title, sub: 'ทบทวน', pids: e.pids, ctx: 'e:' + e.id, mode: 'review', exam: e, start: k }) }, k + 1, h('small', `บท ${chOf(p.ch).n}`))))));
}


/* ---------- เปิด/ปิดสมุดทับเกม (shadow DOM: CSS ของสมุดกับเกมไม่ปนกัน) ---------- */
let HOST = null, SR = null, sepObs = null;
function nbkOpen() {
  if (HOST) return; sfx.page && sfx.page();
  HOST = document.createElement('div'); HOST.className = 'nbk-host'; HOST.setAttribute('role', 'dialog'); HOST.setAttribute('aria-label', 'สมุดโจทย์เตรียมสอบ ม.1');
  document.body.append(HOST); SR = HOST.attachShadow({ mode: 'open' });
  const st = document.createElement('style'); st.textContent = NBK_CSS; SR.append(st);
  root = h('div#app'); SR.append(h('div.nbk-root', root)); window.NBK_ON = true;
  /* “·” → ขีดสั้นแบบเดียวกับเกม */
  if (window.sepFix) { sepObs = new MutationObserver(ms => ms.forEach(m => { m.addedNodes.forEach(window.sepFix); if (m.type === 'characterData') window.sepFix(m.target); })); sepObs.observe(SR, { childList: true, subtree: true, characterData: true }); }
  renderHome(); }
function nbkClose() { if (!HOST) return; closeAll(); sepObs && sepObs.disconnect(); sepObs = null; HOST.remove(); HOST = SR = root = null; window.NBK_ON = false; sfx.page && sfx.page(); }
window.nbkClose = nbkClose;
return nbkOpen;
})();
