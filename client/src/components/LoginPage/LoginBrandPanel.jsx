import { useTheme } from "../../context/ThemeContext";
import CPMSLogo from "../../icons/common/CPMSLogo";
import { ShieldCheckIcon } from "../../icons/LoginPage/LoginIcons";

export default function LoginBrandPanel() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`relative hidden flex-col justify-between overflow-hidden rounded-3xl border p-8 lg:flex lg:p-9 ${
        darkMode
          ? "border-[#34373B] bg-linear-to-b from-[#18191B] to-[#111214]"
          : "border-[#DDDFDF] bg-linear-to-b from-white via-[#F4F4F3] to-[#E5E7E8] shadow-sm"
      }`}
    >
      {/* Background ambient radial glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -left-16 -top-16 size-[320px] rounded-full blur-[80px] ${
          darkMode ? "bg-white/5" : "bg-black/5"
        }`}
      />

      {/* Central Visual Presentation: Architectural grid with concentric rings and official CPMSLogo */}
      <div className="relative my-auto flex min-h-[260px] items-center justify-center py-6">
        {/* Background Architectural Grid and Orbit Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {/* Subtle Grid Box */}
          <div
            className={`size-60 rounded-2xl border ${
              darkMode ? "border-white/5 bg-white/[0.01]" : "border-black/5 bg-black/[0.01]"
            } grid grid-cols-4 grid-rows-4`}
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className={`border-b border-r ${
                  darkMode ? "border-white/[0.03]" : "border-black/[0.03]"
                }`}
              />
            ))}
          </div>

          {/* Concentric Dashed Radar/Target Rings */}
          <div
            className={`absolute size-52 rounded-full border border-dashed ${
              darkMode ? "border-white/10" : "border-black/10"
            }`}
          />
          <div
            className={`absolute size-40 rounded-full border ${
              darkMode ? "border-white/15" : "border-black/15"
            }`}
          />
          <div
            className={`absolute size-28 rounded-full border border-dashed ${
              darkMode ? "border-white/10" : "border-black/10"
            }`}
          />
        </div>

        {/* Focal Point: The Official Finalized CPMS Logo (88x88px container with 48x48px icon) */}
        <div className="relative z-10 drop-shadow-2xl">
          <CPMSLogo
            className="size-24 rounded-2xl sm:size-26"
            iconClassName="size-12 sm:size-13"
          />
        </div>
      </div>

      {/* Brand Editorial Footer */}
      <div
        className={`relative border-t pt-6 ${
          darkMode ? "border-white/10" : "border-black/10"
        }`}
      >
        <span
          className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${
            darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
          }`}
        >
          The Institutional Workspace
        </span>

        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
          Excellence begins with purpose.
        </h2>

        <p
          className={`mt-2.5 text-xs leading-relaxed ${
            darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
          }`}
        >
          A unified workspace for academic contributions, performance management and
          professional growth.
        </p>

        <div className="mt-6 flex items-center gap-2 text-xs">
          <ShieldCheckIcon
            className={`size-4.5 shrink-0 ${
              darkMode ? "text-[#C5C9CD]" : "text-[#505456]"
            }`}
          />
          <span
            className={`font-medium ${
              darkMode ? "text-[#C5C9CD]" : "text-[#505456]"
            }`}
          >
            Authorized institutional access
          </span>
        </div>
      </div>
    </div>
  );
}
