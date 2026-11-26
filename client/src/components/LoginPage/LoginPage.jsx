import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

import LoginHeader from "./LoginHeader";
import LoginBrandPanel from "./LoginBrandPanel";
import Step1Credentials from "./Step1Credentials";
import Step2LoginSuccess from "./Step2LoginSuccess";

// Development-only visual debugging.
// Change to "2" to immediately preview the Step 2 Success screen in local dev.
const INITIAL_STEP = "1";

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

  // Explicit step state: "1" = Credentials, "2" = Success
  const [step, setStep] = useState(
    import.meta.env.DEV ? INITIAL_STEP : "1"
  );

  const nextStep = (customStep = "2") => {
    setStep(customStep);
  };

  const isDevPreview =
    import.meta.env.DEV &&
    step === "2" &&
    !user;

  const showSuccess =
    step === "2" &&
    (Boolean(user) || isDevPreview);

  return (
    <FormProvider {...methods}>
      <div
        className={`relative isolate min-h-dvh flex flex-col transition-colors duration-300 overflow-hidden ${
          darkMode ? "bg-[#0C0D0E] text-[#F1F2F3]" : "bg-[#F4F4F3] text-[#202122]"
        }`}
      >
        {/* Subtle page-level background gradient */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-20 ${
            darkMode
              ? "bg-linear-to-br from-[#0C0D0E] via-[#18191B] to-[#0C0D0E]"
              : "bg-linear-to-br from-white via-[#F4F4F3] to-[#D5D7D8]"
          }`}
        />

        {/* Ambient platinum lighting */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-40 -top-48 -z-10 size-[600px] rounded-full blur-[130px] ${
            darkMode ? "bg-[#C5C9CD]/10" : "bg-white/80"
          }`}
        />

        {/* Content Container */}
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-5 sm:px-6 sm:py-6 lg:px-10">
          <LoginHeader />

          <main className="my-auto flex flex-1 items-center py-6 sm:py-8">
            <div className="w-full">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                {/* Brand Panel */}
                <LoginBrandPanel />

                {/* Authentication Panel */}
                <div className="flex min-w-0 justify-center">
                  {showSuccess ? (
                    <Step2LoginSuccess isDevPreview={isDevPreview} />
                  ) : (
                    <Step1Credentials nextStep={nextStep} />
                  )}
                </div>
              </div>
            </div>
          </main>

          <footer className="pt-4 text-center text-xs opacity-50">
            College Performance Management System • Authorized Personnel Portal
          </footer>
        </div>
      </div>
    </FormProvider>
  );
}
