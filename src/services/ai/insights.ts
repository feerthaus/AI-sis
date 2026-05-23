import type { AiInsight } from "@/types/database";

export type InsightSeverity = "low" | "medium" | "high";

export type InsightCardModel = Pick<AiInsight, "id" | "title" | "summary" | "insight_type" | "confidence_score"> & {
  severity: InsightSeverity;
};

export function mapConfidenceToSeverity(confidenceScore: number): InsightSeverity {
  if (confidenceScore >= 0.8) {
    return "high";
  }

  if (confidenceScore >= 0.55) {
    return "medium";
  }

  return "low";
}
