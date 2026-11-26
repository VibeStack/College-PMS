import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { LoginSuccessIcon } from "../../icons/LoginPage/LoginIcons";

export default function Step2LoginSuccess({ isDevPreview = false }) {
  const { darkMode } = useTheme();
  const { user } = useAuth();

  const userName = user?.name ? ` ${user.name}` : "";

  return (
    <div
      className={`w-full max-w-[460px] rounded-3xl border p-7 text-center sm:p-8 lg:p-9 ${
        darkMode
          ? "border-[#34373B] bg-[#18191B]"
          : "border-[#DDDFDF] bg-white shadow-xl shadow-black/5"
      }`}
    >
      <div className="mx-auto flex size-14 items-center justify-center">
        <LoginSuccessIcon className="size-12" />
      </div>

      <h1 className="mt-5 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
        Login successful.
      </h1>

      <p
        className={`mt-2 text-xs sm:text-sm leading-relaxed ${
          darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
        }`}
      >
        Welcome{userName} to your institutional workspace.
      </p>

      {/* Authenticated Workspace Row matching approved reference */}
      <div
        className={`mt-6 rounded-2xl border p-4 text-left ${
          darkMode
            ? "border-[#34373B] bg-[#111214]"
            : "border-[#E5E7E8] bg-[#F4F4F3]"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold">
            ✓
          </span>
          <div className="min-w-0">
            <span
              className={`block text-xs font-semibold ${
                darkMode ? "text-[#F1F2F3]" : "text-[#202122]"
              }`}
            >
              CPMS Workspace
            </span>
            <span
              className={`block text-[11px] ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              Successfully authenticated
            </span>
          </div>
        </div>

        {isDevPreview && (
          <div className="mt-2.5 border-t pt-2 text-[10px] font-mono opacity-50 border-black/5 dark:border-white/5">
            [DEV PREVIEW MODE — Unauthenticated visual state]
          </div>
        )}
      </div>

      {/* Return to homepage action */}
      <div className="mt-7">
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
