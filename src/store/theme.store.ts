import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "dark" | "light";

type ThemeStore = {
  theme: Theme;
  toggleTheme: (theme: Theme) => void;
};

const applyThemeVariables = (theme: Theme) => {
  if (theme === "dark") {
    document.documentElement.style.setProperty("--bg-color", "hsl(220, 10%, 5%)");
    document.documentElement.style.setProperty("--text-color", "hsl(0, 0%, 100%)");
  } else {
    document.documentElement.style.setProperty("--bg-color", "hsl(0, 0%, 100%)");
    document.documentElement.style.setProperty("--text-color", "hsl(220, 10%, 5%)");
  }
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "dark",
      toggleTheme: (theme) => {
        applyThemeVariables(theme);
        set({ theme });
      },
    }),
    {
      name: "theme",
      onRehydrateStorage: () => (state) => {
        applyThemeVariables(state?.theme ?? "dark");
      },
    },
  ),
);
