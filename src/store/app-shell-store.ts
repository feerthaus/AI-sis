import { create } from "zustand";

type AppShellState = {
  activeChildId: string | null;
  setActiveChildId: (studentId: string | null) => void;
};

export const useAppShellStore = create<AppShellState>((set) => ({
  activeChildId: null,
  setActiveChildId: (studentId) => set({ activeChildId: studentId }),
}));
