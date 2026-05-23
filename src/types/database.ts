import type { UserRole } from "@/types/roles";

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type SchoolStatus = "pending_approval" | "active" | "suspended" | "archived";
export type UserStatus = "pending" | "active" | "suspended" | "deactivated";
export type StudentStatus = "active" | "graduated" | "transferred" | "inactive";
export type GuardianRelationship = "mother" | "father" | "guardian" | "grandparent" | "sibling" | "other";
export type GuardianLinkStatus = "pending" | "active" | "revoked";

export type TimestampedRow = {
  id: string;
  created_at: string;
  updated_at: string;
};

export type SoftDeletableRow = {
  deleted_at: string | null;
};

export type TenantScopedRow = TimestampedRow & {
  school_id: string;
};

export type School = TimestampedRow &
  SoftDeletableRow & {
    name: string;
    slug: string;
    registration_number: string | null;
    contact_email: string | null;
    phone: string | null;
    address: Json;
    timezone: string;
    status: SchoolStatus;
    metadata: Json;
    onboarding_completed_at: string | null;
    created_by: string | null;
    approved_by: string | null;
    approved_at: string | null;
  };

export type Role = TimestampedRow & {
  name: UserRole;
  display_name: string;
  description: string | null;
  is_system: boolean;
};

export type UserProfile = TimestampedRow &
  SoftDeletableRow & {
    school_id: string | null;
    auth_user_id: string;
    role_id: string | null;
    role: UserRole;
    full_name: string;
    preferred_name: string | null;
    email: string;
    phone: string | null;
    avatar_url: string | null;
    status: UserStatus;
    last_seen_at: string | null;
    email_verified_at: string | null;
    metadata: Json;
    created_by: string | null;
  };


export type Student = TenantScopedRow &
  SoftDeletableRow & {
    user_id: string | null;
    student_number: string;
    full_name: string;
    preferred_name: string | null;
    date_of_birth: string | null;
    gender: string | null;
    class_name: string | null;
    enrolled_on: string | null;
    status: StudentStatus;
    guardian_invitation_code_hash: string | null;
    guardian_invitation_expires_at: string | null;
    guardian_invitation_rotated_at: string | null;
    metadata: Json;
    created_by: string | null;
  };

export type Guardian = TenantScopedRow &
  SoftDeletableRow & {
    user_id: string;
    full_name: string;
    email: string;
    phone: string | null;
    identity_number: string | null;
    preferred_language: string;
    notification_preferences: Json;
    metadata: Json;
    verified_at: string | null;
    created_by: string | null;
  };

export type StudentGuardian = TenantScopedRow &
  SoftDeletableRow & {
    student_id: string;
    guardian_id: string;
    relationship: GuardianRelationship;
    is_primary: boolean;
    link_status: GuardianLinkStatus;
    can_pick_up: boolean;
    can_receive_notifications: boolean;
    emergency_contact: boolean;
    invitation_accepted_at: string | null;
    revoked_at: string | null;
    linked_by: string | null;
    metadata: Json;
  };

export type AiInsight = TenantScopedRow & {
  subject_id: string | null;
  student_id: string | null;
  insight_type: "risk" | "weak_topic" | "recommendation" | "celebration";
  title: string;
  summary: string;
  confidence_score: number;
  metadata: Json;
  created_at: string;
  updated_at: string;
};

type TableDefinition<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: {
    foreignKeyName: string;
    columns: string[];
    isOneToOne: boolean;
    referencedRelation: string;
    referencedColumns: string[];
  }[];
};

