import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { AppLogo } from "@/components/brand/app-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { env } from "@/lib/env";

export default function SignInPage() {
  return (
    <main className="grid min-h-screen px-4 py-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:px-8">
      <section className="mx-auto flex w-full max-w-md flex-col justify-center">
        <AppLogo className="mb-8" />
        <Card>
          <CardHeader>
            <Badge variant={env.isSupabaseConfigured ? "emerald" : "warning"} className="w-fit">
              {env.isSupabaseConfigured ? "Supabase connected" : "Supabase env required"}
            </Badge>
            <CardTitle>Sign in to AI-SIS</CardTitle>
            <CardDescription>
              Production auth is wired for Supabase email verification, JWT sessions, RBAC, and protected
              school workspaces.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold">
                  Email
                </label>
                <Input id="email" name="email" type="email" placeholder="teacher@school.edu" autoComplete="email" />
              </div>
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-semibold">
                  Password
                </label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter password"
                  autoComplete="current-password"
                />
              </div>
              <Button className="w-full" size="lg" type="button">
                Continue with Supabase
                <ArrowRight aria-hidden />
              </Button>
            </form>
            <div className="rounded-3xl bg-muted p-4 text-sm leading-6 text-muted-foreground">
              Auth actions will be attached to this form once project Supabase credentials and email templates are
              configured.
            </div>
            <Button asChild variant="ghost" className="w-full">
              <Link href="/parent-link">I am a parent linking a child</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="mt-8 hidden rounded-[2rem] bg-primary p-8 text-primary-foreground shadow-2xl shadow-primary/20 lg:block">
        <div className="flex h-full flex-col justify-between">
          <div>
            <Badge className="bg-white/15 text-white">Secure foundation</Badge>
            <h1 className="mt-6 max-w-xl text-5xl font-black tracking-tight">
              Sessions, roles, and school data isolation from the first phase.
            </h1>
          </div>
          <div className="grid gap-3">
            {["JWT auth via Supabase", "RBAC permission map", "Protected App Router routes", "RLS-ready tenant models"].map(
              (item) => (
                <div key={item} className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
                  <ShieldCheck className="size-5 text-emerald-200" aria-hidden />
                  <span className="font-semibold">{item}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
