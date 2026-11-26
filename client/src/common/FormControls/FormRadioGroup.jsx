import { useId } from "react";
import { useFormContext } from "react-hook-form";
import { useTheme } from "../../context/ThemeContext";
import { formControlTokens } from "./formControlTokens";
import { ErrorIcon } from "../../icons/common/FormControlIcons";

function getNestedError(errors, name) {
  if (!errors || !name) return undefined;
  const parts = name.split(".");
  let current = errors;
  for (const part of parts) {
    if (!current) return undefined;
    current = current[part];
  }
  return current?.message;
}

export default function FormRadioGroup({
  name,
  label,
  options = [],
  rules,
  orientation = "vertical",
  helperText,
  disabled = false,
  className = "",
  register: explicitRegister,
  errors: explicitErrors,
  ...rest
}) {
  const generatedId = useId();
  const { darkMode } = useTheme();
  const formContext = useFormContext();

  const registerFn = explicitRegister || formContext?.register;
  const formErrors = explicitErrors || formContext?.formState?.errors;
  const errorMessage = getNestedError(formErrors, name);

  const registration = registerFn && name ? registerFn(name, rules) : {};

  return (
    <fieldset className={`${formControlTokens.field} ${className}`}>
      {label && (
        <legend
          className={`mb-2 text-xs font-semibold tracking-wide ${
            darkMode ? "text-[#F1F2F3]" : "text-[#202122]"
          }`}
        >
          {label}
          {rules?.required && (
            <span className="text-rose-500 ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </legend>
      )}

      <div
        className={`flex ${
          orientation === "horizontal"
            ? "flex-wrap items-center gap-6"
            : "flex-col gap-2.5"
        }`}
      >
        {options.map((opt, idx) => {
          const optionId = `${generatedId}-opt-${idx}`;
          const isOptionDisabled = disabled || opt.disabled;

          return (
            <label
              key={opt.value}
              htmlFor={optionId}
              className={`inline-flex items-center gap-2.5 cursor-pointer select-none text-sm ${
                isOptionDisabled ? "opacity-50 cursor-not-allowed" : ""
              } ${darkMode ? "text-[#C5C9CD]" : "text-[#505456]"}`}
            >
              <input
                id={optionId}
                type="radio"
                value={opt.value}
                disabled={isOptionDisabled}
                className={`size-4 border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  darkMode
                    ? "border-[#515459] bg-[#18191B] accent-white"
                    : "border-[#B9BDC0] bg-white accent-[#0C0D0E]"
                }`}
                {...rest}
                {...registration}
              />
              <span>{opt.label}</span>
            </label>
          );
        })}
      </div>

      <div className={formControlTokens.errorSlot}>
        {errorMessage ? (
          <p role="alert" className={formControlTokens.errorText}>
            <ErrorIcon />
            <span>{errorMessage}</span>
          </p>
        ) : helperText ? (
          <p
            className={`${formControlTokens.helperText} ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            {helperText}
          </p>
        ) : null}
      </div>
    </fieldset>
  );
}
