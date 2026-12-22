/* Tutor Calendar — app logic
   Sections: utils · i18n · store & persistence · recurrence engine · income · mutations/undo
             · calendar view · interactions · popover · session form · students · classes
             · income view · settings · modal/toast · boot                                    */
'use strict';
if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{value:function(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return this[i]},configurable:true,writable:true});
{
/* ───────────── utils ───────────── */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const clone=o=>o==null?o:JSON.parse(JSON.stringify(o));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const norm=s=>String(s||'').toLowerCase().trim();
const pad=n=>String(n).padStart(2,'0');
const TZ='Asia/Bangkok', HORIZON=182;
/* 24 dark colours: solid calendar blocks with white text. Old keys (blue, red, …) are part of the set. */
const PALETTE=[['wine','#B83270'],['pink','#E91E63'],['coral','#E5674F'],['red','#E53935'],['tomato','#F4511E'],['orange','#F57C00'],['amber','#E39400'],['yellow','#D4A20B'],['olive','#A0A824'],['lime','#7CB342'],['green','#43A047'],['forest','#2E8B57'],['teal','#00A08A'],['cyan','#00ACC1'],['sky','#1E88E5'],['blue','#3F6FF0'],['navy','#3F51B5'],['indigo','#6656E0'],['purple','#8A5CD6'],['grape','#AB47BC'],['plum','#A84393'],['brown','#8D6E63'],['slate','#607D8B'],['gray','#7A7A82']];
const PALHEX=Object.fromEntries(PALETTE);
const COLORS=PALETTE.map(p=>p[0]);
const CALIAS={};
const ckey=c=>CALIAS[c]||c;
const STUDENT_ORDER=['blue','red','green','purple','orange','teal','pink','navy','amber','grape','lime','tomato','sky','wine','olive','indigo','coral','forest','cyan','plum','yellow','brown','slate','gray'];
(function(){
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const dark=h=>'#'+rgb(h).map(v=>Math.round(v*.78).toString(16).padStart(2,'0')).join('');
  const rule=(k,h)=>`.c-${k}{--ebg:${h};--ebd:${dark(h)};--eink:#ffffff;--ehex:${h}}`;
  let css=PALETTE.map(([k,h])=>rule(k,h)).join('');
  for(const a in CALIAS)css+=rule(a,PALETTE.find(p=>p[0]===CALIAS[a])[1]);
  const st=document.createElement('style');st.id='palette';st.textContent=css;document.head.appendChild(st);
})();
const D=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))};
const iso=dt=>dt.toISOString().slice(0,10);
const addDays=(s,n)=>iso(new Date(D(s).getTime()+n*864e5));
const diffDays=(a,b)=>Math.round((D(b)-D(a))/864e5);
const dow=s=>D(s).getUTCDay();
const firstOfMonth=s=>s.slice(0,8)+'01';
const lastOfMonth=s=>{const d=D(firstOfMonth(s));return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)))};
const addMonths=(s,n)=>{const d=D(s);return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)))};
const addMonthsExact=(s,n)=>{const d=D(s),day=d.getUTCDate();const r=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1));const last=new Date(Date.UTC(r.getUTCFullYear(),r.getUTCMonth()+1,0)).getUTCDate();if(day>last)return null;r.setUTCDate(day);return iso(r)};
const monthsBetween=(a,b)=>{const x=D(a),y=D(b);return(y.getUTCFullYear()-x.getUTCFullYear())*12+y.getUTCMonth()-x.getUTCMonth()};
const nowBKK=()=>{const p={};for(const x of new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()))p[x.type]=x.value;return{date:`${p.year}-${p.month}-${p.day}`,min:(+p.hour%24)*60+ +p.minute}};
const today=()=>nowBKK().date;
const toMin=t=>{if(!t)return 0;const[h,m]=String(t).split(':').map(Number);return(h||0)*60+(m||0)};
const fromMin=m=>{m=Math.max(0,Math.min(1439,Math.round(m)));return pad(Math.floor(m/60))+':'+pad(m%60)};
const snap=m=>Math.round(m/15)*15, snapDown=m=>Math.floor(m/15)*15;
const isoWeekStart=s=>addDays(s,-((dow(s)+6)%7));
const weekStart=s=>addDays(s,-((dow(s)-(+ST.settings.weekStart||0)+7)%7));

