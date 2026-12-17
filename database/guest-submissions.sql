-- Run in the dedicated, host-owned Supabase project before deploying the forms.
begin;

create table if not exists public.sa_guest_rsvps (
  id uuid primary key,
  name text not null check (char_length(trim(name)) between 1 and 80),
  status text not null check (status in ('yes', 'no')),
  updated_at timestamptz not null default now()
);

create table if not exists public.sa_guest_wishes (
  id uuid primary key,
  name text not null check (char_length(trim(name)) between 1 and 80),
  message text not null check (char_length(trim(message)) between 1 and 500),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists sa_wishes_approved_newest_idx
  on public.sa_guest_wishes (created_at desc) where approved;

create table if not exists public.sa_guest_write_limits (
  source_hash text not null check (length(source_hash) = 64),
  bucket timestamptz not null,
  count integer not null,
  primary key (source_hash, bucket)
);
create index if not exists sa_guest_write_limits_bucket_idx on public.sa_guest_write_limits (bucket);

alter table public.sa_guest_rsvps enable row level security;
alter table public.sa_guest_wishes enable row level security;
alter table public.sa_guest_write_limits enable row level security;

revoke all on public.sa_guest_rsvps, public.sa_guest_wishes, public.sa_guest_write_limits from public, anon, authenticated;
grant select, insert, update on public.sa_guest_rsvps to service_role;
grant select, insert, update on public.sa_guest_wishes to service_role;
grant select, insert, update, delete on public.sa_guest_write_limits to service_role;

create or replace function public.sa_take_guest_write(source_key text)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  window_start timestamptz := date_bin(interval '10 minutes', now(), timestamptz '2020-01-01 00:00:00+00');
  current_count integer;
begin
  delete from public.sa_guest_write_limits where bucket < window_start - interval '1 day';
  insert into public.sa_guest_write_limits as limits (source_hash, bucket, count)
  values (source_key, window_start, 1)
  on conflict (source_hash, bucket)
  do update set count = limits.count + 1
    where limits.count < 20
  returning count into current_count;
  return current_count is not null;
end;
$$;

revoke all on function public.sa_take_guest_write(text) from public, anon, authenticated;
grant execute on function public.sa_take_guest_write(text) to service_role;

commit;
