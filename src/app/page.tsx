import Link from "next/link";
import {
  BrainCircuit,
  ChartNoAxesCombined,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { AppLogo } from "@/components/brand/app-logo";
import { FoundationCard } from "@/components/sections/foundation-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const foundationAreas = [
  {
    title: "Multi-tenant SaaS core",
    description: "Built around school-scoped data, protected routes, RBAC, and future RLS policies.",
    icon: ShieldCheck,
    items: ["school_id tenant boundary", "Supabase Auth sessions", "role permission map"],
  },
  {
    title: "Mobile school app shell",
    description: "App-like layout for teachers, guardians, students, and school admins.",
    icon: Smartphone,
    items: ["bottom navigation", "large touch targets", "card-first information design"],
  },
  {
    title: "AI-ready learning rails",
    description: "Domain contracts prepare weak-topic detection, mastery, and recommendation services.",
    icon: BrainCircuit,
    items: ["typed ai_insights", "topic mastery models", "adaptive practice entry points"],
  },
] as const;

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="flex items-center justify-between gap-4">
          <AppLogo />
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link href="/sign-in">Sign in</Link>
          </Button>
        </header>

        <section className="grid gap-6 py-4 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-12">
          <div className="space-y-6">
            <Badge variant="emerald">
              <Sparkles className="mr-1 size-3" aria-hidden />
              AI Smart School Platform
            </Badge>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Mobile-first school intelligence, not another admin dashboard.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                AI-SIS starts with a production-grade foundation for Supabase authentication, RBAC,
                tenant isolation, reusable UI, and an app-like experience for schools, parents, teachers,
                and students.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/sign-in">Open platform</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/parent-link">Parent child-link flow</Link>
              </Button>
            </div>
          </div>

          <Card className="overflow-hidden bg-primary p-0 text-primary-foreground shadow-2xl shadow-primary/20">
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white/70">Today&apos;s AI Brief</p>
                  <h2 className="mt-1 text-2xl font-bold">Year 5 Amanah needs support in fractions.</h2>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10">
                  <BrainCircuit aria-hidden />
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  ["Attendance", "94%", "2 students need follow-up"],
                  ["Weak topics", "7", "Math and Science clusters"],
                  ["XP earned", "12.8k", "Reward streaks rising"],
                ].map(([label, value, detail]) => (
                  <div key={label} className="rounded-3xl bg-white/10 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">{label}</p>
                    <p className="mt-3 text-3xl font-black">{value}</p>
                    <p className="mt-2 text-sm leading-5 text-white/70">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 border-t border-white/10 sm:grid-cols-4">
              {[
                [UsersRound, "Guardian links"],
                [ChartNoAxesCombined, "Mastery analytics"],
                [ShieldCheck, "RLS-ready"],
                [Sparkles, "AI recommendations"],
              ].map(([Icon, label]) => {
                const TileIcon = Icon as typeof UsersRound;
                return (
                  <div key={label as string} className="border-r border-white/10 p-4 last:border-r-0">
                    <TileIcon className="size-5 text-emerald-200" aria-hidden />
                    <p className="mt-3 text-sm font-semibold text-white/80">{label as string}</p>
                  </div>
                );
              })}
            </div>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {foundationAreas.map((area) => (
            <FoundationCard key={area.title} {...area} />
          ))}
        </section>
      </div>
    </main>
  );
}