const IC={cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',plus:'<path d="M12 5v14M5 12h14"/>',left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',pin:'<path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>',repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v12"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',download:'<path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',archive:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',note:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>'};
const ic=(n,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;

/* ───────────── i18n (Thai default, English option) ───────────── */
const L={
tagline:['พื้นที่ทำงานการสอนของคุณ','Your teaching workspace'],calendar:['ปฏิทิน','Calendar'],students:['นักเรียน','Students'],classes:['คลาส','Classes'],income:['รายได้','Income'],settings:['ตั้งค่า','Settings'],
today:['วันนี้','Today'],day:['วัน','Day'],week:['สัปดาห์','Week'],month:['เดือน','Month'],prev:['ก่อนหน้า','Previous'],next:['ถัดไป','Next'],
new_session:['สร้างคาบสอน','New session'],inc_month:['รายได้เดือนนี้','Income this month'],hrs_month:['ชั่วโมงสอนเดือนนี้','Hours this month'],owed:['ค้างชำระ','Outstanding'],
hrs:['ชม.','hrs'],min:['นาที','min'],more_n:['+{0} รายการ','+{0} more'],
st_scheduled:['นัดไว้','Scheduled'],st_completed:['สอนแล้ว','Completed'],st_cancelled:['ยกเลิก','Cancelled'],st_noshow:['นักเรียนขาด','No-show'],
pay_paid:['ชำระแล้ว','Paid'],pay_unpaid:['ยังไม่ชำระ','Unpaid'],pay_partial:['ชำระบางส่วน','Partially paid'],pay_none:['ไม่มีค่าสอน','No fee'],
f_new:['คาบสอนใหม่','New session'],f_edit:['แก้ไขคาบสอน','Edit session'],f_student:['นักเรียน','Student'],f_class:['คลาส / วิชา','Class / subject'],f_date:['วันที่','Date'],f_start:['เริ่ม','Start'],f_end:['สิ้นสุด','End'],
f_fee:['ค่าสอน','Fee'],f_loc:['สถานที่สอน','Location'],f_color:['สีของคาบนี้','Session color'],k_expect:['คาดการณ์ทั้งเดือน','Expected this month'],m_head:['รายได้รายเดือน (คาดการณ์)','Income by month (expected)'],m_sub:['คาดการณ์ = ได้แล้ว + คาบที่นัดไว้ในเดือนนั้น (ไม่นับคาบที่ยกเลิก)','Expected = received + sessions booked that month (cancelled not counted)'],m_month:['เดือน','Month'],m_got:['ได้แล้ว','Received'],m_left:['ยังจะได้','Still to come'],m_total:['คาดการณ์','Expected'],m_owe:['ค้าง','owed'],set_auto:['คาบที่เลยเวลาแล้ว นับว่าสอนแล้วและได้รับเงินแล้วอัตโนมัติ','Sessions whose time has passed count as taught and paid automatically'],f_color_stu:['สีของน้องคนนี้','This student’s colour'],f_color_stu_h:['ใช้สีนี้กับทุกคาบของน้องคนนี้ตลอด','Used for every session of this student'],f_auto:['อัตโนมัติ','Auto'],f_repeat:['ทำซ้ำ','Repeat'],f_notes:['บันทึก','Notes'],
f_status:['สถานะคาบ','Lesson status'],f_payment:['การชำระเงิน','Payment'],f_paid_amt:['ยอดที่ได้รับ','Amount received'],f_paid_date:['วันที่รับเงิน','Payment date'],f_paid_full:['รับครบ','Paid in full'],
f_duration:['ระยะเวลา','Duration'],f_per:['ค่าสอนคาบนี้','This session'],f_quick:['นักเรียนล่าสุด','Recent students'],f_series:['คาบนี้เป็นส่วนหนึ่งของตารางประจำ','This session is part of a recurring schedule'],
ph_student:['ค้นหา หรือพิมพ์ชื่อใหม่','Search or type a new name'],ph_class:['ค้นหา หรือพิมพ์ชื่อวิชา','Search or type a subject'],ph_loc:['เช่น ออนไลน์ / บ้านนักเรียน','e.g. Online / student’s home'],
add_new:['เพิ่ม “{0}”','Add “{0}”'],no_match:['ไม่พบรายการ','No matches'],
rp_none:['ไม่ทำซ้ำ','Does not repeat'],rp_daily:['ทุกวัน','Every day'],rp_weekly:['ทุกสัปดาห์','Every week'],rp_biweekly:['ทุก 2 สัปดาห์','Every 2 weeks'],rp_custom:['กำหนดเอง…','Custom…'],
rp_every:['ทุก','Every'],u_day:['วัน','day(s)'],u_week:['สัปดาห์','week(s)'],u_month:['เดือน','month(s)'],rp_on:['ในวัน','On'],
end_never:['ไม่มีกำหนดสิ้นสุด','No end date'],end_until:['สิ้นสุดวันที่','Ends on'],end_count:['จำนวนครั้ง','Number of sessions'],times:['ครั้ง','times'],
rp_prev:['จะมี {0} คาบ · {1} – {2}','{0} sessions · {1} – {2}'],rp_open:['สร้างล่วงหน้า 6 เดือน และต่ออายุให้อัตโนมัติ · เริ่ม {0}','Created 6 months ahead and extended automatically · from {0}'],
rp_until_s:['ถึง {0}','until {0}'],rp_count_s:['{0} ครั้ง','{0} times'],
cancel:['ยกเลิก','Cancel'],save:['บันทึก','Save'],del:['ลบ','Delete'],edit:['แก้ไข','Edit'],dup:['ทำสำเนา','Duplicate'],close:['ปิด','Close'],ok:['ตกลง','OK'],
err_time:['เวลาสิ้นสุดต้องหลังเวลาเริ่ม','End time must be after the start time'],err_who:['กรุณาเลือกหรือพิมพ์ชื่อนักเรียน','Pick or type a student name'],err_name:['กรุณาใส่ชื่อ','Please enter a name'],
created:['สร้างคาบสอนแล้ว','Session created'],created_n:['สร้าง {0} คาบแล้ว','{0} sessions created'],saved:['บันทึกแล้ว','Saved'],deleted:['ลบแล้ว','Deleted'],moved:['ย้ายคาบแล้ว','Session moved'],resized:['ปรับเวลาแล้ว','Time updated'],undone:['เลิกทำแล้ว','Undone'],undo:['เลิกทำ','Undo'],status_set:['เปลี่ยนสถานะเป็น “{0}”','Marked “{0}”'],paid_set:['บันทึกรับเงินแล้ว','Payment recorded'],
sc_edit:['แก้ไขคาบประจำ','Edit recurring session'],sc_move:['ย้ายคาบประจำ','Move recurring session'],sc_del:['ลบคาบประจำ','Delete recurring session'],
sc_one:['เฉพาะคาบนี้','This session only'],sc_future:['คาบนี้และคาบถัดไป','This and following sessions'],sc_all:['ทุกคาบในตารางนี้','All sessions in this schedule'],
sc_note:['คาบที่สอนแล้ว ยกเลิก หรือขาด จะไม่ถูกเปลี่ยน ประวัติการสอนเดิมจึงยังครบ','Completed, cancelled and no-show sessions are never changed, so past history stays intact.'],
sc_rule:['การเปลี่ยนรูปแบบการทำซ้ำใช้ได้กับคาบนี้และคาบถัดไป หรือทั้งตาราง','A new repeat pattern applies to this and following sessions, or the whole schedule.'],
p_mark_paid:['รับเงินครบ','Mark paid'],conf_del:['ลบคาบสอนนี้?','Delete this session?'],conf_del_b:['คาบนี้จะไม่ถูกนับในรายได้อีก กดเลิกทำได้ทันทีหลังลบ','It will no longer count toward income. You can undo right after.'],
stop_t:['หยุดทำซ้ำตั้งแต่คาบนี้?','Stop repeating after this session?'],stop_b:['คาบที่นัดไว้หลังจากนี้ในตารางเดียวกันจะถูกลบ คาบที่สอนแล้วยังอยู่','Scheduled sessions after this one will be removed; completed ones stay.'],stop_ok:['หยุดทำซ้ำ','Stop repeating'],
empty_t:['เริ่มจากปฏิทินได้เลย','Start right on the calendar'],empty_b:['คลิกหรือลากบนช่องเวลาเพื่อสร้างคาบแรก: เลือกนักเรียน ใส่ค่าสอน ตั้งทำซ้ำ แล้วบันทึก','Click or drag on a time slot to create your first session: pick a student, set the fee and repeat, then save.'],load_sample:['ลองด้วยข้อมูลตัวอย่าง','Try sample data'],
stu_add:['เพิ่มนักเรียน','Add student'],stu_edit:['แก้ไขข้อมูลนักเรียน','Edit student'],stu_name:['ชื่อนักเรียน','Student name'],stu_grade:['ระดับชั้น','Grade level'],stu_school:['โรงเรียน','School'],stu_parent:['ติดต่อผู้ปกครอง','Parent contact'],opt:['ไม่บังคับ','optional'],
stu_color:['สีประจำตัว','Assigned color'],show_arch:['แสดงที่เก็บถาวร','Show archived'],archive:['เก็บถาวร','Archive'],unarchive:['นำกลับมาใช้','Restore'],archived:['เก็บถาวรแล้ว','Archived'],
search:['ค้นหา','Search'],stu_empty:['ยังไม่มีนักเรียน เพิ่มที่นี่ หรือพิมพ์ชื่อใหม่ตอนสร้างคาบในปฏิทินก็ได้','No students yet. Add one here, or type a new name while creating a session.'],
this_month:['เดือนนี้','This month'],all_time:['ทั้งหมด','All time'],n_sess:['{0} คาบ','{0} sessions'],stu_id:['รหัส','ID'],
total_hours:['ชั่วโมงสอนรวม','Total hours'],total_fees:['ค่าสอนรวม','Total fees'],history:['ประวัติการสอน','Teaching history'],collected:['รับแล้ว','Collected'],
pay_all:['รับเงินค้างทั้งหมด {0}','Collect all outstanding {0}'],paid_all_done:['บันทึกรับเงิน {0} คาบแล้ว','Payment recorded for {0} sessions'],
del_stu:['ลบนักเรียนคนนี้?','Delete this student?'],del_stu_b:['คาบสอนและรายได้เดิมยังอยู่ แต่จะไม่มีชื่อแสดง ถ้าต้องการเก็บประวัติไว้ครบ ให้ใช้ “เก็บถาวร” แทน','Past sessions and income stay but lose the name. Use Archive to keep history complete.'],
deleted_name:['(ลบแล้ว)','(deleted)'],classes_of:['คลาสที่เรียน','Classes'],no_hist:['ไม่มีคาบในเดือนนี้','No sessions this month'],
cls_add:['เพิ่มคลาส','Add class'],cls_edit:['แก้ไขคลาส','Edit class'],cls_name:['ชื่อคลาส','Class name'],cls_subject:['วิชา','Subject'],cls_fee:['ค่าสอนต่อคาบ','Fee per session'],cls_dur:['ระยะเวลา (นาที)','Duration (min)'],cls_loc:['สถานที่เริ่มต้น','Default location'],cls_color:['สีเริ่มต้น','Default color'],
cls_empty:['ยังไม่มีคลาส คลาสจะจำค่าสอน ระยะเวลา และสีไว้ แล้วเติมให้อัตโนมัติเวลาสร้างคาบ','No classes yet. A class remembers its fee, duration and color, and fills them in when you create a session.'],
del_cls:['ลบคลาสนี้?','Delete this class?'],del_cls_b:['คาบสอนเดิมยังอยู่ในประวัติและรายได้','Existing sessions stay in your history and income.'],per:['/ {0} นาที','/ {0} min'],any_student:['ทุกคน','Everyone'],
r_today:['วันนี้','Today'],r_week:['สัปดาห์นี้','This week'],r_month:['เดือนนี้','This month'],r_year:['ปีนี้','This year'],r_all:['ทั้งหมด','All time'],r_custom:['กำหนดเอง','Custom'],
k_total:['รายได้จากการสอนทั้งหมด','Total teaching income'],k_month:['รายได้เดือนนี้','Income this month'],k_week:['รายได้สัปดาห์นี้','Income this week'],k_hours:['ชั่วโมงสอน','Teaching hours'],k_done:['คาบที่สอนแล้ว','Completed sessions'],k_owed:['ค้างชำระ','Outstanding payments'],in_range:['ในช่วงที่เลือก','in selected range'],
b_head:['รายได้ที่สอนแล้ว','Earned from teaching'],b_earned:['สอนเสร็จแล้วทั้งหมด','Completed (earned)'],b_col:['รับเงินแล้ว','Collected'],b_owe:['ค้างชำระ','Outstanding'],b_fut:['ตารางสอนในอนาคต','Upcoming (expected)'],
b_note:['คำนวณจากคาบจริงตามวันที่สอน นับเป็นรายได้เฉพาะคาบที่สอนแล้ว คาบที่ยกเลิกไม่นับ','Computed from real sessions by lesson date. Only completed sessions count as earned; cancelled ones never do.'],
ch_income:['รายได้ตามช่วงเวลา','Income over time'],ch_hours:['ชั่วโมงสอนรายเดือน (12 เดือน)','Teaching hours by month (12 months)'],by_student:['รายได้ตามนักเรียน','Income by student'],by_subject:['รายได้ตามวิชา','Income by subject'],by_class:['รายได้ตามคลาส','Income by class'],
g_day:['รายวัน','Daily'],g_week:['รายสัปดาห์','Weekly'],g_month:['รายเดือน','Monthly'],
tx:['รายการคาบสอน','Sessions'],th_date:['วันที่','Date'],th_student:['นักเรียน','Student'],th_class:['คลาส','Class'],th_dur:['ระยะเวลา','Duration'],th_fee:['ค่าสอน','Fee'],th_status:['สถานะ','Status'],th_pay:['การชำระ','Payment'],th_paid:['ยอดรับ','Received'],th_paydate:['วันที่รับเงิน','Paid on'],th_loc:['สถานที่','Location'],
all_status:['ทุกสถานะ','All statuses'],all_pay:['ทุกการชำระ','All payments'],export_csv:['ส่งออก CSV','Export CSV'],copy_csv:['คัดลอก CSV','Copy CSV'],copied:['คัดลอกแล้ว','Copied'],show_more:['แสดงเพิ่ม ({0})','Show more ({0})'],
no_rows:['ไม่มีคาบสอนในช่วงนี้','No sessions in this range'],no_data:['ยังไม่มีรายได้ในช่วงนี้','No income in this range yet'],from:['จาก','From'],to:['ถึง','To'],dl_fail:['ดาวน์โหลดไม่ได้ในหน้านี้ คัดลอกให้แล้วแทน','Download isn’t available here, copied instead'],
set_lang:['ภาษา','Language'],set_lang_p:['วันที่และเวลาแสดงตามรูปแบบไทย (พ.ศ.) หรืออังกฤษ','Dates follow Thai (Buddhist year) or English formatting'],
set_cal:['ปฏิทิน','Calendar'],set_cal_p:['เขตเวลา Asia/Bangkok · สกุลเงินบาท','Time zone Asia/Bangkok · Thai Baht'],set_week:['สัปดาห์เริ่มวัน','Week starts on'],
set_hours:['เลื่อนไปที่เวลานี้เมื่อเปิดปฏิทิน','Scroll to this hour when opening'],set_hours_h:['ปฏิทินแสดงครบ 24 ชั่วโมง เลื่อนขึ้นลงเพื่อกดช่วงเวลาไหนก็ได้','The calendar shows all 24 hours — scroll to tap any time'],set_defs:['ค่าเริ่มต้นของคาบใหม่','New session defaults'],set_defs_p:['ใช้เมื่อยังไม่ได้เลือกคลาส','Used before a class is picked'],
set_defdur:['ระยะเวลา (นาที)','Length (min)'],set_deffee:['ค่าสอน (บาท)','Fee (THB)'],set_defstart:['เวลาเริ่ม เมื่อคลิกในมุมมองเดือน','Start time when adding in Month view'],
set_color:['สีในปฏิทิน','Calendar colors'],set_color_p:['เลือกว่าจะแยกสีคาบตามอะไร สีที่เลือกเองในคาบใดคาบหนึ่งจะใช้แทนเสมอ','Choose what colors represent. A color picked on a single session always wins.'],
cm_student:['นักเรียน','Student'],cm_class:['คลาส','Class'],cm_subject:['วิชา','Subject'],cm_session:['หมวดหมู่ที่กำหนดเอง','Custom category'],set_labels:['ชื่อหมวดหมู่ของแต่ละสี','Category name per color'],set_subj:['สีของแต่ละวิชา','Color per subject'],
set_income:['การนับรายได้','Income rules'],set_income_p:['คาบที่ยกเลิกไม่นับเป็นรายได้เสมอ','Cancelled sessions never count as income'],set_noshow:['นับค่าสอนของคาบที่นักเรียนขาด (No-show) เป็นรายได้','Count no-show sessions as earned income'],
set_data:['ข้อมูล','Data'],sync_db:['บันทึกขึ้นระบบแล้ว · ซิงก์ทุกเครื่อง','Saved · synced on all your devices'],sync_local:['โหมดทดลอง · บันทึกในเบราว์เซอร์นี้','Demo mode · saved in this browser'],sync_conn:['กำลังเชื่อมต่อ…','Connecting…'],sync_saving:['กำลังบันทึก…','Saving…'],sync_err:['บันทึกไม่สำเร็จบางรายการ','Some changes weren’t saved'],sync_slow:['ยังโหลดข้อมูลไม่ได้ อาจไม่เป็นปัจจุบัน','Can’t reach your data yet — it may be out of date'],
backup:['สำรองข้อมูล (JSON)','Back up (JSON)'],copy_backup:['คัดลอกข้อมูลสำรอง','Copy backup'],restore:['นำเข้าไฟล์สำรอง','Import backup'],wipe:['ลบข้อมูลทั้งหมด','Delete all data'],wipe_b:['ลบนักเรียน คลาส และคาบสอนทั้งหมด (เลิกทำได้ทันทีหลังลบ) แนะนำให้สำรองข้อมูลก่อน','Removes all students, classes and sessions (undo is available right after). Back up first.'],
sample_loaded:['โหลดข้อมูลตัวอย่างแล้ว','Sample data loaded'],imported:['นำเข้าข้อมูลแล้ว','Data imported'],bad_file:['อ่านไฟล์นี้ไม่ได้','That file could not be read'],
mig_t:['พบข้อมูลที่เคยบันทึกในเบราว์เซอร์นี้ ({0} คาบ)','Found data saved earlier in this browser ({0} sessions)'],mig_b:['ย้ายเข้าบัญชี','Move to my account'],dismiss:['ไม่ใช่ตอนนี้','Not now'],
err_quota:['พื้นที่เก็บข้อมูลเต็ม ลองลบคาบเก่าที่ไม่ใช้','Storage is full — delete some old sessions'],err_save:['บันทึกไม่สำเร็จ ลองอีกครั้ง','Couldn’t save — please try again'],err_ro:['หน้านี้ดูได้อย่างเดียว การแก้ไขจะไม่ถูกบันทึก','This view is read-only; changes won’t be saved'],
keys:['คีย์ลัด: N สร้างคาบ · T วันนี้ · ← → เลื่อน · D W M มุมมอง · Ctrl+Z เลิกทำ','Keys: N new · T today · ← → move · D W M view · Ctrl+Z undo'],
untitled:['คาบสอน','Session'],bill:['สรุปยอด','Bill'],bill_h:['สรุปยอดค่าเรียน','Monthly bill'],bill_month:['สรุปยอดรายเดือน','Monthly bill'],bill_for:['สรุปของ','Bill for'],bill_stu:['นักเรียน','Students'],bill_grp:['กลุ่ม (รวมทุกคน)','Groups (everyone)'],bill_title:['สรุปค่าเรียน','Tuition summary'],bill_mon:['เดือน{0}','{0}'],bill_none:['เดือนนี้ไม่มีคาบเรียน','No sessions this month'],bill_tot:['รวม {0} คาบ · {1}','{0} sessions · {1}'],bill_total:['ยอดที่ต้องชำระ','Amount due'],bill_scan:['สแกนจ่ายด้วยแอปธนาคาร · พร้อมเพย์','Scan with any Thai banking app · PromptPay'],bill_amt_in:['ยอดเงินใส่ไว้ใน QR แล้ว','The amount is already in the QR'],bill_away:['ขาด','Absent'],bill_kid:['มา {0} คาบ · {1}','{0} sessions · {1}'],bill_kid_away:[' · ขาด {0}',' · {0} absent'],bill_days:['วันที่สอน','Dates'],bill_scan2:['สแกนจ่าย · ใส่ยอดให้แล้ว','Scan to pay · amount included'],bill_or_pp:['หรือโอนพร้อมเพย์','Or transfer by PromptPay'],bill_pick:['เลือกน้องหรือกลุ่ม (เลือกได้หลายอัน)','Pick students or groups (any number)'],bill_pick_none:['แตะชื่อน้องหรือกลุ่มด้านบน เพื่อสรุปยอด','Tap students or groups above to make a bill'],bill_clear:['ล้าง','Clear'],bill_all:['เลือกทุกคน','Everyone'],bill_n_sel:['เลือก {0}','{0} picked'],bill_sub:['{0} คาบ · {1}','{0} sessions · {1}'],bill_save:['บันทึกรูป','Save image'],bill_share:['แชร์','Share'],bill_copy:['คัดลอกรูป','Copy image'],bill_text:['คัดลอกข้อความ','Copy text'],bill_copied:['คัดลอกแล้ว — วางในแชทได้เลย','Copied — paste it into a chat'],bill_nocopy:['เบราว์เซอร์นี้คัดลอกรูปไม่ได้ ใช้ “บันทึกรูป” แทน','This browser can’t copy images — use “Save image”'],bill_pp_need:['ใส่เบอร์พร้อมเพย์ที่ใช้รับเงินครั้งเดียว แล้ว QR จะขึ้นในใบสรุปทุกใบ','Enter the PromptPay number you receive money on once, and every bill gets a QR'],bill_pp_ok:['ใช้','Use'],bill_transfer:['โอนพร้อมเพย์','PromptPay'],set_pay:['รับเงิน (พร้อมเพย์)','Payments (PromptPay)'],set_pay_p:['ใช้สร้าง QR จ่ายเงินที่ใส่ยอดไว้ให้แล้ว ในใบสรุปยอดค่าเรียน','Used for the QR with the amount on monthly bills'],set_pp:['เบอร์โทร หรือเลขบัตรประชาชน ที่ผูกพร้อมเพย์','PromptPay phone or ID number'],set_payname:['ชื่อบัญชี (แสดงในใบสรุป)','Account name (shown on bills)'],ph_pp:['เช่น 0812345678','e.g. 0812345678'],ph_payname:['เช่น ครูแนน','e.g. Teacher Nan'],err_pp:['เบอร์พร้อมเพย์ต้องเป็นเบอร์มือถือ 10 หลัก หรือเลขบัตร 13 หลัก','PromptPay must be a 10-digit phone or 13-digit ID'],k_group:['กลุ่ม','Group'],f_group:['กลุ่ม','Group'],ph_group:['เลือกกลุ่ม หรือพิมพ์ชื่อกลุ่มใหม่','Pick a group or type a new name'],g_kids:['เด็กในคาบนี้','Students in this session'],ph_gadd:['+ เพิ่มเด็ก (พิมพ์ชื่อ)','+ Add a student (type a name)'],g_here:['มา','Here'],g_away:['ขาด','Absent'],g_h:['แตะ “มา/ขาด” เฉพาะคาบนี้ · เด็กที่ขาดไม่คิดเงิน · เพิ่ม เอาออก หรือแก้ราคา จะใช้กับคาบนี้และคาบต่อ ๆ ไปของกลุ่ม','“Here/Absent” is for this session only · absent students aren’t charged · adding, removing or changing a price applies to this and later sessions of the group'],g_none:['ยังไม่มีเด็ก — พิมพ์ชื่อด้านล่างเพื่อเพิ่ม','No students yet — type a name below to add one'],g_remove:['เอาออกจากกลุ่ม','Remove from group'],err_group:['เลือกหรือพิมพ์ชื่อกลุ่ม','Choose or type a group'],err_kids:['เพิ่มเด็กในกลุ่มอย่างน้อย 1 คน','Add at least one student'],f_color_grp:['สีของกลุ่มนี้','This group’s colour'],f_color_grp_h:['ใช้สีนี้กับทุกคาบของกลุ่มนี้','Used for every session of this group'],groups_h:['กลุ่มเรียน','Groups'],grp_new:['สร้างกลุ่ม','New group'],grp_edit:['แก้ไขกลุ่ม','Edit group'],grp_name:['ชื่อกลุ่ม','Group name'],ph_grp_name:['เช่น กลุ่ม ม.2 เสาร์เช้า','e.g. Grade 8 Saturday'],grp_kids:['เด็กในกลุ่ม และราคาต่อคน (฿/ชม.)','Students and price each (฿/hr)'],grp_kids_h:['แต่ละคนคิดราคาของตัวเอง เปลี่ยนแล้วมีผลกับคาบที่ยังไม่ถึงของกลุ่มนี้','Each student pays their own price; changes apply to the group’s upcoming sessions'],grp_empty:['ยังไม่มีกลุ่ม — กลุ่มคือการสอนเด็กหลายคนในคาบเดียว แต่ละคนคิดราคาของตัวเอง','No groups yet — a group is several students in one session, each at their own price'],grp_del:['ลบกลุ่มนี้?','Delete this group?'],grp_del_b:['คาบของกลุ่มที่สร้างไว้แล้วยังอยู่ในปฏิทินและประวัติ','Sessions already made for this group stay in the calendar and history'],grp_sess:['สร้างคาบของกลุ่มนี้','New session for this group'],n_kids:['{0} คน','{0} students'],n_here:['มา {0}/{1} คน','{0}/{1} here'],g_rate_sum:['รวม ฿{0}/ชม. จากเด็กที่มา {1} คน','฿{0}/hr from {1} students present'],in_grp:['กลุ่ม {0}','Group {0}'],trial:['ทดลองเรียน','Trial lesson'],f_kind:['ประเภทคาบ','Session type'],k_regular:['นักเรียนประจำ','Regular student'],k_trial:['ทดลองเรียน (ฟรี)','Trial (free)'],f_trial_name:['ชื่อเด็ก (ไม่ใส่ก็ได้)','Name (optional)'],ph_trial:['เช่น น้องมิว','e.g. Mew'],trial_h:['ไม่คิดค่าเรียน และไม่เพิ่มชื่อลงรายชื่อนักเรียน ถ้าเด็กสมัครเรียนต่อ เปิดคาบนี้แล้วเปลี่ยนเป็น “นักเรียนประจำ”','No charge, and the name isn’t added to your students. If they sign up, open this session and switch to “Regular student”.'],free:['ฟรี','Free'],online:['ออนไลน์','Online'],loading:['กำลังโหลดข้อมูล…','Loading your data…'],
sync_off:['ออฟไลน์ · จะบันทึกขึ้นระบบเมื่อกลับมาออนไลน์','Offline · will save when you’re back online'],sync_off_n:['ออฟไลน์ · รอบันทึก {0} รายการ','Offline · {0} changes waiting'],
load_err:['โหลดข้อมูลไม่สำเร็จ','Couldn’t load your data'],retry:['ลองอีกครั้ง','Try again'],
acct:['บัญชี','Account'],acct_p:['ข้อมูลทั้งหมดผูกกับอีเมลนี้ เข้าสู่ระบบด้วยอีเมลเดียวกันจากเครื่องไหนก็เห็นข้อมูลชุดเดียวกัน','All data belongs to this email. Sign in with it on any device to see the same data.'],
signout:['ออกจากระบบ','Sign out'],so_t:['ยังบันทึกไม่ครบ','Some changes aren’t saved yet'],so_pending:['ยังมี {0} รายการที่ยังไม่ได้บันทึกขึ้นระบบ ถ้าออกจากระบบตอนนี้ รายการเหล่านี้จะหายไป','{0} changes haven’t reached the server yet. Signing out now will lose them.'],
anon_t:['ใช้งานโดยไม่ต้องล็อกอิน','Using without sign-in'],sync_anon:['บันทึกขึ้นระบบแล้ว','Saved online'],anon_p:['ข้อมูลบันทึกขึ้นระบบออนไลน์ และผูกกับเบราว์เซอร์นี้ คนอื่นมองไม่เห็น','Data is saved online and tied to this browser. Nobody else can see it.'],
anon_warn:['ถ้าล้างประวัติ/ข้อมูลเว็บของเบราว์เซอร์นี้ หรือเปิดจากเครื่องอื่น จะเริ่มเป็นบัญชีใหม่ว่าง ๆ ให้กด “สำรองข้อมูล (JSON)” ไว้เป็นระยะ และเปิดเว็บอย่างน้อยสัปดาห์ละครั้ง','Clearing this browser’s website data, or opening on another device, starts a new empty account. Back up regularly and open the site at least once a week.'],
anonoff_p:['ยังบันทึกขึ้นระบบไม่ได้ ตอนนี้เก็บข้อมูลไว้ในเบราว์เซอร์นี้ก่อน','Can’t save online yet — keeping data in this browser for now'],anonoff_how:['เปิด Supabase → Authentication → Sign In / Providers → เปิด “Allow anonymous sign-ins” แล้วกด Save จากนั้นรีเฟรชหน้านี้ จะมีปุ่มให้ย้ายข้อมูลขึ้นระบบ','In Supabase → Authentication → Sign In / Providers, turn on “Allow anonymous sign-ins”, save, then refresh this page — you’ll be offered to move this data online.'],
demo_t:['โหมดทดลอง','Demo mode'],demo_p:['ยังไม่ได้เชื่อมฐานข้อมูล ข้อมูลอยู่ในเบราว์เซอร์นี้เท่านั้น','No database connected yet — data stays in this browser only'],demo_how:['ใส่ค่าใน config.js ตามคู่มือ README แล้วจะมีหน้าเข้าสู่ระบบด้วยอีเมลและซิงก์ทุกเครื่อง','Fill in config.js as the README explains to get email sign-in and sync across devices.'],
lg_title:['เข้าสู่ระบบ','Sign in'],lg_lead:['กรอกอีเมล แล้วเราจะส่งลิงก์และรหัสเข้าสู่ระบบไปให้ ไม่ต้องตั้งรหัสผ่าน ครั้งต่อไปเครื่องนี้จะจำไว้ให้','Enter your email and we’ll send a sign-in link and code — no password. This device will remember you.'],
lg_email:['อีเมล','Email'],lg_send:['ส่งลิงก์เข้าสู่ระบบ','Email me a sign-in link'],lg_wait:['กำลังดำเนินการ…','Working…'],
lg_sent:['ส่งอีเมลไปที่','We sent an email to'],lg_sent_b:['กดลิงก์ในอีเมลเพื่อเข้าสู่ระบบ หรือกรอกรหัสจากอีเมลด้านล่าง (ถ้าไม่เห็น ลองดูในโฟลเดอร์สแปม)','Click the link in it, or type the code from it below. Check spam if it’s not there.'],
lg_code:['รหัสจากอีเมล','Code from the email'],lg_verify:['เข้าสู่ระบบ','Sign in'],lg_resend:['ส่งอีกครั้ง','Send again'],lg_resend_in:['ส่งอีกครั้งได้ใน {0} วินาที','Send again in {0}s'],lg_change:['เปลี่ยนอีเมล','Use another email'],
lg_bad_email:['รูปแบบอีเมลไม่ถูกต้อง','That email doesn’t look right'],lg_bad_code:['รหัสไม่ถูกต้องหรือหมดอายุ','That code is wrong or has expired'],lg_rate:['ส่งบ่อยเกินไป รอสักครู่แล้วลองใหม่','Too many attempts — wait a moment and try again'],lg_net:['เชื่อมต่ออินเทอร์เน็ตไม่ได้','No internet connection'],lg_fail:['เข้าสู่ระบบไม่สำเร็จ','Sign-in failed'],
lg_p1:['ข้อมูลซิงก์ทุกเครื่อง ทั้งคอมและมือถือ','Synced across your computer and phone'],lg_p2:['ข้อมูลเป็นของคุณคนเดียว คนอื่นมองไม่เห็น','Private — only you can see your data'],lg_p3:['เน็ตหลุดก็ใช้ต่อได้ แล้วบันทึกให้ทีหลัง','Keeps working offline and saves later'],
cd_title:['เริ่มใช้งาน','Get started'],cd_lead:['ไม่ต้องใช้อีเมล ระบบจะใช้ “รหัสส่วนตัว” เป็นกุญแจข้อมูลของคุณ กรอกครั้งเดียวต่อเครื่อง แล้วเครื่องจะจำไว้','No email needed. A private code is the key to your data — enter it once per device and it’s remembered.'],
cd_first:['ใช้ครั้งแรก','First time here'],cd_first_p:['สร้างรหัสส่วนตัวใหม่','Create a new private code'],cd_have:['มีรหัสอยู่แล้ว','I already have a code'],cd_have_p:['เปิดจากเครื่องอื่น เช่น มือถือ','Opening on another device, like your phone'],
cd_new_lead:['นี่คือรหัสส่วนตัวของคุณ ใช้เปิดข้อมูลชุดเดียวกันจากเครื่องอื่น','This is your private code. Use it to open the same data on other devices.'],
cd_new_hint:['จดหรือแคปหน้าจอเก็บไว้ ถ้าลืมรหัสจะเปิดข้อมูลไม่ได้ และอย่าแชร์ให้คนอื่น เพราะใครมีรหัสจะเห็นข้อมูลทั้งหมด','Write it down or screenshot it. Without it your data can’t be opened. Don’t share it: anyone with the code sees everything.'],
cd_saved:['ฉันจดรหัสเก็บไว้แล้ว','I’ve saved this code'],cd_start:['เริ่มใช้งาน','Start'],cd_back:['ย้อนกลับ','Back'],cd_copy:['คัดลอก','Copy'],
cd_join_lead:['กรอกรหัสส่วนตัวที่ได้จากเครื่องแรก (ตัวพิมพ์เล็กหรือใหญ่ก็ได้ ไม่ต้องใส่ขีด)','Enter the private code from your first device (case and dashes don’t matter).'],
cd_label:['รหัสส่วนตัว','Private code'],cd_enter:['เปิดข้อมูล','Open my data'],cd_bad:['รหัสต้องมี 16 ตัวอักษร เช่น ABCD-EFGH-JKLM-NPQR','The code has 16 characters, like ABCD-EFGH-JKLM-NPQR'],
cd_set:['รหัสส่วนตัว','Private code'],cd_set_p:['ใช้รหัสนี้เปิดข้อมูลชุดเดียวกันจากเครื่องอื่น ใครมีรหัสจะเห็นข้อมูล อย่าแชร์','Use this code to open the same data on another device. Anyone with it sees your data — keep it private.'],
cd_set_hint:['บนมือถือ: เปิดเว็บ → “มีรหัสอยู่แล้ว” → กรอกรหัสนี้','On your phone: open the site → “I already have a code” → enter this code'],cd_showb:['แสดงรหัส','Show'],cd_hide:['ซ่อน','Hide'],
cd_forget:['ใช้รหัสอื่น / ออกจากเครื่องนี้','Use another code / sign out here'],
cd_empty_t:['รหัสนี้ยังไม่มีข้อมูล','No data under this code yet'],cd_empty_b:['ถ้าตั้งใจเปิดข้อมูลจากเครื่องแรก ให้ตรวจว่าพิมพ์รหัสถูก','If you meant to open your data from another device, check the code'],cd_reenter:['กรอกรหัสใหม่','Re-enter code'],
f_rate:['ค่าสอนต่อชั่วโมง','Hourly rate'],f_rate_h:['จำไว้ใช้กับคาบอื่นของนักเรียนคนนี้','Remembered for this student’s other sessions'],f_rate_h0:['เลือกนักเรียนแล้วจะใช้ค่าสอนที่เคยตั้งไว้ให้เอง','Pick a student to use their saved rate'],f_calc:['คิดจาก','Calculated'],per_h:['/ชม.','/hr'],th_rate:['ค่าสอน/ชม.','Rate/hr'],set_defrate:['ค่าสอนต่อชั่วโมง (บาท)','Hourly rate (THB)'],
c_wine:['ไวน์','Wine'],c_pink:['ชมพูเข้ม','Rose'],c_coral:['ส้มอิฐ','Coral'],c_red:['แดง','Red'],c_tomato:['แดงส้ม','Tomato'],c_orange:['ส้ม','Orange'],c_amber:['ส้มทอง','Amber'],c_yellow:['เหลืองทอง','Gold'],c_olive:['มะกอก','Olive'],c_lime:['เขียวตอง','Leaf'],c_green:['เขียว','Green'],c_forest:['เขียวเข้ม','Forest'],c_teal:['เขียวหัวเป็ด','Teal'],c_cyan:['ฟ้าอมเขียว','Cyan'],c_sky:['ฟ้า','Sky'],c_blue:['น้ำเงิน','Blue'],c_navy:['กรมท่า','Navy'],c_indigo:['คราม','Indigo'],c_purple:['ม่วง','Purple'],c_grape:['ม่วงองุ่น','Grape'],c_plum:['ม่วงพลัม','Plum'],c_brown:['น้ำตาล','Brown'],c_slate:['เทาฟ้า','Slate'],c_gray:['เทา','Gray'],
};
/* bills are always Thai, whatever language the app is shown in */
let LANG_FORCE=null;
const lang=()=>LANG_FORCE||(ST.settings.lang==='en'?'en':'th');
const t=(k,...a)=>{const v=L[k];let s=v?(lang()==='en'?v[1]:v[0]):k;a.forEach((x,i)=>{s=s.split('{'+i+'}').join(x)});return s};
const loc=()=>lang()==='en'?'en-GB':'th-TH';
const fmtD=(s,o)=>new Intl.DateTimeFormat(loc(),{timeZone:'UTC',...o}).format(D(s));
const WD=(i,style='short')=>fmtD(addDays('2026-12-06',i),{weekday:style});
const fmtB=n=>(n<0?'-':'')+'฿'+Math.round(Math.abs(+n||0)).toLocaleString('en-US');
const fmtN=(n,d=1)=>(+n||0).toLocaleString('en-US',{maximumFractionDigits:d});
const fmtH=min=>fmtN(min/60,2)+' '+t('hrs');
const fmtK=v=>v>=1e6?fmtN(v/1e6,1)+'M':v>=1000?fmtN(v/1000,1)+'k':fmtN(v,1);
const fmtDS=s=>fmtD(s,{day:'numeric',month:'short',year:'numeric'});

/* ───────────── store & persistence ───────────── */
const DEF={lang:'th',weekStart:1,dayStart:8,dayEnd:21,defaultDuration:60,defaultFee:500,defaultRate:400,defaultStart:'16:00',colorMode:'student',countNoShow:false,autoSettle:true,promptpay:'',payName:'',subjectColors:{},colorLabels:{}};
const COLLS=['students','classes','sessions','series','groups'];
const ST={students:new Map(),classes:new Map(),sessions:new Map(),series:new Map(),groups:new Map(),settings:{...DEF}};
/* Backend: Supabase (email sign-in + Postgres). One table `items` holds every record as JSON,
   keyed by (user_id, coll, id); row-level security keeps each tutor's rows private.
   Without config.js filled in, the app runs in demo mode and keeps data in this browser only. */
const CFG=window.TUTOR_CONFIG||{};
let SB=null;
try{if(CFG.supabaseUrl&&CFG.supabaseAnonKey&&window.supabase&&window.supabase.createClient)SB=window.supabase.createClient(String(CFG.supabaseUrl).trim(),String(CFG.supabaseAnonKey).trim(),{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){SB=null}
const P={mode:SB?'cloud':'local',auth:SB?'checking':'none',user:null,ready:!SB,slow:false,err:false,errMsg:'',offline:false,loadErr:'',stash:null,lastFetch:0,chan:null,errShown:false};
const LSKEY='tutorcal.v1',CACHE='tutorcal.cache.',PENDK='tutorcal.pending.';
const lsRead=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
const lsWrite=(k,o)=>{try{o==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(o))}catch{}};
const lsGet=()=>lsRead(LSKEY), lsSet=o=>lsWrite(LSKEY,o);
const dump=()=>{const o={version:1,settings:ST.settings};COLLS.forEach(c=>o[c]=[...ST[c].values()]);return o};
function loadInto(o){COLLS.forEach(c=>{ST[c]=new Map((Array.isArray(o?.[c])?o[c]:[]).filter(x=>x&&x.id).map(x=>[x.id,x]))});ST.settings={...DEF,...(o?.settings||{})}}
let lsT;const saveLocalSoon=()=>{clearTimeout(lsT);lsT=setTimeout(()=>lsSet(dump()),200)};
let cT;const saveCacheSoon=()=>{if(!P.user)return;const id=P.user.id;clearTimeout(cT);cT=setTimeout(()=>{if(P.user&&P.user.id===id)lsWrite(CACHE+id,dump())},400)};
const Q={pending:new Map()};
const savePending=()=>{if(P.user)lsWrite(PENDK+P.user.id,Object.fromEntries(Q.pending))};
function persist(c,id){
  if(P.mode==='local'){saveLocalSoon();return}
  if(!P.user)return;
  const key=c==='settings'?'settings/settings':c+'/'+id;
  const v=c==='settings'?ST.settings:ST[c].get(id);
  Q.pending.set(key,v?{op:'set',data:clone(v)}:{op:'del'});
  savePending();saveCacheSoon();scheduleFlush();renderSync();
}
function applyPending(){
  for(const[k,j]of Q.pending){const i=k.indexOf('/'),c=k.slice(0,i),id=k.slice(i+1);
    if(c==='settings'){if(j.op==='set')ST.settings={...DEF,...j.data}}
    else if(ST[c]){if(j.op==='set')ST[c].set(id,{...j.data,id});else ST[c].delete(id)}}
}
/* the server table only allows the original collection names, so groups are stored as 'classes' rows marked _kind:'group' */
const srvColl=c=>c==='groups'?'classes':c;
const locColl=(c,d)=>c==='classes'&&d&&d._kind==='group'?'groups':c;
const stripKind=d=>{if(d&&d._kind){d={...d};delete d._kind}return d};
let flushT=null,flushing=false,backoff=0;
function scheduleFlush(ms=350){clearTimeout(flushT);flushT=setTimeout(flush,ms)}
const netErr=e=>!navigator.onLine||/fetch|network|load failed|timeout/i.test(String(e&&(e.message||e)));
const TBL=()=>P.user&&P.user.code?'tc_items':'items',KEYC=()=>P.user&&P.user.code?'ws':'user_id';
async function flush(){
  if(flushing||!P.user||!SB||!Q.pending.size)return;
  flushing=true;renderSync();
  const uid=P.user.id,batch=[...Q.pending.entries()].slice(0,300),sets=[],dels={};
  for(const[k,j]of batch){const i=k.indexOf('/'),c=k.slice(0,i),id=k.slice(i+1),sc=srvColl(c);
    if(j.op==='set')sets.push({[KEYC()]:uid,coll:sc,id,data:c==='groups'?{...j.data,_kind:'group'}:j.data,updated_at:new Date().toISOString()});else(dels[sc]=dels[sc]||[]).push(id)}
  try{
    if(sets.length){const r=await SB.from(TBL()).upsert(sets,{onConflict:KEYC()+',coll,id'});if(r.error)throw r.error}
    for(const c in dels)for(let i=0;i<dels[c].length;i+=100){const r=await SB.from(TBL()).delete().eq(KEYC(),uid).eq('coll',c).in('id',dels[c].slice(i,i+100));if(r.error)throw r.error}
    for(const[k,j]of batch)if(Q.pending.get(k)===j)Q.pending.delete(k);
    savePending();P.err=false;P.offline=false;backoff=0;flushing=false;renderSync();
    if(Q.pending.size)scheduleFlush(30);
  }catch(e){
    flushing=false;P.offline=netErr(e);P.err=!P.offline;P.errMsg=String(e&&(e.message||e.code)||'');
    if(P.err&&!P.errShown){P.errShown=true;toast(t('err_save')+(P.errMsg?' · '+P.errMsg:''),'bad')}
    backoff=Math.min(30000,(backoff||1500)*2);renderSync();scheduleFlush(backoff);
  }
}
async function fetchAll(uid){
  const rows=[];
  for(let from=0;;from+=1000){const r=await SB.from(TBL()).select('coll,id,data').eq(KEYC(),uid).order('id').range(from,from+999);if(r.error)throw r.error;rows.push(...(r.data||[]));if(!r.data||r.data.length<1000)break}
  const o={settings:{}};COLLS.forEach(c=>o[c]=[]);
  for(const r of rows){const c=locColl(r.coll,r.data);if(c==='settings')o.settings=r.data||{};else if(o[c])o[c].push({...stripKind(r.data),id:r.id})}
  return o;
}
async function loadCloud(silent){
  if(!P.user)return;
  const uid=P.user.id;
  if(!silent){
    const cache=lsRead(CACHE+uid);
    if(cache)loadInto(cache);else{COLLS.forEach(c=>ST[c]=new Map());ST.settings={...DEF,lang:ST.settings.lang}}
    Q.pending=new Map(Object.entries(lsRead(PENDK+uid)||{}));applyPending();
    P.ready=false;P.slow=false;P.loadErr='';P.hasCache=!!cache;render();
  }
  const tm=setTimeout(()=>{if(!P.ready){P.slow=true;render()}},10000);
  try{
    const o=await fetchAll(uid);
    clearTimeout(tm);if(!P.user||P.user.id!==uid)return;
    loadInto(o);applyPending();
    const first=!P.ready;P.ready=true;P.slow=false;P.offline=false;P.lastFetch=Date.now();
    saveCacheSoon();subscribe(uid);
    if(first)afterReady();else scheduleRender();
    scheduleFlush(0);
  }catch(e){
    clearTimeout(tm);if(!P.user||P.user.id!==uid)return;
    P.offline=netErr(e);P.loadErr=String(e&&(e.message||e.code)||'');
    if(!silent)render();renderSync();
    setTimeout(()=>{if(P.user&&P.user.id===uid&&(!P.ready||P.offline))loadCloud(true)},P.ready?30000:8000);
  }
}
function subscribe(uid){
  if(P.chan||!SB.channel||(P.user&&P.user.code))return;
  try{
    P.chan=SB.channel('items-'+uid).on('postgres_changes',{event:'*',schema:'public',table:'items',filter:'user_id=eq.'+uid},p=>{
      const del=p.eventType==='DELETE',r=del?p.old:p.new;
      if(!r||!r.coll||(r.user_id&&r.user_id!==uid))return;
      let c=locColl(r.coll,r.data);if(del&&c==='classes'&&ST.groups.has(r.id))c='groups';
      const key=c+'/'+r.id;if(Q.pending.has(key))return;
      if(c==='settings'){if(!del)ST.settings={...DEF,...(r.data||{})}}
      else if(ST[c]){if(del)ST[c].delete(r.id);else ST[c].set(r.id,{...(stripKind(r.data)||{}),id:r.id})}
      saveCacheSoon();scheduleRender();
    }).subscribe();
  }catch(e){P.chan=null}
}
function signedOut(){
  if(P.chan&&SB){try{SB.removeChannel(P.chan)}catch(e){}}P.chan=null;
  P.user=null;P.auth='out';P.ready=false;Q.pending=new Map();
  COLLS.forEach(c=>ST[c]=new Map());ST.settings={...DEF,lang:ST.settings.lang};
  closePop();if(UI.drawer)closeDrawer();UNDO.length=0;render();
}
async function signOut(){
  if(Q.pending.size&&!await askConfirm(t('so_t'),t('so_pending',Q.pending.size),t('signout'),true))return;
  const id=P.user&&P.user.id;
  try{await SB.auth.signOut()}catch(e){}
  if(id){lsWrite(CACHE+id,null);lsWrite(PENDK+id,null)}
  signedOut();
}
/* Sign-in mode (config.js → loginMode):
   'anonymous' (default) — no login screen; Supabase creates a private anonymous account for this browser.
   'email'               — email sign-in screen (magic link / code).
   If anonymous sign-ins are switched off in Supabase, the app falls back to this-browser storage. */
const LOGIN_MODE=CFG.loginMode==='email'?'email':CFG.loginMode==='anonymous'?'anonymous':'code';
let anonBusy=false;
async function startAnon(){
  if(anonBusy||P.user)return;anonBusy=true;
  let r;try{r=await SB.auth.signInAnonymously()}catch(e){r={error:e}}
  anonBusy=false;
  if(r&&!r.error)return; /* onAuthStateChange takes it from here */
  const e=r&&r.error;
  if(netErr(e)){P.auth='in';P.ready=false;P.loadErr=t('lg_net');render();setTimeout(startAnon,8000);return}
  P.mode='local';P.auth='none';P.ready=true;P.anonOff=true;P.anonMsg=String(e&&(e.message||e)||'');
  loadInto(lsGet());render();extendOpenSeries();
}
/* Private-code mode (config.js → loginMode: 'code', the default):
   no email, no Supabase account. A random private code (shown once, kept on each device) is hashed with SHA-256;
   the hash goes in the x-tc-ws header and a row-level-security policy on public.tc_items only returns rows
   whose ws column equals that header. Whoever has the code sees the data, so the code is the key. */
const CODEK='tutorcal.code',CODE_ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const normCode=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const fmtCode=c=>normCode(c).replace(/(.{4})(?=.)/g,'$1-');
function newCode(){const a=new Uint8Array(16);(window.crypto||window.msCrypto).getRandomValues(a);let s='';for(let i=0;i<16;i++)s+=CODE_ABC[a[i]&31];return fmtCode(s)}
function sha256(ascii){
  const rr=(v,a)=>(v>>>a)|(v<<(32-a)),mx=Math.pow(2,32),K=[],Hi=[],comp={};let pc=0;
  for(let c=2;pc<64;c++){if(!comp[c]){for(let i=0;i<313;i+=c)comp[i]=c;Hi[pc]=(Math.pow(c,.5)*mx)|0;K[pc++]=(Math.pow(c,1/3)*mx)|0}}
  const bits=ascii.length*8,W=[];let hash=Hi.slice(0,8),out='';
  ascii+='\x80';while(ascii.length%64-56)ascii+='\x00';
  for(let i=0;i<ascii.length;i++)W[i>>2]|=ascii.charCodeAt(i)<<((3-i)%4)*8;
  W[W.length]=(bits/mx)|0;W[W.length]=bits;
  for(let j=0;j<W.length;){const w=W.slice(j,j+=16),old=hash;hash=hash.slice(0,8);
    for(let i=0;i<64;i++){const w15=w[i-15],w2=w[i-2],a=hash[0],e=hash[4];
      const t1=hash[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&hash[5])^((~e)&hash[6]))+K[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);
      const t2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));
      hash=[(t1+t2)|0].concat(hash);hash[4]=(hash[4]+t1)|0}
    for(let i=0;i<8;i++)hash[i]=(hash[i]+old[i])|0}
  for(let i=0;i<8;i++)for(let j=3;j+1;j--){const b=(hash[i]>>(j*8))&255;out+=(b<16?'0':'')+b.toString(16)}
  return out;
}
const codeHash=c=>sha256('tutorcal:v1:'+normCode(c));
function useCode(code,joined){
  const nc=normCode(code),ws=codeHash(nc);
  try{SB=window.supabase.createClient(String(CFG.supabaseUrl).trim(),String(CFG.supabaseAnonKey).trim(),{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'tutorcal-code-client'},global:{headers:{'x-tc-ws':ws}}})}catch(e){return}
  lsWrite(CODEK,fmtCode(nc));P.code=fmtCode(nc);P.user={id:ws,code:true};P.auth='in';P.joined=!!joined;P.errShown=false;UI.login=null;
  routeFromHash();loadCloud();
}
async function forgetCode(){
  if(Q.pending.size&&!await askConfirm(t('so_t'),t('so_pending',Q.pending.size),t('cd_forget'),true))return;
  const id=P.user&&P.user.id;
  if(id){lsWrite(CACHE+id,null);lsWrite(PENDK+id,null)}
  lsWrite(CODEK,null);P.code='';P.joined=false;
  signedOut();
}
function loginArtHTML(){return`<aside class="lg-art" aria-hidden="true"><div class="lg-week">${['จ','อ','พ','พฤ','ศ'].map((d,i)=>`<div class="lg-day"><span>${lang()==='en'?['Mon','Tue','Wed','Thu','Fri'][i]:d}</span>${i===0?'<i class="c-blue" style="top:52%;height:18%"><b>17:00</b>Math</i>':''}${i===1||i===3?'<i class="c-purple" style="top:62%;height:24%"><b>18:00</b>Physics</i>':''}${i===2?'<i class="c-orange" style="top:70%;height:18%"><b>19:00</b>IGCSE</i>':''}${i===4?'<i class="c-pink" style="top:45%;height:13%"><b>16:30</b>English</i>':''}</div>`).join('')}</div>
<ul class="lg-points"><li>${ic('check',16)}${t('lg_p1')}</li><li>${ic('check',16)}${t('lg_p2')}</li><li>${ic('check',16)}${t('lg_p3')}</li></ul></aside>`}
function codeHTML(){
  const L2=UI.login||{step:'start'};UI.login=L2;
  let body;
  if(L2.step==='new'){
    body=`<p class="lg-lead">${t('cd_new_lead')}</p>
<div class="cd-box"><code class="cd-code" id="cd-code">${esc(L2.code)}</code><button class="btn" data-act="cd-copy">${ic('copy',16)} ${t('cd_copy')}</button></div>
<p class="hint">${t('cd_new_hint')}</p>
<label class="switch"><input type="checkbox" id="cd-ok" ${L2.ok?'checked':''}>${t('cd_saved')}</label>
<button class="btn pri lg-btn" data-act="cd-start" ${L2.ok?'':'disabled'}>${t('cd_start')}</button>
<button class="btn ghost sm" data-act="cd-back">${t('cd_back')}</button>`;
  }else if(L2.step==='join'){
    body=`<p class="lg-lead">${t('cd_join_lead')}</p>
<form id="jform" class="lg-form" novalidate><div class="field"><label for="cd-in">${t('cd_label')}</label><input id="cd-in" class="inp num lg-code" style="letter-spacing:.12em;font-size:20px" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" value="${esc(L2.val||'')}" required></div>
<button class="btn pri lg-btn" type="submit">${t('cd_enter')}</button></form>
<button class="btn ghost sm" data-act="cd-back">${t('cd_back')}</button>`;
  }else{
    body=`<p class="lg-lead">${t('cd_lead')}</p>
<div class="cd-choices"><button class="cd-choice" data-act="cd-new"><b>${t('cd_first')}</b><span>${t('cd_first_p')}</span></button>
<button class="cd-choice" data-act="cd-join"><b>${t('cd_have')}</b><span>${t('cd_have_p')}</span></button></div>`;
  }
  return`<div class="login"><section class="lg-card"><div class="brand lg-brand"><img class="brand-logo lt" src="assets/logo.svg" alt="The Ascent" width="170" height="66"><img class="brand-logo dk" src="assets/logo-white.svg" alt="The Ascent" width="170" height="66"><div><b>Tutor Calendar</b><small>${t('tagline')}</small></div></div>
<h1>${t('cd_title')}</h1>${body}<p class="err" role="alert">${esc(L2.err||'')}</p>
<div class="lg-lang"><button class="btn ghost sm" data-act="lang" data-v="${lang()==='th'?'en':'th'}">${lang()==='th'?'English':'ภาษาไทย'}</button></div></section>
${loginArtHTML()}</div>`;
}
function joinCode(){
  const L2=UI.login,v=($('#cd-in')?.value||'').trim();L2.val=v;
  if(normCode(v).length!==16){L2.err=t('cd_bad');render();setTimeout(()=>$('#cd-in')?.focus(),30);return}
  useCode(v,true);
}
function initAuth(){
  if(!SB){P.stash=null;loadInto(lsGet());render();extendOpenSeries();return}
  P.stash=lsGet();
  if(LOGIN_MODE==='code'){const c=lsRead(CODEK);if(c&&normCode(c).length===16)useCode(c,false);else{P.auth='out';render()}return}
  SB.auth.onAuthStateChange((ev,session)=>{
    const u=session&&session.user||null;
    setTimeout(()=>{
      if(u&&(!P.user||P.user.id!==u.id)){P.user=u;P.auth='in';P.errShown=false;UI.login=null;if(/access_token|error_description/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);routeFromHash();loadCloud()}
      else if(u){P.user=u}
      else if(P.user){signedOut();if(LOGIN_MODE==='anonymous')startAnon()}
      else if(LOGIN_MODE==='anonymous'){if(P.mode==='cloud')startAnon()}
      else if(P.auth!=='out'){P.auth='out';render()}
    },0);
  });
  SB.auth.getSession().then(r=>{if(!r||!r.data||!r.data.session){if(LOGIN_MODE==='anonymous')startAnon();else if(P.auth==='checking'){P.auth='out';render()}}}).catch(()=>{if(LOGIN_MODE==='anonymous')startAnon();else if(P.auth==='checking'){P.auth='out';render()}});
}
/* login screen */
const okEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
function loginHTML(){
  const L2=UI.login||{step:'email',email:lsRead('tutorcal.email')||''};UI.login=L2;
  const left=Math.max(0,Math.ceil(((L2.until||0)-Date.now())/1000));
  const form=L2.step==='code'
    ?`<p class="lg-lead">${t('lg_sent')} <b>${esc(L2.email)}</b></p><p class="hint">${t('lg_sent_b')}</p>
<form id="cform" class="lg-form" novalidate><div class="field"><label for="lg-code">${t('lg_code')}</label><input id="lg-code" class="inp num lg-code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="••••••" required></div>
<button class="btn pri lg-btn" type="submit" ${L2.busy?'disabled':''}>${L2.busy?t('lg_wait'):t('lg_verify')}</button></form>
<div class="inline"><button class="btn ghost sm" data-act="lg-resend" id="lg-resend" ${left?'disabled':''}>${left?t('lg_resend_in',left):t('lg_resend')}</button><button class="btn ghost sm" data-act="lg-back">${t('lg_change')}</button></div>`
    :`<p class="lg-lead">${t('lg_lead')}</p>
<form id="lform" class="lg-form" novalidate><div class="field"><label for="lg-email">${t('lg_email')}</label><input id="lg-email" class="inp" type="email" inputmode="email" autocomplete="email" value="${esc(L2.email)}" placeholder="you@example.com" required></div>
<button class="btn pri lg-btn" type="submit" ${L2.busy?'disabled':''}>${L2.busy?t('lg_wait'):t('lg_send')}</button></form>`;
  return`<div class="login"><section class="lg-card"><div class="brand lg-brand"><img class="brand-logo lt" src="assets/logo.svg" alt="The Ascent" width="170" height="66"><img class="brand-logo dk" src="assets/logo-white.svg" alt="The Ascent" width="170" height="66"><div><b>Tutor Calendar</b><small>${t('tagline')}</small></div></div>
<h1>${t('lg_title')}</h1>${form}<p class="err" role="alert">${esc(L2.err||'')}</p>
<div class="lg-lang"><button class="btn ghost sm" data-act="lang" data-v="${lang()==='th'?'en':'th'}">${lang()==='th'?'English':'ภาษาไทย'}</button></div></section>
${loginArtHTML()}</div>`;
}
async function sendLink(){
  const L2=UI.login,el=$('#lg-email'),email=(el?el.value:L2.email).trim().toLowerCase();
  if(!okEmail(email)){L2.err=t('lg_bad_email');render();return}
  L2.email=email;L2.busy=true;L2.err='';render();lsWrite('tutorcal.email',email);
  let r;try{r=await SB.auth.signInWithOtp({email,options:{shouldCreateUser:true,emailRedirectTo:/^https?:/.test(location.protocol)?location.origin+location.pathname:undefined}})}catch(e){r={error:e}}
  L2.busy=false;
  if(r&&r.error){L2.err=authErr(r.error);render();return}
  L2.step='code';L2.until=Date.now()+60000;render();setTimeout(()=>$('#lg-code')?.focus(),30);tickResend();
}
async function verifyCode(){
  const L2=UI.login,code=($('#lg-code')?.value||'').replace(/\D/g,'');
  if(code.length<6){L2.err=t('lg_bad_code');render();return}
  L2.busy=true;L2.err='';render();
  let r;try{r=await SB.auth.verifyOtp({email:L2.email,token:code,type:'email'})}catch(e){r={error:e}}
  L2.busy=false;
  if(r&&r.error){L2.err=authErr(r.error,true);render();setTimeout(()=>$('#lg-code')?.focus(),30)}
}
function authErr(e,code){
  const m=String(e&&(e.message||e)||''),s=e&&e.status;
  if(s===429||/rate|too many|seconds/i.test(m))return t('lg_rate');
  if(code&&/expired|invalid|token/i.test(m))return t('lg_bad_code');
  if(netErr(e))return t('lg_net');
  return t('lg_fail')+(m?' · '+m:'');
}
let resendT=null;
function tickResend(){clearInterval(resendT);resendT=setInterval(()=>{const L2=UI.login,b=$('#lg-resend');if(!L2||L2.step!=='code'||!b){clearInterval(resendT);return}const left=Math.max(0,Math.ceil((L2.until-Date.now())/1000));b.disabled=!!left;b.textContent=left?t('lg_resend_in',left):t('lg_resend');if(!left)clearInterval(resendT)},1000)}
function afterReady(){extendOpenSeries();unifyStuColors();autoSettle();scheduleRender()}
/* Past sessions count by themselves: once a booked session's end time has passed it becomes "completed" and fully paid.
   autoKey remembers the date+end that was handled, so a session the teacher sets back by hand is left as they set it,
   while a session moved to a new time is handled again when that time passes. */
