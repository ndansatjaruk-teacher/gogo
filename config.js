/* ใส่ค่าจาก Supabase ตรงนี้ (ดูขั้นตอนใน README.md)
   Supabase → Project Settings → API → Project URL และ anon public key
   ค่า anon key เปิดเผยได้ ข้อมูลถูกป้องกันด้วย Row Level Security ใน schema.sql
   ถ้าเว้นว่างไว้ เว็บจะทำงานแบบ "โหมดทดลอง" เก็บข้อมูลในเบราว์เซอร์เครื่องนี้เท่านั้น */
window.TUTOR_CONFIG = {
  supabaseUrl: 'https://qbuazhslhcywuzwpnyic.supabase.co',      // เช่น 'https://abcdefghijkl.supabase.co'
  supabaseAnonKey: 'sb_publishable_HIq0mvXJXg2YWE2DawMkdQ_7V4zCJFT',  // เช่น 'eyJhbGciOi...'
  loginMode: 'code'  // 'code' = ใช้รหัสส่วนตัว ไม่ต้องใช้อีเมล · 'anonymous' = ผูกกับเบราว์เซอร์ · 'email' = ล็อกอินด้วยอีเมล
};
