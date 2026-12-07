-- Events CMS for somestrangers.org (Repo 1)
-- Run this in the Supabase SQL editor once.

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  description text,
  location text not null check (char_length(location) between 1 and 200),
  starts_at timestamptz not null,
  ends_at timestamptz,
  url text,
  image_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.events enable row level security;

-- Supabase no longer auto-grants Data API access to new public tables
-- (change effective 2026-10-30), so grant explicitly. Postgres checks
-- grants before RLS, so without this every query returns 42501.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.events to anon;

-- The site is password-gated at the app layer; Supabase only has the
-- publishable key, so anon needs read/write access to these rows.
drop policy if exists "events_select" on public.events;
create policy "events_select" on public.events
  for select using (true);

drop policy if exists "events_insert" on public.events;
create policy "events_insert" on public.events
  for insert with check (true);

drop policy if exists "events_update" on public.events;
create policy "events_update" on public.events
  for update using (true) with check (true);

drop policy if exists "events_delete" on public.events;
create policy "events_delete" on public.events
  for delete using (true);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists events_touch_updated_at on public.events;
create trigger events_touch_updated_at
  before update on public.events
  for each row execute function public.touch_updated_at();

-- Public image uploads from the admin
insert into storage.buckets (id, name, public)
values ('event-images', 'event-images', true)
on conflict (id) do nothing;

drop policy if exists "event_images_select" on storage.objects;
create policy "event_images_select" on storage.objects
  for select using (bucket_id = 'event-images');

drop policy if exists "event_images_insert" on storage.objects;
create policy "event_images_insert" on storage.objects
  for insert with check (bucket_id = 'event-images');

drop policy if exists "event_images_delete" on storage.objects;
create policy "event_images_delete" on storage.objects
  for delete using (bucket_id = 'event-images');

-- Seed with the current demo line-up (skipped if events already exist)
insert into public.events (name, description, location, starts_at, image_url)
select v.name, v.description, v.location, v.starts_at::timestamptz, v.image_url
from (values
  ('Tarkwa Bay Sunset', 'Golden hour by the water — bring a blanket.', 'Tarkwa Bay, Lagos', '2026-12-11T17:00:00+01:00', 'https://picsum.photos/seed/tarkwa/400/400'),
  ('Strangers Brunch', 'Pastries, coffee, and names you will not forget.', 'Victoria Island', '2026-12-18T11:00:00+01:00', 'https://picsum.photos/seed/brunch/400/400'),
  ('Beach Volleyball', 'Casual games, no experience needed.', 'Elegushi Beach', '2026-12-24T16:00:00+01:00', 'https://picsum.photos/seed/volley/400/400'),
  ('NYE Bonfire', 'Ring in the new year around the fire.', 'Tarkwa Bay, Lagos', '2026-12-31T20:00:00+01:00', 'https://picsum.photos/seed/bonfire/400/400'),
  ('First Meetup 2027', 'First hangout of the year — everyone is welcome.', 'Lekki Phase 1', '2027-01-04T17:00:00+01:00', 'https://picsum.photos/seed/meetup/400/400'),
  ('Photo Walk', 'Wander the city and shoot what catches your eye.', 'Onikan Heritage', '2027-01-10T10:00:00+01:00', 'https://picsum.photos/seed/photowalk/400/400'),
  ('Sunrise Yoga', 'Start the day slow, together.', 'Ikoyi Shoreline', '2027-01-17T06:30:00+01:00', 'https://picsum.photos/seed/yoga/400/400'),
  ('Open Mic Night', 'Sing, recite, or just cheer people on.', 'Yaba Creative Hub', '2027-01-24T19:00:00+01:00', 'https://picsum.photos/seed/openmic/400/400')
) as v(name, description, location, starts_at, image_url)
where not exists (select 1 from public.events);
