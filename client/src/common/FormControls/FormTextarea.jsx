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

export default function FormTextarea({
  name,
  id: explicitId,
  label,
  icon,
  placeholder,
  rules,
  rows = 4,
  maxLength,
  optional = false,
  headerRight,
  helperText,
  className = "",
  textareaClassName = "",
  disabled = false,
  readOnly = false,
  register: explicitRegister,
  errors: explicitErrors,
  ...rest
}) {
  const generatedId = useId();
  const id = explicitId || (name ? `textarea-${name}` : generatedId);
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
      <textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={Boolean(errorMessage)}
        className={formControlTokens.getTextareaClass({
          darkMode,
          error: Boolean(errorMessage),
          disabled,
          readOnly,
          extra: textareaClassName,
        })}
        {...rest}
        {...registration}
      />
    </FormField>
  );
}
