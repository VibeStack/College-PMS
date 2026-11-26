import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { useTheme } from "../../context/ThemeContext";
import { formControlTokens } from "./formControlTokens";
import FormField from "./FormField";
import { PlusIcon, MinusIcon } from "../../icons/common/FormControlIcons";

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

export default function FormNumberStepper({
  name,
  id: explicitId,
  label,
  min = 0,
  max = 100,
  step = 1,
  rules,
  optional = false,
  headerRight,
  helperText,
  disabled = false,
  readOnly = false,
  className = "",
  control: explicitControl,
  errors: explicitErrors,
  ...rest
}) {
  const generatedId = useId();
  const id = explicitId || (name ? `stepper-${name}` : generatedId);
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
      {control ? (
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field }) => {
            const rawVal = field.value;
            const numericVal =
              rawVal === "" || rawVal === undefined || rawVal === null
                ? ""
                : Number(rawVal);

            const handleIncrement = () => {
              if (disabled || readOnly) return;
              const current = numericVal === "" ? min : numericVal;
              const next = Math.min(max, Math.round((current + step) * 1000) / 1000);
              field.onChange(next);
            };

            const handleDecrement = () => {
              if (disabled || readOnly) return;
              const current = numericVal === "" ? min : numericVal;
              const next = Math.max(min, Math.round((current - step) * 1000) / 1000);
              field.onChange(next);
            };

            return (
              <div className="relative flex items-center">
                <input
                  id={id}
                  type="number"
                  min={min}
                  max={max}
                  step={step}
                  disabled={disabled}
                  readOnly={readOnly}
                  aria-invalid={Boolean(errorMessage)}
                  className={formControlTokens.getInputClass({
                    darkMode,
                    error: Boolean(errorMessage),
                    disabled,
                    readOnly,
                    hasLeadingIcon: true,
                    hasTrailingIcon: true,
                    extra: "text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                  })}
                  {...rest}
                  value={numericVal}
                  onChange={(e) => {
                    const val = e.target.value;
                    field.onChange(val === "" ? "" : Number(val));
                  }}
                />

                {/* Decrement Button */}
                <button
                  type="button"
                  onClick={handleDecrement}
                  disabled={disabled || readOnly || (numericVal !== "" && numericVal <= min)}
                  aria-label="Decrease value"
                  className={`absolute left-1.5 flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 ${
                    darkMode
                      ? "hover:bg-white/10 active:bg-white/20 text-[#C5C9CD] disabled:opacity-30"
                      : "hover:bg-black/5 active:bg-black/10 text-[#505456] disabled:opacity-30"
                  }`}
                >
                  <MinusIcon />
                </button>

                {/* Increment Button */}
                <button
                  type="button"
                  onClick={handleIncrement}
                  disabled={disabled || readOnly || (numericVal !== "" && numericVal >= max)}
                  aria-label="Increase value"
                  className={`absolute right-1.5 flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 ${
                    darkMode
                      ? "hover:bg-white/10 active:bg-white/20 text-[#C5C9CD] disabled:opacity-30"
                      : "hover:bg-black/5 active:bg-black/10 text-[#505456] disabled:opacity-30"
                  }`}
                >
                  <PlusIcon />
                </button>
              </div>
            );
          }}
        />
      ) : (
        <div className="text-xs text-rose-500">FormNumberStepper requires control context</div>
      )}
    </FormField>
  );
}
