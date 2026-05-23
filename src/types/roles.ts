export const userRoles = [
  "super_admin",
  "school_admin",
  "teacher",
  "parent",
  "student",
] as const;

export type UserRole = (typeof userRoles)[number];

export const permissions = [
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
] as const;

export type Permission = (typeof permissions)[number];

export type RolePermissionMap = Record<UserRole, readonly Permission[]>;
