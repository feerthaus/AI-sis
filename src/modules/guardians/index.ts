export const guardiansModule = {
  name: "guardians",
  tables: ["guardians", "student_guardians", "notifications"],
  capabilities: ["self-registration", "child-linking", "parent-engagement"],
} as const;
