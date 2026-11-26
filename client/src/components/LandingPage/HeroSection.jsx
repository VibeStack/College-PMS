import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import DashboardPreview from "./DashboardPreview";

export default function HeroSection() {
  const { darkMode } = useTheme();

  const mutedText = darkMode ? "text-[#9EA2A7]" : "text-[#626566]";

  const borderColor = darkMode ? "border-white/10" : "border-black/10";

  return (
    <section
      id="overview"
      className="grid scroll-mt-24 items-center gap-12 py-14 sm:py-20 lg:min-h-[680px] lg:grid-cols-2 lg:gap-16 lg:py-24"
    >
      {/* Hero content */}
      <div className="min-w-0">
        {/* Institutional label */}
        <div
          className={`mb-7 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 ${borderColor} ${
            darkMode ? "bg-white/5" : "bg-white/70"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-2 shrink-0 rounded-full ${
              darkMode ? "bg-[#C5C9CD]" : "bg-[#505456]"
            }`}
          />

          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs ${
              darkMode ? "text-[#C5C9CD]" : "text-[#505456]"
            }`}
          >
            The institutional workspace
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl xl:text-7xl">
          Elevating academic
          <span
            className={`block bg-clip-text pb-2 text-transparent ${
              darkMode
                ? "bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]"
                : "bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]"
            }`}
          >
            performance.
          </span>
        </h1>

        {/* Platform description */}
        <p
          className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg sm:leading-8 ${mutedText}`}
        >
          A unified institutional workspace for managing faculty and staff
          performance, academic contributions, structured appraisals and
          professional growth.
        </p>

        {/* Primary and secondary actions */}
        <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
          <Link
            to="/login"
            className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-6 py-3 text-sm font-semibold shadow-lg transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:hover:-translate-y-0.5 ${
              darkMode
                ? "bg-linear-to-br from-white via-[#D5D7D8] to-[#A4A9AD] text-[#0C0D0E] shadow-black/30"
                : "bg-linear-to-br from-[#414448] via-[#202122] to-[#0C0D0E] text-white shadow-black/15"
            }`}
          >
            Access portal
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

          <a
            href="#platform-preview"
            className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${borderColor} ${
              darkMode
                ? "bg-white/5 text-[#C5C9CD] hover:bg-white/10 hover:text-white"
                : "bg-white/60 text-[#505456] hover:bg-white hover:text-[#202122]"
            }`}
          >
            Explore platform
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M12 5v14m-6-6 6 6 6-6" />
            </svg>
          </a>
        </div>

        {/* Institutional identity */}
        <div className={`mt-10 border-t pt-6 ${borderColor}`}>
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`size-5 shrink-0 ${mutedText}`}
              aria-hidden="true"
            >
              <path d="m12 3 9 5H3l9-5Z" />
              <path d="M5 10v7m5-7v7m4-7v7m5-7v7M3 21h18M4 18h16" />
            </svg>

            <p
              className={`text-[10px] font-medium uppercase tracking-[0.16em] sm:text-xs ${mutedText}`}
            >
              Built for institutional excellence
            </p>
          </div>
        </div>
      </div>

      {/* Application demonstration */}
      <DashboardPreview />
    </section>
  );
}
