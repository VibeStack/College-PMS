import { useTheme } from "../../context/ThemeContext";

const navigationItems = [
  { label: "Overview", icon: "overview" },
  { label: "Appraisals", icon: "clipboard" },
  { label: "Teaching", icon: "book" },
  { label: "Research", icon: "graduation" },
  { label: "Reviews", icon: "review" },
  { label: "Reports", icon: "chart" },
];

const metrics = [
  { label: "Appraisals", value: "04", icon: "clipboard" },
  { label: "Teaching", value: "12", icon: "book" },
  { label: "Research", value: "08", icon: "graduation" },
];

const recentAppraisals = [
  {
    title: "Teaching contributions",
    status: "Submitted",
    icon: "check",
  },
  {
    title: "Research documentation",
    status: "In review",
    icon: "clock",
  },
  {
    title: "Annual self-appraisal",
    status: "Draft",
    icon: "file",
  },
];

const chartBars = [
  "h-[30%]",
  "h-[48%]",
  "h-[40%]",
  "h-[60%]",
  "h-[52%]",
  "h-[72%]",
  "h-[63%]",
  "h-[82%]",
  "h-[74%]",
  "h-[92%]",
  "h-[84%]",
  "h-full",
];

const iconPaths = {
  overview: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),

  clipboard: (
    <>
      <rect x="8" y="3" width="8" height="4" rx="1" />
      <path d="M16 5h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3" />
      <path d="m8 14 3 3 5-6" />
    </>
  ),

  book: (
    <>
      <path d="M12 7C9 4 5 4 2 5v15c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 2Z" />
      <path d="M12 7v14" />
    </>
  ),

  graduation: (
    <>
      <path d="m2 9 10-5 10 5-10 5-10-5Z" />
      <path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7" />
    </>
  ),

  review: (
    <>
      <path d="m3 6 2 2 4-4M12 6h9M3 13l2 2 4-4M12 13h9M3 20l2 2 4-4M12 20h9" />
    </>
  ),

  chart: (
    <>
      <path d="M3 3v18h18M7 15l5-5 4 3 5-7" />
    </>
  ),

  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),

  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </>
  ),

  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </>
  ),

  diamond: (
    <>
      <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
      <path d="M2 9h20M6 3l6 18L18 3" />
    </>
  ),

  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
    </>
  ),
};

