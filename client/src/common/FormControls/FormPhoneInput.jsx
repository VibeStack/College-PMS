import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { useTheme } from "../../context/ThemeContext";
import { formControlTokens } from "./formControlTokens";
import FormField from "./FormField";
import { PhoneIcon } from "../../icons/common/FormControlIcons";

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

export default function FormPhoneInput({
  name,
  id: explicitId,
  label,
  countryCode = "+91",
  placeholder = "98765 43210",
  rules,
  optional = false,
  headerRight,
  helperText,
  disabled = false,
  readOnly = false,
  className = "",
  inputClassName = "",
  control: explicitControl,
  errors: explicitErrors,
  ...rest
}) {
  const generatedId = useId();
  const id = explicitId || (name ? `phone-${name}` : generatedId);
  const { darkMode } = useTheme();
  const formContext = useFormContext();

  const control = explicitControl || formContext?.control;
  const formErrors = explicitErrors || formContext?.formState?.errors;
  const errorMessage = getNestedError(formErrors, name);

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
        {/* Country code prefix pill */}
        <div
          className={`absolute left-0 top-0 bottom-0 flex items-center gap-1 px-3 border-r rounded-l-xl select-none ${
            darkMode
              ? "bg-[#222426] border-[#34373B] text-[#C5C9CD]"
              : "bg-[#F4F4F3] border-[#DDDFDF] text-[#505456]"
          }`}
        >
          <PhoneIcon className="size-3.5 opacity-60" />
          <span className="text-xs font-semibold">{countryCode}</span>
        </div>

        {control ? (
          <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field }) => (
              <input
                id={id}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={placeholder}
                disabled={disabled}
                readOnly={readOnly}
                aria-invalid={Boolean(errorMessage)}
                className={formControlTokens.getInputClass({
                  darkMode,
                  error: Boolean(errorMessage),
                  disabled,
                  readOnly,
                  extra: `pl-20 ${inputClassName}`,
                })}
                {...rest}
                {...field}
                value={field.value ?? ""}
              />
            )}
          />
        ) : (
          <input
            id={id}
            name={name}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={Boolean(errorMessage)}
            className={formControlTokens.getInputClass({
              darkMode,
              error: Boolean(errorMessage),
              disabled,
              readOnly,
              extra: `pl-20 ${inputClassName}`,
            })}
            {...rest}
          />
        )}
      </div>
    </FormField>
  );
}
