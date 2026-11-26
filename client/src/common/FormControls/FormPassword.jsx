import { useState } from "react";
import FormInput from "./FormInput";
import { EyeOpenIcon, EyeOffIcon } from "../../icons/common/FormControlIcons";

export default function FormPassword({
  name = "password",
  label = "Password",
  placeholder = "Enter your password",
  autoComplete = "current-password",
  rules,
  headerRight,
  helperText,
  disabled = false,
  readOnly = false,
  className = "",
  inputClassName = "",
  leadingIcon,
  ...rest
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormInput
      name={name}
      label={label}
      type={showPassword ? "text" : "password"}
      placeholder={placeholder}
      autoComplete={autoComplete}
      rules={rules}
      headerRight={headerRight}
      helperText={helperText}
      disabled={disabled}
      readOnly={readOnly}
      className={className}
      inputClassName={inputClassName}
      leadingIcon={leadingIcon}
      trailingIcon={
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          disabled={disabled}
          tabIndex={disabled ? -1 : 0}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="rounded-md p-1 transition-colors hover:opacity-100 opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {showPassword ? <EyeOffIcon /> : <EyeOpenIcon />}
        </button>
      }
      {...rest}
    />
  );
}
