import type { UserRole } from "@/types/roles";

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type TenantScopedRow = {
  id: string;
  school_id: string;
  created_at: string;
  updated_at: string;
};

export type UserProfile = TenantScopedRow & {
  auth_user_id: string;
  full_name: string;
  email: string;
  role: UserRole;
  avatar_url: string | null;
  status: "pending" | "active" | "suspended";
};

export type StudentSummary = TenantScopedRow & {
  student_code: string;
  full_name: string;
  class_id: string;
  xp_points: number;
  current_streak: number;
};

export type GuardianLink = TenantScopedRow & {
  student_id: string;
  guardian_id: string;
  relationship: "mother" | "father" | "guardian" | "other";
  can_receive_notifications: boolean;
};

export type AiInsight = TenantScopedRow & {
  subject_id: string | null;
  student_id: string | null;
  insight_type: "risk" | "weak_topic" | "recommendation" | "celebration";
  title: string;
  summary: string;
  confidence_score: number;
  metadata: Json;
};

export type Database = {
  public: {
    Tables: {
      users: {
        Row: UserProfile;
        Insert: Partial<UserProfile>;
        Update: Partial<UserProfile>;
      };
      students: {
        Row: StudentSummary;
        Insert: Partial<StudentSummary>;
        Update: Partial<StudentSummary>;
      };
      student_guardians: {
        Row: GuardianLink;
        Insert: Partial<GuardianLink>;
        Update: Partial<GuardianLink>;
      };
      ai_insights: {
        Row: AiInsight;
        Insert: Partial<AiInsight>;
        Update: Partial<AiInsight>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
    };
  };
};
