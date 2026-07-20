import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "dark" | "light";
export const OPENING_SCENE_VERSION = "0.2";

type AppState = {
  theme: Theme;
  navigationCollapsed: boolean;
  completedOpeningVersion: string | null;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  toggleNavigation: () => void;
  completeOpening: () => void;
  resetOpening: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "dark",
      navigationCollapsed: false,
      completedOpeningVersion: null,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      toggleNavigation: () =>
        set((state) => ({ navigationCollapsed: !state.navigationCollapsed })),
      completeOpening: () => set({ completedOpeningVersion: OPENING_SCENE_VERSION }),
      resetOpening: () => set({ completedOpeningVersion: null }),
    }),
    {
      name: "mainstage-preferences",
      partialize: ({ theme, navigationCollapsed, completedOpeningVersion }) => ({ theme, navigationCollapsed, completedOpeningVersion }),
    },
  ),
);
