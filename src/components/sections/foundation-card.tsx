import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type FoundationCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  items: readonly string[];
};

export function FoundationCard({ title, description, icon: Icon, items }: FoundationCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
          <Icon className="size-6" aria-hidden />
        </span>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm text-muted-foreground">
          {items.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2 size-1.5 rounded-full bg-accent" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
