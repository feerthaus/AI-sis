# Supabase setup

## Migrations

Core schema migration:

```txt
supabase/migrations/20260523060800_core_auth_schema.sql
```

It creates:

- enums for roles and statuses
- `schools`
- `roles`
- `users`
- `students`
- `guardians`
- `student_guardians`
- timestamps and soft delete columns
- updated_at triggers
- integrity triggers
- Supabase Auth profile sync triggers
- RLS helper functions
- RLS policies
- performance indexes

## Local reset

```bash
supabase start
supabase db reset
```

`supabase/seed.sql` includes local example data for a demo school, school admin, parent, student, guardian profile, and active student-guardian link.

Do not use the seed passwords in production.
