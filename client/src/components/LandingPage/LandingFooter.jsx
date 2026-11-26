import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const currentYear = new Date().getFullYear();

export default function LandingFooter() {
  const { darkMode } = useTheme();

  return (
    <footer
      className={`border-t py-12 transition-colors duration-300 ${
        darkMode
          ? "border-white/10 bg-[#0C0D0E] text-[#9EA2A7]"
          : "border-black/10 bg-[#F4F4F3] text-[#626566]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        {/* Brand info */}
        <div className="flex items-center gap-3">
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
            <span
              className={`block text-lg font-semibold leading-tight tracking-tight ${
                darkMode ? "text-[#F1F2F3]" : "text-[#202122]"
              }`}
            >
              CPMS<span className="opacity-40">.</span>
            </span>
            <span className="text-xs">
              College Performance Management System
            </span>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="flex flex-wrap items-center gap-6 text-xs font-medium sm:gap-8">
          <a
            href="#overview"
            className={`transition-colors duration-200 ${
              darkMode ? "hover:text-white" : "hover:text-[#202122]"
            }`}
          >
            Overview
          </a>
          <a
            href="#features"
            className={`transition-colors duration-200 ${
              darkMode ? "hover:text-white" : "hover:text-[#202122]"
            }`}
          >
            Features
          </a>
          <a
            href="#workflow"
            className={`transition-colors duration-200 ${
              darkMode ? "hover:text-white" : "hover:text-[#202122]"
            }`}
          >
            How it works
          </a>
          <a
            href="#roles"
            className={`transition-colors duration-200 ${
              darkMode ? "hover:text-white" : "hover:text-[#202122]"
            }`}
          >
            User roles
          </a>
          <a
            href="#faq"
            className={`transition-colors duration-200 ${
              darkMode ? "hover:text-white" : "hover:text-[#202122]"
            }`}
          >
            FAQ
          </a>
          <Link
            to="/login"
            className={`font-semibold transition-colors duration-200 ${
              darkMode ? "text-[#D5D7D8] hover:text-white" : "text-[#202122] hover:text-black"
            }`}
          >
            Portal Login →
          </Link>
        </div>

        {/* Copyright notice */}
        <div className="text-xs">
          © {currentYear} CPMS. Internal Institutional Performance Platform.
        </div>
      </div>
    </footer>
  );
}
