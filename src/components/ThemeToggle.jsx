import { useTheme } from "../contexts/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      id="theme-toggle-btn"
      onClick={toggleTheme}
      className="relative w-16 h-8 rounded-full transition-all duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 dark:focus:ring-offset-gray-900 cursor-pointer group"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #1e1b4b, #312e81)"
          : "linear-gradient(135deg, #fbbf24, #f59e0b)",
      }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {/* Track glow */}
      <span
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: isDark
            ? "0 0 16px rgba(139, 92, 246, 0.5)"
            : "0 0 16px rgba(251, 191, 36, 0.5)",
        }}
      />

      {/* Sliding knob */}
      <span
        className={`absolute top-1 left-1 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ease-in-out shadow-lg ${
          isDark
            ? "translate-x-8 bg-indigo-900"
            : "translate-x-0 bg-white"
        }`}
      >
        {/* Sun icon */}
        <svg
          className={`w-4 h-4 text-amber-500 transition-all duration-300 absolute ${
            isDark ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
            clipRule="evenodd"
          />
        </svg>

        {/* Moon icon */}
        <svg
          className={`w-4 h-4 text-purple-300 transition-all duration-300 absolute ${
            isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      </span>

      {/* Stars (visible in dark mode) */}
      <span
        className={`absolute top-1.5 left-2.5 w-1 h-1 bg-white rounded-full transition-all duration-500 ${
          isDark ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      />
      <span
        className={`absolute top-3 left-4.5 w-0.5 h-0.5 bg-purple-200 rounded-full transition-all duration-500 delay-75 ${
          isDark ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      />
      <span
        className={`absolute top-1 left-5 w-0.5 h-0.5 bg-indigo-200 rounded-full transition-all duration-500 delay-150 ${
          isDark ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      />
    </button>
  );
}

export default ThemeToggle;
