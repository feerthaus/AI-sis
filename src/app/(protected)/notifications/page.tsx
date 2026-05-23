import { Bell } from "lucide-react";

import { ModulePlaceholder } from "@/components/sections/module-placeholder";

export default function NotificationsPage() {
  return (
    <ModulePlaceholder
      title="Notifications foundation"
      description="Guardian updates, attendance alerts, achievement celebrations, and AI summaries will share a tenant-safe notification rail."
      icon={Bell}
      foundations={["guardian engagement", "attendance alerts", "AI summary delivery"]}
    />
  );
}
