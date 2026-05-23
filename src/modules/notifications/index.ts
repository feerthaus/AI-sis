export const notificationsModule = {
  name: "notifications",
  tables: ["notifications"],
  capabilities: ["guardian-updates", "attendance-alerts", "achievement-celebrations"],
} as const;
