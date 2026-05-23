import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ModulePlaceholderProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  foundations: string[];
};

export function ModulePlaceholder({ title, description, icon: Icon, foundations }: ModulePlaceholderProps) {
  return (
    <section className="space-y-4">
      <div className="rounded-[2rem] bg-primary p-5 text-primary-foreground shadow-xl shadow-primary/20 sm:p-8">
        <Badge className="bg-white/15 text-white">Foundation module</Badge>
        <div className="mt-5 flex items-start gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-3xl bg-white/10">
            <Icon className="size-7" aria-hidden />
          </span>
          <div>
            <h1 className="text-3xl font-black tracking-tight">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">{description}</p>
          </div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {foundations.map((foundation) => (
          <Card key={foundation}>
            <CardHeader>
              <CardTitle className="text-base">{foundation}</CardTitle>
              <CardDescription>Prepared as a reusable rail for the next implementation phase.</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
