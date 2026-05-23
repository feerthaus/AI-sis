import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { quickActions } from "@/lib/navigation";
import { getNavigationIcon } from "@/lib/navigation-icons";
import { foundationMetrics } from "@/modules/dashboard";
import { getCurrentProfile } from "@/services/auth/session";
import { formatRoleLabel } from "@/utils/format";

export default async function DashboardPage() {
  const profile = await getCurrentProfile();
  const roleLabel = profile ? formatRoleLabel(profile.role) : "Setup";

  return (
    <div className="space-y-5">
      <section className="rounded-[2rem] bg-primary p-5 text-primary-foreground shadow-xl shadow-primary/20 sm:p-8">
        <Badge className="bg-white/15 text-white">
          <Sparkles className="mr-1 size-3" aria-hidden />
          {roleLabel} workspace
        </Badge>
        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Smart school foundation is ready for role-specific dashboards.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              This first phase establishes the protected mobile shell, RBAC-aware navigation, Supabase
              session architecture, and AI-ready contracts without overbuilding future modules.
            </p>
          </div>
          <div className="rounded-3xl bg-white/10 p-4">
            <p className="text-sm font-semibold text-white/70">Next implementation rails</p>
            <p className="mt-2 text-2xl font-black">Attendance, weak topic heatmaps, guardian summaries</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {foundationMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">{metric.label}</p>
                  <p className="mt-2 text-2xl font-black">{metric.value}</p>
                </div>
                <span className="grid size-11 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <Icon className="size-5" aria-hidden />
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{metric.detail}</p>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Reusable quick actions</CardTitle>
            <CardDescription>
              Shared action patterns keep teacher, guardian, student, and admin experiences consistent on mobile.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2">
              {quickActions.map((action) => {
                const Icon = getNavigationIcon(action.icon);
                return (
                  <Button
                    key={action.title}
                    variant="outline"
                    className="h-auto justify-between rounded-3xl p-4 text-left"
                    type="button"
                  >
                    <span>
                      <span className="block font-bold">{action.title}</span>
                      <span className="mt-1 block text-xs font-medium text-muted-foreground">
                        {action.description}
                      </span>
                    </span>
                    <Icon className="size-5 text-emerald-600" aria-hidden />
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-950 text-white">
          <CardHeader>
            <CardTitle className="text-white">Protected route structure</CardTitle>
            <CardDescription className="text-white/65">
              Middleware refreshes Supabase sessions and redirects unauthenticated access to sign-in.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              {[
                "src/middleware.ts",
                "src/app/(protected)/layout.tsx",
                "src/services/auth/session.ts",
                "src/modules/auth/rbac.ts",
              ].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl bg-white/10 p-3">
                  <code>{item}</code>
                  <ArrowRight className="size-4 text-emerald-200" aria-hidden />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