const endedNow=(s,n)=>s.date<n.date||(s.date===n.date&&toMin(s.end)<=n.min);
function autoSettle(){
  if(ST.settings.autoSettle===false||TX)return false;
  const n=nowBKK();let any=false;begin();
  for(const s of ST.sessions.values()){
    if(s.status!=='scheduled'||!s.date||!s.end)continue;
    const key=s.date+' '+s.end;if(s.autoKey===key||!endedNow(s,n))continue;
    const fee=+s.fee||0;
    put('sessions',{...clone(s),status:'completed',paid:Math.max(+s.paid||0,fee),paidDate:s.paidDate||s.date,autoKey:key});any=true;
  }
  commit(null,{undo:false,silent:true});return any;
}
/* one colour per student: every session (and series template) of a student uses the student's colour */
function syncStuColor(id,c){
  for(const v of ST.sessions.values())if(v.studentId===id&&(v.color!==c||v.colorSet))put('sessions',{...clone(v),color:c,colorSet:false});
  for(const x of ST.series.values())if(x.tpl&&x.tpl.studentId===id&&(x.tpl.color!==c||x.tpl.colorSet)){const y=clone(x);y.tpl.color=c;y.tpl.colorSet=false;put('series',y)}
}
function unifyStuColors(){
  let any=false;begin();
  for(const v of ST.sessions.values()){const x=v.studentId&&stu(v.studentId);if(x&&x.color&&(v.colorSet||v.color!==x.color)){put('sessions',{...clone(v),color:x.color,colorSet:false});any=true}}
  for(const y of ST.series.values()){const x=y.tpl&&y.tpl.studentId&&stu(y.tpl.studentId);if(x&&x.color&&(y.tpl.colorSet||y.tpl.color!==x.color)){const z=clone(y);z.tpl.color=x.color;z.tpl.colorSet=false;put('series',z);any=true}}
  commit(null,{undo:false,silent:true});return any;
}


/* ───────────── domain helpers ───────────── */
const stu=id=>ST.students.get(id), cls=id=>ST.classes.get(id), grp=id=>id?ST.groups.get(id):null;
const hereN=s=>(s.att||[]).filter(a=>a.here!==false).length;
const stuName=id=>id?(stu(id)?.name??t('deleted_name')):'';
const titleOf=s=>s.groupId?(grp(s.groupId)?.name||s.title||t('k_group')):stuName(s.studentId)||s.title||(s.trial?t('trial'):t('untitled'));
/* who a row is for, in lists/CSV: trial lessons have no student record, only an optional name */
const whoOf=s=>s.groupId?`${titleOf(s)} (${t('n_here',hereN(s),(s.att||[]).length)})`:s.studentId?stuName(s.studentId):s.trial?(s.title?`${s.title} (${t('trial')})`:t('trial')):(s.title||'—');
const subjectOf=s=>cls(s.classId)?.subject||s.title||t('untitled');
/* calendar blocks: whole hours as just the hour (16), others in full (16:30) */
const tS=hm=>{const[h,m]=String(hm||'').split(':');return m==='00'?String(+h):`${+h}:${m}`};
const tR=s=>`${tS(s.start)}–${tS(s.end)}`;
const durMin=s=>Math.max(0,toMin(s.end)-toMin(s.start));
/* Hourly rate: each session keeps rate (฿/hr) and fee = rate × hours (fee drives all income maths). */
const feeFor=(rate,min)=>Math.round((+rate||0)*(+min||0)/60);
const rateOf=s=>{if(+s.rate>0)return +s.rate;const d=durMin(s);return d>0?Math.round((+s.fee||0)/(d/60)):0};
const clsRate=c=>!c?0:+c.rate>0?+c.rate:(+c.fee>0&&+c.duration>0?Math.round(c.fee/(c.duration/60)):0);
function stuRate(id){if(!id)return 0;const x=stu(id);if(x&&+x.rate>0)return +x.rate;let b=null;for(const v of ST.sessions.values())if(v.studentId===id&&(!b||(v.createdAt||0)>(b.createdAt||0)))b=v;return b?rateOf(b):0}
/* group sessions: rate = sum of the prices of the students who came; fee = rate × hours */
const attRate=s=>(s.att||[]).reduce((a,x)=>a+(x.here!==false?+x.rate||0:0),0);
const reFee=s=>{if(s.groupId)s.rate=attRate(s);s.fee=feeFor(s.rate,durMin(s));return s};
/* a group session seen from one student: their own price; absent = not charged, shown as "ขาด" */
function kidView(s,a){const fee=a.here!==false?feeFor(a.rate,durMin(s)):0,f=+s.fee||0,p=+s.paid||0;return{...s,studentId:a.sid,rate:+a.rate||0,fee,paid:f>0?(p>=f?fee:Math.round(p*fee/f)):0,status:a.here===false&&s.status!=='cancelled'?'noshow':s.status,grpView:true}}
const kidRows=l=>l.flatMap(s=>s.groupId&&Array.isArray(s.att)?s.att.map(a=>kidView(s,a)):[s]);
const attFrom=g=>(g?.members||[]).map(m=>({sid:m.sid,rate:+m.rate||0,here:true}));
function newStudent(name,rate){begin();const o={id:uid('u'),name,grade:'',school:'',parent:'',notes:'',color:nextColor(),rate:+rate||0,archived:false,createdAt:Date.now()};put('students',o);commit(null,{undo:false,silent:true});return o}
/* group changed (students / prices / colour) → update its booked sessions from `from` on; history stays as it was */
function syncGroup(g,from,skipId){
  const mem=g.members||[];
  for(const v of ST.sessions.values()){
    if(v.groupId!==g.id||v.id===skipId)continue;
    const u=clone(v);u.color=g.color||u.color;u.colorSet=false;u.title=g.name;
    if(v.status==='scheduled'&&v.date>=from){const old=new Map((v.att||[]).map(a=>[a.sid,a]));u.att=mem.map(m=>({sid:m.sid,rate:+m.rate||0,here:old.has(m.sid)?old.get(m.sid).here!==false:true}));reFee(u)}
    if(JSON.stringify(u)!==JSON.stringify(v))put('sessions',u);
  }
  for(const x of ST.series.values())if(x.tpl&&x.tpl.groupId===g.id&&(x.tpl.color!==g.color||x.tpl.title!==g.name)){const y=clone(x);y.tpl.color=g.color;y.tpl.colorSet=false;y.tpl.title=g.name;put('series',y)}
}
const payState=s=>{const f=+s.fee||0,p=+s.paid||0;if(f<=0)return'none';return p<=0?'unpaid':p>=f?'paid':'partial'};
const isEarned=s=>s.status==='completed'||(s.status==='noshow'&&!!ST.settings.countNoShow);
const payShown=s=>s.status!=='cancelled'&&payState(s)!=='none'&&(isEarned(s)||+s.paid>0);
const hashStr=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const subjColor=sb=>ST.settings.subjectColors?.[sb]||COLORS[hashStr(sb)%COLORS.length];
function colorOf(s){
  if(s.colorSet&&s.color)return s.color;
  const m=ST.settings.colorMode;
  if(m!=='session')return s.groupId?(grp(s.groupId)?.color||s.color||'gray'):stu(s.studentId)?.color||(s.trial?'amber':s.color||'gray');
  return ckey(s.color||'blue');
}
const allSessions=()=>[...ST.sessions.values()];
function agg(list){
  const td=today();let earned=0,collected=0,owed=0,future=0,mins=0,done=0,futN=0,booked=0,bookedN=0;
  for(const s of list){
    const fee=+s.fee||0,paid=+s.paid||0;
    collected+=paid;
    if(isEarned(s)){earned+=fee;owed+=Math.max(0,fee-paid);mins+=durMin(s);done++}
    else if(s.status==='scheduled'){booked+=fee;bookedN++;if(s.date>=td){future+=fee;futN++}}
  }
  return{earned,collected,owed,future,mins,done,futN,bookedN,expected:earned+booked};
}
const inRange=(s,[a,b])=>s.date>=a&&s.date<=b;

/* ───────────── recurrence engine ─────────────
   A series stores the rule + template; every occurrence is a real session document
   (own status, notes, payment). Editing a series never touches completed history.   */
const TPL=['studentId','classId','groupId','title','trial','start','end','fee','rate','location','color','colorSet'];
function normRule(r){
  if(!r)return null;
  const days=Array.isArray(r.days)&&r.days.length?[...new Set(r.days.map(Number))].sort():(r.start?[dow(r.start)]:[]);
  switch(r.freq){
    case'daily':return{unit:'day',interval:1};
    case'weekly':return{unit:'week',interval:1,days};
    case'biweekly':return{unit:'week',interval:2,days};
    case'custom':{const u=r.unit||'week';return{unit:u,interval:Math.max(1,Math.min(99,+r.interval||1)),days:u==='week'?days:undefined}}
    default:return null;
  }
}
const ruleKey=r=>{const n=normRule(r);return JSON.stringify(n?[n.unit,n.interval,n.days||[],r.endType,r.endType==='until'?r.until:'',r.endType==='count'?+r.count:'']:['none'])};
function genDates(rule,{from=null,until=null}={}){
  const start=rule&&rule.start;if(!start)return[];
  const n=normRule(rule);if(!n)return[start];
  let limit=rule.endType==='until'&&rule.until?rule.until:rule.endType==='count'?addDays(start,366*5):(until||addDays(today(),HORIZON));
  if(until&&until<limit)limit=until;
  const max=rule.endType==='count'?Math.max(1,Math.min(500,+rule.count||1)):800;
  const lo=from&&from>start&&rule.endType!=='count'?from:start;
  const out=[];
  if(n.unit==='day'){
    const k=Math.max(0,Math.floor(diffDays(start,lo)/n.interval));
    for(let d=addDays(start,k*n.interval);d<=limit&&out.length<max;d=addDays(d,n.interval))if(d>=lo)out.push(d);
  }else if(n.unit==='week'){
    const offs=[...new Set(n.days.map(x=>(x+6)%7))].sort((a,b)=>a-b);
    const w0=isoWeekStart(start);
    const k=Math.max(0,Math.floor(diffDays(w0,isoWeekStart(lo))/7/n.interval));
    outer:for(let w=addDays(w0,k*7*n.interval);w<=limit;w=addDays(w,7*n.interval)){
      for(const o of offs){const d=addDays(w,o);if(d<lo)continue;if(d>limit||out.length>=max)break outer;out.push(d)}
    }
  }else{
    let i=Math.max(0,Math.floor(monthsBetween(start,lo)/n.interval)*n.interval);
    for(let g=0;out.length<max&&g<3000;i+=n.interval,g++){const d=addMonthsExact(start,i);if(!d)continue;if(d>limit)break;if(d>=lo)out.push(d)}
  }
  return out;
}
function ruleLabel(r){
  const n=normRule(r);if(!n)return t('rp_none');
  let s;
  if(r.freq==='daily')s=t('rp_daily');
  else if(n.unit==='week'){const ds=n.days.map(d=>WD(d,lang()==='en'?'short':'long')).join(', ');s=(n.interval===1?t('rp_weekly'):n.interval===2?t('rp_biweekly'):`${t('rp_every')} ${n.interval} ${t('u_week')}`)+' · '+ds}
  else s=`${t('rp_every')} ${n.interval} ${t(n.unit==='day'?'u_day':'u_month')}`;
  if(r.endType==='until'&&r.until)s+=' · '+t('rp_until_s',fmtDS(r.until));
  if(r.endType==='count')s+=' · '+t('rp_count_s',+r.count||1);
  return s;
}
const pickTpl=o=>{const t2={};TPL.forEach(k=>t2[k]=o[k]??(k==='fee'||k==='rate'?0:k==='colorSet'?false:''));return t2};
function mkSession(ser,d){const s={id:uid('s'),seriesId:ser.id,origDate:d,date:d,...clone(ser.tpl),notes:ser.notes||'',status:'scheduled',paid:0,paidDate:'',detached:false,createdAt:Date.now()};if(s.groupId){s.att=attFrom(grp(s.groupId));reFee(s)}return s}
const members=id=>allSessions().filter(s=>s.seriesId===id);
function genInto(ser,from,keep){
  const dates=genDates(ser.rule,{from:ser.rule.endType==='count'?null:from}).filter(d=>d>=from);
  const ex=new Set(ser.exdates||[]),made=[];
  for(const d of dates){if(keep.has(d)||ex.has(d))continue;const s=mkSession(ser,d);put('sessions',s);made.push(s)}
  ser.genUntil=ser.rule.endType==='never'?addDays(today(),HORIZON):(dates.at(-1)||ser.rule.start);
  return made;
}
function shiftRule(r,shift){const n=normRule(r);if(n&&n.unit==='week'&&shift%7)r.days=[...new Set(n.days.map(d=>((d+shift)%7+7)%7))];return r}
function extendOpenSeries(){
  const horizon=addDays(today(),HORIZON);let any=false;
  begin();
  for(const ser of ST.series.values()){
    if(ser.rule?.endType!=='never'||!(ser.genUntil<horizon))continue;
    const have=new Set(members(ser.id).map(s=>s.origDate)),ex=new Set(ser.exdates||[]);
    for(const d of genDates(ser.rule,{from:addDays(ser.genUntil,1),until:horizon})){if(d<=ser.genUntil||have.has(d)||ex.has(d))continue;put('sessions',mkSession(ser,d))}
    const x=clone(ser);x.genUntil=horizon;put('series',x);any=true;
  }
  commit(null,{undo:false,silent:!any});
}
function createSeries(tpl,rule,notes=''){
  const ser={id:uid('r'),rule:clone(rule),tpl:pickTpl(tpl),notes,exdates:[],createdAt:Date.now()};
  if(normRule(ser.rule)?.days)ser.rule.days=normRule(ser.rule).days;
  const made=genInto(ser,ser.rule.start,new Set());put('series',ser);return made;
}
/* edit with scope: one | future | all */
function applyEdit(orig,next,newRule,scope,msg){
  const ser=orig.seriesId&&ST.series.get(orig.seriesId);
  begin();
  if(!ser||scope==='one'){put('sessions',{...next,detached:!!ser});return commit(msg)}
  const shift=diffDays(orig.date,next.date);
  const ch={};TPL.forEach(k=>{if(JSON.stringify(next[k]??null)!==JSON.stringify(orig[k]??null))ch[k]=next[k]});
  const ruleCh=!!newRule&&ruleKey(newRule)!==ruleKey(ser.rule);
  const mem=members(ser.id);
  let pivot=orig.origDate||orig.date;
  if(scope==='future'&&!mem.some(m=>(m.origDate||m.date)<pivot))scope='all';
  let tgt;
  if(scope==='future'){
    const old=clone(ser);let remaining=null;
    if(old.rule.endType==='count'){const used=genDates(old.rule).filter(d=>d<pivot).length;remaining=Math.max(1,(+old.rule.count||1)-used)}
    old.rule={...old.rule,endType:'until',until:addDays(pivot,-1)};delete old.rule.count;old.genUntil=addDays(pivot,-1);
    put('series',old);
    const rule=ruleCh?clone(newRule):shiftRule(clone(ser.rule),shift);
    rule.start=ruleCh?(next.date<pivot?next.date:pivot):addDays(pivot,shift);
    if(remaining!==null&&rule.endType==='count'&&!ruleCh)rule.count=remaining;
    tgt={id:uid('r'),rule,tpl:{...clone(ser.tpl),...ch},notes:ser.notes||'',exdates:[],genUntil:ser.genUntil?addDays(ser.genUntil,shift):null,createdAt:Date.now()};
  }else{
    tgt=clone(ser);tgt.tpl={...tgt.tpl,...ch};pivot=null;
    if(ruleCh)tgt.rule={...clone(newRule),start:ser.rule.start};
    else{tgt.rule=shiftRule(tgt.rule,shift);tgt.rule.start=addDays(ser.rule.start,shift);if(tgt.genUntil)tgt.genUntil=addDays(tgt.genUntil,shift);tgt.exdates=(tgt.exdates||[]).map(d=>addDays(d,shift));if(tgt.rule.endType==='until'&&tgt.rule.until)tgt.rule.until=addDays(tgt.rule.until,Math.max(0,shift))}
  }
  const aff=mem.filter(m=>!pivot||(m.origDate||m.date)>=pivot);
  if(!ruleCh){
    for(const m of aff){
      if(m.id===orig.id){put('sessions',{...next,seriesId:tgt.id,origDate:addDays(m.origDate||m.date,shift),detached:false});continue}
      const u=clone(m);u.seriesId=tgt.id;
      if(m.status==='scheduled'){Object.assign(u,clone(ch));if(u.groupId&&!Array.isArray(u.att))u.att=attFrom(grp(u.groupId));if(+u.rate>0||u.groupId)reFee(u);u.date=addDays(m.date,shift);u.origDate=addDays(m.origDate||m.date,shift)}
      put('sessions',u);
    }
    put('series',tgt);
  }else{
    const td=today();
    const from=scope==='future'?tgt.rule.start:(td>tgt.rule.start?td:tgt.rule.start);
    const keep=new Set();let carry=null;
    for(const m of aff){
      if(m.id===orig.id){if(orig.date<from){put('sessions',{...next,detached:true});keep.add(m.origDate)}else{carry=next;del('sessions',m.id)}continue}
      if(m.status==='scheduled'&&m.date>=from){del('sessions',m.id);continue}
      if(scope==='future'){const u=clone(m);u.seriesId=tgt.id;put('sessions',u)}
      keep.add(m.origDate||m.date);
    }
    const made=genInto(tgt,from,keep);
    if(carry){const hit=made.find(x=>x.date===carry.date);if(hit)put('sessions',{...hit,notes:carry.notes,status:carry.status,paid:carry.paid,paidDate:carry.paidDate})}
    put('series',tgt);
  }
  commit(msg);
}
function applyDelete(s,scope){
  const ser=s.seriesId&&ST.series.get(s.seriesId);
  begin();
  if(!ser||scope==='one'){
    del('sessions',s.id);
    if(ser){const x=clone(ser);x.exdates=[...(x.exdates||[]),s.origDate||s.date];put('series',x)}
    return commit(t('deleted'));
  }
  const mem=members(ser.id),piv=s.origDate||s.date;
  if(scope==='future'){
    mem.filter(m=>(m.origDate||m.date)>=piv).forEach(m=>{if(m.status==='scheduled'||m.id===s.id)del('sessions',m.id)});
    if(mem.some(m=>(m.origDate||m.date)<piv)){const x=clone(ser);x.rule={...x.rule,endType:'until',until:addDays(piv,-1)};delete x.rule.count;x.genUntil=addDays(piv,-1);put('series',x)}
    else scope='all';
  }
  if(scope==='all'){
    mem.forEach(m=>{if(!ST.sessions.has(m.id))return;if(m.status==='scheduled'||m.id===s.id)del('sessions',m.id);else{const u=clone(m);u.seriesId=null;put('sessions',u)}});
    del('series',ser.id);
  }
  commit(t('deleted'));
}

/* ───────────── mutations with undo ───────────── */
let TX=null;const UNDO=[];
function begin(){TX={ch:new Map()}}
function rec(c,id){if(TX&&!TX.ch.has(c+'/'+id))TX.ch.set(c+'/'+id,{c,id,prev:ST[c].has(id)?clone(ST[c].get(id)):null})}
function put(c,o){o={...o,updatedAt:Date.now()};rec(c,o.id);ST[c].set(o.id,o);persist(c,o.id)}
function del(c,id){if(!ST[c].has(id))return;rec(c,id);ST[c].delete(id);persist(c,id)}
function commit(msg,{undo=true,silent=false}={}){
  const tx=TX;TX=null;
  const can=undo&&tx&&tx.ch.size;
  if(can){UNDO.push(tx);if(UNDO.length>40)UNDO.shift()}
  if(!silent){autoSettle();render()}
  if(msg)toast(msg,'',can?()=>undoTx(tx):null);
}
function undoTx(tx){
  const i=UNDO.indexOf(tx);if(i<0)return;UNDO.splice(i,1);
  for(const{c,id,prev}of[...tx.ch.values()].reverse()){if(prev)ST[c].set(id,prev);else ST[c].delete(id);persist(c,id)}
  closePop();render();toast(t('undone'));
}
const undoLast=()=>{const tx=UNDO.at(-1);if(tx)undoTx(tx)};
function setSetting(k,v){ST.settings={...ST.settings,[k]:v};persist('settings');if(k==='autoSettle'&&v)autoSettle();render();if(UI.drawer==='bill')drawBill()}

/* ───────────── UI state & routing ───────────── */
const VIEWS=['calendar','students','income','prefs'];
const UI={view:'calendar',cal:innerWidth<600?'day':'week',cursor:today(),hh:innerWidth<600?48:52,h0:8,scroll:null,
  rng:'month',from:addDays(today(),-30),to:today(),gran:'auto',sort:{k:'date',dir:-1},tq:'',tst:'',tpay:'',tlim:80,
  sq:'',arch:false,stuMonth:firstOfMonth(today()),migDismissed:false,pop:null,drawer:null};
const ROs=[];
let DRAG=null,PEND=false,rq=0;
function scheduleRender(){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;render()})}
function routeFromHash(){const h=location.hash.slice(1);UI.view=VIEWS.includes(h)?h:'calendar'}

