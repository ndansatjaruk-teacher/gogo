/* v498 (ผู้ใช้ขอ): สีพจน์ตามดีกรีเหมือนกระดานดูภาพ v492 — เฉพาะหน้าสอน (ลองทำ/ลงมือเอง) เกมและบอสตัวหนังสือไม่มีสี
   ระบายพจน์ในข้อความ HTML ของ #stage เฉพาะบทเรียนในเมือง TCL_CITY (ม.2 บทที่ 6 พหุนาม 107, บทที่ 11 แยกตัวประกอบ 111)
   สีเดียวกับกระดาน D1B_DEG: ค่าคงตัว ส้ม · ดีกรี 1 เขียว · ดีกรี 2 ฟ้า · ดีกรี 3 ม่วง · เครื่องหมายสีหมึกเดิม
   ระบายเฉพาะนิพจน์ที่มีอย่างน้อย 2 พจน์ (3x² − 5x + 2, x + 3 ในวงเล็บ) — พจน์เดียวไม่ระบาย และไม่ระบายด่าน/ข้อที่ถามดีกรีหรือพจน์คล้าย (สีจะบอกคำตอบ)
   ไม่แตะ: แป้นตัวเลข ช่องกรอก ข้อความที่ผู้เขียนใส่สีไว้แล้ว (style color) และ class tcl-no */
const TCL_CITY = new Set([107, 111]), TCL_SKIP = new Set([8602, 8603, 8604, 8607]);
/* v498 (ผู้ใช้ขอ): เกมและบอสไม่มีสี — ระบายเฉพาะหน้าสอน (GAME_LID = 0) */
const TCL_ON = () => { if (typeof GAME_LID !== 'undefined' && GAME_LID) return false; const id = (typeof TEACH_LID !== 'undefined' && TEACH_LID) || 0; if (!id || typeof LESSONS === 'undefined' || typeof cityOf !== 'function') return false; if (TCL_SKIP.has(id)) return false; const L = LESSONS.find(x => x.id === id); const c = L && cityOf(L); return !!(c && TCL_CITY.has(c.id)); };
const TCL_T = '(?:\\d+(?:\\.\\d+)?)?(?:[xyab][²³⁴]?)+|\\d+(?:\\.\\d+)?';
const TCL_RX = new RegExp(`(?<![\\w.])(?:${TCL_T})(?:\\s*[+−-]\\s*(?:${TCL_T}))+(?![\\w.²³⁴])`, 'g');
const tclDeg = t => { let d = 0; t.replace(/([xyab])([²³⁴]?)/g, (m, v, e) => { d += e === '²' ? 2 : e === '³' ? 3 : e === '⁴' ? 4 : 1; return m; }); return Math.min(d, 3); };
const tclSpan = t => { const s = document.createElement('span'); s.className = 'tcl'; s.style.color = D1B_DEG[tclDeg(t)]; s.textContent = t; return s; };
function tclExpr(ex) { const f = document.createDocumentFragment(); ex.split(/(\s*[+−-]\s*)/).forEach((p, i) => { if (!p) return; if (i % 2) f.append(document.createTextNode(p)); else f.append(tclSpan(p)); }); return f; }
function tclNode(tn) { const s = tn.nodeValue, p = tn.parentNode; if (!s || !p || !p.closest || p.closest('.tcl, .keypad, input, textarea, .tcl-no, script, style, svg, [style*="color"]')) return;
  const opt = p.closest('.opt, button'); if (opt && !opt.classList.contains('opt')) return;
  TCL_RX.lastIndex = 0; let m, last = 0, any = false; const f = document.createDocumentFragment();
  while ((m = TCL_RX.exec(s))) { if (!/[xyab]/.test(m[0])) continue; any = true; f.append(s.slice(last, m.index)); f.append(tclExpr(m[0])); last = m.index + m[0].length; }
  if (!any) return; f.append(s.slice(last)); p.replaceChild(f, tn); }
let tclQ = false;
function tclRun() { tclQ = false; if (!TCL_ON()) return; const st = document.getElementById('stage'); if (!st) return; const qb = st.querySelector('.qbody, .boss-q, .q'); if (qb && /ดีกรี|คล้าย/.test(qb.textContent)) return;
  const tw = document.createTreeWalker(st, NodeFilter.SHOW_TEXT, { acceptNode: n => /[xyab]/.test(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }), L = []; let n; while ((n = tw.nextNode())) L.push(n);
  L.forEach(tn => { try { tclNode(tn); } catch (e) { } }); }
const tclKick = () => { if (tclQ) return; tclQ = true; requestAnimationFrame(tclRun); };
if (typeof MutationObserver !== 'undefined' && typeof window !== 'undefined') { const tclStart = () => { new MutationObserver(tclKick).observe(document.body, { childList: true, subtree: true, characterData: true }); tclKick(); }; if (document.body) tclStart(); else addEventListener('DOMContentLoaded', tclStart); }
