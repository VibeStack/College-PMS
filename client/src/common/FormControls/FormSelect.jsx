import { useId } from "react";
import { useFormContext } from "react-hook-form";
import { useTheme } from "../../context/ThemeContext";
import { formControlTokens } from "./formControlTokens";
import FormField from "./FormField";
import { ChevronDownIcon } from "../../icons/common/FormControlIcons";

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

export default function FormSelect({
  name,
  id: explicitId,
  label,
  icon,
  options = [],
  placeholder = "Select an option",
  rules,
  optional = false,
  headerRight,
  helperText,
  className = "",
  selectClassName = "",
  disabled = false,
  register: explicitRegister,
  errors: explicitErrors,
  ...rest
}) {
  const generatedId = useId();
  const id = explicitId || (name ? `select-${name}` : generatedId);
  const { darkMode } = useTheme();
  const formContext = useFormContext();

  const registerFn = explicitRegister || formContext?.register;
  const formErrors = explicitErrors || formContext?.formState?.errors;
  const errorMessage = getNestedError(formErrors, name);

  const registration = registerFn && name ? registerFn(name, rules) : {};

  return (
    <FormField
      id={id}
      label={label}
      icon={icon}
      optional={optional}
      required={Boolean(rules?.required)}
      headerRight={headerRight}
      helperText={helperText}
      error={errorMessage}
      className={className}
    >
      <div className="relative flex items-center">
        <select
          id={id}
          disabled={disabled}
          aria-invalid={Boolean(errorMessage)}
          className={`${formControlTokens.getInputClass({
            darkMode,
            error: Boolean(errorMessage),
            disabled,
            hasTrailingIcon: true,
            extra: `appearance-none cursor-pointer ${selectClassName}`,
          })}`}
          {...rest}
          {...registration}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
              className={darkMode ? "bg-[#18191B] text-[#F1F2F3]" : "bg-white text-[#202122]"}
            >
              {opt.label}
            </option>
          ))}
        </select>

        <span
          className={`pointer-events-none absolute right-3 flex items-center justify-center ${
            darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
          }`}
          aria-hidden="true"
        >
          <ChevronDownIcon />
        </span>
      </div>
    </FormField>
  );
}
