
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LandingPage from "./components/LandingPage/LandingPage";
import { useTheme } from "./context/ThemeContext";

function LoginPendingNotice() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 transition-colors duration-300 ${
        darkMode ? "bg-[#0C0D0E] text-[#F1F2F3]" : "bg-[#F4F4F3] text-[#202122]"
      }`}
    >
      <div
        className={`max-w-md w-full rounded-2xl border p-8 text-center shadow-xl ${
          darkMode ? "border-[#34373B] bg-[#18191B]" : "border-[#DDDFDF] bg-white"
        }`}
      >
        <div
          className={`mx-auto flex size-12 items-center justify-center rounded-xl shadow-xs ${
            darkMode
              ? "bg-linear-to-br from-white via-[#C5C9CD] to-[#9EA2A7] text-[#0C0D0E]"
              : "bg-linear-to-br from-[#505456] to-[#0C0D0E] text-white"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="size-6"
            aria-hidden="true"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>

        <h1 className="mt-5 text-xl font-semibold tracking-tight">
          Portal Authentication Pending
        </h1>

        <p
          className={`mt-2 text-sm leading-relaxed ${
            darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
          }`}
        >
          The institutional login endpoint and authentication service are scheduled
          for integration in the upcoming authentication development phase.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className={`inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:hover:-translate-y-0.5 ${
              darkMode
                ? "bg-linear-to-br from-white via-[#D5D7D8] to-[#A4A9AD] text-[#0C0D0E]"
                : "bg-linear-to-br from-[#414448] via-[#202122] to-[#0C0D0E] text-white"
            }`}
          >
            ← Return to Landing Page
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />

        {/* Authentication Routes (Pending Integration) */}
        <Route path="/login" element={<LoginPendingNotice />} />

        {/* Protected Routes */}
      </Routes>
    </BrowserRouter>
  );
}
