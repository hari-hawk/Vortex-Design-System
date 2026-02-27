import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, error, helperText, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[#1A191D]"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full px-4 py-2.5
            text-base text-[#1A191D]
            bg-white
            border rounded-lg
            transition-colors duration-200
            placeholder:text-[#989DA3]
            focus:outline-none focus:ring-2 focus:ring-[#008C96] focus:border-transparent
            disabled:bg-[#F5F6F7] disabled:text-[#989DA3] disabled:cursor-not-allowed
            ${error ? "border-[#E7000B]" : "border-[#D9D9D9]"}
            ${className}
          `}
          {...props}
        />
        {error && (
          <span className="text-sm text-[#E7000B]">{error}</span>
        )}
        {helperText && !error && (
          <span className="text-sm text-[#6A6E73]">{helperText}</span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
