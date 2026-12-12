const THEME_KEY = "crayon-case-theme";

export type ThemeMode = "dark" | "light";

export const useTheme = () => {
  // Dark is the default for the Crayon Case merch archive.
  const theme = useState<ThemeMode>("crayon-case-theme", () => "dark");

  const isDark = computed(() => theme.value === "dark");

  const applyTheme = (mode: ThemeMode) => {
    theme.value = mode;

    if (import.meta.client) {
      const root = document.documentElement;
      root.classList.toggle("dark", mode === "dark");
      root.style.colorScheme = mode;
      try {
        localStorage.setItem(THEME_KEY, mode);
      } catch {
        /* localStorage can be unavailable in private mode */
      }
    }
  };

  const initTheme = () => {
    if (!import.meta.client) return;

    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      /* ignore storage errors */
    }

    // Saved preference wins, otherwise fall back to dark.
    const initial: ThemeMode = saved === "light" ? "light" : "dark";
    theme.value = initial;
    document.documentElement.classList.toggle("dark", initial === "dark");
    document.documentElement.style.colorScheme = initial;
  };

  const toggleTheme = () => {
    applyTheme(isDark.value ? "light" : "dark");
  };

  return {
    theme,
    isDark,
    initTheme,
    toggleTheme,
    applyTheme,
  };
};
