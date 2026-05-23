import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { cn } from "@/lib/utils";

type AppLogoProps = {
  className?: string;
};

export function AppLogo({ className }: AppLogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3", className)}>
      <span className="grid size-11 place-items-center rounded-3xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
        <GraduationCap className="size-6" aria-hidden />
      </span>
      <span>
        <span className="block text-lg font-bold leading-tight">AI-SIS</span>
        <span className="block text-xs font-semibold text-muted-foreground">Circuit Tree Labs</span>
      </span>
    </Link>
  );
}
