import Link from "next/link";
import { CheckCircle2, KeyRound, MailCheck, UserPlus } from "lucide-react";

import { AppLogo } from "@/components/brand/app-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const steps = [
  {
    title: "Register guardian",
    description: "Self-registration creates a guardian profile after email verification.",
    icon: UserPlus,
  },
  {
    title: "Verify email",
    description: "Supabase Auth confirms the guardian before any child data is visible.",
    icon: MailCheck,
  },
  {
    title: "Enter code",
    description: "Student ID plus invitation code establishes a secure child relationship.",
    icon: KeyRound,
  },
  {
    title: "Access dashboard",
    description: "One guardian can access multiple children; one child can have multiple guardians.",
    icon: CheckCircle2,
  },
] as const;

export default function ParentLinkPage() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <section>
          <AppLogo className="mb-8" />
          <Badge variant="emerald">Guardian engagement system</Badge>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Parent-child linking built into the auth architecture.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">
            The first phase defines the relationship flow and tenant-safe data contracts for secure guardian
            access before dashboard modules are expanded.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <Card key={step.title}>
                  <Icon className="size-6 text-emerald-600" aria-hidden />
                  <h2 className="mt-4 font-bold">{step.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
                </Card>
              );
            })}
          </div>
        </section>

        <Card>
          <CardHeader>
            <CardTitle>Link a child</CardTitle>
            <CardDescription>
              UI scaffold for the future Supabase-backed linking action using student ID and invitation code.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="student-id" className="text-sm font-semibold">
                  Student ID
                </label>
                <Input id="student-id" placeholder="AISIS-2026-0001" />
              </div>
              <div className="space-y-2">
                <label htmlFor="invitation-code" className="text-sm font-semibold">
                  Invitation code
                </label>
                <Input id="invitation-code" placeholder="6-digit code" inputMode="numeric" />
              </div>
              <Button type="button" size="lg" className="w-full">
                Verify and link child
              </Button>
              <Button asChild type="button" variant="ghost" className="w-full">
                <Link href="/sign-in">Already linked? Sign in</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
