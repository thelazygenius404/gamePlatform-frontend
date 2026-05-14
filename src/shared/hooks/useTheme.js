import { useState, useEffect } from "react";

const THEME_KEY = "gamezone_theme";

export function useTheme() {
  // Initialise depuis le localStorage, ou "system" par défaut
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(THEME_KEY) || "system";
    }
    return "system";
  });

  // Applique la classe "dark" sur <html> en fonction du mode choisi
  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "light") {
      root.classList.remove("dark");
    } else {
      // Mode système : suit la préférence de l'OS
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const onChange = (e) => {
        if (e.matches) {
          root.classList.add("dark");
        } else {
          root.classList.remove("dark");
        }
      };
      onChange(media); // applique immédiatement
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    }
  }, [theme]);

  // Sauvegarde dans le localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Cycle : light → dark → system → light …
  const cycleTheme = () => {
    setTheme((prev) => {
      if (prev === "light") return "dark";
      if (prev === "dark") return "system";
      return "light";
    });
  };

  return { theme, setTheme, cycleTheme };
}