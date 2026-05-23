import { ScanFace } from "lucide-react";

import { ModulePlaceholder } from "@/components/sections/module-placeholder";

export default function AttendancePage() {
  return (
    <ModulePlaceholder
      title="Attendance automation foundation"
      description="Mobile attendance will support fast teacher workflows, guardian visibility, notifications, and historical analytics."
      icon={ScanFace}
      foundations={["daily capture flow", "guardian notification hooks", "attendance analytics contracts"]}
    />
  );
}
