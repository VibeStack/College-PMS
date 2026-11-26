import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const navigationLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#workflow" },
  { label: "User roles", href: "#roles" },
];

export default function LandingNavbar() {
  const { darkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        darkMode
          ? "border-white/10 bg-[#0C0D0E]/90 text-[#F1F2F3]"
          : "border-black/10 bg-[#F4F4F3]/90 text-[#202122]"
      }`}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <div
            className={`flex size-11 items-center justify-center rounded-xl shadow-sm ${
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
              className="size-6"
              aria-hidden="true"
            >
              <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
              <path d="M2 9h20M6 3l6 18L18 3" />
            </svg>
          </div>

          <div>
            <span className="block text-xl font-semibold leading-tight tracking-tight">
              CPMS<span className="opacity-40">.</span>
            </span>

            <span
              className={`hidden text-[10px] font-medium tracking-wide sm:block ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              Academic workspace
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navigationLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={`group relative whitespace-nowrap rounded-sm py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                darkMode
                  ? "text-[#9EA2A7] hover:text-white"
                  : "text-[#626566] hover:text-[#202122]"
              }`}
            >
              {label}

              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-300 motion-safe:group-hover:scale-x-100"
              />
            </a>
          ))}
        </div>

        {/* Navigation actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            className={`flex size-11 cursor-pointer items-center justify-center rounded-xl border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
              darkMode
                ? "border-white/10 bg-white/5 hover:bg-white/10"
                : "border-black/10 bg-white hover:bg-[#E5E7E8]"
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
              {darkMode ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </>
              ) : (
                <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
              )}
            </svg>
          </button>

          {/* Sign-in action */}
          <Link
            to="/login"
            onClick={closeMenu}
            className={`group hidden min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold shadow-sm transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:hover:-translate-y-0.5 sm:inline-flex ${
              darkMode
                ? "bg-linear-to-br from-white via-[#D5D7D8] to-[#A4A9AD] text-[#0C0D0E]"
                : "bg-linear-to-br from-[#414448] via-[#202122] to-[#0C0D0E] text-white"
            }`}
          >
            Sign in
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className={`flex size-11 cursor-pointer items-center justify-center rounded-xl border focus-visible:outline-2 focus-visible:outline-offset-4 lg:hidden ${
              darkMode
                ? "border-white/10 bg-white/5"
                : "border-black/10 bg-white"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="size-5"
              aria-hidden="true"
            >
              {isMenuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        hidden={!isMenuOpen}
        className={`border-t lg:hidden ${
          darkMode ? "border-white/10 bg-[#111214]" : "border-black/10 bg-white"
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-1 px-5 py-4 sm:px-8">
          {navigationLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
              className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 ${
                darkMode
                  ? "text-[#C5C9CD] hover:bg-white/5 hover:text-white"
                  : "text-[#505456] hover:bg-black/5 hover:text-[#202122]"
              }`}
            >
              {label}
            </a>
          ))}

          <Link
            to="/login"
            onClick={closeMenu}
            className={`mt-4 flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 ${
              darkMode
                ? "bg-linear-to-br from-white to-[#A4A9AD] text-[#0C0D0E]"
                : "bg-linear-to-br from-[#414448] to-[#0C0D0E] text-white"
            }`}
          >
            Sign in to CPMS
          </Link>
        </div>
      </div>
    </header>
  );
}
