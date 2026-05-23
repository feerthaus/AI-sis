import type { UserRole } from "@/types/roles";

export const publicRoutes = ["/", "/sign-in", "/register-school", "/parent-link"] as const;

export const protectedRoutes = ["/dashboard", "/students", "/attendance", "/analytics", "/notifications", "/rewards"] as const;

export const roleHomeRoutes: Record<UserRole, string> = {
  super_admin: "/dashboard",
  school_admin: "/dashboard",
  teacher: "/dashboard",
  parent: "/dashboard",
  student: "/dashboard",
};

export function isProtectedRoute(pathname: string) {
  return protectedRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}