function render(){
  if(DRAG){PEND=true;return}
  document.documentElement.lang=lang();
  renderSide();
  ROs.forEach(r=>r.disconnect());ROs.length=0;
  const m=$('#main');
  const gate=P.auth==='out'||P.auth==='checking';
  document.body.classList.toggle('auth',gate);
  if(gate){m.classList.remove('cal-mode');m.innerHTML=P.auth==='out'?(LOGIN_MODE==='code'?codeHTML():loginHTML()):`<div class="loading"><div><div class="spin"></div>${t('loading')}</div></div>`;return}
  m.classList.toggle('cal-mode',UI.view==='calendar');
  const loading=P.mode==='cloud'&&!P.ready;
  let h='';
  if(UI.view==='calendar')h=calendarHTML();
  else if(UI.view==='students')h=studentsHTML();
  else if(UI.view==='classes')h=classesHTML();
  else if(UI.view==='income')h=incomeHTML();
  else h=settingsHTML();
  if(loading&&!ST.sessions.size)h+=`<div class="loading"><div><div class="spin"></div>${esc(P.loadErr?t('load_err'):P.slow?t('sync_slow'):t('loading'))}${P.loadErr?`<p class="hint">${esc(P.loadErr)}</p><button class="btn" data-act="retry">${t('retry')}</button>`:''}</div></div>`;
  m.innerHTML=h;
  if(UI.view==='calendar')afterCalendar();
  if(UI.view==='income')afterIncome();
  if(UI.drawer==='stu-detail')renderStuDetail();
  if(UI.pop)refreshPop();
}
function renderSide(){
  const owe=agg(allSessions()).owed;
  const items=[['calendar','cal'],['students','users'],['income','chart'],['prefs','gear']];
  $('#nav').innerHTML=items.map(([v,i])=>`<button data-act="nav" data-v="${v}" ${UI.view===v?'aria-current="page"':''}>${ic(i,20)}<span>${t(v==='prefs'?'settings':v)}</span>${v==='income'&&owe>0?`<span class="badge b-unpaid">${fmtB(owe)}</span>`:''}</button>`).join('');
  $('#tag').textContent=t('tagline');
  $('#keys').textContent=t('keys');
  renderSync();
}
function renderSync(){
  const el=$('#sync');if(!el)return;
  let cls='',txt;
  if(P.anonOff){cls='busy';txt=t('anonoff_p')}
  else if(P.mode==='local'){cls='err';txt=t('sync_local')}
  else if(!P.user){txt=''}
  else if(P.offline){cls='busy';txt=Q.pending.size?t('sync_off_n',Q.pending.size):t('sync_off')}
  else if(P.err){cls='err';txt=t('sync_err')}
  else if(!P.ready){cls='busy';txt=P.slow?t('sync_slow'):t('sync_conn')}
  else if(Q.pending.size||flushing){cls='busy';txt=t('sync_saving')}
  else{cls='ok';txt=P.user&&(P.user.is_anonymous||P.user.code)?t('sync_anon'):t('sync_db')}
  el.className='sync '+cls;el.innerHTML=`<i></i><span>${esc(txt)}</span>`;
}

/* ───────────── calendar view ───────────── */
function byDate(){const m=new Map();for(const s of ST.sessions.values()){(m.get(s.date)||m.set(s.date,[]).get(s.date)).push(s)}for(const l of m.values())l.sort((a,b)=>a.start.localeCompare(b.start));return m}
function calDays(){
  const c=UI.cursor;
  if(UI.cal==='day')return[c];
  if(UI.cal==='week'){const w=weekStart(c);return[0,1,2,3,4,5,6].map(i=>addDays(w,i))}
  const w=weekStart(firstOfMonth(c));return Array.from({length:42},(_,i)=>addDays(w,i));
}
function calendarHTML(){
  const td=today(),days=calDays(),v=UI.cal;
  let title,sub='';
  if(v==='month')title=fmtD(UI.cursor,{month:'long',year:'numeric'});
  else if(v==='day'){title=fmtD(UI.cursor,{weekday:'long',day:'numeric',month:'long'});sub=fmtD(UI.cursor,{year:'numeric'})}
  else{title=fmtD(days[3],{month:'long',year:'numeric'});sub=`${fmtD(days[0],{day:'numeric',month:'short'})} – ${fmtD(days[6],{day:'numeric',month:'short'})}`}
  const mon=allSessions().filter(s=>inRange(s,[firstOfMonth(td),lastOfMonth(td)])),ma=agg(mon),owe=agg(allSessions()).owed;
  const segs=['day','week','month'].map(x=>`<button data-act="calview" data-v="${x}" aria-pressed="${v===x}">${t(x)}</button>`).join('');
  let banner='';
  const stash=P.stash&&Array.isArray(P.stash.sessions)?P.stash.sessions.length:0;
  if(P.joined&&P.ready&&!ST.sessions.size&&!ST.students.size)banner=`<div class="banner"><p><b>${t('cd_empty_t')}</b> · ${t('cd_empty_b')}</p><button class="btn sm" data-act="cd-emptyswitch">${t('cd_reenter')}</button></div>`;
  else if(P.mode==='cloud'&&P.ready&&!ST.sessions.size&&stash&&!UI.migDismissed)banner=`<div class="banner"><p><b>${esc(t('mig_t',stash))}</b></p><button class="btn sm pri" data-act="migrate">${t('mig_b')}</button><button class="btn sm ghost" data-act="migdismiss">${t('dismiss')}</button></div>`;
  else if(!ST.sessions.size&&(P.mode==='local'||P.ready))banner=`<div class="banner"><p><b>${t('empty_t')}</b> · ${t('empty_b')}</p><button class="btn sm" data-act="sample">${t('load_sample')}</button></div>`;
  return`<div class="cal">
<header class="cal-top">
 <div class="cal-nav"><button class="btn" data-act="today">${t('today')}</button><button class="btn ib" data-act="prev" aria-label="${t('prev')}">${ic('left')}</button><button class="btn ib" data-act="next" aria-label="${t('next')}">${ic('right')}</button></div>
 <h1 class="cal-title">${esc(title)}${sub?`<small>${esc(sub)}</small>`:''}</h1>
 <div class="kpis"><div class="kpi"><small>${t('inc_month')}</small><b class="num">${fmtB(ma.earned)}</b></div><div class="kpi"><small>${t('hrs_month')}</small><b class="num">${fmtH(ma.mins)}</b></div><div class="kpi"><small>${t('k_expect')}</small><b class="num">${fmtB(ma.expected)}</b></div>${owe>0?`<div class="kpi"><small>${t('owed')}</small><b class="num">${fmtB(owe)}</b></div>`:''}</div>
 <div class="seg" role="group">${segs}</div>
 <button class="btn pri" data-act="new">${ic('plus')}<span>${t('new_session')}</span></button>
</header>
${legendHTML(days)}${banner}
<div class="gw">${v==='month'?monthHTML(days):gridHTML(days)}</div></div>`;
}
function legendHTML(days){
  const set=new Set(days),list=allSessions().filter(s=>set.has(s.date));
  const m=ST.settings.colorMode,seen=new Map();
  for(const s of list){
    let k,label,c;
    if(s.colorSet&&m!=='session')continue;
    if(m!=='session'){k=s.studentId||(s.trial?'~trial':'-');label=s.studentId?stuName(s.studentId):s.trial?t('trial'):titleOf(s);c=colorOf(s)}
    else{c=colorOf(s);k=c;label=ST.settings.colorLabels?.[c]||t('c_'+c)}
    if(!seen.has(k))seen.set(k,{label,c});
  }
  if(!seen.size)return'';
  return`<div class="legend">${[...seen.values()].slice(0,14).map(x=>`<span class="c-${x.c}"><i class="dot"></i>${esc(x.label)}</span>`).join('')}</div>`;
}
function layout(list){
  const ev=list.map(s=>{const a=toMin(s.start);return{s,a,b:Math.max(toMin(s.end),a+15)}}).sort((x,y)=>x.a-y.a||y.b-x.b);
  const out=[];let cl=[],end=-1;
  const flush=()=>{const cols=[];for(const e of cl){let i=cols.findIndex(c=>c<=e.a);if(i<0){i=cols.length;cols.push(0)}cols[i]=e.b;e.col=i}cl.forEach(e=>e.n=cols.length);out.push(...cl);cl=[]};
  for(const e of ev){if(e.a>=end&&cl.length)flush();cl.push(e);end=Math.max(end,e.b)}
  if(cl.length)flush();return out;
}
function gridHTML(days){
  const idx=byDate(),td=today(),hh=UI.hh;
  /* full day: every hour 00:00–24:00 can be tapped; dayStart only sets where the view scrolls to */
  let h0=0,h1=24;
  for(const d of days)for(const s of idx.get(d)||[]){h0=Math.min(h0,Math.floor(toMin(s.start)/60));h1=Math.max(h1,Math.ceil(toMin(s.end)/60))}
  h0=Math.max(0,Math.min(h0,23));h1=Math.min(24,Math.max(h1,h0+1));UI.h0=h0;
  const head=days.map(d=>{const l=idx.get(d)||[],sum=l.filter(s=>s.status!=='cancelled').reduce((a,s)=>a+(+s.fee||0),0);return`<button class="dh ${d===td?'today':''}" data-act="goday" data-date="${d}"><span class="dn">${esc(WD(dow(d)))}</span><span class="dd">${D(d).getUTCDate()}</span><span class="ds num">${sum?fmtB(sum):''}</span></button>`}).join('');
  let gut='';for(let h=h0+1;h<h1;h++)gut+=`<span style="top:${(h-h0)*hh}px">${pad(h)}:00</span>`;
  const now=nowBKK();
  const cols=days.map(d=>{
    const evs=layout(idx.get(d)||[]).map(e=>evHTML(e,h0,hh)).join('');
    const nl=d===td&&now.min>=h0*60&&now.min<=h1*60?`<div class="now" style="top:${(now.min-h0*60)/60*hh}px"></div>`:'';
    const wk=dow(d)===0||dow(d)===6;
    return`<div class="col ${d===td?'today':''} ${wk?'wknd':''}" data-date="${d}">${evs}${nl}</div>`;
  }).join('');
  return`<div class="dhead" style="--n:${days.length}"><div></div>${head}</div><div class="scroller" id="scroller"><div class="tgrid" style="--n:${days.length};--hours:${h1-h0};--hh:${hh}px"><div class="gut">${gut}</div>${cols}</div></div>`;
}
function evHTML(e,h0,hh){
  const s=e.s,top=(e.a-h0*60)/60*hh,ht=Math.max((e.b-e.a)/60*hh-2,18),c=colorOf(s),compact=ht<40,title=titleOf(s),who=s.groupId?'':stuName(s.studentId);
  const owe=isEarned(s)&&payState(s)!=='paid'&&payState(s)!=='none';
  const rep=s.seriesId?ic('repeat',11):'';
  const style=`top:${top}px;height:${ht}px;left:calc(${e.col/e.n*100}% + 2px);width:calc(${100/e.n}% - 4px)`;
  const label=`${title} · ${s.start}–${s.end} · ${t('st_'+s.status)}`;
  /* line 1: student (largest) · line 2: time · line 3: fee — short blocks merge lines */
  const name=who||title,fee=s.trial?`<span class="fe">${s.title&&ht>58?t('trial')+' · ':''}${t('free')}</span>`:+s.fee?`<span class="fe">${fmtB(s.fee)}</span>`:'',ow=owe?'<i class="owe"></i>':'';
  return`<div class="ev c-${c} st-${s.status}${s.trial?' trial':''}" data-id="${esc(s.id)}" style="${style}" role="button" tabindex="0" aria-label="${esc(label)}"><div class="rz t" data-edge="t"></div>${compact
    ?`<div class="et"><span class="nm">${esc(name)}</span><span class="tm">${tS(s.start)}</span>${ow}</div>`
    :ht>58
      ?`<div class="nm">${esc(name)}</div><div class="et"><span class="tm">${tR(s)}</span>${rep}</div>${fee?`<div class="em">${fee}${s.groupId?`<span class="gn">${ic('users',11)}${hereN(s)}/${(s.att||[]).length}</span>`:''}${ow}</div>`:ow}`
      :`<div class="nm">${esc(name)}</div><div class="et"><span class="tm">${tR(s)}</span>${fee?' · '+fee:''}${ow}</div>`}<div class="rz b" data-edge="b"></div></div>`;
}
function monthHTML(days){
  const idx=byDate(),td=today(),mo=UI.cursor.slice(0,7);
  const head=[0,1,2,3,4,5,6].map(i=>`<div>${esc(WD((i+ +ST.settings.weekStart)%7))}</div>`).join('');
  const lim=innerWidth<600?2:3;
  const cells=days.map(d=>{
    const l=idx.get(d)||[];
    const evs=l.slice(0,lim).map(s=>`<div class="mev c-${colorOf(s)} st-${s.status}${s.trial?' trial':''}" data-id="${esc(s.id)}" role="button" tabindex="0"><b>${esc(stuName(s.studentId)||titleOf(s))}</b><span class="mt num">${tS(s.start)}</span></div>`).join('');
    const more=l.length>lim?`<button class="mmore" data-act="goday" data-date="${d}">${t('more_n',l.length-lim)}</button>`:'';
    return`<div class="mcell ${d.slice(0,7)!==mo?'out':''} ${d===td?'today':''}" data-date="${d}"><button class="mnum" data-act="goday" data-date="${d}">${D(d).getUTCDate()}</button>${evs}${more}</div>`;
  }).join('');
  return`<div class="mhead">${head}</div><div class="mgrid">${cells}</div>`;
}
function afterCalendar(){
  const sc=$('#scroller');if(!sc)return;
  if(UI.scroll==null){const now=nowBKK(),inView=calDays().includes(today());const target=inView?Math.max(now.min/60-1.5,0):Math.max(0,Math.min(23,+ST.settings.dayStart||0));UI.scroll=Math.max(0,(target-UI.h0)*UI.hh)}
  sc.scrollTop=UI.scroll;
  sc.addEventListener('scroll',()=>{UI.scroll=sc.scrollTop},{passive:true});
}
function calMove(dir){
  const c=UI.cursor;
  UI.cursor=UI.cal==='day'?addDays(c,dir):UI.cal==='week'?addDays(c,7*dir):addMonths(c,dir);
  closePop();render();
}

/* ───────────── calendar interactions ───────────── */
const minAt=(col,y)=>UI.h0*60+(y-col.getBoundingClientRect().top)/UI.hh*60;
function autoScroll(ev){const sc=$('#scroller');if(!sc)return;const r=sc.getBoundingClientRect();if(ev.clientY<r.top+30)sc.scrollTop-=12;else if(ev.clientY>r.bottom-30)sc.scrollTop+=12}
function onPointerDown(e){
  if(e.button>0||UI.view!=='calendar')return;
  const ev=e.target.closest('.ev');if(ev){e.preventDefault();return dragEvent(e,ev)}
  const mev=e.target.closest('.mev');if(mev){e.preventDefault();return dragMonth(e,mev)}
  const col=e.target.closest('.col');if(col)return selectRange(e,col);
}
function track(move,up){
  const mv=e=>move(e),u=e=>{cleanup();up(e,false)},cn=e=>{cleanup();up(e,true)};
  const cleanup=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',u);removeEventListener('pointercancel',cn)};
  addEventListener('pointermove',mv);addEventListener('pointerup',u);addEventListener('pointercancel',cn);
}
function endDrag(){DRAG=null;if(PEND){PEND=false;render()}}
function selectRange(e,col){
  const touch=e.pointerType==='touch',x0=e.clientX,y0=e.clientY;
  const a=snapDown(minAt(col,e.clientY));let moved=false,sel=null,s0=a,s1=a+15;
  if(!touch)e.preventDefault();
  closePop();
  track(ev=>{
    if(touch){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)>8)moved=true;return}
    if(!moved&&Math.abs(ev.clientY-y0)<6)return;
    if(!moved){moved=true;DRAG={t:'sel'};sel=document.createElement('div');sel.className='sel';col.appendChild(sel)}
    autoScroll(ev);
    const cur=snap(minAt(col,ev.clientY));
    if(cur<a){s0=Math.max(0,cur);s1=a+15}else{s0=a;s1=Math.min(1439,Math.max(a+15,cur))}
    sel.style.top=(s0-UI.h0*60)/60*UI.hh+'px';sel.style.height=(s1-s0)/60*UI.hh+'px';sel.textContent=`${fromMin(s0)}–${fromMin(s1)}`;
  },(ev,cancel)=>{
    sel&&sel.remove();endDrag();
    if(cancel||(touch&&moved))return;
    if(!moved){s0=a;s1=Math.min(1439,a+(+ST.settings.defaultDuration||60))}
    openSession({date:col.dataset.date,start:fromMin(s0),end:fromMin(s1)});
  });
}
function dragEvent(e,el){
  const s=ST.sessions.get(el.dataset.id);if(!s)return;
  const edge=e.target.closest('.rz')?.dataset.edge,cols=$$('.col'),sc=$('#scroller');
  const x0=e.clientX,y0=e.clientY,st0=sc?sc.scrollTop:0,a0=toMin(s.start),b0=Math.max(toMin(s.end),a0+15),dur=b0-a0;
  let moved=false,na=a0,nb=b0,nd=s.date;
  track(ev=>{
    if(!moved&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<5)return;
    if(!moved){moved=true;DRAG={t:'ev'};closePop();el.classList.add('dragging');el.style.left='2px';el.style.width='calc(100% - 4px)'}
    autoScroll(ev);
    const dm=(ev.clientY-y0+((sc?sc.scrollTop:0)-st0))/UI.hh*60;
    if(edge==='b')nb=Math.max(a0+15,Math.min(1439,snap(b0+dm)));
    else if(edge==='t')na=Math.min(b0-15,Math.max(0,snap(a0+dm)));
    else{
      na=Math.max(0,Math.min(1439-dur,snap(a0+dm)));nb=na+dur;
      const c=cols.find(c=>{const r=c.getBoundingClientRect();return ev.clientX>=r.left&&ev.clientX<r.right});
      if(c){if(c!==el.parentElement)c.appendChild(el);nd=c.dataset.date}
    }
    el.style.top=(na-UI.h0*60)/60*UI.hh+'px';el.style.height=Math.max((nb-na)/60*UI.hh-2,18)+'px';
    const tm=el.querySelector('.tm');if(tm)tm.textContent=`${fromMin(na)}–${fromMin(nb)}`;
  },(ev,cancel)=>{
    endDrag();
    if(cancel){render();return}
    if(!moved){openPop(s.id,el);return}
    commitMove(s,{date:nd,start:fromMin(na),end:fromMin(nb)},edge?'resized':'moved');
  });
}
function dragMonth(e,el){
  const s=ST.sessions.get(el.dataset.id);if(!s)return;
  const x0=e.clientX,y0=e.clientY;let moved=false,ghost=null,target=null;
  track(ev=>{
    if(!moved&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<5)return;
    if(!moved){moved=true;DRAG={t:'m'};closePop();ghost=el.cloneNode(true);ghost.classList.add('dragghost');document.body.appendChild(ghost);el.style.opacity='.35'}
    ghost.style.left=ev.clientX-20+'px';ghost.style.top=ev.clientY-12+'px';
    const c=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.mcell');
    if(c!==target){target&&target.classList.remove('hover');target=c;c&&c.classList.add('hover')}
  },(ev,cancel)=>{
    ghost&&ghost.remove();target&&target.classList.remove('hover');endDrag();
    if(!moved){if(!cancel)openPop(s.id,el);return}
    if(cancel||!target||target.dataset.date===s.date){render();return}
    commitMove(s,{date:target.dataset.date},'moved');
  });
}
async function commitMove(s,patch,kind){
  const next={...clone(s),...patch};
  if(next.date===s.date&&next.start===s.start&&next.end===s.end){render();return}
  if(durMin(next)!==durMin(s)){next.rate=rateOf(s);reFee(next)}
  if(s.seriesId){const sc=await askScope('move',true);if(!sc){render();return}applyEdit(s,next,null,sc,t(kind))}
  else{begin();put('sessions',next);commit(t(kind))}
}

/* ───────────── event popover ───────────── */
function openPop(id,anchor){
  UI.pop=id;const pop=$('#pop');
  refreshPop();pop.hidden=false;
  if(innerWidth<600){pop.classList.add('sheet');pop.style.left='';pop.style.top='';return}
  pop.classList.remove('sheet');
  const r=anchor.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
  let x=r.right+10;if(x+pw>innerWidth-8)x=r.left-pw-10;if(x<8)x=Math.max(8,Math.min(innerWidth-pw-8,r.left));
  const y=Math.max(8,Math.min(r.top,innerHeight-ph-8));
  pop.style.left=x+'px';pop.style.top=y+'px';
}
function closePop(){UI.pop=null;const p=$('#pop');if(p){p.hidden=true;p.innerHTML=''}}
function refreshPop(){
  const s=ST.sessions.get(UI.pop),pop=$('#pop');
  if(!s){closePop();return}
  const ser=s.seriesId&&ST.series.get(s.seriesId),ps=payState(s),c=colorOf(s),loc2=s.location||cls(s.classId)?.location||'';
  const stb=['scheduled','completed','cancelled','noshow'].map(x=>`<button data-act="pstatus" data-v="${x}" aria-pressed="${s.status===x}">${t('st_'+x)}</button>`).join('');
  pop.innerHTML=`<div class="pop-h c-${c}"><span class="sw"></span><div><div class="pop-t">${esc(titleOf(s))}</div><div class="pop-s">${esc(fmtD(s.date,{weekday:'long',day:'numeric',month:'long'}))} · <span class="num">${s.start}–${s.end}</span> (${fmtH(durMin(s))})</div></div><button class="btn ghost ib sm" data-act="pclose" aria-label="${t('close')}">${ic('x')}</button></div>
<div class="pop-dl">${loc2?`<div>${ic('pin',16)}<span>${esc(loc2)}</span></div>`:''}${s.groupId?`<div class="pop-kids">${(s.att||[]).map(a=>{const x=stu(a.sid),on=a.here!==false;return`<button class="kid c-${x?.color||'gray'} ${on?'on':''}" data-act="patt" data-id="${esc(a.sid)}" aria-pressed="${on}"><i class="dot"></i><span>${esc(x?.name||t('deleted_name'))}</span><small class="num">${on?fmtB(feeFor(a.rate,durMin(s))):t('g_away')}</small></button>`}).join('')}</div>`:''}<div>${ic('coin',16)}<span class="num">${s.groupId?`${fmtB(s.fee)} <small class="hint">(${t('n_here',hereN(s),(s.att||[]).length)})</small>`:s.trial?`${t('trial')} · ${t('free')}`:`${fmtB(s.fee)} <small class="hint">(${fmtB(rateOf(s))}${t('per_h')})</small>`}${+s.paid&&ps==='partial'?` · ${t('collected')} ${fmtB(s.paid)}`:''}</span>${payShown(s)?`<span class="badge b-${ps}">${t('pay_'+ps)}</span>`:''}</div>${ser?`<div>${ic('repeat',16)}<span>${esc(ruleLabel(ser.rule))}</span></div>`:''}${s.notes?`<div class="note">${ic('note',16)}<span>${esc(s.notes)}</span></div>`:''}</div>
<div class="seg" role="group" aria-label="${t('f_status')}">${stb}</div>
<div class="pop-act">${isEarned(s)&&(ps==='unpaid'||ps==='partial')?`<button class="btn sm acc" data-act="ppaid">${ic('check',16)} ${t('p_mark_paid')}</button>`:''}<span class="sp"></span><button class="btn sm ghost ib" data-act="pdup" title="${t('dup')}" aria-label="${t('dup')}">${ic('copy',16)}</button><button class="btn sm ghost ib danger" data-act="pdel" title="${t('del')}" aria-label="${t('del')}">${ic('trash',16)}</button><button class="btn sm" data-act="pedit">${ic('edit',16)} ${t('edit')}</button></div>`;
}
function toggleAtt(id,sid){const s=ST.sessions.get(id);if(!s||!s.att)return;const u=clone(s),a=u.att.find(x=>x.sid===sid);if(!a)return;const wasFull=+s.fee>0&&+s.paid===+s.fee;a.here=a.here===false;reFee(u);if(wasFull||(u.autoKey&&+s.paid>=+s.fee))u.paid=u.fee;begin();put('sessions',u);commit(t('saved'))}
function setStatus(id,st){const s=ST.sessions.get(id);if(!s||s.status===st)return;begin();put('sessions',{...clone(s),status:st,autoKey:s.date+' '+s.end});commit(t('status_set',t('st_'+st)))}
function markPaid(id){const s=ST.sessions.get(id);if(!s)return;begin();put('sessions',{...clone(s),paid:+s.fee||0,paidDate:s.paidDate||today()});commit(t('paid_set'))}
async function deleteSession(id){
  const s=ST.sessions.get(id);if(!s)return;
  if(s.seriesId&&ST.series.has(s.seriesId)){const sc=await askScope('del',true);if(!sc)return;closePop();closeDrawer();applyDelete(s,sc)}
  else{if(!await askConfirm(t('conf_del'),t('conf_del_b'),t('del'),true))return;closePop();closeDrawer();begin();del('sessions',id);commit(t('deleted'))}
}

