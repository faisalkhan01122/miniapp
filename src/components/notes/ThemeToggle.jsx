import { Moon, Sun } from "lucide-react";

function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-14 h-14 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center ${
        theme === "dark"
          ? "bg-gradient-to-br from-indigo-600 to-purple-600"
          : "bg-gradient-to-br from-amber-400 to-orange-500"
      }`}
    >
      {theme === "light" ? (
        <Sun
          className="w-6 h-6 text-white animate-spin-slow"
          style={{ animation: "spin 20s linear infinite" }}
        />
      ) : (
        <Moon className="w-6 h-6 text-white" />
      )}
    </button>
  );
}
export default ThemeToggle;
