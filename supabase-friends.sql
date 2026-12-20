-- Lifetown update 2: real friends + gifts.
-- Run this once in Supabase → SQL Editor → New query (after supabase.sql).

-- Public-ish character card: only you and people you're connected with can read it.
create table if not exists public.profiles (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  name       text,
  avatar     jsonb,
  updated_at timestamptz not null default now()
);
-- Private contact info used only for "find a friend". Nobody else can read it.
create table if not exists public.contacts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email   text,
  phone   text
);
create table if not exists public.friendships (
  id         bigint generated always as identity primary key,
  requester  uuid not null references auth.users (id) on delete cascade,
  addressee  uuid not null references auth.users (id) on delete cascade,
  status     text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  unique (requester, addressee),
  check (requester <> addressee)
);
create table if not exists public.gifts (
  id         bigint generated always as identity primary key,
  from_id    uuid not null references auth.users (id) on delete cascade,
  to_id      uuid not null references auth.users (id) on delete cascade,
  amount     integer not null check (amount between 1 and 1000000),
  note       text check (char_length(note) <= 140),
  claimed    boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles    enable row level security;
alter table public.contacts    enable row level security;
alter table public.friendships enable row level security;
alter table public.gifts       enable row level security;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.contacts to authenticated;
grant select, insert, delete on public.friendships to authenticated;
grant update (status) on public.friendships to authenticated;
grant select, insert on public.gifts to authenticated;
grant update (claimed) on public.gifts to authenticated;

-- profiles
create policy "profiles: read self or connections" on public.profiles for select using (
  user_id = auth.uid() or exists (
    select 1 from public.friendships f
    where (f.requester = auth.uid() and f.addressee = profiles.user_id)
       or (f.addressee = auth.uid() and f.requester = profiles.user_id)));
create policy "profiles: insert own" on public.profiles for insert with check (user_id = auth.uid());
create policy "profiles: update own" on public.profiles for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- contacts (owner only)
create policy "contacts: read own"   on public.contacts for select using (user_id = auth.uid());
create policy "contacts: insert own" on public.contacts for insert with check (user_id = auth.uid());
create policy "contacts: update own" on public.contacts for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- friendships
create policy "friendships: read mine" on public.friendships for select using (auth.uid() in (requester, addressee));
create policy "friendships: request"   on public.friendships for insert with check (requester = auth.uid() and status = 'pending');
create policy "friendships: accept"    on public.friendships for update using (addressee = auth.uid()) with check (addressee = auth.uid() and status = 'accepted');
create policy "friendships: remove"    on public.friendships for delete using (auth.uid() in (requester, addressee));

-- gifts (only between accepted friends)
create policy "gifts: read mine" on public.gifts for select using (auth.uid() in (from_id, to_id));
create policy "gifts: send" on public.gifts for insert with check (
  from_id = auth.uid() and claimed = false and exists (
    select 1 from public.friendships f where f.status = 'accepted'
      and ((f.requester = from_id and f.addressee = to_id) or (f.requester = to_id and f.addressee = from_id))));
create policy "gifts: claim" on public.gifts for update using (to_id = auth.uid()) with check (to_id = auth.uid() and claimed = true);

-- Find a player by exact email or phone. Returns only their character card, never their contact info.
create or replace function public.find_player(q text)
returns table (user_id uuid, name text, avatar jsonb)
language sql stable security definer set search_path = public as $$
  select p.user_id, p.name, p.avatar
  from public.contacts c join public.profiles p on p.user_id = c.user_id
  where c.user_id <> auth.uid() and (
    (position('@' in q) > 0 and lower(c.email) = lower(trim(q)))
    or (position('@' in q) = 0 and length(regexp_replace(q, '\D', '', 'g')) >= 7
        and right(c.phone, 10) = right(regexp_replace(q, '\D', '', 'g'), 10)))
  limit 1;
$$;
revoke all on function public.find_player(text) from public, anon;
grant execute on function public.find_player(text) to authenticated;
