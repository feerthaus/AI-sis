"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getNavigationIcon } from "@/lib/navigation-icons";
import { cn } from "@/lib/utils";
import type { NavigationItem } from "@/lib/navigation";

type BottomNavigationProps = {
  items: NavigationItem[];
};

export function BottomNavigation({ items }: BottomNavigationProps) {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-white/90 px-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-2 shadow-2xl shadow-slate-900/10 backdrop-blur xl:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = getNavigationIcon(item.icon);
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-2 text-[0.68rem] font-semibold text-muted-foreground transition",
                isActive && "bg-primary text-primary-foreground shadow-sm shadow-primary/20",
              )}
            >
              <Icon className="size-5" aria-hidden />
              <span>{item.shortLabel ?? item.title}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
