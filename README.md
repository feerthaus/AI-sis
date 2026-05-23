# AI-SIS

AI-SIS is a mobile-first, AI-powered Student Information and Performance Management System for schools and
education institutions. This repository currently contains the first foundation phase for a production-grade
multi-tenant SaaS platform by Circuit Tree Labs.

## Phase 1 scope

This phase intentionally builds the platform foundation only:

- Next.js 15 App Router with strict TypeScript
- Tailwind CSS and shadcn/ui-compatible primitives
- Supabase Auth architecture with server/client helpers
- RBAC permission map for super admin, school admin, teacher, guardian, and student roles
- Protected route structure with Supabase session middleware
- Mobile-first app shell with bottom navigation
- Reusable design system components
- AI-ready and SaaS-ready domain contracts

## Project structure

```txt
src/
  app/
    (auth)/
      parent-link/
      sign-in/
    (protected)/
      analytics/
      attendance/
      dashboard/
      rewards/
      students/
    globals.css
    layout.tsx
    page.tsx
  components/
    brand/
    layout/
    sections/
    ui/
  hooks/
  lib/
    supabase/
  modules/
    academic/
    ai/
    analytics/
    attendance/
    auth/
    dashboard/
    guardians/
    notifications/
    rewards/
    students/
    teachers/
  services/
    ai/
    auth/
  store/
  types/
  utils/
```

## Setup commands

```bash
npm install
cp .env.example .env.local
npm run dev
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment variables

```bash
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="server-side-service-role-key"
OPENAI_API_KEY="reserved-for-ai-services"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Dependency list

Runtime:

- Next.js 15
- React 19
- Supabase SSR and Supabase JS
- zustand
- react-hook-form and zod
- Framer Motion
- Recharts
- lucide-react
- class-variance-authority, clsx, tailwind-merge
- Radix Slot for shadcn-compatible composition

Development:

- TypeScript
- ESLint with Next.js config
- Tailwind CSS 4 and PostCSS

## Auth architecture

- `src/lib/supabase/client.ts` creates browser Supabase clients for client components.
- `src/lib/supabase/server.ts` creates server Supabase clients with cookie support.
- `src/lib/supabase/middleware.ts` refreshes JWT sessions and redirects protected routes.
- `src/services/auth/session.ts` centralizes current user, profile, and tenant context lookup.
- `src/modules/auth/rbac.ts` maps roles to permissions.
- `src/modules/auth/routes.ts` defines public and protected route boundaries.
- `src/modules/auth/tenant.ts` provides tenant isolation helpers for server code.

The database model is designed around `school_id` tenant scoping and the Supabase migration includes Row Level Security policies to isolate each school's data.

## Mobile navigation structure

The protected app uses `MobileAppShell`:

- sticky mobile header
- bottom navigation for phones
- left rail for large screens
- RBAC-aware navigation filtering
- card-first content surface
- large touch targets and safe-area padding

Primary navigation:

- Home
- Students
- Attendance
- AI Insights
- Rewards

## Database foundation

Typed contracts are prepared for the core tables:

- schools
- users
- roles
- students
- guardians
- student_guardians
- teachers
- classes
- subjects
- subject_topics
- attendance
- exams
- student_marks
- question_bank
- student_answers
- student_topic_mastery
- ai_insights
- achievements
- reward_points
- notifications

The current TypeScript `Database` type mirrors the core Supabase migration for schools, roles, users, students, guardians, student_guardians, and AI insight placeholders. Replace or verify it with generated Supabase types once the hosted database is available.

## Supabase schema and seed data

Core migration and local seed examples are included in:

```txt
supabase/
  migrations/
    20260523060800_core_auth_schema.sql
  seed.sql
```

The migration creates UUID primary keys, timestamp triggers, soft-delete columns, foreign keys, performance indexes, Auth profile-sync triggers, RBAC/RLS helper functions, and RLS policies for tenant isolation.

Additional architecture notes are in `docs/architecture/supabase-auth-schema.md`.