/* ───────────── drawer + session form ───────────── */
let F=null;const COMBO={};
function openDrawer(kind,wide=false){UI.drawer=kind;const d=$('#drawer');d.classList.toggle('wide',wide);d.classList.add('open');d.setAttribute('aria-hidden','false');$('#scrim').classList.add('on')}
function closeDrawer(){UI.drawer=null;F=null;GF=null;const d=$('#drawer');d.classList.remove('open');d.setAttribute('aria-hidden','true');$('#scrim').classList.remove('on')}
const defRule=d=>({freq:'none',interval:1,unit:'week',days:[dow(d)],endType:'never',until:addDays(d,90),count:12,start:d});
function openSession(o){
  closePop();
  let s,rule,isNew=true,origId=null,dup=false;
  if(o.id){
    const src=ST.sessions.get(o.id);if(!src)return;
    s=clone(src);isNew=!!o.dup;dup=!!o.dup;
    const ser=src.seriesId&&ST.series.get(src.seriesId);
    rule=ser&&!dup?{...defRule(src.date),...clone(ser.rule)}:defRule(src.date);
    if(!(+s.rate>0))s.rate=rateOf(s);
    if(dup){s.id=null;s.seriesId=null;s.status='scheduled';s.paid=0;s.paidDate='';if(s.att)s.att.forEach(a=>a.here=true);reFee(s)}else origId=src.id;
  }else{
    const d=o.date||UI.cursor,st=o.start||ST.settings.defaultStart||'16:00';
    s={id:null,seriesId:null,date:d,start:st,end:o.end||fromMin(toMin(st)+(+ST.settings.defaultDuration||60)),studentId:o.studentId||'',classId:'',title:'',trial:false,rate:stuRate(o.studentId)||+ST.settings.defaultRate||0,fee:0,location:'',color:'blue',colorSet:false,notes:'',status:'scheduled',paid:0,paidDate:''};
    rule=defRule(d);reFee(s);
    if(o.classId)applyClass(s,cls(o.classId),true);
    const g=grp(o.groupId);if(g){s.groupId=g.id;s.title=g.name;s.att=attFrom(g);s.color=g.color||s.color;reFee(s)}
  }
  if(s.groupId&&!Array.isArray(s.att))s.att=[];
  F={isNew,origId,s,rule,origRule:clone(rule),err:'',mode:s.trial?'trial':s.groupId?'group':'one',origAtt:clone(s.att||[])};
  openDrawer('session');renderSessionForm();
  setTimeout(()=>{if(isNew&&!s.studentId&&!s.classId&&!s.groupId)$('[data-combo-input="student"]')?.focus()},260);
}
function applyClass(s,c,keepTime){
  if(!c)return;
  s.classId=c.id;s.title=c.name;if(c.studentId)s.studentId=c.studentId;
  if(+c.duration)s.end=fromMin(toMin(s.start)+(+c.duration));
  const r=+c.rate>0?+c.rate:(stuRate(s.studentId)||clsRate(c));if(r>0)s.rate=r;reFee(s);
  if(c.location)s.location=c.location;
  if(c.color){s.color=c.color}
}
function recentStudents(){
  const last=new Map();for(const s of ST.sessions.values())if(s.studentId)last.set(s.studentId,Math.max(last.get(s.studentId)||0,s.createdAt||0));
  return[...ST.students.values()].filter(x=>!x.archived).sort((a,b)=>(last.get(b.id)||0)-(last.get(a.id)||0)).slice(0,6);
}
function swatches(cur,act,auto){
  return`<div class="sw-row">${auto!==undefined?`<button type="button" class="swb auto" data-act="${act}" data-c="auto" aria-pressed="${auto}">${t('f_auto')}</button>`:''}${COLORS.map(c=>`<button type="button" class="swb c-${c}" data-act="${act}" data-c="${c}" aria-pressed="${auto!==true&&ckey(cur)===c}" title="${t('c_'+c)}" aria-label="${t('c_'+c)}">${auto!==true&&ckey(cur)===c?ic('check',14):''}</button>`).join('')}</div>`;
}
function comboHTML(name,label,color,ph){return`<div class="combo" data-combo="${name}">${color?`<span class="dot c-${color}"></span>`:''}<input class="inp" autocomplete="off" role="combobox" aria-expanded="false" data-combo-input="${name}" value="${esc(label)}" placeholder="${esc(ph)}"><div class="combo-list" role="listbox" hidden></div></div>`}
function renderSessionForm(){
  if(!F||UI.drawer!=='session')return;
  const s=F.s,ser=!F.isNew&&s.seriesId&&ST.series.get(s.seriesId);
  const st=stu(s.studentId),c=cls(s.classId);
  COMBO.student={items:()=>[...ST.students.values()].filter(x=>!x.archived||x.id===s.studentId).map(x=>({id:x.id,label:x.name,sub:x.grade||'',color:x.color})),
    pick:id=>{s.studentId=id;s.classId='';s.title='';s.colorSet=false;const sr=stuRate(id);if(sr>0){s.rate=sr;reFee(s)}renderSessionForm()},
    create:q=>{begin();const o={id:uid('u'),name:q,grade:'',school:'',parent:'',notes:'',color:nextColor(),archived:false,createdAt:Date.now()};put('students',o);commit(null,{undo:false,silent:true});s.studentId=o.id;renderSessionForm()},
    blur:v=>{if(!v){s.studentId='';s.title='';renderSessionForm();return}const cur=stu(s.studentId);if(cur&&cur.name===v)return;const hit=[...ST.students.values()].find(x=>norm(x.name)===norm(v));if(hit)COMBO.student.pick(hit.id);else{s.studentId='';s.title=v;renderSessionForm()}}};
  COMBO.class={items:()=>[...ST.classes.values()].filter(x=>(!x.archived||x.id===s.classId)&&(!s.studentId||!x.studentId||x.studentId===s.studentId)).map(x=>({id:x.id,label:x.name,sub:`${stuName(x.studentId)} · ${fmtB(clsRate(x))}${t('per_h')}`,color:x.color})),
    pick:id=>{applyClass(s,cls(id));renderSessionForm()},
    create:q=>{begin();const o={id:uid('c'),name:q,subject:q,studentId:s.studentId||'',grade:stu(s.studentId)?.grade||'',rate:+s.rate||0,fee:+s.fee||0,duration:durMin(s)||60,location:s.location||'',color:stu(s.studentId)?.color||nextColor(),notes:'',archived:false,createdAt:Date.now()};put('classes',o);commit(null,{undo:false,silent:true});s.classId=o.id;s.title=q;renderSessionForm()},
    blur:v=>{const cur=cls(s.classId);if(cur&&cur.name===v)return;s.classId='';s.title=v;updSum()}};
  const g=grp(s.groupId),gm=F.mode==='group';
  COMBO.group={items:()=>[...ST.groups.values()].filter(x=>!x.archived||x.id===s.groupId).map(x=>({id:x.id,label:x.name,sub:t('n_kids',(x.members||[]).length),color:x.color})),
    pick:id=>{const x=grp(id);if(!x)return;s.groupId=id;s.title=x.name;s.att=attFrom(x);F.origAtt=clone(s.att);s.colorSet=false;s.color=x.color||s.color;reFee(s);renderSessionForm()},
    create:q=>{begin();const o={id:uid('g'),name:q,color:nextColor(),members:[],archived:false,createdAt:Date.now()};put('groups',o);commit(null,{undo:false,silent:true});s.groupId=o.id;s.title=q;s.att=[];F.origAtt=[];s.colorSet=false;s.color=o.color;reFee(s);renderSessionForm();setTimeout(()=>$('[data-combo-input="gadd"]')?.focus(),30)},
    blur:v=>{const cur=grp(s.groupId);if(cur&&cur.name===v)return;const hit=[...ST.groups.values()].find(x=>norm(x.name)===norm(v));if(hit){COMBO.group.pick(hit.id);return}if(!v){s.groupId='';s.att=[];F.origAtt=[]}else if(cur){s.groupId='';s.att=[];F.origAtt=[]}s.title=v;reFee(s);renderSessionForm()}};
  COMBO.gadd={items:()=>[...ST.students.values()].filter(x=>!x.archived&&!(s.att||[]).some(a=>a.sid===x.id)).map(x=>({id:x.id,label:x.name,sub:stuRate(x.id)?fmtB(stuRate(x.id))+t('per_h'):'',color:x.color})),
    pick:id=>{s.att=[...(s.att||[]),{sid:id,rate:stuRate(id)||+ST.settings.defaultRate||0,here:true}];reFee(s);renderSessionForm();setTimeout(()=>$('[data-combo-input="gadd"]')?.focus(),30)},
    create:q=>{const o=newStudent(q,+ST.settings.defaultRate||0);COMBO.gadd.pick(o.id)},
    blur:()=>{}};
  const label=c?c.name:(s.title||'');
  const quick=F.isNew&&F.mode==='one'&&!s.studentId?recentStudents():[];
  const st5=['scheduled','completed','cancelled','noshow'].map(x=>`<button type="button" data-act="fstatus" data-v="${x}" aria-pressed="${s.status===x}">${t('st_'+x)}</button>`).join('');
  const ps=payState(s);
  const locs=[...new Set([t('online'),...[...ST.classes.values()].map(x=>x.location),...allSessions().slice(-200).map(x=>x.location)].filter(Boolean))].slice(0,20);
  $('#drawer').innerHTML=`<div class="dr-h"><h2>${F.isNew?t('f_new'):t('f_edit')}</h2><button class="btn ghost ib" data-act="dclose" aria-label="${t('close')}">${ic('x')}</button></div>
<form class="dr-b" id="sform" novalidate>
 ${ser?`<p class="hint">${ic('repeat',14)} ${t('f_series')} · ${esc(ruleLabel(ser.rule))}</p>`:''}
 <div class="field"><span class="lbl">${t('f_kind')}</span><div class="seg" role="group" aria-label="${t('f_kind')}"><button type="button" data-act="fkind" data-v="0" aria-pressed="${F.mode==='one'}">${t('k_regular')}</button><button type="button" data-act="fkind" data-v="2" aria-pressed="${gm}">${t('k_group')}</button><button type="button" data-act="fkind" data-v="1" aria-pressed="${F.mode==='trial'}">${t('k_trial')}</button></div></div>
 ${quick.length?`<div class="field"><span class="lbl">${t('f_quick')}</span><div class="chips">${quick.map(q=>`<button type="button" class="qc c-${q.color||'gray'}" data-act="fquick" data-id="${esc(q.id)}"><i class="dot"></i>${esc(q.name)}${stuRate(q.id)?` · ${fmtB(stuRate(q.id))}${t('per_h')}`:''}</button>`).join('')}</div></div>`:''}
 ${gm?`<div class="field"><label>${t('f_group')}</label>${comboHTML('group',g?g.name:(s.title||''),g?.color,t('ph_group'))}</div>
 <div class="field"><span class="lbl">${t('g_kids')}${(s.att||[]).length?` <small class="hint">${t('n_here',hereN(s),s.att.length)}</small>`:''}</span>
  <div class="gk">${(s.att||[]).map(a=>{const x=stu(a.sid),on=a.here!==false;return`<div class="gm c-${x?.color||'gray'} ${on?'':'off'}"><button type="button" class="gk-here" data-act="fatt" data-id="${esc(a.sid)}" aria-pressed="${on}">${on?ic('check',14):''}${on?t('g_here'):t('g_away')}</button><span class="gm-n">${esc(x?.name||t('deleted_name'))}</span><div class="money"><input class="inp num" type="number" min="0" step="50" inputmode="numeric" data-att="${esc(a.sid)}" value="${+a.rate||0}" aria-label="${esc(x?.name||'')} ${t('f_rate')}"></div><button type="button" class="btn ghost ib sm" data-act="fattdel" data-id="${esc(a.sid)}" title="${t('g_remove')}" aria-label="${t('g_remove')}">${ic('x',16)}</button></div>`}).join('')||`<p class="hint">${t('g_none')}</p>`}</div>
  ${comboHTML('gadd','',null,t('ph_gadd'))}
  <span class="hint">${t('g_h')}</span></div>`
  :s.trial?`<div class="field"><label for="f-tn">${t('f_trial_name')}</label><input id="f-tn" class="inp" data-f="title" autocomplete="off" value="${esc(s.title||'')}" placeholder="${esc(t('ph_trial'))}"><span class="hint">${t('trial_h')}</span></div>`
  :`<div class="field"><label>${t('f_student')}</label>${comboHTML('student',st?st.name:(s.title||''),st?.color,t('ph_student'))}</div>`}
 <div class="r3"><div class="field"><label for="f-date">${t('f_date')}</label><input id="f-date" class="inp" type="date" data-f="date" value="${s.date}" required></div>
 <div class="field"><label for="f-start">${t('f_start')}</label><input id="f-start" class="inp" type="time" step="300" data-f="start" value="${s.start}" required></div>
 <div class="field"><label for="f-end">${t('f_end')}</label><input id="f-end" class="inp" type="time" step="300" data-f="end" value="${s.end}" required></div></div>
 <div class="sum" id="fsum"></div>
 <div class="${s.trial||gm?'':'r2'}">${s.trial||gm?'':`<div class="field"><label for="f-rate">${t('f_rate')}</label><div class="money"><input id="f-rate" class="inp num" type="number" min="0" step="50" inputmode="numeric" data-f="rate" value="${+s.rate||0}"></div><span class="hint">${s.studentId?t('f_rate_h'):t('f_rate_h0')}</span></div>`}
 <div class="field"><label for="f-loc">${t('f_loc')}</label><input id="f-loc" class="inp" list="locs" data-f="location" value="${esc(s.location)}" placeholder="${esc(t('ph_loc'))}"><datalist id="locs">${locs.map(x=>`<option value="${esc(x)}">`).join('')}</datalist></div></div>
 ${gm?`<div class="field"><span class="lbl">${t('f_color_grp')}</span>${swatches(s.colorSet?s.color:(g?.color||s.color||''),'fcolor')}<span class="hint">${t('f_color_grp_h')}</span></div>`
  :s.trial?`<div class="field"><span class="lbl">${t('f_color')}</span>${swatches(s.colorSet?s.color:colorOf({...s,colorSet:false}),'fcolor',!s.colorSet)}</div>`
  :`<div class="field"><span class="lbl">${t('f_color_stu')}</span>${swatches(s.colorSet?s.color:(st?.color||''),'fcolor')}<span class="hint">${t('f_color_stu_h')}</span></div>`}
 <div class="box" id="frep"></div>
 <div class="box"><div class="field"><span class="lbl">${t('f_status')}</span><div class="seg" role="group">${st5}</div></div>
  ${s.trial?'':`<div class="field"><span class="lbl">${t('f_payment')} ${ps!=='none'?`<span class="badge b-${ps}" id="fpay">${t('pay_'+ps)}</span>`:''}</span>
  <div class="r2"><div class="money"><input class="inp num" type="number" min="0" step="50" inputmode="numeric" data-f="paid" value="${+s.paid||0}" aria-label="${t('f_paid_amt')}"></div><input class="inp" type="date" data-f="paidDate" value="${s.paidDate||''}" aria-label="${t('f_paid_date')}"></div>
  <div class="inline"><button type="button" class="btn sm" data-act="fpaidfull">${ic('check',16)} ${t('f_paid_full')}</button><span class="hint">${t('f_paid_amt')} · ${t('f_paid_date')}</span></div></div>`}</div>
 <div class="field"><label for="f-notes">${t('f_notes')}</label><textarea id="f-notes" class="inp" data-f="notes" rows="3">${esc(s.notes)}</textarea></div>
 <p class="err" id="ferr" role="alert">${esc(F.err)}</p>
</form>
<div class="dr-f">${!F.isNew?`<button class="btn ghost danger" data-act="fdel">${ic('trash',16)} ${t('del')}</button><button class="btn ghost ib" data-act="fdup" title="${t('dup')}" aria-label="${t('dup')}">${ic('copy',16)}</button>`:''}<span class="sp"></span><button class="btn" data-act="dclose">${t('cancel')}</button><button class="btn pri" data-act="fsave">${t('save')}</button></div>`;
  renderRepeat();updSum();
}
function renderRepeat(){
  if(!F)return;
  const r=F.rule,el=$('#frep');if(!el)return;
  const showDays=r.freq==='weekly'||r.freq==='biweekly'||(r.freq==='custom'&&r.unit==='week');
  const ws=+ST.settings.weekStart,order=[0,1,2,3,4,5,6].map(i=>(i+ws)%7);
  const opts=['none','daily','weekly','biweekly','custom'].map(x=>`<option value="${x}" ${r.freq===x?'selected':''}>${t('rp_'+x)}</option>`).join('');
  el.innerHTML=`<div class="box-h">${ic('repeat',16)} ${t('f_repeat')}</div>
<select class="inp" data-r="freq" aria-label="${t('f_repeat')}">${opts}</select>
${r.freq==='custom'?`<div class="inline"><span>${t('rp_every')}</span><input class="inp num" type="number" min="1" max="99" data-r="interval" value="${+r.interval||1}" style="max-width:90px" aria-label="${t('rp_every')}"><select class="inp" data-r="unit">${['day','week','month'].map(u=>`<option value="${u}" ${r.unit===u?'selected':''}>${t('u_'+u)}</option>`).join('')}</select></div>`:''}
${showDays?`<div class="field"><span class="lbl">${t('rp_on')}</span><div class="chips">${order.map(i=>`<button type="button" class="chip" data-act="fday" data-d="${i}" aria-pressed="${(r.days||[]).includes(i)}">${esc(WD(i))}</button>`).join('')}</div></div>`:''}
${r.freq!=='none'?`<div class="r2"><select class="inp" data-r="endType" aria-label="${t('end_never')}">${['never','until','count'].map(x=>`<option value="${x}" ${r.endType===x?'selected':''}>${t('end_'+x)}</option>`).join('')}</select>${r.endType==='until'?`<input class="inp" type="date" data-r="until" value="${r.until||''}">`:r.endType==='count'?`<div class="inline"><input class="inp num" type="number" min="1" max="500" data-r="count" value="${+r.count||1}"><span>${t('times')}</span></div>`:'<span></span>'}</div><p class="hint" id="fprev"></p>`:''}`;
  updPreview();
}
function updPreview(){
  const el=$('#fprev');if(!el)return;
  const r={...F.rule,start:F.isNew||!F.s.seriesId?F.s.date:F.rule.start};
  const ds=genDates(r);
  el.textContent=r.endType==='never'?t('rp_open',fmtDS(ds[0]||r.start)):t('rp_prev',ds.length,ds[0]?fmtDS(ds[0]):'–',ds.length?fmtDS(ds.at(-1)):'–');
}
function updSum(){
  if(!F)return;
  const s=F.s,el=$('#fsum');if(!el)return;
  const d=toMin(s.end)-toMin(s.start);
  if(s.trial){el.innerHTML=`<div>${t('f_duration')}<b class="num">${d>0?fmtH(d):'–'}</b></div><div>${t('f_per')}<b>${t('free')}</b></div>`;return}
  el.innerHTML=`<div>${t('f_duration')}<b class="num">${d>0?fmtH(d):'–'}</b></div><div>${t('f_per')}<b class="num">${fmtB(s.fee)}</b></div><div>${t('f_calc')}<b class="num">${fmtB(s.rate)} × ${d>0?fmtN(d/60,2):0} ${t('hrs')}</b>${s.groupId||F.mode==='group'?`<small class="hint">${t('g_rate_sum',fmtN(attRate(s)),hereN(s))}</small>`:''}</div>`;
  const p=$('#fpay');if(p){const ps=payState(s);p.className='badge b-'+ps;p.textContent=t('pay_'+ps)}
}
function onFormInput(e){
  if(!F||UI.drawer!=='session')return;
  const el=e.target,k=el.dataset.f,r=el.dataset.r;
  if(k){
    const s=F.s;
    if(k==='start'){const dur=toMin(s.end)-toMin(s.start);s.start=el.value;if(el.value&&dur>0){s.end=fromMin(toMin(el.value)+dur);const ee=$('[data-f="end"]');if(ee)ee.value=s.end}}
    else if(k==='date'){const old=s.date;s.date=el.value;if(el.value&&old&&old!==el.value&&F.rule.days&&F.rule.days.length===1&&F.rule.days[0]===dow(old)&&(F.isNew||!s.seriesId)){F.rule.days=[dow(el.value)];renderRepeat()}else updPreview()}
    else if(k==='rate'||k==='paid')s[k]=el.value===''?0:+el.value;
    else s[k]=el.value;
    if(k==='rate'||k==='start'||k==='end')reFee(s);
    updSum();
  }else if(el.dataset.att){
    const a=(F.s.att||[]).find(x=>x.sid===el.dataset.att);if(a){a.rate=el.value===''?0:+el.value;reFee(F.s);updSum()}
  }else if(r){
    const R=F.rule;
    if(r==='interval'||r==='count')R[r]=Math.max(1,+el.value||1);else R[r]=el.value;
    if(r==='freq'&&R.freq!=='none'&&(!R.days||!R.days.length))R.days=[dow(F.s.date)];
    if(e.type==='change'&&(r==='freq'||r==='unit'||r==='endType'))renderRepeat();else updPreview();
  }
}
async function saveSession(){
  const s=F.s;reFee(s);
  if(!s.date||!s.start||!s.end||toMin(s.end)<=toMin(s.start)){F.err=t('err_time');$('#ferr').textContent=F.err;return}
  if(F.mode==='group'){
    s.trial=false;s.studentId='';s.classId='';
    let g=grp(s.groupId);const nm=(s.title||'').trim();
    if(!g&&nm){g=[...ST.groups.values()].find(x=>norm(x.name)===norm(nm))||null;if(!g){g={id:uid('g'),name:nm,color:s.colorSet&&s.color?s.color:nextColor(),members:[],archived:false,createdAt:Date.now()};begin();put('groups',g);commit(null,{undo:false,silent:true})}s.groupId=g.id}
    if(!g){F.err=t('err_group');$('#ferr').textContent=F.err;return}
    if(!(s.att||[]).length){F.err=t('err_kids');$('#ferr').textContent=F.err;return}
    /* apply what changed in this form (students added / removed, prices) to the group's current list */
    const was=new Map((F.origAtt||[]).map(a=>[a.sid,a])),now=new Map(s.att.map(a=>[a.sid,a]));
    let mem=(g.members||[]).filter(m=>!(was.has(m.sid)&&!now.has(m.sid))).map(m=>({...m}));
    for(const a of s.att){const m=mem.find(x=>x.sid===a.sid);if(!m)mem.push({sid:a.sid,rate:+a.rate||0});else if(!was.has(a.sid)||+was.get(a.sid).rate!==+a.rate)m.rate=+a.rate||0}
    const ng={...clone(g),members:mem};if(s.colorSet&&s.color)ng.color=s.color;
    if(JSON.stringify(ng)!==JSON.stringify(g)){begin();put('groups',ng);syncGroup(ng,s.date,F.origId);commit(null,{undo:false,silent:true})}
    s.color=ng.color||s.color;s.colorSet=false;s.title=ng.name;
    /* paid in full before (e.g. settled automatically) → stays paid in full when who-came changes */
    {const o=F.origId&&ST.sessions.get(F.origId),full=o&&+o.fee>0&&+o.paid>=+o.fee&&+s.paid===+o.paid;reFee(s);if(full)s.paid=s.fee}
  }else{s.groupId='';delete s.att}
  if(F.mode==='group'){/* handled above */}
  else if(s.trial){s.studentId='';s.classId='';s.rate=0;s.fee=0;s.paid=0;s.paidDate='';s.title=(s.title||'').trim()}
  else if(!s.studentId&&(s.title||'').trim()){const nm=s.title.trim(),hit=[...ST.students.values()].find(x=>norm(x.name)===norm(nm));if(hit)s.studentId=hit.id;else{begin();const o={id:uid('u'),name:nm,grade:'',school:'',parent:'',notes:'',color:nextColor(),rate:+s.rate||0,archived:false,createdAt:Date.now()};put('students',o);commit(null,{undo:false,silent:true});s.studentId=o.id}s.title=''}
  if(F.mode==='one'&&!s.studentId){F.err=t('err_who');$('#ferr').textContent=F.err;return}
  if(!s.colorSet)s.color=colorOf({...s,colorSet:false});
  {const x=stu(s.studentId);if(x){const nx=clone(x);let ch=false;if(+s.rate>0&&+x.rate!==+s.rate){nx.rate=+s.rate;ch=true}if(s.colorSet&&s.color&&s.color!==x.color){nx.color=s.color;ch=true}
    if(ch){begin();put('students',nx);if(nx.color!==x.color)syncStuColor(x.id,nx.color);commit(null,{undo:false,silent:true})}
    s.color=stu(s.studentId).color||s.color;s.colorSet=false}}
  if(+s.paid>0&&!s.paidDate)s.paidDate=today();
  {const o=F.origId&&ST.sessions.get(F.origId);if(o&&o.status!==s.status)s.autoKey=s.date+' '+s.end}
  const rule=clone(F.rule),fl=F;
  if(fl.isNew){
    begin();
    if(rule.freq==='none'){const o={...s,id:uid('s'),seriesId:null,origDate:s.date,detached:false,createdAt:Date.now()};put('sessions',o);closeDrawer();commit(t('created'));return}
    rule.start=s.date;
    const made=createSeries(s,rule,s.notes);
    closeDrawer();commit(t('created_n',made.length));return;
  }
  const orig=ST.sessions.get(fl.origId);if(!orig){closeDrawer();return}
  const ser=orig.seriesId&&ST.series.get(orig.seriesId);
  if(!ser){
    begin();
    if(rule.freq==='none'){put('sessions',{...s});closeDrawer();commit(t('saved'));return}
    rule.start=s.date;
    const x={id:uid('r'),rule,tpl:pickTpl(s),notes:s.notes||'',exdates:[],createdAt:Date.now()};
    if(normRule(rule)?.days)x.rule.days=normRule(rule).days;
    put('sessions',{...s,seriesId:x.id,origDate:s.date});
    const made=genInto(x,s.date,new Set([s.date]));put('series',x);
    closeDrawer();commit(t('created_n',made.length+1));return;
  }
  if(rule.freq==='none'){
    if(!await askConfirm(t('stop_t'),t('stop_b'),t('stop_ok')))return;
    begin();
    members(ser.id).filter(m=>(m.origDate||m.date)>(orig.origDate||orig.date)&&m.status==='scheduled').forEach(m=>del('sessions',m.id));
    const x=clone(ser);x.rule={...x.rule,endType:'until',until:orig.origDate||orig.date};delete x.rule.count;x.genUntil=x.rule.until;put('series',x);
    put('sessions',{...s});closeDrawer();commit(t('saved'));return;
  }
  const ruleCh=ruleKey(rule)!==ruleKey(ser.rule);
  const tplCh=s.date!==orig.date||TPL.some(k=>!(s.groupId&&(k==='rate'||k==='fee'))&&JSON.stringify(s[k]??null)!==JSON.stringify(orig[k]??null));
  if(!ruleCh&&!tplCh){begin();put('sessions',{...s});closeDrawer();commit(t('saved'));return}
  const sc=await askScope('edit',!ruleCh);if(!sc)return;
  closeDrawer();applyEdit(orig,{...s},ruleCh?rule:null,sc,t('saved'));
}
const nextColor=()=>{const used=new Set([...ST.students.values()].map(x=>ckey(x.color)));return STUDENT_ORDER.find(c=>!used.has(c))||STUDENT_ORDER[ST.students.size%STUDENT_ORDER.length]};

/* combobox behaviour */
function comboOpen(name,q){
  const box=$(`[data-combo="${name}"]`),cfg=COMBO[name];if(!box||!cfg)return;
  const list=box.querySelector('.combo-list'),inp=box.querySelector('input');
  const items=cfg.items().filter(it=>!q||norm(it.label+' '+it.sub).includes(norm(q))).slice(0,40);
  let h=items.map((it,i)=>`<button type="button" class="combo-opt ${i===0?'hi':''} c-${it.color||'gray'}" role="option" data-pick="${name}" data-id="${esc(it.id)}"><i class="dot"></i><span>${esc(it.label)}</span><small>${esc(it.sub)}</small></button>`).join('');
  if(q&&cfg.create&&!items.some(it=>norm(it.label)===norm(q)))h+=`<button type="button" class="combo-opt add ${items.length?'':'hi'}" role="option" data-create="${name}" data-q="${esc(q)}">${ic('plus',15)} ${esc(t('add_new',q))}</button>`;
  list.innerHTML=h||`<div class="combo-empty">${t('no_match')}</div>`;list.hidden=false;inp.setAttribute('aria-expanded','true');
}
function comboClose(name){const box=$(`[data-combo="${name}"]`);if(!box)return;box.querySelector('.combo-list').hidden=true;box.querySelector('input').setAttribute('aria-expanded','false')}
function comboKey(e){
  const name=e.target.dataset.comboInput;if(!name)return;
  const box=$(`[data-combo="${name}"]`),list=box.querySelector('.combo-list');
  const opts=$$('.combo-opt',list);let i=opts.findIndex(o=>o.classList.contains('hi'));
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(list.hidden){comboOpen(name,e.target.value);return}i=(i+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;opts.forEach((o,j)=>o.classList.toggle('hi',j===i));opts[i]?.scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();const o=opts[i];if(o&&!list.hidden)comboChoose(o);}
  else if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();comboClose(name)}
}
let lastPick=0;
function comboChoose(o){
  lastPick=Date.now();
  if(o.dataset.pick){const n=o.dataset.pick;comboClose(n);COMBO[n].pick(o.dataset.id)}
  else if(o.dataset.create){const n=o.dataset.create;comboClose(n);COMBO[n].create(o.dataset.q)}
}

/* ───────────── students ───────────── */
function stuStats(){
  const m=new Map(),mo=[firstOfMonth(today()),lastOfMonth(today())];
  for(const s of kidRows(allSessions())){if(!s.studentId)continue;(m.get(s.studentId)||m.set(s.studentId,{all:[],mon:[]}).get(s.studentId)).all.push(s);if(inRange(s,mo))m.get(s.studentId).mon.push(s)}
  return m;
}
function studentsHTML(){
  const stats=stuStats(),q=norm(UI.sq);
  const list=[...ST.students.values()].filter(x=>(UI.arch||!x.archived)&&(!q||norm(x.name+' '+x.grade+' '+x.school).includes(q))).sort((a,b)=>(a.archived-b.archived)||a.name.localeCompare(b.name,'th'));
  const total=[...ST.students.values()].filter(x=>!x.archived).length;
  const cards=list.map(x=>{
    const st=stats.get(x.id)||{all:[],mon:[]},a=agg(st.mon),all=agg(st.all);
    return`<button class="sc ${x.archived?'arch':''}" data-act="stu-open" data-id="${esc(x.id)}"><div class="sc-h c-${x.color||'gray'}"><span class="av">${esc((x.name||'?').trim().charAt(0).toUpperCase())}</span><div><b>${esc(x.name)}</b><small>${esc([x.grade,x.school].filter(Boolean).join(' · ')||'—')}</small></div></div>
<div class="sc-stats"><div>${t('this_month')}<b class="num">${t('n_sess',a.done)}</b></div><div>${t('hrs')}<b class="num">${fmtN(a.mins/60,1)}</b></div><div>${t('income')}<b class="num">${fmtB(a.earned)}</b></div></div>
<div class="sc-foot">${stuRate(x.id)?`<span class="badge">${fmtB(stuRate(x.id))}${t('per_h')}</span>`:''}${all.owed>0?`<span class="badge b-unpaid">${t('owed')} ${fmtB(all.owed)}</span>`:''}${x.archived?`<span class="badge">${t('archived')}</span>`:''}</div></button>`;
  }).join('');
  return`<div class="page"><div class="ph"><div><h1>${t('students')}</h1><p>${total} ${lang()==='en'?'active':'คนที่สอนอยู่'}</p></div>
<div class="tools"><label class="search">${ic('search',16)}<input class="inp" type="search" data-q="sq" value="${esc(UI.sq)}" placeholder="${t('search')}" aria-label="${t('search')}"></label><label class="switch"><input type="checkbox" data-q="arch" ${UI.arch?'checked':''}>${t('show_arch')}</label><button class="btn" data-act="grp-new">${ic('users')}${t('grp_new')}</button><button class="btn pri" data-act="stu-new">${ic('plus')}${t('stu_add')}</button></div></div>
${list.length?`<div class="grid-cards">${cards}</div>`:`<div class="empty"><p>${t('stu_empty')}</p><button class="btn pri" data-act="stu-new">${ic('plus')}${t('stu_add')}</button></div>`}
${groupsSection()}</div>`;
}
/* ── Monthly bill: one student (all their sessions) or a whole group, for one month, as an image with a PromptPay QR
   that already carries the amount. EMVCo / Thai QR payload as in the promptpay-qr reference package. ── */
