export const studentsModule = {
  name: "students",
  tables: ["students", "student_guardians", "student_topic_mastery"],
  capabilities: ["profile-management", "guardian-links", "progress-tracking"],
} as const;
