import { useTheme } from "../../context/ThemeContext";

export default function ProductShowcase() {
  const { darkMode } = useTheme();

  return (
    <section
      id="product-showcase"
      aria-label="Product Showcase"
      className="scroll-mt-24 border-t py-16 sm:py-24"
      style={{
        borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
      }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Visual Showcase (Sample UI Mockup) */}
          <div
            className={`overflow-hidden rounded-2xl border p-6 sm:p-8 ${
              darkMode
                ? "border-[#34373B] bg-[#111214] shadow-2xl shadow-black/60"
                : "border-[#DDDFDF] bg-white shadow-xl shadow-black/5"
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4"
              style={{
                borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`size-2.5 rounded-full ${
                    darkMode ? "bg-white/30" : "bg-black/30"
                  }`}
                />
                <span className="text-xs font-semibold tracking-wide">
                  Annual Appraisal Dossier (Sample Review)
                </span>
              </div>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                  darkMode ? "bg-white/10 text-[#C5C9CD]" : "bg-black/5 text-[#505456]"
                }`}
              >
                AY 2025-26
              </span>
            </div>

            {/* Performance bars */}
            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className={darkMode ? "text-[#F1F2F3]" : "text-[#202122]"}>
                    Instructional & Teaching Work (Target: 100%)
                  </span>
                  <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
                    94% Verified
                  </span>
                </div>
                <div
                  className={`mt-2 h-2.5 w-full overflow-hidden rounded-full ${
                    darkMode ? "bg-[#222426]" : "bg-[#E5E7E8]"
                  }`}
                >
                  <div
                    className={`h-full rounded-full ${
                      darkMode
                        ? "bg-linear-to-r from-[#9EA2A7] to-white"
                        : "bg-linear-to-r from-[#505456] to-[#0C0D0E]"
                    }`}
                    style={{ width: "94%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className={darkMode ? "text-[#F1F2F3]" : "text-[#202122]"}>
                    Scholarly Publications & Projects (Citations: 140+)
                  </span>
                  <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
                    88%
                  </span>
                </div>
                <div
                  className={`mt-2 h-2.5 w-full overflow-hidden rounded-full ${
                    darkMode ? "bg-[#222426]" : "bg-[#E5E7E8]"
                  }`}
                >
                  <div
                    className={`h-full rounded-full ${
                      darkMode
                        ? "bg-linear-to-r from-[#9EA2A7] to-white"
                        : "bg-linear-to-r from-[#505456] to-[#0C0D0E]"
                    }`}
                    style={{ width: "88%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className={darkMode ? "text-[#F1F2F3]" : "text-[#202122]"}>
                    Institutional & Departmental Duties
                  </span>
                  <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
                    76%
                  </span>
                </div>
                <div
                  className={`mt-2 h-2.5 w-full overflow-hidden rounded-full ${
                    darkMode ? "bg-[#222426]" : "bg-[#E5E7E8]"
                  }`}
                >
                  <div
                    className={`h-full rounded-full ${
                      darkMode
                        ? "bg-linear-to-r from-[#9EA2A7] to-white"
                        : "bg-linear-to-r from-[#505456] to-[#0C0D0E]"
                    }`}
                    style={{ width: "76%" }}
                  />
                </div>
              </div>
            </div>

            {/* Verification sign-off box */}
            <div
              className={`mt-6 flex items-center justify-between rounded-xl border p-3.5 text-xs ${
                darkMode ? "border-[#34373B] bg-[#18191B]" : "border-[#E5E7E8] bg-[#F4F4F3]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 font-bold text-[10px]">
                  ✓
                </span>
                <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
                  HOD Review: Completed & Endorsed
                </span>
              </div>
              <span className={`text-[10px] ${darkMode ? "text-[#9EA2A7]" : "text-[#626566]"}`}>
                Timestamp: Verified
              </span>
            </div>
          </div>

          {/* Text storytelling side */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
              <span
                className={`size-1.5 rounded-full ${
                  darkMode ? "bg-[#C5C9CD]" : "bg-[#505456]"
                }`}
              />
              <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
                Product Showcase
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
              A clearer view of{" "}
              <span
                className={`bg-clip-text text-transparent ${
                  darkMode
                    ? "bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]"
                    : "bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]"
                }`}
              >
                institutional performance.
              </span>
            </h2>

            <p
              className={`mt-5 text-base leading-relaxed sm:text-lg ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              Organized contributions, appraisals, and institutional reviews. CPMS
              eliminates paper friction, providing transparent audit trails for
              every academic cycle.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "Structured Appraisal Workspaces",
                  desc: "Individual faculty members fill standardized categories with direct evidence uploads.",
                },
                {
                  title: "Department Oversight",
                  desc: "HODs review, add quantitative remarks, and sign off within structured deadlines.",
                },
                {
                  title: "Institutional Archives",
                  desc: "Leadership accesses historical session-by-session records for accreditations and promotions.",
                },
              ].map(({ title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div
                    className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full text-xs ${
                      darkMode ? "bg-white/10 text-white" : "bg-black/10 text-black"
                    }`}
                  >
                    ✓
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{title}</h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
                      }`}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
