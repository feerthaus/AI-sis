import { Activity, BrainCircuit, ShieldCheck, Smartphone } from "lucide-react";

export const foundationMetrics = [
  {
    label: "Mobile-first shell",
    value: "Ready",
    detail: "Bottom navigation, card layout, large touch targets",
    icon: Smartphone,
  },
  {
    label: "Auth architecture",
    value: "RBAC",
    detail: "Supabase session refresh, protected routes, role permissions",
    icon: ShieldCheck,
  },
  {
    label: "AI-ready services",
    value: "Planned",
    detail: "Typed insight models for weak topics and recommendations",
    icon: BrainCircuit,
  },
  {
    label: "Tenant isolation",
    value: "Scoped",
    detail: "school_id-first contracts for future RLS policies",
    icon: Activity,
  },
] as const;
