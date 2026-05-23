-- AI-SIS core multi-tenant auth schema
-- Phase 2: schools, roles, users, students, guardians, and guardian links.

begin;

create extension if not exists pgcrypto;
create extension if not exists citext;

-- -----------------------------------------------------------------------------
-- Enums
-- -----------------------------------------------------------------------------
do $$
begin
  create type public.user_role as enum ('super_admin', 'school_admin', 'teacher', 'parent', 'student');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.school_status as enum ('pending_approval', 'active', 'suspended', 'archived');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.user_status as enum ('pending', 'active', 'suspended', 'deactivated');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.student_status as enum ('active', 'graduated', 'transferred', 'inactive');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.guardian_relationship as enum ('mother', 'father', 'guardian', 'grandparent', 'sibling', 'other');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.guardian_link_status as enum ('pending', 'active', 'revoked');
exception
  when duplicate_object then null;
end $$;

-- -----------------------------------------------------------------------------
-- Shared trigger functions
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Core tables
-- -----------------------------------------------------------------------------
create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  name public.user_role not null unique,
  display_name text not null,
  description text,
  is_system boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug citext not null,
  registration_number text,
  contact_email citext,
  phone text,
  address jsonb not null default '{}'::jsonb,
  timezone text not null default 'Asia/Kuala_Lumpur',
  status public.school_status not null default 'pending_approval',
  metadata jsonb not null default '{}'::jsonb,
  onboarding_completed_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint schools_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint schools_name_length check (char_length(trim(name)) >= 2)
);

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null references auth.users(id) on delete cascade,
  school_id uuid references public.schools(id) on delete restrict,
  role_id uuid not null references public.roles(id) on delete restrict,
  role public.user_role not null,
  full_name text not null,
  preferred_name text,
  email citext not null,
  phone text,
  avatar_url text,
  status public.user_status not null default 'pending',
  last_seen_at timestamptz,
  email_verified_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_by uuid references public.users(id) on delete set null,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint users_school_required_for_tenant_roles check (
    (role = 'super_admin' and school_id is null)
    or (role <> 'super_admin' and school_id is not null)
  ),
  constraint users_full_name_length check (char_length(trim(full_name)) >= 2)
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete restrict,
  user_id uuid references public.users(id) on delete set null,
  student_number text not null,
  full_name text not null,
  preferred_name text,
  date_of_birth date,
  gender text,
  class_name text,
  enrolled_on date,
  status public.student_status not null default 'active',
  guardian_invitation_code_hash text,
  guardian_invitation_expires_at timestamptz,
  guardian_invitation_rotated_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_by uuid references public.users(id) on delete set null,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint students_number_length check (char_length(trim(student_number)) >= 3),
  constraint students_full_name_length check (char_length(trim(full_name)) >= 2)
);

create table if not exists public.guardians (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete restrict,
  user_id uuid not null references public.users(id) on delete cascade,
  full_name text not null,
  email citext not null,
  phone text,
  identity_number text,
  preferred_language text not null default 'en',
  notification_preferences jsonb not null default '{"email": true, "push": true, "sms": false}'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  verified_at timestamptz,
  created_by uuid references public.users(id) on delete set null,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint guardians_full_name_length check (char_length(trim(full_name)) >= 2)
);

