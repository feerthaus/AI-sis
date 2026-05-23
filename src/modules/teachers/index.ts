export const teachersModule = {
  name: "teachers",
  tables: ["teachers", "classes", "subjects"],
  capabilities: ["invitation-onboarding", "class-ownership", "academic-workflows"],
} as const;
