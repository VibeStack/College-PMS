/**
 * CPMS Reusable Form Control Styling Tokens
 * Pure static Tailwind CSS 4 utility classes for the Black Diamond & Platinum theme.
 */

export const formControlTokens = {
  field: "w-full",
  labelWrapper: "flex items-center justify-between mb-1.5",
  label: "text-xs font-semibold tracking-wide",
  labelOptional: "text-[10px] font-normal tracking-normal opacity-60 ml-1.5",
  helperText: "mt-1.5 text-xs leading-normal",
  errorText: "mt-1.5 text-xs font-medium text-rose-500 flex items-center gap-1",
  errorSlot: "min-h-[20px]",

  getInputClass({ darkMode, error, disabled, readOnly, hasLeadingIcon, hasTrailingIcon, extra = "" }) {
    const base =
      "w-full h-11 text-sm rounded-xl border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

    const padding = [
      hasLeadingIcon ? "pl-10" : "pl-3.5",
      hasTrailingIcon ? "pr-10" : "pr-3.5",
      "py-2.5",
    ].join(" ");

    let themeAndState = "";

    if (disabled) {
      themeAndState = darkMode
        ? "bg-[#111214] text-[#9EA2A7] border-[#34373B] cursor-not-allowed opacity-60"
        : "bg-[#E5E7E8] text-[#626566] border-[#DDDFDF] cursor-not-allowed opacity-60";
    } else if (readOnly) {
      themeAndState = darkMode
        ? "bg-[#18191B] text-[#C5C9CD] border-[#34373B] cursor-default"
        : "bg-[#F4F4F3] text-[#505456] border-[#DDDFDF] cursor-default";
    } else if (error) {
      themeAndState = darkMode
        ? "bg-[#18191B] text-[#F1F2F3] border-rose-500/80 focus-visible:outline-rose-500 placeholder:text-[#9EA2A7]/50"
        : "bg-white text-[#202122] border-rose-500 focus-visible:outline-rose-500 placeholder:text-[#626566]/60";
    } else {
      themeAndState = darkMode
        ? "bg-[#18191B] text-[#F1F2F3] border-[#34373B] hover:border-[#515459] focus-visible:border-white focus-visible:outline-white placeholder:text-[#9EA2A7]/60"
        : "bg-white text-[#202122] border-[#DDDFDF] hover:border-[#B9BDC0] focus-visible:border-[#0C0D0E] focus-visible:outline-[#0C0D0E] placeholder:text-[#626566]/70 shadow-xs";
    }

    return [base, padding, themeAndState, extra].filter(Boolean).join(" ");
  },

  getTextareaClass({ darkMode, error, disabled, readOnly, extra = "" }) {
    const base =
      "w-full text-sm rounded-xl border p-3.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 resize-y";

    let themeAndState = "";

    if (disabled) {
      themeAndState = darkMode
        ? "bg-[#111214] text-[#9EA2A7] border-[#34373B] cursor-not-allowed opacity-60"
        : "bg-[#E5E7E8] text-[#626566] border-[#DDDFDF] cursor-not-allowed opacity-60";
    } else if (readOnly) {
      themeAndState = darkMode
        ? "bg-[#18191B] text-[#C5C9CD] border-[#34373B] cursor-default"
        : "bg-[#F4F4F3] text-[#505456] border-[#DDDFDF] cursor-default";
    } else if (error) {
      themeAndState = darkMode
        ? "bg-[#18191B] text-[#F1F2F3] border-rose-500/80 focus-visible:outline-rose-500 placeholder:text-[#9EA2A7]/50"
        : "bg-white text-[#202122] border-rose-500 focus-visible:outline-rose-500 placeholder:text-[#626566]/60";
    } else {
      themeAndState = darkMode
        ? "bg-[#18191B] text-[#F1F2F3] border-[#34373B] hover:border-[#515459] focus-visible:border-white focus-visible:outline-white placeholder:text-[#9EA2A7]/60"
        : "bg-white text-[#202122] border-[#DDDFDF] hover:border-[#B9BDC0] focus-visible:border-[#0C0D0E] focus-visible:outline-[#0C0D0E] placeholder:text-[#626566]/70 shadow-xs";
    }

    return [base, themeAndState, extra].filter(Boolean).join(" ");
  },
};