export type Database = {
  public: {
    Tables: {
      roles: TableDefinition<
        Role,
        {
          id?: string;
          name: UserRole;
          display_name: string;
          description?: string | null;
          is_system?: boolean;
          created_at?: string;
          updated_at?: string;
        },
        Partial<Omit<Role, "id" | "created_at">>
      >;
      schools: TableDefinition<
        School,
        {
          id?: string;
          name: string;
          slug: string;
          registration_number?: string | null;
          contact_email?: string | null;
          phone?: string | null;
          address?: Json;
          timezone?: string;
          status?: SchoolStatus;
          metadata?: Json;
          onboarding_completed_at?: string | null;
          created_by?: string | null;
          approved_by?: string | null;
          approved_at?: string | null;
          deleted_at?: string | null;
          created_at?: string;
          updated_at?: string;
        },
        Partial<Omit<School, "id" | "created_at">>
      >;
      users: TableDefinition<
        UserProfile,
        {
          id?: string;
          auth_user_id: string;
          school_id?: string | null;
          role_id?: string | null;
          role: UserRole;
          full_name: string;
          preferred_name?: string | null;
          email: string;
          phone?: string | null;
          avatar_url?: string | null;
          status?: UserStatus;
          last_seen_at?: string | null;
          email_verified_at?: string | null;
          metadata?: Json;
          created_by?: string | null;
          deleted_at?: string | null;
          created_at?: string;
          updated_at?: string;
        },
        Partial<Omit<UserProfile, "id" | "created_at">>
      >;
      students: TableDefinition<
        Student,
        {
          id?: string;
          school_id: string;
          user_id?: string | null;
          student_number: string;
          full_name: string;
          preferred_name?: string | null;
          date_of_birth?: string | null;
          gender?: string | null;
          class_name?: string | null;
          enrolled_on?: string | null;
          status?: StudentStatus;
          guardian_invitation_code_hash?: string | null;
          guardian_invitation_expires_at?: string | null;
          guardian_invitation_rotated_at?: string | null;
          metadata?: Json;
          created_by?: string | null;
          deleted_at?: string | null;
          created_at?: string;
          updated_at?: string;
        },
        Partial<Omit<Student, "id" | "created_at">>
      >;
      guardians: TableDefinition<
        Guardian,
        {
          id?: string;
          school_id: string;
          user_id: string;
          full_name: string;
          email: string;
          phone?: string | null;
          identity_number?: string | null;
          preferred_language?: string;
          notification_preferences?: Json;
          metadata?: Json;
          verified_at?: string | null;
          created_by?: string | null;
          deleted_at?: string | null;
          created_at?: string;
          updated_at?: string;
        },
        Partial<Omit<Guardian, "id" | "created_at">>
      >;
      student_guardians: TableDefinition<
        StudentGuardian,
        {
          id?: string;
          school_id: string;
          student_id: string;
          guardian_id: string;
          relationship: GuardianRelationship;
          is_primary?: boolean;
          link_status?: GuardianLinkStatus;
          can_pick_up?: boolean;
          can_receive_notifications?: boolean;
          emergency_contact?: boolean;
          invitation_accepted_at?: string | null;
          revoked_at?: string | null;
          linked_by?: string | null;
          metadata?: Json;
          deleted_at?: string | null;
          created_at?: string;
          updated_at?: string;
        },
        Partial<Omit<StudentGuardian, "id" | "created_at">>
      >;
      ai_insights: TableDefinition<AiInsight, Partial<AiInsight>, Partial<AiInsight>>;
    };
    Views: Record<string, never>;
    Functions: {
      current_user_profile_id: { Args: Record<string, never>; Returns: string | null };
      current_school_id: { Args: Record<string, never>; Returns: string | null };
      current_user_role: { Args: Record<string, never>; Returns: UserRole | null };
      is_super_admin: { Args: Record<string, never>; Returns: boolean };
      has_role: { Args: { required_role: UserRole }; Returns: boolean };
      can_access_school: { Args: { target_school_id: string }; Returns: boolean };
      can_access_student: { Args: { target_student_id: string }; Returns: boolean };
    };
    Enums: {
      user_role: UserRole;
      school_status: SchoolStatus;
      user_status: UserStatus;
      student_status: StudentStatus;
      guardian_relationship: GuardianRelationship;
      guardian_link_status: GuardianLinkStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};

export type Tables<T extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][T]["Row"];
export type TablesInsert<T extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][T]["Update"];
