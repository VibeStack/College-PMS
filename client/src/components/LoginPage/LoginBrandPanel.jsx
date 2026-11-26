import { useTheme } from "../../context/ThemeContext";
import { LoginIllustration } from "../../icons/LoginPage/LoginIllustration";
import { ShieldCheckIcon } from "../../icons/LoginPage/LoginIcons";

export default function LoginBrandPanel() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`relative hidden flex-col justify-between overflow-hidden rounded-3xl border p-8 lg:flex lg:p-10 ${
        darkMode
          ? "border-[#34373B] bg-linear-to-b from-[#18191B] to-[#111214]"
          : "border-[#DDDFDF] bg-linear-to-b from-white via-[#F4F4F3] to-[#E5E7E8] shadow-sm"
      }`}
    >
      {/* Background radial glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -left-20 -top-20 size-[350px] rounded-full blur-[90px] ${
          darkMode ? "bg-white/5" : "bg-black/5"
        }`}
      />

      {/* Central Diamond Artwork */}
      <div className="relative my-auto flex items-center justify-center py-6">
        <LoginIllustration />
      </div>

      {/* Brand Messaging Footer */}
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
          className={`mt-3 text-xs leading-relaxed ${
            darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
          }`}
        >
          A unified workspace for academic contributions, performance management and
          professional growth.
        </p>

        <div className="mt-6 flex items-center gap-2 text-xs">
          <ShieldCheckIcon
            className={darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}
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
