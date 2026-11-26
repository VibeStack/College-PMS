import { useTheme } from "../../context/ThemeContext";
import { formControlTokens } from "./formControlTokens";
import { ErrorIcon } from "../../icons/common/FormControlIcons";

export default function FormField({
  id,
  label,
  icon,
  optional = false,
  required = false,
  headerRight,
  helperText,
  error,
  children,
  className = "",
}) {
  const { darkMode } = useTheme();

  const helperId = id ? `${id}-helper` : undefined;
  const errorId = id ? `${id}-error` : undefined;

  return (
    <div className={`${formControlTokens.field} ${className}`}>
      {/* Label and Header row */}
      {(label || headerRight) && (
        <div className={formControlTokens.labelWrapper}>
          <div className="flex items-center gap-1.5">
            {icon && (
              <span
                className={darkMode ? "text-[#9EA2A7]" : "text-[#626566]"}
                aria-hidden="true"
              >
                {icon}
              </span>
            )}
            {label && (
              <label
                htmlFor={id}
                className={`${formControlTokens.label} ${
                  darkMode ? "text-[#F1F2F3]" : "text-[#202122]"
                }`}
              >
                {label}
                {required && (
                  <span className="text-rose-500 ml-0.5" aria-hidden="true">
                    *
                  </span>
                )}
                {optional && (
                  <span className={formControlTokens.labelOptional}>
                    (optional)
                  </span>
                )}
              </label>
            )}
          </div>

          {headerRight && <div>{headerRight}</div>}
        </div>
      )}

      {/* Input slot */}
      <div className="relative">{children}</div>

      {/* Error or Helper text slot with stable layout */}
      <div className={formControlTokens.errorSlot}>
        {error ? (
          <p id={errorId} role="alert" className={formControlTokens.errorText}>
            <ErrorIcon />
            <span>{error}</span>
          </p>
        ) : helperText ? (
          <p
            id={helperId}
            className={`${formControlTokens.helperText} ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            {helperText}
          </p>
        ) : null}
      </div>
    </div>
  );
}
