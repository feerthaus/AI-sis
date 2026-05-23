import { Bell, Search, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { UserProfile } from "@/types/database";

type AppHeaderProps = {
  profile: UserProfile | null;
};

export function AppHeader({ profile }: AppHeaderProps) {
  const displayName = profile?.full_name ?? "AI-SIS Explorer";
  const schoolStatus = profile?.school_id ? "School workspace" : "Setup mode";

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-background/80 px-4 py-3 backdrop-blur xl:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Badge variant="emerald" className="hidden sm:inline-flex">
              <Sparkles className="mr-1 size-3" aria-hidden />
              AI-ready
            </Badge>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{schoolStatus}</p>
          </div>
          <h1 className="truncate text-xl font-bold text-foreground">Welcome, {displayName}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Search">
            <Search aria-hidden />
          </Button>
          <Button variant="outline" size="icon" aria-label="Notifications">
            <Bell aria-hidden />
          </Button>
        </div>
      </div>
    </header>
  );
}
