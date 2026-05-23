import {
  Bell,
  BookOpenCheck,
  BrainCircuit,
  Home,
  Medal,
  ScanFace,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export const navigationIcons = {
  bell: Bell,
  bookOpenCheck: BookOpenCheck,
  brainCircuit: BrainCircuit,
  home: Home,
  medal: Medal,
  scanFace: ScanFace,
  sparkles: Sparkles,
  usersRound: UsersRound,
} satisfies Record<string, LucideIcon>;

export type NavigationIconKey = keyof typeof navigationIcons;

export function getNavigationIcon(icon: NavigationIconKey) {
  return navigationIcons[icon];
}
