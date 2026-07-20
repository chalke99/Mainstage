import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "dark" | "light";

type AppState = {
  theme: Theme;
  navigationCollapsed: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  toggleNavigation: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "dark",
      navigationCollapsed: false,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      toggleNavigation: () =>
        set((state) => ({ navigationCollapsed: !state.navigationCollapsed })),
    }),
    {
      name: "mainstage-preferences",
      partialize: ({ theme, navigationCollapsed }) => ({ theme, navigationCollapsed }),
    },
  ),
);
