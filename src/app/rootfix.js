/* v489 ข้อเสนอ (ผู้ใช้ขอ: "แก้เรื่อง square root ทำให้มันเหมือนจริง") — เครื่องหมายกรณฑ์มีขีดคลุมตัวที่อยู่ใต้ราก ทั้งเกม ไม่ต้องแก้ทีละหน้า
   √41 → √‾41‾ · √(9² + 40²) → √‾9² + 40²‾ (ขีดคลุมแทนวงเล็บ) · ∛ ก็เหมือนกัน
   · HTML (โจทย์ ตัวเลือก คำอธิบาย การ์ด): แยกเป็น <span class="rt"><span class="rt-s">√</span><span class="rt-r">…</span></span> ขีดบนเป็นเส้นขอบบน
   · SVG (กระดานดูภาพ รูป): ไม่แตะตัวข้อความ — วัดตำแหน่งตัวอักษร (getExtentOfChar) แล้ววาดเส้นขีด .rt-bar ต่อจากหัวของ √ ไปจนสุดตัวที่อยู่ใต้ราก
   ไม่แตะ: ช่องกรอก (input/textarea) · ส่วนที่ใส่ class rt-no */
const RT_RX = /([√∛])(\((?:[^()]|\([^()]*\))*\)|[0-9]+(?:[.,][0-9]+)*[²³]?|[A-Za-zθπ][²³]?(?![A-Za-z])|[฀-๿]+)/g;
const rtRad = m => m[2][0] === '(' && m[2].endsWith(')') ? m[2].slice(1, -1) : m[2];
function rtHTMLNode(tn) {
  const s = tn.nodeValue; if (!s || !/[√∛]/.test(s)) return; const p = tn.parentNode; if (!p || p.closest && p.closest('.rt, .rt-no, input, textarea, script, style, svg, [contenteditable]')) return;
  RT_RX.lastIndex = 0; let m, last = 0, any = false; const fr = document.createDocumentFragment();
  while ((m = RT_RX.exec(s))) { any = true; if (m.index > last) fr.append(s.slice(last, m.index));
    const w = document.createElement('span'); w.className = 'rt'; const sg = document.createElement('span'); sg.className = 'rt-s'; sg.textContent = m[1]; const r = document.createElement('span'); r.className = 'rt-r'; r.textContent = rtRad(m); w.append(sg, r); fr.append(w); last = m.index + m[0].length; }
  if (!any) return; if (last < s.length) fr.append(s.slice(last)); p.replaceChild(fr, tn); }
function rtSVGText(t) {
  const tx = t.textContent || ''; if (t.__rt === tx && t.__rtBars && t.__rtBars.every(b => b.isConnected)) return; (t.__rtBars || []).forEach(b => b.remove()); t.__rtBars = []; t.__rt = tx;
  if (!/[√∛]/.test(tx) || t.closest('.rt-no, defs, marker')) return; let ext; try { ext = i => t.getExtentOfChar(i); ext(0); } catch (e) { return; }
  const cs = getComputedStyle(t), col = cs.fill && cs.fill !== 'none' ? cs.fill : '#2B2550', fs = parseFloat(cs.fontSize) || 16;
  RT_RX.lastIndex = 0; let m; const hide = []; while ((m = RT_RX.exec(tx))) { const iS = m.index, paren = m[2][0] === '(', i0 = iS + 1 + (paren ? 1 : 0), i1 = iS + m[0].length - 1 - (paren ? 1 : 0); if (i1 < i0) continue;
    let a, b, sg; try { sg = ext(iS); a = ext(i0); b = ext(i1); } catch (e) { continue; }
    const y = sg.y + sg.height * .17, x0 = sg.x + sg.width * .86, x1 = b.x + b.width + fs * .04, sw = Math.max(1.2, fs * .065);
    const bar = document.createElementNS('http://www.w3.org/2000/svg', 'path'); bar.setAttribute('class', 'rt-bar'); bar.setAttribute('d', `M${x0.toFixed(1)} ${y.toFixed(1)} H${x1.toFixed(1)}`); bar.setAttribute('stroke', col); bar.setAttribute('stroke-width', sw.toFixed(2)); bar.setAttribute('fill', 'none'); bar.setAttribute('stroke-linecap', 'round');
    if (t.getAttribute('transform')) bar.setAttribute('transform', t.getAttribute('transform')); t.after(bar); t.__rtBars.push(bar);
    if (paren) hide.push(iS + 1, iS + m[0].length - 1); }
  if (hide.length && !t.children.length) { /* วงเล็บรอบตัวใต้รากไม่ต้องเขียน ขีดคลุมแทนแล้ว — ทำให้โปร่งใส (ตำแหน่งตัวอักษรเดิม) */ const e = c => c.replace(/&/g, '&amp;').replace(/</g, '&lt;'); let h = '', k = 0; hide.sort((x, y) => x - y).forEach(i => { h += e(tx.slice(k, i)) + `<tspan fill-opacity="0">${e(tx[i])}</tspan>`; k = i + 1; }); h += e(tx.slice(k)); t.innerHTML = h; t.__rt = t.textContent; } }
let rtQ = false;
function rtRun() { rtQ = false; const st = document.getElementById('stage') || document.body; if (!st) return;
  const tw = document.createTreeWalker(st, NodeFilter.SHOW_TEXT, { acceptNode: n => /[√∛]/.test(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }), L = []; let n; while ((n = tw.nextNode())) L.push(n);
  L.forEach(tn => { try { if (tn.parentNode && tn.parentNode.closest && tn.parentNode.closest('svg')) return; rtHTMLNode(tn); } catch (e) {} });
  st.querySelectorAll('svg text').forEach(t => { if ((t.textContent || '').match(/[√∛]/) || t.__rtBars) { try { rtSVGText(t); } catch (e) {} } }); }
const rtKick = () => { if (rtQ) return; rtQ = true; requestAnimationFrame(rtRun); };
if (typeof MutationObserver !== 'undefined') { const rtStart = () => { new MutationObserver(rtKick).observe(document.body, { childList: true, subtree: true, characterData: true }); rtKick(); }; if (document.body) rtStart(); else addEventListener('DOMContentLoaded', rtStart); }