const ppOK=d=>/^(0\d{9}|\d{13}|\d{15})$/.test(d);
const crc16=str=>{let c=0xFFFF;for(let i=0;i<str.length;i++){c^=str.charCodeAt(i)<<8;for(let k=0;k<8;k++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return('000'+c.toString(16).toUpperCase()).slice(-4)};
const tlv=(id,v)=>id+('0'+v.length).slice(-2)+v;
function ppPayload(id,amount){
  const d=String(id||'').replace(/\D/g,'');if(!ppOK(d))return'';
  const acc=d.length===15?tlv('03',d):d.length===13?tlv('02',d):tlv('01',('0000000000000'+d.replace(/^0/,'66')).slice(-13));
  const amt=+amount>0?tlv('54',(+amount).toFixed(2)):'';
  const p=tlv('00','01')+tlv('01',amt?'12':'11')+tlv('29',tlv('00','A000000677010111')+acc)+tlv('58','TH')+tlv('53','764')+amt+'6304';
  return p+crc16(p);
}
const ppShow=d=>{d=String(d||'');return d.length===10?d.slice(0,3)+'-'+d.slice(3,6)+'-'+d.slice(6):d.length===13?`${d[0]}-${d.slice(1,5)}-${d.slice(5,10)}-${d.slice(10,12)}-${d[12]}`:d};
const ppMask=d=>{d=String(d||'');return d.length===10?'xxx-xxx-'+d.slice(6):d.length>=13?'x-xxxx-xxxxx-'+d.slice(-3,-1)+'-'+d.slice(-1):d};
const byDT=(a,b)=>(a.date+a.start).localeCompare(b.date+b.start);
const billFee=v=>v.status==='noshow'?(ST.settings.countNoShow?+v.fee||0:0):+v.fee||0;
/* any mix of students and groups: every (session, student) pair once, so a student picked on their own and through
   their group is not counted twice. One pick keeps the single-student / whole-group layout. */
const selName=x=>x.k==='g'?(grp(x.id)?.name||t('k_group')):(stuName(x.id)||t('deleted_name'));
function billData(b){
  const sel=(b.sel||[]).filter(x=>x.k==='g'?grp(x.id):stu(x.id));
  if(sel.length===1)return billOne({kind:sel[0].k,id:sel[0].id,month:b.month});
  const r=[b.month,lastOfMonth(b.month)],all=allSessions().filter(s=>inRange(s,r)&&s.status!=='cancelled'),U=new Map();
  const add=(s,sid)=>{const k=s.id+'|'+sid;if(!U.has(k))U.set(k,{s,sid})};
  for(const x of sel)for(const s of all){
    if(x.k==='g'){if(s.groupId===x.id)for(const a of s.att||[])add(s,a.sid)}
    else if(s.groupId){if((s.att||[]).some(a=>a.sid===x.id))add(s,x.id)}
    else if(s.studentId===x.id)add(s,x.id);
  }
  const kids=new Map();
  for(const{s,sid}of U.values()){const v=s.groupId?kidView(s,(s.att||[]).find(a=>a.sid===sid)||{sid,rate:0,here:false}):s;
    const row={date:v.date,start:v.start,end:v.end,mins:durMin(v),fee:billFee(v),away:v.status==='noshow',grp:v.grpView?titleOf(v):''};
    const k=kids.get(sid)||{sid,name:stuName(sid)||t('deleted_name'),color:stu(sid)?.color||'gray',rows:[]};k.rows.push(row);kids.set(sid,k)}
  const kl=[...kids.values()].sort((x,y)=>x.name.localeCompare(y.name,'th'));
  for(const k of kl){k.rows.sort(byDT);k.fee=k.rows.reduce((a,x)=>a+x.fee,0);const on=k.rows.filter(x=>!x.away||x.fee);k.n=on.length;k.mins=on.reduce((a,x)=>a+x.mins,0)}
  return{kind:'m',name:sel.map(selName).join(', '),kids:kl,total:kl.reduce((a,k)=>a+k.fee,0),n:kl.reduce((a,k)=>a+k.n,0),mins:kl.reduce((a,k)=>a+k.mins,0),empty:!sel.length};
}
function billOne(b){
  const r=[b.month,lastOfMonth(b.month)],all=allSessions().filter(s=>inRange(s,r)&&s.status!=='cancelled');
  if(b.kind==='g'){
    const g=grp(b.id),ss=all.filter(s=>s.groupId===b.id).sort(byDT),kids=new Map();
    for(const s of ss)for(const a of s.att||[]){const k=kids.get(a.sid)||{sid:a.sid,name:stuName(a.sid)||t('deleted_name'),color:stu(a.sid)?.color||'gray',n:0,away:0,mins:0,fee:0};
      if(a.here===false)k.away++;else{k.n++;k.mins+=durMin(s);k.fee+=feeFor(a.rate,durMin(s))}kids.set(a.sid,k)}
    const kl=[...kids.values()].sort((x,y)=>x.name.localeCompare(y.name,'th'));
    return{kind:'g',name:g?.name||t('k_group'),sess:ss,kids:kl,total:kl.reduce((a,k)=>a+k.fee,0),n:ss.length,mins:ss.reduce((a,s)=>a+durMin(s),0)};
  }
  const rows=kidRows(all).filter(v=>v.studentId===b.id).sort(byDT).map(v=>({date:v.date,start:v.start,end:v.end,mins:durMin(v),fee:billFee(v),away:v.status==='noshow',grp:v.grpView?titleOf(v):''}));
  const on=rows.filter(x=>!x.away||x.fee);
  return{kind:'s',name:stuName(b.id)||t('deleted_name'),rows,total:rows.reduce((a,x)=>a+x.fee,0),n:on.length,mins:on.reduce((a,x)=>a+x.mins,0)};
}
let BILL={canvas:null,blob:null,seq:0};
const billLogo=(()=>{let p=null;return()=>p||(p=new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='assets/logo-bill.png'}))})();
function openBill(kind,id){
  const studs=[...ST.students.values()].filter(x=>!x.archived).sort((a,b)=>a.name.localeCompare(b.name,'th'));
  const sel=kind&&id?[{k:kind,id}]:(UI.bill?.sel||[]).filter(x=>x.k==='g'?grp(x.id):stu(x.id));
  UI.bill={sel,month:UI.bill?.month||firstOfMonth(today()),askPP:!ppOK(String(ST.settings.promptpay||''))};void studs;
  openDrawer('bill',true);renderBill();
}
function renderBill(){
  const b=UI.bill;if(!b||UI.drawer!=='bill')return;const S=ST.settings,pp=String(S.promptpay||'');
  const on=(k,id)=>b.sel.some(x=>x.k===k&&x.id===id);
  const studs=[...ST.students.values()].filter(x=>!x.archived||on('s',x.id)).sort((x,y)=>x.name.localeCompare(y.name,'th'));
  const grps=[...ST.groups.values()].filter(x=>!x.archived||on('g',x.id)).sort((x,y)=>x.name.localeCompare(y.name,'th'));
  const chip=(k,x)=>`<button type="button" class="qc bpick c-${x.color||'gray'}" data-act="bill-tog" data-k="${k}" data-id="${esc(x.id)}" aria-pressed="${on(k,x.id)}">${on(k,x.id)?ic('check',14):`<i class="dot"></i>`}${k==='g'?ic('users',14):''}${esc(x.name)}</button>`;
  $('#drawer').innerHTML=`<div class="dr-h"><h2>${t('bill_h')}</h2><button class="btn ghost ib" data-act="dclose" aria-label="${t('close')}">${ic('x')}</button></div>
<div class="dr-b">
 <div class="field"><span class="lbl">${t('bill_pick')}${b.sel.length?` <small class="hint">${t('bill_n_sel',b.sel.length)}</small> <button type="button" class="btn ghost sm" data-act="bill-clear">${t('bill_clear')}</button>`:''}</span>
  <div class="bill-pick"><span class="bp-l">${t('bill_stu')}</span>${studs.map(x=>chip('s',x)).join('')}${studs.length>1?`<button type="button" class="btn ghost sm" data-act="bill-all">${t('bill_all')}</button>`:''}</div>
  ${grps.length?`<div class="bill-pick"><span class="bp-l">${t('k_group')}</span>${grps.map(x=>chip('g',x)).join('')}</div>`:''}</div>
 <div class="bill-ctl"><span></span>
 <div class="field"><span class="lbl">${t('m_month')}</span><div class="mnav"><button class="btn ib" data-act="bill-m" data-v="-1" aria-label="${t('prev')}">${ic('left')}</button><b>${esc(fmtD(b.month,{month:'long',year:'numeric'}))}</b><button class="btn ib" data-act="bill-m" data-v="1" aria-label="${t('next')}">${ic('right')}</button></div></div></div>
 ${b.askPP?`<div class="bill-pp"><p>${t('bill_pp_need')}</p><div class="r2"><div class="field"><label for="b-pp">${t('set_pp')}</label><input id="b-pp" class="inp num" inputmode="numeric" autocomplete="off" data-set="promptpay" value="${esc(pp)}" placeholder="${esc(t('ph_pp'))}"></div><div class="field"><label for="b-pn">${t('set_payname')}</label><input id="b-pn" class="inp" data-set="payName" value="${esc(S.payName||'')}" placeholder="${esc(t('ph_payname'))}"></div></div></div>`:''}
 <div class="bill-prev" id="bill-prev"><div class="hint">…</div></div>
</div>
<div class="dr-f"><button class="btn ghost" data-act="bill-text">${ic('copy',16)} ${t('bill_text')}</button><span class="sp"></span>${window.ClipboardItem&&navigator.clipboard?.write?`<button class="btn" data-act="bill-copy">${ic('copy',16)} ${t('bill_copy')}</button>`:''}<button class="btn" data-act="bill-save">${ic('download',16)} ${t('bill_save')}</button>${navigator.share?`<button class="btn pri" data-act="bill-share">${t('bill_share')}</button>`:''}</div>`;
  drawBill();
}
async function drawBill(){
  const b=UI.bill;if(!b||!b.sel||!b.sel.length){BILL.canvas=null;BILL.blob=null;const el=$('#bill-prev');if(el)el.innerHTML=`<p class="hint" style="margin:30px 0">${t('bill_pick_none')}</p>`;return}
  const seq=++BILL.seq;
  try{if(document.fonts)await Promise.all(['600 56px Anuphan','500 30px "IBM Plex Sans Thai"','400 28px "IBM Plex Sans Thai"','600 30px "IBM Plex Sans Thai"'].map(f=>document.fonts.load(f).catch(()=>{})))}catch{}
  const logo=await billLogo();if(seq!==BILL.seq)return;
  LANG_FORCE='th';try{drawBillNow(b,seq,logo)}finally{LANG_FORCE=null}
}
function drawBillNow(b,seq,logo){
  const d=billData(b),S=ST.settings,pp=String(S.promptpay||''),payload=ppOK(pp)&&d.total>0?ppPayload(pp,d.total):'';
  const W=1080,P=72,HEAD='Anuphan,"IBM Plex Sans Thai",sans-serif',BODY='"IBM Plex Sans Thai",Anuphan,sans-serif';
  const INK='#1d1b18',MUTE='#6f6a63',LINE='#e7e1d8',ACC='#145DA0',SOFT='#f5f2ed';
  const lines=d.kind==='m'?d.kids.length:d.kind==='g'?d.kids.length:d.rows.length,rowH=d.kind==='g'?84:66,mH=d.kind==='m'?d.kids.reduce((a,k)=>a+78+k.rows.length*54+18,0):0;
  const qrH=payload?(S.payName?740:700):0,H=Math.round(P+90+150+(d.kind==='m'?Math.max(rowH,mH):Math.max(1,lines)*rowH)+(d.kind==='g'&&d.sess.length?90:0)+190+qrH+90);
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle=ACC;x.fillRect(0,0,W,14);
  const txt=(s,X,Y,font,col=INK,al='left')=>{x.font=font;x.fillStyle=col;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(s,X,Y)};
  const fit=(s,font,max)=>{x.font=font;if(x.measureText(s).width<=max)return s;while(s.length>1&&x.measureText(s+'…').width>max)s=s.slice(0,-1);return s+'…'};
  let y=P;
  if(logo){const lh=64,lw=logo.width*lh/logo.height;x.drawImage(logo,P,y-8,lw,lh)}
  txt(t('bill_title'),W-P,y+40,`500 30px ${BODY}`,MUTE,'right');
  y+=150;{const f=d.kind==='m'?`600 46px ${HEAD}`:`600 58px ${HEAD}`;txt(fit(d.name,f,W-2*P),P,y,f)}
  y+=52;txt(t('bill_mon',fmtD(b.month,{month:'long',year:'numeric'})),P,y,`400 30px ${BODY}`,MUTE);
  y+=44;x.fillStyle=LINE;x.fillRect(P,y,W-2*P,2);y+=8;
  if(!lines){y+=56;txt(t('bill_none'),P,y,`400 30px ${BODY}`,MUTE);y+=rowH-56}
  if(d.kind==='m'){
    for(const k of d.kids){y+=70;const col=PALHEX[ckey(k.color)]||'#7A7A82';
      x.fillStyle=col;x.beginPath();x.arc(P+10,y-11,10,0,7);x.fill();
      txt(fit(k.name,`600 32px ${BODY}`,560),P+36,y,`600 32px ${BODY}`);
      txt(t('bill_sub',k.n,fmtH(k.mins)),P+36+Math.min(560,(x.font=`600 32px ${BODY}`,x.measureText(k.name).width))+18,y,`400 24px ${BODY}`,MUTE);
      txt(fmtB(k.fee),W-P,y,`600 34px ${BODY}`,INK,'right');y+=8;
      for(const r of k.rows){y+=54;const c2=r.away&&!r.fee?MUTE:INK;
        txt(fmtD(r.date,{weekday:'short',day:'numeric',month:'short'}),P+36,y-14,`400 26px ${BODY}`,c2);
        txt(fit(`${r.start}–${r.end} · ${fmtH(r.mins)}${r.grp?' · '+r.grp:''}`,`400 24px ${BODY}`,W-2*P-36-230-170),P+36+230,y-14,`400 24px ${BODY}`,MUTE);
        txt(r.away&&!r.fee?t('bill_away'):fmtB(r.fee),W-P,y-14,`400 26px ${BODY}`,c2,'right')}
      y+=18;x.fillStyle=LINE;x.fillRect(P,y,W-2*P,2)}
  }else if(d.kind==='g'){
    for(const k of d.kids){y+=rowH;const col=PALHEX[ckey(k.color)]||'#7A7A82';
      x.fillStyle=col;x.beginPath();x.arc(P+10,y-38,10,0,7);x.fill();
      txt(fit(k.name,`600 32px ${BODY}`,520),P+36,y-30,`600 32px ${BODY}`);
      txt(t('bill_kid',k.n,fmtH(k.mins))+(k.away?t('bill_kid_away',k.away):''),P+36,y+6,`400 25px ${BODY}`,MUTE);
      txt(fmtB(k.fee),W-P,y-22,`600 34px ${BODY}`,INK,'right');
      x.fillStyle=LINE;x.fillRect(P,y+24,W-2*P,1)}
    if(d.sess.length){y+=74;const ds=d.sess.map(s=>fmtD(s.date,{day:'numeric'})).join(', ')+' '+fmtD(b.month,{month:'short'});txt(fit(`${t('bill_days')}: ${ds}`,`400 25px ${BODY}`,W-2*P),P,y,`400 25px ${BODY}`,MUTE);y+=16}
  }else{
    for(const r of d.rows){y+=rowH;const col=r.away&&!r.fee?MUTE:INK;
      txt(fmtD(r.date,{weekday:'short',day:'numeric',month:'short'}),P,y-20,`500 30px ${BODY}`,col);
      txt(`${r.start}–${r.end} · ${fmtH(r.mins)}${r.grp?' · '+r.grp:''}`.slice(0,60),P+250,y-20,`400 27px ${BODY}`,MUTE);
      txt(r.away&&!r.fee?t('bill_away'):fmtB(r.fee),W-P,y-20,`600 30px ${BODY}`,col,'right');
      x.fillStyle=LINE;x.fillRect(P,y+2,W-2*P,1)}
  }
  y+=44;x.fillStyle=SOFT;const bx=P-24,bw=W-2*P+48;x.beginPath();if(x.roundRect)x.roundRect(bx,y,bw,128,24);else x.rect(bx,y,bw,128);x.fill();
  txt(t('bill_total'),P+8,y+56,`500 28px ${BODY}`,MUTE);txt(t('bill_tot',d.n,fmtH(d.mins)),P+8,y+98,`400 25px ${BODY}`,MUTE);
  txt(fmtB(d.total),W-P-8,y+86,`700 62px ${HEAD}`,ACC,'right');y+=128;
  if(payload&&window.qrcode){
    const q=qrcode(0,'M');q.addData(payload);q.make();const n=q.getModuleCount(),cs=Math.floor(400/(n+8)),qs=cs*(n+8),qx=(W-qs)/2,qy=y+44;
    x.fillStyle='#fff';x.fillRect(qx,qy,qs,qs);x.strokeStyle=LINE;x.lineWidth=2;x.strokeRect(qx-1,qy-1,qs+2,qs+2);x.fillStyle='#000';
    for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(qx+(k+4)*cs,qy+(r+4)*cs,cs,cs);
    y=qy+qs+48;txt(t('bill_scan2'),W/2,y,`500 28px ${BODY}`,INK,'center');
    /* the PromptPay number, big, as the other way to pay */
    y+=40;const bh=S.payName?196:156;x.fillStyle=SOFT;x.beginPath();if(x.roundRect)x.roundRect(P-24,y,W-2*P+48,bh,24);else x.rect(P-24,y,W-2*P+48,bh);x.fill();
    txt(t('bill_or_pp'),W/2,y+48,`500 28px ${BODY}`,MUTE,'center');
    txt(ppShow(pp),W/2,y+120,`700 64px ${HEAD}`,ACC,'center');
    if(S.payName)txt(fit(S.payName,`500 28px ${BODY}`,W-2*P),W/2,y+166,`500 28px ${BODY}`,INK,'center');
    y+=bh;
  }
  BILL.canvas=c;BILL.blob=null;BILL.name=`${t('bill_title')} ${d.kind==='m'?d.kids.map(k=>k.name).join(' ').slice(0,60):d.name} ${b.month.slice(0,7)}.png`.replace(/[^\p{L}\p{M}\p{N} ._-]/gu,'');
  const el=$('#bill-prev');if(el){el.innerHTML='';const im=new Image();im.alt=`${t('bill_title')} ${d.name}`;im.src=c.toDataURL('image/png');el.appendChild(im)}
  c.toBlob(bl=>{if(seq===BILL.seq)BILL.blob=bl},'image/png');
}
function billSave(){const c=BILL.canvas;if(!c)return;const a=document.createElement('a');a.download=BILL.name||'bill.png';a.href=c.toDataURL('image/png');document.body.appendChild(a);a.click();a.remove()}
async function billShare(){const bl=BILL.blob;if(!bl){billSave();return}try{const f=new File([bl],BILL.name||'bill.png',{type:'image/png'});if(navigator.canShare&&!navigator.canShare({files:[f]})){billSave();return}await navigator.share({files:[f],title:BILL.name})}catch(e){if(e&&e.name!=='AbortError')billSave()}}
async function billCopy(){try{const bl=BILL.blob||await new Promise(r=>BILL.canvas.toBlob(r,'image/png'));await navigator.clipboard.write([new ClipboardItem({'image/png':bl})]);toast(t('bill_copied'))}catch{toast(t('bill_nocopy'),'bad')}}
function billText(){
  const b=UI.bill;if(!b||!b.sel||!b.sel.length)return;LANG_FORCE='th';let s;try{s=billTextNow(b)}finally{LANG_FORCE=null}
  (navigator.clipboard?.writeText?navigator.clipboard.writeText(s):Promise.reject()).then(()=>toast(t('bill_copied'))).catch(()=>{const ta=document.createElement('textarea');ta.value=s;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast(t('bill_copied'))}catch{}ta.remove()});
}
function billTextNow(b){
  const d=billData(b),S=ST.settings,pp=String(S.promptpay||'');
  const L=[`${t('bill_title')} ${d.name} · ${fmtD(b.month,{month:'long',year:'numeric'})}`];
  if(d.kind==='m')for(const k of d.kids){L.push('',`${k.name} — ${fmtB(k.fee)} (${t('bill_sub',k.n,fmtH(k.mins))})`);for(const r of k.rows)L.push(`  • ${fmtD(r.date,{weekday:'short',day:'numeric',month:'short'})} ${r.start}–${r.end} (${fmtH(r.mins)})${r.grp?' · '+r.grp:''} ${r.away&&!r.fee?t('bill_away'):fmtB(r.fee)}`)}
  else if(d.kind==='g')for(const k of d.kids)L.push(`• ${k.name}: ${t('bill_kid',k.n,fmtH(k.mins))}${k.away?t('bill_kid_away',k.away):''} = ${fmtB(k.fee)}`);
  else for(const r of d.rows)L.push(`• ${fmtD(r.date,{weekday:'short',day:'numeric',month:'short'})} ${r.start}–${r.end} (${fmtH(r.mins)})${r.grp?' · '+r.grp:''} ${r.away&&!r.fee?t('bill_away'):fmtB(r.fee)}`);
  L.push(d.kind==='m'?'':null,`${t('bill_total')} ${fmtB(d.total)} (${t('bill_tot',d.n,fmtH(d.mins))})`);
  if(ppOK(pp))L.push(`${t('bill_transfer')} ${ppShow(pp)}${S.payName?' ('+S.payName+')':''}`);
  return L.filter(x=>x!==null).join('\n');
}
function groupsSection(){
  const mo=[firstOfMonth(today()),lastOfMonth(today())],q=norm(UI.sq);
  const l=[...ST.groups.values()].filter(g=>(UI.arch||!g.archived)&&(!q||norm(g.name+' '+(g.members||[]).map(m=>stuName(m.sid)).join(' ')).includes(q))).sort((a,b)=>(a.archived-b.archived)||a.name.localeCompare(b.name,'th'));
  const cards=l.map(g=>{const a=agg(allSessions().filter(s=>s.groupId===g.id&&inRange(s,mo)));const mem=g.members||[];
    return`<button class="sc gc ${g.archived?'arch':''}" data-act="grp-open" data-id="${esc(g.id)}"><div class="sc-h c-${g.color||'gray'}"><span class="av">${ic('users',18)}</span><div><b>${esc(g.name)}</b><small>${t('n_kids',mem.length)}</small></div></div>
<div class="chips">${mem.map(m=>`<span class="qc c-${stu(m.sid)?.color||'gray'}"><i class="dot"></i>${esc(stuName(m.sid))} · ${fmtB(m.rate)}</span>`).join('')||`<span class="hint">${t('g_none')}</span>`}</div>
<div class="sc-stats"><div>${t('this_month')}<b class="num">${t('n_sess',a.done)}</b></div><div>${t('hrs')}<b class="num">${fmtN(a.mins/60,1)}</b></div><div>${t('income')}<b class="num">${fmtB(a.earned)}</b></div></div></button>`}).join('');
  return`<div class="ph sub"><div><h2>${t('groups_h')}</h2></div></div>${l.length?`<div class="grid-cards">${cards}</div>`:`<div class="empty sm"><p>${t('grp_empty')}</p><button class="btn" data-act="grp-new">${ic('users')}${t('grp_new')}</button></div>`}`;
}
let GF=null;
function openGroupForm(id){const g=id?clone(grp(id)):{id:null,name:'',color:nextColor(),members:[],archived:false};if(!g)return;g.members=(g.members||[]).map(m=>({...m}));GF=g;openDrawer('grp-form');renderGroupForm();if(!id)setTimeout(()=>$('#g-name')?.focus(),260)}
function readGF(){if(!GF)return;const n=$('#g-name');if(n)GF.name=n.value;$$('[data-gm]').forEach(el=>{const m=GF.members.find(x=>x.sid===el.dataset.gm);if(m)m.rate=el.value===''?0:+el.value})}
function renderGroupForm(){
  const g=GF;if(!g||UI.drawer!=='grp-form')return;
  COMBO.gfadd={items:()=>[...ST.students.values()].filter(x=>!x.archived&&!g.members.some(m=>m.sid===x.id)).map(x=>({id:x.id,label:x.name,sub:stuRate(x.id)?fmtB(stuRate(x.id))+t('per_h'):'',color:x.color})),
    pick:id=>{readGF();g.members.push({sid:id,rate:stuRate(id)||+ST.settings.defaultRate||0});renderGroupForm();setTimeout(()=>$('[data-combo-input="gfadd"]')?.focus(),30)},
    create:q=>{readGF();const o=newStudent(q,+ST.settings.defaultRate||0);COMBO.gfadd.pick(o.id)},
    blur:()=>{}};
  const tot=g.members.reduce((a,m)=>a+(+m.rate||0),0);
  $('#drawer').innerHTML=`<div class="dr-h"><h2>${g.id?t('grp_edit'):t('grp_new')}</h2><button class="btn ghost ib" data-act="dclose" aria-label="${t('close')}">${ic('x')}</button></div>
<form class="dr-b" id="grpform" novalidate>
 <div class="field"><label for="g-name">${t('grp_name')}</label><input id="g-name" class="inp" value="${esc(g.name)}" placeholder="${esc(t('ph_grp_name'))}" autocomplete="off"></div>
 <div class="field"><span class="lbl">${t('grp_kids')}${g.members.length?` <small class="hint">${t('n_kids',g.members.length)} · ${fmtB(tot)}${t('per_h')}</small>`:''}</span>
  <div class="gk">${g.members.map(m=>{const x=stu(m.sid);return`<div class="gm c-${x?.color||'gray'}"><i class="dot"></i><span class="gm-n">${esc(x?.name||t('deleted_name'))}</span><div class="money"><input class="inp num" type="number" min="0" step="50" inputmode="numeric" data-gm="${esc(m.sid)}" value="${+m.rate||0}" aria-label="${esc(x?.name||'')} ${t('f_rate')}"></div><button type="button" class="btn ghost ib sm" data-act="gfdel" data-id="${esc(m.sid)}" title="${t('g_remove')}" aria-label="${t('g_remove')}">${ic('x',16)}</button></div>`}).join('')||`<p class="hint">${t('g_none')}</p>`}</div>
  ${comboHTML('gfadd','',null,t('ph_gadd'))}<span class="hint">${t('grp_kids_h')}</span></div>
 <div class="field"><span class="lbl">${t('f_color_grp')}</span>${swatches(g.color,'gcolor')}</div>
 <p class="err" id="gerr" role="alert"></p>
</form>
<div class="dr-f">${g.id?`<button class="btn ghost danger" data-act="grp-del">${ic('trash',16)} ${t('del')}</button><button class="btn ghost" data-act="grp-arch">${ic('archive',16)} ${g.archived?t('unarchive'):t('archive')}</button><button class="btn ghost" data-act="grp-sess">${ic('plus',16)} ${t('grp_sess')}</button><button class="btn ghost" data-act="bill" data-k="g" data-id="${esc(g.id)}">${ic('coin',16)} ${t('bill')}</button>`:''}<span class="sp"></span><button class="btn" data-act="dclose">${t('cancel')}</button><button class="btn pri" data-act="grp-save">${t('save')}</button></div>`;
}
function saveGroup(){
  readGF();const g=GF;g.name=(g.name||'').trim();
  if(!g.name){$('#gerr').textContent=t('err_name');return}
  const isNew=!g.id;if(isNew){g.id=uid('g');g.createdAt=Date.now()}
  begin();put('groups',g);syncGroup(g,today());closeDrawer();commit(t('saved'));
}
let SF=null;
function openStudentForm(id){
  const x=id?clone(stu(id)):{id:null,name:'',grade:'',school:'',parent:'',notes:'',color:nextColor(),archived:false};
  SF=x;openDrawer('stu-form');
  $('#drawer').innerHTML=`<div class="dr-h"><h2>${id?t('stu_edit'):t('stu_add')}</h2><button class="btn ghost ib" data-act="dclose" aria-label="${t('close')}">${ic('x')}</button></div>
<form class="dr-b" id="stuform" novalidate>
 <div class="field"><label for="s-name">${t('stu_name')}</label><input id="s-name" class="inp" data-s="name" value="${esc(x.name)}" required></div>
 <div class="r2"><div class="field"><label for="s-grade">${t('stu_grade')}</label><input id="s-grade" class="inp" data-s="grade" value="${esc(x.grade)}" placeholder="ม.3"></div>
 <div class="field"><label for="s-school">${t('stu_school')} <small>(${t('opt')})</small></label><input id="s-school" class="inp" data-s="school" value="${esc(x.school)}"></div></div>
 <div class="r2"><div class="field"><label for="s-parent">${t('stu_parent')} <small>(${t('opt')})</small></label><input id="s-parent" class="inp" data-s="parent" value="${esc(x.parent)}"></div>
 <div class="field"><label for="s-rate">${t('f_rate')}</label><div class="money"><input id="s-rate" class="inp num" type="number" min="0" step="50" inputmode="numeric" data-s="rate" value="${+x.rate||stuRate(x.id)||''}" placeholder="${+ST.settings.defaultRate||''}"></div></div></div>
 <div class="field"><span class="lbl">${t('stu_color')}</span><div id="s-sw">${swatches(x.color,'scolor')}</div></div>
 <div class="field"><label for="s-notes">${t('f_notes')}</label><textarea id="s-notes" class="inp" data-s="notes" rows="3">${esc(x.notes)}</textarea></div>
 <p class="err" id="serr" role="alert"></p>
</form>
<div class="dr-f"><span class="sp"></span><button class="btn" data-act="dclose">${t('cancel')}</button><button class="btn pri" data-act="stu-save">${t('save')}</button></div>`;
  setTimeout(()=>$('#s-name')?.focus(),260);
}
function saveStudent(){
  const x=SF;$$('[data-s]').forEach(el=>{const k=el.dataset.s;x[k]=k==='rate'?(+el.value||0):el.value.trim()});
  if(!x.name){$('#serr').textContent=t('err_name');return}
  const isNew=!x.id;if(isNew){x.id=uid('u');x.createdAt=Date.now()}
  begin();put('students',x);if(!isNew&&x.color)syncStuColor(x.id,x.color);
  if(isNew){closeDrawer();commit(t('saved'))}else{closeDrawer();commit(t('saved'));openStuDetail(x.id)}
}
function openStuDetail(id){UI.stuId=id;UI.stuMonth=firstOfMonth(today());openDrawer('stu-detail',true);renderStuDetail()}
function renderStuDetail(){
  const x=stu(UI.stuId);if(!x){closeDrawer();return}
  const all=kidRows(allSessions()).filter(s=>s.studentId===x.id),A=agg(all);
  const mo=UI.stuMonth,mon=all.filter(s=>inRange(s,[mo,lastOfMonth(mo)])).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start)),M=agg(mon);
  const cl=[...ST.classes.values()].filter(c=>c.studentId===x.id);
  const owedList=all.filter(s=>isEarned(s)&&(+s.fee||0)>(+s.paid||0));
  const rows=mon.map(s=>{const ps=payState(s);return`<tr data-act="sess-edit" data-id="${esc(s.id)}" class="${s.status==='cancelled'?'cx':''}"><td>${esc(fmtD(s.date,{weekday:'short',day:'numeric',month:'short'}))}${s.grpView?`<small class="hint"> · ${esc(t('in_grp',titleOf(s)))}</small>`:''}</td><td class="num">${s.start}–${s.end}</td><td class="r num">${fmtB(s.fee)}</td><td><span class="badge b-${s.status}">${t('st_'+s.status)}</span></td><td>${payShown(s)?`<span class="badge b-${ps}">${t('pay_'+ps)}</span>`:''}</td></tr>`}).join('');
  $('#drawer').innerHTML=`<div class="dr-h c-${x.color||'gray'}"><span class="av lg">${esc((x.name||'?').charAt(0).toUpperCase())}</span><div style="flex:1"><h2>${esc(x.name)}</h2><p class="hint">${stuRate(x.id)?`<b>${fmtB(stuRate(x.id))}${t('per_h')}</b> · `:''}${esc([x.grade,x.school,x.parent].filter(Boolean).join(' · ')||'—')} · ${t('stu_id')} ${esc(x.id.slice(-6).toUpperCase())}</p></div><button class="btn ghost ib" data-act="dclose" aria-label="${t('close')}">${ic('x')}</button></div>
<div class="dr-b">
 <div class="stat-row"><div class="stat">${t('total_hours')}<b class="num">${fmtH(A.mins)}</b></div><div class="stat">${t('total_fees')}<b class="num">${fmtB(A.earned)}</b></div><div class="stat">${t('collected')}<b class="num">${fmtB(A.collected)}</b></div><div class="stat">${t('owed')}<b class="num" style="color:${A.owed?'var(--warn)':'inherit'}">${fmtB(A.owed)}</b></div></div>
 ${owedList.length?`<div><button class="btn acc" data-act="stu-payall">${ic('check',16)} ${t('pay_all',fmtB(A.owed))}</button></div>`:''}
 <div><button class="btn" data-act="new" data-stu="${esc(x.id)}">${ic('plus',16)} ${t('new_session')}</button></div>
 <div class="card-h"><h3>${t('history')}</h3><div class="inline"><button class="btn sm ib" data-act="stu-mprev" aria-label="${t('prev')}">${ic('left',16)}</button><b style="min-width:130px;text-align:center">${esc(fmtD(mo,{month:'long',year:'numeric'}))}</b><button class="btn sm ib" data-act="stu-mnext" aria-label="${t('next')}">${ic('right',16)}</button></div></div>
 <div class="stat-row"><div class="stat">${t('k_done')}<b class="num">${M.done}</b></div><div class="stat">${t('k_hours')}<b class="num">${fmtH(M.mins)}</b></div><div class="stat">${t('income')}<b class="num">${fmtB(M.earned)}</b></div><div class="stat">${t('owed')}<b class="num">${fmtB(M.owed)}</b></div></div>
 ${rows?`<table class="tbl stack-t"><thead><tr><th>${t('th_date')}</th><th>${t('f_start')}</th><th class="r">${t('th_fee')}</th><th>${t('th_status')}</th><th>${t('th_pay')}</th></tr></thead><tbody>${rows}</tbody></table>`:`<p class="hint">${t('no_hist')}</p>`}
 ${x.notes?`<p class="hint" style="white-space:pre-wrap">${esc(x.notes)}</p>`:''}
</div>
<div class="dr-f"><button class="btn ghost danger" data-act="stu-del">${ic('trash',16)} ${t('del')}</button><button class="btn ghost" data-act="stu-arch">${ic('archive',16)} ${x.archived?t('unarchive'):t('archive')}</button><span class="sp"></span><button class="btn" data-act="bill" data-k="s" data-id="${esc(x.id)}">${ic('coin',16)} ${t('bill')}</button><button class="btn" data-act="stu-edit">${ic('edit',16)} ${t('edit')}</button></div>`;
  $$('#drawer .stack-t td').forEach(td=>{const i=td.cellIndex;td.dataset.l=td.closest('table').rows[0].cells[i]?.textContent||''});
}

