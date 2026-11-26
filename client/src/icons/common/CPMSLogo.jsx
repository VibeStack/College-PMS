import { useTheme } from "../../context/ThemeContext";

/**
 * Official Finalized CPMS Brand Logo
 * Preserves the exact rounded-square container, line geometry, and metallic gradient.
 */
export default function CPMSLogo({ className = "size-11", iconClassName = "size-6", ...props }) {
  const { darkMode } = useTheme();

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl shadow-sm transition-colors duration-200 ${
        darkMode
          ? "bg-linear-to-br from-white via-[#D5D7D8] to-[#9EA2A7] text-[#0C0D0E]"
          : "bg-linear-to-br from-[#414448] via-[#202122] to-[#0C0D0E] text-white"
      } ${className}`}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={iconClassName}
        aria-hidden="true"
      >
        <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
        <path d="M2 9h20M6 3l6 18L18 3" />
      </svg>
    </div>
  );
}
