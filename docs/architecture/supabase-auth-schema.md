# AI-SIS Supabase database and authentication architecture

This document describes the production-grade core schema for the AI-SIS multi-tenant SaaS foundation. It covers the first core tables only: schools, roles, users, students, guardians, and student_guardians.

## Migration structure

```txt
supabase/
  migrations/
    20260523060800_core_auth_schema.sql
  seed.sql
src/
  lib/supabase/
    client.ts
    middleware.ts
    server.ts
  modules/auth/
    rbac.ts
    routes.ts
    tenant.ts
  services/auth/
    session.ts
  types/
    database.ts
    roles.ts
```

Run locally with the Supabase CLI:

```bash
supabase start
supabase db reset
```

For a hosted project, apply migrations through Supabase migration workflows or CI/CD after reviewing environment-specific seed data.

## Core schema

### schools

Tenant root table. Each school owns tenant-scoped data through `school_id`. Soft deletion uses `deleted_at`, and active slugs are protected by a partial unique index.

Important columns:

- `id uuid primary key`
- `slug citext` with active partial uniqueness
- `status school_status`
- `metadata jsonb` for future SaaS configuration
- `deleted_at`, `created_at`, `updated_at`

### roles

System role catalog seeded by the migration. Application RBAC should reference the enum role name and use this table for display/administration metadata.

Roles:

- `super_admin`
- `school_admin`
- `teacher`
- `parent`
- `student`

### users

Application profile/membership table synced to `auth.users`. This is intentionally separate from Supabase Auth so the app can support role metadata, tenant scoping, status, soft deletion, and future multiple memberships.

Rules:

- `super_admin` profiles must have `school_id is null`.
- Tenant roles must have `school_id`.
- `auth_user_id` references `auth.users(id)`.
- Unique active memberships are enforced by `(auth_user_id, school_id)` for tenant users.

### students

Student profile table scoped by `school_id`. It can optionally reference a `users` profile when the student has login access. Guardian invitation fields support the parent child-linking flow without exposing raw invitation codes.

### guardians

Guardian entity table scoped by `school_id` and linked to a `users` profile with role `parent`. This keeps parent authentication separate from guardian relationship metadata such as phone, language, verification, and notification preferences.

### student_guardians

Junction table supporting many-to-many parent-child relationships.

Capabilities:

- One guardian can access multiple students.
- One student can have multiple guardians.
- `is_primary` marks the primary guardian.
- A partial unique index ensures at most one active primary guardian per student.
- `link_status` supports pending, active, and revoked links.

## Supabase Auth profile sync

The migration creates two Auth triggers:

- `on_auth_user_created` -> `public.handle_new_auth_user()`
- `on_auth_user_updated` -> `public.handle_auth_user_updated()`

Expected registration metadata for tenant users:

```ts
await supabase.auth.signUp({
  email,
  password,
  options: {
    data: {
      role: "parent",
      school_id: "<school uuid>",
      full_name: "Parent Name",
    },
  },
});
```

The trigger creates a `public.users` profile for tenant roles when `school_id` is present. Super admins are intentionally excluded from automatic sign-up and should be created manually by trusted operators.

Recommended production approach:

- School admins apply through an approval workflow.
- Teachers are created through invitations.
- Parents self-register, verify email, and link a child with student ID + invitation code.
- Students are created by the school.
- Super admins are created manually by platform operators.

## RLS helpers

The migration adds SECURITY DEFINER helper functions to avoid recursive RLS lookups:

- `current_user_profile_id()`
- `current_school_id()`
- `current_user_role()`
- `is_super_admin()`
- `has_role(required_role)`
- `can_access_school(target_school_id)`
- `can_access_student(target_student_id)`

These helpers are granted only to `authenticated` and `service_role`.

## RLS policy examples

The migration enables RLS on all core tables. Example access patterns:

```sql
-- A user can select their own school, or any school if super admin.
create policy "schools_select_accessible" on public.schools
for select to authenticated
using (deleted_at is null and public.can_access_school(id));

-- Student visibility includes school staff, the student, and active linked parents.
create policy "students_select_accessible" on public.students
for select to authenticated
using (deleted_at is null and public.can_access_student(id));

-- Guardian links are managed by school admins, while linked users can read their own relationships.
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
```

## TypeScript integration

`src/types/database.ts` mirrors the core migration in Supabase-generated style. Once the hosted Supabase project is available, replace or verify these types with generated types:

```bash
supabase gen types typescript --project-id <project-id> > src/types/database.generated.ts
```

The app currently imports the curated `Database` type from `src/types/database.ts` so Supabase clients are typed from day one.

## Recommended folder structure

```txt
supabase/
  migrations/
  seed.sql
src/
  app/
  components/
  modules/
    auth/
      rbac.ts
      routes.ts
      tenant.ts
    guardians/
    students/
  services/
    auth/
      session.ts
  lib/
    supabase/
  types/
    database.ts
    roles.ts
```

## Best practices

- Store tenant data with `school_id` and enforce it in RLS.
- Keep Supabase Auth (`auth.users`) separate from application profile data (`public.users`).
- Use soft deletes for operational data that may be audited later.
- Never store raw parent invitation codes; store hashes only.
- Use partial unique indexes to enforce active records while allowing historical soft-deleted rows.
- Use `service_role` only in trusted server environments.
- Prefer server actions/API routes for privileged writes such as invitations, approval workflows, and role changes.
- Generate Supabase types from the deployed database before major feature work.
- Keep AI analytics tables tenant-scoped and linked to students/topics when added in later phases.
