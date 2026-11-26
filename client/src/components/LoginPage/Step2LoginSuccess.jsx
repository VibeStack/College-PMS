import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { LoginSuccessIcon } from "../../icons/LoginPage/LoginIcons";

export default function Step2LoginSuccess() {
  const { darkMode } = useTheme();
  const { user } = useAuth();

  const userName = user?.name ? ` ${user.name}` : "";

  return (
    <div
      className={`rounded-3xl border p-8 text-center sm:p-10 ${
        darkMode
          ? "border-[#34373B] bg-[#18191B]"
          : "border-[#DDDFDF] bg-white shadow-xl shadow-black/5"
      }`}
    >
      <div className="mx-auto flex size-16 items-center justify-center">
        <LoginSuccessIcon className="size-14" />
      </div>

      <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
        Login successful.
      </h1>

      <p
        className={`mt-2 text-sm leading-relaxed ${
          darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
        }`}
      >
        Welcome{userName} to your institutional workspace.
      </p>

      {/* Verified status badge */}
      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-500">
        <span>✓</span>
        <span>Successfully authenticated</span>
      </div>

      {/* Institutional explanation notice */}
      <div
        className={`mt-6 rounded-2xl border p-4 text-xs leading-relaxed ${
          darkMode
            ? "border-[#34373B] bg-[#111214] text-[#C5C9CD]"
            : "border-[#E5E7E8] bg-[#F4F4F3] text-[#505456]"
        }`}
      >
        Your account has been authenticated. Portal access will be available once the
        workspace dashboard is implemented in the upcoming phase.
      </div>

      {/* Return to homepage action */}
      <div className="mt-8">
        <Link
          to="/"
          className={`inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:hover:-translate-y-0.5 ${
            darkMode
              ? "bg-linear-to-br from-white via-[#D5D7D8] to-[#A4A9AD] text-[#0C0D0E] shadow-lg shadow-black/40"
              : "bg-linear-to-br from-[#414448] via-[#202122] to-[#0C0D0E] text-white shadow-md shadow-black/20"
          }`}
        >
          Return to homepage
        </Link>
      </div>
    </div>
  );
}
