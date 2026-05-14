import { useTheme } from "../hooks/useTheme.js";

export default function ThemeToggle() {
  const { theme, cycleTheme } = useTheme();

  const icons = {
    light: "☀️",
    dark: "🌙",
    system: "💻",
  };

  return (
    <button
      onClick={cycleTheme}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      title={`Thème : ${theme}`}
    >
      {icons[theme]}
    </button>
  );
}