import type { Permission, RolePermissionMap, UserRole } from "@/types/roles";

export const rolePermissions: RolePermissionMap = {
  super_admin: [
    "schools.manage",
    "users.invite",
    "users.manage",
    "students.read",
    "students.write",
    "guardians.link",
    "attendance.read",
    "attendance.write",
    "academics.read",
    "academics.write",
    "analytics.read",
    "ai.insights.read",
    "rewards.read",
    "notifications.read",
  ],
  school_admin: [
    "users.invite",
    "users.manage",
    "students.read",
    "students.write",
    "guardians.link",
    "attendance.read",
    "attendance.write",
    "academics.read",
    "academics.write",
    "analytics.read",
    "ai.insights.read",
    "rewards.read",
    "notifications.read",
  ],
  teacher: [
    "students.read",
    "attendance.read",
    "attendance.write",
    "academics.read",
    "academics.write",
    "analytics.read",
    "ai.insights.read",
    "notifications.read",
  ],
  parent: [
    "students.read",
    "attendance.read",
    "academics.read",
    "analytics.read",
    "ai.insights.read",
    "rewards.read",
    "notifications.read",
  ],
  student: [
    "attendance.read",
    "academics.read",
    "analytics.read",
    "ai.insights.read",
    "rewards.read",
    "notifications.read",
  ],
};

export function hasPermission(role: UserRole, permission: Permission) {
  return rolePermissions[role].includes(permission);
}

export function assertPermission(role: UserRole, permission: Permission) {
  if (!hasPermission(role, permission)) {
    throw new Error(`Role ${role} is missing required permission ${permission}.`);
  }
}
