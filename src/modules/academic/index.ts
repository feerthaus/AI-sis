export const academicModule = {
  name: "academic",
  tables: ["subjects", "subject_topics", "exams", "student_marks", "question_bank", "student_answers"],
  capabilities: ["assessment-tracking", "topic-mapping", "mastery-history"],
} as const;