create table if not exists public.student_guardians (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete restrict,
  student_id uuid not null references public.students(id) on delete cascade,
  guardian_id uuid not null references public.guardians(id) on delete cascade,
  relationship public.guardian_relationship not null,
  is_primary boolean not null default false,
  link_status public.guardian_link_status not null default 'pending',
  can_pick_up boolean not null default false,
  can_receive_notifications boolean not null default true,
  emergency_contact boolean not null default false,
  invitation_accepted_at timestamptz,
  revoked_at timestamptz,
  linked_by uuid references public.users(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint student_guardians_revoked_when_inactive check (
    (link_status <> 'revoked' and revoked_at is null)
    or (link_status = 'revoked' and revoked_at is not null)
  )
);

-- -----------------------------------------------------------------------------
-- Seed system roles in the migration so profile sync can rely on them.
-- -----------------------------------------------------------------------------
insert into public.roles (name, display_name, description)
values
  ('super_admin', 'Super Admin', 'Circuit Tree Labs platform operator with cross-school access.'),
  ('school_admin', 'School Admin', 'School tenant administrator.'),
  ('teacher', 'Teacher', 'Teacher with class, attendance, and academic workflows.'),
  ('parent', 'Parent / Guardian', 'Guardian account linked to one or more students.'),
  ('student', 'Student', 'Student learner account.')
on conflict (name) do update set
  display_name = excluded.display_name,
  description = excluded.description,
  updated_at = now();

-- -----------------------------------------------------------------------------
-- Integrity triggers
-- -----------------------------------------------------------------------------
create or replace function public.apply_user_role_id()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  select id into new.role_id
  from public.roles
  where name = new.role;

  if new.role_id is null then
    raise exception 'Unknown role: %', new.role;
  end if;

  return new;
end;
$$;

create or replace function public.validate_student_user_membership()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  linked_user record;
begin
  if new.user_id is null then
    return new;
  end if;

  select role, school_id, full_name, email, deleted_at into linked_user
  from public.users
  where id = new.user_id;

  if linked_user is null or linked_user.deleted_at is not null then
    raise exception 'Student user profile does not exist or is deleted.';
  end if;

  if linked_user.role <> 'student' then
    raise exception 'Student user profile must have student role.';
  end if;

  if linked_user.school_id <> new.school_id then
    raise exception 'Student user profile must belong to the same school.';
  end if;

  return new;
end;
$$;

create or replace function public.validate_guardian_user_membership()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  linked_user record;
begin
  select role, school_id, full_name, email, deleted_at into linked_user
  from public.users
  where id = new.user_id;

  if linked_user is null or linked_user.deleted_at is not null then
    raise exception 'Guardian user profile does not exist or is deleted.';
  end if;

  if linked_user.role <> 'parent' then
    raise exception 'Guardian user profile must have parent role.';
  end if;

  if linked_user.school_id <> new.school_id then
    raise exception 'Guardian user profile must belong to the same school.';
  end if;

  new.full_name = coalesce(nullif(trim(new.full_name), ''), linked_user.full_name);
  new.email = coalesce(new.email, linked_user.email);

  return new;
end;
$$;

create or replace function public.validate_student_guardian_school()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  student_school_id uuid;
  guardian_school_id uuid;
begin
  select school_id into student_school_id
  from public.students
  where id = new.student_id and deleted_at is null;

  select school_id into guardian_school_id
  from public.guardians
  where id = new.guardian_id and deleted_at is null;

  if student_school_id is null then
    raise exception 'Student does not exist or is deleted.';
  end if;

  if guardian_school_id is null then
    raise exception 'Guardian does not exist or is deleted.';
  end if;

  if student_school_id <> guardian_school_id then
    raise exception 'Student and guardian must belong to the same school.';
  end if;

  if new.school_id <> student_school_id then
    raise exception 'student_guardians.school_id must match the student school_id.';
  end if;

  return new;
end;
$$;

drop trigger if exists set_roles_updated_at on public.roles;
create trigger set_roles_updated_at before update on public.roles
for each row execute function public.set_updated_at();

drop trigger if exists set_schools_updated_at on public.schools;
create trigger set_schools_updated_at before update on public.schools
for each row execute function public.set_updated_at();

drop trigger if exists set_users_updated_at on public.users;
create trigger set_users_updated_at before update on public.users
for each row execute function public.set_updated_at();

drop trigger if exists apply_users_role_id on public.users;
create trigger apply_users_role_id before insert or update of role on public.users
for each row execute function public.apply_user_role_id();

drop trigger if exists set_students_updated_at on public.students;
create trigger set_students_updated_at before update on public.students
for each row execute function public.set_updated_at();

drop trigger if exists validate_students_user_membership on public.students;
create trigger validate_students_user_membership before insert or update of user_id, school_id on public.students
for each row execute function public.validate_student_user_membership();

drop trigger if exists set_guardians_updated_at on public.guardians;
create trigger set_guardians_updated_at before update on public.guardians
for each row execute function public.set_updated_at();

drop trigger if exists validate_guardians_user_membership on public.guardians;
create trigger validate_guardians_user_membership before insert or update of user_id, school_id on public.guardians
for each row execute function public.validate_guardian_user_membership();

drop trigger if exists set_student_guardians_updated_at on public.student_guardians;
create trigger set_student_guardians_updated_at before update on public.student_guardians
for each row execute function public.set_updated_at();

drop trigger if exists validate_student_guardians_school on public.student_guardians;
create trigger validate_student_guardians_school before insert or update of school_id, student_id, guardian_id on public.student_guardians
for each row execute function public.validate_student_guardian_school();

-- -----------------------------------------------------------------------------
-- Performance indexes
-- -----------------------------------------------------------------------------
create unique index if not exists schools_slug_active_idx
  on public.schools (slug)
  where deleted_at is null;

create index if not exists schools_status_idx on public.schools (status) where deleted_at is null;

create unique index if not exists users_auth_school_active_idx
  on public.users (auth_user_id, school_id)
  where deleted_at is null and school_id is not null;

create unique index if not exists users_super_admin_auth_active_idx
  on public.users (auth_user_id)
  where deleted_at is null and role = 'super_admin';

create unique index if not exists users_school_email_active_idx
  on public.users (school_id, email)
  where deleted_at is null and school_id is not null;

create index if not exists users_school_role_status_idx
  on public.users (school_id, role, status)
  where deleted_at is null;

create index if not exists users_auth_user_id_idx
  on public.users (auth_user_id)
  where deleted_at is null;

create unique index if not exists students_school_number_active_idx
  on public.students (school_id, student_number)
  where deleted_at is null;

create unique index if not exists students_user_active_idx
  on public.students (user_id)
  where deleted_at is null and user_id is not null;

create index if not exists students_school_status_idx
  on public.students (school_id, status)
  where deleted_at is null;

create unique index if not exists guardians_school_user_active_idx
  on public.guardians (school_id, user_id)
  where deleted_at is null;

create index if not exists guardians_school_email_idx
  on public.guardians (school_id, email)
  where deleted_at is null;

create unique index if not exists student_guardians_pair_active_idx
  on public.student_guardians (student_id, guardian_id)
  where deleted_at is null;

create unique index if not exists student_guardians_primary_active_idx
  on public.student_guardians (student_id)
  where deleted_at is null and link_status = 'active' and is_primary = true;

create index if not exists student_guardians_guardian_idx
  on public.student_guardians (guardian_id, link_status)
  where deleted_at is null;

create index if not exists student_guardians_school_idx
  on public.student_guardians (school_id, link_status)
  where deleted_at is null;

-- -----------------------------------------------------------------------------
-- Supabase Auth profile sync
-- -----------------------------------------------------------------------------
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  requested_role public.user_role;
  requested_role_text text;
  requested_school_id uuid;
  requested_name text;
begin
  requested_role_text := nullif(new.raw_user_meta_data ->> 'role', '');
  requested_role := case
    when requested_role_text in ('school_admin', 'teacher', 'parent', 'student') then requested_role_text::public.user_role
    else 'parent'::public.user_role
  end;
  requested_school_id := nullif(new.raw_user_meta_data ->> 'school_id', '')::uuid;
  requested_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
    split_part(coalesce(new.email, 'New user'), '@', 1)
  );

  -- Super admins are intentionally created manually; tenant users require a school_id.
  if requested_role = 'super_admin' or requested_school_id is null then
    return new;
  end if;

  insert into public.users (
    auth_user_id,
    school_id,
    role,
    full_name,
    email,
    status,
    email_verified_at,
    metadata
  )
  values (
    new.id,
    requested_school_id,
    requested_role,
    requested_name,
    new.email,
    case when new.email_confirmed_at is null then 'pending'::public.user_status else 'active'::public.user_status end,
    new.email_confirmed_at,
    jsonb_build_object('profile_source', 'auth_trigger')
  )
  on conflict (auth_user_id, school_id) where deleted_at is null and school_id is not null
  do update set
    email = excluded.email,
    full_name = excluded.full_name,
    email_verified_at = excluded.email_verified_at,
    status = excluded.status,
    updated_at = now();

  return new;
