import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

const rolesData = [
  {
    id: "faculty",
    label: "Faculty",
    icon: (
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
    ),
    headline: "Teaching, Research & Professional Excellence",
    description:
      "Maintain continuous academic records, log journal publications, verify instructional hours, and complete annual self-appraisal submissions with evidence.",
    highlights: [
      "Continuous self-service dossier updating",
      "Publication, patent, and citation tracking",
      "Instructional workload & lab verification",
      "Transparent appraisal feedback and status",
    ],
  },
  {
    id: "staff",
    label: "Non-Teaching Staff",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="size-5"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    headline: "Administrative & Operational Contributions",
    description:
      "Structured performance reviews for administrative, technical, and departmental staff based on institutional key performance parameters.",
    highlights: [
      "Operational achievement reporting",
      "Departmental service record tracking",
      "Training and skill enhancement logging",
      "Direct supervisor review workflow",
    ],
  },
  {
    id: "leadership",
    label: "Institutional Leadership & HODs",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="size-5"
      >
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      </svg>
    ),
    headline: "Institutional Oversight & Strategic Governance",
    description:
      "Comprehensive dashboards for Department Heads, Establishment Branch, and Principal to assess institutional benchmarks, promotions, and accreditations.",
    highlights: [
      "Department-wide appraisal review queues",
      "NAAC / NIRF performance compliance analytics",
      "Multi-stage endorsement and remarks system",
      "Institutional audit and historical session logs",
    ],
  },
];

export default function RoleExperience() {
  const { darkMode } = useTheme();
  const [activeTab, setActiveTab] = useState("faculty");

  const currentRole = rolesData.find((r) => r.id === activeTab) || rolesData[0];

  return (
    <section
      id="roles"
      aria-label="User Roles and Responsibilities"
      className={`scroll-mt-24 border-t py-16 sm:py-24 ${
        darkMode ? "border-white/10" : "border-black/10"
      }`}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
            <span
              className={`size-1.5 rounded-full ${
                darkMode ? "bg-[#C5C9CD]" : "bg-[#505456]"
              }`}
            />
            <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
              Built Around Your Responsibilities
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            Different responsibilities.{" "}
            <span
              className={`block bg-clip-text text-transparent sm:inline ${
                darkMode
                  ? "bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]"
                  : "bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]"
              }`}
            >
              One connected institution.
            </span>
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            Tailored digital workflows engineered specifically for each stakeholder in
            the academic hierarchy.
          </p>
        </div>

        {/* Role Tabs with Accessible ARIA */}
        <div
          role="tablist"
          aria-label="Institutional Roles"
          className="mt-12 flex flex-wrap gap-3"
        >
          {rolesData.map(({ id, label, icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                id={`role-tab-${id}`}
                aria-selected={isActive}
                aria-controls={`role-panel-${id}`}
                tabIndex={isActive ? 0 : -1}
                type="button"
                onClick={() => setActiveTab(id)}
                onKeyDown={(e) => {
                  const tabs = rolesData.map((r) => r.id);
                  const currentIndex = tabs.indexOf(activeTab);
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    const nextId = tabs[(currentIndex + 1) % tabs.length];
                    setActiveTab(nextId);
                    document.getElementById(`role-tab-${nextId}`)?.focus();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    const prevId = tabs[(currentIndex - 1 + tabs.length) % tabs.length];
                    setActiveTab(prevId);
                    document.getElementById(`role-tab-${prevId}`)?.focus();
                  }
                }}
                className={`inline-flex items-center gap-2.5 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? darkMode
                      ? "border-white/30 bg-white text-[#0C0D0E] shadow-sm"
                      : "border-black/30 bg-[#0C0D0E] text-white shadow-sm"
                    : darkMode
                    ? "border-[#34373B] bg-[#18191B] text-[#9EA2A7] hover:border-[#515459] hover:text-white"
                    : "border-[#DDDFDF] bg-white text-[#505456] hover:border-[#B9BDC0] hover:text-[#202122]"
                }`}
              >
                {icon}
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Role Content Panel */}
        <div
          role="tabpanel"
          id={`role-panel-${activeTab}`}
          aria-labelledby={`role-tab-${activeTab}`}
          tabIndex={0}
          className={`mt-8 rounded-2xl border p-8 transition-all duration-300 sm:p-10 focus-visible:outline-none ${
            darkMode
              ? "border-[#34373B] bg-[#18191B]/90"
              : "border-[#DDDFDF] bg-white shadow-md"
          }`}
        >
          <div className="max-w-3xl">
            <span
              className={`text-xs font-mono font-medium tracking-wide uppercase ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              Designated Experience
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              {currentRole.headline}
            </h3>
            <p
              className={`mt-4 text-base leading-relaxed ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              {currentRole.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {currentRole.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full text-xs ${
                      darkMode ? "bg-white/10 text-white" : "bg-black/10 text-black"
                    }`}
                  >
                    ✓
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      darkMode ? "text-[#F1F2F3]" : "text-[#202122]"
                    }`}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
