import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { AppHeader } from "@/components/layout/app-header";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { primaryNavigation } from "@/lib/navigation";
import { getNavigationIcon } from "@/lib/navigation-icons";
import { hasPermission } from "@/modules/auth";
import type { UserProfile } from "@/types/database";

type MobileAppShellProps = {
  children: React.ReactNode;
  profile: UserProfile | null;
};

export function MobileAppShell({ children, profile }: MobileAppShellProps) {
  const visibleItems = profile
    ? primaryNavigation.filter((item) => !item.permission || hasPermission(profile.role, item.permission))
    : primaryNavigation;

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-border/70 bg-white/80 p-5 backdrop-blur xl:block">
        <Link href="/dashboard" className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-3xl bg-primary text-primary-foreground">
            <GraduationCap className="size-6" aria-hidden />
          </span>
          <span>
            <span className="block text-lg font-bold">AI-SIS</span>
            <span className="text-xs font-medium text-muted-foreground">Circuit Tree Labs</span>
          </span>
        </Link>
        <div className="mt-8 rounded-3xl bg-primary p-4 text-primary-foreground shadow-xl shadow-primary/20">
          <Badge className="bg-white/15 text-white">Smart School Platform</Badge>
          <p className="mt-3 text-sm leading-6 text-white/80">
            Mobile-first SIS foundation with tenant isolation, RBAC, AI insights, and adaptive learning rails.
          </p>
        </div>
        <nav className="mt-8 space-y-2">
          {visibleItems.map((item) => {
            const Icon = getNavigationIcon(item.icon);
            return (
              <Button key={item.href} asChild variant="ghost" className="w-full justify-start rounded-2xl">
                <Link href={item.href}>
                  <Icon aria-hidden />
                  {item.title}
                </Link>
              </Button>
            );
          })}
        </nav>
      </aside>

      <div className="xl:pl-72">
        <AppHeader profile={profile} />
        <main className="mx-auto max-w-7xl px-4 pb-28 pt-5 xl:px-8 xl:pb-10">{children}</main>
      </div>

      <BottomNavigation items={visibleItems.slice(0, 5)} />
    </div>
  );
}
