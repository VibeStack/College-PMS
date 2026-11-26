import { useId } from "react";
import { useFormContext } from "react-hook-form";
import { useTheme } from "../../context/ThemeContext";
import { formControlTokens } from "./formControlTokens";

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

export default function FormCheckbox({
  name,
  id: explicitId,
  label,
  helperText,
  rules,
  disabled = false,
  className = "",
  register: explicitRegister,
  errors: explicitErrors,
  ...rest
}) {
  const generatedId = useId();
  const id = explicitId || (name ? `checkbox-${name}` : generatedId);
  const { darkMode } = useTheme();
  const formContext = useFormContext();

  const registerFn = explicitRegister || formContext?.register;
  const formErrors = explicitErrors || formContext?.formState?.errors;
  const errorMessage = getNestedError(formErrors, name);

  const registration = registerFn && name ? registerFn(name, rules) : {};

  return (
    <div className={`${formControlTokens.field} ${className}`}>
      <label
        htmlFor={id}
        className={`flex items-start gap-3 cursor-pointer select-none ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <input
          id={id}
          type="checkbox"
          disabled={disabled}
          aria-invalid={Boolean(errorMessage)}
          className={`mt-0.5 size-4 rounded border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
            darkMode
              ? "border-[#515459] bg-[#18191B] accent-white text-black"
              : "border-[#B9BDC0] bg-white accent-[#0C0D0E] text-white"
          }`}
          {...rest}
          {...registration}
        />

        <div className="min-w-0">
          <span
            className={`text-sm font-medium leading-none ${
              darkMode ? "text-[#F1F2F3]" : "text-[#202122]"
            }`}
          >
            {label}
            {rules?.required && (
              <span className="text-rose-500 ml-0.5" aria-hidden="true">
                *
              </span>
            )}
          </span>

          {helperText && (
            <p
              className={`mt-1 text-xs leading-normal ${
                darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
              }`}
            >
              {helperText}
            </p>
          )}

          {errorMessage && (
            <p role="alert" className={formControlTokens.errorText}>
              {errorMessage}
            </p>
          )}
        </div>
      </label>
    </div>
  );
}
