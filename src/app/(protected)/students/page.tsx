import { UsersRound } from "lucide-react";

import { ModulePlaceholder } from "@/components/sections/module-placeholder";

export default function StudentsPage() {
  return (
    <ModulePlaceholder
      title="Student management foundation"
      description="Student profiles will be tenant-scoped and connected to guardians, classes, rewards, attendance, and topic mastery."
      icon={UsersRound}
      foundations={["school_id isolation", "guardian relationship model", "student XP and streak contracts"]}
    />
  );
}
