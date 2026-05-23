import { Medal } from "lucide-react";

import { ModulePlaceholder } from "@/components/sections/module-placeholder";

export default function RewardsPage() {
  return (
    <ModulePlaceholder
      title="Rewards and gamification foundation"
      description="XP, badges, streaks, achievements, and leaderboard-ready structures are represented in the student and reward contracts."
      icon={Medal}
      foundations={["XP points", "streak-ready profile data", "achievement and leaderboard rails"]}
    />
  );
}