function PreviewIcon({ name, className = "size-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

export default function DashboardPreview() {
  const { darkMode } = useTheme();

  const mutedText = darkMode ? "text-[#9EA2A7]" : "text-[#626566]";

  const borderColor = darkMode ? "border-white/10" : "border-black/10";

  const cardSurface = darkMode ? "bg-[#222426]" : "bg-[#F4F4F3]";

  const metallicSurface = darkMode
    ? "bg-linear-to-br from-[#515459] to-[#303236]"
    : "bg-linear-to-br from-white to-[#B9BDC0]";

  return (
    <figure id="platform-preview" className="relative min-w-0 scroll-mt-28">
      {/* Ambient metallic glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-8 -z-10 rounded-full blur-3xl ${
          darkMode ? "bg-[#C5C9CD]/10" : "bg-[#A4A9AD]/25"
        }`}
      />

      {/* Premium metallic frame */}
      <div
        className={`rounded-[28px] border p-2 shadow-2xl sm:p-2.5 ${
          darkMode
            ? "border-white/15 bg-linear-to-br from-[#515459] via-[#18191B] to-[#0C0D0E] shadow-black/50"
            : "border-white bg-linear-to-br from-white via-[#E5E7E8] to-[#B9BDC0] shadow-black/15"
        }`}
      >
        {/* Application window */}
        <div
          className={`overflow-hidden rounded-[20px] border ${borderColor} ${
            darkMode ? "bg-[#18191B] text-[#F1F2F3]" : "bg-white text-[#202122]"
          }`}
        >
          {/* Window title bar */}
          <div
            className={`flex items-center justify-between gap-2 border-b px-4 py-3.5 ${borderColor}`}
          >
            <div className="flex shrink-0 gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((item) => (
                <span
                  key={item}
                  className={`size-2 rounded-full ${
                    darkMode ? "bg-[#515459]" : "bg-[#D5D7D8]"
                  }`}
                />
              ))}
            </div>

            <div
              className={`flex items-center gap-1.5 text-[10px] font-medium ${mutedText}`}
            >
              <PreviewIcon name="lock" className="size-3" />

              <span>CPMS / Workspace</span>
            </div>

            <div
              className={`size-3 rounded-sm border ${borderColor}`}
              aria-hidden="true"
            />
          </div>

          <div className="flex">
            {/* Illustrative sidebar */}
            <div
              className={`hidden w-30 shrink-0 flex-col border-r p-3 sm:flex ${borderColor} ${
                darkMode ? "bg-[#111214]" : "bg-[#F4F4F3]"
              }`}
            >
              {/* Sidebar branding */}
              <div className="mb-7 flex items-center gap-2">
                <div
                  className={`flex size-7 shrink-0 items-center justify-center rounded-lg ${metallicSurface}`}
                >
                  <PreviewIcon name="diamond" className="size-4" />
                </div>

                <span className="text-xs font-semibold tracking-tight">
                  CPMS.
                </span>
              </div>

              <p
                className={`mb-3 text-[9px] font-semibold uppercase tracking-widest ${mutedText}`}
              >
                Workspace
              </p>

              {/* Static sidebar items */}
              <div className="space-y-1.5">
                {navigationItems.map(({ label, icon }, index) => (
                  <div
                    key={label}
                    className={`flex items-center gap-2 rounded-lg px-2 py-2.5 text-[10px] font-medium ${
                      index === 0
                        ? darkMode
                          ? "bg-[#34373B] text-white"
                          : "bg-[#D5D7D8] text-[#202122]"
                        : mutedText
                    }`}
                  >
                    <PreviewIcon name={icon} className="size-3.5 shrink-0" />

                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {/* Faculty workspace identity */}
              <div className="mt-auto pt-8">
                <div
                  className={`flex items-center gap-2 border-t pt-4 ${borderColor}`}
                >
                  <div
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full ${metallicSurface}`}
                  >
                    <PreviewIcon name="user" className="size-3.5" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold">Faculty</p>

                    <p className={`text-[9px] ${mutedText}`}>Workspace</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dashboard main content */}
            <div className="min-w-0 flex-1 p-3 sm:p-4">
              {/* Dashboard heading */}
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-base font-semibold tracking-tight sm:text-lg">
                    Performance overview
                  </p>

                  <p className={`mt-1 text-[10px] ${mutedText}`}>
                    Academic performance workspace
                  </p>
                </div>

                <span
                  className={`rounded-md border px-2 py-1 text-[9px] font-medium ${borderColor} ${mutedText}`}
                >
                  Sample data
                </span>
              </div>

              {/* Performance metrics */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {metrics.map(({ label, value, icon }) => (
                  <div
                    key={label}
                    className={`min-w-0 rounded-xl border p-2.5 ${borderColor} ${cardSurface}`}
                  >
                    <div
                      className={`mb-3 flex size-8 items-center justify-center rounded-lg shadow-sm ${metallicSurface}`}
                    >
                      <PreviewIcon name={icon} className="size-4" />
                    </div>

                    <p className="text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
                      {value}
                    </p>

                    <p className={`mt-1 text-[10px] font-medium ${mutedText}`}>
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Academic contributions chart */}
              <div
                className={`mt-3 rounded-xl border p-3 ${borderColor} ${cardSurface}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold">
                    Academic contributions
                  </p>

                  <PreviewIcon name="chart" className={`size-4 ${mutedText}`} />
                </div>

                {/* Chart area */}
                <div aria-hidden="true" className="relative mt-5 h-24">
                  {/* Horizontal chart grid */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                    {[0, 1, 2, 3].map((line) => (
                      <div
                        key={line}
                        className={`border-t border-dashed ${borderColor}`}
                      />
                    ))}
                  </div>

                  {/* Metallic chart bars */}
                  <div className="relative flex h-full items-end gap-1.5">
                    {chartBars.map((height, index) => (
                      <div
                        key={index}
                        className={`flex-1 rounded-t-sm ${height} ${
                          darkMode
                            ? "bg-linear-to-t from-[#34373B] via-[#777C81] to-[#C5C9CD]"
                            : "bg-linear-to-t from-[#B9BDC0] via-[#777C81] to-[#505456]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Chart labels */}
                <div
                  aria-hidden="true"
                  className={`mt-3 flex justify-between text-[9px] ${mutedText}`}
                >
                  {["Jan", "Mar", "May", "Jul", "Sep", "Nov"].map((month) => (
                    <span key={month}>{month}</span>
                  ))}
                </div>
              </div>

              {/* Recent appraisal activity */}
              <div
                className={`mt-3 overflow-hidden rounded-xl border ${borderColor}`}
              >
                <div className={`border-b px-3 py-3 ${borderColor}`}>
                  <p className="text-[11px] font-semibold">Recent appraisals</p>
                </div>

                {recentAppraisals.map(({ title, status, icon }, index) => (
                  <div
                    key={title}
                    className={`flex items-center justify-between gap-2 px-3 py-3 ${
                      index !== recentAppraisals.length - 1
                        ? `border-b ${borderColor}`
                        : ""
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <PreviewIcon
                        name={icon}
                        className={`size-3.5 shrink-0 ${mutedText}`}
                      />

                      <p className="text-[10px] font-medium leading-relaxed">
                        {title}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-medium ${borderColor} ${cardSurface} ${mutedText}`}
                    >
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className={`mt-4 text-center text-[11px] ${mutedText}`}>
        Illustrative platform preview · Sample data
      </figcaption>
    </figure>
  );
}
