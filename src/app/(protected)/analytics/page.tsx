import { BrainCircuit } from "lucide-react";

import { ModulePlaceholder } from "@/components/sections/module-placeholder";

export default function AnalyticsPage() {
  return (
    <ModulePlaceholder
      title="AI analytics foundation"
      description="Weak-topic detection, risk signals, recommendations, and generated practice will build on typed insight and mastery models."
      icon={BrainCircuit}
      foundations={["weak topic insight types", "topic mastery tracking", "adaptive learning entry points"]}
    />
  );
}
