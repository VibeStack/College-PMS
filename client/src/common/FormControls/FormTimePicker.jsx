import { useId } from "react";
import { useFormContext } from "react-hook-form";
import { useTheme } from "../../context/ThemeContext";
import { formControlTokens } from "./formControlTokens";
import FormField from "./FormField";
import { ClockIcon } from "../../icons/common/FormControlIcons";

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

export default function FormTimePicker({
  name,
  id: explicitId,
  label,
  rules,
  min,
  max,
  step = 60,
  optional = false,
  headerRight,
  helperText,
  disabled = false,
  readOnly = false,
  className = "",
  inputClassName = "",
  register: explicitRegister,
  errors: explicitErrors,
  ...rest
}) {
  const generatedId = useId();
  const id = explicitId || (name ? `time-${name}` : generatedId);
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
      optional={optional}
      required={Boolean(rules?.required)}
      headerRight={headerRight}
      helperText={helperText}
      error={errorMessage}
      className={className}
    >
      <div className="relative flex items-center">
        <input
          id={id}
          type="time"
          step={step}
          min={min}
          max={max}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={Boolean(errorMessage)}
          className={formControlTokens.getInputClass({
            darkMode,
            error: Boolean(errorMessage),
            disabled,
            readOnly,
            hasLeadingIcon: true,
            extra: inputClassName,
          })}
          {...rest}
          {...registration}
        />
        <span
          className={`pointer-events-none absolute left-3.5 flex items-center justify-center ${
            darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
          }`}
          aria-hidden="true"
        >
          <ClockIcon />
        </span>
      </div>
    </FormField>
  );
}
