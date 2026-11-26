import { useTheme } from "../../context/ThemeContext";

const faqs = [
  {
    question: "What is CPMS?",
    answer:
      "CPMS (College Performance Management System) is an internal digital platform specifically designed for our college to record academic contributions, track instructional workloads, manage publications, and conduct multi-tier annual performance appraisals.",
  },
  {
    question: "Who can access CPMS?",
    answer:
      "CPMS is restricted strictly to authorized college faculty, non-teaching staff, department heads, establishment branch officers, and college leadership. Public self-registration is disabled.",
  },
  {
    question: "Is CPMS intended for both teaching and non-teaching staff?",
    answer:
      "Yes. The platform includes dedicated appraisal rubrics and review cycles configured separately for teaching faculty and non-teaching staff based on their institutional duties.",
  },
  {
    question: "How are annual performance appraisals managed?",
    answer:
      "Appraisals follow a structured lifecycle: employees complete self-assessments with evidence uploads, followed by Head of Department evaluation, committee review, and administrative endorsement.",
  },
  {
    question: "How do I obtain access to my institutional account?",
    answer:
      "Employee accounts are created and provisioned by the institutional administrator. When an account is registered, employees receive their institutional credentials to log into the portal.",
  },
];

export default function FAQSection() {
  const { darkMode } = useTheme();

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="scroll-mt-24 border-t py-16 sm:py-24"
      style={{
        borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
      }}
    >
      <div className="mx-auto w-full max-w-4xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
            <span
              className={`size-1.5 rounded-full ${
                darkMode ? "bg-[#C5C9CD]" : "bg-[#505456]"
              }`}
            />
            <span className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}>
              FAQ
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            Everything you{" "}
            <span
              className={`bg-clip-text text-transparent ${
                darkMode
                  ? "bg-linear-to-r from-white via-[#C5C9CD] to-[#9EA2A7]"
                  : "bg-linear-to-r from-[#202122] via-[#505456] to-[#626566]"
              }`}
            >
              need to know.
            </span>
          </h2>
          <p
            className={`mt-3 text-base ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            Answers to common questions regarding CPMS access, appraisals, and records.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map(({ question, answer }, idx) => (
            <details
              key={idx}
              className={`group rounded-2xl border transition-all duration-200 ${
                darkMode
                  ? "border-[#34373B] bg-[#18191B]/80 open:bg-[#18191B]"
                  : "border-[#DDDFDF] bg-white shadow-xs open:shadow-sm"
              }`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between p-6 text-left font-medium focus-visible:outline-2 focus-visible:outline-offset-2">
                <span className="text-base font-semibold sm:text-lg">
                  {question}
                </span>
                <span
                  className={`ml-4 flex size-7 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 group-open:rotate-180 ${
                    darkMode
                      ? "border-[#515459] text-[#C5C9CD]"
                      : "border-[#B9BDC0] text-[#505456]"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="size-4"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <div
                className={`border-t px-6 pb-6 pt-4 text-sm leading-relaxed sm:text-base ${
                  darkMode
                    ? "border-white/5 text-[#9EA2A7]"
                    : "border-black/5 text-[#626566]"
                }`}
              >
                {answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
