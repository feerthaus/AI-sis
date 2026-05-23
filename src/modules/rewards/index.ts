export const rewardsModule = {
  name: "rewards",
  tables: ["achievements", "reward_points"],
  capabilities: ["xp-points", "badges", "streaks", "leaderboard-ready"],
} as const;