end;
$$;

create or replace function public.handle_auth_user_updated()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  update public.users
  set
    email = new.email,
    email_verified_at = new.email_confirmed_at,
    status = case
      when status = 'deactivated' then status
      when new.email_confirmed_at is null then 'pending'::public.user_status
      else 'active'::public.user_status
    end,
    updated_at = now()
  where auth_user_id = new.id
    and deleted_at is null;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_auth_user();

drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated
after update of email, email_confirmed_at, raw_user_meta_data on auth.users
for each row execute function public.handle_auth_user_updated();

-- -----------------------------------------------------------------------------
-- RLS helper functions. SECURITY DEFINER avoids recursive policy lookups.
-- -----------------------------------------------------------------------------
create or replace function public.current_user_profile_id()
returns uuid
language sql
stable
security definer
set search_path = public, auth
as $$
  select u.id
  from public.users u
  where u.auth_user_id = auth.uid()
    and u.deleted_at is null
    and u.status in ('pending', 'active')
  order by u.created_at asc
  limit 1
$$;

create or replace function public.current_school_id()
returns uuid
language sql
stable
security definer
set search_path = public, auth
as $$
  select u.school_id
  from public.users u
  where u.auth_user_id = auth.uid()
    and u.deleted_at is null
    and u.status in ('pending', 'active')
  order by u.created_at asc
  limit 1
