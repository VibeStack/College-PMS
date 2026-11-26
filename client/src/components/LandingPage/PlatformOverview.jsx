import { useTheme } from "../../context/ThemeContext";

const valuePropositions = [
  {
    title: "Centralized documentation",
    description:
      "Organize academic contributions, instructional activities, and professional records within a unified institutional workspace.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
        aria-hidden="true"
      >
        <path d="M4 6h16M4 12h16M4 18h16" />
        <rect x="2" y="3" width="20" height="18" rx="3" />
      </svg>
    ),
  },
  {
    title: "Structured evaluation",
    description:
      "Support transparent appraisal cycles with structured self-assessments, multi-tier reviews, and consistent institutional metrics.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
        aria-hidden="true"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    title: "Institutional visibility",
    description:
      "Empower department heads and college leadership with real-time insight into scholarly output and faculty milestones.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
        aria-hidden="true"
      >
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
];

export default function PlatformOverview() {
  const { darkMode } = useTheme();

  return (
    <section
      id="platform-overview"
      aria-label="Platform Overview"
      className="scroll-mt-24 border-t py-16 sm:py-24"
      style={{
        borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
      }}
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
            <span
              className={`size-1.5 rounded-full ${
                darkMode ? "bg-[#C5C9CD]" : "bg-[#505456]"
              }`}
            />
            <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
              The Platform
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            One platform.{" "}
            <span
              className={`bg-clip-text text-transparent ${
                darkMode
                  ? "bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]"
                  : "bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]"
              }`}
            >
              A unified institutional vision.
            </span>
          </h2>

          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            Bring academic contributions, professional achievements, performance
            appraisals and institutional reviews together in a structured digital
            workspace.
          </p>
        </div>

        {/* Value propositions grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {valuePropositions.map(({ title, description, icon }, idx) => (
            <div
              key={title}
              className={`group relative rounded-2xl border p-7 transition-all duration-300 ${
                darkMode
                  ? "border-[#34373B] bg-[#18191B]/80 hover:border-[#515459] hover:bg-[#222426]/90"
                  : "border-[#DDDFDF] bg-white hover:border-[#B9BDC0] hover:shadow-md"
              }`}
            >
              <div
                className={`flex size-11 items-center justify-center rounded-xl transition-colors duration-200 ${
                  darkMode
                    ? "bg-[#222426] text-[#D5D7D8] group-hover:bg-white group-hover:text-[#0C0D0E]"
                    : "bg-[#F4F4F3] text-[#202122] group-hover:bg-[#202122] group-hover:text-white"
                }`}
              >
                {icon}
              </div>

              <div className="mt-6">
                <span
                  className={`text-xs font-mono font-medium tracking-wider ${
                    darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <h3 className="mt-1 text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
                  }`}
                >
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
