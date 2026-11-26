import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

export default function FinalCTA() {
  const { darkMode } = useTheme();

  return (
    <section
      aria-label="Access CPMS Portal"
      className="scroll-mt-24 border-t py-16 sm:py-24"
      style={{
        borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
      }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div
          className={`relative overflow-hidden rounded-3xl border p-10 text-center sm:p-16 lg:p-20 ${
            darkMode
              ? "border-[#515459] bg-linear-to-b from-[#18191B] to-[#0C0D0E] shadow-2xl"
              : "border-[#DDDFDF] bg-linear-to-b from-white via-[#F4F4F3] to-[#E5E7E8] shadow-xl"
          }`}
        >
          {/* Subtle Ambient light */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 size-[450px] rounded-full blur-[100px] ${
              darkMode ? "bg-white/5" : "bg-black/5"
            }`}
          />

          <div className="relative mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
              <span
                className={`size-1.5 rounded-full ${
                  darkMode ? "bg-[#C5C9CD]" : "bg-[#505456]"
                }`}
              />
              <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
                Institutional Access
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Your contributions. Your growth.{" "}
              <span
                className={`block bg-clip-text text-transparent sm:inline ${
                  darkMode
                    ? "bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]"
                    : "bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]"
                }`}
              >
                One institutional workspace.
              </span>
            </h2>

            <p
              className={`mt-4 text-base leading-relaxed sm:text-lg ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              Access your CPMS workspace to manage your professional contributions and
              participate in the institutional performance management process.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/login"
                className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-7 py-3 text-sm font-semibold shadow-lg transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:hover:-translate-y-0.5 ${
                  darkMode
                    ? "bg-linear-to-br from-white via-[#D5D7D8] to-[#A4A9AD] text-[#0C0D0E] shadow-black/40"
                    : "bg-linear-to-br from-[#414448] via-[#202122] to-[#0C0D0E] text-white shadow-black/20"
                }`}
              >
                <span>Access CPMS portal</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="size-4"
                >
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </Link>

              <a
                href="#overview"
                className={`inline-flex min-h-12 items-center justify-center rounded-xl border px-6 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  darkMode
                    ? "border-[#34373B] bg-white/5 text-[#C5C9CD] hover:bg-white/10 hover:text-white"
                    : "border-[#DDDFDF] bg-white text-[#505456] hover:bg-white hover:text-[#202122]"
                }`}
              >
                Return to overview
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
