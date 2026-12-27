import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type ThemeMode = "dark" | "light";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // ignore storage errors
    }
    return "dark";
  });

  const applyDomTheme = useCallback((next: ThemeMode, suppressTransitions: boolean) => {
    const root = document.documentElement;
    if (suppressTransitions) root.classList.add("theme-switching");

    if (next === "light") {
      root.setAttribute("data-theme", "light");
      document.getElementById("theme-color-meta")?.setAttribute("content", "#f7f6f2");
    } else {
      root.removeAttribute("data-theme");
      document.getElementById("theme-color-meta")?.setAttribute("content", "#05050a");
    }

    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // ignore
    }

    if (suppressTransitions) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => root.classList.remove("theme-switching"));
      });
    }
  }, []);

  useEffect(() => {
    applyDomTheme(theme, false);
  }, [theme, applyDomTheme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      applyDomTheme(next, true);
      return next;
    });
  }, [applyDomTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
