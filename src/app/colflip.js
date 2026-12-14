/* v479 (ผู้ใช้ขอ): ตั้งบวก ลบ คูณ — เครื่องหมาย + − × อยู่ด้านขวา ระหว่างแถวบนกับแถวล่าง แบบใบงาน
     ⎡  1 2 +
     ⎣  1 1        (เดิมเครื่องหมายอยู่ซ้ายของแถวล่าง)
   ทำทีเดียวทั้งเกม ไม่ต้องแก้ทีละหน้า:
   · ตาราง HTML (display:grid เช่น .p4col ของ colWork / p4colHTML / e4ColHTML …) — ย้ายช่องแรกของทุกแถว (ช่องเครื่องหมาย) ไปท้ายแถว
     ทำเฉพาะตารางที่ช่องแรกของทุกแถวว่างหรือเป็นเครื่องหมาย · เครื่องหมายได้ class cf-sg (ยกขึ้นครึ่งแถว)
   · รูป SVG (กระดานดูภาพ) — ข้อความ + − × ที่อยู่ซ้ายของแถวตัวเลข และมีแถวตัวเลขอยู่ด้านบนตรงหลักกัน → ย้ายไปขวาสุด กึ่งกลางระหว่างสองแถว
   ไม่แตะ: หารยาว (.ldiv / SVG ที่มี .cf-no) · ตารางที่ใส่ class cf-no */
const CF_OP = /^[+−×]$/, CF_N = /^[\d?□][\d,.]*$/;
function cfTracks(g) { const t = g.style.gridTemplateColumns || getComputedStyle(g).gridTemplateColumns || ''; const out = []; let d = 0, cur = '';
  for (const ch of t.trim()) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ' ' && !d) { if (cur) out.push(cur); cur = ''; } else cur += ch; } if (cur) out.push(cur);
  const ex = []; out.forEach(x => { const m = x.match(/^repeat\((\d+),\s*(.+)\)$/); if (m) for (let i = 0; i < +m[1]; i++) ex.push(m[2]); else ex.push(x); }); return ex; }
function cfGrid(g) {
  if (g.__cfHTML === g.innerHTML || g.closest('.cf-no, .ldiv')) return; const T = cfTracks(g), N = T.length; if (N < 3) return;
  const rows = []; let cur = null, col = 0;
  for (const el of g.children) { const st = el.style.gridColumn || '', m = st.match(/span\s*(\d+)/), sp = m ? +m[1] : 1, fix1 = /^\s*1\s*\//.test(st);
    if (!cur || col + sp > N || (fix1 && col > 0)) { cur = []; rows.push(cur); col = 0; } cur.push({ el, sp, c0: col }); col += sp; if (col >= N) { cur = null; col = 0; } }
  let hasSg = false; for (const r of rows) { if (r.length === 1 && r[0].sp >= N) continue; const f = r[0], t = (f.el.textContent || '').trim(); if (f.sp !== 1) return; if (t && !CF_OP.test(t)) return; if (t && r.length > 1 && r.slice(1).some(x => CF_N.test((x.el.textContent || '').trim()))) hasSg = true; }
  if (!hasSg) return;
  for (const r of rows) { if (r.length === 1 && r[0].sp >= N) continue; const f = r[0].el, last = r[r.length - 1].el; if (f === last) continue; last.after(f); if (CF_OP.test((f.textContent || '').trim())) f.classList.add('cf-sg'); }
  g.style.gridTemplateColumns = [...T.slice(1), T[0]].join(' '); g.classList.add('cf-flip'); g.__cfHTML = g.innerHTML; }
