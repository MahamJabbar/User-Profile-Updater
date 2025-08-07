import { Sun, Moon } from "lucide-react";
import { useTheme } from "../ThemeContext";

export default function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} className="text-xl p-2 rounded-full hover:bg-white/20">
      {darkMode ? <Sun size={22} /> : <Moon size={22} />}
    </button>
  );
}
