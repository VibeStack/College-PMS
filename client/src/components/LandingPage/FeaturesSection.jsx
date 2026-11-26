import { useTheme } from "../../context/ThemeContext";

export default function FeaturesSection() {
  const { darkMode } = useTheme();

  return (
    <section
      id="features"
      aria-label="Platform Capabilities"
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
              Platform Capabilities
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            Everything performance management needs.{" "}
            <span
              className={`block bg-clip-text text-transparent sm:inline ${
                darkMode
                  ? "bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]"
                  : "bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]"
              }`}
            >
              In one workspace.
            </span>
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            Purpose-built modules designed specifically around academic career stages,
            scholarly responsibilities, and institutional review criteria.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-3">
          {/* Card 1: Large Performance Appraisals card (Col span 2) */}
          <div
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-300 md:col-span-2 ${
              darkMode
                ? "border-[#34373B] bg-[#18191B]/80 hover:border-[#515459]"
                : "border-[#DDDFDF] bg-white hover:border-[#B9BDC0] hover:shadow-md"
            }`}
          >
            <div>
              <div
                className={`flex size-10 items-center justify-center rounded-xl ${
                  darkMode ? "bg-[#222426] text-[#D5D7D8]" : "bg-[#F4F4F3] text-[#202122]"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="size-5"
                >
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <rect x="8" y="2" width="8" height="4" rx="1" />
                  <path d="m9 14 2 2 4-4" />
                </svg>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight">
                Performance appraisals
              </h3>
              <p
                className={`mt-2 max-w-xl text-sm leading-relaxed ${
                  darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
                }`}
              >
                Structured documentation and multi-tiered evaluation of annual faculty
                activities with standardized self-assessments and verified criteria.
              </p>
            </div>

            {/* Illustrative mini workflow checklist inside card */}
            <div
              className={`mt-8 rounded-xl border p-4 ${
                darkMode ? "border-[#34373B] bg-[#111214]" : "border-[#E5E7E8] bg-[#F4F4F3]"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-medium">
                <span className={darkMode ? "text-[#C5C9CD]" : "text-[#202122]"}>
                  Appraisal Submission Stages (Sample)
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] ${
                    darkMode ? "bg-white/10 text-[#D5D7D8]" : "bg-black/5 text-[#505456]"
                  }`}
                >
                  Verified Workflow
                </span>
              </div>
              <div className="mt-3 space-y-2.5">
                {[
                  "Self Appraisal Form & Evidence Uploaded",
                  "Head of Department (HOD) Assessment & Scoring",
                  "Academic Committee Review & Final Institutional Archiving",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs">
                    <span
                      className={`flex size-4.5 items-center justify-center rounded-full text-[10px] ${
                        idx === 0
                          ? darkMode
                            ? "bg-white text-black font-bold"
                            : "bg-[#0C0D0E] text-white"
                          : darkMode
                          ? "border border-[#515459] text-[#9EA2A7]"
                          : "border border-[#B9BDC0] text-[#626566]"
                      }`}
                    >
                      ✓
                    </span>
                    <span
                      className={
                        idx === 0
                          ? darkMode
                            ? "text-[#F1F2F3] font-medium"
                            : "text-[#202122] font-medium"
                          : darkMode
                          ? "text-[#9EA2A7]"
                          : "text-[#626566]"
                      }
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Research and Publications (Col span 1) */}
          <div
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-300 ${
              darkMode
                ? "border-[#34373B] bg-[#18191B]/80 hover:border-[#515459]"
                : "border-[#DDDFDF] bg-white hover:border-[#B9BDC0] hover:shadow-md"
            }`}
          >
            <div>
              <div
                className={`flex size-10 items-center justify-center rounded-xl ${
                  darkMode ? "bg-[#222426] text-[#D5D7D8]" : "bg-[#F4F4F3] text-[#202122]"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="size-5"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight">
                Research & publications
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
                }`}
              >
                Document research papers, peer-reviewed journals, citations, conference
                proceedings, patents, and sponsored R&D projects.
              </p>
            </div>

            {/* Illustrative mini publication preview */}
            <div
              className={`mt-8 rounded-xl border p-4 ${
                darkMode ? "border-[#34373B] bg-[#111214]" : "border-[#E5E7E8] bg-[#F4F4F3]"
              }`}
            >
              <span className={`text-[11px] font-mono ${darkMode ? "text-[#9EA2A7]" : "text-[#626566]"}`}>
                Recent Scholarly Entries (Illustrative)
              </span>
              <div className="mt-2 space-y-2">
                <div className="truncate text-xs font-medium">
                  IEEE Transactions on Distributed Systems (2025)
                </div>
                <div
                  className={`flex items-center gap-2 text-[10px] ${
                    darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
                  }`}
                >
                  <span>Indexed: Scopus</span>
                  <span>•</span>
                  <span>Impact Factor: 4.8</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Teaching and Academic Contributions */}
          <div
            className={`group rounded-2xl border p-6 transition-all duration-300 ${
              darkMode
                ? "border-[#34373B] bg-[#18191B]/80 hover:border-[#515459]"
                : "border-[#DDDFDF] bg-white hover:border-[#B9BDC0] hover:shadow-md"
            }`}
          >
            <div
              className={`flex size-9 items-center justify-center rounded-lg ${
                darkMode ? "bg-[#222426] text-[#D5D7D8]" : "bg-[#F4F4F3] text-[#202122]"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="size-4.5"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                <path d="M6 6h10M6 10h10" />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-semibold">Teaching & instructional work</h3>
            <p
              className={`mt-2 text-xs leading-relaxed ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              Log course allocations, lecture hours, laboratory sessions, syllabus coverage,
              and project mentorship.
            </p>
          </div>

          {/* Card 4: Professional Development */}
          <div
            className={`group rounded-2xl border p-6 transition-all duration-300 ${
              darkMode
                ? "border-[#34373B] bg-[#18191B]/80 hover:border-[#515459]"
                : "border-[#DDDFDF] bg-white hover:border-[#B9BDC0] hover:shadow-md"
            }`}
          >
            <div
              className={`flex size-9 items-center justify-center rounded-lg ${
                darkMode ? "bg-[#222426] text-[#D5D7D8]" : "bg-[#F4F4F3] text-[#202122]"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="size-4.5"
              >
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-semibold">Professional development</h3>
            <p
              className={`mt-2 text-xs leading-relaxed ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              Record FDPs, specialized workshops, certifications, industry trainings,
              and pedagogical contributions.
            </p>
          </div>

          {/* Card 5: Performance Reports & Analytics */}
          <div
            className={`group rounded-2xl border p-6 transition-all duration-300 ${
              darkMode
                ? "border-[#34373B] bg-[#18191B]/80 hover:border-[#515459]"
                : "border-[#DDDFDF] bg-white hover:border-[#B9BDC0] hover:shadow-md"
            }`}
          >
            <div
              className={`flex size-9 items-center justify-center rounded-lg ${
                darkMode ? "bg-[#222426] text-[#D5D7D8]" : "bg-[#F4F4F3] text-[#202122]"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="size-4.5"
              >
                <path d="M12 20V10M18 20V4M6 20v-4" />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-semibold">Institutional reports</h3>
            <p
              className={`mt-2 text-xs leading-relaxed ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              Generate structured compliance reports, NAAC/NIRF documentation dossiers,
              and department summaries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
