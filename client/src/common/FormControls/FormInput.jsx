import { useId } from "react";
import { useFormContext } from "react-hook-form";
import { useTheme } from "../../context/ThemeContext";
import { formControlTokens } from "./formControlTokens";
import FormField from "./FormField";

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

export default function FormInput({
  name,
  id: explicitId,
  label,
  icon,
  leadingIcon,
  trailingIcon,
  placeholder,
  rules,
  type = "text",
  maxLength,
  optional = false,
  headerRight,
  helperText,
  inputClassName = "",
  className = "",
  disabled = false,
  readOnly = false,
  register: explicitRegister,
  errors: explicitErrors,
  transform,
  ...rest
}) {
  const generatedId = useId();
  const id = explicitId || (name ? `input-${name}` : generatedId);
  const { darkMode } = useTheme();
  const formContext = useFormContext();

  const registerFn = explicitRegister || formContext?.register;
  const formErrors = explicitErrors || formContext?.formState?.errors;

  if (!registerFn && !rest.value && !rest.defaultValue) {
    console.error(
      `FormInput: Field "${name}" requires either a FormProvider context or an explicit "register" prop.`
    );
  }

  const errorMessage = getNestedError(formErrors, name);
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = errorMessage ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  let registration = {};
  if (registerFn && name) {
    const reg = registerFn(name, rules);
    registration = {
      ...reg,
      onChange: (e) => {
        if (transform) {
          e.target.value = transform(e.target.value);
        }
        reg.onChange(e);
        if (rest.onChange) rest.onChange(e);
      },
    };
  }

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
        {leadingIcon && (
          <span
            className={`pointer-events-none absolute left-3.5 flex items-center justify-center ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={describedBy}
          className={formControlTokens.getInputClass({
            darkMode,
            error: Boolean(errorMessage),
            disabled,
            readOnly,
            hasLeadingIcon: Boolean(leadingIcon),
            hasTrailingIcon: Boolean(trailingIcon),
            extra: inputClassName,
          })}
          {...rest}
          {...registration}
        />

        {trailingIcon && (
          <span
            className={`absolute right-3 flex items-center justify-center ${
              darkMode ? "text-[#9EA2A7]" : "text-[#626566]"
            }`}
          >
            {trailingIcon}
          </span>
        )}
      </div>
    </FormField>
  );
}
