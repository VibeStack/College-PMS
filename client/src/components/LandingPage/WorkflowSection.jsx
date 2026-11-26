import { useTheme } from "../../context/ThemeContext";

const workflowSteps = [
  {
    step: "01",
    title: "Document",
    description: "Faculty and staff record instructional work, research, and duties with supporting files.",
  },
  {
    step: "02",
    title: "Submit",
    description: "Annual appraisal dossier is locked and officially submitted for departmental review.",
  },
  {
    step: "03",
    title: "Review",
    description: "Department head and committee assess submissions against standard academic criteria.",
  },
  {
    step: "04",
    title: "Evaluate",
    description: "Institutional committee and establishment review evaluations for session endorsements.",
  },
  {
    step: "05",
    title: "Report",
    description: "College leadership accesses institutional metrics, compliance analytics, and audits.",
  },
];

export default function WorkflowSection() {
  const { darkMode } = useTheme();

  return (
    <section
      id="workflow"
      aria-label="Platform Workflow"
      className="scroll-mt-24 border-t py-16 sm:py-24"
      style={{
        borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
      }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
            <span
              className={`size-1.5 rounded-full ${
                darkMode ? "bg-[#C5C9CD]" : "bg-[#505456]"
              }`}
            />
            <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
              The Process
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            From individual contributions to{" "}
            <span
              className={`block bg-clip-text text-transparent sm:inline ${
                darkMode
                  ? "bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]"
                  : "bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]"
              }`}
            >
              institutional insights.
            </span>
          </h2>

          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            A multi-stage appraisal and appraisal workflow designed for transparency,
            academic fairness, and administrative rigor.
          </p>
        </div>

        {/* Workflow Steps Horizontal on desktop, stacked on mobile */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {workflowSteps.map(({ step, title, description }, idx) => (
            <div
              key={step}
              className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                darkMode
                  ? "border-[#34373B] bg-[#18191B]/80 hover:border-[#515459]"
                  : "border-[#DDDFDF] bg-white hover:border-[#B9BDC0] hover:shadow-md"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`flex size-10 items-center justify-center rounded-xl font-mono text-sm font-semibold transition-colors duration-200 ${
                      darkMode
                        ? "bg-[#222426] text-white group-hover:bg-white group-hover:text-black"
                        : "bg-[#F4F4F3] text-[#202122] group-hover:bg-[#202122] group-hover:text-white"
                    }`}
                  >
                    {step}
                  </span>
                  {idx < workflowSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`hidden text-xs font-mono lg:block ${
                        darkMode ? "text-[#515459]" : "text-[#B9BDC0]"
                      }`}
                    >
                      →
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-base font-semibold">{title}</h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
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
