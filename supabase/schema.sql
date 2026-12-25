-- SPD registrations schema. Safe to run in Supabase SQL Editor.
create extension if not exists "pgcrypto";

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  whatsapp text not null,
  division text not null,
  motivation text,
  created_at timestamptz not null default now(),
  constraint registrations_full_name_not_blank check (length(btrim(full_name)) > 1),
  constraint registrations_email_not_blank check (length(btrim(email)) > 4),
  constraint registrations_whatsapp_not_blank check (length(btrim(whatsapp)) > 8),
  constraint registrations_division_not_blank check (length(btrim(division)) > 0),
  constraint registrations_motivation_length check (motivation is null or length(motivation) <= 500)
);

create index if not exists registrations_full_name_idx on public.registrations (lower(full_name));
create index if not exists registrations_division_idx on public.registrations (division);
create index if not exists registrations_created_at_idx on public.registrations (created_at desc);

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'registrations_full_name_not_blank') then
    alter table public.registrations add constraint registrations_full_name_not_blank check (length(btrim(full_name)) > 1);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'registrations_email_not_blank') then
    alter table public.registrations add constraint registrations_email_not_blank check (length(btrim(email)) > 4);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'registrations_whatsapp_not_blank') then
    alter table public.registrations add constraint registrations_whatsapp_not_blank check (length(btrim(whatsapp)) > 8);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'registrations_division_not_blank') then
    alter table public.registrations add constraint registrations_division_not_blank check (length(btrim(division)) > 0);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'registrations_motivation_length') then
    alter table public.registrations add constraint registrations_motivation_length check (motivation is null or length(motivation) <= 500);
  end if;
end $$;

alter table public.registrations enable row level security;

drop policy if exists "Anyone can submit a registration" on public.registrations;
create policy "Anyone can submit a registration"
  on public.registrations for insert
  to anon, authenticated
  with check (
    length(btrim(full_name)) > 1
    and length(btrim(email)) > 4
    and length(btrim(whatsapp)) > 8
    and length(btrim(division)) > 0
    and (motivation is null or length(motivation) <= 500)
  );

-- The base table is never readable by public roles. The view is the only public read surface.
revoke all on public.registrations from anon, authenticated;
grant insert on public.registrations to anon, authenticated;

create or replace view public.registration_public as
select id, full_name, division, created_at
from public.registrations;

revoke all on public.registration_public from anon, authenticated;
grant select on public.registration_public to anon, authenticated;

-- Add the base table to Realtime once; dashboard refetches the safe view after each event.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'registrations'
  ) then
    alter publication supabase_realtime add table public.registrations;
  end if;
end $$;
