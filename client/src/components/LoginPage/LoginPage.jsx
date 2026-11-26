import { FormProvider, useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import LoginHeader from "./LoginHeader";
import LoginBrandPanel from "./LoginBrandPanel";
import Step1Credentials from "./Step1Credentials";
import Step2LoginSuccess from "./Step2LoginSuccess";

export default function LoginPage() {
  const { darkMode } = useTheme();
  const { user } = useAuth();

  const methods = useForm({
    defaultValues: {
      college_email_id: "",
      password: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const isAuthenticated = Boolean(user);

  return (
    <FormProvider {...methods}>
      <main
        className={`min-h-screen transition-colors duration-300 ${
          darkMode ? "bg-[#0C0D0E] text-[#F1F2F3]" : "bg-[#F4F4F3] text-[#202122]"
        }`}
      >
        {/* Background gradient */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 -z-20 ${
            darkMode
              ? "bg-linear-to-br from-[#0C0D0E] via-[#18191B] to-[#0C0D0E]"
              : "bg-linear-to-br from-white via-[#F4F4F3] to-[#D5D7D8]"
          }`}
        />

        {/* Ambient metallic glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed -right-40 -top-48 -z-10 size-[650px] rounded-full blur-[140px] ${
            darkMode ? "bg-[#C5C9CD]/10" : "bg-white/90"
          }`}
        />

        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
          {/* Header */}
          <LoginHeader />

          {/* Main Two-Column Box */}
          <div className="my-auto grid items-center gap-8 py-4 lg:grid-cols-2 lg:gap-12">
            <LoginBrandPanel />

            <div className="mx-auto w-full max-w-md">
              {isAuthenticated ? <Step2LoginSuccess /> : <Step1Credentials />}
            </div>
          </div>

          {/* Subtle Institutional Footer */}
          <footer className="pt-6 text-center text-xs opacity-60">
            College Performance Management System • Authorized Personnel Portal
          </footer>
        </div>
      </main>
    </FormProvider>
  );
}
