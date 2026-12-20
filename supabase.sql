-- Run this once in Supabase → SQL Editor → New query.
-- One row per player holding their whole game save.
create table if not exists public.saves (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.saves enable row level security;

-- Let logged-in players reach the table through the Data API
-- (needed when "Grant API access to new tables automatically" is off).
grant select, insert, update, delete on public.saves to authenticated;

-- Players can only see and change their own save.
create policy "read own save"   on public.saves for select using (auth.uid() = user_id);
create policy "insert own save" on public.saves for insert with check (auth.uid() = user_id);
create policy "update own save" on public.saves for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own save" on public.saves for delete using (auth.uid() = user_id);
