import type { Route } from "next";

import type { NavigationIconKey } from "@/lib/navigation-icons";
import type { Permission } from "@/types/roles";

export type NavigationItem = {
  title: string;
  href: Route;
  icon: NavigationIconKey;
  permission?: Permission;
  shortLabel?: string;
};

export const primaryNavigation: NavigationItem[] = [
  {
    title: "Home",
    shortLabel: "Home",
    href: "/dashboard",
    icon: "home",
  },
  {
    title: "Students",
    shortLabel: "People",
    href: "/students",
    icon: "usersRound",
    permission: "students.read",
  },
  {
    title: "Attendance",
    shortLabel: "Attend",
    href: "/attendance",
    icon: "scanFace",
    permission: "attendance.read",
  },
  {
    title: "AI Insights",
    shortLabel: "AI",
    href: "/analytics",
    icon: "brainCircuit",
    permission: "ai.insights.read",
  },
  {
    title: "Rewards",
    shortLabel: "XP",
    href: "/rewards",
    icon: "medal",
    permission: "rewards.read",
  },
];

export type QuickAction = Omit<NavigationItem, "href"> & {
  href: string;
  description: string;
};

export const quickActions: QuickAction[] = [
  {
    title: "Take attendance",
    description: "Fast mobile attendance for today",
    href: "/attendance",
    icon: "scanFace",
  },
  {
    title: "Review weak topics",
    description: "Open AI-powered mastery signals",
    href: "/analytics",
    icon: "sparkles",
  },
  {
    title: "Notify guardians",
    description: "Prepare a parent engagement update",
    href: "/notifications",
    icon: "bell",
  },
  {
    title: "Assign practice",
    description: "Queue adaptive exercises",
    href: "/rewards",
    icon: "bookOpenCheck",
  },
];