$$;

create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = public, auth
as $$
  select u.role
  from public.users u
  where u.auth_user_id = auth.uid()
    and u.deleted_at is null
    and u.status in ('pending', 'active')
  order by u.created_at asc
  limit 1
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.users u
    where u.auth_user_id = auth.uid()
      and u.role = 'super_admin'
      and u.status = 'active'
      and u.deleted_at is null
  )
$$;

create or replace function public.has_role(required_role public.user_role)
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select public.current_user_role() = required_role or public.is_super_admin()
$$;

create or replace function public.can_access_school(target_school_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select public.is_super_admin()
    or exists (
      select 1
      from public.users u
      where u.auth_user_id = auth.uid()
        and u.school_id = target_school_id
        and u.status in ('pending', 'active')
        and u.deleted_at is null
    )
$$;

create or replace function public.can_access_student(target_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select public.is_super_admin()
    or exists (
      select 1
      from public.students s
      join public.users u on u.school_id = s.school_id
      where s.id = target_student_id
        and s.deleted_at is null
        and u.auth_user_id = auth.uid()
        and u.deleted_at is null
        and u.status in ('pending', 'active')
        and u.role in ('school_admin', 'teacher')
    )
    or exists (
      select 1
      from public.students s
      where s.id = target_student_id
        and s.user_id = public.current_user_profile_id()
        and s.deleted_at is null
    )
    or exists (
      select 1
      from public.student_guardians sg
      join public.guardians g on g.id = sg.guardian_id
      join public.users u on u.id = g.user_id
      where sg.student_id = target_student_id
        and sg.link_status = 'active'
        and sg.deleted_at is null
        and g.deleted_at is null
        and u.auth_user_id = auth.uid()
        and u.role = 'parent'
        and u.deleted_at is null
    )
$$;

revoke all on function public.current_user_profile_id() from public;
revoke all on function public.current_school_id() from public;
revoke all on function public.current_user_role() from public;
revoke all on function public.is_super_admin() from public;
revoke all on function public.has_role(public.user_role) from public;
revoke all on function public.can_access_school(uuid) from public;
revoke all on function public.can_access_student(uuid) from public;

grant execute on function public.current_user_profile_id() to authenticated, service_role;
grant execute on function public.current_school_id() to authenticated, service_role;
grant execute on function public.current_user_role() to authenticated, service_role;
grant execute on function public.is_super_admin() to authenticated, service_role;
grant execute on function public.has_role(public.user_role) to authenticated, service_role;
grant execute on function public.can_access_school(uuid) to authenticated, service_role;
grant execute on function public.can_access_student(uuid) to authenticated, service_role;

-- -----------------------------------------------------------------------------
-- Row Level Security policies
-- -----------------------------------------------------------------------------
alter table public.roles enable row level security;
alter table public.schools enable row level security;
alter table public.users enable row level security;
alter table public.students enable row level security;
alter table public.guardians enable row level security;
alter table public.student_guardians enable row level security;

-- roles: authenticated users can read system role metadata.
drop policy if exists "roles_select_authenticated" on public.roles;
create policy "roles_select_authenticated" on public.roles
for select to authenticated
using (true);

-- schools
drop policy if exists "schools_select_accessible" on public.schools;
create policy "schools_select_accessible" on public.schools
for select to authenticated
using (deleted_at is null and public.can_access_school(id));

drop policy if exists "schools_insert_super_admin" on public.schools;
create policy "schools_insert_super_admin" on public.schools
for insert to authenticated
with check (public.is_super_admin());

drop policy if exists "schools_update_admins" on public.schools;
create policy "schools_update_admins" on public.schools
for update to authenticated
using (deleted_at is null and (public.is_super_admin() or (public.current_user_role() = 'school_admin' and public.current_school_id() = id)))
with check (public.is_super_admin() or (public.current_user_role() = 'school_admin' and public.current_school_id() = id));

-- users
drop policy if exists "users_select_scoped" on public.users;
create policy "users_select_scoped" on public.users
for select to authenticated
using (
  deleted_at is null
  and (
    public.is_super_admin()
    or auth_user_id = auth.uid()
    or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id())
  )
);

drop policy if exists "users_insert_admins" on public.users;
create policy "users_insert_admins" on public.users
for insert to authenticated
with check (
  public.is_super_admin()
  or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id() and role <> 'super_admin')
);

