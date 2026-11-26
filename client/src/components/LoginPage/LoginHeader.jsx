import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

export default function LoginHeader() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="flex w-full items-center justify-between pb-6 sm:pb-8">
      {/* Brand Mini */}
      <Link
        to="/"
        className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div
          className={`flex size-10 items-center justify-center rounded-xl shadow-xs ${
            darkMode
              ? "bg-linear-to-br from-white via-[#C5C9CD] to-[#9EA2A7] text-[#0C0D0E]"
              : "bg-linear-to-br from-[#505456] to-[#0C0D0E] text-white"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
            aria-hidden="true"
          >
            <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
            <path d="M2 9h20M6 3l6 18L18 3" />
          </svg>
        </div>

        <div>
          <span className="block text-lg font-semibold leading-tight tracking-tight">
            CPMS<span className="opacity-40">.</span>
          </span>
          <span
            className={`text-[10px] font-medium tracking-wide ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            Institutional workspace
          </span>
        </div>
      </Link>

      {/* Header Actions */}
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className={`text-xs font-medium transition-colors hover:opacity-100 ${
            darkMode ? "text-[#9EA2A7] hover:text-white" : "text-[#626566] hover:text-[#202122]"
          }`}
        >
          ← Home
        </Link>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
          className={`flex size-9 items-center justify-center rounded-xl border transition-colors focus-visible:outline-2 ${
            darkMode
              ? "border-[#34373B] bg-[#18191B] text-[#C5C9CD] hover:border-[#515459] hover:text-white"
              : "border-[#DDDFDF] bg-white text-[#505456] hover:border-[#B9BDC0] hover:text-[#202122] shadow-xs"
          }`}
        >
          {darkMode ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-4"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