/* ───────────── classes ───────────── */
function classesHTML(){
  const q=norm(UI.sq);
  const cnt=new Map();for(const s of ST.sessions.values())if(s.classId){const c=cnt.get(s.classId)||{n:0,e:0};if(isEarned(s)){c.n++;c.e+=+s.fee||0}cnt.set(s.classId,c)}
  const list=[...ST.classes.values()].filter(c=>(UI.arch||!c.archived)&&(!q||norm(c.name+' '+c.subject+' '+stuName(c.studentId)).includes(q))).sort((a,b)=>stuName(a.studentId).localeCompare(stuName(b.studentId),'th')||a.name.localeCompare(b.name,'th'));
  const cards=list.map(c=>{const k=cnt.get(c.id)||{n:0,e:0};return`<button class="sc ${c.archived?'arch':''}" data-act="cls-open" data-id="${esc(c.id)}"><div class="sc-h c-${c.color||'gray'}"><span class="av">${ic('book',18)}</span><div><b>${esc(c.name)}</b><small>${esc([c.subject,stuName(c.studentId)||t('any_student'),c.grade].filter(Boolean).join(' · '))}</small></div></div>
<div class="sc-stats"><div>${t('th_rate')}<b class="num">${clsRate(c)?fmtB(clsRate(c)):'—'}</b></div><div>${t('th_dur')}<b class="num">${+c.duration||60} ${t('min')}</b></div><div>${t('k_done')}<b class="num">${k.n}</b></div></div>
<div class="sc-foot">${c.location?`<span class="badge">${ic('pin',12)} ${esc(c.location)}</span>`:''}<span class="badge">${t('income')} ${fmtB(k.e)}</span>${c.archived?`<span class="badge">${t('archived')}</span>`:''}</div></button>`}).join('');
  return`<div class="page"><div class="ph"><div><h1>${t('classes')}</h1><p>${[...ST.classes.values()].filter(c=>!c.archived).length} ${lang()==='en'?'active classes':'คลาสที่เปิดอยู่'}</p></div>
<div class="tools"><label class="search">${ic('search',16)}<input class="inp" type="search" data-q="sq" value="${esc(UI.sq)}" placeholder="${t('search')}" aria-label="${t('search')}"></label><label class="switch"><input type="checkbox" data-q="arch" ${UI.arch?'checked':''}>${t('show_arch')}</label><button class="btn pri" data-act="cls-new">${ic('plus')}${t('cls_add')}</button></div></div>
${list.length?`<div class="grid-cards">${cards}</div>`:`<div class="empty"><p>${t('cls_empty')}</p><button class="btn pri" data-act="cls-new">${ic('plus')}${t('cls_add')}</button></div>`}</div>`;
}
let CF=null;
function openClassForm(id,stuId){
  const c=id?clone(cls(id)):{id:null,name:'',subject:'',studentId:stuId||'',grade:stu(stuId)?.grade||'',rate:stuRate(stuId)||+ST.settings.defaultRate||0,fee:0,duration:+ST.settings.defaultDuration||60,location:'',color:stu(stuId)?.color||'blue',notes:'',archived:false};
  CF=c;openDrawer('cls-form');
  const opts=`<option value="">${t('any_student')}</option>`+[...ST.students.values()].filter(x=>!x.archived||x.id===c.studentId).sort((a,b)=>a.name.localeCompare(b.name,'th')).map(x=>`<option value="${esc(x.id)}" ${x.id===c.studentId?'selected':''}>${esc(x.name)}</option>`).join('');
  $('#drawer').innerHTML=`<div class="dr-h"><h2>${id?t('cls_edit'):t('cls_add')}</h2><button class="btn ghost ib" data-act="dclose" aria-label="${t('close')}">${ic('x')}</button></div>
<form class="dr-b" id="clsform" novalidate>
 <div class="r2"><div class="field"><label for="c-name">${t('cls_name')}</label><input id="c-name" class="inp" data-c="name" value="${esc(c.name)}" placeholder="คณิต ม.3" required></div>
 <div class="field"><label for="c-subj">${t('cls_subject')}</label><input id="c-subj" class="inp" data-c="subject" value="${esc(c.subject)}" placeholder="คณิตศาสตร์"></div></div>
 <div class="r2"><div class="field"><label for="c-stu">${t('f_student')}</label><select id="c-stu" class="inp" data-c="studentId">${opts}</select></div>
 <div class="field"><label for="c-grade">${t('stu_grade')}</label><input id="c-grade" class="inp" data-c="grade" value="${esc(c.grade)}"></div></div>
 <div class="r2"><div class="field"><label for="c-rate">${t('f_rate')}</label><div class="money"><input id="c-rate" class="inp num" type="number" min="0" step="50" data-c="rate" value="${clsRate(c)||''}"></div></div>
 <div class="field"><label for="c-dur">${t('cls_dur')}</label><input id="c-dur" class="inp num" type="number" min="15" step="15" data-c="duration" value="${+c.duration||60}"></div></div>
 <div class="field"><label for="c-loc">${t('cls_loc')}</label><input id="c-loc" class="inp" data-c="location" value="${esc(c.location)}" placeholder="${esc(t('ph_loc'))}"></div>
 <div class="field"><span class="lbl">${t('cls_color')}</span><div id="c-sw">${swatches(c.color,'ccolor')}</div></div>
 <div class="field"><label for="c-notes">${t('f_notes')}</label><textarea id="c-notes" class="inp" data-c="notes" rows="3">${esc(c.notes)}</textarea></div>
 <p class="err" id="cerr" role="alert"></p>
</form>
<div class="dr-f">${id?`<button class="btn ghost danger" data-act="cls-del">${ic('trash',16)} ${t('del')}</button><button class="btn ghost" data-act="cls-arch">${ic('archive',16)} ${c.archived?t('unarchive'):t('archive')}</button>`:''}<span class="sp"></span><button class="btn" data-act="dclose">${t('cancel')}</button><button class="btn pri" data-act="cls-save">${t('save')}</button></div>`;
  setTimeout(()=>$('#c-name')?.focus(),260);
}
function saveClass(){
  const c=CF;$$('[data-c]').forEach(el=>{const k=el.dataset.c;c[k]=k==='rate'||k==='duration'?(+el.value||0):el.value.trim()});c.fee=feeFor(c.rate,c.duration);
  if(!c.name){$('#cerr').textContent=t('err_name');return}
  if(!c.subject)c.subject=c.name;
  if(!c.id){c.id=uid('c');c.createdAt=Date.now()}
  begin();put('classes',c);closeDrawer();commit(t('saved'));
}