drop policy if exists "users_update_scoped" on public.users;
create policy "users_update_scoped" on public.users
for update to authenticated
using (
  deleted_at is null
  and (
    public.is_super_admin()
    or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id())
  )
)
with check (
  public.is_super_admin()
  or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id() and role <> 'super_admin')
);

-- students
drop policy if exists "students_select_accessible" on public.students;
create policy "students_select_accessible" on public.students
for select to authenticated
using (deleted_at is null and public.can_access_student(id));

drop policy if exists "students_insert_school_staff" on public.students;
create policy "students_insert_school_staff" on public.students
for insert to authenticated
with check (
  public.is_super_admin()
  or (public.current_user_role() in ('school_admin', 'teacher') and school_id = public.current_school_id())
);

drop policy if exists "students_update_school_staff" on public.students;
create policy "students_update_school_staff" on public.students
for update to authenticated
using (
  deleted_at is null
  and (
    public.is_super_admin()
    or (public.current_user_role() in ('school_admin', 'teacher') and school_id = public.current_school_id())
  )
)
with check (
  public.is_super_admin()
  or (public.current_user_role() in ('school_admin', 'teacher') and school_id = public.current_school_id())
);

-- guardians
drop policy if exists "guardians_select_scoped" on public.guardians;
create policy "guardians_select_scoped" on public.guardians
for select to authenticated
using (
  deleted_at is null
  and (
    public.is_super_admin()
    or user_id = public.current_user_profile_id()
    or (public.current_user_role() in ('school_admin', 'teacher') and school_id = public.current_school_id())
  )
);

drop policy if exists "guardians_insert_admin_or_self" on public.guardians;
create policy "guardians_insert_admin_or_self" on public.guardians
for insert to authenticated
with check (
  public.is_super_admin()
  or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id())
  or (user_id = public.current_user_profile_id() and school_id = public.current_school_id())
);

drop policy if exists "guardians_update_admin_or_self" on public.guardians;
create policy "guardians_update_admin_or_self" on public.guardians
for update to authenticated
using (
  deleted_at is null
  and (
    public.is_super_admin()
    or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id())
    or user_id = public.current_user_profile_id()
  )
)
with check (
  public.is_super_admin()
  or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id())
  or user_id = public.current_user_profile_id()
);

-- student_guardians
drop policy if exists "student_guardians_select_scoped" on public.student_guardians;
create policy "student_guardians_select_scoped" on public.student_guardians
for select to authenticated
using (
  deleted_at is null
  and (
    public.is_super_admin()
    or (public.current_user_role() in ('school_admin', 'teacher') and school_id = public.current_school_id())
    or public.can_access_student(student_id)
  )
);

drop policy if exists "student_guardians_insert_school_admin" on public.student_guardians;
create policy "student_guardians_insert_school_admin" on public.student_guardians
for insert to authenticated
with check (
  public.is_super_admin()
  or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id())
);

drop policy if exists "student_guardians_update_school_admin" on public.student_guardians;
create policy "student_guardians_update_school_admin" on public.student_guardians
for update to authenticated
using (
  deleted_at is null
  and (
    public.is_super_admin()
    or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id())
  )
)
with check (
  public.is_super_admin()
  or (public.current_user_role() = 'school_admin' and school_id = public.current_school_id())
);

commit;
