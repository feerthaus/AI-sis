-- AI-SIS local seed examples.
-- This file is safe for Supabase local development and demonstrates the core
-- tenant + role + parent/student relationship model. Replace emails/passwords
-- before using any pattern in a shared environment.

begin;

insert into public.schools (
  id,
  name,
  slug,
  registration_number,
  contact_email,
  status,
  onboarding_completed_at
)
values (
  '10000000-0000-4000-8000-000000000001',
  'Circuit Tree Demo School',
  'circuit-tree-demo',
  'DEMO-001',
  'admin@demo.ai-sis.test',
  'active',
  now()
)
on conflict (slug) where deleted_at is null do update set
  name = excluded.name,
  contact_email = excluded.contact_email,
  status = excluded.status,
  updated_at = now();

-- Local Auth users. The public.users rows are created by on_auth_user_created.
insert into auth.users (
  id,
  instance_id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
)
values
  (
    '20000000-0000-4000-8000-000000000001',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'school.admin@demo.ai-sis.test',
    crypt('ChangeMe123!', gen_salt('bf')),
    now(),
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    '{"role": "school_admin", "school_id": "10000000-0000-4000-8000-000000000001", "full_name": "Demo School Admin"}'::jsonb,
    now(),
    now()
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'parent@demo.ai-sis.test',
    crypt('ChangeMe123!', gen_salt('bf')),
    now(),
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    '{"role": "parent", "school_id": "10000000-0000-4000-8000-000000000001", "full_name": "Demo Parent"}'::jsonb,
    now(),
    now()
  ),
  (
    '20000000-0000-4000-8000-000000000003',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'student@demo.ai-sis.test',
    crypt('ChangeMe123!', gen_salt('bf')),
    now(),
    '{"provider": "email", "providers": ["email"]}'::jsonb,
    '{"role": "student", "school_id": "10000000-0000-4000-8000-000000000001", "full_name": "Demo Student"}'::jsonb,
    now(),
    now()
  )
on conflict (id) do nothing;

insert into auth.identities (
  id,
  user_id,
  identity_data,
  provider,
  provider_id,
  last_sign_in_at,
  created_at,
  updated_at
)
select
  gen_random_uuid(),
  u.id,
  jsonb_build_object('sub', u.id::text, 'email', u.email),
  'email',
  u.id::text,
  now(),
  now(),
  now()
from auth.users u
where u.email in (
  'school.admin@demo.ai-sis.test',
  'parent@demo.ai-sis.test',
  'student@demo.ai-sis.test'
)
on conflict (provider, provider_id) do nothing;

insert into public.students (
  school_id,
  user_id,
  student_number,
  full_name,
  preferred_name,
  class_name,
  enrolled_on,
  status,
  guardian_invitation_code_hash,
  guardian_invitation_expires_at
)
select
  '10000000-0000-4000-8000-000000000001',
  u.id,
  'AISIS-2026-0001',
  'Demo Student',
  'Demo',
  'Year 5 Amanah',
  current_date,
  'active',
  crypt('123456', gen_salt('bf')),
  now() + interval '30 days'
from public.users u
where u.email = 'student@demo.ai-sis.test'
on conflict (school_id, student_number) where deleted_at is null do update set
  full_name = excluded.full_name,
  user_id = excluded.user_id,
  updated_at = now();

insert into public.guardians (
  school_id,
  user_id,
  full_name,
  email,
  phone,
  verified_at
)
select
  '10000000-0000-4000-8000-000000000001',
  u.id,
  u.full_name,
  u.email,
  '+60123456789',
  now()
from public.users u
where u.email = 'parent@demo.ai-sis.test'
on conflict (school_id, user_id) where deleted_at is null do update set
  phone = excluded.phone,
  verified_at = excluded.verified_at,
  updated_at = now();

insert into public.student_guardians (
  school_id,
  student_id,
  guardian_id,
  relationship,
  is_primary,
  link_status,
  can_pick_up,
  can_receive_notifications,
  emergency_contact,
  invitation_accepted_at
)
select
  s.school_id,
  s.id,
  g.id,
  'mother',
  true,
  'active',
  true,
  true,
  true,
  now()
from public.students s
join public.guardians g on g.school_id = s.school_id
where s.student_number = 'AISIS-2026-0001'
  and g.email = 'parent@demo.ai-sis.test'
on conflict (student_id, guardian_id) where deleted_at is null do update set
  is_primary = excluded.is_primary,
  link_status = excluded.link_status,
  updated_at = now();

commit;
