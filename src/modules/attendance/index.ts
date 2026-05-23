export const attendanceModule = {
  name: "attendance",
  tables: ["attendance"],
  capabilities: ["mobile-capture", "absence-alerts", "attendance-trends"],
} as const;
