/* v492 ข้อเสนอ (ผู้ใช้ขอ: เครื่องหมายคูณ × หน้าตาคล้ายตัวแปร x ทำให้สับสน) — ม.ต้น (ลำน้ำ/นักสืบ/ขั้วโลก)
   เมื่อข้าง ๆ × มีตัวแปร (ตัวอักษรอังกฤษ) เช่น 3x × 2x, x × x, 3x × (2x + 5) → ใช้จุดคูณ ⋅ (U+22C5 — ไม่ใช่ · ที่ใช้คั่นประโยค) · เลขล้วน 3 × 5 คงเดิม
   ไม่แตะ: ปุ่ม/แป้นตัวเลข ช่องกรอก และส่วนที่ใส่ class mul-no */
const MF_W = new Set(['river', 'detect', 'polar']);
const mfTok = (s, left) => { const m = left ? s.match(/(\S{1,14})\s*$/) : s.match(/^\s*(\S{1,14})/); return m ? m[1] : ''; };
const mfVar = t => /[A-Za-z]/.test(t.replace(/^(cm|mm|km|m)$/, ''));
function mfNode(tn) {
  const s = tn.nodeValue; if (!s || s.indexOf('×') < 0) return; const p = tn.parentNode; if (!p || !p.closest || p.closest('button, .keypad, input, textarea, .mul-no, script, style')) return;
  const blk = p.closest('text, td, th, li, p, .cap, .opt, div, span') || p, all = []; const tw = document.createTreeWalker(blk, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) all.push(n);
  const k = all.indexOf(tn), before = all.slice(Math.max(0, k - 3), k).map(x => x.nodeValue).join(''), after = all.slice(k + 1, k + 4).map(x => x.nodeValue).join('');
  let out = '', ch = false; for (let i = 0; i < s.length; i++) { if (s[i] !== '×') { out += s[i]; continue; }
    const L = mfTok(before + s.slice(0, i), true), R = mfTok(s.slice(i + 1) + after, false);
    if ((mfVar(L) || mfVar(R)) && !/^10(?![\d.,])/.test(R)) { out += '⋅'; ch = true; } else out += '×'; } /* a × 10ⁿ (สัญกรณ์วิทยาศาสตร์) คง × */
  if (ch) tn.nodeValue = out; }
let mfQ = false;
function mfRun() { mfQ = false; if (!MF_W.has(document.body && document.body.dataset.world)) return; const st = document.getElementById('stage'); if (!st) return;
  const tw = document.createTreeWalker(st, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.nodeValue || '').indexOf('×') >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }), L = []; let n; while ((n = tw.nextNode())) L.push(n);
  L.forEach(tn => { try { mfNode(tn); } catch (e) {} }); }
const mfKick = () => { if (mfQ) return; mfQ = true; requestAnimationFrame(mfRun); };
if (typeof MutationObserver !== 'undefined') { const mfStart = () => { new MutationObserver(mfKick).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-world'] }); mfKick(); }; if (document.body) mfStart(); else addEventListener('DOMContentLoaded', mfStart); }
