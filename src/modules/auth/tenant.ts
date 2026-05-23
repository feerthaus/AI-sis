import type { UserProfile } from "@/types/database";
import type { UserRole } from "@/types/roles";

export type TenantContext = {
  profileId: string;
  authUserId: string;
  schoolId: string | null;
  role: UserRole;
};

export function isTenantScopedRole(role: UserRole) {
  return role !== "super_admin";
}

export function toTenantContext(profile: UserProfile): TenantContext {
  return {
    profileId: profile.id,
    authUserId: profile.auth_user_id,
    schoolId: profile.school_id,
    role: profile.role,
  };
}

export function canAccessTenant(profile: UserProfile, schoolId: string) {
  return profile.role === "super_admin" || profile.school_id === schoolId;
}

export function requireTenant(profile: UserProfile) {
  if (isTenantScopedRole(profile.role) && !profile.school_id) {
    throw new Error(`Role ${profile.role} must be scoped to a school tenant.`);
  }

  return toTenantContext(profile);
}

export function isSchoolStaffRole(role: UserRole) {
  return role === "school_admin" || role === "teacher";
}

export function isFamilyRole(role: UserRole) {
  return role === "parent" || role === "student";
}