function cfTable(tb) {
  if (tb.__cfHTML === tb.innerHTML || tb.closest('.cf-no, .ldiv')) return; const R = [...tb.rows]; if (R.length < 3) return; let hasSg = false;
  for (const r of R) { const f = r.cells[0]; if (!f || f.colSpan > 1 || f.rowSpan > 1) return; const t = (f.textContent || '').trim(); if (t && !CF_OP.test(t)) return; if (t && [...r.cells].slice(1).some(c => CF_N.test((c.textContent || '').trim()))) hasSg = true; }
  if (!hasSg) return;
  for (const r of R) { const f = r.cells[0]; r.appendChild(f); if (CF_OP.test((f.textContent || '').trim())) f.classList.add('cf-sg'); }
  tb.classList.add('cf-flip'); tb.__cfHTML = tb.innerHTML; }
/* v484: เส้นใต้ของการตั้งหลัก — เส้นตรงแนวนอนใต้แถวล่าง (ไม่เกิน ~1.6 แถว) ยาวตั้งแต่ตำแหน่งเครื่องหมายเดิมจนสุดแถว */
function cfUnder(svg, rL, rR, rowY, H) { const W = rR - rL;
  return [...svg.querySelectorAll('path, line, rect')].some(e => { if (e.closest('defs')) return false; if (e.tagName === 'path' && /[CcQqAaSsTt]/.test(e.getAttribute('d') || '')) return false; /* เส้นโค้ง (ขีดเส้นใต้แบบโค้ง) ไม่ใช่เส้นใต้คำตอบ */ const r = e.getBoundingClientRect(); if (!r.width || r.height > Math.max(5, H * .18)) return false;
    if (e.tagName === 'rect' && r.height > 4) return false; const cy = (r.top + r.bottom) / 2; return cy > rowY + H * .25 && cy < rowY + H * 1.7 && r.width >= W * .8 && r.left <= rL + H * .6 && r.right >= rR - H * .4 && r.left >= rL - H * 4.5 && r.right <= rR + H * 4.5; }); } /* เส้นยาวเกินแถวมาก (เส้นจำนวน แกน) ไม่ใช่เส้นใต้คำตอบ */
