export const analyticsModule = {
  name: "analytics",
  tables: ["student_topic_mastery", "ai_insights"],
  capabilities: ["weak-topic-detection", "risk-signals", "performance-trends"],
} as const;
