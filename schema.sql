-- Tutor Calendar · ตารางฐานข้อมูลสำหรับ Supabase
-- วิธีใช้: Supabase → SQL Editor → New query → วางทั้งไฟล์นี้ → Run
-- รันซ้ำได้ ไม่ทำให้ข้อมูลเดิมหาย

create table if not exists public.items (
  user_id    uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  coll       text        not null check (coll in ('students','classes','sessions','series','settings')),
  id         text        not null,
  data       jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, coll, id)
);

-- แต่ละคนเห็นและแก้ได้เฉพาะข้อมูลของตัวเอง
alter table public.items enable row level security;

drop policy if exists "items_select_own" on public.items;
drop policy if exists "items_insert_own" on public.items;
drop policy if exists "items_update_own" on public.items;
drop policy if exists "items_delete_own" on public.items;

create policy "items_select_own" on public.items for select to authenticated using (auth.uid() = user_id);
create policy "items_insert_own" on public.items for insert to authenticated with check (auth.uid() = user_id);
create policy "items_update_own" on public.items for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "items_delete_own" on public.items for delete to authenticated using (auth.uid() = user_id);

-- สิทธิ์ให้เว็บอ่าน/เขียนตารางได้ (โปรเจกต์ Supabase ใหม่ไม่ได้ให้สิทธิ์นี้อัตโนมัติ)
grant select, insert, update, delete on public.items to authenticated;

-- ให้หลายเครื่องเห็นการเปลี่ยนแปลงทันที (realtime)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'items'
  ) then
    alter publication supabase_realtime add table public.items;
  end if;
end $$;

-- ─────────────────────────────────────────────────────────────
-- โหมด "รหัสส่วนตัว" (ไม่ต้องล็อกอินอีเมล) · ตาราง tc_items
-- เว็บส่งค่า hash ของรหัสส่วนตัวมาใน header x-tc-ws
-- กฎด้านล่างให้เห็นและแก้ได้เฉพาะแถวที่ ws ตรงกับ header นั้น
-- ─────────────────────────────────────────────────────────────
create table if not exists public.tc_items (
  ws         text        not null check (length(ws) = 64),
  coll       text        not null check (coll in ('students','classes','sessions','series','settings')),
  id         text        not null,
  data       jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (ws, coll, id)
);

create or replace function public.tc_ws() returns text
language sql stable
as $$
  select coalesce(nullif(current_setting('request.headers', true), '')::json ->> 'x-tc-ws', '')
$$;

alter table public.tc_items enable row level security;

drop policy if exists "tc_items_by_code" on public.tc_items;
create policy "tc_items_by_code" on public.tc_items for all to anon, authenticated
  using (length(public.tc_ws()) = 64 and ws = public.tc_ws())
  with check (length(public.tc_ws()) = 64 and ws = public.tc_ws());

grant select, insert, update, delete on public.tc_items to anon, authenticated;
grant execute on function public.tc_ws() to anon, authenticated;