function cfSvg(svg) {
  if (svg.querySelector('.cf-no') || svg.closest('.cf-no')) return;
  const all = [...svg.querySelectorAll('text')].filter(t => !t.children.length && !t.closest('defs, .r4d-tmp') && !t.__hid && t.style.visibility !== 'hidden'), /* v482: ข้อความของรูปก่อนหน้าที่กำลังจางหาย ไม่นับ (เคยทำให้ + ไปอยู่กลางแถว) */ ops = all.filter(t => !t.dataset.cf && CF_OP.test((t.textContent || '').trim())); if (!ops.length) return;
  const R0 = t => { const r = t.getBoundingClientRect(); return r.width ? { t, l: r.left, r: r.right, cy: (r.top + r.bottom) / 2, h: r.height, w: r.width, n: CF_N.test((t.textContent || '').trim()), d: /^[.,]$/.test((t.textContent || '').trim()), eq: /^[=?]$/.test((t.textContent || '').trim()) } : null; };
  const T = all.map(R0).filter(Boolean);
  for (const o of ops) { const dup = all.find(t => t !== o && t.dataset.cf && t.dataset.ox === o.getAttribute('x') && t.dataset.oy === o.getAttribute('y') && t.textContent === o.textContent);
    if (dup) { o.setAttribute('x', dup.getAttribute('x')); o.setAttribute('y', dup.getAttribute('y')); o.classList.add('cf-sg'); o.dataset.cf = 1; o.dataset.ox = dup.dataset.ox; o.dataset.oy = dup.dataset.oy; continue; } /* กระดานทำให้ดูวาดเครื่องหมายเดิมซ้ำในขั้นถัดไป → ย้ายตามตัวแรก */
    const so = T.find(x => x.t === o); if (!so) continue; const H = so.h;
    const lineOf = (yc, x0, x1) => { const c = T.filter(x => x.t !== o && Math.abs(x.cy - yc) < H * 0.42 && x.l > x0 - 2 && x.r < x1).sort((p, q) => p.l - q.l), out = []; for (const x of c) { if (x.d) continue; if (!x.n) { if (out.length) break; else continue; } if (out.length && x.l - out[out.length - 1].r > H * 4) break; out.push(x); } return out; };
    const row = lineOf(so.cy, so.r, so.r + H * 14); if (!row.length || row[0].l - so.r > H * 3.6) continue;
    if (T.some(x => x.eq && Math.abs(x.cy - so.cy) < H * 0.42 && x.l > so.r && x.l - Math.max(...row.map(y => y.r)) < H * 2.5)) continue; /* ประโยคแนวนอน “… = …” ไม่ใช่ตั้งหลัก */
    const rowY = row.reduce((a, x) => a + x.cy, 0) / row.length, rL = row[0].l, rR = Math.max(...row.map(x => x.r));
    const ups = T.filter(x => x.n && x.cy < rowY - H * 0.55 && x.cy > rowY - H * 2.6 && x.l > rL - H * 4 && x.r < rR + H * 1.2); if (!ups.length) continue;
    const aY = Math.max(...ups.map(x => x.cy)), arow = ups.filter(x => Math.abs(x.cy - aY) < H * 0.42), aR = Math.max(...arow.map(x => x.r));
    if (Math.abs(aR - rR) > H * 0.45) continue; /* หลักหน่วยของสองแถวตรงกัน = ตั้งหลักจริง (ไม่ใช่ประโยคแนวนอน) */
    if (!cfUnder(svg, Math.min(rL, so.l), rR, rowY, H)) continue; /* v484 (ผู้ใช้ขอ): ต้องมีเส้นใต้คำตอบแบบตั้งหลักจริง — สมการแนวนอนบนกระดาน (2³ × 4² / = 2³ × (2²)²) ไม่ย้ายเครื่องหมาย */
    const nx = Math.max(rR, aR) + H * 0.55 + so.w / 2, ny = (rowY + aY) / 2, k = (() => { try { const b = o.getBBox(); return b.width ? b.width / so.w : 1; } catch (e) { return 1; } })();
    const dx = (nx - (so.l + so.r) / 2) * k, dy = (ny - so.cy) * k;
    o.dataset.ox = o.getAttribute('x') || ''; o.dataset.oy = o.getAttribute('y') || ''; o.setAttribute('x', +(o.getAttribute('x') || 0) + dx); o.setAttribute('y', +(o.getAttribute('y') || 0) + dy); o.classList.add('cf-sg'); o.dataset.cf = 1; }
}
let cfQ = false; const cfSt = () => document.getElementById('stage') || document.body;
const cfRun = () => { cfQ = false; const st = cfSt(); if (!st) return; st.querySelectorAll('svg').forEach(s => { try { cfSvg(s); } catch (e) {} }); cfHtml(); };
/* v482 (ผู้ใช้ขอ — กดตอบแล้วโจทย์ขยับ): ตาราง/กริด HTML สลับทันทีใน MutationObserver (ก่อนวาดจอ) ไม่รอเฟรมถัดไป */
const cfHtml = () => { const st = cfSt(); if (!st) return; st.querySelectorAll('table').forEach(t => { try { cfTable(t); } catch (e) {} });
  st.querySelectorAll('.p4col, .e4col, .cw, [style*="grid-template-columns"]').forEach(g => { try { if (g.__cfHTML !== g.innerHTML && getComputedStyle(g).display.includes('grid')) cfGrid(g); } catch (e) {} }); };
const cfKick = () => { cfHtml(); if (cfQ) return; cfQ = true; requestAnimationFrame(cfRun); };
if (typeof MutationObserver !== 'undefined') { const cfStart = () => { new MutationObserver(cfKick).observe(document.body, { childList: true, subtree: true }); cfKick(); }; if (document.body) cfStart(); else addEventListener('DOMContentLoaded', cfStart); }
