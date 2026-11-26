import { useFormContext } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import FormInput from "../../common/FormControls/FormInput";
import FormPassword from "../../common/FormControls/FormPassword";
import { MailIcon, LockIcon } from "../../icons/common/FormControlIcons";
import {
  SpinnerIcon,
  ArrowRightIcon,
} from "../../icons/LoginPage/LoginIcons";

export default function Step1Credentials({ nextStep }) {
  const { darkMode } = useTheme();
  const { login } = useAuth();

  const {
    handleSubmit,
    setError,
    clearErrors,
    reset,
    formState: { errors, isSubmitting },
  } = useFormContext();

  const onSubmit = async (data) => {
    clearErrors("root.server");

    try {
      const response = await login({
        college_email_id: data.college_email_id.trim(),
        password: data.password,
      });

      if (response?.success) {
        // Clear sensitive password on genuine success
        reset({ college_email_id: data.college_email_id.trim(), password: "" });
        if (nextStep) nextStep("2");
        return;
      }

      setError("root.server", {
        type: "server",
        message: "Unable to sign in. Please verify your credentials.",
      });
    } catch (err) {
      const status = err.response?.status;
      const errorData = err.response?.data;

      if (status === 401) {
        setError("root.server", {
          type: "server",
          message: "Invalid college email or password. Please check your credentials.",
        });
      } else if (status === 403) {
        setError("root.server", {
          type: "server",
          message: "Access restricted. Please contact your college administrator.",
        });
      } else if (status === 419) {
        setError("root.server", {
          type: "server",
          message: "Session expired or CSRF token mismatch. Please try again.",
        });
      } else if (status === 422 && errorData?.errors) {
        Object.entries(errorData.errors).forEach(([field, messages]) => {
          setError(field, {
            type: "server",
            message: Array.isArray(messages) ? messages[0] : messages,
          });
        });
      } else if (status === 429) {
        setError("root.server", {
          type: "server",
          message: "Too many sign-in attempts. Please wait a few moments before trying again.",
        });
      } else if (status === 404 || status === 405) {
        setError("root.server", {
          type: "server",
          message: "Sign-in endpoint is temporarily unavailable. Please try again later.",
        });
      } else {
        setError("root.server", {
          type: "server",
          message: "Unable to reach the authentication service. Please check your network.",
        });
      }
    }
  };

  return (
    <div
      className={`w-full max-w-[460px] rounded-3xl border p-7 sm:p-8 lg:p-9 ${
        darkMode
          ? "border-[#34373B] bg-[#18191B]"
          : "border-[#DDDFDF] bg-white shadow-xl shadow-black/5"
      }`}
    >
      <div className="mb-6">
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
            darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
          }`}
        >
          Portal Access
        </span>
        <h1 className="mt-1 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
          Welcome back.
        </h1>
        <p
          className={`mt-1.5 text-xs sm:text-sm ${
            darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
          }`}
        >
          Sign in using your institutional credentials.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* College Email Input */}
        <FormInput
          name="college_email_id"
          label="College email"
          type="email"
          placeholder="Enter college email"
          autoComplete="username"
          leadingIcon={<MailIcon />}
          rules={{
            required: "College email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          }}
        />

        {/* Password Input */}
        <FormPassword
          name="password"
          label="Password"
          placeholder="Enter password"
          autoComplete="current-password"
          leadingIcon={<LockIcon />}
          rules={{
            required: "Password is required",
          }}
        />

        {/* Form-level Server Error Message */}
        {errors.root?.server?.message && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-500"
          >
            <span className="font-bold">✕</span>
            <span className="leading-relaxed">{errors.root.server.message}</span>
          </div>
        )}

        {/* Submit Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className={`group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed motion-safe:hover:-translate-y-0.5 ${
              darkMode
                ? "bg-linear-to-br from-white via-[#D5D7D8] to-[#A4A9AD] text-[#0C0D0E] shadow-lg shadow-black/40"
                : "bg-linear-to-br from-[#414448] via-[#202122] to-[#0C0D0E] text-white shadow-md shadow-black/20"
            }`}
          >
            {isSubmitting ? (
              <>
                <SpinnerIcon className="size-4 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign in to CPMS</span>
                <ArrowRightIcon className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Administrator Guidance */}
      <div className="mt-7 text-center text-xs">
        <p className={darkMode ? "text-[#9EA2A7]" : "text-[#626566]"}>
          Need access? Contact your college administrator.
        </p>
      </div>
    </div>
  );
}
