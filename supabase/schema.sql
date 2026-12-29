-- BZ Education Vite + Supabase schema setup
-- Run in the Supabase SQL Editor only after reviewing this script.
-- This script is additive/idempotent: it does not drop tables or application data.
-- It intentionally does not seed workshops because the previous 12 Dec 2026 date has passed.

begin;

create extension if not exists pgcrypto;

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles p
    where p.id = auth.uid()
      and p.is_active = true
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles p
    where p.id = auth.uid()
      and p.is_active = true
      and p.role = 'super_admin'
  );
$$;

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'admin' check (role in ('super_admin', 'admin', 'adviser')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null unique,
  service_type text not null check (service_type in ('admission-assistance', 'assignment-support', 'examination-arrangements', 'workshops-events', 'student-support', 'other')),
  full_name text not null,
  email text not null,
  phone text not null,
  details jsonb default '{}'::jsonb,
  document_path text,
  status text not null default 'Pending' check (status in ('Pending', 'Under Review', 'Approved', 'Completed', 'Rejected')),
  admin_notes text,
  assigned_to uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admission_requests (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null unique,
  full_name text not null,
  email text not null,
  phone text not null,
  program_subject text not null,
  message text not null,
  document_path text,
  status text not null default 'Pending' check (status in ('Pending', 'Under Review', 'Approved', 'Completed', 'Rejected')),
  admin_notes text,
  assigned_to uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assignment_requests (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null unique,
  full_name text not null,
  email text not null,
  phone text not null,
  subject text not null,
  topic text not null,
  deadline date,
  help_type text not null check (help_type in ('Tutoring', 'Feedback', 'Proofreading', 'Concept Explanation')),
  message text not null,
  document_path text,
  status text not null default 'Pending' check (status in ('Pending', 'Under Review', 'Approved', 'In Progress', 'Completed', 'Rejected')),
  admin_notes text,
  assigned_to uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.examination_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null unique,
  full_name text not null,
  email text not null,
  phone text not null,
  exam_details text not null,
  preferred_date text,
  coordination_type text default 'Standard Candidate Coordination',
  special_accommodations text,
  message text,
  document_path text,
  status text not null default 'Pending' check (status in ('Pending', 'Under Review', 'Approved', 'Completed', 'Rejected')),
  admin_notes text,
  assigned_to uuid references public.admin_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.exam_schedules (
  id uuid primary key default gen_random_uuid(),
  schedule_code text not null unique,
  exam_title text not null,
  awarding_body text not null,
  registration_deadline date not null,
  exam_window text not null,
  venue_type text not null,
  status text not null default 'Upcoming' check (status in ('Upcoming', 'Active', 'Archived')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workshops (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  tag text,
  date_label text not null,
  scheduled_at timestamptz,
  time_slot text not null,
  format text not null default 'Online Mode',
  location text not null,
  capacity integer not null default 30 check (capacity > 0),
  registered_count integer not null default 0 check (registered_count >= 0),
  status text not null default 'Published' check (status in ('Published', 'Draft', 'Archived')),
  is_published boolean not null default true,
  registration_open boolean not null default true,
  description text,
  full_details text,
  agenda jsonb default '[]'::jsonb,
  image_url text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.workshops add column if not exists image_url text default '';
alter table public.workshops add column if not exists registration_open boolean not null default true;

create table if not exists public.workshop_registrations (
  id uuid primary key default gen_random_uuid(),
  ticket_code text not null unique,
  workshop_id uuid not null references public.workshops(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text not null,
  status text not null default 'Confirmed' check (status in ('Confirmed', 'Waitlisted', 'Cancelled')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  tag text not null,
  publication_date date not null default current_date,
  summary text not null,
  content text not null,
  image_url text default '',
  is_published boolean not null default true,
  status text not null default 'Published' check (status in ('Published', 'Draft', 'Archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.announcements add column if not exists image_url text default '';

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null unique,
  full_name text not null,
  email text not null,
  phone text not null,
  subject text not null,
  message text not null,
  status text not null default 'Pending' check (status in ('Pending', 'Read', 'Replied', 'Archived')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id text primary key default 'default_config',
  site_name text not null default 'BZ Education',
  tagline text not null default 'Your Pathway to Achievement.',
  office_hours text default '',
  address text default '',
  email text default '',
  phone text default '03459364951',
  whatsapp_number text default '03459364951',
  whatsapp_country_code text default '92',
  whatsapp_community_url text default 'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  facebook_url text default 'https://www.facebook.com/share/1L28BhZsWq/',
  youtube_url text default 'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0',
  whatsapp_prefilled_message text default '',
  enable_whatsapp_contact boolean default true,
  enable_whatsapp_community boolean default true,
  enable_facebook boolean default true,
  enable_youtube boolean default true,
  enable_email boolean default true,
  allow_public_inquiries boolean default true,
  hero_heading text default '',
  hero_subheading text default '',
  hero_primary_cta text default '',
  hero_secondary_cta text default '',
  hero_image_url text default '',
  about_heading text default '',
  about_description text default '',
  about_mission text default '',
  about_image_url text default '',
  admission_summary text default '',
  assignment_summary text default '',
  examination_summary text default '',
  footer_tagline text default '',
  footer_copyright text default '',
  faqs jsonb default '[]'::jsonb,
  services_catalog jsonb default '[]'::jsonb,
  banner_enabled boolean default false,
  banner_text text default '',
  banner_link text default '/contact',
  meta_title_template text default '',
  default_meta_description text default '',
  meta_keywords text default '',
  canonical_base_url text default '',
  og_title text default '',
  og_description text default '',
  og_image text default '',
  allow_indexation boolean default true,
  google_search_console_tag text default '',
  updated_at timestamptz not null default now()
);

alter table public.site_settings add column if not exists hero_image_url text default '';
alter table public.site_settings add column if not exists about_heading text default '';
alter table public.site_settings add column if not exists about_description text default '';
alter table public.site_settings add column if not exists about_image_url text default '';
alter table public.site_settings add column if not exists admission_summary text default '';
alter table public.site_settings add column if not exists assignment_summary text default '';
alter table public.site_settings add column if not exists examination_summary text default '';
alter table public.site_settings add column if not exists footer_tagline text default '';
alter table public.site_settings add column if not exists footer_copyright text default '';
alter table public.site_settings add column if not exists faqs jsonb default '[]'::jsonb;
alter table public.site_settings add column if not exists services_catalog jsonb default '[]'::jsonb;
alter table public.site_settings add column if not exists whatsapp_community_url text default 'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT';
alter table public.site_settings add column if not exists facebook_url text default 'https://www.facebook.com/share/1L28BhZsWq/';
alter table public.site_settings add column if not exists youtube_url text default 'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0';
alter table public.site_settings add column if not exists enable_youtube boolean default true;
alter table public.site_settings add column if not exists enable_email boolean default true;
alter table public.site_settings
  alter column whatsapp_community_url set default 'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  alter column facebook_url set default 'https://www.facebook.com/share/1L28BhZsWq/',
  alter column youtube_url set default 'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0';

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.admin_profiles(id) on delete set null,
  admin_email text not null,
  action text not null,
  entity_type text not null,
  entity_id text,
  details text,
  created_at timestamptz not null default now()
);

create index if not exists idx_service_requests_ref on public.service_requests(reference_number);
create index if not exists idx_service_requests_email on public.service_requests(email);
create index if not exists idx_service_requests_status on public.service_requests(status);
create index if not exists idx_service_requests_created on public.service_requests(created_at desc);
create index if not exists idx_admission_requests_ref on public.admission_requests(reference_number);
create index if not exists idx_admission_requests_email on public.admission_requests(email);
create index if not exists idx_admission_requests_status on public.admission_requests(status);
create index if not exists idx_assignment_requests_ref on public.assignment_requests(reference_number);
create index if not exists idx_assignment_requests_email on public.assignment_requests(email);
create index if not exists idx_assignment_requests_status on public.assignment_requests(status);
create index if not exists idx_examination_inquiries_ref on public.examination_inquiries(reference_number);
create index if not exists idx_examination_inquiries_email on public.examination_inquiries(email);
create index if not exists idx_exam_schedules_status on public.exam_schedules(status);
create index if not exists idx_exam_schedules_deadline on public.exam_schedules(registration_deadline);
create index if not exists idx_workshops_published on public.workshops(is_published, status);
create index if not exists idx_workshops_slug on public.workshops(slug);
create index if not exists idx_workshop_registrations_workshop on public.workshop_registrations(workshop_id);
create index if not exists idx_workshop_registrations_ticket on public.workshop_registrations(ticket_code);
create index if not exists idx_workshop_registrations_email on public.workshop_registrations(email);
create index if not exists idx_announcements_published on public.announcements(is_published, status);
create index if not exists idx_announcements_date on public.announcements(publication_date desc);
create index if not exists idx_contact_messages_ref on public.contact_messages(reference_number);
create index if not exists idx_contact_messages_email on public.contact_messages(email);
create index if not exists idx_contact_messages_status on public.contact_messages(status);
create index if not exists idx_activity_logs_created on public.activity_logs(created_at desc);
create index if not exists idx_activity_logs_entity on public.activity_logs(entity_type);

-- Keep timestamps maintained by PostgreSQL.
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'admin_profiles', 'service_requests', 'admission_requests', 'assignment_requests',
    'examination_inquiries', 'exam_schedules', 'workshops', 'workshop_registrations',
    'announcements', 'contact_messages', 'site_settings'
  ] loop
    execute format('drop trigger if exists %I on public.%I', 'trigger_' || table_name || '_updated_at', table_name);
    execute format('create trigger %I before update on public.%I for each row execute function public.handle_updated_at()', 'trigger_' || table_name || '_updated_at', table_name);
  end loop;
end;
$$;

create or replace function public.increment_workshop_attendees()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.workshops
  set registered_count = registered_count + 1
  where id = new.workshop_id;
  return new;
end;
$$;

drop trigger if exists trigger_increment_attendees on public.workshop_registrations;
create trigger trigger_increment_attendees
after insert on public.workshop_registrations
for each row execute function public.increment_workshop_attendees();

-- Enable row-level security on every application table.
alter table public.admin_profiles enable row level security;
alter table public.service_requests enable row level security;
alter table public.admission_requests enable row level security;
alter table public.assignment_requests enable row level security;
alter table public.examination_inquiries enable row level security;
alter table public.exam_schedules enable row level security;
alter table public.workshops enable row level security;
alter table public.workshop_registrations enable row level security;
alter table public.announcements enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings enable row level security;
alter table public.activity_logs enable row level security;

-- Recreate policies by name so rerunning this script is safe.
do $$
declare
  policy_record record;
begin
  for policy_record in
    select * from (values
      ('admin_profiles', 'admin_profiles_read_admin'),
      ('admin_profiles', 'admin_profiles_super_admin_manage'),
      ('admin_profiles', 'admin_profiles_self_update'),
      ('service_requests', 'service_requests_anon_insert'),
      ('service_requests', 'service_requests_admin_select'),
      ('service_requests', 'service_requests_admin_update'),
      ('service_requests', 'service_requests_admin_delete'),
      ('service_requests', 'service_requests_admin_manage'),
      ('admission_requests', 'admission_requests_anon_insert'),
      ('admission_requests', 'admission_requests_admin_select'),
      ('admission_requests', 'admission_requests_admin_update'),
      ('admission_requests', 'admission_requests_admin_delete'),
      ('admission_requests', 'admission_requests_admin_manage'),
      ('assignment_requests', 'assignment_requests_anon_insert'),
      ('assignment_requests', 'assignment_requests_admin_select'),
      ('assignment_requests', 'assignment_requests_admin_update'),
      ('assignment_requests', 'assignment_requests_admin_delete'),
      ('assignment_requests', 'assignment_requests_admin_manage'),
      ('examination_inquiries', 'examination_inquiries_anon_insert'),
      ('examination_inquiries', 'examination_inquiries_admin_select'),
      ('examination_inquiries', 'examination_inquiries_admin_update'),
      ('examination_inquiries', 'examination_inquiries_admin_delete'),
      ('examination_inquiries', 'examination_inquiries_admin_manage'),
      ('contact_messages', 'contact_messages_anon_insert'),
      ('contact_messages', 'contact_messages_admin_select'),
      ('contact_messages', 'contact_messages_admin_update'),
      ('contact_messages', 'contact_messages_admin_delete'),
      ('contact_messages', 'contact_messages_admin_manage'),
      ('workshop_registrations', 'workshop_registrations_anon_insert'),
      ('workshop_registrations', 'workshop_registrations_admin_select'),
      ('workshop_registrations', 'workshop_registrations_admin_update'),
      ('workshop_registrations', 'workshop_registrations_admin_delete'),
      ('workshop_registrations', 'workshop_registrations_admin_manage'),
      ('exam_schedules', 'exam_schedules_public_select'),
      ('exam_schedules', 'exam_schedules_admin_manage'),
      ('workshops', 'workshops_public_select'),
      ('workshops', 'workshops_admin_manage'),
      ('announcements', 'announcements_public_select'),
      ('announcements', 'announcements_admin_manage'),
      ('site_settings', 'site_settings_public_select'),
      ('site_settings', 'site_settings_admin_manage'),
      ('activity_logs', 'activity_logs_admin_select'),
      ('activity_logs', 'activity_logs_admin_insert'),
      ('admin_profiles', 'Admins can view admin profiles'),
      ('admin_profiles', 'Super admins can manage admin profiles'),
      ('service_requests', 'Public visitors can submit service requests'),
      ('service_requests', 'Only admins can view service requests'),
      ('service_requests', 'Only admins can update service requests'),
      ('service_requests', 'Only admins can delete service requests'),
      ('admission_requests', 'Public visitors can submit admission requests'),
      ('admission_requests', 'Only admins can view admission requests'),
      ('admission_requests', 'Only admins can update admission requests'),
      ('admission_requests', 'Only admins can delete admission requests'),
      ('assignment_requests', 'Public visitors can submit assignment requests'),
      ('assignment_requests', 'Only admins can view assignment requests'),
      ('assignment_requests', 'Only admins can update assignment requests'),
      ('assignment_requests', 'Only admins can delete assignment requests'),
      ('examination_inquiries', 'Public visitors can submit examination inquiries'),
      ('examination_inquiries', 'Only admins can view examination inquiries'),
      ('examination_inquiries', 'Only admins can update examination inquiries'),
      ('examination_inquiries', 'Only admins can delete examination inquiries'),
      ('contact_messages', 'Public visitors can submit contact messages'),
      ('contact_messages', 'Only admins can view contact messages'),
      ('contact_messages', 'Only admins can modify contact messages'),
      ('workshop_registrations', 'Public visitors can register for workshops'),
      ('workshop_registrations', 'Only admins can view workshop registrations'),
      ('workshop_registrations', 'Only admins can modify workshop registrations'),
      ('exam_schedules', 'Public can view upcoming or active exam schedules'),
      ('exam_schedules', 'Only admins can modify exam schedules'),
      ('workshops', 'Public can view published workshops'),
      ('workshops', 'Only admins can insert or modify workshops'),
      ('announcements', 'Public can view published announcements'),
      ('announcements', 'Only admins can modify announcements'),
      ('site_settings', 'Public can view site settings'),
      ('site_settings', 'Only admins can update site settings'),
      ('activity_logs', 'Only admins can view activity logs'),
      ('activity_logs', 'Only admins can insert activity logs')
    ) as policies(table_name, policy_name)
  loop
    execute format('drop policy if exists %I on public.%I', policy_record.policy_name, policy_record.table_name);
  end loop;
end;
$$;

create policy admin_profiles_read_admin on public.admin_profiles
for select to authenticated using (public.is_admin());
create policy admin_profiles_super_admin_manage on public.admin_profiles
for all to authenticated using (public.is_super_admin()) with check (public.is_super_admin());
create policy admin_profiles_self_update on public.admin_profiles
for update to authenticated using (id = auth.uid() and public.is_admin()) with check (id = auth.uid() and public.is_admin());

create policy service_requests_anon_insert on public.service_requests
for insert to anon with check (status = 'Pending' and admin_notes is null and assigned_to is null);
create policy service_requests_admin_select on public.service_requests
for select to authenticated using (public.is_admin());
create policy service_requests_admin_update on public.service_requests
for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy service_requests_admin_delete on public.service_requests
for delete to authenticated using (public.is_admin());
create policy service_requests_admin_manage on public.service_requests
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy admission_requests_anon_insert on public.admission_requests
for insert to anon with check (status = 'Pending' and admin_notes is null and assigned_to is null);
create policy admission_requests_admin_select on public.admission_requests
for select to authenticated using (public.is_admin());
create policy admission_requests_admin_update on public.admission_requests
for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admission_requests_admin_delete on public.admission_requests
for delete to authenticated using (public.is_admin());
create policy admission_requests_admin_manage on public.admission_requests
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy assignment_requests_anon_insert on public.assignment_requests
for insert to anon with check (status = 'Pending' and admin_notes is null and assigned_to is null);
create policy assignment_requests_admin_select on public.assignment_requests
for select to authenticated using (public.is_admin());
create policy assignment_requests_admin_update on public.assignment_requests
for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy assignment_requests_admin_delete on public.assignment_requests
for delete to authenticated using (public.is_admin());
create policy assignment_requests_admin_manage on public.assignment_requests
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy examination_inquiries_anon_insert on public.examination_inquiries
for insert to anon with check (status = 'Pending' and admin_notes is null and assigned_to is null);
create policy examination_inquiries_admin_select on public.examination_inquiries
for select to authenticated using (public.is_admin());
create policy examination_inquiries_admin_update on public.examination_inquiries
for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy examination_inquiries_admin_delete on public.examination_inquiries
for delete to authenticated using (public.is_admin());
create policy examination_inquiries_admin_manage on public.examination_inquiries
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy contact_messages_anon_insert on public.contact_messages
for insert to anon with check (status = 'Pending' and admin_notes is null);
create policy contact_messages_admin_select on public.contact_messages
for select to authenticated using (public.is_admin());
create policy contact_messages_admin_update on public.contact_messages
for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy contact_messages_admin_delete on public.contact_messages
for delete to authenticated using (public.is_admin());
create policy contact_messages_admin_manage on public.contact_messages
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy workshop_registrations_anon_insert on public.workshop_registrations
for insert to anon with check (
  status = 'Confirmed'
  and admin_notes is null
  and exists (
      select 1 from public.workshops w
      where w.id = workshop_id
        and w.registration_open = true
        and w.is_published = true
        and w.status = 'Published'
    )
);
create policy workshop_registrations_admin_select on public.workshop_registrations
for select to authenticated using (public.is_admin());
create policy workshop_registrations_admin_update on public.workshop_registrations
for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy workshop_registrations_admin_delete on public.workshop_registrations
for delete to authenticated using (public.is_admin());
create policy workshop_registrations_admin_manage on public.workshop_registrations
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy exam_schedules_public_select on public.exam_schedules
for select to anon, authenticated using (status in ('Upcoming', 'Active') or public.is_admin());
create policy exam_schedules_admin_manage on public.exam_schedules
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy workshops_public_select on public.workshops
for select to anon, authenticated using ((is_published and status = 'Published') or public.is_admin());
create policy workshops_admin_manage on public.workshops
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy announcements_public_select on public.announcements
for select to anon, authenticated using ((is_published and status = 'Published') or public.is_admin());
create policy announcements_admin_manage on public.announcements
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy site_settings_public_select on public.site_settings
for select to anon, authenticated using (true);
create policy site_settings_admin_manage on public.site_settings
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy activity_logs_admin_select on public.activity_logs
for select to authenticated using (public.is_admin());
create policy activity_logs_admin_insert on public.activity_logs
for insert to authenticated with check (public.is_admin());

-- Explicit API privileges; anon submission roles are INSERT-only on submission tables.
grant usage on schema public to anon, authenticated;
revoke all on public.admin_profiles, public.service_requests, public.admission_requests,
  public.assignment_requests, public.examination_inquiries, public.exam_schedules,
  public.workshops, public.workshop_registrations, public.announcements,
  public.contact_messages, public.site_settings, public.activity_logs
from anon, authenticated;

grant select on public.exam_schedules, public.workshops, public.announcements, public.site_settings to anon, authenticated;
grant insert (reference_number, service_type, full_name, email, phone, details, document_path)
  on public.service_requests to anon;
grant insert (reference_number, full_name, email, phone, program_subject, message, document_path)
  on public.admission_requests to anon;
grant insert (reference_number, full_name, email, phone, subject, topic, deadline, help_type, message, document_path)
  on public.assignment_requests to anon;
grant insert (reference_number, full_name, email, phone, exam_details, preferred_date, message, document_path)
  on public.examination_inquiries to anon;
grant insert (reference_number, full_name, email, phone, subject, message)
  on public.contact_messages to anon;
grant insert (ticket_code, workshop_id, full_name, email, phone)
  on public.workshop_registrations to anon;

grant select, insert, update, delete on public.service_requests, public.admission_requests,
  public.assignment_requests, public.examination_inquiries, public.exam_schedules,
  public.workshops, public.workshop_registrations, public.announcements,
  public.contact_messages, public.site_settings, public.activity_logs to authenticated;
grant select on public.admin_profiles to authenticated;
grant update (full_name) on public.admin_profiles to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.is_super_admin() to authenticated;
revoke all on function public.handle_updated_at() from public, anon, authenticated;
revoke all on function public.increment_workshop_attendees() from public, anon, authenticated;

-- Both upload buckets remain private and enforce a 10 MB MIME allow-list.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('inquiry-documents', 'inquiry-documents', false, 10485760, array[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'text/plain',
    'application/rtf',
    'image/png',
    'image/jpeg'
  ]),
  ('media-library', 'media-library', false, 10485760, array[
    'image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'
  ])
on conflict (id) do update set
  name = excluded.name,
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

alter table storage.objects enable row level security;
drop policy if exists inquiry_documents_anon_upload on storage.objects;
drop policy if exists inquiry_documents_admin_read on storage.objects;
drop policy if exists inquiry_documents_admin_delete on storage.objects;
drop policy if exists media_library_admin_manage on storage.objects;
drop policy if exists media_library_admin_read on storage.objects;
drop policy if exists "Public can upload documents for inquiries" on storage.objects;
drop policy if exists "Only admins can view inquiry documents" on storage.objects;
drop policy if exists "Only admins can delete inquiry documents" on storage.objects;
drop policy if exists "Public can view media library images" on storage.objects;
drop policy if exists "Only admins can upload to media library" on storage.objects;
drop policy if exists "Only admins can update media library" on storage.objects;
drop policy if exists "Only admins can delete from media library" on storage.objects;
create policy inquiry_documents_anon_upload on storage.objects
for insert to anon, authenticated with check (bucket_id = 'inquiry-documents');
create policy inquiry_documents_admin_read on storage.objects
for select to authenticated using (bucket_id = 'inquiry-documents' and public.is_admin());
create policy inquiry_documents_admin_delete on storage.objects
for delete to authenticated using (bucket_id = 'inquiry-documents' and public.is_admin());
create policy media_library_admin_read on storage.objects
for select to authenticated using (bucket_id = 'media-library' and public.is_admin());
create policy media_library_admin_manage on storage.objects
for all to authenticated using (bucket_id = 'media-library' and public.is_admin())
with check (bucket_id = 'media-library' and public.is_admin());

revoke all on storage.objects from anon, authenticated;
grant usage on schema storage to anon, authenticated;
grant insert on storage.objects to anon;
grant select, insert, update, delete on storage.objects to authenticated;

insert into public.site_settings as existing_settings (
  id, site_name, tagline, whatsapp_community_url, facebook_url, youtube_url
)
values (
  'default_config',
  'BZ Education',
  'Your Pathway to Achievement.',
  'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  'https://www.facebook.com/share/1L28BhZsWq/',
  'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0'
)
on conflict (id) do update set
  whatsapp_community_url = coalesce(nullif(existing_settings.whatsapp_community_url, ''), excluded.whatsapp_community_url),
  facebook_url = coalesce(nullif(existing_settings.facebook_url, ''), excluded.facebook_url),
  youtube_url = coalesce(nullif(existing_settings.youtube_url, ''), excluded.youtube_url);

-- Preserve the existing workshop details while closing registration until a new date is confirmed.
insert into public.workshops (
  slug, title, category, tag, date_label, time_slot, format, location,
  capacity, status, is_published, registration_open, description, full_details, agenda
) values (
  'ws-application-fundamentals',
  'University Application & Personal Statement Fundamentals',
  'Admissions',
  'Admissions Seminar',
  'Date to be announced',
  '2:00 PM – 4:00 PM (GMT)',
  'Online Mode',
  'Interactive Virtual Classroom (Zoom Link upon registration)',
  30,
  'Published',
  true,
  false,
  'A structured workshop covering personal statement structuring, academic tone, and application document organization.',
  'This interactive seminar equips students with actionable techniques to articulate their academic motivations clearly. Participants will analyze successful application structures, understand admissions criteria, and learn how to present extracurricular achievements without exaggeration.',
  '["Understanding Admissions Criteria and Faculty Benchmarks", "Structuring the Personal Statement: Narrative vs. Academic Depth", "Common Application Pitfalls and Document Verification", "Interactive Q&A Session with Academic Advisers"]'::jsonb
)
on conflict (slug) do update set
  date_label = 'Date to be announced',
  registration_open = false;

commit;

-- Admin bootstrap (run only after creating the Auth user in Supabase Dashboard):
-- insert into public.admin_profiles (id, email, full_name, role, is_active)
-- values ('AUTH_USER_UUID', 'admin@example.com', 'Administrator Name', 'super_admin', true);
-- Replace the placeholders with the actual Auth user details in SQL Editor.
