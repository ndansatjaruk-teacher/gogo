/* v345 สมุดเตรียมสอบ ม.1: CSS ที่ใส่ใน shadow DOM ของสมุด (จากต้นแบบ Arena + ปุ่มของเกม) — แก้ที่นี่ */
const NBK_CSS = `/* =========================================================
   THE ASCENT · ARENA — design system
   ใช้ token เดียวกับเกม "ผจญภัยไปกับ The Ascent" + สีแบรนด์จากโลโก้
   ========================================================= */
:host{
  /* แบรนด์ (จากไฟล์โลโก้) */
  --brand:#145DA0; --brand-2:#0E4A82; --brand-soft:#E3EEF9; --star:#FBCA41;
  /* surfaces */
  --bg:#FBF6EC; --bg-2:#F4EDDF; --surface:#FFFDF8; --surface-2:#F7F2E8; --well:#F1EBDF;
  /* ink */
  --ink:#2B2550; --ink-2:#5E5883; --ink-3:#9C97B6; --hair:rgba(43,37,80,.08); --hair-2:rgba(43,37,80,.14);
  /* roles */
  --gold:#F5B52E; --gold-2:#E09A12; --gold-soft:#FFF1C9;
  --sky:#4C9BF0; --sky-2:#2F7BD0; --sky-soft:#E4F0FF;
  --mint:#2FBF8C; --mint-2:#1E9C70; --mint-soft:#DDF5EA;
  --coral:#FF6F7D; --coral-2:#E04D5E; --coral-soft:#FFE6E8;
  --lilac:#8E7CF0; --lilac-soft:#EEEBFF;
  /* ตัวเลือกคำตอบ: สีและสัญลักษณ์ตรงกันทั้งจอครูและจอนักเรียน */
  --cA:#E5484D; --cA2:#B8333A; --cB:#2F7BD0; --cB2:#1F5FA6; --cC:#F2B12A; --cC2:#C98A0E; --cD:#1FA67A; --cD2:#14805D;
  /* type */
  --font:'IBM Plex Sans Thai Looped','Thonburi','Sukhumvit Set',system-ui,sans-serif;
  --font-num:'Nunito','IBM Plex Sans Thai Looped',system-ui,sans-serif;
  /* space · radius · elevation · motion */
  --s1:4px; --s2:8px; --s3:12px; --s4:16px; --s5:24px; --s6:32px; --s7:48px;
  --r-sm:10px; --r-md:14px; --r-lg:20px; --r-xl:28px; --r-pill:999px;
  --e1:0 1px 2px rgba(43,37,80,.06),0 2px 6px rgba(43,37,80,.05);
  --e2:0 2px 4px rgba(43,37,80,.05),0 10px 24px -6px rgba(43,37,80,.12);
  --e3:0 4px 8px rgba(43,37,80,.06),0 24px 48px -12px rgba(43,37,80,.22);
  --inset:inset 0 2px 4px rgba(43,37,80,.08),inset 0 0 0 1px rgba(43,37,80,.05);
  --rim:inset 0 1px 0 rgba(255,255,255,.7);
  --ease:cubic-bezier(.22,1,.36,1); --spring:cubic-bezier(.34,1.56,.64,1);
  --t1:150ms; --t2:250ms; --t3:400ms;
  --safe-b:env(safe-area-inset-bottom,0px); --safe-t:env(safe-area-inset-top,0px);
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.nbk-root{margin:0;min-height:100%;color:var(--ink);font-family:var(--font);font-size:17px;line-height:1.5;
  -webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%}
.nbk-root{background:
  radial-gradient(1200px 600px at 8% -10%,#FFF6DA 0,transparent 60%),
  radial-gradient(900px 600px at 105% 10%,#EAF3FF 0,transparent 55%),
  radial-gradient(900px 700px at 50% 120%,#EAF7EF 0,transparent 60%),
  var(--bg);background-attachment:fixed}
.nbk-root:after{content:"";position:fixed;inset:0;pointer-events:none;opacity:.35;mix-blend-mode:multiply;z-index:0;
  background-image:radial-gradient(rgba(43,37,80,.05) 1px,transparent 1.2px);background-size:22px 22px}
.game,.game *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.game input,.game textarea{-webkit-user-select:text;user-select:text}
button{font-family:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0;font-size:inherit}
input,textarea,select{font-family:inherit;font-size:17px;color:var(--ink)}
.num{font-family:var(--font-num);font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
[hidden]{display:none!important}
#app{position:relative;z-index:1;min-height:100%;display:flex;flex-direction:column}

/* ---------- ปุ่ม 2.5D (ภาษาเดียวกับเกม) ---------- */
.btn{--c:var(--surface);--c2:#E7E0D1;--fg:var(--ink);
  display:inline-flex;align-items:center;justify-content:center;gap:var(--s2);min-height:52px;padding:0 var(--s5);
  border-radius:var(--r-md);font-size:18px;font-weight:700;color:var(--fg);letter-spacing:.01em;white-space:nowrap;
  background:linear-gradient(180deg,color-mix(in srgb,var(--c) 88%,#fff) 0%,var(--c) 100%);
  box-shadow:0 4px 0 var(--c2),var(--rim),0 8px 16px -6px rgba(43,37,80,.25);
  transform:translateY(0);transition:transform var(--t1) var(--ease),box-shadow var(--t1) var(--ease),filter var(--t1),opacity var(--t2)}
.btn svg{width:22px;height:22px;flex:none}
@media (hover:hover){.btn:hover{transform:translateY(-1px);filter:brightness(1.03)}}
.btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--c2),var(--rim),0 2px 4px -2px rgba(43,37,80,.2)}
.btn:disabled,.btn[aria-disabled=true]{--c:#EEE9DF;--c2:#DDD6C8;--fg:#B3ADC4;box-shadow:0 3px 0 var(--c2);pointer-events:none}
.btn.primary{--c:var(--mint);--c2:var(--mint-2);--fg:#fff}
.btn.brand{--c:var(--brand);--c2:var(--brand-2);--fg:#fff}
.btn.accent{--c:var(--gold);--c2:var(--gold-2);--fg:#4A3200}
.btn.info{--c:var(--sky);--c2:var(--sky-2);--fg:#fff}
.btn.danger{--c:var(--coral);--c2:var(--coral-2);--fg:#fff}
.btn.lg{min-height:62px;padding:0 var(--s6);font-size:21px;border-radius:var(--r-lg)}
.btn.xl{min-height:72px;padding:0 40px;font-size:24px;border-radius:var(--r-lg)}
.btn.sm{min-height:42px;padding:0 var(--s4);font-size:15px;border-radius:var(--r-sm)}
.btn.icon{width:52px;padding:0}
.btn.sm.icon{width:42px}
.btn.ghost{--c:transparent;--c2:transparent;box-shadow:none;background:transparent}
.btn.ghost:active{background:var(--hair)}

/* ---------- การ์ด / ฟอร์ม ---------- */
.card{background:var(--surface);border-radius:var(--r-xl);box-shadow:var(--e2),var(--rim);padding:var(--s5)}
.well{background:var(--well);border-radius:var(--r-lg);box-shadow:var(--inset);padding:var(--s4)}
.field{display:flex;flex-direction:column;gap:6px}
.field>span{font-size:15px;font-weight:700;color:var(--ink-2)}
.input{width:100%;min-height:54px;padding:10px 16px;border-radius:var(--r-md);border:2px solid var(--hair-2);background:#fff;
  font-size:19px;outline:none;transition:border-color var(--t1),box-shadow var(--t1)}
.input:focus{border-color:var(--sky);box-shadow:0 0 0 4px var(--sky-soft)}
textarea.input{min-height:96px;resize:vertical;line-height:1.5}
.input.code{font-family:var(--font-num);font-weight:900;font-size:34px;letter-spacing:.18em;text-align:center}
.hint{font-size:14px;color:var(--ink-2)}
.err{color:var(--coral-2);font-weight:700;font-size:15px;min-height:22px}
.chip{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 14px;border-radius:var(--r-pill);background:var(--surface);
  box-shadow:var(--e1);font-weight:700;font-size:15px}
.seg{display:inline-flex;background:var(--well);border-radius:var(--r-pill);padding:4px;box-shadow:var(--inset);gap:2px;flex-wrap:wrap}
.seg button{min-height:40px;padding:0 14px;border-radius:var(--r-pill);font-weight:700;font-size:15px;color:var(--ink-2)}
.seg button[aria-pressed=true]{background:#fff;color:var(--ink);box-shadow:var(--e1)}
.switch{display:flex;align-items:center;gap:12px;cursor:pointer;font-weight:600}
.switch input{appearance:none;width:52px;height:30px;border-radius:99px;background:#DDD6C8;position:relative;flex:none;transition:background var(--t2);cursor:pointer}
.switch input:after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:var(--e1);transition:transform var(--t2) var(--spring)}
.switch input:checked{background:var(--mint)}
.switch input:checked:after{transform:translateX(22px)}

/* ---------- แถบบน ---------- */
.topbar{display:flex;align-items:center;gap:var(--s3);padding:calc(10px + var(--safe-t)) clamp(12px,2.4vw,28px) 10px;position:relative;z-index:5}
.topbar .logo{height:clamp(34px,4.4vw,46px);width:auto;display:block;filter:drop-shadow(0 2px 3px rgba(20,93,160,.15))}
.topbar .grow{flex:1}
.topbar .title{font-weight:700;color:var(--ink-2);font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.brandword{font-family:var(--font-num);font-weight:900;color:var(--brand);letter-spacing:.06em;font-size:15px}
.codechip{display:flex;align-items:center;gap:10px;background:var(--surface);border-radius:var(--r-pill);box-shadow:var(--e1);padding:4px 6px 4px 16px;font-weight:700}
.codechip .num{font-size:24px;color:var(--brand);letter-spacing:.08em}
.codechip small{color:var(--ink-2);font-size:13px}

/* ---------- ตัวละคร ---------- */
svg.char{display:block;width:100%;height:auto;overflow:visible}
.char .c-body{transform-origin:60px 122px;animation:cIdle 3s ease-in-out infinite}
.char .c-eyes{transform-box:fill-box;transform-origin:center;animation:cBlink 4.8s infinite}
.char .c-arm{transform-box:fill-box}
.char .c-balloon{transform-origin:104px 96px;animation:cSway 3.4s ease-in-out infinite}
.char .c-z{animation:cZz 2.4s ease-out infinite}
.char .c-think{animation:cThink 1.6s ease-in-out infinite}
.char .c-glow{transform-origin:60px 72px;animation:cGlow 1.6s ease-in-out infinite}
.char.hop .c-body{animation:cHop 900ms var(--spring) infinite}
.char.cheer .c-body{animation:cCheer 1.1s var(--ease) infinite}
.char.cheer .c-al{transform-origin:100% 100%;animation:cWaveL .55s ease-in-out infinite alternate}
.char.cheer .c-ar{transform-origin:0 100%;animation:cWaveR .55s ease-in-out infinite alternate}
.char.happy .c-body{animation:cHappy 1.4s ease-in-out infinite}
.char.think .c-body{animation:cThinkB 2.2s ease-in-out infinite}
.char.ack .c-body{animation:cAck 700ms var(--spring) 1}
.char.sleepy{filter:grayscale(.7) opacity(.55)}
.char.still .c-body,.char.still .c-eyes{animation:none}
@keyframes cIdle{0%,100%{transform:none}50%{transform:translateY(-2px) scale(1.015,.985)}}
@keyframes cBlink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
@keyframes cHop{0%,100%{transform:none}30%{transform:translateY(-14px) scale(.96,1.05)}60%{transform:translateY(0) scale(1.06,.94)}}
@keyframes cCheer{0%,100%{transform:none}25%{transform:translateY(-12px) rotate(-4deg)}50%{transform:translateY(0) scale(1.04,.96)}75%{transform:translateY(-10px) rotate(4deg)}}
@keyframes cWaveL{from{transform:rotate(-10deg)}to{transform:rotate(12deg)}}
@keyframes cWaveR{from{transform:rotate(10deg)}to{transform:rotate(-12deg)}}
@keyframes cHappy{0%,100%{transform:none}50%{transform:translateY(-5px) rotate(2deg)}}
@keyframes cThinkB{0%,100%{transform:rotate(0)}50%{transform:rotate(-4deg) translateY(-1px)}}
@keyframes cAck{0%{transform:none}30%{transform:translateY(-16px) scale(.95,1.06)}60%{transform:scale(1.08,.92)}100%{transform:none}}
@keyframes cSway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}}
@keyframes cZz{from{transform:translate(-4px,6px);opacity:0}40%{opacity:1}to{transform:translate(4px,-8px);opacity:0}}
@keyframes cThink{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes cGlow{0%,100%{opacity:.6}50%{opacity:1}}
.pop-in{animation:popIn 560ms var(--spring) both}
@keyframes popIn{0%{transform:translateY(24px) scale(.4);opacity:0}60%{opacity:1}100%{transform:none}}
.fade-in{animation:fadeIn var(--t3) var(--ease) both}
@keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

/* ---------- สัญลักษณ์ตัวเลือก ---------- */
.sym{width:1em;height:1em;display:inline-block;vertical-align:-.12em}
.opt-A{--oc:var(--cA);--oc2:var(--cA2);--ofg:#fff}
.opt-B{--oc:var(--cB);--oc2:var(--cB2);--ofg:#fff}
.opt-C{--oc:var(--cC);--oc2:var(--cC2);--ofg:#3A2700}
.opt-D{--oc:var(--cD);--oc2:var(--cD2);--ofg:#fff}

/* ---------- ข้อความคณิต ---------- */
.rich{overflow-wrap:anywhere}
.rich .frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .12em;line-height:1.05;font-size:.92em}
.rich .frac>span{padding:0 .14em}
.rich .frac>span:first-child{border-bottom:.08em solid currentColor;padding-bottom:.04em}
.rich .frac>span:last-child{padding-top:.06em}
.rich sup,.rich sub{font-size:.62em;line-height:0}
.rich .sqrt{white-space:nowrap}
.rich .sqrt .rad{border-top:.07em solid currentColor;padding:0 .1em;margin-left:.02em}
.rich .katex{font-size:1.02em}

/* ---------- แถบความคืบหน้า ---------- */
.bar{height:10px;border-radius:99px;background:var(--well);box-shadow:var(--inset);overflow:hidden}
.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--brand),#3C8AD8);transition:width var(--t3) var(--ease)}

/* ---------- toast / modal / banner ---------- */
.toast{position:fixed;left:50%;bottom:calc(24px + var(--safe-b));transform:translate(-50%,20px);opacity:0;z-index:50;
  background:var(--ink);color:#fff;font-weight:700;padding:12px 20px;border-radius:var(--r-pill);box-shadow:var(--e3);
  transition:opacity var(--t2),transform var(--t2) var(--spring);pointer-events:none;max-width:90vw;text-align:center}
.toast.on{opacity:1;transform:translate(-50%,0)}
.scrim{position:fixed;inset:0;z-index:40;background:rgba(43,37,80,.38);display:grid;place-items:center;padding:20px;animation:fadeIn var(--t2) both;overflow:auto}
.modal{background:var(--surface);border-radius:var(--r-xl);box-shadow:var(--e3);padding:var(--s6) var(--s5) var(--s5);width:min(560px,100%);
  display:flex;flex-direction:column;gap:var(--s4);animation:popIn 420ms var(--spring) both}
.modal h2{margin:0;font-size:24px}
.modal .row{display:flex;gap:var(--s3);justify-content:flex-end;flex-wrap:wrap}
.netbar{position:fixed;top:calc(8px + var(--safe-t));left:50%;transform:translateX(-50%);z-index:45;background:var(--gold-soft);color:#6B4A00;
  border-radius:var(--r-pill);padding:8px 18px;font-weight:700;font-size:15px;box-shadow:var(--e2);display:flex;gap:8px;align-items:center}
.netbar i{width:10px;height:10px;border-radius:50%;background:var(--gold);animation:cGlow 1s infinite}
.spin{width:22px;height:22px;border-radius:50%;border:3px solid var(--hair-2);border-top-color:var(--brand);animation:spin .8s linear infinite;display:inline-block}
@keyframes spin{to{transform:rotate(360deg)}}
.center{flex:1;display:grid;place-items:center;padding:24px;text-align:center}

/* ---------- confetti ---------- */
.confetti{position:fixed;inset:0;pointer-events:none;z-index:30;overflow:hidden}
.confetti i{position:absolute;top:-20px;width:10px;height:16px;border-radius:3px;animation:fall linear forwards}
@keyframes fall{to{transform:translate3d(var(--dx),110vh,0) rotate(var(--r));}}

@media (prefers-reduced-motion:reduce){
  *,*:before,*:after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}
  .confetti{display:none}
}

/* =========================================================
   สมุดโจทย์ The Ascent — ใช้ token เดียวกับเกม (../css/arena.css)
   หน้าโจทย์ = กระดาษ 1 แผ่นต่อ 1 ข้อ ซูม/เลื่อน/เขียนทดได้แบบ GoodNotes
   ========================================================= */
.nbk-root{overflow-x:clip}
.nb-home,.nb-ch,.nb-res{width:min(1180px,100%);margin:0 auto;padding:calc(10px + var(--safe-t)) clamp(14px,3vw,32px) 48px;display:flex;flex-direction:column;gap:18px}
.nb-head{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.nb-head .logo{height:46px}
.nb-head h1{margin:0;font-size:clamp(22px,2.6vw,30px);line-height:1.2;color:var(--brand)}
.nb-head p{margin:2px 0 0;color:var(--ink-2)}
.nb-head .grow{flex:1;min-width:200px}
h2.nb-sec{margin:8px 2px 0;font-size:21px}

/* ปกสมุด */
.covers{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:18px 16px}
.cover{position:relative;aspect-ratio:3/4;border-radius:10px 16px 16px 10px;background:var(--cc);color:#fff;text-align:left;display:flex;flex-direction:column;padding:14px 14px 12px 24px;
  box-shadow:inset 9px 0 0 rgba(0,0,0,.14),inset 11px 0 0 rgba(255,255,255,.16),0 2px 4px rgba(43,37,80,.12),0 14px 24px -12px rgba(43,37,80,.45);transition:transform var(--t2) var(--spring)}
.cover:active{transform:scale(.97)}
@media (hover:hover){.cover:hover{transform:translateY(-3px) rotate(-.4deg)}}
.cover:after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(135deg,rgba(255,255,255,.28),transparent 42%,rgba(0,0,0,.08));pointer-events:none}
.cover .cv-n{font-family:var(--font-num);font-weight:900;font-size:46px;line-height:1;opacity:.95}
.cover .cv-t{font-weight:700;font-size:18px;line-height:1.3;margin-top:6px;text-shadow:0 1px 2px rgba(0,0,0,.18)}
.cover .cv-lab{background:#fff;color:var(--ink);border-radius:6px;padding:8px 10px;margin-top:auto;font-size:13px;font-weight:700;box-shadow:0 1px 2px rgba(0,0,0,.12)}
.cv-bar{height:6px;border-radius:99px;background:var(--well);overflow:hidden;margin-top:6px}
.cv-bar i{display:block;height:100%;background:var(--mint)}
.exam-card{display:flex;gap:20px;align-items:center;flex-wrap:wrap;padding:20px 24px;border-radius:var(--r-xl);color:#fff;
  background:linear-gradient(120deg,var(--brand) 0%,#2F7BD0 60%,#4C9BF0 100%);box-shadow:var(--e2)}
.exam-card h2{margin:0;font-size:24px}.exam-card p{margin:4px 0 0;opacity:.92}
.exam-card .grow{flex:1;min-width:220px}
.hist{display:flex;flex-direction:column;gap:8px}
.hist-row{display:flex;gap:12px;align-items:center;background:var(--surface);border-radius:var(--r-md);box-shadow:var(--e1);padding:10px 14px}
.hist-row .grow{flex:1;min-width:0}
.hist-row b.num{font-size:22px;color:var(--brand)}

/* หน้าบท */
.ch-hero{display:flex;gap:18px;align-items:center;padding:18px 22px;border-radius:var(--r-xl);color:#fff;background:var(--cc);box-shadow:var(--e2)}
.ch-hero .cv-n{font-family:var(--font-num);font-weight:900;font-size:54px;line-height:1}
.ch-hero h1{margin:0;font-size:clamp(24px,3vw,34px)}
.ch-body{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(300px,1fr);gap:20px;align-items:start}
.topics{display:flex;flex-direction:column;gap:12px}
.topic{background:var(--surface);border-radius:var(--r-lg);box-shadow:var(--e1);padding:14px 18px}
.topic h3{margin:0 0 6px;font-size:18px;display:flex;gap:10px;align-items:baseline}
.topic h3 .num{color:var(--cc);font-size:16px}
.topic ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px;font-size:16.5px}
.levels{display:flex;flex-direction:column;gap:12px;position:sticky;top:12px}
.lvbook{display:flex;gap:14px;align-items:center;background:var(--surface);border-radius:var(--r-lg);box-shadow:var(--e2);padding:12px 14px;text-align:left;width:100%;border-left:10px solid var(--lc)}
.lvbook .grow{flex:1;min-width:0}
.lvbook b{font-size:18px;display:block}
.lvbook small{color:var(--ink-2)}
.lvbook[disabled]{opacity:.55}
.lv-badge{display:inline-block;font-size:12px;font-weight:700;border-radius:99px;padding:1px 8px;background:var(--gold-soft);color:#7A4E00;margin-left:6px;vertical-align:2px}
@media (max-width:860px){.ch-body{grid-template-columns:1fr}.levels{position:static}}

/* ================= สมุด (หน้าโจทย์) ================= */
.nb{position:fixed;inset:0;display:flex;flex-direction:column;background:#E7E2D8;z-index:2}
.nb-top{display:flex;align-items:center;gap:8px;padding:calc(6px + var(--safe-t)) 10px 6px;background:color-mix(in srgb,var(--surface) 94%,transparent);box-shadow:0 1px 0 var(--hair-2);flex-wrap:wrap;z-index:3}
.nb-title{min-width:0;flex:1}
.nb-title b{display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nb-title small{color:var(--ink-2);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.tools{display:flex;gap:4px;align-items:center;background:var(--well);border-radius:99px;padding:3px;box-shadow:var(--inset)}
.tool{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:var(--ink-2)}
.tool svg{width:22px;height:22px}
.tool[aria-pressed=true]{background:#fff;box-shadow:var(--e1);color:var(--ink)}
.tool .dot{width:18px;height:18px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.tool[aria-pressed=true] .dot{box-shadow:0 0 0 3px #fff,0 0 0 5px var(--c)}
.tsep{width:1px;height:24px;background:var(--hair-2);margin:0 2px}
.pgbtn{min-height:40px;padding:0 14px;border-radius:99px;background:var(--surface);box-shadow:var(--e1);font-weight:700;font-family:var(--font-num)}
.timer{font-family:var(--font-num);font-weight:900;font-size:20px;color:var(--brand);background:var(--surface);border-radius:99px;padding:4px 14px;box-shadow:var(--e1)}
.timer.low{color:var(--coral-2);animation:cGlow 1s infinite}
.nb-stage{position:relative;flex:1;min-height:0;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;cursor:crosshair}
.nb-stage.pan{cursor:grab}
.ink-canvas{position:absolute;inset:0;z-index:2;pointer-events:none}
.paper{position:absolute;left:0;top:0;width:840px;height:1188px;transform-origin:0 0;background:#fff;border-radius:6px;
  box-shadow:0 1px 2px rgba(43,37,80,.12),0 18px 40px -18px rgba(43,37,80,.35);pointer-events:none;display:flex;flex-direction:column;padding:44px 56px 40px;color:#1F1B3A}
.pp-head{display:flex;align-items:center;gap:10px;font-size:17px;color:var(--ink-2);margin-bottom:22px}
.pp-head .grow{flex:1}
.pp-chip{border-radius:99px;padding:3px 12px;font-weight:700;font-size:15px;color:#fff;background:var(--lc,#4C9BF0)}
.pp-no{font-family:var(--font-num);font-weight:900;font-size:22px;color:var(--brand)}
.pp-q{font-size:28px;line-height:1.55;font-weight:500}
.pp-fig{display:flex;justify-content:center;margin:18px 0 4px}
.pp-fig svg{width:auto;max-width:460px;height:260px}
.pp-fig img{max-width:100%;max-height:420px;object-fit:contain}
.pp-choices{display:grid;grid-template-columns:1fr 1fr;gap:10px 30px;margin-top:20px;font-size:26px}
.pp-choices.long{grid-template-columns:1fr}
.pp-choices div{display:flex;gap:10px}
.pp-choices b{font-weight:700;color:var(--brand)}
.pp-work{flex:1;margin-top:26px;border-radius:8px;position:relative;
  background-image:radial-gradient(circle,#CFCAD9 1.4px,transparent 1.6px);background-size:28px 28px;background-position:14px 14px}
.pp-work span{position:absolute;top:-22px;left:0;font-size:14px;color:var(--ink-3)}
.pp-stamp{position:absolute;right:56px;top:96px;transform:rotate(-8deg);border:4px solid currentColor;border-radius:12px;padding:6px 16px;font-weight:900;font-size:26px;opacity:.85}
.pp-stamp.ok{color:var(--mint-2)}.pp-stamp.no{color:var(--coral-2)}
.pp-sample{position:absolute;left:56px;bottom:14px;font-size:13px;color:var(--ink-3)}

/* แถบคำตอบ */
.nb-ans{display:flex;align-items:center;gap:10px;padding:8px 10px calc(8px + var(--safe-b));background:var(--surface);box-shadow:0 -1px 0 var(--hair-2);z-index:3;flex-wrap:wrap;position:relative}
.nb-ans .grow{flex:1;min-width:0}
.nav{width:52px;height:52px;border-radius:50%;background:var(--well);display:grid;place-items:center;box-shadow:var(--inset);flex:none}
.nav svg{width:24px;height:24px}
.nav:disabled{opacity:.35}
.mc{display:flex;gap:8px;flex-wrap:wrap}
.mcb{min-width:64px;min-height:52px;padding:0 14px;border-radius:var(--r-md);background:#fff;box-shadow:0 3px 0 #E0D9CB,var(--e1);font-weight:700;font-size:20px;display:flex;align-items:center;gap:8px;max-width:260px}
.mcb span{font-size:15px;font-weight:600;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mcb[aria-pressed=true]{background:var(--brand);color:#fff;box-shadow:0 3px 0 var(--brand-2)}
.mcb[aria-pressed=true] span{color:#fff}
.mcb.right{background:var(--mint);color:#fff;box-shadow:0 3px 0 var(--mint-2)}
.mcb.wrong{background:var(--coral);color:#fff;box-shadow:0 3px 0 var(--coral-2)}
.fillrow{display:flex;gap:8px;align-items:center}
.fill{min-width:150px;max-width:240px;min-height:52px;font-size:24px;font-family:var(--font-num);font-weight:800;text-align:center;border-radius:var(--r-md);border:2px solid var(--hair-2);background:#fff;padding:0 10px;outline:none}
.fill:focus{border-color:var(--sky);box-shadow:0 0 0 4px var(--sky-soft)}
.fill.right{border-color:var(--mint);background:var(--mint-soft)}
.fill.wrong{border-color:var(--coral);background:var(--coral-soft);animation:shake .35s}
@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.unit{font-weight:700;color:var(--ink-2)}
.fb{font-weight:700;font-size:16px}
.fb.ok{color:var(--mint-2)}.fb.no{color:var(--coral-2)}.fb.info{color:var(--ink-2)}
.keypad{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:var(--surface);border-radius:var(--r-lg);box-shadow:var(--e3);padding:10px;display:grid;grid-template-columns:repeat(5,56px);gap:8px;z-index:5}
.keypad button{height:52px;border-radius:var(--r-md);background:#fff;box-shadow:0 3px 0 #E0D9CB,var(--e1);font-family:var(--font-num);font-weight:800;font-size:22px}
.keypad button:active{transform:translateY(2px);box-shadow:0 1px 0 #E0D9CB}
.keypad .k-ok{background:var(--mint);color:#fff;box-shadow:0 3px 0 var(--mint-2);grid-column:span 2;font-size:18px}

/* วิธีทำ */
.sol{position:absolute;left:0;right:0;margin-inline:auto;bottom:calc(100% + 10px);width:min(720px,calc(100% - 20px));max-height:min(55vh,460px);overflow:auto;background:var(--surface);
  border-radius:var(--r-xl);box-shadow:var(--e3);padding:18px 22px;z-index:6;animation:popIn 380ms var(--spring) both}
.sol h3{margin:0 0 8px;display:flex;gap:10px;align-items:center}
.sol h3 .grow{flex:1}
.sol .sol-ans{font-size:20px;font-weight:700;color:var(--mint-2);margin-bottom:8px}
.sol .sol-body{font-size:19px;line-height:1.7;white-space:normal}

/* สารบัญหน้า */
.drawer{position:fixed;inset:0;z-index:20;background:rgba(43,37,80,.3);display:flex;justify-content:flex-end;animation:fadeIn var(--t2) both}
.drawer-in{width:min(380px,92vw);background:var(--surface);height:100%;padding:calc(14px + var(--safe-t)) 16px 16px;overflow:auto;box-shadow:var(--e3)}
.drawer h3{margin:0 0 4px}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px;margin-top:12px}
.tile{aspect-ratio:3/4;border-radius:8px;background:#fff;box-shadow:var(--e1),inset 0 0 0 2px var(--hair-2);font-family:var(--font-num);font-weight:900;font-size:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;position:relative}
.tile small{font-family:var(--font);font-size:11px;font-weight:600;color:var(--ink-3)}
.tile.cur{box-shadow:0 0 0 3px var(--brand),var(--e1)}
.tile.ok{background:var(--mint-soft)}.tile.no{background:var(--coral-soft)}.tile.ans{background:var(--sky-soft)}
.legend{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;color:var(--ink-2);margin-top:8px}
.legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:-1px}

/* ผลสอบ */
.res-top{display:flex;gap:24px;align-items:center;flex-wrap:wrap;padding:24px;border-radius:var(--r-xl);background:var(--surface);box-shadow:var(--e2)}
.res-score{font-family:var(--font-num);font-weight:900;font-size:clamp(56px,8vw,88px);line-height:1;color:var(--brand)}
.res-score small{font-size:.45em;color:var(--ink-3)}
.res-top .grow{flex:1;min-width:220px}
.res-table{width:100%;border-collapse:collapse;background:var(--surface);border-radius:var(--r-lg);overflow:hidden;box-shadow:var(--e1)}
.res-table th,.res-table td{padding:10px 14px;border-bottom:1px solid var(--hair);text-align:left}
.res-table td.num,.res-table th.num{text-align:right;font-family:var(--font-num);font-weight:800}
.res-table .bar{width:120px}
@media (max-width:700px){
  .nb-top .tools{order:5;width:100%;justify-content:center}
  .mcb span{display:none}
  .keypad{grid-template-columns:repeat(5,50px)}
}

/* ปุ่มแบบเดียวกับเกม (คัดลอกจาก src/style.css) */
.btn{--c:var(--surface);--c2:#E7E0D1;--fg:var(--ink);
  display:inline-flex;align-items:center;justify-content:center;gap:var(--s2);min-height:52px;padding:0 var(--s5);
  border-radius:var(--r-md);font-size:var(--fs-btn);font-weight:700;color:var(--fg);letter-spacing:.01em;
  background:linear-gradient(180deg,color-mix(in srgb,var(--c) 88%,#fff) 0%,var(--c) 100%);
  box-shadow:0 4px 0 var(--c2),var(--rim),0 8px 16px -6px rgba(43,37,80,.25);
  transform:translateY(0);transition:transform var(--t1) var(--ease),box-shadow var(--t1) var(--ease),filter var(--t1),opacity var(--t2)}
.btn .ic{width:20px;height:20px}
@media (hover:hover){.btn:hover{transform:translateY(-1px);filter:brightness(1.03)}}
.btn:active,.btn.kb-hit{transform:translateY(3px);box-shadow:0 1px 0 var(--c2),var(--rim),0 2px 4px -2px rgba(43,37,80,.2)}
.btn.btn:disabled,.btn.btn[aria-disabled=true]{--c:#EEE9DF;--c2:#DDD6C8;--fg:#B3ADC4;box-shadow:0 3px 0 var(--c2);pointer-events:none}
.btn.primary{--c:var(--mint);--c2:var(--mint-2);--fg:#fff}
.btn.accent{--c:var(--gold);--c2:var(--gold-2);--fg:#4A3200}
.btn.info{--c:var(--sky);--c2:var(--sky-2);--fg:#fff}
.btn.danger{--c:var(--coral);--c2:var(--coral-2);--fg:#fff}
.btn.lg{min-height:60px;padding:0 var(--s6);font-size:clamp(18px,2cqw,22px);border-radius:var(--r-lg)}
.btn.sm{min-height:42px;padding:0 var(--s4);font-size:15px;border-radius:var(--r-sm)}
.btn.icon{width:52px;padding:0}
.btn.sm.icon{width:42px}
.dsep{display:inline-block;width:.9em;height:2px;border-radius:2px;background:currentColor;opacity:.55;vertical-align:middle;margin:0 .45em;font-style:normal}
.nb-back{flex:none}
.nb-head .logo{width:56px;height:56px;flex:none}.nb-head .logo svg{width:100%;height:100%}

/* v347 บทเรียนทีละหัวข้อ */
.ls{width:100%;height:100vh;height:100dvh;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;padding:12px clamp(14px,3vw,32px) 14px;max-width:1180px;margin:0 auto}
.ls-top{display:flex;align-items:center;gap:14px}
.ls-title{flex:1;min-width:0;display:flex;flex-direction:column}
.ls-title b{font-size:20px;line-height:1.2}.ls-title small{color:var(--ink-2)}
.ls-cnt{font-weight:700;color:var(--cc);background:var(--surface);border-radius:var(--r-pill);padding:6px 14px;box-shadow:var(--e1);white-space:nowrap}
.ls-bar{display:flex;gap:6px}
.ls-bar i{flex:1;height:9px;border-radius:99px;background:var(--well)}
.ls-bar i.on{background:var(--cc);opacity:.55}.ls-bar i.cur{background:var(--cc);opacity:1;box-shadow:0 0 0 3px rgba(255,255,255,.9),0 0 0 5px var(--cc)}
.ls-card{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:16px;padding:26px clamp(20px,4vw,48px);border-radius:var(--r-xl);background:var(--surface);box-shadow:var(--e2);border-top:10px solid var(--cc);cursor:pointer}
.ls-tag{align-self:flex-start;background:var(--cc);color:#fff;border-radius:var(--r-pill);padding:4px 16px;font-weight:700;font-size:16px}
.ls-tag.ex{background:#E09A12}.ls-tag.q{background:var(--mint-2)}
.ls-h{margin:0;font-size:clamp(28px,3.2vw,38px);line-height:1.25}
.ls-lead{margin:0;font-size:21px;color:var(--ink-2)}
.ls-toc{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}
.ls-toc li{display:flex;gap:12px;align-items:baseline;padding:12px 16px;border-radius:var(--r-lg);background:var(--bg);font-size:20px;font-weight:600}
.ls-toc li b{color:var(--cc);font-family:var(--font-num)}
.ls-row{display:flex;gap:28px;align-items:flex-start}.ls-row .ls-pts{flex:1;min-width:0}
.ls-fig{flex:none;width:min(380px,38%)}.ls-fig svg{width:100%;height:auto;display:block}
.ls-pts{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:14px}
.ls-pt{font-size:clamp(21px,2.3vw,26px);line-height:1.6;padding:14px 20px;border-radius:var(--r-lg);background:var(--bg);border-left:7px solid var(--cc)}
.ls-pt.new,.ls-steps li.new,.ls-ans.new{animation:lsIn .4s var(--spring)}
.ls-more{margin-top:auto;color:var(--ink-3);font-size:17px;text-align:center}
.ls-exq{font-size:clamp(22px,2.5vw,28px);font-weight:700;line-height:1.5;padding:14px 20px;border-radius:var(--r-lg);background:var(--gold-soft)}
.ls-steps{margin:0;padding-left:34px;display:flex;flex-direction:column;gap:10px}
.ls-steps li{font-size:clamp(20px,2.2vw,24px);line-height:1.55;padding-left:6px}
.ls-steps li::marker{color:#E09A12;font-weight:800}
.ls-ans{align-self:flex-start;font-size:clamp(22px,2.5vw,28px);font-weight:800;color:#11704E;background:var(--mint-soft);border-radius:var(--r-lg);padding:10px 22px}
.ls-q{font-size:clamp(22px,2.5vw,29px);font-weight:700;line-height:1.5}
.ls-ch{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ls-c{display:flex;gap:14px;align-items:center;min-height:76px;padding:10px 18px;border-radius:var(--r-lg);background:#fff;border:0;box-shadow:0 4px 0 #E0D9CB,var(--e1);font:inherit;font-size:clamp(19px,2.1vw,23px);text-align:left;color:var(--ink);cursor:pointer;transition:transform .12s}
.ls-c:active{transform:translateY(3px)}
.ls-c b{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:var(--well);font-size:18px}
.ls-c.right{background:var(--mint-soft);box-shadow:0 4px 0 var(--mint)}.ls-c.right b{background:var(--mint);color:#fff}
.ls-c.wrong{background:var(--coral-soft);box-shadow:0 4px 0 var(--coral)}.ls-c.wrong b{background:var(--coral);color:#fff}
.ls-c:disabled{cursor:default}.ls-c:disabled:not(.right):not(.wrong){opacity:.6}
.ls-msg{min-height:26px;color:var(--coral-2);font-weight:700;font-size:19px}
.ls-sol{font-size:clamp(19px,2vw,22px);line-height:1.55;padding:12px 18px;border-radius:var(--r-lg);background:var(--sky-soft)}.ls-sol.hide{display:none}
.ls-end{margin:auto;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
.ls-mas{width:120px;height:120px}.ls-mas svg{width:100%;height:100%}
.ls-endb{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.ls-foot{display:flex;align-items:center;gap:14px}.ls-foot .grow{flex:1;text-align:center}
.ls-tip{color:var(--ink-3);font-size:15px}
.ls-next.hidden{visibility:hidden}
.ls-start{display:flex;gap:16px;align-items:center;padding:16px 20px;border-radius:var(--r-xl);background:var(--surface);box-shadow:var(--e2);border-left:10px solid var(--cc)}
.ls-start .grow{flex:1;min-width:0;display:flex;flex-direction:column}.ls-start b{font-size:20px}.ls-start small{color:var(--ink-2)}
.ls-jump{margin-left:auto;flex:none}
@keyframes lsIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (max-width:760px){.ls-ch{grid-template-columns:1fr}.ls-row{flex-direction:column}.ls-fig{width:100%}}

/* v348 บทเรียนแบบภาพนำ: 1 ประเด็น = 1 หน้า */
.ls-vhead{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.ls-vhead .ls-h{flex:1;min-width:0;font-size:clamp(24px,2.8vw,32px)}
.ls-dots{display:flex;gap:6px}.ls-dots i{width:12px;height:12px;border-radius:50%;background:var(--well)}.ls-dots i.on{background:var(--cc);opacity:.45}.ls-dots i.cur{background:var(--cc);transform:scale(1.25)}
.ls-vis{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;border-radius:var(--r-lg);background:linear-gradient(180deg,#fff,var(--bg));box-shadow:inset 0 0 0 2px var(--well)}
.ls-svg{width:100%;height:100%;max-height:52vh;display:block}
.ls-cap{font-size:clamp(22px,2.5vw,30px);font-weight:700;line-height:1.45;text-align:center;color:var(--ink);padding:4px 10px}
.ls-vis.new,.ls-cap.new{animation:lsIn .4s var(--spring)}
.ls-c{min-height:96px;font-size:clamp(24px,2.6vw,30px);font-weight:700;justify-content:flex-start;padding:12px 22px}
.ls-c .fr,.ls-q .fr{font-size:1.05em}
.ls-steps li{font-size:clamp(22px,2.5vw,28px)}
.ls-exq{font-size:clamp(24px,2.7vw,32px)}
`;