/* ───────────── income view ───────────── */
function rangeOf(){
  const td=today();
  switch(UI.rng){
    case'today':return[td,td];
    case'week':{const w=weekStart(td);return[w,addDays(w,6)]}
    case'year':return[td.slice(0,4)+'-01-01',td.slice(0,4)+'-12-31'];
    case'all':{const ds=allSessions().map(s=>s.date).sort();return[ds[0]||td,ds.at(-1)||td]}
    case'custom':{const a=UI.from||td,b=UI.to||td;return a<=b?[a,b]:[b,a]}
    default:return[firstOfMonth(td),lastOfMonth(td)];
  }
}
function buckets([a,b]){
  let g=UI.gran;const days=diffDays(a,b)+1;
  if(g==='auto')g=days<=45?'day':days<=200?'week':'month';
  if(g==='day'&&days>120)g='week';
  const out=[];
  if(g==='day')for(let d=a;d<=b;d=addDays(d,1))out.push({k:d,a:d,b:d,label:fmtDS(d),short:days>14?String(D(d).getUTCDate()):fmtD(d,{weekday:'short',day:'numeric'})});
  else if(g==='week')for(let w=weekStart(a);w<=b;w=addDays(w,7))out.push({k:w,a:w,b:addDays(w,6),label:`${fmtDS(w)} – ${fmtDS(addDays(w,6))}`,short:fmtD(w,{day:'numeric',month:'short'})});
  else for(let m=firstOfMonth(a);m<=b;m=addMonths(m,1))out.push({k:m,a:m,b:lastOfMonth(m),label:fmtD(m,{month:'long',year:'numeric'}),short:fmtD(m,{month:'short'})});
  return{g,list:out.slice(0,400)};
}
function txRows(r){
  const q=norm(UI.tq);
  let rows=allSessions().filter(s=>inRange(s,r)&&(!UI.tst||s.status===UI.tst)&&(!UI.tpay||(payShown(s)&&payState(s)===UI.tpay))&&(!q||norm(whoOf(s)+' '+(s.location||'')).includes(q)));
  const k=UI.sort.k,dir=UI.sort.dir;
  const val=s=>k==='date'?s.date+s.start:k==='student'?whoOf(s):k==='dur'?durMin(s):k==='fee'?+s.fee||0:k==='status'?s.status:payState(s);
  rows.sort((x,y)=>{const a=val(x),b=val(y);return(typeof a==='number'?a-b:String(a).localeCompare(String(b),'th'))*dir});
  return rows;
}
/* expected income per month: 2 months back → 3 ahead */
function monthsCard(all,td){
  const m0=firstOfMonth(td),ms=[-2,-1,0,1,2,3].map(i=>addMonths(m0,i));
  const rows=ms.map(m=>{const a=agg(all.filter(s=>inRange(s,[m,lastOfMonth(m)])));return{m,a}});
  const mx=Math.max(1,...rows.map(r=>r.a.expected));
  return`<section class="card" style="margin-bottom:14px"><div class="card-h"><h3>${t('m_head')}</h3><span class="hint">${t('m_sub')}</span></div>
<div class="scroll"><table class="tbl mtbl"><thead><tr><th>${t('m_month')}</th><th class="r">${t('m_got')}</th><th class="r">${t('m_left')}</th><th class="r">${t('m_total')}</th><th class="mbar-h"></th></tr></thead><tbody>${rows.map(({m,a})=>{
  const got=a.earned,cur=m===m0;
  return`<tr class="${cur?'cur':''}"><td><b>${esc(fmtD(m,{month:'long',year:'numeric'}))}</b><small class="hint"> · ${t('n_sess',a.done+a.bookedN)}</small></td><td class="r num">${fmtB(a.earned)}${a.owed>0?`<small class="owe-t"> · ${t('m_owe')} ${fmtB(a.owed)}</small>`:''}</td><td class="r num">${fmtB(a.expected-a.earned)}</td><td class="r num"><b>${fmtB(a.expected)}</b></td><td class="mbar"><div><i class="k-col" style="width:${(got/mx*100).toFixed(1)}%"></i><i class="k-fut" style="width:${(Math.max(0,a.expected-got)/mx*100).toFixed(1)}%"></i></div></td></tr>`}).join('')}</tbody></table></div></section>`;
}
function incomeHTML(){
  const r=rangeOf(),td=today(),all=allSessions(),inR=all.filter(s=>inRange(s,r)),A=agg(inR);
  const tot=agg(all),mo=agg(all.filter(s=>inRange(s,[firstOfMonth(td),lastOfMonth(td)]))),wk0=weekStart(td),wk=agg(all.filter(s=>inRange(s,[wk0,addDays(wk0,6)])));
  const colPart=Math.max(0,A.earned-A.owed),pc=A.earned?colPart/A.earned*100:0;
  const rngs=['today','week','month','year','all','custom'].map(x=>`<button data-act="rng" data-v="${x}" aria-pressed="${UI.rng===x}">${t('r_'+x)}</button>`).join('');
  const groups=(fn,colorFn)=>{const m=new Map();for(const s of kidRows(inR)){if(!isEarned(s))continue;const k=fn(s);const o=m.get(k)||{v:0,n:0,mins:0,c:colorFn(s),label:k};o.v+=+s.fee||0;o.n++;o.mins+=durMin(s);m.set(k,o)}const l=[...m.values()].sort((a,b)=>b.v-a.v);const mx=l[0]?.v||1;return l.length?`<div class="brk">${l.slice(0,10).map(o=>`<div class="brow c-${o.c}"><div class="bl"><i class="dot"></i><span>${esc(o.label)}</span><small>${t('n_sess',o.n)} · ${fmtH(o.mins)}</small></div><div class="bbar"><i style="width:${(o.v/mx*100).toFixed(1)}%"></i></div><div class="bv">${fmtB(o.v)}</div></div>`).join('')}</div>`:`<p class="hint">${t('no_data')}</p>`};
  const rows=txRows(r),shown=rows.slice(0,UI.tlim);
  const th=(k,l,cl='')=>`<th class="${cl}"><button data-act="sort" data-k="${k}">${l}${UI.sort.k===k?ic(UI.sort.dir>0?'up':'down',13):''}</button></th>`;
  const {g}=buckets(r);
  return`<div class="page"><div class="ph"><div><h1>${t('income')}</h1><p>${esc(fmtDS(r[0]))}${r[0]!==r[1]?' – '+esc(fmtDS(r[1])):''}</p></div>
<button class="btn pri" data-act="bill">${ic('coin',16)} ${t('bill_month')}</button>
<div class="rng"><div class="seg" role="group">${rngs}</div>${UI.rng==='custom'?`<label class="inline"><span class="hint">${t('from')}</span><input class="inp" type="date" data-q="from" value="${UI.from}"></label><label class="inline"><span class="hint">${t('to')}</span><input class="inp" type="date" data-q="to" value="${UI.to}"></label>`:''}</div></div>
<section class="card hero"><div class="hero-l"><small>${t('b_head')} · ${esc(t('r_'+UI.rng))}</small><div class="big num">${fmtB(A.earned)}</div>
<div class="stack" role="img" aria-label="${t('b_col')} ${fmtB(colPart)}, ${t('b_owe')} ${fmtB(A.owed)}"><i class="k-col" style="width:${pc}%"></i><i class="k-owe" style="width:${A.earned?100-pc:0}%"></i></div>
<div class="stack-l"><span><i class="k-col"></i>${t('b_col')} ${fmtB(colPart)}</span><span><i class="k-owe"></i>${t('b_owe')} ${fmtB(A.owed)}</span></div></div>
<div class="hero-r"><div class="brow4"><span>${t('b_earned')}</span><b class="num">${fmtB(A.earned)}</b></div><div class="brow4"><span><i style="background:var(--good)"></i>${t('b_col')}</span><b class="num">${fmtB(A.collected)}</b></div><div class="brow4"><span><i style="background:var(--warn)"></i>${t('b_owe')}</span><b class="num">${fmtB(A.owed)}</b></div><div class="brow4"><span><i style="border:1.5px dashed var(--acc)"></i>${t('b_fut')} · ${t('n_sess',A.futN)}</span><b class="num">${fmtB(A.future)}</b></div><p class="hint">${t('b_note')}</p></div></section>
<div class="kgrid"><div class="kc"><small>${t('k_total')}</small><b class="num">${fmtB(tot.earned)}</b><div class="sub">${t('all_time')}</div></div><div class="kc"><small>${t('k_month')}</small><b class="num">${fmtB(mo.earned)}</b><div class="sub">${esc(fmtD(td,{month:'long'}))}</div></div><div class="kc"><small>${t('k_week')}</small><b class="num">${fmtB(wk.earned)}</b><div class="sub">${esc(fmtD(wk0,{day:'numeric',month:'short'}))} – ${esc(fmtD(addDays(wk0,6),{day:'numeric',month:'short'}))}</div></div><div class="kc"><small>${t('k_hours')}</small><b class="num">${fmtN(A.mins/60,1)} ${t('hrs')}</b><div class="sub">${t('in_range')}</div></div><div class="kc"><small>${t('k_done')}</small><b class="num">${A.done}</b><div class="sub">${t('in_range')}</div></div><div class="kc"><small>${t('k_owed')}</small><b class="num" style="color:${tot.owed?'var(--warn)':'inherit'}">${fmtB(tot.owed)}</b><div class="sub">${t('all_time')}</div></div></div>
${monthsCard(all,td)}
<section class="card" style="margin-bottom:14px"><div class="card-h"><h3>${t('ch_income')}</h3><div class="seg" role="group">${['day','week','month'].map(x=>`<button data-act="gran" data-v="${x}" aria-pressed="${g===x}">${t('g_'+x)}</button>`).join('')}</div></div><div class="fig"><svg id="ch-inc" role="img" aria-label="${t('ch_income')}"></svg></div><div class="flegend"><span><i style="background:var(--acc)"></i>${t('b_col')}</span><span><i style="background:var(--warn)"></i>${t('b_owe')}</span><span><i style="border:1.5px dashed var(--acc)"></i>${t('b_fut')}</span></div></section>
<div class="two"><section class="card"><div class="card-h"><h3>${t('by_student')}</h3></div>${groups(s=>s.studentId?stuName(s.studentId):s.trial?t('trial'):(s.title||t('untitled')),s=>stu(s.studentId)?.color||'gray')}</section>
<section class="card"><div class="card-h"><h3>${t('ch_hours')}</h3></div><div class="fig sm"><svg id="ch-hrs" role="img" aria-label="${t('ch_hours')}"></svg></div></section></div>
<section class="card"><div class="card-h"><h3>${t('tx')} <span class="hint">· ${rows.length}</span></h3><div class="tx-tools"><input class="inp" type="search" data-q="tq" value="${esc(UI.tq)}" placeholder="${t('search')}" aria-label="${t('search')}"><select class="inp" data-q="tst"><option value="">${t('all_status')}</option>${['scheduled','completed','cancelled','noshow'].map(x=>`<option value="${x}" ${UI.tst===x?'selected':''}>${t('st_'+x)}</option>`).join('')}</select><select class="inp" data-q="tpay"><option value="">${t('all_pay')}</option>${['paid','partial','unpaid'].map(x=>`<option value="${x}" ${UI.tpay===x?'selected':''}>${t('pay_'+x)}</option>`).join('')}</select><button class="btn sm" data-act="csv">${ic('download',16)} ${t('export_csv')}</button><button class="btn sm ghost" data-act="csvcopy">${ic('copy',16)} ${t('copy_csv')}</button></div></div>
${rows.length?`<div class="scroll"><table class="tbl stack-t"><thead><tr>${th('date',t('th_date'))}${th('student',t('th_student'))}${th('dur',t('th_dur'),'r')}${th('fee',t('th_fee'),'r')}${th('status',t('th_status'))}${th('pay',t('th_pay'))}</tr></thead><tbody>${shown.map(s=>{const ps=payState(s);return`<tr data-act="sess-edit" data-id="${esc(s.id)}" class="${s.status==='cancelled'?'cx':''}"><td class="num" data-l="${t('th_date')}">${esc(fmtD(s.date,{day:'numeric',month:'short',year:'2-digit'}))} · ${s.start}</td><td data-l="${t('th_student')}"><span class="who c-${colorOf(s)}"><i class="dot"></i>${esc(whoOf(s))}</span></td><td class="r num" data-l="${t('th_dur')}">${fmtN(durMin(s)/60,2)} ${t('hrs')}</td><td class="r num" data-l="${t('th_fee')}">${s.trial?t('free'):fmtB(s.fee)}</td><td data-l="${t('th_status')}"><span class="badge b-${s.status}">${t('st_'+s.status)}</span></td><td data-l="${t('th_pay')}">${payShown(s)?`<span class="badge b-${ps}">${t('pay_'+ps)}${ps==='partial'?' '+fmtB(s.paid):''}</span>`:''}</td></tr>`}).join('')}</tbody></table></div>${rows.length>UI.tlim?`<div style="text-align:center;margin-top:12px"><button class="btn" data-act="more">${t('show_more',rows.length-UI.tlim)}</button></div>`:''}`:`<p class="hint">${t('no_rows')}</p>`}</section></div>`;
}
const niceMax=v=>{if(v<=0)return 1;const p=10**Math.floor(Math.log10(v)),n=v/p;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p};
function barChart(svg,rows,keys,fmtV,fmtAx){
  const draw=()=>{
    const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
    const narrow=W<520,pl=narrow?34:50,pr=8,pt=10,pb=24,iw=W-pl-pr,ih=H-pt-pb;
    const tot=r=>keys.reduce((a,k)=>a+(r.v[k.k]||0),0),mx=niceMax(Math.max(0,...rows.map(tot)));
    const bw=iw/Math.max(1,rows.length),barW=Math.max(2,Math.min(44,bw*.64));
    let g='';
    for(let i=0;i<=4;i++){const v=mx*i/4,y=pt+ih-ih*i/4;g+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" class="gl"/><text x="${pl-6}" y="${y+4}" class="ax" text-anchor="end">${esc(fmtAx(v))}</text>`}
    const every=Math.max(1,Math.ceil(rows.length/Math.max(1,Math.floor(iw/(narrow?40:58)))));
    rows.forEach((r,i)=>{
      let y=pt+ih;const x=pl+bw*i+(bw-barW)/2;let tip=r.label;
      keys.forEach(k=>{const v=r.v[k.k]||0;if(!v)return;const h=Math.max(v/mx*ih,1.5);y-=h;g+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(3,barW/4)}" class="${k.cls}"/>`;tip+=`\n${k.label}: ${fmtV(v)}`});
      g+=`<rect x="${(pl+bw*i).toFixed(1)}" y="${pt}" width="${bw.toFixed(1)}" height="${ih}" class="hit"><title>${esc(tip)}</title></rect>`;
      if(i%every===0)g+=`<text x="${(pl+bw*i+bw/2).toFixed(1)}" y="${H-7}" class="ax" text-anchor="middle">${esc(r.short)}</text>`;
    });
    if(!rows.some(r=>tot(r)>0))g+=`<text x="${pl+iw/2}" y="${pt+ih/2}" class="ax" text-anchor="middle">${esc(t('no_data'))}</text>`;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=g;
  };
  const ro=new ResizeObserver(draw);ro.observe(svg);ROs.push(ro);
}
function afterIncome(){
  const r=rangeOf(),{list}=buckets(r),td=today(),all=allSessions();
  const rows=list.map(b=>{const v={col:0,owe:0,fut:0};for(const s of all){if(s.date<b.a||s.date>b.b||!inRange(s,r))continue;const fee=+s.fee||0;if(isEarned(s)){const p=Math.min(fee,+s.paid||0);v.col+=p;v.owe+=fee-p}else if(s.status==='scheduled'&&s.date>=td)v.fut+=fee}return{label:b.label,short:b.short,v}});
  const c1=$('#ch-inc');if(c1)barChart(c1,rows,[{k:'col',cls:'s-col',label:t('b_col')},{k:'owe',cls:'s-owe',label:t('b_owe')},{k:'fut',cls:'s-fut',label:t('b_fut')}],fmtB,fmtK);
  const end=firstOfMonth(r[1]>td?td:r[1]),months=Array.from({length:12},(_,i)=>addMonths(end,i-11));
  const hr=months.map(m=>{let mins=0;for(const s of all)if(isEarned(s)&&s.date>=m&&s.date<=lastOfMonth(m))mins+=durMin(s);return{label:fmtD(m,{month:'long',year:'numeric'}),short:fmtD(m,{month:'narrow'}),v:{h:mins/60}}});
  const c2=$('#ch-hrs');if(c2)barChart(c2,hr,[{k:'h',cls:'s-hrs',label:t('k_hours')}],v=>fmtN(v,1)+' '+t('hrs'),v=>fmtN(v,0));
}
function csvText(){
  const rows=txRows(rangeOf()).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));
  const q=v=>{v=String(v??'');return/[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const h=[t('th_date'),t('f_start'),t('f_end'),t('th_student'),t('th_dur')+' ('+t('hrs')+')',t('th_rate'),t('th_fee'),t('th_status'),t('th_pay'),t('th_paid'),t('th_paydate'),t('th_loc'),t('f_notes')];
  const body=rows.map(s=>[s.date,s.start,s.end,whoOf(s),(durMin(s)/60).toFixed(2),rateOf(s),+s.fee||0,t('st_'+s.status),payShown(s)?t('pay_'+payState(s)):'',+s.paid||0,s.paidDate||'',s.location||'',s.notes||'']);
  return'﻿'+[h,...body].map(r=>r.map(q).join(',')).join('\r\n');
}
async function copyText(txt){try{await navigator.clipboard.writeText(txt);toast(t('copied'));return true}catch{return false}}
async function saveFile(name,data,fallbackTxt){
  try{
    const type=/\.csv$/.test(name)?'text/csv;charset=utf-8':'application/json;charset=utf-8';
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.rel='noopener';
    document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
  }catch(e){if(await copyText(fallbackTxt??data))toast(t('dl_fail'))}
}

/* ───────────── settings ───────────── */
function settingsHTML(){
  const S=ST.settings,hours=Array.from({length:25},(_,i)=>i);
  const sel=(k,opts)=>`<select class="inp" data-set="${k}">${opts.map(([v,l])=>`<option value="${v}" ${String(S[k])===String(v)?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
  const subjects=[...new Set([...ST.classes.values()].map(c=>c.subject||c.name).filter(Boolean))];
  return`<div class="page" style="max-width:960px"><div class="ph"><div><h1>${t('settings')}</h1></div></div>
<div class="set-sec"><div><h3>${t('set_lang')}</h3><p>${t('set_lang_p')}</p></div><div class="ctl"><div class="seg" role="group"><button data-act="lang" data-v="th" aria-pressed="${lang()==='th'}">ไทย</button><button data-act="lang" data-v="en" aria-pressed="${lang()==='en'}">English</button></div></div></div>
<div class="set-sec"><div><h3>${t('set_cal')}</h3><p>${t('set_cal_p')}</p></div><div class="ctl">
 <div class="field"><label>${t('set_week')}</label>${sel('weekStart',[[1,WD(1,'long')],[0,WD(0,'long')]])}</div>
 <div class="field"><label>${t('set_hours')}</label>${sel('dayStart',hours.slice(0,24).map(h=>[h,pad(h)+':00']))}<span class="hint">${t('set_hours_h')}</span></div>
 <div class="field"><label>${t('set_defstart')}</label><input class="inp" type="time" data-set="defaultStart" value="${esc(S.defaultStart)}"></div></div></div>
<div class="set-sec"><div><h3>${t('set_defs')}</h3><p>${t('set_defs_p')}</p></div><div class="ctl"><div class="r2" style="width:100%;max-width:420px"><div class="field"><label>${t('set_defdur')}</label><input class="inp num" type="number" min="15" step="15" data-set="defaultDuration" value="${+S.defaultDuration||60}"></div><div class="field"><label>${t('set_defrate')}</label><div class="money"><input class="inp num" type="number" min="0" step="50" data-set="defaultRate" value="${+S.defaultRate||0}"></div></div></div></div></div>
<div class="set-sec"><div><h3>${t('set_color')}</h3><p>${t('set_color_p')}</p></div><div class="ctl">
 <div class="seg" role="group">${['student','session'].map(x=>`<button data-act="cmode" data-v="${x}" aria-pressed="${S.colorMode===x}">${t('cm_'+x)}</button>`).join('')}</div>
 ${S.colorMode==='session'?`<span class="lbl">${t('set_labels')}</span><div class="lbl-grid">${COLORS.map(c=>`<label class="c-${c}"><i class="dot"></i><input class="inp" data-label="${c}" value="${esc(S.colorLabels?.[c]||'')}" placeholder="${t('c_'+c)}"></label>`).join('')}</div>`:''}
${false&&subjects.length?`<span class="lbl">${t('set_subj')}</span>${subjects.map(sb=>`<div class="field" style="width:100%"><span>${esc(sb)}</span>${swatches(subjColor(sb),'subjcolor').replace(/data-act="subjcolor"/g,`data-act="subjcolor" data-s="${esc(sb)}"`)}</div>`).join('')}`:''}</div></div>
<div class="set-sec"><div><h3>${t('set_pay')}</h3><p>${t('set_pay_p')}</p></div><div class="ctl"><div class="r2" style="width:100%;max-width:520px"><div class="field"><label for="s-pp">${t('set_pp')}</label><input id="s-pp" class="inp num" inputmode="numeric" autocomplete="off" data-set="promptpay" value="${esc(S.promptpay||'')}" placeholder="${esc(t('ph_pp'))}"></div><div class="field"><label for="s-pn">${t('set_payname')}</label><input id="s-pn" class="inp" data-set="payName" value="${esc(S.payName||'')}" placeholder="${esc(t('ph_payname'))}"></div></div></div></div>
<div class="set-sec"><div><h3>${t('set_income')}</h3><p>${t('set_income_p')}</p></div><div class="ctl"><label class="switch"><input type="checkbox" data-set="countNoShow" ${S.countNoShow?'checked':''}>${t('set_noshow')}</label><label class="switch"><input type="checkbox" data-set="autoSettle" ${S.autoSettle!==false?'checked':''}>${t('set_auto')}</label></div></div>
${P.mode==='cloud'&&P.user&&!P.user.is_anonymous&&P.user.email?`<div class="set-sec"><div><h3>${t('acct')}</h3><p>${t('acct_p')}</p></div><div class="ctl"><div class="inline">${ic('user',16)}<b>${esc(P.user.email||'')}</b></div><button class="btn" data-act="signout">${t('signout')}</button></div></div>`:''}
${P.mode==='cloud'&&P.user&&P.user.code?`<div class="set-sec"><div><h3>${t('cd_set')}</h3><p>${t('cd_set_p')}</p></div><div class="ctl"><div class="cd-box"><code class="cd-code">${UI.showCode?esc(P.code):'••••-••••-••••-'+esc(String(P.code).slice(-4))}</code><button class="btn sm" data-act="cd-show">${UI.showCode?t('cd_hide'):t('cd_showb')}</button><button class="btn sm" data-act="cd-copy2">${ic('copy',14)} ${t('cd_copy')}</button></div><p class="hint">${t('cd_set_hint')}</p><button class="btn" data-act="cd-forget">${t('cd_forget')}</button></div></div>`:''}
${P.mode==='cloud'&&P.user&&!P.user.code&&(P.user.is_anonymous||!P.user.email)?`<div class="set-sec"><div><h3>${t('acct')}</h3><p>${t('anon_p')}</p></div><div class="ctl"><div class="inline">${ic('user',16)}<b>${t('anon_t')}</b></div><p class="hint">${t('anon_warn')}</p></div></div>`:''}
${P.anonOff?`<div class="set-sec"><div><h3>${t('acct')}</h3><p>${t('anonoff_p')}</p></div><div class="ctl"><p class="hint">${t('anonoff_how')}</p>${P.anonMsg?`<p class="hint">${esc(P.anonMsg)}</p>`:''}</div></div>`:''}
${P.mode==='local'&&!P.anonOff?`<div class="set-sec"><div><h3>${t('demo_t')}</h3><p>${t('demo_p')}</p></div><div class="ctl"><p class="hint">${t('demo_how')}</p></div></div>`:''}
<div class="set-sec"><div><h3>${t('set_data')}</h3><p id="sync-p">${esc(P.mode==='cloud'?t('sync_db'):t('sync_local'))}</p></div><div class="ctl">
 <div class="inline"><button class="btn" data-act="backup">${ic('download',16)} ${t('backup')}</button><button class="btn ghost" data-act="backupcopy">${ic('copy',16)} ${t('copy_backup')}</button></div>
 <label class="btn">${ic('archive',16)} ${t('restore')}<input type="file" accept="application/json,.json" data-act-file="restore" hidden></label>
 <button class="btn" data-act="sample">${t('load_sample')}</button>
 <button class="btn danger" data-act="wipe">${ic('trash',16)} ${t('wipe')}</button><p class="hint">${t('wipe_b')}</p></div></div></div>`;
}

/* ───────────── sample data (user-initiated) ───────────── */
function loadSample(){
  const td=today();begin();
  const mkS=(name,grade,school,color,parent='',rate=400)=>{const o={id:uid('u'),name,grade,school,parent,rate,notes:'',color,archived:false,createdAt:Date.now()};put('students',o);return o};
  const a=mkS('น้องมายด์','ม.3','สาธิตปทุมวัน','blue','คุณแม่ 081-234-5678'),b=mkS('น้องภูมิ','ม.5','เตรียมอุดมศึกษา','purple','',400),c=mkS('น้องแพรว','ป.6','','green','',450),d=mkS('Kevin','Year 10','International school','orange','',700);
  const start=addDays(isoWeekStart(td),-56),until=addDays(isoWeekStart(td),69);
  const mk=(x,days,st,dur,loc)=>{const tpl={studentId:x.id,classId:'',title:'',start:st,end:fromMin(toMin(st)+dur),rate:x.rate,fee:feeFor(x.rate,dur),location:loc,color:x.color,colorSet:false};return createSeries(tpl,{freq:'weekly',interval:1,unit:'week',days,endType:'until',until,start})};
  const groups=[mk(a,[1],'17:00',90,'ออนไลน์'),mk(b,[2,4],'18:00',120,'บ้านนักเรียน'),mk(c,[6],'10:00',60,'ร้านกาแฟใกล้บ้าน'),mk(d,[3],'19:00',90,'ออนไลน์'),mk(a,[5],'16:30',60,'ออนไลน์')];
  const now=nowBKK();
  groups.forEach((l,gi)=>l.forEach((s,i)=>{
    const past=s.date<td||(s.date===td&&toMin(s.end)<=now.min);if(!past)return;
    const u={...ST.sessions.get(s.id),status:'completed',paid:s.fee,paidDate:s.date};
    const age=diffDays(s.date,td);
    if(gi===1&&age<10){u.paid=0;u.paidDate=''}
    if(gi===3&&age<8){u.paid=500}
    if(gi===2&&i===4){u.status='cancelled';u.paid=0;u.paidDate='';u.notes='นักเรียนไปต่างจังหวัด'}
    if(gi===4&&i===5){u.status='noshow';u.paid=0;u.paidDate=''}
    if(gi===0&&age<7){u.paid=0;u.paidDate=''}
    put('sessions',u);
  }));
  commit(t('sample_loaded'));
}

/* ───────────── modal & toast ───────────── */
let MRES=null;
function modal(html){return new Promise(res=>{const w=$('#modal');w.innerHTML=`<div class="mbox" role="dialog" aria-modal="true">${html}</div>`;w.hidden=false;MRES=v=>{w.hidden=true;w.innerHTML='';MRES=null;res(v)};setTimeout(()=>w.querySelector('[autofocus]')?.focus(),20)})}
function askConfirm(title,body,ok,danger){return modal(`<h3>${esc(title)}</h3><p>${esc(body)}</p><div class="mact"><button class="btn" data-m="">${t('cancel')}</button><button class="btn ${danger?'dangerf':'pri'}" data-m="1" autofocus>${esc(ok)}</button></div>`).then(v=>v==='1')}
function askScope(kind,allowOne){
  const opts=['one','future','all'].filter(x=>allowOne||x!=='one');
  return modal(`<h3>${t('sc_'+kind)}</h3><div class="radios" role="radiogroup">${opts.map((x,i)=>`<label class="radio"><input type="radio" name="sc" value="${x}" ${i===0?'checked':''}>${t('sc_'+x)}</label>`).join('')}</div><p>${allowOne?t('sc_note'):t('sc_rule')}</p><div class="mact"><button class="btn" data-m="">${t('cancel')}</button><button class="btn ${kind==='del'?'dangerf':'pri'}" data-m="scope" autofocus>${kind==='del'?t('del'):t('ok')}</button></div>`);
}
function toast(msg,kind='',undoFn=null){
  const box=$('#toasts');while(box.children.length>2)box.firstChild.remove();
  const el=document.createElement('div');el.className='toast '+kind;el.setAttribute('role','status');
  el.innerHTML=`<span>${esc(msg)}</span>${undoFn?`<button>${ic('undo',14)} ${t('undo')}</button>`:''}`;
  if(undoFn)el.querySelector('button').onclick=()=>{el.remove();undoFn()};
  box.appendChild(el);setTimeout(()=>el.classList.add('out'),5600);setTimeout(()=>el.remove(),6000);
}

/* ───────────── events ───────────── */
async function onClick(e){
  const pick=e.target.closest('[data-pick],[data-create]');if(pick){comboChoose(pick);return}
  const a=e.target.closest('[data-act]');
  if(!a){
    const cell=e.target.closest('.mcell');
    if(cell&&!e.target.closest('.mev')&&UI.view==='calendar'&&!DRAG){const st=ST.settings.defaultStart||'16:00';openSession({date:cell.dataset.date,start:st,end:fromMin(toMin(st)+(+ST.settings.defaultDuration||60))})}
    return;
  }
  const act=a.dataset.act,v=a.dataset.v,id=a.dataset.id;
  switch(act){
    case'nav':closePop();if(UI.drawer)closeDrawer();UI.sq='';location.hash=v;break;
    case'today':UI.cursor=today();UI.scroll=null;closePop();render();break;
    case'prev':calMove(-1);break;case'next':calMove(1);break;
    case'calview':UI.cal=v;UI.scroll=null;closePop();render();break;
    case'goday':UI.cursor=a.dataset.date;UI.cal='day';UI.scroll=null;closePop();render();break;
    case'new':{if(UI.drawer)closeDrawer();const d=UI.cal==='month'||!calDays().includes(today())?UI.cursor:today();const n=nowBKK();const st=d===today()?fromMin(Math.min(1380,Math.ceil((n.min+1)/60)*60)):ST.settings.defaultStart;setTimeout(()=>openSession({date:d,start:st,studentId:a.dataset.stu}),a.dataset.stu?280:0);break}
    case'sample':loadSample();break;
    case'lg-resend':UI.login.step='email';sendLink();break;
    case'lg-back':UI.login={step:'email',email:UI.login.email};render();setTimeout(()=>$('#lg-email')?.focus(),30);break;
    case'signout':signOut();break;
    case'cd-new':UI.login={step:'new',code:newCode(),ok:false};render();break;
    case'cd-join':UI.login={step:'join'};render();setTimeout(()=>$('#cd-in')?.focus(),30);break;
    case'cd-back':UI.login={step:'start'};render();break;
    case'cd-copy':copyText(UI.login.code);break;
    case'cd-copy2':copyText(P.code);break;
    case'cd-show':UI.showCode=!UI.showCode;render();break;
    case'cd-start':if(UI.login&&UI.login.ok)useCode(UI.login.code,false);break;
    case'cd-forget':forgetCode();break;
    case'cd-emptyswitch':forgetCode().then(()=>{UI.login={step:'join'};render()});break;
    case'retry':if(P.user)loadCloud();else if(LOGIN_MODE==='anonymous')startAnon();break;
    case'migrate':{const o=P.stash||{};begin();COLLS.forEach(c=>(o[c]||[]).forEach(x=>x&&x.id&&put(c,x)));commit(t('imported'));lsSet(null);P.stash=null;break}
    case'migdismiss':UI.migDismissed=true;render();break;
    case'pclose':closePop();break;
    case'pstatus':setStatus(UI.pop,v);break;
    case'ppaid':markPaid(UI.pop);break;
    case'pedit':openSession({id:UI.pop});break;
    case'pdup':openSession({id:UI.pop,dup:true});break;
    case'pdel':deleteSession(UI.pop);break;
    case'dclose':closeDrawer();break;
    case'fsave':saveSession();break;
    case'fdel':deleteSession(F.origId);break;
    case'fdup':{const oid=F.origId;closeDrawer();setTimeout(()=>openSession({id:oid,dup:true}),280);break}
    case'fkind':{const s=F.s,m=v==='1'?'trial':v==='2'?'group':'one',cur=F.mode;if(m===cur)break;
      if(cur==='group'){s.groupId='';s.att=[];F.origAtt=[];s.title=''}
      if(cur==='trial')s.trial=false;
      if(m==='trial'){if(s.studentId&&!s.title)s.title=stuName(s.studentId);s.studentId='';s.trial=true;s.rate=0;s.paid=0;s.paidDate=''}
      else if(m==='group'){s.studentId='';s.title='';s.groupId='';s.att=[];F.origAtt=[]}
      else{const nm=(s.title||'').trim(),hit=nm&&[...ST.students.values()].find(x=>norm(x.name)===norm(nm));if(hit){s.studentId=hit.id;s.title=''}s.rate=stuRate(s.studentId)||+ST.settings.defaultRate||0}
      F.mode=m;s.colorSet=false;reFee(s);renderSessionForm();if(m==='group')setTimeout(()=>$('[data-combo-input="group"]')?.focus(),30);break}
    case'fatt':{const a=(F.s.att||[]).find(x=>x.sid===id);if(a){a.here=a.here===false;reFee(F.s);renderSessionForm()}break}
    case'fattdel':{F.s.att=(F.s.att||[]).filter(x=>x.sid!==id);reFee(F.s);renderSessionForm();break}
    case'patt':toggleAtt(UI.pop,id);break;
    case'bill':{const k=a.dataset.k;if(UI.drawer)closeDrawer();setTimeout(()=>openBill(k,id),UI.drawer?0:0);break}
    case'bill-tog':{const b=UI.bill,k=a.dataset.k,i=b.sel.findIndex(x=>x.k===k&&x.id===id);if(i>=0)b.sel.splice(i,1);else b.sel.push({k,id});renderBill();break}
    case'bill-clear':UI.bill.sel=[];renderBill();break;
    case'bill-all':{const b=UI.bill;for(const x of ST.students.values())if(!x.archived&&!b.sel.some(y=>y.k==='s'&&y.id===x.id))b.sel.push({k:'s',id:x.id});renderBill();break}
    case'bill-m':UI.bill.month=addMonths(UI.bill.month,+a.dataset.v);renderBill();break;
    case'bill-save':billSave();break;
    case'bill-share':billShare();break;
    case'bill-copy':billCopy();break;
    case'bill-text':billText();break;
    case'grp-new':openGroupForm(null);break;
    case'grp-open':openGroupForm(id);break;
    case'grp-save':saveGroup();break;
    case'gfdel':{readGF();GF.members=GF.members.filter(m=>m.sid!==id);renderGroupForm();break}
    case'gcolor':readGF();GF.color=a.dataset.c;renderGroupForm();break;
    case'grp-del':{const g=grp(GF?.id);if(!g)break;if(!await askConfirm(t('grp_del'),t('grp_del_b'),t('del'),true))break;begin();del('groups',g.id);closeDrawer();commit(t('deleted'));break}
    case'grp-arch':{const g=grp(GF?.id);if(!g)break;begin();put('groups',{...clone(g),archived:!g.archived});closeDrawer();commit(t('saved'));break}
    case'grp-sess':{readGF();const gid=GF?.id;if(!gid)break;closeDrawer();setTimeout(()=>openSession({date:today(),start:ST.settings.defaultStart||'16:00',groupId:gid}),280);break}
    case'fstatus':F.s.status=v;$$('[data-act="fstatus"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));break;
    case'fpaidfull':F.s.paid=+F.s.fee||0;if(!F.s.paidDate)F.s.paidDate=today();$('[data-f="paid"]').value=F.s.paid;$('[data-f="paidDate"]').value=F.s.paidDate;updSum();break;
    case'fcolor':if(a.dataset.c==='auto'){F.s.colorSet=false}else{F.s.colorSet=true;F.s.color=a.dataset.c}renderSessionForm();break;
    case'fday':{const d=+a.dataset.d,ds=new Set(F.rule.days||[]);ds.has(d)?ds.delete(d):ds.add(d);if(!ds.size)ds.add(dow(F.s.date));F.rule.days=[...ds].sort();renderRepeat();break}
    case'fquick':{if(stu(id)){lastPick=Date.now();COMBO.student.pick(id)}break}
    case'sess-edit':openSession({id});break;
    case'stu-new':openStudentForm(null);break;
    case'stu-open':openStuDetail(id);break;
    case'stu-edit':openStudentForm(UI.stuId);break;
    case'stu-save':saveStudent();break;
    case'scolor':SF.color=a.dataset.c;$('#s-sw').innerHTML=swatches(SF.color,'scolor');break;
    case'stu-mprev':UI.stuMonth=addMonths(UI.stuMonth,-1);renderStuDetail();break;
    case'stu-mnext':UI.stuMonth=addMonths(UI.stuMonth,1);renderStuDetail();break;
    case'stu-arch':{const x=clone(stu(UI.stuId));x.archived=!x.archived;begin();put('students',x);commit(t('saved'));break}
    case'stu-del':{const x=stu(UI.stuId);if(!x)break;if(!await askConfirm(t('del_stu'),t('del_stu_b'),t('del'),true))break;begin();del('students',x.id);for(const g of ST.groups.values())if((g.members||[]).some(m=>m.sid===x.id)){const ng={...clone(g),members:g.members.filter(m=>m.sid!==x.id)};put('groups',ng);syncGroup(ng,today())}closeDrawer();commit(t('deleted'));break}
    case'stu-payall':{const l=allSessions().filter(s=>s.studentId===UI.stuId&&isEarned(s)&&(+s.fee||0)>(+s.paid||0));begin();l.forEach(s=>put('sessions',{...clone(s),paid:+s.fee||0,paidDate:today()}));commit(t('paid_all_done',l.length));break}
    case'cls-new':{const sid=a.dataset.stu;if(UI.drawer)closeDrawer();setTimeout(()=>openClassForm(null,sid),sid?280:0);break}
    case'cls-open':{if(UI.drawer)closeDrawer();setTimeout(()=>openClassForm(id),UI.view==='classes'?0:280);break}
    case'cls-save':saveClass();break;
    case'ccolor':CF.color=a.dataset.c;$('#c-sw').innerHTML=swatches(CF.color,'ccolor');break;
    case'cls-arch':{const c=clone(cls(CF.id));c.archived=!c.archived;begin();put('classes',c);closeDrawer();commit(t('saved'));break}
    case'cls-del':{if(!await askConfirm(t('del_cls'),t('del_cls_b'),t('del'),true))break;begin();del('classes',CF.id);closeDrawer();commit(t('deleted'));break}
    case'rng':UI.rng=v;UI.tlim=80;UI.gran='auto';render();break;
    case'gran':UI.gran=v;render();break;
    case'sort':{const k=a.dataset.k;UI.sort=UI.sort.k===k?{k,dir:-UI.sort.dir}:{k,dir:k==='date'||k==='fee'||k==='dur'?-1:1};render();break}
    case'more':UI.tlim+=200;render();break;
    case'csv':{const txt=csvText();saveFile(`tutor-income-${rangeOf().join('_')}.csv`,txt);break}
    case'csvcopy':copyText(csvText());break;
    case'backup':{const txt=JSON.stringify(dump(),null,1);saveFile(`tutor-calendar-backup-${today()}.json`,txt);break}
    case'backupcopy':copyText(JSON.stringify(dump()));break;
    case'lang':setSetting('lang',v);break;
    case'cmode':setSetting('colorMode',v);break;
    case'subjcolor':setSetting('subjectColors',{...(ST.settings.subjectColors||{}),[a.dataset.s]:a.dataset.c});break;
    case'wipe':{if(!await askConfirm(t('wipe'),t('wipe_b'),t('wipe'),true))break;begin();COLLS.forEach(c=>[...ST[c].keys()].forEach(k=>del(c,k)));commit(t('deleted'));break}
  }
}
function onInput(e){
  const el=e.target;
  if(el.dataset.comboInput){if(e.type==='input')comboOpen(el.dataset.comboInput,el.value);return}
  if(el.closest('#sform')){onFormInput(e);return}
  const q=el.dataset.q;
  if(q){
    if(q==='arch'){UI.arch=el.checked;render();return}
    if(q==='tst'||q==='tpay'||q==='from'||q==='to'){if(e.type==='change'){UI[q]=el.value;UI.tlim=80;render()}return}
    UI[q]=el.value;
    clearTimeout(onInput.tm);onInput.tm=setTimeout(()=>{const pos=el.selectionStart;render();const n=$(`[data-q="${q}"]`);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch{}}},180);
    return;
  }
  if(el.id==='cd-ok'&&UI.login){UI.login.ok=el.checked;const b=$('[data-act="cd-start"]');if(b)b.disabled=!el.checked;return}
  const s=el.dataset.set;
  if(s&&e.type==='change'){
    let v=el.type==='checkbox'?el.checked:el.value;
    if(['weekStart','dayStart','dayEnd','defaultDuration','defaultFee','defaultRate'].includes(s))v=+v||0;
    if(s==='promptpay'){v=String(v).replace(/\D/g,'');if(v&&!ppOK(v)){toast(t('err_pp'),'bad');return}}
    if(s==='payName')v=String(v).trim();
    if(s==='dayStart'&&v>=+ST.settings.dayEnd)ST.settings={...ST.settings,dayEnd:Math.min(24,v+1)};
    if(s==='dayEnd'&&v<=+ST.settings.dayStart)ST.settings={...ST.settings,dayStart:Math.max(0,v-1)};
    setSetting(s,v);return;
  }
  const lb=el.dataset.label;
  if(lb&&e.type==='change'){setSetting('colorLabels',{...(ST.settings.colorLabels||{}),[lb]:el.value.trim()});return}
  if(el.dataset.actFile==='restore'&&e.type==='change'){
    const f=el.files&&el.files[0];if(!f)return;
    f.text().then(txt=>{const o=JSON.parse(txt);if(!o||!COLLS.some(c=>Array.isArray(o[c])))throw 0;begin();COLLS.forEach(c=>(o[c]||[]).forEach(x=>x&&typeof x.id==='string'&&put(c,x)));commit(t('imported'))}).catch(()=>toast(t('bad_file'),'bad'));
    el.value='';
  }
}
function onFocusIn(e){const n=e.target.dataset.comboInput;if(n)comboOpen(n,'')}
function onFocusOut(e){
  const n=e.target.dataset.comboInput;if(!n)return;
  const v=e.target.value.trim();
  const fo=F||GF;setTimeout(()=>{if(Date.now()-lastPick<600||!fo||(F||GF)!==fo)return;const box=$(`[data-combo="${n}"]`);if(!box||!box.isConnected||box.contains(document.activeElement))return;comboClose(n);COMBO[n]?.blur(v)},150);
}
function onKey(e){
  const tag=(e.target.tagName||'').toLowerCase(),typing=tag==='input'||tag==='textarea'||tag==='select'||e.target.isContentEditable;
  if(e.target.dataset.comboInput){comboKey(e);if(e.defaultPrevented)return}
  if(e.key==='Escape'){if(MRES){MRES(null);return}if(UI.pop){closePop();return}if(UI.drawer){closeDrawer();return}}
  if(MRES){if(e.key==='Enter'&&!typing&&tag!=='button'){const b=$('#modal [data-m="scope"],#modal [data-m="1"]');b&&b.click()}return}
  if((e.metaKey||e.ctrlKey)&&e.key==='Enter'&&UI.drawer){e.preventDefault();const b=$('#drawer .dr-f .btn.pri');b&&b.click();return}
  if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'&&!typing){e.preventDefault();undoLast();return}
  if(typing||e.metaKey||e.ctrlKey||e.altKey||UI.drawer||P.auth==='out'||P.auth==='checking')return;
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('.ev,.mev')){e.preventDefault();openPop(e.target.dataset.id,e.target);return}
  if(UI.view!=='calendar')return;
  const k=e.key.toLowerCase();
  if(k==='n'){e.preventDefault();$('[data-act="new"]')?.click()}
  else if(k==='t'){UI.cursor=today();UI.scroll=null;render()}
  else if(k==='arrowleft')calMove(-1);else if(k==='arrowright')calMove(1);
  else if(k==='d'||k==='w'||k==='m'){UI.cal={d:'day',w:'week',m:'month'}[k];UI.scroll=null;render()}
}

/* ───────────── boot ───────────── */
function boot(){
  routeFromHash();initAuth();render();
  const root=document.body;
  root.addEventListener('click',onClick);
  root.addEventListener('input',onInput);root.addEventListener('change',onInput);
  root.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='jform')joinCode();else if(e.target.id==='lform')sendLink();else if(e.target.id==='cform')verifyCode();else if(e.target.id==='sform')saveSession();else if(e.target.id==='stuform')saveStudent();else if(e.target.id==='clsform')saveClass()});
  root.addEventListener('focusin',onFocusIn);root.addEventListener('focusout',onFocusOut);
  $('#main').addEventListener('pointerdown',onPointerDown);
  document.addEventListener('pointerdown',e=>{if(UI.pop&&!e.target.closest('#pop,.ev,.mev,#modal'))closePop()},true);
  document.addEventListener('pointerdown',e=>{if(e.target.closest('.combo-list'))e.preventDefault()});
  $('#modal').addEventListener('click',e=>{if(!MRES)return;const b=e.target.closest('[data-m]');if(b){let v=b.dataset.m;if(v==='scope')v=$('#modal input[name=sc]:checked')?.value||null;MRES(v||null)}else if(e.target.id==='modal')MRES(null)});
  $('#scrim').addEventListener('click',closeDrawer);
  addEventListener('keydown',onKey);
  addEventListener('hashchange',()=>{if(/access_token|error_description/.test(location.hash))return;routeFromHash();UI.sq='';render();$('#main').scrollTop=0});
  let rw=innerWidth;addEventListener('resize',()=>{if((rw<600)!==(innerWidth<600)){UI.hh=innerWidth<600?48:52;rw=innerWidth;render()}});
  setInterval(()=>{const ch=!DRAG&&!MRES&&P.ready!==false&&autoSettle();if((UI.view==='calendar'||ch)&&!DRAG&&!UI.drawer&&!UI.pop&&!MRES)render()},60000);
  setInterval(()=>{if(P.user&&P.user.code&&P.ready&&document.visibilityState==='visible'&&!Q.pending.size&&!DRAG&&!UI.drawer&&Date.now()-P.lastFetch>55000)loadCloud(true)},60000);
  addEventListener('online',()=>{P.offline=false;if(P.user){if(!P.ready)loadCloud(true);scheduleFlush(0)}renderSync()});
  addEventListener('offline',()=>{if(P.user){P.offline=true;renderSync()}});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&P.user&&P.ready&&Date.now()-P.lastFetch>60000)loadCloud(true)});
  addEventListener('beforeunload',e=>{if(P.user&&Q.pending.size){savePending();scheduleFlush(0)}});
}
boot();
}
